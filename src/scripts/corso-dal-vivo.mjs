// Corsi dal vivo dentro il sito: riquadro «Il tuo corso dal vivo» dell'Account e pagina /corso-dal-vivo.
// Dati da /api/aula/io (worker/aula.mjs): iscrizioni dello studente con il quadro dei pagamenti e il registro delle lezioni.
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euro = (n) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
const data = (g) => new Date(g + 'T12:00:00').toLocaleDateString('it-IT', { weekday: 'short', day: 'numeric', month: 'short' });
const lezioni = (n) => `${n} ${n === 1 ? 'lezione' : 'lezioni'}`;
const ibanSpazi = (x) => String(x || '').replace(/(.{4})/g, '$1 ').trim();
const VIDEO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>';
const PDF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg>';

export async function leggi() {
  const r = await fetch('/api/aula/io', { credentials: 'same-origin', cache: 'no-store' }).catch(() => null);
  if (!r) return { errore: 'rete' };
  if (r.status === 401) return { errore: 'accesso' };
  return r.ok ? r.json() : { errore: 'rete' };
}

// Un corso compare finché lo studente è iscritto, oppure se lo ha lasciato con lezioni ancora da pagare.
export const visibili = (d) => (d.iscrizioni || []).filter((i) => i.stato === 'attivo' || i.quadro.daPagare > 0);

