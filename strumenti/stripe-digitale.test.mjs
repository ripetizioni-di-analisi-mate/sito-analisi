import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { riepilogoMaterie } from '../src/data/pacchetti.mjs';
import { VERSIONE_CONDIZIONI } from '../src/data/consenso-digitale.mjs';
import { allegatoContrattoDigitale } from '../worker/contratto-digitale.mjs';
import { archivioBenvenuto, scontoBenvenuto } from '../worker/benvenuto.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'stripe-digitale-'));
after(() => rmSync(temp, { recursive: true, force: true }));
const bundle = join(temp, 'stripe-digitale.mjs');
execFileSync(process.execPath, [
  join(root, 'node_modules/rolldown/bin/cli.mjs'),
  join(root, 'worker/stripe-digitale.mjs'),
  '--file',
  bundle,
  '--format',
  'esm',
  '--platform',
  'node',
  '--logLevel',
  'silent',
]);
const { creaTabelleStripeDigitale, archivioStripeDigitale, gestisciAcquisti, eventoDigitale, recuperaOrdiniDigitali, contaFattureMancanti, emettiFattureMancanti } =
  await import(pathToFileURL(bundle));
const fattura = {
  nome: 'Persona',
  cognome: 'Fittizia',
  indirizzo: 'Via Esempio 3',
  cap: '00100',
  comune: 'Roma',
  provincia: 'RM',
  paese: 'IT',
  cf: 'RSSMRA85M01H501Q',
};
const origine = 'https://esempio.test';

