// Pagina /galleria (src/pages/galleria.astro): opera aperta con il cursore, filtri per materia, sala personale.
import { opera, OPERE, svgOpera } from '../lib/galleria-opere.mjs';
import { calcolaArgomenti, daSempre } from '../lib/abilita.mjs';

/** Prima cosa che manca al capitolo, con la pagina in cui si trova. */
export function prossimoPasso(m, a, f = {}) {
  const base = `/${m.s}/${a.s}`;
  if (!f.teoria) return { testo: 'Teoria', href: `${base}/teoria` };
  if ((f.schede || 0) < a.sv) return { testo: `Schede svolte, ${f.schede || 0} su ${a.sv}`, href: `${base}/esercizi-svolti` };
  if ((f.esercizi || 0) < a.ve) return { testo: `Esercizi da fare, ${f.esercizi || 0} su ${a.ve}`, href: `${base}/esercizi` };
  if ((f.domande || 0) < a.d) return { testo: `Domande a tempo, ${f.domande || 0} su ${a.d}`, href: `${base}/domande` };
  return null;
}
/** Studenti finti per la prova dei GM: a metà (primi capitoli completi, poi via via meno) e con tutto completato. */
export function fattiProva(m, tipo) {
  const argomenti = {};
  m.a.forEach((a, i) => {
    const q = tipo === 'fine' ? 1 : Math.max(0, 1.25 - (i * 2) / m.a.length);
    argomenti[a.s] = { teoria: q > 0, schede: Math.round(a.sv * Math.min(1, q)), esercizi: Math.round(a.ve * Math.min(1, q)), domande: Math.round(a.d * Math.min(1, q)) };
  });
  return { argomenti };
}
/** Percentuale mostrata: 100 soltanto quando il capitolo è davvero completo. */
export const percento = (q) => (q >= 1 ? 100 : Math.min(99, Math.round(q * 100)));

