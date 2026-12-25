// Corsi dal vivo dentro il sito: riquadro «Il tuo corso dal vivo» dell'Account e pagina /corso-dal-vivo.
// Dati da /api/aula/io (worker/aula.mjs): iscrizioni dello studente con il quadro dei pagamenti e il registro delle lezioni.
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euro = (n) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
const data = (g) => new Date(g + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' });
const lezioni = (n) => `${n} ${n === 1 ? 'lezione' : 'lezioni'}`;
const VIDEO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>';
const PDF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg>';

// `gm`: corso da guardare con l'account GM (17/12/2026); il sito lo ignora per gli altri account.
export async function leggi(sessione, gm) {
  const q = new URLSearchParams();
  if (sessione) q.set('sessione', sessione);
  if (gm !== undefined) q.set('gm', gm || '');
  const r = await fetch('/api/aula/io' + (q.size ? '?' + q : ''), { credentials: 'same-origin', cache: 'no-store' }).catch(() => null);
  if (!r) return { errore: 'rete' };
  if (r.status === 401) return { errore: 'accesso' };
  return r.ok ? r.json() : { errore: 'rete' };
}

// Un corso compare finché lo studente è iscritto, oppure se lo ha lasciato con lezioni ancora da pagare.
export const visibili = (d) => (d.iscrizioni || []).filter((i) => i.stato === 'attivo' || i.quadro.daPagare > 0);

// Stato del pagamento. Dal 25/12/2026 (Carmine: «poterle vedere non significa regolare»): le lezioni si vedono tutte anche
// senza pagare, ma appena c'è una lezione svolta e non saldata lo stato è «Da saldare» (arancione), con il numero delle
// lezioni, il saldo e il tasto per pagare. «In regola» resta solo a chi non deve nulla. Il rosso («In ritardo») lo calcola
// il sito (worker/aula.mjs): nei gruppi oltre le 5 lezioni non pagate. «giallo» nel codice si vede arancione.
const deve = (q) => (q.nonPagate || 0) > 0 || (q.dovuto || 0) > 0 || (q.arretrate?.daPagare || 0) > 0;
function stato(i) {
  const q = i.quadro, attivo = i.stato === 'attivo';
  if (q.colore === 'rosso') return { colore: 'rosso', etichetta: 'In ritardo' };
  if (q.colore === 'giallo' || deve(q)) return { colore: 'giallo', etichetta: 'Da saldare' };
  if (!attivo) return { colore: 'uscito', etichetta: 'Corso lasciato' };
  if (q.credito) return { colore: 'verde', etichetta: 'Pagato in anticipo' };
  return { colore: 'verde', etichetta: 'In regola' };
}
// Lezioni svolte e non saldate: `lez` le lezioni, `ore` le loro ore (il saldo si conta a ore: una lezione di 2 ore vale 2).
const daSaldare = (q) => ({ lez: q.lezioniNonPagate ?? q.nonPagate ?? 0, ore: q.nonPagate || 0 });
const maiuscola = (t) => t ? t[0].toUpperCase() + t.slice(1) : t;
function spiega(i) {
  const q = i.quadro, parti = [], s = daSaldare(q);
  if (s.ore) {
    const n = s.lez || s.ore, aOre = s.ore !== n;
    parti.push(`hai ${lezioni(n)} ${n === 1 ? 'svolta' : 'svolte'}${aOre ? ` (${s.ore} ore)` : ''} da saldare${aOre ? `, ${euro(q.prezzo)} l’ora` : n > 1 ? `, ${euro(q.prezzo)} l’una` : ''}`);
  }
  const att = q.arretrate?.daPagare || 0;
  if (att) { const n = Math.round(att / (q.arretrate.prezzo || 12)); parti.push(`${n} ${n === 1 ? 'lezione precedente' : 'lezioni precedenti'} da sbloccare`); }
  if (!parti.length) return q.credito ? `Hai ${lezioni(q.credito)} già ${q.credito === 1 ? 'pagata' : 'pagate'}: a ogni lezione ne scala una.` : `Nessuna lezione da saldare. ${euro(i.corso.prezzo)} a lezione.`;
  return maiuscola(parti.join(' e ')) + '.';
}
const titolo = (c) => esc(c.nome) + (c.materia && !c.nome.includes(c.materia) ? ' · ' + esc(c.materia) : '');

function confermaLascia(contenitore, corso, dopo) {
  const piede = contenitore.querySelector('[data-cdv-lascia]');
  if (!piede) return;
  piede.addEventListener('click', () => {
    if (contenitore.querySelector('.cdv-conferma')) return;
    const box = document.createElement('div');
    box.className = 'cdv-conferma';
    box.innerHTML = '<p>Vuoi lasciare il corso? Da oggi non ti vengono più contate lezioni, nemmeno quella di oggi. Restano da pagare solo quelle dei giorni precedenti.</p><div><button type="button" class="si">Sì, lascio il corso</button><button type="button">Annulla</button></div>';
    piede.closest('.cdv-piede, .cdv-fine').after(box);
    const [si, no] = box.querySelectorAll('button');
    no.addEventListener('click', () => box.remove());
    si.addEventListener('click', async () => {
      si.disabled = true;
      await fetch('/api/aula/lascio', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ corso }) }).catch(() => null);
      dopo();
    });
  });
}

