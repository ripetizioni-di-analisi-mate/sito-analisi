import { componiEmail, inviaEmailResend } from './email.mjs';
import { preparaStoricoEmail, registraInviiEmail } from './storico-email.mjs';
import { archivioPromozioni, codicePromozione, contaPromozioniOggi, creaTabellePromozioni, pulisciPromozioni } from './promozioni-email.mjs';
import { esempioOfferta24h, TIPO_OFFERTA_24H } from './offerta-nuovi-iscritti.mjs';
import { rispostaTimer } from './timer-email.mjs';
import { archivioEmail, creaTabelleEmail, eseguiEmailAutomatiche, esempioEmail, FLUSSI_EMAIL, inviaConfermaOfferte, paginaPreferenzeEmail } from './email-automatiche.mjs';
// Worker del sito: serve le pagine statiche e aggiunge account e accessi a pagamento.
//  - account studenti (email e password), sessione in un cookie firmato;
//  - oscuramento lato server (teoria in anteprima, schede oltre la 3ª, soluzioni, PDF);
//  - dashboard riservata /admin (iscritti, pagamenti, visite, attivazioni manuali);
//  - webhook Paddle: l'acquisto sblocca la materia nell'account dell'acquirente.
// Le materie a pagamento sono quelle di src/data/prezzi.json.
import { CODICI_LINGUA, prefissoLingua } from '../src/data/codici-lingua.mjs';
import { leggiVetrina } from './vetrine.mjs';
import { alternativaStudio } from './risorse-studio.mjs';
import { versoLaLinguaGiusta } from './lingua.mjs';
import { versoCatalogoStudio } from './catalogo-studio.mjs';
import { CATALOGO_USA_PUBBLICO } from '../src/data/cataloghi-studio.mjs';
import { highSchoolTimedTopics, FREE_PRACTICE_EXERCISE, FREE_TIMED_QUESTION } from '../src/data/stem-usa/high-school/index.mjs';
import { courseUrl, hasUsStudyPages, universityTimedTopics, usStudyPreviewPage } from '../src/data/stem-usa/catalog.mjs';
import { normalizedStudyPath, usaCoursePath, usaProduct, usaProducts } from '../src/data/stem-usa/pricing.ts';
import { motoreVerificato, paginaPerMotore, MOTORI_IA } from './motori.mjs';
import { eseguiIndexNow } from './indexnow.mjs';
import { stemmaSVG, rangoDi, gradoDi, nomeRango, stileRango, RANGHI } from './stemmi.mjs';
import { gestisciTolcI } from './tolc-i.mjs';
import { TOLC, demoTolc } from '../src/data/tolc.mjs';
import { accessoBocconi, gestisciBocconi } from './bocconi.mjs';
import { BOCCONI } from '../src/data/bocconi.mjs';
import { anteprimaAnalisi3 } from '../src/data/analisi3.mjs';
import { anteprimaFinanziaria } from '../src/data/finanziaria.mjs';
import { anteprimaStatistica } from '../src/data/statistica.mjs';
import PREZZI from '../src/data/prezzi.json';
import { schedeLibere } from '../src/data/schede-libere.mjs';
import { eventoTutorial } from '../src/data/tutorial-conteggi.mjs';
import { conAccount, SEZIONI_FORMULARIO_LIBERE } from '../src/data/con-account.mjs';
import { paginaAdmin } from './admin.mjs';
import { creaColonneSospensione, sospendiAccount, messaggioSospeso, pulisciMotivo } from './sospensione.mjs';
import { creaTabelleFermi, datiFermi, improntaGiornaliera, registraFermo } from './fermi-iscrizione.mjs';
import { ROBOT, fonteIngresso, fonteStorica, cookieAttribuzione, fonteIscrizione, riepilogoFonti, cookieCampagna, campagnaIscrizione, riepilogoCampagne } from './provenienza.mjs';
import { speseMeta } from './meta-ads.mjs';
import { PERIODI_DASHBOARD, giorniQuery } from './periodi.mjs';
import { MATERIE } from '../src/data/materie.ts';
import { creaTabellePdfPost, archivioPdfPost, statoPdfPost, collegaInstagram, verificaPost, lasciapassare, lasciapassareValido, provaInstagram, postEsiste } from './pdf-post.mjs';
import { guidatoFr, titoliFr } from './studio-guidato-fr.mjs';
import { guidatoDe, titoliDe } from './studio-guidato-de.mjs';
import { titoliEn } from './studio-guidato-en.mjs';
import { guidatoEs, titoliEs } from './studio-guidato-es.mjs';
import { capitoli, abilitaDi, materieGuidate, materieDelleBasi, creaStato, prossima, registra, esito as esitoGuidato, progresso as progressoGuidato, creaTabelleStudioGuidato, archivioStudioGuidato, domandaPubblica, rimandiDomanda } from './studio-guidato.mjs';
import { raccontaInStreaming, capisciBlocco, creaTabelleIA, archivioIA } from './studio-guidato-ia.mjs';
import { VIDEOCORSI, chiaveVideo } from '../src/data/videocorsi.ts';
import { rispondiAssistente } from './assistente.mjs';
import { eseguiBanco, paginaProve, provaSubito } from './pi-prove.mjs';
import { spazioHome } from './spazio.mjs';
import { creaTabelleLivelli, battito, risposta, riepilogo, percorso, statoDi } from './livelli.mjs';
import { livelloDa, PUNTI, DOMANDE_SESSIONE, RIPASSO, RIPASSO_OGGI } from '../src/data/livelli.ts';
import { nomeDallEmail } from './nomi.mjs';
import { confronta, confrontaMulti } from './valuta.mjs';
import { esercizioRisolto, quizSbagliato, ripassoOggi, registraVista, progressi, abilita, salvaEsame } from './livelli.mjs';
import { inviaCodaPromemoria, provaPromemoria, inviaATutti, statoPromemoria, PAGINA_DISATTIVATO } from './promemoria.mjs';
import { creaTabellePrenotazioni, archivioPrenotazioni, gestisciPrenotazioni, avvisiLezioni } from './prenotazioni.mjs';
import { creaTabelleGruppi, archivioGruppi, archivioFileGruppi, gestisciGruppi } from './gruppi.mjs';
import { creaTabelleAula, archivioAula, gestisciAula, manutenzioneAula, webhookAula } from './aula.mjs';
import { sincronizzaAula } from './aula-drive.mjs';
import { verificaLezioniMeet } from './aula-meet.mjs';
import { creaTabelleInviti, archivioInviti, gestisciInviti, registraInvitato, dopoAcquistoMateria, scontoInvito } from './inviti.mjs';
import { creaTabelleBenvenuto, archivioBenvenuto, gestisciBenvenuto, scontoBenvenuto } from './benvenuto.mjs';
import { creaTabelleCodiciPromo, archivioCodiciPromo, gestisciCodiciPromo } from './codici-promo.mjs';
import { creaTabelleRegali, archivioRegali, gestisciRegali } from './regali.mjs';
import { creaTabelleDemo, archivioDemo, demoDi, datiDemo, materieProprie, attributiDemo } from './demo.mjs';
import { creaTabelleEntrateEsterne, archivioEntrateEsterne, datiEntrateEsterne, gestisciEntrateEsterne, riceviEmailOrdini } from './entrate-esterne.mjs';
import { creaTabelleRisposte, archivioRisposte, gestisciRisposte, perLeRisposte, riceviRisposta } from './saluto-iscritti.mjs';
import { creaTabelleRecensioni, archivioRecensioni, gestisciRecensioni } from './recensioni.mjs';
import { creaTabelleInnovazione, archivioInnovazione, gestisciInnovazione, sincronizzaInnovazione, confronto, cicloInnovazione } from './innovazione.mjs';
import { gestisciProvaSemrush } from './prova-semrush.mjs';
import { creaTabellePacchetti, archivioPacchetti, completaPacchetto } from './pacchetti.mjs';
import { creaTabelleStripeDigitale, archivioStripeDigitale, gestisciAcquisti, eventoDigitale, recuperaOrdiniDigitali } from './stripe-digitale.mjs';
import { creaTabellePostvendita, archivioPostvendita, gestisciPostvendita, webhookPostvendita, sincronizzaPostvendita } from './stripe-postvendita.mjs';
import { creaTabelleSfide, archivioSfide, datiLegheAdmin, gestisciSfide, sha } from './sfide.mjs';
import { programmaAvvisiLega, inviaAvvisoLega, paginaAvvisiDisattivati } from './avvisi-lega.mjs';
import { creaTabelleCompatibilita, archivioCompatibilita, gestisciCompatibilita, paginaCompito } from './compatibilita.mjs';
import { MAX_DISPOSITIVI, nuovoIdDispositivo, creaTabelleDispositivi, archivioDispositivi, sessioneDispositivoValida,
  cookieGestioneDispositivi, stessaOrigineDispositivi, gestisciDispositivi } from './dispositivi.mjs';
import {
  creaTabelleOrientamento, archivioOrientamento, gestisciOrientamento, tipoRisorsaOrientamento,
  proteggiOrientamento, richiestaPrivataOrientamento, rispostaPrivataOrientamento, normalizzaPercorsoOrientamento,
} from './orientamento.mjs';

const A_PAGAMENTO = Object.keys(PREZZI);
const MATERIE_PREMIUM = MATERIE.filter((m) => m.attiva && Object.hasOwn(PREZZI, m.slug)).map((m) => m.slug);
if (CATALOGO_USA_PUBBLICO) MATERIE_PREMIUM.push(...usaProducts.map((m) => m.slug));
const sbloccaUsa = (slug) => courseUrl(slug) + '/sblocca';
const corsoUsaRiservato = (slug, io) => Boolean(usaProduct(slug) && !io?.materie?.includes(slug));
const rispostaCorsoUsaRiservato = (slug) => json({
  errore: 'Unlock this course to access the study materials.',
  sblocca: sbloccaUsa(slug),
}, 403, { 'cache-control': 'private, no-store' });
const SCIENZA_DELLE_COSTRUZIONI = 'scienza-delle-costruzioni';
const NUMERO_QUIZ_ANTEPRIMA_SCIENZA = 1;
function quizScienzaRiservato(lingua, personale = false) {
  if (lingua === 'fr') return {
    errore: personale ? 'La révision personnalisée est incluse dans l’accès complet au cours de mécanique des structures.' : 'Pour répondre à cette question, il te faut l’accès complet au cours de mécanique des structures.',
    sblocca: `/fr/${SCIENZA_DELLE_COSTRUZIONI}/sblocca`,
  };
  if (lingua === 'de') return {
    errore: personale ? 'Die persönliche Wiederholung gehört zum Vollzugang für Baustatik.' : 'Um diese Frage zu beantworten, benötigst du den Vollzugang für Baustatik.',
    sblocca: `/de/${SCIENZA_DELLE_COSTRUZIONI}/sblocca`,
  };
  if (lingua === 'es') return {
    errore: personale ? 'El repaso personalizado está incluido en el acceso completo a Mecánica de estructuras.'
      : 'Para responder a esta pregunta necesitas el acceso completo a Mecánica de estructuras.',
    sblocca: `/es/${SCIENZA_DELLE_COSTRUZIONI}/sblocca`,
  };
  const en = lingua === 'en';
  const errore = personale
    ? (en ? 'Spaced review is included in full access to Structural Mechanics.' : 'Il ripasso personale è incluso nell’accesso completo a Scienza delle costruzioni.')
    : (en ? 'This question requires full access to Structural Mechanics.' : 'Per questa domanda serve l’accesso completo a Scienza delle costruzioni.');
  return {
    errore,
    sblocca: `${en ? '/en' : ''}/${SCIENZA_DELLE_COSTRUZIONI}/sblocca`,
  };
}
const CRON_PROMEMORIA = '30 16 * * *';
const CRON_LEZIONI = '58 * * * *'; // link di Meet 2 minuti prima delle lezioni (worker/prenotazioni.mjs)
const CRON_AULA = '*/3 * * * *'; // corsi dal vivo: PDF, registrazioni e richieste di accesso ai video su Drive (worker/aula-drive.mjs)
// Videocorsi: l'acquisto registra `video-<slug>` e sblocca le materie collegate.
const VIDEO = Object.fromEntries(VIDEOCORSI.map((v) => [chiaveVideo(v.slug), v]));
const conMaterieDeiVideo = (chiavi) => [...new Set(chiavi.flatMap((k) => (VIDEO[k] ? [k, ...VIDEO[k].sblocca] : [k])))];
const linkDrive = (env) => { try { return JSON.parse(env.VIDEOCORSI_DRIVE || '{}'); } catch { return {}; } };
const ITERAZIONI_PBKDF2 = 10000;  // costo dell'hash: entro i 10 ms di CPU del piano gratuito Workers; da alzare col piano a pagamento
const DURATA_SESSIONE = 60 * 60 * 24 * 180; // 180 giorni

