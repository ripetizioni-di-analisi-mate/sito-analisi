// Saluto di Carmine ai nuovi iscritti e raccolta delle risposte (richiesta di Carmine del 23/12/2026).
//  - Circa un'ora dopo l'iscrizione parte un'email personale, in prima persona, che invita a rispondere e a provare
//    l'Orientamento. Solo account in italiano, senza materie, non studenti dei corsi, non Premium o GM.
//    Flusso «saluto» di worker/email-automatiche.mjs: si accende da Dashboard → Email automatiche → Flussi e risultati
//    (alla nascita è in pausa) e vale per chi si iscrive da quel momento in poi.
//  - L'email ha come indirizzo di risposta INDIRIZZO_RISPOSTE. Cloudflare Email Routing consegna quella posta a questo
//    Worker (gestore `email` in worker/index.mjs) e le risposte si leggono in /admin/risposte.
//    Senza la regola di Email Routing per INDIRIZZO_RISPOSTE le risposte tornano indietro: prima la regola, poi il flusso.
import { azioniPost } from './calendario-post.mjs';
import { componiEmail, inviaEmailResend, SITO_EMAIL } from './email.mjs';
import { htmlInTesto, leggiPosta } from './entrate-esterne.mjs';
import { scriviBozza } from './risposte-ia.mjs';
import { attesaScritta, AZIONI_MESSAGGI, FIRMA_SALUTO, leggiRegole, orarioScritto, oreDi, paragrafi, riempi, TESTO_SALUTO } from './email-regole.mjs';

export const TIPO_SALUTO = 'saluto';
export const INDIRIZZO_RISPOSTE = 'carmine@ripetizionidianalisi.com';
const RISPONDI_A = 'Carmine Tornincasa <' + INDIRIZZO_RISPOSTE + '>';
const GIORNO = 86400000;
const ORA = GIORNO / 24;
// L'email parte dopo l'attesa scelta in dashboard (un'ora in partenza) ed entro FINESTRA; oltre, l'iscritto non la riceve più.
const FINESTRA = 3 * GIORNO;
// Saluti ogni ora, nuovi iscritti e invio una tantum insieme, senza limite al giorno (scelta di Carmine del 27/12/2026).
// Quanti, dopo quanto e in quali ore si sceglie in dashboard (worker/email-regole.mjs); il conto lo fa email-automatiche.mjs.
// Oltre questo numero le risposte del giorno si scartano (difesa dalla posta a raffica): sta sopra i saluti di una giornata.
const MAX_RISPOSTE_GIORNO = 300;
const MAX_TESTO = 4000;
const MAX_RISPOSTA = 6000;
const MAX_MEMORIA = 8000;

// ---------- email ----------
// Testo scelto da Carmine il 23/12/2026 (versione «Amichevole e breve»), in TESTO_SALUTO di worker/email-regole.mjs.
// Dal 27/12/2026 si modifica dalla dashboard: mio = { oggetto, testo } salvato, altrimenti vale l'originale.
export function componiSaluto(u, linkNo, mio) {
  const nome = (u?.nome || '').trim().split(/\s+/)[0];
  const { oggetto, testo } = mio || TESTO_SALUTO;
  const righe = paragrafi(testo, { nome }).filter((r) => r !== FIRMA_SALUTO);
  // Il congedo («In bocca al lupo per l'esame,») sta sotto il tasto, sopra la firma.
  const congedo = righe.length > 1 && righe.at(-1).endsWith(',') ? righe.pop() : null;
  const subject = riempi(oggetto, { nome });
  return {
    ...componiEmail({
      lingua: 'it', subject, titolo: subject,
      anteprima: mio ? righe[1] || righe[0] : 'Mi piacerebbe sapere che esame stai preparando.',
      righe,
      pulsante: ['Apri l’Orientamento', SITO_EMAIL + '/orientamento'],
      pulsantePrima: Boolean(congedo),
      dopo: congedo ? [congedo] : [],
      firma: FIRMA_SALUTO,
      motivo: 'Ricevi questa email perché hai creato un account su ripetizionidianalisi.com.',
      disattiva: ['Non ricevere altre email come questa', linkNo],
    }),
    reply_to: RISPONDI_A,
  };
}

// Il mittente resta l'indirizzo del sito, con il nome di Carmine al posto di «Ripetizioni di Analisi».
export const mittenteSaluto = (mittente) => String(mittente || '').replace(/^[^<]*</, 'Carmine Tornincasa <');

// Chi può ricevere il saluto: account in italiano, senza materie né acquisti, non studenti dei corsi, non Premium
// o GM, non sospesi, con i promemoria attivi, e che non l'hanno già avuto (né in coda né inviato).
const ADATTI = `u.hash IS NOT NULL AND u.sospeso IS NULL AND COALESCE(u.promemoria, 1) = 1
      AND COALESCE(u.lingua, 'it') = 'it'
      AND COALESCE(u.corso, '') = '' AND u.premium_manuale IS NULL AND u.gm_manuale IS NULL
      AND NOT EXISTS (SELECT 1 FROM abilitazioni a WHERE a.email = u.email)
      AND NOT EXISTS (SELECT 1 FROM acquisti q WHERE q.email = u.email)`;
// Una volta sola per studente: vale la riga dell'invio e, per sicurezza, anche il registro delle email partite.
const AVUTO = `(EXISTS (SELECT 1 FROM email_automatiche f WHERE f.email = u.email AND f.tipo = '${TIPO_SALUTO}'
        AND (f.inviato IS NOT NULL OR f.iniziato IS NOT NULL OR f.stato IN ('ora', 'inviata')))
      OR EXISTS (SELECT 1 FROM email_inviate i WHERE i.email = u.email AND i.tipo = '${TIPO_SALUTO}'))`;
const DESTINATARI = `${ADATTI} AND NOT ${AVUTO}
      AND NOT EXISTS (SELECT 1 FROM email_automatiche f WHERE f.email = u.email AND f.tipo = '${TIPO_SALUTO}')`;
// «Manda ora» raggiunge anche chi è in coda e non ha ancora ricevuto nulla.
export const DESTINATARI_ORA = `${ADATTI} AND NOT ${AVUTO}`;
// Quanti, fra gli iscritti da quel giorno, restano fuori perché l'hanno già ricevuto (scritto accanto al gruppo).
export const salutiGiaAvuti = (ar, dal) => ar.riga(`SELECT COUNT(*) AS n FROM utenti u WHERE ${ADATTI} AND ${AVUTO} AND u.creato >= ?`, dal)?.n || 0;

