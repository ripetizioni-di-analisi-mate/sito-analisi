// Innovazione (worker/innovazione.mjs): regole del giro, decisioni, conversazioni, confronto fra agenti, accesso, scambio con Drive.
// SQLite in memoria, Claude e Google finti. Prova il modulo da solo, senza il resto del Worker.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'innovazione-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * from ${JSON.stringify(join(root, 'worker/innovazione.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { creaTabelleInnovazione, archivioInnovazione, gestisciInnovazione, sincronizzaInnovazione, confronto } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const origine = 'https://ripetizionidianalisi.com';
function banco(t, risposte = []) {
  const db = new DatabaseSync(':memory:'); t.after(() => db.close());
  const o = {
    sql: { exec(q, ...p) {
      if (!p.length && !/^\s*SELECT/i.test(q)) { db.exec(q); return []; }
      const s = db.prepare(q); return s.columns().length ? s.all(...p) : (s.run(...p), []);
    } },
    righe(q, ...p) { return [...this.sql.exec(q, ...p)].map((r) => ({ ...r })); },
    riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; },
  };
  creaTabelleInnovazione(o.sql);
  db.exec(`CREATE TABLE visitatori (giorno TEXT, h TEXT); CREATE TABLE pagine (giorno TEXT, sezione TEXT, n INTEGER); CREATE TABLE ingressi (giorno TEXT, fonte TEXT, n INTEGER);
    CREATE TABLE utenti (email TEXT, nome TEXT, creato TEXT); CREATE TABLE acquisti (email TEXT, materia TEXT, importo REAL, creato TEXT); CREATE TABLE eventi (giorno TEXT, evento TEXT, materia TEXT, n INTEGER)`);
  const spesa = [];
  const aDO = async (_, p, c = {}) => {
    if (p === '/sg-ia-spesa') return { giorno: spesa, mese: spesa };
    if (p === '/sg-ia-conta') { spesa.push(c); return { ok: true }; }
    return JSON.parse(JSON.stringify(archivioInnovazione(o, p, c)));
  };
  const chieste = [];
  const fetchFn = async (u, init) => {
    assert.match(String(u), /^https:\/\/api\.anthropic\.com\//);
    chieste.push(JSON.parse(init.body)); const r = risposte.shift();
    return r === undefined ? new Response('{}', { status: 500 }) : Response.json({ content: [{ type: 'text', text: r }], usage: { input_tokens: 1000, output_tokens: 100 } });
  };
  const env = { ANTHROPIC_API_KEY: 'finta' };
  const inn = async (azione, corpo = {}, { da = origine, admin = true } = {}) => {
    const attese = [];
    const r = await gestisciInnovazione(new Request(origine + '/admin/innovazione?azione=' + azione, { method: 'POST', headers: { 'content-type': 'application/json', origin: da }, body: JSON.stringify(corpo) }), env,
      { waitUntil: (x) => attese.push(x) }, { aDO, fetchFn, leggiCookie: () => (admin ? 'x' : null), leggiToken: async () => ({ admin: true }) });
    await Promise.all(attese);
    return { stato: r.status, ...(await r.json()) };
  };
  return { db, env, aDO: (p, c) => aDO(env, p, c), grezzo: aDO, inn, chieste, fetchFn, spesa };
}
const idea = (id, altro = {}) => ({ id, agente: 'Sofia', titolo: 'Idea ' + id, testo: 't', prova: 'p', conti: 'c', obiezione: 'o', verifica: 'v', stato: 'decidere', ...altro });

test('un giro: senza prova non passa, al massimo tre decisioni, lo stesso file una volta sola', async (t) => {
  const b = banco(t);
  const giro = { sintesi: 's', proposte: [idea('a'), idea('b'), idea('senza', { prova: '' }), idea('c'), idea('d'), idea('x', { agente: 'Nessuno' }), idea('furba', { stato: 'approvata' })],
    scambi: [{ da: 'Sofia', a: 'Bruno', testo: 'Ti convince?', proposta: 'a' }, { da: 'Sofia', a: 'Sofia', testo: 'no' }, { da: 'Carmine', a: 'Ada', testo: 'falso' }] };
  assert.deepEqual(await b.aDO('/inn-giro', { file: 'f1', giro }), { nuove: 5, scartate: 1, rimandate: 1, aggiornate: 0, scambi: 1 });
  assert.equal((await b.aDO('/inn-giro', { file: 'f1', giro })).giaLetto, true);
  const d = await b.aDO('/inn-elenco');
  assert.deepEqual(Object.fromEntries(d.proposte.map((p) => [p.id, p.stato])), { a: 'decidere', b: 'decidere', c: 'decidere', d: 'coda', senza: 'scartata', furba: 'coda' });
  assert.match(d.proposte.find((p) => p.id === 'senza').motivo, /prova/);
});

