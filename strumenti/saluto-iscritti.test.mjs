// Prove di worker/saluto-iscritti.mjs: saluto di Carmine ai nuovi iscritti (flusso «saluto» delle email automatiche)
// e raccolta delle risposte arrivate con Cloudflare Email Routing. Nomi e indirizzi inventati.
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { leggiRisposta, soloRisposta, componiSaluto, INDIRIZZO_RISPOSTE } from '../worker/saluto-iscritti.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'saluto-iscritti-'));
const entry = join(tmp, 'entry.mjs'), bundle = join(tmp, 'bundle.mjs');
writeFileSync(entry, `export { Archivio, firmaToken, default as worker } from ${JSON.stringify(join(root, 'worker/index.mjs'))};`);
execFileSync(process.execPath, [join(root, 'node_modules/rolldown/bin/cli.mjs'), entry, '--file', bundle, '--format', 'esm', '--platform', 'node', '--logLevel', 'silent'], { cwd: root });
const { Archivio, firmaToken, worker } = await import(pathToFileURL(bundle));
after(() => rmSync(tmp, { recursive: true, force: true }));

const ORA = 3600000, GIORNO = 24 * ORA;
const SITO = 'https://ripetizionidianalisi.com';

function banco(t) {
  const db = new DatabaseSync(':memory:');
  t.after(() => db.close());
  let ora = Date.parse('2026-12-23T10:00:00Z');
  t.mock.method(Date, 'now', () => ora);
  const state = { storage: {
    sql: { exec(q, ...p) {
      if (!p.length && !/^\s*SELECT/i.test(q)) { db.exec(q); return []; }
      const statement = db.prepare(q);
      return statement.columns().length ? statement.all(...p) : Object.assign([], { rowsWritten: Number(statement.run(...p).changes) });
    } },
    getAlarm: async () => null,
    setAlarm: async () => {},
  } };
  const env = { RESEND_API_KEY: 'resend-simulato', CHIAVE_ACCESSO: 'chiave-simulata', ADMIN_PASSWORD: 'admin-simulata' };
  const ar = new Archivio(state, env);
  env.ARCHIVIO = { idFromName: () => 'locale', get: () => ({ fetch: (url, opts) => ar.fetch(new Request(url, opts)) }) };
  const ctx = { waitUntil() {} };
  const api = async (path, body = {}) => {
    const r = await ar.fetch(new Request('https://archivio' + path, { method: 'POST', body: JSON.stringify(body) }));
    assert.equal(r.status, 200);
    return r.json();
  };
  const utente = (email, { nome = 'Andrea', lingua = 'it', creato = ora } = {}) =>
    db.prepare('INSERT INTO utenti (email, nome, hash, lingua, creato, attivo) VALUES (?, ?, ?, ?, ?, ?)').run(email, nome, 'hash', lingua, new Date(creato).toISOString(), creato);
  const invii = [], blocchi = [];
  let esitoBlocco = null;
  t.mock.method(globalThis, 'fetch', async (url, op) => {
    if (url === 'https://api.resend.com/emails') {
      invii.push({ ...JSON.parse(op.body), key: op.headers['Idempotency-Key'] });
      return Response.json({ id: 'mail-' + invii.length });
    }
    if (url === 'https://api.resend.com/emails/batch') {
      const email = JSON.parse(op.body);
      blocchi.push({ email, key: op.headers['Idempotency-Key'] });
      return esitoBlocco ? esitoBlocco(email) : Response.json({ data: email.map((_, i) => ({ id: 'b' + i })) });
    }
    if (String(url).startsWith('https://api.resend.com/emails/mail-')) return Response.json({ last_event: 'delivered' });
    throw new Error('URL inatteso ' + url);
  });
  const giro = (giornaliero = false) => api('/em-esegui', { giornaliero, catalogo: {}, prove: {} });
  const posta = (a, da, grezzo) => worker.email({
    to: a, from: da, rawSize: grezzo.length, raw: new Response(Uint8Array.from(grezzo, (ch) => ch.charCodeAt(0) & 0xff)).body,
  }, env, ctx);
  const apri = (url, init) => worker.fetch(new Request(url, init), env, ctx);
  // Richieste della linguetta «Messaggi» della dashboard (worker/email-ora.mjs)
  const messaggi = async (azione, corpo = {}, { senzaAccesso, origine = SITO } = {}) => {
    const r = await apri(SITO + '/admin/risposte?messaggi=' + azione, { method: 'POST', body: JSON.stringify(corpo),
      headers: { origin: origine, 'content-type': 'application/json', ...(senzaAccesso ? {} : { cookie: 'admin=' + encodeURIComponent(await firmaToken(env, { admin: true, t: ora })) }) } });
    return r.status === 200 ? r.json() : r.status;
  };
  return { db, env, api, utente, invii, blocchi, messaggi, blocco(f) { esitoBlocco = f; }, giro, posta, apri, get ora() { return ora; }, avanza(ms) { ora += ms; } };
}

// «è» in UTF-8 dentro una stringa con un carattere per byte, come il messaggio grezzo che arriva al Worker
const utf8 = (s) => String.fromCharCode(...new TextEncoder().encode(s));
const RISPOSTA_GMAIL = [
  'From: Giulia Bianchi <giulia.bianchi@esempio.test>',
  'To: Carmine Tornincasa <' + INDIRIZZO_RISPOSTE + '>',
  'Subject: Re: Un saluto da Carmine',
  'Message-ID: <abc123@mail.esempio.test>',
  'Content-Type: multipart/alternative; boundary="confine"',
  '',
  '--confine',
  'Content-Type: text/plain; charset="UTF-8"',
  'Content-Transfer-Encoding: 8bit',
  '',
  utf8('Ciao Carmine, sto preparando Analisi 1 per l’appello di gennaio.'),
  utf8('Con i limiti vado bene, sugli integrali sono più indietro.'),
  '',
  'Giulia',
  '',
  'Il giorno mer 23 dic 2026 alle ore 12:05 Carmine Tornincasa <',
  'account@ripetizionidianalisi.com> ha scritto:',
  '',
  '> Ciao Giulia,',
  '> sono Carmine. Ho visto che ti sei iscritto a ripetizionidianalisi.com',
  '',
  '--confine',
  'Content-Type: text/html; charset="UTF-8"',
  '',
  '<div>Ciao Carmine</div><div class="gmail_quote">citazione</div>',
  '--confine--',
  '',
].join('\r\n');

