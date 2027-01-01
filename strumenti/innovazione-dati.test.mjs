// SQLite locale. Tutti gli importi e gli eventi in questo file sono dati di prova.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { analizzaDati } from '../worker/innovazione-dati.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'inn-dati-'));
after(() => rmSync(temp, { recursive: true, force: true }));
const bundle = join(temp, 'inn.mjs');
execFileSync(process.execPath, ['node_modules/rolldown/bin/cli.mjs', 'worker/innovazione.mjs', '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { creaTabelleInnovazione, archivioInnovazione } = await import(pathToFileURL(bundle));

function banco(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const o = {
    sql: { exec: (q,...p) => {
      if(!p.length && !/^SELECT/i.test(q.trim())){db.exec(q);return []}
      const stm=db.prepare(q);return stm.columns().length?stm.all(...p):(stm.run(...p),[]);
    } },
    righe: (q, ...p) => db.prepare(q).all(...p),
    riga: (q, ...p) => db.prepare(q).get(...p) ?? null,
  };
  creaTabelleInnovazione(o.sql);
  db.exec(`
    CREATE TABLE eventi (giorno TEXT, evento TEXT, materia TEXT, n INTEGER);
    CREATE TABLE visitatori (giorno TEXT, h TEXT);
    CREATE TABLE pagine (giorno TEXT, sezione TEXT, n INTEGER);
    CREATE TABLE ingressi (giorno TEXT, fonte TEXT, n INTEGER);
    CREATE TABLE utenti (email TEXT PRIMARY KEY, creato TEXT, fonte TEXT, fonte_conversione TEXT, campagna TEXT);
    CREATE TABLE acquisti (email TEXT, materia TEXT, importo REAL, valuta TEXT, creato TEXT);
    CREATE TABLE lezioni (materia TEXT, importo REAL, stato TEXT, creato TEXT);
    CREATE TABLE recensioni (voto INTEGER);`);
  const numeri = () => archivioInnovazione(o, '/inn-stato', {}).numeri;
  const analisi = () => analizzaDati(o, numeri());
  return { db, analisi, numeri };
}

test('incassi comprensivi di lezioni pagate, valute separate e finestra UTC esatta', (t) => {
  const { db, analisi, numeri } = banco(t);
  db.exec(`
    INSERT INTO acquisti VALUES ('a','analisi-1',20,'EUR',date('now','-29 days')), ('a','analisi-1',30,'USD',date('now')),
      ('b','analisi-1',40,'EUR',date('now','-30 days')), ('c','analisi-1',5,'eur',date('now','-59 days')),
      ('d','analisi-1',250,'EUR',date('now','-60 days'));
    INSERT INTO lezioni VALUES ('analisi-1',50,'pagata',date('now')),('analisi-1',30,'disdetta',date('now'));`);
  const a = analisi();
  assert.equal(numeri().acquisti.ultimi30[0].euro, 20);
  assert.equal(numeri().acquistiAltreValute.ultimi30[0].importo, 30);
  assert.equal(a.indicatori[0].valore, '70,00 €');
  assert.match(a.indicatori[0].nota, /Prima 45,00 €/);
  assert.match(a.contesto, /altre valute/);
  assert.match(a.contesto, /ROI non calcolabile/);
  assert.equal(a.segnali.length, 0);
});

test('la cassa di Analisi 1 resta visibile con 80 campagne più frequenti e nessun acquisto', (t) => {
  const { db, analisi } = banco(t);
  db.exec(`
    INSERT INTO eventi VALUES (date('now'),'tasto','analisi-1',25), (date('now'),'ap-clic','analisi-1',12),
      (date('now'),'fine-anteprima','analisi-1',8), (date('now','-31 days'),'tasto','analisi-1',50);
    INSERT INTO pagine VALUES(date('now'),'analisi-1/sblocca',35);
    INSERT INTO acquisti VALUES('a','analisi-1',19,'EUR',date('now','-32 days'));`);
  const inserisci = db.prepare("INSERT INTO eventi VALUES (date('now'),'campagna',?,99)");
  for (let i=0;i<80;i++) inserisci.run('campagna-' + i);
  const a = analisi();
  const v = a.segnali.find((s) => s.agente === 'Marco');
  assert.match(v.prova, /35 visite a Sblocca, 25 clic di acquisto, 0 righe di vendita/);
  assert.match(v.prova, /Prima 50 clic di acquisto e 1 riga/);
  assert.ok(a.contesto.length <= 3000);
  db.exec("INSERT INTO acquisti VALUES('a','analisi-1',10,'USD',date('now'))");
  assert.ok(!analisi().segnali.some((s) => s.agente === 'Marco'));
});

test('il controllo distingue fine anteprima, Sblocca e vendite su più materie', (t) => {
  const { db, analisi } = banco(t);
  db.exec(`
    INSERT INTO eventi VALUES (date('now'),'fine-anteprima','analisi-1',32), (date('now'),'tasto','analisi-2',4);
    INSERT INTO pagine VALUES (date('now'),'fisica-1/sblocca',58);`);
  const a = analisi();
  assert.ok(a.segnali.some((v) => v.agente === 'Nina' && v.titolo.includes('Analisi 1')));
  assert.ok(a.segnali.some((v) => v.agente === 'Sofia' && v.titolo.includes('Fisica 1')));
  assert.ok(!a.segnali.some((v) => v.agente === 'Marco'));
  for (const v of a.segnali) {
    for (const k of ['id','agente','titolo','testo','prova','conti','obiezione','verifica']) assert.ok(v[k]?.trim());
  }
});

test('Studio guidato aggrega ospiti e iscritti, senza interpretare test come persone', (t) => {
  const { db, analisi } = banco(t);
  db.exec(`
    INSERT INTO eventi VALUES
      (date('now'),'sg-inizia','fisica-1',20), (date('now','-29 days'),'sg-inizia-ospite','fisica-1',10),
      (date('now'),'sg-fine','fisica-1',3), (date('now'),'sg-fine-ospite','fisica-1',1),
      (date('now','-30 days'),'sg-inizia-ospite','fisica-1',25), (date('now','-60 days'),'sg-inizia','fisica-1',101);`);
  const s = analisi().segnali.find((s) => s.agente === 'Elena');
  assert.match(s.prova, /30 avvii e 4 conclusioni. Prima 25 avvii/);
  assert.doesNotMatch(s.prova, /studenti|persone/);
});

test('canali, campagne e iscrizioni senza esposizione di identificativi o duplicazione di importi', (t) => {
  const { db, analisi } = banco(t);
  db.exec(`
    INSERT INTO ingressi VALUES(date('now'),'Instagram',150), (date('now','-30 days'),'Instagram',70);
    INSERT INTO eventi VALUES(date('now'),'campagna','gruppo-riservato',110);
    INSERT INTO utenti VALUES ('segreto@example.invalid',date('now'),'Google','Instagram','gruppo-riservato');
    INSERT INTO acquisti VALUES ('segreto@example.invalid','analisi-1',30,'EUR',date('now')),
      ('segreto@example.invalid','analisi-2',50,'EUR',date('now')),('segreto@example.invalid','fisica-1',20,'USD',date('now'));`);
  const a = analisi();
  assert.doesNotMatch(JSON.stringify(a), /segreto|gruppo-riservato|@/);
  assert.match(a.contesto, /Instagram. 150 ingressi, prima 70/);
  assert.equal(a.indicatori.filter((x) => x.nota.includes('1 iscrizione, 1 acquirente digitale, 80,00 €')).length,2);
  assert.ok(!a.segnali.some((s) => s.agente === 'Giulia'));
});

test('una fonte libera resta anonima e dati insufficienti non generano una raccomandazione di spesa', (t) => {
  const { db, analisi } = banco(t);
  db.exec(`
    INSERT INTO ingressi VALUES(date('now'),'esempio@privato.invalid',120);
    INSERT INTO eventi VALUES(date('now'),'tasto','esempio@privato.invalid',30),
      (date('now'),'sg-inizia','esempio@privato.invalid',44), (date('now'),'campagna','campagna-privata',140);`);
  const a = analisi();
  assert.doesNotMatch(JSON.stringify(a), /esempio|campagna-privata|@/);
  assert.ok(a.segnali.some((s) => s.agente === 'Giulia' && /spesa pubblicitaria/.test(s.conti)));
});

test('un calo con volumi sufficienti viene segnalato. Un archivio incompleto non simula un calo', (t) => {
  const { db, analisi } = banco(t);
  for (let i=0;i<10;i++) db.exec("INSERT INTO acquisti VALUES('a','analisi-1',20,'EUR',date('now','-30 days'))");
  db.exec("INSERT INTO acquisti VALUES('a','analisi-1',150,'EUR',date('now'))");
  assert.match(analisi().segnali.find((v) => v.agente === 'Dario').conti, /50,00 €/);
  db.exec('DROP TABLE acquisti; DROP TABLE eventi; DROP TABLE lezioni;');
  const a = analisi();
  assert.equal(a.segnali.length, 0);
  assert.match(a.contesto, /Dati non disponibili/);
  assert.doesNotMatch(a.contesto, /NaN|Infinity|0,00 €|undefined/);
});

test('un calo marcato del rapporto tra articoli e clic richiede un controllo, senza dedurre perdite', (t) => {
  const { db, analisi } = banco(t);
  db.exec("INSERT INTO eventi VALUES(date('now'),'tasto','analisi-1',100),(date('now','-42 days'),'tasto','analisi-1',100)");
  for (let i=0;i<10;i++) db.exec("INSERT INTO acquisti VALUES('a','analisi-1',20,'EUR',date('now','-42 days'))");
  db.exec("INSERT INTO acquisti VALUES('b','analisi-1',40,'EUR',date('now'))");
  const s = analisi().segnali.find((s) => s.agente === 'Marco');
  assert.match(s.conti, /ogni 100 clic di acquisto sono passati da 10 a 1/);
  assert.match(s.obiezione, /clic ripetuti/);
});

test('la qualità si basa su voti storici aggregati e richiede un campione minimo', (t) => {
  const { db, analisi } = banco(t);
  db.exec('INSERT INTO recensioni VALUES(1)');
  assert.ok(!analisi().segnali.some((s) => s.id === 'qualita-recensioni'));
  for (let i=0;i<15;i++) db.exec('INSERT INTO recensioni VALUES(3)');
  assert.match(analisi().segnali.find((s) => s.id === 'qualita-recensioni').prova, /16 voti/);
});
