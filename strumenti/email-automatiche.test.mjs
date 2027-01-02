import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'email-automatiche-'));
const entry = join(tmp, 'entry.mjs'), bundle = join(tmp, 'bundle.mjs');
writeFileSync(entry, `export { promozioniEmail } from ${JSON.stringify(join(root, 'worker/promozioni-email.mjs'))};
export { Archivio, firmaToken, default as worker } from ${JSON.stringify(join(root, 'worker/index.mjs'))};`);
execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { Archivio, firmaToken, worker, promozioniEmail } = await import(pathToFileURL(bundle));
after(() => rmSync(tmp, { recursive: true, force: true }));

const GIORNO = 86400000;
const SITO = 'https://ripetizionidianalisi.com';
const PROVE = { 'analisi-1': { titolo: 'Limiti di rapporti di polinomi', href: '/analisi-1/limiti/esercizi-svolti/1' } };

function banco(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  let ora = Date.parse('2026-11-09T16:30:00Z');
  t.mock.method(Date, 'now', () => ora);
  const state = { storage: {
    sql: { exec(q, ...p) {
      if (!p.length && !/^\s*SELECT/i.test(q)) { db.exec(q); return []; }
      const statement = db.prepare(q);
      return statement.columns().length ? statement.all(...p) : Object.assign([], { rowsWritten: Number(statement.run(...p).changes) });
    } },
    getAlarm: async () => null,
    setAlarm: async () => {},
  } };
  const env = { EMAIL_PAUSA_MS: '0', RESEND_API_KEY: 'resend-simulato', STRIPE_SECRET_KEY: 'stripe-simulato', CHIAVE_ACCESSO: 'chiave-simulata', ADMIN_PASSWORD: 'admin-simulata' };
  const ar = new Archivio(state, env);
  env.ARCHIVIO = { idFromName: () => 'locale', get: () => ({ fetch: (url, opts) => ar.fetch(new Request(url, opts)) }) };
  const ctx = { waitUntil() {} };
  const api = async (path, body = {}) => {
    const r = await ar.fetch(new Request('https://archivio' + path, { method: 'POST', body: JSON.stringify(body) }));
    assert.equal(r.status, 200);
    return r.json();
  };
  const utente = (email, creato = ora, attivo = creato) =>
    db.prepare('INSERT INTO utenti (email, nome, hash, lingua, creato, attivo) VALUES (?, ?, ?, ?, ?, ?)').run(email, 'Andrea', 'hash', 'it', new Date(creato).toISOString(), attivo);
  const studia = (email, ultimo = ora) =>
    db.prepare('INSERT INTO sessioni (email, inizio, ultimo, materia, argomento) VALUES (?, ?, ?, ?, ?)').run(email, ultimo - 60000, ultimo, 'analisi-1', 'limiti');
  const compra = (email, materia, quando = ora) =>
    db.prepare('INSERT INTO acquisti (email, materia, creato) VALUES (?, ?, ?)').run(email, materia, new Date(quando).toISOString());
  const conferma = async (email) => {
    const { token } = await api('/em-salva', { email, offerte: true, materia: 'analisi-1' });
    const firma = await firmaToken(env, { scopo: 'conferma-offerte-email', r: email, c: token, l: 'it', exp: ora + GIORNO });
    return SITO + '/email/conferma?t=' + encodeURIComponent(firma);
  };
  const apri = (url, method = 'GET', headers = {}) => worker.fetch(new Request(url, { method, headers }), env, ctx);
  const cron = (giornaliero = true) => api('/em-esegui', { giornaliero, catalogo: { 'analisi-1': ['limiti'] }, prove: PROVE });
  const invii = [];
  const promozioni = [];
  let erroreInvio = null;
  t.mock.method(globalThis, 'fetch', async (url, op) => {
    if (url === 'https://api.resend.com/emails/batch') {
      const batch = JSON.parse(op.body);
      promozioni.push({ batch, key: op.headers['Idempotency-Key'] });
      return Response.json({ data: batch.map((_, i) => ({ id: 'promo-' + i })) }, { status: erroreInvio || 200 });
    }
    if (url === 'https://api.resend.com/emails') {
      invii.push({ ...JSON.parse(op.body), key: op.headers['Idempotency-Key'] });
      return Response.json({ id: 'mail-' + invii.length }, { status: erroreInvio || 200 });
    }
    if (url.startsWith('https://api.resend.com/emails/mail-')) return Response.json({ last_event: 'delivered' });
    throw new Error('URL inatteso ' + url);
  });
  return { db, env, riapri: () => new Archivio(state, env), utente, studia, compra, conferma, apri, cron, api, invii, promozioni,
    get ora() { return ora; }, avanza(ms) { ora += ms; }, errore(stato) { erroreInvio = stato; } };
}

