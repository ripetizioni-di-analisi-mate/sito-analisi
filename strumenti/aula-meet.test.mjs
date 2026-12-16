// Aula: lezioni contate solo con 30 minuti passati insieme su Google Meet (worker/aula-meet.mjs).
// SQLite in memoria e Google Meet finto.
//   node --test strumenti/aula-meet.test.mjs
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'aula-meet-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * as A from ${JSON.stringify(join(root, 'worker/aula.mjs'))};\nexport * as M from ${JSON.stringify(join(root, 'worker/aula-meet.mjs'))};\nexport * as P from ${JSON.stringify(join(root, 'worker/aula-pannello.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { A, M, P } = await import(pathToFileURL(bundle));
const fetchVero = globalThis.fetch;
after(() => { globalThis.fetch = fetchVero; rmSync(temp, { recursive: true, force: true }); });

const T = (hm) => `2026-12-16T${hm}:00Z`;

test('tempo insieme: solo i minuti con almeno due persone collegate', () => {
  assert.equal(M.tempoInsieme([[{ inizio: T('10:00'), fine: T('11:00') }], [{ inizio: T('10:30'), fine: T('12:00') }]]) / 60e3, 30);
  // una persona sola per un'ora: zero
  assert.equal(M.tempoInsieme([[{ inizio: T('10:00'), fine: T('11:00') }]]), 0);
  // la stessa persona con due finestre sovrapposte conta una volta
  assert.equal(M.tempoInsieme([[{ inizio: T('10:00'), fine: T('11:00') }, { inizio: T('10:10'), fine: T('10:50') }]]), 0);
  // uscita e rientro: si sommano i tratti insieme
  assert.equal(M.tempoInsieme([[{ inizio: T('10:00'), fine: T('10:20') }, { inizio: T('10:40'), fine: T('11:00') }], [{ inizio: T('10:00'), fine: T('11:00') }]]) / 60e3, 40);
  // ancora collegati: fino ad adesso
  assert.equal(M.tempoInsieme([[{ inizio: T('10:00'), fine: null }], [{ inizio: T('10:05'), fine: null }]], Date.parse(T('10:45'))) / 60e3, 40);
  assert.equal(M.codiceStanza('https://meet.google.com/abc-defg-hij'), 'abc-defg-hij');
  assert.equal(M.codiceStanza('ciao'), null);
});

