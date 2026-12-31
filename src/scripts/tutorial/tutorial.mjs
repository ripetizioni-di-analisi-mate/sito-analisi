// Tutorial del sito: finestra di apertura, tappe con freccia sulle parti vere delle pagine, schermata finale.
// Le tappe attraversano più pagine (home → esercizi svolti → domande → materia): lo stato sta in sessionStorage.
// Regole e materie di esempio in src/data/tutorial.mjs, avvio in src/components/TutorialSito.astro.
import { TUTORIAL, MATERIA_ESEMPIO, CAPITOLO_ESEMPIO } from '../../data/tutorial.mjs';
import { DOMANDE_SESSIONE, PUNTI } from '../../data/livelli';

const CHIAVE = 'tutorial-sito';
const VISTO = 'tutorial-visto';
const rad = document.documentElement;
const qui = () => location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
const collegato = () => rad.classList.contains('collegato');
const lieve = matchMedia('(prefers-reduced-motion: reduce)');

const leggi = () => { try { return JSON.parse(sessionStorage.getItem(CHIAVE)); } catch { return null; } };
const salva = (s) => { try { s ? sessionStorage.setItem(CHIAVE, JSON.stringify(s)) : sessionStorage.removeItem(CHIAVE); } catch { /* senza memoria la guida resta nella pagina */ } };

