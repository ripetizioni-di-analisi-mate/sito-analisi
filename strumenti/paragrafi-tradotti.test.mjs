import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const teoria = (lingua) => new URL('../src/content' + (lingua === 'it' ? '' : '-' + lingua) + '/teoria/', import.meta.url);
const leggi = (lingua, file) => readFileSync(new URL(file, teoria(lingua)), 'utf8');
const lezioni = readdirSync(teoria('it'), { recursive: true }).filter((f) => f.endsWith('.md'));

// Le intestazioni cambiano lingua. L'ordine di sezioni, dimostrazioni ed esempi
// e gli identificatori richiamati da esercizi e quiz devono rimanere gli stessi.
const struttura = (testo) => testo.match(/^(?:#{2,4} |:{2,}\w*(?:\{#[^\s}]+)?)/gm);

for (const lingua of ['en', 'es']) {
  test(lingua + ' · paragrafi, blocchi didattici e rimandi di ogni lezione', () => {
    assert.ok(lezioni.length > 0);
    for (const file of lezioni) {
      assert.deepEqual(struttura(leggi(lingua, file)), struttura(leggi('it', file)), file);
    }
  });
}

test('EN · matrici, forme bilineari e dimostrazioni di Analisi conservano le formule', () => {
  const lezioni = [
    'algebra-lineare/prodotto-scalare.md',
    'analisi-1/derivate.md',
    'analisi-1/insiemi.md',
    'analisi-1/limiti.md',
    'analisi-1/studio-di-funzione.md',
    'analisi-2/calcolo-differenziale.md',
    'analisi-2/massimi-e-minimi.md',
    'analisi-2/successioni-e-serie-di-funzioni.md',
  ];
  assert.match(leggi('en', lezioni[0]), /^## Bilinear forms and quadratic forms$/m);
  const formule = (testo) => (testo.match(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g) ?? [])
    .map((f) => f.replace(/\\text\{[^{}]*\}/g, 'TEXT').replaceAll('{,}', '.'));
  for (const file of lezioni) {
    assert.deepEqual(formule(leggi('en', file)), formule(leggi('it', file)), file);
  }
});
