import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { testiGuida } from '../src/scripts/percorso-esame/testi.mjs';
import { catalogoGuida, percorsoGuida } from '../src/data/guida-esame.mjs';
import { versoLaLinguaGiusta } from '../worker/lingua.mjs';
import { tipoRisorsaOrientamento } from '../worker/orientamento.mjs';

test('La guida pubblica cambia lingua senza usare la vecchia pagina GM', async () => {
  const env = { ASSETS: { fetch: () => Response.json({ en: ['/guida-esame', '/orientamento'], es: ['/guida-esame'], de: ['/guida-esame'], fr: ['/guida-esame', '/orientamento'] }) } };
  for (const da of ['it', 'en', 'es', 'de', 'fr']) {
    assert.equal(tipoRisorsaOrientamento(percorsoGuida(da)), null);
    assert.equal(catalogoGuida(da, 'analisi-1'), (da === 'it' ? '' : da + '-') + 'analisi-1');
    for (const verso of ['it', 'en', 'es', 'de', 'fr']) {
      const url = new URL(percorsoGuida(da) + '?materia=analisi-1', 'https://test.invalid');
      const req = new Request(url, { headers: { 'user-agent': 'Mozilla/5.0', cookie: 'lingua=' + verso } });
      const r = await versoLaLinguaGiusta(req, env, url);
      assert.equal(r?.headers.get('location'), verso === da ? undefined : percorsoGuida(verso) + url.search);
    }
  }
  assert.equal(tipoRisorsaOrientamento('/en/orientamento'), 'pagina');
  assert.equal(tipoRisorsaOrientamento('/de/orientamento'), 'pagina');
  assert.equal(tipoRisorsaOrientamento('/fr/orientamento'), null);
  for (const riservata of ['studio', 'universita']) assert.equal(tipoRisorsaOrientamento('/fr/orientamento/' + riservata), 'pagina');
});

test('Ogni testo della guida ha le quattro traduzioni, comprese le azioni di acquisto', () => {
  for (const file of ['diagnosi', 'percorso']) {
    const sorgente = readFileSync(new URL('../src/scripts/percorso-esame/' + file + '.mjs', import.meta.url), 'utf8');
    for (const [, chiave] of sorgente.matchAll(/\btr\("([^"]+)"\)/g)) {
      assert.equal(testiGuida[chiave]?.length, 4, chiave);
      assert.ok(testiGuida[chiave].every((v) => typeof v === 'string'), chiave);
    }
  }
});
