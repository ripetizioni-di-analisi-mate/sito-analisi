// Fattura automatica delle lezioni prenotate da /prenota, subito al pagamento (23/12/2026, scelta di Carmine).
// SQLite in memoria, Fatture in Cloud finto.
//   node --test strumenti/fattura-lezione.test.mjs
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'fattura-lezione-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * as A from ${JSON.stringify(join(root, 'worker/aula.mjs'))};\nexport * as P from ${JSON.stringify(join(root, 'worker/prenotazioni.mjs'))};\n`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { A, P } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const DAL = '2026-12-22T23:00:00.000Z';
const FATT = { nome: 'Mario', cognome: 'Rossi', cf: 'RSSMRA80A01F839W', indirizzo: 'Via Roma 1', cap: '81033', comune: 'Casal di Principe', provincia: 'CE', paese: 'IT' };

function banco({ rotto = false, env = {} } = {}) {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  P.creaTabellePrenotazioni(sql); P.creaTabellePrenotazioni(sql);
  const impostazioni = { fic_azienda: '7', fic_modello: JSON.stringify({ vat: 0, conto: 3, vat_kind: 'I', numeration: '', bollo: false }) };
  const aDO = async (_env, p, c = {}) => (p === '/aula-impostazione' ? { valore: impostazioni[c.chiave] }
    : JSON.parse(JSON.stringify(P.archivioPrenotazioni(o, p, c))));
  const chiamate = [], vero = globalThis.fetch, stato = { rotto };
  globalThis.fetch = async (u, init = {}) => {
    const url = new URL(String(u)), m = init.method || 'GET', corpo = init.body ? JSON.parse(init.body) : null;
    chiamate.push({ host: url.host, m, p: url.pathname, corpo });
    if (url.host !== 'api-v2.fattureincloud.it') return Response.json({ id: 'email' }); // Resend
    if (stato.rotto) return Response.json({ error: { message: 'servizio fermo' } }, { status: 503 });
    if (url.pathname === '/c/7/entities/clients' && m === 'GET') return Response.json({ data: [] });
    if (url.pathname === '/c/7/entities/clients' && m === 'POST') return Response.json({ data: { id: 501 } });
    if (url.pathname === '/c/7/issued_documents' && m === 'POST') return Response.json({ data: { id: 77 } });
    if (url.pathname === '/c/7/issued_documents/77/e_invoice/send') return Response.json({ data: {} });
    if (url.pathname === '/c/7/issued_documents/77/email' && m === 'GET') return Response.json({ data: { sender_emails_list: [{ id: 1 }], subject: 'Fattura', body: 'In allegato.' } });
    if (url.pathname === '/c/7/issued_documents/77/email' && m === 'POST') return Response.json({ data: {} });
    return Response.json({ error: 'inatteso ' + url.pathname }, { status: 500 });
  };
  const fic = () => chiamate.filter((c) => c.host === 'api-v2.fattureincloud.it');
  return { o, aDO, chiamate, fic, stato, fine: () => { globalThis.fetch = vero; },
    env: { FIC_TOKEN: 't', AULA_FIC_INVIO: '1', FATTURE_LEZIONI: '1', FATTURE_LEZIONI_DAL: DAL, ...env } };
}

async function prenota(b, id = 'l1', { paga = true, fatturazione = FATT } = {}) {
  const inizio = Date.parse('2027-01-14T14:00:00+01:00');
  const r = await b.aDO(null, '/pren-blocca', { id, inizio, fine: inizio + 3600000, materia: 'analisi-1', nome: 'Mario Rossi', email: 'mario@example.com',
    telefono: '3330000000', universita: '', note: '', fatturazione, rete: 'r', scadenza: Date.now() + 1800000 });
  assert.ok(r.ok, 'orario bloccato');
  if (!paga) return null;
  return (await b.aDO(null, '/pren-pagata', { id, pagamento: 'pi_1', importo: 40 })).lezione;
}

test('lezione pagata: fattura creata, inviata allo SdI e mandata allo studente', async () => {
  const b = banco();
  try {
    const l = await prenota(b);
    assert.ok(l.pagata_il, 'il momento del pagamento resta salvato');
    const r = await P.fatturaLezione(b.env, b.aDO, l);
    assert.deepEqual(r, { ok: true, stato: 'inviata e mandata al cliente' });
    const doc = b.fic().find((c) => c.m === 'POST' && c.p === '/c/7/issued_documents').corpo.data;
    assert.equal(doc.items_list[0].name, 'Lezione individuale di Analisi matematica 1');
    assert.equal(doc.items_list[0].gross_price, 40);
    assert.equal(doc.ei_data.payment_method, 'MP08', 'carta di pagamento');
    assert.equal(doc.entity.tax_code, FATT.cf);
    assert.equal(doc.entity.name, 'Mario Rossi');
    assert.equal(doc.date, new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date()), 'data del pagamento, ora italiana');
    assert.ok(b.fic().some((c) => c.p === '/c/7/issued_documents/77/e_invoice/send'));
    const salvata = b.o.riga("SELECT fattura, fattura_stato FROM lezioni WHERE id = 'l1'");
    assert.deepEqual({ ...salvata }, { fattura: '77', fattura_stato: 'inviata e mandata al cliente' });
  } finally { b.fine(); }
});