const ICONE = {
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  avanti: '<path d="M5 12h14M14 7l5 5-5 5"/>',
  indietro: '<path d="M19 12H5M10 7l-5 5 5 5"/>',
  occhio: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.5"/>',
  foglio: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="m9.5 14 2 2 3.5-4"/>',
  lucchetto: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',
  griglia: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
};
const icona = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONE[n]}</svg>`;
const testo = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const TASTO_X = `<button type="button" class="tu-x" data-tu="chiudi" aria-label="Chiudi il tutorial">${icona('x')}</button>`;

// ---------- Tappe ----------
// `pagina`: dove si trova la parte da mostrare. `cerca`: gli elementi da mettere in luce. `punta`: dove arriva la freccia.
const minuti = PUNTI.secondiDomanda / 60;
const TAPPE = [
  {
    id: 'materie', pagina: () => '/', soloDaHome: true,
    cerca: () => [document.querySelector('.percorsi-home')],
    titolo: 'Le materie',
    testo: (s) => `Qui scegli l’area. Toccandola si apre l’elenco delle sue materie. Come esempio apriamo ${testo(s.nome)}.`,
  },
  {
    id: 'capitolo', pagina: (s) => `/${s.materia}`,
    cerca: (s) => [document.querySelector(`.pm-perc > li[data-arg="${s.capitolo}"]`) || document.querySelector('.pm-perc > li[data-arg]')],
    punta: '.pm-voci',
    titolo: 'Come si studia un capitolo',
    // L'Eserciziario c'è solo in alcuni capitoli: si nomina quando è fra le voci di quello mostrato.
    testo: (s) => `Ogni capitolo ha la teoria, gli esercizi svolti, gli esercizi da fare e le domande a tempo. ${document.querySelector(`.pm-perc > li[data-arg="${s.capitolo}"] [data-voce="eserciziario"]`) ? 'Qui c’è anche l’eserciziario. ' : ''}Il numero accanto dice quanti ne trovi.`,
  },
  {
    id: 'svolti', pagina: (s) => `/${s.materia}/${s.capitolo}/esercizi-svolti/1`,
    prima: accendiPassi,
    cerca: primoEsercizio,
    punta: '.passo-avanti', libera: true,
    titolo: 'Esercizi svolti, un passaggio alla volta',
    testo: () => 'Prova: tocca «Mostra il passaggio successivo». Lo svolgimento va avanti di un passaggio, con la spiegazione.',
    finito: 'Lo svolgimento è completo. In ogni scheda puoi andare avanti così, un passaggio alla volta, oppure leggere tutto di seguito.',
  },
  {
    id: 'domande', pagina: (s) => `/${s.materia}/${s.capitolo}/domande`,
    cerca: () => [document.querySelector('.dq-riquadro')],
    titolo: 'Domande a tempo',
    testo: () => `Ogni serie ha ${DOMANDE_SESSIONE} domande, con ${minuti} minuti per ciascuna. Dopo la risposta leggi la spiegazione e, quando sbagli, il sito ti rimanda alla teoria da ripassare.`,
  },
  {
    id: 'guidato', pagina: (s) => `/${s.materia}`,
    cerca: () => [document.querySelector('.pm-sg:has(a.pm-btn)')],
    punta: 'a.pm-btn',
    titolo: 'Studio guidato',
    testo: () => 'Se non sai da dove partire, fai il test. Dalle risposte il sito ricava le tue lacune e ti dà l’ordine in cui recuperarle.',
  },
  {
    id: 'esame', pagina: (s) => `/${s.materia}`,
    cerca: () => [document.querySelector('.pm-fine')],
    punta: '.pm-voci',
    titolo: 'La preparazione all’esame',
    testo: () => (document.querySelector('.pm-fine a[href*="/simulazione"]')
      ? 'Alla fine del programma trovi le domande di ripasso su tutti i capitoli e la simulazione d’esame a tempo.'
      : 'Alla fine del programma trovi le domande di ripasso su tutti i capitoli.'),
  },
  {
    id: 'spazio', pagina: (s) => `/${s.materia}`,
    cerca: () => [document.querySelector(collegato() ? '.bottone-livello' : '.bottone-account')],
    titolo: 'Il tuo spazio personale',
    figura: '<img class="tu-figura" src="/tutorial/spazio-studente.webp" width="720" height="380" alt="Esempio di spazio personale: livello, giorni all’esame e capitolo da cui riprendere" />',
    testo: () => (collegato()
      ? 'Qui trovi il livello, il tempo di studio e il capitolo da cui riprendere.'
      : 'Con l’account gratuito riprendi dal punto in cui eri rimasto, conti i giorni che mancano all’esame e vedi i progressi di ogni capitolo.'),
  },
];

// Il primo esercizio della scheda: titolo, traccia e passaggi già scoperti, fino al tasto.
function primoEsercizio() {
  const h = document.querySelector('.testo-studio > h2');
  const parti = [];
  for (let n = h; n && (n === h || n.tagName !== 'H2'); n = n.nextElementSibling) {
    if (n.getClientRects().length && !n.matches('.chiedi-pi')) parti.push(n);
  }
  return document.querySelector('.modalita-passi')?.hidden === false ? parti : [];
}
// La modalità «un passaggio alla volta» si accende per la tappa; alla fine torna com'era (vedi ripristinaPassi).
function accendiPassi(s) {
  const c = document.querySelector('[data-passi]');
  if (!c || document.querySelector('.modalita-passi')?.hidden) return;
  if (!c.checked) { c.checked = true; c.dispatchEvent(new Event('change')); s.passiAccesi = true; salva(s); }
}
function ripristinaPassi(s) {
  if (!s?.passiAccesi) return;
  try { localStorage.setItem('passi', '0'); } catch { /* niente */ }
}

const tappeDi = (s) => TAPPE.filter((t) => (!t.soloDaHome || s.daHome) && !(s.saltate || []).includes(t.id));

// ---------- Elementi della guida ----------
let scena;
function creaScena() {
  if (scena) return scena;
  const radice = document.createElement('div');
  radice.className = 'tu';
  radice.innerHTML = `<div class="tu-velo"></div><div class="tu-luce" hidden></div>
    <svg class="tu-freccia" aria-hidden="true" hidden><path class="tu-asta"/><path class="tu-punta"/></svg>
    <dialog class="tu-scheda" aria-labelledby="tu-titolo"></dialog>`;
  document.body.append(radice);
  const q = (c) => radice.querySelector(c);
  scena = { radice, velo: q('.tu-velo'), luce: q('.tu-luce'), freccia: q('.tu-freccia'), asta: q('.tu-asta'), punta: q('.tu-punta'), scheda: q('.tu-scheda') };
  radice.addEventListener('click', alClic);
  document.addEventListener('keydown', alTasto);
  // Durante la guida la pagina si muove solo con «Avanti»; sulla tappa da provare lo scorrimento resta libero.
  for (const e of ['wheel', 'touchmove']) scena.velo.addEventListener(e, (ev) => { if (!attuale?.libera) ev.preventDefault(); }, { passive: false });
  addEventListener('resize', () => disponi());
  addEventListener('scroll', () => disponi(), { passive: true });
  return scena;
}
function mostraScheda(classe, html) {
  const { scheda, radice } = creaScena();
  rad.classList.add('tutorial-attivo');
  rad.classList.remove('tutorial-attesa');
  radice.dataset.vista = classe;
  scheda.className = `tu-scheda tu-${classe}`;
  scheda.innerHTML = html;
  scheda.style.cssText = '';
  // show() e non showModal(): il banner dei cookie resta raggiungibile durante la finestra di apertura.
  if (!scheda.open) scheda.show();
  scheda.querySelector('h2')?.focus({ preventScroll: true });
}

// ---------- Apertura ----------
const FOTO = '<img class="tu-foto" src="/chi-sono/carmine-320.webp" width="72" height="72" alt="" />';
export function apri(versione = 'a') {
  const m = materiaDellaPagina();
  creaScena(); togliLuce();
  if (versione === 'b' && !m) return scegliArea();
  if (versione === 'c') {
    mostraScheda('cartoncino', `${TASTO_X}
      <h2 id="tu-titolo" tabindex="-1">Come funziona il sito</h2>
      <p>Ti mostro le materie, come si studia un capitolo e il tuo spazio personale.</p>
      <button type="button" class="tu-si" data-tu="avvia">Avvia il tutorial${icona('avanti')}</button>`);
    return;
  }
  mostraScheda('apertura', `${TASTO_X}${FOTO}
    <h2 id="tu-titolo" tabindex="-1">Come funziona il sito</h2>
    <p>Ti mostro dove trovi le materie, come si studia un capitolo e che cosa contiene il tuo spazio personale.</p>
    <button type="button" class="tu-si" data-tu="avvia">Avvia il tutorial${icona('avanti')}</button>
    <button type="button" class="tu-no" data-tu="chiudi">Non ora</button>`);
}
// Versione B: aree e materie si leggono dalla home, quindi seguono sempre il catalogo del sito.
const aree = () => [...document.querySelectorAll('.percorsi-home a')].map((a) => ({
  id: a.hash.slice(1), nome: a.querySelector('strong')?.textContent.trim(), sotto: a.querySelector('small')?.textContent.trim(), icona: a.querySelector('.icona-percorso')?.outerHTML || '',
})).filter((a) => materieDi(a.id).length);
// Nelle superiori la scheda dice solo «1° anno»: davanti va il sottogruppo (Matematica o Fisica).
const nomeDi = (li) => {
  const nome = li.querySelector('h3')?.textContent.trim() || '';
  const sotto = li.closest('.sottogruppo')?.querySelector('.nome-sottogruppo h3')?.textContent.trim();
  return /^\d/.test(nome) && sotto ? `${sotto} ${nome}` : nome;
};
const materieDi = (id) => {
  const viste = new Set();
  return [...(document.getElementById(id)?.querySelectorAll('li[data-materia]:not(.in-preparazione)') || [])]
    .map((li) => ({ slug: li.dataset.materia, nome: nomeDi(li), colore: li.style.getPropertyValue('--accento') }))
    .filter((m) => !viste.has(m.slug) && viste.add(m.slug));
};
function scegliArea() {
  mostraScheda('apertura tu-scelta', `${TASTO_X}
    <h2 id="tu-titolo" tabindex="-1">Che cosa stai preparando?</h2>
    <p>Il tutorial ti mostra come si studia sul sito con la materia che scegli.</p>
    <div class="tu-aree">${aree().map((a) => `<button type="button" data-tu="area" data-area="${testo(a.id)}">${a.icona}<span><b>${testo(a.nome)}</b><small>${testo(a.sotto)}</small></span></button>`).join('')}</div>
    <button type="button" class="tu-no" data-tu="chiudi">Non ora</button>`);
}
function scegliMateria(id) {
  const area = aree().find((a) => a.id === id);
  mostraScheda('apertura tu-scelta', `${TASTO_X}
    <button type="button" class="tu-torna" data-tu="aree">${icona('indietro')}Aree</button>
    <h2 id="tu-titolo" tabindex="-1">${testo(area?.nome)}: scegli la materia</h2>
    <div class="tu-materie">${materieDi(id).map((m) => `<button type="button" data-tu="materia" data-materia="${testo(m.slug)}" data-nome="${testo(m.nome)}"><i style="background:${testo(m.colore)}"></i>${testo(m.nome)}${icona('avanti')}</button>`).join('')}</div>`);
}

// ---------- Tappe ----------
let attuale = null;
function materiaDellaPagina() {
  const p = document.querySelector('[data-programma-materia]');
  if (!p) return null;
  const slug = p.dataset.programmaMateria;
  const capitoli = [...document.querySelectorAll('.pm-perc > li[data-arg]')].map((li) => li.dataset.arg);
  return {
    materia: slug, nome: document.querySelector('main h1')?.textContent.trim() || slug,
    capitolo: capitoli.includes(CAPITOLO_ESEMPIO[slug]) ? CAPITOLO_ESEMPIO[slug] : capitoli[0],
  };
}
function avvia(scelta) {
  const m = materiaDellaPagina();
  const daHome = !m && !scelta;
  const s = m ? { ...m } : scelta ? { ...scelta } : { materia: MATERIA_ESEMPIO, nome: nomeInHome(MATERIA_ESEMPIO), capitolo: CAPITOLO_ESEMPIO[MATERIA_ESEMPIO] };
  s.daHome = daHome; s.scelta = Boolean(m || scelta); s.n = 0; s.saltate = [];
  salva(s); vai(s, 1);
}
const nomeInHome = (slug) => document.querySelector(`li[data-materia="${slug}"] h3`)?.textContent.trim() || 'Analisi matematica 1';

// Porta alla tappa s.n: nella pagina giusta la mostra, altrimenti cambia pagina e la guida riprende da lì.
function vai(s, verso = 1) {
  salva(s);
  const tappe = tappeDi(s);
  const t = tappe[s.n];
  if (!t) return finale(s);
  if (qui() !== t.pagina(s)) { cambiaPagina(t.pagina(s)); return; }
  // Scelta dalla home: il capitolo di esempio si conosce solo qui e va salvato prima di cambiare pagina.
  if (!s.capitolo) { s.capitolo = materiaDellaPagina()?.capitolo; salva(s); }
  t.prima?.(s);
  const elementi = t.cerca(s).filter(Boolean);
  // Una parte che la materia non ha (per esempio lo Studio guidato in preparazione) si salta.
  if (!elementi.length || !elementi.some((e) => e.getClientRects().length)) {
    s.saltate = [...(s.saltate || []), t.id];
    if (verso < 0) s.n = Math.max(0, s.n - 1);
    return vai(s, verso);
  }
  attuale = { t, s, libera: t.libera };
  mostraScheda('tappa', `${TASTO_X}
    <p class="tu-conto"><span class="tu-segni" aria-hidden="true">${tappe.map((_, i) => `<i class="${i <= s.n ? 'fatto' : ''}"></i>`).join('')}</span>${s.n + 1} di ${tappe.length}</p>
    <h2 id="tu-titolo" tabindex="-1">${testo(t.titolo)}</h2>${t.figura || ''}
    <p class="tu-testo">${t.testo(s)}</p>
    <div class="tu-passi">${s.n > 0 ? `<button type="button" class="tu-dietro" data-tu="indietro">${icona('indietro')}Indietro</button>` : '<span></span>'}
      <button type="button" class="tu-si" data-tu="avanti">Avanti${icona('avanti')}</button></div>`);
  scena.radice.classList.toggle('tu-libera', Boolean(t.libera));
  inquadra(true);
  const immagine = scena.scheda.querySelector('.tu-figura');
  if (immagine && !immagine.complete) immagine.addEventListener('load', () => disponi(), { once: true });
}
function cambiaPagina(dove) {
  creaScena(); togliLuce();
  rad.classList.add('tutorial-attivo');
  if (scena.scheda.open) scena.scheda.close();
  location.href = dove + (/^\/$/.test(dove) ? '?lingua=it' : '');
}

// ---------- Inquadratura, luce e freccia ----------
// Misure della parte visibile: in una pagina che sborda di lato, al telefono, innerWidth è più grande dello schermo.
const vista = window.visualViewport;
const largo = () => (vista ? Math.round(vista.width * vista.scale) : document.documentElement.clientWidth);
const alto = () => (vista ? Math.round(vista.height * vista.scale) : window.innerHeight);
const FERMO = new Set(['bottone-account', 'bottone-livello']);
const testata = () => document.querySelector('.testata')?.getBoundingClientRect().height || 52;
const zona = () => {
  const stretto = largo() < 760;
  const h = scena.scheda.getBoundingClientRect().height;
  return stretto ? { alto: testata() + 14, basso: alto() - h - 12 - 66, stretto } : { alto: testata() + 28, basso: alto() - 40, stretto };
};
const unione = (els) => els.map((e) => e.getBoundingClientRect()).reduce((a, r) => ({ left: Math.min(a.left, r.left), top: Math.min(a.top, r.top), right: Math.max(a.right, r.right), bottom: Math.max(a.bottom, r.bottom) }), { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity });
const elementiOra = () => attuale.t.cerca(attuale.s).filter(Boolean);

function inquadra(subito) {
  const els = elementiOra();
  if (!els.length) return disponi();
  if (!FERMO.has(els[0].classList[0])) {
    const r = unione(els), z = zona(), alta = r.bottom - r.top, posto = z.basso - z.alto;
    // Al computer si lascia sotto lo spazio della scheda quando sta sotto la parte in luce.
    const meta = z.stretto ? z.alto + Math.max(0, (posto - alta) / 2) : Math.max(z.alto, Math.min(alto() * 0.3, (alto() - alta) / 2));
    const delta = r.top - (alta > posto ? z.alto : meta);
    scrollBy({ top: delta, behavior: subito || lieve.matches ? 'instant' : 'smooth' });
  } else scrollTo({ top: 0, behavior: 'instant' });
  disponi();
  scena.radice.classList.remove('tu-entra'); void scena.radice.offsetWidth; scena.radice.classList.add('tu-entra');
}
function togliLuce() {
  attuale = null;
  if (!scena) return;
  scena.luce.hidden = true; scena.freccia.setAttribute('hidden', ''); scena.velo.style.clipPath = '';
  scena.radice.classList.remove('tu-libera');
}
function disponi() {
  if (!attuale || !scena?.scheda.open) return;
  const { luce, velo, freccia, asta, punta, scheda } = scena;
  const els = elementiOra();
  if (!els.length) { luce.hidden = true; freccia.setAttribute('hidden', ''); return; }
  const z = zona(), fermo = FERMO.has(els[0].classList[0]);
  const u = unione(els), b = 8;
  const r = { left: Math.max(6, u.left - b), right: Math.min(largo() - 6, u.right + b), top: u.top - (fermo ? 4 : b), bottom: u.bottom + (fermo ? 4 : b) };
  if (!fermo) { r.top = Math.max(r.top, z.alto - b); r.bottom = Math.min(r.bottom, z.stretto ? z.basso + b : alto() - 16); }
  if (r.bottom - r.top < 12) { luce.hidden = true; freccia.setAttribute('hidden', ''); velo.style.clipPath = ''; return; }
  luce.hidden = false;
  Object.assign(luce.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.right - r.left}px`, height: `${r.bottom - r.top}px` });
  velo.style.clipPath = `path(evenodd, "M0 0H${largo()}V${alto()}H0Z ${rettangolo(r, 12)}")`;

  // Posto della scheda: al telefono in basso (sotto la testata per la tappa dello spazio personale), al computer accanto alla luce.
  const s = scheda.getBoundingClientRect(), stacco = 76;
  const mira = attuale.t.punta && els.map((e) => e.matches?.(attuale.t.punta) ? e : e.querySelector(attuale.t.punta)).find(Boolean);
  let m = mira ? mira.getBoundingClientRect() : r;
  m = { left: Math.max(m.left, r.left), right: Math.min(m.right, r.right), top: Math.max(m.top, r.top), bottom: Math.min(m.bottom, r.bottom) };
  let x, y;
  if (z.stretto) { x = 12; y = fermo ? r.bottom + stacco : alto() - s.height - 12; }
  else if (fermo) { x = Math.min(largo() - s.width - 24, r.right - s.width + 40); y = r.bottom + stacco; }
  else {
    const centro = Math.max(z.alto, Math.min(alto() - s.height - 24, (r.top + r.bottom) / 2 - s.height / 2));
    // Nella tappa da provare la parte in luce cresce: la scheda sta a sinistra, dove non la copre mai.
    if (attuale.libera && r.left > s.width + stacco + 20) { x = r.left - stacco - s.width; y = centro; }
    else if (largo() - r.right > s.width + stacco + 20) { x = r.right + stacco; y = centro; }
    else if (alto() - r.bottom > s.height + stacco + 16) { x = Math.max(24, Math.min(largo() - s.width - 24, (m.left + m.right) / 2 - s.width / 2 - 120)); y = r.bottom + stacco; }
    else if (r.top - testata() > s.height + stacco + 16) { x = Math.max(24, (m.left + m.right) / 2 - s.width / 2 - 120); y = r.top - stacco - s.height; }
    else if (r.left > s.width + stacco + 20) { x = r.left - stacco - s.width; y = centro; }
    else { x = largo() - s.width - 24; y = alto() - s.height - 24; }
  }
  Object.assign(scheda.style, { left: `${x}px`, top: `${y}px`, right: 'auto', bottom: 'auto', margin: '0' });

  // Freccia curva dal bordo della scheda al punto indicato.
  const c = { left: x, top: y, right: x + s.width, bottom: y + s.height };
  const mx = Math.max(r.left + 18, Math.min(r.right - 18, (m.left + m.right) / 2)), my = (m.top + m.bottom) / 2;
  let da, a, k;
  if (c.top >= r.bottom) { const dx = Math.max(c.left + 40, Math.min(c.right - 70, mx - 90)); da = [dx, c.top - 6]; a = [mx, Math.min(r.bottom, m.bottom + 6) + 6]; k = [dx + (mx - dx) * 0.05, a[1] + 14]; }
  else if (c.bottom <= r.top) { const dx = Math.max(c.left + 40, Math.min(c.right - 70, mx - 90)); da = [dx, c.bottom + 6]; a = [mx, r.top - 6]; k = [dx, a[1] - 10]; }
  else if (c.left >= r.right) { da = [c.left - 6, (c.top + c.bottom) / 2]; a = [r.right + 6, my]; k = [(da[0] + a[0]) / 2, da[1]]; }
  else { da = [c.right + 6, (c.top + c.bottom) / 2]; a = [r.left - 6, my]; k = [(da[0] + a[0]) / 2, da[1]]; }
  freccia.removeAttribute('hidden');
  freccia.setAttribute('viewBox', `0 0 ${largo()} ${alto()}`);
  asta.setAttribute('d', `M${da} Q${k} ${a}`);
  const ang = Math.atan2(a[1] - k[1], a[0] - k[0]), l = 13;
  const p = (g) => [a[0] - l * Math.cos(ang + g), a[1] - l * Math.sin(ang + g)];
  punta.setAttribute('d', `M${p(0.5)} L${a} L${p(-0.5)}`);
}
const rettangolo = (r, g) => `M${r.left + g} ${r.top}H${r.right - g}A${g} ${g} 0 0 1 ${r.right} ${r.top + g}V${r.bottom - g}A${g} ${g} 0 0 1 ${r.right - g} ${r.bottom}H${r.left + g}A${g} ${g} 0 0 1 ${r.left} ${r.bottom - g}V${r.top + g}A${g} ${g} 0 0 1 ${r.left + g} ${r.top}Z`;

