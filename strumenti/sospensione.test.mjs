// Sospensione di un account dalla dashboard (worker/sospensione.mjs).
// SQLite in memoria e browser simulati, come strumenti/dispositivi.test.mjs. Nessun accesso a sessioni o account reali.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { messaggioSospeso, pulisciMotivo } from '../worker/sospensione.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'sospensione-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export { Archivio, firmaToken, default as worker } from ${JSON.stringify(join(root, 'worker/index.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { Archivio, firmaToken, worker } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const origine = 'https://ripetizionidianalisi.com';
const password = 'solo-test-sospensione';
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
  const env = { CHIAVE_ACCESSO: 'test-only-sospensione', VENDITA: '1', ADMIN_PASSWORD: pwAdmin };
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
  const accedi = (b, e = email, p = password) => api(b, '/api/accedi', { email: e, password: p });
  const dashboard = async () => {
    const b = new Browser('Dashboard');
    assert.equal((await api(b, '/admin/api/login', { pw: pwAdmin })).status, 200);
    return b;
  };
  const riga = (e = email) => db.prepare('SELECT versione, hash, sospeso, sospeso_motivo FROM utenti WHERE email = ?').get(e);
  const dispositivi = (e = email) => db.prepare('SELECT id FROM dispositivi WHERE email = ?').all(e);
  return { db, env, ar, api, registrati, accedi, dashboard, riga, dispositivi };
}

test('frasi e motivo', () => {
  assert.equal(messaggioSospeso('it').contatti, '/contatti');
  assert.equal(messaggioSospeso('en').contatti, '/en/contatti');
  assert.deepEqual(messaggioSospeso('xx'), messaggioSospeso('it'));
  assert.equal(messaggioSospeso('de').sospeso, true);
  assert.equal(pulisciMotivo('  condivide   <b>la password</b>\n con altri '), 'condivide b la password /b con altri');
  assert.equal(pulisciMotivo(''), null);
  assert.equal(pulisciMotivo(42), null);
  assert.equal(pulisciMotivo('x'.repeat(500)).length, 200);
});

test('la sospensione scollega lo studente e rifiuta l’accesso con il messaggio chiaro', async (t) => {
  const b = banco(t);
  const primo = await b.registrati();
  const secondo = new Browser('Android Chrome');
  assert.equal((await b.accedi(secondo)).status, 200);
  assert.equal((await b.api(primo, '/api/io')).status, 200);
  assert.equal(b.dispositivi().length, 2);
  const admin = await b.dashboard();
  assert.equal((await b.api(admin, '/admin/api/abilita', { email, materie: ['analisi-1'] })).status, 200);
  const versionePrima = b.riga().versione;

  const r = await b.api(admin, '/admin/api/sospendi', { email, attivo: true, motivo: ' Account  condiviso ' });
  assert.equal(r.status, 200);
  const esito = await r.json();
  assert.equal(esito.ok, true);
  assert.ok(esito.sospeso);
  assert.equal(esito.motivo, 'Account condiviso');
  assert.equal(b.riga().versione, versionePrima + 1);
  assert.equal(b.dispositivi().length, 0);

  // le sessioni aperte non valgono più, su nessun dispositivo
  assert.equal((await b.api(primo, '/api/io')).status, 401);
  assert.equal((await b.api(secondo, '/api/io')).status, 401);

  // password giusta: messaggio di sospensione con il link ai Contatti, nessuna sessione
  const nuovo = new Browser('Mac Safari');
  const rifiuto = await b.accedi(nuovo);
  assert.equal(rifiuto.status, 403);
  const corpo = await rifiuto.json();
  assert.equal(corpo.sospeso, true);
  assert.equal(corpo.contatti, '/contatti');
  assert.match(corpo.errore, /sospeso/);
  assert.equal(nuovo.cookies.has('sessione'), false);
  assert.equal(b.dispositivi().length, 0);
  const inglese = await (await b.api(new Browser(), '/api/accedi', { email, password, lingua: 'en' })).json();
  assert.equal(inglese.contatti, '/en/contatti');

  // password sbagliata: la risposta è quella di sempre e non rivela la sospensione
  const sbagliata = await b.accedi(new Browser(), email, 'password-errata');
  assert.equal(sbagliata.status, 401);
  assert.equal((await sbagliata.json()).sospeso, undefined);

  // la dashboard riceve data e motivo
  const dati = await (await b.ar.fetch(new Request('https://archivio/dati', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }))).json();
  const u = dati.utenti.find((x) => x.email === email);
  assert.ok(u.sospeso);
  assert.equal(u.sospeso_motivo, 'Account condiviso');

  // sospendere di nuovo non cambia la data e conserva il motivo se non se ne scrive un altro
  const data = b.riga().sospeso;
  assert.equal((await b.api(admin, '/admin/api/sospendi', { email, attivo: true })).status, 200);
  assert.equal(b.riga().sospeso, data);
  assert.equal(b.riga().sospeso_motivo, 'Account condiviso');
  assert.equal(b.riga().versione, versionePrima + 1);
});

