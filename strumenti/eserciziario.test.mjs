// Eserciziario: progressi ed EXP nell'archivio (worker/livelli.mjs), dati per la verifica (src/data/eserciziario).
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { compilaChiave, confronta, confrontaMulti } from '../worker/valuta.mjs';
import { PARTI_LIBERE_ESERCIZIARIO, PUNTI_ESERCIZIARIO } from '../src/data/eserciziario-regole.mjs';

// L'archivio importa dati in TypeScript e JSON: come negli altri test, si prepara un pacchetto con rolldown.
const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'eserciziario-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export { creaTabelleLivelli, abilita, progressi, esercizioRisolto } from ${JSON.stringify(join(root, 'worker/livelli.mjs'))};\nexport { creaTabelleSfide } from ${JSON.stringify(join(root, 'worker/sfide.mjs'))};\nexport { creaTabelleAvvisiLega } from ${JSON.stringify(join(root, 'worker/avvisi-lega.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { creaTabelleLivelli, creaTabelleSfide, creaTabelleAvvisiLega, abilita, progressi, esercizioRisolto } = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

function archivio() {
  const db = new DatabaseSync(':memory:');
  const sql = { exec: (testo, ...valori) => (valori.length ? db.prepare(testo).run(...valori) : db.exec(testo)) };
  creaTabelleLivelli(sql); creaTabelleSfide(sql); creaTabelleAvvisiLega(sql);
  sql.exec('CREATE TABLE utenti (email TEXT PRIMARY KEY, exp INTEGER DEFAULT 0, nome TEXT, lega INTEGER, soprannome TEXT, pubblico INTEGER, pid TEXT)');
  const ar = { sql, righe: (testo, ...valori) => db.prepare(testo).all(...valori), riga: (testo, ...valori) => db.prepare(testo).get(...valori) };
  const io = 'studente@test.invalid';
  sql.exec('INSERT INTO utenti (email) VALUES (?)', io);
  return { ar, io };
}
const risolto = (ar, io, id, extra = {}) => esercizioRisolto(ar, { email: io, id, materia: 'analisi-1', argomento: id.split('/')[1], lingua: 'it', ...extra });

test('gli esercizi dell’eserciziario non entrano nel conto degli esercizi da fare', () => {
  const { ar, io } = archivio();
  risolto(ar, io, 'analisi-1/limiti/4');
  risolto(ar, io, 'analisi-1/limiti/e37', { punti: 10 });
  risolto(ar, io, 'analisi-1/limiti/e120', { punti: 5 });
  risolto(ar, io, 'analisi-1/equazioni-differenziali/2'); // «/e» seguito da una lettera: è un esercizio da fare
  const p = progressi(ar, { email: io, materia: 'analisi-1', argomento: 'limiti' });
  assert.equal(p.argomenti.limiti.esercizi, 1);
  assert.equal(p.argomenti['equazioni-differenziali'].esercizi, 1);
  assert.deepEqual(p.dettaglio.esercizi, [4]);
  assert.deepEqual(p.dettaglio.eserciziario, [37, 120]);
  const a = abilita(ar, { email: io });
  assert.equal(a.materie['analisi-1'].argomenti.limiti.esercizi, 1);
});

test('gli EXP dell’eserciziario seguono il livello; gli esercizi da fare restano a 15', () => {
  const { ar, io } = archivio();
  assert.equal(risolto(ar, io, 'analisi-1/limiti/e1', { punti: PUNTI_ESERCIZIARIO[0] }).punti, 5);
  assert.equal(risolto(ar, io, 'analisi-1/limiti/e9', { punti: PUNTI_ESERCIZIARIO[1] }).punti, 10);
  assert.equal(risolto(ar, io, 'analisi-1/limiti/e16', { punti: PUNTI_ESERCIZIARIO[2] }).punti, 15);
  assert.equal(risolto(ar, io, 'analisi-1/limiti/3').punti, 15);
  assert.equal(risolto(ar, io, 'analisi-1/limiti/e1', { punti: 5 }).punti, 0); // la seconda volta niente EXP
  assert.equal(risolto(ar, io, 'analisi-1/limiti/e2', { punti: 500 }).punti, 15); // mai più di un esercizio da fare
  assert.equal(ar.riga('SELECT exp FROM utenti WHERE email = ?', io).exp, 5 + 10 + 15 + 15 + 15);
});