test('decide solo Carmine: gli agenti non approvano e un no non si ripropone', async (t) => {
  const b = banco(t);
  await b.aDO('/inn-giro', { file: 'f1', giro: { proposte: [idea('a', { scelte: [{ nome: 'Uno', consigliata: true }, { nome: 'Due' }] }), idea('b')] } });
  await b.aDO('/inn-giro', { file: 'f2', giro: { aggiorna: [{ id: 'a', stato: 'approvata' }, { id: 'b', stato: 'online' }] } });
  assert.equal((await b.aDO('/inn-conta')).decidere, 2);
  assert.equal((await b.inn('decidi', { id: 'a', esito: 'si' })).stato, 409, 'serve l’alternativa');
  assert.equal((await b.inn('decidi', { id: 'a', esito: 'si', scelta: 'Due' })).decidere, 1);
  assert.equal((await b.inn('decidi', { id: 'b', esito: 'no' })).decidere, 0);
  await b.aDO('/inn-giro', { file: 'f3', giro: { proposte: [idea('b')], aggiorna: [{ id: 'b', stato: 'decidere' }, { id: 'a', stato: 'online', messaggio: 'È online.' }] } });
  const d = await b.inn('elenco');
  assert.deepEqual(d.proposte.map((p) => [p.id, p.stato, p.scelta]).sort(), [['a', 'online', 'Due'], ['b', 'no', null]]);
  assert.equal(d.messaggi[0].chi, 'Sofia');
  assert.equal((await b.inn('decidi', { id: 'a', esito: 'riapri' })).stato, 409);
  assert.equal((await b.inn('decidi', { id: 'b', esito: 'riapri' })).decidere, 1);
});

test('Carmine scrive e l’agente risponde; se Claude non risponde il messaggio resta', async (t) => {
  const b = banco(t, ['Hai ragione, al telefono lascio solo la lente.']);
  await b.aDO('/inn-giro', { file: 'f1', giro: { proposte: [idea('a')] } });
  const r = await b.inn('scrivi', { id: 'a', testo: 'Al telefono toglie spazio' });
  assert.equal(r.risposta, 'Hai ragione, al telefono lascio solo la lente.'); assert.equal(r.agente, 'Sofia');
  assert.match(b.chieste[0].messages[0].content, /Carmine: Al telefono toglie spazio/);
  const s = await b.inn('scrivi', { id: 'a', testo: 'E al computer?' });
  assert.equal(s.ok, true); assert.equal(s.risposta, null);
  const d = await b.inn('elenco');
  assert.deepEqual(d.messaggi.map((m) => m.chi), ['Carmine', 'Sofia', 'Carmine']);
  assert.equal(d.proposte[0].stato, 'decidere', 'scrivere non decide');
  assert.equal((await b.inn('scrivi', { id: 'a', testo: '  ' })).stato, 400);
});

test('confronto: domanda, consiglio, conclusione; una domanda senza risposta non si salva', async (t) => {
  const b = banco(t, ['Che ne pensi?', 'Prima conta le ricerche.', 'Va bene, chiedo il dato.', 'Domanda']);
  await b.aDO('/inn-giro', { file: 'f1', giro: { proposte: [idea('a', { stato: 'coda' })] } });
  assert.deepEqual(await confronto(b.env, b.grezzo, b.fetchFn), { scambi: 3, idea: 'a' });
  assert.deepEqual((await b.aDO('/inn-elenco')).scambi.map((s) => s.da + '>' + s.a), ['Sofia>Elena', 'Elena>Sofia', 'Sofia>Elena']);
  assert.match(b.chieste[1].messages[0].content, /Sofia a Elena: Che ne pensi\?/);
  assert.deepEqual(await confronto(b.env, b.grezzo, b.fetchFn), { scambi: 0 });
  assert.match(b.chieste[3].system[0].text, /Scrivi a Nina/, 'ogni volta un collega diverso');
});

test('tetto di spesa, accesso riservato, numeri senza dati personali', async (t) => {
  const b = banco(t, ['x']);
  await b.aDO('/inn-giro', { file: 'f1', giro: { proposte: [idea('a')] } });
  for (const azione of ['elenco', 'conta', 'decidi', 'scrivi']) assert.equal((await b.inn(azione, { id: 'a', esito: 'si', testo: 'x' }, { admin: false })).stato, 401);
  assert.equal((await b.inn('elenco', {}, { da: 'https://altro.invalid' })).stato, 403);
  b.spesa.push({ modello: 'inn:claude-opus-5-6', tin: 600000, tout: 0 });
  assert.equal((await b.inn('scrivi', { id: 'a', testo: 'ciao' })).risposta, null); assert.equal(b.chieste.length, 0);
  b.db.exec("INSERT INTO utenti VALUES ('studente-uno', 'Studente Uno', datetime('now')); INSERT INTO acquisti VALUES ('studente-uno', 'analisi-1', 49, datetime('now'))");
  const s = await b.aDO('/inn-stato');
  assert.equal(s.numeri.iscritti.ultimi30, 1);
  assert.deepEqual(s.numeri.acquisti.ultimi30, [{ materia: 'analisi-1', n: 1, euro: 49 }]);
  assert.equal(s.numeri.visitatori.precedenti30, 0);
  assert.doesNotMatch(JSON.stringify(s), /studente-uno|Studente Uno/);
});

test('senza Google collegato la sezione non si ferma', async (t) => {
  const b = banco(t);
  const r = await sincronizzaInnovazione(b.env, async (e, p, c) => (p.startsWith('/inn-') ? b.grezzo(e, p, c) : {}));
  assert.deepEqual(r, { collegato: false });
});