export function avviaGalleria(box) {
  const q = (s) => box.querySelector(s), tutti = (s) => [...box.querySelectorAll(s)];
  const totali = JSON.parse(q('[data-gl-totali]').textContent);
  const sala = q('[data-gl-sala]'), cursore = q('[data-gl-cursore]');
  let materia = '', scheda = 'opere', aperta = null, prova = '', risposta;

  // ---- A: l'opera aperta ----
  const visibili = () => OPERE.filter((o) => (!materia || o.materia === materia) && q(`[data-opera="${o.id}"]`));
  function ridisegna() {
    const v = Number(cursore.value);
    q('[data-gl-tela]').innerHTML = svgOpera(aperta, v);
    q('[data-gl-lettura]').innerHTML = aperta.lettura(v);
  }
  function apri(o) {
    const li = q(`[data-opera="${o.id}"]`), dati = li.querySelector('[data-gl-dati]'), c = o.cursore;
    aperta = o;
    sala.style.setProperty('--t', o.tinta);
    q('[data-gl-dove]').textContent = li.querySelector('.gl-sotto').textContent;
    q('[data-gl-titolo]').textContent = o.titolo;
    q('[data-gl-formula]').innerHTML = dati.content.querySelector('div').innerHTML;
    q('[data-gl-testo]').innerHTML = dati.content.querySelector('p').innerHTML;
    q('[data-gl-nome]').textContent = c.nome;
    q('[data-gl-vai]').href = dati.dataset.href;
    Object.assign(cursore, { min: c.min, max: c.max, step: c.passo });
    cursore.value = c.valore;
    ridisegna();
    sala.hidden = false;
  }
  cursore.addEventListener('input', ridisegna);
  tutti('[data-gl-passo]').forEach((b) => b.addEventListener('click', () => {
    const v = visibili(), i = v.indexOf(aperta);
    location.hash = v[(i + Number(b.dataset.glPasso) + v.length) % v.length].id;
  }));
  q('[data-gl-chiudi]').addEventListener('click', () => {
    const id = aperta?.id;
    history.pushState(null, '', location.pathname);
    leggiIndirizzo();
    q(`[data-opera="${id}"] a`)?.focus();
  });

  // ---- B: la sala personale ----
  async function stanze() {
    const posto = q('[data-gl-stanze]');
    if (!prova && risposta === undefined) {
      risposta = await fetch('/api/abilita', { credentials: 'same-origin' }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    }
    if (!prova && !risposta?.materie) {
      risposta = undefined;
      posto.innerHTML = '<p class="gl-spiega" role="status">I progressi non sono disponibili in questo momento. <button type="button" class="gl-vai">Riprova</button></p>';
      posto.querySelector('button').onclick = stanze;
      return;
    }
    posto.innerHTML = totali.filter((m) => !materia || m.s === materia).map((m) => {
      const fatti = prova ? fattiProva(m, prova) : daSempre(risposta.materie[m.s]);
      const quote = new Map(calcolaArgomenti(m, fatti).map((x) => [x.chiave, x.valore]));
      const opere = OPERE.filter((o) => o.materia === m.s).map((o) => ({ o, a: m.a.find((a) => a.s === o.capitolo), v: quote.get(o.capitolo) || 0 }));
      const completi = opere.filter((x) => x.v >= 1).length;
      return `<section class="gl-stanza"><header><h2>${m.t}</h2><p>${completi} ${completi === 1 ? 'quadro completo' : 'quadri completi'} su ${opere.length}</p></header><ul class="gl-parete">${opere.map(({ o, a, v }) => {
        const passo = prossimoPasso(m, a, fatti?.argomenti?.[a.s]), svg = svgOpera(o);
        return `<li class="gl-tuo" style="--t:${o.tinta};--q:${v}"><a href="${passo?.href || `/${m.s}/${a.s}/teoria`}"><span class="gl-quadro"><span class="gl-strato grigio" aria-hidden="true">${svg}</span><span class="gl-strato colore">${svg}</span></span><span class="gl-nome">${a.b}</span><span class="gl-stato"><span>${passo ? passo.testo : 'Quadro completo'}</span><b>${percento(v)}%</b></span></a></li>`;
      }).join('')}</ul></section>`;
    }).join('');
  }
  tutti('[data-gl-prova]').forEach((b) => b.addEventListener('click', () => {
    prova = b.dataset.glProva;
    tutti('[data-gl-prova]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    stanze();
  }));

  // ---- schede, filtri, indirizzo (#id dell'opera oppure #la-tua) ----
  function mostra() {
    tutti('[data-gl-scheda]').forEach((b) => { const si = b.dataset.glScheda === scheda; b.setAttribute('aria-selected', String(si)); b.tabIndex = si ? 0 : -1; });
    q('#gl-opere').hidden = scheda !== 'opere';
    q('#gl-tua').hidden = scheda !== 'tua';
    tutti('[data-gl-materia]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.glMateria === materia)));
    tutti('[data-materia-opera]').forEach((li) => { li.hidden = Boolean(materia) && li.dataset.materiaOpera !== materia; });
    if (scheda === 'tua') stanze();
  }
  function leggiIndirizzo() {
    const id = location.hash.slice(1), o = opera(id);
    scheda = id === 'la-tua' ? 'tua' : 'opere';
    if (o && q(`[data-opera="${o.id}"]`)) {
      if (materia && o.materia !== materia) materia = '';
      apri(o);
    } else { aperta = null; sala.hidden = true; }
    mostra();
    if (aperta) { sala.scrollIntoView({ block: 'start' }); q('[data-gl-titolo]').focus({ preventScroll: true }); }
  }
  tutti('[data-gl-scheda]').forEach((b) => {
    b.addEventListener('click', () => { history.pushState(null, '', b.dataset.glScheda === 'tua' ? '#la-tua' : location.pathname); leggiIndirizzo(); });
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const altra = tutti('[data-gl-scheda]').find((x) => x !== b);
      altra.click(); altra.focus();
    });
  });
  tutti('[data-gl-materia]').forEach((b) => b.addEventListener('click', () => {
    materia = b.dataset.glMateria;
    if (aperta && materia && aperta.materia !== materia) { history.pushState(null, '', location.pathname); aperta = null; sala.hidden = true; }
    mostra();
  }));
  addEventListener('hashchange', leggiIndirizzo);
  addEventListener('popstate', leggiIndirizzo);
  leggiIndirizzo();
}