test('della risposta si tiene solo quello che ha scritto lo studente', () => {
  const r = leggiRisposta(RISPOSTA_GMAIL, 'giulia.bianchi@esempio.test');
  assert.equal(r.email, 'giulia.bianchi@esempio.test');
  assert.equal(r.nome, 'Giulia Bianchi');
  assert.equal(r.oggetto, 'Re: Un saluto da Carmine');
  assert.equal(r.automatica, false);
  assert.match(r.testo, /^Ciao Carmine, sto preparando Analisi 1 per l’appello di gennaio\./);
  assert.match(r.testo, /sono più indietro\.\n\nGiulia$/);
  assert.doesNotMatch(r.testo, /ha scritto|sono Carmine/);
  assert.equal(soloRisposta('Va bene, grazie.\n\nOn Wed, 23 Dec 2026 at 12:05, Carmine <a@b.it> wrote:\n> Ciao'), 'Va bene, grazie.');
  assert.equal(soloRisposta('Grazie!\n\nInviato da iPhone\n\n> testo citato'), 'Grazie!');
  // chi scrive solo sotto il testo citato non viene perso
  assert.match(soloRisposta('> Ciao Giulia\nRispondo qui sotto: Fisica 1.'), /Fisica 1/);
});

test('le risposte automatiche non sono risposte degli studenti', () => {
  const auto = 'From: Luca <luca@esempio.test>\r\nSubject: Risposta automatica: Un saluto da Carmine\r\nAuto-Submitted: auto-replied\r\n\r\nSono fuori sede.';
  assert.equal(leggiRisposta(auto, 'luca@esempio.test').automatica, true);
  const rimbalzo = 'From: Mail Delivery Subsystem <mailer-daemon@esempio.test>\r\nSubject: Undeliverable\r\n\r\nNon consegnata.';
  assert.equal(leggiRisposta(rimbalzo, '').automatica, true);
});

test('il saluto ha il testo scelto, il tasto sopra il congedo e l’indirizzo di risposta', () => {
  const m = componiSaluto({ nome: 'Giulia Bianchi' }, SITO + '/promemoria/disattiva?t=x');
  assert.equal(m.subject, 'Un saluto da Carmine');
  assert.match(m.reply_to, new RegExp('<' + INDIRIZZO_RISPOSTE.replace('.', '\\.') + '>$'));
  assert.match(m.text, /^Ripetizioni di Analisi\n\nUn saluto da Carmine\n\nCiao Giulia,/);
  assert.ok(m.text.indexOf(SITO + '/orientamento') < m.text.indexOf('In bocca al lupo'));
  assert.ok(m.html.indexOf('Apri l’Orientamento') < m.html.indexOf('In bocca al lupo'));
  assert.match(m.text, /In bocca al lupo per l’esame,\n\nCarmine\n/);
});

test('il saluto nasce in pausa e, acceso, parte una volta sola a chi si iscrive dopo', async (t) => {
  const b = banco(t);
  const saluti = () => b.invii.filter((m) => m.reply_to);   // senza i promemoria di studio, che partono a parte
  b.utente('prima@esempio.test', { creato: b.ora - 2 * ORA });
  await b.giro(); await b.giro(true);
  assert.equal(saluti().length, 0, 'in pausa finché Carmine non lo accende');
  const stato = await b.api('/em-dashboard');
  assert.equal(stato.flussi.find((f) => f.tipo === 'saluto').attivo, false);
  assert.equal(stato.flussi.find((f) => f.tipo === 'saluto').disponibile, true);

  assert.deepEqual(await b.api('/em-interruttore', { tipo: 'saluto', attivo: true }), { ok: true });
  b.avanza(10 * 60000);
  b.utente('giulia@esempio.test', { nome: 'Giulia Bianchi' });
  b.utente('inglese@esempio.test', { lingua: 'en' });
  b.utente('compra@esempio.test');
  b.db.prepare('INSERT INTO abilitazioni (email, materia) VALUES (?, ?)').run('compra@esempio.test', 'analisi-1');
  b.utente('corso@esempio.test');
  b.db.prepare("UPDATE utenti SET corso = 'Corso dal vivo: Analisi 1' WHERE email = ?").run('corso@esempio.test');
  b.utente('senza-promemoria@esempio.test');
  b.db.prepare('UPDATE utenti SET promemoria = 0 WHERE email = ?').run('senza-promemoria@esempio.test');

  b.avanza(30 * 60000);
  await b.giro();
  assert.equal(saluti().length, 0, 'non prima di un’ora dall’iscrizione');
  b.avanza(45 * 60000);
  await b.giro();
  assert.equal(saluti().length, 1, 'solo la nuova iscritta in italiano senza materie');
  const m = saluti()[0];
  assert.deepEqual(m.to, ['giulia@esempio.test']);
  assert.equal(m.subject, 'Un saluto da Carmine');
  assert.match(m.from, /^Carmine Tornincasa <account@ripetizionidianalisi\.com>$/);
  assert.match(m.reply_to, new RegExp(INDIRIZZO_RISPOSTE.replace('.', '\\.')));
  assert.match(m.text, /Ciao Giulia,/);
  assert.match(m.headers['List-Unsubscribe'], /\/promemoria\/disattiva\?t=/);

  for (let i = 0; i < 5; i++) { b.avanza(ORA); await b.giro(); }
  b.avanza(GIORNO); await b.giro(true);
  assert.equal(saluti().length, 1, 'una sola volta, e mai a chi era iscritto prima dell’accensione');
  const dopo = await b.api('/em-dashboard');
  assert.equal(dopo.flussi.find((f) => f.tipo === 'saluto').inviate, 1);
  const storico = b.db.prepare("SELECT tipo, oggetto FROM email_inviate WHERE tipo = 'saluto'").all();
  assert.equal(storico.length, 1);
});

