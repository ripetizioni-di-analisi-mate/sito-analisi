// Aula: gestionale delle lezioni individuali e dei corsi di gruppo dal vivo (richiesta di Carmine del 14/12/2026).
//  - Carmine crea un corso (gruppo o individuale) dal pannello /admin/aula e manda il link d'invito;
//  - lo studente si iscrive una volta (dati per la fattura compresi) e da lì entra sempre dallo stesso link;
//  - la prima entrata del giorno in un corso (studente o Carmine) registra la lezione: +1 a ogni iscritto attivo;
//  - dal 16/12/2026 lo studente paga dalla sua pagina con Stripe (carta o bonifico su un IBAN di Stripe, worker/aula-stripe.mjs):
//    il pagamento si registra da solo e parte la fattura; restano l'SMS della banca e il tasto «Pagato» per i casi a mano;
//  - gruppi: 15 € a lezione, la prima lezione si paga solo se si continua; individuali: 40 € a lezione;
//    in entrambi lo studente può pagare quante lezioni vuole (credito);
//  - gruppi (scelta di Carmine del 16/12/2026): verde finché le lezioni non pagate sono meno di 5 (75 €), arancione
//    («giallo» nel codice) a 5, rosso oltre; individuali: giallo alla lezione non pagata, rosso dopo 3 giorni;
//  - un corso senza lezioni da 10 giorni si chiude da solo (resta «da saldare» finché qualcuno deve pagare);
//  - a ogni pagamento la fattura su Fatture in Cloud (segreto FIC_TOKEN; invio allo SdI solo con AULA_FIC_INVIO = "1").
// Dal 15/12/2026 l'Aula sta dentro il sito: lo studente si iscrive al corso con l'account del sito (stessa email),
// trova il riquadro «Il tuo corso dal vivo» nell'Account e la pagina /corso-dal-vivo con il registro delle lezioni
// (numero, contenuto, video, PDF). Nei gruppi la lezione la conta solo l'entrata di Carmine. PDF, registrazioni,
// riassunti e richieste di accesso ai video: worker/aula-drive.mjs.
// Segreti su Cloudflare: FIC_TOKEN, AULA_IBAN.
import { componiEmail, inviaEmailResend } from './email.mjs';
import { leggiFatturazione } from './fatturazione.mjs';
import { stanzaMeet } from './prenotazioni.mjs';
import { sincronizzaAula, statoDrive, idDrive, linkDrive, assegnaPdfDaPannello } from './aula-drive.mjs';
import { apriPagamento, eventoAula, riconciliaAula } from './aula-stripe.mjs';

