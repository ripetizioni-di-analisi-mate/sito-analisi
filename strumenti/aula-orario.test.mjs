// Aula: orario prenotabile dagli studenti individuali (worker/aula-orario.mjs) e incrocio con le lezioni a pagamento.
// SQLite in memoria, nessuna chiamata a Google.
//   node --test strumenti/aula-orario.test.mjs
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'orario-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * as A from ${JSON.stringify(join(root, 'worker/aula.mjs'))};\nexport * as P from ${JSON.stringify(join(root, 'worker/prenotazioni.mjs'))};\nexport * as O from ${JSON.stringify(join(root, 'worker/aula-orario.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { A, P, O } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

function archivio() {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) || /RETURNING/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql); A.creaTabelleAula(sql);
  P.creaTabellePrenotazioni(sql);
  const aula = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  const pren = (path, c = {}) => JSON.parse(JSON.stringify(P.archivioPrenotazioni(o, path, c)));
  return { o, aula, pren };
}
// mercoledì 13 gennaio 2027, ore 10 italiane: l'orario base (lun-sab 9-13 e 14-19) offre le 9, 10, 11, 12, 14, 15, 16, 17, 18
const ADESSO = O.istanteDa('2027-01-13T10') + 5 * 60000;
function conStudente(t, nome = 'giulia') {
  const c = t.aula('/aula-crea-corso', { id: 'c-' + nome, tipo: 'individuale', nome, materia: 'Analisi 1', prezzo: 40, ogni: 1, meet: 'https://meet.google.com/aaa-bbbb-ccc' });
  return t.aula('/aula-iscrivi', { codice: c.corso.invito, email: nome + '@x.it', nome, cognome: 'Rossi', telefono: '3331112222', fatturazione: {}, oggi: '2027-01-04' }).studente;
}

test('orario base, ore tolte e riaperte, ore in più', () => {
  const t = archivio(), q = () => t.aula('/aula-orario-quadro', { adesso: ADESSO });
  assert.equal(q().aperto, 'tutti', 'aperto a tutti gli studenti con un corso individuale');
  assert.deepEqual(q().base[3], [9, 10, 11, 12, 14, 15, 16, 17, 18]);
  assert.deepEqual(q().base[0], []);
  assert.equal(q().adesso, '2027-01-13T10');
  // un'ora passata non si tocca
  assert.ok(t.aula('/aula-orario-slot', { k: '2027-01-13T09', stato: 'chiuso', adesso: ADESSO }).errore);
  t.aula('/aula-orario-slot', { k: '2027-01-14T15', stato: 'chiuso', adesso: ADESSO });
  assert.deepEqual(q().chiuse, ['2027-01-14T15']);
  t.aula('/aula-orario-slot', { k: '2027-01-14T15', stato: '', adesso: ADESSO });
  assert.deepEqual(q().chiuse, []);
  // le 19 sono fuori dall'orario base: si aprono solo per quel giorno e si richiudono senza lasciare segni
  t.aula('/aula-orario-slot', { k: '2027-01-14T19', stato: 'aperto', adesso: ADESSO });
  assert.deepEqual(q().aperte, ['2027-01-14T19']);
  t.aula('/aula-orario-slot', { k: '2027-01-14T19', stato: 'chiuso', adesso: ADESSO });
  assert.deepEqual([q().aperte, q().chiuse], [[], []]);
  // «Chiudi il giorno»: le ore dell'orario base e quelle vendute dal sito (venerdì: 9-12 e 14-18), poi «Riapri»
  t.aula('/aula-orario-giorno', { g: '2027-01-15', chiudi: true, adesso: ADESSO });
  assert.deepEqual(q().chiuse.map((k) => +k.slice(11)), [9, 10, 11, 12, 14, 15, 16, 17, 18]);
  t.aula('/aula-orario-giorno', { g: '2027-01-15', chiudi: false, adesso: ADESSO });
  assert.deepEqual(q().chiuse, []);
  // orario base e regole
  t.aula('/aula-orario-base', { base: { 1: [15, 16, 99, 'x'], 6: [] }, aperto: 'tutti', regole: { settimane: 2, preavviso: 0, disdetta: 0 } });
  assert.deepEqual([q().base[1], q().base[2], q().aperto, q().regole.settimane], [[15, 16], [], 'tutti', 2]);
});

test('chi può prenotare, ore libere, prenotazione, disdetta', () => {
  const t = archivio(), giulia = conStudente(t), marco = conStudente(t, 'marco');
  const liberi = (c) => t.aula('/aula-orario-liberi', { adesso: ADESSO, ...c });
  // un account senza corso individuale non vede il riquadro, nemmeno con l'orario aperto a tutti
  assert.equal(liberi({ studente: null, email: 'ospite@x.it' }).attivo, false);
  assert.equal(liberi({ studente: giulia, email: 'giulia@x.it' }).attivo, true, 'lo studente con un corso individuale prenota');
  // in prova: lo studente no, l'account GM sì
  t.aula('/aula-orario-base', { base: O.ORARIO.base, aperto: 'gm', regole: O.ORARIO.regole });
  assert.equal(liberi({ studente: giulia, email: 'giulia@x.it' }).attivo, false);
  assert.equal(t.aula('/aula-orario-prenota', { studente: giulia, email: 'giulia@x.it', k: '2027-01-14T15', adesso: ADESSO }).motivo, 'accesso');
  const gm = liberi({ studente: null, email: 'gm@x.it', gm: true });
  assert.equal(gm.attivo, true);
  assert.equal(gm.liberi[0], '2027-01-13T11', 'oggi restano le ore non ancora cominciate (nessun preavviso)');
  assert.ok(!gm.liberi.some((k) => k.startsWith('2027-01-17')), 'la domenica non è nell’orario base');
  assert.deepEqual(gm.ore, [9, 10, 11, 12, 14, 15, 16, 17, 18], 'le righe della tabella dello studente sono le ore dell’orario');
  assert.deepEqual([...gm.giorni].sort(), [1, 2, 3, 4, 5, 6], 'le colonne sono i giorni con almeno un’ora');
  // prova di un account GM senza corsi: occupa l'ora, non conta lezioni
  const prova = t.aula('/aula-orario-prenota', { studente: null, email: 'gm@x.it', nome: 'Carmine', gm: true, k: '2027-01-13T11', adesso: ADESSO });
  assert.equal(prova.ok, true);
  assert.equal(prova.corso, null);
  // aperto a tutti gli studenti con un corso individuale
  t.aula('/aula-orario-base', { base: O.ORARIO.base, aperto: 'tutti', regole: O.ORARIO.regole });
  assert.equal(liberi({ studente: null, email: 'ospite@x.it' }).attivo, false, 'un account senza corso individuale non prenota');
  const a = liberi({ studente: giulia, email: 'giulia@x.it' });
  assert.equal(a.attivo, true);
  assert.equal(a.corsi[0].materia, 'Analisi 1');
  assert.ok(!a.liberi.includes('2027-01-13T11'), 'l’ora presa dal GM non è più libera');
  const p1 = t.aula('/aula-orario-prenota', { studente: giulia, email: 'giulia@x.it', nome: 'giulia', k: '2027-01-14T15', adesso: ADESSO });
  assert.equal(p1.ok, true);
  assert.equal(p1.corso.id, 'c-giulia');
  assert.equal(t.aula('/aula-orario-prenota', { studente: marco, email: 'marco@x.it', k: '2027-01-14T15', adesso: ADESSO }).motivo, 'occupata');
  assert.equal(t.aula('/aula-orario-prenota', { studente: marco, email: 'marco@x.it', k: '2027-01-13T09', adesso: ADESSO }).motivo, 'passata');
  assert.equal(t.aula('/aula-orario-prenota', { studente: marco, email: 'marco@x.it', k: '2027-01-14T13', adesso: ADESSO }).motivo, 'occupata', 'le 13 non sono offerte');
  assert.deepEqual(liberi({ studente: giulia, email: 'giulia@x.it' }).mie.map((x) => [x.k, x.disdici]), [['2027-01-14T15', true]]);
  // un'ora prenotata non si può togliere dal pannello: prima va annullata
  assert.ok(t.aula('/aula-orario-slot', { k: '2027-01-14T15', stato: 'chiuso', adesso: ADESSO }).errore);
  const q = t.aula('/aula-orario-quadro', { adesso: ADESSO });
  assert.deepEqual(q.prenotate.map((x) => [x.k, x.nome, x.materia]), [['2027-01-13T11', 'Carmine', 'Prova GM'], ['2027-01-14T15', 'giulia', 'Analisi 1']]);
  // disdetta: non quella di un altro, la propria fino a un minuto prima, mai a lezione cominciata
  assert.equal(t.aula('/aula-orario-disdici', { id: p1.id, studente: marco, adesso: ADESSO }).ok, false);
  const unMinutoPrima = O.istanteDa('2027-01-14T15') - 60000;
  assert.equal(t.aula('/aula-orario-disdici', { id: p1.id, studente: giulia, adesso: unMinutoPrima }).ok, true);
  assert.ok(liberi({ studente: marco, email: 'marco@x.it' }).liberi.includes('2027-01-14T15'), 'l’ora disdetta torna libera');
  const p2 = t.aula('/aula-orario-prenota', { studente: marco, email: 'marco@x.it', k: '2027-01-14T16', adesso: ADESSO });
  assert.equal(t.aula('/aula-orario-disdici', { id: p2.id, studente: marco, adesso: O.istanteDa('2027-01-14T16') + 1000 }).motivo, 'tardi');
  assert.equal(t.aula('/aula-orario-disdici', { id: p2.id, docente: true, adesso: ADESSO }).prenotazione.email, 'marco@x.it', 'Carmine la annulla: l’avviso va allo studente');
});

