// Recensioni private degli studenti (worker/recensioni.mjs): quando si chiede, che cosa si salva, chi le legge.
// SQLite in memoria, Worker vero, Resend finto. Nessun accesso ad account reali.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { invitoDa, REGOLE } from '../worker/recensioni.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'recensioni-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export { Archivio, default as worker } from ${JSON.stringify(join(root, 'worker/index.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { Archivio, worker } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const origine = 'https://ripetizionidianalisi.com';
const password = 'solo-test-recensioni';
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
  const env = { CHIAVE_ACCESSO: 'test-only-recensioni', VENDITA: '1', RESEND_API_KEY: 'finta', ADMIN_PASSWORD: pwAdmin };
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
  const studia = (giorni, e = email) => { for (let i = 0; i < giorni; i++) db.prepare('INSERT OR REPLACE INTO studio (email, giorno, minuti, ultimo) VALUES (?, ?, 5, 0)').run(e, '2026-12-' + String(10 + i)); };
  const indietro = (ms, e = email) => db.prepare('UPDATE recensioni_inviti SET ultimo = ultimo - ?, risposta = risposta - ? WHERE email = ?').run(ms, ms, e);
  const rec = async (b, corpo) => { const r = await api(b, '/api/recensione', corpo); return { stato: r.status, ...(await r.json()) }; };
  const dash = async (b, azione, corpo = {}) => { const r = await api(b, '/admin/recensioni?azione=' + azione, corpo); return { stato: r.status, ...(await r.json()) }; };
  return { db, env, ar, api, registrati, dashboard, archivio, studia, indietro, rec, dash };
}

const GIORNO = 86400000;

test('regole: tre giorni di studio, finestra la prima volta, poi cartoncino, con le pause', () => {
  const ora = 1e12;
  assert.deepEqual(invitoDa({ giorni: 2, invito: null, ora }), { modo: null, dopo: ora + REGOLE.ricontrolla });
  assert.equal(invitoDa({ giorni: 3, invito: null, ora }).modo, 'finestra');
  assert.equal(invitoDa({ giorni: 9, invito: { mostrate: 1, ultimo: ora - 13 * GIORNO }, ora }).modo, null);
  assert.equal(invitoDa({ giorni: 9, invito: { mostrate: 1, ultimo: ora - 15 * GIORNO }, ora }).modo, 'cartoncino');
  assert.equal(invitoDa({ giorni: 9, invito: { mostrate: 1, ultimo: ora - 59 * GIORNO, risposta: ora - 59 * GIORNO }, ora }).modo, null);
  assert.equal(invitoDa({ giorni: 9, invito: { mostrate: 1, ultimo: ora - 61 * GIORNO, risposta: ora - 61 * GIORNO }, ora }).modo, 'cartoncino');
});

test('richiesta allo studente: una sola volta per periodo, mai agli ospiti', async (t) => {
  const b = banco(t), s = await b.registrati();
  assert.equal((await b.rec(new Browser(), { azione: 'chiedi' })).stato, 401);
  assert.equal((await b.api(s, '/api/recensione', { azione: 'chiedi' }, { origin: 'https://altro.invalid' })).status, 403);
  assert.equal((await b.rec(s, { azione: 'chiedi' })).modo, null);
  b.studia(3);
  assert.equal((await b.rec(s, { azione: 'chiedi' })).modo, 'finestra');
  assert.equal((await b.rec(s, { azione: 'chiedi' })).modo, null);
  assert.equal((await b.rec(s, { azione: 'chiusa' })).ok, true);
  b.indietro(15 * GIORNO);
  assert.equal((await b.rec(s, { azione: 'chiedi' })).modo, 'cartoncino');
  assert.equal((await b.rec(s, { azione: 'invia', voto: 4, testo: '' })).ok, true);
  b.indietro(15 * GIORNO);
  assert.equal((await b.rec(s, { azione: 'chiedi' })).modo, null, 'dopo una risposta si aspettano 60 giorni');
  b.indietro(46 * GIORNO);
  assert.equal((await b.rec(s, { azione: 'chiedi' })).modo, 'cartoncino');
});

