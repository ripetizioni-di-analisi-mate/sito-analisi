// Regali (worker/regali.mjs e modalità regalo di worker/stripe-digitale.mjs): pagamento, codice, email, apertura, rimborso.
// Stripe e Resend sono finti; l'archivio è SQLite in memoria.
import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { VERSIONE_CONDIZIONI } from '../src/data/consenso-digitale.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'regali-'));
after(() => rmSync(temp, { recursive: true, force: true }));
const entry = join(temp, 'entry.mjs'), bundle = join(temp, 'bundle.mjs');
writeFileSync(entry, `export * from ${JSON.stringify(join(root, 'worker/stripe-digitale.mjs'))};
export * from ${JSON.stringify(join(root, 'worker/regali.mjs'))};
export { archivioBenvenuto } from ${JSON.stringify(join(root, 'worker/benvenuto.mjs'))};`);
execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const m = await import(pathToFileURL(bundle));

const origine = 'https://esempio.test';
const fattura = { nome: 'Persona', cognome: 'Fittizia', indirizzo: 'Via Esempio 3', cap: '00100', comune: 'Roma', provincia: 'RM', paese: 'IT', cf: 'RSSMRA85M01H501Q' };
const CHI_PAGA = 'chi-paga@example.test', CHI_RICEVE = 'chi-riceve@example.test';

