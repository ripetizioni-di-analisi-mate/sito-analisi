// Corsi dal vivo dentro il sito: riquadro «Il tuo corso dal vivo» dell'Account e pagina /corso-dal-vivo.
// Dati da /api/aula/io (worker/aula.mjs): iscrizioni dello studente con il quadro dei pagamenti e il registro delle lezioni.
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const es = typeof document !== 'undefined' && document.documentElement?.lang === 'es';
const testo = (it, spagnolo) => es ? spagnolo : it;
const euro = (n) => new Intl.NumberFormat(testo('it-IT', 'es-ES'), { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
const data = (g) => new Date(g + 'T12:00:00').toLocaleDateString(testo('it-IT', 'es-ES'), { weekday: 'short', day: 'numeric', month: 'short' });
// Una lezione di 2 ore ha due numeri («16+17», 31/12/2026, Carmine) e nei totali vale 2 lezioni, come nel saldo.
const oreLezioni = (l) => l.reduce((x, y) => x + (y.ore || 1), 0);
const lezioni = (n) => `${n} ${(es ? (n === 1 ? 'clase' : 'clases') : n === 1 ? 'lezione' : 'lezioni')}`;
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

// Stato del pagamento (16/12/2026): nei gruppi verde sotto le 5 lezioni non pagate, arancione a 5, rosso oltre.
// Il colore lo calcola il sito (worker/aula.mjs); «giallo» nel codice si vede arancione.
function stato(i) {
  const q = i.quadro, c = i.corso, attivo = i.stato === 'attivo';
  if (q.colore === 'rosso') return { colore: 'rosso', etichetta: testo('In ritardo', 'Pago atrasado') };
  if (q.colore === 'giallo' || q.arretrate?.daPagare > 0) return { colore: 'giallo', etichetta: testo('Da pagare', 'Pendiente de pago') };
  if (!attivo) return { colore: q.daPagare > 0 ? 'giallo' : 'uscito', etichetta: q.daPagare > 0 ? testo('Da pagare', 'Pendiente de pago') : testo('Corso lasciato', 'Baja del curso') };
  if (q.credito) return { colore: 'verde', etichetta: testo('Pagato in anticipo', 'Pagado por adelantado') };
  return { colore: 'verde', etichetta: testo('In regola', 'Al día') };
}
// Tacche dei gruppi: una per ogni lezione non pagata fino alla soglia (5); oltre la soglia tutte rosse.
function tacche(i, colore) {
  const c = i.corso, q = i.quadro;
  if (c.tipo !== 'gruppo') return '';
  const piene = Math.min(q.nonPagate, c.ogni);
  return `<div class="cdv-tacche ${colore}" role="img" aria-label="${q.nonPagate} ${testo('lezioni non pagate su', q.nonPagate === 1 ? 'clase pendiente de pago de un total de' : 'clases pendientes de pago de un total de')} ${c.ogni}">${Array.from({ length: c.ogni }, (_, k) => `<span${k < piene ? ' class="piena"' : ''}></span>`).join('')}</div>`;
}
const maiuscola = (t) => t ? t[0].toUpperCase() + t.slice(1) : t;
function spiega(i) {
  const c = i.corso, q = i.quadro, parti = [];
  if (q.nonPagate) parti.push((es ? `${lezioni(q.nonPagate)} de ${euro(q.prezzo)} ${q.nonPagate === 1 ? 'pendiente' : 'pendientes'} de pago` : `${lezioni(q.nonPagate)} da ${euro(q.prezzo)} non ancora ${q.nonPagate === 1 ? 'pagata' : 'pagate'}`));
  const att = q.arretrate?.daPagare || 0;
  if (att) { const n = q.arretrate.oreAttesa || Math.round(att / (q.arretrate.prezzo || 12)); parti.push((es ? `${lezioni(n)} ${n === 1 ? 'anterior' : 'anteriores'} por desbloquear` : `${n} ${n === 1 ? 'lezione precedente' : 'lezioni precedenti'} da sbloccare`)); }
  if (!parti.length && es) return q.credito ? `Tienes ${lezioni(q.credito)} ${q.credito === 1 ? 'pagada' : 'pagadas'} por adelantado. Se descontará una cada vez que tengas clase.` : 'No tienes clases pendientes de pago.';
  if (!parti.length) return q.credito ? `Hai ${lezioni(q.credito)} già ${q.credito === 1 ? 'pagata' : 'pagate'}: a ogni lezione ne scala una.` : 'Nessuna lezione da pagare.';
  return maiuscola(parti.join(testo(' e ', ' y '))) + '.';
}
const regola = (c) => c.tipo === 'gruppo'
  ? (es ? `El indicador se mantiene en verde si debes menos de ${lezioni(c.ogni)}. Pasa a naranja al llegar a ${c.ogni} (${euro(c.ogni * c.prezzo)}) y a rojo si superas esa cifra.` : `Il bollino resta verde fino a ${lezioni(c.ogni - 1)} non pagate, diventa arancione a ${c.ogni} (${euro(c.ogni * c.prezzo)}) e rosso oltre.`)
  : `${euro(c.prezzo)} ${testo('a lezione.', 'por clase.')}`;
const titolo = (c) => esc(c.nome) + (c.materia && !c.nome.includes(c.materia) ? ' · ' + esc(c.materia) : '');

function confermaLascia(contenitore, corso, dopo) {
  const piede = contenitore.querySelector('[data-cdv-lascia]');
  if (!piede) return;
  piede.addEventListener('click', () => {
    if (contenitore.querySelector('.cdv-conferma')) return;
    const box = document.createElement('div');
    box.className = 'cdv-conferma';
    box.innerHTML = es
      ? '<p>¿Quieres darte de baja del curso? Desde hoy, incluida la clase de hoy, ya no se te cobrarán más clases. Solo tendrás que pagar las de los días anteriores.</p><div><button type="button" class="si">Sí, darme de baja</button><button type="button">Cancelar</button></div>'
      : '<p>Vuoi lasciare il corso? Da oggi non ti vengono più contate lezioni, nemmeno quella di oggi. Restano da pagare solo quelle dei giorni precedenti.</p><div><button type="button" class="si">Sì, lascio il corso</button><button type="button">Annulla</button></div>';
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
// Scelte di Carmine del 16/12/2026: si capisce subito quanto pagare. Quando il saldo arriva alla soglia (gruppi: 5 lezioni)
// il riquadro del saldo mostra «Paga X €»; solo dopo il tocco compare, come opzione in più, il pagamento di più lezioni
// insieme a multipli di 5. Finché il saldo è verde c'è soltanto il link discreto «Paga in anticipo».
function dovuto(i) {
  const q = i.quadro, att = q.arretrate?.daPagare || 0;
  return { n: q.nonPagate || 0, att, lez: Math.max(0, q.dovuto || 0), totale: Math.round((Math.max(0, q.dovuto || 0) + att) * 100) / 100 };
}
const urgente = (i) => { const s = stato(i); return (s.colore === 'giallo' || s.colore === 'rosso') && dovuto(i).totale > 0; };
function saldo(d, i) {
  const c = i.corso, q = i.quadro, s = stato(i), du = dovuto(i), attivo = i.stato === 'attivo';
  const puoPagare = d.pagaOnline && (attivo || du.totale > 0);
  const azione = !puoPagare ? '' : urgente(i)
    ? `<button type="button" class="cdv-paga-ora" data-paga-apri>${testo('Paga', 'Pagar')} ${euro(du.totale)}</button>`
    : attivo ? `<button type="button" class="cdv-anticipo" data-paga-apri>${testo('Paga in anticipo', 'Pagar por adelantado')}</button>` : '';
  return `<div class="cdv-saldo ${s.colore}">
    <div class="cdv-saldo-testa"><span class="cdv-bollino ${s.colore}" aria-hidden="true"></span><b>${esc(s.etichetta)}</b></div>
    <div class="cdv-saldo-riga"><div class="cdv-saldo-cifra"><small>Saldo</small><strong>${euro(du.totale)}</strong></div>${azione}</div>
    ${tacche(i, s.colore)}
    <p class="cdv-nota">${esc(spiega(i))} ${esc(regola(c))}</p>
  </div>${puoPagare ? opzioni(d, i) : !d.pagaOnline && du.totale > 0 ? `<p class="cdv-nota">${testo('Per pagare scrivi a Carmine su', 'Para pagar, escribe a Carmine por')} <a href="https://wa.me/${esc(d.whatsapp)}" target="_blank" rel="noopener">WhatsApp</a>.</p>` : ''}`;
}
function attesa(d, i) {
  const r = (d.attesa || []).filter((x) => x.corso === i.corso.id);
  if (!r.length) return '';
  return r.map((x) => `<div class="cdv-attesa-bon"><span><b>${testo('Bonifico in attesa', 'Transferencia pendiente')} · ${euro(x.importo)}</b><small>${es ? 'El pago se registrará en cuanto recibamos el importe.' : "Risulta pagato appena arriva l'importo."}</small></span>
    ${x.istruzioni ? `<a href="${esc(x.istruzioni)}" target="_blank" rel="noopener">${testo('IBAN e riferimento', 'IBAN y referencia')}</a>` : ''}</div>`).join('');
}
// Riquadro che si apre dopo «Paga»: prima il saldo, sotto (opzione in più) più lezioni insieme a multipli di 5.
function opzioni(d, i) {
  const c = i.corso, du = dovuto(i), attivo = i.stato === 'attivo';
  const piu = [];
  if (attivo) for (let k = (Math.floor(du.n / 5) + 1) * 5; piu.length < 3 && k <= 60; k += 5) piu.push(k);
  const prezzo = (n) => euro(Math.round(((du.n ? du.lez + (n - du.n) * c.prezzo : n * c.prezzo) + du.att) * 100) / 100);
  const svolte = du.n === 1 ? testo('fatta', 'impartida') : testo('fatte', 'impartidas');
  const fatte = du.n ? `${lezioni(du.n)} ${svolte}` : '';
  const primo = du.totale > 0
    ? `<button type="button" class="cdv-opz-primo" data-paga-n="${du.n}"><span>${testo('Paga il saldo', 'Pagar el saldo')}</span><b>${euro(du.totale)}</b><small>${[fatte, du.att ? testo('lezioni precedenti scelte', 'clases anteriores seleccionadas') : ''].filter(Boolean).join(testo(' e ', ' y '))}</small></button>`
    : '';
  const altre = piu.map((n) => `<button type="button" data-paga-n="${n}"><b>${lezioni(n)}</b><span>${prezzo(n)}</span>${du.n ? `<small>${du.n} ${svolte} + ${n - du.n} ${testo('in anticipo', 'por adelantado')}</small>` : ''}</button>`).join('');
  const perche = c.tipo === 'gruppo' ? `così non ci pensi ogni ${c.ogni} lezioni` : 'così non ci pensi a ogni lezione';
  const invito = es
    ? (du.totale > 0 ? 'También puedes pagar varias clases a la vez.' : '¿Cuántas clases quieres pagar por adelantado?') +
      (c.tipo === 'gruppo' ? ` Así no tendrás que pagar cada ${lezioni(c.ogni)}.` : ' Así no tendrás que pagar después de cada clase.')
    : `${du.totale > 0 ? 'Oppure paga più lezioni insieme' : 'Quante lezioni vuoi pagare in anticipo?'}, ${perche}:`;
  return `<div class="cdv-opz" data-corso="${esc(c.id)}" data-arretrate="${du.att ? 1 : 0}" hidden>
    ${primo}
    ${altre ? `<p class="cdv-opz-su">${invito}</p><div class="cdv-opz-altre">${altre}</div>` : ''}
    <p class="cdv-nota">${testo('Paghi con carta, Apple Pay o Google Pay', 'Puedes pagar con tarjeta, Apple Pay o Google Pay')}${d.bonificoStripe ? testo(' oppure con un bonifico', ' o por transferencia bancaria') : ''}.${d.fatturaAutomatica ? testo(' La fattura ti arriva da sola per email.', ' Recibirás la factura automáticamente por correo electrónico.') : ''}</p>
    <button type="button" class="cdv-opz-chiudi" data-paga-chiudi>${testo('Annulla', 'Cancelar')}</button>
    <p class="cdv-errore" role="alert"></p>
  </div>`;
}
function errorePagamento(esito, stato) {
  if (!es) return esito.errore || 'Il pagamento non si è aperto. Riprova fra poco.';
  if (esito.codice === 'dati') {
    const campi = [
      ['Seleziona il Paese', 'Falta el país de residencia del titular.'],
      ['Completa nome', 'Revisa el nombre, los apellidos, la dirección y el municipio de residencia del titular.'],
      ['Il CAP italiano', 'El código postal italiano debe tener cinco cifras.'],
      ['Inserisci la sigla', 'El código de la provincia debe tener dos letras.'],
      ['Controlla il codice fiscale', 'Revisa el código fiscal del titular de la factura.'],
    ];
    const motivo = campi.find(([id]) => esito.errore?.includes(id))?.[1] || 'Revisa los datos de facturación.';
    return motivo + ' Escribe a Carmine por WhatsApp para completar tus datos.';
  }
  if (stato === 401) return 'Vuelve a iniciar sesión para pagar.';
  if (stato === 404) return 'No se encontró el curso.';
  if (stato === 503) return 'El pago en línea aún no está disponible. Escribe a Carmine por WhatsApp.';
  if (stato === 400) return 'Elige al menos una clase para pagar.';
  return 'No se pudo abrir la página de pago. Vuelve a intentarlo en unos minutos.';
}
function attivaPaga(contenitore) {
  contenitore.querySelectorAll('[data-paga-apri]').forEach((apri) => {
    const box = apri.closest('.cdv-soldi')?.querySelector('.cdv-opz');
    if (!box) return;
    apri.addEventListener('click', () => { box.hidden = false; apri.hidden = true; box.querySelector('button')?.focus(); });
    box.querySelector('[data-paga-chiudi]').addEventListener('click', () => { box.hidden = true; apri.hidden = false; });
    box.querySelectorAll('[data-paga-n]').forEach((b) => b.addEventListener('click', async () => {
      box.querySelectorAll('button').forEach((x) => { x.disabled = true; });
      const originale = b.innerHTML;
      b.innerHTML = `<span>${testo('Apro il pagamento…', 'Abriendo la página de pago…')}</span>`;
      const r = await fetch('/api/aula/paga', { method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ corso: box.dataset.corso, lezioni: Number(b.dataset.pagaN), arretrate: box.dataset.arretrate === '1' }) }).catch(() => null);
      const esito = r ? await r.json().catch(() => ({})) : {};
      if (esito.url) { location.href = esito.url; return; }
      b.innerHTML = originale;
      box.querySelectorAll('button').forEach((x) => { x.disabled = false; });
      box.querySelector('.cdv-errore').textContent = errorePagamento(esito, r?.status);
    }));
  });
}

const quandoLezione = (l) => (l.senzaData ? testo('prima dell’Aula', 'antes de usar el aula virtual') : data(l.giorno));
function registro(i) {
  const gm = i.vistaGm ? '?gm=1' : '';
  if (!i.lezioni.length) return `<p class="cdv-nota">${testo('Le lezioni compaiono qui dopo la prima, con argomenti, video e PDF.', 'A partir de la primera clase verás aquí los temas tratados, los vídeos y los PDF.')}</p>`;
  // Lezioni dello storico (svolte prima dell'Aula, inserite da Carmine): niente «in arrivo», e senza data vera «prima dell'Aula».
  const vuoto = (l) => (l.prima ? '<span class="cdv-arrivo">—</span>' : `<span class="cdv-arrivo">${testo('in arrivo', 'próximamente')}</span>`);
  const righe = i.lezioni.map((l) => `<tr><td class="cdv-n">${l.n ?? ''}</td>
    <td class="cdv-t">${l.contenuto ? esc(l.contenuto) : l.prima ? testo('Lezione svolta prima dell’Aula', 'Clase impartida antes de usar el aula virtual') : `<span class="cdv-attesa">${testo('Argomenti in arrivo', 'Temas pendientes de publicación')}</span>`}<small>${esc(quandoLezione(l))}</small></td>
    <td class="cdv-c">${l.video ? `<a class="cdv-tasto" href="/aula/video/${esc(l.id)}${gm}" target="_blank" rel="noopener" aria-label="${testo('Video della lezione', 'Vídeo de la clase')} ${l.n ?? ''}">${VIDEO}</a>` : vuoto(l)}</td>
    <td class="cdv-c">${l.pdf ? `<a class="cdv-tasto" href="${esc(l.pdf)}" target="_blank" rel="noopener" aria-label="${testo('PDF della lezione', 'PDF de la clase')} ${l.n ?? ''}">${PDF}</a>` : vuoto(l)}</td></tr>`).join('');
  return `<table class="cdv-registro"><thead><tr><th scope="col">${testo('N°', 'N.º')}</th><th scope="col">${testo('Che cosa abbiamo fatto', 'Temas tratados')}</th><th scope="col" class="cdv-c">${testo('Video', 'Vídeo')}</th><th scope="col" class="cdv-c">PDF</th></tr></thead><tbody>${righe}</tbody></table>`;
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
    ${l.richiesta ? `<span class="cdv-attesa-b">${testo('In attesa del bonifico', 'Transferencia pendiente')}</span>` : `<input type="checkbox" value="${esc(l.id)}" data-ore="${l.ore || 1}">`}
    <span class="cdv-pn">${l.n ?? ''}</span><span class="cdv-pt">${l.contenuto ? esc(l.contenuto) : testo('Lezione', 'Clase')}<small>${esc(quandoLezione(l))}</small></span></label></li>`).join('');
  const nota = es
    ? (libere.length ? `El curso ya había empezado cuando te inscribiste. Elige las clases que quieras desbloquear, a ${euro(i.prezzoArretrata)} por cada hora, o continúa donde estás. Tendrás acceso a los vídeos y los PDF en cuanto pagues las clases elegidas.` : 'Paga las clases que has elegido junto con el saldo que aparece arriba. En cuanto se registre el pago, podrás acceder a los vídeos y los PDF.')
    : (libere.length ? `Il corso era già iniziato quando ti sei iscritto. Scegli le lezioni da sbloccare, ${euro(i.prezzoArretrata)} per ogni ora, oppure continua da dove sei. Le lezioni scelte si aprono, con video e PDF, appena sono pagate.` : 'Le lezioni scelte si aprono, con video e PDF, appena sono pagate. Si pagano con il saldo qui sopra.');
  return `<section class="cdv-prec"${chiuso ? ' data-chiuso' : ''}>
    <div class="cdv-prec-testa"><b>${testo('Lezioni prima della tua iscrizione', 'Clases anteriores a tu inscripción')}</b><span>${lezioni(oreLezioni(p))}</span></div>
    <button type="button" class="cdv-prec-mostra" data-mostra>${testo('Mostra', 'Mostrar')}</button>
    <div class="cdv-prec-corpo">
      <p class="cdv-nota">${nota}</p>
      ${libere.length > 1 ? `<button type="button" class="cdv-prec-tutte" data-tutte>${testo('Seleziona tutte', 'Seleccionar todas')}</button>` : ''}
      <ul class="cdv-prec-lista">${righe}</ul>
      <div class="cdv-prec-scelte">${libere.length ? `<button type="button" class="pieno" data-sblocca disabled>${testo('Scegli le lezioni', 'Elige las clases')}</button>` : ''}
        ${chieste.length ? `<button type="button" data-ritira>${testo('Annulla la richiesta', 'Cancelar la solicitud')}</button>` : `<button type="button" data-continua>${testo('Continua da dove sei', 'Continuar donde estoy')}</button>`}</div>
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
    // le lezioni si contano a ore, come i loro numeri («16+17» sono due)
    const n = scelte().reduce((s, c) => s + Number(c.dataset.ore), 0);
    if (tasto) { tasto.disabled = !n; tasto.textContent = n ? `${testo('Sblocca', 'Desbloquear')} ${lezioni(n)} · ${euro(n * prezzo)}` : testo('Scegli le lezioni', 'Elige las clases'); }
    const t = box.querySelector('[data-tutte]');
    if (t) t.textContent = scelte().length === caselle.length ? testo('Togli la selezione', 'Quitar la selección') : testo('Seleziona tutte', 'Seleccionar todas');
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
  const chiedi = (messaggio, si, percorso, corpo) => {
    box.querySelector('.cdv-conferma')?.remove();
    const c = document.createElement('div');
    c.className = 'cdv-conferma';
    c.innerHTML = `<p>${messaggio}</p><div><button type="button" class="ok">${si}</button><button type="button">${testo('Indietro', 'Volver')}</button></div><p class="cdv-errore" role="alert"></p>`;
    box.querySelector('.cdv-prec-scelte').after(c);
    const [ok, no] = c.querySelectorAll('button');
    no.addEventListener('click', () => c.remove());
    ok.addEventListener('click', async () => {
      ok.disabled = true;
      const r = await fetch(percorso, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ corso: i.corso.id, ...corpo }) }).catch(() => null);
      if (!r?.ok) { ok.disabled = false; c.querySelector('.cdv-errore').textContent = testo('Non riuscito. Riprova fra poco.', 'No se pudo completar la solicitud. Inténtalo de nuevo en unos minutos.'); return; }
      dopo();
      scrollTo({ top: 0, behavior: 'smooth' });
    });
  };
  tasto?.addEventListener('click', () => {
    const n = scelte().reduce((s, c) => s + Number(c.dataset.ore), 0);
    chiedi((es ? `Has elegido ${lezioni(n)}. Al confirmar, el importe se añadirá al saldo que aparece arriba. Tendrás acceso en cuanto se registre el pago.` : `Sblocchi ${lezioni(n)}. Dopo la conferma si aggiungono al saldo qui sopra: le lezioni si aprono appena sono pagate.`), testo('Conferma', 'Confirmar'),
      '/api/aula/sblocca', { lezioni: scelte().map((c) => c.value) });
  });
  box.querySelector('[data-ritira]')?.addEventListener('click', () => chiedi(testo('Annulli la richiesta delle lezioni in attesa del bonifico?', '¿Quieres cancelar la solicitud de las clases que están pendientes de transferencia?'), testo('Sì, annulla', 'Sí, cancelar'), '/api/aula/sblocca-annulla', {}));
  aggiorna();
}