// Esercita anche i flussi storici, isolandoli dai promemoria. Il mock vale solo per il singolo test.
function bancoPromozioni(t) {
  const b = banco(t);
  b.env.PROMEMORIA = '0';
  t.mock.method(promozioniEmail, 'disponibili', () => true);
  return b;
}

test('le promozioni restano spente anche con consenso confermato e credenziali configurate', async (t) => {
  const b = banco(t);
  b.env.STRIPE_WEBHOOK_SECRET = 'webhook-simulato';
  b.env.PROMEMORIA = '0';
  const email = 'prova@esempio.test', cliente = 'cliente@esempio.test';
  b.utente(email, b.ora - 2 * GIORNO);
  b.utente(cliente, b.ora - 7 * GIORNO);
  b.compra(cliente, 'analisi-1', b.ora - 7 * GIORNO);
  for (const e of [email, cliente]) {
    assert.equal((await b.apri(await b.conferma(e), 'POST')).status, 200);
    assert.equal((await b.api('/em-preferenze', { email: e })).offerte, true);
  }
  await b.cron();
  const { flussi } = await b.api('/em-dashboard');
  for (const tipo of ['prima-prova', 'seconda-materia']) {
    assert.equal(flussi.find(f => f.tipo === tipo).disponibile, false);
  }
  assert.deepEqual(await b.api('/em-offerta', { email: cliente, materia: 'analisi-2' }), {});
  assert.equal((await b.api('/promo-catalogo')).disponibile, false);
  for (const path of ['/promo-anteprima', '/promo-invia']) {
    assert.equal((await b.api(path, { emails: [email], materia: 'analisi-2', percentuale: 20 })).stato, 503);
  }
  assert.equal(b.invii.length, 0);
  assert.equal(b.promozioni.length, 0);
});

test('prima prova solo dopo doppia conferma e senza studio già iniziato', async (t) => {
  const b = bancoPromozioni(t), email = 'andrea@esempio.test', altro = 'elena@esempio.test';
  b.utente(email, b.ora - 2 * GIORNO);
  b.utente(altro, b.ora - 2 * GIORNO);
  b.studia(altro);
  const link = await b.conferma(email), altroLink = await b.conferma(altro);
  assert.equal((await b.apri(link)).status, 200);
  assert.equal((await b.api('/em-preferenze', { email })).offerte, false);
  await b.cron();
  assert.equal(b.invii.length, 0);
  assert.equal((await b.apri(link, 'POST')).status, 200);
  assert.equal((await b.apri(altroLink, 'POST')).status, 200);
  assert.equal((await b.apri(link, 'POST')).status, 400);
  await b.cron();
  assert.equal(b.invii.length, 1);
  assert.deepEqual(b.invii[0].to, [email]);
  assert.match(b.invii[0].text, /analisi-1\/limiti\/esercizi-svolti\/1/);
  const no = b.invii[0].headers['List-Unsubscribe'].slice(1, -1);
  assert.equal((await b.apri(no)).status, 200);
  assert.equal((await b.api('/em-preferenze', { email })).offerte, true);
  assert.equal((await b.apri(no, 'POST')).status, 200);
  assert.equal((await b.api('/em-preferenze', { email })).offerte, false);
  await b.cron();
  assert.equal(b.invii.length, 1);
  const stato = await b.api('/em-dashboard');
  assert.equal(stato.revoche, 1);
  assert.equal(stato.flussi.find((f) => f.tipo === 'prima-prova').consegnate, 1);
});