// pausa: giorni della settimana spenti di seguito, in cui il saluto aspetta.
// Iscritti da accodare: creati dopo l'accensione del flusso, passata l'attesa e da meno di tre giorni (oltre l'attesa, se è di giorni).
export function candidatiSaluto(ar, ora, dal, ore = 1, pausa = 0) {
  const finestra = ore >= 24 ? FINESTRA + ore * ORA : FINESTRA;
  const da = new Date(Math.max(Number(dal) || 0, ora - finestra)).toISOString();
  const a = new Date(ora - ore * ORA).toISOString();
  if (da > a) return [];
  return ar.righe(`
    SELECT u.email, u.creato FROM utenti u
    WHERE ${DESTINATARI} AND u.creato BETWEEN ? AND ?
    ORDER BY u.creato LIMIT 40`, da, a).map((r) => ({ ...r, scadenza: Date.parse(r.creato) + finestra + (1 + pausa) * GIORNO }));
}

// Invio una tantum agli iscritti di prima (richiesta di Carmine del 27/12/2026: «come si manda questa mail a tutti
// gli iscritti recenti?»). Carmine sceglie da /admin/risposte quanto tornare indietro; gli iscritti entrano nella
// coda del saluto con riferimento = 1 e partono dopo i nuovi iscritti, dal più recente, dentro i saluti dell'ora.
export const PERIODI_RECENTI = [10, 30, 90];
const DURATA_CODA = 90 * GIORNO;
const MAX_RECENTI = 5000;
const iscrittiRecenti = (o, ora, giorni) => o.righe(`
    SELECT u.email FROM utenti u WHERE ${DESTINATARI} AND u.creato >= ?
    ORDER BY u.creato DESC LIMIT ${MAX_RECENTI}`, new Date(ora - giorni * GIORNO).toISOString());
const inCoda = (o) => o.riga(`SELECT COUNT(*) AS n FROM email_automatiche
    WHERE tipo = ? AND riferimento = 1 AND stato IN ('attesa', 'invio')`, TIPO_SALUTO)?.n || 0;