// ---------- firma HMAC ----------
async function chiave(env) {
  const segreto = env.CHIAVE_ACCESSO || 'chiave-provvisoria';
  return crypto.subtle.importKey('raw', new TextEncoder().encode(segreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64dec = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

export async function firmaToken(env, dati) {
  const corpo = b64(new TextEncoder().encode(JSON.stringify(dati)));
  const mac = await crypto.subtle.sign('HMAC', await chiave(env), new TextEncoder().encode(corpo));
  return `${corpo}.${b64(mac)}`;
}
async function leggiToken(env, token) {
  try {
    const [corpo, mac] = token.split('.');
    const ok = await crypto.subtle.verify('HMAC', await chiave(env), b64dec(mac), new TextEncoder().encode(corpo));
    if (!ok) return null;
    return JSON.parse(new TextDecoder().decode(b64dec(corpo)));
  } catch { return null; }
}
function leggiCookie(req, nome) {
  const m = (req.headers.get('cookie') || '').match(new RegExp(`(?:^|;\\s*)${nome}=([^;]+)`));
  return m ? decodeURIComponent(m[1]) : null;
}
// Servizi passati a worker/pdf-post.mjs (PDF dei post di Instagram): archivio e firma del lasciapassare.
const serviziPdfPost = (env) => ({
  archivio: (percorso, dati) => aDO(env, percorso, dati),
  firma: (dati) => firmaToken(env, dati),
  leggi: (token) => leggiToken(env, token),
});

// ---------- password ----------
async function hashPassword(password, saleB64, iterazioni = ITERAZIONI_PBKDF2) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bit = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: b64dec(saleB64), iterations: iterazioni }, base, 256);
  return b64(bit);
}
const nuovoSale = () => b64(crypto.getRandomValues(new Uint8Array(16)));
function confrontoCostante(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
const emailValida = (e) => typeof e === 'string' && e.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const normalizza = (e) => String(e || '').trim().toLowerCase();

// ---------- archivio (Durable Object con SQLite) ----------
const DATI_VALIDI = 3 * 60 * 1000;
const MODIFICHE_DASHBOARD = new Set(['/abilita', '/revoca', '/dispositivo-rimuovi', '/utente-password', '/segnalazione-letta', '/registra-acquisto', '/utente-crea']);
// Visitatori unici e pagine viste di ieri (UTC) a fasce di 10 minuti, per il confronto «ieri a quest'ora» in dashboard.
// completo = ieri è stato registrato per intero con l'orario (prima del 19/11/2026 l'orario non si salvava).
function orarioIeri(a) {
  const ieri = a.riga("SELECT date('now', '-1 day') AS g").g;
  const senzaOra = a.riga('SELECT COUNT(*) AS n FROM visitatori WHERE giorno = ? AND minuto IS NULL', ieri)?.n || 0;
  const primo = a.riga('SELECT MIN(giorno) AS g FROM pagine_orarie')?.g || null;
  return {
    giorno: ieri,
    primo,
    completo: !senzaOra && !!primo && primo < ieri,
    visitatori: a.righe('SELECT minuto / 10 AS fascia, COUNT(*) AS n FROM visitatori WHERE giorno = ? AND minuto IS NOT NULL GROUP BY minuto / 10', ieri),
    pagine: a.righe('SELECT fascia, n FROM pagine_orarie WHERE giorno = ?', ieri),
  };
}

export class Archivio {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.avvisiLegaDaProgrammare = true;
    this.sql = state.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS accessi (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT, materie TEXT, origine TEXT, creato TEXT);
      CREATE TABLE IF NOT EXISTS acquisti (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT, materia TEXT, importo REAL, valuta TEXT, transazione TEXT UNIQUE, creato TEXT);
      CREATE TABLE IF NOT EXISTS visite (giorno TEXT, sezione TEXT, n INTEGER, PRIMARY KEY (giorno, sezione));
      CREATE TABLE IF NOT EXISTS ingressi (giorno TEXT, fonte TEXT, n INTEGER, PRIMARY KEY (giorno, fonte));
      CREATE TABLE IF NOT EXISTS visitatori (giorno TEXT, h TEXT, mobile INTEGER, PRIMARY KEY (giorno, h));
      -- pagine viste da persone (dal 28/10/2026); la vecchia tabella visite contava anche i robot e resta solo come archivio
      CREATE TABLE IF NOT EXISTS pagine (giorno TEXT, sezione TEXT, n INTEGER, PRIMARY KEY (giorno, sezione));
      CREATE TABLE IF NOT EXISTS utenti (email TEXT PRIMARY KEY, hash TEXT, sale TEXT, iterazioni INTEGER, versione INTEGER DEFAULT 1,
        falliti INTEGER DEFAULT 0, bloccato_fino INTEGER DEFAULT 0, creato TEXT, ultimo_accesso TEXT);
      CREATE TABLE IF NOT EXISTS abilitazioni (email TEXT, materia TEXT, origine TEXT, creato TEXT, PRIMARY KEY (email, materia));
      CREATE TABLE IF NOT EXISTS dispositivi (email TEXT, id TEXT, nome TEXT, creato TEXT, ultimo_uso INTEGER, PRIMARY KEY (email, id));
      CREATE TABLE IF NOT EXISTS assistente (giorno TEXT, email TEXT, n INTEGER, PRIMARY KEY (giorno, email));
      -- ciclo di miglioramento di Pi: contatori anonimi (risposte, riserve, errori, limiti) e risposte del banco di prova
      CREATE TABLE IF NOT EXISTS pi_eventi (giorno TEXT, evento TEXT, n INTEGER, PRIMARY KEY (giorno, evento));
      CREATE TABLE IF NOT EXISTS pi_prove (giorno TEXT, id TEXT, area TEXT, domanda TEXT, risposta TEXT, modello TEXT, ms INTEGER, stato INTEGER, PRIMARY KEY (giorno, id));
    `);
    creaTabelleDispositivi(this.sql);
    // colonne aggiunte dopo: il nome dello studente
    try { this.sql.exec('ALTER TABLE utenti ADD COLUMN nome TEXT'); } catch { /* già presente */ }
    // e la provenienza della prima visita (Instagram, Google, …)
    try { this.sql.exec('ALTER TABLE utenti ADD COLUMN fonte TEXT'); } catch { /* già presente */ }
    try { this.sql.exec('ALTER TABLE utenti ADD COLUMN fonte_conversione TEXT'); } catch { /* già presente */ }
    try { this.sql.exec('ALTER TABLE utenti ADD COLUMN campagna TEXT'); } catch { /* già presente */ }
    // il corso di gruppo già seguito con Carmine, dichiarato all'iscrizione (facoltativo)
    try { this.sql.exec('ALTER TABLE utenti ADD COLUMN corso TEXT'); } catch { /* già presente */ }
    try { this.sql.exec('ALTER TABLE utenti ADD COLUMN premium_manuale TEXT'); } catch { /* già presente */ }
    try { this.sql.exec('ALTER TABLE utenti ADD COLUMN gm_manuale TEXT'); } catch { /* già presente */ }
    // account sospesi da Carmine dalla dashboard (worker/sospensione.mjs)
    creaColonneSospensione(this.sql);
    // token consumati dall'assistente (entrata e uscita), per il tetto giornaliero
    try { this.sql.exec('ALTER TABLE assistente ADD COLUMN tin INTEGER DEFAULT 0'); } catch { /* già presente */ }
    try { this.sql.exec('ALTER TABLE assistente ADD COLUMN tout INTEGER DEFAULT 0'); } catch { /* già presente */ }
    try { this.sql.exec('ALTER TABLE pi_prove ADD COLUMN tin INTEGER DEFAULT 0'); } catch { /* già presente */ }
    // minuto UTC della prima visita del giorno e pagine viste a fasce di 10 minuti: servono al confronto «ieri a quest'ora» in dashboard
    try { this.sql.exec('ALTER TABLE visitatori ADD COLUMN minuto INTEGER'); } catch { /* già presente */ }
    this.sql.exec('CREATE TABLE IF NOT EXISTS pagine_orarie (giorno TEXT, fascia INTEGER, n INTEGER, PRIMARY KEY (giorno, fascia))');
    // persone verificate: visitatori il cui browser ha tenuto la pagina in primo piano per 2 secondi (dal 19/11/2026)
    this.sql.exec('CREATE TABLE IF NOT EXISTS presenze (giorno TEXT, h TEXT, mobile INTEGER, minuto INTEGER, PRIMARY KEY (giorno, h))');
    // promemoria per tornare a studiare (worker/promemoria.mjs): ultima attività, consenso, lingua, registro degli invii
    try { this.sql.exec('ALTER TABLE utenti ADD COLUMN attivo INTEGER'); } catch { /* già presente */ }
    try { this.sql.exec('ALTER TABLE utenti ADD COLUMN promemoria INTEGER DEFAULT 1'); } catch { /* già presente */ }
    try { this.sql.exec('ALTER TABLE utenti ADD COLUMN lingua TEXT'); } catch { /* già presente */ }
    this.sql.exec('CREATE TABLE IF NOT EXISTS promemoria (email TEXT, giorno TEXT, PRIMARY KEY (email, giorno))');
    this.sql.exec('CREATE TABLE IF NOT EXISTS promemoria_coda (email TEXT PRIMARY KEY, creato INTEGER)');
    // percorso d'acquisto: soli conteggi per giorno, evento e materia (nessun dato personale)
    this.sql.exec('CREATE TABLE IF NOT EXISTS eventi (giorno TEXT, evento TEXT, materia TEXT, n INTEGER, PRIMARY KEY (giorno, evento, materia))');
    // recupero della password: email inviate per giorno (per indirizzo e per tutto il sito), contro gli abusi
    this.sql.exec('CREATE TABLE IF NOT EXISTS recuperi (giorno TEXT, chiave TEXT, n INTEGER, ultimo INTEGER, PRIMARY KEY (giorno, chiave))');
    // segnalazioni di errori dalle pagine di studio (tasto «Segnala un errore»), lette da Carmine nella dashboard
    this.sql.exec(`CREATE TABLE IF NOT EXISTS segnalazioni (id INTEGER PRIMARY KEY AUTOINCREMENT, quando INTEGER, pagina TEXT, titolo TEXT,
      punto TEXT, testo TEXT, email TEXT, letta INTEGER DEFAULT 0)`);
    // livelli, punti esperienza, sessioni di studio, obiettivi e traguardi (worker/livelli.mjs)
    creaTabelleLivelli(this.sql);
    creaTabelleOrientamento(this.sql);
    creaTabelleStudioGuidato(this.sql);
    creaTabelleIA(this.sql);
    creaTabelleEmail(this.sql);
    creaTabellePromozioni(this.sql);
    // lezioni individuali prenotate dal sito (worker/prenotazioni.mjs)
    creaTabellePrenotazioni(this.sql);
    creaTabelleFermi(this.sql);
    // iscrizioni ai corsi di gruppo e tracce d'esame (worker/gruppi.mjs)
    creaTabelleGruppi(this.sql);
    // Aula: corsi dal vivo, lezioni contate da sole, pagamenti con bonifico (worker/aula.mjs)
    creaTabelleAula(this.sql);
    // «Invita un amico»: codici personali, invitati e sconti del 15% (worker/inviti.mjs)
    creaTabelleInviti(this.sql);
    // sconto di benvenuto: account creati dalla barra in basso, 10% sulla prima materia (worker/benvenuto.mjs)
    creaTabelleBenvenuto(this.sql);
    creaTabellePacchetti(this.sql);
    creaTabelleStripeDigitale(this.sql);
    // codici promozionali creati in /admin/codici (worker/codici-promo.mjs)
    creaTabelleCodiciPromo(this.sql);
    // regali: codici nati dagli ordini pagati in modalità regalo (worker/regali.mjs)
    creaTabelleRegali(this.sql);
    // demo di 24 ore di una materia, avviate dalla scheda dello studente in dashboard (worker/demo.mjs)
    creaTabelleDemo(this.sql);
    // ordini dell'altro sito, quello dei corsi (.it), contati nell'incasso della dashboard (worker/entrate-esterne.mjs)
    creaTabelleEntrateEsterne(this.sql);
    // risposte degli studenti al saluto di Carmine ai nuovi iscritti (worker/saluto-iscritti.mjs)
    creaTabelleRisposte(this.sql);
    // recensioni private degli studenti (worker/recensioni.mjs)
    creaTabelleRecensioni(this.sql);
    // Innovazione: proposte, scambi fra gli agenti e decisioni di Carmine (worker/innovazione.mjs)
    creaTabelleInnovazione(this.sql);
    // PDF dei post di Instagram presi con il solo account gratuito (worker/pdf-post.mjs)
    creaTabellePdfPost(this.sql);
    creaTabellePostvendita(this.sql);
    // sfide tra studenti: leghe settimanali, duelli, percentile delle simulazioni (worker/sfide.mjs)
    creaTabelleSfide(this.sql);
    // «Compatibilità con il tuo esame»: conteggi giornalieri e confronti anonimi (worker/compatibilita.mjs)
    creaTabelleCompatibilita(this.sql);
    preparaStoricoEmail(this, Date.now());
  }
  righe(q, ...p) { return [...this.sql.exec(q, ...p)]; }
  riga(q, ...p) { return this.righe(q, ...p)[0] ?? null; }
  async alarm() {
    try { await inviaAvvisoLega(this, this.env, firmaToken); }
    finally { this.avvisiLegaDaProgrammare = true; await programmaAvvisiLega(this); }
  }
  dispositiviDi(email) { return this.righe('SELECT id, nome, creato, ultimo_uso FROM dispositivi WHERE email = ? ORDER BY ultimo_uso DESC', email); }
  materieDi(email) { return this.righe('SELECT materia FROM abilitazioni WHERE email = ?', email).map((r) => r.materia); }

  // Dati della dashboard: si ricalcolano al più ogni DATI_VALIDI ms. Il calcolo legge tutte le tabelle
  // (studio, risposte, visitatori…) e con la dashboard aperta ogni 20 secondi superava il limite giornaliero
  // di righe lette del piano gratuito (5 milioni): il 02/11/2026 account e dashboard si sono fermati.
  // Le azioni fatte dalla dashboard (abilita, revoca, …) svuotano la copia, così si vedono subito.
  async fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname !== '/dati') {
      if (MODIFICHE_DASHBOARD.has(pathname)) this.copiaDati = null;
      try { return await this.rispondi(req, pathname); }
      finally { await programmaAvvisiLega(this); }
    }
    if (this.copiaDati && Date.now() - this.copiaDati.t < DATI_VALIDI) return new Response(this.copiaDati.corpo, { headers: { 'content-type': 'application/json' } });
    const r = await this.rispondi(req, pathname);
    const corpo = await r.text();
    if (r.ok) this.copiaDati = { t: Date.now(), corpo };
    return new Response(corpo, { status: r.status, headers: { 'content-type': 'application/json' } });
  }

  async rispondi(req, pathname) {
    // pagine nuove o cambiate segnalate ai motori (worker/indexnow.mjs): il corpo è la mappa del sito
    if (pathname === '/indexnow') return Response.json(await eseguiIndexNow(this.sql, await req.text()));
    if (pathname.startsWith('/gruppi-file-salva') || pathname.startsWith('/gruppi-file-apri')) return archivioFileGruppi(this, req, pathname);
    if (pathname === '/comp-pagina') return paginaCompito(this, req);
    const c = req.method === 'POST' ? await req.json() : {};
    if (pathname.startsWith('/sg-')) {
      const r = archivioStudioGuidato(this, pathname, c) || archivioIA(this, pathname, c);
      if (r) return Response.json(r);
    }
    if (pathname.startsWith('/ori-')) {
      const r = archivioOrientamento(this, pathname, c);
      if (r) return Response.json(r);
    }
    if (pathname.startsWith('/dig-')) return Response.json(archivioStripeDigitale(this, pathname, c));
    if (pathname.startsWith('/postvendita-')) return Response.json(archivioPostvendita(this, pathname, c));
    if (pathname.startsWith('/promo-')) return Response.json(await archivioPromozioni(this, pathname, c, firmaToken, leggiToken));
    if (pathname === '/em-esegui') {
      if (c.giornaliero) pulisciPromozioni(this.sql, Date.now());
      return Response.json(await eseguiEmailAutomatiche(this, c, firmaToken));
    }
    if (pathname.startsWith('/em-')) {
      const r = archivioEmail(this, pathname, c);
      if (r) return Response.json(r);
    }
    if (pathname.startsWith('/gruppi-')) { const r = archivioGruppi(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/aula-')) { const r = archivioAula(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/pren-')) { const r = archivioPrenotazioni(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/inv-')) { const r = archivioInviti(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/cp-')) { const r = archivioCodiciPromo(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/regalo-')) { const r = archivioRegali(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/demo-')) { const r = archivioDemo(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/pdfpost-')) { const r = archivioPdfPost(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/ee-')) { const r = archivioEntrateEsterne(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/saluto-')) { const r = archivioRisposte(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/rec-')) { const r = archivioRecensioni(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/inn-')) { const r = archivioInnovazione(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/bv-')) { const r = archivioBenvenuto(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/pac-')) return Response.json(archivioPacchetti(this, pathname, c));
    if (pathname.startsWith('/sfi-')) { const r = archivioSfide(this, pathname, c); if (r) return Response.json(r); }
    if (pathname.startsWith('/comp-')) { const r = archivioCompatibilita(this, pathname, c); if (r) return Response.json(r); }
    const ora = new Date().toISOString();
    if (pathname.startsWith('/disp-')) {
      const r = archivioDispositivi(this, pathname, c);
      if (r) return Response.json(r);
    }
    switch (pathname) {
      case '/visita':
        this.sql.exec(`INSERT INTO pagine (giorno, sezione, n) VALUES (?, ?, 1)
                       ON CONFLICT(giorno, sezione) DO UPDATE SET n = n + 1`, c.giorno, c.sezione);
        if (c.fonte) this.sql.exec(`INSERT INTO ingressi (giorno, fonte, n) VALUES (?, ?, 1)
                       ON CONFLICT(giorno, fonte) DO UPDATE SET n = n + 1`, c.giorno, c.fonte);
        if (c.campagna) this.sql.exec(`INSERT INTO eventi (giorno, evento, materia, n) VALUES (?, 'campagna', ?, 1)
                       ON CONFLICT(giorno, evento, materia) DO UPDATE SET n = n + 1`, c.giorno, c.campagna);
        const minuto = Number.isInteger(c.minuto) && c.minuto >= 0 && c.minuto < 1440 ? c.minuto : null;
        if (minuto !== null) {
          this.sql.exec(`INSERT INTO pagine_orarie (giorno, fascia, n) VALUES (?, ?, 1)
                         ON CONFLICT(giorno, fascia) DO UPDATE SET n = n + 1`, c.giorno, Math.floor(minuto / 10));
          if (Math.random() < 0.01) this.sql.exec("DELETE FROM pagine_orarie WHERE giorno < date('now', '-10 days')");
        }
        if (c.h) {
          this.sql.exec('INSERT OR IGNORE INTO visitatori (giorno, h, mobile, minuto) VALUES (?, ?, ?, ?)', c.giorno, c.h, c.mobile ? 1 : 0, minuto);
          if (Math.random() < 0.01) this.sql.exec("DELETE FROM visitatori WHERE giorno < date('now', '-200 days')");
        }
        return Response.json({ ok: true });

      case '/presenza':
        if (c.h) {
          this.sql.exec('INSERT OR IGNORE INTO presenze (giorno, h, mobile, minuto) VALUES (?, ?, ?, ?)', c.giorno, c.h, c.mobile ? 1 : 0,
            Number.isInteger(c.minuto) ? c.minuto : null);
          if (Math.random() < 0.01) {
            this.sql.exec("DELETE FROM presenze WHERE giorno < date('now', '-200 days')");
            this.sql.exec("DELETE FROM fermi_iscrizione WHERE giorno < date('now', '-200 days')");
          }
        }
        return Response.json({ ok: true });

      case '/fermo-iscrizione':
        registraFermo(this.sql, c);
        return Response.json({ ok: true });

      case '/evento':
        this.sql.exec(`INSERT INTO eventi (giorno, evento, materia, n) VALUES (?, ?, ?, 1)
                       ON CONFLICT(giorno, evento, materia) DO UPDATE SET n = n + 1`, c.giorno, c.evento, c.materia);
        // Studio guidato: il dato deve comparire subito in dashboard, senza aspettare i 3 minuti della copia dei dati
        if (String(c.evento).startsWith('sg-') || String(c.evento).startsWith('pdf-') || c.evento === 'ap-clic') this.copiaDati = null;
        return Response.json({ ok: true });

      case '/utente': // dati per il login
        return Response.json(this.riga('SELECT email, hash, sale, iterazioni, versione, falliti, bloccato_fino, sospeso FROM utenti WHERE email = ?', c.email));

      case '/utente-crea': {
        if (this.riga('SELECT email FROM utenti WHERE email = ?', c.email)) return Response.json({ ok: false, esiste: true });
        this.sql.exec('INSERT INTO utenti (email, hash, sale, iterazioni, versione, creato, ultimo_accesso, nome, fonte, fonte_conversione, corso, attivo, lingua) VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?)',
          c.email, c.hash, c.sale, c.iterazioni, ora, ora, c.nome || null, c.fonte || null, c.fonteConversione || null, c.corso || null, Date.now(), linguaEmail(c.lingua));
        // campagna del link con cui la persona è arrivata (dashboard → Traffico → Inserzioni Meta: speso e ricavo)
        if (typeof c.campagna === 'string' && c.campagna) this.sql.exec('UPDATE utenti SET campagna = ? WHERE email = ?', c.campagna.slice(0, 40), c.email);
        return Response.json({ ok: true, versione: 1 });
      }
      case '/utente-esito-login':
        if (c.ok) this.sql.exec('UPDATE utenti SET falliti = 0, bloccato_fino = 0, ultimo_accesso = ?, attivo = ?, lingua = ? WHERE email = ?', ora, Date.now(), linguaEmail(c.lingua), c.email);
        else this.sql.exec(`UPDATE utenti SET falliti = falliti + 1,
          bloccato_fino = CASE WHEN falliti + 1 >= 8 THEN ? ELSE bloccato_fino END WHERE email = ?`, Date.now() + 15 * 60 * 1000, c.email);
        return Response.json({ ok: true });

      case '/promemoria-candidati': { // studenti che accettano i promemoria, con ultima attività e ultimo argomento
        const righe = this.righe(`SELECT u.email, u.nome, u.creato, COALESCE(u.exp, 0) AS exp, u.lingua,
            MAX(COALESCE(u.attivo, 0), COALESCE((SELECT MAX(ultimo_uso) FROM dispositivi d WHERE d.email = u.email), 0),
                COALESCE((SELECT MAX(ultimo) FROM sessioni s WHERE s.email = u.email), 0)) AS ultima,
            (SELECT COUNT(*) FROM promemoria p WHERE p.email = u.email) AS inviati,
            EXISTS (SELECT 1 FROM promemoria p WHERE p.email = u.email AND p.giorno = ?) AS oggi,
            EXISTS (SELECT 1 FROM promemoria_coda q WHERE q.email = u.email) AS coda,
            (SELECT materia FROM sessioni s WHERE s.email = u.email AND s.materia IS NOT NULL ORDER BY ultimo DESC LIMIT 1) AS materia,
            (SELECT argomento FROM sessioni s WHERE s.email = u.email AND s.materia IS NOT NULL ORDER BY ultimo DESC LIMIT 1) AS argomento
          FROM utenti u WHERE u.hash IS NOT NULL AND u.sospeso IS NULL AND ${c.solo ? 'u.email = ?' : 'COALESCE(u.promemoria, 1) = 1'}
          ${c.soloCoda ? 'AND EXISTS (SELECT 1 FROM promemoria_coda q WHERE q.email = u.email)' : ''}`, c.giorno, ...(c.solo ? [c.solo] : []));
        const rec = this.riga("SELECT n FROM recuperi WHERE giorno = ? AND chiave = '*sito'", c.giorno);
        const inv = this.riga('SELECT COUNT(*) AS n FROM promemoria WHERE giorno = ?', c.giorno);
        const campagne = this.riga("SELECT COUNT(*) AS n FROM email_automatiche WHERE tipo != 'studio' AND inviato >= ?", Date.parse(c.giorno));
        return Response.json({ righe, recuperiOggi: rec?.n || 0, inviatiOggi: inv?.n || 0, campagneOggi: (campagne?.n || 0) + contaPromozioniOggi(this, Date.now()) });
      }
      case '/promemoria-registra':
        for (const e of c.email || []) {
          this.sql.exec('INSERT OR IGNORE INTO promemoria (email, giorno) VALUES (?, ?)', e, c.giorno);
          this.sql.exec('DELETE FROM promemoria_coda WHERE email = ?', e);
        }
        if (c.invii) registraInviiEmail(this.sql, c.invii);
        return Response.json({ ok: true });
      case '/promemoria-coda':
        for (const e of c.email || []) this.sql.exec('INSERT OR IGNORE INTO promemoria_coda (email, creato) VALUES (?, ?)', e, Date.now());
        return Response.json({ ok: true });
      case '/promemoria-no':
        this.sql.exec('UPDATE utenti SET avvisi_lega = COALESCE(avvisi_lega, promemoria, 1), promemoria = 0 WHERE email = ?', c.email);
        this.sql.exec('DELETE FROM promemoria_coda WHERE email = ?', c.email);
        return Response.json({ ok: true });

      case '/recupero-conta': { // al massimo 3 email al giorno per indirizzo, una ogni 2 minuti, e un tetto per tutto il sito
        const ora = Date.now();
        const e = this.riga('SELECT n, ultimo FROM recuperi WHERE giorno = ? AND chiave = ?', c.giorno, c.email);
        const s = this.riga("SELECT n FROM recuperi WHERE giorno = ? AND chiave = '*sito'", c.giorno);
        if (e && (e.n >= 3 || ora - e.ultimo < 120 * 1000)) return Response.json({ ok: false, motivo: 'indirizzo' });
        if (s && s.n >= c.maxSito) return Response.json({ ok: false, motivo: 'sito' });
        for (const k of [c.email, '*sito'])
          this.sql.exec(`INSERT INTO recuperi (giorno, chiave, n, ultimo) VALUES (?, ?, 1, ?)
                         ON CONFLICT(giorno, chiave) DO UPDATE SET n = n + 1, ultimo = ?`, c.giorno, k, ora, ora);
        this.sql.exec("DELETE FROM recuperi WHERE giorno < date('now', '-7 days')");
        return Response.json({ ok: true });
      }
      case '/utente-password': {
        this.sql.exec('UPDATE utenti SET hash = ?, sale = ?, iterazioni = ?, versione = versione + 1, falliti = 0, bloccato_fino = 0 WHERE email = ?',
          c.hash, c.sale, c.iterazioni, c.email);
        const u = this.riga('SELECT versione FROM utenti WHERE email = ?', c.email);
        return Response.json({ ok: Boolean(u), versione: u?.versione });
      }
      case '/sessione': { // verifica che la sessione sia ancora valida e restituisce le materie
        const u = this.riga('SELECT email, versione, creato, nome, premium_manuale, gm_manuale, sospeso FROM utenti WHERE email = ?', c.email);
        // un account sospeso dalla dashboard non ha sessioni valide (worker/sospensione.mjs)
        if (!u || u.versione !== c.versione || u.sospeso) return Response.json(null);
        // il dispositivo deve essere ancora tra quelli registrati (l'uscita o lo scollegamento lo tolgono)
        const d = this.riga('SELECT ultimo_uso, nonce FROM dispositivi WHERE email = ? AND id = ?', c.email, c.dispositivo || '');
        if (!d || (d.nonce || null) !== (c.nonce || null)) return Response.json(null);
        if (Date.now() - d.ultimo_uso > 60 * 1000) { // ultima attività: si registra al più una volta al minuto
          this.sql.exec('UPDATE dispositivi SET ultimo_uso = ? WHERE email = ? AND id = ?', Date.now(), c.email, c.dispositivo);
          this.sql.exec('UPDATE utenti SET attivo = ? WHERE email = ?', Date.now(), c.email);
        }
        const dispositivi = this.dispositiviDi(u.email).map((x) => ({ ...x, questo: x.id === c.dispositivo }));
        const individuali = this.materieDi(u.email);
        const proprie = u.premium_manuale ? [...new Set([...individuali, ...MATERIE_PREMIUM])] : individuali;
        // Demo di 24 ore (worker/demo.mjs): la materia in prova è aperta come le altre, ma resta distinta in `demo`
        // perché non è un acquisto; `demoFinite` = prove scadute di cui lo studente non ha ancora visto l'avviso.
        const prove = demoDi(this, u.email, proprie);
        const materie = prove.attive.length ? [...proprie, ...prove.attive.map((d) => d.materia)] : proprie;
        return Response.json({ email: u.email, nome: u.nome || null, creato: u.creato, materie, dispositivi, exp: statoDi(this, u.email).exp, gm: Boolean(u.gm_manuale),
          ...(prove.attive.length ? { demo: prove.attive } : {}), ...(prove.finite.length ? { demoFinite: prove.finite } : {}) });
      }
      case '/dispositivo-registra': { // al massimo MAX dispositivi per account; quelli fermi da 60 giorni si liberano da soli
        const u = this.riga('SELECT versione, sospeso FROM utenti WHERE email = ?', c.email);
        if (!u || (c.versione !== undefined && u.versione !== c.versione)) return Response.json({ ok: false, scaduto: true });
        // account sospeso: nessun dispositivo può collegarsi, nemmeno dopo aver reimpostato la password
        if (u.sospeso) return Response.json({ ok: false, sospeso: true });
        this.sql.exec('DELETE FROM dispositivi WHERE email = ? AND ultimo_uso < ?', c.email, Date.now() - 60 * 86400 * 1000);
        const esistente = this.riga('SELECT nonce FROM dispositivi WHERE email = ? AND id = ?', c.email, c.id);
        if (esistente) {
          const nonce = esistente.nonce || c.nonce || nuovoIdDispositivo();
          this.sql.exec('UPDATE dispositivi SET ultimo_uso = ?, nome = ?, nonce = ? WHERE email = ? AND id = ?', Date.now(), c.nome, nonce, c.email, c.id);
          this.sql.exec('DELETE FROM gestioni_dispositivi WHERE email = ? AND dispositivo = ?', c.email, c.id);
          return Response.json({ ok: true, nonce });
        }
        const presenti = this.dispositiviDi(c.email);
        if (presenti.length >= MAX_DISPOSITIVI) return Response.json({ ok: false, dispositivi: presenti });
        const nonce = c.nonce || nuovoIdDispositivo();
        this.sql.exec('INSERT INTO dispositivi (email, id, nome, creato, ultimo_uso, nonce) VALUES (?, ?, ?, ?, ?, ?)', c.email, c.id, c.nome, ora, Date.now(), nonce);
        this.sql.exec('DELETE FROM gestioni_dispositivi WHERE email = ? AND dispositivo = ?', c.email, c.id);
        return Response.json({ ok: true, nonce });
      }
      case '/dispositivo-rimuovi':
        if (c.verifica && !sessioneDispositivoValida(this, { ...c, dispositivo: c.id })) return Response.json({ ok: false });
        if (c.id) this.sql.exec('DELETE FROM dispositivi WHERE email = ? AND id = ?', c.email, c.id);
        else {
          this.sql.exec('DELETE FROM dispositivi WHERE email = ?', c.email);
          this.sql.exec('DELETE FROM gestioni_dispositivi WHERE email = ?', c.email);
        }
        return Response.json({ ok: true });

      // livelli e punti esperienza
      // con il minuto di studio arrivano anche gli inviti ai duelli ricevuti mentre si studia
      case '/liv-battito': return Response.json({ ...battito(this, c), inviti: archivioSfide(this, '/sfi-inviti', c).inviti });
      case '/liv-risposta': return Response.json(risposta(this, c));
      case '/liv-riepilogo': return Response.json(riepilogo(this, c));
      case '/liv-percorso': return Response.json(percorso(this, c));
      case '/liv-esercizio': return Response.json(esercizioRisolto(this, c));
      case '/liv-quiz-sbagliato': return Response.json(quizSbagliato(this, c));
      case '/liv-ripasso': return Response.json(ripassoOggi(this, c));
      case '/liv-vista': return Response.json(registraVista(this, c));
      case '/liv-progressi': return Response.json(progressi(this, c));
      case '/liv-abilita': return Response.json(abilita(this, c));
      case '/liv-esame': return Response.json(salvaEsame(this, c));
      case '/verifiche-conta': { // tentativi di verifica: al massimo 300 al giorno per persona
        const k = '*verifica:' + c.chi;
        const n = this.riga('SELECT n FROM recuperi WHERE giorno = ? AND chiave = ?', c.giorno, k)?.n || 0;
        if (n >= 300) return Response.json({ ok: false });
        this.sql.exec(`INSERT INTO recuperi (giorno, chiave, n, ultimo) VALUES (?, ?, 1, ?)
                       ON CONFLICT(giorno, chiave) DO UPDATE SET n = n + 1, ultimo = ?`, c.giorno, k, Date.now(), Date.now());
        return Response.json({ ok: true });
      }

      case '/segnala': { // al massimo 10 segnalazioni al giorno per persona e 300 per tutto il sito
        const conta = (k) => this.riga('SELECT n FROM recuperi WHERE giorno = ? AND chiave = ?', c.giorno, k)?.n || 0;
        if (conta('*segnala:' + c.chi) >= 10 || conta('*segnala') >= 300) return Response.json({ ok: false });
        for (const k of ['*segnala:' + c.chi, '*segnala'])
          this.sql.exec(`INSERT INTO recuperi (giorno, chiave, n, ultimo) VALUES (?, ?, 1, ?)
                         ON CONFLICT(giorno, chiave) DO UPDATE SET n = n + 1, ultimo = ?`, c.giorno, k, Date.now(), Date.now());
        this.sql.exec('INSERT INTO segnalazioni (quando, pagina, titolo, punto, testo, email) VALUES (?, ?, ?, ?, ?, ?)',
          Date.now(), c.pagina, c.titolo, c.punto, c.testo, c.email);
        return Response.json({ ok: true });
      }
      case '/segnalazioni':
        return Response.json({ righe: this.righe('SELECT * FROM segnalazioni ORDER BY letta, id DESC LIMIT 300') });
      case '/segnalazione-letta':
        this.sql.exec('UPDATE segnalazioni SET letta = ? WHERE id = ?', c.letta ? 1 : 0, Number(c.id));
        return Response.json({ ok: true });

      case '/utente-nome':
        this.sql.exec('UPDATE utenti SET nome = ? WHERE email = ?', c.nome || null, c.email);
        return Response.json({ ok: true });

      case '/abilita':
        for (const m of c.materie) {
          this.sql.exec(`INSERT INTO abilitazioni (email, materia, origine, creato) VALUES (?, ?, ?, ?)
            ON CONFLICT(email,materia) DO UPDATE SET origine=excluded.origine WHERE abilitazioni.origine LIKE 'stripe:%'`, c.email, m, c.origine, ora);
        }
        return Response.json({ ok: true, account: Boolean(this.riga('SELECT email FROM utenti WHERE email = ?', c.email)) });

      case '/assistente-conta': { // messaggi all'assistente: limite per studente e per tutto il sito
        const r1 = this.riga('SELECT n, COALESCE(tin, 0) + COALESCE(tout, 0) AS t FROM assistente WHERE giorno = ? AND email = ?', c.giorno, c.email);
        const mio = r1?.n || 0;
        if (mio >= c.maxStudente || (c.maxToken && (r1?.t || 0) >= c.maxToken)) return Response.json({ ok: false, motivo: 'studente' });
        const r2 = this.riga('SELECT SUM(n) AS n, SUM(COALESCE(tin, 0) + COALESCE(tout, 0)) AS t FROM assistente WHERE giorno = ?', c.giorno);
        if ((r2?.n || 0) >= c.maxGiorno || (c.maxTokenGiorno && (r2?.t || 0) >= c.maxTokenGiorno)) return Response.json({ ok: false, motivo: 'sito' });
        this.sql.exec(`INSERT INTO assistente (giorno, email, n) VALUES (?, ?, 1)
                       ON CONFLICT(giorno, email) DO UPDATE SET n = n + 1`, c.giorno, c.email);
        if (Math.random() < 0.01) this.sql.exec("DELETE FROM assistente WHERE giorno < date('now', '-200 days')");
        return Response.json({ ok: true, n: mio + 1 });
      }
      case '/assistente-token':
        this.sql.exec('UPDATE assistente SET tin = COALESCE(tin, 0) + ?, tout = COALESCE(tout, 0) + ? WHERE giorno = ? AND email = ?',
          Math.max(0, Number(c.tin) || 0), Math.max(0, Number(c.tout) || 0), c.giorno, c.email);
        return Response.json({ ok: true });
      case '/assistente-rimborso':
        this.sql.exec('UPDATE assistente SET n = MAX(n - 1, 0) WHERE giorno = ? AND email = ?', c.giorno, c.email);
        return Response.json({ ok: true });

      case '/pi-evento':
        this.sql.exec(`INSERT INTO pi_eventi (giorno, evento, n) VALUES (?, ?, 1)
                       ON CONFLICT(giorno, evento) DO UPDATE SET n = n + 1`, c.giorno, String(c.evento).slice(0, 60));
        return Response.json({ ok: true });
      case '/pi-prove-salva':
        for (const r of c.righe || []) {
          this.sql.exec('INSERT OR REPLACE INTO pi_prove (giorno, id, area, domanda, risposta, modello, ms, stato, tin) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            c.giorno, r.id, r.area, r.domanda, r.risposta, r.modello, r.ms, r.stato, Number(r.tin) || 0);
        }
        this.sql.exec("DELETE FROM pi_prove WHERE giorno < date('now', '-60 days')");
        return Response.json({ ok: true });
      case '/pi-prove-leggi': {
        const giorni = this.righe('SELECT DISTINCT giorno FROM pi_prove ORDER BY giorno DESC LIMIT 30').map((r) => r.giorno);
        const g = c.giorno || giorni[0] || null;
        return Response.json({
          giorno: g, giorni,
          prove: g ? this.righe('SELECT id, area, domanda, risposta, modello, ms, stato, tin FROM pi_prove WHERE giorno = ? ORDER BY id', g) : [],
          eventi: this.righe("SELECT giorno, evento, n FROM pi_eventi WHERE giorno >= date('now', '-14 days') ORDER BY giorno DESC, evento"),
          uso: this.righe(`SELECT giorno, SUM(n) AS messaggi, COUNT(*) AS persone, SUM(COALESCE(tin, 0)) AS tin, SUM(COALESCE(tout, 0)) AS tout
                           FROM assistente WHERE giorno >= date('now', '-14 days') GROUP BY giorno ORDER BY giorno DESC`),
        });
      }

      case '/revoca':
        this.sql.exec('DELETE FROM abilitazioni WHERE email = ? AND materia = ?', c.email, c.materia);
        return Response.json({ ok: true });

      case '/premium-manuale': {
        const u = this.riga(`UPDATE utenti
          SET premium_manuale = CASE WHEN ? THEN COALESCE(premium_manuale, ?) END
          WHERE email = ? AND hash IS NOT NULL RETURNING premium_manuale`, c.attivo ? 1 : 0, ora, c.email);
        if (!u) return Response.json({ errore: 'Account studente non trovato.' });
        this.copiaDati = null;
        return Response.json({ ok: true, premium_manuale: u.premium_manuale });
      }

      case '/gm-manuale': {
        if (typeof c.attivo !== 'boolean') return Response.json({ errore: 'Comando non valido.' });
        const u = this.riga(`UPDATE utenti
          SET gm_manuale = CASE WHEN ? THEN COALESCE(gm_manuale, ?) END
          WHERE email = ? AND hash IS NOT NULL RETURNING gm_manuale`, c.attivo ? 1 : 0, ora, c.email);
        if (!u) return Response.json({ errore: 'Account studente non trovato.' });
        this.copiaDati = null;
        return Response.json({ ok: true, gm_manuale: u.gm_manuale });
      }

      // sospensione o riattivazione di un account dalla dashboard (worker/sospensione.mjs)
      case '/utente-sospendi':
        return Response.json(sospendiAccount(this, c, ora));

      case '/registra-acquisto':
        try {
          this.sql.exec('INSERT INTO acquisti (email, materia, importo, valuta, transazione, creato) VALUES (?, ?, ?, ?, ?, ?)',
            c.email, c.materia, c.importo, c.valuta, c.transazione, ora);
        } catch { return Response.json({ ok: false, doppio: true }); }
        return Response.json({ ok: true });

      case '/dati-leghe':
        return Response.json(datiLegheAdmin(this, c.settimana));

      case '/dati': {
        const sezioni = (giorni) => this.righe(`SELECT sezione, SUM(n) AS n FROM pagine WHERE giorno >= date('now', '-${giorni - 1} days')
                                               GROUP BY sezione ORDER BY n DESC LIMIT 15`);
        // percorso d'acquisto per materia: pagine della materia, fine dell'anteprima, pagina Sblocca, tasto, pagamenti
        const percorsoAcquisto = (giorni) => {
          const da = `date('now', '-${giorni - 1} days')`;
          const pagine = this.righe(`SELECT sezione, SUM(n) AS n FROM pagine WHERE giorno >= ${da} GROUP BY sezione`);
          const ev = this.righe(`SELECT evento, materia, SUM(n) AS n FROM eventi WHERE giorno >= ${da} AND evento IN ('fine-anteprima', 'tasto', 'ap-clic') GROUP BY evento, materia`);
          const pag = this.righe(`SELECT materia, COUNT(*) AS n FROM acquisti WHERE substr(creato, 1, 10) >= ${da} GROUP BY materia`);
          const r = {};
          const voce = (m) => (r[m] ??= { materia: m, pagine: 0, anteprima: 0, fine: 0, sblocca: 0, tasto: 0, pagati: 0 });
          for (const x of pagine) {
            const [m, a] = x.sezione.split('/');
            if (a === 'sblocca') voce(m).sblocca += x.n;
            else if (m === 'videocorsi' && a) voce('video-' + a).pagine += x.n;
            else voce(m).pagine += x.n;
          }
          for (const x of ev) { const v = voce(x.materia); if (x.evento === 'fine-anteprima') v.fine += x.n; if (x.evento === 'tasto') v.tasto += x.n; if (x.evento === 'ap-clic') v.anteprima += x.n; }
          for (const x of pag) voce(x.materia).pagati += x.n;
          return Object.values(r).filter((v) => v.anteprima || v.fine || v.sblocca || v.tasto || v.pagati);
        };
        const campagne = (giorni) => this.righe(`SELECT materia AS campagna, SUM(n) AS n FROM eventi WHERE evento = 'campagna'
                                                 AND giorno >= date('now', '-${giorni - 1} days') GROUP BY materia ORDER BY n DESC LIMIT 30`);
        const perPeriodo = (f) => Object.fromEntries(PERIODI_DASHBOARD.map((g) => [g, f(giorniQuery(g))]));
        return Response.json({
          visite: this.righe(`SELECT giorno, SUM(n) AS n FROM pagine GROUP BY giorno ORDER BY giorno`),
          visitatori: this.righe(`SELECT giorno, COUNT(*) AS n, SUM(mobile) AS mobile FROM visitatori
                                  GROUP BY giorno ORDER BY giorno`),
          inizioVisitatori: this.riga('SELECT MIN(giorno) AS g FROM visitatori')?.g || null,
          orarioIeri: orarioIeri(this),
          verificati: this.righe(`SELECT giorno, COUNT(*) AS n, SUM(mobile) AS mobile FROM presenze
                                  GROUP BY giorno ORDER BY giorno`),
          invitiIscrizione: datiFermi(this),
          inizioVerificati: this.riga('SELECT MIN(giorno) AS g FROM presenze')?.g || null,
          sezioni: perPeriodo(sezioni),
          percorsoAcquisto: perPeriodo(percorsoAcquisto),
          campagne: perPeriodo(campagne),
          ricaviCampagne: perPeriodo((g) => riepilogoCampagne(this, g)),
          studioGuidato: this.righe(`SELECT giorno, evento, materia, n FROM eventi WHERE (evento LIKE 'sg-%' OR evento = 'ap-clic') ORDER BY giorno`),
          guidaEsame: this.righe(`SELECT giorno, evento, materia, n FROM eventi WHERE evento LIKE 'pe-%' ORDER BY giorno`),
          tutorial: this.righe(`SELECT giorno, evento, materia, n FROM eventi WHERE evento LIKE 'tu-%' ORDER BY giorno`),
          // download dei PDF (post di Instagram e formulari), contati dal 07/12/2026: per giorno e, a parte, il totale da sempre
          download: this.righe(`SELECT giorno, evento, materia, n FROM eventi WHERE evento IN ('pdf-post', 'pdf-formulario') ORDER BY giorno`),
          downloadTotali: this.righe(`SELECT evento, materia, SUM(n) AS n FROM eventi WHERE evento IN ('pdf-post', 'pdf-formulario') GROUP BY evento, materia`),
          ingressi: this.righe(`SELECT giorno, fonte, n FROM ingressi ORDER BY giorno`)
            .map((r) => ({ ...r, fonte: fonteStorica(r.fonte, r.giorno) })),
          provenienze: perPeriodo((g) => riepilogoFonti(this, g)),
          fontiIscritti: this.righe(`SELECT COALESCE(u.fonte, 'Non registrata') AS fonte, COUNT(*) AS iscritti,
                              COUNT(DISTINCT a.email) AS paganti FROM utenti u
                              LEFT JOIN (SELECT email FROM acquisti UNION SELECT email FROM lezioni WHERE stato = 'pagata') a ON a.email = u.email
                              GROUP BY COALESCE(u.fonte, 'Non registrata') ORDER BY iscritti DESC`),
          // le lezioni individuali pagate con Stripe contano come acquisti (materia «lezione:<slug>»), come le materie
          acquisti: this.righe(`SELECT * FROM (SELECT id, email, materia, importo, valuta, transazione, creato FROM acquisti
                                UNION ALL SELECT NULL, email, 'lezione:' || materia, importo, 'EUR', COALESCE(pagamento, id), creato
                                FROM lezioni WHERE stato = 'pagata') ORDER BY creato DESC LIMIT 5000`),
          totali: this.righe(`SELECT materia, COUNT(*) AS vendite, SUM(importo) AS incasso FROM acquisti GROUP BY materia
                              UNION ALL SELECT 'lezione:' || materia, COUNT(*), SUM(importo) FROM lezioni WHERE stato = 'pagata' GROUP BY materia`),
          // ordini dell'altro sito, quello dei corsi (.it): a parte, perché non sono acquisti di studenti di questo sito
          esterne: datiEntrateEsterne(this),
          // iscrizioni per giorno da sempre (l'elenco degli studenti qui sotto si ferma ai 1000 più recenti)
          iscrittiGiorni: this.righe(`SELECT substr(creato, 1, 10) AS giorno, COUNT(*) AS n FROM utenti
                                      WHERE creato IS NOT NULL GROUP BY giorno ORDER BY giorno`),
          // livello e studio di ogni studente (EXP totali in utenti.exp; minuti e risposte dalle tabelle dei livelli)
          // attivita = ultima volta che lo studente ha usato il sito con l'account (pagine, studio, domande), in millisecondi
          utenti: this.righe(`SELECT u.email, u.nome, u.fonte, u.fonte_conversione, u.corso, u.creato, u.ultimo_accesso, u.premium_manuale, u.gm_manuale, u.sospeso, u.sospeso_motivo, GROUP_CONCAT(a.materia, ', ') AS materie,
                              MAX(COALESCE(u.attivo, 0), COALESCE((SELECT MAX(ultimo_uso) FROM dispositivi d WHERE d.email = u.email), 0),
                                  COALESCE((SELECT MAX(ultimo) FROM sessioni s WHERE s.email = u.email), 0),
                                  COALESCE((SELECT MAX(ultimo) FROM studio x WHERE x.email = u.email), 0),
                                  COALESCE((SELECT MAX(quando) FROM risposte r WHERE r.email = u.email), 0)) AS attivita,
                              COALESCE(u.exp, 0) AS exp, COALESCE(st.minuti, 0) AS minuti, st.ultimo_studio,
                              COALESCE(rs.risposte, 0) AS risposte, COALESCE(rs.corrette, 0) AS corrette
                              FROM utenti u LEFT JOIN abilitazioni a ON a.email = u.email
                              LEFT JOIN (SELECT email, SUM(minuti) AS minuti, MAX(giorno) AS ultimo_studio FROM studio GROUP BY email) st ON st.email = u.email
                              LEFT JOIN (SELECT email, COUNT(*) AS risposte, SUM(corretta) AS corrette FROM risposte GROUP BY email) rs ON rs.email = u.email
                              GROUP BY u.email ORDER BY u.creato DESC LIMIT 1000`).map((u) => {
            const l = livelloDa(u.exp);
            return { ...u, primaFonte: fonteStorica(u.fonte, u.creato), fonte: fonteStorica(u.fonte_conversione || u.fonte, u.creato),
              livello: l.livello, fascia: l.fascia, perc: l.perc, mancano: l.mancano, rango: rangoDi(l.livello) };
          }),
          // uno stemma per rango (pieno), per la colonna Livello e la scheda dello studente
          stemmi: Array.from({ length: 10 }, (_, i) => stemmaSVG(i + 1, { perc: 100, id: 'adm' })),
          ranghi: RANGHI.map((r) => r.it),
          abilitazioni: this.righe('SELECT * FROM abilitazioni ORDER BY creato DESC LIMIT 1000'),
          // demo di 24 ore in corso o scadute da poco (worker/demo.mjs)
          demo: datiDemo(this),
          dispositivi: this.righe('SELECT email, nome, creato, ultimo_uso FROM dispositivi ORDER BY ultimo_uso DESC LIMIT 2000'),
          assistente: this.righe(`SELECT giorno, SUM(n) AS messaggi, COUNT(*) AS studenti, SUM(COALESCE(tin, 0)) AS token_entrata, SUM(COALESCE(tout, 0)) AS token_uscita FROM assistente
                                  WHERE giorno >= date('now', '-89 days') GROUP BY giorno ORDER BY giorno`),
        });
      }
    }
    return new Response('non trovato', { status: 404 });
  }
}
const archivio = (env) => env.ARCHIVIO.get(env.ARCHIVIO.idFromName('unico'));
async function aDO(env, percorso, dati = {}) {
  const r = await archivio(env).fetch('https://archivio' + percorso, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(dati) });
  return r.json();
}

// Il riferimento firmato dura 24 ore e identifica il giorno in cui il browser ha visto l'invito.
const COOKIE_FERMO = 'fermo_iscrizione';
const DURATA_FERMO = 86400;
async function segnaDopoFermo(env, req, evento) {
  const cookie = leggiCookie(req, COOKIE_FERMO);
  if (!cookie) return;
  const t = await leggiToken(env, cookie);
  const eta = Date.now() - t?.t;
  if (t?.scopo === COOKIE_FERMO && eta >= 0 && eta <= DURATA_FERMO * 1000) {
    await aDO(env, '/fermo-iscrizione', { giorno: t.giorno, h: t.h, evento });
  }
}

// ---------- sessione ----------
const cookieSessione = (valore, durata) =>
  `sessione=${encodeURIComponent(valore)}; Path=/; Max-Age=${durata}; HttpOnly; Secure; SameSite=Lax`;
async function apriSessione(env, email, versione, dispositivo, nonce) {
  return cookieSessione(await firmaToken(env, { e: email, v: versione, d: dispositivo, g: nonce, t: Date.now() }), DURATA_SESSIONE);
}

// ---------- dispositivi: al massimo MAX_DISPOSITIVI per account ----------
// Il cookie "dispositivo" resta anche dopo l'uscita: rientrando dallo stesso browser si riusa lo stesso posto.
const cookieDispositivo = (id) => `dispositivo=${id}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax`;
function idDispositivo(req) {
  const c = leggiCookie(req, 'dispositivo');
  return c && /^[0-9a-f]{32}$/.test(c) ? c : nuovoIdDispositivo();
}
function nomeDispositivo(req) {
  const ua = req.headers.get('user-agent') || '';
  const so = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac OS X|Macintosh/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'Dispositivo';
  const br = /Edg\//.test(ua) ? 'Edge' : /SamsungBrowser/.test(ua) ? 'Samsung Internet' : /Firefox|FxiOS/.test(ua) ? 'Firefox' : /Chrome|CriOS/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'browser';
  return `${so} · ${br}`;
}
const linguaAccount = (l) => CODICI_LINGUA.includes(l) ? l : 'it';
const linguaEmail = linguaAccount;

const MSG = {
  limite: {
    it: () => `Hai già ${MAX_DISPOSITIVI} dispositivi collegati. Scegli quale scollegare per accedere da questo.`,
    fr: () => `Tu as déjà ${MAX_DISPOSITIVI} appareils connectés. Choisis celui que tu veux déconnecter.`,
    es: () => `Ya tienes ${MAX_DISPOSITIVI} dispositivos conectados. Elige cuál quieres desconectar.`,
    de: () => `Du hast bereits ${MAX_DISPOSITIVI} Geräte verbunden. Wähle ein Gerät aus, das du abmelden möchtest.`,
    en: () => `You already have ${MAX_DISPOSITIVI} connected devices. Choose one to disconnect so you can sign in here.`,
  },
};
// Registra il dispositivo e apre la sessione; se il limite è raggiunto risponde con l'errore.
async function entraDaDispositivo(env, req, email, versione, lingua, ctx, esito = 'accesso') {
  const id = idDispositivo(req);
  const nome = nomeDispositivo(req), nonce = nuovoIdDispositivo();
  const r = await aDO(env, '/dispositivo-registra', { email, id, nome, nonce, versione });
  const h = new Headers({ 'content-type': 'application/json', 'cache-control': 'no-store, private' });
  h.append('set-cookie', cookieDispositivo(id));
  if (!r.ok) {
    if (r.sospeso) return json(messaggioSospeso(linguaAccount(lingua)), 403, { 'cache-control': 'no-store' });
    if (r.scaduto) return json({ errore: lingua === 'fr' ? 'Reconnecte-toi.' : lingua === 'de' ? 'Melde dich erneut an.' : lingua === 'es' ? 'Vuelve a iniciar sesión.' : 'Accedi di nuovo.', scaduto: true }, 401, { 'cache-control': 'no-store' });
    if (!stessaOrigineDispositivi(req)) return json({ errore: lingua === 'fr' ? 'Recharge la page et réessaie.' : lingua === 'de' ? 'Lade die Seite neu und versuche es noch einmal.' : lingua === 'es' ? 'Recarga la página y vuelve a intentarlo.' : 'Ricarica la pagina e riprova.' }, 403, { 'cache-control': 'no-store' });
    const gestione = nuovoIdDispositivo();
    const g = await aDO(env, '/disp-gestione-crea', { id: gestione, email, versione, dispositivo: id, nome, nonce });
    if (!g.ok) return json({ errore: lingua === 'fr' ? 'Reconnecte-toi.' : lingua === 'de' ? 'Melde dich erneut an.' : lingua === 'es' ? 'Vuelve a iniciar sesión.' : 'Accedi di nuovo.', scaduto: true }, 401, { 'cache-control': 'no-store' });
    h.append('set-cookie', cookieGestioneDispositivi(await firmaToken(env, { scopo: 'gestione-dispositivi', id: gestione, t: Date.now() })));
    return new Response(JSON.stringify({ errore: MSG.limite[linguaAccount(lingua)](), limite: true, gestione: true, dispositivi: g.dispositivi, max: MAX_DISPOSITIVI }), { status: 403, headers: h });
  }
  h.append('set-cookie', cookieGestioneDispositivi('', 0));
  h.append('set-cookie', await apriSessione(env, email, versione, id, r.nonce));
  ctx.waitUntil(segnaDopoFermo(env, req, esito).catch(() => {}));
  return new Response('{"ok":true}', { headers: h });
}
async function tokenSessione(env, req) {
  const t = leggiCookie(req, 'sessione');
  const dati = t ? await leggiToken(env, t) : null;
  return dati && !dati.scopo ? dati : null;
}
// Utente collegato, con le materie sbloccate (una lettura dell'archivio).
async function utenteCollegato(env, req) {
  const t = await tokenSessione(env, req);
  if (!t?.e) return null;
  return aDO(env, '/sessione', { email: t.e, versione: t.v, dispositivo: t.d, nonce: t.g });
}

// Nome mostrato in testata: quello scelto dallo studente, altrimenti la parte dell'email prima della @.
const pulisciNome = (n) => String(n || '').replace(/[<>"\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
// Solo il nome (la prima parola), con l'iniziale maiuscola. Se lo studente non l'ha scritto
// si ricava dall'email (worker/nomi.mjs); se nemmeno lì si trova, si legge «Account».
const nomeVisibile = (io) => {
  const n = String(io.nome || '').trim().split(/\s+/)[0] || '';
  return n ? n[0].toUpperCase() + n.slice(1) : (nomeDallEmail(io.email) || 'Account');
};
const json = (dati, stato = 200, intestazioni = {}) => new Response(JSON.stringify(dati), { status: stato, headers: { 'content-type': 'application/json', ...intestazioni } });

// ---------- email per il recupero della password (Resend) ----------
const DURATA_RECUPERO = 60 * 60 * 1000; // il link vale un'ora
const TESTI_RECUPERO = {
  fr: {
    nonAttivo: 'La réinitialisation automatique est indisponible pour le moment. Contacte l’assistance.',
    limiteIndirizzo: 'Nous t’avons récemment envoyé un lien. Vérifie ta boîte de réception et tes courriers indésirables, ou réessaie dans quelques minutes.',
    limiteSito: 'Nous avons atteint la limite d’envois pour aujourd’hui. Réessaie demain ou contacte l’assistance.',
    invioFallito: 'Impossible d’envoyer l’e-mail. Réessaie dans quelques minutes ou contacte l’assistance.',
    linkScaduto: 'Ce lien a expiré ou a déjà été utilisé. Demande un nouveau lien depuis la page de connexion.',
    oggetto: 'Réinitialise ton mot de passe Ripetizioni di Analisi',
    corpo: (link) => [
      'Bonjour,',
      'Tu as demandé un nouveau mot de passe pour ton compte sur ripetizionidianalisi.com.',
      'Ouvre ce lien dans l’heure pour choisir un nouveau mot de passe.',
      link,
      'Si tu n’as pas fait cette demande, tu peux ignorer cet e-mail.',
      'Carmine',
    ],
    bottone: 'Choisir un nouveau mot de passe',
  },
  es: {
    nonAttivo: 'El restablecimiento automático no está disponible en este momento. Ponte en contacto con el equipo de ayuda.',
    limiteIndirizzo: 'Hace poco te enviamos un enlace. Revisa tu bandeja de entrada y la carpeta de correo no deseado, o vuelve a intentarlo en unos minutos.',
    limiteSito: 'Hemos alcanzado el límite de envíos de hoy. Vuelve a intentarlo mañana o ponte en contacto con el equipo de ayuda.',
    invioFallito: 'No se pudo enviar el correo. Vuelve a intentarlo en unos minutos o ponte en contacto con el equipo de ayuda.',
    linkScaduto: 'Este enlace ha caducado o ya se ha utilizado. Solicita uno nuevo en la página de acceso.',
    oggetto: 'Restablece tu contraseña de Ripetizioni di Analisi',
    corpo: (link) => [
      'Hola,',
      'Has solicitado una nueva contraseña para tu cuenta en ripetizionidianalisi.com.',
      'Abre este enlace en el plazo de una hora para crear una nueva contraseña.',
      link,
      'Si no has hecho esta solicitud, puedes ignorar este correo.',
      'Carmine',
    ],
    bottone: 'Crear una nueva contraseña',
  },
  de: {
    nonAttivo: 'Die automatische Wiederherstellung ist derzeit nicht verfügbar. Wende dich an den Support.',
    limiteIndirizzo: 'Wir haben dir vor Kurzem einen Link geschickt. Schau im Postfach und im Spam-Ordner nach oder versuch es in ein paar Minuten erneut.',
    limiteSito: 'Heute wurden zu viele E-Mails verschickt. Versuch es morgen erneut oder wende dich an den Support.',
    invioFallito: 'Die E-Mail konnte nicht gesendet werden. Versuch es in ein paar Minuten erneut oder wende dich an den Support.',
    linkScaduto: 'Dieser Link ist abgelaufen oder wurde bereits verwendet. Fordere auf der Anmeldeseite einen neuen Link an.',
    oggetto: 'Neues Passwort für Ripetizioni di Analisi',
    corpo: (link) => [
      'Hallo,',
      'du hast ein neues Passwort für dein Konto auf ripetizionidianalisi.com angefordert.',
      'Öffne diesen Link innerhalb einer Stunde, um ein neues Passwort festzulegen.',
      link,
      'Wenn du diese Anfrage nicht gestellt hast, kannst du die E-Mail ignorieren.',
      'Carmine',
    ],
    bottone: 'Neues Passwort festlegen',
  },
  it: {
    nonAttivo: 'Il recupero automatico non è ancora attivo. Scrivimi dalla pagina Contatti e ti imposto una nuova password.',
    limiteIndirizzo: 'Ti ho già mandato un link da poco. Controlla la posta, anche nella cartella spam, oppure riprova tra qualche minuto.',
    limiteSito: 'Oggi sono state inviate troppe email. Riprova domani, oppure scrivimi dalla pagina Contatti.',
    invioFallito: 'Non sono riuscito a inviare l’email. Riprova tra qualche minuto, oppure scrivimi dalla pagina Contatti.',
    linkScaduto: 'Questo link non è più valido: è scaduto oppure è già stato usato. Chiedine uno nuovo dalla pagina di accesso.',
    oggetto: 'Nuova password per Ripetizioni di Analisi',
    corpo: (link) => [
      'Ciao,',
      'hai chiesto di impostare una nuova password per il tuo account su ripetizionidianalisi.com.',
      'Per sceglierla apri questo link, valido per un’ora:',
      link,
      'Se non sei stato tu, ignora questa email: la password attuale resta la stessa.',
      'Carmine',
    ],
    bottone: 'Scegli la nuova password',
  },
  en: {
    nonAttivo: 'Automatic recovery is not active yet. Message me from the Contact page and I will set a new password for you.',
    limiteIndirizzo: 'I sent you a link a short while ago. Check your inbox, including the spam folder, or try again in a few minutes.',
    limiteSito: 'Too many emails have been sent today. Try again tomorrow, or message me from the Contact page.',
    invioFallito: 'I could not send the email. Try again in a few minutes, or message me from the Contact page.',
    linkScaduto: 'This link is no longer valid: it has expired or has already been used. Request a new one from the login page.',
    oggetto: 'New password for Ripetizioni di Analisi',
    corpo: (link) => [
      'Hello,',
      'you asked to set a new password for your account on ripetizionidianalisi.com.',
      'To choose it, open this link, valid for one hour:',
      link,
      'If it was not you, ignore this email: your current password stays the same.',
      'Carmine',
    ],
    bottone: 'Choose the new password',
  },
};
async function inviaEmailRecupero(env, destinatario, link, l) {
  const T = TESTI_RECUPERO[l];
  const [saluto, chiesto, , , nonTu] = T.corpo(link);
  const messaggio = componiEmail({
    lingua: l, subject: T.oggetto,
    titolo: l === 'fr' ? 'Réinitialise ton mot de passe' : l === 'es' ? 'Restablece tu contraseña' : l === 'de' ? 'Passwort zurücksetzen' : l === 'en' ? 'Reset your password' : 'Imposta una nuova password',
    categoria: l === 'fr' ? 'Sécurité du compte' : l === 'es' ? 'Seguridad de la cuenta' : l === 'de' ? 'Kontosicherheit' : l === 'en' ? 'Account security' : 'Sicurezza dell’account',
    anteprima: l === 'fr' ? 'Le lien est valable une heure.' : l === 'es' ? 'El enlace es válido durante una hora.' : l === 'de' ? 'Der Link ist eine Stunde gültig.' : l === 'en' ? 'Your link is valid for one hour.' : 'Il link è valido per un’ora.',
    righe: [saluto, chiesto], dopo: [nonTu],
    scheda: { valore: l === 'fr' ? 'Valable une heure' : l === 'es' ? 'Válido durante una hora' : l === 'de' ? 'Eine Stunde gültig' : l === 'en' ? 'Valid for one hour' : 'Valido per un’ora' },
    pulsante: [T.bottone, link],
  });
  return (await inviaEmailResend(env, destinatario, messaggio, undefined, 'recupero-password')).ok;
}

// ---------- domande a tempo ----------
// I dati (testo, risposte, posizione della corretta, spiegazione) sono file statici generati alla build
// in /dati-domande/, letti solo qui dentro: dal browser quell'indirizzo non è raggiungibile.
const cacheDomande = {};
const linguaDi = (x) => (x === 'en' ? 'en' : 'it');
const linguaQuiz = linguaAccount;
async function domandeDi(env, materia, lingua = 'it') {
  if (!/^[a-z0-9-]+$/.test(materia || '')) return null;
  const chiave = `${lingua}/${materia}`;
  if (!cacheDomande[chiave]) {
    const base = `https://interno/dati-domande/${lingua === 'it' ? '' : lingua + '/'}${materia}`;
    const r = await env.ASSETS.fetch(new Request(`${base}.json`));
    if (!r.ok) return lingua === 'en' ? domandeDi(env, materia, 'it') : null;
    const dati = await r.json();
    // Le materie più pesanti sono divise in pezzi `<materia>--2.json` … (partiDomande in src/lib/domande.ts).
    if (dati.parti > 1) {
      const pezzi = await Promise.all(Array.from({ length: dati.parti - 1 }, async (_, i) => {
        const p = await env.ASSETS.fetch(new Request(`${base}--${i + 2}.json`));
        if (!p.ok) throw new Error(`Domande: manca il pezzo ${i + 2} di ${lingua}/${materia}`);
        return p.json();
      }));
      for (const p of pezzi) Object.assign(dati.argomenti, p.argomenti);
      delete dati.parti;
    }
    cacheDomande[chiave] = dati;
  }
  return cacheDomande[chiave];
}
// Titoli degli argomenti per lo Studio guidato (materie guidate e Precorso).
let titoliGuidatiCache = null;
function titoliGuidati() {
  if (titoliGuidatiCache) return titoliGuidatiCache;
  const t = {};
  // Materie guidate e materie da cui prendono le basi (Precorso, Analisi 1 per Analisi 2).
  const servono = new Set(['precorso', ...materieGuidate(), ...materieDelleBasi()]);
  t.nomi = {};
  for (const m of MATERIE) if (servono.has(m.slug)) {
    t[m.slug] = Object.fromEntries((m.argomenti || []).map((a) => [a.slug, a.titolo]));
    t.nomi[m.slug] = m.slug === 'precorso' ? 'Precorso' : (m.breve || m.titolo);
  }
  return (titoliGuidatiCache = t);
}
const cacheRisposte = {};
async function risposteDi(env, materia) {
  if (!(materia in cacheRisposte)) {
    const r = await env.ASSETS.fetch(new Request(`https://interno/dati-risposte/${materia}.json`));
    // Nel file gli infiniti sono scritti "+inf" e "-inf" (JSON non li ha): qui tornano numeri.
    cacheRisposte[materia] = r.ok ? JSON.parse(await r.text(), (_k, v) => (v === '+inf' ? Infinity : v === '-inf' ? -Infinity : v)) : null;
  }
  return cacheRisposte[materia];
}
let cacheCatalogo = null; // { materia: [argomenti con domande] }
async function catalogoDomande(env) {
  if (!cacheCatalogo) {
    const r = await env.ASSETS.fetch(new Request('https://interno/dati-domande/indice.json'));
    if (!r.ok) return {};
    cacheCatalogo = await r.json();
  }
  return cacheCatalogo;
}

