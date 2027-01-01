import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { creaCrediti, statoCrediti, prenotaCredito, registraCredito } from '../worker/innovazione-crediti.mjs';

const ora = Date.UTC(2027, 0, 15, 16, 20);
const esempio = { modello: 'gpt-6.2-sol', stato: 'completato', entrata: 7412, cache: 0, uscita: 451 };
function banco(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  const sql = { exec(q, ...p) {
    if (!p.length && !/^\s*SELECT/i.test(q)) return db.exec(q);
    const s = db.prepare(q);
    return s.columns().length ? s.all(...p) : (s.run(...p), []);
  } };
  creaCrediti(sql);
  return { sql, riga(q, ...p) { return sql.exec(q, ...p)[0]; } };
}

test('OpenAI · inizializzazione ripetibile, uso separato e stato senza cambio', t => {
  const o = banco(t);
  creaCrediti(o.sql);
  assert.deepEqual(statoCrediti(o, ora), {
    modello: 'GPT-6.2 Sol', dal: '2027-01-01', al: '2027-01-31', chiamate: 0,
    entrata: 0, cache: 0, uscita: 0, usd: 0, eur: 0, cambio: null, dataCambio: '',
    percentualeEur: 0, percentualeUsd: 0, limite: 10, blocco: '', incerti: 0
  });
  assert.ok(prenotaCredito(o, { id:'a', ora }).ok);
  assert.ok(registraCredito(o, { id:'a', ...esempio }).ok);
  const a = statoCrediti(o, ora);
  assert.equal(a.usd, 0.019334);
  assert.equal(a.percentualeUsd, a.usd / 5);
  assert.equal(a.eur, null);
  assert.equal(a.percentualeEur, null);
});

test('OpenAI · cambio BCE recente in USD per EUR, invalidità, scadenza e percentuali', t => {
  const o = banco(t);
  prenotaCredito(o, { id:'a', ora });
  registraCredito(o, { id:'a', ...esempio });
  const fx={ giorno:'2027-01-05', usd:1.25 };
  for (const [giorno, usd] of [['2027-02-29',1],['2027-01-16',1],['2027-01-01','1'],['2027-01-06',0],['2027-01-06',Infinity]]) {
    assert.equal(statoCrediti(o,ora,{giorno,usd}).cambio,null);
  }
  const a = statoCrediti(o, ora,fx);
  assert.equal(a.cambio, 1.25);
  assert.equal(a.dataCambio, '2027-01-05');
  assert.equal(a.eur, a.usd / 1.25);
  assert.equal(a.percentualeEur, a.eur / 5);
  const scaduto = statoCrediti(o, ora + 86400000,fx);
  assert.equal(scaduto.eur, null);
  assert.equal(scaduto.percentualeEur, null);
  assert.equal(scaduto.cambio, null);
});

test('OpenAI · cache letta e scritta, modello datato, niente arrotondamento per singola chiamata', t => {
  const o = banco(t);
  prenotaCredito(o, { id:'a', ora });
  assert.ok(registraCredito(o, { id:'a', ...esempio, modello:'gpt-6.2-sol-2026-12-01',
    entrata:1000, cache:400, scrittura30:100, scrittura12:200, uscita:100 }).ok);
  // 300*2 + 400*0.1 + 100*2.50 + 200*5 + 100*10 = 2890 microdollari.
  assert.equal(statoCrediti(o, ora).usd, 0.00289);
  prenotaCredito(o, { id:'b', ora });
  registraCredito(o, { id:'b', ...esempio, entrata:1, cache:1, uscita:0 });
  const a = statoCrediti(o, ora);
  assert.equal(a.usd, 0.0028901);
  assert.equal(a.cache,401);
  assert.equal(a.entrata,1001);
  assert.equal(a.uscita,100);
});