test('promemoria di studio con pause nel primo mese e a giorni alterni dopo, tutti diversi, con stop al rientro', async (t) => {
  const b = banco(t), email = 'andrea@esempio.test', torna = 'elena@esempio.test', attivo = b.ora - GIORNO / 2;
  for (const e of [email, torna]) { b.utente(e, attivo, attivo); b.studia(e, attivo); }
  const giorni = { [email]: [], [torna]: [] };
  for (let d = 0; d < 70; d++) {
    const prima = b.invii.length;
    await b.cron(); await b.cron(false);
    for (const m of b.invii.slice(prima)) giorni[m.to[0]].push(d);
    // Elena torna a studiare dopo il primo promemoria: il conto riparte dal rientro.
    if (d === 3) b.db.prepare('UPDATE utenti SET attivo = ? WHERE email = ?').run(b.ora, torna);
    b.avanza(GIORNO);
  }
  assert.deepEqual(giorni[email], [1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15, 16, 18, 19, 20, 22, 23, 25, 26, 27, 29, 30,
    32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56]);
  // Rientro il giorno 3: il primo promemoria nuovo è il giorno dopo.
  assert.deepEqual(giorni[torna].slice(0, 7), [1, 2, 4, 5, 7, 8, 9]);
  assert.match(b.invii[2].text, /analisi-1\/limiti\/domande/);
  const oggetti = b.invii.filter((m) => m.to[0] === email).map((m) => m.subject);
  assert.equal(new Set(oggetti).size, 35, 'nessun oggetto ripetuto nella stessa assenza');
  assert.equal(new Set(b.invii.filter((m) => m.to[0] === email).map((m) => m.text)).size, 35);
  assert.match(oggetti.at(-1), /mi fermo qui/);
});

test('promemoria anche a chi non ha mai aperto un argomento, mai a chi li ha disattivati o è sospeso', async (t) => {
  const b = banco(t), vecchio = b.ora - 5 * GIORNO;
  for (const e of ['nuovo@esempio.test', 'no@esempio.test', 'sospeso@esempio.test']) b.utente(e, vecchio, vecchio);
  b.db.prepare("UPDATE utenti SET promemoria = 0 WHERE email = 'no@esempio.test'").run();
  b.db.prepare("UPDATE utenti SET sospeso = ? WHERE email = 'sospeso@esempio.test'").run(b.ora);
  await b.cron(false);
  assert.deepEqual(b.invii.map((m) => m.to[0]), ['nuovo@esempio.test']);
  assert.match(b.invii[0].text, /Scegli un argomento/);
  assert.match(b.invii[0].headers['List-Unsubscribe'], /promemoria\/disattiva/);
});

test('di notte non parte nulla; tetto gratuito rispettato e tetto alto che raggiunge tutti ogni giorno', async (t) => {
  for (const [max, attesi] of [[null, [50, 50]], ['600', [300, 300]]]) {
    const b = banco(t), vecchio = b.ora - 3 * GIORNO; // nei sei giorni di prova l'assenza va dal 4º al 9º giorno
    if (max) { b.env.STUDIO_MAX_GIORNO = max; b.env.EMAIL_MAX_GIORNO = '1000'; b.env.EMAIL_PAUSA_MS = '0'; }
    for (let i = 0; i < 300; i++) b.utente(`s${i}@esempio.test`, vecchio - i, vecchio - i);
    b.avanza(6.5 * 3600000); // 00:00 in Italia
    for (let h = 0; h < 7; h++) { await b.cron(false); b.avanza(3600000); }
    assert.equal(b.invii.length, 0);
    const alGiorno = [], per = new Map();
    for (let d = 0; d < 6; d++) {
      const prima = b.invii.length;
      for (let h = 0; h < 24; h++) { await b.cron(h === 10); b.avanza(3600000); }
      for (const m of b.invii.slice(prima)) per.set(m.to[0], [...(per.get(m.to[0]) || []), d]);
      alGiorno.push(b.invii.length - prima);
    }
    assert.deepEqual(alGiorno.slice(0, 2), attesi, 'tetto ' + max);
    for (const g of per.values()) for (let i = 1; i < g.length; i++) assert.ok(g[i] - g[i - 1] >= 1, 'mai due nello stesso giorno');
    if (max) { assert.equal(per.size, 300); for (const g of per.values()) assert.deepEqual(g, [0, 1, 2, 4, 5]); }
  }
});