export const AULA = {
  gruppo: { prezzo: 15, ogni: 5 },   // ogni = lezioni non pagate che fanno scattare l'arancione (oltre: rosso)
  individuale: { prezzo: 40, ogni: 1 },
  giorniRosso: 3,       // giorni di giallo prima del rosso
  giorniChiusura: 10,   // giorni senza lezioni dopo i quali un corso si chiude
  assenzeAvviso: 3,     // lezioni di fila senza entrare: «forse ha lasciato?»
  arretrata: 12,        // gruppi: prezzo di una lezione svolta prima dell'iscrizione, sbloccata dallo studente
  intestatario: 'Carmine Tornincasa',
  whatsapp: '393885680393',
};
const FUSO = 'Europe/Rome';
const ALFABETO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const codice = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => ALFABETO[b % ALFABETO.length]).join('');
const nuovoId = () => crypto.randomUUID().replace(/-/g, '').slice(0, 16);
export const giornoRoma = (ms = Date.now()) => new Intl.DateTimeFormat('en-CA', { timeZone: FUSO, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms);
const giorni = (da, a) => Math.round((Date.parse(a + 'T12:00:00Z') - Date.parse(da + 'T12:00:00Z')) / 864e5);
const tondo = (x) => Math.round(x * 100) / 100;
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const senzaAccenti = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// ---------- archivio (tabelle nel Durable Object) ----------
export function creaTabelleAula(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS aula_corsi (id TEXT PRIMARY KEY, tipo TEXT, nome TEXT, materia TEXT, orari TEXT, meet TEXT,
      prezzo REAL, ogni INTEGER, invito TEXT UNIQUE, stato TEXT DEFAULT 'attivo', creato TEXT, chiuso TEXT);
    CREATE TABLE IF NOT EXISTS aula_studenti (id TEXT PRIMARY KEY, nome TEXT, cognome TEXT, email TEXT UNIQUE, telefono TEXT,
      fatturazione TEXT, fic_cliente INTEGER, creato TEXT, aggiornato TEXT);
    CREATE TABLE IF NOT EXISTS aula_iscrizioni (corso TEXT, studente TEXT, causale TEXT UNIQUE, dal TEXT, al TEXT,
      stato TEXT DEFAULT 'attivo', creato TEXT, PRIMARY KEY (corso, studente));
    CREATE TABLE IF NOT EXISTS aula_lezioni (id TEXT PRIMARY KEY, corso TEXT, giorno TEXT, inizio TEXT, annullata INTEGER DEFAULT 0,
      manuale INTEGER DEFAULT 0, UNIQUE (corso, giorno));
    CREATE TABLE IF NOT EXISTS aula_presenze (lezione TEXT, chi TEXT, ora TEXT, PRIMARY KEY (lezione, chi));
    CREATE TABLE IF NOT EXISTS aula_pagamenti (id TEXT PRIMARY KEY, studente TEXT, corso TEXT, importo REAL, data TEXT, fonte TEXT,
      testo TEXT, fattura TEXT, fattura_stato TEXT, creato TEXT);
    CREATE TABLE IF NOT EXISTS aula_bonifici (id TEXT PRIMARY KEY, testo TEXT, importo REAL, data TEXT, stato TEXT DEFAULT 'da-abbinare', creato TEXT);
    CREATE TABLE IF NOT EXISTS aula_impostazioni (chiave TEXT PRIMARY KEY, valore TEXT);
    CREATE TABLE IF NOT EXISTS aula_accessi (file TEXT, studente TEXT, email TEXT, chiesto TEXT, dato TEXT, PRIMARY KEY (file, studente));
    CREATE TABLE IF NOT EXISTS aula_pdf_attesa (file TEXT PRIMARY KEY, nome TEXT, creato TEXT, proposta TEXT, motivo TEXT, stato TEXT DEFAULT 'attesa', visto TEXT);
    CREATE TABLE IF NOT EXISTS aula_sblocchi (corso TEXT, studente TEXT, lezione TEXT, importo REAL, creato TEXT, PRIMARY KEY (corso, studente, lezione));
    CREATE TABLE IF NOT EXISTS aula_stripe (sessione TEXT PRIMARY KEY, studente TEXT, corso TEXT, importo REAL, lezioni INTEGER, arretrate REAL,
      stato TEXT DEFAULT 'aperto', metodo TEXT, istruzioni TEXT, pagamento TEXT, url TEXT, creato TEXT, aggiornato TEXT);
  `);
  // Registro delle lezioni (15/12/2026): contenuto, video e PDF su Drive; email Google dello studente per i video.
  for (const colonna of ['aula_lezioni ADD COLUMN contenuto TEXT', 'aula_lezioni ADD COLUMN video TEXT', 'aula_lezioni ADD COLUMN pdf TEXT',
    'aula_lezioni ADD COLUMN riassunto INTEGER DEFAULT 0', 'aula_studenti ADD COLUMN google TEXT', 'aula_studenti ADD COLUMN stripe TEXT']) {
    try { sql.exec('ALTER TABLE ' + colonna); } catch { /* già presente */ }
  }
  // 16/12/2026: nei gruppi l'arancione scatta a 5 lezioni non pagate (prima il pagamento era ogni 6). Una sola volta.
  try {
    const fatto = [...sql.exec("SELECT valore FROM aula_impostazioni WHERE chiave = 'gruppi_ogni_5'")].length;
    if (!fatto) {
      sql.exec("UPDATE aula_corsi SET ogni = 5 WHERE tipo = 'gruppo' AND ogni = 6");
      sql.exec("INSERT INTO aula_impostazioni (chiave, valore) VALUES ('gruppi_ogni_5', '1')");
    }
  } catch { /* niente */ }
}

// Lezioni che contano per un'iscrizione: dal giorno dell'iscrizione in poi; per chi ha lasciato, fino al giorno dell'uscita.
// Nei gruppi la lezione del giorno in cui lo studente lascia non si paga (scelta di Carmine del 15/12/2026).
export function contata(isc, corso, giorno) {
  if (giorno < isc.dal) return false;
  if (isc.stato !== 'uscito' || !isc.al) return true;
  return corso.tipo === 'gruppo' ? giorno < isc.al : giorno <= isc.al;
}

// Quadro di ogni iscrizione: lezioni contate, pagato, colore. Funzione pura, usata dal pannello e dalla pagina dello studente.
// `sblocchi` = lezioni svolte prima dell'iscrizione che lo studente ha chiesto di sbloccare: [{ lezione, importo, creato, giorno }].
// Si aprono solo quando il pagamento le copre (scelta di Carmine del 15/12/2026).
export function calcolaIscrizione(isc, corso, lezioni, pagato, presenze, oggi, sblocchi = []) {
  const sue = lezioni.filter((l) => !l.annullata && contata(isc, corso, l.giorno)).sort((a, b) => a.giorno.localeCompare(b.giorno));
  let fatte = sue.length;
  // Gruppi: la prima lezione si paga solo se lo studente continua.
  if (corso.tipo === 'gruppo' && isc.stato === 'uscito' && fatte === 1) fatte = 0;
  const prezzo = corso.prezzo, ogni = corso.ogni;
  // Ordine dei pagamenti: prima le lezioni già scadute (blocchi completi; tutte, se il corso è chiuso o lasciato),
  // poi le lezioni precedenti richieste, in ordine di richiesta, poi le lezioni del blocco in corso (anticipo).
  const tutteScadute = isc.stato === 'uscito' || corso.stato === 'chiuso';
  const scadute = (tutteScadute ? fatte : Math.floor(fatte / ogni) * ogni) * prezzo;
  let resto = pagato;
  const aiBlocchi = Math.min(resto, scadute); resto -= aiBlocchi;
  const sbloccate = [];
  let attesa = 0, importoSbloccate = 0;
  for (const sb of [...sblocchi].sort((a, b) => String(a.creato).localeCompare(String(b.creato)) || String(a.giorno).localeCompare(String(b.giorno)))) {
    if (resto + 0.005 >= sb.importo) { resto -= sb.importo; importoSbloccate += sb.importo; sbloccate.push(sb.lezione); } else attesa += sb.importo;
  }
  const perLezioni = aiBlocchi + resto;
  const coperte = Math.floor((perLezioni + 0.005) / prezzo);
  const nonPagate = Math.max(0, fatte - coperte);
  const credito = Math.max(0, coperte - fatte);
  const dovuto = tondo(Math.max(0, fatte * prezzo - perLezioni));
  let gialloDal = null;
  if (nonPagate >= ogni) gialloDal = sue[coperte + ogni - 1]?.giorno || oggi;
  else if (dovuto > 0 && tutteScadute) gialloDal = (isc.stato === 'uscito' ? isc.al : corso.chiuso) || oggi;
  const ritardo = gialloDal ? Math.max(0, giorni(gialloDal, oggi)) : 0;
  let colore = gialloDal ? (ritardo > AULA.giorniRosso ? 'rosso' : 'giallo') : (isc.stato === 'uscito' ? 'uscito' : 'verde');
  // Gruppi in corso: il colore dipende solo dalle lezioni non pagate (verde sotto le 5, arancione a 5, rosso oltre).
  if (corso.tipo === 'gruppo' && !tutteScadute && gialloDal) colore = nonPagate > ogni ? 'rosso' : 'giallo';
  // Assenze di fila nelle ultime lezioni del gruppo (solo iscritti attivi)
  let assenze = 0;
  // Solo per chi entra dal tasto della sua pagina (altrimenti le assenze non si possono contare).
  if (corso.tipo === 'gruppo' && isc.stato === 'attivo' && presenze.size > 0) {
    for (const l of [...sue].reverse()) { if (presenze.has(l.id)) break; assenze++; }
  }
  return {
    fatte, pagato: tondo(pagato), dovuto, nonPagate, credito, gialloDal, ritardo, colore, assenze,
    // lezioni precedenti: aperte (pagate) e in attesa del bonifico
    arretrate: { n: sbloccate.length, importo: tondo(importoSbloccate), pagate: sbloccate, richieste: sblocchi.length, daPagare: tondo(attesa), prezzo: AULA.arretrata },
    verso: corso.tipo === 'gruppo' ? Math.min(nonPagate, ogni) : null, ogni, prezzo,
    // importo della prossima scadenza: tutte le lezioni non pagate (almeno un blocco)
    daPagare: tondo(dovuto + attesa),
  };
}

export function archivioAula(o, pathname, c) {
  const ora = new Date().toISOString();
  const oggi = c.oggi || giornoRoma();
  const corso = (id) => o.riga('SELECT * FROM aula_corsi WHERE id = ?', id);
  const studente = (id) => o.riga('SELECT * FROM aula_studenti WHERE id = ?', id);
  // Numero di ogni lezione del corso: la posizione fra le lezioni non annullate, in ordine di data.
  const numeri = (corsoId) => new Map(o.righe('SELECT id FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno', corsoId).map((l, k) => [l.id, k + 1]));
  const quadroIscrizione = (isc, co) => {
    const lez = o.righe('SELECT id, giorno, annullata FROM aula_lezioni WHERE corso = ?', co.id);
    const pag = o.riga('SELECT COALESCE(SUM(importo), 0) AS t FROM aula_pagamenti WHERE studente = ? AND corso = ?', isc.studente, co.id).t;
    const pres = new Set(o.righe('SELECT p.lezione FROM aula_presenze p JOIN aula_lezioni l ON l.id = p.lezione WHERE l.corso = ? AND p.chi = ?', co.id, isc.studente).map((r) => r.lezione));
    const sb = o.righe(`SELECT s.lezione, s.importo, s.creato, l.giorno FROM aula_sblocchi s JOIN aula_lezioni l ON l.id = s.lezione
      WHERE s.corso = ? AND s.studente = ? AND l.annullata = 0`, co.id, isc.studente);
    return calcolaIscrizione(isc, co, lez, pag, pres, oggi, sb);
  };
  switch (pathname) {
    case '/aula-crea-corso': {
      const invito = codice(8);
      o.sql.exec(`INSERT INTO aula_corsi (id, tipo, nome, materia, orari, meet, prezzo, ogni, invito, stato, creato)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'attivo', ?)`, c.id, c.tipo, c.nome, c.materia, c.orari || '', c.meet || '', c.prezzo, c.ogni, invito, ora);
      return { ok: true, corso: corso(c.id) };
    }
    case '/aula-corso-aggiorna': {
      const campi = ['nome', 'materia', 'orari', 'meet', 'prezzo', 'ogni', 'stato'].filter((k) => k in (c.campi || {}));
      if (!campi.length) return { ok: true };
      const val = campi.map((k) => c.campi[k]);
      const chiuso = 'stato' in c.campi ? (c.campi.stato === 'chiuso' ? oggi : null) : undefined;
      o.sql.exec(`UPDATE aula_corsi SET ${campi.map((k) => `${k} = ?`).join(', ')}${chiuso !== undefined ? ', chiuso = ?' : ''} WHERE id = ?`,
        ...val, ...(chiuso !== undefined ? [chiuso] : []), c.id);
      return { ok: true, corso: corso(c.id) };
    }
    case '/aula-invito':
      return { corso: o.riga('SELECT id, tipo, nome, materia, orari, prezzo, ogni, stato FROM aula_corsi WHERE invito = ?', c.codice) };
    case '/aula-iscrivi': {
      const co = o.riga('SELECT * FROM aula_corsi WHERE invito = ?', c.codice);
      if (!co) return { ok: false, motivo: 'invito' };
      let s = o.riga('SELECT * FROM aula_studenti WHERE email = ?', c.email);
      if (s) {
        o.sql.exec('UPDATE aula_studenti SET nome = ?, cognome = ?, telefono = ?, fatturazione = ?, google = ?, aggiornato = ? WHERE id = ?',
          c.nome, c.cognome, c.telefono, JSON.stringify(c.fatturazione), c.google || null, ora, s.id);
      } else {
        s = { id: nuovoId() };
        o.sql.exec(`INSERT INTO aula_studenti (id, nome, cognome, email, telefono, fatturazione, google, creato, aggiornato) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          s.id, c.nome, c.cognome, c.email, c.telefono, JSON.stringify(c.fatturazione), c.google || null, ora, ora);
      }
      const gia = o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', co.id, s.id);
      if (gia) {
        if (gia.stato !== 'attivo') o.sql.exec("UPDATE aula_iscrizioni SET stato = 'attivo', al = NULL WHERE corso = ? AND studente = ?", co.id, s.id);
      } else {
        o.sql.exec(`INSERT INTO aula_iscrizioni (corso, studente, causale, dal, stato, creato) VALUES (?, ?, ?, ?, 'attivo', ?)`,
          co.id, s.id, 'AULA-' + codice(5), oggi, ora);
      }
      if (co.stato === 'chiuso') o.sql.exec("UPDATE aula_corsi SET stato = 'attivo', chiuso = NULL WHERE id = ?", co.id);
      return { ok: true, studente: s.id, corso: co.id };
    }
    case '/aula-studente-email':
      return { studente: o.riga('SELECT id, nome, email FROM aula_studenti WHERE email = ?', c.email) };
    case '/aula-studente': { // pagina dello studente
      const s = studente(c.id);
      if (!s) return { studente: null };
      const iscr = o.righe('SELECT * FROM aula_iscrizioni WHERE studente = ? ORDER BY creato', s.id).map((isc) => {
        const co = corso(isc.corso);
        if (!co) return null;
        // Registro: le lezioni del periodo in cui lo studente è iscritto, con il numero che hanno nel corso.
        // Più le lezioni precedenti all'iscrizione che lo studente ha sbloccato; le altre precedenti si possono sbloccare (solo gruppi).
        const num = numeri(co.id);
        const quadro = quadroIscrizione(isc, co);
        const sbloccate = new Set(quadro.arretrate.pagate);
        const richieste = new Set(o.righe('SELECT lezione FROM aula_sblocchi WHERE corso = ? AND studente = ?', co.id, s.id).map((r) => r.lezione));
        const tutte = o.righe('SELECT id, giorno, contenuto, video, pdf FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno DESC', co.id);
        const riga = (l) => ({ id: l.id, n: num.get(l.id), giorno: l.giorno, contenuto: l.contenuto || '', video: Boolean(l.video), pdf: l.pdf || '' });
        const lez = tutte.filter((l) => contata(isc, co, l.giorno) || sbloccate.has(l.id)).map((l) => ({ ...riga(l), ...(sbloccate.has(l.id) ? { sbloccata: true } : {}) }));
        const precedenti = co.tipo === 'gruppo' && isc.stato === 'attivo'
          ? tutte.filter((l) => l.giorno < isc.dal && !sbloccate.has(l.id))
            .map((l) => ({ id: l.id, n: num.get(l.id), giorno: l.giorno, contenuto: l.contenuto || '', ...(richieste.has(l.id) ? { richiesta: true } : {}) })) : [];
        return { corso: { id: co.id, tipo: co.tipo, nome: co.nome, materia: co.materia, orari: co.orari, stato: co.stato, prezzo: co.prezzo, ogni: co.ogni, meet: Boolean(co.meet) },
          stato: isc.stato, dal: isc.dal, al: isc.al, causale: isc.causale, quadro, lezioni: lez,
          precedenti, prezzoArretrata: AULA.arretrata };
      }).filter(Boolean);
      const pagamenti = o.righe('SELECT id, corso, importo, data, fonte, testo, fattura_stato FROM aula_pagamenti WHERE studente = ? ORDER BY data DESC, creato DESC', s.id)
        .map((x) => ({ id: x.id, corso: x.corso, importo: x.importo, data: x.data, fattura_stato: x.fattura_stato,
          come: x.fonte === 'stripe' ? (x.testo === 'carta' ? 'carta' : 'bonifico') : x.fonte === 'manuale' ? 'registrato da Carmine' : 'bonifico' }));
      // Bonifici avviati con Stripe e non ancora arrivati: si mostrano con il link alle istruzioni.
      const attesa = o.righe("SELECT sessione, corso, importo, istruzioni, creato FROM aula_stripe WHERE studente = ? AND stato = 'attesa-bonifico' ORDER BY creato DESC", s.id);
      return { studente: { id: s.id, nome: s.nome, cognome: s.cognome, email: s.email, google: s.google || s.email, telefono: s.telefono, stripe: s.stripe || null,
        fatturazione: JSON.parse(s.fatturazione || '{}') }, iscrizioni: iscr, pagamenti, attesa };
    }
    case '/aula-sblocca-annulla': { // lo studente ritira le richieste non ancora pagate
      const co = corso(c.corso), isc = co && o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', co.id, c.studente);
      if (!isc) return { ok: false };
      const pagate = new Set(quadroIscrizione(isc, co).arretrate.pagate);
      for (const r of o.righe('SELECT lezione FROM aula_sblocchi WHERE corso = ? AND studente = ?', co.id, c.studente))
        if (!pagate.has(r.lezione)) o.sql.exec('DELETE FROM aula_sblocchi WHERE corso = ? AND studente = ? AND lezione = ?', co.id, c.studente, r.lezione);
      return { ok: true };
    }
    case '/aula-sblocca': { // lo studente chiede di sbloccare lezioni svolte prima della sua iscrizione: si aprono quando arriva il bonifico
      const co = corso(c.corso);
      const isc = co && o.riga("SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ? AND stato = 'attivo'", co.id, c.studente);
      if (!isc || co.tipo !== 'gruppo') return { ok: false };
      const ids = new Set(Array.isArray(c.lezioni) ? c.lezioni.map(String) : []);
      const da = o.righe('SELECT id FROM aula_lezioni WHERE corso = ? AND annullata = 0 AND giorno < ?', co.id, isc.dal).filter((l) => c.tutte || ids.has(l.id));
      for (const l of da) o.sql.exec('INSERT OR IGNORE INTO aula_sblocchi (corso, studente, lezione, importo, creato) VALUES (?, ?, ?, ?, ?)', co.id, isc.studente, l.id, AULA.arretrata, ora);
      return { ok: true, sbloccate: da.length };
    }
    case '/aula-entra': { // prima entrata del giorno = lezione registrata
      const co = corso(c.corso);
      if (!co) return { ok: false, motivo: 'corso' };
      if (c.chi !== 'docente' && !o.riga("SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ? AND stato = 'attivo'", co.id, c.chi)) return { ok: false, motivo: 'iscrizione' };
      let l = o.riga('SELECT * FROM aula_lezioni WHERE corso = ? AND giorno = ?', co.id, oggi);
      // Gruppi: la lezione la conta solo l'entrata di Carmine; lo studente va su Meet e basta.
      if (!l && co.tipo === 'gruppo' && c.chi !== 'docente') return { ok: true, meet: co.meet };
      if (!l) {
        l = { id: nuovoId() };
        o.sql.exec('INSERT INTO aula_lezioni (id, corso, giorno, inizio) VALUES (?, ?, ?, ?)', l.id, co.id, oggi, ora);
      }
      o.sql.exec('INSERT OR IGNORE INTO aula_presenze (lezione, chi, ora) VALUES (?, ?, ?)', l.id, c.chi, ora);
      if (co.stato === 'chiuso') o.sql.exec("UPDATE aula_corsi SET stato = 'attivo', chiuso = NULL WHERE id = ?", co.id);
      return { ok: true, meet: co.meet };
    }
    case '/aula-lezione-annulla':
      o.sql.exec('UPDATE aula_lezioni SET annullata = ? WHERE id = ?', c.annullata ? 1 : 0, c.id);
      return { ok: true };
    case '/aula-lezione-aggiungi': {
      if (!corso(c.corso) || !/^\d{4}-\d{2}-\d{2}$/.test(c.giorno || '')) return { ok: false };
      const gia = o.riga('SELECT id FROM aula_lezioni WHERE corso = ? AND giorno = ?', c.corso, c.giorno);
      if (gia) o.sql.exec('UPDATE aula_lezioni SET annullata = 0 WHERE id = ?', gia.id);
      else o.sql.exec('INSERT INTO aula_lezioni (id, corso, giorno, inizio, manuale) VALUES (?, ?, ?, ?, 1)', nuovoId(), c.corso, c.giorno, ora);
      return { ok: true };
    }
    case '/aula-esci':
      // chi lascia non paga le lezioni precedenti chieste e non ancora pagate
      archivioAula(o, '/aula-sblocca-annulla', { corso: c.corso, studente: c.studente, oggi });
      o.sql.exec("UPDATE aula_iscrizioni SET stato = 'uscito', al = ? WHERE corso = ? AND studente = ? AND stato = 'attivo'", c.giorno || oggi, c.corso, c.studente);
      return { ok: true };
    case '/aula-rientra':
      o.sql.exec("UPDATE aula_iscrizioni SET stato = 'attivo', al = NULL WHERE corso = ? AND studente = ?", c.corso, c.studente);
      return { ok: true };
    // ----- modifiche e cancellazioni dal pannello (richiesta di Carmine del 15/12/2026) -----
    // Un pagamento con la fattura già emessa non si cancella mai: corso, iscrizione o studente con fatture restano.
    case '/aula-studente-modifica': {
      const s = studente(c.id);
      if (!s) return { ok: false };
      const f = c.fatturazione ? JSON.stringify(c.fatturazione) : s.fatturazione;
      o.sql.exec('UPDATE aula_studenti SET nome = ?, cognome = ?, telefono = ?, google = ?, fatturazione = ?, aggiornato = ? WHERE id = ?',
        c.nome, c.cognome, c.telefono, c.google || null, f, ora, s.id);
      return { ok: true };
    }
    case '/aula-elimina': { // tipo: corso | iscrizione | studente | lezione; con prova: true dice soltanto che cosa si cancellerebbe
      const fatture = (dove, ...v) => o.riga(`SELECT COUNT(*) AS n FROM aula_pagamenti WHERE ${dove} AND fattura IS NOT NULL AND fattura <> ''`, ...v).n;
      const conta = (q, ...v) => o.riga(q, ...v).n;
      let quadro, esegui;
      if (c.tipo === 'corso') {
        if (!corso(c.id)) return { ok: false };
        quadro = { fatture: fatture('corso = ?', c.id), lezioni: conta('SELECT COUNT(*) AS n FROM aula_lezioni WHERE corso = ?', c.id),
          iscritti: conta('SELECT COUNT(*) AS n FROM aula_iscrizioni WHERE corso = ?', c.id), pagamenti: conta('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE corso = ?', c.id) };
        esegui = () => {
          o.sql.exec('DELETE FROM aula_presenze WHERE lezione IN (SELECT id FROM aula_lezioni WHERE corso = ?)', c.id);
          o.sql.exec('UPDATE aula_pdf_attesa SET proposta = NULL WHERE proposta IN (SELECT id FROM aula_lezioni WHERE corso = ?)', c.id);
          for (const t of ['aula_sblocchi', 'aula_pagamenti', 'aula_iscrizioni', 'aula_lezioni']) o.sql.exec(`DELETE FROM ${t} WHERE corso = ?`, c.id);
          o.sql.exec('DELETE FROM aula_corsi WHERE id = ?', c.id);
        };
      } else if (c.tipo === 'iscrizione') { // lo studente esce dal corso come se non si fosse mai iscritto
        if (!o.riga('SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ?', c.corso, c.studente)) return { ok: false };
        quadro = { fatture: fatture('corso = ? AND studente = ?', c.corso, c.studente),
          pagamenti: conta('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE corso = ? AND studente = ?', c.corso, c.studente) };
        esegui = () => {
          o.sql.exec('DELETE FROM aula_presenze WHERE chi = ? AND lezione IN (SELECT id FROM aula_lezioni WHERE corso = ?)', c.studente, c.corso);
          for (const t of ['aula_sblocchi', 'aula_pagamenti', 'aula_iscrizioni']) o.sql.exec(`DELETE FROM ${t} WHERE corso = ? AND studente = ?`, c.corso, c.studente);
        };
      } else if (c.tipo === 'studente') {
        if (!studente(c.id)) return { ok: false };
        quadro = { fatture: fatture('studente = ?', c.id), corsi: conta('SELECT COUNT(*) AS n FROM aula_iscrizioni WHERE studente = ?', c.id),
          pagamenti: conta('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE studente = ?', c.id) };
        esegui = () => {
          o.sql.exec('DELETE FROM aula_presenze WHERE chi = ?', c.id);
          for (const t of ['aula_sblocchi', 'aula_pagamenti', 'aula_iscrizioni', 'aula_accessi']) o.sql.exec(`DELETE FROM ${t} WHERE studente = ?`, c.id);
          o.sql.exec('DELETE FROM aula_studenti WHERE id = ?', c.id);
        };
      } else if (c.tipo === 'lezione') { // solo lezioni già annullate
        const l = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', c.id);
        if (!l || !l.annullata) return { ok: false, motivo: 'non-annullata' };
        quadro = { fatture: 0 };
        esegui = () => {
          o.sql.exec('DELETE FROM aula_presenze WHERE lezione = ?', c.id);
          o.sql.exec('DELETE FROM aula_sblocchi WHERE lezione = ?', c.id);
          o.sql.exec('UPDATE aula_pdf_attesa SET proposta = NULL WHERE proposta = ?', c.id);
          o.sql.exec('DELETE FROM aula_lezioni WHERE id = ?', c.id);
        };
      } else return { ok: false };
      if (quadro.fatture) return { ok: false, motivo: 'fatture', ...quadro };
      if (c.prova) return { ok: true, prova: true, ...quadro };
      esegui();
      return { ok: true, ...quadro };
    }
    case '/aula-paga': {
      if (!o.riga('SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ?', c.corso, c.studente)) return { ok: false };
      if (c.fonte === 'sms' && c.testo && o.riga("SELECT 1 FROM aula_pagamenti WHERE fonte = 'sms' AND testo = ?", c.testo)) return { ok: false, doppio: true };
      const id = c.id || nuovoId();
      o.sql.exec(`INSERT INTO aula_pagamenti (id, studente, corso, importo, data, fonte, testo, fattura_stato, creato) VALUES (?, ?, ?, ?, ?, ?, ?, 'da-fare', ?)`,
        id, c.studente, c.corso, tondo(c.importo), c.data || oggi, c.fonte || 'manuale', c.testo || '', ora);
      return { ok: true, id };
    }
    // ----- pagamenti con Stripe (worker/aula-stripe.mjs) -----
    case '/aula-stripe-cliente':
      o.sql.exec('UPDATE aula_studenti SET stripe = ? WHERE id = ?', c.cliente, c.studente);
      return { ok: true };
    case '/aula-stripe-apri':
      o.sql.exec(`INSERT OR IGNORE INTO aula_stripe (sessione, studente, corso, importo, lezioni, arretrate, stato, url, creato, aggiornato)
        VALUES (?, ?, ?, ?, ?, ?, 'aperto', ?, ?, ?)`, c.sessione, c.studente, c.corso, tondo(c.importo), c.lezioni || 0, tondo(c.arretrate || 0), c.url || '', ora, ora);
      return { ok: true };
    case '/aula-stripe-leggi':
      return { r: o.riga('SELECT * FROM aula_stripe WHERE sessione = ?', c.sessione) };
    case '/aula-stripe-stato': { // aperto → attesa-bonifico / scaduto / fallito (mai indietro da «pagato»)
      const r = o.riga('SELECT * FROM aula_stripe WHERE sessione = ?', c.sessione);
      if (!r || r.stato === 'pagato') return { ok: false };
      o.sql.exec('UPDATE aula_stripe SET stato = ?, istruzioni = COALESCE(?, istruzioni), metodo = COALESCE(?, metodo), aggiornato = ? WHERE sessione = ?',
        c.stato, c.istruzioni || null, c.metodo || null, ora, c.sessione);
      return { ok: true };
    }
    case '/aula-stripe-pagato': { // registra il pagamento una volta sola, anche se Stripe manda l'avviso più volte
      const r = o.riga('SELECT * FROM aula_stripe WHERE sessione = ?', c.sessione);
      if (!r) return { ok: false, motivo: 'sessione' };
      if (r.stato === 'pagato') return { ok: true, gia: true, id: r.pagamento };
      if (!o.riga('SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ?', r.corso, r.studente)) return { ok: false, motivo: 'iscrizione' };
      const id = 'st' + nuovoId();
      const importo = c.importo > 0 ? tondo(c.importo) : r.importo;
      o.sql.exec(`INSERT INTO aula_pagamenti (id, studente, corso, importo, data, fonte, testo, fattura_stato, creato) VALUES (?, ?, ?, ?, ?, 'stripe', ?, 'da-fare', ?)`,
        id, r.studente, r.corso, importo, c.data || oggi, c.metodo === 'carta' ? 'carta' : 'bonifico', ora);
      o.sql.exec("UPDATE aula_stripe SET stato = 'pagato', metodo = ?, pagamento = ?, aggiornato = ? WHERE sessione = ?", c.metodo || null, id, ora, c.sessione);
      return { ok: true, id };
    }
    case '/aula-stripe-aperti': // da ricontrollare con Stripe (cron orario o ritorno dello studente)
      return { righe: o.righe(`SELECT * FROM aula_stripe WHERE stato IN ('aperto', 'attesa-bonifico') AND creato > ? ${c.studente ? 'AND studente = ?' : ''}
        ORDER BY creato LIMIT ?`, new Date(Date.now() - 40 * 864e5).toISOString(), ...(c.studente ? [c.studente] : []), c.limite || 20) };
    case '/aula-pagamento-annulla':
      o.sql.exec("DELETE FROM aula_pagamenti WHERE id = ? AND (fattura IS NULL OR fattura = '')", c.id);
      return { ok: true };
    case '/aula-pagamento': { // dati per la fattura
      const p = o.riga('SELECT * FROM aula_pagamenti WHERE id = ?', c.id);
      if (!p) return { pagamento: null };
      const s = studente(p.studente);
      return { pagamento: p, studente: s ? { ...s, fatturazione: JSON.parse(s.fatturazione || '{}') } : null, corso: corso(p.corso) };
    }
    case '/aula-fattura':
      o.sql.exec('UPDATE aula_pagamenti SET fattura = COALESCE(?, fattura), fattura_stato = ? WHERE id = ?', c.fattura ?? null, c.stato, c.id);
      if (c.cliente) o.sql.exec('UPDATE aula_studenti SET fic_cliente = ? WHERE id = ?', c.cliente, c.studente);
      return { ok: true };
    case '/aula-studente-google':
      o.sql.exec('UPDATE aula_studenti SET google = ?, aggiornato = ? WHERE id = ?', c.google, ora, c.id);
      return { ok: true };
    case '/aula-lezione-dati': { // contenuto, video e PDF di una lezione (dal pannello o da Drive)
      const l = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', c.id);
      if (!l) return { ok: false };
      if (c.tentativo) { o.sql.exec('UPDATE aula_lezioni SET riassunto = COALESCE(riassunto, 0) + ? WHERE id = ?', c.tentativo, l.id); return { ok: true }; }
      const campi = ['contenuto', 'video', 'pdf'].filter((k) => k in (c.campi || {}));
      for (const k of campi) {
        if (k === 'contenuto' && c.soloSeVuoto && l.contenuto) continue;
        o.sql.exec(`UPDATE aula_lezioni SET ${k} = ? WHERE id = ?`, c.campi[k] || null, l.id);
        // PDF nuovo: il riassunto automatico può ripartire.
        if (k === 'pdf' && (c.campi.pdf || '') !== (l.pdf || '')) o.sql.exec('UPDATE aula_lezioni SET riassunto = 0 WHERE id = ?', l.id);
      }
      return { ok: true };
    }
    case '/aula-lezione-sposta': { // il PDF (con il suo riassunto) o il video passa a un'altra lezione; se ne aveva uno, si scambiano
      const da = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', c.da), a = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', c.a);
      if (!da || !a || da.id === a.id) return { ok: false };
      if (c.campo === 'video') {
        o.sql.exec('UPDATE aula_lezioni SET video = ? WHERE id = ?', da.video, a.id);
        o.sql.exec('UPDATE aula_lezioni SET video = ? WHERE id = ?', a.video, da.id);
      } else {
        o.sql.exec('UPDATE aula_lezioni SET pdf = ?, contenuto = ?, riassunto = ? WHERE id = ?', da.pdf, da.contenuto, da.riassunto, a.id);
        o.sql.exec('UPDATE aula_lezioni SET pdf = ?, contenuto = ?, riassunto = ? WHERE id = ?', a.pdf, a.contenuto, a.riassunto, da.id);
      }
      return { ok: true };
    }
    case '/aula-video-clic': { // lo studente apre il video dalla pagina del corso: la sua richiesta di accesso verrà accettata
      const l = o.riga('SELECT * FROM aula_lezioni WHERE id = ? AND annullata = 0', c.lezione);
      if (!l?.video) return { ok: false };
      const isc = o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', l.corso, c.studente);
      const co = corso(l.corso);
      if (!isc || !co || !(contata(isc, co, l.giorno) || quadroIscrizione(isc, co).arretrate.pagate.includes(l.id))) return { ok: false };
      const s = studente(c.studente);
      o.sql.exec(`INSERT INTO aula_accessi (file, studente, email, chiesto) VALUES (?, ?, ?, ?)
        ON CONFLICT(file, studente) DO UPDATE SET dato = CASE WHEN email = excluded.email THEN dato ELSE NULL END, email = excluded.email, chiesto = excluded.chiesto`,
        l.video, s.id, String(s.google || s.email).toLowerCase(), ora);
      return { ok: true, file: l.video };
    }
    case '/aula-accesso-dato':
      o.sql.exec('UPDATE aula_accessi SET dato = ? WHERE file = ? AND studente = ?', ora, c.file, c.studente);
      return { ok: true };
    case '/aula-drive-lavoro': { // che cosa c'è da chiedere a Google Drive adesso (worker/aula-drive.mjs)
      const adesso = c.adesso || Date.now();
      // Le lezioni delle ultime 8 ore si guardano a ogni giro, le altre (fino a 4 giorni) ogni mezz'ora.
      const lento = c.tutte || new Date(adesso).getUTCMinutes() % 30 < 3;
      const recenti = o.righe(`SELECT l.id, l.giorno, l.inizio, l.video, l.pdf, l.corso, c.nome, c.materia, c.meet, c.tipo FROM aula_lezioni l JOIN aula_corsi c ON c.id = l.corso
        WHERE l.annullata = 0 AND l.giorno >= ?`, giornoRoma(adesso - 4 * 864e5)).filter((l) => lento || adesso - Date.parse(l.inizio) < 8 * 3600e3);
      // Per capire a quale lezione va un PDF: iscritti del corso e argomenti delle ultime lezioni (worker/aula-drive.mjs, indiziPdf).
      const studentiDi = (corsoId) => o.righe(`SELECT s.nome, s.cognome FROM aula_iscrizioni i JOIN aula_studenti s ON s.id = i.studente
        WHERE i.corso = ? AND i.stato = 'attivo' LIMIT 20`, corsoId).map((x) => `${x.nome} ${x.cognome}`.trim());
      const argomentiDi = (corsoId) => o.righe(`SELECT contenuto FROM aula_lezioni WHERE corso = ? AND annullata = 0 AND contenuto IS NOT NULL AND contenuto != ''
        ORDER BY giorno DESC LIMIT 3`, corsoId).map((x) => x.contenuto);
      return {
        lento,
        senzaPdf: recenti.filter((l) => !l.pdf).map((l) => ({ id: l.id, inizio: l.inizio, nome: l.nome, materia: l.materia || '', tipo: l.tipo,
          studenti: studentiDi(l.corso), argomenti: argomentiDi(l.corso) })),
        senzaVideo: recenti.filter((l) => !l.video).map((l) => ({ id: l.id, inizio: l.inizio, nome: l.nome, meet: l.meet })),
        daRiassumere: o.righe(`SELECT l.id, l.pdf, c.nome, c.materia FROM aula_lezioni l JOIN aula_corsi c ON c.id = l.corso
          WHERE l.annullata = 0 AND l.pdf IS NOT NULL AND l.pdf != '' AND (l.contenuto IS NULL OR l.contenuto = '') AND COALESCE(l.riassunto, 0) < 3 AND l.giorno >= ?
          ORDER BY l.giorno LIMIT 2`, giornoRoma(adesso - 10 * 864e5)),
        accessi: o.righe('SELECT file, studente, email FROM aula_accessi WHERE dato IS NULL AND chiesto > ?', new Date(adesso - 40 * 60000).toISOString()),
        usati: o.righe(`SELECT video AS f FROM aula_lezioni WHERE video IS NOT NULL UNION SELECT pdf AS f FROM aula_lezioni WHERE pdf IS NOT NULL
          UNION SELECT file AS f FROM aula_pdf_attesa`).map((r) => r.f).filter(Boolean),
      };
    }
    case '/aula-pdf-attesa-salva': // un PDF che il sito non sa assegnare con sicurezza: decide Carmine dal pannello
      o.sql.exec(`INSERT INTO aula_pdf_attesa (file, nome, creato, proposta, motivo, stato) VALUES (?, ?, ?, ?, ?, 'attesa')
        ON CONFLICT(file) DO UPDATE SET proposta = excluded.proposta, motivo = excluded.motivo`, c.file, c.nome || '', c.creato || ora, c.proposta || null, c.motivo || '');
      return { ok: true };
    case '/aula-pdf-assegna': { // il PDF va a una lezione (dal sito o da Carmine); se c'è la riga degli argomenti la si scrive subito
      const l = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', c.lezione);
      if (!l || !c.file) return { ok: false };
      const contenuto = l.contenuto || String(c.contenuto || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200) || null;
      o.sql.exec('UPDATE aula_lezioni SET pdf = ?, riassunto = 0, contenuto = ? WHERE id = ?', c.file, contenuto, l.id);
      o.sql.exec('DELETE FROM aula_pdf_attesa WHERE file = ?', c.file);
      return { ok: true };
    }
    case '/aula-pdf-ignora':
      o.sql.exec("UPDATE aula_pdf_attesa SET stato = 'ignorato' WHERE file = ?", c.file);
      return { ok: true };
    case '/aula-iscrizioni-attive': // per abbinare gli SMS della banca
      return { iscrizioni: o.righe(`SELECT i.corso, i.studente, i.causale, i.stato, s.nome, s.cognome FROM aula_iscrizioni i
        JOIN aula_studenti s ON s.id = i.studente`).map((r) => {
        const co = corso(r.corso), q = co ? quadroIscrizione(r, co) : null;
        return { ...r, dovuto: q ? q.dovuto : 0, daPagare: q ? q.daPagare : 0, tipo: co?.tipo, prezzo: co?.prezzo, ogni: co?.ogni, corsoStato: co?.stato };
      }) };
    case '/aula-sms-visto': { // lo stesso SMS inoltrato due volte (anche se la prima volta è stato abbinato)
      const t = String(c.testo || '');
      return { visto: Boolean(o.riga('SELECT 1 FROM aula_bonifici WHERE testo = ?', t)
        || o.riga("SELECT 1 FROM aula_pagamenti WHERE fonte = 'sms' AND (testo = ? OR testo = ?)", t, '[abbinato per importo] ' + t.slice(0, 580))) };
    }
    case '/aula-bonifico':
      if (o.riga('SELECT 1 FROM aula_bonifici WHERE testo = ?', c.testo)) return { ok: true, doppio: true }; // stesso SMS inoltrato due volte
      o.sql.exec("INSERT INTO aula_bonifici (id, testo, importo, data, stato, creato) VALUES (?, ?, ?, ?, 'da-abbinare', ?)", nuovoId(), c.testo, c.importo ?? null, c.data || oggi, ora);
      return { ok: true };
    case '/aula-bonifico-chiudi':
      o.sql.exec('UPDATE aula_bonifici SET stato = ? WHERE id = ?', c.stato, c.id);
      return { ok: true, bonifico: o.riga('SELECT * FROM aula_bonifici WHERE id = ?', c.id) };
    case '/aula-manutenzione': { // corsi senza lezioni da 10 giorni: chiusi
      const chiusi = [];
      for (const co of o.righe("SELECT * FROM aula_corsi WHERE stato = 'attivo'")) {
        const ult = o.riga('SELECT MAX(giorno) AS g FROM aula_lezioni WHERE corso = ? AND annullata = 0', co.id).g || co.creato.slice(0, 10);
        if (giorni(ult, oggi) >= AULA.giorniChiusura) {
          o.sql.exec("UPDATE aula_corsi SET stato = 'chiuso', chiuso = ? WHERE id = ?", oggi, co.id);
          chiusi.push(co.nome);
        }
      }
      return { chiusi };
    }
    case '/aula-impostazione':
      if ('valore' in c) {
        if (c.valore == null) o.sql.exec('DELETE FROM aula_impostazioni WHERE chiave = ?', c.chiave);
        else o.sql.exec('INSERT INTO aula_impostazioni (chiave, valore) VALUES (?, ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore', c.chiave, c.valore);
        return { ok: true };
      }
      return { valore: o.riga('SELECT valore FROM aula_impostazioni WHERE chiave = ?', c.chiave)?.valore ?? null };
    case '/aula-quadro': { // tutto il pannello di Carmine
      const corsi = o.righe('SELECT * FROM aula_corsi ORDER BY stato, creato DESC');
      const studenti = new Map(o.righe('SELECT id, nome, cognome, email, telefono, google, fatturazione, creato FROM aula_studenti').map((s) => [s.id, s]));
      const righe = [];
      const elenco = corsi.map((co) => {
        const num = numeri(co.id);
        const lez = o.righe('SELECT id, giorno, annullata, manuale, contenuto, video, pdf FROM aula_lezioni WHERE corso = ? ORDER BY giorno DESC', co.id)
          .map((l) => ({ ...l, n: num.get(l.id) || null }));
        const oggiL = lez.find((l) => l.giorno === oggi) || null;
        const presOggi = oggiL ? o.righe('SELECT chi FROM aula_presenze WHERE lezione = ?', oggiL.id).map((r) => r.chi) : [];
        const iscritti = o.righe('SELECT * FROM aula_iscrizioni WHERE corso = ? ORDER BY creato', co.id).map((isc) => {
          const s = studenti.get(isc.studente) || {};
          const r = { corso: co.id, corsoNome: co.nome, tipo: co.tipo, prezzo: co.prezzo, ogni: co.ogni, studente: isc.studente, nome: s.nome, cognome: s.cognome, email: s.email,
            telefono: s.telefono, google: s.google || '', fatturazione: (() => { try { return JSON.parse(s.fatturazione || '{}'); } catch { return {}; } })(), causale: isc.causale, stato: isc.stato, dal: isc.dal, al: isc.al, presenteOggi: presOggi.includes(isc.studente), ...quadroIscrizione(isc, co) };
          righe.push(r);
          return r;
        });
        return { ...co, invito: co.invito, lezioniFatte: lez.filter((l) => !l.annullata).length, ultima: lez.find((l) => !l.annullata)?.giorno || null,
          recenti: lez.slice(0, 40), oggi: oggiL ? { id: oggiL.id, annullata: oggiL.annullata, presenti: presOggi.length, docente: presOggi.includes('docente') } : null, iscritti };
      });
      const pagamenti = o.righe(`SELECT p.*, s.nome, s.cognome, c.nome AS corsoNome FROM aula_pagamenti p LEFT JOIN aula_studenti s ON s.id = p.studente
        LEFT JOIN aula_corsi c ON c.id = p.corso ORDER BY p.data DESC, p.creato DESC LIMIT 300`);
      const mesi = o.righe("SELECT substr(data, 1, 7) AS mese, SUM(importo) AS totale, COUNT(*) AS n FROM aula_pagamenti GROUP BY mese ORDER BY mese DESC LIMIT 24");
      const bonifici = o.righe("SELECT * FROM aula_bonifici WHERE stato = 'da-abbinare' ORDER BY creato DESC");
      // PDF da assegnare a mano e lezioni degli ultimi 10 giorni fra cui scegliere
      const pdfAttesa = o.righe("SELECT file, nome, creato, proposta, motivo FROM aula_pdf_attesa WHERE stato = 'attesa' ORDER BY creato DESC LIMIT 20");
      const lezioniRecenti = pdfAttesa.length ? o.righe(`SELECT l.id, l.giorno, l.inizio, l.pdf, c.nome FROM aula_lezioni l JOIN aula_corsi c ON c.id = l.corso
        WHERE l.annullata = 0 AND l.giorno >= ? ORDER BY l.inizio DESC LIMIT 60`, giornoRoma(Date.now() - 10 * 864e5)) : [];
      return { oggi, corsi: elenco, righe, pagamenti, mesi, bonifici, pdfAttesa, lezioniRecenti };
    }
  }
  return null;
}