test('i due calendari si parlano', () => {
  const t = archivio(), giulia = conStudente(t);
  t.aula('/aula-orario-base', { base: O.ORARIO.base, aperto: 'tutti', regole: O.ORARIO.regole });
  const ora = (k) => ({ inizio: O.istanteDa(k), fine: O.istanteDa(k) + 3600e3 });
  const paga = (id, k) => t.pren('/pren-blocca', { id, ...ora(k), materia: 'analisi-1', nome: 'Paolo Neri', email: id + '@y.it', telefono: '333', universita: '', note: '', fatturazione: {}, rete: null, scadenza: ADESSO + 30 * 60000 });
  // ora prenotata da uno studente: non si vende
  t.aula('/aula-orario-prenota', { studente: giulia, email: 'giulia@x.it', k: '2027-01-21T15', adesso: ADESSO });
  assert.deepEqual(paga('l1', '2027-01-21T15'), { ok: false, motivo: 'occupato' });
  // ora tolta da Carmine: non si vende
  t.aula('/aula-orario-slot', { k: '2027-01-21T16', stato: 'chiuso', adesso: ADESSO });
  assert.deepEqual(paga('l2', '2027-01-21T16'), { ok: false, motivo: 'occupato' });
  const occ = t.pren('/pren-occupate', { da: O.istanteDa('2027-01-21T00'), a: O.istanteDa('2027-01-22T00') });
  assert.equal(occ.occupate.length, 0, 'le ore dell’Aula non contano fra le lezioni vendute della giornata');
  assert.deepEqual(occ.aula.map((x) => O.chiaveDa(x.inizio)).sort(), ['2027-01-21T15', '2027-01-21T16']);
  // ora pagata dal sito: lo studente non la prenota e il pannello la mostra
  assert.equal(paga('l3', '2027-01-21T11').ok, true);
  assert.equal(t.aula('/aula-orario-prenota', { studente: giulia, email: 'giulia@x.it', k: '2027-01-21T11', adesso: ADESSO }).motivo, 'occupata');
  assert.ok(!t.aula('/aula-orario-liberi', { studente: giulia, adesso: ADESSO }).liberi.includes('2027-01-21T11'));
  const q = t.aula('/aula-orario-quadro', { adesso: ADESSO });
  assert.deepEqual(q.pagate.map((x) => [x.k, x.nome, x.attesa]), [['2027-01-21T11', 'Paolo Neri', true]]);
  assert.ok(t.aula('/aula-orario-slot', { k: '2027-01-21T11', stato: 'chiuso', adesso: ADESSO }).errore);
});

