// Riquadro «Prenota una lezione con Carmine» nella home (26/12/2026, richiesta di Carmine: usare lo spazio vuoto
// a destra, sotto il grafico delle abilità, per far prenotare le lezioni; versione B «Giorni e ore»).
// Chi ha un'aula individuale con Carmine (ha ricevuto il suo link) prenota da qui senza pagamento, sul suo orario
// (/api/aula/orario, lo stesso del riquadro dell'Account). Tutti gli altri vedono gli orari della prenotazione
// a pagamento (/api/prenota/disponibilita) e passano a /prenota con giorno e ora già scelti.
//
// PER ORA SOLO PER GLI ACCOUNT GM (Carmine: «vai solo per GM»): con SOLO_GM = true il riquadro compare soltanto
// dopo la verifica del ruolo con /api/io; per ogni altro visitatore la home resta com'era. Per aprirlo a tutti,
// ospiti compresi: SOLO_GM = false (solo con l'ok di Carmine). Non dipende da ANTEPRIME_GM.
const SOLO_GM = true;
const PER_PAGINA = 5; // giorni mostrati insieme nella fila

const BREVI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const giornoSett = (g) => new Date(g + 'T12:00:00Z').getUTCDay();
export const giornoLungo = (g) => `${GIORNI[giornoSett(g)]} ${+g.slice(8)} ${MESI[+g.slice(5, 7) - 1]}`;
export const giornoBreve = (g) => `${BREVI[giornoSett(g)]} ${+g.slice(8)} ${MESI[+g.slice(5, 7) - 1].slice(0, 3)}`;

// Le due fonti portate alla stessa forma: [{ g: 'AAAA-MM-GG', ore: [{ h: '16:00', k }] }], in ordine di tempo.
// k è ciò che serve per prenotare: la chiave dell'ora per l'Aula, l'istante di inizio per la prenotazione a pagamento.
function perGiorno(voci) {
  const giorni = new Map();
  for (const v of voci) { if (!giorni.has(v.g)) giorni.set(v.g, []); giorni.get(v.g).push({ h: v.h, k: v.k, n: v.n }); }
  return [...giorni].sort(([a], [b]) => (a < b ? -1 : 1)).map(([g, ore]) => ({ g, ore: ore.sort((x, y) => x.n - y.n).map(({ h, k }) => ({ h, k })) }));
}
export const giorniDaAula = (liberi) => perGiorno((liberi || []).filter((k) => /^\d{4}-\d\d-\d\dT\d\d$/.test(k))
  .map((k) => ({ g: k.slice(0, 10), h: `${+k.slice(11)}:00`, k, n: +k.slice(11) })));
export const giorniDaSito = (orari) => perGiorno((orari || []).filter((o) => o && /^\d{4}-\d\d-\d\d$/.test(o.giorno) && /^\d\d?:\d\d$/.test(o.ora))
  .map((o) => ({ g: o.giorno, h: o.ora.replace(/^0/, ''), k: String(o.inizio), n: parseInt(o.ora, 10) })));
export const durataTesto = (minuti) => (minuti === 60 ? '1 ora' : minuti % 60 === 0 ? `${minuti / 60} ore` : `${minuti} minuti`);

const CAL = '<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="14" height="13" rx="2"/><path d="M3 8h14M7 2.5v3M13 2.5v3M7 11.5h2M11 11.5h2M7 14.2h2"/></svg>';
const FRECCIA = '<svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12M11 5l5 5-5 5"/></svg>';

async function chiedi(percorso, corpo) {
  try {
    const r = await fetch(percorso, corpo ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) }
      : { headers: { accept: 'application/json' }, cache: 'no-store' });
    const d = await r.json().catch(() => ({}));
    if (!r.ok && !d.errore) d.errore = 'Il sito non risponde. Riprova tra poco.';
    return d;
  } catch { return { errore: 'Connessione assente. Riprova tra poco.' }; }
}

// Il riquadro degli ospiti cambia posto con la larghezza: nella colonna destra dove c'è, altrimenti prima della ricerca.
function collocaOspite(el) {
  const largo = matchMedia('(min-width: 1760px)');
  const metti = () => {
    const intro = document.querySelector('.home-intro'), cerca = document.querySelector('.cerca-home');
    if (largo.matches || !cerca) intro?.append(el); else cerca.before(el);
  };
  metti();
  largo.addEventListener('change', metti);
}