// ---------- SMS della banca ----------
// Testo libero: si cerca un importo in euro, la causale AULA-XXXXX e, in mancanza, nome e cognome di un iscritto.
export function leggiSms(testo) {
  const t = String(testo || '');
  const piccolo = senzaAccenti(t);
  const uscita = /(addebit|pagamento con carta|prelievo|hai pagato|bonifico disposto|bonifico inviato|spesa)/.test(piccolo)
    && !/(accredit|ricevut|in entrata|a tuo favore)/.test(piccolo);
  const num = '([0-9]{1,3}(?:[.\\s][0-9]{3})+(?:,[0-9]{1,2})?|[0-9]+(?:[.,][0-9]{1,2})?)';
  // «E.42,50» è come scrive gli importi Crédit Agricole: «c/c 570/**6782: il 16/12/26 alle 07:28 e' stato effettuato un accredito di E.42,50 per GIROCONTO/BONIFICO.»
  const m = t.match(new RegExp(`(?:€|eur(?:o)?|\\bE\\.)\\s*${num}`, 'i')) || t.match(new RegExp(`${num}\\s*(?:€|eur)`, 'i'));
  let importo = null;
  if (m) {
    let x = m[1].replace(/\s/g, '');
    if (x.includes(',')) x = x.replace(/\./g, '').replace(',', '.');
    else if (/\.\d{3}$/.test(x)) x = x.replace(/\./g, '');
    importo = Number(x);
    if (!Number.isFinite(importo) || importo <= 0) importo = null;
  }
  const causale = (t.match(/AULA[-\s]?([A-Z2-9]{5})\b/i) || [])[1];
  const d = t.match(/\b(\d{1,2})\/(\d{1,2})\/(\d{2}|\d{4})\b/);
  let data = null;
  if (d) {
    const anno = d[3].length === 2 ? 2000 + Number(d[3]) : Number(d[3]), mese = Number(d[2]), giorno = Number(d[1]);
    if (mese >= 1 && mese <= 12 && giorno >= 1 && giorno <= 31) data = `${anno}-${String(mese).padStart(2, '0')}-${String(giorno).padStart(2, '0')}`;
  }
  return { importo, causale: causale ? 'AULA-' + causale.toUpperCase() : null, uscita, piccolo, data };
}
export function abbinaSms(letto, iscrizioni) {
  if (letto.causale) {
    const r = iscrizioni.find((i) => i.causale === letto.causale);
    if (r) return { corso: r.corso, studente: r.studente, come: 'causale' };
  }
  const nomi = iscrizioni.filter((i) => {
    const n = senzaAccenti(i.nome).trim(), c = senzaAccenti(i.cognome).trim();
    return n && c && letto.piccolo.includes(n) && letto.piccolo.includes(c);
  });
  const persone = [...new Set(nomi.map((i) => i.studente))];
  if (persone.length !== 1) return null;
  const sue = nomi.filter((i) => i.studente === persone[0]).sort((a, b) => b.dovuto - a.dovuto || (a.stato === 'attivo' ? -1 : 1));
  return { corso: sue[0].corso, studente: persone[0], come: 'nome' };
}