test('un’ora prenotata e non disdetta conta come lezione fatta', () => {
  const t = archivio(), giulia = conStudente(t);
  t.aula('/aula-orario-base', { base: O.ORARIO.base, aperto: 'tutti', regole: O.ORARIO.regole });
  const prenota = (k) => t.aula('/aula-orario-prenota', { studente: giulia, email: 'giulia@x.it', k, adesso: ADESSO });
  const quadro = (oggi) => t.aula('/aula-studente', { id: giulia, oggi }).iscrizioni[0].quadro;
  const disdetta = prenota('2027-01-14T10'); prenota('2027-01-14T15'); prenota('2027-01-14T16'); prenota('2027-01-15T11');
  t.aula('/aula-orario-disdici', { id: disdetta.id, studente: giulia, adesso: ADESSO });
  assert.equal(t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-14T12'), verifica: false }).contate, 0, 'prima dell’inizio non si conta nulla, e l’ora disdetta mai');
  // alle 15:02 la prima ora è cominciata: lezione contata, anche se nessuno è entrato
  assert.equal(t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-14T15') + 120000, verifica: false }).contate, 1);
  let l = t.o.riga("SELECT * FROM aula_lezioni WHERE corso = 'c-giulia' AND giorno = '2027-01-14'");
  assert.deepEqual([l.annullata, l.verifica, l.ore, l.prenotate], [0, 'prenotata', 1, 1]);
  assert.equal(quadro('2027-01-14').fatte, 1);
  assert.equal(t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-14T15') + 300000, verifica: false }).contate, 0, 'la stessa ora non si conta due volte');
  // alle 16 comincia la seconda ora di fila: la lezione del giorno vale 2 ore
  t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-14T16') + 60000, verifica: false });
  l = t.o.riga("SELECT * FROM aula_lezioni WHERE corso = 'c-giulia' AND giorno = '2027-01-14'");
  assert.deepEqual([l.ore, l.prenotate], [2, 2]);
  assert.equal(quadro('2027-01-14').ore, 2);
  // con Google Meet collegato la lezione nasce in verifica, ma un incontro breve o mai cominciato non la annulla
  t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-15T11') + 60000, verifica: true });
  l = t.o.riga("SELECT * FROM aula_lezioni WHERE corso = 'c-giulia' AND giorno = '2027-01-15'");
  assert.equal(l.verifica, 'attesa');
  t.aula('/aula-lezione-verifica', { id: l.id, verifica: 'ignota', durata: 0, persone: 0, fine: true });
  l = t.o.riga('SELECT * FROM aula_lezioni WHERE id = ?', l.id);
  assert.deepEqual([l.annullata, l.verifica, l.misurata], [0, 'prenotata', 1]);
  // una lezione senza ore prenotate, breve, si annulla come prima
  t.aula('/aula-entra', { corso: 'c-giulia', chi: giulia, oggi: '2027-01-16', verifica: true });
  const altra = t.o.riga("SELECT * FROM aula_lezioni WHERE corso = 'c-giulia' AND giorno = '2027-01-16'");
  t.aula('/aula-lezione-verifica', { id: altra.id, verifica: 'breve', durata: 4, fine: true });
  assert.equal(t.o.riga('SELECT annullata FROM aula_lezioni WHERE id = ?', altra.id).annullata, 1);
  // la durata vera può far salire le ore, mai scendere sotto quelle prenotate
  const dueOre = t.o.riga("SELECT id FROM aula_lezioni WHERE corso = 'c-giulia' AND giorno = '2027-01-14'").id;
  t.aula('/aula-lezione-verifica', { id: dueOre, durata: 50 });
  assert.equal(t.o.riga('SELECT ore FROM aula_lezioni WHERE id = ?', dueOre).ore, 2);
  // la prova di un account GM non conta lezioni
  t.aula('/aula-orario-base', { base: O.ORARIO.base, aperto: 'gm', regole: O.ORARIO.regole });
  t.aula('/aula-orario-prenota', { studente: null, email: 'gm@x.it', gm: true, k: '2027-01-18T09', adesso: ADESSO });
  assert.equal(t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-18T10'), verifica: false }).contate, 0);
  assert.equal(t.o.riga("SELECT contata FROM aula_prenotazioni WHERE email = 'gm@x.it'").contata, 'prova');
});

test('lo studente prenota e disdice dal sito (senza Google collegato)', async () => {
  const t = archivio(), giulia = conStudente(t);
  const entry2 = join(temp, 'entry2.mjs'), bundle2 = join(temp, 'bundle2.mjs');
  writeFileSync(entry2, `export * from ${JSON.stringify(join(root, 'worker/aula-orario-api.mjs'))};`);
  execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry2, '--file', bundle2, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
  const Api = await import(pathToFileURL(bundle2));
  const aDO = async (env, path, c = {}) => (path.startsWith('/pren-') ? t.pren(path, c) : t.aula(path, c));
  const json = (dati, stato = 200) => ({ stato, dati });
  const attese = [], ctx = { waitUntil: (p) => attese.push(p) };
  const chiama = (p, io, id, corpo) => Api.apiOrarioStudente({ method: corpo ? 'POST' : 'GET', json: async () => corpo }, {}, ctx, p, { aDO, json, io, id, privato: {} });
  // senza accesso
  assert.equal((await chiama('/api/aula/orario', null, null)).stato, 401);
  // aperto a tutti: lo studente con un corso individuale vede il riquadro, senza l'etichetta della prova
  const aperto = (await chiama('/api/aula/orario', { email: 'giulia@x.it' }, giulia)).dati;
  assert.deepEqual([aperto.attivo, aperto.prova], [true, false]);
  // in prova lo studente non vede nulla; il GM sì
  t.aula('/aula-orario-base', { base: O.ORARIO.base, aperto: 'gm', regole: O.ORARIO.regole });
  assert.equal((await chiama('/api/aula/orario', { email: 'giulia@x.it' }, giulia)).dati.attivo, false);
  const gm = { email: 'gm@x.it', nome: 'Carmine', gm: true };
  const d = (await chiama('/api/aula/orario', gm, null)).dati;
  assert.equal(d.attivo, true);
  assert.equal(d.prova, true);
  const k = d.liberi.find((x) => x > O.chiaveDa(Date.now() + 26 * 3600e3));
  const r = await chiama('/api/aula/orario/prenota', gm, null, { k });
  assert.equal(r.dati.ok, true);
  assert.equal((await chiama('/api/aula/orario/prenota', gm, null, { k })).stato, 409, 'la stessa ora due volte no');
  const dopo = (await chiama('/api/aula/orario', gm, null)).dati;
  assert.deepEqual(dopo.mie.map((x) => x.k), [k]);
  assert.ok(!dopo.liberi.includes(k));
  // nel pannello compare, e Carmine la può annullare
  const q = await Api.quadroOrario({}, aDO);
  assert.deepEqual(q.prenotate.map((x) => [x.k, x.nome]), [[k, 'Carmine']]);
  assert.deepEqual(q.impegni, []);
  assert.equal((await chiama('/api/aula/orario/disdici', gm, null, { id: r.dati.id })).dati.ok, true);
  assert.equal((await Api.quadroOrario({}, aDO)).prenotate.length, 0);
  const r2 = await chiama('/api/aula/orario/prenota', gm, null, { k });
  assert.equal((await Api.azioneOrario({}, aDO, 'orario-disdici', { id: r2.dati.id }, ctx)).ok, true);
  assert.equal((await Api.azioneOrario({}, aDO, 'orario-slot', { k, stato: 'chiuso' }, ctx)).ok, true);
  assert.ok(!(await chiama('/api/aula/orario', gm, null)).dati.liberi.includes(k), 'l’ora tolta da Carmine non è più prenotabile');
  await Promise.all(attese);
});

test('festività nazionali: niente orario per gli studenti né per il sito a pagamento', () => {
  assert.deepEqual(['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-31', '2027-01-01', '2027-01-06', '2027-03-28', '2027-03-29', '2027-10-04', '2026-04-06', '2027-11-04'].map(O.festa),
    ['', 'Natale', 'Santo Stefano', '', 'Capodanno', 'Epifania', 'Pasqua', 'Lunedì dell’Angelo', 'San Francesco', 'Lunedì dell’Angelo', ''], 'solo i giorni rossi: vigilie e 4 novembre restano giorni normali');
  // martedì 22 dicembre 2026, ore 17:30: Natale è venerdì, Santo Stefano sabato, Capodanno venerdì, l'Epifania mercoledì
  const t = archivio(), ora22 = O.istanteDa('2026-12-22T17') + 30 * 60000;
  const d = t.aula('/aula-orario-liberi', { adesso: ora22, studente: null, email: 'gm@x.it', gm: true });
  for (const g of ['2026-12-25', '2026-12-26', '2027-01-01', '2027-01-06']) assert.ok(!d.liberi.some((k) => k.startsWith(g)), g + ' non è prenotabile');
  assert.ok(d.liberi.includes('2026-12-24T09') && d.liberi.includes('2026-12-31T17'), 'le vigilie restano giorni normali');
  assert.deepEqual(Object.fromEntries(Object.entries(d.feste).slice(0, 4)), { '2026-12-25': 'Natale', '2026-12-26': 'Santo Stefano', '2027-01-01': 'Capodanno', '2027-01-06': 'Epifania' });
  assert.equal(t.aula('/aula-orario-prenota', { adesso: ora22, studente: null, email: 'gm@x.it', gm: true, k: '2026-12-25T10' }).motivo, 'occupata');
  assert.deepEqual(Object.keys(t.aula('/aula-orario-quadro', { adesso: ora22 }).feste).slice(0, 4), ['2026-12-25', '2026-12-26', '2027-01-01', '2027-01-06']);
  // il sito a pagamento non vende le ore di un giorno festivo
  const ora = (k) => ({ inizio: O.istanteDa(k), fine: O.istanteDa(k) + 3600e3 });
  const paga = (id, k) => t.pren('/pren-blocca', { id, ...ora(k), materia: 'analisi-1', nome: 'Paolo Neri', email: id + '@y.it', telefono: '333', universita: '', note: '', fatturazione: {}, rete: null, scadenza: ora22 + 30 * 60000 });
  assert.equal(O.occupatoOrario(t.o, ora('2026-12-25T10').inizio, ora('2026-12-25T10').fine).length, 1);
  assert.equal(O.occupatoOrario(t.o, ora('2026-12-24T10').inizio, ora('2026-12-24T10').fine).length, 0);
  assert.ok(!paga('natale', '2026-12-25T10').ok, 'a Natale il sito non vende');
  assert.ok(paga('vigilia', '2026-12-24T10').ok, 'la vigilia sì');
  // Carmine può aprire apposta un'ora in un giorno festivo: la prenotano solo i suoi studenti
  t.aula('/aula-orario-slot', { k: '2026-12-26T10', stato: 'aperto', adesso: ora22 });
  const dopo = t.aula('/aula-orario-liberi', { adesso: ora22, studente: null, email: 'gm@x.it', gm: true });
  assert.deepEqual(dopo.liberi.filter((k) => k.startsWith('2026-12-26')), ['2026-12-26T10']);
  assert.ok(!paga('stefano', '2026-12-26T10').ok, 'l’ora aperta a Santo Stefano non si vende dal sito');
  t.aula('/aula-orario-slot', { k: '2026-12-26T10', stato: 'chiuso', adesso: ora22 });
  assert.deepEqual(t.aula('/aula-orario-quadro', { adesso: ora22 }).aperte, [], 'richiusa senza lasciare segni');
});

test('ora 18-19: prenotabile dagli studenti, non venduta dal sito a pagamento', () => {
  const t = archivio(), giulia = conStudente(t);
  const liberi = t.aula('/aula-orario-liberi', { studente: giulia, email: 'giulia@x.it', adesso: ADESSO }).liberi;
  // da lunedì a sabato le 18 sono libere, la domenica no; le 19 restano fuori
  for (const g of ['2027-01-13', '2027-01-14', '2027-01-15', '2027-01-16', '2027-01-18', '2027-01-19']) assert.ok(liberi.includes(g + 'T18'), g + ' alle 18');
  assert.ok(!liberi.some((k) => k.startsWith('2027-01-17')), 'domenica');
  assert.ok(!liberi.some((k) => +k.slice(11) >= 19), 'le 19 non sono offerte');
  const p = t.aula('/aula-orario-prenota', { studente: giulia, email: 'giulia@x.it', nome: 'giulia', k: '2027-01-14T18', adesso: ADESSO });
  assert.equal(p.ok, true);
  assert.equal(O.quandoOra('2027-01-14T18'), 'giovedì 14 gennaio, 18:00-19:00');
  assert.equal(t.aula('/aula-orario-prenota', { studente: giulia, email: 'giulia@x.it', k: '2027-01-14T19', adesso: ADESSO }).motivo, 'occupata', 'le 19 non sono offerte');
  // il sito a pagamento continua a vendere fino alle 17 (ultima lezione 16-17)
  const sito = t.aula('/aula-orario-quadro', { adesso: ADESSO }).sito;
  assert.equal(Math.max(...sito.ore), 16);
  assert.ok(!sito.ore.includes(18));
});

test('ora 18-19: un orario già salvato dal pannello riceve le 18 una volta sola', () => {
  const t = archivio(), q = () => t.aula('/aula-orario-quadro', { adesso: ADESSO });
  // orario personalizzato: lunedì pomeriggio, martedì solo mattina, mercoledì vuoto
  t.aula('/aula-orario-base', { base: { 1: [15, 16, 17], 2: [9, 10], 3: [] }, aperto: 'tutti', regole: O.ORARIO.regole });
  t.o.sql.exec("DELETE FROM aula_impostazioni WHERE chiave = 'orario_ore_18'"); // come un archivio creato prima di questa modifica
  A.creaTabelleAula(t.o.sql);
  assert.deepEqual([q().base[1], q().base[2], q().base[3]], [[15, 16, 17, 18], [9, 10], []]);
  // se poi Carmine toglie le 18 dal pannello, non tornano
  t.aula('/aula-orario-base', { base: { 1: [15, 16, 17] }, aperto: 'tutti', regole: O.ORARIO.regole });
  A.creaTabelleAula(t.o.sql);
  assert.deepEqual(q().base[1], [15, 16, 17]);
});

// Spostamento di una lezione prenotata (25/12/2026, richiesta di Carmine: trascinamento nel pannello, poi «Conferma» o «Rifiuta» sul sito).
test('Carmine sposta una lezione: ora di prima tenuta, conferma, rifiuto, ritiro', () => {
  const t = archivio(), giulia = conStudente(t), marco = conStudente(t, 'marco');
  const prenota = (st, k) => t.aula('/aula-orario-prenota', { studente: st, email: 'x@x.it', k, adesso: ADESSO });
  const sposta = (id, k, adesso = ADESSO) => t.aula('/aula-orario-sposta', { id, k, adesso });
  const rispondi = (id, st, accetta, adesso = ADESSO) => t.aula('/aula-orario-proposta', { id, studente: st, accetta, adesso });
  const liberi = (st) => t.aula('/aula-orario-liberi', { studente: st, adesso: ADESSO });
  const riga = (id) => t.o.riga('SELECT k, stato, sposta_da, sposta_esito, contata FROM aula_prenotazioni WHERE id = ?', id);
  const a = prenota(giulia, '2027-01-14T15'), b = prenota(marco, '2027-01-14T16');
  // non si sposta su un'ora passata, sulla stessa ora, su un'ora di un altro studente
  assert.equal(sposta(a.id, '2027-01-13T09').motivo, 'passata');
  assert.equal(sposta(a.id, '2027-01-14T15').motivo, 'uguale');
  assert.equal(sposta(a.id, '2027-01-14T16').motivo, 'occupata');
  // spostata a venerdì alle 10: la lezione è lì, l'ora di prima resta tenuta per Giulia
  const s = sposta(a.id, '2027-01-15T10');
  assert.deepEqual([s.ok, s.prenotazione.k, s.prenotazione.prima, s.prenotazione.nome], [true, '2027-01-15T10', '2027-01-14T15', 'giulia']);
  let q = t.aula('/aula-orario-quadro', { adesso: ADESSO });
  assert.deepEqual(q.prenotate.filter((x) => x.id === a.id).map((x) => [x.k, x.prima]), [['2027-01-15T10', '2027-01-14T15']]);
  assert.ok(!liberi(marco).liberi.includes('2027-01-14T15'), 'l’ora di prima non è prenotabile da un altro studente');
  assert.ok(!liberi(marco).liberi.includes('2027-01-15T10'));
  assert.equal(prenota(marco, '2027-01-14T15').motivo, 'occupata');
  assert.ok(t.aula('/aula-orario-slot', { k: '2027-01-14T15', stato: 'chiuso', adesso: ADESSO }).errore, 'e Carmine non la toglie finché è tenuta');
  assert.equal(sposta(b.id, '2027-01-14T15').motivo, 'occupata');
  const occ = t.pren('/pren-occupate', { da: O.istanteDa('2027-01-14T00'), a: O.istanteDa('2027-01-16T00') });
  assert.deepEqual(occ.aula.map((x) => O.chiaveDa(x.inizio)).sort(), ['2027-01-14T15', '2027-01-14T16', '2027-01-15T10'], 'e non si vende dal sito a pagamento');
  // lo studente vede la proposta; un altro studente non può rispondere al posto suo
  assert.deepEqual(liberi(giulia).mie.map((m) => [m.k, m.prima, m.annulla]), [['2027-01-15T10', '2027-01-14T15', false]]);
  assert.equal(rispondi(a.id, marco, true).motivo, 'manca');
  // conferma: l'ora di prima torna libera
  const si = rispondi(a.id, giulia, true);
  assert.deepEqual([si.accettata, si.prenotazione.k], [true, '2027-01-15T10']);
  assert.deepEqual([riga(a.id).k, riga(a.id).sposta_da, riga(a.id).sposta_esito], ['2027-01-15T10', null, 'accettata']);
  assert.ok(liberi(marco).liberi.includes('2027-01-14T15'));
  assert.equal(rispondi(a.id, giulia, false).motivo, 'manca', 'una proposta già chiusa non si riapre');
  // rifiuto: la lezione torna nell'ora di prima e l'ora proposta torna libera
  sposta(b.id, '2027-01-16T11');
  const no = rispondi(b.id, marco, false);
  assert.deepEqual([no.tornata, no.prenotazione.k, no.prenotazione.proposta], [true, '2027-01-14T16', '2027-01-16T11']);
  assert.deepEqual([riga(b.id).k, riga(b.id).sposta_da, riga(b.id).sposta_esito], ['2027-01-14T16', null, 'rifiutata']);
  assert.ok(liberi(giulia).liberi.includes('2027-01-16T11'));
  // spostata due volte prima della risposta: l'ora di prima resta quella prenotata dallo studente; rimessa lì, la proposta è ritirata
  sposta(b.id, '2027-01-16T11');
  assert.equal(sposta(b.id, '2027-01-16T12').prenotazione.prima, '2027-01-14T16');
  assert.ok(liberi(giulia).liberi.includes('2027-01-16T11'));
  const rit = sposta(b.id, '2027-01-14T16');
  assert.deepEqual([rit.ritirata, riga(b.id).k, riga(b.id).sposta_da, riga(b.id).sposta_esito], [true, '2027-01-14T16', null, 'ritirata']);
  // su un'ora tolta da Carmine o fuori dall'orario base si può spostare: l'ora resta com'era quando la lezione se ne va
  t.aula('/aula-orario-slot', { k: '2027-01-18T09', stato: 'chiuso', adesso: ADESSO });
  assert.equal(sposta(b.id, '2027-01-18T09').ok, true);
  assert.equal(sposta(b.id, '2027-01-18T20').ok, true);
  assert.deepEqual(t.aula('/aula-orario-quadro', { adesso: ADESSO }).chiuse, ['2027-01-18T09']);
  // annullata da Carmine mentre aspetta la risposta: tutte e due le ore tornano libere
  assert.equal(t.aula('/aula-orario-disdici', { id: b.id, docente: true, adesso: ADESSO }).ok, true);
  assert.ok(liberi(giulia).liberi.includes('2027-01-14T16'));
  // una lezione già cominciata non si sposta
  const c = prenota(giulia, '2027-01-13T11');
  assert.equal(sposta(c.id, '2027-01-20T11', O.istanteDa('2027-01-13T11') + 60000).motivo, 'tardi');
});

test('proposta di spostamento senza risposta: si conta solo se la lezione si fa', () => {
  const t = archivio(), giulia = conStudente(t), marco = conStudente(t, 'marco');
  const prenota = (st, k) => t.aula('/aula-orario-prenota', { studente: st, email: 'x@x.it', k, adesso: ADESSO });
  const riga = (id) => t.o.riga('SELECT k, stato, sposta_da, sposta_esito, contata FROM aula_prenotazioni WHERE id = ?', id);
  const lezioni = (corso) => t.o.righe('SELECT giorno, ore, annullata FROM aula_lezioni WHERE corso = ? ORDER BY giorno', corso);
  // anticipata da venerdì a giovedì: giovedì alle 10 nessuna risposta, quindi la lezione torna a venerdì e giovedì non si conta
  const a = prenota(giulia, '2027-01-15T15');
  t.aula('/aula-orario-sposta', { id: a.id, k: '2027-01-14T10', adesso: ADESSO });
  let r = t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-14T10') + 60000, verifica: false });
  assert.deepEqual([r.contate, r.tornate.map((x) => [x.k, x.proposta])], [0, [['2027-01-15T15', '2027-01-14T10']]]);
  assert.deepEqual([riga(a.id).k, riga(a.id).sposta_da, riga(a.id).sposta_esito], ['2027-01-15T15', null, 'scaduta']);
  assert.deepEqual(lezioni('c-giulia'), []);
  // venerdì alle 15 è una prenotazione normale: si conta
  assert.equal(t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-15T15') + 60000, verifica: false }).contate, 1);
  assert.deepEqual(lezioni('c-giulia').map((l) => l.giorno), ['2027-01-15']);
  // posticipata da giovedì a venerdì: venerdì alle 11 nessuna risposta e l'ora di prima è passata, quindi non si conta da sola
  const b = prenota(marco, '2027-01-14T16');
  t.aula('/aula-orario-sposta', { id: b.id, k: '2027-01-15T11', adesso: ADESSO });
  assert.equal(t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-14T16') + 60000, verifica: false }).contate, 0, 'nell’ora di prima non c’è più lezione');
  assert.deepEqual(t.aula('/aula-orario-liberi', { studente: marco, adesso: O.istanteDa('2027-01-14T17') }).mie.map((m) => [m.k, m.annulla]), [['2027-01-15T11', true]]);
  r = t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-15T11') + 60000, verifica: false });
  assert.deepEqual([r.contate, r.tornate], [0, []]);
  assert.deepEqual([riga(b.id).stato, riga(b.id).sposta_da, riga(b.id).contata], ['prenotata', null, 'non-confermata']);
  assert.deepEqual(lezioni('c-marco'), []);
  assert.equal(t.aula('/aula-orario-quadro', { adesso: O.istanteDa('2027-01-15T12') }).prenotate.find((x) => x.id === b.id).nonConfermata, true);
  // se la lezione si fa davvero, la conta l'entrata come ogni lezione
  t.aula('/aula-entra', { corso: 'c-marco', chi: marco, oggi: '2027-01-15', verifica: false });
  assert.deepEqual(lezioni('c-marco').map((l) => [l.giorno, l.annullata]), [['2027-01-15', 0]]);
  // un'ora prenotata e confermata lo stesso giorno conta per sé, senza l'ora non confermata
  const c = prenota(marco, '2027-01-15T17');
  t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-15T17') + 60000, verifica: false });
  assert.equal(t.o.riga("SELECT prenotate FROM aula_lezioni WHERE corso = 'c-marco' AND giorno = '2027-01-15'").prenotate, 1);
  assert.ok(c.ok);
  // rifiuto con l'ora di prima già passata: la lezione si annulla; conferma in ritardo: la lezione resta e si conta
  const d = prenota(giulia, '2027-01-18T09'), e = prenota(marco, '2027-01-18T10');
  t.aula('/aula-orario-sposta', { id: d.id, k: '2027-01-19T09', adesso: ADESSO });
  t.aula('/aula-orario-sposta', { id: e.id, k: '2027-01-19T10', adesso: ADESSO });
  const dopo = O.istanteDa('2027-01-18T12');
  assert.equal(t.aula('/aula-orario-proposta', { id: d.id, studente: giulia, accetta: false, adesso: dopo }).annullata, true);
  assert.equal(riga(d.id).stato, 'disdetta');
  assert.equal(t.aula('/aula-orario-proposta', { id: e.id, studente: marco, accetta: true, adesso: dopo }).accettata, true);
  assert.equal(t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-19T10') + 60000, verifica: false }).contate, 1);
});

test('spostamento dal pannello e risposta dello studente dal sito (senza Google collegato)', async () => {
  const t = archivio(), giulia = conStudente(t);
  const entry3 = join(temp, 'entry3.mjs'), bundle3 = join(temp, 'bundle3.mjs');
  writeFileSync(entry3, `export * from ${JSON.stringify(join(root, 'worker/aula-orario-api.mjs'))};`);
  execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry3, '--file', bundle3, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
  const Api = await import(pathToFileURL(bundle3));
  const aDO = async (env, path, c = {}) => (path.startsWith('/pren-') ? t.pren(path, c) : t.aula(path, c));
  const json = (dati, stato = 200) => ({ stato, dati });
  const attese = [], ctx = { waitUntil: (p) => attese.push(p) };
  const io = { email: 'giulia@x.it', nome: 'Giulia' };
  const chiama = (p, corpo) => Api.apiOrarioStudente({ method: corpo ? 'POST' : 'GET', json: async () => corpo }, {}, ctx, p, { aDO, json, io, id: giulia, privato: {} });
  const liberi = (await chiama('/api/aula/orario')).dati.liberi.filter((x) => x > O.chiaveDa(Date.now() + 26 * 3600e3));
  const [k1, k2, k3] = liberi;
  const p = (await chiama('/api/aula/orario/prenota', { k: k1 })).dati;
  // Carmine la sposta: la lezione è nella nuova ora e lo studente trova la proposta
  assert.ok((await Api.azioneOrario({}, aDO, 'orario-sposta', { id: p.id, k: 'x' }, ctx)).errore);
  assert.deepEqual(await Api.azioneOrario({}, aDO, 'orario-sposta', { id: p.id, k: k2 }, ctx), { ok: true, ritirata: false });
  let d = (await chiama('/api/aula/orario')).dati;
  assert.deepEqual(d.mie.map((m) => [m.k, m.prima, m.annulla]), [[k2, k1, false]]);
  assert.ok(!d.liberi.includes(k1) && !d.liberi.includes(k2));
  assert.deepEqual((await Api.quadroOrario({}, aDO)).prenotate.map((x) => [x.k, x.prima]), [[k2, k1]]);
  // rifiuta: la lezione torna nell'ora di prima
  assert.deepEqual((await chiama('/api/aula/orario/proposta', { id: p.id, accetta: false })).dati, { ok: true, k: k1, esito: 'tornata' });
  assert.equal((await chiama('/api/aula/orario/proposta', { id: p.id, accetta: false })).stato, 409, 'la proposta non c’è più');
  // spostata di nuovo e confermata: l'ora di prima torna libera
  await Api.azioneOrario({}, aDO, 'orario-sposta', { id: p.id, k: k3 }, ctx);
  assert.deepEqual((await chiama('/api/aula/orario/proposta', { id: p.id, accetta: true })).dati, { ok: true, k: k3, esito: 'accettata' });
  d = (await chiama('/api/aula/orario')).dati;
  assert.deepEqual(d.mie.map((m) => [m.k, m.prima]), [[k3, undefined]]);
  assert.ok(d.liberi.includes(k1));
  // rimessa dov'era prima che lo studente risponda: proposta ritirata
  await Api.azioneOrario({}, aDO, 'orario-sposta', { id: p.id, k: k2 }, ctx);
  assert.deepEqual(await Api.azioneOrario({}, aDO, 'orario-sposta', { id: p.id, k: k3 }, ctx), { ok: true, ritirata: true });
  await Api.proposteScadute({}, aDO, []);
  await Promise.all(attese);
});

// ---------- Inserimento a mano (26/12/2026, richiesta di Carmine) ----------
const conGruppo = (t, id = 'g-26') => t.aula('/aula-crea-corso', { id, tipo: 'gruppo', nome: 'Gruppo 26', materia: 'Analisi 1', prezzo: 15, ogni: 1, meet: 'https://meet.google.com/ddd-eeee-fff' });

test('lezione individuale inserita da Carmine: vale come una prenotazione', () => {
  const t = archivio(), giulia = conStudente(t), marco = conStudente(t, 'marco');
  const ins = (c) => t.aula('/aula-orario-inserisci', { adesso: ADESSO, tipo: 'individuale', ...c });
  // un giorno solo, due ore di fila, anche fuori dall'orario base (le 20 e le 21)
  const r = ins({ corso: 'c-giulia', studente: giulia, g: '2027-01-14', h: 20, ore: 2 });
  assert.equal(r.ok, true);
  assert.deepEqual(r.nuove.map((x) => x.k), ['2027-01-14T20', '2027-01-14T21']);
  assert.deepEqual([r.studente.email, r.corso.materia, r.ripete], ['giulia@x.it', 'Analisi 1', false]);
  // lo studente la vede fra le sue e la può disdire
  const mie = t.aula('/aula-orario-liberi', { studente: giulia, email: 'giulia@x.it', adesso: ADESSO }).mie;
  assert.deepEqual(mie.map((x) => [x.k, x.disdici]), [['2027-01-14T20', true], ['2027-01-14T21', true]]);
  // nel pannello è una prenotazione inserita dal docente
  const q = t.aula('/aula-orario-quadro', { adesso: ADESSO });
  assert.deepEqual(q.prenotate.map((x) => [x.k, x.da, x.nome, x.ripete]), [['2027-01-14T20', 'docente', 'giulia', false], ['2027-01-14T21', 'docente', 'giulia', false]]);
  // l'ora è occupata: né un altro inserimento né un altro studente
  assert.deepEqual([ins({ corso: 'c-marco', studente: marco, g: '2027-01-14', h: 21 }).motivo, ins({ corso: 'c-marco', studente: marco, g: '2027-01-14', h: 19, ore: 2 }).k], ['occupata', '2027-01-14T20']);
  // errori: ora passata, corso che non è individuale, studente che non è di quel corso
  conGruppo(t);
  assert.equal(ins({ corso: 'c-giulia', studente: giulia, g: '2027-01-13', h: 9 }).motivo, 'passata');
  assert.equal(ins({ corso: 'g-26', g: '2027-01-15', h: 9 }).motivo, 'corso');
  assert.equal(ins({ corso: 'c-giulia', studente: marco, g: '2027-01-15', h: 9 }).motivo, 'corso');
  assert.equal(ins({ corso: 'c-giulia', studente: giulia, g: '2027-01-15', h: 23, ore: 2 }).motivo, 'ora');
  // quando comincia si conta come lezione fatta: due ore di fila, lezione di 2 ore
  assert.equal(t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-14T21') + 60000, verifica: false }).contate, 2);
  const l = t.o.riga("SELECT ore, prenotate, annullata FROM aula_lezioni WHERE corso = 'c-giulia' AND giorno = '2027-01-14'");
  assert.deepEqual([l.ore, l.prenotate, l.annullata], [2, 2, 0]);
  // disdetta dallo studente: l'ora torna libera
  const una = ins({ corso: 'c-giulia', studente: giulia, g: '2027-01-20', h: 15 });
  assert.equal(t.aula('/aula-orario-disdici', { id: una.nuove[0].id, studente: giulia, adesso: ADESSO }).ok, true);
  assert.ok(t.aula('/aula-orario-liberi', { studente: marco, adesso: ADESSO }).liberi.includes('2027-01-20T15'));
});

test('lezione individuale ogni settimana: nasce in ogni settimana dell’orario, una volta sola', () => {
  const t = archivio(), giulia = conStudente(t), marco = conStudente(t, 'marco');
  const quadro = (adesso = ADESSO) => t.aula('/aula-orario-quadro', { adesso });
  // marco ha già prenotato il giovedì della terza settimana alle 15: lì la lezione fissa di giulia non entra
  t.aula('/aula-orario-prenota', { studente: marco, email: 'marco@x.it', k: '2027-01-28T15', adesso: ADESSO });
  const r = t.aula('/aula-orario-inserisci', { adesso: ADESSO, tipo: 'individuale', corso: 'c-giulia', studente: giulia, g: '2027-01-14', h: 15, ripete: true });
  assert.equal(r.ok, true);
  assert.deepEqual(r.nuove.map((x) => x.k), ['2027-01-14T15', '2027-01-21T15', '2027-02-04T15'], 'quattro settimane di orario, una saltata');
  assert.deepEqual(r.saltate, ['2027-01-28T15']);
  const mie = () => quadro().prenotate.filter((x) => x.studente === giulia);
  assert.deepEqual(mie().map((x) => [x.k, x.da, x.ripete]), [['2027-01-14T15', 'fisso', true], ['2027-01-21T15', 'fisso', true], ['2027-02-04T15', 'fisso', true]]);
  assert.equal(quadro().prenotate.length, 4, 'rileggere il quadro non crea doppioni');
  // quelle ore non sono libere per gli altri studenti
  const liberi = t.aula('/aula-orario-liberi', { studente: marco, adesso: ADESSO }).liberi;
  assert.ok(!liberi.includes('2027-01-21T15') && liberi.includes('2027-01-21T16'));
  // giulia disdice una settimana: quella non si rigenera
  const seconda = mie().find((x) => x.k === '2027-01-21T15');
  t.aula('/aula-orario-disdici', { id: seconda.id, studente: giulia, adesso: ADESSO });
  assert.deepEqual(mie().map((x) => x.k), ['2027-01-14T15', '2027-02-04T15']);
  // Carmine sposta una settimana: l'ora di nascita resta quella, niente doppione nella stessa settimana
  const ultima = mie().find((x) => x.k === '2027-02-04T15');
  t.aula('/aula-orario-sposta', { id: ultima.id, k: '2027-02-05T10', adesso: ADESSO });
  assert.deepEqual(mie().map((x) => x.k), ['2027-01-14T15', '2027-02-05T10']);
  // il lunedì dopo, il giro del cron apre la settimana nuova (giovedì 11 febbraio)
  const lunediDopo = O.istanteDa('2027-01-18T08');
  const giro = t.aula('/aula-orario-attiva', { adesso: lunediDopo, verifica: false });
  assert.equal(giro.contate, 1, 'la lezione del 14 gennaio è cominciata e non disdetta: conta');
  assert.ok(quadro(lunediDopo).prenotate.some((x) => x.k === '2027-02-11T15' && x.studente === giulia));
  // gli eventi del calendario li crea il Worker: l'archivio dice quali mancano
  assert.ok(giro.daCalendario.every((x) => x.nome === 'giulia Rossi' && x.corso.materia === 'Analisi 1'));
  // «Togli da ogni settimana» dal 4 febbraio: le lezioni da lì in poi si annullano, quelle prima restano
  const tolta = t.aula('/aula-orario-fisso-togli', { id: r.fisso, g: '2027-02-04', tutte: true, adesso: lunediDopo });
  assert.deepEqual([tolta.ok, tolta.tipo, tolta.annullate.map((x) => x.k), tolta.studente.email], [true, 'individuale', ['2027-02-05T10', '2027-02-11T15'], 'giulia@x.it']);
  assert.deepEqual(quadro(O.istanteDa('2027-01-25T08')).prenotate.filter((x) => x.studente === giulia).map((x) => x.k), [], 'la ripetizione è finita: non nasce più nulla');
  // lo studente che ha lasciato il corso non riceve altre lezioni
  const r2 = t.aula('/aula-orario-inserisci', { adesso: ADESSO, tipo: 'individuale', corso: 'c-marco', studente: marco, g: '2027-01-15', h: 9, ripete: true });
  assert.equal(r2.nuove.length, 4);
  t.o.sql.exec("UPDATE aula_iscrizioni SET stato = 'uscito' WHERE corso = 'c-marco'");
  const n = () => t.o.riga("SELECT COUNT(*) AS n FROM aula_prenotazioni WHERE fisso = ?", r2.fisso).n;
  quadro(O.istanteDa('2027-01-25T08'));
  assert.equal(n(), 4);
});

test('lezione di gruppo inserita da Carmine: si vede solo nel pannello e occupa l’ora', () => {
  const t = archivio(), giulia = conStudente(t);
  conGruppo(t);
  const ins = (c) => t.aula('/aula-orario-inserisci', { adesso: ADESSO, tipo: 'gruppo', corso: 'g-26', ...c });
  const quadro = () => t.aula('/aula-orario-quadro', { adesso: ADESSO });
  const liberi = () => t.aula('/aula-orario-liberi', { studente: giulia, adesso: ADESSO });
  const paga = (id, k) => t.pren('/pren-blocca', { id, inizio: O.istanteDa(k), fine: O.istanteDa(k) + 3600e3, materia: 'analisi-1', nome: 'Paolo Neri', email: id + '@y.it', telefono: '333', universita: '', note: '', fatturazione: {}, rete: null, scadenza: ADESSO + 30 * 60000 });
  // giulia ha una lezione il venerdì della seconda settimana alle 16: la ripetizione del gruppo lo segnala e la lezione resta
  t.aula('/aula-orario-prenota', { studente: giulia, email: 'giulia@x.it', k: '2027-01-22T16', adesso: ADESSO });
  // ogni venerdì 15-17
  const r = ins({ g: '2027-01-15', h: 15, ore: 2, ripete: true });
  assert.deepEqual([r.ok, r.tipo, r.conflitti], [true, 'gruppo', ['2027-01-22T16']]);
  const g = quadro().gruppi;
  assert.deepEqual(g.slice(0, 8).map((x) => x.k), ['2027-01-15T15', '2027-01-15T16', '2027-01-22T15', '2027-01-22T16', '2027-01-29T15', '2027-01-29T16', '2027-02-05T15', '2027-02-05T16']);
  assert.deepEqual([g[1].nome, g[1].materia, g[1].ripete, g[1].ore, g[1].inizio, g[1].corso], ['Gruppo 26', 'Analisi 1', true, 2, '2027-01-15T15', 'g-26']);
  // lo studente non la vede e non la può prenotare; il sito a pagamento non la vende
  const l = liberi();
  assert.ok(!l.liberi.includes('2027-01-15T15') && !l.liberi.includes('2027-01-15T16') && l.liberi.includes('2027-01-15T14'));
  assert.equal(JSON.stringify(l).includes('Gruppo 26'), false, 'allo studente non arriva nulla del gruppo');
  assert.equal(t.aula('/aula-orario-prenota', { studente: giulia, email: 'giulia@x.it', k: '2027-01-15T15', adesso: ADESSO }).motivo, 'occupata');
  assert.deepEqual(paga('l1', '2027-01-15T16'), { ok: false, motivo: 'occupato' });
  assert.equal(paga('l2', '2027-01-15T14').ok, true);
  // l'ora di gruppo non si toglie con un tocco e non riceve lezioni spostate o altri inserimenti
  assert.ok(t.aula('/aula-orario-slot', { k: '2027-01-15T15', stato: 'chiuso', adesso: ADESSO }).errore);
  const sua = quadro().prenotate[0];
  assert.equal(t.aula('/aula-orario-sposta', { id: sua.id, k: '2027-01-29T15', adesso: ADESSO }).motivo, 'occupata');
  assert.equal(ins({ g: '2027-01-29', h: 16 }).motivo, 'occupata');
  assert.equal(t.aula('/aula-orario-inserisci', { adesso: ADESSO, tipo: 'individuale', corso: 'c-giulia', studente: giulia, g: '2027-01-29', h: 15 }).motivo, 'occupata');
  // la lezione di gruppo non conta lezioni da sola: si conta con l'entrata in Meet, come sempre
  assert.equal(t.aula('/aula-orario-attiva', { adesso: O.istanteDa('2027-01-15T17'), verifica: false }).contate, 0);
  assert.equal(t.o.riga("SELECT COUNT(*) AS n FROM aula_lezioni WHERE corso = 'g-26'").n, 0);
  // «Togli solo questo giorno»: salta il 22 gennaio
  t.aula('/aula-orario-fisso-togli', { id: r.id, g: '2027-01-22', adesso: ADESSO });
  assert.deepEqual(quadro().gruppi.map((x) => x.k.slice(0, 10)).filter((d, i, a) => a.indexOf(d) === i).slice(0, 3), ['2027-01-15', '2027-01-29', '2027-02-05']);
  assert.ok(liberi().liberi.includes('2027-01-22T15'));
  // «Togli da ogni settimana» dal 29 gennaio: resta solo il 15
  t.aula('/aula-orario-fisso-togli', { id: r.id, g: '2027-01-29', tutte: true, adesso: ADESSO });
  assert.deepEqual(quadro().gruppi.map((x) => x.k), ['2027-01-15T15', '2027-01-15T16']);
  // un giorno solo, anche fuori dall'orario base e di domenica; «Togli» la cancella
  const una = ins({ g: '2027-01-17', h: 20 });
  assert.deepEqual(quadro().gruppi.filter((x) => x.id === una.id).map((x) => [x.k, x.ripete]), [['2027-01-17T20', false]]);
  assert.ok(!quadro().gruppi.some((x) => x.k === '2027-01-24T20'), 'la settimana dopo non c’è');
  t.aula('/aula-orario-fisso-togli', { id: una.id, g: '2027-01-17', adesso: ADESSO });
  assert.ok(!quadro().gruppi.some((x) => x.id === una.id));
  // una ripetizione salta i giorni festivi (lunedì dell'Angelo, 29 marzo 2027)
  const marzo = O.istanteDa('2027-03-22T08');
  t.aula('/aula-orario-inserisci', { adesso: marzo, tipo: 'gruppo', corso: 'g-26', g: '2027-03-22', h: 18, ripete: true });
  assert.deepEqual(t.aula('/aula-orario-quadro', { adesso: marzo }).gruppi.map((x) => x.k).slice(0, 3), ['2027-03-22T18', '2027-04-05T18', '2027-04-12T18']);
  // il giorno scelto da Carmine vale anche se è festivo: lunedì dell'Angelo, poi ogni lunedì
  const pasquetta = t.aula('/aula-orario-inserisci', { adesso: marzo, tipo: 'gruppo', corso: 'g-26', g: '2027-03-29', h: 10, ripete: true });
  assert.deepEqual(t.aula('/aula-orario-quadro', { adesso: marzo }).gruppi.filter((x) => x.id === pasquetta.id).map((x) => x.k).slice(0, 3), ['2027-03-29T10', '2027-04-05T10', '2027-04-12T10']);
  // un gruppo eliminato dall'Aula sparisce dall'orario
  t.o.sql.exec("DELETE FROM aula_corsi WHERE id = 'g-26'");
  assert.deepEqual(quadro().gruppi, []);
});

test('inserimento dal pannello: email allo studente, niente email per i gruppi (senza Google collegato)', async () => {
  const t = archivio(), giulia = conStudente(t);
  conGruppo(t);
  const posta = [], attese = [];
  const vero = globalThis.fetch;
  globalThis.fetch = async (url, opz) => { if (String(url).includes('resend')) { posta.push(JSON.parse(opz.body)); return new Response('{"id":"x"}', { status: 200 }); } return new Response('{}', { status: 200 }); };
  try {
    const env = { RESEND_API_KEY: 'k' }, ctx = { waitUntil: (p) => attese.push(p) };
    const aDO = async (_env, path, c) => (path.startsWith('/aula') ? t.aula(path, c) : t.pren(path, c));
    const entry4 = join(temp, 'entry4.mjs'), bundleApi = join(temp, 'bundle4.mjs');
    writeFileSync(entry4, `export * from ${JSON.stringify(join(root, 'worker/aula-orario-api.mjs'))};`);
    execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry4, '--file', bundleApi, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
    const { azioneOrario } = await import(pathToFileURL(bundleApi));
    const giorno = O.chiaveDa(Date.now() + 3 * 864e5).slice(0, 10);
    const una = await azioneOrario(env, aDO, 'orario-aggiungi', { tipo: 'individuale', corso: 'c-giulia', studente: giulia, g: giorno, h: 21, ore: 2 }, ctx);
    assert.deepEqual(una, { ok: true, saltate: [] });
    const gruppo = await azioneOrario(env, aDO, 'orario-aggiungi', { tipo: 'gruppo', corso: 'g-26', g: giorno, h: 19, ripete: true }, ctx);
    assert.equal(gruppo.ok, true);
    assert.match((await azioneOrario(env, aDO, 'orario-aggiungi', { tipo: 'gruppo', corso: 'g-26', g: giorno, h: 21 }, ctx)).errore, /Alle 21:00 c’è già un’altra lezione/);
    const fissa = await azioneOrario(env, aDO, 'orario-aggiungi', { tipo: 'individuale', corso: 'c-giulia', studente: giulia, g: giorno, h: 8, ripete: true }, ctx);
    assert.equal(fissa.ok, true);
    const idFisso = t.o.riga("SELECT id FROM aula_orario_fissi WHERE tipo = 'individuale'").id;
    assert.equal((await azioneOrario(env, aDO, 'orario-fisso-togli', { id: idFisso, g: giorno, tutte: true }, ctx)).ok, true);
    assert.equal((await azioneOrario(env, aDO, 'orario-fisso-togli', { id: gruppo.id || t.o.riga("SELECT id FROM aula_orario_fissi WHERE tipo = 'gruppo'").id, g: giorno, tutte: true }, ctx)).ok, true);
    await Promise.all(attese);
    assert.equal(posta.length, 3, 'tre email, tutte allo studente: lezione fissata, lezione settimanale, ripetizione tolta');
    assert.ok(posta.every((m) => [].concat(m.to).includes('giulia@x.it')));
    assert.match(posta[0].subject, /^Lezione fissata: .*21:00-23:00$/);
    assert.match(posta[1].subject, /^Lezione fissata ogni .* alle 08:00$/);
    assert.equal(posta[2].subject, 'Lezione settimanale tolta');
  } finally { globalThis.fetch = vero; }
});

test('orario prenotabile per un anno (27/12/2026): ore lontane, regole già salvate, tempi', () => {
  const t = archivio(), giulia = conStudente(t);
  const leggi = () => t.aula('/aula-orario-liberi', { studente: giulia, email: 'giulia@x.it', adesso: ADESSO });
  const inizio = performance.now(), d = leggi(), ms = performance.now() - inizio;
  assert.equal(d.regole.settimane, 52);
  assert.equal(d.liberi.at(-1), '2028-01-08T18', 'dalla settimana dell’11 gennaio 2027, 52 settimane');
  assert.ok(d.liberi.length > 2500 && ms < 1000, `${d.liberi.length} ore in ${ms} ms`);
  assert.ok(!d.liberi.some((k) => k.startsWith('2027-06-02')), 'festività anche lontane');
  assert.equal(t.aula('/aula-orario-prenota', { studente: giulia, email: 'giulia@x.it', k: '2027-10-13T15', adesso: ADESSO }).ok, true);
  assert.ok(!leggi().liberi.includes('2027-10-13T15'));
  // chi aveva salvato 4 settimane dal pannello passa a 52 una volta sola; poi vale la sua scelta
  t.o.sql.exec("DELETE FROM aula_impostazioni WHERE chiave = 'orario_un_anno'");
  t.aula('/aula-orario-base', { base: { 1: [15] }, aperto: 'tutti', regole: { settimane: 4, preavviso: 3, disdetta: 2 } });
  O.creaTabelleOrario(t.o.sql);
  assert.deepEqual(leggi().regole, { settimane: 52, preavviso: 3, disdetta: 2 });
  t.aula('/aula-orario-base', { base: { 1: [15] }, aperto: 'tutti', regole: { settimane: 6, preavviso: 0, disdetta: 0 } });
  O.creaTabelleOrario(t.o.sql);
  assert.equal(leggi().regole.settimane, 6);
});

test('lezione fissa: oltre le 4 settimane l’ora è tenuta senza creare prenotazioni', () => {
  const t = archivio(), giulia = conStudente(t), marco = conStudente(t, 'marco');
  t.aula('/aula-orario-prenota', { studente: marco, email: 'marco@x.it', k: '2027-04-15T15', adesso: ADESSO });
  const r = t.aula('/aula-orario-inserisci', { adesso: ADESSO, tipo: 'individuale', corso: 'c-giulia', studente: giulia, g: '2027-01-14', h: 15, ripete: true });
  assert.equal(r.nuove.length, 4);
  assert.deepEqual(r.saltate, ['2027-04-15T15'], 'l’ora già di marco si segnala anche se lontana');
  const liberi = () => t.aula('/aula-orario-liberi', { studente: marco, adesso: ADESSO }).liberi;
  const k = '2027-05-20T15', q = t.aula('/aula-orario-quadro', { adesso: ADESSO });
  assert.ok(!liberi().includes(k) && liberi().includes('2027-05-20T16'));
  assert.deepEqual(q.fisse.filter((x) => x.k === k).map((x) => [x.nome, x.cognome]), [['giulia', 'Rossi']]);
  assert.equal(q.fisse[0].k, '2027-02-11T15', 'le prime quattro sono prenotazioni vere');
  assert.equal(t.aula('/aula-orario-prenota', { studente: marco, email: 'marco@x.it', k, adesso: ADESSO }).motivo, 'occupata');
  assert.ok(t.aula('/aula-orario-slot', { k, stato: 'chiuso', adesso: ADESSO }).errore);
  assert.deepEqual(t.pren('/pren-blocca', { id: 'l9', inizio: O.istanteDa(k), fine: O.istanteDa(k) + 3600e3, materia: 'analisi-1', nome: 'P', email: 'p@y.it', telefono: '3', universita: '', note: '', fatturazione: {}, rete: null, scadenza: ADESSO + 1 }), { ok: false, motivo: 'occupato' });
  t.aula('/aula-orario-fisso-togli', { id: r.fisso, g: '2027-01-14', tutte: true, adesso: ADESSO });
  assert.ok(liberi().includes(k), 'tolta la ripetizione, l’ora torna libera');
});

test('impegni di Google su un anno: richieste divise in tratti di 8 settimane, senza buchi', async () => {
  const vero = globalThis.fetch, tratti = [];
  globalThis.fetch = async (url, opz) => {
    if (String(url).includes('oauth2')) return Response.json({ access_token: 'x', expires_in: 3600 });
    const c = JSON.parse(opz.body); tratti.push([Date.parse(c.timeMin), Date.parse(c.timeMax)]);
    return Response.json({ calendars: { primary: { busy: [{ start: c.timeMin, end: c.timeMin }] } } });
  };
  try {
    const giorno = 864e5, a = ADESSO + 364 * giorno;
    const busy = await P.occupatoGoogle({ GOOGLE_CLIENT_ID: 'a', GOOGLE_CLIENT_SECRET: 'b' }, async () => ({ valore: 'r' }), ADESSO, a);
    assert.equal(busy.length, tratti.length);
    tratti.sort((x, y) => x[0] - y[0]);
    assert.deepEqual([tratti[0][0], tratti.at(-1)[1]], [ADESSO, a]);
    assert.ok(tratti.every(([x, y], i) => y - x <= 56 * giorno && (!i || x === tratti[i - 1][1])));
  } finally { globalThis.fetch = vero; }
});

test('registrato dal sito: una sola lezione prenotata alla volta fino al primo pagamento', () => {
  const t = archivio();
  const iscrivi = (codice, nome) => t.aula('/aula-iscrivi-link', { codice, email: nome + '@x.it', nome, cognome: 'Rossi', telefono: '3331112222', google: nome + '@gmail.com', fatturazione: {}, materia: 'Analisi 1', oggi: '2027-01-13' });
  const s = iscrivi('sito', 'sara'), l = iscrivi(t.aula('/aula-invito-individuali').codice, 'luca');
  const pren = (x, nome, k, adesso = ADESSO) => t.aula('/aula-orario-prenota', { studente: x.studente, email: nome + '@x.it', k, adesso });
  const limite = (x, nome, adesso = ADESSO) => t.aula('/aula-orario-liberi', { studente: x.studente, email: nome + '@x.it', adesso }).limite;
  assert.equal(limite(s, 'sara'), false);
  const prima = pren(s, 'sara', '2027-01-14T15');
  assert.equal(prima.ok, true); assert.equal(limite(s, 'sara'), true);
  assert.equal(pren(s, 'sara', '2027-01-14T16').motivo, 'prima');
  // disdetta: può riprenotare; a lezione cominciata può prenotare la successiva
  t.aula('/aula-orario-disdici', { id: prima.id, studente: s.studente, adesso: ADESSO });
  assert.equal(pren(s, 'sara', '2027-01-14T16').ok, true);
  assert.equal(limite(s, 'sara', O.istanteDa('2027-01-14T16') + 60000), false);
  // un pagamento registrato toglie il limite
  t.o.sql.exec("INSERT INTO aula_pagamenti (id, studente, corso, importo, data, fonte) VALUES ('p1', ?, ?, 40, '2027-01-13', 'stripe')", s.studente, s.corso);
  assert.equal(limite(s, 'sara'), false); assert.equal(pren(s, 'sara', '2027-01-14T17').ok, true);
  // chi arriva dal link mandato da Carmine non ha limite
  assert.equal(pren(l, 'luca', '2027-01-15T15').ok, true); assert.equal(pren(l, 'luca', '2027-01-15T16').ok, true);
});
