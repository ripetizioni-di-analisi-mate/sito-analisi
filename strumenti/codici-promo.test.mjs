// Codici promozionali (worker/codici-promo.mjs): creazione, verifica e calcolo del prezzo nel riepilogo.
// Regola di Carmine del 09/12/2026: non si sommano agli altri sconti, vale il più alto; una volta per account.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'codici-promo-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * from ${JSON.stringify(join(root, 'worker/codici-promo.mjs'))};
export { preventivoDigitale, creaTabelleStripeDigitale } from ${JSON.stringify(join(root, 'worker/stripe-digitale.mjs'))};
export { MATERIE } from ${JSON.stringify(join(root, 'src/data/materie.ts'))};
export { VIDEOCORSI } from ${JSON.stringify(join(root, 'src/data/videocorsi.ts'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const m = await import(pathToFileURL(bundle));
after(() => rmSync(temp, { recursive: true, force: true }));

const db = new DatabaseSync(':memory:');
const o = {
  sql: { exec: (q, ...a) => (a.length ? db.prepare(q).run(...a) : db.exec(q)) },
  riga: (q, ...a) => db.prepare(q).get(...a),
  righe: (q, ...a) => db.prepare(q).all(...a),
};
m.creaTabelleCodiciPromo(o.sql);
m.creaTabelleStripeDigitale(o.sql);
const DO = (p, c) => m.archivioCodiciPromo(o, p, c);

const io = { email: 'utente-uno', materie: [] };
const analisi1 = m.MATERIE.find((x) => x.slug === 'analisi-1');
const h = (scontoMateria) => ({
  MATERIE: m.MATERIE, VIDEOCORSI: m.VIDEOCORSI, conMaterieDeiVideo: (k) => k,
  sconto: async () => scontoMateria,
  codicePromo: async (u, codice) => DO('/cp-verifica', { codice, email: u.email }),
});
const benvenuto = { id: 'BENV-1', tipo: 'benvenuto', percentuale: 10 };

test('creazione e verifica', () => {
  assert.equal(DO('/cp-crea', { codice: ' prova20 ', percentuale: 20 }).codice, 'PROVA20');
  assert.match(DO('/cp-crea', { codice: 'PROVA20', percentuale: 30 }).errore, /esiste già/);
  assert.match(DO('/cp-crea', { codice: 'X', percentuale: 30 }).errore, /3 a 30/);
  assert.match(DO('/cp-crea', { codice: 'TROPPO', percentuale: 95 }).errore, /fra 1% e 90%/);
  assert.deepEqual(DO('/cp-verifica', { codice: 'prova20', email: io.email }), { codice: 'PROVA20', percentuale: 20 });
  assert.equal(DO('/cp-verifica', { codice: 'NONCE', email: io.email }).errore, 'inesistente');
});

test('il codice più alto prende il posto del 10% di iscrizione', async () => {
  const q = await m.preventivoDigitale({ tipo: 'materia', slug: 'analisi-1', codice: 'prova20' }, io, h(benvenuto));
  const pieno = Math.round(analisi1.prezzo * 100);
  assert.equal(q.totale, Math.round(pieno * 0.8));
  assert.deepEqual(q.sconti.map((s) => s.tipo), ['codice']);
  assert.deepEqual(q.sconto, { id: 'PROMO:PROVA20', tipo: 'codice' });
  assert.equal(q.codice.stato, 'applicato');
});

test('un codice più basso lascia lo sconto già presente', async () => {
  DO('/cp-crea', { codice: 'POCO5', percentuale: 5 });
  const q = await m.preventivoDigitale({ tipo: 'materia', slug: 'analisi-1', codice: 'POCO5' }, io, h(benvenuto));
  assert.equal(q.totale, Math.round(Math.round(analisi1.prezzo * 100) * 0.9));
  assert.equal(q.sconto.id, 'BENV-1');
  assert.equal(q.codice.stato, 'inferiore');
});

test('sui pacchetti si confronta con lo sconto del pacchetto', async () => {
  DO('/cp-crea', { codice: 'GRANDE40', percentuale: 40 });
  const c = { tipo: 'materie', materie: ['analisi-1', 'analisi-2'] };
  const senza = await m.preventivoDigitale(c, io, h(null));
  const con = await m.preventivoDigitale({ ...c, codice: 'GRANDE40' }, io, h(null));
  assert.equal(con.totale, Math.round(senza.listino * 0.6));
  assert.ok(con.totale < senza.totale);
  const basso = await m.preventivoDigitale({ ...c, codice: 'POCO5' }, io, h(null));
  assert.equal(basso.totale, senza.totale);
});

test('scaduto, disattivato, già usato', async () => {
  DO('/cp-crea', { codice: 'BREVE', percentuale: 30, scade: Date.now() + 1000 });
  db.prepare("UPDATE codici_promo SET scade=? WHERE codice='BREVE'").run(Date.now() - 1);
  assert.equal(DO('/cp-verifica', { codice: 'BREVE', email: io.email }).errore, 'scaduto');
  DO('/cp-attivo', { codice: 'GRANDE40', attivo: false });
  const q = await m.preventivoDigitale({ tipo: 'materia', slug: 'analisi-1', codice: 'GRANDE40' }, io, h(null));
  assert.equal(q.codice.stato, 'inesistente');
  assert.equal(q.totale, Math.round(analisi1.prezzo * 100));
  db.prepare("INSERT INTO ordini_stripe (id,email,creato,stato,in_centesimi,ordine,consenso) VALUES ('o1',?,'x','pagato',1,?,'x')")
    .run(io.email, JSON.stringify({ sconto: { id: 'PROMO:PROVA20', tipo: 'codice' } }));
  assert.equal(DO('/cp-verifica', { codice: 'PROVA20', email: io.email }).errore, 'usato');
  assert.equal(DO('/cp-verifica', { codice: 'PROVA20', email: 'utente-due' }).percentuale, 20);
  assert.equal(DO('/cp-elenco', {}).righe.find((r) => r.codice === 'PROVA20').usi, 1);
});
