// Aula: pagamenti con Stripe (carta o bonifico) e colori dei gruppi (worker/aula.mjs, worker/aula-stripe.mjs).
// SQLite in memoria e Stripe finto: nessuna chiamata vera.
//   node --test strumenti/aula-stripe.test.mjs
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'aula-stripe-'));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * as A from ${JSON.stringify(join(root, 'worker/aula.mjs'))};\nexport * as S from ${JSON.stringify(join(root, 'worker/aula-stripe.mjs'))};`);
execFileSync(process.execPath, [resolve(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { A, S } = await import(pathToFileURL(bundle));
const fetchVero = globalThis.fetch;
after(() => { globalThis.fetch = fetchVero; rmSync(temp, { recursive: true, force: true }); });

function archivio() {
  const db = new DatabaseSync(':memory:');
  const sql = { exec(q, ...p) { if (!p.length && q.trim().split(';').filter((x) => x.trim()).length > 1) { db.exec(q); return []; }
    const st = db.prepare(q); return /^\s*(SELECT|WITH)/i.test(q) ? st.all(...p.map((x) => x === undefined ? null : x)) : (st.run(...p.map((x) => x === undefined ? null : x)), []); } };
  const o = { sql, righe: (q, ...p) => [...sql.exec(q, ...p)], riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; } };
  A.creaTabelleAula(sql);
  const call = (path, c = {}) => JSON.parse(JSON.stringify(A.archivioAula(o, path, c)));
  return { o, sql, call };
}
const fatt = { nome: 'Anna', cognome: 'Rossi', indirizzo: 'Via Roma 1', cap: '81033', comune: 'Casal di Principe', provincia: 'CE', paese: 'IT', cf: 'RSSMRA85T10A562S' };

test('gruppi: verde sotto le 5 lezioni non pagate, arancione a 5, rosso oltre', () => {
  const { o, sql, call } = archivio();
  const g = call('/aula-crea-corso', { id: 'g', tipo: 'gruppo', nome: 'Gruppo', materia: 'Analisi 1', prezzo: 15, ogni: 5 });
  const s = call('/aula-iscrivi', { codice: g.corso.invito, email: 'anna@x.it', nome: 'Anna', cognome: 'Rossi', telefono: '333', fatturazione: fatt, oggi: '2026-12-01' }).studente;
  const giorniLezione = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-07', '2026-12-08'];
  const colori = [];
  for (const gg of giorniLezione) {
    call('/aula-entra', { corso: 'g', chi: 'docente', oggi: gg });
    const q = call('/aula-studente', { id: s, oggi: gg }).iscrizioni[0].quadro;
    colori.push([q.fatte, q.colore, q.dovuto]);
  }
  assert.deepEqual(colori.slice(0, 6), [[1, 'verde', 15], [2, 'verde', 30], [3, 'verde', 45], [4, 'verde', 60], [5, 'giallo', 75], [6, 'rosso', 90]]);
  // paga 10 lezioni: in regola con 3 lezioni di credito (7 fatte)
  call('/aula-paga', { corso: 'g', studente: s, importo: 150, fonte: 'manuale', oggi: '2026-12-08' });
  const q = call('/aula-studente', { id: s, oggi: '2026-12-08' }).iscrizioni[0].quadro;
  assert.equal(q.colore, 'verde'); assert.equal(q.credito, 3); assert.equal(q.dovuto, 0);
  // il vecchio pagamento «ogni 6» dei gruppi diventa 5, una volta sola
  sql.exec("INSERT INTO aula_corsi (id, tipo, nome, prezzo, ogni, invito) VALUES ('v', 'gruppo', 'Vecchio', 15, 6, 'INV')");
  sql.exec("DELETE FROM aula_impostazioni WHERE chiave = 'gruppi_ogni_5'");
  A.creaTabelleAula(sql);
  assert.equal(o.riga("SELECT ogni FROM aula_corsi WHERE id = 'v'").ogni, 5);
  sql.exec("UPDATE aula_corsi SET ogni = 6 WHERE id = 'v'");
  A.creaTabelleAula(sql);
  assert.equal(o.riga("SELECT ogni FROM aula_corsi WHERE id = 'v'").ogni, 6, 'la conversione non si ripete');
});

test('Stripe: pagina di pagamento, bonifico in attesa, arrivo del bonifico, carta, doppioni, ricontrollo', async () => {
  const { call } = archivio();
  const g = call('/aula-crea-corso', { id: 'g', tipo: 'gruppo', nome: 'Gruppo Analisi 1', materia: 'Analisi 1', prezzo: 15, ogni: 5 });
  const s = call('/aula-iscrivi', { codice: g.corso.invito, email: 'anna@x.it', nome: 'Anna', cognome: 'Rossi', telefono: '333', fatturazione: fatt, oggi: '2026-12-01' }).studente;
  for (const gg of ['2026-12-01', '2026-12-02', '2026-12-03']) call('/aula-entra', { corso: 'g', chi: 'docente', oggi: gg });
  const aDO = async (env, path, c = {}) => call(path, { ...c, oggi: '2026-12-03' });
  const fatture = [];
  const h = { aDO, origine: 'https://sito.test', emettiFattura: async (env, a, id) => { fatture.push(id); } };
  // il bonifico su Stripe è spento di base (16/12/2026): qui si prova acceso
  const env = { STRIPE_SECRET_KEY: 'sk_test', AULA_BONIFICO_STRIPE: '1' };
  const sessioni = new Map(), chiamate = [];
  let pi = { id: 'pi_1', status: 'requires_action', payment_method: { type: 'customer_balance' },
    next_action: { display_bank_transfer_instructions: { hosted_instructions_url: 'https://pay.stripe.test/istruzioni' } } };
  globalThis.fetch = async (u, init = {}) => {
    const url = new URL(String(u)), m = init.method || 'GET', corpo = new URLSearchParams(String(init.body || ''));
    chiamate.push([m, url.pathname, corpo]);
    const rispondi = (x) => new Response(JSON.stringify(x), { status: 200 });
    if (url.pathname === '/v1/customers' && m === 'POST') return rispondi({ id: 'cus_1' });
    if (url.pathname === '/v1/checkout/sessions' && m === 'POST') {
      const id = 'cs_test_' + (sessioni.size + 1);
      const x = { id, object: 'checkout.session', url: 'https://checkout.stripe.test/' + id, status: 'open', payment_status: 'unpaid',
        amount_total: Number(corpo.get('line_items[0][price_data][unit_amount]')), payment_intent: 'pi_1', metadata: { aula_pagamento: corpo.get('metadata[aula_pagamento]') } };
      sessioni.set(id, x); return rispondi(x);
    }
    if (url.pathname.startsWith('/v1/checkout/sessions/')) return rispondi(sessioni.get(url.pathname.split('/').pop()));
    if (url.pathname === '/v1/payment_intents/pi_1') return rispondi(pi);
    throw new Error('chiamata inattesa ' + url);
  };

  const studente = call('/aula-studente', { id: s, oggi: '2026-12-03' });
  const isc = studente.iscrizioni[0];
  // dati della fattura mancanti: niente pagamento
  const senza = await S.apriPagamento(env, h, { studente: { ...studente.studente, fatturazione: {} }, iscrizione: isc, lezioni: 3, email: 'anna@x.it' });
  assert.equal(senza.codice, 'dati');
  // 10 lezioni: 150 €, carta e bonifico, cliente Stripe creato una volta
  const r = await S.apriPagamento(env, h, { studente: studente.studente, iscrizione: isc, lezioni: 10, email: 'anna@x.it' });
  assert.match(r.url, /^https:\/\/checkout\.stripe\.test\//);
  const crea = chiamate.find(([m, p]) => m === 'POST' && p === '/v1/checkout/sessions')[2];
  assert.equal(crea.get('line_items[0][price_data][unit_amount]'), '15000');
  assert.equal(crea.get('payment_method_types[0]'), 'card');
  assert.equal(crea.get('payment_method_types[1]'), 'customer_balance');
  assert.equal(crea.get('payment_method_options[customer_balance][bank_transfer][type]'), 'eu_bank_transfer');
  assert.equal(crea.get('customer'), 'cus_1');
  assert.match(crea.get('success_url'), /corso-dal-vivo\?c=g&sessione=\{CHECKOUT_SESSION_ID\}$/);
  assert.equal(call('/aula-studente', { id: s }).studente.stripe, 'cus_1');
  const sid = [...sessioni.keys()][0];
  const ev = (type, x = {}) => ({ type, data: { object: { ...sessioni.get(sid), ...x } } });
  // avviso che non riguarda l'Aula
  assert.equal(await S.eventoAula(env, h, { type: 'checkout.session.completed', data: { object: { object: 'checkout.session', metadata: { ordine_digitale: 'x' } } } }), null);
  // lo studente sceglie il bonifico: in attesa, con il link alle istruzioni
  await S.eventoAula(env, h, ev('checkout.session.completed', { status: 'complete', payment_status: 'unpaid' }));
  let st = call('/aula-studente', { id: s });
  assert.equal(st.attesa.length, 1); assert.equal(st.attesa[0].istruzioni, 'https://pay.stripe.test/istruzioni'); assert.equal(st.attesa[0].importo, 150);
  assert.equal(st.pagamenti.length, 0); assert.equal(fatture.length, 0);
  // arriva il bonifico: pagamento registrato, fattura, una volta sola anche con avvisi doppi
  pi = { ...pi, status: 'succeeded', next_action: null };
  sessioni.set(sid, { ...sessioni.get(sid), status: 'complete', payment_status: 'paid' });
  await S.eventoAula(env, h, ev('checkout.session.async_payment_succeeded'));
  await S.eventoAula(env, h, ev('checkout.session.async_payment_succeeded'));
  await S.riconciliaAula(env, h);
  st = call('/aula-studente', { id: s, oggi: '2026-12-03' });
  assert.equal(st.pagamenti.length, 1); assert.equal(st.pagamenti[0].importo, 150); assert.equal(st.pagamenti[0].come, 'bonifico');
  assert.equal(st.attesa.length, 0); assert.equal(fatture.length, 1);
  assert.equal(st.iscrizioni[0].quadro.credito, 7, '10 lezioni pagate, 3 fatte');

  // carta: pagamento subito; il ricontrollo (ritorno dello studente) basta anche senza webhook
  pi = { id: 'pi_1', status: 'succeeded', payment_method: { type: 'card' } };
  await S.apriPagamento({ STRIPE_SECRET_KEY: 'sk_test' }, h, { studente: { ...studente.studente, stripe: 'cus_1' }, iscrizione: isc, lezioni: 2, email: 'anna@x.it' });
  const soloCarta = chiamate.filter(([m, p]) => m === 'POST' && p === '/v1/checkout/sessions')[1][2];
  assert.equal(soloCarta.get('payment_method_types[0]'), 'card');
  assert.equal(soloCarta.get('payment_method_types[1]'), null, 'senza AULA_BONIFICO_STRIPE solo carta');
  const sid2 = [...sessioni.keys()][1];
  sessioni.set(sid2, { ...sessioni.get(sid2), status: 'complete', payment_status: 'paid' });
  await S.riconciliaAula(env, h, { studente: s, sessione: sid2 });
  st = call('/aula-studente', { id: s });
  assert.equal(st.pagamenti.length, 2);
  assert.deepEqual(st.pagamenti.map((p) => p.come).sort(), ['bonifico', 'carta']);
  assert.equal(fatture.length, 2);
  assert.equal(chiamate.filter(([m, p]) => m === 'POST' && p === '/v1/customers').length, 1, 'un solo cliente Stripe');
  // sessione scaduta senza pagamento
  await S.apriPagamento(env, h, { studente: { ...studente.studente, stripe: 'cus_1' }, iscrizione: isc, lezioni: 1, email: 'anna@x.it' });
  const sid3 = [...sessioni.keys()][2];
  sessioni.set(sid3, { ...sessioni.get(sid3), status: 'expired' });
  await S.riconciliaAula(env, h);
  assert.equal(call('/aula-stripe-leggi', { sessione: sid3 }).r.stato, 'scaduto');
  assert.equal(call('/aula-studente', { id: s }).pagamenti.length, 2);
});
