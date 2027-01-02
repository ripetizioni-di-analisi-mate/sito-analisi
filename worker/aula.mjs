// Aula: gestionale delle lezioni individuali e dei corsi di gruppo dal vivo (richiesta di Carmine del 14/12/2026).
//  - Carmine crea un corso (gruppo o individuale) dal pannello /admin/aula e manda il link d'invito;
//  - lo studente si iscrive una volta (dati per la fattura compresi) e da lì entra sempre dallo stesso link;
//  - la prima entrata del giorno in un corso (studente o Carmine) registra la lezione: +1 a ogni iscritto attivo;
//  - dal 16/12/2026 lo studente paga dalla sua pagina con Stripe (per ora solo carta, worker/aula-stripe.mjs):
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
import { stanzaMeet, stanzeMeet, eliminaStanzaMeet } from './prenotazioni.mjs';
import { meetCollegato } from './aula-meet.mjs';
import { paginaPannello } from './aula-pannello.mjs';
import { sincronizzaAula, statoDrive, idDrive, linkDrive, assegnaPdfDaPannello, caricaPdfLezione, MAX_PDF_CARICA, leggiVideoDrive } from './aula-drive.mjs';
import { creaFatturaFic, impostazioneFic, personaFic } from './fatture.mjs';
import { apriPagamento, eventoAula, riconciliaAula } from './aula-stripe.mjs';
// Orario prenotabile dagli studenti individuali (22/12/2026): archivio in aula-orario.mjs, pagine e Google in aula-orario-api.mjs.
import { creaTabelleOrario, archivioOrario } from './aula-orario.mjs';
import { quadroOrario, azioneOrario, apiOrarioStudente } from './aula-orario-api.mjs';
import { creaTabelleSolleciti, quadroSolleciti, segnaSollecito, azioneSollecito } from './aula-solleciti.mjs';

