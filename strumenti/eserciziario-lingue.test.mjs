import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, globSync } from 'node:fs';
import katex from 'katex';
import { testiEserciziario } from '../src/lib/testi-eserciziario.mjs';

const senzaTesto = (s) => s.replace(/\\text\{[^{}]*\}/g, '\\text{}');
const formule = (s) => s.match(/\$\$[\s\S]+?\$\$|\$[^$]+\$/g) ?? [];

for (const lingua of ['en', 'es', 'de', 'fr']) {
  test('Eserciziario ' + lingua + ': consegne, testi e risultati conservano tutte le formule', () => {
    const t = testiEserciziario(lingua);
    const controlla = (it, traduzione) => {
      assert.equal(senzaTesto(traduzione), senzaTesto(it));
      katex.renderToString(traduzione, { strict: false, throwOnError: true, displayMode: true });
    };
    const confronta = (it, traduzione) => {
      const origine = formule(it);
      const risultato = formule(traduzione);
      assert.equal(risultato.length, origine.length);
      for (const [i, tex] of risultato.entries()) {
        controlla(origine[i].replace(/^\$+|\$+$/g, ''), tex.replace(/^\$+|\$+$/g, ''));
      }
    };
    const file = globSync('src/data/eserciziario/*/*.json');
    assert.ok(file.length);
    for (const percorso of file) {
      const id = percorso.split('/').slice(-2).join('/').replace(/\.json$/, '');
      for (const p of JSON.parse(readFileSync(percorso, 'utf8')).paragrafi) {
        assert.ok(t.titolo(p.titolo).length);
        const dir = 'src/content-' + lingua + '/eserciziario/' + id + '/' + p.slug;
        assert.deepEqual(globSync(dir + '/*.md').sort(), [dir + '/1.md', dir + '/2.md']);
        for (const g of p.gruppi) {
          confronta(g.consegna, t.consegna(g.consegna));
          for (const e of g.esercizi) {
            confronta(e.t, t.traccia(e.t));
            controlla(e.r, t.formula(e.r));
          }
        }
      }
    }
  });
}
