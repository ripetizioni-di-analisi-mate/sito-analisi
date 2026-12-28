// Saluto di Carmine ai nuovi iscritti e raccolta delle risposte (richiesta di Carmine del 23/12/2026).
//  - Circa un'ora dopo l'iscrizione parte un'email personale, in prima persona, che invita a rispondere e a provare
//    l'Orientamento. Solo account in italiano, senza materie, non studenti dei corsi, non Premium o GM.
//    Flusso «saluto» di worker/email-automatiche.mjs: si accende da Dashboard → Email automatiche → Flussi e risultati
//    (alla nascita è in pausa) e vale per chi si iscrive da quel momento in poi.
//  - L'email ha come indirizzo di risposta INDIRIZZO_RISPOSTE. Cloudflare Email Routing consegna quella posta a questo
//    Worker (gestore `email` in worker/index.mjs) e le risposte si leggono in /admin/risposte.
//    Senza la regola di Email Routing per INDIRIZZO_RISPOSTE le risposte tornano indietro: prima la regola, poi il flusso.
import { azioniPost } from './calendario-post.mjs';
import { componiEmail, SITO_EMAIL } from './email.mjs';
import { htmlInTesto, leggiPosta } from './entrate-esterne.mjs';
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
}

export const contaRisposte = (o) => ({
  totale: o.riga('SELECT COUNT(*) AS n FROM saluto_risposte')?.n || 0,
  nuove: o.riga('SELECT COUNT(*) AS n FROM saluto_risposte WHERE gestita IS NULL')?.n || 0,
});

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
        coda: inCoda(o),
        oggi: o.riga('SELECT COUNT(*) AS n FROM email_automatiche WHERE tipo = ? AND inviato >= ?', TIPO_SALUTO, Date.parse(new Date(ora).toISOString().slice(0, 10)))?.n || 0,
        recenti: PERIODI_RECENTI.map((giorni) => ({ giorni, n: iscrittiRecenti(o, ora, giorni).length })),
        righe: o.righe(`
          SELECT r.id, r.quando, r.email, r.nome, r.oggetto, r.testo, r.gestita,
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

function pagina(dati, tutte, esito = '') {
  const { righe, totale, nuove, inviati } = dati;
  const mostrate = tutte ? righe : righe.filter((r) => !r.gestita);
  const azione = (nome, id, testo, classe = 'secondario') => `<form method="post"${tutte ? ' action="/admin/risposte?vista=tutte"' : ''}>
<input type="hidden" name="azione" value="${nome}"><input type="hidden" name="id" value="${id}"><button class="${classe}">${testo}</button></form>`;
  const schede = mostrate.map((r) => {
    const nome = r.nome || r.nome_account || '';
    const stato = !r.iscritto ? '<span class="et spento">Indirizzo non iscritto al sito</span>'
      : `<span class="et${r.materie ? '' : ' spento'}">${r.materie ? (r.materie === 1 ? 'Ha 1 materia' : 'Ha ' + r.materie + ' materie') : 'Nessuna materia'}</span>
<span class="piccolo">Iscritto il ${esc(giornoDi(r.iscritto))}</span>`;
    const oggetto = /^re:/i.test(r.oggetto || '') ? r.oggetto : 'Re: ' + (r.oggetto || 'Un saluto da Carmine');
    return `<article class="risposta${r.gestita ? ' fatta' : ''}">
<header><div><b>${esc(nome || r.email)}</b>${nome ? ` <span class="piccolo">${esc(r.email)}</span>` : ''}</div><span class="piccolo">${esc(dataOra(r.quando))}</span></header>
<p class="stato-studente">${stato}</p>
<div class="testo">${esc(r.testo)}</div>
<div class="azioni"><a class="bottone" href="mailto:${esc(encodeURIComponent(r.email).replace(/%40/g, '@'))}?subject=${esc(encodeURIComponent(oggetto))}">Rispondi</a>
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
.dentro .solo-fuori{display:none}.dentro body{background:transparent;padding:0 0 4px;display:flow-root}.dentro main{margin:0;max-width:none}
@media (prefers-color-scheme:dark){.dentro{color-scheme:dark}.dentro body{color:#e6ebe8}.dentro a{color:#6fb8ad}.dentro .piccolo,.dentro .vuoto{color:#a3aeab}
.dentro .stato,.dentro .risposta{background:#192120;border-color:#2b3533}.dentro code,.dentro .recenti select{background:#232c2b;border-color:#2b3533;color:inherit}
.dentro button.secondario{color:#6fb8ad;border-color:#6fb8ad}.dentro button.pericolo{color:#e3826f;border-color:#6b433a}.dentro .bottone,.dentro .viste a[aria-current]{color:#fff}
.dentro .et{background:#1e3532;color:#8fd0c5}.dentro .et.spento{background:#2b2a25;color:#c9b99f}.dentro .avviso{background:#33291b;border-color:#6b5533}}
</style><script>if(self!==top)document.documentElement.classList.add('dentro')</script></head><body><main>
<p class="piccolo solo-fuori"><a href="/admin/sito#risposte">← Dashboard</a></p>
<h1 class="solo-fuori">Risposte degli studenti</h1>
<p class="piccolo">Chi risponde all’email «Un saluto da Carmine» scrive a <code>${INDIRIZZO_RISPOSTE}</code>: i messaggi arrivano qui. «Rispondi» apre il tuo programma di posta con l’indirizzo dello studente già scritto.</p>
${riquadroSaluto(dati, esito)}
<div class="stato"><div class="numeri"><span><b>${totale}</b>risposte ricevute${quota}</span><span><b>${nuove}</b>da leggere</span></div></div>
<nav class="viste"><a href="/admin/risposte"${tutte ? '' : ' aria-current="page"'}>Da leggere (${nuove})</a><a href="/admin/risposte?vista=tutte"${tutte ? ' aria-current="page"' : ''}>Tutte (${totale})</a></nav>
${schede || `<p class="vuoto">${tutte || !totale ? 'Nessuna risposta per ora.' : 'Nessuna risposta da leggere.'}</p>`}
</main></body></html>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } },
  );
}