test('chi compra prima dell’invio non riceve il saluto', async (t) => {
  const b = banco(t);
  await b.api('/em-interruttore', { tipo: 'saluto', attivo: true });
  b.avanza(60000);
  b.utente('veloce@esempio.test');
  b.avanza(20 * 60000);
  b.db.prepare('INSERT INTO acquisti (email, materia, creato) VALUES (?, ?, ?)').run('veloce@esempio.test', 'analisi-1', new Date(b.ora).toISOString());
  b.avanza(2 * ORA);
  await b.giro();
  assert.equal(b.invii.length, 0);
});

test('le risposte arrivano in dashboard e si segnano come lette', async (t) => {
  const b = banco(t);
  b.utente('giulia.bianchi@esempio.test', { nome: 'Giulia' });
  await b.posta(INDIRIZZO_RISPOSTE, 'giulia.bianchi@esempio.test', RISPOSTA_GMAIL);
  await b.posta(INDIRIZZO_RISPOSTE, 'giulia.bianchi@esempio.test', RISPOSTA_GMAIL); // la stessa email consegnata due volte
  await b.posta(INDIRIZZO_RISPOSTE, 'luca@esempio.test', 'From: luca@esempio.test\r\nSubject: Fuori sede\r\nAuto-Submitted: auto-replied\r\n\r\nTorno a gennaio.');
  let e = await b.api('/saluto-elenco');
  assert.equal(e.nuove, 1);
  const { righe } = await b.api('/saluto-posta', { vista: 'nuove' });
  assert.equal(righe.length, 1);
  assert.equal(righe[0].email, 'giulia.bianchi@esempio.test');
  assert.equal(righe[0].nome, 'Giulia Bianchi');
  const c = await b.api('/saluto-conversazione', { email: 'giulia.bianchi@esempio.test' });
  assert.equal(c.materie, 0);
  assert.ok(c.iscritto);
  assert.equal(c.messaggi.length, 1);
  assert.match(c.messaggi[0].testo, /Analisi 1/);
  assert.equal((await b.api('/em-dashboard')).risposte.nuove, 1);

  // la pagina è riservata a chi ha fatto l'accesso alla dashboard
  const senza = await b.apri(SITO + '/admin/risposte', { redirect: 'manual' });
  assert.equal(senza.status, 302);
  const cookie = 'admin=' + encodeURIComponent(await firmaToken(b.env, { admin: true, exp: b.ora + ORA }));
  const pagina = await b.apri(SITO + '/admin/risposte', { headers: { cookie } });
  assert.equal(pagina.status, 200);
  const html = await pagina.text();
  assert.match(html, /Giulia Bianchi/);
  assert.match(html, /"email":"giulia\.bianchi@esempio\.test"/);
  assert.doesNotMatch(html, /Analisi 1 a/, 'nell’elenco ci sono solo nome e indirizzo, non il testo');
  assert.match(html, /In pausa<\/span> In pausa non parte nessun saluto/);

  const archivia = (origin) => b.apri(SITO + '/admin/risposte?risposta=archivia', { method: 'POST', body: JSON.stringify({ email: c.email, ultima: c.ultima }), headers: { cookie, origin, 'content-type': 'application/json' } });
  assert.equal((await archivia('https://altro.test')).status, 403);
  assert.equal((await (await archivia(SITO)).json()).ok, true);
  e = await b.api('/saluto-elenco');
  assert.equal(e.nuove, 0);
  assert.equal(e.totale, 1);

  // la posta degli ordini del sito dei corsi continua a seguire la sua strada
  await b.posta('ordini@ripetizionidianalisi.com', 'sconosciuto@esempio.test', 'From: x@esempio.test\r\nSubject: prova\r\n\r\nniente');
  assert.equal((await b.api('/saluto-elenco')).totale, 1);
});

// ---------- invio una tantum agli iscritti di prima (27/12/2026) ----------
const cookieAdmin = async (b) => 'admin=' + encodeURIComponent(await firmaToken(b.env, { admin: true, exp: b.ora + 30 * GIORNO }));
const modulo = async (b, campi) => b.apri(SITO + '/admin/risposte', {
  method: 'POST', body: new URLSearchParams(campi), headers: { cookie: await cookieAdmin(b), origin: SITO }, redirect: 'manual',
});

test('il saluto si manda anche agli iscritti di prima, scelti per periodo e con la conferma', async (t) => {
  const b = banco(t);
  const saluti = () => b.invii.filter((m) => m.reply_to);   // senza i promemoria di studio, che partono a parte
  b.utente('cinque@esempio.test', { creato: b.ora - 5 * GIORNO });
  b.utente('venti@esempio.test', { creato: b.ora - 20 * GIORNO });
  b.utente('sessanta@esempio.test', { creato: b.ora - 60 * GIORNO });
  b.utente('pagante@esempio.test', { creato: b.ora - 3 * GIORNO });
  b.db.prepare('INSERT INTO acquisti (email, materia, creato) VALUES (?, ?, ?)').run('pagante@esempio.test', 'analisi-1', new Date(b.ora).toISOString());
  b.utente('english@esempio.test', { creato: b.ora - 3 * GIORNO, lingua: 'en' });

  let e = await b.api('/saluto-elenco');
  assert.deepEqual(e.recenti, [{ giorni: 10, n: 1 }, { giorni: 30, n: 2 }, { giorni: 90, n: 3 }]);
  assert.equal(e.coda, 0);
  const html = await (await b.apri(SITO + '/admin/risposte', { headers: { cookie: await cookieAdmin(b) } })).text();
  assert.match(html, /Iscritti negli ultimi 30 giorni · 2 iscritti/);
  assert.match(html, /Iscritti negli ultimi 10 giorni · 1 iscritto</);

  // senza la casella di conferma non parte nulla
  const senza = await modulo(b, { azione: 'recenti', giorni: '30' });
  assert.equal(senza.headers.get('location'), SITO + '/admin/risposte?esito=conferma');
  assert.equal((await b.api('/saluto-elenco')).coda, 0);
  assert.deepEqual(await b.api('/saluto-recenti', { giorni: 7 }), { errore: 'Periodo non valido.' });

  const fatto = await modulo(b, { azione: 'recenti', giorni: '30', conferma: 'si' });
  assert.equal(fatto.headers.get('location'), SITO + '/admin/risposte?esito=coda-2');
  e = await b.api('/saluto-elenco');
  assert.equal(e.coda, 2);
  assert.equal(e.attivo, true, 'mettere in coda accende il saluto');
  assert.deepEqual(e.recenti, [{ giorni: 10, n: 0 }, { giorni: 30, n: 0 }, { giorni: 90, n: 1 }], 'chi è in coda non si conta due volte');

  await b.giro();
  assert.deepEqual(saluti().map((m) => m.to[0]), ['cinque@esempio.test', 'venti@esempio.test'], 'dal più recente');
  assert.match(saluti()[0].reply_to, /carmine@/);

  // un secondo invio sullo stesso periodo non aggiunge nessuno; quello più largo aggiunge solo chi mancava
  await modulo(b, { azione: 'recenti', giorni: '30', conferma: 'si' });
  assert.equal((await b.api('/saluto-elenco')).coda, 0);
  await modulo(b, { azione: 'recenti', giorni: '90', conferma: 'si' });
  b.avanza(ORA); await b.giro();
  assert.deepEqual(saluti().map((m) => m.to[0]), ['cinque@esempio.test', 'venti@esempio.test', 'sessanta@esempio.test']);
  e = await b.api('/saluto-elenco');
  assert.equal(e.inviati, 3);
  assert.equal(e.oggi, 3);
});