// ---------- saldo e pagamento ----------
// Si capisce subito quanto pagare (16/12/2026) e quante lezioni corrispondono (25/12/2026): nel riquadro del saldo ci sono
// sempre i due numeri «Lezioni da saldare» e «Saldo», gli stessi del pannello di Carmine. Con una lezione da saldare compare
// il tasto «Paga X €»; solo dopo il tocco compare, come opzione in più, il pagamento di più lezioni insieme a multipli di 5.
// A chi non deve nulla resta soltanto il link discreto «Paga in anticipo».
function dovuto(i) {
  const q = i.quadro, att = q.arretrate?.daPagare || 0;
  return { n: q.nonPagate || 0, att, lez: Math.max(0, q.dovuto || 0), totale: Math.round((Math.max(0, q.dovuto || 0) + att) * 100) / 100 };
}
const urgente = (i) => { const s = stato(i); return (s.colore === 'giallo' || s.colore === 'rosso') && dovuto(i).totale > 0; };
function saldo(d, i) {
  const q = i.quadro, s = stato(i), du = dovuto(i), attivo = i.stato === 'attivo', ds = daSaldare(q);
  const puoPagare = d.pagaOnline && (attivo || du.totale > 0);
  const azione = !puoPagare ? '' : urgente(i)
    ? `<button type="button" class="cdv-paga-ora" data-paga-apri>Paga ${euro(du.totale)}</button>`
    : attivo ? `<button type="button" class="cdv-anticipo" data-paga-apri>Paga in anticipo</button>` : '';
  const n = ds.lez || ds.ore;
  return `<div class="cdv-saldo ${s.colore}">
    <div class="cdv-saldo-testa"><span class="cdv-bollino ${s.colore}" aria-hidden="true"></span><b>${esc(s.etichetta)}</b></div>
    <div class="cdv-saldo-riga"><div class="cdv-saldo-cifre">
      <div class="cdv-saldo-cifra"><small>Lezioni da saldare</small><strong>${n}</strong>${ds.ore !== n ? `<em>${ds.ore} ore</em>` : ''}</div>
      <div class="cdv-saldo-cifra"><small>Saldo</small><strong>${euro(du.totale)}</strong></div>
    </div>${azione}</div>
    <p class="cdv-nota">${esc(spiega(i))}</p>
  </div>${puoPagare ? opzioni(d, i) : !d.pagaOnline && du.totale > 0 ? `<p class="cdv-nota">Per pagare scrivi a Carmine su <a href="https://wa.me/${esc(d.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>.</p>` : ''}`;
}
function attesa(d, i) {
  const r = (d.attesa || []).filter((x) => x.corso === i.corso.id);
  if (!r.length) return '';
  return r.map((x) => `<div class="cdv-attesa-bon"><span><b>Bonifico in attesa · ${euro(x.importo)}</b><small>Risulta pagato appena arriva l'importo.</small></span>
    ${x.istruzioni ? `<a href="${esc(x.istruzioni)}" target="_blank" rel="noopener">IBAN e riferimento</a>` : ''}</div>`).join('');
}
// Riquadro che si apre dopo «Paga»: prima il saldo, sotto (opzione in più) più lezioni insieme a multipli di 5.
function opzioni(d, i) {
  const c = i.corso, du = dovuto(i), attivo = i.stato === 'attivo';
  const piu = [];
  if (attivo) for (let k = (Math.floor(du.n / 5) + 1) * 5; piu.length < 3 && k <= 60; k += 5) piu.push(k);
  const prezzo = (n) => euro(Math.round(((du.n ? du.lez + (n - du.n) * c.prezzo : n * c.prezzo) + du.att) * 100) / 100);
  const fatte = du.n ? `${lezioni(du.n)} ${du.n === 1 ? 'fatta' : 'fatte'}` : '';
  const primo = du.totale > 0
    ? `<button type="button" class="cdv-opz-primo" data-paga-n="${du.n}"><span>Paga il saldo</span><b>${euro(du.totale)}</b><small>${[fatte, du.att ? 'lezioni precedenti scelte' : ''].filter(Boolean).join(' e ')}</small></button>`
    : '';
  const altre = piu.map((n) => `<button type="button" data-paga-n="${n}"><b>${lezioni(n)}</b><span>${prezzo(n)}</span>${du.n ? `<small>${du.n} ${du.n === 1 ? 'fatta' : 'fatte'} + ${n - du.n} in anticipo</small>` : ''}</button>`).join('');
  const perche = 'così non ci pensi a ogni lezione';
  return `<div class="cdv-opz" data-corso="${esc(c.id)}" data-arretrate="${du.att ? 1 : 0}" hidden>
    ${primo}
    ${altre ? `<p class="cdv-opz-su">${du.totale > 0 ? 'Oppure paga più lezioni insieme' : 'Quante lezioni vuoi pagare in anticipo?'}, ${perche}:</p><div class="cdv-opz-altre">${altre}</div>` : ''}
    <p class="cdv-nota">Paghi con carta, Apple Pay o Google Pay${d.bonificoStripe ? ' oppure con un bonifico' : ''}.${d.fatturaAutomatica ? ' La fattura ti arriva da sola per email.' : ''}</p>
    <button type="button" class="cdv-opz-chiudi" data-paga-chiudi>Annulla</button>
    <p class="cdv-errore" role="alert"></p>
  </div>`;
}
function attivaPaga(contenitore) {
  contenitore.querySelectorAll('[data-paga-apri]').forEach((apri) => {
    const box = apri.closest('.cdv-soldi')?.querySelector('.cdv-opz');
    if (!box) return;
    apri.addEventListener('click', () => { box.hidden = false; apri.hidden = true; box.querySelector('button')?.focus(); });
    box.querySelector('[data-paga-chiudi]').addEventListener('click', () => { box.hidden = true; apri.hidden = false; });
    box.querySelectorAll('[data-paga-n]').forEach((b) => b.addEventListener('click', async () => {
      box.querySelectorAll('button').forEach((x) => { x.disabled = true; });
      const testo = b.innerHTML;
      b.innerHTML = '<span>Apro il pagamento…</span>';
      const r = await fetch('/api/aula/paga', { method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ corso: box.dataset.corso, lezioni: Number(b.dataset.pagaN), arretrate: box.dataset.arretrate === '1' }) }).catch(() => null);
      const esito = r ? await r.json().catch(() => ({})) : {};
      if (esito.url) { location.href = esito.url; return; }
      b.innerHTML = testo;
      box.querySelectorAll('button').forEach((x) => { x.disabled = false; });
      box.querySelector('.cdv-errore').textContent = esito.errore || 'Il pagamento non si è aperto. Riprova fra poco.';
    }));
  });
}

