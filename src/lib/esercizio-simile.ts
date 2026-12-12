// «Esercizio svolto simile» negli esercizi da fare (08/12/2026, Carmine: il link portava alla scheda intera, non all'esercizio).
// Si sceglie il singolo esercizio di una scheda svolta dello stesso capitolo: conta la teoria e le parole chiave in comune
// fra le due schede (frontmatter, come prima) e la somiglianza fra le due tracce (comandi LaTeX e parole, pesati tf-idf
// sulle tracce del capitolo). Il link porta all'ancora del titolo «## Esercizio k» della scheda.
import GithubSlugger from 'github-slugger';

export interface EsercizioSvolto { slug: string; titolo: string; traccia: string }

// Comandi che non dicono nulla sul tipo di esercizio.
const NEUTRI = new Set(['left', 'right', 'quad', 'qquad', 'mathrm', 'text', 'textrm', 'displaystyle', 'cdot', 'dots', 'ldots', 'cdots',
  'big', 'bigg', 'Big', 'Bigg', 'mathbf', 'boldsymbol', 'operatorname', 'begin', 'end', 'hline', 'mbox', 'tfrac', 'dfrac']);
const VUOTE = new Set(['della', 'delle', 'degli', 'dello', 'nella', 'nelle', 'negli', 'sono', 'essere', 'questo', 'questa', 'quale',
  'quali', 'with', 'that', 'this', 'from', 'each', 'which', 'their', 'have', 'then', 'dove', 'come', 'anche', 'solo', 'tutti', 'tutte']);

// La traccia di un esercizio svolto: il primo blocco dopo il titolo, con gli eventuali elenchi che lo seguono.
function tracciaDi(blocco: string): string {
  const righe = blocco.split('\n');
  const out: string[] = [];
  let iniziata = false;
  for (const r of righe) {
    const t = r.trim();
    if (!iniziata) { if (t) { iniziata = true; out.push(r); } continue; }
    if (!t) {
      out.push('');
      continue;
    }
    // dopo una riga vuota si tengono solo elenchi e citazioni (dati della traccia); il resto è svolgimento
    if (out[out.length - 1] === '' && !/^([-*+]|\d+[.)]|>|\|)/.test(t)) break;
    out.push(r);
  }
  return out.join('\n').trim();
}

export function eserciziDi(body: string): EsercizioSvolto[] {
  const slugger = new GithubSlugger();
  const pezzi = body.split(/^## +/m).slice(1);
  return pezzi.map((p) => {
    const a = p.indexOf('\n');
    const titolo = (a === -1 ? p : p.slice(0, a)).trim();
    return { titolo, slug: slugger.slug(titolo), traccia: tracciaDi(a === -1 ? '' : p.slice(a + 1)) };
  });
}

// Traccia di un esercizio da fare: tutto prima della soluzione.
export const tracciaDafare = (body: string) => body.split(/^:::+ *soluzione/m)[0].trim();

export function caratteri(testo: string): string[] {
  const f: string[] = [];
  const comandi = [...testo.matchAll(/\\([a-zA-Z]+)/g)].map((m) => m[1]).filter((c) => !NEUTRI.has(c));
  for (const c of comandi) f.push(`c:${c}`);
  for (let i = 1; i < comandi.length; i++) f.push(`cc:${comandi[i - 1]}>${comandi[i]}`);
  // strutture frequenti dentro le formule
  if (/\\to\s*[+-]?\\infty/.test(testo)) f.push('s:infinito');
  if (/\\to\s*\d|\\to\s*[a-z]\b/.test(testo)) f.push('s:finito');
  if (/\^\{?[+-]\}?/.test(testo)) f.push('s:lato');
  if (/e\^\{?/.test(testo)) f.push('s:esp');
  if (/\^\{?\s*\d/.test(testo)) f.push('s:potenza');
  if (/\b(dx|dt|dy|d\\theta)\b/.test(testo)) f.push('s:differenziale');
  const parole = testo.replace(/\\[a-zA-Z]+/g, ' ').toLowerCase().match(/\p{L}{4,}/gu) ?? [];
  for (const p of parole) if (!VUOTE.has(p)) f.push(`p:${p.slice(0, 6)}`);
  return f;
}

export type Vettore = Map<string, number>;
export const conta = (f: string[]): Vettore => { const m: Vettore = new Map(); for (const x of f) m.set(x, (m.get(x) ?? 0) + 1); return m; };

export function idf(documenti: Vettore[]): Map<string, number> {
  const df = new Map<string, number>();
  for (const d of documenti) for (const k of d.keys()) df.set(k, (df.get(k) ?? 0) + 1);
  const n = documenti.length;
  return new Map([...df].map(([k, v]) => [k, Math.log((n + 1) / (v + 0.5))]));
}

export function coseno(a: Vettore, b: Vettore, pesi: Map<string, number>): number {
  let ab = 0, aa = 0, bb = 0;
  for (const [k, v] of a) { const w = v * (pesi.get(k) ?? 0); aa += w * w; const u = b.get(k); if (u) ab += w * u * (pesi.get(k) ?? 0); }
  for (const [k, v] of b) { const w = v * (pesi.get(k) ?? 0); bb += w * w; }
  return aa && bb ? ab / Math.sqrt(aa * bb) : 0;
}

// Un limite per x → ∞ e uno per x → x₀ si risolvono in modo diverso anche con le stesse funzioni: la somiglianza si dimezza.
export function fattorePunto(a: Vettore, b: Vettore): number {
  const tipo = (v: Vettore) => (v.has('s:infinito') ? 1 : 0) + (v.has('s:finito') ? 2 : 0);
  const [x, y] = [tipo(a), tipo(b)];
  return (x === 1 && y === 2) || (x === 2 && y === 1) ? 0.5 : 1;
}