test('ogni esercizio ha traccia e risultato; le chiavi presenti si leggono, anche dopo il passaggio in JSON', () => {
  const base = join(root, 'src/data/eserciziario');
  const scrivi = (_k, v) => (v === Infinity ? '+inf' : v === -Infinity ? '-inf' : v);
  const leggi = (_k, v) => (v === '+inf' ? Infinity : v === '-inf' ? -Infinity : v);
  let n = 0, infiniti = 0;
  for (const materia of readdirSync(base)) for (const f of readdirSync(join(base, materia))) {
    const dati = JSON.parse(readFileSync(join(base, materia, f), 'utf8'));
    const numeri = new Set();
    dati.paragrafi.forEach((p) => {
      for (const g of p.gruppi) for (const e of g.esercizi) {
        n++;
        assert.ok(!numeri.has(e.n), `${materia}/${f}: numero ${e.n} ripetuto`); numeri.add(e.n);
        assert.ok([1, 2, 3].includes(e.l), `${materia}/${f} ${e.n}: livello`);
        assert.ok(e.t && e.r, `${materia}/${f} ${e.n}: traccia o risultato mancante`);
        if (!e.chiave) continue; // la pagina mostra solo il risultato: la chiave c'è dove serve ai controlli
        const k = JSON.parse(JSON.stringify(compilaChiave(e.chiave), scrivi), leggi);
        // La risposta giusta, scritta come la scriverebbe lo studente, deve risultare giusta; una diversa no.
        const giuste = k.campi.map((c) => (c.t === 'numero' ? (Number.isFinite(c.v) ? String(c.v) : c.v > 0 ? '+inf' : '-inf') : c.t === 'scelta' ? String(c.v) : null));
        if (k.campi.length === 1 && k.campi[0].t === 'numero') {
          const c = k.campi[0];
          if (!Number.isFinite(c.v)) infiniti++;
          assert.equal(confronta(giuste[0], { tipo: 'numero', v: c.v }), 'giusta', `${materia}/${f} ${e.n}`);
          assert.equal(confronta(Number.isFinite(c.v) ? String(c.v + 1) : c.v > 0 ? '-inf' : '+inf', { tipo: 'numero', v: c.v }), 'sbagliata', `${materia}/${f} ${e.n}: risposta diversa`);
        } else if (giuste.every((x) => x !== null)) {
          assert.equal(confrontaMulti(giuste, k).esito, 'giusta', `${materia}/${f} ${e.n}`);
        }
      }
    });
    assert.ok(dati.paragrafi.length > PARTI_LIBERE_ESERCIZIARIO, `${materia}/${f}: troppo poche parti`);
  }
  assert.ok(n > 0 && infiniti > 0);
});

test('nelle primitive la costante in fondo («+ c») si può scrivere; nelle altre funzioni no', () => {
  const primitiva = { tipo: 'funzione', e: 'x^2/2 + ln(abs(x))', primitiva: true };
  for (const scritta of ['x^2/2 + ln|x|', 'x^2/2 + ln|x| + c', 'x^2/2+ln(x)+C', 'x^2/2 + ln|x| + k', 'x^2/2 + ln|x| + 7']) assert.equal(confronta(scritta, primitiva), 'giusta', scritta);
  assert.equal(confronta('x^2 + ln|x| + c', primitiva), 'sbagliata');
  const derivata = { tipo: 'funzione', e: '3*cos(3*x)' };
  assert.equal(confronta('3cos(3x)', derivata), 'giusta');
  assert.equal(confronta('3cos(3x) + c', derivata), 'illeggibile');
  const caselle = compilaChiave({ campi: [{ e: 'Primitiva', t: 'funzione', v: 'x*ln(x) - x', primitiva: true }] });
  assert.equal(confrontaMulti(['x ln(x) - x + c'], caselle).esito, 'giusta');
});