test('con l’account sospeso il link per reimpostare la password non fa entrare e non cambia la password', async (t) => {
  const b = banco(t);
  await b.registrati();
  const admin = await b.dashboard();
  assert.equal((await b.api(admin, '/admin/api/sospendi', { email, attivo: true })).status, 200);
  const { versione, hash } = b.riga();
  const token = await firmaToken(b.env, { scopo: 'recupero', r: email, v: versione, t: Date.now() });
  const visitatore = new Browser('Linux Firefox');
  const r = await b.api(visitatore, '/api/reimposta-password', { token, password: 'una-password-nuova' });
  assert.equal(r.status, 403);
  assert.equal((await r.json()).sospeso, true);
  assert.equal(b.riga().hash, hash);
  assert.equal(visitatore.cookies.has('sessione'), false);
  assert.equal(b.dispositivi().length, 0);
});

test('la riattivazione fa rientrare lo studente con la stessa password e le sue materie', async (t) => {
  const b = banco(t);
  await b.registrati();
  const admin = await b.dashboard();
  assert.equal((await b.api(admin, '/admin/api/abilita', { email, materie: ['analisi-1'] })).status, 200);
  assert.equal((await b.api(admin, '/admin/api/sospendi', { email, attivo: true, motivo: 'prova' })).status, 200);
  assert.equal((await b.accedi(new Browser())).status, 403);

  const r = await b.api(admin, '/admin/api/sospendi', { email, attivo: false });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, sospeso: null, motivo: null });
  assert.equal(b.riga().sospeso, null);
  assert.equal(b.riga().sospeso_motivo, null);

  const dopo = new Browser('Windows Edge');
  assert.equal((await b.accedi(dopo)).status, 200);
  const io = await b.api(dopo, '/api/io');
  assert.equal(io.status, 200);
  assert.ok((await io.json()).materie.includes('analisi-1'));
});

test('solo la dashboard può sospendere, e solo un account esistente', async (t) => {
  const b = banco(t);
  const studente = await b.registrati();
  // senza l'accesso alla dashboard, anche con una sessione da studente
  assert.equal((await b.api(new Browser(), '/admin/api/sospendi', { email, attivo: true })).status, 401);
  assert.equal((await b.api(studente, '/admin/api/sospendi', { email, attivo: true })).status, 401);
  assert.equal(b.riga().sospeso, null);
  const admin = await b.dashboard();
  assert.equal((await b.api(admin, '/admin/api/sospendi', { email: 'nessuno@test.invalid', attivo: true })).status, 404);
  assert.equal((await b.api(admin, '/admin/api/sospendi', { email, attivo: 'sì' })).status, 400);
  assert.equal((await b.api(admin, '/admin/api/sospendi', { email, attivo: true }, { origin: 'https://altro.test.invalid' })).status, 403);
  assert.equal(b.riga().sospeso, null);
  assert.equal((await b.api(studente, '/api/io')).status, 200);
});