// ---------- archivio delle risposte (Durable Object) ----------
export function creaTabelleRisposte(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS saluto_risposte (
      id INTEGER PRIMARY KEY AUTOINCREMENT, quando INTEGER NOT NULL, email TEXT NOT NULL, nome TEXT,
      oggetto TEXT, testo TEXT, gestita INTEGER, mid TEXT
    );
    CREATE INDEX IF NOT EXISTS saluto_risposte_quando ON saluto_risposte(quando DESC);
    CREATE UNIQUE INDEX IF NOT EXISTS saluto_risposte_mid ON saluto_risposte(mid) WHERE mid IS NOT NULL;
  `);
  // Risposta di Carmine inviata dalla dashboard (30/12/2026): testo, ora, e inizio dell'invio in corso.
  for (const colonna of ['risposta TEXT', 'risposta_il INTEGER', 'invio INTEGER']) {
    try { sql.exec('ALTER TABLE saluto_risposte ADD COLUMN ' + colonna); } catch { /* già presente */ }
  }
}

export const contaRisposte = (o) => ({
  totale: o.riga('SELECT COUNT(*) AS n FROM saluto_risposte')?.n || 0,
  nuove: o.riga('SELECT COUNT(*) AS n FROM saluto_risposte WHERE gestita IS NULL')?.n || 0,
});

const mailDi = (o, id) => o.riga(`SELECT r.id, r.quando, r.email, r.nome, r.oggetto, r.testo, r.mid, r.risposta_il, r.invio,
    u.nome AS nome_account, u.creato AS iscritto
  FROM saluto_risposte r LEFT JOIN utenti u ON u.email = r.email WHERE r.id = ?`, Number(id));

// Memoria delle risposte: istruzioni permanenti per l'IA, una per riga (email_config).
const memoriaDi = (o) => o.riga("SELECT valore FROM email_config WHERE chiave = 'risposte-memoria'")?.valore || '';
const righeDi = (testo) => String(testo || '').split(/\r?\n/).map((r) => r.replace(/\s+/g, ' ').trim()).filter(Boolean);
function salvaMemoria(o, righe) {
  const memoria = righe.join('\n');
  if (memoria.length > MAX_MEMORIA) return { errore: `La memoria è troppo lunga: al massimo ${MAX_MEMORIA} caratteri.`, memoria: memoriaDi(o) };
  o.sql.exec("INSERT INTO email_config (chiave, valore) VALUES ('risposte-memoria', ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore", memoria);
  return { ok: true, memoria };
}

export function archivioRisposte(o, p, c) {
  const ora = Date.now();
  switch (p) {
    case '/saluto-registra': {
      const email = String(c.email || '').trim().toLowerCase().slice(0, 200);
      const testo = String(c.testo || '').trim().slice(0, MAX_TESTO);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !testo) return { ok: false, scartata: 'vuota' };
      const mid = String(c.mid || '').trim().slice(0, 300) || null;
      if (mid && o.riga('SELECT 1 AS x FROM saluto_risposte WHERE mid = ?', mid)) return { ok: false, doppia: true };
      const oggi = o.riga('SELECT COUNT(*) AS n FROM saluto_risposte WHERE quando >= ?', ora - GIORNO)?.n || 0;
      if (oggi >= MAX_RISPOSTE_GIORNO) return { ok: false, scartata: 'limite' };
      o.sql.exec('INSERT INTO saluto_risposte (quando, email, nome, oggetto, testo, mid) VALUES (?, ?, ?, ?, ?, ?)',
        ora, email, String(c.nome || '').trim().slice(0, 120) || null, String(c.oggetto || '').trim().slice(0, 200) || null, testo, mid);
      o.sql.exec('DELETE FROM saluto_risposte WHERE id NOT IN (SELECT id FROM saluto_risposte ORDER BY id DESC LIMIT 2000)');
      return { ok: true };
    }
    case '/saluto-gestita':
      o.sql.exec('UPDATE saluto_risposte SET gestita = ? WHERE id = ?', c.gestita ? ora : null, Number(c.id));
      return { ok: true };
    case '/saluto-elimina':
      o.sql.exec('DELETE FROM saluto_risposte WHERE id = ?', Number(c.id));
      return { ok: true };
    case '/saluto-memoria':
      // prima = testo da cui è partita la modifica: se nel frattempo è cambiato altrove non si sovrascrive.
      if (righeDi(c.prima).join('\n') !== memoriaDi(o)) return { errore: 'La memoria è cambiata in un’altra finestra. Ricarica la pagina e riprova.', memoria: memoriaDi(o) };
      return salvaMemoria(o, righeDi(c.testo));
    case '/saluto-memoria-aggiungi': {
      const nuova = righeDi(c.testo).join(' '), righe = righeDi(memoriaDi(o));
      if (!nuova) return { errore: 'L’istruzione è vuota.', memoria: memoriaDi(o) };
      if (righe.some((r) => r.toLowerCase() === nuova.toLowerCase())) return { ok: true, memoria: memoriaDi(o) };
      return salvaMemoria(o, [...righe, nuova]);
    }
    case '/saluto-mail': {
      // Una mail con quello che serve per rispondere: account, materie e scambi precedenti con lo stesso indirizzo.
      const r = mailDi(o, c.id);
      if (!r) return { errore: 'Mail non trovata.' };
      return {
        ...r,
        memoria: memoriaDi(o),
        materie: o.righe('SELECT materia FROM abilitazioni WHERE email = ? LIMIT 40', r.email).map((x) => x.materia),
        precedenti: o.righe(`SELECT testo, risposta FROM saluto_risposte WHERE email = ? AND id < ? ORDER BY id DESC LIMIT 3`, r.email, r.id).reverse(),
      };
    }
    case '/saluto-invio-prendi': {
      // Una risposta sola per mail: chi preme due volte, o da due finestre, non fa partire due email.
      const r = mailDi(o, c.id);
      if (!r) return { errore: 'Mail non trovata.' };
      if (r.risposta_il) return { errore: 'A questa mail hai già risposto.' };
      if (r.invio && ora - r.invio < 60000) return { errore: 'La risposta sta già partendo.' };
      o.sql.exec('UPDATE saluto_risposte SET invio = ? WHERE id = ?', ora, r.id);
      return r;
    }
    case '/saluto-invio-esito':
      if (c.testo) o.sql.exec('UPDATE saluto_risposte SET risposta = ?, risposta_il = ?, invio = NULL, gestita = COALESCE(gestita, ?) WHERE id = ?', String(c.testo).slice(0, MAX_RISPOSTA), ora, ora, Number(c.id));
      else o.sql.exec('UPDATE saluto_risposte SET invio = NULL WHERE id = ?', Number(c.id));
      return { ok: true, ...contaRisposte(o) };
    case '/saluto-recenti': {
      const giorni = Number(c.giorni);
      if (!PERIODI_RECENTI.includes(giorni)) return { errore: 'Periodo non valido.' };
      const righe = iscrittiRecenti(o, ora, giorni);
      righe.forEach((r, i) => o.sql.exec(`INSERT OR IGNORE INTO email_automatiche
        (id, email, tipo, evento, materia, riferimento, prossimo, scadenza) VALUES (?, ?, ?, 'iscrizione', '', 1, ?, ?)`,
        crypto.randomUUID(), r.email, TIPO_SALUTO, ora - righe.length + i, ora + DURATA_CODA));
      // La coda parte solo con il saluto acceso: l'invio una tantum lo accende.
      o.sql.exec(`INSERT INTO email_config (chiave, valore) VALUES (?, '1') ON CONFLICT(chiave) DO UPDATE SET valore = '1'`, TIPO_SALUTO);
      o.sql.exec(`INSERT INTO email_config (chiave, valore) VALUES ('saluto-dal', ?) ON CONFLICT(chiave) DO NOTHING`, String(ora));
      return { ok: true, n: righe.length };
    }
    case '/saluto-coda-svuota': {
      // Toglie dalla coda chi non ha ancora ricevuto nulla: resta fra gli iscritti a cui si può mandare in seguito.
      const n = inCoda(o);
      o.sql.exec(`DELETE FROM email_automatiche WHERE tipo = ? AND riferimento = 1 AND stato = 'attesa' AND iniziato IS NULL`, TIPO_SALUTO);
      return { ok: true, n: n - inCoda(o) };
    }
    case '/saluto-elenco':
      return {
        regole: leggiRegole(o, TIPO_SALUTO),
        memoria: memoriaDi(o),
        coda: inCoda(o),
        oggi: o.riga('SELECT COUNT(*) AS n FROM email_automatiche WHERE tipo = ? AND inviato >= ?', TIPO_SALUTO, Date.parse(new Date(ora).toISOString().slice(0, 10)))?.n || 0,
        recenti: PERIODI_RECENTI.map((giorni) => ({ giorni, n: iscrittiRecenti(o, ora, giorni).length })),
        righe: o.righe(`
          SELECT r.id, r.quando, r.email, r.nome, r.oggetto, r.testo, r.gestita, r.risposta, r.risposta_il,
            u.nome AS nome_account, u.creato AS iscritto,
            (SELECT COUNT(*) FROM abilitazioni a WHERE a.email = r.email) AS materie
          FROM saluto_risposte r LEFT JOIN utenti u ON u.email = r.email
          ORDER BY r.quando DESC, r.id DESC LIMIT 300`),
        ...contaRisposte(o),
        inviati: o.riga('SELECT COUNT(*) AS n FROM email_automatiche WHERE tipo = ? AND inviato IS NOT NULL', TIPO_SALUTO)?.n || 0,
        attivo: o.riga('SELECT valore FROM email_config WHERE chiave = ?', TIPO_SALUTO)?.valore === '1',
      };
    default:
      return null;
  }
}

// ---------- email in arrivo (Cloudflare Email Routing → gestore `email` del Worker) ----------
export const perLeRisposte = (indirizzo) => String(indirizzo || '').trim().toLowerCase() === INDIRIZZO_RISPOSTE;

// Del messaggio si tiene solo quello che ha scritto lo studente: via il testo citato dell'email a cui risponde.
export function soloRisposta(testo) {
  let t = String(testo || '').replace(/\r\n?/g, '\n');
  const tagli = [
    /\n[ \t]*Il (?:giorno )?[^\n]{0,160}(?:\n[^\n]{0,160})?ha scritto:/i,
    /\n[ \t]*On [^\n]{0,160}(?:\n[^\n]{0,160})?wrote:/i,
    /\n[ \t]*-{2,}[ \t]*(?:Messaggio originale|Original Message|Messaggio inoltrato|Forwarded message)/i,
    /\n[ \t]*(?:Da|From):[^\n]*\n[ \t]*(?:Inviato|Sent|Data|Date):/i,
    /\n[ \t]*_{6,}[ \t]*\n/,
    /\n[ \t]*>/,
  ];
  const inizio = '\n' + t;
  let fine = inizio.length;
  for (const r of tagli) {
    const i = inizio.search(r);
    if (i >= 0 && i < fine) fine = i;
  }
  const pulito = inizio.slice(0, fine)
    .replace(/\n[ \t]*(?:Inviato da(?:l mio)? (?:iPhone|iPad|Android|Outlook)[^\n]*|Sent from my [^\n]*|Ottieni Outlook per [^\n]*)/gi, '\n')
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  // Chi scrive sotto il testo citato, o cita soltanto: si tiene il messaggio intero.
  return pulito || t.replace(/\n{3,}/g, '\n\n').trim();
}

function mittenteDi(da, busta) {
  const m = String(da || '').match(/^\s*(.*?)\s*<\s*([^<>\s]+@[^<>\s]+)\s*>\s*$/);
  const email = (m ? m[2] : (String(da || '').match(/[^\s<>"']+@[^\s<>"']+/) || [])[0] || String(busta || '')).trim().toLowerCase();
  const nome = m ? m[1].replace(/^["']+|["']+$/g, '').trim() : '';
  return { email, nome: nome && !nome.includes('@') ? nome : '' };
}

export function leggiRisposta(grezzo, busta) {
  const { int, testo, html, da, oggetto } = leggiPosta(grezzo);
  const chi = mittenteDi(da, busta);
  // Risposte automatiche, avvisi di mancata consegna e liste: non sono risposte degli studenti.
  const automatica = (int['auto-submitted'] && !/^no\b/i.test(int['auto-submitted'])) || int['x-autoreply'] || int['x-autorespond'] ||
    /bulk|junk|auto_reply|list/i.test(int.precedence || '') || int['list-id'] ||
    /^(mailer-daemon|postmaster|no-?reply|noreply|bounce)/i.test(chi.email) ||
    /^(risposta automatica|automatic reply|auto(?:matic)?[- ]?reply|out of office|fuori sede|undeliver|delivery status|mail delivery)/i.test(oggetto.trim());
  const dalHtml = () => htmlInTesto(String(html || '')
    .replace(/<blockquote[\s\S]*$/i, ' ').replace(/<div[^>]*class="[^"]*gmail_quote[\s\S]*$/i, ' '));
  const corpo = soloRisposta(testo.trim() ? testo : dalHtml());
  return { ...chi, oggetto: oggetto.trim(), testo: corpo.slice(0, MAX_TESTO), mid: (int['message-id'] || '').trim(), automatica: Boolean(automatica) };
}

export async function riceviRisposta(message, env, aDO) {
  if ((Number(message.rawSize) || 0) > 2_000_000) return { scartata: 'grande' };
  const byte = new Uint8Array(await new Response(message.raw).arrayBuffer());
  let grezzo = '';
  for (let i = 0; i < byte.length; i += 8192) grezzo += String.fromCharCode(...byte.subarray(i, i + 8192));
  const r = leggiRisposta(grezzo, message.from);
  if (r.automatica) return { scartata: 'automatica' };
  if (!r.testo) return { scartata: 'vuota' };
  const esito = await aDO(env, '/saluto-registra', r);
  // nei registri del Worker non finiscono né l'indirizzo né il testo
  return { ok: Boolean(esito.ok), ...(esito.scartata ? { scartata: esito.scartata } : {}), ...(esito.doppia ? { doppia: true } : {}) };
}

// ---------- risposta dalla dashboard (richiesta di Carmine del 30/12/2026, versione A «Bozza nella scheda») ----------
// La bozza la scrive Opus 5.6 (worker/risposte-ia.mjs); parte solo il testo che Carmine conferma, dal suo indirizzo.
const oggettoRisposta = (oggetto) => /^re:/i.test(oggetto || '') ? oggetto : 'Re: ' + (oggetto || 'Un saluto da Carmine');

export function componiRisposta(mail, testo) {
  const html = testo.split(/\n{2,}/).map((p) => `<p style="margin:0 0 14px">${esc(p)
    .replace(/https:\/\/[^\s<>"]*[^\s<>".,;:!?)»]/g, (l) => `<a href="${l}">${l}</a>`).replace(/\n/g, '<br>')}</p>`).join('');
  const mid = /^<[^<>\s]+>$/.test(mail.mid || '') ? mail.mid : null;
  return {
    from: RISPONDI_A, reply_to: RISPONDI_A, subject: oggettoRisposta(mail.oggetto), text: testo,
    html: `<div style="font:16px/1.55 Arial,sans-serif;color:#23302e">${html}</div>`,
    // Con queste intestazioni la risposta compare nella stessa conversazione dello studente.
    ...(mid ? { headers: { 'In-Reply-To': mid, References: mid } } : {}),
  };
}

async function inviaRisposta(env, aDO, c) {
  const testo = String(c?.testo || '').replace(/\r\n?/g, '\n').trim();
  if (!testo) return { errore: 'La risposta è vuota.' };
  if (testo.length > MAX_RISPOSTA) return { errore: `La risposta è troppo lunga: al massimo ${MAX_RISPOSTA} caratteri.` };
  const mail = await aDO(env, '/saluto-invio-prendi', { id: c.id });
  if (mail.errore) return mail;
  // Stessa chiave per lo stesso testo: se la conferma di Resend si perde, riprovare non fa partire una seconda email.
  const impronta = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(testo)))].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
  const r = await inviaEmailResend(env, mail.email, componiRisposta(mail, testo), `risposta/${mail.id}/${impronta}`, 'risposta');
  const conto = await aDO(env, '/saluto-invio-esito', { id: mail.id, testo: r.ok ? testo : '' });
  return r.ok ? { ok: true, nuove: conto.nuove } : { errore: r.stato === 503 && env.RESEND_API_KEY
    ? 'Non è arrivata la conferma dell’invio. Riprova senza cambiare il testo: se la mail è già partita non ne parte una seconda.'
    : 'La risposta non è partita. Il testo è ancora qui: riprova fra poco.' };
}

// ---------- pagina /admin/risposte ----------
// h = { aDO, leggiCookie, leggiToken }
export async function gestisciRisposte(req, env, p, h) {
  if (p !== '/admin/risposte') return null;
  const url = new URL(req.url);
  const ma = h.leggiCookie(req, 'admin');
  const sess = ma ? await h.leggiToken(env, ma) : null;
  // Calendario dei post in attesa e collegamento con Metricool (worker/calendario-post.mjs)
  const post = await azioniPost(req, env, { archivio: (q, dati) => h.aDO(env, q, dati) }, Boolean(sess?.admin));
  if (post) return post;
  // Linguette «Messaggi» e «Registro degli invii» della dashboard (worker/email-ora.mjs): richieste in JSON.
  const azioneMessaggi = url.searchParams.get('messaggi');
  if (azioneMessaggi !== null) {
    const risposta = (dati, status = 200) => Response.json(dati, { status, headers: { 'cache-control': 'private, no-store' } });
    if (!sess?.admin) return risposta({ errore: 'Accedi alla dashboard.' }, 401);
    if (req.method !== 'POST' || req.headers.get('origin') !== url.origin) return risposta({ errore: 'Origine non valida.' }, 403);
    if (!AZIONI_MESSAGGI.includes(azioneMessaggi)) return risposta({ errore: 'Azione non valida.' }, 404);
    const corpo = await req.json().catch(() => null);
    return risposta(await h.aDO(env, '/promo-ora-' + azioneMessaggi, corpo && typeof corpo === 'object' ? corpo : {}));
  }
  // Bozza di Opus 5.6 e invio della risposta (JSON).
  const azioneRisposta = url.searchParams.get('risposta');
  if (azioneRisposta !== null) {
    const json = (dati, status = 200) => Response.json(dati, { status, headers: { 'cache-control': 'private, no-store' } });
    if (!sess?.admin) return json({ errore: 'La sessione è scaduta: accedi di nuovo alla dashboard.' }, 401);
    if (req.method !== 'POST' || req.headers.get('origin') !== url.origin) return json({ errore: 'Origine non valida.' }, 403);
    const corpo = await req.json().catch(() => null) || {};
    if (azioneRisposta === 'invia') return json(await inviaRisposta(env, h.aDO, corpo));
    if (azioneRisposta === 'memoria') return json(await h.aDO(env, '/saluto-memoria', { testo: String(corpo.testo || ''), prima: String(corpo.prima || '') }));
    if (azioneRisposta === 'ricorda') return json(await h.aDO(env, '/saluto-memoria-aggiungi', { testo: String(corpo.testo || '') }));
    if (azioneRisposta === 'genera') {
      const mail = await h.aDO(env, '/saluto-mail', { id: corpo.id });
      if (mail.errore) return json(mail);
      return json(await scriviBozza(env, h.aDO, mail, corpo));
    }
    return json({ errore: 'Azione non valida.' }, 404);
  }
  if (!sess?.admin) return Response.redirect(`${url.origin}/admin`, 302);
  if (req.method === 'POST') {
    if (req.headers.get('origin') !== url.origin) return new Response('Origine non valida.', { status: 403 });
    const f = await req.formData();
    const azione = String(f.get('azione') || ''), id = Number(f.get('id'));
    if (azione === 'recenti') {
      // Invio una tantum agli iscritti di prima: serve la casella di conferma.
      if (f.get('conferma') !== 'si') return Response.redirect(url.origin + '/admin/risposte?esito=conferma', 303);
      const r = await h.aDO(env, '/saluto-recenti', { giorni: Number(f.get('giorni')) });
      return Response.redirect(url.origin + '/admin/risposte?esito=' + (r?.ok ? 'coda-' + r.n : 'errore'), 303);
    }
    if (azione === 'svuota') {
      const r = await h.aDO(env, '/saluto-coda-svuota', {});
      return Response.redirect(url.origin + '/admin/risposte?esito=tolti-' + (r?.n || 0), 303);
    }
    if (azione === 'accendi' || azione === 'pausa') {
      await h.aDO(env, '/em-interruttore', { tipo: TIPO_SALUTO, attivo: azione === 'accendi' });
      return Response.redirect(url.origin + '/admin/risposte', 303);
    }
    if (azione === 'gestita' || azione === 'riapri') await h.aDO(env, '/saluto-gestita', { id, gestita: azione === 'gestita' });
    else if (azione === 'elimina') await h.aDO(env, '/saluto-elimina', { id });
    return Response.redirect(url.origin + '/admin/risposte' + (url.searchParams.get('vista') === 'tutte' ? '?vista=tutte' : ''), 303);
  }
  const dati = await h.aDO(env, '/saluto-elenco', {});
  return pagina(dati, url.searchParams.get('vista') === 'tutte', url.searchParams.get('esito') || '');
}

const esc = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dataOra = (t) => t ? new Intl.DateTimeFormat('it-IT', {
  timeZone: 'Europe/Rome', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
}).format(new Date(t)) : '';
const giornoDi = (t) => t ? new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(t)) : '';

const nf = new Intl.NumberFormat('it-IT');
const iscritti = (n) => n === 1 ? '1 iscritto' : nf.format(n) + ' iscritti';

// Riquadro «Il saluto»: acceso o in pausa, invii di oggi, coda, invio una tantum agli iscritti di prima.
function riquadroSaluto({ attivo, inviati, oggi = 0, coda = 0, recenti = [], regole }, esito) {
  // Attesa, quantità e orario si cambiano nella linguetta «Messaggi» (worker/email-regole.mjs).
  const quando = attesaScritta(regole), orario = orarioScritto(regole), ogniOra = regole.oraria;
  const m = /^(coda|tolti)-(\d+)$/.exec(esito);
  const messaggio = esito === 'conferma' ? 'Per mettere in coda il saluto serve la spunta sulla casella di conferma.'
    : esito === 'errore' ? 'L’invio non è partito. Riprova.'
    : m?.[1] === 'coda' ? (Number(m[2]) ? `Fatto: il saluto è in coda per ${iscritti(Number(m[2]))}.` : 'Nessun iscritto da aggiungere: in quel periodo lo hanno già avuto tutti quelli a cui spetta.')
    : m?.[1] === 'tolti' ? `Coda svuotata: ${iscritti(Number(m[2]))} in meno.` : '';
  const comando = (nome, testo, classe = 'secondario') => `<form method="post"><input type="hidden" name="azione" value="${nome}"><button class="${classe}">${testo}</button></form>`;
  const giorniCoda = Math.ceil(coda / (ogniOra * oreDi(regole)) * 7 / regole.giorni.length);
  return `<section class="stato saluto"><h2>Il saluto</h2>
