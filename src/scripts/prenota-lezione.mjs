// Riquadro «Prenota una lezione» della pagina Account (22/12/2026, richiesta di Carmine): lo studente con un corso individuale
// sceglie da solo giorno e ora, senza pagare; disdice da qui fino all'inizio. Al computer la scelta è una tabella della settimana
// (richiesta di Carmine dello stesso giorno), al telefono giorni a pillole e ore del giorno scelto. Dati da /api/aula/orario (worker/aula-orario-api.mjs).
// In prova lo vedono solo gli account GM: per tutti gli altri l'API risponde «non attivo» e il riquadro resta nascosto.
// Proposta di spostamento (25/12/2026, richiesta di Carmine): quando Carmine sposta una lezione dal pannello, in cima al riquadro
// compare la proposta con «Conferma» e «Rifiuta» (/api/aula/orario/proposta). Se lo studente rifiuta, la lezione torna nell'ora di prima.
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BREVI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const giornoSett = (g) => new Date(g + 'T12:00:00Z').getUTCDay();
const giornoLungo = (g) => `${GIORNI[giornoSett(g)]} ${+g.slice(8)} ${MESI[+g.slice(5, 7) - 1]}`;
const due = (n) => String(n).padStart(2, '0');
const fascia = (k) => `${k.slice(11)}:00-${due(+k.slice(11) + 1)}:00`;
const giornoPiu = (g, n) => new Date(Date.parse(g + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const lunediDi = (g) => giornoPiu(g, -((giornoSett(g) + 6) % 7));
const mese = (g) => MESI[+g.slice(5, 7) - 1];
// «22 – 27 dicembre», «28 dicembre – 2 gennaio»
const titoloSett = (a, b) => (a.slice(0, 7) === b.slice(0, 7) ? `${+a.slice(8)} – ${+b.slice(8)} ${mese(b)}` : `${+a.slice(8)} ${mese(a)} – ${+b.slice(8)} ${mese(b)}`);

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
  // sett = settimana mostrata nella tabella del computer (0 = quella in corso)
  // rifiuto = proposta di cui si sta chiedendo conferma del rifiuto (solo quando rifiutare annulla la lezione)
  const S = { giorno: '', scelta: '', corso: '', disdetta: '', avviso: '', errore: '', attesa: false, sett: null, rifiuto: '' };
  const quando = (k) => `${giornoLungo(k.slice(0, 10))}, ${fascia(k)}`;

  // Al computer: tabella della settimana, giorni in colonna e ore in riga, come l'orario che vede Carmine nell'Aula.
  // Un'ora libera è un tasto; le ore prese da altri, tolte o passate restano caselle vuote.
  function tabella(mie) {
    const oggi = (d.adesso || new Date().toISOString()).slice(0, 10), primo = lunediDi(oggi);
    const quante = Math.max(1, Number(d.regole?.settimane) || 1);
    const liberi = new Set(d.liberi), prenotate = new Map(mie.map((m) => [m.k, m]));
    // ore di prima delle lezioni spostate da Carmine: restano dello studente finché non risponde
    const diPrima = new Set(mie.filter((m) => m.prima && !m.annulla).map((m) => m.prima));
    const piene = [...liberi, ...prenotate.keys(), ...diPrima];
    if (S.sett == null) { // si apre sulla prima settimana in cui c'è qualcosa da vedere
      const i = Math.min(...piene.map((k) => Math.round((Date.parse(lunediDi(k.slice(0, 10))) - Date.parse(primo)) / (7 * 864e5))));
      S.sett = Number.isFinite(i) ? i : 0;
    }
    S.sett = Math.max(0, Math.min(quante - 1, S.sett));
    const lun = giornoPiu(primo, 7 * S.sett);
    const sett = new Set([...(d.giorni?.length ? d.giorni : [1, 2, 3, 4, 5, 6]), ...piene.map((k) => giornoSett(k.slice(0, 10)))]);
    const giorni = [0, 1, 2, 3, 4, 5, 6].map((i) => giornoPiu(lun, i)).filter((g) => sett.has(giornoSett(g)));
    const ore = [...new Set([...(d.ore || []), ...piene.map((k) => +k.slice(11))])].sort((x, y) => x - y);
    const casella = (g, h) => {
      const k = `${g}T${due(h)}`, quando = `${giornoLungo(g)}, ${fascia(k)}`;
      if (prenotate.has(k)) return prenotate.get(k).prima ? `<td><span class="pl-t-prop" title="${esc(quando)}, proposta da Carmine">Proposta</span></td>`
        : `<td><span class="pl-t-mia" title="${esc(quando)}">Prenotata</span></td>`;
      if (diPrima.has(k)) return `<td><span class="pl-t-mia" title="${esc(quando)}">Prenotata</span></td>`;
      if (liberi.has(k)) return `<td><button type="button" data-pl-ora="${k}" aria-pressed="${k === S.scelta}" aria-label="${esc(quando)}, libera">${k === S.scelta ? 'Scelta' : 'Libera'}</button></td>`;
      return '<td><span class="pl-t-no"></span></td>';
    };
    return `<div class="pl-sett"><button type="button" data-pl-sett="-1" aria-label="Settimana precedente"${S.sett <= 0 ? ' disabled' : ''}>‹</button>
        <b>${esc(titoloSett(giorni[0] || lun, giorni.at(-1) || giornoPiu(lun, 6)))}</b>
        <button type="button" data-pl-sett="1" aria-label="Settimana successiva"${S.sett >= quante - 1 ? ' disabled' : ''}>›</button></div>
      <table class="pl-tab"><caption>Ore della settimana ${esc(titoloSett(giorni[0] || lun, giorni.at(-1) || giornoPiu(lun, 6)))}</caption>
        <thead><tr><td></td>${giorni.map((g) => `<th scope="col"${d.feste?.[g] ? ' class="festa"' : g === oggi ? ' class="oggi"' : ''}>${BREVI[giornoSett(g)]}<b>${+g.slice(8)}</b>${d.feste?.[g] ? `<small>${esc(d.feste[g])}</small>` : ''}</th>`).join('')}</tr></thead>
        <tbody>${ore.map((h, i) => `<tr${i && h - ore[i - 1] > 1 ? ' class="stacco"' : ''}><th scope="row">${h}:00</th>${giorni.map((g) => casella(g, h)).join('')}</tr>`).join('')}</tbody></table>
      <p class="pl-legenda"><span class="l-lib">Libera</span><span class="l-mia">Prenotata da te</span>${mie.some((m) => m.prima) ? '<span class="l-prop">Proposta da Carmine</span>' : ''}<span class="l-no">Non disponibile</span></p>`;
  }

  function disegna() {
    const giorni = [...new Set(d.liberi.map((k) => k.slice(0, 10)))];
    if (!giorni.includes(S.giorno)) S.giorno = giorni[0] || '';
    const ore = d.liberi.filter((k) => k.startsWith(S.giorno));
    const mie = d.mie || [];
    el.hidden = false;
    el.innerHTML = `<section class="cdv-riquadro pl">
      <div class="cdv-testa"><span class="cdv-su">Prenota una lezione</span>${d.prova ? '<span class="cdv-stato giallo">In prova · account GM</span>' : ''}</div>
      ${S.avviso ? `<p class="pl-ok" role="status">${esc(S.avviso)}</p>` : ''}
      ${mie.filter((m) => m.prima).map((m) => `<div class="pl-prop" role="group" aria-label="Proposta di spostamento">
        <p class="pl-prop-t">Carmine propone di spostare la lezione${m.materia ? ' di ' + esc(m.materia) : ''}</p>
        <div class="pl-prop-ore"><p><small>Ora di prima</small><b>${esc(giornoLungo(m.prima.slice(0, 10)))}</b><span>${fascia(m.prima)}</span></p>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <p class="nuova"><small>Nuova ora</small><b>${esc(giornoLungo(m.k.slice(0, 10)))}</b><span>${fascia(m.k)}</span></p></div>
        <p class="pl-prop-n">${m.annulla ? 'L’ora di prima è già passata. Se rifiuti, la lezione viene annullata.' : 'Se rifiuti, la lezione resta nell’ora di prima.'}</p>
        <div class="pl-prop-tasti"><button type="button" class="ok" data-pl-prop="${esc(m.id)}" data-si="1"${S.attesa ? ' disabled' : ''}>Conferma</button>
          <button type="button" data-pl-prop="${esc(m.id)}" data-si="0"${S.rifiuto === m.id ? ' class="si"' : ''}${S.attesa ? ' disabled' : ''}>${S.rifiuto === m.id ? 'Confermi il rifiuto?' : 'Rifiuta'}</button></div>
      </div>`).join('')}
      ${mie.length ? `<h3 class="cdv-sez">Lezioni prenotate <span>${mie.length}</span></h3><ul class="pl-mie">${mie.map((m) => `<li><span><b>${esc(giornoLungo(m.k.slice(0, 10)))}</b>, ${fascia(m.k)}${m.materia ? ' · ' + esc(m.materia) : ''}${m.prima ? ' · <i class="pl-attesa">da confermare</i>' : ''}</span>
        ${m.disdici ? `<button type="button" data-pl-disdici="${esc(m.id)}"${S.disdetta === m.id ? ' class="si"' : ''}>${S.disdetta === m.id ? 'Confermi la disdetta?' : 'Disdici'}</button>` : '<small>in corso</small>'}</li>`).join('')}</ul>` : ''}
      <h3 class="cdv-sez">Scegli giorno e ora</h3>
      <p class="pl-avviso" role="note"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3.5 2.6 20h18.8L12 3.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 10v4.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.1" fill="currentColor"/></svg><span>La prenotazione è senza pagamento. Se hai un imprevisto puoi disdire da qui fino all’inizio della lezione. <b>Un’ora prenotata e non disdetta conta come lezione svolta.</b></span></p>
      ${giorni.length ? `<div class="pl-pc">${tabella(mie)}</div>
      <div class="pl-tel"><div class="pl-giorni" role="group" aria-label="Giorno">${giorni.map((g) => `<button type="button" data-pl-giorno="${g}" aria-pressed="${g === S.giorno}"><small>${BREVI[giornoSett(g)]}</small><b>${+g.slice(8)}</b><small>${MESI[+g.slice(5, 7) - 1].slice(0, 3)}</small></button>`).join('')}</div>
      <p class="pl-giorno-t">Ore libere di ${esc(giornoLungo(S.giorno))}</p>
      <div class="pl-ore" role="group" aria-label="Ora">${ore.map((k) => `<button type="button" data-pl-ora="${k}" aria-pressed="${k === S.scelta}">${k.slice(11)}:00</button>`).join('')}</div></div>`
    : '<p class="cdv-nota">In queste settimane non ci sono ore libere.</p>'}
      ${S.scelta ? `<div class="cdv-conferma"><p>Lezione di <b>${esc(giornoLungo(S.scelta.slice(0, 10)))}, ${fascia(S.scelta)}</b>.</p>
        ${d.corsi.length > 1 ? `<p><label>Corso <select data-pl-corso>${d.corsi.map((c) => `<option value="${esc(c.id)}"${c.id === S.corso ? ' selected' : ''}>${esc(c.materia || c.nome)}</option>`).join('')}</select></label></p>` : ''}
        <div><button type="button" class="ok" data-pl-conferma${S.attesa ? ' disabled' : ''}>Prenota</button><button type="button" data-pl-annulla>Annulla</button></div></div>` : ''}
      ${S.errore ? `<p class="pl-err" role="alert">${esc(S.errore)}</p>` : ''}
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
    if (b.dataset.plSett) { S.sett += Number(b.dataset.plSett); return disegna(); }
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
    if (b.dataset.plProp) { // risposta alla proposta di spostamento
      const id = b.dataset.plProp, accetta = b.dataset.si === '1', m = (d.mie || []).find((x) => x.id === id);
      if (!m) return;
      // rifiutare annulla la lezione solo se l'ora di prima è già passata: in quel caso il primo tocco chiede conferma
      if (!accetta && m.annulla && S.rifiuto !== id) { S.rifiuto = id; S.avviso = ''; return disegna(); }
      S.attesa = true; disegna();
      const r = await chiama('/api/aula/orario/proposta', { id, accetta });
      S.attesa = false; S.rifiuto = '';
      S.errore = r.errore || '';
      S.avviso = r.errore ? '' : r.esito === 'accettata' ? `Spostamento confermato: la lezione è ${quando(r.k)}.`
        : r.esito === 'annullata' ? 'Proposta rifiutata: la lezione è annullata.' : `Proposta rifiutata: la lezione resta ${quando(r.k)}.`;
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
