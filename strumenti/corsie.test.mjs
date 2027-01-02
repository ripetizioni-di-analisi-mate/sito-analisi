// Smistatore delle corsie di pubblicazione (scripts/corsie/piano.mjs).   node --test strumenti/corsie.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { piano, scegli, unita } from '../scripts/corsie/piano.mjs';
import { idUnici } from '../src/lib/deposito-voci.mjs';
const R = fileURLToPath(new URL('..', import.meta.url));
const M = (...f) => f.map((x) => ['M', x]);

test('note e strumenti non pubblicano nulla', () => assert.equal(piano(R, M('CLAUDE.md', 'strumenti/aula.test.mjs', 'package.json')).corsia, 'niente'));
test('dashboard e PDF usano la corsia del programma', () => {
  const p = piano(R, [['M', 'worker/admin.mjs'], ['A', 'public/pdf/post/prova.pdf']]);
  assert.deepEqual([p.corsia, p.programma, p.pubblici], ['programma', true, ['pdf/post/prova.pdf']]);
});
test('un file di dati usato dal Worker aggiorna programma e pagine', () => {
  const p = piano(R, M('src/data/post-instagram.ts'));
  assert.equal(p.programma, true); assert.ok(p.componenti.includes('src/pages/post-instagram.astro'));
});
test('un contenuto tocca solo la sua sezione e i capitoli che lo riprendono', () => {
  assert.deepEqual(piano(R, M('src/content/svolti/analisi-1/limiti/3.md')).gruppi, ['/analisi-1/limiti/esercizi-svolti', '/analisi-1#']);
  assert.ok(piano(R, M('src/content-en/teoria/analisi-1/numeri-complessi.md')).gruppi.includes('/en/algebra-lineare/numeri-complessi/teoria'));
});
test('configurazione della build: tutte le pagine', () => assert.equal(piano(R, M('astro.config.mjs')).tutte, true));
test('scelta: prima i contenuti, poi le pagine importanti, cartelle protette intere', () => {
  const pagine = [['/', 'src/pages/index.astro'], ['/en', 'src/pages/en/index.astro'], ['/a/b/esercizi/1', 'src/pages/[materia]/[argomento]/esercizi/[n].astro'], ['/a/b/esercizi/2', 'src/pages/[materia]/[argomento]/esercizi/[n].astro'], ['/a', 'src/pages/[materia]/index.astro']]
    .map(([pathname, rotta]) => ({ pathname, rotta }));
  const s = scegli({ componenti: [], gruppi: [], tutte: true }, pagine, 3);
  assert.deepEqual([...s.ora], ['/', '/en', '/a']); assert.equal(s.rimaste, 2);
  assert.deepEqual([...scegli({ componenti: [], gruppi: ['/a/b/esercizi'], tutte: false }, pagine, 1).ora], ['/a/b/esercizi/1', '/a/b/esercizi/2']);
  assert.equal(unita('/en/a/b/teoria/x'), '/en/a/b/teoria');
});
test('gli id dei disegni salvati restano coerenti e unici', () => assert.equal(
  idUnici('<svg class="s1" aria-labelledby="g1 g1-d"><title id="g1">g1</title><g clip-path="url(#g1-r2)"/></svg>', 'x'),
  '<svg class="s1" aria-labelledby="g1kx g1kx-d"><title id="g1kx">g1</title><g clip-path="url(#g1kx-r2)"/></svg>'));
