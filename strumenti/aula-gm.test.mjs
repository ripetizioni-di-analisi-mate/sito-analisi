// Account GM nei corsi dal vivo (17/12/2026): appartiene a tutti i corsi e sceglie dall'Account quale controllare.
// SQLite in memoria, nessuna chiamata a Google o a Stripe.
//   node --test strumenti/aula-gm.test.mjs
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'aula-gm-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * as A from ${JSON.stringify(join(root, 'worker/aula.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { A } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

test('il GM vede ogni corso con il registro completo, senza saldo e senza registrare lezioni', async () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, { oggi: '2026-12-10', ...c })));

  const g = call('/aula-crea-corso', { id: 'g10', tipo: 'gruppo', nome: 'Gruppo 10', materia: 'Analisi 1', prezzo: 15, ogni: 5, meet: 'https://meet.google.com/abc-defg-hij' });
  call('/aula-crea-corso', { id: 'i1', tipo: 'individuale', nome: 'Luca Bianchi', materia: 'Analisi 2', prezzo: 40, ogni: 1, meet: '' });
  call('/aula-iscrivi', { codice: g.corso.invito, email: 'studente@esempio.it', nome: 'Anna', cognome: 'Rossi', telefono: '3331112222', fatturazione: {}, oggi: '2026-12-08' });
  for (const gg of ['2026-12-01', '2026-12-03', '2026-12-08']) call('/aula-entra', { corso: 'g10', chi: 'docente', oggi: gg });
  const l1 = o.riga("SELECT id FROM aula_lezioni WHERE giorno = '2026-12-01'").id;
  o.sql.exec("UPDATE aula_lezioni SET pdf = 'PDF1', video = 'VID1', contenuto = 'Limiti' WHERE id = ?", l1);

  // Senza scelta: il gruppo attivo più recente; registro con tutte le lezioni, anche quelle prima dell'iscrizione di Anna.
  const v = call('/aula-gm-vista', {});
  assert.equal(v.corsi.length, 2);
  assert.equal(v.iscrizione.corso.id, 'g10');
  assert.deepEqual(v.iscrizione.lezioni.map((l) => l.n), [3, 2, 1]);
  assert.equal(v.iscrizione.lezioni.find((l) => l.n === 1).pdf, 'PDF1');
  assert.deepEqual(v.iscrizione.iscritti, ['Anna Rossi']);
  assert.equal(v.iscrizione.quadro.daPagare, 0);
  assert.equal(v.corsi.find((c) => c.id === 'g10').iscritti, 1);
  assert.equal(call('/aula-gm-vista', { corso: 'i1' }).iscrizione.corso.id, 'i1', 'si sceglie anche un corso individuale');
  assert.equal(call('/aula-gm-video', { lezione: l1 }).file, 'VID1');

  // API: solo con ?gm= e solo per l'account GM; nessuna lezione registrata entrando
  const aDO = async (env, path, c = {}) => call(path, c);
  const h = (io) => ({ aDO, json: (d, s = 200, hd = {}) => new Response(JSON.stringify(d), { status: s, headers: hd }), leggiCookie: () => null,
    leggiToken: async () => null, normalizza: (x) => x, emailValida: () => true, utenteCollegato: async () => io });
  const chiedi = async (indirizzo, io) => A.gestisciAula(new Request('https://sito.test' + indirizzo), {}, { waitUntil() {} }, new URL('https://sito.test' + indirizzo).pathname, h(io));
  const gm = { email: 'gm@esempio.it', gm: true }, normale = { email: 'altro@esempio.it', gm: false };
  let d = await (await chiedi('/api/aula/io?gm=g10', gm)).json();
  assert.equal(d.gm.scelto, 'g10');
  assert.equal(d.iscrizioni[0].vistaGm, true);
  assert.match(d.iscrizioni[0].lezioni.find((l) => l.n === 1).pdf, /drive\.google\.com\/file\/d\/PDF1/);
  d = await (await chiedi('/api/aula/io?gm=', normale)).json();
  assert.equal(d.gm, undefined, 'un account qualsiasi non riceve la vista GM');
  assert.deepEqual(d.iscrizioni, []);
  d = await (await chiedi('/api/aula/io', gm)).json();
  assert.equal(d.gm, undefined, 'senza ?gm= il GM riceve la risposta di sempre (richiamo nell’indice)');
  const prima = o.righe('SELECT id FROM aula_lezioni').length;
  const r = await chiedi('/aula/entra/g10?gm=1', gm);
  assert.equal(r.status, 302);
  assert.equal(r.headers.get('location'), 'https://meet.google.com/abc-defg-hij');
  assert.equal(o.righe('SELECT id FROM aula_lezioni').length, prima, 'l’entrata del GM non registra la lezione');
  const rv = await chiedi('/aula/video/' + l1 + '?gm=1', gm);
  assert.match(rv.headers.get('location'), /VID1/);
  assert.equal(o.righe('SELECT * FROM aula_accessi').length, 0, 'il video del GM non crea richieste di accesso');
});