const quandoLezione = (l) => (l.senzaData ? 'prima dell’Aula' : data(l.giorno));
function registro(i) {
  const gm = i.vistaGm ? '?gm=1' : '';
  if (!i.lezioni.length) return '<p class="cdv-nota">Le lezioni compaiono qui dopo la prima, con argomenti, video e PDF.</p>';
  // Lezioni dello storico (svolte prima dell'Aula, inserite da Carmine): niente «in arrivo», e senza data vera «prima dell'Aula».
  const vuoto = (l) => (l.prima ? '<span class="cdv-arrivo">—</span>' : '<span class="cdv-arrivo">in arrivo</span>');
  const righe = i.lezioni.map((l) => `<tr><td class="cdv-n">${l.n ?? ''}</td>
    <td class="cdv-t">${l.contenuto ? esc(l.contenuto) : l.prima ? 'Lezione svolta prima dell’Aula' : '<span class="cdv-attesa">Argomenti in arrivo</span>'}<small>${esc(quandoLezione(l))}${l.ore > 1 ? ` · ${l.ore} ore` : ''}</small></td>
    <td class="cdv-c">${l.video ? `<a class="cdv-tasto" href="/aula/video/${esc(l.id)}${gm}" target="_blank" rel="noopener" aria-label="Video della lezione ${l.n ?? ''}">${VIDEO}</a>` : vuoto(l)}</td>
    <td class="cdv-c">${l.pdf ? `<a class="cdv-tasto" href="${esc(l.pdf)}" target="_blank" rel="noopener" aria-label="PDF della lezione ${l.n ?? ''}">${PDF}</a>` : vuoto(l)}</td></tr>`).join('');
  return `<table class="cdv-registro"><thead><tr><th scope="col">N°</th><th scope="col">Che cosa abbiamo fatto</th><th scope="col" class="cdv-c">Video</th><th scope="col" class="cdv-c">PDF</th></tr></thead><tbody>${righe}</tbody></table>`;
}
// Lezioni svolte prima dell'iscrizione (solo gruppi): lo studente sceglie quali sbloccare (una, alcune o tutte)
// oppure continua da dove è. Le lezioni scelte si aprono quando arriva il bonifico; l'importo compare solo nella scheda del pagamento.
const chiaveContinua = (i) => 'cdv-precedenti-' + i.corso.id;
function precedenti(i) {
  const p = i.precedenti || [];
  if (!p.length || i.stato !== 'attivo') return '';
  const libere = p.filter((l) => !l.richiesta), chieste = p.filter((l) => l.richiesta);
  let chiuso = false;
  try { chiuso = !chieste.length && localStorage.getItem(chiaveContinua(i)) === String(p.length); } catch { /* niente */ }
  const righe = p.map((l) => `<li${l.richiesta ? ' class="chiesta"' : ''}><label>
    ${l.richiesta ? '<span class="cdv-attesa-b">In attesa del bonifico</span>' : `<input type="checkbox" value="${esc(l.id)}">`}
    <span class="cdv-pn">${l.n ?? ''}</span><span class="cdv-pt">${l.contenuto ? esc(l.contenuto) : 'Lezione'}<small>${esc(quandoLezione(l))}</small></span></label></li>`).join('');
  return `<section class="cdv-prec"${chiuso ? ' data-chiuso' : ''}>
    <div class="cdv-prec-testa"><b>Lezioni prima della tua iscrizione</b><span>${lezioni(p.length)}</span></div>
    <button type="button" class="cdv-prec-mostra" data-mostra>Mostra</button>
    <div class="cdv-prec-corpo">
      <p class="cdv-nota">${libere.length ? `Il corso era già iniziato quando ti sei iscritto. Scegli le lezioni da sbloccare, ${euro(i.prezzoArretrata)} l'una, oppure continua da dove sei. Le lezioni scelte si aprono, con video e PDF, appena sono pagate.` : 'Le lezioni scelte si aprono, con video e PDF, appena sono pagate. Si pagano con il saldo qui sopra.'}</p>
      ${libere.length > 1 ? '<button type="button" class="cdv-prec-tutte" data-tutte>Seleziona tutte</button>' : ''}
      <ul class="cdv-prec-lista">${righe}</ul>
      <div class="cdv-prec-scelte">${libere.length ? '<button type="button" class="pieno" data-sblocca disabled>Scegli le lezioni</button>' : ''}
        ${chieste.length ? '<button type="button" data-ritira>Annulla la richiesta</button>' : '<button type="button" data-continua>Continua da dove sei</button>'}</div>
    </div>
  </section>`;
}
function attivaPrecedenti(contenitore, i, dopo) {
  const box = contenitore.querySelector('.cdv-prec');
  if (!box) return;
  const prezzo = i.prezzoArretrata;
  const caselle = [...box.querySelectorAll('input[type="checkbox"]')];
  const tasto = box.querySelector('[data-sblocca]');
  const scelte = () => caselle.filter((c) => c.checked);
  const aggiorna = () => {
    const n = scelte().length;
    if (tasto) { tasto.disabled = !n; tasto.textContent = n ? `Sblocca ${lezioni(n)} · ${euro(n * prezzo)}` : 'Scegli le lezioni'; }
    const t = box.querySelector('[data-tutte]');
    if (t) t.textContent = n === caselle.length ? 'Togli la selezione' : 'Seleziona tutte';
  };
  caselle.forEach((c) => c.addEventListener('change', aggiorna));
  box.querySelector('[data-tutte]')?.addEventListener('click', () => { const tutte = scelte().length < caselle.length; caselle.forEach((c) => { c.checked = tutte; }); aggiorna(); });
  box.querySelector('[data-continua]')?.addEventListener('click', () => {
    try { localStorage.setItem(chiaveContinua(i), String(i.precedenti.length)); } catch { /* niente */ }
    box.setAttribute('data-chiuso', '');
  });
  box.querySelector('[data-mostra]').addEventListener('click', () => {
    try { localStorage.removeItem(chiaveContinua(i)); } catch { /* niente */ }
    box.removeAttribute('data-chiuso');
  });
  const chiedi = (testo, si, percorso, corpo) => {
    box.querySelector('.cdv-conferma')?.remove();
    const c = document.createElement('div');
    c.className = 'cdv-conferma';
    c.innerHTML = `<p>${testo}</p><div><button type="button" class="ok">${si}</button><button type="button">Indietro</button></div><p class="cdv-errore" role="alert"></p>`;
    box.querySelector('.cdv-prec-scelte').after(c);
    const [ok, no] = c.querySelectorAll('button');
    no.addEventListener('click', () => c.remove());
    ok.addEventListener('click', async () => {
      ok.disabled = true;
      const r = await fetch(percorso, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ corso: i.corso.id, ...corpo }) }).catch(() => null);
      if (!r?.ok) { ok.disabled = false; c.querySelector('.cdv-errore').textContent = 'Non riuscito. Riprova fra poco.'; return; }
      dopo();
      scrollTo({ top: 0, behavior: 'smooth' });
    });
  };
  tasto?.addEventListener('click', () => {
    const n = scelte().length;
    chiedi(`Sblocchi ${lezioni(n)}. Dopo la conferma si aggiungono al saldo qui sopra: le lezioni si aprono appena sono pagate.`, 'Conferma',
      '/api/aula/sblocca', { lezioni: scelte().map((c) => c.value) });
  });
  box.querySelector('[data-ritira]')?.addEventListener('click', () => chiedi('Annulli la richiesta delle lezioni in attesa del bonifico?', 'Sì, annulla', '/api/aula/sblocca-annulla', {}));
  aggiorna();
}

function rigaGoogle(d) {
  return `<div class="cdv-google" id="cdv-google"><span>I video si aprono su Google Drive con questa email Google: <b>${esc(d.studente.google)}</b></span></div>`;
}
// Avvisi sopra il registro: quando compaiono PDF e video e come si apre il video la prima volta.
const avvisi = () => `<ul class="cdv-avvisi">
  <li>PDF e video compaiono qui da soli dopo la lezione: possono servire alcuni minuti.</li>
  <li>La prima volta che apri un video, Google ti chiede di chiedere l'accesso: premi «Richiedi accesso». Il sito accetta la richiesta da solo dopo qualche secondo (di solito una ventina); poi ricarica la pagina del video.</li>
</ul>`;

// Tutto il corso in un blocco: saldo, pagamento, registro già aperto, pagamenti. Uguale nell'Account e nella pagina del corso.
function corpoCorso(d, i, account) {
  const c = i.corso, attivo = i.stato === 'attivo';
  if (i.vistaGm) return corpoGm(i, account);
  const pagamenti = (d.pagamenti || []).filter((p) => p.corso === c.id);
  const h = account ? 'h3' : 'h2';
  return `${attivo ? `<a class="cdv-entra" href="/aula/entra/${esc(c.id)}" target="_blank" rel="noopener">${VIDEO} Entra in lezione</a>` : ''}
    <div class="cdv-soldi">${saldo(d, i)}${attesa(d, i)}</div>
    <${h} class="cdv-sez">Lezioni svolte <span>${i.lezioni.length}</span></${h}>
    ${i.lezioni.length ? avvisi() : ''}${precedenti(i)}${registro(i)}
    ${i.lezioni.some((l) => l.video) || attivo ? rigaGoogle(d) : ''}
    ${pagamenti.length ? `<${h} class="cdv-sez">Pagamenti</${h}><ul class="cdv-pagamenti">${pagamenti.map((p) => `<li><span>${esc(data(p.data))} · ${esc(p.come || 'bonifico')}</span><b>${euro(p.importo)}</b></li>`).join('')}</ul>` : ''}
    ${attivo ? '<p class="cdv-fine"><button type="button" class="cdv-lascia" data-cdv-lascia>Lascio il corso</button></p>' : ''}`;
}
function attivaCorpo(contenitore, d, i, dopo) {
  if (i.vistaGm) return;
  confermaLascia(contenitore, i.corso.id, dopo);
  attivaPrecedenti(contenitore, i, dopo);
  attivaPaga(contenitore);
}
// Ritorno da Stripe: la sessione va al sito, che controlla subito l'esito; poi l'indirizzo torna pulito.
const sessioneRitorno = () => new URLSearchParams(location.search).get('sessione');
function togliSessione() {
  const u = new URL(location.href);
  if (!u.searchParams.has('sessione')) return;
  u.searchParams.delete('sessione');
  history.replaceState(null, '', u.pathname + u.search + u.hash);
}
function avvisoRitorno(d, i) {
  if (!sessioneRitorno()) return '';
  const pagato = (d.pagamenti || []).some((p) => p.corso === i.corso.id && Date.now() - Date.parse(p.data + 'T23:59:59') < 864e5);
  const inAttesa = (d.attesa || []).some((x) => x.corso === i.corso.id);
  return `<p class="cdv-ritorno" role="status">${inAttesa ? 'Bonifico registrato: risulta pagato appena arriva l’importo.' : pagato ? 'Pagamento ricevuto, grazie!' : 'Se hai completato il pagamento, fra poco lo trovi qui.'}</p>`;
}

// ---------- account GM: fa parte di tutti i corsi e sceglie quale controllare (17/12/2026, Carmine) ----------
// Il registro è quello che vede un iscritto, con tutte le lezioni del corso; niente saldo, pagamenti né «Lascio il corso».
const CHIAVE_GM = 'cdv-gm-corso';
const corsoGm = () => { try { return localStorage.getItem(CHIAVE_GM) || ''; } catch { return ''; } };
function sceltaGm(d) {
  const corsi = d.gm.corsi || [];
  const gruppo = (titolo, lista) => (lista.length ? `<optgroup label="${titolo}">${lista.map((c) => `<option value="${esc(c.id)}"${c.id === d.gm.scelto ? ' selected' : ''}>${esc(c.nome)}${c.materia && !c.nome.includes(c.materia) ? ' · ' + esc(c.materia) : ''} (${c.iscritti} ${c.iscritti === 1 ? 'iscritto' : 'iscritti'}, ${lezioni(c.lezioni)})</option>`).join('')}</optgroup>` : '');
  return `<label class="cdv-gm-scelta"><span class="cdv-gm-eti">Vista GM</span><span class="cdv-gm-su">Corso da controllare</span>
    <select data-gm-corso>${gruppo('Gruppi attivi', corsi.filter((c) => c.tipo === 'gruppo' && c.stato !== 'chiuso'))}${gruppo('Gruppi chiusi', corsi.filter((c) => c.tipo === 'gruppo' && c.stato === 'chiuso'))}${gruppo('Individuali', corsi.filter((c) => c.tipo !== 'gruppo'))}</select></label>`;
}
function attivaSceltaGm(contenitore, ricarica) {
  contenitore.querySelector('[data-gm-corso]')?.addEventListener('change', (e) => {
    try { localStorage.setItem(CHIAVE_GM, e.target.value); } catch { /* niente */ }
    ricarica(e.target.value);
  });
}
function corpoGm(i, account) {
  const h = account ? 'h3' : 'h2', l = i.lezioni;
  const senzaPdf = l.filter((x) => !x.pdf && !x.prima).length, senzaVideo = l.filter((x) => !x.video && !x.prima).length;
  const controllo = !l.length ? 'Nessuna lezione registrata.'
    : !senzaPdf && !senzaVideo ? 'Tutte le lezioni hanno PDF e video.'
    : [senzaPdf ? `${senzaPdf === 1 ? '1 lezione' : senzaPdf + ' lezioni'} senza PDF` : '', senzaVideo ? `${senzaVideo === 1 ? '1 lezione' : senzaVideo + ' lezioni'} senza video` : ''].filter(Boolean).join(' · ') + '.';
  return `${i.corso.meet ? `<a class="cdv-entra" href="/aula/entra/${esc(i.corso.id)}?gm=1" target="_blank" rel="noopener">${VIDEO} Entra in lezione</a>
    <p class="cdv-nota cdv-gm-nota">Da qui entri nella stanza senza registrare la lezione: la lezione la conta «Apri l'aula» dal pannello.</p>` : ''}
    <div class="cdv-gm-quadro"><p><b>${i.iscritti.length ? (i.iscritti.length === 1 ? '1 iscritto' : i.iscritti.length + ' iscritti') : 'Nessun iscritto'}</b>${i.iscritti.length ? ': ' + esc(i.iscritti.join(', ')) : ''}</p>
      <p class="${senzaPdf || senzaVideo ? 'cdv-gm-manca' : 'cdv-gm-ok'}">${esc(controllo)}</p></div>
    <${h} class="cdv-sez">Lezioni svolte <span>${l.length}</span></${h}>
    ${registro(i)}`;
}

// ---------- riquadro dell'Account: il corso intero, già aperto ----------
export async function riquadroAccount(contenitore, gm = corsoGm()) {
  const d = await leggi(undefined, gm);
  if (d.gm) return riquadroGm(contenitore, d);
  const corsi = d.errore ? [] : visibili(d);
  contenitore.hidden = !corsi.length;
  contenitore.innerHTML = corsi.map((i) => {
    const c = i.corso;
    return `<section class="cdv-riquadro" data-corso="${esc(c.id)}">
      <div class="cdv-testa"><span class="cdv-su">${c.tipo === 'gruppo' ? 'Il tuo corso dal vivo' : 'Le tue lezioni individuali'}</span>
        <a class="cdv-apri" href="/corso-dal-vivo?c=${esc(c.id)}">Apri a tutta pagina</a></div>
      <h2 class="cdv-nome">${titolo(c)}</h2>
      ${c.orari ? `<p class="cdv-orari">${esc(c.orari)} · su Google Meet</p>` : ''}
      ${avvisoRitorno(d, i)}${corpoCorso(d, i, true)}
    </section>`;
  }).join('');
  contenitore.querySelectorAll('.cdv-riquadro').forEach((r) => {
    const i = corsi.find((x) => x.corso.id === r.dataset.corso);
    attivaCorpo(r, d, i, () => riquadroAccount(contenitore));
  });
  if (corsi.length && location.hash === '#corso-dal-vivo') contenitore.scrollIntoView();
}

async function riquadroGm(contenitore, d) {
  const i = d.iscrizioni[0];
  contenitore.hidden = false;
  contenitore.innerHTML = `<section class="cdv-riquadro cdv-gm">
    <div class="cdv-testa"><span class="cdv-su">Corsi dal vivo</span>${i ? `<a class="cdv-apri" href="/corso-dal-vivo?c=${esc(i.corso.id)}">Apri a tutta pagina</a>` : ''}</div>
    ${d.gm.corsi.length ? sceltaGm(d) : '<p class="cdv-nota">Nell\'Aula non c\'è ancora nessun corso.</p>'}
    ${i ? `<h2 class="cdv-nome">${titolo(i.corso)}</h2>${i.corso.orari ? `<p class="cdv-orari">${esc(i.corso.orari)} · su Google Meet</p>` : ''}${corpoCorso(d, i, true)}` : ''}
  </section>`;
  attivaSceltaGm(contenitore, (id) => riquadroAccount(contenitore, id));
  if (location.hash === '#corso-dal-vivo') contenitore.scrollIntoView();
}

// ---------- pagina del corso ----------
export async function paginaCorso(contenitore, gm) {
  const voluto = new URLSearchParams(location.search).get('c');
  const d = await leggi(sessioneRitorno(), gm ?? voluto ?? corsoGm());
  const qui = encodeURIComponent(location.pathname + location.search);
  if (d.errore === 'accesso') {
    contenitore.innerHTML = `<h1>Corso dal vivo</h1><div class="cdv-avviso"><p>Per vedere il tuo corso accedi con l'account del sito.</p><div class="cdv-azioni"><a class="bottone-primario" href="/accedi?dopo=${qui}">Accedi</a></div></div>`;
    return;
  }
  if (d.errore) { contenitore.innerHTML = '<h1>Corso dal vivo</h1><p class="cdv-nota">La pagina non risponde in questo momento. Riprova fra poco.</p>'; return; }
  if (d.gm) {
    const i = d.iscrizioni[0];
    contenitore.innerHTML = `<a class="cdv-indietro" href="/account#corso-dal-vivo">‹ Il tuo account</a>
      <p class="sopratitolo">Corsi dal vivo</p>${d.gm.corsi.length ? sceltaGm(d) : ''}
      ${i ? `<h1>${titolo(i.corso)}</h1>${i.corso.orari ? `<p class="cdv-orari">${esc(i.corso.orari)} · su Google Meet</p>` : ''}${corpoCorso(d, i, false)}` : '<h1>Corsi dal vivo</h1><p class="cdv-nota">Nell\'Aula non c\'è ancora nessun corso.</p>'}`;
    if (i) document.title = `${i.corso.nome} · Corso dal vivo`;
    attivaSceltaGm(contenitore, (id) => { history.replaceState(null, '', '/corso-dal-vivo?c=' + encodeURIComponent(id)); paginaCorso(contenitore, id); });
    return;
  }
  const tutte = d.iscrizioni || [];
  const i = tutte.find((x) => x.corso.id === voluto) || (tutte.length === 1 ? tutte[0] : visibili(d).length === 1 ? visibili(d)[0] : null);
  if (!tutte.length) {
    contenitore.innerHTML = '<h1>Corso dal vivo</h1><div class="cdv-avviso"><p>Con questo account non risulti iscritto a un corso dal vivo. Se Carmine ti ha mandato il link del gruppo, aprilo da qui dopo aver fatto l\'accesso.</p><div class="cdv-azioni"><a class="bottone-secondario" href="/corsi-di-gruppo">Come funzionano i corsi di gruppo</a></div></div>';
    return;
  }
  if (!i) {
    contenitore.innerHTML = '<p class="sopratitolo">Corsi dal vivo</p><h1>I tuoi corsi</h1><ul class="cdv-pagamenti">' + tutte.map((x) => `<li><a href="/corso-dal-vivo?c=${esc(x.corso.id)}">${titolo(x.corso)}</a><span>${esc(stato(x).etichetta)}</span></li>`).join('') + '</ul>';
    return;
  }
  const c = i.corso;
  contenitore.innerHTML = `<a class="cdv-indietro" href="/account#corso-dal-vivo">‹ Il tuo account</a>
    <p class="sopratitolo">${c.tipo === 'gruppo' ? 'Corso dal vivo' : 'Lezioni individuali'}</p><h1>${titolo(c)}</h1>
    ${c.orari ? `<p class="cdv-orari">${esc(c.orari)} · su Google Meet</p>` : ''}
    ${avvisoRitorno(d, i)}${corpoCorso(d, i, false)}
    <p class="cdv-nota" style="margin-top:1.4rem">Per qualsiasi cosa scrivi a Carmine su <a href="https://wa.me/${esc(d.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>.</p>`;
  document.title = `${c.nome} · Corso dal vivo`;
  togliSessione();
  attivaCorpo(contenitore, d, i, () => paginaCorso(contenitore));
}

// Riassunto per il richiamo nell'indice e nella striscia del telefono (src/scripts/richiamo-corso.mjs).
export function riassunto(i) {
  const s = stato(i), du = dovuto(i);
  return { colore: s.colore, etichetta: s.etichetta, totale: du.totale, testoTotale: euro(du.totale), urgente: urgente(i) };
}