test('offerta limitata ad Analisi 2, attribuita una sola volta e assente per chi la possiede', async (t) => {
  const b = bancoPromozioni(t), email = 'andrea@esempio.test', altro = 'elena@esempio.test', senza = 'marco@esempio.test';
  for (const e of [email, altro, senza]) b.utente(e);
  for (const e of [email, altro, senza]) b.compra(e, 'analisi-1');
  b.compra(altro, 'analisi-2');
  b.avanza(GIORNO);
  for (const e of [email, altro]) await b.apri(await b.conferma(e), 'POST');
  b.avanza(6 * GIORNO);
  await b.cron(); await b.cron();
  assert.equal(b.invii.length, 1);
  assert.deepEqual(b.invii[0].to, [email]);
  assert.match(b.invii[0].text, /46,75/);
  const offerta = await b.api('/em-offerta', { email, materia: 'analisi-2' });
  assert.match(offerta.id, /^STUDIO-/);
  assert.equal(offerta.scade, b.ora + 7 * GIORNO);
  assert.equal(offerta.percentuale, 15);
  assert.deepEqual(await b.api('/em-offerta', { email: altro, materia: 'analisi-2' }), {});
  assert.deepEqual(await b.api('/em-offerta', { email, materia: 'analisi-1' }), {});
  for (let i = 0; i < 2; i++) await b.api('/em-acquisto', { email, materia: 'analisi-2', sconto: offerta.id, transazione: 'transazione' });
  assert.deepEqual(await b.api('/em-offerta', { email, materia: 'analisi-2' }), {});
  assert.equal((await b.api('/em-dashboard')).flussi.find((f) => f.tipo === 'seconda-materia').acquisti, 1);
});

test('un errore temporaneo conserva chiave e corpo e la revoca cancella i prossimi tentativi', async (t) => {
  const b = bancoPromozioni(t), email = 'andrea@esempio.test', altro = 'elena@esempio.test';
  for (const e of [email, altro]) {
    b.utente(e, b.ora - 2 * GIORNO);
    await b.apri(await b.conferma(e), 'POST');
  }
  b.errore(503);
  await b.cron();
  assert.equal(b.invii.length, 2);
  assert.equal((await b.api('/em-storico', { tipo: 'prima-prova' })).totale, 0);
  await b.api('/em-disattiva', { email: altro });
  b.errore(null); b.avanza(GIORNO / 8);
  await b.cron(false); await b.cron(false);
  assert.equal(b.invii.length, 3);
  assert.deepEqual(b.invii[0], b.invii[2]);
  const storico = await b.api('/em-storico', { tipo: 'prima-prova' });
  assert.equal(storico.totale, 1);
  assert.equal(storico.invii[0].email, email);
});

test('lo storico recupera gli invii precedenti senza duplicare i promemoria e usa la mezzanotte italiana', async (t) => {
  const b = banco(t), email = 'studente@esempio.test';
  const quando = Date.parse('2026-11-08T23:15:00Z');
  b.db.exec("DELETE FROM email_config WHERE chiave = 'storico-email-dal'");
  b.db.prepare(`INSERT INTO email_automatiche (id, email, tipo, evento, materia, prossimo, scadenza, stato, iniziato, inviato)
    VALUES ('vecchio', ?, 'studio', '123/3', 'analisi-1', ?, ?, 'inviata', ?, ?)`).run(email, quando, quando, quando - 1000, quando);
  b.db.prepare("INSERT INTO promemoria (email, giorno) VALUES (?, '2026-11-08'), (?, '2026-11-08')").run(email, 'altro@esempio.test');
  b.riapri();
  b.riapri();
  const storico = await b.api('/em-storico');
  assert.equal(storico.totale, 2);
  assert.deepEqual(storico.conteggi.map(({ giorno, tipo, n }) => ({ giorno, tipo, n })), [
    { giorno: '2026-11-08', tipo: 'promemoria', n: 1 }, { giorno: '2026-11-09', tipo: 'studio', n: 1 },
  ]);
  assert.equal(storico.invii[1].solo_data, 1);
  await b.cron(false);
  const flussi = (await b.api('/em-dashboard')).flussi;
  assert.equal(flussi.find((f) => f.tipo === 'studio').avvio, quando - 1000);
  assert.equal(flussi.find((f) => f.tipo === 'prima-prova').avvio, null);
});

