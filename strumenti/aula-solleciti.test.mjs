// Solleciti di pagamento dell'Aula: node --test strumenti/aula-solleciti.test.mjs
// SQLite in memoria e Resend finto: nessuna email vera.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'aula-soll-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export { creaTabelleAula, archivioAula } from ${JSON.stringify(join(root, 'worker/aula.mjs'))};\nexport * from ${JSON.stringify(join(root, 'worker/aula-solleciti.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { creaTabelleAula, archivioAula, SOL, emailSollecito, azioneSollecito } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const g = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
function archivio() {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) {
    if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q), v = p.map((x) => (x === undefined ? null : x));
    return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...v) : (st.run(...v), []);
  } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  creaTabelleAula(sql);
  sql.exec('CREATE TABLE utenti (email TEXT PRIMARY KEY)');
  const call = (p, c = {}) => JSON.parse(JSON.stringify(archivioAula(o, p, c)));
  call('/aula-crea-corso', { id: 'ind', tipo: 'individuale', nome: 'Anna Prova', materia: 'Analisi 1', prezzo: 40, ogni: 1, meet: '' });
  call('/aula-crea-corso', { id: 'gru', tipo: 'gruppo', nome: 'Gruppo 30', materia: 'Analisi 1', prezzo: 15, ogni: 5, meet: '' });
  const inv = (id) => o.riga('SELECT invito FROM aula_corsi WHERE id = ?', id).invito;
  const iscrivi = (id, nome, email) => call('/aula-iscrivi', { codice: inv(id), email, nome, cognome: 'Prova', telefono: '3330000000', fatturazione: {}, oggi: g(-30) }).studente;
  const anna = iscrivi('ind', 'Anna', 'anna@esempio.it');
  iscrivi('gru', 'Anna', 'anna@esempio.it');
  const luca = iscrivi('gru', 'Luca', 'luca@esempio.it');
  sql.exec("INSERT INTO utenti (email) VALUES ('anna@esempio.it'), ('luca@esempio.it')");
  call('/aula-lezione-aggiungi', { corso: 'ind', giorno: g(-5), ore: 2 });
  call('/aula-lezione-aggiungi', { corso: 'gru', giorno: g(-4), ore: 1 });
  return { o, call, anna, luca, aDO: async (_e, p, c) => call(p, c) };
}
async function conResend(risposta, f) {
  const vero = globalThis.fetch, inviate = [];
  globalThis.fetch = async (url, x) => {
    if (!String(url).includes('api.resend.com')) throw new Error('richiesta imprevista: ' + url);
    inviate.push({ chiave: x.headers['Idempotency-Key'], ...JSON.parse(x.body) });
    return risposta(inviate.length);
  };
  try { await f(inviate); } finally { globalThis.fetch = vero; }
}
const ok = () => new Response('{"id":"x"}', { headers: { 'content-type': 'application/json' } });
const env = { RESEND_API_KEY: 'finta' };

test('una voce per studente, con il totale dei suoi corsi', () => {
  const a = archivio(), q = a.call('/aula-quadro');
  const v = SOL.voci(q.righe, q.corsi, 'https://sito').find((x) => x.studente === a.anna);
  assert.equal(v.importo, 95);
  const t = SOL.riempi(SOL.TESTO, v);
  assert.match(t, /^Ciao Anna, ti scrivo per le lezioni .*individuali di Analisi 1/);
  assert.match(t, /del Gruppo 30/);
  assert.match(t, /95.€, per 3 ore di lezione\./);
  assert.match(t, /https:\/\/sito\/account/);
  assert.doesNotMatch(t, /[{}]/);
});

test('chi non ha l’account riceve il suo link personale', () => {
  const a = archivio();
  a.o.sql.exec("DELETE FROM utenti WHERE email = 'luca@esempio.it'");
  a.o.sql.exec("UPDATE aula_studenti SET invito = 'PERS' WHERE id = ?", a.luca);
  const q = a.call('/aula-quadro');
  assert.match(SOL.voci(q.righe, q.corsi, 'https://sito').find((x) => x.studente === a.luca).link, /^https:\/\/sito\/aula\/invito\/\w+\?p=PERS$/);
});

test('testo: segnaposto sconosciuto rifiutato; email senza link scritto né firma doppia, risposte a Carmine', () => {
  assert.equal(SOL.controlla(SOL.TESTO), '');
  assert.match(SOL.controlla('Ciao {cognome}, devi saldare'), /\{cognome\}/);
  const v = { nome: 'Anna', lezioni: 'individuali', importo: 40, testoOre: '1 ora di lezione', link: 'https://sito/account' };
  const m = emailSollecito(SOL.riempi(SOL.TESTO, v), v.link);
  assert.match(m.text, /dalla tua area sul sito\.\n/);
  assert.match(m.text, /Grazie\.\n/);
  assert.equal(m.text.match(/Carmine/g).length, 1);
  assert.equal(m.text.split(v.link).length, 2);
  assert.match(m.reply_to, /carmine@ripetizionidianalisi\.com/);
});