function rigaGoogle(d) {
  return `<div class="cdv-google" id="cdv-google"><span>${testo('I video si aprono su Google Drive con questa email Google:', 'Para ver los vídeos en Google Drive, usa la cuenta')} <b>${esc(d.studente.google)}</b></span></div>`;
}
// Avvisi sopra il registro: quando compaiono PDF e video e come si apre il video la prima volta.
const avvisi = () => `<ul class="cdv-avvisi">
  <li>${testo('PDF e video compaiono qui da soli dopo la lezione: possono servire alcuni minuti.', 'Después de cada clase, el PDF y el vídeo aparecerán aquí automáticamente. Pueden tardar unos minutos.')}</li>
  <li>${es ? 'La primera vez que abras un vídeo, pulsa «Solicitar acceso» en Google. El sitio aprobará tu solicitud automáticamente, por lo general en unos veinte segundos. Después, vuelve a cargar la página del vídeo.' : "La prima volta che apri un video, Google ti chiede di chiedere l'accesso: premi «Richiedi accesso». Il sito accetta la richiesta da solo dopo qualche secondo (di solito una ventina); poi ricarica la pagina del video."}</li>
</ul>`;

// Tutto il corso in un blocco: saldo, pagamento, registro già aperto, pagamenti. Uguale nell'Account e nella pagina del corso.
function metodoPagamento(come = 'bonifico') {
  if (!es) return come || 'bonifico';
  if (come === 'carta') return 'tarjeta';
  if (come === 'registrato da Carmine') return 'registrado por Carmine';
  if (come === 'pagato prima dell’Aula') return 'pago anterior al aula virtual';
  return 'transferencia bancaria';
}
function corpoCorso(d, i, account) {
  const c = i.corso, attivo = i.stato === 'attivo';
  if (i.vistaGm) return corpoGm(i, account);
  const pagamenti = (d.pagamenti || []).filter((p) => p.corso === c.id);
  const h = account ? 'h3' : 'h2';
  return `${attivo ? `<a class="cdv-entra" href="/aula/entra/${esc(c.id)}" target="_blank" rel="noopener">${VIDEO} ${testo('Entra in lezione', 'Entrar en clase')}</a>` : ''}
    <div class="cdv-soldi">${saldo(d, i)}${attesa(d, i)}</div>
    <${h} class="cdv-sez">${testo('Lezioni svolte', 'Clases impartidas')} <span>${oreLezioni(i.lezioni)}</span></${h}>
    ${i.lezioni.length ? avvisi() : ''}${precedenti(i)}${registro(i)}
    ${i.lezioni.some((l) => l.video) || attivo ? rigaGoogle(d) : ''}
    ${pagamenti.length ? `<${h} class="cdv-sez">${testo('Pagamenti', 'Pagos')}</${h}><ul class="cdv-pagamenti">${pagamenti.map((p) => `<li><span>${esc(data(p.data))} · ${esc(metodoPagamento(p.come))}</span><b>${euro(p.importo)}</b></li>`).join('')}</ul>` : ''}
    ${attivo ? `<p class="cdv-fine"><button type="button" class="cdv-lascia" data-cdv-lascia>${testo('Lascio il corso', 'Darme de baja del curso')}</button></p>` : ''}`;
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
  return `<p class="cdv-ritorno" role="status">${inAttesa ? testo('Bonifico registrato: risulta pagato appena arriva l’importo.', 'Transferencia registrada. El pago se confirmará cuando recibamos el importe.') : pagato ? testo('Pagamento ricevuto, grazie!', '¡Hemos recibido el pago, gracias!') : testo('Se hai completato il pagamento, fra poco lo trovi qui.', 'Si ya has pagado, el pago aparecerá aquí en unos minutos.')}</p>`;
}

