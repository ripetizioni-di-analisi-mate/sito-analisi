// Le due lingue condividono identificativi e indici di correzione, anche nella stessa partita.
// Archivio locale in memoria, senza richieste a servizi esterni.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'sfide-lingue-'));
after(() => rmSync(temp, { recursive: true, force: true }));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, [
  `export { creaTabelleLivelli } from ${JSON.stringify(join(root, 'worker/livelli.mjs'))};`,
  `export { creaTabelleSfide, gestisciSfide, archivioSfide } from ${JSON.stringify(join(root, 'worker/sfide.mjs'))};`,
  `export { paginaAvvisiDisattivati } from ${JSON.stringify(join(root, 'worker/avvisi-lega.mjs'))};`,
].join('\n'));
execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { creaTabelleLivelli, creaTabelleSfide, gestisciSfide, archivioSfide, paginaAvvisiDisattivati } = await import(pathToFileURL(bundle));

const materia = 'analisi-1', argomento = 'limiti';
function banco(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const sql = { exec: (q, ...args) => args.length ? db.prepare(q).run(...args) : db.exec(q) };
  sql.exec('CREATE TABLE utenti (email TEXT PRIMARY KEY, nome TEXT, exp INTEGER DEFAULT 0, pubblico INTEGER, gm_manuale INTEGER DEFAULT 0, avvisi_lega INTEGER, promemoria INTEGER)');
  // Un diverso tempo di risposta può far scattare un sorpasso. Non inviare avvisi durante la prova.
  sql.exec("CREATE TABLE email_config (chiave TEXT PRIMARY KEY, valore TEXT); INSERT INTO email_config VALUES ('lega', '0')");
  creaTabelleLivelli(sql);
  creaTabelleSfide(sql);
  const ar = { sql, riga: (q, ...args) => db.prepare(q).get(...args), righe: (q, ...args) => db.prepare(q).all(...args) };
  for (const nome of ['Ada', 'Leo']) sql.exec('INSERT INTO utenti (email, nome, pubblico) VALUES (?, ?, 0)', nome + '@test.invalid', nome);
  return async (nome, lingua, path, body, riservate = []) => {
    const req = new Request('https://test.invalid' + path + '?l=' + lingua, body && { method: 'POST', body: JSON.stringify({ ...body, lingua }) });
    return gestisciSfide(req, {}, {}, path, {
      linguaDi: (l) => l === 'en' ? 'en' : 'it',
      utenteCollegato: async () => nome && { email: nome + '@test.invalid' },
      json: (d, status = 200) => ({ status, ...d }),
      aDO: async (_, rotta, c) => archivioSfide(ar, rotta, c),
      catalogoDomande: async () => ({ [materia]: [argomento] }),
      domandeDi: async (_, m, l) => ({ argomenti: { [argomento]: [
        { id: 'limiti/1', testo: 'testo-' + l, scelte: ['a-' + l, 'b-' + l, 'c-' + l, 'd-' + l], corretta: 2, spiegazione: 'spiegazione-' + l },
      ] } }),
      materieQuizRiservate: riservate,
    });
  };
}

test('Duello bilingue, opzioni e spiegazioni nella lingua di ciascun partecipante', async t => {
  const api = banco(t);
  const { codice } = await api('Ada', 'en', '/api/duelli/crea', { materia, argomento });
  assert.ok(codice);
  for (const [nome, lingua, titolo, anonimo] of [['Ada', 'en', 'Mathematical Analysis 1', 'Student'], ['Leo', 'es', 'Cálculo I', 'Estudiante']]) {
    const d = await api(nome, lingua, '/api/duelli/partita', { codice, unisci: true, servi: true });
    assert.equal(d.status, 200);
    assert.equal(d.titoloMateria, titolo);
    assert.equal(d.io.nome, anonimo);
    assert.equal(d.turno.testo, 'testo-' + lingua);
    assert.equal(d.turno.scelte[1], 'b-' + lingua);
    assert.equal(d.turno.corretta, undefined);
    assert.equal(d.turno.spiegazione, undefined);
    assert.doesNotMatch(JSON.stringify(d), /@test.invalid/);
    const r = await api(nome, lingua, '/api/duelli/rispondi', { codice, n: 0, scelta: 1 });
    assert.equal(r.giusta, true);
    assert.equal(r.corretta, 1);
  }
  for (const [nome, lingua] of [['Ada', 'en'], ['Leo', 'es']]) {
    const d = await api(nome, lingua, '/api/duelli/partita', { codice });
    assert.equal(d.stato, 'finito');
    assert.equal(d.riepilogo[0].spiegazione, 'spiegazione-' + lingua);
    assert.equal(d.riepilogo[0].corretta, 1);
  }
});

test('Accesso, riservatezza, messaggi e denominazioni delle leghe', async t => {
  const api = banco(t);
  for (const [l, anonimo, lega, errore] of [['en', 'Student', 'Pythagoras', /not found/], ['es', 'Estudiante', 'Pitágoras', /No se ha encontrado/], ['it', 'Studente', 'Pitagora', /non trovato/]]) {
    assert.equal((await api(null, l, '/api/duelli/lobby', {})).status, 401);
    const d = await api('Ada', l, '/api/lega');
    assert.equal(d.nome, anonimo);
    assert.equal(d.nomeLega, lega);
    assert.equal((await api('Ada', l, '/api/lega/gm')).status, 403);
    assert.match((await api('Leo', l, '/api/duelli/partita', { codice: 'VUOTO' })).errore, errore);
    const privato = await api('Leo', l, '/api/duelli/crea', { materia }, [materia]);
    const prefisso = l === 'it' ? '' : '/' + l;
    assert.equal(privato.status, 403);
    assert.equal(privato.sblocca, prefisso + '/analisi-1/sblocca');
    const pagina = paginaAvvisiDisattivati(true, false, l);
    assert.ok(pagina.includes('lang="' + l + '"'));
    assert.ok(pagina.includes('href="' + prefisso + '/lega"'));
  }
});