// Proposta per un bonifico senza nome né causale: gli iscritti che devono esattamente quell'importo,
// oppure, per gli individuali, un multiplo del prezzo della lezione. La sceglie Carmine con un tocco.
export function proposteImporto(importo, righe) {
  const x = Math.round(Number(importo) * 100);
  if (!(x > 0)) return [];
  const p = (r, punti) => ({ corso: r.corso, studente: r.studente, punti });
  const out = [];
  for (const r of righe) {
    if (r.stato !== 'attivo' && !(r.daPagare > 0)) continue;
    const deve = Math.round((r.daPagare || 0) * 100), prezzo = Math.round((r.prezzo || 0) * 100), blocco = prezzo * (r.ogni || 1);
    if (deve > 0 && x === deve) out.push(p(r, 3));
    else if (r.tipo === 'individuale' && prezzo > 0 && x % prezzo === 0) out.push(p(r, 2));
    else if (r.tipo === 'gruppo' && blocco > 0 && x % blocco === 0) out.push(p(r, 1));
  }
  return out.sort((a, b) => b.punti - a.punti);
}

// Abbinamento automatico per solo importo (gli SMS di Crédit Agricole non hanno nome né causale):
// se un solo iscritto deve esattamente quell'importo, oppure se c'è un solo iscritto che può averlo pagato.
// Con più candidati alla pari resta a Carmine.
export function abbinaPerImporto(importo, righe) {
  const c = proposteImporto(importo, righe);
  if (!c.length) return null;
  const esatti = c.filter((x) => x.punti === 3);
  if (esatti.length === 1) return { corso: esatti[0].corso, studente: esatti[0].studente, come: 'importo' };
  if (!esatti.length && c.length === 1) return { corso: c[0].corso, studente: c[0].studente, come: 'importo' };
  return null;
}