test('nessun doppione: la seconda chiamata e il controllo orario non rifanno la fattura', async () => {
  const b = banco();
  try {
    const l = await prenota(b);
    await P.fatturaLezione(b.env, b.aDO, l);
    const dopo = (await b.aDO(null, '/pren-leggi', { id: 'l1' })).lezione;
    assert.deepEqual(await P.fatturaLezione(b.env, b.aDO, dopo), { ok: false });
    assert.equal((await P.avvisiLezioni(b.env, b.aDO, null)).fatture, 0);
    assert.equal(b.fic().filter((c) => c.m === 'POST' && c.p === '/c/7/issued_documents').length, 1);
  } finally { b.fine(); }
});

test('due notifiche insieme dello stesso pagamento: una sola fattura', async () => {
  const b = banco();
  try {
    const l = await prenota(b);
    const esiti = await Promise.all([P.fatturaLezione(b.env, b.aDO, l), P.fatturaLezione(b.env, b.aDO, l)]);
    assert.equal(esiti.filter((e) => e.ok).length, 1);
    assert.equal(b.fic().filter((c) => c.m === 'POST' && c.p === '/c/7/issued_documents').length, 1);
  } finally { b.fine(); }
});

test('Fatture in Cloud fermo: errore salvato, avviso a Carmine una volta, poi il controllo orario la emette', async () => {
  const b = banco({ rotto: true, env: { RESEND_API_KEY: 'k', MITTENTE: 'account@example.com', EMAIL_AVVISI: 'docente@example.com' } });
  try {
    const l = await prenota(b);
    const r = await P.fatturaLezione(b.env, b.aDO, l);
    assert.equal(r.ok, false);
    assert.match(b.o.riga("SELECT fattura_stato FROM lezioni WHERE id = 'l1'").fattura_stato, /^errore: /);
    assert.equal(b.o.riga("SELECT fattura_tentativi AS n FROM lezioni WHERE id = 'l1'").n, 1);
    const avvisi = () => b.chiamate.filter((c) => c.host === 'api.resend.com' && /Fattura non emessa/.test(c.corpo?.subject || ''));
    assert.equal(avvisi().length, 1, 'al primo errore parte l’avviso');
    await P.fatturaLezione(b.env, b.aDO, (await b.aDO(null, '/pren-leggi', { id: 'l1' })).lezione);
    assert.equal(avvisi().length, 1, 'al secondo errore nessun altro avviso');
    b.stato.rotto = false;
    assert.equal((await P.avvisiLezioni(b.env, b.aDO, null)).fatture, 1);
    assert.equal(b.o.riga("SELECT fattura FROM lezioni WHERE id = 'l1'").fattura, '77');
  } finally { b.fine(); }
});

test('dopo 5 errori il sito non riprova da solo; «Riprova» riapre i tentativi', async () => {
  const b = banco({ rotto: true });
  try {
    await prenota(b);
    for (let i = 0; i < 7; i++) await P.avvisiLezioni(b.env, b.aDO, null);
    assert.equal(b.o.riga("SELECT fattura_tentativi AS n FROM lezioni WHERE id = 'l1'").n, 5);
    b.stato.rotto = false;
    assert.equal((await P.avvisiLezioni(b.env, b.aDO, null)).fatture, 0);
    const { lezione } = await b.aDO(null, '/pren-fattura-riapri', { id: 'l1' });
    assert.equal((await P.fatturaLezione(b.env, b.aDO, lezione)).ok, true);
  } finally { b.fine(); }
});

test('niente fattura: interruttore spento, lezione non pagata, disdetta, pagata prima della data di partenza', async () => {
  const b = banco();
  try {
    const l = await prenota(b);
    assert.deepEqual(await P.fatturaLezione({ ...b.env, FATTURE_LEZIONI: '0' }, b.aDO, l), { ok: false });
    assert.deepEqual(await P.fatturaLezione({ ...b.env, FATTURE_LEZIONI_DAL: '2099-01-01T00:00:00.000Z' }, b.aDO, l), { ok: false });
    await prenota(b, 'l2', { paga: false }).catch(() => null);
    b.o.sql.exec("UPDATE lezioni SET inizio = inizio + 86400000, fine = fine + 86400000 WHERE id = 'l1'");
    await prenota(b, 'l2', { paga: false });
    assert.deepEqual(await P.fatturaLezione(b.env, b.aDO, (await b.aDO(null, '/pren-leggi', { id: 'l2' })).lezione), { ok: false });
    await b.aDO(null, '/pren-disdici', { id: 'l1' });
    assert.deepEqual(await P.fatturaLezione(b.env, b.aDO, (await b.aDO(null, '/pren-leggi', { id: 'l1' })).lezione), { ok: false });
    assert.equal((await P.avvisiLezioni(b.env, b.aDO, null)).fatture, 0);
    assert.equal(b.fic().length, 0, 'Fatture in Cloud non viene mai chiamato');
  } finally { b.fine(); }
});