function stato(i) {
  const q = i.quadro, c = i.corso, attivo = i.stato === 'attivo';
  const deve = q.colore === 'giallo' || q.colore === 'rosso' || q.arretrate?.daPagare > 0;
  if (deve) return { colore: q.colore === 'rosso' ? 'rosso' : 'giallo', etichetta: `${q.colore === 'rosso' ? 'In ritardo' : 'Da pagare'} · ${euro(importo(q))}` };
  if (!attivo) return { colore: 'uscito', etichetta: 'Corso lasciato' };
  if (c.tipo === 'individuale' && q.credito) return { colore: 'verde', etichetta: `Credito: ${lezioni(q.credito)}` };
  return { colore: 'verde', etichetta: 'In regola' };
}
function tacche(i, colore) {
  const c = i.corso, q = i.quadro;
  if (c.tipo !== 'gruppo') return '';
  const piene = colore === 'verde' ? q.verso : c.ogni;
  return `<div class="cdv-tacche ${colore}" role="img" aria-label="${piene} di ${c.ogni}">${Array.from({ length: c.ogni }, (_, k) => `<span${k < piene ? ' class="piena"' : ''}></span>`).join('')}</div>`;
}
// Che cosa c'è da pagare: lezioni del corso e lezioni precedenti all'iscrizione sbloccate.
const scaduto = (q) => q.colore === 'giallo' || q.colore === 'rosso';
// Importo da mostrare: con lezioni scadute tutto il dovuto; altrimenti solo le lezioni precedenti chieste.
const importo = (q) => scaduto(q) ? q.daPagare : (q.arretrate?.daPagare || 0);
function voci(q) {
  const v = [];
  if (q.nonPagate && scaduto(q)) v.push(`${lezioni(q.nonPagate)} da ${euro(q.prezzo)}`);
  const att = q.arretrate?.daPagare || 0;
  if (att) { const n = Math.round(att / (q.arretrate.prezzo || 12)); v.push(`${n} ${n === 1 ? 'lezione precedente' : 'lezioni precedenti'} da sbloccare`); }
  return v.join(' e ') || 'saldo';
}
function nota(i, s) {
  const c = i.corso, q = i.quadro;
  if ((s.colore === 'giallo' || s.colore === 'rosso') && scaduto(q)) { const t = voci(q); return `${t[0].toUpperCase() + t.slice(1)}. IBAN e causale sono nella pagina del corso.`; }
  if (s.colore === 'giallo') return `${voci(q)[0].toUpperCase() + voci(q).slice(1)}: si aprono quando arriva il bonifico. IBAN e causale sono nella pagina del corso.`;
  if (c.tipo === 'individuale') return q.credito ? `A ogni lezione il credito scende di 1.` : `${euro(q.prezzo)} a lezione. Si possono pagare anche più lezioni insieme.`;
  return q.verso ? `Sei a ${lezioni(q.verso)} su ${c.ogni}. Il pagamento arriva dopo la ${c.ogni}ª.` : 'Nessuna lezione da pagare.';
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

// ---------- riquadro dell'Account ----------
export async function riquadroAccount(contenitore) {
  const d = await leggi();
  const corsi = d.errore ? [] : visibili(d);
  contenitore.hidden = !corsi.length;
  contenitore.innerHTML = corsi.map((i) => {
    const c = i.corso, s = stato(i), attivo = i.stato === 'attivo';
    return `<section class="cdv-riquadro" data-corso="${esc(c.id)}">
      <div class="cdv-testa"><span class="cdv-su">${c.tipo === 'gruppo' ? 'Il tuo corso dal vivo' : 'Le tue lezioni individuali'}</span><span class="cdv-stato ${s.colore}">${esc(s.etichetta)}</span></div>
      <h2 class="cdv-nome">${titolo(c)}</h2>
      ${tacche(i, s.colore)}
      <p class="cdv-nota">${esc(nota(i, s))}</p>
      ${attivo ? `<a class="cdv-entra" href="/aula/entra/${esc(c.id)}" target="_blank" rel="noopener">${VIDEO} Entra in lezione</a>` : ''}
      <div class="cdv-piede"><a href="/corso-dal-vivo?c=${esc(c.id)}">${s.colore === 'giallo' || s.colore === 'rosso' ? 'Come pagare, video e PDF' : `Lezioni svolte: video e PDF (${i.lezioni.length})`}</a>
      ${attivo ? '<button type="button" class="cdv-lascia" data-cdv-lascia>Lascio il corso</button>' : ''}</div>
    </section>`;
  }).join('');
  contenitore.querySelectorAll('.cdv-riquadro').forEach((r) => confermaLascia(r, r.dataset.corso, () => riquadroAccount(contenitore)));
  if (corsi.length && location.hash === '#corso-dal-vivo') contenitore.scrollIntoView();
}

// ---------- pagina del corso ----------
function coordinate(d, i) {
  const riga = (su, valore, copia) => `<div class="cdv-copia"><span><small>${esc(su)}</small><b>${esc(valore)}</b></span><button type="button" data-copia="${esc(copia)}">Copia</button></div>`;
  return (d.iban ? riga(`IBAN · ${d.intestatario}`, ibanSpazi(d.iban), d.iban) : '') + riga('Causale', i.causale, i.causale);
}
function scheda(d, i) {
  const c = i.corso, q = i.quadro, s = stato(i);
  if (s.colore === 'giallo' || s.colore === 'rosso') {
    return `<div class="cdv-scheda ${s.colore}"><div class="cdv-scheda-testa"><b>${s.colore === 'rosso' ? 'In ritardo' : 'Da pagare'}</b><strong>${euro(importo(q))}</strong></div>
      <p class="cdv-nota">${(() => { const t = voci(q); return t[0].toUpperCase() + t.slice(1); })()}, con bonifico.</p>${coordinate(d, i)}
      <p class="cdv-nota">${q.arretrate?.daPagare ? 'Le lezioni precedenti si aprono quando arriva il bonifico. ' : ''}Quando il bonifico arriva questa scheda torna verde da sola.</p></div>`;
  }
  if (i.stato !== 'attivo') return `<div class="cdv-scheda"><div class="cdv-scheda-testa"><b>Corso lasciato il ${esc(data(i.al))}</b><span>saldato</span></div></div>`;
  if (c.tipo === 'individuale') {
    return `<div class="cdv-scheda"><div class="cdv-scheda-testa"><b>${q.credito ? `Credito: ${lezioni(q.credito)} già ${q.credito === 1 ? 'pagata' : 'pagate'}` : 'In regola'}</b><span>${lezioni(q.fatte)} ${q.fatte === 1 ? 'fatta' : 'fatte'}</span></div>
      <p class="cdv-nota">${q.credito ? 'A ogni lezione il credito scende di 1. ' : ''}Per pagare altre lezioni: ${euro(q.prezzo)} l'una, anche più insieme.</p>
      <details><summary>IBAN e causale</summary>${coordinate(d, i)}</details></div>`;
  }
  const pagate = Math.min(q.fatte, Math.floor((Math.max(0, q.pagato - (q.arretrate?.importo || 0)) + 0.005) / q.prezzo));
  const arr = '';
  return `<div class="cdv-scheda"><div class="cdv-scheda-testa"><b>In regola</b><span>${lezioni(q.fatte)} ${q.fatte === 1 ? 'fatta' : 'fatte'} · ${pagate} ${pagate === 1 ? 'pagata' : 'pagate'}</span></div>
    ${tacche(i, 'verde')}<p class="cdv-nota">${esc(nota(i, s))}${q.verso ? ` Sono ${euro(c.ogni * q.prezzo)} per ${c.ogni} lezioni.` : ''}${esc(arr)}</p>
    ${q.verso || arr ? `<details><summary>Vuoi pagare in anticipo?</summary>${coordinate(d, i)}</details>` : ''}</div>`;
}
function registro(i) {
  if (!i.lezioni.length) return '<p class="cdv-nota">Le lezioni compaiono qui dopo la prima: numero, argomenti, video e PDF.</p>';
  const righe = i.lezioni.map((l) => `<tr><td class="cdv-n">${l.n ?? ''}</td>
    <td class="cdv-t">${l.contenuto ? esc(l.contenuto) : '<span class="cdv-attesa">Argomenti in arrivo</span>'}<small>${esc(data(l.giorno))}</small></td>
    <td class="cdv-c">${l.video ? `<a class="cdv-tasto" href="/aula/video/${esc(l.id)}" target="_blank" rel="noopener" aria-label="Video della lezione ${l.n ?? ''}">${VIDEO}</a>` : '<span class="cdv-arrivo">in arrivo</span>'}</td>
    <td class="cdv-c">${l.pdf ? `<a class="cdv-tasto" href="${esc(l.pdf)}" target="_blank" rel="noopener" aria-label="PDF della lezione ${l.n ?? ''}">${PDF}</a>` : '<span class="cdv-arrivo">in arrivo</span>'}</td></tr>`).join('');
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
    <span class="cdv-pn">${l.n ?? ''}</span><span class="cdv-pt">${l.contenuto ? esc(l.contenuto) : 'Lezione'}<small>${esc(data(l.giorno))}</small></span></label></li>`).join('');
  return `<section class="cdv-prec"${chiuso ? ' data-chiuso' : ''}>
    <div class="cdv-prec-testa"><b>Lezioni prima della tua iscrizione</b><span>${lezioni(p.length)}</span></div>
    <button type="button" class="cdv-prec-mostra" data-mostra>Mostra</button>
    <div class="cdv-prec-corpo">
      <p class="cdv-nota">${libere.length ? `Il corso era già iniziato quando ti sei iscritto. Scegli le lezioni da sbloccare, ${euro(i.prezzoArretrata)} l'una, oppure continua da dove sei. Le lezioni scelte si aprono, con video e PDF, quando arriva il bonifico.` : 'Le lezioni scelte si aprono, con video e PDF, quando arriva il bonifico. IBAN e causale sono nella scheda in alto.'}</p>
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
    chiedi(`Sblocchi ${lezioni(n)}. Dopo la conferma trovi IBAN e causale nella scheda in alto: le lezioni si aprono quando arriva il bonifico.`, 'Conferma',
      '/api/aula/sblocca', { lezioni: scelte().map((c) => c.value) });
  });
  box.querySelector('[data-ritira]')?.addEventListener('click', () => chiedi('Annulli la richiesta delle lezioni in attesa del bonifico?', 'Sì, annulla', '/api/aula/sblocca-annulla', {}));
  aggiorna();
}