export const AULA = {
  gruppo: { prezzo: 15, ogni: 5 },   // ogni = lezioni non pagate che fanno scattare l'arancione (oltre: rosso)
  individuale: { prezzo: 40, ogni: 1 },
  giorniRosso: 3,       // giorni di giallo prima del rosso
  giorniChiusura: 10,   // giorni senza lezioni dopo i quali un corso si chiude
  assenzeAvviso: 3,     // lezioni di fila senza entrare: «forse ha lasciato?»
  arretrata: 12,        // gruppi: prezzo di un'ora di lezione svolta prima dell'iscrizione, sbloccata dallo studente (2 ore = 24 €)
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
    CREATE TABLE IF NOT EXISTS aula_nascoste (corso TEXT, studente TEXT, lezione TEXT, creato TEXT, PRIMARY KEY (corso, studente, lezione));
    CREATE TABLE IF NOT EXISTS aula_stripe (sessione TEXT PRIMARY KEY, studente TEXT, corso TEXT, importo REAL, lezioni INTEGER, arretrate REAL,
      stato TEXT DEFAULT 'aperto', metodo TEXT, istruzioni TEXT, pagamento TEXT, url TEXT, creato TEXT, aggiornato TEXT);
  `);
  creaTabelleSolleciti(sql);
  // Registro delle lezioni (15/12/2026): contenuto, video e PDF su Drive; email Google dello studente per i video.
  for (const colonna of ['aula_lezioni ADD COLUMN contenuto TEXT', 'aula_lezioni ADD COLUMN video TEXT', 'aula_lezioni ADD COLUMN pdf TEXT',
    'aula_lezioni ADD COLUMN riassunto INTEGER DEFAULT 0', 'aula_studenti ADD COLUMN google TEXT', 'aula_studenti ADD COLUMN stripe TEXT',
    // Durata delle lezioni letta da Google Meet (worker/aula-meet.mjs, 16/12/2026) e id dell'evento della stanza fissa.
    'aula_lezioni ADD COLUMN verifica TEXT', 'aula_lezioni ADD COLUMN durata INTEGER', 'aula_lezioni ADD COLUMN persone INTEGER',
    'aula_corsi ADD COLUMN meet_evento TEXT',
    // Storico dei ragazzi già seguiti prima dell'Aula (16/12/2026): lezioni inserite a mano (storico = giorno dell'inserimento,
    // data_finta = 1 se Carmine non ha indicato la data) e link d'iscrizione personale dello studente creato dal pannello.
    'aula_lezioni ADD COLUMN storico TEXT', 'aula_lezioni ADD COLUMN data_finta INTEGER DEFAULT 0', 'aula_studenti ADD COLUMN invito TEXT',
    // Pagamento di una lezione precisa (17/12/2026, Carmine: «accanto a ogni lezione il pagamento, da spegnere in autonomia»).
    'aula_pagamenti ADD COLUMN lezione TEXT',
    // Peso della lezione in ore (18/12/2026, Carmine: «due lezioni consecutive hanno il prezzo di 2 ore»): ore = quante lezioni vale,
    // ore_mano = 1 se l'ha scelto Carmine (storico o correzione), misurata = 1 quando Meet ha finito di misurare la durata.
    'aula_lezioni ADD COLUMN ore INTEGER DEFAULT 1', 'aula_lezioni ADD COLUMN ore_mano INTEGER DEFAULT 0', 'aula_lezioni ADD COLUMN misurata INTEGER DEFAULT 0',
    // Iscrizione a corso già iniziato (22/12/2026, Carmine: «di default devono poterle vedere tutte; al momento della nuova iscrizione
    // l'opzione oscura tot lezioni»): lezioni_prima = lezioni già svolte quando lo studente si è iscritto dal link del gruppo,
    // avviso = 1 finché Carmine non ha deciso se oscurargliele.
    'aula_iscrizioni ADD COLUMN lezioni_prima INTEGER', 'aula_iscrizioni ADD COLUMN avviso INTEGER DEFAULT 0',
    // Link unico per i nuovi studenti individuali (23/12/2026, Carmine: «con un link che mando io, il ragazzo registrandosi si crea
    // il profilo»): dal_link = momento in cui lo studente ha creato da solo la sua aula. Per queste iscrizioni avviso = 1 finché
    // Carmine non preme «Va bene così» (o «Rimuovi») in Oggi.
    'aula_corsi ADD COLUMN dal_link TEXT',
    // 1 = lo studente si è registrato da solo dalla pagina /prenota del sito, non dal link mandato da Carmine (27/12/2026).
    'aula_corsi ADD COLUMN dal_sito INTEGER DEFAULT 0']) {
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
  // 17/12/2026: le «N lezioni saldate prima dell'Aula» (un solo pagamento per iscrizione) diventano un pagamento per lezione,
  // sulle lezioni più vecchie dello studente; ciò che avanza (lezioni di credito) resta un pagamento senza lezione. Una sola volta.
  try {
    const righe = (q, ...p) => [...sql.exec(q, ...p)];
    if (!righe("SELECT 1 FROM aula_impostazioni WHERE chiave = 'pagamenti_per_lezione'").length) {
      for (const p of righe("SELECT * FROM aula_pagamenti WHERE fonte = 'storico' AND lezione IS NULL")) {
        const co = righe('SELECT * FROM aula_corsi WHERE id = ?', p.corso)[0];
        const isc = righe('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', p.corso, p.studente)[0];
        if (!co || !isc || !(co.prezzo > 0)) continue;
        const gia = new Set(righe('SELECT lezione FROM aula_pagamenti WHERE studente = ? AND lezione IS NOT NULL', p.studente).map((r) => r.lezione));
        const lez = righe('SELECT id, giorno, storico, data_finta FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno', co.id)
          .filter((l) => contata(isc, co, l.giorno) && !gia.has(l.id));
        const k = Math.min(Math.round(p.importo / co.prezzo), lez.length);
        for (let i = 0; i < k; i++) {
          const l = lez[i];
          sql.exec(`INSERT INTO aula_pagamenti (id, studente, corso, importo, data, fonte, testo, fattura_stato, creato, lezione)
            VALUES (?, ?, ?, ?, ?, 'storico', ?, 'fuori-sito', ?, ?)`, nuovoId(), p.studente, co.id, co.prezzo,
          l.storico && !l.data_finta ? l.giorno : p.data, testoPagLezione(l), p.creato, l.id);
        }
        const resto = tondo(p.importo - k * co.prezzo);
        if (resto > 0.004) sql.exec('UPDATE aula_pagamenti SET importo = ? WHERE id = ?', resto, p.id);
        else sql.exec('DELETE FROM aula_pagamenti WHERE id = ?', p.id);
      }
      sql.exec("INSERT INTO aula_impostazioni (chiave, valore) VALUES ('pagamenti_per_lezione', '1')");
    }
  } catch (e) { console.log('aula pagamenti per lezione', String(e?.message || e)); }
  creaTabelleOrario(sql);
}

// Testo del pagamento di una lezione precisa (si vede nell'elenco dei pagamenti).
function testoPagLezione(l) {
  if (l.storico && l.data_finta) return 'Lezione prima dell’Aula';
  const [a, m, g] = String(l.giorno).split('-');
  return 'Lezione del ' + Number(g) + '/' + Number(m) + '/' + a + (l.storico ? ' (prima dell’Aula)' : '');
}

// Ore di una lezione dalla durata letta da Meet (scelta di Carmine del 18/12/2026: «dopo 1,5 h deve risultare 2 ore»):
// fino a 89 minuti 1 ora, da 90 a 149 minuti 2 ore, da 150 a 209 minuti 3 ore, e così via (al massimo ORE_MAX).
// Iscrizioni dal link unico dei nuovi studenti individuali: al massimo tante aule nuove in 24 ore (se il link finisce in giro).
const LINK_MAX_GIORNO = 25;
// Codice fisso della pagina /prenota (27/12/2026): stessa registrazione del link unico, ma non cambia con «crea un link nuovo»
// e ha un tetto giornaliero suo, così il sito non blocca i ragazzi a cui Carmine manda il link.
const CODICE_SITO = 'sito';
export const ORE_MAX = 4;
export const oreDaMinuti = (minuti) => Math.max(1, Math.min(ORE_MAX, Math.floor((Math.max(0, Number(minuti) || 0) + 30) / 60)));
const peso = (l) => Math.max(1, Math.min(ORE_MAX, Math.round(Number(l?.ore) || 1)));

// Lezioni che contano per un'iscrizione: dal giorno dell'iscrizione in poi; per chi ha lasciato, fino al giorno dell'uscita.
// Nei gruppi la lezione del giorno in cui lo studente lascia non si paga (scelta di Carmine del 15/12/2026).
export function contata(isc, corso, giorno) {
  if (giorno < isc.dal) return false;
  if (isc.stato !== 'uscito' || !isc.al) return true;
  return corso.tipo === 'gruppo' ? giorno < isc.al : giorno <= isc.al;
}

// Quadro di ogni iscrizione: lezioni contate, pagato, colore. Funzione pura, usata dal pannello e dalla pagina dello studente.
// `sblocchi` = lezioni svolte prima dell'iscrizione che lo studente ha chiesto di sbloccare: [{ lezione, importo, creato, giorno }].
// `pagato` = pagamenti senza lezione (carta, bonifici, «Pagato»); `legate` = pagamenti di una lezione precisa (Map lezione → { id, importo }):
// la lezione con il suo pagamento è saldata qualunque sia l'importo; le altre si pagano con i pagamenti senza lezione, dalla più vecchia.
// Si aprono solo quando il pagamento le copre (scelta di Carmine del 15/12/2026).
// `nascoste` = lezioni del periodo che Carmine ha spento per questo studente (19/12/2026: «ci deve essere una differenza tra le
// lezioni saldate e le lezioni visibili»; due interruttori per lezione, Visibile e Saldata): una lezione non visibile non compare
// nel suo registro e non entra nei conti; una lezione visibile e non saldata è da pagare. Tabella aula_nascoste.
export function calcolaIscrizione(isc, corso, lezioni, pagato, presenze, oggi, sblocchi = [], legate = new Map(), nascoste = new Set()) {
  const nelPeriodo = lezioni.filter((l) => !l.annullata && contata(isc, corso, l.giorno)).sort((a, b) => a.giorno.localeCompare(b.giorno));
  const sue = nelPeriodo.filter((l) => !nascoste.has(l.id));
  let fatte = sue.length;
  // Gruppi: la prima lezione si paga solo se lo studente continua.
  if (corso.tipo === 'gruppo' && isc.stato === 'uscito' && fatte === 1) fatte = 0;
  const prezzo = corso.prezzo, ogni = corso.ogni;
  // Lezioni con il loro pagamento: saldate. Un pagamento di una lezione che non conta più (annullata, fuori dal periodo) vale come credito.
  const contate = sue.slice(0, fatte);
  const ids = new Set(contate.map((l) => l.id));
  let totLegate = 0;
  for (const [id, p] of legate) { totLegate += p.importo; if (!ids.has(id)) pagato += p.importo; }
  const libere = contate.filter((l) => !legate.has(l.id));
  // Ogni lezione vale tante lezioni quante sono le sue ore (18/12/2026): i conti si fanno a ore, una «unità» per ora.
  const unita = libere.flatMap((l) => Array(peso(l)).fill(l));
  const nLibere = unita.length;
  const totale = pagato + [...legate].filter(([id]) => ids.has(id)).reduce((x, [, p]) => x + p.importo, 0);
  // Ordine dei pagamenti: prima le lezioni già scadute (blocchi completi; tutte, se il corso è chiuso o lasciato),
  // poi le lezioni precedenti richieste, in ordine di richiesta, poi le lezioni del blocco in corso (anticipo).
  const tutteScadute = isc.stato === 'uscito' || corso.stato === 'chiuso';
  const scadute = (tutteScadute ? nLibere : Math.floor(nLibere / ogni) * ogni) * prezzo;
  let resto = pagato;
  const aiBlocchi = Math.min(resto, scadute); resto -= aiBlocchi;
  const sbloccate = [];
  let attesa = 0, oreAttesa = 0, importoSbloccate = 0;
  for (const sb of [...sblocchi].sort((a, b) => String(a.creato).localeCompare(String(b.creato)) || String(a.giorno).localeCompare(String(b.giorno)))) {
    if (resto + 0.005 >= sb.importo) { resto -= sb.importo; importoSbloccate += sb.importo; sbloccate.push(sb.lezione); } else { attesa += sb.importo; oreAttesa += peso(sb); }
  }
  const perLezioni = aiBlocchi + resto;
  const coperte = Math.floor((perLezioni + 0.005) / prezzo);
  const nonPagate = Math.max(0, nLibere - coperte);
  const credito = Math.max(0, coperte - nLibere);
  const dovuto = tondo(Math.max(0, nLibere * prezzo - perLezioni));
  let gialloDal = null;
  // Le lezioni inserite a mano come storico scadono dal giorno dell'inserimento, non dalla loro data (16/12/2026).
  const scadenza = (l) => (l ? (l.storico && l.storico > l.giorno ? l.storico : l.giorno) : null);
  if (nonPagate >= ogni) gialloDal = scadenza(unita[coperte + ogni - 1]) || oggi;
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
  // Stato di ogni lezione contata: pagata (con il suo pagamento), coperta (dai pagamenti senza lezione) o da pagare.
  // Una lezione di più ore è coperta solo se lo sono tutte le sue ore.
  const perLezione = {};
  for (const l of contate) {
    const p = legate.get(l.id);
    perLezione[l.id] = p ? { s: 'pagata', importo: tondo(p.importo), id: p.id } : { s: unita.lastIndexOf(l) < coperte ? 'coperta' : 'no' };
  }
  for (const l of nelPeriodo) if (nascoste.has(l.id)) perLezione[l.id] = { s: 'nascosta' };
  // Lezioni da saldare (22/12/2026, Carmine: «oltre al saldo devono uscire anche quante lezioni corrispettive devono essere
  // saldate»): le lezioni contate non ancora saldate. `nonPagate` conta le ore (una lezione di 2 ore vale 2), questo le lezioni.
  const lezioniNonPagate = contate.filter((l) => perLezione[l.id].s === 'no').length;
  // Ore pagate (31/12/2026, Carmine: «il numero di ore pagate è più importante del numero di lezioni, che a volte sono da 1 ora
  // e altre da 2»): ore delle lezioni saldate più le ore pagate in anticipo.
  const sommaOre = (l) => l.reduce((x, y) => x + peso(y), 0), ore = sommaOre(contate), orePagate = ore - nonPagate + credito;
  return {
    // lezioni che vede nel registro e lezioni del periodo spente per lui
    vede: sue.length, vedeOre: sommaOre(sue), nascoste: nelPeriodo.length - sue.length,
    fatte, ore, orePagate, pagato: tondo(totale), dovuto, nonPagate, lezioniNonPagate, credito, gialloDal, ritardo, colore, assenze, perLezione, legate: tondo(totLegate),
    // lezioni precedenti: aperte (pagate) e in attesa del bonifico
    arretrate: { n: sbloccate.length, importo: tondo(importoSbloccate), pagate: sbloccate, richieste: sblocchi.length, daPagare: tondo(attesa), oreAttesa, prezzo: AULA.arretrata },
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
  // Numero di ogni lezione del corso, fra quelle non annullate, in ordine di data. Una lezione prende tanti numeri quante sono le
  // sue ore (31/12/2026, Carmine: «invece di lezione 16 e poi specificare che è a 2 ore bisogna dire lezione 16+17»): la
  // successiva è la 18, quindi il numero dell'ultima lezione è anche il totale delle ore.
  const numeri = (corsoId) => {
    let n = 0;
    return new Map(o.righe('SELECT id, ore FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno', corsoId).map((l) => {
      const suoi = Array.from({ length: peso(l) }, () => ++n);
      return [l.id, suoi.length === 1 ? suoi[0] : suoi.join('+')];
    }));
  };
  const totOre = (lez) => lez.reduce((x, l) => x + peso(l), 0);
  const nascosteDi = (corsoId, stud) => new Set(o.righe('SELECT lezione FROM aula_nascoste WHERE corso = ? AND studente = ?', corsoId, stud).map((r) => r.lezione));
  // Link unico per i nuovi studenti individuali (23/12/2026): un solo codice per tutti, tenuto nelle impostazioni.
  // `crea` lo genera se manca (lo fa il pannello), `nuovo` lo sostituisce: il link vecchio smette di funzionare.
  const invitoIndividuali = (crea, nuovo = false) => {
    let v = o.riga("SELECT valore FROM aula_impostazioni WHERE chiave = 'invito_individuali'")?.valore || '';
    if ((crea && !v) || nuovo) {
      v = codice(10);
      o.sql.exec("INSERT INTO aula_impostazioni (chiave, valore) VALUES ('invito_individuali', ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore", v);
    }
    return v;
  };
  // L'aula individuale dello studente con questa email: prima quella in cui è ancora iscritto (anche se archiviata: si riapre
  // alla prossima lezione), altrimenti l'ultima che ha lasciato.
  const individualeDi = (email) => {
    const r = email ? o.righe(`SELECT i.corso, i.stato FROM aula_iscrizioni i JOIN aula_corsi c ON c.id = i.corso
      JOIN aula_studenti s ON s.id = i.studente WHERE s.email = ? AND c.tipo = 'individuale' ORDER BY i.creato DESC`, email) : [];
    const attiva = r.find((x) => x.stato === 'attivo');
    return attiva ? { corso: attiva.corso, attivo: true } : r[0] ? { corso: r[0].corso, attivo: false } : null;
  };
  // Gruppi (22/12/2026, Carmine: «tutti devono poter visualizzare le lezioni»): chi vede il corso dall'inizio continua a vederlo
  // dall'inizio anche quando si aggiungono lezioni con una data più vecchia (storico, lezione aggiunta a mano, data corretta).
  // `dallInizio` va chiamata prima della modifica, `arretraInizio` dopo. Chi ha lezioni oscurate (inizio dopo la prima lezione) resta com'è.
  const primaLezione = (corsoId) => o.riga('SELECT MIN(giorno) AS g FROM aula_lezioni WHERE corso = ? AND annullata = 0', corsoId).g || null;
  const dallInizio = (co) => {
    if (co.tipo !== 'gruppo') return [];
    const primo = primaLezione(co.id);
    return o.righe('SELECT studente, dal FROM aula_iscrizioni WHERE corso = ?', co.id).filter((i) => !primo || i.dal <= primo).map((i) => i.studente);
  };
  const arretraInizio = (co, studenti) => {
    const primo = primaLezione(co.id);
    if (primo) for (const s of studenti) o.sql.exec('UPDATE aula_iscrizioni SET dal = ? WHERE corso = ? AND studente = ? AND dal > ?', primo, co.id, s, primo);
  };
  const quadroIscrizione = (isc, co) => {
    const lez = o.righe('SELECT id, giorno, annullata, storico, ore FROM aula_lezioni WHERE corso = ?', co.id);
    const pag = o.riga('SELECT COALESCE(SUM(importo), 0) AS t FROM aula_pagamenti WHERE studente = ? AND corso = ? AND lezione IS NULL', isc.studente, co.id).t;
    const legate = new Map();
    for (const p of o.righe('SELECT id, lezione, importo FROM aula_pagamenti WHERE studente = ? AND corso = ? AND lezione IS NOT NULL ORDER BY creato', isc.studente, co.id)) {
      const g = legate.get(p.lezione);
      legate.set(p.lezione, g ? { id: g.id, importo: g.importo + p.importo } : { id: p.id, importo: p.importo });
    }
    const pres = new Set(o.righe('SELECT p.lezione FROM aula_presenze p JOIN aula_lezioni l ON l.id = p.lezione WHERE l.corso = ? AND p.chi = ?', co.id, isc.studente).map((r) => r.lezione));
    const sb = o.righe(`SELECT s.lezione, s.importo, s.creato, l.giorno, l.ore FROM aula_sblocchi s JOIN aula_lezioni l ON l.id = s.lezione
      WHERE s.corso = ? AND s.studente = ? AND l.annullata = 0`, co.id, isc.studente);
    return calcolaIscrizione(isc, co, lez, pag, pres, oggi, sb, legate, nascosteDi(co.id, isc.studente));
  };
  switch (pathname) {
    case '/aula-crea-corso': {
      const invito = codice(8);
      o.sql.exec(`INSERT INTO aula_corsi (id, tipo, nome, materia, orari, meet, meet_evento, prezzo, ogni, invito, stato, creato)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'attivo', ?)`, c.id, c.tipo, c.nome, c.materia, c.orari || '', c.meet || '', c.meetEvento || null, c.prezzo, c.ogni, invito, ora);
      return { ok: true, corso: corso(c.id) };
    }
    case '/aula-corso-recente': // lo stesso corso creato meno di un minuto fa (doppio clic su «Crea»): si restituisce quello
      return { corso: o.riga('SELECT * FROM aula_corsi WHERE tipo = ? AND nome = ? AND creato > ? ORDER BY creato DESC', c.tipo, c.nome, new Date(Date.now() - 90e3).toISOString()) };
    case '/aula-meet-usato': // corsi che usano una stanza di Meet
      return { corsi: o.righe('SELECT id, nome, tipo, stato FROM aula_corsi WHERE meet = ?', c.meet || '-') };
    case '/aula-corso-aggiorna': {
      const campi = ['nome', 'materia', 'orari', 'meet', 'prezzo', 'ogni', 'stato'].filter((k) => k in (c.campi || {}));
      if (!campi.length) return { ok: true };
      const val = campi.map((k) => c.campi[k]);
      const chiuso = 'stato' in c.campi ? (c.campi.stato === 'chiuso' ? oggi : null) : undefined;
      // Prezzo corretto (16/12/2026, Carmine): le lezioni saldate prima dell'Aula restano lo stesso numero di lezioni,
      // quindi il loro importo si ricalcola con il prezzo nuovo; i pagamenti veri (carta, bonifici, «Pagato») restano in euro.
      const prima = corso(c.id);
      if (prima && 'prezzo' in c.campi && Number(c.campi.prezzo) > 0 && Number(c.campi.prezzo) !== prima.prezzo) {
        // le lezioni segnate come pagate una per una restano con il loro importo
        for (const p of o.righe("SELECT id, importo FROM aula_pagamenti WHERE corso = ? AND fonte = 'storico' AND lezione IS NULL", c.id))
          o.sql.exec('UPDATE aula_pagamenti SET importo = ? WHERE id = ?', tondo(Math.round(p.importo / prima.prezzo) * Number(c.campi.prezzo)), p.id);
      }
      o.sql.exec(`UPDATE aula_corsi SET ${campi.map((k) => `${k} = ?`).join(', ')}${chiuso !== undefined ? ', chiuso = ?' : ''} WHERE id = ?`,
        ...val, ...(chiuso !== undefined ? [chiuso] : []), c.id);
      return { ok: true, corso: corso(c.id) };
    }
    case '/aula-invito': {
      const co = o.riga('SELECT id, tipo, nome, materia, orari, prezzo, ogni, stato FROM aula_corsi WHERE invito = ?', c.codice);
      // il link unico dei nuovi studenti individuali non appartiene a un corso: l'aula nasce all'iscrizione
      return { corso: co, individuali: !co && Boolean(c.codice) && (c.codice === CODICE_SITO || c.codice === invitoIndividuali(false)) };
    }
    // ----- link unico per i nuovi studenti individuali (23/12/2026) -----
    case '/aula-invito-individuali': // il codice del link; con nuovo: true se ne crea un altro e il vecchio smette di funzionare
      return { codice: invitoIndividuali(true, c.nuovo === true) };
    case '/aula-individuale-di': { // l'aula individuale che lo studente con questa email ha già (per non crearne due)
      const r = individualeDi(c.email);
      return { corso: r ? r.corso : null, attivo: Boolean(r && r.attivo) };
    }
    case '/aula-iscrivi-link': { // iscrizione dal link unico: aula individuale, scheda dello studente e iscrizione in un colpo solo
      const sito = c.codice === CODICE_SITO ? 1 : 0;
      if (!sito && (!c.codice || c.codice !== invitoIndividuali(false))) return { ok: false, motivo: 'invito' };
      let s = o.riga('SELECT * FROM aula_studenti WHERE email = ?', c.email);
      const dati = () => {
        // stessa regola di /aula-iscrivi: l'email Google dei video, una volta salvata, resta quella
        if (s) o.sql.exec('UPDATE aula_studenti SET nome = ?, cognome = ?, telefono = ?, fatturazione = ?, google = COALESCE(google, ?, email), aggiornato = ? WHERE id = ?',
          c.nome, c.cognome, c.telefono, JSON.stringify(c.fatturazione), c.google || null, ora, s.id);
        else {
          s = { id: nuovoId() };
          o.sql.exec('INSERT INTO aula_studenti (id, nome, cognome, email, telefono, fatturazione, google, creato, aggiornato) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            s.id, c.nome, c.cognome, c.email, c.telefono, JSON.stringify(c.fatturazione), c.google || null, ora, ora);
        }
      };
      // Chi ha già un'aula individuale (anche archiviata o lasciata) rientra in quella: mai due aule per lo stesso studente.
      const gia = individualeDi(c.email);
      if (gia) {
        dati();
        o.sql.exec("UPDATE aula_iscrizioni SET stato = 'attivo', al = NULL WHERE corso = ? AND studente = ?", gia.corso, s.id);
        o.sql.exec("UPDATE aula_corsi SET stato = 'attivo', chiuso = NULL WHERE id = ?", gia.corso);
        return { ok: true, studente: s.id, corso: gia.corso, gia: true };
      }
      // Tetto di sicurezza: se il link finisce in giro, non nascono aule (e stanze di Meet) senza fine.
      if (o.riga('SELECT COUNT(*) AS n FROM aula_corsi WHERE dal_link > ? AND COALESCE(dal_sito, 0) = ?', new Date(Date.now() - 864e5).toISOString(), sito).n >= LINK_MAX_GIORNO) return { ok: false, motivo: 'limite' };
      dati();
      const id = nuovoId(), nome = (c.nome + ' ' + c.cognome).slice(0, 80);
      o.sql.exec(`INSERT INTO aula_corsi (id, tipo, nome, materia, orari, meet, meet_evento, prezzo, ogni, invito, stato, creato, dal_link, dal_sito)
        VALUES (?, 'individuale', ?, ?, '', '', NULL, ?, ?, ?, 'attivo', ?, ?, ?)`, id, nome, c.materia || '', AULA.individuale.prezzo, AULA.individuale.ogni, codice(8), ora, ora, sito);
      o.sql.exec(`INSERT INTO aula_iscrizioni (corso, studente, causale, dal, stato, creato, avviso) VALUES (?, ?, ?, ?, 'attivo', ?, 1)`, id, s.id, 'AULA-' + codice(5), oggi, ora);
      return { ok: true, studente: s.id, corso: id, nome, nuovo: true };
    }
    case '/aula-corso-meet': // stanza di Meet creata dopo l'aula (iscrizione dal link unico)
      o.sql.exec('UPDATE aula_corsi SET meet = ?, meet_evento = ? WHERE id = ?', c.meet || '', c.meetEvento || null, c.id);
      return { ok: true };
    case '/aula-link-visto': // «Va bene così» in Oggi: l'avviso del nuovo studente sparisce
      o.sql.exec('UPDATE aula_iscrizioni SET avviso = 0 WHERE corso = ? AND studente = ?', c.corso, c.studente);
      return { ok: true };
    case '/aula-link-rimuovi': { // «Rimuovi» in Oggi: via l'aula nata dal link e, se non ha altro nell'Aula, anche la scheda dello studente
      const co = corso(c.corso);
      if (!co || !co.dal_link) return { ok: false };
      const via = archivioAula(o, '/aula-elimina', { tipo: 'corso', id: co.id, prova: c.prova === true, oggi });
      if (!via.ok || c.prova) return via;
      const altro = o.riga('SELECT 1 FROM aula_iscrizioni WHERE studente = ?', c.studente) || o.riga('SELECT 1 FROM aula_pagamenti WHERE studente = ?', c.studente);
      if (!altro && studente(c.studente)) archivioAula(o, '/aula-elimina', { tipo: 'studente', id: c.studente, oggi });
      return via;
    }
    case '/aula-iscrivi': {
      const co = o.riga('SELECT * FROM aula_corsi WHERE invito = ?', c.codice);
      if (!co) return { ok: false, motivo: 'invito' };
      let s = o.riga('SELECT * FROM aula_studenti WHERE email = ?', c.email);
      // Link personale (studente già seguito, creato da Carmine con il suo storico): l'iscrizione si aggancia a quella scheda.
      const pre = c.personale ? o.riga('SELECT * FROM aula_studenti WHERE invito = ?', c.personale) : null;
      if (pre && (!s || s.id === pre.id)) {
        o.sql.exec('UPDATE aula_studenti SET email = ?, google = COALESCE(google, ?) WHERE id = ?', c.email, c.google || c.email, pre.id);
        s = o.riga('SELECT * FROM aula_studenti WHERE id = ?', pre.id);
      } else if (pre && s) unisciStudenti(o, pre.id, s.id);
      if (s) {
        // L'email Google dei video, una volta salvata, resta quella (16/12/2026, Carmine): niente scambi di email fra colleghi.
        // La cambia solo Carmine dal pannello; lo studente deve creare un nuovo account.
        o.sql.exec('UPDATE aula_studenti SET nome = ?, cognome = ?, telefono = ?, fatturazione = ?, google = COALESCE(google, email), aggiornato = ? WHERE id = ?',
          c.nome, c.cognome, c.telefono, JSON.stringify(c.fatturazione), ora, s.id);
      } else {
        s = { id: nuovoId() };
        o.sql.exec(`INSERT INTO aula_studenti (id, nome, cognome, email, telefono, fatturazione, google, creato, aggiornato) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          s.id, c.nome, c.cognome, c.email, c.telefono, JSON.stringify(c.fatturazione), c.google || null, ora, ora);
      }
      const gia = o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', co.id, s.id);
      if (gia) {
        if (gia.stato !== 'attivo') o.sql.exec("UPDATE aula_iscrizioni SET stato = 'attivo', al = NULL WHERE corso = ? AND studente = ?", co.id, s.id);
      } else {
        // Gruppi (22/12/2026, Carmine): chi si iscrive vede tutte le lezioni già svolte, che risultano da pagare finché Carmine
        // non le segna saldate. Le lezioni si oscurano solo se lo decide lui («Oscura lezioni»): nel pannello compare l'avviso.
        const svolte = co.tipo === 'gruppo' ? o.righe('SELECT giorno FROM aula_lezioni WHERE corso = ? AND annullata = 0 AND giorno < ? ORDER BY giorno', co.id, oggi) : [];
        o.sql.exec(`INSERT INTO aula_iscrizioni (corso, studente, causale, dal, stato, creato, lezioni_prima, avviso) VALUES (?, ?, ?, ?, 'attivo', ?, ?, ?)`,
          co.id, s.id, 'AULA-' + codice(5), svolte.length ? svolte[0].giorno : oggi, ora, co.tipo === 'gruppo' ? svolte.length : null, svolte.length ? 1 : 0);
      }
      if (co.stato === 'chiuso') o.sql.exec("UPDATE aula_corsi SET stato = 'attivo', chiuso = NULL WHERE id = ?", co.id);
      return { ok: true, studente: s.id, corso: co.id };
    }
    case '/aula-studente-invito': { // scheda creata da Carmine, cercata con il link personale (solo i dati da proporre nel modulo)
      const s = o.riga('SELECT nome, cognome, telefono FROM aula_studenti WHERE invito = ?', c.invito || '-');
      return { studente: s ? { ...s, fatturazione: {} } : null };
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
        const tutte = o.righe('SELECT id, giorno, contenuto, video, pdf, storico, data_finta, ore FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno DESC', co.id);
        const spente = nascosteDi(co.id, s.id);
        // Lezioni dello storico (svolte prima dell'Aula): senza data vera si mostra «prima dell'Aula».
        const prima = (l) => (l.storico ? { prima: true, ...(l.data_finta ? { senzaData: true } : {}) } : {});
        const riga = (l) => ({ id: l.id, n: num.get(l.id), giorno: l.giorno, contenuto: l.contenuto || '', video: Boolean(l.video), pdf: l.pdf || '', ...(peso(l) > 1 ? { ore: peso(l) } : {}), ...prima(l) });
        const lez = tutte.filter((l) => (contata(isc, co, l.giorno) && !spente.has(l.id)) || sbloccate.has(l.id)).map((l) => ({ ...riga(l), ...(sbloccate.has(l.id) ? { sbloccata: true } : {}) }));
        const precedenti = co.tipo === 'gruppo' && isc.stato === 'attivo'
          // le lezioni dello storico senza video né PDF non hanno nulla da aprire: non si propongono
          ? tutte.filter((l) => l.giorno < isc.dal && !sbloccate.has(l.id) && (!l.storico || l.video || l.pdf))
            .map((l) => ({ id: l.id, n: num.get(l.id), giorno: l.giorno, contenuto: l.contenuto || '', ore: peso(l), ...prima(l), ...(richieste.has(l.id) ? { richiesta: true } : {}) })) : [];
        return { corso: { id: co.id, tipo: co.tipo, nome: co.nome, materia: co.materia, orari: co.orari, stato: co.stato, prezzo: co.prezzo, ogni: co.ogni, meet: Boolean(co.meet) },
          stato: isc.stato, dal: isc.dal, al: isc.al, causale: isc.causale, quadro, lezioni: lez,
          precedenti, prezzoArretrata: AULA.arretrata };
      }).filter(Boolean);
      const pagamenti = o.righe('SELECT id, corso, importo, data, fonte, testo, fattura_stato FROM aula_pagamenti WHERE studente = ? ORDER BY data DESC, creato DESC', s.id)
        .map((x) => ({ id: x.id, corso: x.corso, importo: x.importo, data: x.data, fattura_stato: x.fattura_stato,
          come: x.fonte === 'stripe' ? (x.testo === 'carta' ? 'carta' : 'bonifico') : x.fonte === 'manuale' || x.fonte === 'anticipo' ? 'registrato da Carmine'
            : x.fonte === 'storico' ? 'pagato prima dell’Aula' : 'bonifico' }));
      // Bonifici avviati con Stripe e non ancora arrivati: si mostrano con il link alle istruzioni.
      const attesa = o.righe("SELECT sessione, corso, importo, istruzioni, creato FROM aula_stripe WHERE studente = ? AND stato = 'attesa-bonifico' ORDER BY creato DESC", s.id);
      return { studente: { id: s.id, nome: s.nome, cognome: s.cognome, email: s.email, google: s.google || s.email, telefono: s.telefono, stripe: s.stripe || null,
        fatturazione: JSON.parse(s.fatturazione || '{}') }, iscrizioni: iscr, pagamenti, attesa };
    }
    case '/aula-gm-vista': { // account GM (17/12/2026, Carmine): appartiene a tutti i corsi e sceglie dall'Account quale guardare
      const conta = (sql, ...a) => o.riga(sql, ...a).n;
      const corsi = o.righe('SELECT id, tipo, nome, materia, orari, stato, prezzo, ogni, meet, creato FROM aula_corsi ORDER BY creato DESC').map((co) => ({
        id: co.id, tipo: co.tipo, nome: co.nome, materia: co.materia, stato: co.stato,
        iscritti: conta("SELECT COUNT(*) AS n FROM aula_iscrizioni WHERE corso = ? AND stato = 'attivo'", co.id),
        lezioni: totOre(o.righe('SELECT ore FROM aula_lezioni WHERE corso = ? AND annullata = 0', co.id)),
      }));
      // Corso scelto; altrimenti il gruppo attivo più recente (poi qualsiasi corso).
      const co = (c.corso && corso(c.corso)) || corso((corsi.find((x) => x.tipo === 'gruppo' && x.stato === 'attivo') || corsi[0] || {}).id || '-');
      if (!co) return { corsi, iscrizione: null };
      // Registro completo del corso, come lo vede un iscritto dal primo giorno: nessun saldo, nessun pagamento.
      const num = numeri(co.id);
      const lez = o.righe('SELECT id, giorno, contenuto, video, pdf, storico, data_finta, verifica, durata, ore FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno DESC', co.id)
        .map((l) => ({ id: l.id, n: num.get(l.id), giorno: l.giorno, contenuto: l.contenuto || '', video: Boolean(l.video), pdf: l.pdf || '', ...(peso(l) > 1 ? { ore: peso(l) } : {}),
          ...(l.storico ? { prima: true, ...(l.data_finta ? { senzaData: true } : {}) } : {}), verifica: l.verifica || null, durata: l.durata ?? null }));
      const quadro = { fatte: lez.length, pagato: 0, dovuto: 0, nonPagate: 0, lezioniNonPagate: 0, credito: 0, gialloDal: null, ritardo: 0, colore: 'verde', assenze: 0,
        arretrate: { n: 0, importo: 0, pagate: [], richieste: 0, daPagare: 0, oreAttesa: 0, prezzo: AULA.arretrata }, verso: co.tipo === 'gruppo' ? 0 : null, ogni: co.ogni, prezzo: co.prezzo, daPagare: 0 };
      const iscritti = o.righe(`SELECT s.nome, s.cognome FROM aula_iscrizioni i JOIN aula_studenti s ON s.id = i.studente
        WHERE i.corso = ? AND i.stato = 'attivo' ORDER BY s.cognome, s.nome`, co.id).map((s) => `${s.nome} ${s.cognome}`.trim());
      return { corsi, iscrizione: {
        vistaGm: true, iscritti,
        corso: { id: co.id, tipo: co.tipo, nome: co.nome, materia: co.materia, orari: co.orari, stato: co.stato, prezzo: co.prezzo, ogni: co.ogni, meet: Boolean(co.meet) },
        stato: 'attivo', dal: lez.length ? lez[lez.length - 1].giorno : oggi, al: null, causale: '', quadro, lezioni: lez, precedenti: [], prezzoArretrata: AULA.arretrata,
      } };
    }
    case '/aula-lezione-file': { // file di video e PDF di una lezione, per il visore del pannello (anche di una lezione annullata)
      const l = o.riga('SELECT video, pdf FROM aula_lezioni WHERE id = ?', c.lezione);
      return { ok: Boolean(l), video: l?.video || '', pdf: l?.pdf || '' };
    }
    case '/aula-gm-video': { // file del video di una lezione, per l'account GM (nessuna richiesta di accesso da registrare)
      const l = o.riga('SELECT video FROM aula_lezioni WHERE id = ? AND annullata = 0', c.lezione);
      return l?.video ? { ok: true, file: l.video } : { ok: false };
    }
    case '/aula-gm-meet': { // stanza di Meet del corso, per l'account GM: si entra senza registrare la lezione
      const co = corso(c.corso);
      return { ok: Boolean(co), meet: co?.meet || '' };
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
      const da = o.righe('SELECT id, ore FROM aula_lezioni WHERE corso = ? AND annullata = 0 AND giorno < ?', co.id, isc.dal).filter((l) => c.tutte || ids.has(l.id));
      for (const l of da) o.sql.exec('INSERT OR IGNORE INTO aula_sblocchi (corso, studente, lezione, importo, creato) VALUES (?, ?, ?, ?, ?)', co.id, isc.studente, l.id, AULA.arretrata * peso(l), ora);
      return { ok: true, sbloccate: da.length };
    }
    case '/aula-entra': { // prima entrata del giorno = lezione registrata
      const co = corso(c.corso);
      if (!co) return { ok: false, motivo: 'corso' };
      if (c.chi !== 'docente' && !o.riga("SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ? AND stato = 'attivo'", co.id, c.chi)) return { ok: false, motivo: 'iscrizione' };
      let l = o.riga('SELECT * FROM aula_lezioni WHERE corso = ? AND giorno = ?', co.id, oggi);
      // Gruppi: la lezione la conta solo l'entrata di Carmine; lo studente va su Meet e basta.
      if (!l && co.tipo === 'gruppo' && c.chi !== 'docente') return { ok: true, meet: co.meet };
      // Con Google Meet collegato la lezione nasce «in verifica»: conta solo con 30 minuti passati insieme (worker/aula-meet.mjs).
      const verifica = c.verifica && co.meet ? 'attesa' : null;
      if (!l) {
        l = { id: nuovoId() };
        o.sql.exec('INSERT INTO aula_lezioni (id, corso, giorno, inizio, verifica) VALUES (?, ?, ?, ?, ?)', l.id, co.id, oggi, ora, verifica);
      } else if (l.verifica === 'breve' && verifica && (co.tipo === 'individuale' || c.chi === 'docente')) {
        // incontro breve già chiuso come non contato: si rientra, la lezione torna in verifica (si somma tutto il giorno)
        o.sql.exec("UPDATE aula_lezioni SET annullata = 0, verifica = 'attesa', misurata = 0 WHERE id = ?", l.id);
      } else if (l.verifica === 'ok' && verifica && (co.tipo === 'individuale' || c.chi === 'docente')) {
        // si rientra nella stessa giornata: la durata si misura di nuovo su tutto il giorno (le ore possono salire)
        o.sql.exec('UPDATE aula_lezioni SET misurata = 0 WHERE id = ?', l.id);
      }
      o.sql.exec('INSERT OR IGNORE INTO aula_presenze (lezione, chi, ora) VALUES (?, ?, ?)', l.id, c.chi, ora);
      if (co.stato === 'chiuso') o.sql.exec("UPDATE aula_corsi SET stato = 'attivo', chiuso = NULL WHERE id = ?", co.id);
      return { ok: true, meet: co.meet };
    }
    case '/aula-lezione-annulla':
      o.sql.exec('UPDATE aula_lezioni SET annullata = ? WHERE id = ?', c.annullata ? 1 : 0, c.id);
      // una lezione breve ripristinata a mano conta come decisa da Carmine
      if (!c.annullata) o.sql.exec("UPDATE aula_lezioni SET verifica = 'manuale' WHERE id = ? AND verifica IN ('breve', 'attesa', 'ignota')", c.id);
      return { ok: true };
    case '/aula-da-verificare': // lezioni in attesa della durata da Google Meet, più quelle già contate di cui si misura ancora la durata (ore)
      return { lezioni: o.righe(`SELECT l.id, l.inizio, l.giorno, l.verifica, c.meet, c.nome FROM aula_lezioni l JOIN aula_corsi c ON c.id = l.corso
        WHERE l.annullata = 0 AND (l.verifica = 'attesa' OR (l.verifica = 'ok' AND COALESCE(l.misurata, 0) = 0 AND l.inizio > ?))
        ORDER BY l.inizio LIMIT 20`, new Date((Number(c.adesso) || Date.now()) - 14 * 3600e3).toISOString()) };
    case '/aula-lezione-verifica': { // esito della verifica: 'ok' contata, 'breve' annullata (non si paga), 'ignota' resta contata da controllare
      const l = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', c.id);
      if (!l) return { ok: false };
      if (Number.isFinite(c.durata)) {
        o.sql.exec('UPDATE aula_lezioni SET durata = ? WHERE id = ?', c.durata, l.id);
        // ore dalla durata, se Carmine non le ha scelte a mano
        // (con ore prenotate e non disdette la lezione vale almeno quelle)
        if (!l.ore_mano) o.sql.exec('UPDATE aula_lezioni SET ore = ? WHERE id = ?', Math.min(ORE_MAX, Math.max(oreDaMinuti(c.durata), Number(l.prenotate) || 0)), l.id);
      }
      if (c.fine) o.sql.exec('UPDATE aula_lezioni SET misurata = 1 WHERE id = ?', l.id);
      if (Number.isFinite(c.persone)) o.sql.exec('UPDATE aula_lezioni SET persone = ? WHERE id = ?', c.persone, l.id);
      // Ora prenotata e non disdetta (22/12/2026, Carmine: «si conta come fatta»): incontro breve o mai cominciato, la lezione resta contata.
      const esito = Number(l.prenotate) > 0 && (c.verifica === 'breve' || c.verifica === 'ignota') ? 'prenotata' : c.verifica;
      if (['ok', 'breve', 'ignota', 'manuale', 'prenotata'].includes(esito)) {
        o.sql.exec('UPDATE aula_lezioni SET verifica = ? WHERE id = ?', esito, l.id);
        if (esito === 'breve') o.sql.exec('UPDATE aula_lezioni SET annullata = 1 WHERE id = ?', l.id);
        if (esito === 'manuale') o.sql.exec('UPDATE aula_lezioni SET annullata = 0 WHERE id = ?', l.id);
      }
      return { ok: true };
    }
    case '/aula-lezione-aggiungi': {
      const co = corso(c.corso);
      if (!co || !/^\d{4}-\d{2}-\d{2}$/.test(c.giorno || '')) return { ok: false };
      const inizio = dallInizio(co);
      const gia = o.riga('SELECT id FROM aula_lezioni WHERE corso = ? AND giorno = ?', c.corso, c.giorno);
      if (gia) o.sql.exec('UPDATE aula_lezioni SET annullata = 0 WHERE id = ?', gia.id);
      else {
        const ore = Math.max(1, Math.min(ORE_MAX, Math.round(Number(c.ore) || 1)));
        o.sql.exec('INSERT INTO aula_lezioni (id, corso, giorno, inizio, manuale, ore, ore_mano, misurata) VALUES (?, ?, ?, ?, 1, ?, ?, 1)', nuovoId(), c.corso, c.giorno, ora, ore, Number(c.ore) > 0 ? 1 : 0);
      }
      arretraInizio(co, inizio);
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
        const co = corso(c.id);
        if (!co) return { ok: false };
        // la stanza di Meet si cancella con il corso, se nessun altro corso la usa
        const evento = co.meet_evento && !o.riga('SELECT 1 FROM aula_corsi WHERE meet = ? AND id <> ?', co.meet, co.id) ? co.meet_evento : null;
        quadro = { evento, fatture: fatture('corso = ?', c.id), lezioni: conta('SELECT COUNT(*) AS n FROM aula_lezioni WHERE corso = ?', c.id),
          iscritti: conta('SELECT COUNT(*) AS n FROM aula_iscrizioni WHERE corso = ?', c.id), pagamenti: conta('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE corso = ?', c.id) };
        esegui = () => {
          o.sql.exec('DELETE FROM aula_presenze WHERE lezione IN (SELECT id FROM aula_lezioni WHERE corso = ?)', c.id);
          o.sql.exec('UPDATE aula_pdf_attesa SET proposta = NULL WHERE proposta IN (SELECT id FROM aula_lezioni WHERE corso = ?)', c.id);
          for (const t of ['aula_sblocchi', 'aula_nascoste', 'aula_pagamenti', 'aula_iscrizioni', 'aula_lezioni']) o.sql.exec(`DELETE FROM ${t} WHERE corso = ?`, c.id);
          o.sql.exec('DELETE FROM aula_corsi WHERE id = ?', c.id);
        };
      } else if (c.tipo === 'iscrizione') { // lo studente esce dal corso come se non si fosse mai iscritto
        if (!o.riga('SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ?', c.corso, c.studente)) return { ok: false };
        quadro = { fatture: fatture('corso = ? AND studente = ?', c.corso, c.studente),
          pagamenti: conta('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE corso = ? AND studente = ?', c.corso, c.studente) };
        esegui = () => {
          o.sql.exec('DELETE FROM aula_presenze WHERE chi = ? AND lezione IN (SELECT id FROM aula_lezioni WHERE corso = ?)', c.studente, c.corso);
          for (const t of ['aula_sblocchi', 'aula_nascoste', 'aula_pagamenti', 'aula_iscrizioni']) o.sql.exec(`DELETE FROM ${t} WHERE corso = ? AND studente = ?`, c.corso, c.studente);
        };
      } else if (c.tipo === 'studente') {
        if (!studente(c.id)) return { ok: false };
        quadro = { fatture: fatture('studente = ?', c.id), corsi: conta('SELECT COUNT(*) AS n FROM aula_iscrizioni WHERE studente = ?', c.id),
          pagamenti: conta('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE studente = ?', c.id) };
        esegui = () => {
          o.sql.exec('DELETE FROM aula_presenze WHERE chi = ?', c.id);
          for (const t of ['aula_sblocchi', 'aula_nascoste', 'aula_pagamenti', 'aula_iscrizioni', 'aula_accessi', 'aula_solleciti']) o.sql.exec(`DELETE FROM ${t} WHERE studente = ?`, c.id);
          o.sql.exec('DELETE FROM aula_studenti WHERE id = ?', c.id);
        };
      } else if (c.tipo === 'lezione') {
        // Si cancella del tutto, senza lasciare righe annullate (17/12/2026, Carmine): lezioni dello storico, aggiunte a mano,
        // già annullate o dei giorni passati. La lezione di oggi registrata dall'entrata in aula si annulla soltanto
        // (cancellata, rientrando in aula si conterebbe di nuovo).
        const l = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', c.id);
        if (!l || (!l.annullata && !l.storico && !l.manuale && l.giorno >= oggi)) return { ok: false, motivo: 'non-annullata' };
        quadro = { fatture: fatture('lezione = ?', c.id), pagamenti: conta('SELECT COUNT(*) AS n FROM aula_pagamenti WHERE lezione = ?', c.id),
          iscritti: l.annullata ? 0 : o.righe('SELECT * FROM aula_iscrizioni WHERE corso = ?', l.corso).filter((i) => { const co = corso(l.corso); return co && co.tipo === 'gruppo' && contata(i, co, l.giorno); }).length };
        esegui = () => {
          o.sql.exec('DELETE FROM aula_pagamenti WHERE lezione = ?', c.id);
          o.sql.exec('DELETE FROM aula_presenze WHERE lezione = ?', c.id);
          o.sql.exec('DELETE FROM aula_sblocchi WHERE lezione = ?', c.id);
          o.sql.exec('DELETE FROM aula_nascoste WHERE lezione = ?', c.id);
          o.sql.exec('UPDATE aula_pdf_attesa SET proposta = NULL WHERE proposta = ?', c.id);
          o.sql.exec('DELETE FROM aula_lezioni WHERE id = ?', c.id);
        };
      } else return { ok: false };
      if (quadro.fatture) return { ok: false, motivo: 'fatture', ...quadro };
      if (c.prova) return { ok: true, prova: true, ...quadro };
      esegui();
      return { ok: true, ...quadro };
    }
    case '/aula-sollecito-segna': return segnaSollecito(o, c, ora); // sollecito di pagamento mandato dal pannello (worker/aula-solleciti.mjs)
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
    case '/aula-anticipo': { // ore pagate in anticipo, fuori dal sito (20/12/2026, Carmine: «mi paga 10 ore, 6 fatte e 4 da fare»)
      // `ore` = ore già pagate che restano da fare. È un pagamento senza lezione (fonte 'anticipo'): a ogni lezione nuova ne scala
      // una e la lezione risulta saldata da sola («col saldo»). Se ci sono lezioni non saldate, il pagamento copre prima quelle.
      const isc = o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', c.corso, c.studente), co = corso(c.corso);
      const ore = Math.round(Number(c.ore));
      if (!isc || !co || !(ore >= 0 && ore <= 200)) return { ok: false, errore: 'Numero di ore non valido.' };
      const prima = quadroIscrizione(isc, co).credito;
      let delta = tondo((ore - prima) * co.prezzo);
      const righe = o.righe("SELECT id, importo FROM aula_pagamenti WHERE corso = ? AND studente = ? AND fonte = 'anticipo' AND lezione IS NULL AND (fattura IS NULL OR fattura = '') ORDER BY creato DESC", co.id, isc.studente);
      if (delta > 0) {
        if (righe[0]) o.sql.exec('UPDATE aula_pagamenti SET importo = ? WHERE id = ?', tondo(righe[0].importo + delta), righe[0].id);
        else o.sql.exec(`INSERT INTO aula_pagamenti (id, studente, corso, importo, data, fonte, testo, fattura_stato, creato) VALUES (?, ?, ?, ?, ?, 'anticipo', 'ore pagate in anticipo', 'fuori-sito', ?)`,
          nuovoId(), isc.studente, co.id, delta, oggi, ora);
      } else if (delta < 0) {
        let togli = -delta;
        for (const r of righe) {
          if (togli <= 0.005) break;
          const t = Math.min(r.importo, togli);
          if (r.importo - t <= 0.005) o.sql.exec('DELETE FROM aula_pagamenti WHERE id = ?', r.id);
          else o.sql.exec('UPDATE aula_pagamenti SET importo = ? WHERE id = ?', tondo(r.importo - t), r.id);
          togli = tondo(togli - t);
        }
      }
      const dopo = quadroIscrizione(isc, co);
      // `resto`: ore di credito in più che vengono da altri pagamenti (carta, bonifici, «Pagato»), da togliere dall'elenco dei pagamenti
      return { ok: true, credito: dopo.credito, nonPagate: dopo.nonPagate, resto: Math.max(0, dopo.credito - ore) };
    }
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
    case '/aula-studente-google': // non più usata dallo studente (16/12/2026): resta per compatibilità, cambia solo un'email vuota
      o.sql.exec('UPDATE aula_studenti SET google = COALESCE(google, ?), aggiornato = ? WHERE id = ?', c.google, ora, c.id);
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
      if (!isc || !co || !((contata(isc, co, l.giorno) && !nascosteDi(co.id, isc.studente).has(l.id)) || quadroIscrizione(isc, co).arretrate.pagate.includes(l.id))) return { ok: false };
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
          WHERE l.annullata = 0 AND l.pdf IS NOT NULL AND l.pdf != '' AND (l.contenuto IS NULL OR l.contenuto = '') AND COALESCE(l.riassunto, 0) < 3 AND (l.giorno >= ? OR l.storico IS NOT NULL OR l.manuale = 1)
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
        // le lezioni dello storico valgono dal giorno in cui sono state inserite: un corso appena ripreso non si chiude subito
        const ult = o.riga(`SELECT MAX(CASE WHEN storico IS NOT NULL AND storico > giorno THEN storico ELSE giorno END) AS g
          FROM aula_lezioni WHERE corso = ? AND annullata = 0`, co.id).g || co.creato.slice(0, 10);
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
    // ----- storico dei ragazzi già seguiti prima dell'Aula (richiesta di Carmine del 16/12/2026) -----
    case '/aula-storico-lezioni': { // lezioni svolte prima dell'Aula, aggiunte al corso: date facoltative, argomenti facoltativi
      const co = corso(c.corso);
      const n = Math.round(Number(c.n));
      if (!co || !(n >= 1 && n <= 200)) return { ok: false, errore: 'Numero di lezioni non valido.' };
      const date = (Array.isArray(c.date) ? c.date : []).slice(0, n).map((d) => String(d || '').trim());
      const testi = (Array.isArray(c.contenuti) ? c.contenuti : []).slice(0, n).map((t) => String(t || '').slice(0, 200));
      const oreRiga = (Array.isArray(c.ore) ? c.ore : []).slice(0, n).map((x) => Math.max(1, Math.min(ORE_MAX, Math.round(Number(x) || 1))));
      const occupati = new Set(o.righe('SELECT giorno FROM aula_lezioni WHERE corso = ?', co.id).map((r) => r.giorno));
      for (const d of date) {
        if (!d) continue;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d >= oggi) return { ok: false, errore: `La data ${d} non va bene: serve un giorno passato.` };
        if (occupati.has(d)) return { ok: false, errore: `Il ${d} c'è già una lezione di questo corso.` };
        occupati.add(d);
      }
      // Senza data: giorni liberi all'indietro, dall'ultima riga verso la prima, così l'ordine delle righe resta quello
      // dei numeri; tutte prima della prima lezione già registrata nel corso (o prima di oggi).
      const scelti = Array(n).fill('');
      let limite = [...occupati].filter((g) => !date.includes(g)).sort()[0] || oggi;
      if (limite > oggi) limite = oggi;
      for (let k = n - 1; k >= 0; k--) {
        if (date[k]) { scelti[k] = date[k]; if (date[k] < limite) limite = date[k]; continue; }
        let g = limite;
        do { g = giornoRoma(Date.parse(g + 'T12:00:00Z') - 864e5); } while (occupati.has(g));
        occupati.add(g); scelti[k] = g; limite = g;
      }
      const nuove = [];
      const inizio = dallInizio(co);
      for (let k = 0; k < n; k++) {
        const vera = Boolean(date[k]);
        const giorno = scelti[k];
        const id = nuovoId();
        // inizio nel passato: così Drive e Meet non le confondono con le lezioni di oggi
        o.sql.exec(`INSERT INTO aula_lezioni (id, corso, giorno, inizio, manuale, contenuto, storico, data_finta, ore, ore_mano, misurata) VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?, 1, 1)`,
          id, co.id, giorno, giorno + 'T08:00:00.000Z', testi[k] || null, oggi, vera ? 0 : 1, oreRiga[k] || 1);
        nuove.push({ id, giorno });
      }
      arretraInizio(co, inizio);
      // Lezioni individuali: lo storico conta per lo studente del corso (il suo «dal» arretra fino alla prima lezione).
      if (co.tipo === 'individuale') {
        const primo = o.riga('SELECT MIN(giorno) AS g FROM aula_lezioni WHERE corso = ? AND annullata = 0', co.id).g;
        if (primo) o.sql.exec('UPDATE aula_iscrizioni SET dal = ? WHERE corso = ? AND dal > ?', primo, co.id, primo);
      }
      // Quanto è stata pagata ogni lezione (17/12/2026): vale per gli iscritti per cui la lezione conta.
      const pagate = Array.isArray(c.pagate) ? c.pagate : [];
      if (pagate.some((x) => Number(x) > 0)) {
        const iscr = o.righe('SELECT * FROM aula_iscrizioni WHERE corso = ?', co.id);
        nuove.forEach((l, k) => {
          if (!(Number(pagate[k]) > 0)) return;
          for (const i of iscr) if (contata(i, co, l.giorno)) archivioAula(o, '/aula-lezione-pagata', { lezione: l.id, studente: i.studente, importo: Number(pagate[k]), oggi });
        });
      }
      return { ok: true, lezioni: nuove };
    }
    case '/aula-lezione-pagata': { // pagamento di una lezione precisa: importo > 0 lo segna (o lo corregge), altrimenti lo toglie
      const l = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', c.lezione), co = l && corso(l.corso);
      const isc = co && o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', co.id, c.studente);
      if (!isc) return { ok: false, errore: 'Lezione o studente non trovati.' };
      const importo = Number(c.importo);
      if (c.importo != null && c.importo !== '' && !(importo >= 0 && importo <= 10000)) return { ok: false, errore: 'Importo non valido.' };
      if (o.riga("SELECT 1 FROM aula_pagamenti WHERE lezione = ? AND studente = ? AND fattura IS NOT NULL AND fattura <> ''", l.id, isc.studente))
        return { ok: false, errore: 'Il pagamento di questa lezione ha la fattura: si toglie da Fatture in Cloud.' };
      o.sql.exec('DELETE FROM aula_pagamenti WHERE lezione = ? AND studente = ?', l.id, isc.studente);
      if (importo > 0) {
        o.sql.exec(`INSERT INTO aula_pagamenti (id, studente, corso, importo, data, fonte, testo, fattura_stato, creato, lezione)
          VALUES (?, ?, ?, ?, ?, ?, ?, 'fuori-sito', ?, ?)`, nuovoId(), isc.studente, co.id, tondo(importo),
        l.storico && !l.data_finta ? l.giorno : oggi, l.storico ? 'storico' : 'manuale', testoPagLezione(l), ora, l.id);
      }
      return { ok: true };
    }
    case '/aula-lezione-visibile': { // interruttore «Visibile» di una lezione per uno studente (19/12/2026)
      const l = o.riga('SELECT * FROM aula_lezioni WHERE id = ? AND annullata = 0', c.lezione), co = l && corso(l.corso);
      const isc = co && o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', co.id, c.studente);
      if (!isc) return { ok: false, errore: 'Lezione o studente non trovati.' };
      if (c.visibile) {
        if (isc.stato === 'uscito' && isc.al && !(co.tipo === 'gruppo' ? l.giorno < isc.al : l.giorno <= isc.al)) return { ok: false, errore: 'La lezione viene dopo l’uscita dello studente.' };
        if (l.giorno < isc.dal) {
          // l'inizio arretra fino a questa lezione; quelle in mezzo restano spente
          for (const x of o.righe('SELECT id FROM aula_lezioni WHERE corso = ? AND annullata = 0 AND giorno >= ? AND giorno < ? AND id <> ?', co.id, l.giorno, isc.dal, l.id))
            o.sql.exec('INSERT OR IGNORE INTO aula_nascoste (corso, studente, lezione, creato) VALUES (?, ?, ?, ?)', co.id, isc.studente, x.id, ora);
          o.sql.exec('UPDATE aula_iscrizioni SET dal = ? WHERE corso = ? AND studente = ?', l.giorno, co.id, isc.studente);
          o.sql.exec('DELETE FROM aula_sblocchi WHERE corso = ? AND studente = ? AND lezione = ?', co.id, isc.studente, l.id);
        }
        o.sql.exec('DELETE FROM aula_nascoste WHERE corso = ? AND studente = ? AND lezione = ?', co.id, isc.studente, l.id);
        return { ok: true };
      }
      if (o.riga("SELECT 1 FROM aula_pagamenti WHERE lezione = ? AND studente = ? AND fattura IS NOT NULL AND fattura <> ''", l.id, isc.studente))
        return { ok: false, errore: 'Il pagamento di questa lezione ha la fattura: si toglie da Fatture in Cloud.' };
      // spenta: esce dal registro e dai conti, e il suo pagamento se ne va con lei (niente credito fantasma)
      o.sql.exec('DELETE FROM aula_pagamenti WHERE lezione = ? AND studente = ?', l.id, isc.studente);
      if (l.giorno >= isc.dal) o.sql.exec('INSERT OR IGNORE INTO aula_nascoste (corso, studente, lezione, creato) VALUES (?, ?, ?, ?)', co.id, isc.studente, l.id, ora);
      return { ok: true };
    }
    case '/aula-lezione-ore': { // ore della lezione scelte da Carmine (1-4); vuoto = di nuovo automatiche dalla durata di Meet
      const l = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', c.id);
      if (!l) return { ok: false, errore: 'Lezione non trovata.' };
      const n = Math.round(Number(c.ore));
      if (c.ore === null || c.ore === '' || c.ore === undefined) {
        o.sql.exec('UPDATE aula_lezioni SET ore_mano = 0, ore = ? WHERE id = ?', l.durata != null && !l.storico ? oreDaMinuti(l.durata) : 1, l.id);
        return { ok: true };
      }
      if (!(n >= 1 && n <= ORE_MAX)) return { ok: false, errore: `Le ore vanno da 1 a ${ORE_MAX}.` };
      o.sql.exec('UPDATE aula_lezioni SET ore = ?, ore_mano = 1 WHERE id = ?', n, l.id);
      return { ok: true };
    }
    case '/aula-lezione-data': { // data di una lezione inserita a mano (storico o «fatta fuori dall'aula»)
      const l = o.riga('SELECT * FROM aula_lezioni WHERE id = ?', c.id), co = l && corso(l.corso);
      if (!co) return { ok: false, errore: 'Lezione non trovata.' };
      if (!l.storico && !l.manuale) return { ok: false, errore: 'La data si cambia solo per le lezioni inserite a mano.' };
      const g = String(c.giorno || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(g) || g > oggi || (l.storico && g === oggi)) return { ok: false, errore: 'Serve un giorno passato.' };
      if (g === l.giorno && !l.data_finta) return { ok: true };
      if (o.riga('SELECT 1 FROM aula_lezioni WHERE corso = ? AND giorno = ? AND id <> ?', co.id, g, l.id)) return { ok: false, errore: 'Quel giorno c’è già una lezione di questo corso.' };
      const inizio = dallInizio(co);
      o.sql.exec('UPDATE aula_lezioni SET giorno = ?, data_finta = 0' + (l.storico ? ', inizio = ?' : '') + ' WHERE id = ?', g, ...(l.storico ? [g + 'T08:00:00.000Z'] : []), l.id);
      const nuova = { ...l, giorno: g, data_finta: 0 };
      for (const p of o.righe('SELECT id, fonte FROM aula_pagamenti WHERE lezione = ?', l.id))
        o.sql.exec('UPDATE aula_pagamenti SET testo = ?' + (p.fonte === 'storico' ? ', data = ?' : '') + ' WHERE id = ?', testoPagLezione(nuova), ...(p.fonte === 'storico' ? [g] : []), p.id);
      if (co.tipo === 'individuale') o.sql.exec('UPDATE aula_iscrizioni SET dal = ? WHERE corso = ? AND dal > ?', g, co.id, g);
      arretraInizio(co, inizio);
      return { ok: true };
    }
    case '/aula-studente-nuovo': { // studente già seguito, inserito da Carmine: niente account per ora, link personale per agganciarlo
      const co = corso(c.corso);
      if (!co) return { ok: false };
      let s = c.email ? o.riga('SELECT * FROM aula_studenti WHERE email = ?', c.email) : null;
      if (!s) {
        s = { id: nuovoId() };
        o.sql.exec(`INSERT INTO aula_studenti (id, nome, cognome, email, telefono, fatturazione, google, invito, creato, aggiornato) VALUES (?, ?, ?, ?, ?, '{}', ?, ?, ?, ?)`,
          s.id, c.nome, c.cognome, c.email || null, c.telefono || '', c.email || null, codice(10), ora, ora);
      } else if (!s.invito) o.sql.exec('UPDATE aula_studenti SET invito = ? WHERE id = ?', codice(10), s.id);
      if (!o.riga('SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ?', co.id, s.id)) {
        const primo = co.tipo === 'individuale' ? o.riga('SELECT MIN(giorno) AS g FROM aula_lezioni WHERE corso = ? AND annullata = 0', co.id).g : null;
        o.sql.exec(`INSERT INTO aula_iscrizioni (corso, studente, causale, dal, stato, creato) VALUES (?, ?, ?, ?, 'attivo', ?)`,
          co.id, s.id, 'AULA-' + codice(5), primo && primo < oggi ? primo : oggi, ora);
      }
      if (co.stato === 'chiuso') o.sql.exec("UPDATE aula_corsi SET stato = 'attivo', chiuso = NULL WHERE id = ?", co.id);
      return { ok: true, studente: s.id, invito: o.riga('SELECT invito FROM aula_studenti WHERE id = ?', s.id).invito, codice: co.invito };
    }
    case '/aula-studente-storico': { // da quale lezione conta lo studente (gruppi) e quante lezioni aveva già saldato prima dell'Aula
      const co = corso(c.corso), isc = co && o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', co.id, c.studente);
      if (!isc) return { ok: false };
      if (Number(c.dalLezione) >= 1) {
        const l = o.righe('SELECT id, giorno FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno', co.id)[Math.round(Number(c.dalLezione)) - 1];
        if (!l) return { ok: false, errore: 'Quella lezione non esiste nel corso.' };
        if (isc.al && l.giorno > isc.al) return { ok: false, errore: 'La lezione scelta viene dopo l’uscita dello studente.' };
        o.sql.exec('UPDATE aula_iscrizioni SET dal = ? WHERE corso = ? AND studente = ?', l.giorno, co.id, isc.studente);
        // le lezioni prima del nuovo inizio non contano più: i loro pagamenti se ne vanno con loro (niente credito fantasma)
        o.sql.exec(`DELETE FROM aula_pagamenti WHERE studente = ? AND corso = ? AND (fattura IS NULL OR fattura = '')
          AND lezione IN (SELECT id FROM aula_lezioni WHERE corso = ? AND giorno < ?)`, isc.studente, co.id, co.id, l.giorno);
        o.sql.exec('DELETE FROM aula_nascoste WHERE studente = ? AND corso = ? AND lezione IN (SELECT id FROM aula_lezioni WHERE corso = ? AND giorno < ?)', isc.studente, co.id, co.id, l.giorno);
      }
      if (c.saldate !== undefined && c.saldate !== null && c.saldate !== '') {
        // «le prime N lezioni sono saldate»: un pagamento per lezione, al prezzo del corso; niente fattura automatica
        const n = Math.round(Number(c.saldate));
        if (!(n >= 0 && n <= 500)) return { ok: false, errore: 'Numero di lezioni saldate non valido.' };
        const isc2 = o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', co.id, isc.studente);
        const spente = nascosteDi(co.id, isc.studente);
        const lez = o.righe('SELECT * FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno', co.id).filter((l) => contata(isc2, co, l.giorno) && !spente.has(l.id));
        o.sql.exec("DELETE FROM aula_pagamenti WHERE corso = ? AND studente = ? AND fonte = 'storico' AND (fattura IS NULL OR fattura = '')", co.id, isc.studente);
        lez.forEach((l, k) => { if (k < n) archivioAula(o, '/aula-lezione-pagata', { lezione: l.id, studente: isc.studente, importo: tondo(co.prezzo * peso(l)), oggi }); });
        if (n > lez.length) o.sql.exec(`INSERT INTO aula_pagamenti (id, studente, corso, importo, data, fonte, testo, fattura_stato, creato)
          VALUES (?, ?, ?, ?, ?, 'storico', ?, 'fuori-sito', ?)`, nuovoId(), isc.studente, co.id, tondo((n - lez.length) * co.prezzo), oggi,
          `${n - lez.length} ${n - lez.length === 1 ? 'lezione pagata' : 'lezioni pagate'} in anticipo prima dell'Aula`, ora);
      }
      // Pagamento lezione per lezione: [{ lezione, importo }] (importo vuoto o 0 = non pagata).
      for (const x of Array.isArray(c.pagate) ? c.pagate : []) {
        const r = archivioAula(o, '/aula-lezione-pagata', { lezione: x.lezione, studente: isc.studente, importo: Number(x.importo) > 0 ? Number(x.importo) : null, oggi });
        if (!r.ok) return r;
      }
      // I due interruttori di ogni lezione (19/12/2026): [{ lezione, visibile, importo }], importo > 0 = saldata.
      // L'inizio dello studente diventa la prima lezione visibile; le lezioni spente dopo l'inizio vanno in aula_nascoste.
      // Le lezioni non elencate restano come sono.
      if (Array.isArray(c.lezioni)) {
        o.sql.exec('UPDATE aula_iscrizioni SET avviso = 0 WHERE corso = ? AND studente = ?', co.id, isc.studente);
        const tutte = o.righe('SELECT id, giorno FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno', co.id);
        const n = new Map(tutte.map((l, k) => [l.id, k + 1]));
        const prima = nascosteDi(co.id, isc.studente);
        const vis = new Map(tutte.map((l) => [l.id, contata(isc, co, l.giorno) && !prima.has(l.id)]));
        const giornoDi = new Map(tutte.map((l) => [l.id, l.giorno]));
        const imp = new Map();
        for (const x of c.lezioni) {
          if (!vis.has(x.lezione)) continue;
          const g = giornoDi.get(x.lezione);
          if (x.visibile && isc.stato === 'uscito' && isc.al && !(co.tipo === 'gruppo' ? g < isc.al : g <= isc.al)) return { ok: false, errore: `La lezione ${n.get(x.lezione)} viene dopo l’uscita dello studente.` };
          vis.set(x.lezione, Boolean(x.visibile));
          imp.set(x.lezione, x.visibile && Number(x.importo) > 0 ? Number(x.importo) : null);
        }
        const fatturata = tutte.find((l) => !vis.get(l.id) && o.riga("SELECT 1 FROM aula_pagamenti WHERE lezione = ? AND studente = ? AND fattura IS NOT NULL AND fattura <> ''", l.id, isc.studente));
        if (fatturata) return { ok: false, errore: `Il pagamento della lezione ${n.get(fatturata.id)} ha la fattura: la lezione resta visibile.` };
        const visibili = tutte.filter((l) => vis.get(l.id));
        const dal = visibili.length ? visibili[0].giorno : oggi;
        o.sql.exec('UPDATE aula_iscrizioni SET dal = ? WHERE corso = ? AND studente = ?', dal, co.id, isc.studente);
        o.sql.exec('DELETE FROM aula_nascoste WHERE corso = ? AND studente = ?', co.id, isc.studente);
        for (const l of tutte) {
          if (vis.get(l.id)) { o.sql.exec('DELETE FROM aula_sblocchi WHERE corso = ? AND studente = ? AND lezione = ?', co.id, isc.studente, l.id); continue; }
          o.sql.exec('DELETE FROM aula_pagamenti WHERE lezione = ? AND studente = ?', l.id, isc.studente);
          if (l.giorno >= dal) o.sql.exec('INSERT OR IGNORE INTO aula_nascoste (corso, studente, lezione, creato) VALUES (?, ?, ?, ?)', co.id, isc.studente, l.id, ora);
        }
        for (const [id, importo] of imp) {
          if (!vis.get(id)) continue;
          const r = archivioAula(o, '/aula-lezione-pagata', { lezione: id, studente: isc.studente, importo, oggi });
          if (!r.ok) return r;
        }
      }
      return { ok: true };
    }
    case '/aula-oscura': { // gruppi: le prime N lezioni oscurate per uno studente entrato a corso iniziato (22/12/2026, Carmine)
      // N = 0: vede tutte le lezioni (quelle non saldate risultano da pagare). Le lezioni oscurate restano «Lezioni prima della tua
      // iscrizione»: lo studente le apre pagandole (AULA.arretrata per ogni ora) oppure continua da dove è. N segue i numeri delle lezioni
      // (una lezione di 2 ore ne ha due e non si divide).
      const co = corso(c.corso), isc = co && o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', co.id, c.studente);
      if (!isc || co.tipo !== 'gruppo') return { ok: false, errore: 'Studente o gruppo non trovati.' };
      const tutte = o.righe('SELECT id, giorno, ore FROM aula_lezioni WHERE corso = ? AND annullata = 0 ORDER BY giorno', co.id);
      const num = numeri(co.id), fino = Math.round(Number(c.n) || 0);
      if (!(fino >= 0 && fino <= totOre(tutte))) return { ok: false, errore: `Le lezioni del gruppo sono ${totOre(tutte)}.` };
      let n = 0, finoA = 0;
      while (finoA < fino) finoA += peso(tutte[n++]);
      if (finoA > fino) return { ok: false, errore: `La lezione ${num.get(tutte[n - 1].id)} è una sola: scrivi ${finoA - peso(tutte[n - 1])} oppure ${finoA}.` };
      let dal = isc.dal;
      if (n === 0) { if (tutte.length && tutte[0].giorno < dal) dal = tutte[0].giorno; }
      else if (n < tutte.length) dal = tutte[n].giorno;
      else { const dopo = giornoRoma(Date.parse(tutte[n - 1].giorno + 'T12:00:00Z') + 864e5); dal = dopo > oggi ? dopo : oggi; }
      if (isc.al && dal > isc.al) return { ok: false, errore: 'Lo studente ha lasciato il gruppo prima di quella lezione.' };
      // una lezione segnata saldata non si oscura: prima si toglie «Saldata»
      const saldate = tutte.filter((l) => l.giorno < dal && o.riga('SELECT 1 FROM aula_pagamenti WHERE lezione = ? AND studente = ?', l.id, isc.studente));
      if (saldate.length) return { ok: false, errore: `${saldate.length === 1 ? 'La lezione ' + num.get(saldate[0].id) + ' risulta saldata' : 'Le lezioni ' + saldate.map((l) => num.get(l.id)).join(', ') + ' risultano saldate'}: togli prima «Saldata» nella scheda dello studente.` };
      o.sql.exec('UPDATE aula_iscrizioni SET dal = ?, avviso = 0 WHERE corso = ? AND studente = ?', dal, co.id, isc.studente);
      for (const l of tutte) {
        if (l.giorno < dal) o.sql.exec('DELETE FROM aula_nascoste WHERE corso = ? AND studente = ? AND lezione = ?', co.id, isc.studente, l.id);
        else o.sql.exec('DELETE FROM aula_sblocchi WHERE corso = ? AND studente = ? AND lezione = ?', co.id, isc.studente, l.id);
      }
      return { ok: true, oscurate: totOre(tutte.filter((l) => l.giorno < dal)) };
    }
    case '/aula-quadro': { // tutto il pannello di Carmine
      const corsi = o.righe('SELECT * FROM aula_corsi ORDER BY stato, creato DESC');
      const studenti = new Map(o.righe('SELECT id, nome, cognome, email, telefono, google, fatturazione, invito, creato FROM aula_studenti').map((s) => [s.id, s]));
      // Studente con l'account del sito (stessa email): se manca, Carmine gli manda il link personale.
      const conAccount = (email) => { if (!email) return false; try { return Boolean(o.riga('SELECT 1 FROM utenti WHERE email = ?', email)); } catch { return true; } };
      const storicoPagato = (corsoId, stud) => o.riga("SELECT COUNT(*) AS n FROM aula_pagamenti WHERE corso = ? AND studente = ? AND fonte = 'storico' AND lezione IS NOT NULL", corsoId, stud).n;
      const righe = [];
      const elenco = corsi.map((co) => {
        const num = numeri(co.id);
        const lez = o.righe('SELECT id, giorno, inizio, annullata, manuale, contenuto, video, pdf, verifica, durata, storico, data_finta, ore, ore_mano FROM aula_lezioni WHERE corso = ? ORDER BY giorno DESC', co.id)
          .map((l) => ({ ...l, n: num.get(l.id) || null }));
        const oggiL = lez.find((l) => l.giorno === oggi) || null;
        const presOggi = oggiL ? o.righe('SELECT chi FROM aula_presenze WHERE lezione = ?', oggiL.id).map((r) => r.chi) : [];
        const iscritti = o.righe('SELECT * FROM aula_iscrizioni WHERE corso = ? ORDER BY creato', co.id).map((isc) => {
          const s = studenti.get(isc.studente) || {};
          const r = { corso: co.id, corsoNome: co.nome, tipo: co.tipo, prezzo: co.prezzo, ogni: co.ogni, studente: isc.studente, nome: s.nome, cognome: s.cognome, email: s.email,
            telefono: s.telefono, google: s.google || '', fatturazione: (() => { try { return JSON.parse(s.fatturazione || '{}'); } catch { return {}; } })(), causale: isc.causale, stato: isc.stato, dal: isc.dal, al: isc.al, presenteOggi: presOggi.includes(isc.studente),
            dalN: num.get(o.riga('SELECT id FROM aula_lezioni WHERE corso = ? AND annullata = 0 AND giorno >= ? ORDER BY giorno', co.id, isc.dal)?.id) || null,
            saldateStorico: storicoPagato(co.id, isc.studente), account: conAccount(s.email), invito: s.invito || null,
            // iscrizione a corso iniziato: giorno dell'iscrizione, lezioni già svolte in quel momento, avviso da decidere, lezioni oscurate
            iscritto: isc.creato ? giornoRoma(Date.parse(isc.creato)) : null, lezioniPrima: isc.lezioni_prima == null ? null : totOre(lez.filter((l) => !l.annullata).slice(-isc.lezioni_prima || lez.length)), avviso: Boolean(isc.avviso),
            // aula creata dallo studente con il link unico (23/12/2026): finché avviso è acceso compare in Oggi «Nuovi studenti dal link»
            dalLink: Boolean(co.dal_link), dalSito: Boolean(co.dal_sito), materia: co.materia || '', senzaMeet: !co.meet,
            oscurate: co.tipo === 'gruppo' ? totOre(lez.filter((l) => !l.annullata && l.giorno < isc.dal)) : 0, ...quadroIscrizione(isc, co) };
          righe.push(r);
          return r;
        });
        return { ...co, invito: co.invito, lezioniFatte: totOre(lez.filter((l) => !l.annullata)), ultima: lez.find((l) => !l.annullata)?.giorno || null,
          storico: lez.filter((l) => l.storico && !l.annullata).length,
          // le lezioni dello storico restano tutte visibili, anche oltre le ultime 60
          recenti: [...lez.slice(0, 60), ...lez.slice(60).filter((l) => l.storico)], oggi: oggiL ? { id: oggiL.id, annullata: oggiL.annullata, verifica: oggiL.verifica, durata: oggiL.durata, presenti: presOggi.length, docente: presOggi.includes('docente') } : null, iscritti };
      });
      const pagamenti = o.righe(`SELECT p.*, s.nome, s.cognome, c.nome AS corsoNome FROM aula_pagamenti p LEFT JOIN aula_studenti s ON s.id = p.studente
        LEFT JOIN aula_corsi c ON c.id = p.corso ORDER BY p.data DESC, p.creato DESC LIMIT 300`);
      const mesi = o.righe("SELECT substr(data, 1, 7) AS mese, SUM(importo) AS totale, COUNT(*) AS n FROM aula_pagamenti GROUP BY mese ORDER BY mese DESC LIMIT 24");
      const bonifici = o.righe("SELECT * FROM aula_bonifici WHERE stato = 'da-abbinare' ORDER BY creato DESC");
      // PDF da assegnare a mano e lezioni degli ultimi 10 giorni fra cui scegliere
      const pdfAttesa = o.righe("SELECT file, nome, creato, proposta, motivo FROM aula_pdf_attesa WHERE stato = 'attesa' ORDER BY creato DESC LIMIT 20");
      const lezioniRecenti = pdfAttesa.length ? o.righe(`SELECT l.id, l.giorno, l.inizio, l.pdf, c.nome FROM aula_lezioni l JOIN aula_corsi c ON c.id = l.corso
        WHERE l.annullata = 0 AND l.giorno >= ? ORDER BY l.inizio DESC LIMIT 60`, giornoRoma(Date.now() - 10 * 864e5)) : [];
      // Rubrica: tutti gli studenti, anche senza corsi in questo momento
      const rubrica = [...studenti.values()].map((s) => ({ id: s.id, nome: s.nome, cognome: s.cognome, email: s.email, telefono: s.telefono, creato: s.creato,
        invito: s.invito || null, account: conAccount(s.email) }));
      const meetErrore = o.riga("SELECT valore FROM aula_impostazioni WHERE chiave = 'meet_errore'")?.valore || null;
      return { oggi, corsi: elenco, righe, pagamenti, mesi, bonifici, pdfAttesa, lezioniRecenti, rubrica, meetErrore, invitoIndividuali: invitoIndividuali(true), solleciti: quadroSolleciti(o) };
    }
  }
  return archivioOrario(o, pathname, c);
}