${messaggio ? `<p class="avviso" role="status">${esc(messaggio)}</p>` : ''}
<div class="riga-stato"><span><span class="et${attivo ? '' : ' spento'}">${attivo ? 'Acceso' : 'In pausa'}</span> ${attivo
    ? `Parte da solo a chi si iscrive, ${quando}, ${orario}.` : 'In pausa non parte nessun saluto, nemmeno quelli in coda.'}</span>
${attivo ? comando('pausa', 'Metti in pausa') : comando('accendi', 'Accendi', '')}</div>
<div class="numeri"><span><b>${nf.format(inviati)}</b>inviati in tutto</span><span><b>${nf.format(oggi)}</b>inviati oggi</span><span><b>${nf.format(coda)}</b>in coda</span></div>
${coda ? `<div class="riga-stato"><span class="piccolo">Partono ${ogniOra} saluti ogni ora, prima i nuovi iscritti e poi la coda, che si svuota in circa ${giorniCoda === 1 ? 'un giorno' : giorniCoda + ' giorni'}.</span>${comando('svuota', 'Svuota la coda', 'secondario pericolo')}</div>` : ''}
<h3>Mandalo anche a chi è già iscritto</h3>
<p class="piccolo">Lo ricevono, una volta sola, gli iscritti in italiano che non hanno materie e non lo hanno già avuto. Partono ${ogniOra} saluti ogni ora, ${orario}, dal più recente, senza limite al giorno. Mettere in coda accende anche il saluto ai nuovi iscritti.</p>
<form method="post" class="recenti"><input type="hidden" name="azione" value="recenti">
<label>A chi <select name="giorni">${recenti.map((r) => `<option value="${r.giorni}">Iscritti negli ultimi ${r.giorni} giorni · ${iscritti(r.n)}</option>`).join('')}</select></label>
<label class="spunta"><input type="checkbox" name="conferma" value="si" required> Confermo l’invio a questi iscritti</label>
<button>Metti in coda</button></form></section>`;
}

// Riquadro della bozza, copiato dentro la scheda quando serve.
const BOZZA = `<div class="bozza">
<p class="attesa" role="status" hidden>Opus 5.6 sta scrivendo la risposta…</p>
<p class="avviso errore" role="alert" hidden></p>
<div class="fila larga"><label>La tua risposta</label><span class="piccolo chi"></span></div>
<p class="avviso controllo" hidden><b>Da controllare prima di inviare.</b> <span></span></p>
<textarea maxlength="${MAX_RISPOSTA}"></textarea>
<div class="fila ritocchi"><button type="button" class="secondario" data-fai="breve">Più breve</button><button type="button" class="secondario" data-fai="cordiale">Più cordiale</button><button type="button" class="secondario" data-fai="rigenera">Rigenera</button>
<input maxlength="500" aria-label="Che cosa cambiare nella bozza" placeholder="Oppure scrivi che cosa cambiare"></div>
<div class="fila scelta-nota" hidden><button type="button" class="secondario" data-fai="nota">Cambia solo questa mail</button><button type="button" class="secondario" data-fai="ricorda">Cambia e ricorda per le prossime</button></div>
<p class="piccolo ricordata" role="status" hidden></p>
<div class="fila finale"><button type="button" data-fai="chiedi">Invia</button><button type="button" class="secondario" data-fai="chiudi">Chiudi la bozza</button></div>
<div class="fila conferma" hidden><b></b><button type="button" data-fai="invia">Sì, invia</button><button type="button" class="secondario" data-fai="annulla">Annulla</button></div>
</div>`;

// Codice del browser, inserito come sorgente nella pagina: nessun riferimento a variabili del modulo.
// La bozza resta nella scheda del browser (sessionStorage), così non si perde se la pagina si ricarica.
const cliente = String.raw`function () {
  const memoria = {
    leggi: (id) => { try { return JSON.parse(sessionStorage.getItem('risposta-' + id)); } catch { return null; } },
    scrivi: (id, v) => { try { v ? sessionStorage.setItem('risposta-' + id, JSON.stringify(v)) : sessionStorage.removeItem('risposta-' + id); } catch { /* memoria non disponibile */ } },
  };
  async function chiedi(azione, corpo) {
    try {
      const r = await fetch('/admin/risposte?risposta=' + azione, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) });
      const d = await r.json();
      return d && typeof d === 'object' ? d : { errore: 'Il sito non ha risposto. Riprova.' };
    } catch { return { errore: 'Il sito non ha risposto. Controlla la connessione e riprova.' }; }
  }
  // Memoria dell'IA: testo modificabile, una istruzione per riga.
  const memoriaIa = (() => {
    const box = document.getElementById('memoria'), t = box.querySelector('textarea'), salva = box.querySelector('button'), esito = box.querySelector('[role=status]');
    let salvata = t.value;
    const conta = () => { const n = salvata.split('\n').filter((r) => r.trim()).length; box.querySelector('.quante').textContent = n ? n === 1 ? '1 istruzione' : n + ' istruzioni' : 'vuota'; };
    const alta = () => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; };
    const stato = () => { salva.disabled = t.value === salvata; alta(); };
    t.addEventListener('input', () => { esito.textContent = ''; stato(); });
    box.addEventListener('toggle', alta);
    salva.addEventListener('click', async () => {
      salva.disabled = true; esito.textContent = '';
      const d = await chiedi('memoria', { testo: t.value, prima: salvata });
      if (d.errore) { esito.textContent = d.errore; salva.disabled = false; return; }
      salvata = t.value = d.memoria; esito.textContent = 'Salvata: vale dalla prossima bozza.'; conta(); stato();
    });
    return { aggiorna(m) {
      // Se c'è una modifica non salvata si tiene, con l'istruzione nuova in fondo.
      if (t.value === salvata) t.value = m;
      else if (m !== salvata) t.value = t.value.trimEnd() + '\n' + m.split('\n').pop();
      salvata = m; conta(); stato();
    } };
  })();
  for (const scheda of document.querySelectorAll('.risposta')) {
    const id = Number(scheda.dataset.id), azioni = scheda.querySelector('.azioni');
    if (!azioni.querySelector('[data-fai]')) continue;
    let q = null, stato = { testo: '', avviso: '', ia: false }, occupata = false;
    const $ = (s) => q.querySelector(s);
    function apri() {
      if (!q) {
        q = document.getElementById('bozza').content.firstElementChild.cloneNode(true);
        const t = $('textarea'); t.id = 'testo-' + id; $('label').htmlFor = t.id;
        t.addEventListener('input', () => { stato.testo = t.value; memoria.scrivi(id, stato); alta(); });
        const nota = $('input');
        nota.addEventListener('input', () => { $('.scelta-nota').hidden = !nota.value.trim(); });
        nota.addEventListener('keydown', (e) => { if (e.key === 'Enter' && nota.value.trim()) { e.preventDefault(); genera('', nota.value.trim()); } });
        scheda.append(q);
      }
      q.hidden = false; azioni.hidden = true; conferma(false); errore('');
    }
    function alta() { const t = $('textarea'); t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; }
    function errore(x) { const e = $('.errore'); e.textContent = x; e.hidden = !x; }
    function conferma(si) { $('.conferma').hidden = !si; $('.finale').hidden = si; if (si) $('.conferma b').textContent = 'Inviare a ' + scheda.dataset.email + '?'; }
    function mostra() {
      $('textarea').value = stato.testo; alta();
      $('.chi').textContent = stato.ia ? 'Bozza di Opus 5.6, la puoi modificare' : 'Scritta da te';
      $('.controllo span').textContent = stato.avviso || ''; $('.controllo').hidden = !stato.avviso;
    }
    function lavora(si) {
      occupata = si;
      for (const x of q.querySelectorAll('button, textarea, input')) x.disabled = si;
    }
    async function genera(stile, nota) {
      if (occupata) return;
      apri(); lavora(true); $('.attesa').hidden = false;
      const prima = Boolean(stato.testo.trim());
      if (!prima) for (const s of ['.larga', 'textarea', '.ritocchi', '.finale']) $(s).hidden = true;
      $('.ricordata').hidden = true;
      const d = await chiedi('genera', { id, stile, nota, testo: stile || nota ? stato.testo : '' });
      lavora(false); $('.attesa').hidden = true;
      for (const s of ['.larga', 'textarea', '.ritocchi', '.finale']) $(s).hidden = false;
      if (d.errore) { mostra(); errore(d.errore); return; }
      stato = { testo: d.testo, avviso: d.avviso || '', ia: true };
      memoria.scrivi(id, stato); mostra();
      $('input').value = ''; $('.scelta-nota').hidden = true;
    }
    // «Cambia e ricorda»: l'indicazione entra nella memoria, poi si applica anche a questa bozza.
    async function ricorda(nota) {
      if (occupata || !nota) return;
      lavora(true); errore('');
      const d = await chiedi('ricorda', { testo: nota });
      lavora(false);
      if (d.errore) { errore(d.errore); return; }
      memoriaIa.aggiorna(d.memoria);
      await genera('', nota);
      const r = $('.ricordata'); r.textContent = 'Aggiunta alla memoria: «' + nota + '»'; r.hidden = false;
    }
    async function invia() {
      if (occupata) return;
      lavora(true); errore('');
      const d = await chiedi('invia', { id, testo: stato.testo });
      lavora(false);
      if (d.errore) { conferma(false); errore(d.errore); return; }
      memoria.scrivi(id, null);
      const fine = document.createElement('p');
      fine.className = 'inviata'; fine.setAttribute('role', 'status'); fine.textContent = 'Risposta inviata, mail segnata come fatta';
      q.replaceChildren(fine);
      for (const n of document.querySelectorAll('[data-nuove]')) n.textContent = d.nuove;
    }
    scheda.addEventListener('click', (e) => {
      const fai = e.target.closest('[data-fai]')?.dataset.fai;
      if (!fai) return;
      if (fai === 'genera') genera('', '');
      else if (fai === 'mano') { apri(); mostra(); $('textarea').focus(); }
      else if (fai === 'rigenera') genera('', '');
      else if (fai === 'breve' || fai === 'cordiale') genera(fai, '');
      else if (fai === 'nota') genera('', $('input').value.trim());
      else if (fai === 'ricorda') ricorda($('input').value.trim());
      else if (fai === 'chiedi') { errore(''); if (stato.testo.trim()) conferma(true); else errore('La risposta è vuota.'); }
      else if (fai === 'annulla') conferma(false);
      else if (fai === 'invia') invia();
      else if (fai === 'chiudi') { q.hidden = true; azioni.hidden = false; stato = { testo: '', avviso: '', ia: false }; memoria.scrivi(id, null); }
    });
    const salvata = memoria.leggi(id);
    if (salvata && typeof salvata.testo === 'string' && salvata.testo) { stato = salvata; apri(); mostra(); }
  }
}`;

function pagina(dati, tutte, esito = '') {
  const { righe, totale, nuove, inviati } = dati;
  const nIstruzioni = righeDi(dati.memoria).length;
  const mostrate = tutte ? righe : righe.filter((r) => !r.gestita);
  const azione = (nome, id, testo, classe = 'secondario') => `<form method="post"${tutte ? ' action="/admin/risposte?vista=tutte"' : ''}>
