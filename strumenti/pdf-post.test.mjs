// Limite dei PDF dei post di Instagram (07/12/2026): con l'account gratuito gli ultimi POST_LIBERI post,
// con almeno una materia sbloccata tutti. Worker vero, SQLite in memoria, come strumenti/sospensione.test.mjs.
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
export { POST_PDF, POST_LIBERI, SEMPRE_LIBERI, postLibero } from ${JSON.stringify(join(root, 'src/data/post-instagram.ts'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { Archivio, worker, POST_PDF, POST_LIBERI, SEMPRE_LIBERI, postLibero } = await import(pathToFileURL(bundle));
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
const recente = perData[0].slug, ultimoLibero = perData[POST_LIBERI - 1].slug, vecchio = perData.at(-1).slug;
const primoRiservato = perData.slice(POST_LIBERI).find((p) => !SEMPRE_LIBERI.includes(p.slug)).slug;

test('i post liberi sono i più recenti, più quelli sempre liberi', () => {
  assert.equal(POST_LIBERI, 5);
  const fuori = SEMPRE_LIBERI.filter((s) => !perData.slice(0, POST_LIBERI).some((p) => p.slug === s));
  assert.equal(POST_PDF.filter((p) => postLibero(p.slug)).length, POST_LIBERI + fuori.length);
  assert.ok(SEMPRE_LIBERI.every((s) => POST_PDF.some((p) => p.slug === s)), 'uno slug sempre libero non è nell’elenco');
  assert.ok(postLibero(recente) && postLibero(ultimoLibero) && postLibero('matematica-del-liceo-in-una-pagina'));
  assert.ok(!postLibero(primoRiservato) && !postLibero(vecchio));
});

test('ospite, account gratuito e account con una materia', async (t) => {
  const b = banco(t);
  // ospite: sempre all'iscrizione
  const ospite = await b.api(new Map(), `/pdf/post/${recente}.pdf`);
  assert.equal(ospite.status, 302);
  assert.match(ospite.headers.get('location'), /^\/accedi\?nuovo=1/);

  // account gratuito: scarica gli ultimi 5, per gli altri torna alla riga del post
  const studente = new Map();
  assert.equal((await b.api(studente, '/api/registrati', { email: indirizzo, password: 'solo-test-pdf-post', nome: 'Studente' })).status, 200);
  for (const slug of [recente, ultimoLibero]) {
    const r = await b.api(studente, `/pdf/post/${slug}.pdf`);
    assert.equal(r.status, 200, slug);
    assert.match(r.headers.get('content-disposition'), /attachment/);
  }
  for (const slug of [primoRiservato, vecchio]) {
    const r = await b.api(studente, `/pdf/post/${slug}.pdf`);
    assert.equal(r.status, 302, slug);
    assert.equal(r.headers.get('location'), `/post-instagram#${slug}`);
  }
  // nel contatore dei download entrano solo i file consegnati
  assert.equal(b.db.prepare("SELECT COALESCE(SUM(n), 0) AS n FROM eventi WHERE evento = 'pdf-post'").get().n, 2);

  // con una materia sbloccata si scaricano tutti
  const admin = new Map();
  assert.equal((await b.api(admin, '/admin/api/login', { pw: pwAdmin })).status, 200);
  assert.equal((await b.api(admin, '/admin/api/abilita', { email: indirizzo, materie: ['analisi-1'] })).status, 200);
  for (const slug of [primoRiservato, vecchio]) {
    const r = await b.api(studente, `/pdf/post/${slug}.pdf`);
    assert.equal(r.status, 200, slug);
    assert.match(r.headers.get('content-disposition'), /attachment/);
  }
});
