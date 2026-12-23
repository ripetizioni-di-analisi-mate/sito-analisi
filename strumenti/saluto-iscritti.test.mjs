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
  const invii = [];
  t.mock.method(globalThis, 'fetch', async (url, op) => {
    if (url === 'https://api.resend.com/emails') {
      invii.push({ ...JSON.parse(op.body), key: op.headers['Idempotency-Key'] });
      return Response.json({ id: 'mail-' + invii.length });
    }
    if (String(url).startsWith('https://api.resend.com/emails/mail-')) return Response.json({ last_event: 'delivered' });
    throw new Error('URL inatteso ' + url);
  });
  const giro = (giornaliero = false) => api('/em-esegui', { giornaliero, catalogo: {}, prove: {} });
  const posta = (a, da, grezzo) => worker.email({
    to: a, from: da, rawSize: grezzo.length, raw: new Response(Uint8Array.from(grezzo, (ch) => ch.charCodeAt(0) & 0xff)).body,
  }, env, ctx);
  const apri = (url, init) => worker.fetch(new Request(url, init), env, ctx);
  return { db, env, api, utente, invii, giro, posta, apri, get ora() { return ora; }, avanza(ms) { ora += ms; } };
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
  b.utente('prima@esempio.test', { creato: b.ora - 2 * ORA });
  await b.giro(); await b.giro(true);
  assert.equal(b.invii.length, 0, 'in pausa finché Carmine non lo accende');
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
  assert.equal(b.invii.length, 0, 'non prima di un’ora dall’iscrizione');
  b.avanza(45 * 60000);
  await b.giro();
  assert.equal(b.invii.length, 1, 'solo la nuova iscritta in italiano senza materie');
  const m = b.invii[0];
  assert.deepEqual(m.to, ['giulia@esempio.test']);
  assert.equal(m.subject, 'Un saluto da Carmine');
  assert.match(m.from, /^Carmine Tornincasa <account@ripetizionidianalisi\.com>$/);
  assert.match(m.reply_to, new RegExp(INDIRIZZO_RISPOSTE.replace('.', '\\.')));
  assert.match(m.text, /Ciao Giulia,/);
  assert.match(m.headers['List-Unsubscribe'], /\/promemoria\/disattiva\?t=/);

  for (let i = 0; i < 5; i++) { b.avanza(ORA); await b.giro(); }
  b.avanza(GIORNO); await b.giro(true);
  assert.equal(b.invii.length, 1, 'una sola volta, e mai a chi era iscritto prima dell’accensione');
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
  assert.equal(e.righe.length, 1);
  assert.equal(e.nuove, 1);
  assert.equal(e.righe[0].email, 'giulia.bianchi@esempio.test');
  assert.equal(e.righe[0].nome, 'Giulia Bianchi');
  assert.equal(e.righe[0].materie, 0);
  assert.ok(e.righe[0].iscritto);
  assert.match(e.righe[0].testo, /Analisi 1/);
  assert.equal((await b.api('/em-dashboard')).risposte.nuove, 1);

  // la pagina è riservata a chi ha fatto l'accesso alla dashboard
  const senza = await b.apri(SITO + '/admin/risposte', { redirect: 'manual' });
  assert.equal(senza.status, 302);
  const cookie = 'admin=' + encodeURIComponent(await firmaToken(b.env, { admin: true, exp: b.ora + ORA }));
  const pagina = await b.apri(SITO + '/admin/risposte', { headers: { cookie } });
  assert.equal(pagina.status, 200);
  const html = await pagina.text();
  assert.match(html, /Giulia Bianchi/);
  assert.match(html, /mailto:giulia\.bianchi@esempio\.test\?subject=Re%3A%20Un%20saluto%20da%20Carmine/);
  assert.match(html, /Il saluto automatico è in pausa/);

  const corpo = new URLSearchParams({ azione: 'gestita', id: String(e.righe[0].id) });
  const altrove = await b.apri(SITO + '/admin/risposte', { method: 'POST', body: corpo, headers: { cookie, origin: 'https://altro.test' } });
  assert.equal(altrove.status, 403);
  const fatto = await b.apri(SITO + '/admin/risposte', { method: 'POST', body: corpo, headers: { cookie, origin: SITO }, redirect: 'manual' });
  assert.equal(fatto.status, 303);
  e = await b.api('/saluto-elenco');
  assert.equal(e.nuove, 0);
  assert.equal(e.totale, 1);

  // la posta degli ordini del sito dei corsi continua a seguire la sua strada
  await b.posta('ordini@ripetizionidianalisi.com', 'sconosciuto@esempio.test', 'From: x@esempio.test\r\nSubject: prova\r\n\r\nniente');
  assert.equal((await b.api('/saluto-elenco')).totale, 1);
});
