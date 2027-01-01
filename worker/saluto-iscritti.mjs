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
import { paginaPosta } from './posta-pagina.mjs';
import { scriviBozza } from './risposte-ia.mjs';
import { attesaScritta, AZIONI_MESSAGGI, FIRMA_SALUTO, leggiRegole, leggiTesti, orarioScritto, oreDi, paragrafi, riempi, TESTO_SALUTO } from './email-regole.mjs';

export const TIPO_SALUTO = 'saluto';
export const INDIRIZZO_RISPOSTE = 'carmine@ripetizionidianalisi.com';
export const RISPONDI_A = 'Carmine Tornincasa <' + INDIRIZZO_RISPOSTE + '>';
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
  // Conversazioni (31/12/2026): le risposte di Carmine stanno in una tabella loro, così in una conversazione se ne può
  // mandare più di una. Quelle inviate prima, scritte accanto alla mail, si copiano una volta sola.
  sql.exec(`
    CREATE INDEX IF NOT EXISTS saluto_risposte_email ON saluto_risposte(email);
    CREATE INDEX IF NOT EXISTS saluto_risposte_aperte ON saluto_risposte(email) WHERE gestita IS NULL;
    CREATE TABLE IF NOT EXISTS posta_inviate (
      id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, quando INTEGER NOT NULL, testo TEXT NOT NULL, su INTEGER
    );
    CREATE INDEX IF NOT EXISTS posta_inviate_email ON posta_inviate(email);
    CREATE INDEX IF NOT EXISTS posta_inviate_su ON posta_inviate(su);
    INSERT INTO posta_inviate (email, quando, testo, su)
      SELECT r.email, r.risposta_il, r.risposta, r.id FROM saluto_risposte r
      WHERE r.risposta_il IS NOT NULL AND r.risposta IS NOT NULL AND NOT EXISTS (SELECT 1 FROM posta_inviate p WHERE p.su = r.id);
  `);
}

// totale = mail ricevute, persone = conversazioni, nuove = conversazioni con almeno una mail da leggere.
export const contaRisposte = (o) => o.riga(`SELECT COUNT(*) AS totale, COUNT(DISTINCT email) AS persone,
  COUNT(DISTINCT CASE WHEN gestita IS NULL THEN email END) AS nuove FROM saluto_risposte`) || { totale: 0, persone: 0, nuove: 0 };

// Solo il numero delle persone in attesa: lo chiedono Aula e dashboard ogni minuto, quindi legge soltanto le mail aperte.
export const contaNuove = (o) => o.riga('SELECT COUNT(DISTINCT email) AS nuove FROM saluto_risposte WHERE gestita IS NULL')?.nuove || 0;

// Il saluto mandato a quella persona, con il testo: così si rilegge a che cosa sta rispondendo. Dell'invio si conserva solo
// la data; se il testo è stato cambiato dopo, `cambiato` lo dice.
function salutoInviato(o, email, nome) {
  const quando = o.riga('SELECT MAX(inviato) AS q FROM email_automatiche WHERE email = ? AND tipo = ?', email, TIPO_SALUTO)?.q;
  if (!quando) return null;
  const mio = leggiTesti(o)[TIPO_SALUTO];
  return { quando, testo: paragrafi((mio || TESTO_SALUTO).testo, { nome: String(nome || '').trim().split(/\s+/)[0] }).join('\n\n'), cambiato: Boolean(mio && mio.quando > quando) };
}

// I solleciti di pagamento dell'Aula (worker/aula-solleciti.mjs): le risposte a quelle email arrivano qui, quindi si vedono nella conversazione.
const sollecitiMandati = (o, email) => o.righe(`SELECT s.canale, s.importo, s.creato FROM aula_solleciti s JOIN aula_studenti a ON a.id = s.studente
  WHERE lower(a.email) = ? ORDER BY s.creato`, email).map((s) => ({ mio: true, avviso: true, quando: Date.parse(s.creato), posto: 0,
  testo: `Sollecito di pagamento ${s.canale === 'whatsapp' ? 'preparato su WhatsApp' : 'via email'}: ${String(s.importo).replace('.', ',')} € da saldare.` }));