test('uno studente sospeso non riceve i promemoria per tornare a studiare', async (t) => {
  // stesso banco di strumenti/email-automatiche.test.mjs: orologio finto e Resend simulato
  const GIORNO = 86400000;
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  let ora = Date.parse('2026-11-09T16:30:00Z');
  t.mock.method(Date, 'now', () => ora);
  const storage = {
    sql: { exec(q, ...p) {
      if (!p.length && !/^\s*SELECT/i.test(q)) { db.exec(q); return []; }
      const statement = db.prepare(q);
      return statement.columns().length ? statement.all(...p) : Object.assign([], { rowsWritten: Number(statement.run(...p).changes) });
    } },
    getAlarm: async () => null,
    setAlarm: async () => {},
  };
  const env = { RESEND_API_KEY: 'resend-simulato', CHIAVE_ACCESSO: 'chiave-simulata' };
  const ar = new Archivio({ storage }, env);
  const aDO = async (percorso, corpo = {}) => {
    const r = await ar.fetch(new Request('https://archivio' + percorso, { method: 'POST', body: JSON.stringify(corpo) }));
    assert.equal(r.status, 200);
    return r.json();
  };
  const destinatari = [];
  t.mock.method(globalThis, 'fetch', async (url, op) => {
    if (url === 'https://api.resend.com/emails') { destinatari.push(JSON.parse(op.body).to[0]); return Response.json({ id: 'mail-' + destinatari.length }); }
    if (String(url).startsWith('https://api.resend.com/emails/mail-')) return Response.json({ last_event: 'delivered' });
    throw new Error('URL inatteso ' + url);
  });
  const sospeso = 'sospeso@test.invalid', attivo = 'attivo@test.invalid', ultimo = ora - GIORNO / 2;
  for (const e of [sospeso, attivo]) {
    db.prepare('INSERT INTO utenti (email, nome, hash, lingua, creato, attivo) VALUES (?, ?, ?, ?, ?, ?)').run(e, 'Andrea', 'hash', 'it', new Date(ultimo).toISOString(), ultimo);
    db.prepare('INSERT INTO sessioni (email, inizio, ultimo, materia, argomento) VALUES (?, ?, ?, ?, ?)').run(e, ultimo - 60000, ultimo, 'analisi-1', 'limiti');
  }
  assert.equal((await aDO('/utente-sospendi', { email: sospeso, attivo: true })).ok, true);
  for (let d = 0; d < 9; d++) {
    await aDO('/em-esegui', { giornaliero: true, catalogo: { 'analisi-1': ['limiti'] }, prove: {} });
    await aDO('/em-esegui', { giornaliero: false, catalogo: { 'analisi-1': ['limiti'] }, prove: {} });
    ora += GIORNO;
  }
  assert.ok(destinatari.includes(attivo), 'lo studente attivo riceve i promemoria');
  assert.equal(destinatari.includes(sospeso), false);
  // l'elenco dei vecchi promemoria (dashboard → «Invia a tutti») lo salta allo stesso modo
  const candidati = (await aDO('/promemoria-candidati', { giorno: new Date(ora).toISOString().slice(0, 10) })).righe.map((r) => r.email);
  assert.deepEqual(candidati, [attivo]);
});

test('un altro studente non è toccato dalla sospensione', async (t) => {
  const b = banco(t);
  await b.registrati();
  const altro = await b.registrati('altra@test.invalid', 'Mac Safari');
  const admin = await b.dashboard();
  assert.equal((await b.api(admin, '/admin/api/sospendi', { email, attivo: true })).status, 200);
  assert.equal((await b.api(altro, '/api/io')).status, 200);
  assert.equal(b.dispositivi('altra@test.invalid').length, 1);
  assert.equal((await b.accedi(new Browser('Android Chrome'), 'altra@test.invalid')).status, 200);
});