// ---------- Schermata finale ----------
function finale(s) {
  if (qui() !== `/${s.materia}`) return cambiaPagina(`/${s.materia}`);
  creaScena(); togliLuce();
  ripristinaPassi(s);
  try { localStorage.setItem(VISTO, String(Date.now())); } catch { /* niente */ }
  scrollTo({ top: 0, behavior: 'instant' });
  const p = document.querySelector('.pm-ap');
  const inizio = document.querySelector('.pm-ap-btn')?.getAttribute('href') || document.querySelector('.pm-voci a')?.getAttribute('href');
  const sblocca = document.querySelector('.pm-ap .pm-sblocca');
  const copre = document.querySelector('.pm-ap-compat')?.getAttribute('href');
  // In prova il GM vede il finale di chi non ha comprato, anche se la materia è già nel suo account.
  const prova = TUTORIAL.chi === 'gm' && rad.classList.contains('conto-gm');
  const daComprare = Boolean(sblocca && (prova || p?.getClientRects().length));
  mostraScheda('apertura tu-finale', `${TASTO_X}
    <h2 id="tu-titolo" tabindex="-1">Comincia da ${testo(materiaDellaPagina()?.nome || s.nome)}</h2>
    <p>${daComprare ? testo(p.querySelector('p').textContent.trim()) : collegato() ? 'Il materiale è già aperto nel tuo account.' : 'Questa materia è gratuita: per aprirla tutta basta l’account.'}</p>
    <a class="tu-si" href="${testo(inizio)}" data-tu="fine">${daComprare ? 'Inizia con l’anteprima gratuita' : 'Inizia dal primo capitolo'}${icona('avanti')}</a>
    ${daComprare ? `<a class="tu-compra" href="${testo(sblocca.getAttribute('href'))}" data-tu="fine">${icona('lucchetto')}${testo(sblocca.textContent.trim())}</a>
    ${collegato() ? '' : '<p class="tu-nota">Con l’account gratuito il primo acquisto di una materia costa il 10% in meno.</p>'}` : ''}
    <div class="tu-altri">${daComprare && copre ? `<a href="${testo(copre)}" data-tu="fine">${icona('foglio')}Il sito copre il tuo esame?</a>` : ''}
      <a href="/?lingua=it#materie-home" data-tu="fine">${icona('griglia')}Scegli un’altra materia</a></div>`);
}