// ---------- Fatture in Cloud ----------
const FIC = 'https://api-v2.fattureincloud.it';
async function fic(env, metodo, percorso, corpo) {
  if (!env.FIC_TOKEN) throw new Error('Fatture in Cloud non collegato (manca FIC_TOKEN)');
  const r = await fetch(FIC + percorso, {
    method: metodo, headers: { authorization: `Bearer ${env.FIC_TOKEN}`, 'content-type': 'application/json', accept: 'application/json' },
    body: corpo ? JSON.stringify(corpo) : undefined, signal: AbortSignal.timeout(20000),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Fatture in Cloud ${r.status}: ${JSON.stringify(d.error || d).slice(0, 300)}`);
  return d;
}
async function impostazione(aDO, env, chiave, valore) {
  return valore === undefined ? (await aDO(env, '/aula-impostazione', { chiave })).valore : aDO(env, '/aula-impostazione', { chiave, valore });
}
async function aziendaFic(env, aDO) {
  const gia = await impostazione(aDO, env, 'fic_azienda');
  if (gia) return Number(gia);
  const d = await fic(env, 'GET', '/user/companies');
  const id = d.data?.companies?.[0]?.id;
  if (!id) throw new Error('Nessuna azienda su Fatture in Cloud');
  await impostazione(aDO, env, 'fic_azienda', String(id));
  return id;
}
// Le scelte fiscali (aliquota, conto di saldo, numerazione, bollo) si copiano dall'ultima fattura emessa da Carmine.
async function modelloFic(env, aDO, az) {
  const gia = await impostazione(aDO, env, 'fic_modello');
  if (gia) return JSON.parse(gia);
  const elenco = await fic(env, 'GET', `/c/${az}/issued_documents?type=invoice&per_page=5&sort=-date&fieldset=detailed`);
  const f = (elenco.data || []).find((x) => x.items_list?.length && x.payments_list?.length);
  if (!f) throw new Error('Nessuna fattura precedente da usare come modello');
  const voce = f.items_list.find((i) => !/bollo/i.test(i.name || '')) || f.items_list[0];
  const m = {
    vat: voce.vat?.id ?? 0, conto: f.payments_list.find((p) => p.payment_account?.id)?.payment_account?.id ?? null,
    vat_kind: f.ei_data?.vat_kind || 'I', numeration: f.numeration || '', bollo: Boolean(f.stamp_duty) || f.items_list.some((i) => /bollo/i.test(i.name || '')),
    da: f.id,
  };
  if (!m.conto) throw new Error('Nell\'ultima fattura manca il conto di saldo');
  await impostazione(aDO, env, 'fic_modello', JSON.stringify(m));
  return m;
}
export async function emettiFattura(env, aDO, idPagamento) {
  const { pagamento: p, studente: s, corso: co } = await aDO(env, '/aula-pagamento', { id: idPagamento });
  if (!p || !s || !co) return { ok: false };
  if (p.fattura) return { ok: true, gia: true };
  if (env.AULA_FIC !== '1') { await aDO(env, '/aula-fattura', { id: p.id, stato: 'da-fare' }); return { ok: false, errore: 'Fatture automatiche spente (AULA_FIC)' }; }
  try {
    const az = await aziendaFic(env, aDO);
    const m = await modelloFic(env, aDO, az);
    const f = s.fatturazione || {};
    const persona = {
      name: `${f.nome || s.nome} ${f.cognome || s.cognome}`.trim(), first_name: f.nome || s.nome, last_name: f.cognome || s.cognome, type: 'person',
      tax_code: f.cf || '', address_street: f.indirizzo || '', address_postal_code: f.cap || '', address_city: f.comune || '',
      address_province: f.provincia || '', country: (f.paese || 'IT') === 'IT' ? 'Italia' : f.paese, email: s.email, phone: s.telefono || '',
      e_invoice: true, ei_code: '0000000',
    };
    let cliente = s.fic_cliente;
    if (!cliente) cliente = (await fic(env, 'POST', `/c/${az}/entities/clients`, { data: persona })).data?.id;
    const n = Math.round(p.importo / co.prezzo);
    const voce = `${co.tipo === 'gruppo' ? 'Lezioni del corso di gruppo' : 'Lezioni individuali'} di ${co.materia || co.nome}`
      + (Math.abs(n * co.prezzo - p.importo) < 0.01 && n > 0 ? ` (${n} ${n === 1 ? 'lezione' : 'lezioni'})` : '');
    const corpo = { data: {
      type: 'invoice', entity: { id: cliente, ...persona }, date: p.data, ...(m.numeration ? { numeration: m.numeration } : {}),
      use_gross_prices: true, items_list: [{ name: voce, gross_price: p.importo, qty: 1, vat: { id: m.vat } }],
      payments_list: [{ amount: p.importo, due_date: p.data, paid_date: p.data, status: 'paid', payment_account: { id: m.conto } }],
      // MP08 = carta di pagamento, MP05 = bonifico (anche quello su Stripe)
      e_invoice: true, ei_data: { vat_kind: m.vat_kind, payment_method: p.fonte === 'stripe' && p.testo === 'carta' ? 'MP08' : 'MP05' },
      ...(m.bollo && p.importo > 77.47 ? { stamp_duty: 2 } : {}),
    } };
    const doc = (await fic(env, 'POST', `/c/${az}/issued_documents`, corpo)).data;
    let stato = 'creata';
    if (env.AULA_FIC_INVIO === '1') {
      await fic(env, 'POST', `/c/${az}/issued_documents/${doc.id}/e_invoice/send`, { data: {} });
      stato = 'inviata';
      // Copia di cortesia della fattura allo studente, per email da Fatture in Cloud (la fattura vera è quella dello SdI).
      if (await copiaFattura(env, az, doc.id, s.email).catch((e) => { console.log('aula copia fattura', String(e?.message || e)); return false; }))
        stato = 'inviata e mandata allo studente';
    }
    await aDO(env, '/aula-fattura', { id: p.id, fattura: String(doc.id), stato, cliente, studente: s.id });
    return { ok: true, stato };
  } catch (e) {
    const msg = String(e?.message || e).slice(0, 240);
    console.log('aula fattura', p.id, msg);
    await aDO(env, '/aula-fattura', { id: p.id, stato: 'errore: ' + msg });
    return { ok: false, errore: msg };
  }
}

// Copia della fattura per email allo studente, con il mittente e i testi predefiniti di Fatture in Cloud.
async function copiaFattura(env, az, idDoc, email) {
  if (!email) return false;
  const d = (await fic(env, 'GET', `/c/${az}/issued_documents/${idDoc}/email`)).data || {};
  const mittente = d.default_sender_email?.id ?? d.sender_emails_list?.[0]?.id;
  await fic(env, 'POST', `/c/${az}/issued_documents/${idDoc}/email`, { data: {
    ...(mittente != null ? { sender_id: mittente } : {}), recipient_email: email,
    subject: d.subject || 'La tua fattura', body: d.body || 'In allegato la fattura delle lezioni. Grazie!',
    include: { document: true, delivery_note: false, attachment: false, accompanying_invoice: false }, attach_pdf: true, send_copy: false,
  } });
  return true;
}

// ---------- email ----------
async function emailStudente(env, a, oggetto, righe, tasto) {
  const messaggio = componiEmail({ subject: oggetto, categoria: 'Aula', righe, pulsante: tasto });
  return (await inviaEmailResend(env, a, messaggio, undefined, 'aula')).ok;
}

// ---------- percorsi del Worker ----------
// h = { aDO, firmaToken, leggiToken, json, leggiCookie, emailValida, normalizza }
export async function gestisciAula(req, env, ctx, p, h) {
  const { aDO, json } = h;
  const url = new URL(req.url);
  const origine = url.origin;
  const POST = req.method === 'POST';
  const admin = async () => {
    const t = h.leggiCookie(req, 'admin');
    return Boolean(t && (await h.leggiToken(env, t))?.admin);
  };
  // Lo studente è l'account del sito: stessa email dell'iscrizione al corso.
  const studenteCollegato = async () => {
    const io = await h.utenteCollegato(req);
    if (!io?.email) return { io: null, id: null };
    const { studente } = await aDO(env, '/aula-studente-email', { email: io.email });
    return { io, id: studente?.id || null };
  };
  const privato = { 'cache-control': 'private, no-store' };
  const pulisci = (x, n) => (typeof x === 'string' ? x.replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n) : '');
  const pagina = (html, titolo) => new Response(paginaHtml(html, titolo), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
  const iban = env.AULA_IBAN || '';

  // ===== pannello di Carmine =====
  if (p === '/admin/aula' || p.startsWith('/admin/aula/')) {
    if (!(await admin())) return Response.redirect(`${origine}/admin`, 302);
    if (p === '/admin/aula') return pagina(PANNELLO, 'Aula · pannello');
    if (p.startsWith('/admin/aula/entra/')) {
      const r = await aDO(env, '/aula-entra', { corso: p.split('/').pop(), chi: 'docente' });
      if (r.ok && r.meet) return Response.redirect(r.meet, 302);
      return pagina('<h1>Aula</h1><p>Lezione registrata, ma il corso non ha ancora il link di Google Meet. Aggiungilo dal pannello.</p><p><a class="tasto" href="/admin/aula">Torna al pannello</a></p>', 'Aula');
    }
    if (p === '/admin/aula/api/quadro') {
      const q = await aDO(env, '/aula-quadro', {});
      const k = await h.firmaToken(env, { scopo: 'aula-sms' });
      const drive = await statoDrive(env, aDO).catch((e) => { console.log('aula drive', String(e?.message || e)); return { collegato: false }; });
      return json({ ...q, drive, iban, intestatario: AULA.intestatario, regole: AULA, sms: `${origine}/api/aula/sms?k=${encodeURIComponent(k)}`,
        fic: Boolean(env.FIC_TOKEN), ficAttive: env.AULA_FIC === '1', ficInvio: env.AULA_FIC_INVIO === '1' }, 200, { 'cache-control': 'no-store' });
    }
    if (!POST) return null;
    const c = await req.json().catch(() => ({}));
    const azione = p.slice('/admin/aula/api/'.length);
    switch (azione) {
      case 'corso-nuovo': {
        const tipo = c.tipo === 'individuale' ? 'individuale' : 'gruppo';
        const nome = pulisci(c.nome, 80), materia = pulisci(c.materia, 80);
        if (nome.length < 2) return json({ errore: 'Scrivi il nome del corso.' }, 400);
        const id = nuovoId();
        let meet = /^https:\/\/meet\.google\.com\/[a-z0-9-]+$/i.test(c.meet || '') ? c.meet : '';
        if (!meet) meet = await stanzaMeet(env, aDO, nome, id).catch((e) => { console.log('aula meet', String(e?.message || e)); return ''; }) || '';
        const r = await aDO(env, '/aula-crea-corso', { id, tipo, nome, materia, orari: pulisci(c.orari, 120), meet,
          prezzo: Number(c.prezzo) > 0 ? Number(c.prezzo) : AULA[tipo].prezzo, ogni: Number(c.ogni) > 0 ? Math.round(Number(c.ogni)) : AULA[tipo].ogni });
        return json({ ok: true, corso: r.corso, invito: `${origine}/aula/invito/${r.corso.invito}`, meetCreato: Boolean(meet) });
      }
      case 'corso-aggiorna': {
        const campi = {};
        if (typeof c.nome === 'string') campi.nome = pulisci(c.nome, 80);
        if (typeof c.materia === 'string') campi.materia = pulisci(c.materia, 80);
        if (typeof c.orari === 'string') campi.orari = pulisci(c.orari, 120);
        if (typeof c.meet === 'string' && (c.meet === '' || /^https:\/\/meet\.google\.com\/[a-z0-9-]+$/i.test(c.meet))) campi.meet = c.meet;
        if (c.stato === 'attivo' || c.stato === 'chiuso') campi.stato = c.stato;
        if (Number(c.prezzo) > 0) campi.prezzo = Number(c.prezzo);
        if (Number(c.ogni) > 0) campi.ogni = Math.round(Number(c.ogni));
        return json(await aDO(env, '/aula-corso-aggiorna', { id: String(c.id || ''), campi }));
      }
      case 'lezione-annulla': return json(await aDO(env, '/aula-lezione-annulla', { id: String(c.id || ''), annullata: Boolean(c.annullata) }));
      case 'lezione-dati': { // contenuto scritto a mano, link del video e del PDF incollati da Drive (vuoto = togli)
        const campi = {};
        if (typeof c.contenuto === 'string') campi.contenuto = pulisci(c.contenuto, 200);
        for (const k of ['video', 'pdf']) {
          if (typeof c[k] !== 'string') continue;
          if (c[k].trim() && !idDrive(c[k])) return json({ errore: 'Il link di Google Drive non è valido: incolla il link che ottieni da «Condividi» → «Copia link».' }, 400);
          campi[k] = idDrive(c[k]);
        }
        return json(await aDO(env, '/aula-lezione-dati', { id: String(c.id || ''), campi }));
      }
      case 'lezione-sposta': return json(await aDO(env, '/aula-lezione-sposta', { da: String(c.da || ''), a: String(c.a || ''), campo: c.campo === 'video' ? 'video' : 'pdf' }));
      case 'pdf-assegna': return json(await assegnaPdfDaPannello(env, aDO, String(c.file || ''), String(c.lezione || '')).catch((e) => ({ errore: String(e?.message || e).slice(0, 200) })));
      case 'pdf-ignora': return json(await aDO(env, '/aula-pdf-ignora', { file: String(c.file || '') }));
      case 'sincronizza': return json(await sincronizzaAula(env, aDO, { tutte: true }).catch((e) => ({ errore: String(e?.message || e).slice(0, 200) })));
      case 'lezione-aggiungi': return json(await aDO(env, '/aula-lezione-aggiungi', { corso: String(c.corso || ''), giorno: String(c.giorno || '') }));
      case 'esci': return json(await aDO(env, '/aula-esci', { corso: String(c.corso || ''), studente: String(c.studente || ''), giorno: c.giorno }));
      case 'rientra': return json(await aDO(env, '/aula-rientra', { corso: String(c.corso || ''), studente: String(c.studente || '') }));
      case 'paga': {
        const importo = Number(String(c.importo).replace(',', '.'));
        if (!(importo > 0)) return json({ errore: 'Importo non valido.' }, 400);
        const r = await aDO(env, '/aula-paga', { corso: String(c.corso || ''), studente: String(c.studente || ''), importo, fonte: 'manuale',
          data: /^\d{4}-\d{2}-\d{2}$/.test(c.data || '') ? c.data : undefined });
        if (r.ok) ctx.waitUntil(emettiFattura(env, aDO, r.id));
        if (r.ok && c.bonifico) await aDO(env, '/aula-bonifico-chiudi', { id: String(c.bonifico), stato: 'abbinato' });
        return json(r);
      }
      case 'pagamento-annulla': return json(await aDO(env, '/aula-pagamento-annulla', { id: String(c.id || '') }));
      case 'studente-modifica': {
        const nome = pulisci(c.nome, 80), cognome = pulisci(c.cognome, 80), telefono = pulisci(c.telefono, 30), google = pulisci(c.google, 120).toLowerCase();
        if (nome.length < 2 || cognome.length < 2) return json({ errore: 'Scrivi nome e cognome.' }, 400);
        if (google && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(google)) return json({ errore: 'L’email Google non è valida.' }, 400);
        let fatturazione = null;
        if (c.fatturazione) {
          const f = leggiFatturazione(c.fatturazione);
          if (f.errore) return json({ errore: f.errore }, 400);
          fatturazione = f.dati;
        }
        return json(await aDO(env, '/aula-studente-modifica', { id: String(c.id || ''), nome, cognome, telefono, google, fatturazione }));
      }
      case 'elimina': {
        const tipo = ['corso', 'iscrizione', 'studente', 'lezione'].includes(c.tipo) ? c.tipo : '';
        if (!tipo) return json({ errore: 'Tipo sconosciuto' }, 400);
        return json(await aDO(env, '/aula-elimina', { tipo, id: String(c.id || ''), corso: String(c.corso || ''), studente: String(c.studente || ''), prova: Boolean(c.prova) }));
      }
      case 'fattura-riprova': return json(await emettiFattura(env, aDO, String(c.id || '')));
      case 'bonifico-scarta': return json(await aDO(env, '/aula-bonifico-chiudi', { id: String(c.id || ''), stato: 'scartato' }));
      case 'modello-fic-azzera': await impostazione(aDO, env, 'fic_modello', null); return json({ ok: true });
    }
    return json({ errore: 'Azione sconosciuta' }, 404);
  }

  // ===== SMS della banca, inoltrato dall'automazione di Comandi Rapidi =====
  if (p === '/api/aula/sms' && POST) {
    const k = url.searchParams.get('k') || '';
    if ((await h.leggiToken(env, k))?.scopo !== 'aula-sms') return json({ errore: 'chiave' }, 403);
    const tipo = req.headers.get('content-type') || '';
    const testo = tipo.includes('json') ? String((await req.json().catch(() => ({}))).testo || '') : await req.text();
    const letto = leggiSms(testo.slice(0, 2000));
    if (letto.uscita || !letto.importo) return json({ ok: true, ignorato: true });
    if ((await aDO(env, '/aula-sms-visto', { testo: testo.slice(0, 600) })).visto) return json({ ok: true, doppio: true });
    const { iscrizioni } = await aDO(env, '/aula-iscrizioni-attive', {});
    const a = abbinaSms(letto, iscrizioni) || abbinaPerImporto(letto.importo, iscrizioni);
    if (!a) {
      await aDO(env, '/aula-bonifico', { testo: testo.slice(0, 600), importo: letto.importo, data: letto.data });
      return json({ ok: true, abbinato: false });
    }
    const r = await aDO(env, '/aula-paga', { corso: a.corso, studente: a.studente, importo: letto.importo, fonte: 'sms', testo: (a.come === 'importo' ? '[abbinato per importo] ' : '') + testo.slice(0, 580), data: letto.data || undefined });
    if (r.ok) ctx.waitUntil(emettiFattura(env, aDO, r.id));
    return json({ ok: true, abbinato: true, come: a.come });
  }

  // ===== studenti: dentro il sito, con l'account del sito =====
  // I vecchi indirizzi dell'Aula separata portano alle pagine del sito.
  if (p.startsWith('/aula/invito/')) return Response.redirect(`${origine}/corso-dal-vivo/iscrizione?i=${encodeURIComponent(p.split('/').pop())}`, 302);
  if (p === '/aula' || p === '/aula/' || p === '/aula/esci' || p.startsWith('/aula/link/')) return Response.redirect(`${origine}/account#corso-dal-vivo`, 302);

  if (p === '/api/aula/invito') { // pagina /corso-dal-vivo/iscrizione: il corso dell'invito e i dati già noti
    const { corso } = await aDO(env, '/aula-invito', { codice: url.searchParams.get('i') || '' });
    if (!corso) return json({ errore: 'invito' }, 404, privato);
    const { io, id } = await studenteCollegato();
    const d = id ? await aDO(env, '/aula-studente', { id }) : null;
    const st = d?.studente;
    return json({
      corso: { id: corso.id, tipo: corso.tipo, nome: corso.nome, materia: corso.materia, orari: corso.orari, prezzo: corso.prezzo, ogni: corso.ogni },
      account: io ? { nome: io.nome || '', email: io.email } : null,
      studente: st ? { nome: st.nome, cognome: st.cognome, telefono: st.telefono, google: st.google, fatturazione: st.fatturazione } : null,
      iscritto: Boolean(d?.iscrizioni?.some((i) => i.corso.id === corso.id && i.stato === 'attivo')),
    }, 200, privato);
  }
  if (p === '/api/aula/iscriviti' && POST) {
    const { io } = await studenteCollegato();
    if (!io) return json({ errore: 'Per iscriverti al corso accedi con il tuo account del sito.', codice: 'accesso' }, 401, privato);
    const c = await req.json().catch(() => ({}));
    const email = io.email;
    const nome = pulisci(c.nome, 60), cognome = pulisci(c.cognome, 60), telefono = pulisci(c.telefono, 30);
    if (nome.length < 2 || cognome.length < 2) return json({ errore: 'Scrivi nome e cognome.' }, 400);
    if (!/^[+0-9 ]{6,20}$/.test(telefono)) return json({ errore: 'Scrivi un numero di telefono valido.' }, 400);
    const google = c.google ? h.normalizza(c.google) : email;
    if (!h.emailValida(google)) return json({ errore: 'Scrivi un indirizzo email Google valido per i video.' }, 400);
    if (c.accetto !== true) return json({ errore: 'Per iscriverti devi accettare le condizioni.' }, 400);
    const f = leggiFatturazione({ nome: c.f_nome || nome, cognome: c.f_cognome || cognome, indirizzo: c.indirizzo || '', cap: c.cap || '',
      comune: c.comune || '', provincia: c.provincia || '', paese: c.paese || 'IT', cf: c.cf || '' });
    if (f.errore) return json({ errore: f.errore }, 400);
    const r = await aDO(env, '/aula-iscrivi', { codice: String(c.codice || ''), email, nome, cognome, telefono, google, fatturazione: f.dati });
    if (!r.ok) return json({ errore: 'Invito non valido.' }, 400);
    ctx.waitUntil(emailStudente(env, email, 'La tua iscrizione al corso dal vivo', [
      `Ciao ${nome},`, 'la tua iscrizione è registrata. Nella pagina del corso trovi il tasto per entrare in lezione, le lezioni svolte con video e PDF, il saldo e il tasto per pagare con carta o bonifico.',
      'La pagina si apre anche dal tuo Account, nel riquadro «Il tuo corso dal vivo».',
    ], ['Apri il tuo corso', `${origine}/corso-dal-vivo?c=${r.corso}`]));
    return json({ ok: true, corso: r.corso }, 200, privato);
  }
  if (p === '/api/aula/io') { // riquadro dell'Account e pagina del corso
    const { io, id } = await studenteCollegato();
    if (!io) return json({ errore: 'accesso' }, 401, privato);
    if (!id) return json({ iscrizioni: [], pagamenti: [] }, 200, privato);
    // Ritorno da Stripe: l'esito si controlla subito, senza aspettare l'avviso del webhook.
    const sessione = url.searchParams.get('sessione');
    if (sessione && /^cs_[A-Za-z0-9_]+$/.test(sessione))
      await riconciliaAula(env, { aDO, emettiFattura }, { studente: id, sessione }).catch((e) => console.log('aula stripe ritorno', String(e?.message || e)));
    const d = await aDO(env, '/aula-studente', { id });
    // Il PDF ha il link aperto; il video passa da /aula/video/<lezione>, che registra la richiesta di accesso.
    for (const i of d.iscrizioni || []) for (const l of i.lezioni) l.pdf = l.pdf ? linkDrive(l.pdf) : '';
    return json({ ...d, studente: d.studente && { ...d.studente, stripe: undefined }, pagaOnline: Boolean(env.STRIPE_SECRET_KEY),
      fatturaAutomatica: env.AULA_FIC === '1' && env.AULA_FIC_INVIO === '1', whatsapp: AULA.whatsapp }, 200, privato);
  }
  if (p.startsWith('/aula/entra/')) {
    const { id } = await studenteCollegato();
    if (!id) return Response.redirect(`${origine}/accedi?dopo=${encodeURIComponent('/account#corso-dal-vivo')}`, 302);
    const r = await aDO(env, '/aula-entra', { corso: p.split('/').pop(), chi: id });
    if (r.ok && r.meet) return Response.redirect(r.meet, 302);
    return pagina(`<h1>Lezione</h1><p>${r.ok ? 'Il link della lezione non è ancora pronto: scrivi a Carmine su WhatsApp.' : 'Non risulti iscritto a questo corso.'}</p><p><a class="tasto" href="/account#corso-dal-vivo">Torna al tuo account</a></p>`, 'Corso dal vivo');
  }
  if (p.startsWith('/aula/video/')) {
    const { id } = await studenteCollegato();
    if (!id) return Response.redirect(`${origine}/accedi?dopo=${encodeURIComponent('/account#corso-dal-vivo')}`, 302);
    const r = await aDO(env, '/aula-video-clic', { lezione: p.split('/').pop(), studente: id });
    if (!r.ok) return pagina('<h1>Video</h1><p>Il video di questa lezione non è disponibile per il tuo account.</p><p><a class="tasto" href="/account#corso-dal-vivo">Torna al tuo account</a></p>', 'Corso dal vivo');
    // Lo studente chiede l'accesso su Google: fra una ventina di secondi il sito guarda le richieste e accetta la sua.
    ctx.waitUntil((async () => {
      await new Promise((fatto) => setTimeout(fatto, 20000));
      await sincronizzaAula(env, aDO, { soloAccessi: true });
    })().catch((e) => console.log('aula accessi', String(e?.message || e))));
    return Response.redirect(linkDrive(r.file), 302);
  }
  if (p === '/api/aula/google' && POST) { // email Google con cui lo studente guarda i video
    const { id } = await studenteCollegato();
    if (!id) return json({ errore: 'accesso' }, 401, privato);
    const google = h.normalizza((await req.json().catch(() => ({}))).google);
    if (!h.emailValida(google)) return json({ errore: 'Scrivi un indirizzo email valido.' }, 400);
    return json(await aDO(env, '/aula-studente-google', { id, google }), 200, privato);
  }
  if (p === '/api/aula/sblocca' && POST) { // lezioni precedenti all'iscrizione: una, alcune o tutte
    const { id } = await studenteCollegato();
    if (!id) return json({ errore: 'accesso' }, 401, privato);
    const c = await req.json().catch(() => ({}));
    const r = await aDO(env, '/aula-sblocca', { corso: String(c.corso || ''), studente: id, tutte: c.tutte === true, lezioni: Array.isArray(c.lezioni) ? c.lezioni.slice(0, 200) : [] });
    return json(r, r.ok ? 200 : 400, privato);
  }
  if (p === '/api/aula/sblocca-annulla' && POST) {
    const { id } = await studenteCollegato();
    if (!id) return json({ errore: 'accesso' }, 401, privato);
    return json(await aDO(env, '/aula-sblocca-annulla', { corso: String((await req.json().catch(() => ({}))).corso || ''), studente: id }), 200, privato);
  }
  if (p === '/api/aula/paga' && POST) { // pagamento con Stripe: carta o bonifico, quante lezioni vuole lo studente
    const { io, id } = await studenteCollegato();
    if (!id) return json({ errore: 'accesso' }, 401, privato);
    const c = await req.json().catch(() => ({}));
    const d = await aDO(env, '/aula-studente', { id });
    const isc = (d.iscrizioni || []).find((i) => i.corso.id === String(c.corso || ''));
    if (!isc || (isc.stato !== 'attivo' && !(isc.quadro.daPagare > 0))) return json({ errore: 'Corso non trovato.' }, 404, privato);
    try {
      const r = await apriPagamento(env, { aDO, origine }, { studente: d.studente, iscrizione: isc, lezioni: c.lezioni, conArretrate: c.arretrate === true, email: io.email });
      return json(r.url ? { url: r.url } : { errore: r.errore, codice: r.codice }, r.url ? 200 : r.status || 400, privato);
    } catch (e) {
      console.log('aula stripe apri', String(e?.message || e));
      return json({ errore: 'Il pagamento non si è aperto. Riprova fra poco.' }, 502, privato);
    }
  }
  if (p === '/api/aula/lascio' && POST) {
    const { id } = await studenteCollegato();
    if (!id) return json({ errore: 'accesso' }, 401, privato);
    return json(await aDO(env, '/aula-esci', { corso: String((await req.json().catch(() => ({}))).corso || ''), studente: id }), 200, privato);
  }
  return null;
}

// Cron orario: chiude i corsi fermi e riprova le fatture rimaste in errore (una volta al giorno, alle 9).
export async function manutenzioneAula(env, aDO) {
  const r = await aDO(env, '/aula-manutenzione', {});
  if (r.chiusi?.length) console.log('aula: corsi chiusi', r.chiusi.join(', '));
  // Pagamenti Stripe rimasti aperti o in attesa del bonifico (se un avviso del webhook non è arrivato).
  await riconciliaAula(env, { aDO, emettiFattura }).catch((e) => console.log('aula stripe controllo', String(e?.message || e)));
  return r;
}

// Avviso del webhook di Stripe (worker/index.mjs → /api/stripe/webhook): null se non riguarda l'Aula.
export async function webhookAula(env, aDO, ev) {
  const r = await eventoAula(env, { aDO, emettiFattura }, ev);
  return r ? new Response(JSON.stringify(r), { headers: { 'content-type': 'application/json' } }) : null;
}

// ---------- pagine ----------
function paginaHtml(corpo, titolo) {
  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${esc(titolo)}</title><style>${CSS}</style></head><body>${corpo.startsWith('<main') ? corpo : `<main>${corpo}</main>`}</body></html>`;
}
const CSS = `
*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;background:#f6f7f9;color:#0f172a;-webkit-font-smoothing:antialiased}
main{max-width:720px;margin:0 auto;padding:18px 16px 96px}h1{font-size:24px;margin:4px 0 2px}h2{font-size:13px;font-weight:600;color:#475569;margin:20px 4px 8px}
a{color:#1d4ed8;text-decoration:none}.piccolo{font-size:12px;color:#64748b}.scheda{background:#fff;border-radius:14px;padding:12px 14px}
.tasto{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:44px;padding:0 16px;border-radius:12px;background:#1d4ed8;color:#fff;font-weight:600;font-size:14px;border:0;cursor:pointer;font-family:inherit}
.tasto.chiaro{background:#fff;color:#0f172a;box-shadow:inset 0 0 0 1px #d1d5db}.tasto.elimina{background:#fff;color:#b91c1c;box-shadow:inset 0 0 0 1px #fca5a5}.tasto.elimina-pieno{background:#dc2626;color:#fff}.tasto.piccolo{height:34px;padding:0 12px;font-size:12px;border-radius:10px}
label{display:block;font-size:12px;font-weight:600;color:#475569;margin:10px 0 5px}input,select,textarea{width:100%;height:44px;border:1px solid #d1d5db;border-radius:10px;padding:0 12px;font:inherit;font-size:15px;background:#fff;color:#0f172a}
textarea{height:auto;padding:10px 12px}.griglia2{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.errore{color:#b91c1c;font-size:14px;margin-top:10px}
.riga{display:flex;align-items:center;gap:12px;background:#fff;border-radius:14px;padding:12px 14px;margin-bottom:8px}.riga .testo{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.riga b{font-size:14px}.riga .sotto{font-size:12px;color:#64748b}.rosso{box-shadow:inset 3px 0 0 #dc2626}.giallo{box-shadow:inset 3px 0 0 #ea7a0c}.verde{box-shadow:inset 3px 0 0 #16a34a}
.pallino{width:10px;height:10px;border-radius:99px;flex:none}.seg{display:flex;gap:3px}.seg span{width:12px;height:6px;border-radius:3px;background:#e5e7eb}
.conta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.conta div{border-radius:14px;padding:12px;display:flex;flex-direction:column}.conta b{font-size:24px}
.nascosto{display:none!important}.schede{display:flex;gap:6px;overflow-x:auto;padding:2px 0}.schede button{height:36px;padding:0 14px;border-radius:999px;border:0;background:#eef2f7;font:inherit;font-size:13px;font-weight:600;color:#0f172a;cursor:pointer;white-space:nowrap}
.schede button.sel{background:#1d4ed8;color:#fff}.barrato{text-decoration:line-through;color:#94a3b8}
.copia{display:flex;align-items:center;gap:10px;background:#f6f7f9;border-radius:12px;padding:10px 12px;margin-top:8px}.copia div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.copia b{font-size:14px;word-break:break-all}dialog{border:0;border-radius:18px;padding:18px;max-width:420px;width:calc(100% - 32px)}dialog::backdrop{background:rgba(15,23,42,.35)}
`;

// Pannello di Carmine: versione A (semaforo) con la barra delle domande, scheda Gruppi (versione B), Studenti e Soldi.
const PANNELLO = `<main id="app"><p class="piccolo">Caricamento…</p></main>
<dialog id="dlg"></dialog>
<script>
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euro = (n) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
const data = (g) => g ? new Date(g + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }) : '';
const ibanSpazi = (x) => x.replace(/(.{4})/g, '$1 ').trim();
const COL = { rosso: '#dc2626', giallo: '#ea7a0c', verde: '#16a34a', uscito: '#94a3b8' };
let Q = null, scheda = 'oggi', filtro = '', gruppoSel = null;
async function api(azione, corpo) {
  const r = await fetch('/admin/aula/api/' + azione, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo || {}) });
  const d = await r.json().catch(() => ({})); if (!r.ok) alert(d.errore || 'Errore'); return d;
}
async function carica() { const r = await fetch('/admin/aula/api/quadro'); if (r.status === 401 || r.redirected) { location.href = '/admin'; return; } Q = await r.json(); disegna(); }
function tel(t) { const c = String(t || '').replace(/^\\+/, '').replace(/[^0-9]/g, ''); return /^3\\d{8,9}$/.test(c) ? '39' + c : c.replace(/^00/, ''); }
function messaggio(r) {
  return 'Ciao ' + r.nome + ', ti ricordo il pagamento di ' + euro(r.daPagare) + ' per ' + (r.tipo === 'gruppo' ? 'le lezioni del ' + r.corsoNome : 'le lezioni individuali') + '.'
    + (Q.iban ? ' IBAN ' + ibanSpazi(Q.iban) + ' intestato a ' + Q.intestatario + ',' : '') + ' causale ' + r.causale + '. Grazie!';
}
function rigaStudente(r, conTasti) {
  const sotto = r.colore === 'rosso' ? r.corsoNome + ' · in ritardo da ' + r.ritardo + ' gg' : r.colore === 'giallo' ? r.corsoNome + ' · da ' + (r.ritardo ? r.ritardo + ' gg' : 'oggi')
    : r.colore === 'uscito' ? r.corsoNome + ' · uscito il ' + data(r.al) : r.tipo === 'individuale' ? r.corsoNome + (r.credito ? ' · credito ' + r.credito : '') : r.corsoNome + ' · ' + r.verso + ' di ' + r.ogni;
  return '<div class="riga ' + (r.colore === 'uscito' ? '' : r.colore) + '"><div class="testo"><b class="' + (r.stato === 'uscito' ? 'barrato' : '') + '">' + esc(r.nome + ' ' + r.cognome) + '</b><span class="sotto">' + esc(sotto)
    + (r.assenze >= ${AULA.assenzeAvviso} ? ' · <span style="color:#b45309">assente da ' + r.assenze + ' lezioni: ha lasciato?</span>' : '') + '</span></div>'
    + (r.daPagare > 0 ? '<b style="font-size:14px">' + euro(r.daPagare) + '</b>' : '')
    + (conTasti && r.daPagare > 0 ? '<a class="tasto chiaro piccolo" target="_blank" href="https://wa.me/' + tel(r.telefono) + '?text=' + encodeURIComponent(messaggio(r)) + '" aria-label="Scrivi su WhatsApp">WhatsApp</a>'
      + '<button class="tasto piccolo" onclick="paga(\\'' + r.corso + '\\',\\'' + r.studente + '\\',' + r.daPagare + ')">Pagato</button>' : '')
    + '<button class="tasto chiaro piccolo" aria-label="Scheda" onclick="apriStudente(\\'' + r.studente + '\\')">›</button></div>';
}
function disegna() {
  const tutte = Q.righe, att = tutte.filter((r) => r.stato === 'attivo' || r.daPagare > 0);
  const rossi = tutte.filter((r) => r.colore === 'rosso'), gialli = tutte.filter((r) => r.colore === 'giallo');
  const oggiLez = Q.corsi.filter((c) => c.oggi);
  let h = '<div style="display:flex;justify-content:space-between;align-items:center"><div><span class="piccolo">' + new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }) + '</span><h1>Aula</h1></div><a class="piccolo" href="/admin">Dashboard</a></div>'
    + '<input id="cerca" placeholder="Chiedi, per esempio «gruppo 10» o un nome" value="' + esc(filtro) + '" style="margin:10px 0 4px" oninput="filtro=this.value;disegnaRisposta()"><div id="risposta"></div>'
    + '<div class="schede" style="margin:10px 0">' + [['oggi', 'Oggi'], ['gruppi', 'Gruppi'], ['studenti', 'Studenti'], ['soldi', 'Soldi']].map(([k, t]) => '<button class="' + (scheda === k ? 'sel' : '') + '" onclick="scheda=\\'' + k + '\\';disegna()">' + t + '</button>').join('') + '</div>';
  if (scheda === 'oggi') {
    h += '<div class="conta"><div style="background:#fdecec"><b style="color:#b91c1c">' + rossi.length + '</b><span class="piccolo" style="color:#7f1d1d">in ritardo</span></div>'
      + '<div style="background:#fff4cc"><b style="color:#92400e">' + gialli.length + '</b><span class="piccolo" style="color:#78350f">devono pagare</span></div>'
      + '<div style="background:#e7f5ec"><b style="color:#166534">' + att.filter((r) => r.colore === 'verde').length + '</b><span class="piccolo" style="color:#14532d">in regola</span></div></div>';
    h += '<h2>Oggi</h2>' + (oggiLez.length ? oggiLez.map((c) => '<div class="riga"><div class="testo"><b' + (c.oggi.annullata ? ' class="barrato"' : '') + '>' + esc(c.nome) + '</b><span class="sotto">' + (c.tipo === 'gruppo' ? c.oggi.presenti - (c.oggi.docente ? 1 : 0) + ' entrati su ' + c.iscritti.filter((i) => i.stato === 'attivo').length : 'individuale') + ' · lezione n. ' + c.lezioniFatte + '</span></div>'
      + '<button class="tasto chiaro piccolo" onclick="annulla(\\'' + c.oggi.id + '\\',' + (c.oggi.annullata ? 0 : 1) + ')">' + (c.oggi.annullata ? 'Ripristina' : 'Annulla') + '</button></div>').join('') : '<p class="piccolo" style="margin:0 4px">Nessuna lezione registrata oggi.</p>');
    if (Q.pdfAttesa && Q.pdfAttesa.length) h += '<h2>PDF da assegnare</h2>' + Q.pdfAttesa.map((p) => '<div class="riga giallo" style="flex-wrap:wrap"><div class="testo"><b>' + esc(p.nome || 'PDF') + '</b><span class="sotto">Caricato ' + esc(new Date(p.creato).toLocaleString('it-IT', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) + (p.motivo ? ' · ' + esc(p.motivo) : '') + '</span>'
      + '<select id="pdf-' + esc(p.file) + '" style="margin-top:6px;height:38px;font-size:13px">' + Q.lezioniRecenti.map((l) => '<option value="' + esc(l.id) + '"' + (l.id === p.proposta ? ' selected' : '') + '>' + esc(l.nome + ' · ' + new Date(l.inizio).toLocaleString('it-IT', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) + (l.pdf ? ' (ha già un PDF)' : '') + '</option>').join('') + '</select></div>'
      + '<a class="tasto chiaro piccolo" target="_blank" rel="noopener" href="https://drive.google.com/file/d/' + esc(p.file) + '/view">Apri</a><button class="tasto piccolo" onclick="assegnaPdf(\\'' + esc(p.file) + '\\')">Assegna</button><button class="tasto chiaro piccolo" onclick="ignoraPdf(\\'' + esc(p.file) + '\\')">Non è di una lezione</button></div>').join('');
    if (Q.bonifici.length) h += '<h2>Bonifici da abbinare</h2><p class="piccolo" style="margin:-4px 0 8px">Qui restano solo i bonifici che il sito non sa attribuire da solo: importo che non torna con nessuno o più studenti con lo stesso importo. Con «Abbina» si segna il pagamento e parte la fattura.</p>' + Q.bonifici.map((b) => { const pr = proposta(b.importo); return '<div class="riga giallo"><div class="testo"><b>' + (b.importo ? euro(b.importo) : 'Importo non letto') + ' · ' + data(b.data) + '</b><span class="sotto">' + (pr ? 'Forse: ' + esc(pr.nome + ' ' + pr.cognome + ' · ' + pr.corsoNome) + (pr.daPagare ? ' (deve ' + euro(pr.daPagare) + ')' : '') : (candidati(b.importo).length ? 'Più studenti possono aver pagato questo importo' : 'Nessuno studente deve esattamente questo importo')) + '</span></div><button class="tasto piccolo" onclick="abbina(\\'' + b.id + '\\',' + (b.importo || 0) + ',\\'' + (b.data || '') + '\\')">Abbina</button><button class="tasto chiaro piccolo" onclick="scarta(\\'' + b.id + '\\')">Non è di uno studente</button></div>'; }).join('');
    h += '<h2 style="color:#b91c1c">In ritardo</h2>' + (rossi.map((r) => rigaStudente(r, true)).join('') || '<p class="piccolo" style="margin:0 4px">Nessuno.</p>');
    h += '<h2 style="color:#92400e">Devono pagare</h2>' + (gialli.map((r) => rigaStudente(r, true)).join('') || '<p class="piccolo" style="margin:0 4px">Nessuno.</p>');
    const arretrate = tutte.filter((r) => r.arretrate && r.arretrate.daPagare > 0 && r.colore !== 'giallo' && r.colore !== 'rosso');
    if (arretrate.length) h += '<h2>Lezioni precedenti da pagare</h2>' + arretrate.map((r) => rigaStudente({ ...r, daPagare: r.arretrate.daPagare }, true)).join('')
      + '<p class="piccolo" style="margin:0 4px">Hanno chiesto di sbloccare lezioni svolte prima della loro iscrizione: si aprono quando segni il pagamento o arriva il bonifico.</p>';
    const avvisi = tutte.filter((r) => r.assenze >= ${AULA.assenzeAvviso} && r.stato === 'attivo');
    if (avvisi.length) h += '<h2 style="color:#b45309">Forse hanno lasciato</h2>' + avvisi.map((r) => '<div class="riga"><div class="testo"><b>' + esc(r.nome + ' ' + r.cognome) + '</b><span class="sotto">' + esc(r.corsoNome) + ' · assente alle ultime ' + r.assenze + ' lezioni</span></div><button class="tasto piccolo" onclick="esci(\\'' + r.corso + '\\',\\'' + r.studente + '\\')">Ha lasciato</button></div>').join('');
  }
  if (scheda === 'gruppi') {
    const corsi = Q.corsi; if (!gruppoSel && corsi.length) gruppoSel = corsi[0].id;
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="tasto piccolo" onclick="nuovoCorso(\\'gruppo\\')">+ Nuovo gruppo</button><button class="tasto chiaro piccolo" onclick="nuovoCorso(\\'individuale\\')">+ Nuovo individuale</button></div>';
    h += '<div class="schede">' + corsi.map((c) => '<button class="' + (c.id === gruppoSel ? 'sel' : '') + '" onclick="gruppoSel=\\'' + c.id + '\\';disegna()">' + esc(c.nome) + (c.stato === 'chiuso' ? ' · chiuso' : '') + '</button>').join('') + '</div>';
    const c = corsi.find((x) => x.id === gruppoSel);
    if (c) {
      const attivi = c.iscritti.filter((i) => i.stato === 'attivo').length, debito = c.iscritti.reduce((s, i) => s + i.daPagare, 0);
      h += '<div class="scheda" style="background:#eff4ff;margin-top:10px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:17px">' + esc(c.materia || c.nome) + '</b><span class="piccolo" style="color:#1e3a8a;font-weight:600">' + esc(c.orari || '') + '</span></div>'
        + '<div style="display:flex;gap:20px;margin-top:8px"><div><b style="font-size:20px">' + c.lezioniFatte + '</b><div class="piccolo">lezioni</div></div><div><b style="font-size:20px">' + attivi + '</b><div class="piccolo">iscritti attivi</div></div><div><b style="font-size:20px">' + euro(c.prezzo) + '</b><div class="piccolo">a lezione · ogni ' + c.ogni + '</div></div><div><b style="font-size:20px">' + euro(debito) + '</b><div class="piccolo">da incassare</div></div></div>'
        + (c.stato === 'chiuso' ? '<p class="piccolo" style="color:#92400e">Chiuso il ' + data(c.chiuso) + ' (10 giorni senza lezioni). Si riapre da solo alla prossima entrata.</p>' : '') + '</div>';
      h += '<h2>Iscritti</h2>' + (c.iscritti.map((r) => '<div class="riga"><span class="pallino" style="background:' + COL[r.colore] + '"></span><div class="testo"><b class="' + (r.stato === 'uscito' ? 'barrato' : '') + '">' + esc(r.nome + ' ' + r.cognome) + '</b><span class="sotto">'
        + (r.stato === 'uscito' ? 'Uscito il ' + data(r.al) + (r.daPagare > 0 ? ' · deve ' + euro(r.daPagare) : ' · saldato') : r.daPagare > 0 && r.colore !== 'verde' ? euro(r.daPagare) + ' da pagare' : c.tipo === 'gruppo' ? r.verso + ' di ' + r.ogni + (r.dal > (c.recenti.at(-1)?.giorno || '') ? '' : '') : (r.credito ? 'Credito ' + r.credito + ' lezioni' : 'In regola')) + '</span></div>'
        + (c.tipo === 'gruppo' ? '<div class="seg">' + Array.from({ length: c.ogni }, (_, k) => '<span style="background:' + (k < r.verso ? COL[r.colore] === COL.verde ? '#1d4ed8' : COL[r.colore] : '#e5e7eb') + '"></span>').join('') + '</div>' : '')
        + '<button class="tasto chiaro piccolo" onclick="apriStudente(\\'' + r.studente + '\\')">›</button></div>').join('') || '<p class="piccolo" style="margin:0 4px">Ancora nessuno iscritto: manda il link d’iscrizione.</p>');
      h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="tasto" onclick="copiaInvito(\\'' + c.invito + '\\', this)">Copia link d’iscrizione</button><a class="tasto chiaro" href="/admin/aula/entra/' + c.id + '" target="_blank">Apri l’aula</a><button class="tasto chiaro" onclick="modificaCorso(\\'' + c.id + '\\')">Modifica</button></div>'
        + '<h2>Lezioni svolte</h2><div class="scheda">' + (c.recenti.map(rigaLezione).join('') || '<span class="piccolo">Nessuna</span>')
        + '</div><button class="tasto chiaro piccolo" style="margin-top:8px" onclick="aggiungiLezione(\\'' + c.id + '\\')">+ Lezione fatta fuori dall’aula</button>'
        + (Q.drive.collegato ? ' <button class="tasto chiaro piccolo" style="margin-top:8px" onclick="daDrive(this)">Aggiorna video e PDF da Drive</button>' : '');
    }
  }
  if (scheda === 'studenti') {
    const per = new Map(); for (const r of Q.righe) { if (!per.has(r.studente)) per.set(r.studente, []); per.get(r.studente).push(r); }
    h += [...per.values()].sort((a, b) => b.reduce((s, r) => s + r.daPagare, 0) - a.reduce((s, r) => s + r.daPagare, 0) || a[0].cognome.localeCompare(b[0].cognome))
      .map((rr) => { const r = rr[0], tot = rr.reduce((s, x) => s + x.daPagare, 0), peggio = rr.some((x) => x.colore === 'rosso') ? 'rosso' : rr.some((x) => x.colore === 'giallo') ? 'giallo' : 'verde';
        return '<div class="riga ' + peggio + '"><div class="testo"><b>' + esc(r.nome + ' ' + r.cognome) + '</b><span class="sotto">' + esc(rr.map((x) => x.corsoNome).join(' · ')) + '</span></div>' + (tot > 0 ? '<b>' + euro(tot) + '</b>' : '') + '<button class="tasto chiaro piccolo" onclick="apriStudente(\\'' + r.studente + '\\')">›</button></div>'; }).join('') || '<p class="piccolo">Nessuno studente ancora.</p>';
  }
  if (scheda === 'soldi') {
    const daInc = Q.righe.reduce((s, r) => s + r.daPagare, 0);
    h += '<div class="conta" style="grid-template-columns:1fr 1fr"><div style="background:#e7f5ec"><span class="piccolo" style="color:#14532d">Incassato questo mese</span><b style="color:#166534">' + euro(Q.mesi.find((m) => m.mese === Q.oggi.slice(0, 7))?.totale || 0) + '</b></div><div style="background:#fff4cc"><span class="piccolo" style="color:#78350f">Da incassare</span><b style="color:#92400e">' + euro(daInc) + '</b></div></div>';
    h += '<h2>Per mese</h2><div class="scheda">' + (Q.mesi.map((m) => '<div style="display:flex;justify-content:space-between;padding:5px 0;font-size:14px"><span>' + new Date(m.mese + '-15').toLocaleDateString('it-IT', { month: 'long', year: 'numeric' }) + ' · ' + m.n + ' bonifici</span><b>' + euro(m.totale) + '</b></div>').join('') || '<span class="piccolo">Nessun incasso ancora.</span>') + '</div>';
    h += '<h2>Ultimi pagamenti</h2>' + (Q.pagamenti.slice(0, 40).map((p) => '<div class="riga"><div class="testo"><b>' + esc((p.nome || '') + ' ' + (p.cognome || '')) + ' · ' + euro(p.importo) + '</b><span class="sotto">' + data(p.data) + ' · ' + esc(p.corsoNome || '') + ' · ' + (p.fonte === 'stripe' ? (p.testo === 'carta' ? 'carta, con Stripe' : 'bonifico, con Stripe') : p.fonte === 'sms' ? (String(p.testo || '').startsWith('[abbinato per importo]') ? 'SMS, abbinato per importo' : 'SMS della banca') : 'segnato a mano') + ' · fattura: ' + esc(p.fattura_stato || '') + '</span></div>'
      + (String(p.fattura_stato || '').startsWith('errore') || p.fattura_stato === 'da-fare' ? '<button class="tasto chiaro piccolo" onclick="riprova(\\'' + p.id + '\\')">Rifai fattura</button>' : '') + (!p.fattura ? '<button class="tasto chiaro piccolo" onclick="togliPag(\\'' + p.id + '\\')">Togli</button>' : '') + '</div>').join('') || '<p class="piccolo">Nessuno.</p>');
    h += '<h2>Impostazioni</h2><div class="scheda" style="font-size:13px;line-height:1.6">IBAN mostrato agli studenti: ' + (Q.iban ? esc(ibanSpazi(Q.iban)) : '<b style="color:#b91c1c">manca (segreto AULA_IBAN su Cloudflare)</b>')
      + '<br>Fatture in Cloud: ' + (Q.fic ? 'collegato · ' + (!Q.ficAttive ? 'fatture automatiche spente' : Q.ficInvio ? 'le fatture si creano e partono allo SdI' : 'le fatture si creano, l’invio allo SdI lo fai tu') : '<b style="color:#b91c1c">non collegato (segreto FIC_TOKEN)</b>')
      + '<br>Google Drive: ' + (Q.drive.collegato ? 'collegato' + (Q.drive.cartella ? ' · i PDF delle lezioni vanno nella cartella <a href="' + esc(Q.drive.cartella) + '" target="_blank" rel="noopener">«' + esc(Q.drive.nomeCartella) + '»</a>' : '') : '<b style="color:#b91c1c">non collegato</b> · <a href="/admin/google/collega?drive=1">Collega Google Drive</a> (PDF, registrazioni e richieste di accesso ai video)')
      + '<br>Regole: gruppi ' + euro(Q.regole.gruppo.prezzo) + ' a lezione, pagamento ogni ' + Q.regole.gruppo.ogni + '; individuali ' + euro(Q.regole.individuale.prezzo) + '; rosso dopo ' + Q.regole.giorniRosso + ' giorni; corso chiuso dopo ' + Q.regole.giorniChiusura + ' giorni senza lezioni.'
      + '<details style="margin-top:8px"><summary>Indirizzo per gli SMS della banca (Comandi Rapidi)</summary><p class="piccolo" style="word-break:break-all">' + esc(Q.sms) + '</p></details></div>';
  }
  document.getElementById('app').innerHTML = h; disegnaRisposta();
}
function disegnaRisposta() {
  const el = document.getElementById('risposta'); if (!el) return;
  const t = filtro.trim().toLowerCase(); if (!t) { el.innerHTML = ''; return; }
  const n = (t.match(/\\d+/) || [])[0];
  const corsi = Q.corsi.filter((c) => c.nome.toLowerCase().includes(t) || (n && new RegExp('\\\\b' + n + '\\\\b').test(c.nome)) || (c.materia || '').toLowerCase().includes(t));
  const righe = Q.righe.filter((r) => (r.nome + ' ' + r.cognome).toLowerCase().includes(t) || corsi.some((c) => c.id === r.corso));
  const dov = righe.filter((r) => r.daPagare > 0 && r.colore !== 'verde');
  el.innerHTML = '<div class="scheda" style="margin-top:8px"><b style="font-size:15px">' + (dov.length ? dov.length + (dov.length === 1 ? ' deve pagare, ' : ' devono pagare, ') + euro(dov.reduce((s, r) => s + r.daPagare, 0)) + ' in tutto' : 'Nessuno deve pagare') + '</b>'
    + '<div style="margin-top:8px">' + righe.slice(0, 30).map((r) => rigaStudente(r, true)).join('') + '</div></div>';
}
function rigaLezione(l) {
  const segno = (ok, t) => '<span style="flex:none;font-size:11px;font-weight:600;border-radius:99px;padding:2px 8px;background:' + (ok ? '#e7f5ec;color:#166534' : '#f1f5f9;color:#94a3b8') + '">' + t + '</span>';
  return '<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:13px"><b style="width:20px;flex:none;color:#1d4ed8">' + (l.n || '') + '</b>'
    + '<div style="flex:1;min-width:0"><div' + (l.annullata ? ' class="barrato"' : '') + '>' + (l.contenuto ? esc(l.contenuto) : '<span style="color:#94a3b8">' + (l.annullata ? 'Annullata' : l.pdf ? 'Riassunto in arrivo' : 'In attesa del PDF') + '</span>') + '</div>'
    + '<div class="piccolo">' + data(l.giorno) + (l.manuale ? ' · aggiunta a mano' : '') + '</div></div>'
    + (l.annullata ? '' : segno(l.video, 'Video') + segno(l.pdf, 'PDF'))
    + '<button class="tasto chiaro piccolo" onclick="modificaLezione(\\'' + l.id + '\\')">Modifica</button></div>';
}
function modificaLezione(id) {
  let c = null, l = null; for (const x of Q.corsi) { const y = x.recenti.find((r) => r.id === id); if (y) { c = x; l = y; } }
  if (!l) return;
  const d = document.getElementById('dlg'), link = (f) => f ? 'https://drive.google.com/file/d/' + esc(f) + '/view' : '';
  const limite = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
  const altre = Q.corsi.flatMap((x) => x.recenti.filter((r) => r.id !== id && !r.annullata && r.giorno >= limite).map((r) => ({ id: r.id, t: x.nome + ' · ' + data(r.giorno) + (r.pdf ? ' (ha già un PDF: si scambiano)' : '') })));
  d.innerHTML = '<h2 style="margin:0 0 2px">Lezione ' + (l.n || '') + ' · ' + data(l.giorno) + '</h2><p class="piccolo" style="margin:0">' + esc(c.nome) + '</p>'
    + '<label for="lz-c">Che cosa abbiamo fatto</label><textarea id="lz-c" rows="2" placeholder="Si scrive da solo dal PDF della lezione">' + esc(l.contenuto || '') + '</textarea>'
    + '<label for="lz-v">Link del video su Drive</label><input id="lz-v" value="' + link(l.video) + '" placeholder="Arriva da solo dalla registrazione di Meet">'
    + '<label for="lz-p">Link del PDF su Drive</label><input id="lz-p" value="' + link(l.pdf) + '" placeholder="Arriva da solo dalla cartella dei PDF">'
    + (l.pdf && altre.length ? '<label for="lz-s">Il PDF è di un’altra lezione?</label><select id="lz-s"><option value="">No, resta qui</option>' + altre.map((a) => '<option value="' + a.id + '">Spostalo su ' + esc(a.t) + '</option>').join('') + '</select>' : '')
    + '<p id="lz-e" class="errore"></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="tasto" id="lz-ok">Salva</button>'
    + '<button class="tasto chiaro" id="lz-an">' + (l.annullata ? 'Ripristina la lezione' : 'Annulla la lezione') + '</button>' + (l.annullata ? '<button class="tasto elimina" onclick="elimina({ tipo: \\'lezione\\', id: \\'' + id + '\\' }, \\'la lezione del ' + data(l.giorno) + '\\')">Elimina per sempre</button>' : '') + '<button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Chiudi</button></div>';
  d.querySelector('#lz-ok').onclick = async () => {
    const r = await fetch('/admin/aula/api/lezione-dati', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id, contenuto: d.querySelector('#lz-c').value, video: d.querySelector('#lz-v').value, pdf: d.querySelector('#lz-p').value }) });
    const e = await r.json().catch(() => ({}));
    if (!r.ok) { d.querySelector('#lz-e').textContent = e.errore || 'Non salvato. Riprova.'; return; }
    const a = d.querySelector('#lz-s')?.value;
    if (a) await api('lezione-sposta', { da: id, a, campo: 'pdf' });
    d.close(); carica();
  };
  d.querySelector('#lz-an').onclick = async () => { d.close(); await annulla(id, l.annullata ? 0 : 1); };
  d.showModal();
}
async function daDrive(b) { b.disabled = true; b.textContent = 'Controllo Drive…'; const e = await api('sincronizza', {}); b.textContent = e.errore ? 'Drive non risponde' : 'Trovati: ' + (e.pdf || 0) + ' PDF, ' + (e.video || 0) + ' video'; setTimeout(carica, 1200); }
async function annulla(id, si) { await api('lezione-annulla', { id, annullata: !!si }); carica(); }
async function assegnaPdf(file) { const s = document.getElementById('pdf-' + file); if (!s || !s.value) return; await api('pdf-assegna', { file, lezione: s.value }); carica(); }
async function ignoraPdf(file) { await api('pdf-ignora', { file }); carica(); }
async function esci(corso, studente) { if (confirm('Segnare che ha lasciato il corso da oggi?')) { await api('esci', { corso, studente }); carica(); } }
async function paga(corso, studente, importo, bonifico) {
  const v = prompt('Importo ricevuto (€)', String(importo).replace('.', ',')); if (!v) return;
  await api('paga', { corso, studente, importo: v, bonifico }); carica();
}
async function riprova(id) { const d = await api('fattura-riprova', { id }); if (d.errore) alert(d.errore); carica(); }
async function togliPag(id) { if (confirm('Togliere questo pagamento?')) { await api('pagamento-annulla', { id }); carica(); } }
async function scarta(id) { await api('bonifico-scarta', { id }); carica(); }
// Stessa regola di proposteImporto nel Worker: chi deve esattamente l'importo, poi i multipli del prezzo.
function candidati(importo) {
  const x = Math.round(Number(importo) * 100), out = [];
  if (!(x > 0)) return out;
  Q.righe.forEach((r) => {
    if (r.stato !== 'attivo' && !(r.daPagare > 0)) return;
    const deve = Math.round((r.daPagare || 0) * 100), prezzo = Math.round((r.prezzo || 0) * 100), blocco = prezzo * (r.ogni || 1);
    if (deve > 0 && x === deve) out.push([3, r]);
    else if (r.tipo === 'individuale' && prezzo > 0 && x % prezzo === 0) out.push([2, r]);
    else if (r.tipo === 'gruppo' && blocco > 0 && x % blocco === 0) out.push([1, r]);
  });
  return out.sort((a, b) => b[0] - a[0]);
}
// Si propone uno studente solo se è l'unico con il punteggio più alto.
function proposta(importo) { const c = candidati(importo); return c.length && (c.length === 1 || c[0][0] > c[1][0]) ? c[0][1] : null; }
function abbina(id, importo, giorno) {
  const pr = proposta(importo);
  const opzioni = Q.righe.filter((r) => r.stato === 'attivo' || r.daPagare > 0).map((r, k) => '<option value="' + k + '"' + (r === pr ? ' selected' : '') + '>' + esc(r.nome + ' ' + r.cognome + ' · ' + r.corsoNome + (r.daPagare ? ' · ' + euro(r.daPagare) : '')) + '</option>').join('');
  const d = document.getElementById('dlg');
  d.innerHTML = '<h2 style="margin:0 0 8px">Di chi è il bonifico?</h2><select id="chi">' + opzioni + '</select><label for="imp">Importo</label><input id="imp" value="' + String(importo || '').replace('.', ',') + '"><div style="display:flex;gap:8px;margin-top:14px"><button class="tasto" id="okb">Abbina</button><button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Annulla</button></div>';
  const lista = Q.righe.filter((r) => r.stato === 'attivo' || r.daPagare > 0);
  d.querySelector('#okb').onclick = async () => { const r = lista[Number(d.querySelector('#chi').value)]; await api('paga', { corso: r.corso, studente: r.studente, importo: d.querySelector('#imp').value, bonifico: id, data: giorno || undefined }); d.close(); carica(); };
  d.showModal();
}
function nuovoCorso(tipo) {
  const d = document.getElementById('dlg'), R = Q.regole[tipo];
  d.innerHTML = '<h2 style="margin:0 0 4px">' + (tipo === 'gruppo' ? 'Nuovo gruppo' : 'Nuovo studente individuale') + '</h2>'
    + '<label for="cn">' + (tipo === 'gruppo' ? 'Nome del gruppo' : 'Nome (per esempio il nome dello studente)') + '</label><input id="cn" placeholder="' + (tipo === 'gruppo' ? 'Gruppo 11 · Analisi 1' : 'Marco · Analisi 1') + '">'
    + '<label for="cm">Materia</label><input id="cm" placeholder="Analisi 1"><label for="co">Giorni e orari (facoltativo)</label><input id="co" placeholder="Lun · Mer · Ven 15:00">'
    + '<div class="griglia2"><div><label for="cp">€ a lezione</label><input id="cp" inputmode="decimal" value="' + R.prezzo + '"></div><div><label for="cg">Pagamento ogni (lezioni)</label><input id="cg" inputmode="numeric" value="' + R.ogni + '"></div></div>'
    + '<label for="cmeet">Link di Google Meet (facoltativo)</label><input id="cmeet" placeholder="Se lo lasci vuoto lo creo io"><p id="cerr" class="errore"></p>'
    + '<div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="okc">Crea</button><button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Annulla</button></div>';
  d.querySelector('#okc').onclick = async () => {
    const r = await api('corso-nuovo', { tipo, nome: d.querySelector('#cn').value, materia: d.querySelector('#cm').value, orari: d.querySelector('#co').value, prezzo: d.querySelector('#cp').value.replace(',', '.'), ogni: d.querySelector('#cg').value, meet: d.querySelector('#cmeet').value.trim() });
    if (!r.ok) return;
    gruppoSel = r.corso.id;
    d.innerHTML = '<h2 style="margin:0 0 8px">Corso creato</h2><p style="font-size:14px">Manda questo link a ' + (tipo === 'gruppo' ? 'tutti i ragazzi del gruppo' : 'lo studente') + ':</p><div class="copia"><div><b>' + esc(r.invito) + '</b></div></div>'
      + (r.meetCreato ? '' : '<p class="errore">Non sono riuscito a creare la stanza di Meet: aggiungi il link con «Modifica».</p>')
      + '<div style="display:flex;gap:8px;margin-top:12px"><button class="tasto" onclick="navigator.clipboard.writeText(\\'' + r.invito + '\\');this.textContent=\\'Copiato\\'">Copia il link</button><button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Fatto</button></div>';
    carica();
  };
  d.showModal();
}
function modificaCorso(id) {
  const c = Q.corsi.find((x) => x.id === id), d = document.getElementById('dlg');
  d.innerHTML = '<h2 style="margin:0 0 4px">Modifica ' + esc(c.nome) + '</h2><label for="mn">Nome</label><input id="mn" value="' + esc(c.nome) + '"><label for="mm">Materia</label><input id="mm" value="' + esc(c.materia || '') + '"><label for="mo">Giorni e orari</label><input id="mo" value="' + esc(c.orari || '') + '">'
    + '<div class="griglia2"><div><label for="mp">€ a lezione</label><input id="mp" value="' + c.prezzo + '"></div><div><label for="mg">Pagamento ogni</label><input id="mg" value="' + c.ogni + '"></div></div>'
    + '<label for="mmeet">Link di Google Meet</label><input id="mmeet" value="' + esc(c.meet || '') + '"><label for="ms">Stato</label><select id="ms"><option value="attivo"' + (c.stato === 'attivo' ? ' selected' : '') + '>In corso</option><option value="chiuso"' + (c.stato === 'chiuso' ? ' selected' : '') + '>Chiuso</option></select>'
    + '<div style="display:flex;gap:8px;margin-top:14px"><button class="tasto" id="okm">Salva</button><button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Annulla</button></div>'
    + '<div style="border-top:1px solid #f1f5f9;margin-top:16px;padding-top:12px"><button class="tasto elimina piccolo" onclick="elimina({ tipo: \\'corso\\', id: \\'' + id + '\\' }, \\'il corso «' + esc(c.nome).replace(/'/g, '') + '»\\')">Elimina il corso</button></div>';
  d.querySelector('#okm').onclick = async () => { await api('corso-aggiorna', { id, nome: d.querySelector('#mn').value, materia: d.querySelector('#mm').value, orari: d.querySelector('#mo').value, prezzo: d.querySelector('#mp').value.replace(',', '.'), ogni: d.querySelector('#mg').value, meet: d.querySelector('#mmeet').value.trim(), stato: d.querySelector('#ms').value }); d.close(); carica(); };
  d.showModal();
}
async function aggiungiLezione(corso) { const g = prompt('Data della lezione (AAAA-MM-GG)', Q.oggi); if (g) { await api('lezione-aggiungi', { corso, giorno: g }); carica(); } }
function copiaInvito(cod, b) { navigator.clipboard.writeText(location.origin + '/aula/invito/' + cod); b.textContent = 'Link copiato'; setTimeout(() => b.textContent = 'Copia link d’iscrizione', 1500); }
function apriStudente(id) {
  const rr = Q.righe.filter((r) => r.studente === id), r = rr[0], pag = Q.pagamenti.filter((p) => p.studente === id), d = document.getElementById('dlg');
  d.innerHTML = '<h2 style="margin:0">' + esc(r.nome + ' ' + r.cognome) + '</h2><p class="piccolo">' + esc(r.email || '') + ' · <a target="_blank" href="https://wa.me/' + tel(r.telefono) + '">' + esc(r.telefono || '') + '</a></p>'
    + rr.map((x) => '<div class="scheda" style="background:#f6f7f9;margin-top:8px;font-size:13px;line-height:1.6"><b>' + esc(x.corsoNome) + '</b>' + (x.stato === 'uscito' ? ' · uscito il ' + data(x.al) : '') + '<br>Lezioni contate: ' + x.fatte + (x.arretrate && x.arretrate.richieste ? ' · lezioni precedenti: ' + x.arretrate.n + ' aperte' + (x.arretrate.daPagare ? ', ' + euro(x.arretrate.daPagare) + ' in attesa del bonifico' : '') : '') + ' · pagato ' + euro(x.pagato) + (x.daPagare ? ' · <b>deve ' + euro(x.daPagare) + '</b>' : '') + (x.credito ? ' · credito ' + x.credito + ' lezioni' : '') + '<br>Causale: ' + esc(x.causale)
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button class="tasto piccolo" onclick="paga(\\'' + x.corso + '\\',\\'' + id + '\\',' + (x.daPagare || x.prezzo) + ')">Segna un pagamento</button>' + (x.stato === 'attivo' ? '<button class="tasto chiaro piccolo" onclick="esci(\\'' + x.corso + '\\',\\'' + id + '\\')">Ha lasciato</button>' : '<button class="tasto chiaro piccolo" onclick="rientra(\\'' + x.corso + '\\',\\'' + id + '\\')">Rientra</button>') + '<button class="tasto elimina piccolo" onclick="elimina({ tipo: \\'iscrizione\\', corso: \\'' + x.corso + '\\', studente: \\'' + id + '\\' }, \\'l’iscrizione a ' + esc(x.corsoNome).replace(/'/g, '') + '\\')">Togli dal corso</button></div></div>').join('')
    + (pag.length ? '<h2>Pagamenti</h2>' + pag.map((p) => '<div style="font-size:13px;padding:3px 0">' + data(p.data) + ' · ' + euro(p.importo) + ' · ' + esc(p.corsoNome || '') + ' · fattura ' + esc(p.fattura_stato || '') + '</div>').join('') : '')
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="tasto" onclick="modificaStudente(\\'' + id + '\\')">Modifica i dati</button><button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Chiudi</button></div>'
    + '<div style="border-top:1px solid #f1f5f9;margin-top:16px;padding-top:12px"><button class="tasto elimina piccolo" onclick="elimina({ tipo: \\'studente\\', id: \\'' + id + '\\' }, \\'lo studente ' + esc(r.nome + ' ' + r.cognome).replace(/'/g, '') + '\\')">Elimina lo studente</button></div>';
  d.showModal();
}
function modificaStudente(id) {
  const r = Q.righe.find((x) => x.studente === id), f = r.fatturazione || {}, d = document.getElementById('dlg');
  const campo = (k, t, v, extra) => '<label for="st-' + k + '">' + t + '</label><input id="st-' + k + '" value="' + esc(v || '') + '"' + (extra || '') + '>';
  d.innerHTML = '<h2 style="margin:0 0 4px">Dati di ' + esc(r.nome + ' ' + r.cognome) + '</h2><p class="piccolo" style="margin:0">Email dell’account: ' + esc(r.email || '') + ' (non si cambia: è quella con cui entra nel sito)</p>'
    + '<div class="griglia2"><div>' + campo('nome', 'Nome', r.nome) + '</div><div>' + campo('cognome', 'Cognome', r.cognome) + '</div></div>'
    + campo('tel', 'Telefono', r.telefono, ' inputmode="tel"') + campo('google', 'Email Google per i video', r.google || r.email, ' inputmode="email"')
    + '<details style="margin-top:12px"><summary style="font-size:13px;font-weight:600;color:#475569;cursor:pointer">Dati per la fattura</summary>'
    + '<div class="griglia2"><div>' + campo('fn', 'Nome', f.nome) + '</div><div>' + campo('fc', 'Cognome', f.cognome) + '</div></div>'
    + campo('fi', 'Indirizzo', f.indirizzo) + '<div class="griglia2"><div>' + campo('fcap', 'CAP', f.cap) + '</div><div>' + campo('fcom', 'Comune', f.comune) + '</div></div>'
    + '<div class="griglia2"><div>' + campo('fpr', 'Provincia (sigla)', f.provincia) + '</div><div>' + campo('fpa', 'Paese (sigla)', f.paese || 'IT') + '</div></div>' + campo('fcf', 'Codice fiscale', f.cf) + '</details>'
    + '<p id="st-e" class="errore"></p><div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="st-ok">Salva</button><button class="tasto chiaro" onclick="apriStudente(\\'' + id + '\\')">Indietro</button></div>';
  const v = (k) => d.querySelector('#st-' + k).value;
  d.querySelector('#st-ok').onclick = async () => {
    const aperta = d.querySelector('details').open;
    const corpo = { id, nome: v('nome'), cognome: v('cognome'), telefono: v('tel'), google: v('google') };
    if (aperta) corpo.fatturazione = { nome: v('fn'), cognome: v('fc'), indirizzo: v('fi'), cap: v('fcap'), comune: v('fcom'), provincia: v('fpr'), paese: v('fpa'), cf: v('fcf') };
    const e = await api('studente-modifica', corpo);
    if (!e.ok) { d.querySelector('#st-e').textContent = e.errore || 'Non salvato. Riprova.'; return; }
    await carica(); apriStudente(id);
  };
  if (!d.open) d.showModal();
}
// Cancellazioni: prima si chiede al sito che cosa sparirebbe, poi Carmine conferma.
async function elimina(corpo, che) {
  const d = document.getElementById('dlg'), q = await api('elimina', { ...corpo, prova: true });
  const chiudi = '<button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Annulla</button>';
  if (q.motivo === 'fatture') {
    d.innerHTML = '<h2 style="margin:0 0 8px">Non si può eliminare</h2><p style="font-size:14px">Ci ' + (q.fatture === 1 ? 'è 1 pagamento' : 'sono ' + q.fatture + ' pagamenti') + ' con la fattura già emessa: le fatture non si cancellano. ' + (corpo.tipo === 'corso' ? 'Puoi chiudere il corso da «Modifica».' : 'Puoi segnare che ha lasciato il corso.') + '</p><div style="margin-top:12px">' + chiudi + '</div>';
    if (!d.open) d.showModal(); return;
  }
  if (!q.ok) { alert('Non trovato: ricarica la pagina.'); return; }
  const parti = [];
  if (q.lezioni) parti.push(q.lezioni + (q.lezioni === 1 ? ' lezione' : ' lezioni') + ' con il registro');
  if (q.iscritti) parti.push(q.iscritti + (q.iscritti === 1 ? ' iscritto' : ' iscritti'));
  if (q.corsi) parti.push((q.corsi === 1 ? '1 iscrizione' : q.corsi + ' iscrizioni') + ' ai corsi');
  if (q.pagamenti) parti.push(q.pagamenti + (q.pagamenti === 1 ? ' pagamento segnato' : ' pagamenti segnati'));
  d.innerHTML = '<h2 style="margin:0 0 8px">Eliminare ' + esc(che) + '?</h2><p style="font-size:14px">' + (parti.length ? 'Si cancellano anche: ' + parti.join(', ') + '. ' : '') + 'Non si può tornare indietro.'
    + (corpo.tipo === 'studente' ? ' L’account dello studente sul sito resta.' : '') + '</p><div style="display:flex;gap:8px;margin-top:12px"><button class="tasto elimina-pieno" id="el-ok">Elimina</button>' + chiudi + '</div>';
  d.querySelector('#el-ok').onclick = async () => {
    const r = await api('elimina', corpo);
    if (!r.ok) { alert('Non eliminato. Riprova.'); return; }
    if (corpo.tipo === 'corso' && gruppoSel === corpo.id) gruppoSel = null;
    d.close(); carica();
  };
  if (!d.open) d.showModal();
}
async function rientra(corso, studente) { await api('rientra', { corso, studente }); carica(); }
carica(); setInterval(() => { if (!document.getElementById('dlg').open && document.activeElement?.id !== 'cerca') carica(); }, 60000);
</script>`;
