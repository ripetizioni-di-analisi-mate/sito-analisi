// Riquadro «Prenota una lezione» della pagina Account (22/12/2026, richiesta di Carmine): lo studente con un corso individuale
// sceglie da solo giorno e ora, senza pagare; disdice da qui fino all'inizio. Dati da /api/aula/orario (worker/aula-orario-api.mjs).
// In prova lo vedono solo gli account GM: per tutti gli altri l'API risponde «non attivo» e il riquadro resta nascosto.
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BREVI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const giornoSett = (g) => new Date(g + 'T12:00:00Z').getUTCDay();
const giornoLungo = (g) => `${GIORNI[giornoSett(g)]} ${+g.slice(8)} ${MESI[+g.slice(5, 7) - 1]}`;
const due = (n) => String(n).padStart(2, '0');
const fascia = (k) => `${k.slice(11)}:00-${due(+k.slice(11) + 1)}:00`;

async function chiama(percorso, corpo) {
  const r = await fetch(percorso, corpo ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) } : { headers: { accept: 'application/json' } });
  const d = await r.json().catch(() => ({}));
  if (!r.ok && !d.errore) d.errore = 'Il sito non risponde. Riprova tra poco.';
  return d;
}

export async function riquadroPrenota(el) {
  let d = await chiama('/api/aula/orario');
  if (!d.attivo) return;
  // giorno = giorno aperto, scelta = ora da confermare, disdetta = prenotazione di cui si sta chiedendo conferma
  const S = { giorno: '', scelta: '', corso: '', disdetta: '', avviso: '', errore: '', attesa: false };

  function disegna() {
    const giorni = [...new Set(d.liberi.map((k) => k.slice(0, 10)))];
    if (!giorni.includes(S.giorno)) S.giorno = giorni[0] || '';
    const ore = d.liberi.filter((k) => k.startsWith(S.giorno));
    const mie = d.mie || [];
    el.hidden = false;
    el.innerHTML = `<section class="cdv-riquadro pl">
      <div class="cdv-testa"><span class="cdv-su">Prenota una lezione</span>${d.prova ? '<span class="cdv-stato giallo">In prova · account GM</span>' : ''}</div>
      ${S.avviso ? `<p class="pl-ok" role="status">${esc(S.avviso)}</p>` : ''}
      ${mie.length ? `<h3 class="cdv-sez">Lezioni prenotate <span>${mie.length}</span></h3><ul class="pl-mie">${mie.map((m) => `<li><span><b>${esc(giornoLungo(m.k.slice(0, 10)))}</b>, ${fascia(m.k)}${m.materia ? ' · ' + esc(m.materia) : ''}</span>
        ${m.disdici ? `<button type="button" data-pl-disdici="${esc(m.id)}"${S.disdetta === m.id ? ' class="si"' : ''}>${S.disdetta === m.id ? 'Confermi la disdetta?' : 'Disdici'}</button>` : '<small>in corso</small>'}</li>`).join('')}</ul>` : ''}
      <h3 class="cdv-sez">Scegli giorno e ora</h3>
      ${giorni.length ? `<div class="pl-giorni" role="group" aria-label="Giorno">${giorni.map((g) => `<button type="button" data-pl-giorno="${g}" aria-pressed="${g === S.giorno}"><small>${BREVI[giornoSett(g)]}</small><b>${+g.slice(8)}</b><small>${MESI[+g.slice(5, 7) - 1].slice(0, 3)}</small></button>`).join('')}</div>
      <p class="pl-giorno-t">Ore libere di ${esc(giornoLungo(S.giorno))}</p>
      <div class="pl-ore" role="group" aria-label="Ora">${ore.map((k) => `<button type="button" data-pl-ora="${k}" aria-pressed="${k === S.scelta}">${k.slice(11)}:00</button>`).join('')}</div>`
    : '<p class="cdv-nota">In queste settimane non ci sono ore libere.</p>'}
      ${S.scelta ? `<div class="cdv-conferma"><p>Lezione di <b>${esc(giornoLungo(S.scelta.slice(0, 10)))}, ${fascia(S.scelta)}</b>.</p>
        ${d.corsi.length > 1 ? `<p><label>Corso <select data-pl-corso>${d.corsi.map((c) => `<option value="${esc(c.id)}"${c.id === S.corso ? ' selected' : ''}>${esc(c.materia || c.nome)}</option>`).join('')}</select></label></p>` : ''}
        <div><button type="button" class="ok" data-pl-conferma${S.attesa ? ' disabled' : ''}>Prenota</button><button type="button" data-pl-annulla>Annulla</button></div></div>` : ''}
      ${S.errore ? `<p class="pl-err" role="alert">${esc(S.errore)}</p>` : ''}
      <p class="cdv-nota pl-regola">La prenotazione è senza pagamento e si disdice da qui fino all’inizio della lezione. Un’ora prenotata e non disdetta conta come lezione svolta.</p>
    </section>`;
  }
  async function ricarica() {
    const n = await chiama('/api/aula/orario');
    if (n.attivo) d = n;
  }

  el.addEventListener('change', (e) => { if (e.target.matches('[data-pl-corso]')) S.corso = e.target.value; });
  el.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b || S.attesa) return;
    if (b.dataset.plGiorno) { S.giorno = b.dataset.plGiorno; S.scelta = ''; S.errore = ''; return disegna(); }
    if (b.dataset.plOra) { S.scelta = b.dataset.plOra; S.errore = ''; S.avviso = ''; S.disdetta = ''; return disegna(); }
    if ('plAnnulla' in b.dataset) { S.scelta = ''; return disegna(); }
    if ('plConferma' in b.dataset) {
      S.attesa = true; disegna();
      const r = await chiama('/api/aula/orario/prenota', { k: S.scelta, corso: S.corso });
      S.attesa = false;
      if (r.errore) S.errore = r.errore;
      else { S.avviso = `Lezione prenotata per ${giornoLungo(S.scelta.slice(0, 10))}, ${fascia(S.scelta)}.`; S.errore = ''; }
      S.scelta = '';
      await ricarica();
      return disegna();
    }
    if (b.dataset.plDisdici) {
      const id = b.dataset.plDisdici;
      if (S.disdetta !== id) { S.disdetta = id; S.avviso = ''; return disegna(); } // il primo tocco chiede conferma
      S.attesa = true;
      const r = await chiama('/api/aula/orario/disdici', { id });
      S.attesa = false; S.disdetta = '';
      S.errore = r.errore || '';
      S.avviso = r.errore ? '' : 'Lezione disdetta: l’ora è di nuovo libera.';
      await ricarica();
      return disegna();
    }
  });
  disegna();
  if (location.hash === '#prenota-lezione') el.scrollIntoView();
}