test('lezione pagata prima della modifica (senza pagata_il): vale il momento della prenotazione', async () => {
  const b = banco();
  try {
    await prenota(b);
    b.o.sql.exec("UPDATE lezioni SET pagata_il = NULL, creato = '2026-12-23T12:01:00.000Z' WHERE id = 'l1'");
    assert.equal((await P.avvisiLezioni(b.env, b.aDO, null)).fatture, 1);
    const doc = b.fic().find((c) => c.m === 'POST' && c.p === '/c/7/issued_documents').corpo.data;
    assert.equal(doc.date, '2026-12-23');
    b.o.sql.exec("UPDATE lezioni SET fattura = NULL, creato = '2026-12-20T12:00:00.000Z' WHERE id = 'l1'");
    assert.equal((await P.avvisiLezioni(b.env, b.aDO, null)).fatture, 0, 'le lezioni dei giorni prima restano fuori');
  } finally { b.fine(); }
});

// ----- percorso intero: notifica di Stripe e pagina riservata /admin/lezioni -----
const esa = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
async function notificaStripe(b, evento) {
  const testo = JSON.stringify(evento), t = Math.floor(Date.now() / 1000);
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode('whsec'), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const firma = esa(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(`${t}.${testo}`)));
  const req = new Request('https://sito.test/api/stripe/webhook', { method: 'POST', body: testo, headers: { 'stripe-signature': `t=${t},v1=${firma}` } });
  return P.gestisciPrenotazioni(req, { ...b.env, STRIPE_WEBHOOK_SECRET: 'whsec' }, undefined, '/api/stripe/webhook', aiuti(b));
}
const aiuti = (b) => ({ aDO: b.aDO, json: (d, s = 200) => Response.json(d, { status: s }), firmaToken: async () => 'gettone',
  leggiToken: async (_e, t) => (t === 'sessione-admin' ? { admin: true } : null), leggiCookie: (req, n) => (n === 'admin' ? req.headers.get('x-admin') : null) });
const admin = (b, percorso) => P.gestisciPrenotazioni(new Request('https://sito.test' + percorso, { headers: { 'x-admin': 'sessione-admin' } }),
  b.env, undefined, '/admin/lezioni', aiuti(b));

test('notifica di Stripe «pagata»: la fattura parte subito; la stessa notifica ripetuta non ne crea un’altra', async () => {
  const b = banco();
  try {
    await prenota(b, 'l1', { paga: false });
    const evento = { type: 'checkout.session.completed', data: { object: { payment_status: 'paid', client_reference_id: 'l1', payment_intent: 'pi_9', amount_total: 4000 } } };
    assert.equal((await notificaStripe(b, evento)).status, 200);
    const l = b.o.riga("SELECT stato, importo, fattura, fattura_stato FROM lezioni WHERE id = 'l1'");
    assert.deepEqual({ ...l }, { stato: 'pagata', importo: 40, fattura: '77', fattura_stato: 'inviata e mandata al cliente' });
    assert.equal((await notificaStripe(b, evento)).status, 200);
    assert.equal(b.fic().filter((c) => c.m === 'POST' && c.p === '/c/7/issued_documents').length, 1);
  } finally { b.fine(); }
});

test('pagina Lezioni: esito della fattura e «Riprova» dopo un errore', async () => {
  const b = banco({ rotto: true });
  try {
    const l = await prenota(b);
    await P.fatturaLezione(b.env, b.aDO, l);
    let html = await (await admin(b, '/admin/lezioni')).text();
    assert.match(html, /Fattura non emessa/);
    assert.match(html, /href="\/admin\/lezioni\?fattura=l1"/);
    b.stato.rotto = false;
    const r = await admin(b, '/admin/lezioni?fattura=l1');
    assert.equal(r.status, 303);
    assert.equal(r.headers.get('location'), 'https://sito.test/admin/lezioni');
    html = await (await admin(b, '/admin/lezioni')).text();
    assert.match(html, /Fattura inviata e mandata al cliente/);
    assert.doesNotMatch(html, /Riprova/);
    const senza = await P.gestisciPrenotazioni(new Request('https://sito.test/admin/lezioni?fattura=l1'), b.env, undefined, '/admin/lezioni', aiuti(b));
    assert.equal(senza.status, 302, 'senza sessione amministrativa si torna all’accesso');
  } finally { b.fine(); }
});
