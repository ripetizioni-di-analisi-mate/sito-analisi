// Galleria (30/12/2026, richiesta di Carmine: «personalizzare il sito in una specie di Galleria», scelta A + B, solo account GM).
// Ogni opera è una figura che si ridisegna al variare di un parametro. Le stesse funzioni servono alla build
// (src/pages/galleria.astro scrive la figura nella pagina) e al browser (cursore, src/scripts/galleria.mjs).
//
// Un'opera: { id, materia, capitolo, titolo, tex, testo, tinta, cursore: { nome, min, max, passo, valore }, disegna(v), lettura(v) }
//   testo    può contenere formule fra $…$, rese in pagina con KaTeX;
//   disegna  restituisce il contenuto di un <svg viewBox="0 0 400 300">;
//   lettura  è la frase accanto al cursore (HTML semplice, numeri già arrotondati).
// Per ogni capitolo c'è al più un'opera: la sala personale colora l'opera con l'avanzamento di quel capitolo.

export const L = 400, H = 300;
const TINTE = { blu: '#3b5f8f', petrolio: '#2f6f68', ocra: '#b57a1f', viola: '#6f5c9b', rosso: '#b2493a' };
const INK = '#23302e', ASSE = '#7b857f';

const r1 = (x) => Math.round(x * 10) / 10;
/** Numero all'italiana, con un numero fisso di cifre decimali e il segno meno tipografico. */
export const num = (x, d = 2) => {
  const s = x.toFixed(d).replace('.', ',');
  return (Number(x.toFixed(d)) === 0 ? s.replace('-', '') : s.replace('-', '−'));
};
const testo = (x, y, t, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${o.a ?? 'middle'}" font-size="${o.s ?? 14}" fill="${o.c ?? INK}"${o.i === false ? '' : ' font-style="italic"'} class="op-t${o.h ? ' op-h' : ''}">${t}</text>`;
const punto = (x, y, c, r = 4.5, vuoto = false) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${vuoto ? '#fff' : c}" stroke="${vuoto ? c : '#fff'}" stroke-width="${vuoto ? 2 : 1.5}"/>`;
const linea = (x1, y1, x2, y2, c, w = 1.4, extra = '') => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
const TRATTI = 'stroke-dasharray="5 5"';
function freccia(x1, y1, x2, y2, c, w = 1.4, p = 7) {
  const a = Math.atan2(y2 - y1, x2 - x1), q = 0.42;
  const b = (s) => `${r1(x2 - p * Math.cos(a + s * q))} ${r1(y2 - p * Math.sin(a + s * q))}`;
  return linea(x1, y1, x2, y2, c, w) + `<path d="M${b(1)}L${r1(x2)} ${r1(y2)}L${b(-1)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
/** Piano cartesiano: x in [x0, x1], y in [y0, y1], dentro il riquadro con margine. Con `uguali` le unità sui due assi coincidono. */
function piano(x0, x1, y0, y1, { nx = 'x', ny = 'y', uguali = false, destra = false } = {}) {
  const mx = 26, my = 24;
  let sx = (L - 2 * mx) / (x1 - x0), sy = (H - 2 * my) / (y1 - y0);
  if (uguali) sx = sy = Math.min(sx, sy);
  const ox = (L - sx * (x1 - x0)) / 2 - sx * x0, oy = (H + sy * (y1 - y0)) / 2 + sy * y0;
  const X = (x) => ox + sx * x, Y = (y) => oy - sy * y;
  const assi = freccia(X(x0) - 8, Y(0), X(x1) + 12, Y(0), ASSE) + freccia(X(0), Y(y0) + 8, X(0), Y(y1) - 12, ASSE)
    + testo(X(x1) + (nx.length > 2 ? 15 : 10), Y(0) + 17, nx, { c: ASSE, a: nx.length > 2 ? 'end' : 'middle' }) + testo(X(0) + (destra ? 9 : -9), Y(y1) - 4, ny, { c: ASSE, a: destra ? 'start' : 'end' });
  /** Grafico di f su [a, b]; si interrompe dove esce dal riquadro. */
  const curva = (f, a, b, c, w = 3, extra = '', n = 260) => {
    let d = '', su = false;
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n, y = f(x), ok = Number.isFinite(y) && y >= y0 - (y1 - y0) * 0.02 && y <= y1 + (y1 - y0) * 0.02;
      if (ok) d += `${su ? 'L' : 'M'}${r1(X(x))} ${r1(Y(y))}`;
      su = ok;
    }
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  };
  const tacca = (x, t) => linea(X(x), Y(0) - 3, X(x), Y(0) + 3, ASSE, 1.2) + testo(X(x), Y(0) + 17, t, { s: 12.5, c: ASSE, i: false, h: true });
  const taccaY = (y, t) => linea(X(0) - 3, Y(y), X(0) + 3, Y(y), ASSE, 1.2) + testo(X(0) - 8, Y(y) + 4, t, { s: 12.5, c: ASSE, i: false, a: 'end' });
  return { X, Y, sx, sy, assi, curva, tacca, taccaY };
}

// ---------- conti usati nelle figure e nelle letture (controllati da strumenti/galleria.test.mjs) ----------
export const conti = {
  euler: (n) => (1 + 1 / n) ** n,
  taylorSen: (x, grado) => { let s = 0, t = x; for (let k = 1; k <= grado; k += 2) { s += t; t *= (-x * x) / ((k + 1) * (k + 2)); } return s; },
  riemannSen: (n) => { let s = 0; for (let k = 0; k < n; k++) s += Math.sin((k * Math.PI) / n); return (s * Math.PI) / n; },
  areaImpropria: (p) => (p > 1 ? 1 / (p - 1) : Infinity),
  geometrica: (n) => 1 - 0.5 ** n,
  logistica: (x, y0) => y0 / (y0 + (1 - y0) * Math.exp(-x)),
  circuitazione: (r) => 2 * Math.PI * r * r,
  fourierQuadra: (x, n) => { let s = 0; for (let k = 1; k <= n; k++) s += Math.sin((2 * k - 1) * x) / (2 * k - 1); return (4 / Math.PI) * s; },
  gittata: (gradi, v0 = 20, g = 9.81) => (v0 * v0 * Math.sin((2 * gradi * Math.PI) / 180)) / g,
  /** Soluzione di x'' + 2γx' + ω0²x = 0 con x(0) = 1, x'(0) = 0, per γ < ω0. */
  smorzato: (t, g, w0 = 2) => { const w = Math.sqrt(w0 * w0 - g * g); return Math.exp(-g * t) * (Math.cos(w * t) + (g / w) * Math.sin(w * t)); },
  /** Anomalia eccentrica dall'anomalia media (equazione di Keplero), con il metodo di Newton. */
  keplero: (M, e) => { let E = e > 0.6 ? Math.PI : M; for (let i = 0; i < 40; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return E; },
};

const interi = (min, max, valore, nome) => ({ nome, min, max, passo: 1, valore });

export const OPERE = [
  {
    id: 'potenze', materia: 'analisi-1', capitolo: 'insiemi', titolo: 'Le funzioni potenza', tex: 'y=x^n', tinta: TINTE.blu,
    testo: 'Se $n$ è pari il grafico è simmetrico rispetto all’asse $y$, se $n$ è dispari è simmetrico rispetto all’origine. Tutte le curve passano per l’origine e per il punto $(1,1)$.',
    cursore: interi(1, 8, 4, 'Esponente n'),
    lettura: (n) => `<i>n</i> = ${n}, ${n % 2 ? 'dispari' : 'pari'}`,
    disegna(n) {
      const p = piano(-1.6, 1.6, -1.3, 1.6);
      let s = p.assi;
      for (let k = 1; k <= 8; k++) if (k !== n) s += p.curva((x) => x ** k, -1.6, 1.6, this.tinta, 1.4, 'opacity=".25"');
      return s + p.curva((x) => x ** n, -1.6, 1.6, this.tinta, 3.6) + punto(p.X(1), p.Y(1), this.tinta) + testo(p.X(1) + 12, p.Y(1) + 16, '(1, 1)', { a: 'start', i: false, s: 13 });
    },
  },
  {
    id: 'radici-dell-unita', materia: 'analisi-1', capitolo: 'numeri-complessi', titolo: 'Le radici dell’unità', tex: 'z^n=1', tinta: TINTE.viola,
    testo: 'Le $n$ soluzioni complesse hanno modulo 1 e gli argomenti di due soluzioni consecutive differiscono di $\\dfrac{2\\pi}{n}$. Per $n\\ge 3$ sono quindi i vertici di un poligono regolare inscritto nella circonferenza unitaria.',
    cursore: interi(3, 12, 7, 'Indice n'),
    lettura: (n) => `${n} radici, un angolo di ${Number.isInteger(360 / n) ? 360 / n : `circa ${num(360 / n, 1)}`}° fra due consecutive`,
    disegna(n) {
      const p = piano(-1.35, 1.35, -1.2, 1.2, { nx: 'Re', ny: 'Im', uguali: true });
      const v = Array.from({ length: n }, (_, k) => [Math.cos((2 * Math.PI * k) / n), Math.sin((2 * Math.PI * k) / n)]);
      let s = `<circle cx="${r1(p.X(0))}" cy="${r1(p.Y(0))}" r="${r1(p.sx)}" fill="none" stroke="${this.tinta}" stroke-width="1.3" opacity=".45"/>`;
      s += `<polygon points="${v.map(([x, y]) => `${r1(p.X(x))},${r1(p.Y(y))}`).join(' ')}" fill="${this.tinta}" fill-opacity=".16" stroke="${this.tinta}" stroke-width="2.6" stroke-linejoin="round"/>` + p.assi;
      for (const [x, y] of v) s += linea(p.X(0), p.Y(0), p.X(x), p.Y(y), this.tinta, 1, 'opacity=".45"');
      for (const [x, y] of v) s += punto(p.X(x), p.Y(y), this.tinta, 5);
      return s + testo(p.X(1) + 9, p.Y(0) - 9, '1', { i: false, s: 13, a: 'start' });
    },
  },
  {
    id: 'numero-e', materia: 'analisi-1', capitolo: 'successioni', titolo: 'La successione che definisce e', tex: 'a_n=\\left(1+\\dfrac{1}{n}\\right)^{n}', tinta: TINTE.petrolio,
    testo: 'La successione è strettamente crescente e limitata, quindi è convergente. Il suo limite è il numero $e$.',
    cursore: interi(1, 40, 14, 'Termini n'),
    lettura: (n) => `<i>a</i><sub>${n}</sub> ${n === 1 ? '= 2' : `≈ ${num(conti.euler(n), 4)}`}, &nbsp;<i>e</i> ≈ 2,7183`,
    disegna(n) {
      const p = piano(0, 41, 0, 3.05, { nx: 'n', ny: 'a<tspan dy="3" font-size="10">n</tspan>' });
      let s = p.assi + linea(p.X(0), p.Y(Math.E), p.X(41), p.Y(Math.E), TINTE.ocra, 1.8, TRATTI) + testo(p.X(39.5), p.Y(Math.E) - 9, 'e', { c: TINTE.ocra, s: 17 });
      for (let k = 1; k <= n; k++) s += linea(p.X(k), p.Y(0), p.X(k), p.Y(conti.euler(k)), this.tinta, 1, 'opacity=".28"');
      for (let k = 1; k <= n; k++) s += punto(p.X(k), p.Y(conti.euler(k)), this.tinta, k === n ? 6 : 4);
      return s;
    },
  },
  {
    id: 'limite-notevole', materia: 'analisi-1', capitolo: 'limiti', titolo: 'Il limite notevole del seno', tex: '\\lim_{x\\to 0}\\dfrac{\\sin x}{x}=1', tinta: TINTE.rosso,
    testo: 'La funzione non è definita in $x=0$. Quando $x$ tende a 0 il rapporto tende a 1, perciò il grafico si avvicina al punto $(0,1)$, che è segnato vuoto.',
    cursore: { nome: 'Distanza di x da 0', min: 0.1, max: 9, passo: 0.1, valore: 2 },
    lettura: (h) => `per <i>x</i> = ±${num(h, 1)} il rapporto vale ${num(Math.sin(h) / h, 3)}`,
    disegna(h) {
      const f = (x) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x), p = piano(-10, 10, -0.45, 1.25);
      return p.assi + linea(p.X(-10), p.Y(1), p.X(10), p.Y(1), TINTE.ocra, 1.5, TRATTI) + p.curva(f, -10, 10, this.tinta, 3.4)
        + [-h, h].map((x) => linea(p.X(x), p.Y(0), p.X(x), p.Y(f(x)), INK, 1.3, TRATTI) + punto(p.X(x), p.Y(f(x)), INK, 5.5)).join('')
        + punto(p.X(0), p.Y(1), this.tinta, 5, true) + testo(p.X(0) - 9, p.Y(1) - 9, '1', { i: false, s: 13, a: 'end' });
    },
  },
  {
    id: 'taylor', materia: 'analisi-1', capitolo: 'derivate', titolo: 'I polinomi di Taylor del seno', tex: '\\sin x=x-\\dfrac{x^3}{3!}+\\dfrac{x^5}{5!}-\\cdots', tinta: TINTE.blu,
    testo: 'Il polinomio di Taylor di $\\sin x$ con centro in 0 contiene soltanto potenze dispari. Aumentando il grado, il polinomio approssima bene la funzione su un intervallo sempre più ampio.',
    cursore: { nome: 'Grado del polinomio', min: 1, max: 15, passo: 2, valore: 7 },
    lettura: (n) => `grado ${n}, in <i>x</i> = 3 il polinomio vale ${num(conti.taylorSen(3, n), 4)} e sin&nbsp;3&nbsp;≈&nbsp;${num(Math.sin(3), 4)}`,
    disegna(n) {
      const p = piano(-9, 9, -2.4, 2.4);
      let s = p.assi + p.curva(Math.sin, -9, 9, INK, 2, 'opacity=".55"');
      for (let k = 1; k < n; k += 2) s += p.curva((x) => conti.taylorSen(x, k), -9, 9, this.tinta, 1.3, 'opacity=".3"', 500);
      return s + p.curva((x) => conti.taylorSen(x, n), -9, 9, this.tinta, 3.6, '', 500) + punto(p.X(0), p.Y(0), this.tinta);
    },
  },
  {
    id: 'cubica', materia: 'analisi-1', capitolo: 'studio-di-funzione', titolo: 'Una cubica con parametro', tex: 'y=x^3-3ax', tinta: TINTE.ocra,
    testo: 'La derivata è $y\'=3(x^2-a)$. Per $a\\le 0$ la funzione è strettamente crescente su $\\mathbb{R}$. Per $a>0$ ha un massimo relativo in $x=-\\sqrt{a}$ e un minimo relativo in $x=\\sqrt{a}$.',
    cursore: { nome: 'Parametro a', min: -1, max: 2, passo: 0.1, valore: 1.5 },
    lettura: (a) => (a > 0.04 ? `<i>a</i> = ${num(a, 1)}, massimo relativo in <i>x</i> ≈ ${num(-Math.sqrt(a))} e minimo relativo in <i>x</i> ≈ ${num(Math.sqrt(a))}` : `<i>a</i> = ${num(a, 1)}, nessun estremo relativo`),
    disegna(a) {
      const p = piano(-3, 3, -7, 7), f = (t) => (x) => x ** 3 - 3 * t * x;
      let s = p.assi;
      for (const t of [-1, -0.25, 0.5, 1.25, 2]) s += p.curva(f(t), -3, 3, this.tinta, 1.2, 'opacity=".22"');
      s += p.curva(f(a), -3, 3, this.tinta, 3.6);
      if (a > 0.04) for (const [x, t, dy] of [[-Math.sqrt(a), 'max', -12], [Math.sqrt(a), 'min', 22]]) {
        const y = f(a)(x);
        s += linea(p.X(x), p.Y(0), p.X(x), p.Y(y), INK, 1.2, TRATTI) + punto(p.X(x), p.Y(y), INK, 5) + testo(p.X(x), p.Y(y) + dy, t, { i: false, s: 13 });
      }
      return s;
    },
  },
  {
    id: 'riemann', materia: 'analisi-1', capitolo: 'integrali', titolo: 'Le somme di Riemann', tex: '\\int_0^{\\pi}\\sin x\\,dx=2', tinta: TINTE.petrolio,
    testo: 'L’intervallo $[0,\\pi]$ è diviso in $n$ parti uguali e ogni rettangolo ha per altezza il valore della funzione nell’estremo sinistro. Quando $n$ tende a $+\\infty$ la somma delle aree tende all’integrale.',
    cursore: interi(2, 60, 12, 'Rettangoli n'),
    lettura: (n) => `<i>n</i> = ${n}, somma delle aree ≈ ${num(conti.riemannSen(n), 4)}`,
    disegna(n) {
      const p = piano(0, 3.5, 0, 1.2), h = Math.PI / n;
      let s = '';
      for (let k = 0; k < n; k++) { const y = Math.sin(k * h); s += `<rect x="${r1(p.X(k * h))}" y="${r1(p.Y(y))}" width="${r1(p.sx * h)}" height="${r1(p.sy * y)}" fill="${this.tinta}" fill-opacity="${k % 2 ? 0.34 : 0.24}" stroke="${this.tinta}" stroke-width="${n > 30 ? 0.6 : 1.1}"/>`; }
      return s + p.assi + p.curva(Math.sin, 0, Math.PI, INK, 3) + p.tacca(Math.PI, 'π') + p.taccaY(1, '1');
    },
  },
  {
    id: 'integrale-improprio', materia: 'analisi-1', capitolo: 'integrali-impropri', titolo: 'Una regione illimitata', tex: '\\int_1^{+\\infty}\\dfrac{1}{x^{p}}\\,dx', tinta: TINTE.rosso,
    testo: 'La regione sotto il grafico è illimitata. Se $p>1$ l’integrale converge e l’area vale $\\dfrac{1}{p-1}$. Se $p\\le 1$ l’integrale diverge a $+\\infty$.',
    cursore: { nome: 'Esponente p', min: 0.4, max: 3, passo: 0.1, valore: 1.8 },
    lettura: (p) => (p > 1.0001 ? `<i>p</i> = ${num(p, 1)}, l’area vale ${num(conti.areaImpropria(p))}` : `<i>p</i> = ${num(p, 1)}, l’integrale diverge`),
    disegna(e) {
      const p = piano(0, 10, 0, 1.55), f = (x) => x ** -e;
      let d = `M${r1(p.X(1))} ${r1(p.Y(0))}`;
      for (let i = 0; i <= 120; i++) { const x = 1 + (9.2 * i) / 120; d += `L${r1(p.X(x))} ${r1(p.Y(f(x)))}`; }
      return `<path d="${d}L${r1(p.X(10.2))} ${r1(p.Y(0))}Z" fill="${this.tinta}" fill-opacity="${e > 1.0001 ? 0.3 : 0.14}"/>` + p.assi
        + linea(p.X(1), p.Y(0), p.X(1), p.Y(1), INK, 1.4, TRATTI) + p.curva(f, 0.3, 10.2, this.tinta, 3.4) + punto(p.X(1), p.Y(1), INK, 4.5) + p.tacca(1, '1') + p.taccaY(1, '1');
    },
  },
  {
    id: 'serie-geometrica', materia: 'analisi-1', capitolo: 'serie', titolo: 'La serie geometrica nel quadrato', tex: '\\sum_{k=1}^{+\\infty}\\dfrac{1}{2^{k}}=1', tinta: TINTE.viola,
    testo: 'Il quadrato ha area 1. Ogni rettangolo ha area pari alla metà di quello precedente, quindi dopo $N$ rettangoli resta scoperta un’area uguale a $\\dfrac{1}{2^{N}}$, che tende a 0.',
    cursore: interi(1, 10, 5, 'Rettangoli N'),
    lettura: (n) => `<i>N</i> = ${n}, area coperta ${n < 4 ? '=' : '≈'} ${num(conti.geometrica(n), n < 4 ? n : 4)}`,
    disegna(n) {
      const lato = 236, colori = [TINTE.viola, TINTE.blu, TINTE.petrolio, TINTE.ocra, TINTE.rosso];
      let x = (L - lato) / 2, y = (H - lato) / 2, w = lato, h = lato, s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
      for (let k = 1; k <= n; k++) {
        const v = k % 2 === 1, rw = v ? w / 2 : w, rh = v ? h : h / 2;
        s += `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${rw.toFixed(2)}" height="${rh.toFixed(2)}" fill="${colori[(k - 1) % 5]}" fill-opacity=".82" stroke="#fff" stroke-width="1.4"/>`;
        if (k <= 5) {
          const cx = x + rw / 2, cy = y + rh / 2, c = [22, 20, 17, 14, 11][k - 1];
          s += testo(cx, cy - c * 0.28, '1', { c: '#fff', s: c, i: false }) + linea(cx - c * 0.62, cy, cx + c * 0.62, cy, '#fff', 1.3) + testo(cx, cy + c * 0.95, String(2 ** k), { c: '#fff', s: c, i: false });
        }
        if (v) { x += rw; w -= rw; } else { y += rh; h -= rh; }
      }
      return s + `<rect x="${(L - lato) / 2}" y="${(H - lato) / 2}" width="${lato}" height="${lato}" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
    },
  },
  {
    id: 'campo-di-direzioni', materia: 'analisi-1', capitolo: 'equazioni-differenziali', titolo: 'Un campo di direzioni', tex: "y'=y(1-y)", tinta: TINTE.blu,
    testo: 'In ogni punto il trattino ha la pendenza assegnata dall’equazione. La curva evidenziata è la soluzione del problema di Cauchy con dato $y(0)=y_0$. Se $y_0>0$ la soluzione tende a 1 per $x\\to+\\infty$.',
    cursore: { nome: 'Dato iniziale y₀', min: 0.05, max: 1.95, passo: 0.05, valore: 0.15 },
    lettura: (y) => `<i>y</i>(0) = ${num(y)}, &nbsp;<i>y</i>(6) ≈ ${num(conti.logistica(6, y), 3)}`,
    disegna(y0) {
      const p = piano(0, 6.2, 0, 2.05);
      let s = '';
      for (let i = 0; i <= 20; i++) for (let j = 0; j <= 13; j++) {
        const x = 0.15 + i * 0.295, y = 0.06 + j * 0.15, a = Math.atan2(p.sy * y * (1 - y), p.sx), q = 6;
        s += linea(p.X(x) - q * Math.cos(a), p.Y(y) + q * Math.sin(a), p.X(x) + q * Math.cos(a), p.Y(y) - q * Math.sin(a), this.tinta, 1.3, 'opacity=".38"');
      }
      return s + p.assi + linea(p.X(0), p.Y(1), p.X(6.2), p.Y(1), TINTE.ocra, 1.6, TRATTI) + p.curva((x) => conti.logistica(x, y0), 0, 6.2, TINTE.rosso, 3.6) + punto(p.X(0), p.Y(y0), TINTE.rosso, 5.5) + p.taccaY(1, '1');
    },
  },
  {
    id: 'sella', materia: 'analisi-2', capitolo: 'massimi-e-minimi', titolo: 'Il punto di sella', tex: 'z=x^2-y^2', tinta: TINTE.viola,
    testo: 'L’origine è un punto stazionario. Lungo l’asse $x$ la funzione vale $x^2$ e in 0 ha un minimo, lungo l’asse $y$ vale $-y^2$ e in 0 ha un massimo. L’origine è quindi un punto di sella.',
    cursore: { nome: 'Rotazione', min: 0, max: 360, passo: 3, valore: 33 },
    lettura: (g) => `superficie ruotata di ${g}°`,
    disegna(g) {
      const a = (g * Math.PI) / 180, k = 0.5, S = 92, N = 14; // proiezione ortogonale, vista dall'alto con pendenza k
      const P = (x, y, z) => { const u = x * Math.cos(a) - y * Math.sin(a), v = x * Math.sin(a) + y * Math.cos(a); return [L / 2 + S * u, 152 + S * (v * k - z * 0.78), v]; };
      const facce = [];
      const t = (i) => -1 + (2 * i) / N;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const v = [[t(i), t(j)], [t(i + 1), t(j)], [t(i + 1), t(j + 1)], [t(i), t(j + 1)]].map(([x, y]) => P(x, y, x * x - y * y));
        const xm = (t(i) + t(i + 1)) / 2, ym = (t(j) + t(j + 1)) / 2;
        facce.push({ v, z: xm * xm - ym * ym, d: P(xm, ym, 0)[2] });
      }
      facce.sort((f, h) => f.d - h.d);
      const misto = (z) => { const q = (z + 1) / 2, A = [47, 111, 104], B = [214, 190, 226], C = [111, 92, 155]; const [m, n, w] = q < 0.5 ? [A, B, q * 2] : [B, C, q * 2 - 1]; return `rgb(${m.map((c, i) => Math.round(c + (n[i] - c) * w)).join(',')})`; };
      const as = (x, y, z, n) => { const o = P(0, 0, 0), e = P(x, y, z); return freccia(o[0], o[1], e[0], e[1], INK, 1.5) + testo(e[0] + (e[0] >= o[0] ? 11 : -11), e[1] + 4, n); };
      return facce.map((f) => `<polygon points="${f.v.map((q) => `${r1(q[0])},${r1(q[1])}`).join(' ')}" fill="${misto(f.z)}" fill-opacity=".93" stroke="#fff" stroke-width=".8" stroke-linejoin="round"/>`).join('')
        + as(1.5, 0, 0, 'x') + as(0, 1.5, 0, 'y') + as(0, 0, 1.45, 'z') + punto(...P(0, 0, 0).slice(0, 2), TINTE.rosso, 5);
    },
  },
  {
    id: 'circuitazione', materia: 'analisi-2', capitolo: 'campi-vettoriali', titolo: 'La circuitazione di un campo', tex: '\\vec F(x,y)=(-y,\\,x)', tinta: TINTE.petrolio,
    testo: 'La circuitazione lungo la circonferenza di raggio $R$, percorsa in verso antiorario, vale $2\\pi R^2$. Per il teorema di Green è uguale all’integrale doppio di $2$ sul cerchio, cioè al doppio dell’area.',
    cursore: { nome: 'Raggio R', min: 0.4, max: 2, passo: 0.1, valore: 1.5 },
    lettura: (R) => `<i>R</i> = ${num(R, 1)}, circuitazione ≈ ${num(conti.circuitazione(R))}`,
    disegna(R) {
      const p = piano(-3, 3, -2.3, 2.3, { uguali: true });
      let s = `<circle cx="${r1(p.X(0))}" cy="${r1(p.Y(0))}" r="${r1(R * p.sx)}" fill="${TINTE.ocra}" fill-opacity=".16"/>` + p.assi;
      for (let i = -7; i <= 7; i++) for (let j = -5; j <= 5; j++) {
        const x = i * 0.42, y = j * 0.42; if (!i && !j) continue;
        s += freccia(p.X(x + 0.055 * y), p.Y(y - 0.055 * x), p.X(x - 0.055 * y), p.Y(y + 0.055 * x), this.tinta, 1.5, 4.5);
      }
      s += `<circle cx="${r1(p.X(0))}" cy="${r1(p.Y(0))}" r="${r1(R * p.sx)}" fill="none" stroke="${TINTE.rosso}" stroke-width="3.2"/>`;
      for (const t of [0.7, 0.7 + (2 * Math.PI) / 3, 0.7 + (4 * Math.PI) / 3]) {
        const q = (u) => [p.X(R * Math.cos(u)), p.Y(R * Math.sin(u))];
        s += freccia(...q(t - 0.02), ...q(t + 0.06), TINTE.rosso, 3, 10);
      }
      return s;
    },
  },
  {
    id: 'fourier', materia: 'analisi-2', capitolo: 'serie-di-fourier', titolo: 'L’onda quadra di Fourier', tex: 'S_N(x)=\\dfrac{4}{\\pi}\\sum_{k=1}^{N}\\dfrac{\\sin((2k-1)x)}{2k-1}', tinta: TINTE.rosso,
    testo: 'Le somme parziali della serie di Fourier tendono all’onda quadra nei punti in cui essa è continua. Vicino ai salti resta un’oscillazione la cui altezza non tende a 0. È il fenomeno di Gibbs.',
    cursore: interi(1, 30, 5, 'Termini N'),
    lettura: (n) => `<i>N</i> = ${n}, in <i>x</i> = π/2 la somma vale ${num(conti.fourierQuadra(Math.PI / 2, n), 3)}`.replace('π/2', '<span class="fr"><span>π</span><span>2</span></span>'),
    disegna(n) {
      const p = piano(-6.6, 6.6, -1.55, 1.55), P = Math.PI;
      let s = p.assi;
      for (const [a, b, y] of [[-2 * P, -P, 1], [-P, 0, -1], [0, P, 1], [P, 2 * P, -1]]) s += linea(p.X(a), p.Y(y), p.X(b), p.Y(y), INK, 2, 'opacity=".5"');
      for (let k = 1; k < Math.min(n, 4); k++) s += p.curva((x) => conti.fourierQuadra(x, k), -6.6, 6.6, this.tinta, 1.2, 'opacity=".25"', 500);
      return s + p.curva((x) => conti.fourierQuadra(x, n), -6.6, 6.6, this.tinta, n > 14 ? 2 : 3, '', 900) + p.tacca(P, 'π') + p.tacca(-P, '−π');
    },
  },
  {
    id: 'proiettile', materia: 'fisica-1', capitolo: 'moto-nel-piano', titolo: 'La gittata di un proiettile', tex: 'R=\\dfrac{v_0^2\\sin 2\\alpha}{g}', tinta: TINTE.ocra,
    testo: 'Il proiettile parte dal suolo con velocità di modulo $v_0=20\\ \\mathrm{m/s}$ e la resistenza dell’aria è trascurabile. La gittata è massima per $\\alpha=45^\\circ$. Due angoli complementari danno la stessa gittata.',
    cursore: { nome: 'Angolo di lancio', min: 10, max: 80, passo: 1, valore: 60 },
    lettura: (a) => `<i>α</i> = ${a}°, gittata ≈ ${num(conti.gittata(a), 1)} m`,
    disegna(a) {
      const p = piano(0, 44, 0, 22, { nx: 'x (m)', ny: 'y (m)', uguali: true, destra: true }), g = 9.81, v = 20;
      const y = (gr) => { const t = (gr * Math.PI) / 180; return (x) => x * Math.tan(t) - (g * x * x) / (2 * v * v * Math.cos(t) ** 2); };
      let s = p.assi;
      for (const k of [15, 30, 45, 60, 75]) s += p.curva(y(k), 0, conti.gittata(k), this.tinta, 1.2, 'opacity=".25"');
      const R = conti.gittata(a), al = (a * Math.PI) / 180;
      if (a !== 45) s += p.curva(y(90 - a), 0, R, INK, 1.8, TRATTI);
      s += p.curva(y(a), 0, R, this.tinta, 3.8);
      const x0 = p.X(0), y0 = p.Y(0), dx = 58 * Math.cos(al), dy = 58 * Math.sin(al);
      return s + freccia(x0, y0, x0 + dx, y0 - dy, TINTE.rosso, 2.6, 9) + punto(p.X(R), y0, this.tinta, 6) + p.tacca(10, '10') + p.tacca(20, '20') + p.tacca(30, '30');
    },
  },
  {
    id: 'oscillatore', materia: 'fisica-1', capitolo: 'oscillazioni', titolo: 'L’oscillatore smorzato', tex: '\\ddot x+2\\gamma\\dot x+\\omega_0^2x=0', tinta: TINTE.petrolio,
    testo: 'Qui $\\omega_0=2\\ \\mathrm{rad/s}$ e il corpo parte da fermo con $x(0)=1\\ \\mathrm{m}$. Se $0<\\gamma<\\omega_0$ l’ampiezza diminuisce con legge esponenziale. Se $\\gamma=0$ il moto è armonico.',
    cursore: { nome: 'Coefficiente γ (1/s)', min: 0, max: 0.8, passo: 0.02, valore: 0.2 },
    lettura: (g) => (g < 0.001 ? '<i>γ</i> = 0, moto armonico' : `<i>γ</i> = ${num(g)} s<sup>−1</sup>, l’ampiezza si dimezza ogni ${num(Math.LN2 / g, 1)} s`),
    disegna(g) {
      const p = piano(0, 15.5, -1.2, 1.2, { nx: 't', ny: 'x' }), A = 2 / Math.sqrt(4 - g * g);
      let s = p.assi;
      for (const k of [1, -1]) s += p.curva((t) => k * A * Math.exp(-g * t), 0, 15.5, TINTE.ocra, 1.7, TRATTI);
      return s + p.curva((t) => conti.smorzato(t, g), 0, 15.5, this.tinta, 3.6, '', 500) + punto(p.X(0), p.Y(1), this.tinta, 5.5);
    },
  },
  {
    id: 'keplero', materia: 'fisica-1', capitolo: 'gravitazione', titolo: 'La seconda legge di Keplero', tex: '\\dfrac{dA}{dt}=\\text{costante}', tinta: TINTE.blu,
    testo: 'Il Sole occupa uno dei fuochi dell’ellisse. I dodici settori sono percorsi in tempi uguali e hanno la stessa area, quindi il pianeta è più veloce quando è più vicino al Sole.',
    cursore: { nome: 'Eccentricità e', min: 0, max: 0.8, passo: 0.02, valore: 0.56 },
    lettura: (e) => (e < 0.001 ? '<i>e</i> = 0, orbita circolare e velocità costante' : `<i>e</i> = ${num(e)}, la velocità massima è ${num((1 + e) / (1 - e), 1)} volte la minima`),
    disegna(e) {
      const a = 136, b = a * Math.sqrt(1 - e * e), cx = L / 2, cy = H / 2, fx = cx + a * e, n = 12;
      const Q = (E) => [cx + a * Math.cos(E), cy - b * Math.sin(E)];
      let s = '';
      const E = Array.from({ length: n + 1 }, (_, k) => (k === n ? 2 * Math.PI : conti.keplero((2 * Math.PI * k) / n, e)));
      for (let k = 0; k < n; k++) {
        let d = `M${r1(fx)} ${cy}`;
        for (let i = 0; i <= 16; i++) d += `L${Q(E[k] + ((E[k + 1] - E[k]) * i) / 16).map(r1).join(' ')}`;
        s += `<path d="${d}Z" fill="${k % 2 ? TINTE.viola : this.tinta}" fill-opacity="${k % 2 ? 0.2 : 0.34}" stroke="#fff" stroke-width="1.2"/>`;
      }
      s += `<ellipse cx="${cx}" cy="${cy}" rx="${a}" ry="${r1(b)}" fill="none" stroke="${this.tinta}" stroke-width="3"/>`;
      for (let k = 0; k < n; k++) s += punto(...Q(E[k]), this.tinta, 5);
      return s + `<circle cx="${r1(fx)}" cy="${cy}" r="20" fill="#e9b949" opacity=".28"/><circle cx="${r1(fx)}" cy="${cy}" r="11" fill="#dc9d25"/>` + testo(fx, cy + 34, 'Sole', { i: false, s: 13 });
    },
  },
];

export const opera = (id) => OPERE.find((o) => o.id === id);
export const svgOpera = (o, v = o.cursore.valore) => `<svg viewBox="0 0 ${L} ${H}" role="img" aria-label="${o.titolo}" xmlns="http://www.w3.org/2000/svg">${o.disegna(v)}</svg>`;