function banco(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  db.exec(`CREATE TABLE acquisti(email,materia,importo,valuta,transazione UNIQUE,creato);
    CREATE TABLE abilitazioni(email,materia,origine,creato,PRIMARY KEY(email,materia));
    CREATE TABLE utenti(email PRIMARY KEY);
    CREATE TABLE sconti_invito(email,id,usato);CREATE TABLE benvenuto(email,sconto_id,usato,codice,creato,pagina);
    CREATE TABLE email_automatiche(email,sconto,acquisto);`);
  for (const e of [CHI_PAGA, CHI_RICEVE, 'terzo@example.test']) db.prepare('INSERT INTO utenti VALUES (?)').run(e);
  const o = {
    sql: { exec: (q, ...p) => (p.length ? db.prepare(q).run(...p) : db.exec(q)) },
    righe: (q, ...p) => db.prepare(q).all(...p),
    riga: (q, ...p) => db.prepare(q).get(...p) ?? null,
    materieDi: (e) => db.prepare('SELECT materia FROM abilitazioni WHERE email=?').all(e).map((x) => x.materia),
    state: { storage: { transactionSync(f) { db.exec('BEGIN'); try { const v = f(); db.exec('COMMIT'); return v; } catch (e) { db.exec('ROLLBACK'); throw e; } } } },
  };
  m.creaTabelleStripeDigitale(o.sql);
  m.creaTabelleRegali(o.sql);
  const env = { STRIPE_SECRET_KEY: 'segreto-test', STRIPE_WEBHOOK_SECRET: 'firma-test', RESEND_API_KEY: 'resend-test', EMAIL_AVVISI: 'avvisi@example.test' };
  let collegato = CHI_PAGA;
  const posta = [], sessioni = new Map();
  const h = {
    MATERIE: [['analisi-1', 49], ['analisi-2', 55], ['precorso', 29]].map(([slug, prezzo]) => ({ slug, titolo: 'Materia ' + slug, attiva: true, prezzo })),
    VIDEOCORSI: [{ slug: 'analisi-1', titolo: 'Video Analisi 1', prezzo: 360, sblocca: ['analisi-1', 'precorso'] }],
    conMaterieDeiVideo(keys) { return [...new Set(keys.flatMap((k) => [k, ...(this.VIDEOCORSI.find((v) => 'video-' + v.slug === k)?.sblocca || [])]))]; },
    // chi compra per sé avrebbe il 10% del primo acquisto: nel regalo non si applica
    sconto: async () => ({ id: 'BENV-1', tipo: 'benvenuto', percentuale: 10 }),
    aDO: async (_, p, c = {}) => m.archivioStripeDigitale(o, p, c) ?? m.archivioRegali(o, p, c),
    utenteCollegato: async () => (collegato ? { email: collegato, materie: o.materieDi(collegato) } : null),
    dopoAcquistoMateria: async () => { throw new Error('non deve partire per un regalo'); },
    leggiCookie: () => null, leggiToken: async () => null,
  };
  t.mock.method(globalThis, 'fetch', async (u, opts) => {
    if (u === 'https://api.resend.com/emails') {
      const e = JSON.parse(opts.body);
      posta.push({ a: e.to[0], oggetto: e.subject, testo: e.text, chiave: opts.headers['Idempotency-Key'] });
      return Response.json({ id: 'em_' + posta.length });
    }
    if (u === 'https://api.stripe.com/v1/checkout/sessions') {
      const f = opts.body, ordine = f.get('metadata[ordine_digitale]'), id = 'cs_test_r' + (sessioni.size + 1);
      const sess = { id, url: 'https://checkout.stripe.com/c/pay/' + id, mode: 'payment', currency: 'eur', metadata: { ordine_digitale: ordine },
        client_reference_id: ordine, status: 'open', payment_status: 'unpaid', payment_intent: null,
        amount_total: Number(f.get('line_items[0][price_data][unit_amount]')), nome: f.get('line_items[0][price_data][product_data][name]') };
      sessioni.set(id, sess);
      return Response.json(sess);
    }
    const mm = new URL(u).pathname.match(/checkout\/sessions\/(cs_test_\w+)/);
    assert.ok(mm, String(u));
    return Response.json(sessioni.get(mm[1]));
  });
  const chiama = (p, corpo, metodo = 'POST') => m.gestisciAcquisti(new Request(origine + p, {
    method: metodo, headers: { origin: origine, 'content-type': 'application/json' }, body: metodo === 'POST' ? JSON.stringify(corpo) : undefined,
  }), env, p.split('?')[0], h);
  const regali = (p, corpo) => m.gestisciRegali(new Request(origine + p, corpo
    ? { method: 'POST', headers: { origin: origine, 'content-type': 'application/json' }, body: JSON.stringify(corpo) } : {}), env, p.split('?')[0], h);
  // paga un regalo dall'inizio alla fine e restituisce il codice
  async function paga(selezione, regalo) {
    const pre = await (await chiama('/api/acquisti/preventivo', { ...selezione, lingua: 'it', regalo: true })).json();
    const r = await chiama('/api/acquisti/checkout', { ...selezione, lingua: 'it', regalo, totaleAtteso: pre.totale, fatturazione: fattura,
      versioneCondizioni: VERSIONE_CONDIZIONI, condizioni: true });
    const d = await r.json();
    assert.equal(r.status, 200, JSON.stringify(d));
    const sess = [...sessioni.values()].at(-1);
    Object.assign(sess, { status: 'complete', payment_status: 'paid', payment_intent: 'pi_' + sess.id });
    const esito = await m.eventoDigitale(env, h, { type: 'checkout.session.completed', data: { object: sess } });
    assert.equal(esito.status, 200);
    const stato = await (await chiama('/api/acquisti/stato?session_id=' + sess.id, null, 'GET')).json();
    return { pre, sess, stato, codice: stato.destinazione.split('c=')[1] };
  }
  return { db, o, env, h, posta, sessioni, chiama, regali, paga, entra: (e) => { collegato = e; } };
}

test('dati del regalo: nome, consegna, email e data', () => {
  const ora = Date.parse('2026-12-21T10:00:00Z');
  assert.match(m.leggiRegalo({}, ora).errore, /tuo nome/);
  assert.match(m.leggiRegalo({ da: 'Anna' }, ora).errore, /come consegnare/);
  assert.match(m.leggiRegalo({ da: 'Anna', consegna: 'email', email: 'non-valida' }, ora).errore, /indirizzo email/);
  assert.match(m.leggiRegalo({ da: 'Anna', consegna: 'email', email: 'a@b.it', giorno: '2026-12-20' }, ora).errore, /già passata/);
  assert.match(m.leggiRegalo({ da: 'Anna', consegna: 'email', email: 'a@b.it', giorno: '2027-06-01' }, ora).errore, /al massimo/);
  assert.deepEqual(m.leggiRegalo({ da: ' Anna <b> ', a: 'Luca', messaggio: 'Auguri\r\nper l’esame', consegna: 'mano', email: 'ignorata@x.it' }, ora).dati,
    { da: 'Anna b', a: 'Luca', messaggio: 'Auguri\nper l’esame', consegna: 'mano' });
  // oggi vale come «subito»
  assert.equal(m.leggiRegalo({ da: 'Anna', consegna: 'email', email: 'A@B.it', giorno: '2026-12-21' }, ora).dati.giorno, undefined);
  assert.equal(m.leggiRegalo({ da: 'Anna', consegna: 'email', email: 'A@B.it', giorno: '2026-12-25' }, ora).dati.giorno, '2026-12-25');
  assert.equal(m.normalizzaCodiceRegalo('abcde-fghjk'), 'ABCDEFGHJK');
  assert.equal(m.normalizzaCodiceRegalo('ABCDE-FGHJ1'), ''); // 1 non è nell'alfabeto
});

