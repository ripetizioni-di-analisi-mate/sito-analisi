// Eseguire dopo scripts/{analisi-2,analisi-3,algebra-lineare}-condivisi.mjs.
// È una verifica strutturale. L'equivalenza del significato richiede una rilettura.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { MATERIE_ES_COMPLETE, MATERIALI_ES } from '../src/data/materiali-es.mjs';
import { MATERIE_FR, ARGOMENTI_FR } from '../src/data/materie-fr.ts';
import { MATERIE_EN } from '../src/data/materie-en.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const archivio = (l) => join(root, 'src', 'content' + (l === 'it' ? '' : '-' + l));
const files = (l, tipo, k) => readdirSync(join(archivio(l), tipo, k)).filter((v) => v.endsWith('.md')).sort();
const leggi = (l, tipo, k) => readFileSync(join(archivio(l), tipo, k), 'utf8');
test('Tutti i corsi attivi in inglese, spagnolo, tedesco e francese seguono il catalogo e la chiave di correzione italiani', async (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'copertura-catalogo-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const entry = join(temp, 'entry.mjs'), out = join(temp, 'materie.mjs');
  writeFileSync(entry, `export { MATERIE } from ${JSON.stringify(join(root, 'src/data/materie.ts'))};`);
  execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), entry,
    '--file', out, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent']);
  const { MATERIE } = await import(pathToFileURL(out));
  const corsi = MATERIE.filter((m) => m.attiva);
  let capitoli = 0, schede = 0, esercizi = 0, quiz = 0;
  for (const m of corsi) {
    assert.ok(MATERIE_ES_COMPLETE.includes(m.slug) && MATERIE_EN[m.slug]?.titolo && MATERIE_FR[m.slug]?.every(Boolean), m.slug);
    for (const a of m.argomenti) {
      capitoli++;
      const k = m.slug + '/' + a.slug;
      assert.ok(MATERIE_EN[m.slug].argomenti[a.slug]?.titolo && MATERIALI_ES[k] && (ARGOMENTI_FR[k] || ARGOMENTI_FR[a.slug]), k);
      for (const l of ['it', 'en', 'es', 'de', 'fr']) assert.match(leggi(l, 'teoria', k + '.md'), /^titolo:\s*\S+/m, l + '/' + k);
      for (const tipo of ['svolti','dafare','domande']) {
        const elenco = files('it', tipo, k);
        for (const l of ['en', 'es', 'de', 'fr']) assert.deepEqual(files(l, tipo, k), elenco, [l, tipo, k].join('/'));
        const es = MATERIALI_ES[k];
        if (tipo === 'svolti') {
          schede += elenco.length;
          assert.equal(elenco.length, es.svolti.length, k);
        } else if (tipo === 'dafare') {
          esercizi += elenco.length;
          assert.equal(elenco.length, es.esercizi.length, k);
        } else {
          quiz += elenco.length;
          assert.equal(elenco.length, es.quiz, k);
          const numero = ['tolc-i', 'tolc-e', 'tolc-s'].includes(m.slug) ? 5 : 4;
          for (const f of elenco) {
            let indice;
            for (const l of ['it', 'en', 'es', 'de', 'fr']) {
              const id = k + '/' + f, s = leggi(l, tipo, id);
              const scelta = Number(s.match(/^corretta:\s*["']?(\d+)/m)?.[1]);
              if (l === 'it') indice = scelta;
              assert.ok(scelta === indice && scelta >= 1 && scelta <= numero, l + '/' + id);
              const h = s.indexOf('\n## ');
              assert.ok(h > 0 && s.slice(h + 4).trim().includes('\n'), l + '/' + id);
              const opzioni = s.slice(0, h).match(/^- .+/gm) || [];
              assert.equal(opzioni.length, numero, l + '/' + id);
              assert.equal(new Set(opzioni).size, numero, l + '/' + id);
            }
          }
        }
      }
    }
  }
  assert.ok(corsi.length && capitoli && quiz);
  t.diagnostic(`${corsi.length} corsi, ${capitoli} capitoli, ${schede} schede, ${esercizi} esercizi e ${quiz} quiz per lingua`);
});
