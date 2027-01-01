import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { after } from 'node:test';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

// Usa lo stesso bundler del Worker per moduli TS e risorse JSON.
const root = fileURLToPath(new URL('../', import.meta.url));
const src = join(root, 'src');
const tmp = mkdtempSync(join(tmpdir(), 'catalogo-de-'));
after(() => rmSync(tmp, { recursive: true, force: true }));
const entry = join(tmp, 'entry.mjs'), bundle = join(tmp, 'bundle.mjs');
writeFileSync(entry, [
  `export { MATERIE_DE, ARGOMENTI_DE } from ${JSON.stringify(join(root, 'src/data/materie-de.ts'))};`,
  `export { MATERIALI_DE, MATERIE_DE_COMPLETE } from ${JSON.stringify(join(root, 'src/data/materiali-de.mjs'))};`,
  `export { TESTI_PROMEMORIA } from ${JSON.stringify(join(root, 'worker/promemoria-testi.mjs'))};`,
  `export { componiPromemoria, PAGINA_DISATTIVATO } from ${JSON.stringify(join(root, 'worker/promemoria.mjs'))};`,
  `export { componiOfferta24h, linkOfferta } from ${JSON.stringify(join(root, 'worker/offerta-nuovi-iscritti.mjs'))};`,
  `export { componiCampagna, paginaPreferenzeEmail } from ${JSON.stringify(join(root, 'worker/email-automatiche.mjs'))};`,
  `export { componiAvvisoLega } from ${JSON.stringify(join(root, 'worker/avvisi-lega.mjs'))};`,
  `export { DATI_DE, guidatoDe } from ${JSON.stringify(join(root, 'worker/studio-guidato-de.mjs'))};`,
].join('\n'));
execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const {
  MATERIE_DE, ARGOMENTI_DE,
  MATERIALI_DE, MATERIE_DE_COMPLETE,
  TESTI_PROMEMORIA,
  componiPromemoria, PAGINA_DISATTIVATO,
  componiOfferta24h, linkOfferta,
  componiCampagna, paginaPreferenzeEmail,
  componiAvvisoLega,
  DATI_DE, guidatoDe
} = await import(pathToFileURL(bundle));
const persona = { lingua: 'de', nome: 'Alex', email: 'alex@example.invalid', exp: 85 };
const stop = 'https://example.invalid/abmelden';
const file = (area, nome) => join(src, 'content-de', area, nome + '.md');

test('DE — tutte le sezioni, gli indici e i materiali del catalogo sono presenti', () => {
  for (const route of readdirSync(join(src, 'pages/es'), { recursive: true })) {
    assert.ok(existsSync(join(src, 'pages/de', route)), route);
  }
  for (const materia of MATERIE_DE_COMPLETE) {
    assert.ok(MATERIE_DE[materia]?.[0] && guidatoDe(materia), materia);
    assert.ok(Object.keys(MATERIALI_DE).some((k) => k.startsWith(materia + '/')), materia);
  }
  for (const [k, d] of Object.entries(MATERIALI_DE)) {
    const [materia, argomento] = k.split('/');
    assert.ok(ARGOMENTI_DE[k] || ARGOMENTI_DE[argomento], k);
    assert.ok(existsSync(file('teoria', k)), k);
    for (const [area, elenco] of [['svolti', d.svolti], ['dafare', d.esercizi]]) {
      for (const n of elenco) assert.ok(existsSync(file(area, k + '/' + n)), area + '/' + k + '/' + n);
    }
    const dir = join(src, 'content-de/domande', k);
    assert.equal(existsSync(dir) ? readdirSync(dir).filter((x) => x.endsWith('.md')).length : 0, d.quiz, k);
    const messaggio = componiPromemoria({ ...persona, materia, argomento, giorni: 2, inviati: 0 }, {}, stop);
    assert.ok(messaggio.html.includes('/de/' + k + (d.domande ? '/domande' : '/teoria')), k);
  }
});

test('DE — le abilità e le diagnosi dello studio guidato conservano gli identificativi', () => {
  const sorgente = JSON.parse(readFileSync(join(src, 'data/studio-guidato-livelli.json'), 'utf8'));
  for (const [k, r] of Object.entries(sorgente.abilita)) {
    assert.equal(DATI_DE.abilita[k]?.length, r.length, k);
    assert.ok(DATI_DE.abilita[k].every((v) => v.trim()), k);
    assert.ok(DATI_DE.rimandi[k], k);
  }
  if (sorgente.errori) for (const [k, r] of Object.entries(sorgente.errori)) {
    assert.deepEqual(DATI_DE.errori[k]?.map((v) => v.id), r.map((v) => v.id), k);
  }
});

test('DE — promemoria, lingua delle preferenze e disattivazione', () => {
  const fasi = TESTI_PROMEMORIA.de.fasi;
  assert.deepEqual(fasi.map((v) => v.length), TESTI_PROMEMORIA.it.fasi.map((v) => v.length));
  for (const [fase, testi] of fasi.entries()) for (const n of testi.keys()) {
    for (const dati of [{}, { materia: 'analisi-1', argomento: 'limiti' }]) {
      const m = componiPromemoria({ ...persona, ...dati }, {}, stop, { scelta: { fase, n } });
      assert.match(m.html, /<html lang="de"/);
      assert.match(m.testo, /Hallo Alex/);
      assert.doesNotMatch(m.oggetto + m.testo, /undefined|\{[amn]\}|«»|„“/);
      assert.ok(m.html.includes(stop));
    }
  }
  for (const ok of [true, false]) for (const azione of [true, false]) {
    assert.match(PAGINA_DISATTIVATO(ok, azione, 'de'), /<html lang="de"/);
    assert.match(paginaPreferenzeEmail('conferma', 'de', ok, azione), /<html lang="de"/);
  }
});

test('DE — anteprime di avvisi e offerte, nessun invio', () => {
  const codice = 'test';
  const link = linkOfferta(codice, 'de');
  assert.match(link, /\?l=de$/);
  const a = componiOfferta24h(persona, { percentuale: 12, scade: Date.UTC(2026, 11, 31), link, disattiva: stop });
  assert.match(a.subject, /12 % Rabatt/);
  const b = componiCampagna({ tipo: 'prima-prova', materia: 'analisi-1' }, persona, { 'analisi-1': { href: '/analisi-1/limiti/esercizi-svolti/1' } }, stop);
  assert.match(b.html, /\/de\/analisi-1\/limiti\/esercizi-svolti\/1/);
  const c = componiAvvisoLega({ ...persona, lega: 0, da: 1, a: 2 }, stop);
  assert.match(c.html, /\/de\/lega/);
  for (const m of [a, b, c]) {
    assert.match(m.html, /<html lang="de"/);
    assert.ok(m.html.includes(stop));
    assert.doesNotMatch(m.subject + m.text, /undefined|\{(?:nome|sconto|lega)\}/);
  }
});
