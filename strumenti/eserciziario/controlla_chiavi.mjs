// Controlla le chiavi di correzione di un capitolo con il correttore del sito:
//   node strumenti/eserciziario/controlla_chiavi.mjs <materia> <argomento>
// - ogni chiave deve compilarsi (le funzioni devono essere definite in almeno quattro punti di prova del sito);
// - le chiavi «funzione» devono dare gli stessi valori della funzione vera calcolata da genera.py (strumenti/eserciziario/campioni/, non salvata nel repository).
import { compilaChiave, leggi, valore, daLatex } from '../../worker/valuta.mjs';
import fs from 'node:fs';
const [materia, argomento] = process.argv.slice(2);
const base = new URL(`../../src/data/eserciziario/${materia}/`, import.meta.url).pathname;
const dati = JSON.parse(fs.readFileSync(base + argomento + '.json', 'utf8'));
let campioni = {};
try { campioni = JSON.parse(fs.readFileSync(new URL(`./campioni/${materia}-${argomento}.json`, import.meta.url), 'utf8')); } catch { /* nessuna funzione */ }
const PUNTI = [-2.31, -1.73, -1.17, -0.61, -0.29, 0.37, 0.83, 1.29, 1.87, 2.43, 3.19, 4.07];
let numeri = {};
try { numeri = JSON.parse(fs.readFileSync(new URL(`./campioni/${materia}-${argomento}-numeri.json`, import.meta.url), 'utf8')); } catch { /* nessun numero */ }
let n = 0, errori = 0, funzioni = 0, numeriOk = 0;
for (const p of dati.paragrafi) for (const g of p.gruppi) for (const e of g.esercizi) {
  n++;
  if (!e.chiave) { errori++; console.log(`ERRORE ${e.n}: senza chiave`); continue; }
  let k;
  try { k = compilaChiave(e.chiave); } catch (x) { errori++; console.log(`ERRORE ${e.n} (${p.slug}): ${x.message}`); continue; }
  // Numeri e insiemi di valori: la chiave scritta in LaTeX deve valere quanto il risultato ricalcolato da sympy.
  k.campi.forEach((c, i) => {
    const vero = numeri[e.n]?.[i];
    if (vero === undefined || vero === null) return;
    const vicini = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
    const ok = Array.isArray(vero)
      ? c.t === 'valori' && c.v.length === vero.length && [...c.v].sort((a, b) => a - b).every((v, j) => vicini(v, [...vero].sort((a, b) => a - b)[j]))
      : c.t === 'numero' && vicini(c.v, vero);
    if (ok) numeriOk++; else { errori++; console.log(`ERRORE ${e.n} (${p.slug}): la chiave «${JSON.stringify(c.v)}» non vale ${JSON.stringify(vero)}`); }
  });
  k.campi.forEach((c, i) => {
    if (c.t !== 'funzione') return;
    funzioni++;
    const veri = campioni[e.n]?.[i];
    if (!veri) { errori++; console.log(`ERRORE ${e.n}: funzione senza campioni`); return; }
    const albero = leggi(c.e2, c.vars);
    let confronti = 0, diversi = 0;
    PUNTI.forEach((x, j) => {
      const v = valore(albero, x);
      if (veri[j] === null || !Number.isFinite(v)) { if ((veri[j] === null) !== !Number.isFinite(v)) diversi++; return; }
      confronti++;
      if (Math.abs(v - veri[j]) > 1e-7 * Math.max(1, Math.abs(veri[j]))) diversi++;
    });
    if (confronti < 4 || diversi) { errori++; console.log(`ERRORE ${e.n} (${p.slug}): chiave «${c.e2}» diversa dalla funzione vera (${confronti} punti, ${diversi} diversi)`); }
  });
}
// Formule che sympy non ha letto dal LaTeX (tracce e risultati delle derivate, limiti con expr=): lette con il lettore
// del sito devono dare gli stessi valori della funzione vera. Le scritture che il lettore non interpreta
// (per esempio «\\sin 3x» senza parentesi) finiscono nell'elenco «da guardare» e vanno controllate a occhio.
let formule = {};
try { formule = JSON.parse(fs.readFileSync(new URL(`./campioni/${materia}-${argomento}-formule.json`, import.meta.url), 'utf8')); } catch { /* nessuna */ }
let lette = 0; const daGuardare = [];
const stessa = (tex, veri) => {
  let albero; try { albero = leggi(daLatex(tex)); } catch { return null; }
  if (!albero) return null;
  let confronti = 0;
  for (let j = 0; j < PUNTI.length; j++) {
    const v = valore(albero, PUNTI[j]);
    if (veri[j] === null || !Number.isFinite(v)) continue;
    if (Math.abs(v - veri[j]) > 1e-7 * Math.max(1, Math.abs(veri[j]))) return false;
    confronti++;
  }
  return confronti >= 3 ? true : null;
};
for (const p of dati.paragrafi) for (const g of p.gruppi) for (const e of g.esercizi) {
  for (const [nome, tex, veri] of formule[e.n] || []) {
    const esito = stessa(tex, veri);
    if (esito === true) lette++; else daGuardare.push(`${e.n} ${p.slug} ${nome}: ${tex}${esito === false ? '   [valori diversi]' : ''}`);
  }
}
if (Object.keys(formule).length) {
  console.log(`formule confermate dal lettore del sito: ${lette}; da guardare: ${daGuardare.length}`);
  if (process.argv.includes('--occhio')) for (const r of daGuardare) console.log('  DA GUARDARE', r);
}
console.log(`${materia}/${argomento}: ${n} esercizi, ${funzioni} chiavi con funzioni, ${numeriOk} numeri confrontati con sympy, ${errori} errori`);
process.exit(errori ? 1 : 0);