test('regalo di una materia consegnato a mano: prezzo pieno, niente materiale a chi paga, apertura una volta sola', async (t) => {
  const b = banco(t);
  // chi paga ha già Analisi 1: per sé non potrebbe comprarla, come regalo sì
  b.db.prepare("INSERT INTO abilitazioni VALUES (?, 'analisi-1', 'manuale', 'x')").run(CHI_PAGA);
  const perSe = await b.chiama('/api/acquisti/preventivo', { tipo: 'materia', slug: 'analisi-1', lingua: 'it' });
  assert.equal(perSe.status, 400);
  const senzaDati = await b.chiama('/api/acquisti/checkout', { tipo: 'materia', slug: 'analisi-1', lingua: 'it', regalo: true, totaleAtteso: 4900,
    fatturazione: fattura, versioneCondizioni: VERSIONE_CONDIZIONI, condizioni: true });
  assert.equal(senzaDati.status, 400);
  const { pre, sess, stato, codice } = await b.paga({ tipo: 'materia', slug: 'analisi-1' }, { da: 'Anna', a: 'Luca', messaggio: 'In bocca al lupo', consegna: 'mano' });
  assert.equal(pre.totale, 4900); // nessun 10% del primo acquisto
  assert.equal(pre.regalo, true);
  assert.equal(sess.nome, 'Regalo · Materia analisi-1');
  assert.equal(stato.stato, 'pagato');
  assert.equal(stato.regalo, true);
  assert.match(codice, /^[A-Z2-9]{10}$/);
  // chi paga: nessuna materia nuova, vendita registrata a parte, sconto di benvenuto ancora suo
  assert.deepEqual(b.o.righe('SELECT materia,origine FROM abilitazioni WHERE email=?', CHI_PAGA).map((x) => ({ ...x })), [{ materia: 'analisi-1', origine: 'manuale' }]);
  assert.deepEqual(b.o.righe('SELECT materia,importo FROM acquisti').map((x) => ({ ...x })), [{ materia: 'regalo:analisi-1', importo: 49 }]);
  assert.equal(m.archivioBenvenuto(b.o, '/bv-stato', { email: CHI_PAGA }).spetta, true);
  // email: conferma a chi paga con il codice e avviso a Carmine; nessuna email al destinatario
  const conferma = b.posta.find((e) => e.a === CHI_PAGA);
  assert.match(conferma.oggetto, /regalo è pronto/);
  assert.ok(conferma.testo.includes(m.mostraCodiceRegalo(codice)));
  assert.ok(conferma.testo.includes('/regalo/biglietto?c=' + codice));
  assert.match(b.posta.find((e) => e.a === 'avvisi@example.test').oggetto, /Nuovo regalo/);
  assert.equal(b.posta.length, 2);
  // il webhook ripetuto non crea un secondo regalo
  await m.eventoDigitale(b.env, b.h, { type: 'checkout.session.completed', data: { object: sess } });
  assert.equal(b.o.riga('SELECT count(*) AS n FROM regali').n, 1);

  // pagina del regalo: chi paga vede come arriva, gli altri no
  const mio = await (await b.regali('/api/regalo?c=' + codice)).json();
  assert.equal(mio.da, 'Anna');
  assert.equal(mio.stato, 'attivo');
  assert.match(mio.mio.consegna, /consegni tu/);
  b.entra(null);
  const ospite = await b.regali('/api/regalo?c=' + codice.toLowerCase());
  assert.equal((await ospite.json()).mio, undefined);
  assert.equal((await b.regali('/api/regalo?c=AAAAAAAAAA')).status, 404);
  assert.equal((await b.regali('/api/regalo/riscatta', { codice })).status, 401);
  // apertura
  b.entra(CHI_RICEVE);
  const aperto = await (await b.regali('/api/regalo/riscatta', { codice })).json();
  assert.deepEqual(aperto, { ok: true, titolo: 'Materia analisi-1', destinazione: '/analisi-1' });
  assert.deepEqual({ ...b.o.riga('SELECT materia,origine FROM abilitazioni WHERE email=?', CHI_RICEVE) }, { materia: 'analisi-1', origine: 'regalo:' + codice });
  assert.equal((await b.regali('/api/regalo/riscatta', { codice })).status, 200); // di nuovo lo stesso account: già suo
  assert.equal((await (await b.regali('/api/regalo?c=' + codice)).json()).aperto, '/analisi-1');
  b.entra('terzo@example.test');
  const altro = await b.regali('/api/regalo/riscatta', { codice });
  assert.equal(altro.status, 409);
  assert.equal((await altro.json()).stato, 'riscattato');
  // rimborso completo: il regalo si annulla e il materiale esce dall'account di chi l'aveva aperto
  assert.equal(m.annullaRegaloDiOrdine(b.o, b.o.riga('SELECT ordine FROM regali').ordine), true);
  assert.deepEqual(b.o.materieDi(CHI_RICEVE), []);
  assert.deepEqual(b.o.materieDi(CHI_PAGA), ['analisi-1']);
  assert.equal((await (await b.regali('/api/regalo?c=' + codice)).json()).stato, 'annullato');
});