// ---------- account GM: fa parte di tutti i corsi e sceglie quale controllare (17/12/2026, Carmine) ----------
// Il registro è quello che vede un iscritto, con tutte le lezioni del corso; niente saldo, pagamenti né «Lascio il corso».
const CHIAVE_GM = 'cdv-gm-corso';
const corsoGm = () => { try { return localStorage.getItem(CHIAVE_GM) || ''; } catch { return ''; } };
function sceltaGm(d) {
  const corsi = d.gm.corsi || [];
  const gruppo = (titolo, lista) => (lista.length ? `<optgroup label="${titolo}">${lista.map((c) => `<option value="${esc(c.id)}"${c.id === d.gm.scelto ? ' selected' : ''}>${esc(c.nome)}${c.materia && !c.nome.includes(c.materia) ? ' · ' + esc(c.materia) : ''} (${c.iscritti} ${c.iscritti === 1 ? testo('iscritto', 'inscrito') : testo('iscritti', 'inscritos')}, ${lezioni(c.lezioni)})</option>`).join('')}</optgroup>` : '');
  return `<label class="cdv-gm-scelta"><span class="cdv-gm-eti">Vista GM</span><span class="cdv-gm-su">${testo('Corso da controllare', 'Curso que quieres revisar')}</span>
    <select data-gm-corso>${gruppo(testo('Gruppi attivi', 'Grupos activos'), corsi.filter((c) => c.tipo === 'gruppo' && c.stato !== 'chiuso'))}${gruppo(testo('Gruppi chiusi', 'Grupos cerrados'), corsi.filter((c) => c.tipo === 'gruppo' && c.stato === 'chiuso'))}${gruppo(testo('Individuali', 'Clases individuales'), corsi.filter((c) => c.tipo !== 'gruppo'))}</select></label>`;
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
  const controllo = !l.length ? testo('Nessuna lezione registrata.', 'Todavía no hay clases registradas.')
    : !senzaPdf && !senzaVideo ? testo('Tutte le lezioni hanno PDF e video.', 'Todas las clases tienen PDF y vídeo.')
    : [senzaPdf ? `${senzaPdf === 1 ? testo('1 lezione', '1 clase') : senzaPdf + testo(' lezioni', ' clases')} ${testo('senza PDF', 'sin PDF')}` : '', senzaVideo ? `${senzaVideo === 1 ? testo('1 lezione', '1 clase') : senzaVideo + testo(' lezioni', ' clases')} ${testo('senza video', 'sin vídeo')}` : ''].filter(Boolean).join(' · ') + '.';
  return `${i.corso.meet ? `<a class="cdv-entra" href="/aula/entra/${esc(i.corso.id)}?gm=1" target="_blank" rel="noopener">${VIDEO} ${testo('Entra in lezione', 'Entrar en clase')}</a>
    <p class="cdv-nota cdv-gm-nota">${es ? 'Desde aquí entras en la sala sin contabilizar la clase. Para que cuente, pulsa «Apri l’aula» en el panel italiano.' : "Da qui entri nella stanza senza registrare la lezione: la lezione la conta «Apri l'aula» dal pannello."}</p>` : ''}
    <div class="cdv-gm-quadro"><p><b>${i.iscritti.length ? (i.iscritti.length === 1 ? testo('1 iscritto', '1 inscrito') : i.iscritti.length + testo(' iscritti', ' inscritos')) : testo('Nessun iscritto', 'Ningún inscrito')}</b>${i.iscritti.length ? ': ' + esc(i.iscritti.join(', ')) : ''}</p>
      <p class="${senzaPdf || senzaVideo ? 'cdv-gm-manca' : 'cdv-gm-ok'}">${esc(controllo)}</p></div>
    <${h} class="cdv-sez">${testo('Lezioni svolte', 'Clases impartidas')} <span>${oreLezioni(l)}</span></${h}>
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
      <div class="cdv-testa"><span class="cdv-su">${c.tipo === 'gruppo' ? testo('Il tuo corso dal vivo', 'Tu curso en directo') : testo('Le tue lezioni individuali', 'Tus clases individuales')}</span>
        <a class="cdv-apri" href="/corso-dal-vivo?c=${esc(c.id)}">${testo('Apri a tutta pagina', 'Abrir página (en italiano)')}</a></div>
      <h2 class="cdv-nome">${titolo(c)}</h2>
      ${c.orari ? `<p class="cdv-orari">${esc(c.orari)} · ${testo('su Google Meet', 'en Google Meet')}</p>` : ''}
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
    <div class="cdv-testa"><span class="cdv-su">${testo('Corsi dal vivo', 'Cursos en directo')}</span>${i ? `<a class="cdv-apri" href="/corso-dal-vivo?c=${esc(i.corso.id)}">${testo('Apri a tutta pagina', 'Abrir página (en italiano)')}</a>` : ''}</div>
    ${d.gm.corsi.length ? sceltaGm(d) : `<p class="cdv-nota">${es ? 'Aún no hay cursos en el aula virtual.' : "Nell'Aula non c'è ancora nessun corso."}</p>`}
    ${i ? `<h2 class="cdv-nome">${titolo(i.corso)}</h2>${i.corso.orari ? `<p class="cdv-orari">${esc(i.corso.orari)} · ${testo('su Google Meet', 'en Google Meet')}</p>` : ''}${corpoCorso(d, i, true)}` : ''}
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
      ${i ? `<h1>${titolo(i.corso)}</h1>${i.corso.orari ? `<p class="cdv-orari">${esc(i.corso.orari)} · ${testo('su Google Meet', 'en Google Meet')}</p>` : ''}${corpoCorso(d, i, false)}` : '<h1>Corsi dal vivo</h1><p class="cdv-nota">Nell\'Aula non c\'è ancora nessun corso.</p>'}`;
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
    ${c.orari ? `<p class="cdv-orari">${esc(c.orari)} · ${testo('su Google Meet', 'en Google Meet')}</p>` : ''}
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