test('lezione in verifica: breve non contata, rientro, 30 minuti contata, Contala', async () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const co = call('/aula-crea-corso', { id: 'i1', tipo: 'individuale', nome: 'Marco', materia: 'Analisi 1', prezzo: 40, ogni: 1, meet: 'https://meet.google.com/abc-defg-hij' });
  const s = call('/aula-iscrivi', { codice: co.corso.invito, email: 'm@x.it', nome: 'Marco', cognome: 'Bianchi', telefono: '333', fatturazione: {}, oggi: '2026-12-01' }).studente;

  // senza permesso di Meet la lezione conta subito, come prima
  call('/aula-entra', { corso: 'i1', chi: s, oggi: '2026-12-15' });
  assert.equal(o.riga("SELECT verifica FROM aula_lezioni WHERE giorno = '2026-12-15'").verifica, null);

  // con il permesso nasce in verifica
  call('/aula-entra', { corso: 'i1', chi: s, oggi: '2026-12-16', verifica: true });
  const l = o.riga("SELECT * FROM aula_lezioni WHERE giorno = '2026-12-16'");
  assert.equal(l.verifica, 'attesa');
  o.sql.exec('UPDATE aula_lezioni SET inizio = ? WHERE id = ?', T('10:00'), l.id);

  const imp = new Map([['google_refresh', 'R'], ['google_meet', '1']]);
  let sessioni = [];
  const aDO = async (env, path, c = {}) => {
    if (path === '/pren-impostazione') return { valore: imp.get(c.chiave) ?? null };
    return JSON.parse(JSON.stringify(A.archivioAula(o, path, { ...c, oggi: '2026-12-16' })));
  };
  globalThis.fetch = async (u) => {
    const url = String(u);
    const risp = (d) => new Response(JSON.stringify(d), { status: 200, headers: { 'content-type': 'application/json' } });
    if (url.includes('oauth2.googleapis.com/token')) return risp({ access_token: 'T', expires_in: 3600 });
    if (url.includes('/conferenceRecords?')) {
      assert.match(decodeURIComponent(url), /space\.meeting_code = "abc-defg-hij"/);
      return risp({ conferenceRecords: [{ name: 'conferenceRecords/c1', startTime: T('10:00'), endTime: sessioni.fine }] });
    }
    if (url.endsWith('/participants?pageSize=100')) return risp({ participants: sessioni.persone.map((_, k) => ({ name: 'conferenceRecords/c1/participants/p' + k })) });
    const m = url.match(/participants\/p(\d+)\/participantSessions/);
    if (m) return risp({ participantSessions: sessioni.persone[Number(m[1])] });
    throw new Error('richiesta inattesa ' + url);
  };
  const env = { GOOGLE_CLIENT_ID: 'x', GOOGLE_CLIENT_SECRET: 'y' };

  // 5 minuti insieme, chiamata chiusa da più di 20 minuti: non contata (lezione annullata, non si paga)
  sessioni = { fine: T('10:05'), persone: [[{ startTime: T('10:00'), endTime: T('10:05') }], [{ startTime: T('10:00'), endTime: T('10:05') }]] };
  let e = await M.verificaLezioniMeet(env, aDO, Date.parse(T('10:40')));
  assert.equal(e.brevi, 1);
  let r = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', l.id);
  assert.equal(r.verifica, 'breve'); assert.equal(r.annullata, 1); assert.equal(r.durata, 5);
  const q = call('/aula-quadro', { oggi: '2026-12-16' });
  assert.equal(q.righe[0].fatte, 1, 'la lezione breve non si conta');

  // si rientra lo stesso giorno: la lezione torna in verifica e somma tutto il giorno
  call('/aula-entra', { corso: 'i1', chi: 'docente', oggi: '2026-12-16', verifica: true });
  r = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', l.id);
  assert.equal(r.verifica, 'attesa'); assert.equal(r.annullata, 0);
  sessioni = { fine: undefined, persone: [[{ startTime: T('10:00'), endTime: T('10:05') }, { startTime: T('11:00') }], [{ startTime: T('10:00'), endTime: T('10:05') }, { startTime: T('11:02') }]] };
  e = await M.verificaLezioniMeet(env, aDO, Date.parse(T('11:20')));
  assert.equal(e.contate, 0, 'ancora in corso e sotto i 30 minuti: si aspetta');
  assert.equal(o.riga('SELECT verifica, durata FROM aula_lezioni WHERE id = ?', l.id).durata, 23);
  e = await M.verificaLezioniMeet(env, aDO, Date.parse(T('11:40')));
  assert.equal(e.contate, 1);
  r = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', l.id);
  assert.equal(r.verifica, 'ok'); assert.equal(r.durata, 43); assert.equal(r.annullata, 0);

  // «Contala» dal pannello
  o.sql.exec("UPDATE aula_lezioni SET verifica = 'breve', annullata = 1 WHERE id = ?", l.id);
  call('/aula-lezione-verifica', { id: l.id, verifica: 'manuale' });
  r = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', l.id);
  assert.equal(r.annullata, 0); assert.equal(r.verifica, 'manuale');

  // senza permesso di Meet il giro non chiama Google
  imp.delete('google_meet');
  o.sql.exec("UPDATE aula_lezioni SET verifica = 'attesa' WHERE id = ?", l.id);
  globalThis.fetch = async () => { throw new Error('nessuna chiamata attesa'); };
  e = await M.verificaLezioniMeet(env, aDO, Date.parse(T('12:00')));
  assert.equal(e.meet, false);
});

test('doppio clic su «Crea»: il corso appena creato si ritrova', () => {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) ? st.all(...p) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  A.archivioAula(o, '/aula-crea-corso', { id: 'x', tipo: 'individuale', nome: 'Maria Teresa', prezzo: 40, ogni: 1, meet: 'https://meet.google.com/aaa-bbbb-ccc', meetEvento: 'ev1' });
  assert.equal(A.archivioAula(o, '/aula-corso-recente', { tipo: 'individuale', nome: 'Maria Teresa' }).corso.id, 'x');
  assert.equal(A.archivioAula(o, '/aula-corso-recente', { tipo: 'gruppo', nome: 'Maria Teresa' }).corso, null);
  // eliminando il corso si porta via la sua stanza
  assert.equal(A.archivioAula(o, '/aula-elimina', { tipo: 'corso', id: 'x', prova: true }).evento, 'ev1');
  // la pagina del pannello si costruisce
  assert.match(P.paginaPannello(), /Cerca in tutta l’Aula/);
});