test('partono 20 saluti ogni ora, di giorno, senza limite al giorno, prima i nuovi iscritti', async (t) => {
  const b = banco(t);
  b.env.EMAIL_PAUSA_MS = '0';
  const saluti = () => b.invii.filter((m) => m.reply_to);   // senza i promemoria di studio, che partono a parte
  // 23 dicembre, le 11 in Italia. Il limite complessivo del sito (90 senza variabile) non ferma i saluti.
  for (let i = 0; i < 300; i++) b.utente(`vecchio${i}@esempio.test`, { creato: b.ora - (24 + i) * ORA });
  await b.api('/saluto-recenti', { giorni: 30 });
  await b.giro();
  assert.equal(saluti().length, 20, 'venti per ora');
  assert.equal(saluti()[0].to[0], 'vecchio0@esempio.test');
  b.avanza(30 * 60000); await b.giro(true);
  assert.equal(saluti().length, 20, 'un secondo giro nella stessa ora non ne aggiunge');

  b.utente('nuova@esempio.test', { nome: 'Nuova' });
  b.avanza(ORA + 60000); await b.giro();   // le 12:31
  assert.equal(saluti()[20].to[0], 'nuova@esempio.test', 'la nuova iscritta passa davanti alla coda');
  assert.equal(saluti().length, 40);

  for (let i = 0; i < 8; i++) { b.avanza(ORA); await b.giro(); }   // fino alle 20:31 in Italia
  assert.equal(saluti().length, 200, 'dieci ore da venti, nessun tetto del giorno');
  assert.equal(new Set(saluti().map((m) => m.to[0])).size, 200, 'una volta sola a persona');
  assert.equal((await b.api('/saluto-elenco')).coda, 101);
  const html = await (await b.apri(SITO + '/admin/risposte', { headers: { cookie: await cookieAdmin(b) } })).text();
  assert.match(html, /Partono 20 saluti ogni ora, prima i nuovi iscritti e poi la coda, che si svuota in circa un giorno\./);
  assert.doesNotMatch(html, /al massimo/);

  b.avanza(4 * ORA); await b.giro();   // mezzanotte e mezza
  b.avanza(4 * ORA); await b.giro();   // le 4:31
  assert.equal(saluti().length, 200, 'di notte nessun saluto');
  b.avanza(5 * ORA); await b.giro();   // le 9:31
  assert.equal(saluti().length, 220);

  // in pausa la coda resta ferma; «Svuota la coda» toglie chi non ha ancora ricevuto nulla
  await modulo(b, { azione: 'pausa' });
  b.avanza(ORA); await b.giro();
  assert.equal(saluti().length, 220);
  const svuota = await modulo(b, { azione: 'svuota' });
  assert.equal(svuota.headers.get('location'), SITO + '/admin/risposte?esito=tolti-81');
  const e = await b.api('/saluto-elenco');
  assert.equal(e.coda, 0);
  assert.equal(e.recenti[1].n, 81, 'chi è stato tolto dalla coda si può rimettere');
  await modulo(b, { azione: 'accendi' });
  b.avanza(ORA); await b.giro();
  assert.equal(saluti().length, 220);
});

// ---------- messaggi modificabili e «Manda ora» (27/12/2026, worker/email-regole.mjs e worker/email-ora.mjs) ----------
const mandaTutto = async (b, corpo) => {
  const p = await b.messaggi('prepara', corpo);
  if (p.errore) return p;
  let r = p;
  for (let i = 0; i < 20 && !r.lotto.chiuso; i++) { r = await b.messaggi('invia', { id: p.lotto.id }); if (r.errore) return r; }
  return r;
};

test('messaggi: solo l’amministratore, dalla dashboard', async (t) => {
  const b = banco(t);
  assert.equal(await b.messaggi('quadro', {}, { senzaAccesso: true }), 401);
  assert.equal(await b.messaggi('quadro', {}, { origine: 'https://altro.test' }), 403);
  assert.equal(await b.messaggi('inventata'), 404);
  const q = await b.messaggi('quadro');
  assert.deepEqual(Object.keys(q.messaggi), ['studio', 'saluto', 'lega', 'offerta', 'auguri']);
  assert.deepEqual(q.messaggi.studio.valori, { fasce: [{ dal: 1, al: 30, n: 5, m: 7 }, { dal: 31, al: 56, n: 1, m: 2 }], giorni: [1, 2, 3, 4, 5, 6, 7], dalle: 8, alle: 21 });
  assert.deepEqual(q.messaggi.studio.partenza, q.messaggi.studio.valori);
  assert.equal(q.messaggi.offerta.attivo, null);
});