// ---------- conversazioni: una per indirizzo, con le mail dello studente e le risposte di Carmine ----------
const POSTA_PAGINA = 50;
const indirizzo = (x) => String(x || '').trim().toLowerCase();
const ultimaMail = (o, email) => o.riga('SELECT id, oggetto, mid, invio FROM saluto_risposte WHERE email = ? ORDER BY id DESC LIMIT 1', email);
const quanteInviate = (o, email) => o.riga('SELECT COUNT(*) AS n FROM posta_inviate WHERE email = ?', email)?.n || 0;

// vista = 'nuove' (almeno una mail da leggere) oppure 'archivio' (tutte lette o con risposta).
function elencoPosta(o, { vista, q, da }) {
  const cerca = String(q || '').trim().toLowerCase().slice(0, 80), inizio = Math.max(0, Math.trunc(Number(da)) || 0);
  const righe = o.righe(`
    SELECT * FROM (
      SELECT r.email, COALESCE((SELECT x.nome FROM saluto_risposte x WHERE x.email = r.email AND x.nome IS NOT NULL ORDER BY x.id DESC LIMIT 1), MAX(u.nome), '') AS nome,
        COUNT(*) AS ricevute, SUM(CASE WHEN r.gestita IS NULL THEN 1 ELSE 0 END) AS aperte, MAX(r.quando) AS arrivata,
        (SELECT COUNT(*) FROM posta_inviate p WHERE p.email = r.email) AS inviate,
        MAX(MAX(r.quando), COALESCE((SELECT MAX(p.quando) FROM posta_inviate p WHERE p.email = r.email), 0)) AS ultimo
      FROM saluto_risposte r LEFT JOIN utenti u ON u.email = r.email GROUP BY r.email
    ) WHERE aperte ${vista === 'archivio' ? '= 0' : '> 0'}${cerca ? ' AND (instr(lower(email), ?) > 0 OR instr(lower(nome), ?) > 0)' : ''}
    ORDER BY ${vista === 'archivio' ? 'ultimo' : 'arrivata'} DESC, email LIMIT ${POSTA_PAGINA + 1} OFFSET ${inizio}`, ...(cerca ? [cerca, cerca] : []));
  const { persone, nuove } = contaRisposte(o);
  return { righe: righe.slice(0, POSTA_PAGINA), altre: righe.length > POSTA_PAGINA, nuove, archivio: persone - nuove };
}

// In ordine di arrivo; a parità di istante la risposta viene subito dopo la mail a cui risponde.
const inOrdine = (x, y) => x.quando - y.quando || x.posto - y.posto;