// ---------- Comandi ----------
function chiudi(avvisa = true) {
  const s = leggi();
  const inApertura = !s;
  ripristinaPassi(s);
  if (s?.passiAccesi) { const c = document.querySelector('[data-passi]'); if (c?.checked) { c.checked = false; c.dispatchEvent(new Event('change')); } }
  salva(null);
  try { localStorage.setItem(VISTO, String(Date.now())); } catch { /* niente */ }
  togliLuce();
  scena.scheda.close();
  rad.classList.remove('tutorial-attivo');
  scena.radice.dataset.vista = '';
  if (avvisa && !inApertura) document.dispatchEvent(new CustomEvent('tutorial-chiuso'));
}
function alClic(e) {
  const b = e.target.closest('[data-tu]');
  if (!b) return;
  const s = leggi();
  switch (b.dataset.tu) {
    case 'chiudi': return chiudi();
    case 'avvia': return avvia();
    case 'aree': return scegliArea();
    case 'area': return scegliMateria(b.dataset.area);
    case 'materia': return avvia({ materia: b.dataset.materia, nome: b.dataset.nome, capitolo: CAPITOLO_ESEMPIO[b.dataset.materia] });
    case 'avanti': return vai({ ...s, n: s.n + 1 }, 1);
    case 'indietro': return vai({ ...s, n: Math.max(0, s.n - 1) }, -1);
    case 'fine': return chiudi(false);
  }
}
function alTasto(e) {
  if (!scena?.scheda.open) return;
  if (e.key === 'Escape') { e.preventDefault(); chiudi(); }
  if (attuale && e.key === 'ArrowRight') scena.scheda.querySelector('[data-tu="avanti"]')?.click();
  if (attuale && e.key === 'ArrowLeft') scena.scheda.querySelector('[data-tu="indietro"]')?.click();
}
// Nella tappa da provare la luce segue i passaggi che compaiono.
document.addEventListener('click', (e) => {
  if (attuale?.t.libera && e.target.closest?.('.passo-avanti, .passo-tutto')) setTimeout(() => { if (attuale) inquadraFine(); }, 60);
});
function inquadraFine() {
  const els = elementiOra();
  // Finiti i passaggi del primo esercizio il testo della scheda cambia e la luce resta su quello.
  if (attuale.t.finito && !els.some((e) => e.matches('.passi-comandi'))) scena.scheda.querySelector('.tu-testo').textContent = attuale.t.finito;
  if (!els.length) return disponi();
  const r = unione(els), z = zona();
  if (r.bottom > z.basso || r.top < z.alto) scrollBy({ top: r.bottom - z.basso, behavior: lieve.matches ? 'instant' : 'smooth' });
  disponi();
}

export function riprendi() {
  const s = leggi();
  if (s) vai(s, 1);
}