test('gli invii di servizio sono consultabili per tipo e giorno solo dall’amministratore', async (t) => {
  const b = banco(t), email = 'studente@esempio.test';
  b.utente(email);
  const r = await worker.fetch(new Request(SITO + '/api/password-dimenticata', {
    method: 'POST', body: JSON.stringify({ email }),
  }), b.env, {});
  assert.equal(r.status, 200);
  const url = SITO + '/admin/api/email-storico?giorni=7&tipo=recupero-password&giorno=2026-11-09';
  assert.equal((await b.apri(url)).status, 401);
  const token = await firmaToken(b.env, { admin: true, t: b.ora });
  const risposta = await b.apri(url, 'GET', { cookie: 'admin=' + encodeURIComponent(token) });
  assert.equal(risposta.status, 200);
  assert.equal(risposta.headers.get('cache-control'), 'private, no-store');
  const storico = await risposta.json();
  assert.equal(storico.giorni.length, 7);
  assert.equal(storico.totale, 1);
  assert.equal(storico.invii[0].tipo, 'recupero-password');
  assert.equal(storico.invii[0].email, email);
  assert.equal(storico.invii[0].oggetto, b.invii[0].subject);
  assert.equal((await b.api('/em-storico', { tipo: 'studio' })).totale, 0);
  assert.equal((await b.api('/em-storico', { giorno: '2026-11-08' })).totale, 0);
});

test('promozione per più account consenzienti, con sconto personale e storico senza duplicati', async (t) => {
  const b = bancoPromozioni(t);
  b.env.STRIPE_WEBHOOK_SECRET = 'webhook-simulato';
  const email = 'andrea@esempio.test', altra = 'elena@esempio.test', senzaConsenso = 'no@esempio.test';
  for (const [e, materia] of [[email, 'analisi-1'], [altra, 'fisica-1'], [senzaConsenso, 'analisi-1']]) {
    b.utente(e);
    b.db.prepare('INSERT INTO abilitazioni (email, materia, creato) VALUES (?, ?, ?)').run(e, materia, new Date(b.ora).toISOString());
  }
  for (const e of [email, altra]) await b.apri(await b.conferma(e), 'POST');
  const catalogo = await b.api('/promo-catalogo');
  assert.equal(catalogo.disponibile, true);
  const input = { materia: 'analisi-2', percentuale: 20, emails: [email, altra] };
  const candidati = await b.api('/promo-candidati', { materia: input.materia });
  assert.deepEqual(candidati.destinatari.map((r) => r.email).sort(), [email, altra].sort());
  assert.equal((await b.api('/promo-anteprima', { ...input, emails: [senzaConsenso] })).stato, 409);
  const anteprima = await b.api('/promo-anteprima', input);
  assert.equal(anteprima.modelli.length, 2);
  assert.equal(b.promozioni.length, 0);
  assert.equal((await b.apri(SITO + '/admin/api/email-promo/catalogo')).status, 401);

  const admin = await firmaToken(b.env, { admin: true, t: b.ora });
  const post = (origin) => worker.fetch(new Request(SITO + '/admin/api/email-promo/invia', {
    method: 'POST', headers: { origin, cookie: 'admin=' + admin }, body: JSON.stringify({ token: anteprima.token }),
  }), b.env, { waitUntil() {} });
  assert.equal((await post('https://esempio.test')).status, 403);
  assert.deepEqual(await (await post(SITO)).json(), { inviate: 2 });
  assert.deepEqual(await (await post(SITO)).json(), { inviate: 2 });
  assert.equal(b.promozioni.length, 1);
  const messaggio = b.promozioni[0].batch.find((m) => m.to[0] === email);
  assert.deepEqual(messaggio.to, [email]);
  assert.match(messaggio.text, /già attiva la materia Analisi/);
  assert.match(messaggio.subject, /20%/);
  assert.ok(messaggio.headers['List-Unsubscribe']);
  const offerta = await b.api('/promo-offerta', { email, materia: input.materia });
  assert.equal(offerta.percentuale, 20);
  assert.deepEqual(await b.api('/promo-offerta', { email: senzaConsenso, materia: input.materia, codice: offerta.id }), {});
  const reindirizzo = await b.apri(SITO + '/offerta-email/analisi-2/' + offerta.id);
  assert.equal(reindirizzo.status, 303);
  assert.equal(reindirizzo.headers.get('location'), '/analisi-2/sblocca');
  assert.match(reindirizzo.headers.get('set-cookie'), /HttpOnly/);

  b.db.prepare('INSERT INTO promozioni_email (id, email, materia, percentuale, scade) VALUES (?, ?, ?, ?, ?)')
    .run(crypto.randomUUID(), email, input.materia, 30, offerta.scade);
  b.db.prepare('INSERT INTO dispositivi (email, id, ultimo_uso, nonce) VALUES (?, ?, ?, ?)')
    .run(email, 'dispositivo-test', b.ora, 'nonce-test');
  const studente = await firmaToken(b.env, { e: email, v: 1, d: 'dispositivo-test', g: 'nonce-test', t: b.ora });
  const preventivo = async (offertaCookie = '') => {
    const r = await worker.fetch(new Request(SITO + '/api/acquisti/preventivo', {
      method: 'POST', headers: { origin: SITO, 'content-type': 'application/json', cookie: 'sessione=' + studente + offertaCookie },
      body: JSON.stringify({ tipo: 'materia', slug: input.materia }),
    }), b.env, { waitUntil() {} });
    assert.equal(r.status, 200);
    return r.json();
  };
  assert.equal((await preventivo()).percentuale, 30);
  const dalLink = await preventivo('; offerta-analisi-2=' + offerta.id);
  assert.equal(dalLink.percentuale, 20);
  assert.equal(dalLink.totale, 4400);
  const storico = await b.api('/em-storico', { tipo: 'promozione' });
  assert.equal(storico.totale, 2);
  b.avanza(8 * GIORNO);
  assert.deepEqual(await b.api('/promo-offerta', { email, materia: input.materia, codice: offerta.id }), {});
});

