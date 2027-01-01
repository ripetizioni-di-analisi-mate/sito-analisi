// Richiesta di recensione: finestra al centro la prima volta, cartoncino in basso le volte dopo (worker/recensioni.mjs).
import { TESTI_RECENSIONE } from '../../data/recensione-testi.mjs';

const STELLA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/></svg>';
const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
export const manda = (corpo) => fetch('/api/recensione', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo), keepalive: true });

export function apri(modo, { lingua = 'it', ricorda = () => {}, prova = false } = {}) {
  if (document.querySelector('.rs')) return;
  const T = TESTI_RECENSIONE[lingua] || TESTI_RECENSIONE.it, finestra = modo === 'finestra', rad = document.documentElement;
  const d = document.createElement('dialog');
  d.className = 'rs ' + (finestra ? 'rs-finestra' : 'rs-cartoncino');
  d.setAttribute('aria-labelledby', 'rs-titolo');
  d.innerHTML = `<button type="button" class="rs-x" data-rs="chiudi" aria-label="${T.chiudi}">${X}</button>
    ${finestra ? '<img class="rs-foto" src="/chi-sono/carmine-320.webp" width="64" height="64" alt="">' : ''}
    <form class="rs-modulo" novalidate>
      <h2 id="rs-titolo" tabindex="-1">${T.titolo}</h2>${finestra ? `<p>${T.sotto}</p>` : ''}
      <div class="rs-voto"><div class="rs-stelle" role="group" aria-labelledby="rs-titolo">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-voto="${n}" aria-pressed="false" aria-label="${T.stella(n)}">${STELLA}</button>`).join('')}</div>
      <span class="rs-detto" role="status"></span></div>
      ${finestra ? '' : `<button type="button" class="rs-solo" data-rs="solo">${T.solo}</button>`}
      <div class="rs-resto"${finestra ? '' : ' hidden'}>
        <label for="rs-testo">${T.commento} <span>${T.facoltativo}</span></label>
        <textarea id="rs-testo" rows="3" maxlength="2000" placeholder="${T.esempio}"></textarea>
        <p class="rs-errore" role="alert" hidden></p>
        <button type="submit" class="rs-invia" disabled>${T.invia}</button>
      </div>
      ${finestra ? `<button type="button" class="rs-non" data-rs="chiudi">${T.non}</button>` : ''}
    </form>
    <div class="rs-grazie" role="status" hidden><p class="rs-grazie-titolo">${T.grazie}</p><p>${T.arrivata}</p>${finestra ? `<button type="button" class="rs-invia" data-rs="chiudi">${T.torna}</button>` : ''}</div>`;
  const $ = (s) => d.querySelector(s);
  const testo = $('textarea'), invia = $('[type="submit"]'), errore = $('.rs-errore'), resto = $('.rs-resto');
  let voto = 0, inviata = false, occupato = false;

  const aggiorna = () => {
    for (const b of d.querySelectorAll('[data-voto]')) {
      b.classList.toggle('piena', Number(b.dataset.voto) <= voto);
      b.setAttribute('aria-pressed', String(Number(b.dataset.voto) === voto));
    }
    $('.rs-detto').textContent = T.voti[voto];
    invia.disabled = occupato || (!voto && !testo.value.trim());
  };
  const apriResto = () => { resto.hidden = false; $('.rs-solo')?.remove(); };
  testo.addEventListener('input', aggiorna);
  d.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    // un secondo tocco sulla stessa stella toglie il voto
    if (b.dataset.voto) { voto = voto === Number(b.dataset.voto) ? 0 : Number(b.dataset.voto); apriResto(); aggiorna(); }
    else if (b.dataset.rs === 'solo') { apriResto(); testo.focus(); }
    else if (b.dataset.rs === 'chiudi') d.close();
  });
  $('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (occupato || (!voto && !testo.value.trim())) return;
    occupato = true; errore.hidden = true; aggiorna();
    const r = await manda({ azione: 'invia', voto: voto || null, testo: testo.value, pagina: location.pathname }).catch(() => null);
    occupato = false;
    if (!r?.ok) { errore.textContent = r?.status === 429 ? T.limite : T.errore; errore.hidden = false; aggiorna(); return; }
    inviata = true;
    ricorda((await r.json().catch(() => ({}))).dopo);
    $('form').hidden = true; $('.rs-grazie').hidden = false;
    (finestra ? $('.rs-grazie button') : $('.rs-x')).focus();
    if (!finestra) setTimeout(() => d.open && d.close(), 6000);
  });
  // Il cartoncino non blocca la pagina, quindi Esc va gestito qui; nella finestra lo fa il browser.
  d.addEventListener('keydown', (e) => { if (!finestra && e.key === 'Escape') d.close(); });
  d.addEventListener('close', () => {
    if (!inviata && !prova) manda({ azione: 'chiusa' }).catch(() => {});
    rad.classList.remove('rs-aperta');
    d.remove();
  });
  document.body.append(d);
  rad.classList.add('rs-aperta');
  if (finestra) { d.showModal(); $('h2').focus(); }
  else { const prima = document.activeElement; d.show(); d.contains(document.activeElement) && (prima?.focus?.({ preventScroll: true }), document.activeElement?.blur?.()); }
}