<input type="hidden" name="azione" value="${nome}"><input type="hidden" name="id" value="${id}"><button class="${classe}">${testo}</button></form>`;
  const schede = mostrate.map((r) => {
    const nome = r.nome || r.nome_account || '';
    const stato = !r.iscritto ? '<span class="et spento">Indirizzo non iscritto al sito</span>'
      : `<span class="et${r.materie ? '' : ' spento'}">${r.materie ? (r.materie === 1 ? 'Ha 1 materia' : 'Ha ' + r.materie + ' materie') : 'Nessuna materia'}</span>
<span class="piccolo">Iscritto il ${esc(giornoDi(r.iscritto))}</span>`;
    return `<article class="risposta${r.gestita ? ' fatta' : ''}" data-id="${r.id}" data-email="${esc(r.email)}">
<header><div><b>${esc(nome || r.email)}</b>${nome ? ` <span class="piccolo">${esc(r.email)}</span>` : ''}</div><span class="piccolo">${esc(dataOra(r.quando))}</span></header>
<p class="stato-studente">${stato}</p>
<div class="testo">${esc(r.testo)}</div>
${r.risposta_il ? `<div class="mia"><p class="piccolo">Hai risposto ${esc(dataOra(r.risposta_il))}</p><div>${esc(r.risposta)}</div></div>` : ''}
<div class="azioni">${r.risposta_il ? '' : `<button type="button" data-fai="genera">Genera risposta IA</button><button type="button" class="secondario" data-fai="mano">Scrivo io</button>`}
${r.gestita ? azione('riapri', r.id, 'Rimetti fra quelle da leggere') : azione('gestita', r.id, 'Fatto')}
${azione('elimina', r.id, 'Elimina', 'secondario pericolo')}</div></article>`;
  }).join('');
  const quota = inviati ? ` (${new Intl.NumberFormat('it-IT', { style: 'percent', maximumFractionDigits: 0 }).format(Math.min(1, totale / inviati))} dei saluti)` : '';
  return new Response(
    `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Risposte degli studenti</title><style>