test('un consenso revocato dopo l’anteprima impedisce l’invio della promozione', async (t) => {
  const b = bancoPromozioni(t), email = 'andrea@esempio.test';
  b.env.STRIPE_WEBHOOK_SECRET = 'webhook-simulato';
  b.utente(email);
  b.db.prepare('INSERT INTO abilitazioni (email, materia, creato) VALUES (?, ?, ?)').run(email, 'analisi-1', new Date(b.ora).toISOString());
  await b.apri(await b.conferma(email), 'POST');
  const bozza = await b.api('/promo-anteprima', { materia: 'analisi-2', percentuale: 20, emails: [email] });
  await b.api('/em-disattiva', { email });
  assert.equal((await b.api('/promo-invia', { token: bozza.token })).stato, 409);
  assert.equal(b.promozioni.length, 0);
});

test('la pausa dura tutta la giornata, a qualunque ora si sia fermato lo studente', async (t) => {
  const b = banco(t);
  b.env.STUDIO_MAX_GIORNO = '600'; b.env.EMAIL_MAX_GIORNO = '1000'; b.env.EMAIL_PAUSA_MS = '0';
  const mezzanotte = Date.parse('2026-11-09T00:00:00Z');
  for (let h = 0; h < 24; h++) b.utente(`h${h}@esempio.test`, mezzanotte + h * 3600000, mezzanotte + h * 3600000);
  b.avanza(mezzanotte + GIORNO - b.ora);
  const per = new Map();
  for (let d = 1; d <= 15; d++) for (let h = 0; h < 24; h++) {
    const prima = b.invii.length;
    await b.cron(h === 16); b.avanza(3600000);
    for (const m of b.invii.slice(prima)) per.set(m.to[0], [...(per.get(m.to[0]) || []), d]);
  }
  assert.equal(per.size, 24);
  // Chi si è fermato di sera non ha ancora 24 ore di assenza il giorno dopo: comincia dal secondo.
  for (const g of per.values()) assert.deepEqual(g.filter((d) => d > 1), [2, 4, 5, 6, 8, 9, 11, 12, 13, 15]);
});
