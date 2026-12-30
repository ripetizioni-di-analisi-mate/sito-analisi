import test from 'node:test';
import assert from 'node:assert/strict';
import { OPERE, conti, svgOpera } from '../src/lib/galleria-opere.mjs';
import { prossimoPasso, fattiProva, percento } from '../src/scripts/galleria.mjs';
import { calcolaArgomenti } from '../src/lib/abilita.mjs';
import { tipoRisorsaOrientamento, normalizzaPercorsoOrientamento } from '../worker/orientamento.mjs';

const vicino = (a, b, t = 1e-6) => assert.ok(Math.abs(a - b) <= t, `${a} ≠ ${b}`);
/** Integrale numerico (punto medio). */
const integra = (f, a, b, n = 200000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h); return s * h; };

test('ogni figura si disegna in tutta la corsa del cursore, senza valori non numerici', () => {
  for (const o of OPERE) for (let v = o.cursore.min; v <= o.cursore.max + 1e-9; v += o.cursore.passo) {
    const x = Number(v.toFixed(4)), s = svgOpera(o, x) + o.lettura(x);
    assert.ok(!/NaN|Infinity|undefined/.test(s), `${o.id} con ${x}`);
  }
});
test('identificativi unici e al più un\'opera per capitolo', () => {
  assert.equal(new Set(OPERE.map((o) => o.id)).size, OPERE.length);
  assert.equal(new Set(OPERE.map((o) => `${o.materia}/${o.capitolo}`)).size, OPERE.length);
});
test('conti delle figure', () => {
  vicino(conti.taylorSen(3, 15), Math.sin(3), 1e-5);
  vicino(conti.taylorSen(2, 3), 2 - 8 / 6);
  for (const n of [2, 5, 12]) vicino(conti.riemannSen(n), (Math.PI / n) / Math.tan(Math.PI / (2 * n)));
  vicino(conti.areaImpropria(3), integra((x) => x ** -3, 1, 400), 1e-4);
  // logistica: verifica l'equazione y' = y(1 - y) e il dato iniziale
  for (const y0 of [0.15, 1.95]) { vicino(conti.logistica(0, y0), y0); const h = 1e-5, y = conti.logistica(1.3, y0); vicino((conti.logistica(1.3 + h, y0) - conti.logistica(1.3 - h, y0)) / (2 * h), y * (1 - y), 1e-6); }
  vicino(conti.circuitazione(1.5), integra((t) => 1.5 * 1.5, 0, 2 * Math.PI, 1000));
  vicino(conti.gittata(30), conti.gittata(60));
  vicino(conti.fourierQuadra(1, 4000), 1, 1e-3);
  // oscillatore: x'' + 2γx' + 4x = 0, x(0) = 1, x'(0) = 0
  const h = 1e-4, x = (t) => conti.smorzato(t, 0.3);
  vicino(x(0), 1); vicino((x(h) - x(-h)) / (2 * h), 0, 1e-6);
  vicino((x(1 + h) - 2 * x(1) + x(1 - h)) / h ** 2 + 0.6 * (x(1 + h) - x(1 - h)) / (2 * h) + 4 * x(1), 0, 1e-5);
});
test('Keplero: i dodici settori hanno la stessa area', () => {
  for (const e of [0, 0.3, 0.56, 0.8]) for (let k = 0; k < 12; k++) {
    const E = [k, k + 1].map((i) => (i === 12 ? 2 * Math.PI : conti.keplero((2 * Math.PI * i) / 12, e)));
    const area = (E[1] - E[0] - e * (Math.sin(E[1]) - Math.sin(E[0]))) / 2; // semiassi 1 e √(1−e²), a meno del fattore comune
    vicino(area, Math.PI / 12, 1e-9);
  }
});
test('sala personale: quota, prossimo passo, percentuale', () => {
  const m = { s: 'analisi-1', a: [{ s: 'limiti', b: 'Limiti', t: 1, sv: 10, ve: 14, d: 90 }] };
  assert.equal(prossimoPasso(m, m.a[0]).href, '/analisi-1/limiti/teoria');
  assert.equal(prossimoPasso(m, m.a[0], { teoria: true, schede: 10, esercizi: 3 }).testo, 'Esercizi da fare, 3 su 14');
  const fine = fattiProva(m, 'fine');
  assert.equal(calcolaArgomenti(m, fine)[0].valore, 1);
  assert.equal(prossimoPasso(m, m.a[0], fine.argomenti.limiti), null);
  assert.equal(percento(0.999), 99); assert.equal(percento(1), 100); assert.equal(percento(0), 0);
});
test('la pagina è riservata agli account GM in ogni forma dell\'indirizzo', () => {
  for (const p of ['/galleria', '/galleria/', '/galleria.html', '/%67alleria', '//galleria', '/galleria/x']) assert.equal(tipoRisorsaOrientamento(normalizzaPercorsoOrientamento(p)), 'pagina', p);
  for (const p of ['/', '/gallerie', '/analisi-1', '/orientamento']) assert.equal(tipoRisorsaOrientamento(p), null, p);
});