async function riquadro(el, { gm, collegato }) {
  const prezzo = Number(el.dataset.prezzo) || 0, durata = durataTesto(Number(el.dataset.durata) || 60);
  // aula = risposta di /api/aula/orario (solo iscritti); sito = risposta di /api/prenota/disponibilita (letta quando serve)
  let aula = null, sito = null;
  const S = { modo: 'paga', pagina: 0, giorno: '', scelta: '', attesa: false, avviso: '', errore: '' };
  const haAula = () => Boolean(aula?.attivo);

  async function leggiAula() {
    if (!collegato) return;
    // chi di recente è risultato senza corsi (vedi richiamo-corso.mjs) non chiede l'orario a ogni visita della home
    if (!gm) { try { if (Date.now() - Number(localStorage.getItem('rc-aula-nessuno') || 0) < 6 * 3600e3) return; } catch { /* niente */ } }
    const d = await chiedi('/api/aula/orario');
    aula = d.attivo ? d : null;
  }
  async function leggiSito() {
    if (!sito) sito = await chiedi('/api/prenota/disponibilita');
  }
  const giorni = () => (S.modo === 'aula' ? giorniDaAula(aula?.liberi) : sito?.attivo ? giorniDaSito(sito.orari) : []);

  function corpoPaga(gg) {
    const su = `<p class="lz-su">${CAL}Lezione individuale${prezzo ? `<b>${esc(durata)} · ${prezzo} €</b>` : ''}</p>
      <h2 class="lz-t">Prenota una lezione con Carmine</h2><p class="lz-r">Online su Google Meet, sulla materia che scegli.</p>`;
    if (!gg.length) return su + `<div class="lz-tasti"><a class="lz-b pieno" href="/prenota">Scegli giorno e ora${FRECCIA}</a></div>`;
    const giorniOre = fila(gg), scelta = scelto(gg); // fila() decide giorno e ora aperti: va chiamata prima di leggere la scelta
    return su + giorniOre + (scelta ? `<div class="lz-tasti"><a class="lz-b pieno" href="/prenota?orario=${encodeURIComponent(scelta.k)}">Prenota ${esc(giornoBreve(S.giorno))} alle ${esc(scelta.h)}${prezzo ? ` · ${prezzo} €` : ''}</a></div>` : '') + pagine(gg);
  }
  function corpoAula(gg) {
    const mie = aula.mie || [], prossima = mie[0], corso = prossima?.corso || aula.corsi?.[0]?.id || '';
    const su = `<p class="lz-su">${CAL}Le tue lezioni con Carmine</p><h2 class="lz-t">Prenota la prossima lezione</h2>
      <p class="lz-r">${prossima ? `Prossima lezione: <b>${esc(giornoBreve(prossima.k.slice(0, 10)))}, ${+prossima.k.slice(11)}:00</b>${prossima.prima ? ' · <a href="/account#prenota-lezione">da confermare</a>'
        : corso ? ` · <a href="/aula/entra/${encodeURIComponent(corso)}" target="_blank" rel="noopener">Entra in lezione</a>` : ''}` : 'Senza pagamento alla prenotazione.'}</p>
      ${S.avviso ? `<p class="lz-ok" role="status">${esc(S.avviso)}</p>` : ''}`;
    if (!gg.length) return su + '<p class="lz-nota">In queste settimane non ci sono ore libere.</p>';
    const giorniOre = fila(gg), scelta = scelto(gg);
    const tasto = !scelta ? '' : (aula.corsi?.length || 0) > 1
      ? `<div class="lz-tasti"><a class="lz-b pieno" href="/account#prenota-lezione">Scegli il corso nell’Account${FRECCIA}</a></div>`
      : `<div class="lz-tasti"><button type="button" class="lz-b pieno" data-lz-prenota${S.attesa ? ' disabled' : ''}>Prenota ${esc(giornoBreve(S.giorno))} alle ${esc(scelta.h)}</button></div>
        <p class="lz-nota">Un’ora prenotata e non disdetta conta come lezione svolta. Si disdice dall’<a href="/account#prenota-lezione">Account</a>.</p>`;
    return su + giorniOre + tasto + (S.errore ? `<p class="lz-err" role="alert">${esc(S.errore)}</p>` : '') + pagine(gg, mie.length ? '<a href="/account#prenota-lezione">Le tue prenotazioni</a>' : '');
  }
  const scelto = (gg) => gg.find((x) => x.g === S.giorno)?.ore.find((o) => o.k === S.scelta) || null;
  function fila(gg) {
    const quante = Math.ceil(gg.length / PER_PAGINA);
    S.pagina = Math.max(0, Math.min(quante - 1, S.pagina));
    const vista = gg.slice(S.pagina * PER_PAGINA, S.pagina * PER_PAGINA + PER_PAGINA);
    if (!vista.some((x) => x.g === S.giorno)) { S.giorno = vista[0].g; S.scelta = ''; }
    const giorno = vista.find((x) => x.g === S.giorno);
    // chi paga non impegna nulla scegliendo: la prima ora è già scelta. Chi ha un'aula sceglie l'ora da sé, perché «Prenota» fissa la lezione.
    if (S.modo === 'paga' && !giorno.ore.some((o) => o.k === S.scelta)) S.scelta = giorno.ore[0].k;
    return `<div class="lz-giorni" role="group" aria-label="Giorno">${vista.map((x) => `<button type="button" class="lz-g" data-lz-giorno="${x.g}" aria-pressed="${x.g === S.giorno}" aria-label="${esc(giornoLungo(x.g))}">${BREVI[giornoSett(x.g)]}<b>${+x.g.slice(8)}</b></button>`).join('')}</div>
      <p class="lz-quando">${esc(giornoLungo(S.giorno))}</p>
      <div class="lz-ore" role="group" aria-label="Ora">${giorno.ore.map((o) => `<button type="button" class="lz-o" data-lz-ora="${esc(o.k)}" aria-pressed="${o.k === S.scelta}">${esc(o.h)}</button>`).join('')}</div>`;
  }
  function pagine(gg, altro = '') {
    const quante = Math.ceil(gg.length / PER_PAGINA);
    const prima = S.pagina > 0 ? '<button type="button" data-lz-pagina="-1">← Giorni prima</button>' : '';
    const dopo = S.pagina < quante - 1 ? '<button type="button" data-lz-pagina="1">Altri giorni →</button>' : '';
    return prima || dopo || altro ? `<p class="lz-pagine">${prima}${dopo}${altro ? `<span>${altro}</span>` : ''}</p>` : '';
  }
  function disegna() {
    const gg = giorni();
    el.innerHTML = `<section class="lz" aria-label="Lezioni con Carmine">${S.modo === 'aula' ? corpoAula(gg) : corpoPaga(gg)}
      ${gm ? `<p class="lz-gm">Anteprima per gli account GM${haAula() ? ` · <button type="button" data-lz-vista>${S.modo === 'aula' ? 'Mostra come chi non ha un’aula' : 'Mostra come chi ha un’aula'}</button>` : ''}</p>` : ''}</section>`;
    el.hidden = false;
  }
  async function mostra(modo) {
    S.modo = modo; S.pagina = 0; S.giorno = ''; S.scelta = ''; S.errore = ''; S.avviso = '';
    if (modo === 'paga') await leggiSito();
    disegna();
  }

  el.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b || !el.contains(b) || S.attesa) return;
    if (b.dataset.lzGiorno) { S.giorno = b.dataset.lzGiorno; S.scelta = ''; S.errore = ''; return disegna(); }
    if (b.dataset.lzOra) { S.scelta = b.dataset.lzOra; S.errore = ''; S.avviso = ''; return disegna(); }
    if (b.dataset.lzPagina) { S.pagina += Number(b.dataset.lzPagina); S.giorno = ''; S.scelta = ''; S.errore = ''; return disegna(); }
    if ('lzVista' in b.dataset) return mostra(S.modo === 'aula' ? 'paga' : 'aula');
    if ('lzPrenota' in b.dataset && S.modo === 'aula' && S.scelta) {
      const k = S.scelta;
      S.attesa = true; disegna();
      const r = await chiedi('/api/aula/orario/prenota', { k, corso: aula.corsi?.[0]?.id || '' });
      S.attesa = false; S.scelta = '';
      S.errore = r.errore || '';
      S.avviso = r.errore ? '' : `Lezione prenotata: ${giornoLungo(k.slice(0, 10))}, ore ${+k.slice(11)}:00.`;
      const n = await chiedi('/api/aula/orario');
      if (n.attivo) aula = n;
      return disegna();
    }
  });

  await leggiAula();
  // un account GM senza un'aula sua parte dalla vista di chi paga, quella che vedono tutti; l'altra si apre dal tasto in fondo
  await mostra(haAula() && (aula.corsi?.length || !gm) ? 'aula' : 'paga');
}

export async function avviaLezioniHome() {
  if (avviaLezioniHome.fatto) return;
  avviaLezioniHome.fatto = true;
  const collegato = document.documentElement.classList.contains('collegato');
  const el = document.querySelector(`[data-lezioni-home="${collegato ? 'studente' : 'ospite'}"]`);
  if (!el) return;
  let gm = false;
  if (collegato && SOLO_GM) {
    try { const r = await fetch('/api/io', { credentials: 'same-origin', cache: 'no-store' }); gm = r.ok && (await r.json())?.gm === true; } catch { /* senza verifica non è un GM */ }
  }
  if (SOLO_GM && !gm) return;
  if (!collegato) collocaOspite(el);
  await riquadro(el, { gm: SOLO_GM && gm, collegato });
}