test('consegna per email: subito oppure nel giorno scelto', async (t) => {
  const b = banco(t);
  const { codice } = await b.paga({ tipo: 'materia', slug: 'analisi-2' }, { da: 'Anna', a: 'Luca', messaggio: 'Buon Natale', consegna: 'email', email: 'Luca@Example.test' });
  const email = b.posta.find((e) => e.a === 'luca@example.test');
  assert.match(email.oggetto, /Anna ti ha fatto un regalo/);
  assert.ok(email.testo.includes('/regalo?c=' + codice) && email.testo.includes('Buon Natale'));
  assert.doesNotMatch(email.testo, /chi-paga@/);
  // il controllo orario non la rimanda
  await m.inviaRegaliProgrammati(b.env, b.h.aDO);
  assert.equal(b.posta.filter((e) => e.a === 'luca@example.test').length, 1);

  const fra3 = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(Date.now() + 3 * 86400000);
  const dopo = await b.paga({ tipo: 'materia', slug: 'precorso' }, { da: 'Anna', consegna: 'email', email: 'sara@example.test', giorno: fra3 });
  assert.equal(b.posta.filter((e) => e.a === 'sara@example.test').length, 0);
  assert.match(b.posta.filter((e) => e.a === CHI_PAGA).at(-1).testo, /la mattina del/);
  // arrivato il giorno, parte al primo controllo
  b.db.prepare('UPDATE regali SET invio_da=? WHERE codice=?').run(Date.now() - 1000, dopo.codice);
  await m.inviaRegaliProgrammati(b.env, b.h.aDO);
  assert.equal(b.posta.filter((e) => e.a === 'sara@example.test').length, 1);
  // un regalo annullato prima della data non parte
  const terzo = await b.paga({ tipo: 'materia', slug: 'analisi-1' }, { da: 'Anna', consegna: 'email', email: 'ugo@example.test', giorno: fra3 });
  m.annullaRegaloDiOrdine(b.o, b.o.riga('SELECT ordine FROM regali WHERE codice=?', terzo.codice).ordine);
  b.db.prepare('UPDATE regali SET invio_da=? WHERE codice=?').run(Date.now() - 1000, terzo.codice);
  await m.inviaRegaliProgrammati(b.env, b.h.aDO);
  assert.equal(b.posta.filter((e) => e.a === 'ugo@example.test').length, 0);
});