function banco(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec(`CREATE TABLE acquisti(email,materia,importo,valuta,transazione UNIQUE,creato);
    CREATE TABLE abilitazioni(email,materia,origine,creato,PRIMARY KEY(email,materia));
    CREATE TABLE sconti_invito(email,id,usato);CREATE TABLE benvenuto(email,sconto_id,usato);
    CREATE TABLE email_automatiche(email,sconto,acquisto);`);
  const o = {
    sql: { exec: (q, ...p) => (p.length ? db.prepare(q).run(...p) : db.exec(q)) },
    righe: (q, ...p) => db.prepare(q).all(...p),
    riga: (q, ...p) => db.prepare(q).get(...p),
    materieDi: (e) =>
      db
        .prepare('SELECT materia FROM abilitazioni WHERE email=?')
        .all(e)
        .map((x) => x.materia),
    state: {
      storage: {
        transactionSync(f) {
          db.exec('BEGIN');
          try {
            const v = f();
            db.exec('COMMIT');
            return v;
          } catch (e) {
            db.exec('ROLLBACK');
            throw e;
          }
        },
      },
    },
  };
  creaTabelleStripeDigitale(o.sql);
  const io = { email: 'studente@example.test', materie: [] },
    env = { STRIPE_SECRET_KEY: 'segreto-test', STRIPE_WEBHOOK_SECRET: 'firma-test', RESEND_API_KEY: 'resend-test', EMAIL_AVVISI: 'avvisi@example.test' };
  let sconto = null,
    messaggi = 0,
    avvisi = [],
    aperte = 0,
    statoErrore = 0;
  const richiesteStripe = [], ricevute = [];
  const sessioni = new Map(), statiPagamento = new Map();
  const h = {
    MATERIE: [
      ['analisi-1', 49],
      ['analisi-2', 55],
      ['precorso', 29],
    ].map(([slug, prezzo]) => ({ slug, titolo: slug, attiva: true, prezzo })),
    VIDEOCORSI: [
      { slug: 'analisi-1', titolo: 'Video Analisi 1', prezzo: 360, sblocca: ['analisi-1', 'precorso'] },
      { slug: 'analisi-2', titolo: 'Video Analisi 2', prezzo: 192, sblocca: ['analisi-2'] },
      {
        slug: 'analisi-1-e-2',
        titolo: 'Video Analisi 1 e 2',
        prezzo: 499,
        sblocca: ['analisi-1', 'analisi-2', 'precorso'],
        pacchettoDi: ['analisi-1', 'analisi-2'],
      },
    ],
    conMaterieDeiVideo(keys) {
      return [
        ...new Set(keys.flatMap((k) => [k, ...(this.VIDEOCORSI.find((v) => 'video-' + v.slug === k)?.sblocca || [])])),
      ];
    },
    sconto: async () => sconto,
    aDO: async (_, p, c = {}) => {
      if (p === '/aula-impostazione') { if (c.valore !== undefined) { impostazioni.set(c.chiave, c.valore); return { ok: true }; } return { valore: impostazioni.get(c.chiave) ?? null }; }
      return archivioStripeDigitale(o, p, c);
    },
    utenteCollegato: async () => ({ ...io, materie: o.materieDi(io.email) }),
    dopoAcquistoMateria: async () => {},
  };
  const fic = { chiamate: [], guasto: 0, documenti: 0 };
  const impostazioni = new Map();
  t.mock.method(globalThis, 'fetch', async (u, opts) => {
    if (String(u).startsWith('https://api-v2.fattureincloud.it')) {
      const url = new URL(u), m = opts?.method || 'GET', corpo = opts?.body ? JSON.parse(opts.body) : null;
      fic.chiamate.push([m, url.pathname, corpo]);
      if (fic.guasto) { fic.guasto--; return Response.json({ error: { message: 'guasto' } }, { status: 500 }); }
      if (url.pathname === '/user/companies') return Response.json({ data: { companies: [{ id: 7 }] } });
      if (url.pathname === '/c/7/issued_documents' && m === 'GET') return Response.json({ data: [{ id: 1, numeration: '',
        items_list: [{ name: 'Lezioni', vat: { id: 3 } }], payments_list: [{ payment_account: { id: 9 } }], ei_data: { vat_kind: 'I' } }] });
      if (url.pathname === '/c/7/entities/clients') return Response.json({ data: { id: 55 } });
      if (url.pathname === '/c/7/issued_documents' && m === 'POST') return Response.json({ data: { id: 100 + ++fic.documenti } });
      if (url.pathname.endsWith('/email') && m === 'GET') return Response.json({ data: { default_sender_email: { id: 2 }, subject: 'Fattura', body: 'Ciao' } });
      return Response.json({ data: {} });
    }
    if (u === 'https://api.resend.com/emails') {
      assert.doesNotMatch(opts.body, /RSSMRA|Via Esempio/);
      if (JSON.parse(opts.body).to[0] === 'avvisi@example.test') {
        avvisi.push({ chiave: opts.headers['Idempotency-Key'], oggetto: JSON.parse(opts.body).subject });
        return Response.json({ id: 'em_avviso' });
      }
      const ricevuta = JSON.parse(opts.body);
      ricevute.push(ricevuta);
      assert.ok(ricevuta.attachments[0].content.length > 100);
      assert.ok(ricevuta.text.includes(VERSIONE_CONDIZIONI));
      messaggi++;
      return Response.json({ id: 'em_test' });
    }
    if (u === 'https://api.stripe.com/v1/checkout/sessions') {
      aperte++;
      if (statoErrore) {
        const status = statoErrore;
        statoErrore = 0;
        return Response.json({ error: { message: 'test' } }, { status });
      }
      const f = opts.body;
      richiesteStripe.push(new URLSearchParams(f));
      const id = 'cs_test_x' + aperte,
        ordine = f.get('metadata[ordine_digitale]');
      assert.ok(f.get('cancel_url').includes(ordine));
      assert.equal(f.get('customer_email'), io.email);
      assert.equal(f.has('payment_method_types[0]'), false);
      assert.doesNotMatch(decodeURIComponent(f.toString()), /RSSMRA|Via Esempio/);
      const sess = {
        id,
        url: 'https://checkout.stripe.com/c/pay/' + id,
        mode: 'payment',
        currency: 'eur',
        metadata: { ordine_digitale: ordine },
        client_reference_id: ordine,
        status: 'open',
        payment_status: 'unpaid',
        payment_intent: null,
        amount_total: Number(f.get('line_items[0][price_data][unit_amount]')),
      };
      sessioni.set(id, sess);
      return Response.json(sess);
    }
    const url = new URL(u);
    const m = url.pathname.match(/checkout\/sessions\/(cs_test_\w+)(\/expire)?$/);
    assert.ok(m, u);
    const sess = sessioni.get(m[1]);
    if (m[2]) {
      if (sess.status !== 'open') return Response.json({ error: { message: 'Session is not open' } }, { status: 400 });
      sess.status = 'expired';
      return Response.json(sess);
    }
    assert.equal(url.searchParams.get('expand[]'), 'payment_intent');
    return Response.json({ ...sess, payment_intent: sess.payment_intent && {
      id: sess.payment_intent, status: statiPagamento.get(sess.payment_intent) || (sess.payment_status === 'paid' ? 'succeeded' : 'processing'),
    } });
  });
  const call = async (path, data) => {
    const req = new Request(origine + '/api/acquisti/' + path, {
      method: data ? 'POST' : 'GET',
      body: data ? JSON.stringify(data) : undefined,
      headers: { origin: origine, 'content-type': 'application/json' },
    });
    const r = await gestisciAcquisti(req, env, new URL(req.url).pathname, h);
    return { status: r.status, ...(await r.json()) };
  };
  return {
    fic,
    richiesteStripe,
    ricevute,
    db,
    o,
    io,
    env,
    h,
    call,
    sessioni,
    statiPagamento,
    sconto: (v) => {
      sconto = v;
    },
    messaggi: () => messaggi,
    avvisi: () => avvisi,
    aperte: () => aperte,
    simulaErrore: (v) => {
      statoErrore = v;
    },
  };
}
const acquista = (sel, totaleAtteso) => ({
  ...sel,
  totaleAtteso,
  condizioni: true,
  versioneCondizioni: VERSIONE_CONDIZIONI,
  fatturazione: fattura,
});
test('spagnolo: lo sconto, la fatturazione e il contratto restano quelli italiani', async (t) => {
  const b = banco(t);
  const sel = { tipo: 'materia', slug: 'analisi-1', lingua: 'es' };
  b.sconto({ id: 'id_locale', tipo: 'benvenuto', percentuale: 10 });
  const q = await b.call('preventivo', sel);
  assert.equal(q.totale, 4410);
  assert.equal(q.titolo, 'Cálculo I');
  const ordine = acquista(sel, q.totale);
  assert.equal((await b.call('checkout', { ...ordine, condizioni: false })).errore, 'Acepta las condiciones de venta para continuar.');
  assert.equal((await b.call('checkout', { ...ordine, totaleAtteso: 1 })).errore, 'El precio ha cambiado. Actualiza el resumen del pedido antes de pagar.');
  assert.equal((await b.call('stato?lingua=es')).errore, 'La sesión no es válida.');
  assert.equal((await b.call('checkout', ordine)).status, 200);
  const f = b.richiesteStripe[0];
  assert.equal(f.get('locale'), 'es');
  assert.equal(f.get('line_items[0][price_data][product_data][name]'), q.titolo);
  assert.equal(f.get('success_url'), origine + '/es/acquisto?session_id={CHECKOUT_SESSION_ID}');
  assert.equal(new URL(f.get('cancel_url')).pathname, '/es/acquisto');
  const registrato = JSON.parse(b.o.riga('SELECT ordine FROM ordini_stripe').ordine);
  assert.equal(registrato.lingua, 'it');
  assert.equal(registrato.titolo, 'analisi-1');
  const [s] = b.sessioni.values();
  assert.equal(s.amount_total, 4410);
  Object.assign(s, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_es' });
  const stato = await b.call('stato?session_id=' + s.id + '&lingua=es');
  assert.equal(stato.destinazione, '/es/account');
  assert.equal(stato.titolo, q.titolo);
  assert.equal(stato.stato, 'pagato');
  assert.equal(b.ricevute.length, 1);
  const email = b.ricevute[0];
  assert.equal(email.subject, 'Confirmación de compra · Cálculo I');
  assert.ok(email.text.includes('/es/account'));
  assert.ok(email.text.includes('/recesso?lingua=it'));
  assert.ok(email.html.includes('<html lang="es">'));
  assert.deepEqual(email.attachments, [allegatoContrattoDigitale('it', VERSIONE_CONDIZIONI)]);
});

test('spagnolo: pacchetti di materie e video, ritorno dopo pagamento fallito', async (t) => {
  const b = banco(t);
  const materie = { tipo: 'materie', materie: ['analisi-1', 'analisi-2'] };
  const q = await b.call('preventivo', { ...materie, lingua: 'es' });
  assert.equal(q.totale, (await b.call('preventivo', materie)).totale);
  assert.deepEqual(q.prodotti, ['Cálculo I', 'Cálculo II']);
  const video = await b.call('preventivo', { tipo: 'video', pacchetto: 'video-analisi', lingua: 'es' });
  assert.equal(video.totale, 49900);
  assert.equal(video.titolo, 'Paquete de videocursos de Análisis 1 y 2 (en italiano)');
  assert.deepEqual(video.prodotti, ['Videocurso de Análisis 1 y 2 (en italiano)']);
  await b.call('checkout', acquista({ tipo: 'materia', slug: 'analisi-1', lingua: 'es' }, 4900));
  const [s] = b.sessioni.values();
  Object.assign(s, { status: 'complete', payment_intent: 'pi_fallito' });
  await eventoDigitale(b.env, b.h, { type: 'checkout.session.async_payment_failed', data: { object: s } });
  assert.equal((await b.call('stato?session_id=' + s.id)).riprova, '/es/acquisto?tipo=materia&slug=analisi-1');
});

test('i corsi USA usano i prezzi italiani e sbloccano il corso acquistato', async (t) => {
  const b = banco(t);
  const sel = { tipo: 'materia', slug: 'hs-algebra-1', lingua: 'en' };
  assert.equal((await b.call('preventivo', { ...sel, slug: 'calculus-1' })).totale, 4900);
  assert.equal((await b.call('preventivo', { ...sel, slug: 'mechanics-of-materials' })).totale, 6500);
  assert.equal((await b.call('preventivo', sel)).totale, 2900);
  const ordine = {
    ...acquista(sel, 2900),
    fatturazione: { nome: 'Test', cognome: 'Student', indirizzo: '1 Example St', cap: '10001', comune: 'New York', provincia: 'NY', paese: 'US' },
  };
  assert.equal((await b.call('checkout', { ...ordine, totaleAtteso: 1 })).status, 409);
  assert.equal((await b.call('checkout', ordine)).status, 200);
  const s = [...b.sessioni.values()][0];
  assert.equal(s.amount_total, 2900);
  assert.equal(s.currency, 'eur');
  assert.deepEqual(b.o.materieDi(b.io.email), []);
  Object.assign(s, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_algebra' });
  const stato = await b.call('stato?session_id=' + s.id);
  assert.equal(stato.stato, 'pagato');
  assert.equal(stato.destinazione, '/us/high-school/algebra-1');
  assert.deepEqual(b.o.materieDi(b.io.email), ['hs-algebra-1']);
});
test('prezzi server, dati e consensi, doppio checkout, prova di pagamento ed esito riservato', async (t) => {
  const b = banco(t),
    sel = { tipo: 'materia', slug: 'analisi-1' };
  b.sconto({ id: 'id_locale', tipo: 'benvenuto', percentuale: 10 });
  const q = await b.call('preventivo', sel);
  assert.equal(q.totale, 4410);
  const ordine = acquista(sel, q.totale);
  for (const modifica of [{ fatturazione: {} }, { condizioni: false }, { totaleAtteso: 49 }])
    assert.ok((await b.call('checkout', { ...ordine, ...modifica })).status >= 400);
  const go = await b.call('checkout', ordine);
  assert.equal(go.status, 200);
  assert.equal((await b.call('checkout', ordine)).url, go.url);
  assert.equal((await b.call('checkout', acquista({ tipo: 'materia', slug: 'analisi-2' }, 4950))).status, 409);
  assert.equal(b.aperte(), 1);
  const s = [...b.sessioni.values()][0];
  assert.equal(b.o.materieDi(b.io.email).length, 0);
  Object.assign(s, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_uno' });
  const evento = { type: 'checkout.session.completed', data: { object: { ...s, amount_total: 1 } } };
  assert.equal((await eventoDigitale(b.env, b.h, evento)).status, 400);
  assert.equal(b.o.materieDi(b.io.email).length, 0);
  // Il ritorno autenticato riconcilia il pagamento anche prima del webhook.
  assert.equal((await b.call('stato?session_id=' + s.id)).stato, 'pagato');
  evento.data.object = s;
  assert.equal((await eventoDigitale(b.env, b.h, evento)).status, 200);
  assert.equal(b.o.riga('SELECT COUNT(*) n FROM acquisti').n, 1);
  assert.equal(b.messaggi(), 1);
  assert.deepEqual(b.o.materieDi(b.io.email), ['analisi-1']);
  b.io.email = 'altro@example.test';
  assert.equal((await b.call('stato?session_id=' + s.id)).status, 404);
});
test('bundle materie e video, accessi preesistenti conservati, abbandono e cancellazione', async (t) => {
  const b = banco(t);
  const materie = ['analisi-1', 'analisi-2'],
    sel = { tipo: 'materie', materie };
  assert.equal((await b.call('preventivo', sel)).totale, riepilogoMaterie(materie, b.h.MATERIE).totale);
  const first = await b.call('checkout', acquista(sel, 8840));
  assert.equal(first.status, 200);
  let s = [...b.sessioni.values()][0];
  const r = await b.call('annulla', { id: s.client_reference_id });
  assert.equal(r.stato, 'scaduto');
  assert.equal(b.o.riga('SELECT fatturazione FROM ordini_stripe').fatturazione, null);
  b.o.sql.exec('INSERT INTO abilitazioni VALUES (?,?,?,?)', b.io.email, 'precorso', 'manuale', '2026-11-09');
  const video = { tipo: 'video', pacchetto: 'video-analisi' };
  assert.equal((await b.call('preventivo', { tipo: 'videocorso', slug: 'analisi-2' })).totale, 19200);
  assert.equal((await b.call('checkout', acquista(video, 49900))).status, 200);
  s = [...b.sessioni.values()][1];
  Object.assign(s, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_due' });
  b.o.sql.exec("UPDATE ordini_stripe SET creato='2026-01-01' WHERE id=?", s.client_reference_id);
  await recuperaOrdiniDigitali(b.env, b.h);
  assert.equal(b.o.riga('SELECT origine FROM abilitazioni WHERE materia=?', 'precorso').origine, 'manuale');
  assert.deepEqual(b.o.materieDi(b.io.email), ['analisi-1', 'analisi-2', 'precorso', 'video-analisi-1-e-2']);
  assert.equal(b.o.riga('SELECT SUM(importo) n FROM acquisti').n, 499);
  assert.equal((await b.call('checkout', acquista({ tipo: 'videocorso', slug: 'analisi-1' }, 36000))).status, 400);
});

test('primo acquisto: 10% su una materia da sola per ogni account; sul pacchetto solo lo sconto del pacchetto', async (t) => {
  const b = banco(t);
  for (const colonna of ['creato', 'pagina', 'codice']) b.db.exec(`ALTER TABLE benvenuto ADD COLUMN ${colonna}`);
  // Sconto vero del primo acquisto (worker/benvenuto.mjs), anche per un account mai passato dalla barra.
  b.h.sconto = (io) => scontoBenvenuto(b.env, (_, p, c) => archivioBenvenuto(b.o, p, c), io);
  // Materia singola: 29 € → 26,10 €, con la riga dell'iscrizione.
  const una = await b.call('preventivo', { tipo: 'materia', slug: 'precorso' });
  assert.equal(una.totale, 2610);
  assert.equal(una.listino, 2900);
  assert.deepEqual(una.sconti, [{ tipo: 'benvenuto', percentuale: 10, importo: 290 }]);
  // Pacchetto al primo acquisto: 104 € → 88,40 € (−15%). Gli sconti non si sommano.
  const sel = { tipo: 'materie', materie: ['analisi-1', 'analisi-2'] };
  const q = await b.call('preventivo', sel);
  assert.equal(q.listino, 10400);
  assert.equal(q.totale, 8840);
  assert.deepEqual(q.sconti, [{ tipo: 'pacchetto', percentuale: 15, importo: 1560 }]);
  assert.equal((await b.call('checkout', acquista(sel, 7956))).status, 409);
  assert.equal((await b.call('checkout', acquista(sel, 8840))).status, 200);
  const s = [...b.sessioni.values()][0];
  assert.equal(s.amount_total, 8840);
  Object.assign(s, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_primo' });
  assert.equal((await b.call('stato?session_id=' + s.id)).stato, 'pagato');
  assert.deepEqual(b.o.materieDi(b.io.email), ['analisi-1', 'analisi-2']);
  assert.equal(Math.round(b.o.riga('SELECT SUM(importo) n FROM acquisti').n * 100), 8840);
  // Acquisto successivo: una materia da sola a prezzo pieno, nessuno sconto.
  const dopo = await b.call('preventivo', { tipo: 'materia', slug: 'precorso' });
  assert.equal(dopo.totale, 2900);
  assert.deepEqual(dopo.sconti, []);
});
test('primo acquisto di una materia con il 10%: lo sconto si usa una volta sola', async (t) => {
  const b = banco(t);
  for (const colonna of ['creato', 'pagina', 'codice']) b.db.exec(`ALTER TABLE benvenuto ADD COLUMN ${colonna}`);
  b.h.sconto = (io) => scontoBenvenuto(b.env, (_, p, c) => archivioBenvenuto(b.o, p, c), io);
  const sel = { tipo: 'materia', slug: 'analisi-1' };
  assert.equal((await b.call('preventivo', sel)).totale, 4410);
  assert.equal((await b.call('checkout', acquista(sel, 4410))).status, 200);
  const s = [...b.sessioni.values()][0];
  Object.assign(s, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_uno_solo' });
  assert.equal((await b.call('stato?session_id=' + s.id)).stato, 'pagato');
  assert.ok(b.o.riga('SELECT usato FROM benvenuto').usato);
  const dopo = await b.call('preventivo', { tipo: 'materia', slug: 'analisi-2' });
  assert.equal(dopo.totale, 5500);
  assert.deepEqual(dopo.sconti, []);
});

test('pagamento differito: attende senza riaprire Stripe, abilita e invia la conferma una volta sola', async (t) => {
  const b = banco(t);
  const ordine = acquista({ tipo: 'materia', slug: 'analisi-1' }, 4900);
  await b.call('checkout', ordine);
  const [s] = b.sessioni.values();
  const notifica = (type, object = s) => eventoDigitale(b.env, b.h, { type: 'checkout.session.' + type, data: { object } });
  Object.assign(s, { status: 'complete', payment_intent: 'pi_differito' });
  await notifica('completed');
  await notifica('async_payment_failed', { ...s, amount_total: 1 });
  assert.equal((await b.call('stato?session_id=' + s.id)).stato, 'in_elaborazione');
  assert.equal((await b.call('checkout', ordine)).sessione, s.id);
  assert.equal((await b.call('checkout', { ...ordine, fatturazione: { ...fattura, nome: 'Secondo' } })).sessione, s.id);
  assert.equal((await b.call('annulla', { id: s.client_reference_id })).stato, 'in_elaborazione');
  assert.equal(b.aperte(), 1);
  assert.deepEqual(b.o.materieDi(b.io.email), []);
  assert.equal(b.messaggi(), 0);
  s.payment_status = 'paid';
  await notifica('async_payment_succeeded');
  await notifica('async_payment_succeeded');
  await notifica('completed', { ...s, payment_status: 'unpaid' });
  await notifica('async_payment_failed', { ...s, payment_status: 'unpaid' });
  assert.equal((await b.call('stato?session_id=' + s.id)).stato, 'pagato');
  assert.deepEqual(b.o.materieDi(b.io.email), ['analisi-1']);
  assert.equal(b.o.riga('SELECT COUNT(*) n FROM acquisti').n, 1);
  assert.equal(b.messaggi(), 1);
  // avviso a Carmine: uno solo, con il prodotto e l'importo; i webhook ripetuti usano la stessa chiave
  assert.equal(b.avvisi().length, 1);
  assert.match(b.avvisi()[0].oggetto, /^Nuovo acquisto: .+ · 49,00\s?€$/);
  assert.match(b.avvisi()[0].chiave, /^avviso-carmine-digitale-/);
});

test('fallimento differito: webhook o recupero periodico sbloccano un nuovo acquisto della stessa selezione', async (t) => {
  const b = banco(t);
  const ordine = acquista({ tipo: 'materia', slug: 'analisi-1' }, 4900);
  await b.call('checkout', ordine);
  const [s] = b.sessioni.values();
  Object.assign(s, { status: 'complete', payment_intent: 'pi_fallito' });
  for (let i = 0; i < 2; i++)
    await eventoDigitale(b.env, b.h, { type: 'checkout.session.async_payment_failed', data: { object: s } });
  const esito = await b.call('stato?session_id=' + s.id);
  assert.equal(esito.stato, 'fallito');
  assert.equal(esito.riprova, '/acquisto?tipo=materia&slug=analisi-1');
  assert.equal(b.o.riga('SELECT fatturazione FROM ordini_stripe WHERE id=?', s.client_reference_id).fatturazione, null);
  assert.equal((await b.call('checkout', ordine)).status, 200);
  const seconda = [...b.sessioni.values()][1];
  Object.assign(seconda, { status: 'complete', payment_intent: 'pi_recuperato' });
  b.statiPagamento.set(seconda.payment_intent, 'requires_payment_method');
  b.o.sql.exec("UPDATE ordini_stripe SET creato='2026-01-01' WHERE id=?", seconda.client_reference_id);
  await recuperaOrdiniDigitali(b.env, b.h);
  assert.equal(b.o.riga('SELECT stato FROM ordini_stripe WHERE id=?', seconda.client_reference_id).stato, 'fallito');
  assert.deepEqual(b.o.materieDi(b.io.email), []);
  assert.equal(b.messaggi(), 0);
  assert.equal((await b.call('checkout', ordine)).status, 200);
  assert.equal(b.aperte(), 3);
});

test('requisiti aggiornati nel registro prima di aprire Stripe e riprova dopo errore certo del provider', async (t) => {
  const b = banco(t),
    sel = { tipo: 'materia', slug: 'analisi-1' };
  const ordine = acquista(sel, 4900);
  assert.equal((await b.call('checkout', { ...ordine, versioneCondizioni: 'superata' })).status, 409);
  b.simulaErrore(400);
  assert.equal((await b.call('checkout', ordine)).status, 502);
  const fallito = b.o.riga('SELECT * FROM ordini_stripe');
  assert.equal(fallito.stato, 'scaduto');
  assert.equal(fallito.fatturazione, null);
  assert.equal((await b.call('checkout', ordine)).status, 200);
  const aperto = b.o.riga("SELECT * FROM ordini_stripe WHERE stato='in_attesa'");
  const q = JSON.parse(aperto.ordine);
  assert.equal(q.versioneCondizioni, ordine.versioneCondizioni);
  assert.equal(q.consensoFornitura, undefined);
  assert.ok(Number.isFinite(Date.parse(aperto.consenso)));
  // Lo studente riceve l'accesso mentre è ancora sulla schermata dell'offerta.
  b.o.sql.exec('INSERT INTO abilitazioni VALUES (?,?,?,?)', b.io.email, 'video-analisi-1-e-2', 'paddle', '2026-11-09');
  const ad = (c) =>
    b.h.aDO(b.env, '/dig-apri', { id: crypto.randomUUID(), email: b.io.email, ordine: c, fatturazione: fattura });
  assert.deepEqual(await ad({ ...q, tipo: 'videocorso', chiavi: ['video-analisi-1'] }), { posseduto: true });
  b.o.sql.exec('INSERT INTO sconti_invito VALUES (?,?,?)', b.io.email, 'g', 'txn_vecchio');
  assert.deepEqual(await ad({ ...q, chiavi: ['analisi-2'], sconto: { id: 'g', tipo: 'premio' } }), { scontoUsato: true });
});

test('stesso acquisto con dati di fatturazione cambiati: il pagamento vecchio si chiude da solo', async (t) => {
  const b = banco(t),
    sel = { tipo: 'materia', slug: 'analisi-1' };
  const q = await b.call('preventivo', sel);
  const primo = await b.call('checkout', acquista(sel, q.totale));
  assert.equal(primo.status, 200);
  const cambiato = { ...acquista(sel, q.totale), fatturazione: { ...fattura, nome: 'Altro' } };
  const secondo = await b.call('checkout', cambiato);
  assert.equal(secondo.status, 200);
  assert.notEqual(secondo.url, primo.url);
  assert.equal(b.aperte(), 2);
  assert.equal([...b.sessioni.values()][0].status, 'expired');
});
test('«Tutti i PDF dei post» non si vende più: i PDF sono gratis con un account', async (t) => {
  const b = banco(t);
  const q = await b.call('preventivo', { tipo: 'post' });
  assert.equal(q.status, 400);
  assert.equal(b.aperte(), 0);
});
test('una materia aperta solo in demo si può comprare; una materia posseduta no', async (t) => {
  // demo di 24 ore (worker/demo.mjs): nella sessione la materia è fra le materie aperte, ma non è un acquisto
  const b = banco(t),
    sel = { tipo: 'materia', slug: 'analisi-2' };
  const sessione = { email: b.io.email, materie: ['analisi-2'], demo: [{ materia: 'analisi-2', scade: Date.now() + 3600000 }] };
  b.h.utenteCollegato = async () => sessione;
  const q = await b.call('preventivo', sel);
  assert.equal(q.status, 200);
  assert.equal(q.totale, 5500);
  delete sessione.demo;
  const gia = await b.call('preventivo', sel);
  assert.equal(gia.status, 400);
  assert.match(gia.errore, /Hai già accesso/);
});

test('fattura automatica dell\'acquisto: una sola, inviata allo SdI e al cliente; riprova dopo un guasto', async (t) => {
  const b = banco(t);
  Object.assign(b.env, { FIC_TOKEN: 'token-test', AULA_FIC_INVIO: '1', FATTURE_DIGITALI: '1', FATTURE_DIGITALI_DAL: '2000-01-01T00:00:00.000Z' });
  await b.call('checkout', acquista({ tipo: 'materia', slug: 'analisi-1' }, 4900));
  const [s] = b.sessioni.values();
  Object.assign(s, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_fattura' });
  b.fic.guasto = 1;
  await eventoDigitale(b.env, b.h, { type: 'checkout.session.completed', data: { object: s } });
  let r = b.o.riga('SELECT fattura, fattura_stato, fattura_tentativi FROM ordini_stripe');
  assert.equal(r.fattura, null); assert.match(r.fattura_stato, /^errore/); assert.equal(r.fattura_tentativi, 1);
  // il controllo orario riprova: fattura creata, inviata allo SdI e mandata al cliente
  await recuperaOrdiniDigitali(b.env, b.h);
  await eventoDigitale(b.env, b.h, { type: 'checkout.session.completed', data: { object: s } });
  await recuperaOrdiniDigitali(b.env, b.h);
  r = b.o.riga('SELECT fattura, fattura_stato FROM ordini_stripe');
  assert.equal(r.fattura, '101'); assert.equal(r.fattura_stato, 'inviata e mandata al cliente');
  const create = b.fic.chiamate.filter(([m, p]) => m === 'POST' && p === '/c/7/issued_documents');
  assert.equal(create.length, 1, 'una sola fattura');
  const doc = create[0][2].data;
  assert.equal(doc.items_list[0].gross_price, 49);
  assert.match(doc.items_list[0].name, /^Materiale digitale di studio: /);
  assert.equal(doc.entity.tax_code, fattura.cf); assert.equal(doc.entity.ei_code, '0000000');
  assert.equal(doc.ei_data.payment_method, 'MP08');
  assert.ok(b.fic.chiamate.some(([m, p]) => m === 'POST' && p === '/c/7/issued_documents/101/e_invoice/send'));
  const copia = b.fic.chiamate.find(([m, p]) => m === 'POST' && p === '/c/7/issued_documents/101/email');
  assert.equal(copia[2].data.recipient_email, b.io.email);
});

test('fattura automatica spenta o ordine precedente alla data di inizio: nessuna fattura', async (t) => {
  const b = banco(t);
  Object.assign(b.env, { FIC_TOKEN: 'token-test', FATTURE_DIGITALI: '1', FATTURE_DIGITALI_DAL: '2999-01-01T00:00:00.000Z' });
  await b.call('checkout', acquista({ tipo: 'materia', slug: 'analisi-1' }, 4900));
  const [s] = b.sessioni.values();
  Object.assign(s, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_vecchio' });
  await eventoDigitale(b.env, b.h, { type: 'checkout.session.completed', data: { object: s } });
  await recuperaOrdiniDigitali(b.env, b.h);
  assert.equal(b.fic.chiamate.length, 0);
});

test('fatture arretrate: data del pagamento, ordine di prova escluso, una sola fattura', async (t) => {
  const b = banco(t);
  Object.assign(b.env, { FIC_TOKEN: 'token-test', AULA_FIC_INVIO: '1', FATTURE_DIGITALI: '1', FATTURE_DIGITALI_DAL: '2999-01-01T00:00:00.000Z' });
  await b.call('checkout', acquista({ tipo: 'materia', slug: 'analisi-1' }, 4900));
  const [s] = b.sessioni.values();
  Object.assign(s, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_arretrato' });
  await eventoDigitale(b.env, b.h, { type: 'checkout.session.completed', data: { object: s } });
  const { id } = b.o.riga('SELECT id FROM ordini_stripe');
  b.o.sql.exec('UPDATE ordini_stripe SET pagato=? WHERE id=?', '2026-11-09T18:57:00.000Z', id);
  b.env.FATTURE_DIGITALI_DAL = '2026-10-31T23:00:00.000Z';
  b.env.FATTURE_DIGITALI_ESCLUSI = 'altro-ordine, ' + id;
  await recuperaOrdiniDigitali(b.env, b.h);
  await eventoDigitale(b.env, b.h, { type: 'checkout.session.completed', data: { object: s } });
  assert.equal(b.fic.chiamate.length, 0, 'ordine escluso: nessuna chiamata');
  b.env.FATTURE_DIGITALI_ESCLUSI = 'altro-ordine';
  await recuperaOrdiniDigitali(b.env, b.h);
  await recuperaOrdiniDigitali(b.env, b.h);
  const create = b.fic.chiamate.filter(([m, p]) => m === 'POST' && p === '/c/7/issued_documents');
  assert.equal(create.length, 1);
  assert.equal(create[0][2].data.date, '2026-11-09');
});

test('tasto «Emetti ora»: conta le mancanti, le emette una volta, un guasto non si ripete nello stesso clic', async (t) => {
  const b = banco(t);
  Object.assign(b.env, { FIC_TOKEN: 'token-test', AULA_FIC_INVIO: '1', FATTURE_DIGITALI: '1', FATTURE_DIGITALI_DAL: '2999-01-01T00:00:00.000Z' });
  await b.call('checkout', acquista({ tipo: 'materia', slug: 'analisi-1' }, 4900));
  const [s] = b.sessioni.values();
  Object.assign(s, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_ora' });
  await eventoDigitale(b.env, b.h, { type: 'checkout.session.completed', data: { object: s } });
  b.env.FATTURE_DIGITALI_DAL = '2000-01-01T00:00:00.000Z';
  assert.equal(await contaFattureMancanti(b.env, b.h), 1);
  b.fic.guasto = 1;
  assert.deepEqual(await emettiFattureMancanti(b.env, b.h), { fatte: 0, errori: 1 });
  assert.deepEqual(await emettiFattureMancanti(b.env, b.h), { fatte: 1, errori: 0 });
  assert.equal(await contaFattureMancanti(b.env, b.h), 0);
  assert.deepEqual(await emettiFattureMancanti(b.env, b.h), { fatte: 0, errori: 0 });
});