test('il testo del saluto si cambia, si prova e torna originale', async (t) => {
  const b = banco(t);
  b.env.EMAIL_AVVISI = 'titolare@esempio.test';
  const nuovo = { chiave: 'saluto', oggetto: 'Benvenuto {nome}', testo: 'Ciao {nome},\n\nquesto è un testo nuovo.\n\nA presto,\nCarmine' };
  assert.match((await b.messaggi('testo', { ...nuovo, testo: 'Ciao {cognome}' })).errore, /\{cognome\}/);
  assert.match((await b.messaggi('testo', { ...nuovo, oggetto: ' ' })).errore, /oggetto/);
  assert.equal((await b.messaggi('testo', { ...nuovo, chiave: 'inventata' })).errore, 'Messaggio non trovato.');
  assert.equal((await b.messaggi('anteprima', nuovo)).subject, 'Benvenuto Andrea');
  assert.equal((await b.messaggi('prova', nuovo)).ok, true);
  assert.deepEqual(b.invii[0].to, ['titolare@esempio.test']);
  assert.ok((await b.messaggi('testo', nuovo)).mio);
  await b.messaggi('interruttore', { tipo: 'saluto', attivo: true });
  b.utente('giulia@esempio.test', { nome: '' });
  b.avanza(2 * ORA); await b.giro();
  const m = b.invii.at(-1);
  assert.equal(m.subject, 'Benvenuto');
  assert.match(m.text, /Ciao,\n\nquesto è un testo nuovo\./);
  assert.equal(m.text.match(/Carmine/g).length, 1, 'la firma compare una volta sola');
  assert.equal((await b.messaggi('testo', { chiave: 'saluto', originale: true })).ok, true);
  assert.deepEqual((await b.messaggi('quadro')).testi, {});
});

test('le regole del saluto valgono dal giro dopo', async (t) => {
  const b = banco(t);
  await b.messaggi('interruttore', { tipo: 'saluto', attivo: true });
  assert.equal((await b.messaggi('regole', { tipo: 'saluto', regole: { attesa: 90 } })).errore, 'Le ore di attesa vanno da 1 a 72.');
  assert.equal((await b.messaggi('regole', { tipo: 'saluto', regole: { attesa: 3, oraria: 10, dalle: 17, alle: 21 } })).regole.oraria, 10);
  for (let i = 0; i < 25; i++) b.utente(`n${i}@esempio.test`);
  b.avanza(2 * ORA); await b.giro(); // 13 in Italia, attesa non passata
  b.avanza(2 * ORA); await b.giro(); // 15 in Italia: attesa passata, orario no
  assert.equal(b.invii.length, 0);
  b.avanza(2 * ORA); await b.giro(); // 17 in Italia
  assert.equal(b.invii.length, 10);
});

test('manda ora: parte al numero scelto, dal più recente, una volta sola, anche a chi era in coda', async (t) => {
  const b = banco(t);
  b.env.EMAIL_MAX_GIORNO = '1500';
  for (let i = 0; i < 140; i++) b.utente(`s${String(i).padStart(3, '0')}@esempio.test`, { creato: b.ora - i * ORA });
  b.db.prepare('UPDATE utenti SET sospeso = ? WHERE email = ?').run('2026-12-20', 's001@esempio.test');
  b.db.prepare('UPDATE utenti SET promemoria = 0 WHERE email = ?').run('s002@esempio.test');
  await b.api('/saluto-recenti', { giorni: 10 }); // tutti in coda, nessuno ancora raggiunto
  const g = (await b.messaggi('quadro')).messaggi.saluto.gruppi[0];
  assert.deepEqual([g.tutti, g.liberi], [138, 138]);
  const r = await mandaTutto(b, { tipo: 'saluto', gruppo: 'i10', quante: 120 });
  assert.deepEqual([r.lotto.inviate, r.lotto.totale, r.lotto.chiuso], [120, 120, true]);
  assert.deepEqual(b.blocchi.map((x) => x.email.length), [100, 20]);
  assert.equal(b.blocchi[0].email[0].to[0], 's000@esempio.test');
  assert.equal(b.blocchi[0].email[0].reply_to.includes(INDIRIZZO_RISPOSTE), true);
  assert.ok(b.blocchi[0].email[0].headers['List-Unsubscribe']);
  const raggiunti = new Set(b.blocchi.flatMap((x) => x.email.map((m) => m.to[0])));
  assert.equal(raggiunti.size, 120);
  assert.ok(!raggiunti.has('s001@esempio.test') && !raggiunti.has('s002@esempio.test'));
  // Il giro automatico manda solo a chi resta.
  b.avanza(ORA); await b.giro();
  const saluti = b.invii.filter((m) => m.subject === 'Un saluto da Carmine');
  assert.equal(saluti.length, 18);
  for (const m of b.invii) assert.ok(!raggiunti.has(m.to[0]));
  const s = await b.messaggi('storico', { giorni: '7', modo: 'ora' });
  assert.deepEqual([s.totale, s.invii[0].modo], [120, 'ora']);
  assert.equal((await b.messaggi('storico', { giorni: '7', modo: 'sola', tipo: 'saluto' })).totale, 18);
  assert.match((await b.messaggi('prepara', { tipo: 'saluto', gruppo: 'i10', quante: 5 })).errore, /non c’è nessuno|24 ore/);
});

test('manda ora: chi ha già avuto il saluto resta fuori da gruppi, elenco e invii, e il quadro dice quanti sono', async (t) => {
  const b = banco(t);
  await b.messaggi('interruttore', { tipo: 'saluto', attivo: false });
  for (const e of ['avuto', 'registro', 'nuovo']) b.utente(e + '@esempio.test', { creato: b.ora - 2 * GIORNO });
  b.db.prepare("INSERT INTO email_automatiche (id, email, tipo, evento, materia, prossimo, scadenza, stato, inviato) VALUES ('x', 'avuto@esempio.test', 'saluto', 'iscrizione', '', 1, 2, 'inviata', ?)").run(b.ora - GIORNO);
  // Partito, ma rimasto soltanto nel registro degli invii.
  b.db.prepare("INSERT INTO email_inviate (id, tipo, email, inviato) VALUES ('y', 'saluto', 'registro@esempio.test', ?)").run(b.ora - 3 * GIORNO);
  const g = (await b.messaggi('quadro')).messaggi.saluto.gruppi.find((x) => x.id === 'i10');
  assert.deepEqual([g.tutti, g.gia], [1, 2]);
  assert.deepEqual((await b.messaggi('cerca', { tipo: 'saluto' })).righe.map((r) => r.email), ['nuovo@esempio.test']);
  await mandaTutto(b, { tipo: 'saluto', gruppo: 'elenco', emails: ['avuto@esempio.test', 'registro@esempio.test', 'nuovo@esempio.test'], salta: false });
  assert.deepEqual(b.blocchi.flatMap((x) => x.email.map((m) => m.to[0])), ['nuovo@esempio.test']);
  assert.match((await b.messaggi('prepara', { tipo: 'saluto', gruppo: 'i90', quante: 50, salta: false })).errore, /nessuno/);
});