function conversazione(o, chi) {
  const email = indirizzo(chi);
  const mail = o.righe('SELECT id, quando, nome, testo, gestita FROM saluto_risposte WHERE email = ? ORDER BY id', email);
  if (!mail.length) return { errore: 'Conversazione non trovata.' };
  const mie = o.righe('SELECT quando, testo, su FROM posta_inviate WHERE email = ? ORDER BY id', email);
  const u = o.riga('SELECT nome, creato FROM utenti WHERE email = ?', email);
  return {
    email, nome: mail.findLast((m) => m.nome)?.nome || u?.nome || '', iscritto: u?.creato || null,
    materie: o.riga('SELECT COUNT(*) AS n FROM abilitazioni WHERE email = ?', email)?.n || 0,
    saluto: salutoInviato(o, email, u?.nome),
    messaggi: [...mail.map((m) => ({ mio: false, quando: m.quando, posto: m.id, testo: m.testo, nuova: !m.gestita })),
      ...mie.map((m) => ({ mio: true, quando: m.quando, posto: m.su + 0.5, testo: m.testo })), ...sollecitiMandati(o, email)].sort(inOrdine),
    // Fotografia della conversazione: con l'invio torna indietro, così non si risponde a un messaggio non ancora letto.
    ultima: mail.at(-1).id, inviate: mie.length, aperta: mail.some((m) => !m.gestita),
  };
}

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
      o.sql.exec('DELETE FROM saluto_risposte WHERE id NOT IN (SELECT id FROM saluto_risposte ORDER BY id DESC LIMIT 20000)');
      return { ok: true };
    }
    case '/saluto-posta':
      return elencoPosta(o, c);
    case '/saluto-conta':
      return { nuove: contaNuove(o) };
    case '/saluto-conversazione':
      return conversazione(o, c.email);
    case '/saluto-gestita':
      // Archivia fino all'ultima mail letta; «Rimetti fra le nuove» riapre l'ultima.
      if (c.gestita) o.sql.exec('UPDATE saluto_risposte SET gestita = ? WHERE email = ? AND gestita IS NULL AND id <= ?', ora, indirizzo(c.email), Number(c.ultima));
      else o.sql.exec('UPDATE saluto_risposte SET gestita = NULL WHERE id = ?', ultimaMail(o, indirizzo(c.email))?.id || 0);
      return { ok: true, ...contaRisposte(o) };
    case '/saluto-elimina':
      o.sql.exec('DELETE FROM posta_inviate WHERE email = ?', indirizzo(c.email));
      o.sql.exec('DELETE FROM saluto_risposte WHERE email = ?', indirizzo(c.email));
      return { ok: true, ...contaRisposte(o) };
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
      // Quello che serve per la bozza: le mail ancora senza risposta (in mancanza, l'ultima), l'account e gli scambi precedenti.
      const email = indirizzo(c.email), v = conversazione(o, email);
      if (v.errore) return v;
      const mail = o.righe('SELECT id, oggetto, testo, gestita FROM saluto_risposte WHERE email = ? ORDER BY id', email);
      const aperte = mail.filter((m) => !m.gestita), daLeggere = aperte.length ? aperte : [mail.at(-1)], dentro = new Set(daLeggere.map((m) => m.id));
      return {
        nome: v.nome, nome_account: o.riga('SELECT nome FROM utenti WHERE email = ?', email)?.nome || '', iscritto: v.iscritto,
        oggetto: daLeggere.at(-1).oggetto, testo: daLeggere.map((m) => m.testo).join('\n\n').slice(-MAX_TESTO),
        memoria: memoriaDi(o),
        materie: o.righe('SELECT materia FROM abilitazioni WHERE email = ? LIMIT 40', email).map((x) => x.materia),
        scambi: v.messaggi.filter((m) => m.mio || !dentro.has(m.posto)).slice(-8).map(({ mio, testo }) => ({ mio, testo })),
      };
    }
    case '/saluto-invio-prendi': {
      // Si risponde solo alla conversazione che Carmine ha davanti: se è cambiata (mail nuova, risposta da un'altra
      // finestra) l'invio si ferma. Chi preme due volte non fa partire due email.
      const email = indirizzo(c.email), r = ultimaMail(o, email), n = quanteInviate(o, email);
      if (!r) return { errore: 'Conversazione non trovata.' };
      if (r.id !== Number(c.ultima)) return { errore: 'Nel frattempo è arrivata un’altra mail da questa persona. Leggila, poi invia.', aggiorna: true };
      if (n !== Number(c.inviate)) return { errore: 'A questa mail hai già risposto da un’altra finestra. La conversazione è stata aggiornata.', aggiorna: true };
      if (r.invio && ora - r.invio < 60000) return { errore: 'La risposta sta già partendo.' };
      o.sql.exec('UPDATE saluto_risposte SET invio = ? WHERE id = ?', ora, r.id);
      return { id: r.id, email, oggetto: r.oggetto, n, mid: r.mid,
        catena: o.righe('SELECT mid FROM saluto_risposte WHERE email = ? AND mid IS NOT NULL ORDER BY id DESC LIMIT 6', email).map((x) => x.mid).reverse() };
    }
    case '/saluto-invio-esito':
      o.sql.exec('UPDATE saluto_risposte SET invio = NULL WHERE id = ?', Number(c.id));
      if (c.testo) {
        const email = indirizzo(c.email);
        o.sql.exec('INSERT INTO posta_inviate (email, quando, testo, su) VALUES (?, ?, ?, ?)', email, ora, String(c.testo).slice(0, MAX_RISPOSTA), Number(c.id));
        o.sql.exec('UPDATE saluto_risposte SET gestita = ? WHERE email = ? AND gestita IS NULL AND id <= ?', ora, email, Number(c.id));
      }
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
  const buono = (x) => /^<[^<>\s]+>$/.test(x || ''), mid = buono(mail.mid) ? mail.mid : null;
  const catena = [...new Set((mail.catena || []).filter(buono))];
  return {
    from: RISPONDI_A, reply_to: RISPONDI_A, subject: oggettoRisposta(mail.oggetto), text: testo,
    html: `<div style="font:16px/1.55 Arial,sans-serif;color:#23302e">${html}</div>`,
    // Con queste intestazioni la risposta compare nella stessa conversazione dello studente.
    ...(mid ? { headers: { 'In-Reply-To': mid, References: catena.includes(mid) ? catena.join(' ') : mid } } : {}),
  };
}