async function catalogoPremi(env) {
  return { ...(await catalogoDomande(env)), ...universityTimedTopics, ...highSchoolTimedTopics };
}

async function eseguiInvii(env, giornaliero) {
  const [catalogo, prove] = await Promise.all([
    catalogoDomande(env).catch(() => ({})),
    env.ASSETS.fetch(new Request('https://interno/dati-email/prove.json'))
      .then((r) => r.ok ? r.json() : {}).catch(() => ({})),
  ]);
  const r = await aDO(env, '/em-esegui', { giornaliero, catalogo, prove });
  if (giornaliero) await inviaCodaPromemoria(env, aDO, firmaToken, catalogo);
  if (r.inviati) console.log('email automatiche', JSON.stringify(r));
}

async function salvaPreferenzeEmail(env, email, c, lingua) {
  // Le preferenze dell'account riguardano solo i promemoria: il consenso alle offerte dato all'iscrizione
  // (26/11/2026) resta com'è e si toglie dal link in fondo alle email promozionali.
  const r = await aDO(env, '/em-salva', { email, offerte: false, mantieniOfferte: true, studio: c.studio, materia: c.materia, lingua: linguaEmail(lingua) });
  const { token, limite, ...pubbliche } = r;
  if (limite) return { ...pubbliche, errore: lingua === 'fr' ? 'La limite quotidienne de confirmations est atteinte. Réessaie demain.' : lingua === 'de' ? 'Die tägliche Höchstzahl an Bestätigungen ist erreicht. Versuche es morgen erneut.' : lingua === 'es' ? 'Se alcanzó el límite diario de confirmaciones. Vuelve a intentarlo mañana.' : linguaEmail(lingua) === 'en' ? 'Daily confirmation limit reached. Try again tomorrow.' : 'Limite giornaliero di conferme raggiunto. Riprova domani.' };
  if (!token) return pubbliche;
  const esito = await inviaConfermaOfferte(env, email, token, linguaEmail(lingua), firmaToken);
  if (esito.ok) return pubbliche;
  await aDO(env, '/em-conferma-fallita', { email, token });
  return { ...pubbliche, inAttesa: false, errore: lingua === 'fr' ? 'Impossible d’envoyer l’e-mail de confirmation. Réessaie demain.' : lingua === 'de' ? 'Die Bestätigungsmail konnte nicht versandt werden. Versuche es morgen erneut.' : lingua === 'es' ? 'No se pudo enviar el correo de confirmación. Vuelve a intentarlo mañana.' : linguaEmail(lingua) === 'en' ? 'The confirmation email could not be sent. Try again tomorrow.' : 'Impossibile inviare la conferma. Riprova domani.' };
}