test('manda ora: senza risposta di Resend si ritenta lo stesso blocco, un rifiuto rimette tutto com’era', async (t) => {
  const b = banco(t);
  for (let i = 0; i < 5; i++) b.utente(`s${i}@esempio.test`);
  const { lotto } = await b.messaggi('prepara', { tipo: 'saluto', gruppo: 'i10', quante: 5 });
  assert.match((await b.messaggi('prepara', { tipo: 'saluto', gruppo: 'i10', quante: 5 })).errore, /a metà/);
  b.blocco(() => Response.json({}, { status: 503 }));
  assert.equal((await b.messaggi('invia', { id: lotto.id })).riprova, true);
  assert.equal((await b.messaggi('storico', { giorni: '7' })).totale, 0);
  await b.giro(); // il cron non deve mandare lo stesso saluto
  assert.equal(b.invii.length, 0);
  b.blocco(null);
  assert.equal((await b.messaggi('invia', { id: lotto.id })).lotto.inviate, 5);
  assert.deepEqual(b.blocchi[0], b.blocchi[1]);
  // Rifiuto certo: nessuno risulta raggiunto; poi un indirizzo scartato da Resend non ferma gli altri.
  for (let i = 5; i < 8; i++) b.utente(`s${i}@esempio.test`);
  const due = (await b.messaggi('prepara', { tipo: 'saluto', gruppo: 'i10', quante: 50 })).lotto;
  assert.equal(due.totale, 3);
  b.blocco(() => Response.json({}, { status: 422 }));
  assert.match((await b.messaggi('invia', { id: due.id })).errore, /rifiutato/);
  b.blocco((email) => Response.json({ data: email.slice(1).map(() => ({ id: 'x' })), errors: [{ index: 0, message: 'no' }] }));
  const fine = (await b.messaggi('invia', { id: due.id })).lotto;
  assert.deepEqual([fine.inviate, fine.errori, fine.chiuso], [2, 1, true]);
});

test('manda ora: un invio si ferma e chi resta non riceve nulla; il tetto del giorno è rispettato', async (t) => {
  const b = banco(t);
  b.env.EMAIL_MAX_GIORNO = '150';
  for (let i = 0; i < 200; i++) b.utente(`s${i}@esempio.test`);
  assert.match((await b.messaggi('prepara', { tipo: 'saluto', gruppo: 'i10', quante: 200 })).errore, /ancora 150/);
  const { lotto } = await b.messaggi('prepara', { tipo: 'saluto', gruppo: 'i10', quante: 150 });
  await b.messaggi('invia', { id: lotto.id });
  assert.equal((await b.messaggi('quadro')).lotto.restano, 50);
  const f = (await b.messaggi('ferma', { id: lotto.id })).lotto;
  assert.deepEqual([f.inviate, f.annullate, f.chiuso], [100, 50, true]);
  assert.equal(b.blocchi.length, 1);
  assert.equal((await b.messaggi('quadro')).lotto, null);
});

test('manda ora: l’offerta arriva solo a chi ha dato il consenso e lo sconto è valido', async (t) => {
  const b = banco(t);
  for (const e of ['si', 'no', 'revoca', 'sospeso']) b.utente(e + '@esempio.test');
  for (const e of ['si', 'revoca', 'sospeso']) b.db.prepare('INSERT INTO email_preferenze (email, confermato, revocato) VALUES (?, ?, ?)').run(e + '@esempio.test', b.ora, e === 'revoca' ? b.ora : null);
  b.db.prepare("UPDATE utenti SET sospeso = '2026-12-20' WHERE email = 'sospeso@esempio.test'").run();
  await b.messaggi('regole', { tipo: 'offerta', regole: { sconto: 20 } });
  const r = await mandaTutto(b, { tipo: 'offerta', gruppo: 'elenco', emails: ['si@esempio.test', 'no@esempio.test', 'revoca@esempio.test', 'sospeso@esempio.test'] });
  assert.equal(r.lotto.totale, 1);
  const m = b.blocchi[0].email[0];
  assert.deepEqual(m.to, ['si@esempio.test']);
  assert.match(m.subject, /20%/);
  const o = await b.api('/promo-offerta', { email: 'si@esempio.test', materia: 'analisi-1' });
  assert.equal(o.percentuale, 20);
  assert.ok(m.html.includes('/offerta-email/tutte/' + o.id));
  assert.match((await b.messaggi('prepara', { tipo: 'offerta', gruppo: 'recenti', quante: 5, salta: false })).errore, /nessuno/);
});