async function inviaRisposta(env, aDO, c) {
  const testo = String(c?.testo || '').replace(/\r\n?/g, '\n').trim();
  if (!testo) return { errore: 'La risposta è vuota.' };
  if (testo.length > MAX_RISPOSTA) return { errore: `La risposta è troppo lunga: al massimo ${MAX_RISPOSTA} caratteri.` };
  const mail = await aDO(env, '/saluto-invio-prendi', { email: c.email, ultima: c.ultima, inviate: c.inviate });
  if (mail.errore) return mail;
  // Stessa chiave per lo stesso testo: se la conferma di Resend si perde, riprovare non fa partire una seconda email.
  const impronta = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(testo)))].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
  const r = await inviaEmailResend(env, mail.email, componiRisposta(mail, testo), `risposta/${mail.id}/${mail.n}/${impronta}`, 'risposta');
  const conto = await aDO(env, '/saluto-invio-esito', { id: mail.id, email: mail.email, testo: r.ok ? testo : '' });
  return r.ok ? { ok: true, nuove: conto.nuove, persone: conto.persone } : { errore: r.stato === 503 && env.RESEND_API_KEY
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
    if (azioneRisposta === 'elenco') return json(await h.aDO(env, '/saluto-posta', { vista: corpo.vista, q: corpo.q, da: corpo.da }));
    if (azioneRisposta === 'conta') return json(await h.aDO(env, '/saluto-conta', {}));
    if (azioneRisposta === 'conversazione') return json(await h.aDO(env, '/saluto-conversazione', { email: corpo.email }));
    if (azioneRisposta === 'archivia') return json(await h.aDO(env, '/saluto-gestita', { email: corpo.email, ultima: corpo.ultima, gestita: true }));
    if (azioneRisposta === 'riapri') return json(await h.aDO(env, '/saluto-gestita', { email: corpo.email, gestita: false }));
    if (azioneRisposta === 'elimina') return json(await h.aDO(env, '/saluto-elimina', { email: corpo.email }));
    if (azioneRisposta === 'invia') return json(await inviaRisposta(env, h.aDO, corpo));
    if (azioneRisposta === 'memoria') return json(await h.aDO(env, '/saluto-memoria', { testo: String(corpo.testo || ''), prima: String(corpo.prima || '') }));
    if (azioneRisposta === 'ricorda') return json(await h.aDO(env, '/saluto-memoria-aggiungi', { testo: String(corpo.testo || '') }));
    if (azioneRisposta === 'genera') {
      const mail = await h.aDO(env, '/saluto-mail', { email: corpo.email });
      if (mail.errore) return json(mail);
      return json(await scriviBozza(env, h.aDO, mail, corpo));
    }
    return json({ errore: 'Azione non valida.' }, 404);
  }
  if (!sess?.admin) return Response.redirect(`${url.origin}/admin`, 302);
  if (req.method === 'POST') {
    if (req.headers.get('origin') !== url.origin) return new Response('Origine non valida.', { status: 403 });
    const f = await req.formData();
    const azione = String(f.get('azione') || '');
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
      return Response.redirect(url.origin + '/admin/risposte?vista=impostazioni', 303);
    }
    return Response.redirect(url.origin + '/admin/risposte', 303);
  }
  const esito = url.searchParams.get('esito') || '', chiesta = url.searchParams.get('vista');
  const vista = esito || chiesta === 'impostazioni' ? 'impostazioni' : chiesta === 'archivio' ? 'archivio' : 'nuove';
  const dati = await h.aDO(env, '/saluto-elenco', {});
  const posta = await h.aDO(env, '/saluto-posta', { vista: vista === 'archivio' ? 'archivio' : 'nuove' });
  return paginaPosta({ vista, posta, memoria: dati.memoria, istruzioni: righeDi(dati.memoria).length, maxMemoria: MAX_MEMORIA, maxRisposta: MAX_RISPOSTA,
    indirizzo: INDIRIZZO_RISPOSTE, saluto: riquadroSaluto(dati, esito) });
}

const esc = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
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
