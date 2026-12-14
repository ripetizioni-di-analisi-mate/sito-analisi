// Demo di 24 ore di una materia, avviata dalla dashboard (worker/demo.mjs).
// SQLite in memoria e browser simulati, come strumenti/sospensione.test.mjs. Nessun accesso ad account reali.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { DURATA_DEMO, materieProprie, attributiDemo } from '../worker/demo.mjs';
import { haUnAcquisto } from '../worker/pdf-post.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'demo-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export { Archivio, default as worker } from ${JSON.stringify(join(root, 'worker/index.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { Archivio, worker } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const origine = 'https://ripetizionidianalisi.com';
const password = 'solo-test-demo';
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
  const env = { CHIAVE_ACCESSO: 'test-only-demo', VENDITA: '1', ADMIN_PASSWORD: pwAdmin };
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
  const registrati = async (e = email) => {
    const b = new Browser();
    assert.equal((await api(b, '/api/registrati', { email: e, password, nome: 'Studente' })).status, 200);
    return b;
  };
  const dashboard = async () => {
    const b = new Browser('Dashboard');
    assert.equal((await api(b, '/admin/api/login', { pw: pwAdmin })).status, 200);
    return b;
  };
  const archivio = async (p, c = {}) => (await ar.fetch(new Request('https://archivio' + p, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(c) }))).json();
  // la sessione come la vede il Worker quando decide che cosa aprire (materie con le demo comprese)
  const sessione = (e = email) => {
    const u = db.prepare('SELECT versione FROM utenti WHERE email = ?').get(e);
    const d = db.prepare('SELECT id, nonce FROM dispositivi WHERE email = ?').get(e);
    return archivio('/sessione', { email: e, versione: u.versione, dispositivo: d.id, nonce: d.nonce });
  };
  const io = async (b) => (await api(b, '/api/io')).json();
  const scadi = (materia, e = email) => db.prepare('UPDATE demo SET scade = ? WHERE email = ? AND materia = ?').run(Date.now() - 60000, e, materia);
  return { db, env, ar, api, registrati, dashboard, archivio, sessione, io, scadi };
}

test('materie possedute, acquisti e attributi della pagina', () => {
  const io = { materie: ['analisi-1', 'analisi-2'], demo: [{ materia: 'analisi-2', scade: 1765832400000 }], demoFinite: ['fisica-1'] };
  assert.deepEqual(materieProprie(io), ['analisi-1']);
  assert.deepEqual(materieProprie({ materie: ['analisi-1'] }), ['analisi-1']);
  assert.deepEqual(materieProprie(null), []);
  // una materia aperta solo in demo non è un acquisto (PDF dei post di Instagram)
  assert.equal(haUnAcquisto({ materie: ['analisi-2'], demo: [{ materia: 'analisi-2', scade: 1 }] }), false);
  assert.equal(haUnAcquisto(io), true);
  const materie = [{ slug: 'analisi-2', titolo: 'Analisi matematica 2', breve: 'Analisi 2' }, { slug: 'fisica-1', titolo: 'Fisica 1', breve: 'Fisica 1' }];
  const a = attributiDemo(io, materie, { 'analisi-2': 55, 'fisica-1': 49 });
  assert.deepEqual(JSON.parse(a['data-demo']), { 'analisi-2': 1765832400000 });
  assert.equal(a['data-demo-m'], 'analisi-2');
  assert.deepEqual(JSON.parse(a['data-demo-finite']), [{ s: 'fisica-1', t: 'Fisica 1', b: 'Fisica 1', p: 49 }]);
  assert.deepEqual(attributiDemo({ materie: ['analisi-1'] }, materie, {}), {});
});

test('la demo apre la materia per 24 ore dal clic, senza farla risultare acquistata', async (t) => {
  const b = banco(t);
  const studente = await b.registrati();
  const admin = await b.dashboard();
  assert.deepEqual((await b.sessione()).materie, []);

  const prima = Date.now();
  const r = await b.api(admin, '/admin/api/demo', { email, materie: ['analisi-2'] });
  assert.equal(r.status, 200);
  const esito = await r.json();
  assert.equal(esito.ok, true);
  assert.deepEqual(esito.avviate, ['analisi-2']);
  assert.ok(esito.scade >= prima + DURATA_DEMO && esito.scade <= Date.now() + DURATA_DEMO);

  // per il Worker la materia è aperta (contenuti a pagamento visibili)
  const s = await b.sessione();
  assert.deepEqual(s.materie, ['analisi-2']);
  assert.deepEqual(s.demo, [{ materia: 'analisi-2', scade: esito.scade }]);
  assert.equal(s.demoFinite, undefined);

  // per le pagine (acquisto, pacchetti, «già sbloccata») la materia non è sua: sta a parte, in demo
  const io = await b.io(studente);
  assert.deepEqual(io.materie, []);
  assert.deepEqual(io.demo, [{ materia: 'analisi-2', scade: esito.scade }]);

  // non è un'abilitazione: sconti, email e pagamento continuano a trattarlo come chi non ha comprato
  assert.equal(b.db.prepare('SELECT COUNT(*) AS n FROM abilitazioni WHERE email = ?').get(email).n, 0);

  // la dashboard riceve la demo con la scadenza
  const dati = await b.archivio('/dati');
  assert.deepEqual(dati.demo.map((d) => [d.email, d.materia, d.scade]), [[email, 'analisi-2', esito.scade]]);
});

test('alla scadenza la materia si richiude da sola e l’avviso compare una volta', async (t) => {
  const b = banco(t);
  const studente = await b.registrati();
  const admin = await b.dashboard();
  assert.equal((await b.api(admin, '/admin/api/demo', { email, materie: ['analisi-2', 'fisica-1'] })).status, 200);
  assert.deepEqual((await b.sessione()).materie.sort(), ['analisi-2', 'fisica-1']);

  b.scadi('analisi-2');
  let s = await b.sessione();
  assert.deepEqual(s.materie, ['fisica-1']);
  assert.deepEqual(s.demo.map((d) => d.materia), ['fisica-1']);
  assert.deepEqual(s.demoFinite, ['analisi-2']);
  assert.deepEqual((await b.io(studente)).demoFinite, ['analisi-2']);

  // l'avviso di una prova ancora in corso non si può «chiudere»; quello della prova finita sì, e non torna
  assert.equal((await b.api(studente, '/api/demo/vista', { materia: 'fisica-1' })).status, 200);
  assert.deepEqual((await b.sessione()).materie, ['fisica-1']);
  assert.equal((await b.api(studente, '/api/demo/vista', { materia: 'analisi-2' })).status, 200);
  s = await b.sessione();
  assert.equal(s.demoFinite, undefined);
  assert.deepEqual(s.materie, ['fisica-1']);

  assert.equal((await b.api(studente, '/api/demo/vista', { materia: 'non-esiste' })).status, 400);
  assert.equal((await b.api(new Browser(), '/api/demo/vista', { materia: 'analisi-2' })).status, 401);
});

test('una nuova demo sulla stessa materia riparte da 24 ore', async (t) => {
  const b = banco(t);
  await b.registrati();
  const admin = await b.dashboard();
  assert.equal((await b.api(admin, '/admin/api/demo', { email, materie: ['analisi-2'] })).status, 200);
  b.scadi('analisi-2');
  assert.deepEqual((await b.sessione()).materie, []);
  const r = await (await b.api(admin, '/admin/api/demo', { email, materie: ['analisi-2'] })).json();
  assert.deepEqual(r.avviate, ['analisi-2']);
  const s = await b.sessione();
  assert.deepEqual(s.materie, ['analisi-2']);
  assert.equal(s.demoFinite, undefined);
  assert.equal(b.db.prepare('SELECT COUNT(*) AS n FROM demo WHERE email = ?').get(email).n, 1);
});

test('una materia attivata o acquistata non è più in demo', async (t) => {
  const b = banco(t);
  const studente = await b.registrati();
  const admin = await b.dashboard();
  assert.equal((await b.api(admin, '/admin/api/demo', { email, materie: ['analisi-2'] })).status, 200);
  assert.equal((await b.api(admin, '/admin/api/abilita', { email, materie: ['analisi-2'] })).status, 200);
  const s = await b.sessione();
  assert.deepEqual(s.materie, ['analisi-2']);
  assert.equal(s.demo, undefined);
  assert.deepEqual((await b.io(studente)).materie, ['analisi-2']);
  // a prova scaduta nessun avviso: la materia è sua
  b.scadi('analisi-2');
  assert.equal((await b.sessione()).demoFinite, undefined);
  // la demo di una materia che ha già viene rifiutata; in un gruppo si avviano solo le altre
  const gia = await (await b.api(admin, '/admin/api/demo', { email, materie: ['analisi-2'] })).json();
  assert.match(gia.errore, /già/);
  const mista = await (await b.api(admin, '/admin/api/demo', { email, materie: ['analisi-2', 'fisica-1'] })).json();
  assert.deepEqual(mista.avviate, ['fisica-1']);
  assert.deepEqual(mista.gia, ['analisi-2']);
});

test('«Termina» chiude subito la demo, senza avviso allo studente', async (t) => {
  const b = banco(t);
  await b.registrati();
  const admin = await b.dashboard();
  assert.equal((await b.api(admin, '/admin/api/demo', { email, materie: ['analisi-2'] })).status, 200);
  assert.equal((await b.api(admin, '/admin/api/demo-termina', { email, materia: 'analisi-2' })).status, 200);
  const s = await b.sessione();
  assert.deepEqual(s.materie, []);
  assert.equal(s.demo, undefined);
  assert.equal(s.demoFinite, undefined);
  assert.deepEqual((await b.archivio('/dati')).demo, []);
});

test('solo la dashboard avvia la demo, solo per le materie del sito e per chi ha un account', async (t) => {
  const b = banco(t);
  const studente = await b.registrati();
  assert.equal((await b.api(new Browser(), '/admin/api/demo', { email, materie: ['analisi-2'] })).status, 401);
  assert.equal((await b.api(studente, '/admin/api/demo', { email, materie: ['analisi-2'] })).status, 401);
  assert.equal((await b.api(studente, '/admin/api/demo-termina', { email, materia: 'analisi-2' })).status, 401);
  const admin = await b.dashboard();
  assert.equal((await b.api(admin, '/admin/api/demo', { email, materie: [] })).status, 400);
  assert.equal((await b.api(admin, '/admin/api/demo', { email, materie: ['video-analisi-1', 'non-esiste'] })).status, 400);
  assert.equal((await b.api(admin, '/admin/api/demo', { email: 'non valida', materie: ['analisi-2'] })).status, 400);
  const senzaAccount = await (await b.api(admin, '/admin/api/demo', { email: 'nessuno@test.invalid', materie: ['analisi-2'] })).json();
  assert.match(senzaAccount.errore, /account/);
  assert.equal(b.db.prepare('SELECT COUNT(*) AS n FROM demo').get().n, 0);
  // con il Premium le materie sono già aperte
  assert.equal((await b.api(admin, '/admin/api/premium', { email, attivo: true })).status, 200);
  const premium = await (await b.api(admin, '/admin/api/demo', { email, materie: ['analisi-2'] })).json();
  assert.match(premium.errore, /Premium/);
});