test('email: parte a chi deve saldare, si segna, salta chi ha pagato nel frattempo', async () => {
  const a = archivio();
  a.call('/aula-paga', { corso: 'gru', studente: a.luca, importo: 15, data: g(0), fonte: 'manuale' });
  await conResend(ok, async (inviate) => {
    const r = await azioneSollecito(env, a.aDO, { canale: 'email', testo: SOL.TESTO, richiesta: 'richiesta-1', collettivo: true,
      voci: [{ studente: a.anna, corsi: ['ind', 'gru'] }, { studente: a.luca, corsi: ['gru'] }] }, 'https://sito');
    assert.deepEqual(r.esiti.map((x) => x.esito), ['ok', 'saldato']);
    assert.equal(inviate.length, 1);
    assert.deepEqual(inviate[0].to, ['anna@esempio.it']);
    assert.match(inviate[0].text, /95.€/);
    // solo le lezioni individuali: l'importo è quello del corso scelto; stessa richiesta = stessa chiave
    await azioneSollecito(env, a.aDO, { canale: 'email', testo: SOL.TESTO, richiesta: 'richiesta-2', voci: [{ studente: a.anna, corsi: ['ind'] }] }, 'https://sito');
    assert.match(inviate[1].text, /80.€/);
    assert.notEqual(inviate[0].chiave, inviate[1].chiave);
  });
  const s = a.call('/aula-quadro').solleciti;
  assert.equal(s.ultimi[a.anna].canale, 'email');
  assert.equal(s.ultimi[a.luca], undefined);
  assert.equal(a.o.righe('SELECT * FROM aula_solleciti').length, 2);
});

test('email non partita: non si segna; WhatsApp: si segna senza inviare email; il testo cambiato si ricorda', async () => {
  const a = archivio();
  await conResend(() => new Response('{}', { status: 500 }), async (inviate) => {
    const voci = [{ studente: a.anna, corsi: ['ind'] }];
    const r = await azioneSollecito(env, a.aDO, { canale: 'email', testo: SOL.TESTO, richiesta: 'richiesta-3', voci }, 'https://sito');
    assert.equal(r.esiti[0].esito, 'errore');
    assert.deepEqual(a.call('/aula-quadro').solleciti.ultimi, {});
    const mio = 'Ciao {nome}, il saldo è di {importo}. Carmine';
    const w = await azioneSollecito(env, a.aDO, { canale: 'whatsapp', testo: mio, richiesta: 'richiesta-4', collettivo: true, voci }, 'https://sito');
    assert.equal(w.esiti[0].esito, 'ok');
    assert.equal(inviate.length, 1);
    const s = a.call('/aula-quadro').solleciti;
    assert.equal(s.ultimi[a.anna].canale, 'whatsapp');
    assert.equal(s.testo, mio);
  });
  a.call('/aula-elimina', { tipo: 'studente', id: a.anna });
  assert.equal(a.o.righe('SELECT * FROM aula_solleciti').length, 0);
});

test('una lezione precedente di 2 ore costa 24 € (12 € per ogni ora) e apre solo quando è pagata per intero', () => {
  const a = archivio(), { call, luca } = a;
  call('/aula-lezione-aggiungi', { corso: 'gru', giorno: g(-10), ore: 2 }); // prima lezione del gruppo: numeri 1+2
  assert.equal(call('/aula-oscura', { corso: 'gru', studente: luca, n: 2 }).ok, true);
  const st = () => call('/aula-studente', { id: luca }).iscrizioni.find((i) => i.corso.id === 'gru');
  assert.deepEqual(st().precedenti.map((l) => [l.n, l.ore]), [['1+2', 2]]);
  call('/aula-sblocca', { corso: 'gru', studente: luca, tutte: true });
  assert.equal(st().quadro.arretrate.daPagare, 24);
  assert.equal(st().quadro.arretrate.oreAttesa, 2);
  const q = call('/aula-quadro'), v = SOL.voci(q.righe, q.corsi, 'https://sito').find((x) => x.studente === luca);
  assert.equal(v.importo, 39);
  assert.equal(v.testoOre, '1 ora di lezione e 2 ore di lezioni precedenti');
  call('/aula-paga', { corso: 'gru', studente: luca, importo: 12, data: g(0), fonte: 'manuale' });
  assert.equal(st().quadro.arretrate.n, 0, 'con 12 € resta chiusa');
  call('/aula-paga', { corso: 'gru', studente: luca, importo: 12, data: g(0), fonte: 'manuale' });
  assert.equal(st().quadro.arretrate.n, 1);
});