test('solo stelle, solo commento, tutti e due; niente di vuoto; numeri e filtri della dashboard', async (t) => {
  const b = banco(t), s = await b.registrati(), altro = await b.registrati('altro@test.invalid'), d = await b.dashboard();
  assert.equal((await b.rec(s, { azione: 'invia' })).stato, 400);
  assert.equal((await b.rec(s, { azione: 'invia', voto: 9, testo: '  ' })).stato, 400);
  assert.equal((await b.rec(s, { azione: 'invia', voto: 5 })).ok, true);
  assert.equal((await b.rec(s, { azione: 'invia', testo: 'Solo un <b>commento</b>', pagina: '/analisi-1' })).ok, true);
  assert.equal((await b.rec(s, { azione: 'invia', voto: 2, testo: 'Cercavo altro' })).ok, true);
  assert.equal((await b.rec(s, { azione: 'invia', voto: 1 })).stato, 429, 'tre al giorno');
  assert.equal((await b.rec(altro, { azione: 'invia', voto: 4 })).ok, true);
  const e = await b.dash(d, 'elenco');
  assert.deepEqual([e.n, e.voti, e.testi, e.nuove, e.righe.length], [4, 3, 2, 4, 4]);
  assert.equal(e.media.toFixed(2), '3.67');
  assert.deepEqual(e.per, { 2: 1, 4: 1, 5: 1 });
  assert.equal(e.righe[2].testo, 'Solo un <b>commento</b>');
  assert.equal((await b.dash(d, 'elenco', { filtro: 'testo' })).righe.length, 2);
  assert.equal((await b.dash(d, 'elenco', { filtro: 'basse' })).righe.length, 1);
  assert.equal((await b.dash(d, 'elenco', { voto: 5 })).righe.length, 1);
  assert.equal((await b.dash(d, 'letta', { id: e.righe[0].id, letta: true })).nuove, 3);
  assert.equal((await b.dash(d, 'elimina', { id: e.righe[1].id })).nuove, 2);
  assert.equal((await b.dash(d, 'conta')).nuove, 2);
});

test('le recensioni si leggono solo con la password della dashboard', async (t) => {
  const b = banco(t), s = await b.registrati();
  await b.rec(s, { azione: 'invia', voto: 3, testo: 'privata' });
  for (const chi of [s, new Browser()]) for (const azione of ['elenco', 'conta', 'rispondi', 'elimina']) {
    const r = await b.dash(chi, azione, { id: 1, testo: 'x' });
    assert.equal(r.stato, 401); assert.equal(r.righe, undefined);
  }
  assert.equal((await b.api(s, '/admin/recensioni')).status, 302);
});

test('risposta via email: una sola, dal suo indirizzo; se l’invio non riesce si può riprovare', async (t) => {
  const b = banco(t), s = await b.registrati(), d = await b.dashboard(), mandate = [];
  await b.rec(s, { azione: 'invia', voto: 3, testo: 'Non trovo le domande' });
  const vero = globalThis.fetch; let giu = true;
  globalThis.fetch = async (u, init) => { mandate.push(JSON.parse(init.body)); return giu ? new Response('{}', { status: 500 }) : Response.json({ id: 'r1' }); };
  t.after(() => { globalThis.fetch = vero; });
  assert.match((await b.dash(d, 'rispondi', { id: 1, testo: 'Ciao' })).errore, /non è partita/);
  giu = false;
  assert.equal((await b.dash(d, 'rispondi', { id: 1, testo: 'Ciao, sono in ogni capitolo.' })).ok, true);
  assert.match((await b.dash(d, 'rispondi', { id: 1, testo: 'Di nuovo' })).errore, /già risposto/);
  assert.equal(mandate.length, 2);
  assert.deepEqual(mandate[1].to, [email]);
  assert.match(mandate[1].from, /carmine@/);
  assert.equal(mandate[1].subject, 'La tua recensione');
  const x = (await b.dash(d, 'elenco')).righe[0];
  assert.equal(x.risposta, 'Ciao, sono in ogni capitolo.'); assert.ok(x.letta);
});