test('più materie con lo sconto del pacchetto, videocorso, materiale già presente', async (t) => {
  const b = banco(t);
  const due = await b.paga({ tipo: 'materie', materie: ['analisi-1', 'analisi-2'] }, { da: 'Anna', consegna: 'mano' });
  assert.equal(due.pre.totale, Math.round(4900 * 0.85) + Math.round(5500 * 0.85));
  // chi riceve ha già Analisi 1: riceve solo Analisi 2
  b.db.prepare("INSERT INTO abilitazioni VALUES (?, 'analisi-1', 'stripe:vecchio', 'x')").run(CHI_RICEVE);
  b.entra(CHI_RICEVE);
  assert.equal((await (await b.regali('/api/regalo/riscatta', { codice: due.codice })).json()).destinazione, '/account');
  assert.deepEqual(b.o.righe('SELECT materia,origine FROM abilitazioni WHERE email=? ORDER BY materia', CHI_RICEVE).map((x) => x.origine),
    ['stripe:vecchio', 'regalo:' + due.codice]);

  b.entra(CHI_PAGA);
  const video = await b.paga({ tipo: 'videocorso', slug: 'analisi-1' }, { da: 'Anna', consegna: 'mano' });
  assert.equal(video.pre.totale, 36000);
  b.entra('terzo@example.test');
  assert.equal((await (await b.regali('/api/regalo/riscatta', { codice: video.codice })).json()).destinazione, '/account#videocorsi');
  assert.deepEqual(b.o.materieDi('terzo@example.test').sort(), ['analisi-1', 'precorso', 'video-analisi-1']);

  // chi ha già tutto non può aprirlo: il regalo resta valido per un altro account
  b.entra(CHI_PAGA);
  const doppio = await b.paga({ tipo: 'materia', slug: 'analisi-2' }, { da: 'Anna', consegna: 'mano' });
  b.entra(CHI_RICEVE);
  const no = await b.regali('/api/regalo/riscatta', { codice: doppio.codice });
  assert.equal(no.status, 409);
  assert.equal((await no.json()).stato, 'posseduto');
  assert.equal(b.o.riga('SELECT stato FROM regali WHERE codice=?', doppio.codice).stato, 'attivo');
});

for (const [lingua, titolo, consegna, account, gia] of [
  ['en', 'Mathematical Analysis 1', /recipient/, /Sign in/, /already been redeemed/],
  ['es', 'Cálculo I', /destinatario/, /Inicia sesión/, /Ya se ha canjeado/],
]) {
  test(`Biglietto, riscatto e accesso ripetuto in ${lingua} senza cambiare codice o messaggio`, async (t) => {
    const b = banco(t);
    const { codice } = await b.paga({ tipo: 'materia', slug: 'analisi-1' }, { da: 'Anna', a: 'Luca', messaggio: 'Buono studio!', consegna: 'mano' });
    const leggi = async () => (await b.regali(`/api/regalo?l=${lingua}&c=${codice}`)).json();
    const apri = async () => (await b.regali(`/api/regalo/riscatta?l=${lingua}`, { codice })).json();
    const biglietto = await leggi();
    assert.equal(biglietto.titolo, titolo);
    assert.deepEqual(biglietto.prodotti, [titolo]);
    assert.match(biglietto.mio.consegna, consegna);
    assert.equal(biglietto.messaggio, 'Buono studio!');
    b.entra(null);
    assert.equal((await leggi()).mio, undefined);
    assert.match((await apri()).errore, account);
    b.entra(CHI_RICEVE);
    assert.deepEqual(await apri(), { ok: true, titolo, destinazione: `/${lingua}/analisi-1` });
    assert.equal((await leggi()).aperto, `/${lingua}/analisi-1`);
    assert.equal((await (await b.regali('/api/regalo?c=' + codice)).json()).aperto, '/analisi-1');
    b.entra('terzo@example.test');
    assert.match((await apri()).errore, gia);
    assert.deepEqual(b.o.materieDi('terzo@example.test'), []);
  });
}

test('I videocorsi riscattati restano in italiano e rimandano all’account localizzato', async (t) => {
  const b = banco(t);
  const { codice } = await b.paga({ tipo: 'videocorso', slug: 'analisi-1' }, { da: 'Anna', consegna: 'mano' });
  b.entra(CHI_RICEVE);
  const video = await (await b.regali('/api/regalo/riscatta?l=en', { codice })).json();
  assert.equal(video.destinazione, '/en/account#videocorsi');
  assert.match(video.titolo, /in Italian/);
  const es = await (await b.regali('/api/regalo?l=es&c=' + codice)).json();
  assert.equal(es.aperto, '/es/account#videocorsi');
  assert.match(es.titolo, /en italiano/);
  assert.equal(es.prodotti.length, 1);
});