test('manda ora: promemoria adatto all’assenza o scelto, mai il congedo; per la lega la posizione di adesso', async (t) => {
  const b = banco(t);
  const assente = (e, giorni, argomento) => {
    b.utente(e, { creato: b.ora - giorni * GIORNO });
    if (argomento) b.db.prepare('INSERT INTO sessioni (email, inizio, ultimo, materia, argomento) VALUES (?, ?, ?, ?, ?)').run(e, b.ora - giorni * GIORNO, b.ora - giorni * GIORNO, 'analisi-1', argomento);
  };
  assente('oggi@esempio.test', 0, 'limiti'); assente('tre@esempio.test', 3, 'limiti'); assente('cento@esempio.test', 100, 'limiti'); assente('senza@esempio.test', 5);
  await mandaTutto(b, { tipo: 'studio', gruppo: 'a2', quante: 10 });
  const testi = Object.fromEntries(b.blocchi[0].email.map((m) => [m.to[0], m]));
  assert.deepEqual(Object.keys(testi).sort(), ['cento@esempio.test', 'senza@esempio.test', 'tre@esempio.test']);
  assert.doesNotMatch(testi['cento@esempio.test'].text, /ultima email di promemoria/);
  assert.equal(b.db.prepare('SELECT COUNT(*) AS n FROM promemoria').get().n, 3);
  // Un messaggio scelto e modificato: chi non ha un argomento non riceve la frase che lo nomina.
  await b.messaggi('testo', { chiave: 'studio/it/0/3', oggetto: 'Ripasso di {argomento}', testo: 'Ciao {nome},\n\neri fermo a {argomento} di {materia}.\n\nBasta poco.' });
  await mandaTutto(b, { tipo: 'studio', gruppo: 'elenco', emails: ['tre@esempio.test', 'senza@esempio.test'], salta: false, scelta: '0/3' });
  const due = Object.fromEntries(b.blocchi[1].email.map((m) => [m.to[0], m]));
  assert.match(due['tre@esempio.test'].subject, /^Ripasso di Limiti/);
  assert.match(due['tre@esempio.test'].text, /eri fermo a Limiti/);
  assert.doesNotMatch(due['senza@esempio.test'].subject, /Ripasso|\{/);
  assert.doesNotMatch(due['senza@esempio.test'].text, /eri fermo/);
  assert.match(due['senza@esempio.test'].text, /Basta poco/);
  // Lega
  const settimana = b.db.prepare("SELECT date('2026-12-21') AS s").get().s;
  for (const [i, e] of ['oggi@esempio.test', 'tre@esempio.test'].entries()) b.db.prepare('INSERT INTO leghe (email, settimana, lega, gruppo, entrato) VALUES (?, ?, 0, 1, ?)').run(e, settimana, i + 1);
  await mandaTutto(b, { tipo: 'lega', gruppo: 'settimana', quante: 5, salta: false });
  const lega = b.blocchi[2].email.find((m) => m.to[0] === 'tre@esempio.test');
  assert.match(lega.subject, /Lega Pitagora · Sei in 2ª posizione/);
  assert.doesNotMatch(lega.text, /superato/);
});

test('la frequenza dei promemoria segue le regole salvate', async (t) => {
  const b = banco(t);
  b.env.EMAIL_MAX_GIORNO = '1000'; b.env.STUDIO_MAX_GIORNO = '500';
  await b.messaggi('regole', { tipo: 'studio', regole: { fasce: [{ dal: 1, al: 30, n: 1, m: 7 }], dalle: 9, alle: 13 } });
  b.utente('uno@esempio.test');
  const giorni = [];
  for (let h = 0; h < 40 * 24; h++) { b.avanza(ORA); const n = b.invii.length; await b.giro(); if (b.invii.length > n) giorni.push([Math.floor(b.ora / GIORNO) - Math.floor((b.ora - (h + 1) * ORA) / GIORNO), new Date(b.ora).getUTCHours()]); }
  assert.deepEqual(giorni.map(([g]) => g), [7, 14, 21, 28]);
  for (const [, h] of giorni) assert.ok(h >= 8 && h < 12, 'fra le 9 e le 13 italiane');
  assert.match(b.invii.at(-1).text, /ultima email di promemoria/);
});

test('nei giorni della settimana spenti il promemoria e il saluto aspettano il primo giorno acceso', async (t) => {
  const b = banco(t);
  b.env.EMAIL_MAX_GIORNO = '1000'; b.env.STUDIO_MAX_GIORNO = '500';
  await b.messaggi('regole', { tipo: 'studio', regole: { fasce: [{ dal: 1, al: 10, n: 1, m: 2 }], giorni: [1, 2, 3, 4, 5] } });
  b.utente('uno@esempio.test'); // mercoledì 23: i giorni 4 (domenica) e 10 (sabato) sono spenti
  const giorni = [];
  for (let h = 0; h < 20 * 24; h++) { b.avanza(ORA); const n = b.invii.length; await b.giro(); if (b.invii.length > n) giorni.push(Math.round((b.ora - Date.parse('2026-12-23T07:00:00Z')) / GIORNO)); }
  assert.deepEqual(giorni, [2, 5, 6, 8, 12]);
  assert.match(b.invii.at(-1).text, /ultima email di promemoria/);

  // 12 gennaio, martedì: con il saluto acceso solo il lunedì chi si iscrive ora lo riceve il 18, non lo perde.
  await b.messaggi('interruttore', { tipo: 'studio', attivo: false });
  await b.messaggi('interruttore', { tipo: 'saluto', attivo: true });
  await b.messaggi('regole', { tipo: 'saluto', regole: { giorni: [1] } });
  b.avanza(ORA); b.utente('nuovo@esempio.test');
  let quando = 0;
  for (let h = 0; h < 8 * 24 && !quando; h++) { b.avanza(ORA); await b.giro(); if (b.invii.at(-1).to[0] === 'nuovo@esempio.test') quando = b.ora; }
  assert.equal(new Date(quando).toISOString().slice(0, 10), '2027-01-18');
});

// ---------- auguri per le feste (worker/auguri.mjs, 01/01/2027) ----------
const alle = (b, iso) => b.avanza(Date.parse(iso) - b.ora);
test('auguri: in pausa finché non si accendono, poi a tutti gli iscritti il giorno della festa, una volta sola', async (t) => {
  const b = banco(t);
  b.env.EMAIL_PAUSA_MS = '0';
  for (let i = 0; i < 230; i++) b.utente(`s${i}@esempio.test`, { nome: 'Andrea ' + i, lingua: i === 1 ? 'en' : i === 2 ? 'es' : 'it', creato: b.ora - 5 * GIORNO });
  b.db.exec("UPDATE utenti SET promemoria = 0 WHERE email = 's3@esempio.test'; UPDATE utenti SET sospeso = 1 WHERE email = 's4@esempio.test'");
  const mandati = () => b.blocchi.flatMap((x) => x.email);
  alle(b, '2026-12-25T07:58:00Z');
  await b.giro();
  assert.equal(b.blocchi.length, 0);
  assert.ok((await b.messaggi('interruttore', { tipo: 'auguri', attivo: true })).attivo);
  alle(b, '2026-12-31T07:58:00Z'); await b.giro();
  alle(b, '2027-01-01T06:58:00Z'); await b.giro(); // le 7:58 italiane
  assert.equal(b.blocchi.length, 0);
  const studioPrima = b.invii.length;
  alle(b, '2027-01-01T07:58:00Z'); await b.giro(); // le 8:58
  assert.equal(b.blocchi.length, 3);
  assert.equal(mandati().length, 228);
  assert.equal(new Set(mandati().map((m) => m.to[0])).size, 228);
  assert.ok(!mandati().some((m) => ['s3@esempio.test', 's4@esempio.test'].includes(m.to[0])));
  const di = (e) => mandati().find((m) => m.to[0] === e);
  assert.equal(di('s0@esempio.test').subject, 'Buon 2027, Andrea!');
  assert.equal(di('s1@esempio.test').subject, 'Happy 2027, Andrea!');
  assert.equal(di('s2@esempio.test').subject, '¡Feliz 2027, Andrea!');
  assert.match(di('s0@esempio.test').from, /^Carmine Tornincasa </);
  assert.ok(di('s0@esempio.test').reply_to.includes(INDIRIZZO_RISPOSTE));
  assert.ok(di('s0@esempio.test').headers['List-Unsubscribe'].includes('/promemoria/disattiva?t='));
  // Nessun doppione nei giri dopo; chi si iscrive nel pomeriggio non li riceve; quel giorno niente promemoria.
  b.utente('nuovo@esempio.test');
  for (const h of ['08', '12', '19']) { alle(b, `2027-01-01T${h}:58:00Z`); await b.giro(); }
  assert.equal(b.blocchi.length, 3);
  assert.equal(b.invii.length, studioPrima);
  alle(b, '2027-01-02T08:58:00Z'); await b.giro();
  assert.equal(b.blocchi.length, 3);
  assert.ok(b.invii.length > studioPrima);
  const s = await b.messaggi('storico', { giorni: 7, tipo: 'auguri', modo: 'sola' });
  assert.ok(s.invii.length > 0 && s.invii.every((r) => r.tipo === 'auguri'));
  assert.equal((await b.messaggi('storico', { giorni: 7, tipo: 'auguri', modo: 'ora' })).invii.length, 0);
  // Pasqua 2027 è il 28 marzo, con l'ora legale; il 25 aprile solo agli italiani.
  alle(b, '2027-03-28T06:58:00Z'); await b.giro();
  assert.equal(mandati().at(-1).subject.replace(/ \d+/, ''), 'Buona Pasqua, Andrea!');
  const n = mandati().length;
  alle(b, '2027-04-25T06:58:00Z'); await b.giro();
  assert.equal(mandati().length - n, 227); // 231 iscritti, meno due esclusi e due non italiani
});

test('auguri: «Manda ora» e invio automatico non si sommano, le feste spente non partono', async (t) => {
  const b = banco(t);
  b.env.EMAIL_PAUSA_MS = '0';
  for (let i = 0; i < 12; i++) b.utente(`s${i}@esempio.test`, { creato: b.ora - i * ORA });
  alle(b, '2027-01-01T12:00:00Z');
  const q = await b.messaggi('quadro');
  assert.equal(q.messaggi.auguri.vicina, 'capodanno');
  assert.equal(q.messaggi.auguri.possibili.capodanno, 12);
  assert.equal(q.messaggi.auguri.attivo, false);
  assert.ok((await b.messaggi('prepara', { tipo: 'auguri', gruppo: 'tutti', quante: 5 })).errore);
  const r = await b.messaggi('prepara', { tipo: 'auguri', gruppo: 'tutti', quante: 5, scelta: 'capodanno' });
  assert.equal(r.lotto.totale, 5);
  assert.ok((await b.messaggi('invia', { id: r.lotto.id })).lotto.chiuso);
  assert.equal((await b.messaggi('quadro')).messaggi.auguri.possibili.capodanno, 7);
  await b.messaggi('interruttore', { tipo: 'auguri', attivo: true });
  alle(b, '2027-01-01T12:58:00Z'); await b.giro();
  const a = b.blocchi.flatMap((x) => x.email.map((m) => m.to[0]));
  assert.equal(a.length, 12);
  assert.equal(new Set(a).size, 12);
  assert.ok((await b.messaggi('prepara', { tipo: 'auguri', gruppo: 'tutti', quante: 5, scelta: 'capodanno' })).errore);
  assert.ok((await b.messaggi('regole', { tipo: 'auguri', regole: { feste: [] } })).errore);
  assert.deepEqual((await b.messaggi('regole', { tipo: 'auguri', regole: { feste: ['natale', 'capodanno'], ora: 10 } })).regole, { feste: ['capodanno', 'natale'], ora: 10 });
  alle(b, '2027-01-06T12:58:00Z'); await b.giro();
  assert.equal(b.blocchi.length, 2);
});

test('auguri: un blocco non confermato riparte al giro dopo senza doppioni, un invio fermato resta fermo', async (t) => {
  const b = banco(t);
  b.env.EMAIL_PAUSA_MS = '0';
  for (let i = 0; i < 150; i++) b.utente(`s${i}@esempio.test`, { creato: b.ora - i * 60000 });
  await b.messaggi('interruttore', { tipo: 'auguri', attivo: true });
  alle(b, '2026-12-25T07:58:00Z');
  b.blocco(() => new Response('', { status: 500 }));
  await b.giro();
  assert.equal(b.blocchi.length, 1);
  b.blocco(null);
  alle(b, '2026-12-25T08:58:00Z'); await b.giro();
  assert.equal(b.blocchi.length, 3);
  assert.equal(b.blocchi[0].key, b.blocchi[1].key);
  assert.equal(new Set(b.blocchi.slice(1).flatMap((x) => x.email.map((m) => m.to[0]))).size, 150);
  alle(b, '2027-01-01T07:58:00Z');
  b.blocco(() => new Response('', { status: 500 }));
  await b.giro();
  const { lotto } = await b.messaggi('quadro');
  assert.equal(lotto.tipo, 'auguri');
  b.avanza(60000);
  assert.ok((await b.messaggi('ferma', { id: lotto.id })).lotto.chiuso);
  b.blocco(null);
  const n = b.blocchi.length;
  alle(b, '2027-01-01T08:58:00Z'); await b.giro();
  assert.equal(b.blocchi.length, n);
});