test('OpenAI · doppio clic e doppia registrazione non addebitano due volte', t => {
  const o = banco(t);
  assert.ok(registraCredito(o, { id:'a', ...esempio }).errore);
  assert.ok(prenotaCredito(o, { id:'a', ora }).ok);
  assert.ok(prenotaCredito(o, { id:'b', ora }).errore);
  assert.ok(prenotaCredito(o, { id:'a', ora }).errore);
  assert.ok(statoCrediti(o, ora).blocco);
  assert.ok(registraCredito(o, { id:'a', ...esempio }).ok);
  assert.ok(registraCredito(o, { id:'a', ...esempio }).ok);
  assert.ok(registraCredito(o, { id:'a', stato:'annullato' }).errore);
  assert.ok(prenotaCredito(o, { id:'a', ora }).errore);
  assert.ok(prenotaCredito(o, { id:'b', ora }).ok);
  assert.ok(registraCredito(o, { id:'b', stato:'annullato' }).ok);
  assert.ok(registraCredito(o, { id:'b', stato:'annullato' }).ok);
  const a = statoCrediti(o, ora);
  assert.equal(a.chiamate, 1);
  assert.equal(a.usd,0.019334);
  assert.equal(a.incerti,0);
  assert.equal(a.blocco,'');
});

test('OpenAI · una risposta mancante o fuori listino mantiene la riserva senza simulare consumi', t => {
  const o = banco(t);
  const casi = [{ entrata:0 }, { uscita:1601 }, { modello:'altro' }, { modello:'gpt-6.2-sol-2027-02-31' },
    { cache:10000 },{ cache:100, scrittura30:7300, scrittura12:13 },{ scrittura30:-1 },{ uscita:0.1 },
    { entrata:NaN }, { stato:'errore' }, { uscita:undefined }, { entrata:'14' }];
  for (const [i, caso] of casi.entries()) {
    const id = 'x-' + i;
    assert.ok(prenotaCredito(o, { id, ora }).ok);
    assert.ok(registraCredito(o, { id, ...esempio, ...caso }).errore);
  }
  assert.equal(statoCrediti(o, ora).incerti, casi.length);
  assert.equal(statoCrediti(o, ora).usd, 0);
});

test('OpenAI · tetto mensile inclusivo e nuovo mese indipendente', t => {
  const o = banco(t);
  for (let i=0; i<40; i++) {
    const id = 'p' + i;
    assert.ok(prenotaCredito(o, { id, ora }).ok);
    assert.ok(registraCredito(o, { id, stato:'incerto' }).ok);
  }
  const a = statoCrediti(o, ora);
  assert.equal(a.incerti,40);
  assert.equal(a.usd,0);
  assert.ok(a.blocco);
  assert.ok(prenotaCredito(o, { id:'extra', ora }).errore);
  // Una richiesta risolta libera soltanto la sua eccedenza residua.
  registraCredito(o, { id:'p0', ...esempio });
  assert.ok(prenotaCredito(o, { id:'extra', ora }).errore);
  registraCredito(o, { id:'p1', ...esempio });
  assert.ok(prenotaCredito(o, { id:'extra', ora }).ok);
  const dopo = statoCrediti(o, Date.UTC(2027,1,1));
  assert.equal(dopo.dal, '2027-02-01');
  assert.equal(dopo.al, '2027-02-28');
  assert.equal(dopo.usd,0);
  assert.equal(dopo.incerti,0);
  assert.equal(dopo.blocco,'');
});

test('OpenAI · prenotazione scaduta dopo 120 s, cambio di mese e risposta tardiva', t => {
  const o = banco(t);
  const fine = Date.UTC(2027,0,31,23,59,59);
  prenotaCredito(o, { id:'a', ora:fine });
  assert.ok(prenotaCredito(o, { id:'b', ora:fine+119999 }).errore);
  assert.ok(prenotaCredito(o, { id:'b', ora:fine+120000 }).ok);
  assert.equal(statoCrediti(o, fine).incerti,1);
  assert.ok(registraCredito(o, { id:'a', ...esempio }).ok);
  assert.equal(statoCrediti(o, fine+120000).usd,0);
  assert.equal(statoCrediti(o, fine).usd,0.019334);
  assert.equal(statoCrediti(o, fine).incerti,0);
});
