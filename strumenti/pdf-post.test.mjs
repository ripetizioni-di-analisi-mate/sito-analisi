// Limite dei PDF dei post di Instagram (08/12/2026): con l'account gratuito POST_GRATIS post a scelta fra tutti,
// con «Tutti i PDF dei post» o con una materia sbloccata tutti. Worker vero, SQLite in memoria, come strumenti/sospensione.test.mjs.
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
export { POST_PDF, POST_GRATIS, PREZZO_TUTTI_I_POST, CHIAVE_TUTTI_I_POST } from ${JSON.stringify(join(root, 'src/data/post-instagram.ts'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { Archivio, worker, POST_PDF, POST_GRATIS, PREZZO_TUTTI_I_POST, CHIAVE_TUTTI_I_POST } = await import(pathToFileURL(bundle));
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
// cinque post presi apposta lontani fra loro: il più recente, il più vecchio e tre nel mezzo
const scelti = [perData[0], perData.at(-1), perData[10], perData[20], perData[30]].map((p) => p.slug);
const sesto = perData[7].slug, settimo = perData[40].slug;
const scarica = (b, cookies, slug) => b.api(cookies, `/pdf/post/${slug}.pdf`);
const stato = async (b, cookies) => (await b.api(cookies, '/api/post-pdf')).json();

test('limite e prezzo', () => {
  assert.equal(POST_GRATIS, 5);
  assert.equal(PREZZO_TUTTI_I_POST, 39);
  assert.equal(CHIAVE_TUTTI_I_POST, 'post-instagram');
  assert.ok(POST_PDF.length > POST_GRATIS + 2);
});

test('ospite: sempre all’iscrizione, e lo stato non dice nulla di un account', async (t) => {
  const b = banco(t);
  const r = await scarica(b, new Map(), perData[0].slug);
  assert.equal(r.status, 302);
  assert.match(r.headers.get('location'), /^\/accedi\?nuovo=1/);
  assert.deepEqual(await stato(b, new Map()), { collegato: false, limite: 5 });
});

test('account gratuito: 5 post a scelta fra tutti, poi il rimando al riquadro', async (t) => {
  const b = banco(t);
  const studente = new Map();
  assert.equal((await b.api(studente, '/api/registrati', { email: indirizzo, password: 'solo-test-pdf-post', nome: 'Studente' })).status, 200);
  assert.deepEqual(await stato(b, studente), { collegato: true, tutti: false, limite: 5, scaricati: [], restano: 5 });
  for (const [i, slug] of scelti.entries()) {
    const r = await scarica(b, studente, slug);
    assert.equal(r.status, 200, slug);
    assert.match(r.headers.get('content-disposition'), /attachment/);
    assert.equal((await stato(b, studente)).restano, 4 - i);
  }
  // un post già preso si scarica di nuovo e non consuma nulla
  assert.equal((await scarica(b, studente, scelti[1])).status, 200);
  // il sesto post diverso torna alla pagina, con il segnale del limite e la riga del post
  for (const slug of [sesto, settimo]) {
    const r = await scarica(b, studente, slug);
    assert.equal(r.status, 302, slug);
    assert.equal(r.headers.get('location'), `/post-instagram?limite=1#${slug}`);
  }
  const s = await stato(b, studente);
  assert.equal(s.restano, 0);
  assert.deepEqual(s.scaricati, scelti);
  assert.equal(b.db.prepare('SELECT COUNT(*) AS n FROM post_scaricati').get().n, 5);
  // nel contatore dei download della dashboard entrano solo i file consegnati (5 più quello ripetuto)
  assert.equal(b.db.prepare("SELECT COALESCE(SUM(n), 0) AS n FROM eventi WHERE evento = 'pdf-post'").get().n, 6);
  // un indirizzo che non è un post non consuma download
  assert.equal((await scarica(b, studente, 'post-che-non-esiste')).status, 302);

  // con una materia sbloccata si scaricano tutti, senza altri conteggi
  const admin = new Map();
  assert.equal((await b.api(admin, '/admin/api/login', { pw: pwAdmin })).status, 200);
  assert.equal((await b.api(admin, '/admin/api/abilita', { email: indirizzo, materie: ['analisi-1'] })).status, 200);
  for (const slug of [sesto, settimo]) assert.equal((await scarica(b, studente, slug)).status, 200, slug);
  assert.deepEqual(await stato(b, studente), { collegato: true, tutti: true, limite: 5 });
  assert.equal(b.db.prepare('SELECT COUNT(*) AS n FROM post_scaricati').get().n, 5);
});

test('«Tutti i PDF dei post»: con la sua abilitazione il limite non c’è più', async (t) => {
  const b = banco(t);
  const studente = new Map();
  assert.equal((await b.api(studente, '/api/registrati', { email: indirizzo, password: 'solo-test-pdf-post', nome: 'Studente' })).status, 200);
  for (const slug of scelti) assert.equal((await scarica(b, studente, slug)).status, 200);
  assert.equal((await scarica(b, studente, sesto)).status, 302);
  b.db.prepare('INSERT INTO abilitazioni(email, materia, origine, creato) VALUES (?, ?, ?, ?)').run(indirizzo, CHIAVE_TUTTI_I_POST, 'stripe:prova', new Date().toISOString());
  for (const p of perData.slice(0, 12)) assert.equal((await scarica(b, studente, p.slug)).status, 200, p.slug);
  assert.equal((await stato(b, studente)).tutti, true);
});
