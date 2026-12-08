// PDF dei post di Instagram: dall'08/12/2026 sera tutti gratis con un account, senza limite; gli ospiti vanno
// all'iscrizione. Worker vero, SQLite in memoria, come strumenti/sospensione.test.mjs.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'pdf-post-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export { Archivio, default as worker } from ${JSON.stringify(join(root, 'worker/index.mjs'))};
export { POST_PDF, POST_GRATIS_PER_TUTTI } from ${JSON.stringify(join(root, 'src/data/post-instagram.ts'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { Archivio, worker, POST_PDF, POST_GRATIS_PER_TUTTI } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const origine = 'https://ripetizionidianalisi.com';
const pwAdmin = 'solo-test-dashboard';
const indirizzo = 'studente@test.invalid';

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
  const env = {
    CHIAVE_ACCESSO: 'test-only-pdf-post', VENDITA: '1', ADMIN_PASSWORD: pwAdmin,
    ASSETS: { fetch: async () => new Response('%PDF-finto', { status: 200, headers: { 'content-type': 'application/pdf' } }) },
  };
  const ar = new Archivio({ storage }, env);
  env.ARCHIVIO = { idFromName: () => 'test', get: () => ({ fetch: (url, init) => ar.fetch(new Request(url, init)) }) };
  const api = async (cookies, p, body) => {
    const pending = [];
    const headers = { cookie: [...cookies].map(([k, v]) => k + '=' + v).join('; '), 'user-agent': 'Windows Chrome' };
    if (body !== undefined) { headers['content-type'] = 'application/json'; headers.origin = origine; }
    const req = new Request(origine + p, { method: body === undefined ? 'GET' : 'POST', headers, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
    const r = await worker.fetch(req, env, { waitUntil(x) { pending.push(x); } });
    await Promise.all(pending);
    for (const c of r.headers.getSetCookie()) {
      const [pair] = c.split(';'), at = pair.indexOf('=');
      const nome = pair.slice(0, at), valore = pair.slice(at + 1);
      if (!valore || /Max-Age=0(?:;|$)/i.test(c)) cookies.delete(nome); else cookies.set(nome, valore);
    }
    return r;
  };
  return { api, db };
}

const perData = [...POST_PDF].sort((a, b) => b.data.localeCompare(a.data));
const scarica = (b, cookies, slug) => b.api(cookies, `/pdf/post/${slug}.pdf`);
const stato = async (b, cookies) => (await b.api(cookies, '/api/post-pdf')).json();

test('tutti i post sono gratuiti', () => {
  assert.equal(POST_GRATIS_PER_TUTTI, true);
});

test('ospite: sempre all’iscrizione', async (t) => {
  const b = banco(t);
  const r = await scarica(b, new Map(), perData[0].slug);
  assert.equal(r.status, 302);
  assert.match(r.headers.get('location'), /^\/accedi\?nuovo=1/);
  assert.deepEqual(await stato(b, new Map()), { collegato: false });
});

test('account gratuito: scarica tutti i post, senza limite', async (t) => {
  const b = banco(t);
  const studente = new Map();
  assert.equal((await b.api(studente, '/api/registrati', { email: indirizzo, password: 'solo-test-pdf-post', nome: 'Studente' })).status, 200);
  assert.deepEqual(await stato(b, studente), { collegato: true, tutti: true });
  for (const p of perData) {
    const r = await scarica(b, studente, p.slug);
    assert.equal(r.status, 200, p.slug);
    assert.match(r.headers.get('content-disposition'), /attachment/);
  }
  assert.equal(b.db.prepare('SELECT COUNT(*) AS n FROM post_scaricati').get().n, 0);
  assert.equal(b.db.prepare("SELECT COALESCE(SUM(n), 0) AS n FROM eventi WHERE evento = 'pdf-post'").get().n, perData.length);
  assert.equal((await scarica(b, studente, 'post-che-non-esiste')).status, 302);
});