body{font-family:'Source Sans 3',system-ui,sans-serif;background:#faf8f2;color:#22302f;margin:0;padding:24px 16px;line-height:1.45}
main{max-width:820px;margin:0 auto}h1{font-family:Georgia,serif;font-weight:600;margin:0 0 6px}a{color:#2f6f68}
.piccolo{font-size:13px;color:#5a6664}.stato{background:#fff;border:1px solid #ddd6c8;border-radius:12px;padding:12px 16px;margin:14px 0}
.numeri{display:flex;flex-wrap:wrap;gap:8px 26px;margin:4px 0 0}.numeri b{font-family:Georgia,serif;font-size:22px;font-weight:600;margin-right:6px}
.viste{display:flex;gap:8px;margin:18px 0 10px}.viste a{font-weight:600;font-size:14px;text-decoration:none;border:1px solid #2f6f68;border-radius:999px;padding:5px 14px}
.viste a[aria-current]{background:#2f6f68;color:#fff}
.risposta{background:#fff;border:1px solid #ddd6c8;border-radius:12px;padding:14px 16px;margin:0 0 12px}.risposta.fatta{opacity:.72}
.risposta header{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:baseline}
.stato-studente{margin:6px 0 10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.testo{white-space:pre-wrap;overflow-wrap:anywhere;border-left:3px solid #c9dcd6;padding:2px 0 2px 12px;margin:0 0 12px;font-size:16px}
.azioni{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.azioni form{margin:0}
button,.bottone{font:inherit;font-weight:600;background:#2f6f68;color:#fff;border:0;border-radius:999px;padding:7px 16px;cursor:pointer;text-decoration:none;font-size:14px}
button.secondario{background:transparent;color:#2f6f68;border:1px solid #2f6f68;padding:6px 14px}button.pericolo{color:#8a4a3a;border-color:#d9b9ae}
.et{font-size:13px;font-weight:600;color:#2f6f68;background:#e4f1ec;border-radius:999px;padding:2px 10px}.et.spento{color:#7a6a55;background:#f1ece2}
.avviso{background:#fbeee0;border:1px solid #e8c9a3;border-radius:10px;padding:10px 14px;margin:8px 0}.vuoto{color:#5a6664;padding:18px 0}
code{font-family:ui-monospace,Menlo,monospace;background:#f1ede4;border-radius:6px;padding:1px 6px}
.saluto h2{font-family:Georgia,serif;font-weight:600;font-size:20px;margin:2px 0 10px}.saluto h3{font-size:16px;margin:16px 0 4px}
.saluto form{margin:0}.riga-stato{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:8px 0}
.recenti{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin-top:10px}.recenti label{font-weight:600;font-size:14px}
.recenti select{font:inherit;font-size:15px;padding:6px 8px;border:1px solid #cfc7b6;border-radius:8px;background:#fff;margin-left:6px}
.recenti .spunta{font-weight:400;display:flex;gap:6px;align-items:center}
button:disabled{opacity:.55;cursor:default}[hidden]{display:none!important}
.mia{background:#eef5f2;border-radius:10px;padding:10px 14px;margin:0 0 12px}.mia p{margin:0 0 4px}.mia div{white-space:pre-wrap;overflow-wrap:anywhere}
.bozza{background:#eef5f2;border-radius:10px;padding:14px 16px;display:flex;flex-direction:column;gap:12px}
.bozza .fila{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.bozza .fila.larga{justify-content:space-between}
.bozza label{font-weight:700}.bozza .avviso{margin:0;font-size:15px}.bozza .attesa{font-weight:600;color:#2f6f68;margin:0}
.bozza textarea,.memoria textarea{font:inherit;font-size:16px;line-height:1.5;width:100%;box-sizing:border-box;min-height:200px;resize:vertical;border:1px solid #b9cfca;border-radius:8px;padding:12px 14px;background:#fff;color:#22302f}
.bozza input{font:inherit;font-size:15px;flex:1 1 220px;min-width:0;box-sizing:border-box;border:1px solid #b9cfca;border-radius:999px;padding:6px 15px;background:#fff;color:#22302f}
.bozza .ritocchi button,.bozza .scelta-nota button{border-color:#b9cfca}.bozza .ricordata{margin:0}
.memoria summary{cursor:pointer;font-size:16px}.memoria textarea{min-height:130px}.memoria .fila{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:10px}.inviata{color:#2f6f68;font-weight:600;margin:0}
.dentro .solo-fuori{display:none}.dentro body{background:transparent;padding:0 0 4px;display:flow-root}.dentro main{margin:0;max-width:none}
@media (prefers-color-scheme:dark){.dentro{color-scheme:dark}.dentro body{color:#e6ebe8}.dentro a{color:#6fb8ad}.dentro .piccolo,.dentro .vuoto{color:#a3aeab}
.dentro .stato,.dentro .risposta{background:#192120;border-color:#2b3533}.dentro code,.dentro .recenti select{background:#232c2b;border-color:#2b3533;color:inherit}
.dentro button.secondario{color:#6fb8ad;border-color:#6fb8ad}.dentro button.pericolo{color:#e3826f;border-color:#6b433a}.dentro .bottone,.dentro .viste a[aria-current]{color:#fff}
.dentro .et{background:#1e3532;color:#8fd0c5}.dentro .et.spento{background:#2b2a25;color:#c9b99f}.dentro .avviso{background:#33291b;border-color:#6b5533}
.dentro .bozza,.dentro .mia{background:#1c2b29}.dentro .bozza textarea,.dentro .memoria textarea,.dentro .bozza input{background:#141b1a;border-color:#3a4a47;color:inherit}
.dentro .bozza .attesa,.dentro .inviata{color:#8fd0c5}.dentro .bozza .ritocchi button{border-color:#3a4a47}}
</style><script>if(self!==top)document.documentElement.classList.add('dentro')</script></head><body><main>
<p class="piccolo solo-fuori"><a href="/admin/sito#risposte">← Dashboard</a></p>
<h1 class="solo-fuori">Risposte degli studenti</h1>
<p class="piccolo">Chi risponde all’email «Un saluto da Carmine» scrive a <code>${INDIRIZZO_RISPOSTE}</code>: i messaggi arrivano qui. «Genera risposta IA» prepara una bozza con Opus 5.6: la leggi, la cambi e la invii da qui, dallo stesso indirizzo.</p>
${riquadroSaluto(dati, esito)}
<div class="stato"><div class="numeri"><span><b>${totale}</b>risposte ricevute${quota}</span><span><b data-nuove>${nuove}</b>da leggere</span></div></div>
<details class="stato memoria" id="memoria"><summary><b>Memoria dell’IA</b> <span class="piccolo quante">${nIstruzioni ? nIstruzioni === 1 ? '1 istruzione' : nIstruzioni + ' istruzioni' : 'vuota'}</span></summary>
<p class="piccolo"><label for="testo-memoria">Opus 5.6 la rilegge prima di scrivere ogni risposta. Un’istruzione per riga: come rispondere, che cosa proporre, informazioni che sul sito non ci sono. Per toglierne una cancella la riga.</label></p>
<textarea id="testo-memoria" maxlength="${MAX_MEMORIA}" rows="5" placeholder="Per esempio: Se chiedono una lezione individuale, chiedi prima la data dell’esame.">${esc(dati.memoria)}</textarea>
<div class="fila"><button type="button" disabled>Salva la memoria</button><span class="piccolo" role="status"></span></div></details>
<nav class="viste"><a href="/admin/risposte"${tutte ? '' : ' aria-current="page"'}>Da leggere (<span data-nuove>${nuove}</span>)</a><a href="/admin/risposte?vista=tutte"${tutte ? ' aria-current="page"' : ''}>Tutte (${totale})</a></nav>
${schede || `<p class="vuoto">${tutte || !totale ? 'Nessuna risposta per ora.' : 'Nessuna risposta da leggere.'}</p>`}
</main><template id="bozza">${BOZZA}</template><script>(${cliente})()</script></body></html>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } },
  );
}