function rigaGoogle(d) {
  return `<div class="cdv-google" id="cdv-google"><span>Il video si apre su Google Drive. La prima volta chiedi l'accesso con questa email Google: viene accettato da solo in pochi minuti. <b>${esc(d.studente.google)}</b></span><button type="button" data-cdv-cambia>Cambia email</button></div>`;
}

export async function paginaCorso(contenitore) {
  const d = await leggi();
  const qui = encodeURIComponent(location.pathname + location.search);
  if (d.errore === 'accesso') {
    contenitore.innerHTML = `<h1>Corso dal vivo</h1><div class="cdv-avviso"><p>Per vedere il tuo corso accedi con l'account del sito.</p><div class="cdv-azioni"><a class="bottone-primario" href="/accedi?dopo=${qui}">Accedi</a></div></div>`;
    return;
  }
  if (d.errore) { contenitore.innerHTML = '<h1>Corso dal vivo</h1><p class="cdv-nota">La pagina non risponde in questo momento. Riprova fra poco.</p>'; return; }
  const tutte = d.iscrizioni || [];
  const voluto = new URLSearchParams(location.search).get('c');
  const i = tutte.find((x) => x.corso.id === voluto) || (tutte.length === 1 ? tutte[0] : visibili(d).length === 1 ? visibili(d)[0] : null);
  if (!tutte.length) {
    contenitore.innerHTML = '<h1>Corso dal vivo</h1><div class="cdv-avviso"><p>Con questo account non risulti iscritto a un corso dal vivo. Se Carmine ti ha mandato il link del gruppo, aprilo da qui dopo aver fatto l\'accesso.</p><div class="cdv-azioni"><a class="bottone-secondario" href="/corsi-di-gruppo">Come funzionano i corsi di gruppo</a></div></div>';
    return;
  }
  if (!i) {
    contenitore.innerHTML = '<p class="sopratitolo">Corsi dal vivo</p><h1>I tuoi corsi</h1><ul class="cdv-pagamenti">' + tutte.map((x) => `<li><a href="/corso-dal-vivo?c=${esc(x.corso.id)}">${titolo(x.corso)}</a><span>${esc(stato(x).etichetta)}</span></li>`).join('') + '</ul>';
    return;
  }
  const c = i.corso, attivo = i.stato === 'attivo';
  const pagamenti = (d.pagamenti || []).filter((p) => p.corso === c.id);
  contenitore.innerHTML = `<a class="cdv-indietro" href="/account#corso-dal-vivo">‹ Il tuo account</a>
    <p class="sopratitolo">${c.tipo === 'gruppo' ? 'Corso dal vivo' : 'Lezioni individuali'}</p><h1>${titolo(c)}</h1>
    ${c.orari ? `<p class="cdv-orari">${esc(c.orari)} · su Google Meet</p>` : ''}
    ${attivo ? `<a class="cdv-entra" href="/aula/entra/${esc(c.id)}" target="_blank" rel="noopener">${VIDEO} Entra in lezione</a>` : ''}
    ${scheda(d, i)}
    <h2>Lezioni svolte</h2>${precedenti(i)}${registro(i)}
    ${i.lezioni.some((l) => l.video) || attivo ? rigaGoogle(d) : ''}
    ${pagamenti.length ? `<h2>Pagamenti</h2><ul class="cdv-pagamenti">${pagamenti.map((p) => `<li><span>${esc(data(p.data))} · bonifico</span><b>${euro(p.importo)}</b></li>`).join('')}</ul>` : ''}
    ${attivo ? '<p class="cdv-fine"><button type="button" class="cdv-lascia" data-cdv-lascia>Lascio il corso</button></p>' : ''}
    <p class="cdv-nota" style="margin-top:1.4rem">Per qualsiasi cosa scrivi a Carmine su <a href="https://wa.me/${esc(d.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>.</p>`;
  document.title = `${c.nome} · Corso dal vivo`;
  contenitore.querySelectorAll('[data-copia]').forEach((b) => b.addEventListener('click', () => {
    navigator.clipboard?.writeText(b.dataset.copia);
    b.textContent = 'Copiato'; setTimeout(() => { b.textContent = 'Copia'; }, 1500);
  }));
  confermaLascia(contenitore, c.id, () => paginaCorso(contenitore));
  attivaPrecedenti(contenitore, i, () => paginaCorso(contenitore));
  contenitore.querySelector('[data-cdv-cambia]')?.addEventListener('click', () => {
    const box = contenitore.querySelector('#cdv-google');
    box.innerHTML = `<form><input type="email" name="google" autocomplete="email" required value="${esc(d.studente.google)}" aria-label="Email Google con cui guardi i video"><button type="submit">Salva</button></form><p class="cdv-errore" role="alert"></p>`;
    box.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const r = await fetch('/api/aula/google', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ google: box.querySelector('input').value.trim() }) }).catch(() => null);
      const esito = r ? await r.json().catch(() => ({})) : {};
      if (!r?.ok) { box.querySelector('.cdv-errore').textContent = esito.errore || 'Non salvato. Riprova.'; return; }
      paginaCorso(contenitore);
    });
  });
}