// ---------- percorsi protetti ----------
// Le pagine tradotte usano lo stesso controllo di accesso e le vetrine della propria lingua.
function analizza(pathname) {
  let m = pathname.match(/^\/pdf\/([^/]+)\/([^/]+)\.pdf$/);
  if (m) return { materia: m[1], argomento: m[2], tipo: 'pdf', pref: '' };
  const pref = prefissoLingua(pathname);
  pathname = pathname.slice(pref.length);
  m = pathname.replace(/\.html$/, '').match(/^\/([^/]+)\/([^/]+)\/(teoria|stampa|esercizi-svolti|eserciziario|esercizi)(?:\/(\d+))?\/?$/);
  if (m) return { materia: m[1], argomento: m[2], tipo: m[3], n: m[4] ? Number(m[4]) : undefined, pref };
  // pagina singola di un teorema o di una definizione: /<materia>/<argomento>/teoria/<ancora>
  m = pathname.replace(/\.html$/, '').match(/^\/([^/]+)\/([^/]+)\/teoria\/([a-z0-9-]+)\/?$/);
  if (m) return { materia: m[1], argomento: m[2], tipo: 'voce', ancora: m[3], pref };
  return null;
}
// Le pagine cambiano a seconda di chi le guarda (ospite, iscritto, materia sbloccata): niente risposte
// "non modificata" (304), altrimenti il browser mostrerebbe la copia vista prima di accedere o di pagare.
function senzaCondizioni(req, u = req.url) {
  const h = new Headers(req.headers);
  h.delete('if-none-match'); h.delete('if-modified-since');
  return new Request(u, { method: req.method, headers: h });
}
async function rispostaVetrina(env, req, percorso) {
  const raccolta = await leggiVetrina(env.ASSETS, req.method, percorso);
  if (raccolta) return raccolta;
  // Per le vetrine non raggruppate e le build precedenti resta l'HTML di anteprima.
  const u = new URL(req.url); u.pathname = percorso; u.search = '';
  const r = await env.ASSETS.fetch(senzaCondizioni(req, u));
  return new Response(r.body, { status: r.status, headers: r.headers });
}

// ---------- Paddle ----------
async function verificaPaddle(req, corpo, segreto) {
  const firma = req.headers.get('paddle-signature') || '';
  const ts = firma.match(/ts=(\d+)/)?.[1];
  const h1 = firma.match(/h1=([0-9a-f]+)/)?.[1];
  if (!ts || !h1) return false;
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(segreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(`${ts}:${corpo}`));
  const esad = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return confrontoCostante(esad, h1);
}

async function scontoPerMateria(env, io, m, soloOfferta = false, req) {
  if (!io || !Object.hasOwn(PREZZI, m) || materieProprie(io).includes(m)) return null; // una materia in demo non è ancora sua
  let codice = null;
  try { codice = codicePromozione(req ? leggiCookie(req, 'offerta-' + m) : null); } catch { /* cookie non valido */ }
  const promo = await aDO(env, '/promo-offerta', { email: io.email, materia: m, codice });
  if (codice && promo.id === codice) return promo;
  const automatica = m === 'analisi-2' ? await aDO(env, '/em-offerta', { email: io.email, materia: m }) : {};
  if (automatica.id) return promo.id && promo.percentuale > automatica.percentuale ? promo : automatica;
  if (soloOfferta && !promo.id) return null;
  const ordinario = await scontoInvito(env, aDO, io, m) || await scontoBenvenuto(env, aDO, io);
  if (promo.id && promo.percentuale >= (ordinario?.percentuale || 0)) return promo;
  return soloOfferta ? null : ordinario;
}

