// Conteggi anonimi del tutorial del sito (src/data/tutorial-conteggi.mjs): /api/evento e dati della dashboard.
// SQLite in memoria e browser simulati, come strumenti/dispositivi.test.mjs. Nessun accesso a sessioni o account reali.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { eventoTutorial, TAPPE_TUTORIAL } from '../src/data/tutorial-conteggi.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'tutorial-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export { Archivio, firmaToken, default as worker } from ${JSON.stringify(join(root, 'worker/index.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { Archivio, firmaToken, worker } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const origine = 'https://ripetizionidianalisi.com';
const password = 'solo-test-tutorial';
const email = 'studente@test.invalid';
const pwAdmin = 'solo-test-dashboard';

class Browser {
  cookies = new Map();
  constructor(nome = 'Windows Chrome') { this.nome = nome; }
  ricevi(r) {
    for (const c of r.headers.getSetCookie()) {
      const [pair] = c.split(';'), at = pair.indexOf('=');
      const nome = pair.slice(0, at), valore = pair.slice(at + 1);
      if (!valore || /Max-Age=0(?:;|$)/i.test(c)) this.cookies.delete(nome);
      else this.cookies.set(nome, valore);
    }
  }
}

function banco(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  let alarm = null;
  const storage = {
    sql: { exec(q, ...p) {
      if (!p.length && !/^\s*SELECT/i.test(q)) { db.exec(q); return []; }
      const statement = db.prepare(q);
      return statement.columns().length ? statement.all(...p) : (statement.run(...p), []);
    } },
    transactionSync(fn) {
      db.exec('BEGIN');
      try { const r = fn(); db.exec('COMMIT'); return r; }
      catch (e) { db.exec('ROLLBACK'); throw e; }
    },
    getAlarm: async () => alarm,
    setAlarm: async (value) => { alarm = value; },
  };
  const env = { CHIAVE_ACCESSO: 'test-only-tutorial', VENDITA: '1', ADMIN_PASSWORD: pwAdmin };
  const ar = new Archivio({ storage }, env);
  env.ARCHIVIO = { idFromName: () => 'test', get: () => ({ fetch: (url, init) => ar.fetch(new Request(url, init)) }) };
  const api = async (b, p, body, extra = {}) => {
    const pending = [];
    const headers = { cookie: [...b.cookies].map(([k, v]) => k + '=' + v).join('; '), 'user-agent': b.nome, ...extra };
    if (body !== undefined) { headers['content-type'] ??= 'application/json'; headers.origin ??= origine; }
    const req = new Request(origine + p, { method: body === undefined ? 'GET' : 'POST', headers, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
    const r = await worker.fetch(req, env, { waitUntil(x) { pending.push(x); } });
    await Promise.all(pending);
    b.ricevi(r);
    return r;
  };
  const registrati = async (e = email, nome = 'Windows Chrome') => {
    const b = new Browser(nome);
    assert.equal((await api(b, '/api/registrati', { email: e, password, nome: 'Studente' })).status, 200);
    return b;
  };
  const dashboard = async () => {
    const b = new Browser('Dashboard');
    assert.equal((await api(b, '/admin/api/login', { pw: pwAdmin })).status, 200);
    return b;
  };
  return { db, api, registrati, dashboard };
}

test('le tappe contate sono quelle della guida', () => {
  const guida = readFileSync(join(root, 'src/scripts/tutorial/tutorial.mjs'), 'utf8');
  const tappe = [...guida.slice(guida.indexOf('const TAPPE = ['), guida.indexOf('function primoEsercizio')).matchAll(/^    id: '([a-z]+)'/gm)].map((m) => m[1]);
  assert.deepEqual(tappe, TAPPE_TUTORIAL);
  for (const x of guida.matchAll(/data-conta="([a-z]+)"/g)) assert.ok(eventoTutorial('tu-' + x[1]));
  assert.equal(eventoTutorial('tu-altro'), false);
  assert.equal(eventoTutorial(undefined), false);
});

test('il sito conta gli eventi del tutorial, scarta gli altri, i robot e gli account GM', async (t) => {
  const b = banco(t);
  const ospite = new Browser();
  const manda = (chi, e, m, extra) => b.api(chi, '/api/evento', { e, m }, extra);
  for (const [e, m] of [['tu-mostrato', 'home'], ['tu-avviato', 'home'], ['tu-t-materie', 'home'], ['tu-x-materie', 'home'], ['tu-mostrato', 'fisica-zero'], ['tu-mostrato', 'home']])
    assert.equal((await manda(ospite, e, m)).status, 204);
  await manda(ospite, 'tu-inventato', 'home');
  await manda(ospite, 'tu-avviato', 'materia-che-non-esiste');
  await manda(ospite, 'tu-avviato', null);
  await manda(ospite, 'tasto', 'home');
  await manda(new Browser('Googlebot/2.1'), 'tu-avviato', 'home');
  const studente = await b.registrati();
  await manda(studente, 'tu-finale', 'analisi-1');
  b.db.prepare('UPDATE utenti SET gm_manuale = ? WHERE email = ?').run('2027-01-01', email);
  await manda(studente, 'tu-finale', 'analisi-1');
  const righe = b.db.prepare("SELECT evento || ' ' || materia || ' ' || n AS r FROM eventi ORDER BY r").all().map((x) => x.r);
  assert.deepEqual(righe, ['tu-avviato home 1', 'tu-finale analisi-1 1', 'tu-mostrato fisica-zero 1', 'tu-mostrato home 2', 'tu-t-materie home 1', 'tu-x-materie home 1']);
  const dati = await (await b.api(await b.dashboard(), '/admin/api/dati')).json();
  assert.equal(dati.tutorial.length, 6);
  assert.equal(dati.guidaEsame.length, 0);
});