// Due schede dello stesso studente (quella creata da Carmine con lo storico e quella del suo account): tutto passa alla seconda.
function unisciStudenti(o, da, a) {
  for (const isc of o.righe('SELECT * FROM aula_iscrizioni WHERE studente = ?', da)) {
    const gia = o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', isc.corso, a);
    if (gia) {
      if (isc.dal < gia.dal) o.sql.exec('UPDATE aula_iscrizioni SET dal = ? WHERE corso = ? AND studente = ?', isc.dal, isc.corso, a);
      o.sql.exec('DELETE FROM aula_iscrizioni WHERE corso = ? AND studente = ?', isc.corso, da);
    } else o.sql.exec('UPDATE aula_iscrizioni SET studente = ? WHERE corso = ? AND studente = ?', a, isc.corso, da);
  }
  for (const t of ['aula_pagamenti', 'aula_stripe', 'aula_solleciti']) o.sql.exec(`UPDATE ${t} SET studente = ? WHERE studente = ?`, a, da);
  o.sql.exec('UPDATE OR IGNORE aula_presenze SET chi = ? WHERE chi = ?', a, da);
  o.sql.exec('DELETE FROM aula_presenze WHERE chi = ?', da);
  for (const t of ['aula_sblocchi', 'aula_nascoste', 'aula_accessi']) { o.sql.exec(`UPDATE OR IGNORE ${t} SET studente = ? WHERE studente = ?`, a, da); o.sql.exec(`DELETE FROM ${t} WHERE studente = ?`, da); }
  const v = o.riga('SELECT invito, telefono FROM aula_studenti WHERE id = ?', da);
  o.sql.exec('UPDATE aula_studenti SET invito = COALESCE(invito, ?), telefono = COALESCE(NULLIF(telefono, \'\'), ?) WHERE id = ?', v?.invito || null, v?.telefono || '', a);
  o.sql.exec('DELETE FROM aula_studenti WHERE id = ?', da);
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

// ---------- Fatture in Cloud (codice comune in worker/fatture.mjs) ----------
const impostazione = impostazioneFic;
export async function emettiFattura(env, aDO, idPagamento) {
  const { pagamento: p, studente: s, corso: co } = await aDO(env, '/aula-pagamento', { id: idPagamento });
  if (!p || !s || !co) return { ok: false };
  if (p.fattura) return { ok: true, gia: true };
  if (env.AULA_FIC !== '1') { await aDO(env, '/aula-fattura', { id: p.id, stato: 'da-fare' }); return { ok: false, errore: 'Fatture automatiche spente (AULA_FIC)' }; }
  try {
    const f = { ...(s.fatturazione || {}) };
    f.nome = f.nome || s.nome; f.cognome = f.cognome || s.cognome;
    const persona = personaFic(f, { email: s.email, telefono: s.telefono || '' });
    const n = Math.round(p.importo / co.prezzo);
    const voce = `${co.tipo === 'gruppo' ? 'Lezioni del corso di gruppo' : 'Lezioni individuali'} di ${co.materia || co.nome}`
      + (Math.abs(n * co.prezzo - p.importo) < 0.01 && n > 0 ? ` (${n} ${n === 1 ? 'lezione' : 'lezioni'})` : '');
    const { doc, cliente, stato } = await creaFatturaFic(env, aDO, {
      persona, cliente: s.fic_cliente, data: p.data, importo: p.importo, voce, email: s.email,
      metodo: p.fonte === 'stripe' && p.testo === 'carta' ? 'carta' : 'bonifico',
    });
    await aDO(env, '/aula-fattura', { id: p.id, fattura: String(doc.id), stato: stato.replace('al cliente', 'allo studente'), cliente, studente: s.id });
    return { ok: true, stato };
  } catch (e) {
    const msg = String(e?.message || e).slice(0, 240);
    console.log('aula fattura', p.id, msg);
    await aDO(env, '/aula-fattura', { id: p.id, stato: 'errore: ' + msg });
    return { ok: false, errore: msg };
  }
}

// ---------- email ----------
async function emailStudente(env, a, oggetto, righe, tasto, lingua = 'it') {
  const messaggio = componiEmail({ lingua, subject: oggetto, categoria: lingua === 'fr' ? 'Classe virtuelle' : 'Aula', righe, pulsante: tasto });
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
    if (p === '/admin/aula') return new Response(paginaPannello(), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
    if (p.startsWith('/admin/aula/entra/')) {
      const r = await aDO(env, '/aula-entra', { corso: p.split('/').pop(), chi: 'docente', verifica: await meetCollegato(env, aDO).catch(() => false) });
      if (r.ok && r.meet) return Response.redirect(r.meet, 302);
      return pagina('<h1>Aula</h1><p>Lezione registrata, ma il corso non ha ancora il link di Google Meet. Aggiungilo dal pannello.</p><p><a class="tasto" href="/admin/aula">Torna al pannello</a></p>', 'Aula');
    }
    // Video di una lezione guardato dentro il pannello (22/12/2026): il file resta privato su Drive e passa da qui.
    if (p.startsWith('/admin/aula/video/') && (req.method === 'GET' || req.method === 'HEAD')) {
      const l = await aDO(env, '/aula-lezione-file', { lezione: p.split('/').pop() });
      const r = l.video ? await leggiVideoDrive(env, aDO, l.video, req.headers.get('range') || '').catch((e) => { console.log('aula video', String(e?.message || e)); return null; }) : null;
      return r || new Response('Video non disponibile', { status: 404, headers: { 'cache-control': 'no-store' } });
    }
    if (p === '/admin/aula/api/quadro') {
      const q = await aDO(env, '/aula-quadro', {});
      const k = await h.firmaToken(env, { scopo: 'aula-sms' });
      const drive = await statoDrive(env, aDO).catch((e) => { console.log('aula drive', String(e?.message || e)); return { collegato: false }; });
      const meet = { collegato: await meetCollegato(env, aDO).catch(() => false), errore: q.meetErrore || null };
      const orario = await quadroOrario(env, aDO).catch((e) => { console.log('aula orario', String(e?.message || e)); return null; });
      return json({ ...q, orario, drive, meet, iban, intestatario: AULA.intestatario, regole: AULA, sms: `${origine}/api/aula/sms?k=${encodeURIComponent(k)}`,
        linkIndividuali: `${origine}/aula/invito/${q.invitoIndividuali}`,
        fic: Boolean(env.FIC_TOKEN), ficAttive: env.AULA_FIC === '1', ficInvio: env.AULA_FIC_INVIO === '1' }, 200, { 'cache-control': 'no-store' });
    }
    if (!POST) return null;
    // PDF trascinato sopra una lezione: il corpo è il file, la lezione e il nome nell'indirizzo (18/12/2026)
    if (p === '/admin/aula/api/pdf-carica') {
      if (Number(req.headers.get('content-length')) > MAX_PDF_CARICA) return json({ errore: 'Il PDF supera i 60 MB.' }, 413);
      const dati = await req.arrayBuffer();
      const r = await caricaPdfLezione(env, aDO, { lezione: url.searchParams.get('lezione') || '', nome: url.searchParams.get('nome') || '', dati })
        .catch((e) => ({ errore: String(e?.message || e).slice(0, 200) }));
      return json(r, r.errore ? 400 : 200);
    }
    const c = await req.json().catch(() => ({}));
    const azione = p.slice('/admin/aula/api/'.length);
    if (azione.startsWith('orario-')) return json(await azioneOrario(env, aDO, azione, c, ctx));
    switch (azione) {
      case 'corso-nuovo': {
        const tipo = c.tipo === 'individuale' ? 'individuale' : 'gruppo';
        const nome = pulisci(c.nome, 80), materia = pulisci(c.materia, 80);
        if (nome.length < 2) return json({ errore: 'Scrivi il nome del corso.' }, 400);
        // Doppio clic su «Crea»: lo stesso corso creato meno di un minuto e mezzo fa si restituisce senza crearne un altro
        // (il 15/12/2026 tre clic avevano creato tre stanze di Meet per lo stesso corso).
        const recente = (await aDO(env, '/aula-corso-recente', { tipo, nome })).corso;
        if (recente) return json({ ok: true, corso: recente, invito: `${origine}/aula/invito/${recente.invito}`, meetCreato: Boolean(recente.meet), gia: true });
        const id = nuovoId();
        let meet = /^https:\/\/meet\.google\.com\/[a-z0-9-]+$/i.test(c.meet || '') ? c.meet : '', meetEvento = null;
        if (!meet) {
          const st = await stanzaMeet(env, aDO, nome, id).catch((e) => { console.log('aula meet', String(e?.message || e)); return null; });
          meet = st?.link || ''; meetEvento = st?.evento || null;
        }
        const r = await aDO(env, '/aula-crea-corso', { id, tipo, nome, materia, orari: pulisci(c.orari, 120), meet, meetEvento,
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
      case 'lezione-aggiungi': return json(await aDO(env, '/aula-lezione-aggiungi', { corso: String(c.corso || ''), giorno: String(c.giorno || ''), ore: Number(c.ore) || null }));
      case 'lezione-ore': {
        const r = await aDO(env, '/aula-lezione-ore', { id: String(c.id || ''), ore: c.ore === null || c.ore === '' ? null : Number(c.ore) });
        return json(r, r.ok ? 200 : 400);
      }
      case 'esci': return json(await aDO(env, '/aula-esci', { corso: String(c.corso || ''), studente: String(c.studente || ''), giorno: c.giorno }));
      case 'rientra': return json(await aDO(env, '/aula-rientra', { corso: String(c.corso || ''), studente: String(c.studente || '') }));
      case 'paga': {
        const importo = Number(String(c.importo).replace(',', '.'));
        if (!(importo > 0)) return json({ errore: 'Importo non valido.' }, 400);
        const r = await aDO(env, '/aula-paga', { corso: String(c.corso || ''), studente: String(c.studente || ''), importo, fonte: 'manuale',
          data: /^\d{4}-\d{2}-\d{2}$/.test(c.data || '') ? c.data : undefined });
        // Fattura automatica solo per i pagamenti fatti sul sito (Stripe): un pagamento segnato a mano non la fa partire.
        if (r.ok) await aDO(env, '/aula-fattura', { id: r.id, stato: 'fuori-sito' });
        if (r.ok && c.bonifico) await aDO(env, '/aula-bonifico-chiudi', { id: String(c.bonifico), stato: 'abbinato' });
        return json(r);
      }
      case 'anticipo': { // ore pagate in anticipo fuori dal sito: le prossime lezioni risultano saldate da sole
        const r = await aDO(env, '/aula-anticipo', { corso: String(c.corso || ''), studente: String(c.studente || ''), ore: Number(String(c.ore ?? '').replace(',', '.')) });
        return json(r, r.ok ? 200 : 400);
      }
      case 'sollecita': { // avviso a chi deve saldare: email dal sito, oppure la chat di WhatsApp aperta da Carmine da registrare
        const r = await azioneSollecito(env, aDO, c, origine);
        return json(r, r.errore ? 400 : 200);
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
        const r = await aDO(env, '/aula-elimina', { tipo, id: String(c.id || ''), corso: String(c.corso || ''), studente: String(c.studente || ''), prova: Boolean(c.prova) });
        // il corso eliminato si porta via anche la sua stanza fissa nel calendario
        if (r.ok && !c.prova && r.evento) await eliminaStanzaMeet(env, aDO, r.evento).catch((e) => console.log('aula stanza', String(e?.message || e)));
        return json(r);
      }
      case 'lezione-conta': return json(await aDO(env, '/aula-lezione-verifica', { id: String(c.id || ''), verifica: 'manuale' }));
      // Pagamento di una lezione precisa e data delle lezioni inserite a mano (17/12/2026)
      case 'lezione-pagata': {
        const v = c.importo == null || c.importo === '' ? null : Number(String(c.importo).replace(',', '.'));
        if (v !== null && !(v >= 0 && v <= 10000)) return json({ errore: 'Importo non valido.' }, 400);
        const r = await aDO(env, '/aula-lezione-pagata', { lezione: String(c.lezione || ''), studente: String(c.studente || ''), importo: v });
        return json(r, r.ok ? 200 : 400);
      }
      // Link unico dei nuovi studenti individuali (23/12/2026): link nuovo, «Va bene così» e «Rimuovi» dell'avviso in Oggi
      case 'link-nuovo': return json({ ok: true, link: `${origine}/aula/invito/${(await aDO(env, '/aula-invito-individuali', { nuovo: true })).codice}` });
      case 'link-visto': return json(await aDO(env, '/aula-link-visto', { corso: String(c.corso || ''), studente: String(c.studente || '') }));
      case 'link-rimuovi': {
        const r = await aDO(env, '/aula-link-rimuovi', { corso: String(c.corso || ''), studente: String(c.studente || ''), prova: Boolean(c.prova) });
        if (r.ok && !c.prova && r.evento) await eliminaStanzaMeet(env, aDO, r.evento).catch((e) => console.log('aula stanza', String(e?.message || e)));
        return json(r);
      }
      case 'oscura': { // prime N lezioni oscurate per uno studente del gruppo (0 = le vede tutte)
        const r = await aDO(env, '/aula-oscura', { corso: String(c.corso || ''), studente: String(c.studente || ''), n: Number(c.n) || 0 });
        return json(r, r.ok ? 200 : 400);
      }
      case 'lezione-visibile': { // interruttore «Visibile»: la lezione entra o esce dal registro e dai conti dello studente
        const r = await aDO(env, '/aula-lezione-visibile', { lezione: String(c.lezione || ''), studente: String(c.studente || ''), visibile: c.visibile === true });
        return json(r, r.ok ? 200 : 400);
      }
      case 'lezione-data': {
        const r = await aDO(env, '/aula-lezione-data', { id: String(c.id || ''), giorno: String(c.giorno || '') });
        return json(r, r.ok ? 200 : 400);
      }
      // ----- storico dei ragazzi già seguiti (16/12/2026) -----
      case 'storico-lezioni': {
        const n = Math.round(Number(c.n));
        if (!(n >= 1 && n <= 200)) return json({ errore: 'Scrivi quante lezioni (da 1 a 200).' }, 400);
        const date = (Array.isArray(c.date) ? c.date : []).map((d) => String(d || '').trim());
        const contenuti = (Array.isArray(c.contenuti) ? c.contenuti : []).map((t) => pulisci(String(t || ''), 200));
        const pagate = (Array.isArray(c.pagate) ? c.pagate : []).map((x) => (Number(x) > 0 && Number(x) <= 10000 ? Number(x) : null));
        const ore = (Array.isArray(c.ore) ? c.ore : []).map((x) => Math.max(1, Math.min(4, Math.round(Number(x) || 1))));
        const r = await aDO(env, '/aula-storico-lezioni', { corso: String(c.corso || ''), n, date, contenuti, pagate, ore });
        return json(r, r.ok ? 200 : 400);
      }
      case 'studente-nuovo': {
        const nome = pulisci(c.nome, 80), cognome = pulisci(c.cognome, 80), telefono = pulisci(c.telefono, 30);
        const indirizzo = c.email ? h.normalizza(String(c.email)) : '';
        if (nome.length < 2 || cognome.length < 2) return json({ errore: 'Scrivi nome e cognome.' }, 400);
        if (indirizzo && !h.emailValida(indirizzo)) return json({ errore: 'L’indirizzo email non è valido (puoi anche lasciarlo vuoto).' }, 400);
        const r = await aDO(env, '/aula-studente-nuovo', { corso: String(c.corso || ''), nome, cognome, telefono, email: indirizzo });
        if (!r.ok) return json({ errore: 'Corso non trovato.' }, 400);
        return json({ ...r, link: origine + '/aula/invito/' + r.codice + '?p=' + r.invito });
      }
      case 'studente-storico': {
        const pagate = (Array.isArray(c.pagate) ? c.pagate : []).slice(0, 500).map((x) => ({ lezione: String(x?.lezione || ''), importo: Number(x?.importo) > 0 ? Number(x.importo) : null }));
        const lezioni = Array.isArray(c.lezioni) ? c.lezioni.slice(0, 500).map((x) => ({ lezione: String(x?.lezione || ''), visibile: x?.visibile === true, importo: Number(x?.importo) > 0 && Number(x.importo) <= 10000 ? Number(x.importo) : null })) : undefined;
        const r = await aDO(env, '/aula-studente-storico', { corso: String(c.corso || ''), studente: String(c.studente || ''), dalLezione: c.dalLezione, saldate: c.saldate, pagate, lezioni });
        return json(r, r.ok ? 200 : 400);
      }
      case 'stanze': { // stanze fisse nel calendario, con il corso che le usa (o nessuno)
        const st = await stanzeMeet(env, aDO).catch((e) => ({ errore: String(e?.message || e).slice(0, 200) }));
        if (st.errore) return json({ errore: 'Il calendario non risponde: ' + st.errore }, 502);
        const out = [];
        for (const x of st) out.push({ ...x, corsi: x.link ? (await aDO(env, '/aula-meet-usato', { meet: x.link })).corsi : [] });
        return json({ ok: true, stanze: out });
      }
      case 'stanza-elimina': {
        const st = (await stanzeMeet(env, aDO).catch(() => [])).find((x) => x.id === String(c.id || ''));
        if (!st) return json({ errore: 'Stanza non trovata nel calendario.' }, 404);
        if (st.link && (await aDO(env, '/aula-meet-usato', { meet: st.link })).corsi.length) return json({ errore: 'Questa stanza è usata da un corso: si elimina insieme al corso, oppure si cambia prima il link del corso.' }, 409);
        return json(await eliminaStanzaMeet(env, aDO, st.id).catch((e) => ({ errore: String(e?.message || e).slice(0, 200) })));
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
    // Scelta di Carmine (16/12/2026): gli SMS non dicono chi paga e arrivano anche i bonifici di chi non è
    // nell'Aula, quindi nessun abbinamento automatico. Il bonifico resta in «Bonifici da abbinare» e decide lui.
    await aDO(env, '/aula-bonifico', { testo: testo.slice(0, 600), importo: letto.importo, data: letto.data });
    return json({ ok: true, abbinato: false });
  }

  // ===== studenti: dentro il sito, con l'account del sito =====
  // I vecchi indirizzi dell'Aula separata portano alle pagine del sito.
  // ?p= è il link personale dello studente già seguito (storico inserito da Carmine): si porta dietro fino all'iscrizione.
  if (p.startsWith('/aula/invito/')) {
    const pers = (url.searchParams.get('p') || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 20);
    return Response.redirect(`${origine}/corso-dal-vivo/iscrizione?i=${encodeURIComponent(p.split('/').pop())}${pers ? '&p=' + pers : ''}`, 302);
  }
  if (p === '/aula' || p === '/aula/' || p === '/aula/esci' || p.startsWith('/aula/link/')) return Response.redirect(`${origine}/account#corso-dal-vivo`, 302);

  if (p === '/api/aula/invito') { // pagina /corso-dal-vivo/iscrizione: il corso dell'invito e i dati già noti
    const { corso, individuali } = await aDO(env, '/aula-invito', { codice: url.searchParams.get('i') || '' });
    if (!corso && !individuali) return json({ errore: 'invito' }, 404, privato);
    const { io, id } = await studenteCollegato();
    const d = id ? await aDO(env, '/aula-studente', { id }) : null;
    // Link unico dei nuovi studenti individuali (23/12/2026): non c'è ancora un corso, l'aula nasce all'iscrizione.
    // Il prezzo non si mostra: è quello concordato con Carmine (40 € di partenza, lo corregge lui dal pannello).
    // Dalla pagina /prenota invece si mostra: chi arriva dal sito non ha ancora concordato nulla.
    if (individuali) {
      const gia = io ? await aDO(env, '/aula-individuale-di', { email: io.email }) : { corso: null, attivo: false };
      const st = d?.studente;
      return json({
        corso: { id: gia.attivo ? gia.corso : '', tipo: 'individuale', nuovo: true, nome: 'Lezioni individuali', materia: '', orari: '',
          ...(url.searchParams.get('i') === CODICE_SITO ? { prezzo: AULA.individuale.prezzo } : {}) },
        account: io ? { nome: io.nome || '', email: io.email } : null,
        studente: st ? { nome: st.nome, cognome: st.cognome, telefono: st.telefono, google: st.google, fatturazione: st.fatturazione || {} } : null,
        iscritto: Boolean(gia.attivo), daCompletare: !st?.fatturazione?.cf,
      }, 200, privato);
    }
    // Link personale (storico inserito da Carmine): nome e telefono già noti si propongono nel modulo.
    const pers = (url.searchParams.get('p') || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 20);
    const pre = !d?.studente && pers ? (await aDO(env, '/aula-studente-invito', { invito: pers })).studente : null;
    const st = d?.studente || pre;
    return json({
      corso: { id: corso.id, tipo: corso.tipo, nome: corso.nome, materia: corso.materia, orari: corso.orari, prezzo: corso.prezzo, ogni: corso.ogni },
      account: io ? { nome: io.nome || '', email: io.email } : null,
      studente: st ? { nome: st.nome, cognome: st.cognome, telefono: st.telefono, google: d?.studente ? st.google : '', fatturazione: st.fatturazione || {} } : null,
      iscritto: Boolean(d?.iscrizioni?.some((i) => i.corso.id === corso.id && i.stato === 'attivo')),
      // iscritto da Carmine senza i dati per la fattura: il modulo si mostra lo stesso, per completarli
      daCompletare: !d?.studente?.fatturazione?.cf,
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
    const personale = String(c.personale || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 20);
    // Link unico dei nuovi studenti individuali (23/12/2026): lo studente crea da solo la sua aula (nome e cognome come nome,
    // materia scritta da lui, prezzo standard, stanza di Meet fissa). Chi ha già un'aula individuale rientra in quella.
    if ((await aDO(env, '/aula-invito', { codice: String(c.codice || '') })).individuali) {
      const materia = pulisci(c.materia, 80);
      const gia = await aDO(env, '/aula-individuale-di', { email });
      if (!gia.corso && materia.length < 2) return json({ errore: 'Scrivi la materia che devi preparare.' }, 400);
      const r = await aDO(env, '/aula-iscrivi-link', { codice: String(c.codice || ''), email, nome, cognome, telefono, google, fatturazione: f.dati, materia });
      if (!r.ok) return json({ errore: r.motivo === 'limite' ? 'Oggi le registrazioni sono al completo. Scrivi a Carmine su WhatsApp.' : 'Il link non è più valido. Chiedi a Carmine un link nuovo.' }, 400);
      if (r.nuovo) {
        const st = await stanzaMeet(env, aDO, r.nome, r.corso).catch((e) => { console.log('aula meet', String(e?.message || e)); return null; });
        if (st?.link) await aDO(env, '/aula-corso-meet', { id: r.corso, meet: st.link, meetEvento: st.evento || null });
        if (c.lingua === 'fr') ctx.waitUntil(emailStudente(env, email, 'Ton inscription aux cours particuliers', [
          `Bonjour ${nome},`, 'Ton inscription est confirmée. Tu peux réserver un créneau et rejoindre le cours depuis ton compte. Après chaque séance, tu y trouveras la vidéo, le PDF et le solde à régler.',
        ], ['Accéder à mon compte', `${origine}/fr/account#prenota-lezione`], 'fr'));
        else ctx.waitUntil(emailStudente(env, email, 'La tua registrazione alle lezioni individuali', [
          `Ciao ${nome},`, 'la tua registrazione è fatta. Dal tuo Account prenoti l’ora della lezione ed entri in lezione; dopo ogni lezione trovi lì il video, il PDF e il saldo.',
        ], ['Apri il tuo Account', `${origine}/account#prenota-lezione`]));
      }
      return json({ ok: true, corso: r.corso, dove: r.nuovo || c.codice === CODICE_SITO ? '/account#prenota-lezione' : '' }, 200, privato);
    }
    const r = await aDO(env, '/aula-iscrivi', { codice: String(c.codice || ''), email, nome, cognome, telefono, google, fatturazione: f.dati, personale });
    if (!r.ok) return json({ errore: 'Invito non valido.' }, 400);
    if (c.lingua === 'fr') ctx.waitUntil(emailStudente(env, email, 'Ton inscription au cours en direct', [
      `Bonjour ${nome},`, 'Ton inscription est confirmée. Sur la page du cours, tu peux rejoindre une séance, retrouver les vidéos et les PDF des séances précédentes, consulter ton solde et payer par carte.',
      'Tu peux aussi ouvrir cette page depuis la rubrique « Ton cours en direct » de ton compte.',
    ], ['Accéder à mon cours', `${origine}/fr/corso-dal-vivo?c=${r.corso}`], 'fr'));
    else ctx.waitUntil(emailStudente(env, email, 'La tua iscrizione al corso dal vivo', [
      `Ciao ${nome},`, 'la tua iscrizione è registrata. Nella pagina del corso trovi il tasto per entrare in lezione, le lezioni svolte con video e PDF, il saldo e il tasto per pagare con la carta.',
      'La pagina si apre anche dal tuo Account, nel riquadro «Il tuo corso dal vivo».',
    ], ['Apri il tuo corso', `${origine}/corso-dal-vivo?c=${r.corso}`]));
    return json({ ok: true, corso: r.corso }, 200, privato);
  }
  if (p === '/api/aula/orario' || p.startsWith('/api/aula/orario/')) { // ore prenotabili dallo studente individuale
    const { io, id } = await studenteCollegato();
    return apiOrarioStudente(req, env, ctx, p, { aDO, json, io, id, privato });
  }
  if (p === '/api/aula/io') { // riquadro dell'Account e pagina del corso
    const { io, id } = await studenteCollegato();
    if (!io) return json({ errore: 'accesso' }, 401, privato);
    // Account GM (17/12/2026, Carmine): fa parte di tutti i corsi e sceglie dall'Account quale controllare (PDF, video, registro).
    // Solo con ?gm=: il richiamo nell'indice e le altre chiamate restano quelle di un account qualsiasi.
    if (io.gm && url.searchParams.has('gm')) {
      const v = await aDO(env, '/aula-gm-vista', { corso: url.searchParams.get('gm') || '' });
      const iscrizioni = v.iscrizione ? [v.iscrizione] : [];
      for (const i of iscrizioni) for (const l of i.lezioni) l.pdf = l.pdf ? linkDrive(l.pdf) : '';
      return json({ gm: { corsi: v.corsi, scelto: v.iscrizione?.corso.id || null }, iscrizioni, pagamenti: [], attesa: [],
        studente: { google: io.email }, pagaOnline: false, whatsapp: AULA.whatsapp }, 200, privato);
    }
    if (!id) return json({ iscrizioni: [], pagamenti: [] }, 200, privato);
    // Ritorno da Stripe: l'esito si controlla subito, senza aspettare l'avviso del webhook.
    const sessione = url.searchParams.get('sessione');
    if (sessione && /^cs_[A-Za-z0-9_]+$/.test(sessione))
      await riconciliaAula(env, { aDO, emettiFattura }, { studente: id, sessione }).catch((e) => console.log('aula stripe ritorno', String(e?.message || e)));
    const d = await aDO(env, '/aula-studente', { id });
    // Il PDF ha il link aperto; il video passa da /aula/video/<lezione>, che registra la richiesta di accesso.
    for (const i of d.iscrizioni || []) for (const l of i.lezioni) l.pdf = l.pdf ? linkDrive(l.pdf) : '';
    return json({ ...d, studente: d.studente && { ...d.studente, stripe: undefined }, pagaOnline: Boolean(env.STRIPE_SECRET_KEY), bonificoStripe: env.AULA_BONIFICO_STRIPE === '1',
      fatturaAutomatica: env.AULA_FIC === '1' && env.AULA_FIC_INVIO === '1', whatsapp: AULA.whatsapp }, 200, privato);
  }
  if (p.startsWith('/aula/entra/')) {
    const { io, id } = await studenteCollegato();
    // Account GM: entra nella stanza come osservatore, senza registrare la lezione (la conta «Apri l'aula» dal pannello).
    if (io?.gm && url.searchParams.has('gm')) {
      const r = await aDO(env, '/aula-gm-meet', { corso: p.split('/').pop() });
      if (r.meet) return Response.redirect(r.meet, 302);
      return pagina('<h1>Lezione</h1><p>Questo corso non ha ancora la stanza di Meet.</p><p><a class="tasto" href="/account#corso-dal-vivo">Torna al tuo account</a></p>', 'Corso dal vivo');
    }
    if (!id) return Response.redirect(`${origine}/accedi?dopo=${encodeURIComponent('/account#corso-dal-vivo')}`, 302);
    const r = await aDO(env, '/aula-entra', { corso: p.split('/').pop(), chi: id, verifica: await meetCollegato(env, aDO).catch(() => false) });
    if (r.ok && r.meet) return Response.redirect(r.meet, 302);
    return pagina(`<h1>Lezione</h1><p>${r.ok ? 'Il link della lezione non è ancora pronto: scrivi a Carmine su WhatsApp.' : 'Non risulti iscritto a questo corso.'}</p><p><a class="tasto" href="/account#corso-dal-vivo">Torna al tuo account</a></p>`, 'Corso dal vivo');
  }
  if (p.startsWith('/aula/video/')) {
    const { io, id } = await studenteCollegato();
    if (io?.gm && url.searchParams.has('gm')) { // account GM: il video si apre direttamente su Drive
      const r = await aDO(env, '/aula-gm-video', { lezione: p.split('/').pop() });
      if (r.ok) return Response.redirect(linkDrive(r.file), 302);
      return pagina('<h1>Video</h1><p>Il video di questa lezione non c’è ancora.</p><p><a class="tasto" href="/account#corso-dal-vivo">Torna al tuo account</a></p>', 'Corso dal vivo');
    }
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
  if (p === '/api/aula/google' && POST) // l'email Google dei video non si cambia più (16/12/2026, Carmine)
    return json({ errore: 'L’email per i video non si può cambiare. Per usarne un’altra serve un nuovo account.' }, 403, privato);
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
      const r = await apriPagamento(env, { aDO, origine }, { studente: d.studente, iscrizione: isc, lezioni: c.lezioni, conArretrate: c.arretrate === true, email: io.email, lingua: c.lingua });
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

// Pannello di Carmine: worker/aula-pannello.mjs (versione «misto A + B» del 16/12/2026).