// ---------- worker ----------
export default {
  // Posta in arrivo (Cloudflare Email Routing): le email «Hai ricevuto un nuovo ordine» del sito dei corsi,
  // inoltrate da Gmail, diventano righe delle entrate in dashboard (worker/entrate-esterne.mjs).
  async email(message, env, ctx) {
    // Risposte degli studenti al saluto di Carmine (worker/saluto-iscritti.mjs): si leggono in /admin/risposte.
    if (perLeRisposte(message.to)) {
      try {
        console.log('risposte al saluto', JSON.stringify(await riceviRisposta(message, env, aDO)));
      } catch (e) {
        console.error('risposte al saluto: email non letta', String(e?.message || e));
      }
      return;
    }
    try {
      const r = await riceviEmailOrdini(message, env, aDO);
      console.log('entrate esterne', JSON.stringify(r));
    } catch (e) {
      console.error('entrate esterne: email non letta', String(e?.message || e));
    }
  },
  // Cron di Cloudflare (wrangler.jsonc → triggers): ogni mattina il banco di prova di Pi.
  // Alle 16:30 UTC (17:30 in Italia d'inverno) i promemoria per tornare a studiare (worker/promemoria.mjs).
  async scheduled(evento, env, ctx) {
    if (evento.cron === CRON_AULA) {
      // Senza lezioni recenti né video appena aperti il giro si ferma alla prima lettura dell'archivio.
      ctx.waitUntil(sincronizzaAula(env, aDO).then((r) => { if (r.pdf || r.video || r.riassunti || r.accessi) console.log('aula drive', JSON.stringify(r)); })
        .catch((e) => console.log('aula drive', String(e?.message || e))));
      // Lezioni contate solo con 30 minuti passati insieme su Google Meet (worker/aula-meet.mjs).
      ctx.waitUntil(verificaLezioniMeet(env, aDO).then((r) => { if (r.controllate) console.log('aula meet', JSON.stringify(r)); })
        .catch((e) => console.log('aula meet', String(e?.message || e))));
      return;
    }
    if (evento.cron === CRON_LEZIONI) {
      ctx.waitUntil(aDO(env, '/ori-pulisci').catch(() => console.error('orientamento: pulizia rinviata')));
      ctx.waitUntil(avvisiLezioni(env, aDO, firmaToken).then((r) => { if (r.lezioni) console.log('avvisi lezioni', JSON.stringify(r)); })
        .catch((e) => console.log('avvisi lezioni', String(e?.message || e))));
      ctx.waitUntil(recuperaOrdiniDigitali(env, { aDO, dopoAcquistoMateria }).catch(() => console.error('acquisti digitali: recupero rinviato')));
      ctx.waitUntil(sincronizzaPostvendita(env, aDO).catch(() => console.error('postvendita: sincronizzazione rinviata')));
      ctx.waitUntil(eseguiInvii(env, false).catch(() => console.log('email automatiche: errore nel ciclo orario')));
      ctx.waitUntil(manutenzioneAula(env, aDO).catch((e) => console.log('aula: manutenzione', String(e?.message || e))));
      // Innovazione: giri consegnati dagli agenti e stato aggiornato per loro (worker/innovazione.mjs).
      ctx.waitUntil(sincronizzaInnovazione(env, aDO).then((r) => { if (r.giri || r.stato) console.log('innovazione', JSON.stringify(r)); })
        .catch((e) => console.log('innovazione', String(e?.message || e))));
      return;
    }
    // A ogni cron (mattina e pomeriggio): pagine nuove o cambiate segnalate ai motori con IndexNow.
    ctx.waitUntil((async () => {
      const mappa = await env.ASSETS.fetch(new Request('https://ripetizionidianalisi.com/sitemap.xml'));
      const r = await archivio(env).fetch('https://archivio/indexnow', { method: 'POST', headers: { 'content-type': 'application/xml' }, body: mappa.body });
      console.log('indexnow', await r.text());
    })().catch((e) => console.log('indexnow', String(e?.message || e))));
    if (evento.cron === CRON_PROMEMORIA) {
      ctx.waitUntil(eseguiInvii(env, true).catch(() => console.log('email automatiche: errore nel ciclo giornaliero')));
      return;
    }
    ctx.waitUntil(eseguiBanco(env, aDO, A_PAGAMENTO, PREZZI).catch((e) => console.log('banco Pi', String(e?.message || e))));
    // Analisi giornaliera indipendente dalla consegna esterna. Non pubblica modifiche.
    ctx.waitUntil(cicloInnovazione(env, aDO, { automatico: true }).catch(() => console.log('innovazione ciclo non completato')));
    // Nei giorni senza giro (martedì, giovedì, sabato) due agenti si confrontano su un'idea in coda (worker/innovazione.mjs).
    if ([2, 4, 6].includes(new Date().getUTCDay())) ctx.waitUntil(confronto(env, aDO).then((r) => console.log('innovazione confronto', JSON.stringify(r)))
      .catch((e) => console.log('innovazione confronto', String(e?.message || e))));

  },
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const p = url.pathname.replace(/\.html$/, '');
    const percorsoNormalizzato = normalizedStudyPath(url.pathname);
    const percorsoOrientamento = normalizzaPercorsoOrientamento(url.pathname);
    const orientamentoRiservato = tipoRisorsaOrientamento(percorsoNormalizzato) || tipoRisorsaOrientamento(percorsoOrientamento);
    const vendita = env.VENDITA !== '0';
    const scienzaAPagamento = vendita && A_PAGAMENTO.includes(SCIENZA_DELLE_COSTRUZIONI);
    const POST = req.method === 'POST';

    if (p === '/api/pacchetti/checkout') return json({ errore: 'Il pagamento è cambiato. Ricarica la pagina per acquistare con Stripe.' }, 410);

    // ===== un solo indirizzo per ogni pagina =====
    // Google aveva in elenco anche le versioni http:// e www. delle pagine: ora portano tutte, con un
    // reindirizzamento permanente, all'indirizzo https://ripetizionidianalisi.com (stesso percorso e parametri).
    if (url.hostname === 'www.ripetizionidianalisi.com' || (url.protocol === 'http:' && url.hostname === 'ripetizionidianalisi.com')) {
      const verso = new URL(url); verso.protocol = 'https:'; verso.hostname = 'ripetizionidianalisi.com'; verso.port = '';
      return Response.redirect(verso.toString(), req.method === 'GET' || req.method === 'HEAD' ? 301 : 308);
    }

    // Pagine, bundle e relative mappe richiedono una sessione GM verificata.
    // Il ruolo viene letto dall'archivio anche per gli accessi diretti ai file.
    if (orientamentoRiservato) {
      const negata = await proteggiOrientamento(req, env, { aDO, tokenSessione, durataSessione: DURATA_SESSIONE }, orientamentoRiservato);
      if (negata) return negata;
      req = richiestaPrivataOrientamento(req);
    }
    // «Quale corso scegliere?» sospeso (13/11/2026, richiesta di Carmine): l'indirizzo porta a «Da dove comincio?».
    if (/^\/orientamento\/universita\/?$/.test(p)) {
      return new Response(null, { status: 302, headers: { location: '/orientamento/studio', 'cache-control': 'no-store' } });
    }

    if (p.startsWith('/offerta-email/') && (req.method === 'GET' || req.method === 'HEAD')) {
      const [, , materia, valore, resto] = p.split('/');
      const codice = codicePromozione(valore);
      const lingua = url.searchParams.get('l') === 'fr' ? '/fr' : url.searchParams.get('l') === 'de' ? '/de' : url.searchParams.get('l') === 'es' ? '/es' : url.searchParams.get('l') === 'en' ? '/en' : '';
      // Offerta di 24 ore ai nuovi iscritti: vale su una materia a scelta, quindi si apre l'elenco delle materie.
      // Chi non ha fatto l'accesso passa prima da «Accedi», perché lo sconto è legato al suo account.
      if (materia === 'tutte' && codice && resto === undefined) {
        const io = await utenteCollegato(env, req).catch(() => null);
        // pagina dell'offerta (src/viste/Offerta.astro): scelta di una o più materie con il totale scontato
        const pagina = lingua === '/en' ? '/en/offerta' : lingua === '/fr' ? '/fr/offerta' : lingua === '/de' ? '/de/offerta' : lingua === '/es' ? '/es/offerta' : '/offerta';
        return new Response(null, { status: 303, headers: {
          location: io ? pagina : lingua + '/accedi?dopo=' + encodeURIComponent(pagina),
          'cache-control': 'private, no-store', 'referrer-policy': 'no-referrer' } });
      }
      if (resto !== undefined || !Object.hasOwn(PREZZI, materia) || !codice) return new Response(lingua === '/fr' ? 'Offre non valide.' : lingua === '/de' ? 'Ungültiges Angebot.' : lingua === '/es' ? 'Oferta no válida.' : 'Offerta non valida.', { status: 404 });
      return new Response(null, { status: 303, headers: {
        location: lingua + '/' + materia + '/sblocca', 'cache-control': 'private, no-store', 'referrer-policy': 'no-referrer',
        'set-cookie': 'offerta-' + materia + '=' + codice + '; Path=/; Max-Age=604800; HttpOnly; Secure; SameSite=Lax',
      } });
    }

    // Conto alla rovescia dell'offerta di 24 ore dentro le email (worker/timer-email.mjs).
    if (p === '/email/timer.gif' && (req.method === 'GET' || req.method === 'HEAD')) return rispostaTimer(url);

    // Entrate dell'altro sito, quello dei corsi (.it): pagina della dashboard (worker/entrate-esterne.mjs)
    if (p === '/admin/entrate') {
      const r = await gestisciEntrateEsterne(req, env, p, { aDO, leggiCookie, leggiToken });
      if (r) return r;
    }

    // Risposte degli studenti al saluto ai nuovi iscritti: pagina della dashboard (worker/saluto-iscritti.mjs)
    if (p === '/admin/risposte') {
      const r = await gestisciRisposte(req, env, p, { aDO, leggiCookie, leggiToken });
      if (r) return r;
    }

    // Recensioni private: richiesta allo studente e lettura in dashboard (worker/recensioni.mjs)
    if (p === '/api/recensione' || p === '/admin/recensioni') return gestisciRecensioni(req, env, p, { aDO, leggiCookie, leggiToken, utenteCollegato });

    // Innovazione: decisioni e conversazioni con gli agenti (worker/innovazione.mjs), solo dalla dashboard
    if (p === '/admin/innovazione') return gestisciInnovazione(req, env, ctx, { aDO, leggiCookie, leggiToken });

    // Prova del collegamento con Instagram per i PDF dei post (worker/pdf-post.mjs): solo dalla dashboard
    if (p === '/admin/instagram') {
      const ma = leggiCookie(req, 'admin');
      const sess = ma ? await leggiToken(env, ma) : null;
      if (!sess?.admin) return Response.redirect(`${url.origin}/admin`, 302);
      return provaInstagram(env, serviziPdfPost(env));
    }

    const versoCatalogo = versoCatalogoStudio(req, url);
    if (versoCatalogo) return versoCatalogo;

    // ===== lingua del visitatore (worker/lingua.mjs) =====
    const versoLingua = await versoLaLinguaGiusta(req, env, url);
    if (versoLingua) return versoLingua;

    const serviziAcquisto = { aDO, utenteCollegato, MATERIE, VIDEOCORSI, conMaterieDeiVideo, dopoAcquistoMateria,
      sconto: (io, materia) => scontoPerMateria(env, io, materia, false, req),
      // Offerta di 24 ore ai nuovi iscritti anche sui pacchetti di materie (riga con materia '*').
      offertaAcquisto: (io) => (io ? aDO(env, '/promo-offerta', { email: io.email, materia: '*' }) : null),
      // codice promozionale scritto nella pagina di acquisto (worker/codici-promo.mjs)
      codicePromo: (io, codice) => aDO(env, '/cp-verifica', { codice, email: io ? io.email : '' }) };
    if (p.startsWith('/api/acquisti/')) return gestisciAcquisti(req, env, p, serviziAcquisto);
    // PDF dei post di Instagram (worker/pdf-post.mjs): stato per la pagina /post-instagram e, dal 12/12/2026,
    // collegamento del profilo Instagram e controllo dei requisiti (follow e commento sotto il post).
    if (p === '/api/post-pdf' || p.startsWith('/api/post-pdf/')) {
      const senzaCopia = { 'cache-control': 'private, no-store' };
      const servizi = serviziPdfPost(env);
      const io = await utenteCollegato(env, req).catch(() => null);
      if (p === '/api/post-pdf' && req.method === 'GET') return json(await statoPdfPost(env, io, servizi), 200, senzaCopia);
      if (req.method !== 'POST') return json({ errore: 'Metodo non consentito.' }, 405, senzaCopia);
      if (!io) return json({ errore: 'accedi' }, 401, senzaCopia);
      if (p === '/api/post-pdf/collega') return json(await collegaInstagram(env, io, servizi), 200, senzaCopia);
      if (p === '/api/post-pdf/scollega') return json(await aDO(env, '/pdfpost-scollega', { email: io.email }), 200, senzaCopia);
      if (p === '/api/post-pdf/verifica') {
        const corpo = await req.json().catch(() => ({}));
        const slug = String(corpo.slug || '');
        const esito = await verificaPost(env, io, slug, servizi);
        return json(esito.ok ? { ok: true, pass: await lasciapassare(io, slug, servizi) } : esito, 200, senzaCopia);
      }
      return json({ errore: 'Non trovato.' }, 404, senzaCopia);
    }
    if (p.startsWith('/api/stripe/postvendita/') || p === '/admin/vendite-stripe' || p.startsWith('/admin/vendite-stripe/'))
      return gestisciPostvendita(req, env, p, { aDO, utenteCollegato, leggiCookie, leggiToken, json });

    // ===== lezioni individuali: prenotazione, pagamento con Stripe, Google Calendar (worker/prenotazioni.mjs) =====
    if (p.startsWith('/api/prenota/') || p === '/api/stripe/webhook' || p === '/admin/lezioni' || p.startsWith('/admin/google/')) {
      const r = await gestisciPrenotazioni(req, env, ctx, p, { aDO, firmaToken, leggiToken, json, leggiCookie, emailValida, normalizza,
        altriEventiStripe: async (ev) => (await webhookAula(env, aDO, ev)) || (await eventoDigitale(env, serviziAcquisto, ev)) || (await webhookPostvendita(env, ev, { aDO })) });
      if (r) return r;
    }

    // ===== corsi di gruppo: iscrizioni, tracce d'esame, elenco per Carmine (worker/gruppi.mjs) =====
    if (p.startsWith('/api/gruppi/') || p === '/admin/gruppi' || p === '/admin/gruppi.csv' || p.startsWith('/admin/gruppi/')) {
      const r = await gestisciGruppi(req, env, ctx, p, { aDO, archivio, firmaToken, leggiToken, json, leggiCookie, emailValida, normalizza });
      if (r) return r;
    }

    // ===== Aula: pannello /admin/aula, pagine degli studenti /aula, SMS della banca (worker/aula.mjs) =====
    if (p === '/aula' || p.startsWith('/aula/') || p.startsWith('/api/aula/') || p === '/admin/aula' || p.startsWith('/admin/aula/')) {
      const r = await gestisciAula(req, env, ctx, p, { aDO, firmaToken, leggiToken, json, leggiCookie, emailValida, normalizza,
        utenteCollegato: (richiesta) => utenteCollegato(env, richiesta) });
      if (r) return r;
    }

    // ===== invita un amico: link personale, sconto del 15% a entrambi (worker/inviti.mjs) =====
    // offerta di 24 ore ai nuovi iscritti dell'account collegato (pagina /offerta)
    if (p === '/api/offerta-24h' && req.method === 'GET') {
      const io = await utenteCollegato(env, req);
      const o = io ? await aDO(env, '/promo-offerta', { email: io.email, materia: '*' }) : {};
      return json(o.id ? { percentuale: o.percentuale, scade: o.scade } : {}, 200, { 'cache-control': 'private, no-store' });
    }
    if ((p === '/api/email/offerta' || p === '/api/sconto') && req.method === 'GET') {
      const io = await utenteCollegato(env, req), m = url.searchParams.get('materia');
      const offerta = await scontoPerMateria(env, io, m, p === '/api/email/offerta', req);
      return json(offerta || {}, 200, { 'cache-control': 'private, no-store' });
    }
    if (p.startsWith('/invito/') || p === '/api/invito') {
      const r = await gestisciInviti(req, env, ctx, p, { aDO, json, utenteCollegato, leggiCookie });
      if (r) return r;
    }

    // ===== sconto di benvenuto: riga nella pagina Sblocca, elenco per Carmine (worker/benvenuto.mjs) =====
    if (p === '/api/benvenuto' || p === '/admin/benvenuto' || p === '/admin/benvenuto.csv') {
      const r = await gestisciBenvenuto(req, env, ctx, p, { aDO, json, leggiCookie, leggiToken, utenteCollegato });
      if (r) return r;
    }

    // ===== codici promozionali: pagina della dashboard (worker/codici-promo.mjs) =====
    if (p === '/admin/codici') {
      const r = await gestisciCodiciPromo(req, env, p, { aDO, leggiCookie, leggiToken });
      if (r) return r;
    }

    // ===== regali: apertura del regalo con il codice, elenco per Carmine (worker/regali.mjs) =====
    // «Regala una materia» tolta da Carmine il 27/12/2026: i vecchi link alla pagina portano alla home
    if (p === '/regala' || p === '/regala/') return Response.redirect(url.origin + '/', 302);
    if (p === '/api/regalo' || p === '/api/regalo/riscatta' || p === '/admin/regali') {
      const r = await gestisciRegali(req, env, p, { aDO, utenteCollegato, leggiCookie, leggiToken });
      if (r) return r;
    }

    // ===== prova di Semrush: pagina per Carmine (worker/prova-semrush.mjs) =====
    if (p === '/admin/semrush') {
      const r = await gestisciProvaSemrush(req, env, ctx, p, { leggiCookie, leggiToken });
      if (r) return r;
    }

    // ===== sfide tra studenti: leghe settimanali, duelli, percentile delle simulazioni (worker/sfide.mjs) =====
    if (p === '/api/lega' || p === '/api/lega/gm' || p === '/api/lega/nome' || p === '/api/lega/avvisi' || p.startsWith('/api/duelli/') || p === '/api/simulazione/esito') {
      const r = await gestisciSfide(req, env, ctx, p, {
        json, aDO, utenteCollegato, catalogoDomande, domandeDi, linguaDi,
        materieQuizRiservate: [scienzaAPagamento && SCIENZA_DELLE_COSTRUZIONI, vendita && BOCCONI.slug].filter(Boolean),
      });
      if (r) return r;
    }

    // ===== compatibilità con il tuo esame: lettura del compito, confronto con il materiale (worker/compatibilita.mjs) =====
    if (p.startsWith('/api/compatibilita/') || p === '/admin/esami' || p.startsWith('/admin/esami/') || p.startsWith('/dati-compatibilita/')) {
      const r = await gestisciCompatibilita(req, env, ctx, p, { aDO, archivio, json, utenteCollegato, catalogoDomande, leggiCookie, leggiToken });
      if (r) return r;
    }

    // ===== account =====
    // I moduli che non hanno un parametro lingua ereditano la lingua della pagina del sito.
    const linguaRichiesta = url.searchParams.get('l') || url.searchParams.get('lingua');
    const provenienza = req.headers.get('referer') || '';
    const nellaLingua = (l) => {
      if (linguaRichiesta) return linguaRichiesta === l;
      const base = url.origin + '/' + l;
      return provenienza === base || provenienza.startsWith(base + '/') || provenienza.startsWith(base + '?');
    };
    const richiestaFr = nellaLingua('fr'), richiestaDe = nellaLingua('de'), richiestaEs = nellaLingua('es'), richiestaEn = nellaLingua('en');
    if (percorsoNormalizzato === '/api/orientamento' || percorsoOrientamento === '/api/orientamento') {
      return gestisciOrientamento(req, env, { aDO, json, tokenSessione, durataSessione: DURATA_SESSIONE });
    }
    if (p === '/api/dispositivi' || p.startsWith('/api/dispositivi/')) {
      const risposta = await gestisciDispositivi(req, env, p, { aDO, json, tokenSessione, leggiToken, leggiCookie, cookieDispositivo, apriSessione });
      if (POST && p === '/api/dispositivi/sostituisci' && risposta.ok) {
        ctx.waitUntil(segnaDopoFermo(env, req, 'accesso').catch(() => {}));
      }
      return risposta;
    }
    if (p === '/api/email/preferenze' && (req.method === 'GET' || POST)) {
      const io = await utenteCollegato(env, req).catch(() => null);
      if (!io) return json({ errore: richiestaEn ? 'Sign in to view your preferences.' : richiestaFr ? 'Connecte-toi pour consulter tes préférences.' : richiestaDe ? 'Melde dich an, um deine Einstellungen zu sehen.' : richiestaEs ? 'Inicia sesión para consultar tus preferencias.' : 'Accesso richiesto.' }, 401, { 'cache-control': 'no-store' });
      if (!POST) return json(await aDO(env, '/em-preferenze', { email: io.email }), 200, { 'cache-control': 'no-store' });
      if (req.headers.get('origin') !== url.origin) return json({ errore: richiestaEn ? 'Invalid request.' : richiestaFr ? 'Demande non valide.' : richiestaDe ? 'Ungültige Anfrage.' : richiestaEs ? 'Solicitud no válida.' : 'Richiesta non valida.' }, 403);
      const c = await req.json().catch(() => null);
      if (!c || typeof c.offerte !== 'boolean' || typeof c.studio !== 'boolean') return json({ errore: richiestaEn ? 'Invalid preferences.' : richiestaFr ? 'Préférences non valides.' : richiestaDe ? 'Ungültige Einstellungen.' : richiestaEs ? 'Preferencias no válidas.' : 'Preferenze non valide.' }, 400);
      return json(await salvaPreferenzeEmail(env, io.email, c, linguaAccount(c.lingua || (richiestaFr ? 'fr' : richiestaDe ? 'de' : richiestaEs ? 'es' : richiestaEn ? 'en' : 'it'))), 200, { 'cache-control': 'no-store' });
    }
    if (p === '/api/registrati' && POST) {
      const { email: e, password, lingua, nome, corso: corsoDato, benvenuto, pagina, offerte } = await req.json().catch(() => ({}));
      const email = normalizza(e);
      const corso = typeof corsoDato === 'string' ? corsoDato.replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 120) || null : null;
      if (!emailValida(email)) return json({ errore: lingua === 'en' ? 'Enter a valid email address.' : lingua === 'fr' ? 'Saisis une adresse e-mail valide.' : lingua === 'es' ? 'Introduce una dirección de correo válida.' : lingua === 'de' ? 'Gib eine gültige E-Mail-Adresse ein.' : 'Scrivi un indirizzo email valido.' }, 400);
      if (typeof password !== 'string' || password.length < 8 || password.length > 200) return json({ errore: lingua === 'en' ? 'Your password must be between 8 and 200 characters long.' : lingua === 'fr' ? 'Le mot de passe doit contenir entre 8 et 200 caractères.' : lingua === 'es' ? 'La contraseña debe tener entre 8 y 200 caracteres.' : lingua === 'de' ? 'Das Passwort muss zwischen 8 und 200 Zeichen lang sein.' : 'La password deve avere almeno 8 caratteri.' }, 400);
      const sale = nuovoSale();
      const hash = await hashPassword(password, sale);
      const fonte = (leggiCookie(req, 'fonte') || '').slice(0, 60) || null;
      const fonteConversione = fonteIscrizione(req, fonte);
      const r = await aDO(env, '/utente-crea', { email, hash, sale, iterazioni: ITERAZIONI_PBKDF2, nome: pulisciNome(nome), fonte, fonteConversione, campagna: campagnaIscrizione(req), corso, lingua });
      if (!r.ok) return json({ errore: lingua === 'en' ? 'An account already exists for this email. Please sign in.' : lingua === 'fr' ? 'Un compte est déjà associé à cette adresse. Connecte-toi.' : lingua === 'es' ? 'Ya existe una cuenta con este correo. Inicia sesión.' : lingua === 'de' ? 'Es gibt bereits ein Konto mit dieser E-Mail-Adresse. Melde dich an.' : 'Esiste già un account con questa email. Accedi.', esiste: true }, 409);
      // arrivato con il link d'invito di un altro studente: 15% sul primo acquisto di una materia
      const invito = leggiCookie(req, 'invito');
      if (invito) await registraInvitato(env, aDO, email, invito).catch((e) => console.log('inviti: registrazione', String(e)));
      // account creato dalla barra in basso: 10% sul primo acquisto di una materia (worker/benvenuto.mjs)
      if (benvenuto === true) await aDO(env, '/bv-registra', { email, pagina: String(pagina || '') }).catch(() => {});
      // casella facoltativa «Voglio ricevere via email offerte e sconti…» (src/components/ConsensoOfferte.astro)
      if (offerte === true) await aDO(env, '/em-consenso-iscrizione', { email }).catch(() => console.log('consenso offerte non registrato'));
      return entraDaDispositivo(env, req, email, r.versione, lingua, ctx, 'iscrizione');
    }
    if (p === '/api/accedi' && POST) {
      const { email: e, password, lingua } = await req.json().catch(() => ({}));
      const email = normalizza(e);
      const u = emailValida(email) ? await aDO(env, '/utente', { email }) : null;
      const sbagliato = () => json({ errore: lingua === 'en' ? 'Incorrect email or password.' : lingua === 'fr' ? 'L’adresse e-mail ou le mot de passe est incorrect.' : lingua === 'es' ? 'El correo o la contraseña son incorrectos.' : lingua === 'de' ? 'Die E-Mail-Adresse oder das Passwort ist falsch.' : 'Email o password non corrette.' }, 401);
      if (!u || typeof password !== 'string') return sbagliato();
      if (u.bloccato_fino > Date.now()) return json({ errore: lingua === 'en' ? 'Too many attempts. Try again in 15 minutes.' : lingua === 'fr' ? 'Trop de tentatives. Réessaie dans 15 minutes.' : lingua === 'es' ? 'Demasiados intentos. Vuelve a intentarlo en 15 minutos.' : lingua === 'de' ? 'Zu viele Versuche. Versuch es in 15 Minuten erneut.' : 'Troppi tentativi. Riprova tra un quarto d’ora.' }, 429);
      const ok = confrontoCostante(await hashPassword(password, u.sale, u.iterazioni), u.hash);
      // Account sospeso dalla dashboard: il messaggio compare solo a chi ha scritto la password giusta,
      // così dal modulo non si scopre lo stato di un account altrui. L'accesso non viene registrato.
      if (ok && u.sospeso) return json(messaggioSospeso(linguaAccount(lingua)), 403, { 'cache-control': 'no-store' });
      ctx.waitUntil(aDO(env, '/utente-esito-login', { email, ok, lingua }));
      if (!ok) return sbagliato();
      return entraDaDispositivo(env, req, email, u.versione, lingua, ctx);
    }
    if (p === '/api/esci' && POST) {
      const t = await tokenSessione(env, req);
      if (t?.e && t.d) await aDO(env, '/dispositivo-rimuovi', { email: t.e, id: t.d, versione: t.v, nonce: t.g, verifica: true });
      const h = new Headers({ 'content-type': 'application/json' });
      h.append('set-cookie', cookieSessione('', 0));
      h.append('set-cookie', 'accesso=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax');
      return new Response('{"ok":true}', { headers: h });
    }
    if (p === '/api/io') {
      const io = await utenteCollegato(env, req);
      if (!io) return json({ errore: richiestaEn ? 'Sign in.' : richiestaFr ? 'Connecte-toi.' : richiestaDe ? 'Melde dich an.' : richiestaEs ? 'Inicia sesión.' : 'non collegato' }, 401);
      // Alle pagine `materie` dice che cosa l'account possiede (acquisto, pacchetti, «già sbloccata»):
      // le materie aperte solo in demo stanno a parte, in `demo`, con la scadenza.
      return json({ ...io, materie: materieProprie(io), livello: livelloDa(io.exp || 0, richiestaFr ? 'fr' : richiestaDe ? 'de' : richiestaEs ? 'es' : richiestaEn ? 'en' : 'it') }, 200, { 'cache-control': 'no-store, private' });
    }
    // Lo studente ha visto l'avviso «Prova terminata» di una demo scaduta: non compare più.
    if (p === '/api/demo/vista' && POST) {
      const io = await utenteCollegato(env, req);
      if (!io) return json({ errore: richiestaEn ? 'Sign in.' : richiestaFr ? 'Connecte-toi.' : richiestaDe ? 'Melde dich an.' : richiestaEs ? 'Inicia sesión.' : 'non collegato' }, 401);
      const { materia } = await req.json().catch(() => ({}));
      if (typeof materia !== 'string' || !A_PAGAMENTO.includes(materia)) return json({ errore: richiestaEn ? 'Invalid course.' : richiestaFr ? 'Matière non valide.' : richiestaDe ? 'Ungültiges Fach.' : richiestaEs ? 'Asignatura no válida.' : 'Materia non valida.' }, 400);
      return json(await aDO(env, '/demo-avvisato', { email: io.email, materia }), 200, { 'cache-control': 'no-store, private' });
    }

    // ===== percorso d'acquisto: conteggi anonimi (fine dell'anteprima, tasto di acquisto premuto) =====
    // ===== persone verificate: segnale mandato dal browser dopo 2 secondi di pagina in primo piano =====
    if (POST && (p === '/api/fermo-iscrizione/mostrato' || p === '/api/fermo-iscrizione/proseguito')) {
      const headers = new Headers({ 'cache-control': 'no-store, private' });
      const ua = req.headers.get('user-agent') || '';
      if (req.headers.get('origin') === url.origin && ua && !ROBOT.test(ua) && !(await utenteCollegato(env, req))) {
        if (p.endsWith('/mostrato')) {
          const ora = Date.now(), giorno = new Date(ora).toISOString().slice(0, 10);
          const h = await improntaGiornaliera(req, giorno);
          await aDO(env, '/fermo-iscrizione', { giorno, h, evento: 'mostrato' });
          const riferimento = await firmaToken(env, { scopo: COOKIE_FERMO, giorno, h, t: ora });
          headers.append('set-cookie', `${COOKIE_FERMO}=${riferimento}; Path=/; Max-Age=${DURATA_FERMO}; HttpOnly; Secure; SameSite=Lax`);
        } else {
          await segnaDopoFermo(env, req, 'proseguito');
        }
      }
      return new Response(null, { status: 204, headers });
    }
    if (p === '/api/presenza' && POST) {
      const ua = req.headers.get('user-agent') || '';
      if (ua && !ROBOT.test(ua) && (req.headers.get('sec-fetch-site') || 'same-origin') === 'same-origin') {
        const adesso = new Date();
        const giorno = adesso.toISOString().slice(0, 10);
        // stessa impronta del conteggio delle visite (giorno, indirizzo, browser): i due numeri si confrontano persona per persona
        const h = await improntaGiornaliera(req, giorno);
        ctx.waitUntil(aDO(env, '/presenza', { giorno, h, mobile: /Mobi|Android|iPhone|iPad/i.test(ua), minuto: adesso.getUTCHours() * 60 + adesso.getUTCMinutes() }).catch(() => {}));
      }
      return new Response(null, { status: 204 });
    }

    if (p === '/api/evento' && POST) {
      const ua = req.headers.get('user-agent') || '';
      const { e, m } = await req.json().catch(() => ({}));
      const materiaValida = typeof m === 'string' && (e === 'sg-clic' ? materieGuidate().includes(m) : (Object.hasOwn(PREZZI, m) || VIDEOCORSI.some((v) => 'video-' + v.slug === m)));
      // Guida per l'esame: «pe-…» (guida aperta, schermate raggiunte, risultato, «Sì, lo voglio», pagamento, invito).
      const guidaEsame = typeof e === 'string' && Object.hasOwn(PREZZI, m)
        && /^pe-(aperto|da-orientamento|guida|accesso|acquisto|invito|invito-si|invito-no|f-(corso|data|prova|programma|scuola|basi|studio|capitoli|tempo))$/.test(e);
      // Tutorial del sito: «tu-…», con la materia da cui è partito oppure «home». Gli account GM non si contano.
      if (ua && !ROBOT.test(ua) && eventoTutorial(e) && typeof m === 'string' && (m === 'home' || MATERIE.some((x) => x.attiva && x.slug === m))) {
        ctx.waitUntil((async () => {
          if (leggiCookie(req, 'sessione') && (await utenteCollegato(env, req))?.gm) return;
          await aDO(env, '/evento', { giorno: new Date().toISOString().slice(0, 10), evento: e, materia: m });
        })().catch(() => {}));
      }
      if (ua && !ROBOT.test(ua) && (e === 'fine-anteprima' || e === 'tasto' || e === 'sg-clic' || e === 'ap-clic' || guidaEsame) && materiaValida) {
        ctx.waitUntil(aDO(env, '/evento', { giorno: new Date().toISOString().slice(0, 10), evento: e, materia: m }).catch(() => {}));
      }
      return new Response(null, { status: 204 });
    }

    // ===== segnalazioni di errori dalle pagine di studio =====
    if (p === '/api/segnala' && POST) {
      const b = await req.json().catch(() => ({}));
      const pulisci = (x, n) => (typeof x === 'string' ? x.replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n) : '');
      const testo = pulisci(b.testo, 2000), pagina = pulisci(b.pagina, 300);
      const fr = /^\/fr(\/|$)/.test(pagina);
      const de = /^\/de(\/|$)/.test(pagina);
      const es = /^\/es(\/|$)/.test(pagina);
      const en = /^\/en(\/|$)/.test(pagina);
      if (testo.length < 5 || !pagina.startsWith('/')) return json({ errore: fr ? 'Décris l’erreur en quelques mots.' : de ? 'Beschreibe den Fehler bitte in ein paar Worten.' : es ? 'Escribe unas palabras sobre el error.' : en ? 'Write at least a few words.' : 'Scrivi almeno qualche parola.' }, 400);
      const io = await utenteCollegato(env, req).catch(() => null);
      const emailData = normalizza(pulisci(b.email, 200));
      const email = io?.email || (emailValida(emailData) ? emailData : null);
      const impronta = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${req.headers.get('cf-connecting-ip') || ''}|${req.headers.get('user-agent') || ''}`));
      const chi = io?.email || [...new Uint8Array(impronta).slice(0, 8)].map((x) => x.toString(16).padStart(2, '0')).join('');
      const r = await aDO(env, '/segnala', { giorno: new Date().toISOString().slice(0, 10), chi, pagina, titolo: pulisci(b.titolo, 200), punto: pulisci(b.punto, 200), testo, email });
      if (!r.ok) return json({ errore: fr ? 'Tu as atteint la limite quotidienne de signalements. Écris à Carmine sur WhatsApp.' : de ? 'Du hast das Tageslimit für Meldungen erreicht. Schreibe Carmine über WhatsApp.' : es ? 'Has alcanzado el límite de avisos de hoy. Escribe a Carmine por WhatsApp.' : en ? 'Too many reports today: please write to Carmine on WhatsApp.' : 'Troppe segnalazioni oggi: scrivi a Carmine su WhatsApp.' }, 429);
      return json({ ok: true });
    }

    // ===== livelli e punti esperienza =====
    const percorsoStudio = normalizedStudyPath(url.pathname);
    if (percorsoStudio.startsWith('/dati-domande/') || percorsoStudio.startsWith('/dati-risposte/') || percorsoStudio.startsWith('/dati-vetrine/'))
      return new Response('non trovato', { status: 404 });
    // Verifica della risposta di un esercizio da fare: il risultato resta nel Worker, al browser arriva solo l'esito.
    if (p === '/api/verifica' && POST) {
      const { id, risposta, lingua } = await req.json().catch(() => ({}));
      const en = lingua === 'en';
      const [materia, argomento, n] = String(id || '').split('/');
      // Una risposta (testo) oppure, negli esercizi con più caselle, un elenco: testi, o righe di testi per le matrici.
      const breve = (x, max) => typeof x === 'string' && x.length <= max;
      const valida = typeof risposta === 'string' ? risposta.length <= 200
        : Array.isArray(risposta) && risposta.length <= 30 && JSON.stringify(risposta).length <= 6000
          && risposta.every((x) => breve(x, 200) || (Array.isArray(x) && x.length <= 8 && x.every((r) => Array.isArray(r) && r.length <= 8 && r.every((y) => breve(y, 40)))));
      // Gli esercizi dell'Eserciziario hanno il numero preceduto da «e» (analisi-1/limiti/e37).
      if (!/^[a-z0-9-]+$/.test(materia || '') || !/^[a-z0-9-]+$/.test(argomento || '') || !/^e?\d+$/.test(n || '') || !valida)
        return json({ errore: lingua === 'fr' ? 'Demande non valide.' : lingua === 'de' ? 'Ungültige Anfrage.' : lingua === 'es' ? 'Solicitud no válida.' : en ? 'Invalid request.' : 'Richiesta non valida.' }, 400);
      const io = await utenteCollegato(env, req).catch(() => null);
      const idAnteprima = argomento + '/esercizi/' + n;
      if (corsoUsaRiservato(materia, io)
          && !(Number(n) === FREE_PRACTICE_EXERCISE && usStudyPreviewPage(materia, idAnteprima)))
        return rispostaCorsoUsaRiservato(materia);
      const risultati = await risposteDi(env, materia);
      const giusta = risultati?.[`${argomento}/${n}`];
      if (!giusta) return json({ errore: lingua === 'fr' ? 'La correction automatique n’est pas disponible pour cet exercice.' : lingua === 'de' ? 'Für diese Aufgabe ist keine automatische Korrektur verfügbar.' : lingua === 'es' ? 'Este ejercicio no tiene corrección automática.' : en ? 'This exercise has no automatic check.' : 'Questo esercizio non ha la verifica automatica.' }, 404);
      // Eserciziario: fuori dalla prima parte del capitolo la verifica è di chi ha la materia (ez = [libero, EXP]).
      const [ezLibero, ezPunti] = Array.isArray(giusta.ez) ? giusta.ez : [];
      if (giusta.ez && !ezLibero) {
        const protetta = (vendita && A_PAGAMENTO.includes(materia)) || conAccount(materia);
        const sbloccata = conAccount(materia) ? Boolean(io) : Boolean(io?.materie.includes(materia));
        if (protetta && !sbloccata) return json({ errore: lingua === 'fr' ? 'L’accès complet à la matière est nécessaire pour faire corriger cet exercice.' : lingua === 'de' ? 'Für die Überprüfung dieser Aufgabe benötigst du den Vollzugang zum Fach.' : lingua === 'es' ? 'Necesitas acceso completo a la asignatura para verificar este ejercicio.' : 'La verifica di questo esercizio fa parte dell’accesso completo alla materia.', codice: 'riservato' }, 403, { 'cache-control': 'no-store' });
      }
      const impronta = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${req.headers.get('cf-connecting-ip') || ''}|${req.headers.get('user-agent') || ''}`));
      const chi = io?.email || [...new Uint8Array(impronta).slice(0, 8)].map((x) => x.toString(16).padStart(2, '0')).join('');
      const giorno = new Date().toISOString().slice(0, 10);
      if (!(await aDO(env, '/verifiche-conta', { giorno, chi })).ok) return json({ errore: lingua === 'fr' ? 'Tu as effectué trop de tentatives aujourd’hui.' : lingua === 'de' ? 'Zu viele Versuche heute.' : lingua === 'es' ? 'Demasiados intentos hoy.' : en ? 'Too many attempts today.' : 'Troppi tentativi oggi.' }, 429);
      const multi = giusta.tipo === 'multi';
      if (multi !== Array.isArray(risposta)) return json({ errore: lingua === 'fr' ? 'Demande non valide.' : lingua === 'de' ? 'Ungültige Anfrage.' : lingua === 'es' ? 'Solicitud no válida.' : en ? 'Invalid request.' : 'Richiesta non valida.' }, 400);
      const piu = multi ? confrontaMulti(risposta, giusta) : null;
      const esito = multi ? piu.esito : confronta(risposta, giusta);
      const extra = multi ? { campi: piu.campi, giuste: piu.giuste } : {};
      // Con i menu (quiz, classificazioni) una risposta sbagliata toglie gli EXP: niente punti provando tutte le voci.
      const scelta = giusta.tipo === 'scelta' || (multi && giusta.campi.some((c) => c.t === 'scelta'));
      if (scelta && (esito === 'sbagliata' || esito === 'parziale') && io) await aDO(env, '/liv-quiz-sbagliato', { email: io.email, id: `${materia}/${argomento}/${n}` });
      if (esito !== 'giusta' || !io) return json({ esito, ...extra }, 200, { 'cache-control': 'no-store' });
      const r = await aDO(env, '/liv-esercizio', { email: io.email, id: `${materia}/${argomento}/${n}`, materia, argomento, scelta, lingua: linguaQuiz(lingua), catalogo: await catalogoPremi(env), ...(ezPunti ? { punti: ezPunti } : {}) });
      return json({ esito, ...extra, ...r }, 200, { 'cache-control': 'no-store' });
    }
    if (p === '/api/studio' && POST) { // un minuto di studio attivo
      const io = await utenteCollegato(env, req).catch(() => null);
      if (!io) return json({ errore: richiestaEn ? 'Sign in.' : richiestaFr ? 'Connecte-toi.' : richiestaDe ? 'Melde dich an.' : richiestaEs ? 'Inicia sesión.' : 'non collegato' }, 401);
      const { materia, argomento, lingua } = await req.json().catch(() => ({}));
      if (corsoUsaRiservato(materia, io)) return rispostaCorsoUsaRiservato(materia);
      const pulito = (x) => (typeof x === 'string' && /^[a-z0-9-]{1,60}$/.test(x) ? x : null);
      return json(await aDO(env, '/liv-battito', { email: io.email, materia: pulito(materia), argomento: pulito(argomento), lingua: linguaQuiz(lingua), catalogo: await catalogoPremi(env) }));
    }
    // ===== Studio guidato (test adattivo sulle lacune, anteprima riservata ai GM: worker/studio-guidato.mjs) =====
    if (p === '/api/studio-guidato' || p === '/api/studio-guidato/inizia' || p === '/api/studio-guidato/rispondi' || p === '/api/studio-guidato/racconto' || p === '/api/studio-guidato/capisci' || p === '/api/studio-guidato/rivendica') {
      const corpo = POST ? (await req.json().catch(() => null) || {}) : {};
      const lingua = linguaQuiz(POST ? corpo.lingua : url.searchParams.get('lingua'));
      const fr = lingua === 'fr', de = lingua === 'de', es = lingua === 'es', en = lingua === 'en';
      const disponibile = (m) => materieGuidate().includes(m) && (!es || guidatoEs(m)) && (!de || guidatoDe(m)) && (!fr || guidatoFr(m));
      // Storico, ricontrollo e commento del test rimangono nella lingua della sessione.
      const storicoDi = (m) => en || es || de || fr ? lingua + '/' + m : m;
      const io = await utenteCollegato(env, req).catch(() => null);
      const nessunaCache = { 'cache-control': 'no-store' };
      // Gerarchia «Porta socchiusa» (scelta di Carmine del 15/11/2026): l'ospite fa il test (inizia, rispondi),
      // ma diagnosi e percorso si vedono solo con un account, anche gratuito. «Cosa ti blocca?» (Claude), commento di Pi
      // e ricontrollo restano agli iscritti. Con STUDIO_GUIDATO_OSPITI diverso da "1" si torna al test solo per iscritti.
      const ospiteAmmesso = env.STUDIO_GUIDATO_OSPITI === '1' && env.STUDIO_GUIDATO_TUTTI === '1';
      const ospite = !io && ospiteAmmesso && (p === '/api/studio-guidato' || p === '/api/studio-guidato/inizia' || p === '/api/studio-guidato/rispondi');
      if (!io && !ospite) return json({ errore: en ? 'Create a free account or sign in to use Guided study.' : fr ? 'Crée un compte gratuit ou connecte-toi pour utiliser l’étude guidée.' : de ? 'Erstelle ein kostenloses Konto oder melde dich an, um das geführte Lernen zu nutzen.' : es ? 'Para acceder a Estudio guiado, crea una cuenta gratuita o inicia sesión.' : 'Lo Studio guidato è riservato agli iscritti: crea un account gratuito o accedi.', codice: 'iscrizione' }, 401, nessunaCache);
      if (io && !io.gm && env.STUDIO_GUIDATO_TUTTI !== '1') return json({ errore: en ? 'The Guided study preview is restricted.' : fr ? 'L’accès à l’aperçu de l’étude guidée est restreint.' : de ? 'Der Zugriff auf die Vorschau zum geführten Lernen ist eingeschränkt.' : es ? 'La vista previa de Estudio guiado tiene acceso restringido.' : 'Lo Studio guidato è in anteprima riservata.', codice: 'riservato-gm' }, 403, nessunaCache);
      const titoli = fr ? titoliFr : de ? titoliDe : en ? titoliEn : es ? titoliEs : titoliGuidati();
      // conteggi anonimi per la dashboard (tabella eventi): test iniziati, finiti, risultati sbloccati creando l'account
      const contaSg = (evento, materia) => ctx.waitUntil(aDO(env, '/evento', { giorno: new Date().toISOString().slice(0, 10), evento, materia }).catch(() => {}));
      const chi =io ? io.email : 'ospite';
      if (ospite && p === '/api/studio-guidato') return json({ ospite: true, ultimo: null }, 200, nessunaCache);
      if (p === '/api/studio-guidato/rivendica') {
        // Dopo l'iscrizione: il test fatto da ospite (stato firmato, valido 48 ore) diventa un esito dell'account.
        if (!POST) return json({ errore: en ? 'Method not allowed.' : fr ? 'Méthode non autorisée.' : de ? 'Methode nicht erlaubt.' : es ? 'Método no permitido.' : 'Metodo non consentito.' }, 405);
        const tok = typeof corpo.chiave === 'string' ? await leggiToken(env, corpo.chiave) : null;
        if (!tok?.fine || (tok.s?.lingua ?? 'it') !== lingua || tok.e !== 'ospite' || !tok.s?.m || Date.now() - (tok.t || 0) > 48 * 3600 * 1000) return json({ errore: en ? 'This test is no longer available. You can take it again.' : fr ? 'Ce test n’est plus disponible. Tu peux le refaire.' : de ? 'Dieser Test ist nicht mehr verfügbar. Du kannst ihn wiederholen.' : es ? 'Esta prueba ya no está disponible. Puedes volver a hacerla.' : 'Il test non è più disponibile. Puoi rifarlo.' }, 400, nessunaCache);
        if (!disponibile(tok.s.m)) return json({ errore: en ? 'Course unavailable.' : fr ? 'Cette matière n’est pas disponible.' : de ? 'Dieses Fach ist nicht verfügbar.' : es ? 'Asignatura no disponible.' : 'Materia non disponibile.' }, 404, nessunaCache);
        const e = esitoGuidato(tok.s, titoli);
        contaSg('sg-rivendica', tok.s.m);
        if (e.domande) await aDO(env, '/sg-salva', { email: io.email, materia: storicoDi(tok.s.m), esito: e });
        const { storico } = await aDO(env, '/sg-storico', { email: io.email, materia: storicoDi(tok.s.m) });
        delete e.viste; delete e.risposte;
        return json({ fine: true, esito: e, progresso: progressoGuidato(storico) }, 200, nessunaCache);
      }
      if (p === '/api/studio-guidato') {
        const materia = url.searchParams.get('materia');
        if (!disponibile(materia)) return json({ errore: en ? 'Course unavailable.' : fr ? 'Cette matière n’est pas disponible.' : de ? 'Dieses Fach ist nicht verfügbar.' : es ? 'Asignatura no disponible.' : 'Materia non disponibile.' }, 404, nessunaCache);
        const { storico } = await aDO(env, '/sg-storico', { email: io.email, materia: storicoDi(materia) });
        const ultimo = storico[0] || null;
        if (ultimo) { delete ultimo.viste; delete ultimo.risposte; }
        return json({ ultimo, progresso: progressoGuidato(storico) }, 200, nessunaCache);
      }
      if (!POST) return json({ errore: en ? 'Method not allowed.' : fr ? 'Méthode non autorisée.' : de ? 'Methode nicht erlaubt.' : es ? 'Método no permitido.' : 'Metodo non consentito.' }, 405);
      if (p === '/api/studio-guidato/capisci') {
        // «Cosa ti blocca?» (P2): la frase dello studente → capitolo e abilità da verificare per prime. La frase non si salva.
        const materia = corpo.materia;
        const testo = typeof corpo.testo === 'string' ? corpo.testo.trim().slice(0, 400) : '';
        if (!disponibile(materia)) return json({ errore: en ? 'Course unavailable.' : fr ? 'Cette matière n’est pas disponible.' : de ? 'Dieses Fach ist nicht verfügbar.' : es ? 'Asignatura no disponible.' : 'Materia non disponibile.' }, 404, nessunaCache);
        if (testo.length < 4) return json({ errore: en ? 'Briefly describe what you find difficult.' : fr ? 'Explique en une phrase ce qui te pose problème.' : de ? 'Beschreibe in einem Satz, was dir schwerfällt.' : es ? 'Describe en una frase qué te cuesta entender.' : 'Scrivi in una frase che cosa ti blocca.' }, 400, nessunaCache);
        const catalogo = capitoli(materia).map((a) => ({ slug: a, titolo: titoli[materia]?.[a] || a, abilita: abilitaDi(materia, a, lingua) }));
        const r = await capisciBlocco(env, testo, catalogo, { lingua, conta: (modello, tin, tout) => aDO(env, '/sg-ia-conta', { modello, tin, tout }) });
        return json(r || { errore: en ? 'I could not identify the topic. Choose a chapter from the list.' : fr ? 'Je n’ai pas identifié le sujet. Choisis un chapitre dans la liste.' : de ? 'Ich konnte das Thema nicht erkennen. Wähle ein Kapitel aus der Liste.' : es ? 'No he podido interpretar la frase. Elige un tema de la lista.' : 'Non sono riuscito a interpretare la frase. Scegli il capitolo dall’elenco.' }, r ? 200 : 503, nessunaCache);
      }
      if (p === '/api/studio-guidato/racconto') {
        // Commento dell'IA sull'ultimo esito salvato (worker/studio-guidato-ia.mjs). Una volta per esito: poi si rilegge.
        const materia = corpo.materia;
        if (!disponibile(materia)) return json({ errore: en ? 'Course unavailable.' : fr ? 'Cette matière n’est pas disponible.' : de ? 'Dieses Fach ist nicht verfügbar.' : es ? 'Asignatura no disponible.' : 'Materia non disponibile.' }, 404, nessunaCache);
        const { storico } = await aDO(env, '/sg-storico', { email: io.email, materia: storicoDi(materia) });
        const ultimo = storico[0];
        if (!ultimo?.domande) return new Response(null, { status: 204, headers: nessunaCache });
        if (ultimo.racconto) return new Response(ultimo.racconto, { headers: { 'content-type': 'text/plain; charset=utf-8', ...nessunaCache } });
        return raccontaInStreaming(env, ultimo, {
          salva: (testo) => aDO(env, '/sg-racconto', { email: io.email, materia: storicoDi(materia), quando: ultimo.quando, testo }),
          conta: (modello, tin, tout) => aDO(env, '/sg-ia-conta', { modello, tin, tout }),
        });
      }
      let stato;
      if (p === '/api/studio-guidato/inizia') {
        const materia = corpo.materia;
        if (!disponibile(materia)) return json({ errore: en ? 'Course unavailable.' : fr ? 'Cette matière n’est pas disponible.' : de ? 'Dieses Fach ist nicht verfügbar.' : es ? 'Asignatura no disponible.' : 'Materia non disponibile.' }, 404, nessunaCache);
        // argomento = capitolo scelto dallo studente (assente: «Non so da dove iniziare»); ricontrollo = solo le lacune dell'ultimo test.
        const argomento = typeof corpo.argomento === 'string' ? corpo.argomento : null;
        const { storico } = io ? await aDO(env, '/sg-storico', { email: io.email, materia: storicoDi(materia) }) : { storico: [] };
        const viste = storico.slice(0, 3).flatMap((e) => e.viste || []);
        contaSg(io ? 'sg-inizia' : 'sg-inizia-ospite', materia);
        stato = creaStato({ materia, argomento, ricontrollo: Boolean(io) && corpo.ricontrollo === true, precedente: storico[0] || null, viste, priorita: io && Array.isArray(corpo.priorita) ? corpo.priorita.slice(0, 3) : [] });
        if (en || es || de || fr) stato.lingua = lingua;
      } else {
        const tok = typeof corpo.token === 'string' ? await leggiToken(env, corpo.token) : null;
        if (!tok?.s || (tok.s.lingua ?? 'it') !== lingua || tok.fine || tok.e !== chi || !tok.s.q) return json({ errore: en ? 'This test has expired. Start again from the course page.' : fr ? 'Ce test a expiré. Recommence depuis la page de la matière.' : de ? 'Der Test ist abgelaufen. Starte ihn auf der Kursseite neu.' : es ? 'La prueba ha caducado. Vuelve a empezar desde la página de la asignatura.' : 'Il test è scaduto. Ricomincia dalla pagina della materia.' }, 400, nessunaCache);
        stato = tok.s;
        const q = stato.q;
        const dati = await domandeDi(env, q.m, lingua);
        const d = dati?.argomenti?.[q.id.split('/')[0]]?.find((x) => x.id === q.id);
        const scelta = Number.isInteger(corpo.scelta) ? corpo.scelta : null;
        registra(stato, Boolean(d) && scelta !== null && scelta + 1 === Number(d.corretta), d ? scelta : null, scelta === null ? null : corpo.sicuro === true ? true : corpo.sicuro === false ? false : null);
      }
      const q = prossima(stato);
      if (!q) contaSg(io ? 'sg-fine' : 'sg-fine-ospite', stato.m);
      if (!q && !io) {
        // Ospite: solo quanti punti sono emersi e il primo capitolo; il resto dopo l'iscrizione (/rivendica).
        const e = esitoGuidato(stato, titoli);
        const chiave = await firmaToken(env, { s: stato, e: 'ospite', fine: true, t: Date.now() });
        const primo = e.lacune[0];
        return json({ fine: true, ospite: true, chiave, anteprima: { domande: e.domande, punti: e.lacune.length, capitolo: primo ? (primo.m !== stato.m ? `${primo.materia} · ${primo.capitolo}` : primo.capitolo) : null } }, 200, nessunaCache);
      }
      if (!q) {
        const e = esitoGuidato(stato, titoli);
        if (e.domande) await aDO(env, '/sg-salva', { email: io.email, materia: storicoDi(stato.m), esito: e });
        const { storico } = await aDO(env, '/sg-storico', { email: io.email, materia: storicoDi(stato.m) });
        delete e.viste; delete e.risposte;
        return json({ fine: true, esito: e, progresso: progressoGuidato(storico) }, 200, nessunaCache);
      }
      const domanda = domandaPubblica(q, await domandeDi(env, q.m, lingua), titoli, stato);
      if (!domanda) return json({ errore: en ? 'Question unavailable. Please try again.' : fr ? 'Cette question n’est pas disponible. Réessaie.' : de ? 'Die Frage ist nicht verfügbar. Versuche es erneut.' : es ? 'Pregunta no disponible. Vuelve a intentarlo.' : 'Domanda non disponibile. Riprova.' }, 500, nessunaCache);
      const token = await firmaToken(env, { s: stato, e: chi });
      return json({ token, domanda }, 200, nessunaCache);
    }
    if (p === '/api/domande/prossima' && POST) {
      const { materia, argomento, id, viste, recenti, lingua, livello } = await req.json().catch(() => ({}));
      const l = linguaQuiz(lingua);
      // Le domande propedeutiche del Precorso sono solo per il test adattivo.
      if (l === 'fr' && !guidatoFr(materia)) return json({ errore: 'Cette matière n’est pas disponible.' }, 404);
      if (l === 'de' && !guidatoDe(materia)) return json({ errore: 'Fach nicht verfügbar.' }, 404);
      if (l === 'es' && !guidatoEs(materia)) return json({ errore: 'Asignatura no disponible.' }, 404);
      const io = await utenteCollegato(env, req).catch(() => null);
      const usaBloccato = corsoUsaRiservato(materia, io);
      const anteprimaUsa = usaBloccato && l === 'en' && usStudyPreviewPage(materia, argomento + '/domande');
      if (usaBloccato && !anteprimaUsa) return rispostaCorsoUsaRiservato(materia);
      const personale = argomento === RIPASSO_OGGI;
      if (materia === BOCCONI.slug && vendita && !io?.materie?.includes(materia)) {
        return json({
          errore: l === 'fr' ? 'Les questions par chapitre sont incluses dans le cours complet. Tu peux commencer par le test de niveau gratuit.' : l === 'de' ? 'Die Fragen zu den einzelnen Themen sind im vollständigen Kurs enthalten. Du kannst mit dem kostenlosen Einstufungstest beginnen.' : l === 'es' ? 'Las preguntas de cada tema están incluidas en el curso completo. Puedes empezar con la prueba de diagnóstico gratuita.'
            : l === 'en' ? 'Topic quizzes are included in the full course. You can start with the free diagnostic test.'
            : 'I quiz per capitolo sono inclusi nel corso completo. Per iniziare puoi svolgere il diagnostico gratuito.',
          sblocca: `${l === 'fr' ? '/fr' : l === 'de' ? '/de' : l === 'es' ? '/es' : l === 'en' ? '/en' : ''}/${materia}/sblocca`,
        }, 403, { 'cache-control': 'no-store' });
      }
      const anteprimaScienza = scienzaAPagamento && materia === SCIENZA_DELLE_COSTRUZIONI && !io?.materie?.includes(materia);
      if (anteprimaScienza && personale) return json(quizScienzaRiservato(l, true), 403, { 'cache-control': 'no-store' });
      let dati = await domandeDi(env, materia, l);
      const argomentiCompleti = dati?.argomenti;
      const finanziaria = materia === 'matematica-finanziaria';
      const quizConAnteprima = Object.hasOwn(TOLC, materia) || finanziaria || materia === 'statistica' || materia === 'analisi-3';
      if ((anteprimaScienza || anteprimaUsa) && argomentiCompleti) {
        dati = { ...dati, argomenti: Object.fromEntries(Object.entries(argomentiCompleti)
          .map(([slug, domande]) => [slug, domande.filter((q) => q.n === (anteprimaUsa ? FREE_TIMED_QUESTION : NUMERO_QUIZ_ANTEPRIMA_SCIENZA))])) };
      } else if (quizConAnteprima && vendita && !io?.materie?.includes(materia) && dati) {
        dati = { ...dati, argomenti: finanziaria ? anteprimaFinanziaria(argomentiCompleti)
          : materia === 'analisi-3' ? anteprimaAnalisi3(argomentiCompleti)
          : materia === 'statistica' ? anteprimaStatistica(argomentiCompleti)
          : demoTolc(materia, argomentiCompleti) };
      }
      // Prove d'esame (ripasso) e ripasso di oggi: le domande di tutti gli argomenti della materia.
      const ripasso = argomento === RIPASSO || personale;
      const gruppi = ripasso ? Object.values(dati?.argomenti || {}).filter((x) => x?.length) : [dati?.argomenti?.[argomento]].filter((x) => x?.length);
      const elenco = gruppi.flat();
      if (!elenco.length && quizConAnteprima && vendita) {
        if (l === 'fr') {
          return json({ errore: `Les questions de ce chapitre sont incluses dans l’accès complet au cours « ${titoliFr.nomi[materia] ?? materia} ». Tu peux essayer dix questions dans la révision générale.`, sblocca: `/fr/${materia}/sblocca` }, 403);
        }
        if (l === 'de') {
          return json({ errore: `Die Fragen zu diesem Thema sind im Vollzugang für „${titoliDe.nomi[materia] ?? materia}“ enthalten. In der Gesamtwiederholung kannst du zehn Beispielfragen ausprobieren.`, sblocca: `/de/${materia}/sblocca` }, 403);
        }
        if (l === 'es') {
          return json({ errore: `Las preguntas de este tema están incluidas en el curso completo de ${titoliEs.nomi[materia]}. Puedes probar diez preguntas de muestra en el repaso general.`, sblocca: `/es/${materia}/sblocca` }, 403);
        }
        const corsiInglesi = titoliEn.nomi;
        if (l === 'en' && Object.hasOwn(corsiInglesi, materia)) {
          return json({ errore: `These topic quizzes are included in the full ${corsiInglesi[materia]} course. You can try ten sample questions in the course review.`, sblocca: `/en/${materia}/sblocca` }, 403);
        }
        return json({ errore: `Per i quiz di questo argomento serve l’accesso completo ${TOLC[materia]?.nome || (finanziaria ? 'a Matematica finanziaria' : materia === 'analisi-3' ? 'ad Analisi matematica 3' : materia === 'statistica' ? 'a Statistica e probabilità' : 'alla materia')}. I dieci quesiti dimostrativi si trovano nel ripasso generale.`, sblocca: `/${materia}/sblocca` }, 403);
      }
      if (!elenco.length) return json({ errore: l === 'en' ? 'No questions for this topic.' : l === 'fr' ? 'Aucune question pour ce chapitre.' : l === 'de' ? 'Zu diesem Thema gibt es keine Fragen.' : l === 'es' ? 'No hay preguntas para este tema.' : 'Nessuna domanda per questo argomento.' }, 404);
      let q = typeof id === 'string' ? elenco.find((x) => x.id === id) : null;
      if (!q && anteprimaUsa && typeof id === 'string') return rispostaCorsoUsaRiservato(materia);
      if (!q && anteprimaScienza && typeof id === 'string') {
        return json(quizScienzaRiservato(l), 403, { 'cache-control': 'no-store' });
      }
      let ordine = null;
      if (!q && Array.isArray(viste)) {
        // Pagina aperta prima del 31/10 alle 14:48: manda le domande già viste e non l'id.
        const gia = new Set(viste.slice(-200));
        q = elenco.find((x) => !gia.has(x.id)) || elenco.find((x) => x.id !== [...gia].pop()) || elenco[0];
      }
      if (!q && personale) {
        // Ripasso di oggi: le domande sbagliate arrivate alla loro data (worker/livelli.mjs, ripasso dilazionato).
        if (!io) return json({ errore: l === 'fr' ? 'La révision du jour est liée à ton compte. Connecte-toi ou crée un compte gratuit.' : l === 'de' ? 'Die heutige Wiederholung ist mit deinem Konto verknüpft. Melde dich an oder erstelle ein kostenloses Konto.' : l === 'es' ? 'El repaso de hoy está vinculado a tu cuenta. Inicia sesión o crea una cuenta gratuita. Las preguntas que falles volverán a aparecer al día siguiente.' : l === 'en' ? 'Today’s review is linked to your account: log in or create a free account. The questions you get wrong come back here after one day.' : 'Il ripasso di oggi è legato all’account: accedi o crea un account gratuito. Le domande sbagliate tornano qui dopo un giorno.' }, 401);
        const { domande: dovute } = await aDO(env, '/liv-ripasso', { email: io.email, materia });
        const ids = new Set(elenco.map((x) => x.id));
        ordine = dovute.map((d) => d.slice(materia.length + 1)).filter((x) => ids.has(x)).slice(0, DOMANDE_SESSIONE);
        if (!ordine.length) return json({ errore: l === 'fr' ? 'Aucune question à revoir aujourd’hui dans cette matière. Les questions manquées reviennent le lendemain, puis après trois et sept jours.' : l === 'de' ? 'Heute stehen in diesem Fach keine Fragen zur Wiederholung an. Falsch beantwortete Fragen erscheinen am nächsten Tag und dann nach drei und sieben Tagen wieder.' : l === 'es' ? 'Hoy no tienes preguntas pendientes en esta asignatura. Las preguntas que falles volverán a aparecer al día siguiente y luego a los tres y a los siete días.' : l === 'en' ? 'No questions to review today in this subject. The questions you get wrong in the timed questions come back here after one day, then after 3 and 7 days.' : 'Oggi non ci sono domande da ripassare in questa materia. Le domande sbagliate nelle domande a tempo tornano qui dopo un giorno, poi dopo 3 e 7 giorni.', vuoto: true }, 404);
        q = elenco.find((x) => x.id === ordine[0]);
      }
      if (!q) {
        // Nuova sessione: DOMANDE_SESSIONE domande a caso, prima quelle non proposte di recente.
        // Nel ripasso si pesca a turno dagli argomenti, così ogni sessione li tocca quasi tutti.
        const viste2 = new Set(Array.isArray(recenti) ? recenti.filter((x) => typeof x === 'string').slice(-300) : []);
        const mescola = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
        const pila = (g) => [...mescola(g.filter((x) => !viste2.has(x.id))), ...mescola(g.filter((x) => viste2.has(x.id)))];
        // Serie di un solo livello (29/11/2026, livelli di difficoltà: src/data/livelli-esercizi.json); senza domande di quel livello, tutte.
        const livelloScelto = [1, 2, 3].includes(livello) && !ripasso ? livello : 0;
        const delLivello = livelloScelto ? gruppi.map((g) => g.filter((x) => x.l === livelloScelto)).filter((g) => g.length) : [];
        const gruppiSerie = delLivello.length ? delLivello : gruppi;
        const quante = gruppiSerie.reduce((t, g) => t + g.length, 0);
        const pile = mescola(gruppiSerie).map(pila);
        ordine = [];
        while (ordine.length < Math.min(DOMANDE_SESSIONE, quante)) for (const pl of pile) if (pl.length && ordine.length < DOMANDE_SESSIONE) ordine.push(pl.shift().id);
        if (ripasso) ordine = mescola(ordine);
        q = elenco.find((x) => x.id === ordine[0]);
      }
      const token = await firmaToken(env, { q: q.id, m: materia, l, t: Date.now(), e: io?.email || null });
      // L'anteprima mostra la lunghezza della serie completa, con i soli ID dimostrativi.
      let lunghezzaSerie;
      if (ordine && !personale && argomentiCompleti !== dati?.argomenti) {
        const totaleCompleto = ripasso
          ? Object.values(argomentiCompleti).reduce((totale, domande) => totale + domande.length, 0)
          : argomentiCompleti[argomento].length;
        lunghezzaSerie = Math.min(DOMANDE_SESSIONE, totaleCompleto);
      }
      return json({ token, id: q.id, numero: q.n, testo: q.testo, scelte: q.scelte, livello: q.l, ordine: ordine || [q.id], lunghezzaSerie, totale: elenco.length, secondi: PUNTI.secondiDomanda, collegato: Boolean(io) },
        200, { 'cache-control': 'no-store' });
    }
    if (p === '/api/domande/rispondi' && POST) {
      const { token, scelta, lingua } = await req.json().catch(() => ({}));
      const tok = typeof token === 'string' ? await leggiToken(env, token) : null;
      const io = await utenteCollegato(env, req).catch(() => null);
      const dati = tok ? await domandeDi(env, tok.m, linguaQuiz(tok.l)) : null;
      const [argomento] = String(tok?.q || '').split('/');
      const q = dati?.argomenti?.[argomento]?.find((x) => x.id === tok.q);
      if (usaProduct(tok?.m)) {
        const anteprimaUsa = q?.n === FREE_TIMED_QUESTION && tok.l === 'en' && usStudyPreviewPage(tok.m, argomento + '/domande');
        if ((io?.email ?? null) !== tok.e || (corsoUsaRiservato(tok.m, io) && !anteprimaUsa))
          return rispostaCorsoUsaRiservato(tok.m);
      }
      if (!q) return json({ errore: (tok?.l ?? lingua) === 'en' ? 'Question expired. Reload the page.' : (tok?.l ?? lingua) === 'fr' ? 'Cette question a expiré. Recharge la page.' : (tok?.l ?? lingua) === 'de' ? 'Die Frage ist abgelaufen. Lade die Seite neu.' : (tok?.l ?? lingua) === 'es' ? 'La pregunta ha caducado. Recarga la página.' : 'Domanda scaduta: ricarica la pagina.' }, 400);
      if (scienzaAPagamento && tok.m === SCIENZA_DELLE_COSTRUZIONI && q.n !== NUMERO_QUIZ_ANTEPRIMA_SCIENZA
          && (!io?.materie?.includes(tok.m) || io.email !== tok.e)) {
        return json(quizScienzaRiservato(linguaQuiz(tok.l)), 403, { 'cache-control': 'no-store' });
      }
      if (tok.m === BOCCONI.slug && vendita && (!io?.materie?.includes(tok.m) || io.email !== tok.e)) {
        return json({ errore: tok.l === 'fr' ? 'L’accès complet à la matière est requis.' : tok.l === 'de' ? 'Der Vollzugang zum Kurs ist erforderlich.' : tok.l === 'es' ? 'Se requiere acceso completo al curso.' : tok.l === 'en' ? 'Full course access is required.' : 'Serve l’accesso al corso completo.' }, 403, { 'cache-control': 'no-store' });
      }
      const giusta = Number(scelta) === q.corretta;
      const secondi = Math.round((Date.now() - tok.t) / 1000);
      // Abilità della domanda con paragrafo di teoria e scheda svolta (solo in italiano, per le materie classificate).
      const rimandi = rimandiDomanda(tok.m, q.id, linguaQuiz(tok.l));
      const base = { giusta, corretta: q.corretta, spiegazione: q.spiegazione, secondi, ...(rimandi ? { rimandi } : {}) };
      if (!io || io.email !== tok.e) return json({ ...base, punti: 0, motivo: 'ospite' });
      const r = await aDO(env, '/liv-risposta', {
        email: io.email, token: token.split('.')[1], domanda: `${tok.m}/${q.id}`, materia: tok.m, argomento,
        corretta: giusta, secondi, lingua: linguaAccount(tok.l), catalogo: await catalogoPremi(env),
      });
      return json({ ...base, ...r });
    }
    if (p.startsWith('/api/tolc-i/') || p.startsWith('/api/tolc-s/') || p.startsWith('/api/tolc-e/') || p.startsWith('/api/tiec/')) return gestisciTolcI(req, env, p, { json, utenteCollegato, domandeDi, firmaToken, leggiToken, richiestaDe, richiestaFr });
    if (p.startsWith('/api/bocconi/')) return gestisciBocconi(req, env, p, { json, utenteCollegato, firmaToken, leggiToken, richiestaDe, richiestaFr });
    if (p === '/api/simulazione-quiz' && POST) {
      // Simulazione della prova preselettiva (materie dei concorsi): domande di più materie e argomenti,
      // pescate a turno. Il browser riceve testi e risposte; la posizione delle corrette arriva solo alla consegna.
      const { materie, numero, recenti, lingua } = await req.json().catch(() => ({}));
      const scelte = (Array.isArray(materie) ? materie : []).filter((s) => MATERIE.some((m) => m.slug === s && m.gruppo === 'Concorsi'));
      const n = Math.max(5, Math.min(100, Math.round(Number(numero) || 30)));
      if (!scelte.length) return json({ errore: lingua === 'en' ? 'Select at least one subject.' : lingua === 'fr' ? 'Choisis au moins une matière.' : lingua === 'de' ? 'Wähle mindestens ein Fach aus.' : lingua === 'es' ? 'Elige al menos una asignatura.' : 'Scegli almeno una materia.' }, 400);
      const viste = new Set(Array.isArray(recenti) ? recenti.filter((x) => typeof x === 'string').slice(-600) : []);
      const mescola = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
      const perMateria = [];
      for (const m of scelte) {
        const dati = await domandeDi(env, m, linguaQuiz(lingua));
        const gruppi = Object.values(dati?.argomenti || {}).filter((x) => x?.length)
          .map((g) => g.map((q) => ({ ...q, materia: m })))
          .map((g) => [...mescola(g.filter((q) => !viste.has(`${m}/${q.id}`))), ...mescola(g.filter((q) => viste.has(`${m}/${q.id}`)))]);
        if (gruppi.length) perMateria.push(mescola(gruppi));
      }
      const disponibili = perMateria.flat(2).length;
      if (!disponibili) return json({ errore: lingua === 'en' ? 'Questions for those subjects are not available yet.' : lingua === 'fr' ? 'Il n’y a pas encore de questions pour ces matières.' : lingua === 'de' ? 'Für diese Fächer sind noch keine Fragen verfügbar.' : lingua === 'es' ? 'Las preguntas de estas asignaturas aún no están disponibles.' : 'Le domande di queste materie non sono ancora disponibili.' }, 404);
      // Quote per materia proporzionali al numero di argomenti; dentro ogni materia gli argomenti si alternano.
      const argTot = perMateria.reduce((t, g) => t + g.length, 0);
      const quote = perMateria.map((g) => Math.round((n * g.length) / argTot));
      quote[quote.length - 1] = n - quote.slice(0, -1).reduce((t, x) => t + x, 0);
      const elenco = [];
      perMateria.forEach((pile, i) => {
        const presi = [];
        while (presi.length < quote[i] && pile.some((pl) => pl.length)) for (const pl of pile) if (pl.length && presi.length < quote[i]) presi.push(pl.shift());
        elenco.push(...mescola(presi));
      });
      const domande = elenco.map((q) => ({ id: `${q.materia}/${q.id}`, materia: q.materia, argomento: q.id.split('/')[0], testo: q.testo, scelte: q.scelte }));
      const token = await firmaToken(env, { sim: 1, lingua: linguaQuiz(lingua), ids: domande.map((d) => d.id), t: Date.now() });
      return json({ token, domande }, 200, { 'cache-control': 'no-store' });
    }
    if (p === '/api/simulazione-quiz/correggi' && POST) {
      const { token, risposte, lingua } = await req.json().catch(() => ({}));
      const tok = typeof token === 'string' ? await leggiToken(env, token) : null;
      if (!tok?.sim || linguaQuiz(tok.lingua) !== linguaQuiz(lingua) || !Array.isArray(tok.ids)) return json({ errore: lingua === 'en' ? 'Invalid test. Reload the page.' : lingua === 'fr' ? 'Cet examen blanc est invalide. Recharge la page.' : lingua === 'de' ? 'Die Probeprüfung ist ungültig. Lade die Seite neu.' : lingua === 'es' ? 'Simulacro no válido. Recarga la página.' : 'Simulazione non valida: ricarica la pagina.' }, 400);
      const esiti = [];
      for (const id of tok.ids) {
        const [m, argomento] = String(id).split('/');
        const dati = await domandeDi(env, m, linguaQuiz(tok.lingua));
        const q = dati?.argomenti?.[argomento]?.find((x) => `${m}/${x.id}` === id);
        esiti.push(q ? { id, corretta: q.corretta, spiegazione: q.spiegazione } : { id, corretta: 0, spiegazione: '' });
      }
      // Confronto con chi ha svolto una simulazione con le stesse materie: la quota di risposte corrette
      // si calcola qui, dalle risposte date (indici delle scelte originali, null = non data).
      let confronto = null;
      if (Array.isArray(risposte) && risposte.length === esiti.length) {
        const giuste = esiti.filter((e, i) => Number.isInteger(risposte[i]) && risposte[i] === e.corretta - 1).length;
        const materieSim = [...new Set(tok.ids.map((x) => String(x).split('/')[0]))].sort().join('+');
        const firma = token.split('.')[1] || token;
        const io = await utenteCollegato(env, req).catch(() => null);
        const impronta = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${req.headers.get('cf-connecting-ip') || ''}|${req.headers.get('user-agent') || ''}`));
        const chi = await sha(`c|${io?.email || [...new Uint8Array(impronta).slice(0, 8)].map((x) => x.toString(16).padStart(2, '0')).join('')}`);
        confronto = await aDO(env, '/sfi-percentile', { tipo: 'quiz', chiave: materieSim, id: `q|${firma.slice(0, 40)}`, valore: Math.round((1000 * giuste) / esiti.length) / 10, chi }).catch(() => null);
      }
      return json({ esiti, confronto }, 200, { 'cache-control': 'no-store' });
    }
    if (p === '/api/sessione/riepilogo' && POST) {
      const io = await utenteCollegato(env, req).catch(() => null);
      if (!io) return json({ errore: richiestaEn ? 'Sign in.' : richiestaFr ? 'Connecte-toi.' : richiestaDe ? 'Melde dich an.' : richiestaEs ? 'Inicia sesión.' : 'non collegato' }, 401);
      const { chiudi, lingua } = await req.json().catch(() => ({}));
      return json(await aDO(env, '/liv-riepilogo', { email: io.email, chiudi: Boolean(chiudi), lingua: linguaQuiz(lingua) }));
    }
    if (p === '/api/progressi') { // progressi per argomento di una materia e data dell'esame
      const io = await utenteCollegato(env, req).catch(() => null);
      if (!io) return json({ errore: richiestaEn ? 'Sign in.' : richiestaFr ? 'Connecte-toi.' : richiestaDe ? 'Melde dich an.' : richiestaEs ? 'Inicia sesión.' : 'non collegato' }, 401);
      const materia = url.searchParams.get('materia') || '';
      if (!MATERIE.some((m) => m.slug === materia)) return json({ errore: richiestaEn ? 'Course unavailable.' : richiestaFr ? 'Cette matière n’est pas disponible.' : richiestaDe ? 'Dieses Fach ist nicht verfügbar.' : richiestaEs ? 'Asignatura no disponible.' : 'materia' }, 400);
      // Con «argomento» la risposta porta anche le schede viste e gli esercizi risolti di quel capitolo, uno per uno
      // (stato delle righe negli elenchi di Esercizi svolti ed Esercizi da fare).
      const argomento = (url.searchParams.get('argomento') || '').slice(0, 80);
      return json(await aDO(env, '/liv-progressi', { email: io.email, materia, ...(/^[a-z0-9-]+$/.test(argomento) ? { argomento } : {}) }), 200, { 'cache-control': 'no-store' });
    }
    if (p === '/api/abilita') { // grafico «Abilità e argomenti» in home: ciò che lo studente ha fatto in ogni materia studiata
      const io = await utenteCollegato(env, req).catch(() => null);
      if (!io) return json({ errore: richiestaEn ? 'Sign in.' : richiestaFr ? 'Connecte-toi.' : richiestaDe ? 'Melde dich an.' : richiestaEs ? 'Inicia sesión.' : 'non collegato' }, 401);
      return json(await aDO(env, '/liv-abilita', { email: io.email }), 200, { 'cache-control': 'no-store' });
    }
    if (p === '/api/esame' && POST) { // data dell'esame di una materia (vuota = tolta)
      const io = await utenteCollegato(env, req).catch(() => null);
      if (!io) return json({ errore: richiestaEn ? 'Sign in.' : richiestaFr ? 'Connecte-toi.' : richiestaDe ? 'Melde dich an.' : richiestaEs ? 'Inicia sesión.' : 'non collegato' }, 401);
      const { materia, data } = await req.json().catch(() => ({}));
      if (!MATERIE.some((m) => m.slug === materia)) return json({ errore: richiestaEn ? 'Course unavailable.' : richiestaFr ? 'Cette matière n’est pas disponible.' : richiestaDe ? 'Dieses Fach ist nicht verfügbar.' : richiestaEs ? 'Asignatura no disponible.' : 'materia' }, 400);
      const valida = typeof data === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data) && !Number.isNaN(Date.parse(data));
      return json(await aDO(env, '/liv-esame', { email: io.email, materia, data: valida ? data : null }));
    }
    if (p === '/api/ripasso') { // domande da ripassare oggi, per materia (solo conteggi)
      const io = await utenteCollegato(env, req).catch(() => null);
      if (!io) return json({ errore: richiestaEn ? 'Sign in.' : richiestaFr ? 'Connecte-toi.' : richiestaDe ? 'Melde dich an.' : richiestaEs ? 'Inicia sesión.' : 'non collegato' }, 401);
      return json(await aDO(env, '/liv-ripasso', { email: io.email }), 200, { 'cache-control': 'no-store' });
    }
    if (p === '/api/percorso') {
      const io = await utenteCollegato(env, req).catch(() => null);
      if (!io) return json({ errore: richiestaEn ? 'Sign in.' : richiestaFr ? 'Connecte-toi.' : richiestaDe ? 'Melde dich an.' : richiestaEs ? 'Inicia sesión.' : 'non collegato' }, 401);
      return json(await aDO(env, '/liv-percorso', { email: io.email, lingua: richiestaFr ? 'fr' : richiestaDe ? 'de' : richiestaEs ? 'es' : richiestaEn ? 'en' : linguaAccount(linguaRichiesta), catalogo: await catalogoPremi(env) }));
    }
    if (p === '/api/videocorsi') { // i videocorsi comprati, con il link della cartella Drive
      const io = await utenteCollegato(env, req);
      if (!io) return json({ errore: richiestaEn ? 'Sign in.' : richiestaFr ? 'Connecte-toi.' : richiestaDe ? 'Melde dich an.' : richiestaEs ? 'Inicia sesión.' : 'non collegato' }, 401);
      const drive = linkDrive(env);
      return json({ email: io.email, videocorsi: VIDEOCORSI.filter((v) => io.materie.includes(chiaveVideo(v.slug)))
        .map((v) => ({ slug: v.slug, titolo: v.titolo, lezioni: v.lezioni, sblocca: v.sblocca, drive: drive[v.slug] || null })) });
    }
    if (p === '/api/nome' && POST) {
      const io = await utenteCollegato(env, req);
      if (!io) return json({ errore: richiestaEn ? 'Your session has expired. Sign in again.' : richiestaFr ? 'Ta session a expiré. Reconnecte-toi.' : richiestaDe ? 'Deine Sitzung ist abgelaufen. Melde dich erneut an.' : richiestaEs ? 'Tu sesión ha caducado. Vuelve a iniciar sesión.' : 'Accedi di nuovo.' }, 401);
      const { nome } = await req.json().catch(() => ({}));
      await aDO(env, '/utente-nome', { email: io.email, nome: pulisciNome(nome) });
      return json({ ok: true, nome: pulisciNome(nome) });
    }
    if (p === '/api/password' && POST) {
      const t = await tokenSessione(env, req);
      if (!t?.e || !(await utenteCollegato(env, req))) return json({ errore: richiestaEn ? 'Your session has expired. Sign in again.' : richiestaFr ? 'Ta session a expiré. Reconnecte-toi.' : richiestaDe ? 'Deine Sitzung ist abgelaufen. Melde dich erneut an.' : richiestaEs ? 'Tu sesión ha caducado. Vuelve a iniciar sesión.' : 'Accedi di nuovo.' }, 401);
      const { attuale, nuova } = await req.json().catch(() => ({}));
      if (typeof nuova !== 'string' || nuova.length < 8 || nuova.length > 200) return json({ errore: richiestaEn ? 'Your new password must be between 8 and 200 characters long.' : richiestaFr ? 'Ton nouveau mot de passe doit contenir entre 8 et 200 caractères.' : richiestaDe ? 'Das neue Passwort muss 8 bis 200 Zeichen lang sein.' : richiestaEs ? 'La nueva contraseña debe tener entre 8 y 200 caracteres.' : 'La nuova password deve avere almeno 8 caratteri.' }, 400);
      const u = await aDO(env, '/utente', { email: t.e });
      if (!u || u.versione !== t.v || !confrontoCostante(await hashPassword(String(attuale || ''), u.sale, u.iterazioni), u.hash))
        return json({ errore: richiestaEn ? 'Your current password is incorrect.' : richiestaFr ? 'Ton mot de passe actuel est incorrect.' : richiestaDe ? 'Das aktuelle Passwort ist falsch.' : richiestaEs ? 'La contraseña actual es incorrecta.' : 'La password attuale non è corretta.' }, 401);
      const sale = nuovoSale();
      const r = await aDO(env, '/utente-password', { email: t.e, hash: await hashPassword(nuova, sale), sale, iterazioni: ITERAZIONI_PBKDF2 });
      return json({ ok: true }, 200, { 'set-cookie': await apriSessione(env, t.e, r.versione, t.d, t.g) });
    }

    if (p === '/lega/avvisi/disattiva') {
      const tok = await leggiToken(env, url.searchParams.get('t') || '');
      const ok = tok?.scopo === 'avvisi-lega' && typeof tok.r === 'string';
      if (ok && POST) await aDO(env, '/sfi-avvisi', { email: tok.r, attivi: false });
      return new Response(paginaAvvisiDisattivati(ok, ok && POST, tok?.l), { status: ok ? 200 : 400, headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex', 'cache-control': 'no-store' } });
    }

    // ===== promemoria: link «Non ricevere più questi promemoria» (anche one-click dei programmi di posta) =====
    if ((p === '/email/conferma' || p === '/email/disattiva') && (req.method === 'GET' || POST)) {
      const t = url.searchParams.get('t') || '';
      const tok = t ? await leggiToken(env, t) : null;
      const conferma = p === '/email/conferma';
      let valido = tok?.scopo === (conferma ? 'conferma-offerte-email' : 'offerte-email') && emailValida(tok.r)
        && (!conferma || (typeof tok.c === 'string' && tok.exp > Date.now()));
      if (valido && POST) {
        const r = await aDO(env, conferma ? '/em-conferma' : '/em-disattiva', { email: tok.r, token: tok.c });
        valido = r.ok;
      }
      return new Response(paginaPreferenzeEmail(conferma ? 'conferma' : 'disattiva', tok?.l, valido, POST && valido), {
        status: valido ? 200 : 400,
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'referrer-policy': 'no-referrer' },
      });
    }

    if (p === '/promemoria/disattiva') {
      // Con GET solo la pagina di conferma: i programmi che aprono i link per controllarli non disattivano nulla.
      const tok = await leggiToken(env, url.searchParams.get('t') || '');
      const ok = tok?.scopo === 'promemoria' && typeof tok.r === 'string';
      if (ok && POST) await aDO(env, '/promemoria-no', { email: tok.r });
      return new Response(PAGINA_DISATTIVATO(ok, POST, tok?.l), { status: ok ? 200 : 400, headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex', 'cache-control': 'no-store' } });
    }

    // ===== password dimenticata: link via email (Resend), valido un'ora e una sola volta =====
    if (p === '/api/password-dimenticata' && POST) {
      const { email: e, lingua } = await req.json().catch(() => ({}));
      const l = linguaAccount(lingua);
      const email = normalizza(e);
      if (!emailValida(email)) return json({ errore: l === 'fr' ? 'Saisis une adresse e-mail valide.' : l === 'es' ? 'Introduce una dirección de correo válida.' : l === 'de' ? 'Gib eine gültige E-Mail-Adresse ein.' : l === 'en' ? 'Enter a valid email address.' : 'Scrivi un indirizzo email valido.' }, 400);
      if (!env.RESEND_API_KEY) return json({ errore: TESTI_RECUPERO[l].nonAttivo, nonAttivo: true }, 503);
      const conta = await aDO(env, '/recupero-conta', { giorno: new Date().toISOString().slice(0, 10), email, maxSito: Number(env.RECUPERO_MAX_GIORNO) || 90 });
      if (!conta.ok) return json({ errore: TESTI_RECUPERO[l][conta.motivo === 'sito' ? 'limiteSito' : 'limiteIndirizzo'] }, 429);
      const u = await aDO(env, '/utente', { email });
      // Stessa risposta che l'account esista o no: dal modulo non si scopre chi è iscritto.
      // A un account sospeso il link non viene inviato.
      if (u?.hash && !u.sospeso) {
        const token = await firmaToken(env, { scopo: 'recupero', r: email, v: u.versione, t: Date.now() });
        const indirizzo = `${url.origin}${l === 'it' ? '' : '/' + l}/reimposta-password#t=${token}`;
        const inviata = await inviaEmailRecupero(env, email, indirizzo, l).catch(() => false);
        if (!inviata) return json({ errore: TESTI_RECUPERO[l].invioFallito }, 502);
      }
      return json({ ok: true });
    }
    if (p === '/api/reimposta-password' && POST) {
      const { token, password, lingua } = await req.json().catch(() => ({}));
      const l = linguaAccount(lingua);
      const tok = typeof token === 'string' ? await leggiToken(env, token) : null;
      const scaduto = () => json({ errore: TESTI_RECUPERO[l].linkScaduto, scaduto: true }, 400);
      if (!tok || tok.scopo !== 'recupero' || typeof tok.r !== 'string' || Date.now() - tok.t > DURATA_RECUPERO) return scaduto();
      if (typeof password !== 'string' || password.length < 8 || password.length > 200)
        return json({ errore: l === 'fr' ? 'Le mot de passe doit contenir entre 8 et 200 caractères.' : l === 'es' ? 'La contraseña debe tener entre 8 y 200 caracteres.' : l === 'de' ? 'Das Passwort muss zwischen 8 und 200 Zeichen lang sein.' : l === 'en' ? 'The password must be at least 8 characters long.' : 'La password deve avere almeno 8 caratteri.' }, 400);
      const u = await aDO(env, '/utente', { email: tok.r });
      if (!u || u.versione !== tok.v) return scaduto(); // link già usato, oppure password cambiata nel frattempo
      if (u.sospeso) return json(messaggioSospeso(l), 403, { 'cache-control': 'no-store' });
      const sale = nuovoSale();
      const r = await aDO(env, '/utente-password', { email: tok.r, hash: await hashPassword(password, sale), sale, iterazioni: ITERAZIONI_PBKDF2 });
      // Come la password provvisoria della dashboard: si scollegano tutti i dispositivi e si entra da questo.
      await aDO(env, '/dispositivo-rimuovi', { email: tok.r });
      return entraDaDispositivo(env, req, tok.r, r.versione, l, ctx);
    }

    // ===== vecchi link personali: non danno più accesso, serve l'account =====
    if (p === '/accesso') {
      return new Response(null, { status: 302, headers: {
        location: '/accedi',
        'set-cookie': 'accesso=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax',
      } });
    }
    if (p === '/esci') {
      const t = await tokenSessione(env, req);
      if (t?.e && t.d) await aDO(env, '/dispositivo-rimuovi', { email: t.e, id: t.d, versione: t.v, nonce: t.g, verifica: true });
      const h = new Headers({ location: '/' });
      h.append('set-cookie', cookieSessione('', 0));
      h.append('set-cookie', 'accesso=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax');
      return new Response(null, { status: 302, headers: h });
    }

    // ===== assistente di studio =====
    if (p === '/api/assistente' && POST) {
      const io = await utenteCollegato(env, req).catch(() => null);
      return rispondiAssistente(req, env, io, aDO, A_PAGAMENTO, PREZZI);
    }

    // Banco di prova di Pi (ciclo di miglioramento): risposte alle domande di prova e contatori anonimi.
    if (p === '/pi/prove/subito' && req.method === 'GET') return provaSubito(url, env, aDO, A_PAGAMENTO, PREZZI);
    if ((p === '/pi/prove' || p.startsWith('/pi/prove/')) && req.method === 'GET') return paginaProve(url, env, aDO);

    // ===== webhook Paddle =====
    if (p === '/api/paddle/webhook' && POST) {
      const corpo = await req.text();
      if (!env.PADDLE_WEBHOOK_SECRET || !(await verificaPaddle(req, corpo, env.PADDLE_WEBHOOK_SECRET)))
        return new Response('firma non valida', { status: 401 });
      const ev = JSON.parse(corpo);
      if (ev.event_type === 'transaction.completed') {
        const d = ev.data;
        // La selezione di un pacchetto proviene dall'ordine salvato prima del pagamento.
        if (d.custom_data?.pacchetto || d.discount_id) {
          const ordine = await aDO(env, '/pac-leggi', { id: typeof d.custom_data?.pacchetto === 'string' ? d.custom_data.pacchetto : null, sconto: d.discount_id || null });
          if (ordine) {
            const ok = await completaPacchetto(d, ordine, env, { aDO, conMaterieDeiVideo });
            if (!ok) { console.error(JSON.stringify({ evento: 'pacchetto_pagamento_non_coerente', transazione: d.id })); return json({ errore: 'Ordine non coerente.' }, 400); }
            if (ordine.tipo === 'materie') ctx.waitUntil(dopoAcquistoMateria(env, aDO, url.origin, { email: ordine.email, transazione: d.id, sconto: d.discount_id }).catch((e) => console.log('pacchetti: premio invito', String(e))));
            return json({ ok: true });
          }
          if (d.custom_data?.pacchetto) return json({ errore: 'Ordine non trovato.' }, 400);
        }
        const email = normalizza(d.custom_data?.email || d.customer?.email || '');
        const materia = d.custom_data?.materia || '';
        const video = d.custom_data?.videocorso ? chiaveVideo(d.custom_data.videocorso) : '';
        const chiave = A_PAGAMENTO.includes(materia) ? materia : VIDEO[video] ? video : null;
        const prezzo = chiave && env['PADDLE_PREZZO_' + chiave.toUpperCase().replace(/-/g, '_')];
        const items = d.items;
        const centesimi = Number(d.details?.totals?.total);
        if (!emailValida(email) || !prezzo || (video && materia) || d.status !== 'completed' ||
            !Array.isArray(items) || items.length !== 1 || items[0]?.quantity !== 1 ||
            (items[0]?.price?.id || items[0]?.price_id) !== prezzo || d.details?.totals?.total == null ||
            !Number.isSafeInteger(centesimi) || centesimi < 0)
          return json({ errore: 'Prodotto e ordine non corrispondono.' }, 400);
        const importo = centesimi / 100;
        if (email && A_PAGAMENTO.includes(materia)) {
          await aDO(env, '/registra-acquisto', { email, materia, importo, valuta: d.currency_code || 'EUR', transazione: d.id });
          await aDO(env, '/abilita', { email, materie: [materia], origine: 'paddle' });
          // invita un amico: sconto usato e premio per chi ha invitato (worker/inviti.mjs)
          ctx.waitUntil(dopoAcquistoMateria(env, aDO, url.origin, { email, transazione: d.id, sconto: d.discount_id }).catch((e) => console.log('inviti: webhook', String(e))));
          // sconto di benvenuto: codice del 10% segnato come usato
          if (d.discount_id) {
            ctx.waitUntil(aDO(env, '/bv-usato', { sconto: d.discount_id, transazione: d.id }).catch(() => {}));
            if (materia === 'analisi-2') await aDO(env, '/em-acquisto', { email, materia, sconto: d.discount_id, transazione: d.id });
          }
        } else if (email && VIDEO[video]) {
          await aDO(env, '/registra-acquisto', { email, materia: video, importo, valuta: d.currency_code || 'EUR', transazione: d.id });
          await aDO(env, '/abilita', { email, materie: conMaterieDeiVideo([video]), origine: 'paddle' });
        }
      }
      return json({ ok: true });
    }

    // ===== configurazione per il pagamento =====
    if (p === '/api/config') return json({ stripe: Boolean(vendita && env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET) },
      200, { 'cache-control': 'no-store' });

    // ===== dashboard =====
    // La dashboard si apre sempre sull'Aula (richiesta di Carmine del 18/12/2026): chi ha già fatto
    // l'accesso e apre /admin va al pannello dell'Aula; la parte del sito sta in /admin/sito.
    // Senza accesso /admin mostra la richiesta della password e dopo porta all'Aula.
    if (p === '/admin') {
      const ma = leggiCookie(req, 'admin');
      if (ma && (await leggiToken(env, ma))?.admin) return Response.redirect(`${url.origin}/admin/aula`, 302);
    }
    if (p === '/admin' || p === '/admin/sito') return new Response(paginaAdmin(A_PAGAMENTO.concat(usaProducts.map(v => v.slug), Object.keys(VIDEO)), MATERIE.concat(usaProducts.map(v => ({ ...v, breve: v.titolo, colore: '#2e6b63', argomenti: [] })), VIDEOCORSI.map((v) => ({ slug: chiaveVideo(v.slug), titolo: v.titolo, breve: `Videocorso ${v.breve}`, colore: v.colore, prezzo: v.prezzo, argomenti: [] }))), url.searchParams.get('lang') === 'en' ? 'en' : 'it'), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
    if (p.startsWith('/admin/api/')) {
      const pwGiusta = env.ADMIN_PASSWORD || 'cambiami';
      if (p === '/admin/api/login' && POST) {
        const { pw } = await req.json().catch(() => ({}));
        if (typeof pw !== 'string' || !confrontoCostante(pw, pwGiusta)) return new Response('no', { status: 401 });
        const t = await firmaToken(env, { admin: true, t: Date.now() });
        return new Response('ok', { headers: { 'set-cookie': `admin=${encodeURIComponent(t)}; Path=/admin; Max-Age=604800; HttpOnly; Secure; SameSite=Strict` } });
      }
      if (p === '/admin/api/esci' && POST) {
        return new Response('ok', { headers: { 'set-cookie': 'admin=; Path=/admin; Max-Age=0; HttpOnly; Secure; SameSite=Strict' } });
      }
      const ma = leggiCookie(req, 'admin');
      const sess = ma ? await leggiToken(env, ma) : null;
      if (!sess?.admin) return new Response('accesso negato', { status: 401 });

      if (p === '/admin/api/dati') {
        // Chi tiene aperta la dashboard con il proprio account collegato risulta attivo anche come studente.
        ctx.waitUntil(utenteCollegato(env, req).catch(() => null));
        const [dati, spese] = await Promise.all([aDO(env, '/dati'), speseMeta(env)]);
        return json({ ...dati, speseMeta: spese });
      }
      if (p === '/admin/api/leghe' && req.method === 'GET') {
        if (!env.ADMIN_PASSWORD || !env.CHIAVE_ACCESSO) {
          return json({ errore: 'Accesso amministrativo non configurato.' }, 503, { 'cache-control': 'no-store' });
        }
        const dati = await aDO(env, '/dati-leghe', { settimana: url.searchParams.get('settimana') });
        return json(dati, dati.errore ? 400 : 200, { 'cache-control': 'no-store' });
      }
      if (p === '/admin/api/abilita' && POST) {
        const { email: e, materie } = await req.json();
        const email = normalizza(e);
        const valide = (materie || []).filter((m) => A_PAGAMENTO.includes(m) || usaProduct(m) || VIDEO[m]);
        if (!emailValida(email) || !valide.length) return json({ errore: 'Email o materie non valide.' }, 400);
        return json(await aDO(env, '/abilita', { email, materie: conMaterieDeiVideo(valide), origine: 'manuale' }));
      }
      if (p === '/admin/api/revoca' && POST) {
        const { email, materia } = await req.json();
        return json(await aDO(env, '/revoca', { email: normalizza(email), materia }));
      }
      // Demo di 24 ore dalla scheda dello studente (worker/demo.mjs): solo le materie del sito, non i videocorsi.
      if (p === '/admin/api/demo' && POST) {
        const { email: e, materie } = await req.json().catch(() => ({}));
        const email = normalizza(e);
        const valide = (Array.isArray(materie) ? materie : []).filter((m) => A_PAGAMENTO.includes(m));
        if (!emailValida(email)) return json({ errore: 'Email non valida.' }, 400);
        if (!valide.length) return json({ errore: 'La demo vale per le materie del sito: scegline almeno una (i videocorsi non hanno la demo).' }, 400);
        return json(await aDO(env, '/demo-avvia', { email, materie: valide }));
      }
      if (p === '/admin/api/demo-termina' && POST) {
        const { email, materia } = await req.json().catch(() => ({}));
        if (typeof materia !== 'string') return json({ errore: 'Materia non valida.' }, 400);
        return json(await aDO(env, '/demo-termina', { email: normalizza(email), materia }));
      }
      if (p === '/admin/api/premium' && POST) {
        const headers = { 'cache-control': 'private, no-store' };
        if (!env.ADMIN_PASSWORD || !env.CHIAVE_ACCESSO) return json({ errore: 'Accesso amministrativo non configurato.' }, 503, headers);
        if (req.headers.get('origin') !== url.origin) return json({ errore: 'Origine non valida.' }, 403, headers);
        const dati = await req.json().catch(() => null);
        const email = typeof dati?.email === 'string' ? normalizza(dati.email) : '';
        if (!emailValida(email) || typeof dati?.attivo !== 'boolean') return json({ errore: 'Email o comando non valido.' }, 400, headers);
        const r = await aDO(env, '/premium-manuale', { email, attivo: dati.attivo });
        return json(r, r.ok ? 200 : 404, headers);
      }
      if (p === '/admin/api/gm') {
        const headers = { 'cache-control': 'private, no-store' };
        if (!POST) return json({ errore: 'Metodo non consentito.' }, 405, { ...headers, allow: 'POST' });
        if (!env.ADMIN_PASSWORD || !env.CHIAVE_ACCESSO) return json({ errore: 'Accesso amministrativo non configurato.' }, 503, headers);
        if (!stessaOrigineDispositivi(req)) return json({ errore: 'Origine o formato non valido.' }, 403, headers);
        const dati = await req.json().catch(() => null);
        const email = typeof dati?.email === 'string' ? normalizza(dati.email) : '';
        if (!emailValida(email) || typeof dati?.attivo !== 'boolean') return json({ errore: 'Email o comando non valido.' }, 400, headers);
        const r = await aDO(env, '/gm-manuale', { email, attivo: dati.attivo });
        return json(r, r.ok ? 200 : 404, headers);
      }
      if (p === '/admin/api/email-stato' && req.method === 'GET') return json(await aDO(env, '/em-dashboard'), 200, { 'cache-control': 'no-store' });
      if (p === '/admin/api/email-storico' && req.method === 'GET') {
        const headers = { 'cache-control': 'private, no-store' };
        if (!env.ADMIN_PASSWORD || !env.CHIAVE_ACCESSO) return json({ errore: 'Accesso amministrativo non configurato.' }, 503, headers);
        const filtri = Object.fromEntries(['giorni', 'giorno', 'tipo', 'pagina'].map((k) => [k, url.searchParams.get(k)]));
        return json(await aDO(env, '/em-storico', filtri), 200, headers);
      }
      if (p.startsWith('/admin/api/email-promo/')) {
        const headers = { 'cache-control': 'private, no-store' };
        if (!env.ADMIN_PASSWORD || !env.CHIAVE_ACCESSO) return json({ errore: 'Accesso amministrativo non configurato.' }, 503, headers);
        const azione = p.slice('/admin/api/email-promo/'.length);
        if ((['catalogo', 'candidati', 'nuovi-candidati'].includes(azione) && req.method === 'GET') ||
            (['anteprima', 'invia', 'nuovi-anteprima', 'nuovi-invia'].includes(azione) && POST)) {
          if (POST && req.headers.get('origin') !== url.origin) return json({ errore: 'Origine non valida.' }, 403, headers);
          const dati = POST ? await req.json().catch(() => null) : Object.fromEntries(url.searchParams);
          if (!dati || typeof dati !== 'object' || Array.isArray(dati)) return json({ errore: 'Richiesta non valida.' }, 400, headers);
          const r = await aDO(env, '/promo-' + azione, dati);
          return json(r, r.stato || 200, headers);
        }
        return json({ errore: 'Pagina non trovata.' }, 404, headers);
      }
      if (p === '/admin/api/email-interruttore' && POST) {
        const { tipo, attivo } = await req.json().catch(() => ({}));
        return json(await aDO(env, '/em-interruttore', { tipo, attivo }));
      }
      if ((p === '/admin/api/email-anteprima' && req.method === 'GET') || (p === '/admin/api/email-prova' && POST)) {
        const { tipo, percentuale } = POST ? await req.json().catch(() => ({})) : { tipo: url.searchParams.get('tipo'), percentuale: url.searchParams.get('percentuale') };
        if (!FLUSSI_EMAIL.includes(tipo) && tipo !== 'lega' && tipo !== TIPO_OFFERTA_24H) return json({ errore: 'Modello non valido.' }, 400);
        const perc = Number(percentuale);
        const m = tipo === TIPO_OFFERTA_24H ? esempioOfferta24h(Number.isInteger(perc) && perc >= 5 && perc <= 60 ? perc : undefined) : esempioEmail(tipo);
        if (!POST) return new Response(m.html, { headers: {
          'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store',
          'content-security-policy': "default-src 'none'; img-src https://ripetizionidianalisi.com; style-src 'unsafe-inline'; sandbox",
        } });
        const destinatario = env.EMAIL_PROVA_DESTINATARIO || 'carminetornincasa98@gmail.com';
        const prova = await inviaEmailResend(env, destinatario, { ...m, subject: `[PROVA] ${m.subject}` }, undefined, 'prova');
        return json(prova.ok ? { ok: true } : { errore: 'Invio di prova non riuscito.' });
      }
      if (p === '/admin/api/promemoria-prova' && POST) { // email di prova del promemoria, con i dati veri dell'account se esiste
        const email = normalizza((await req.json().catch(() => ({}))).email);
        if (!emailValida(email)) return json({ errore: 'Email non valida.' }, 400);
        return json(await provaPromemoria(env, aDO, firmaToken, await catalogoDomande(env).catch(() => ({})), email));
      }
      if (p === '/admin/api/promemoria-tutti' && POST) {
        return json(await inviaATutti(env, aDO, firmaToken, await catalogoDomande(env).catch(() => ({}))));
      }
      if (p === '/admin/api/promemoria-stato') return json(await statoPromemoria(env, aDO));
      if (p === '/admin/api/segnalazioni') return json(await aDO(env, '/segnalazioni', {}));
      if (p === '/admin/api/segnalazione-letta' && POST) {
        const { id, letta } = await req.json().catch(() => ({}));
        return json(await aDO(env, '/segnalazione-letta', { id, letta }));
      }
      if (p === '/admin/api/reset' && POST) {
        const email = normalizza((await req.json()).email);
        const alfabeto = 'abcdefghjkmnpqrstuvwxyz23456789';
        const provvisoria = [...crypto.getRandomValues(new Uint8Array(10))].map((b) => alfabeto[b % alfabeto.length]).join('');
        const sale = nuovoSale();
        const r = await aDO(env, '/utente-password', { email, hash: await hashPassword(provvisoria, sale), sale, iterazioni: ITERAZIONI_PBKDF2 });
        if (!r.ok) return json({ errore: 'Nessun account con questa email.' }, 404);
        await aDO(env, '/dispositivo-rimuovi', { email });
        return json({ password: provvisoria });
      }
      if (p === '/admin/api/scollega' && POST) {
        const email = normalizza((await req.json()).email);
        return json(await aDO(env, '/dispositivo-rimuovi', { email }));
      }
      // Sospensione di un account (scheda dello studente): attivo = true sospende, false riattiva.
      if (p === '/admin/api/sospendi' && POST) {
        const headers = { 'cache-control': 'private, no-store' };
        if (req.headers.get('origin') !== url.origin) return json({ errore: 'Origine non valida.' }, 403, headers);
        const dati = await req.json().catch(() => null);
        const email = typeof dati?.email === 'string' ? normalizza(dati.email) : '';
        if (!emailValida(email) || typeof dati?.attivo !== 'boolean') return json({ errore: 'Email o comando non valido.' }, 400, headers);
        const r = await aDO(env, '/utente-sospendi', { email, attivo: dati.attivo, motivo: pulisciMotivo(dati.motivo) });
        return json(r, r.ok ? 200 : 404, headers);
      }
      return new Response('non trovato', { status: 404 });
    }

    // ===== formulari gratuiti: il PDF si scarica con un account, anche gratuito (src/pages/formulari) =====
    // anche in inglese: /pdf/formulari/en/<materia>.pdf, con la pagina /en/formulari/<materia>
    // Contatore dei download per la dashboard (07/12/2026, richiesta di Carmine): conteggio anonimo nella tabella eventi,
    // «pdf-post» per i PDF dei post di Instagram e «pdf-formulario» per i formulari, con lo slug nel campo materia.
    // Si conta la richiesta dell'intero file: non HEAD né le richieste parziali (Range). Gli account GM non vengono contati.
    const contaDownload = (evento, slug, io) => {
      if (req.method !== 'GET' || req.headers.get('range') || io?.gm) return;
      ctx.waitUntil(aDO(env, '/evento', { giorno: new Date().toISOString().slice(0, 10), evento, materia: slug }).catch(() => {}));
    };
    const pdfFormulario = url.pathname.match(/^\/pdf\/formulari\/((?:en|es|de|fr)\/)?([a-z0-9-]+)\.pdf$/);
    if (pdfFormulario) {
      const io = await utenteCollegato(env, req).catch(() => null);
      if (!io) return new Response(null, { status: 302, headers: { location: `${pdfFormulario[1] ? '/' + pdfFormulario[1].slice(0, -1) : ''}/formulari/${pdfFormulario[2]}#scarica`, 'cache-control': 'no-store' } });
      const r = await env.ASSETS.fetch(senzaCondizioni(req));
      const out = new Response(r.body, r);
      out.headers.set('cache-control', 'private, no-store');
      out.headers.set('x-robots-tag', 'noindex');
      out.headers.set('content-disposition', `attachment; filename="${pdfFormulario[1] === 'fr/' ? 'Formulaire' : pdfFormulario[1] === 'de/' ? 'Formelsammlung' : pdfFormulario[1] ? 'Formula-sheet' : 'Formulario'}-${pdfFormulario[2]}.pdf"`);
      if (r.status === 200) contaDownload('pdf-formulario', pdfFormulario[2], io);
      return out;
    }

    // ===== PDF dei post di Instagram (06/12/2026, src/pages/post-instagram.astro): si scaricano con un account =====
    const pdfPost = url.pathname.match(/^\/pdf\/post\/([a-z0-9-]+)\.pdf$/);
    if (pdfPost) {
      const io = await utenteCollegato(env, req).catch(() => null);
      if (!io) return new Response(null, { status: 302, headers: { location: `/accedi?nuovo=1&dopo=${encodeURIComponent(`/post-instagram#${pdfPost[1]}`)}`, 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
      // Dal 12/12/2026 (richiesta di Carmine), con PDF_POST_INSTAGRAM attivo, il PDF si rilascia a chi segue la pagina
      // Instagram e ha commentato sotto il post (worker/pdf-post.mjs). La pagina fa il controllo e apre il PDF con un
      // lasciapassare di pochi minuti; chi arriva qui senza, viene controllato adesso e, se manca qualcosa, torna
      // alla pagina, che gli dice che cosa manca.
      const altrove = (location) => new Response(null, { status: 302, headers: { location, 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
      if (!postEsiste(pdfPost[1])) return altrove('/post-instagram');
      const servizi = serviziPdfPost(env);
      if (!(await lasciapassareValido(io, pdfPost[1], url.searchParams.get('pass'), servizi))) {
        const esito = await verificaPost(env, io, pdfPost[1], servizi);
        if (!esito.ok) return altrove(`/post-instagram?post=${pdfPost[1]}&manca=${(esito.manca || [esito.errore || 'instagram']).join('.')}#${pdfPost[1]}`);
      }
      const r = await env.ASSETS.fetch(senzaCondizioni(req));
      if (r.status !== 200) return new Response(null, { status: 302, headers: { location: '/post-instagram', 'cache-control': 'no-store' } });
      const out = new Response(r.body, r);
      out.headers.set('content-type', 'application/pdf');
      out.headers.set('cache-control', 'private, no-store');
      out.headers.set('x-robots-tag', 'noindex');
      out.headers.set('content-disposition', `attachment; filename="${pdfPost[1]}.pdf"`);
      contaDownload('pdf-post', pdfPost[1], io);
      return out;
    }

    // Glossario tolto dal sito (04/11/2026, richiesta di Carmine): i vecchi indirizzi portano alla home.
    if (/^\/(en\/)?glossario\/?$/.test(url.pathname)) {
      return new Response(null, { status: 301, headers: { location: url.pathname.startsWith('/en/') ? '/en/' : '/', 'cache-control': 'no-store' } });
    }

    // SEO (25/11/2026): le pagine di Chimica e Biologia del semestre filtro erano le più cercate in italiano
    // (gli studenti incollano il testo delle domande). Invece della home portano al capitolo dello stesso
    // argomento nel TOLC-S, nella stessa sezione, così Google trasferisce il valore a una pagina affine.
    const exScienze = url.pathname.match(/^\/(?:(en)\/)?(chimica|biologia)-semestre-filtro(?:\/[^/]+(?:\/(teoria|esercizi-svolti|esercizi|domande)(?:[\/.].*)?)?)?\/?$/);
    if (exScienze) {
      const [, en, capitolo, sezione] = exScienze;
      const dest = `${en ? '/en' : ''}/tolc-s/${capitolo}/${sezione || 'teoria'}`;
      return new Response(null, { status: 301, headers: { location: dest, 'cache-control': 'public, max-age=86400' } });
    }

    // Informatica tolta dal sito (24/11/2026, richiesta di Carmine): università, superiori e corsi USA
    // di Computer Science. I vecchi indirizzi portano alla home della lingua.
    // Stessa cosa per Chimica e Biologia del semestre filtro (24/11/2026, richiesta di Carmine).
    const exInformatica = url.pathname.match(/^\/(?:(en|es|fr|de)\/)?(?:(?:studio-guidato|vetrine(?:\/[a-z]{2})?|og(?:\/[a-z]{2})?|dati-[a-z-]+|figure)\/)?(?:informatica(?:-superiori-[1-5])?|(?:chimica|biologia)-semestre-filtro|us\/(?:introduction-to-computer-science|data-structures))(?:--\d+)?(?:[\/.].*)?$/);
    if (exInformatica) {
      return new Response(null, { status: 301, headers: { location: exInformatica[1] ? `/${exInformatica[1]}/` : '/', 'cache-control': 'no-store' } });
    }

    // ===== contenuti: oscuramento e consegna =====
    const info = analizza(url.pathname);
    // I PDF degli argomenti e le pagine di stampa sono stati tolti (03/11/2026, richiesta di Carmine):
    // i vecchi indirizzi portano alla teoria dell'argomento. Restano solo i PDF dei formulari (sopra).
    // (la pagina di stampa dei formulari, /formulari/<materia>/stampa, è un'altra cosa: la gestisce il blocco dei formulari più sotto)
    if (info && (info.tipo === 'pdf' || info.tipo === 'stampa') && info.materia !== 'formulari') {
      return new Response(null, { status: 301, headers: { location: `${info.pref}/${info.materia}/${info.argomento}/teoria`, 'cache-control': 'no-store' } });
    }
    // Materie gratuite con account (src/data/con-account.mjs): stesse anteprime delle materie a pagamento, aperte da qualsiasi account.
    const protetta = info && ((vendita && A_PAGAMENTO.includes(info.materia)) || conAccount(info.materia));
    const schedaSvoltaLibera = info?.tipo === 'esercizi-svolti' && info.n > 0
      && info.n <= schedeLibere(info.materia, info.argomento);
    // La sessione si verifica solo per le pagine e i PDF, non per font, stili e immagini.
    const pagina = !/\.[a-z0-9]+$/i.test(url.pathname) || /\.(html|pdf)$/i.test(url.pathname);
    const corsoUsa = usaCoursePath(url.pathname);
    const io = pagina || corsoUsa ? await utenteCollegato(env, req).catch(() => null) : null;
    const usaBloccato = corsoUsa && corsoUsaRiservato(corsoUsa.slug, io);
    const usaAnteprima = corsoUsa && usStudyPreviewPage(corsoUsa.slug, corsoUsa.section);
    if (usaBloccato && corsoUsa.section && corsoUsa.section !== 'sblocca' && !usaAnteprima) {
      return new Response(null, { status: 302, headers: { location: sbloccaUsa(corsoUsa.slug), 'cache-control': 'private, no-store' } });
    }
    let risposta;
    // Materia della pagina (anche la pagina principale della materia): serve per la spunta.
    const primo = url.pathname.slice(prefissoLingua(url.pathname).length).split('/')[1]?.replace(/\.html$/, '');
    let sbloccataQui = corsoUsa ? !usaBloccato : Boolean(io && A_PAGAMENTO.includes(primo) && io.materie.includes(primo));
    if (protetta) {
      sbloccataQui = conAccount(info.materia) ? Boolean(io) : Boolean(io?.materie.includes(info.materia));
      // Googlebot, Bingbot e i motori di ricerca delle IA verificati leggono la pagina intera, con la parte riservata
      // segnata; ai motori delle IA la parte riservata arriva con la fonte da citare (worker/motori.mjs).
      const ridotta = info.tipo === 'teoria' || info.tipo === 'voce' || info.tipo === 'esercizi' || (info.tipo === 'esercizi-svolti' && info.n && !schedaSvoltaLibera);
      const motore = !sbloccataQui && ridotta && req.method === 'GET'
        ? await motoreVerificato(req).catch(() => null) : null;
      if (motore) {
        const fonte = MOTORI_IA.has(motore) ? { url: `https://ripetizionidianalisi.com${url.pathname}`, lingua: info.pref === '/en' ? 'en' : 'it' } : null;
        risposta = paginaPerMotore(await env.ASSETS.fetch(senzaCondizioni(req)), info.tipo, info.n, fonte);
        risposta = new Response(risposta.body, risposta);
        if (motore === 'bing') risposta.headers.set('x-robots-tag', 'nocache');
      } else if (!sbloccataQui) {
        if (info.tipo === 'pdf' || info.tipo === 'stampa') {
          risposta = await rispostaVetrina(env, req, `${info.pref}/${info.materia}/sblocca`);
        } else if (info.tipo === 'esercizi-svolti' && info.n && !schedaSvoltaLibera) {
          // scheda bloccata: vetrina con titolo e tracce, svolgimenti tolti (scripts/vetrine.mjs)
          risposta = await rispostaVetrina(env, req, `/vetrine${info.pref}/${info.materia}/${info.argomento}/esercizi-svolti/${info.n}`);
        } else if (info.tipo === 'teoria') {
          risposta = await rispostaVetrina(env, req, `/vetrine${info.pref}/${info.materia}/${info.argomento}/teoria`);
        } else if (info.tipo === 'voce') {
          // enunciato in chiaro, dimostrazione tolta (scripts/vetrine.mjs)
          risposta = await rispostaVetrina(env, req, `/vetrine${info.pref}/${info.materia}/${info.argomento}/teoria/${info.ancora}`);
        } else if (info.tipo === 'esercizi') {
          risposta = await rispostaVetrina(env, req, info.n
            ? `/vetrine${info.pref}/${info.materia}/${info.argomento}/esercizi/${info.n}`
            : `/vetrine${info.pref}/${info.materia}/${info.argomento}/esercizi`);
        } else if (info.tipo === 'eserciziario') {
          // Eserciziario: tracce in chiaro; esercizi guida e risultati solo nella prima parte (scripts/vetrine.mjs)
          risposta = await rispostaVetrina(env, req, `/vetrine${info.pref}/${info.materia}/${info.argomento}/eserciziario`);
        }
      }
    }
    // Formulari (24/11/2026, «porta socchiusa»): agli ospiti le prime sezioni (vetrina di scripts/vetrine.mjs),
    // la pagina di stampa solo con un account; Googlebot e Bingbot verificati leggono tutto, con la parte riservata segnata.
    const formulario = url.pathname.match(/^(\/(?:en|es|de|fr))?\/formulari\/([a-z0-9-]+)(\/stampa)?(?:\.html)?\/?$/);
    if (!risposta && formulario && !io && (req.method === 'GET' || req.method === 'HEAD')) {
      const pref = formulario[1] || '';
      if (formulario[3]) return new Response(null, { status: 302, headers: { location: `${pref}/formulari/${formulario[2]}#scarica`, 'cache-control': 'private, no-store' } });
      const motore = req.method === 'GET' ? await motoreVerificato(req).catch(() => null) : null;
      if (motore) {
        const fonte = MOTORI_IA.has(motore) ? { url: `https://ripetizionidianalisi.com${url.pathname}`, lingua: pref === '/en' ? 'en' : 'it' } : null;
        risposta = paginaPerMotore(await env.ASSETS.fetch(senzaCondizioni(req)), 'formulario', SEZIONI_FORMULARIO_LIBERE, fonte);
        risposta = new Response(risposta.body, risposta);
        if (motore === 'bing') risposta.headers.set('x-robots-tag', 'nocache');
      } else {
        const vetrina = await rispostaVetrina(env, req, `/vetrine${pref}/formulari/${formulario[2]}`);
        if (vetrina.status === 200) risposta = vetrina;
      }
    }
    if (!risposta) risposta = await env.ASSETS.fetch(pagina && req.method === 'GET' ? senzaCondizioni(req) : req);
    if (risposta.status === 404 && (req.method === 'GET' || req.method === 'HEAD')) {
      const alternativa = alternativaStudio(url.pathname);
      if (alternativa) {
        const destinazione = new URL(alternativa.percorso, url);
        const verifica = await env.ASSETS.fetch(new Request(destinazione, { method: 'HEAD' }));
        if (verifica.status === 200 && verifica.headers.get('content-type')?.includes('text/html'))
          return new Response(null, { status: alternativa.stato, headers: { location: destinazione.pathname + url.search, 'cache-control': 'no-store' } });
      }
    }
    if (orientamentoRiservato) risposta = rispostaPrivataOrientamento(risposta);
    // Indirizzi tecnici di Cloudflare (*.workers.dev, anteprime dei rami): mai negli indici, la pagina vera è su ripetizionidianalisi.com.
    if (url.hostname.endsWith('.workers.dev')) {
      risposta = new Response(risposta.body, risposta);
      risposta.headers.set('x-robots-tag', 'noindex');
    }
    // Copie interne delle anteprime: mai negli indici dei motori di ricerca (la pagina vera è quella canonica).
    if (url.pathname.startsWith('/vetrine/')) {
      risposta = new Response(risposta.body, risposta);
      risposta.headers.set('x-robots-tag', 'noindex');
    }
    // File di testo (llms.txt, robots.txt, sitemap.xml): senza charset i browser e alcuni robot leggono male le lettere accentate.
    const tipoFile = risposta.headers.get('content-type') || '';
    if (/^(text\/plain|application\/xml|text\/xml)/.test(tipoFile) && !/charset/i.test(tipoFile)) {
      risposta = new Response(risposta.body, risposta);
      risposta.headers.set('content-type', `${tipoFile}; charset=utf-8`);
    }
    const html = (risposta.headers.get('content-type') || '').includes('text/html');

    // Pagine: mai copie riusate, né dal browser né da cache intermedie.
    if (html) {
      risposta = new Response(risposta.body, risposta);
      risposta.headers.set('cache-control', 'private, no-store');
      risposta.headers.delete('etag');
      risposta.headers.delete('last-modified');
      if (io?.gm !== true) {
        const rimuovi = { element(element) { element.remove(); } };
        const filtro = new HTMLRewriter().on('[data-orientamento-gm]', rimuovi);
        // Gli ospiti ricevono solo il catalogo pubblico. Dati di ripresa, spunte
        // e materiali personali servono dopo l'accesso, anche per i non GM.
        if (!io) filtro.on('[data-solo-sessione]', rimuovi);
        risposta = filtro.transform(risposta);
      }
      if (primo === BOCCONI.slug && percorsoNormalizzato.endsWith('/simulazione') && accessoBocconi(env, io)) {
        risposta = new HTMLRewriter().on('[data-bocconi]', {
          element(element) { element.setAttribute('data-accesso-completo', ''); },
        }).transform(risposta);
      }
      if (corsoUsa) {
        const rimuovi = { element(element) { element.remove(); } };
        const accesso = new HTMLRewriter();
        if (usaBloccato) {
          accesso.on('[data-usa-content]', rimuovi);
          if (!hasUsStudyPages(corsoUsa.slug))
            accesso.on('[data-usa-course-nav]', rimuovi);
        } else accesso.on('[data-usa-outline]', rimuovi).on('[data-usa-preview]', rimuovi);
        risposta = accesso.transform(risposta);
      }
    }
    // Progressi per argomento: teoria e schede svolte aperte per intero da chi ha l'account.
    if (html && io && info && req.method === 'GET' && risposta.status < 400 && (info.tipo === 'teoria' || (info.tipo === 'esercizi-svolti' && info.n))) {
      const intera = !protetta || sbloccataQui || schedaSvoltaLibera;
      if (intera) ctx.waitUntil(aDO(env, '/liv-vista', { email: io.email, materia: info.materia, argomento: info.argomento, tipo: info.tipo, n: info.n || 0 }).catch(() => {}));
    }
    // Il client attiva la misura della ripresa solo per gli ospiti che hanno già visto l'invito.
    if (html && !io && leggiCookie(req, COOKIE_FERMO)) {
      risposta = new HTMLRewriter().on('html[data-studio-materia]', {
        element(e) { e.setAttribute('data-fermo-visto', ''); },
      }).transform(risposta);
    }
    // Segni sulla pagina: utente collegato, materie sbloccate (spunte).
    if (html && io) {
      const nome = nomeVisibile(io);
      const en = /^\/(?:en|us)(\/|$)/.test(url.pathname);
      const linguaLivello = en ? 'en' : /^\/fr(?:\/|$)/.test(url.pathname) ? 'fr' : /^\/de(?:\/|$)/.test(url.pathname) ? 'de' : /^\/es(?:\/|$)/.test(url.pathname) ? 'es' : 'it';
      const st = livelloDa(io.exp || 0, linguaLivello);
      const riscrivi = new HTMLRewriter();
      // Spazio personale in home (worker/spazio.mjs).
      for (const [sel, v] of Object.entries(spazioHome(st, nome, en, linguaLivello))) {
        riscrivi.on(sel, {
          element(e) {
            if (v.stile) e.setAttribute('style', v.stile);
            if (v.mostra) e.removeAttribute('hidden');
            if (v.html !== undefined) e.setInnerContent(v.html, { html: true });
            else if (v.testo !== undefined) e.setInnerContent(v.testo);
          },
        });
      }
      risposta = riscrivi.on('.bottone-account .se-collegato', {
        element(e) { e.setInnerContent(nome.length > 18 ? `${nome.slice(0, 17)}…` : nome); },
      }).on('.bottone-livello .nome-utente', {
        element(e) { e.setInnerContent(nome.length > 18 ? `${nome.slice(0, 17)}…` : nome); },
      }).on('.bottone-livello .exp-livello', {
        element(e) { e.setInnerContent(st.exp.toLocaleString(en ? 'en-US' : linguaLivello === 'fr' ? 'fr-FR' : linguaLivello === 'de' ? 'de-DE' : linguaLivello === 'es' ? 'es-ES' : 'it-IT')); },
      }).on('.bottone-livello .fascia-nome', {
        element(e) { e.setInnerContent(nomeRango(st.livello, linguaLivello)); },
      }).on('.bottone-livello .stemma-testata', {
        element(e) { e.setInnerContent(stemmaSVG(rangoDi(st.livello), { perc: st.perc, id: 't', grado: gradoDi(st.livello) }), { html: true }); },
      }).on('.bottone-livello .barra-testata > span', {
        element(e) { e.setAttribute('style', `width:${st.perc}%`); },
      }).on('.bottone-livello', {
        element(e) {
          e.setAttribute('style', stileRango(rangoDi(st.livello)));
          e.setAttribute('aria-label', en ? `${nome}, level ${st.livello}, ${st.fascia}, ${st.exp} XP: open the level panel` : linguaLivello === 'fr' ? `${nome}, niveau ${st.livello}, ${st.fascia}, ${st.exp} XP. Ouvrir le panneau de niveau` : linguaLivello === 'de' ? `${nome}, Stufe ${st.livello}, ${st.fascia}, ${st.exp} XP. Stufenübersicht öffnen` : linguaLivello === 'es' ? `${nome}, nivel ${st.livello}, ${st.fascia}, ${st.exp} XP. Abrir el panel de nivel` : `${nome}, livello ${st.livello}, ${st.fascia}, ${st.exp} EXP: apri il riquadro del livello`);
          e.setAttribute('data-stato', JSON.stringify({ l: st.livello, f: st.fascia, r: st.frase, x: st.exp, b: st.base, p: st.prossimo, m: st.mancano, c: st.perc }));
        },
      }).on('.lega-testata', {
        // Coppa della lega accanto al riquadro del livello (14/12/2026): stessi colori del rango.
        element(e) { e.setAttribute('style', stileRango(rangoDi(st.livello))); },
      }).on('.bottone-livello .numero-livello', {
        element(e) { e.setInnerContent(String(st.livello)); },
      }).on('html', {
        element(e) {
          // le materie gratuite con account non sono «sbloccate»: niente spunta né protezioni delle materie acquistate
          // «sfondo-prova» (sfondo bianco, src/components/SfondoProva.astro) era solo per gli account GM; dal 17/12/2026 i GM
          // vedono il sito con la stessa grafica degli altri account (richiesta di Carmine). Per riaccenderla: io.gm ? 'sfondo-prova' : ''.
          const classi = [(e.getAttribute('class') || ''), io ? 'collegato' : '', sbloccataQui && !(info && conAccount(info.materia)) ? 'sbloccato' : ''].filter(Boolean).join(' ').trim();
          e.setAttribute('class', classi);
          e.setAttribute('data-materie', io.materie.join(' '));
          // demo di 24 ore: scadenze delle prove in corso e prove terminate da segnalare (src/components/DemoMateria.astro)
          for (const [nome, valore] of Object.entries(attributiDemo(io, MATERIE, PREZZI))) e.setAttribute(nome, valore);
        },
      }).transform(risposta);
    }

    // Conteggio visite (solo pagine).
    // Si contano solo le persone: robot, anteprime dei link e strumenti automatici restano fuori.
    const ua = req.headers.get('user-agent') || '';
    if (req.method === 'GET' && html && ua && !ROBOT.test(ua) && risposta.status < 400) {
      const adesso = new Date();
      const giorno = adesso.toISOString().slice(0, 10);
      const minuto = adesso.getUTCHours() * 60 + adesso.getUTCMinutes();
      // La pagina Sblocca di ogni materia e la pagina di ogni videocorso si contano a parte (percorso d'acquisto in dashboard).
      const senzaPrefisso = p.replace(/^\/(?:en|es|de|fr)(?=\/)/, '');
      const sbl = senzaPrefisso.match(/^\/([^/]+)\/sblocca\/?$/), vid = senzaPrefisso.match(/^\/videocorsi\/([^/]+)\/?$/);
      const sezione = info ? (info.argomento ? `${info.materia}/${info.argomento}` : info.materia)
        : sbl ? `${sbl[1]}/sblocca` : vid ? `videocorsi/${vid[1]}`
        : (url.pathname.split('/')[1]?.replace(/\.html$/, '') || 'home');
      const fonte = url.pathname.startsWith('/vetrine/') ? null : fonteIngresso(req, url);
      // Campagna del link (per esempio ?utm_campaign=limiti-notevoli nei caroselli): solo lettere, numeri e trattini.
      const campagnaGrezza = (url.searchParams.get('utm_campaign') || '').toLowerCase();
      const campagna = fonte && /^[a-z0-9-]{1,40}$/.test(campagnaGrezza) ? campagnaGrezza : null;
      // Visitatore unico del giorno: impronta non reversibile di giorno, indirizzo e browser (nessun dato personale salvato).
      const h = await improntaGiornaliera(req, giorno);
      const mobile = /Mobi|Android|iPhone|iPad/i.test(ua);
      ctx.waitUntil(aDO(env, '/visita', { giorno, sezione, fonte, campagna, h, mobile, minuto }).catch(() => {}));
      // La prima provenienza resta in un cookie per 90 giorni: serve a sapere da dove arriva chi poi si iscrive.
      if (fonte && !leggiCookie(req, 'fonte')) {
        try { risposta.headers.append('set-cookie', `fonte=${encodeURIComponent(fonte)}; Path=/; Max-Age=7776000; HttpOnly; Secure; SameSite=Lax`); } catch { /* intestazioni bloccate */ }
      }
      const attribuzione = cookieAttribuzione(fonte);
      if (attribuzione) risposta.headers.append('set-cookie', attribuzione);
      // L'ultima campagna con cui si è arrivati resta 90 giorni: all'iscrizione viene salvata nell'account.
      const cookieCamp = cookieCampagna(campagna);
      if (cookieCamp) { try { risposta.headers.append('set-cookie', cookieCamp); } catch { /* intestazioni bloccate */ } }
    }
    return risposta;
  },
};
