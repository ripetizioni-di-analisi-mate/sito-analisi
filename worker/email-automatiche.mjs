import { MATERIE_FR } from '../src/data/materie-fr.ts';
import { MATERIE_DE } from '../src/data/materie-de.ts';
import { MATERIE } from '../src/data/materie.ts';
import { MATERIE_EN } from '../src/data/materie-en.ts';
import { MATERIE_ES } from '../src/data/materie-es.ts';
import { componiEmail, intestazioniDisiscrizione, inviaEmailResend, mittenteEmail, SITO_EMAIL, tettoEmail } from './email.mjs';
import { componiPromemoria } from './promemoria.mjs';
import { componiAvvisoLega } from './avvisi-lega.mjs';
import { contaPromozioniOggi, promozioniEmail } from './promozioni-email.mjs';
import { registraAvvioEmail, registraInviiEmail, storicoEmail } from './storico-email.mjs';
import { TIPO_SALUTO, candidatiSaluto, componiSaluto, contaRisposte, mittenteSaluto } from './saluto-iscritti.mjs';
import { CON_SESSIONE, creaTabellaTesti, giorniSpentiPrima, giorniStudio, inOrario, leggiRegole, leggiTesti, oreAttesa, oreDi, pausaMassima, ULTIMA_ATTIVITA } from './email-regole.mjs';
import { creaTabelleOra, mandaAuguri } from './email-ora.mjs';
import { festaDiOggi, TIPO_AUGURI } from './auguri.mjs';

const GIORNO = 86400000;
const ORA = GIORNO / 24;
const PERCENTUALE = 15;
const ORIGINE = 'analisi-1';
const DESTINAZIONE = 'analisi-2';
const MATERIE_ATTIVE = new Map(MATERIE.filter((m) => m.attiva).map((m) => [m.slug, m]));
export const FLUSSI_EMAIL = ['prima-prova', 'studio', 'seconda-materia', TIPO_SALUTO];
// Promemoria «Riprendi da dove eri»: giorni di assenza in cui parte un'email, dalle regole scelte in dashboard
// (giorniStudio in worker/email-regole.mjs). Di partenza (richieste di Carmine del 27/12/2026): nel primo mese una al
// giorno con una pausa ogni 2-3 giorni (3º, 7º, 10º, 14º, …), dal 31º un giorno sì e uno no, fino al 56º; al rientro il
// conto riparte. Testi in worker/promemoria-testi.mjs.
// Giorni di calendario, non blocchi di 24 ore: altrimenti la pausa finirebbe a metà giornata e non si noterebbe.
const giorniDiAssenza = (ora, ultima) => Math.floor(ora / GIORNO) - Math.floor(ultima / GIORNO);
// Promemoria al giorno: 50 con il piano gratuito di Resend; STUDIO_MAX_GIORNO lo alza insieme a EMAIL_MAX_GIORNO.
const MAX_AUTOMATICHE = 50;
// Salita graduale: un dominio che passa in un giorno da 40 a 800 email rischia la cartella spam (dal 31/12 tetto pieno).
export const SALITA = { '2026-12-27': 150, '2026-12-28': 250, '2026-12-29': 400, '2026-12-30': 600 };
const maxStudio = (env) => Math.min(Number(env.STUDIO_MAX_GIORNO) || MAX_AUTOMATICHE, SALITA[giornoDi(Date.now())] ?? Infinity);
// Il saluto di Carmine ha un posto suo nella giornata (27/12/2026): 20 ogni ora e nessun limite al giorno, senza togliere
// posto ai promemoria di studio. Frequenza, orario e testi si cambiano dalla dashboard (worker/email-regole.mjs).
const ISO = (t) => new Date(t).toISOString();
const giornoDi = (t) => ISO(t).slice(0, 10);
const pref = (lingua) => lingua === 'fr' ? '/fr' : lingua === 'de' ? '/de' : lingua === 'es' ? '/es' : lingua === 'en' ? '/en' : '';
const titoloDi = (slug, lingua) => (lingua === 'fr' && MATERIE_FR[slug]?.[0]) || (lingua === 'de' && MATERIE_DE[slug]?.[0]) || (lingua === 'es' && MATERIE_ES[slug]?.[0]) || (lingua === 'en' && MATERIE_EN[slug]?.titolo) || MATERIE_ATTIVE.get(slug)?.titolo;

export function creaTabelleEmail(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS email_preferenze (
      email TEXT PRIMARY KEY, materia TEXT, richiesto INTEGER, token TEXT, confermato INTEGER, revocato INTEGER
    );
    CREATE INDEX IF NOT EXISTS email_preferenze_richiesto ON email_preferenze(richiesto);
    CREATE TABLE IF NOT EXISTS email_consensi (
      id INTEGER PRIMARY KEY, email TEXT NOT NULL, evento TEXT NOT NULL, quando INTEGER NOT NULL, versione INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS email_consensi_quando ON email_consensi (quando);
    CREATE TABLE IF NOT EXISTS email_config (chiave TEXT PRIMARY KEY, valore TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS email_automatiche (
      id TEXT PRIMARY KEY, email TEXT NOT NULL, tipo TEXT NOT NULL, evento TEXT NOT NULL,
      materia TEXT NOT NULL, argomento TEXT, riferimento INTEGER, prossimo INTEGER NOT NULL, scadenza INTEGER NOT NULL,
      stato TEXT NOT NULL DEFAULT 'attesa', iniziato INTEGER, payload TEXT, tentativi INTEGER NOT NULL DEFAULT 0,
      inviato INTEGER, resend_id TEXT, consegna TEXT, errore INTEGER, sconto TEXT, scade_sconto INTEGER,
      acquisto TEXT, UNIQUE(email, tipo, evento)
    );
    CREATE INDEX IF NOT EXISTS email_automatiche_coda ON email_automatiche(stato, prossimo);
    CREATE INDEX IF NOT EXISTS email_automatiche_inviato ON email_automatiche(inviato);
    CREATE UNIQUE INDEX IF NOT EXISTS email_automatiche_sconto ON email_automatiche(sconto) WHERE sconto IS NOT NULL;
    CREATE INDEX IF NOT EXISTS acquisti_email_materia ON acquisti(email, materia, creato);
  `);
  creaTabellaTesti(sql);
  creaTabelleOra(sql);
}

function preferenze(ar, email) {
  const p = ar.riga('SELECT materia, richiesto, token, confermato, revocato FROM email_preferenze WHERE email = ?', email);
  const studio = ar.riga('SELECT COALESCE(promemoria, 1) AS attivo FROM utenti WHERE email = ?', email)?.attivo === 1;
  return { studio, offerte: Boolean(p?.confermato), inAttesa: Boolean(p?.token), materia: p?.materia || null };
}

function disattivaOfferte(ar, email, ora, daLink = false) {
  const scelta = ar.riga('SELECT confermato, token, revocato FROM email_preferenze WHERE email = ?', email);
  if (!scelta?.confermato && !scelta?.token) {
    // Chi non aveva dato il consenso ma riceve l'offerta di 24 ore ai nuovi iscritti: si registra il «no» alle offerte.
    if (daLink && !scelta?.revocato) ar.sql.exec(`INSERT INTO email_preferenze (email, revocato) VALUES (?, ?)
      ON CONFLICT(email) DO UPDATE SET revocato = excluded.revocato`, email, ora);
    return;
  }
  ar.sql.exec('UPDATE email_preferenze SET token = NULL, confermato = NULL, revocato = ? WHERE email = ?', ora, email);
  ar.sql.exec(`INSERT INTO email_consensi (email, evento, quando, versione) VALUES (?, 'revoca', ?, 1)`, email, ora);
  ar.sql.exec(`UPDATE email_automatiche SET stato = 'annullata', payload = NULL
    WHERE email = ? AND tipo != 'studio' AND stato IN ('attesa', 'invio')`, email);
}

export function flussoAttivo(ar, tipo) {
  const valore = ar.riga('SELECT valore FROM email_config WHERE chiave = ?', tipo)?.valore;
  // Il saluto ai nuovi iscritti nasce in pausa: lo accende Carmine dalla dashboard (worker/saluto-iscritti.mjs).
  // Anche gli auguri per le feste (worker/auguri.mjs).
  return tipo === TIPO_SALUTO || tipo === TIPO_AUGURI ? valore === '1' : valore !== '0';
}

function disponibile(env, tipo) {
  if (!env.RESEND_API_KEY) return false;
  if (tipo === 'studio') return env.PROMEMORIA !== '0';
  // Saluto di Carmine ai nuovi iscritti (23/12/2026): un messaggio personale, senza offerte.
  if (tipo === TIPO_SALUTO) return true;
  return (tipo === 'prima-prova' || tipo === 'seconda-materia') && promozioniEmail.disponibili();
}

export function archivioEmail(ar, p, c) {
  const ora = Date.now();
  switch (p) {
    case '/em-preferenze':
      return preferenze(ar, c.email);
    case '/em-salva': {
      const r = ar.riga('SELECT richiesto, token, confermato FROM email_preferenze WHERE email = ?', c.email);
      const materia = MATERIE_ATTIVE.has(c.materia) ? c.materia : null;
      if (typeof c.studio === 'boolean') {
        ar.sql.exec('UPDATE utenti SET avvisi_lega = COALESCE(avvisi_lega, promemoria, 1), promemoria = ? WHERE email = ?', Number(c.studio), c.email);
        // Prima del supporto per lo spagnolo anche le iscrizioni da /es avevano lingua «en».
        if (c.lingua === 'fr') ar.sql.exec("UPDATE utenti SET lingua = 'fr' WHERE email = ?", c.email);
        if (c.lingua === 'de') ar.sql.exec("UPDATE utenti SET lingua = 'de' WHERE email = ?", c.email);
        if (c.lingua === 'es') ar.sql.exec("UPDATE utenti SET lingua = 'es' WHERE email = ?", c.email);
        if (!c.studio) ar.sql.exec('DELETE FROM promemoria_coda WHERE email = ?', c.email);
      }
      // Dal 26/11/2026 le preferenze dell'account riguardano solo i promemoria: il consenso alle offerte dato
      // all'iscrizione resta com'è (si toglie dal link in fondo alle email).
      if (c.mantieniOfferte) return preferenze(ar, c.email);
      if (!c.offerte) {
        disattivaOfferte(ar, c.email, ora);
        return preferenze(ar, c.email);
      }
      ar.sql.exec(`INSERT INTO email_preferenze (email, materia) VALUES (?, ?)
        ON CONFLICT(email) DO UPDATE SET materia = excluded.materia`, c.email, materia);
      if (r?.confermato || (r?.richiesto && ora - r.richiesto < GIORNO)) return preferenze(ar, c.email);
      const richieste = ar.riga('SELECT COUNT(*) AS n FROM email_preferenze WHERE richiesto >= ?', ora - GIORNO)?.n || 0;
      if (richieste >= 20) return { ...preferenze(ar, c.email), limite: true };
      const token = crypto.randomUUID();
      ar.sql.exec('UPDATE email_preferenze SET richiesto = ?, token = ? WHERE email = ?', ora, token, c.email);
      return { ...preferenze(ar, c.email), token };
    }
    case '/em-consenso-iscrizione':
      // Casella «Voglio ricevere via email offerte…» spuntata all'iscrizione (26/11/2026).
      ar.sql.exec(`INSERT INTO email_preferenze (email, confermato) VALUES (?, ?)
        ON CONFLICT(email) DO UPDATE SET confermato = excluded.confermato, token = NULL, revocato = NULL`, c.email, ora);
      ar.sql.exec(`INSERT INTO email_consensi (email, evento, quando, versione) VALUES (?, 'iscrizione', ?, 2)`, c.email, ora);
      return { ok: true };
    case '/em-conferma-fallita':
      ar.sql.exec('UPDATE email_preferenze SET token = NULL WHERE email = ? AND token = ?', c.email, c.token);
      return { ok: true };
    case '/em-conferma': {
      const modifica = ar.sql.exec(`UPDATE email_preferenze SET confermato = ?, token = NULL, revocato = NULL
        WHERE email = ? AND token = ? AND richiesto >= ?`, ora, c.email, c.token, ora - 2 * GIORNO);
      if (modifica.rowsWritten) ar.sql.exec(`INSERT INTO email_consensi (email, evento, quando, versione) VALUES (?, 'conferma', ?, 1)`, c.email, ora);
      return { ok: modifica.rowsWritten > 0 };
    }
    case '/em-disattiva':
      disattivaOfferte(ar, c.email, ora, true);
      return { ok: true };
    case '/em-offerta': {
      const r = ar.riga(`SELECT sconto, scade_sconto FROM email_automatiche
        WHERE email = ? AND tipo = 'seconda-materia' AND materia = ? AND stato = 'inviata'
        AND scade_sconto > ? AND acquisto IS NULL AND sconto IS NOT NULL
        AND NOT EXISTS (SELECT 1 FROM abilitazioni WHERE email = ? AND materia = ?)`,
        c.email, c.materia, ora, c.email, c.materia);
      return r ? { id: r.sconto, tipo: 'seconda-materia', percentuale: PERCENTUALE, scade: r.scade_sconto } : {};
    }
    case '/em-acquisto':
      ar.sql.exec(`UPDATE email_automatiche SET acquisto = ? WHERE sconto = ? AND email = ? AND materia = ? AND acquisto IS NULL`,
        c.transazione, c.sconto, c.email, c.materia);
      return { ok: true };
    case '/em-interruttore':
      if (!FLUSSI_EMAIL.includes(c.tipo) || typeof c.attivo !== 'boolean') return { errore: 'Flusso non valido.' };
      ar.sql.exec(`INSERT INTO email_config (chiave, valore) VALUES (?, ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore`, c.tipo, c.attivo ? '1' : '0');
      // Il saluto automatico vale per chi si iscrive dopo la prima accensione. Agli iscritti di prima lo manda,
      // su richiesta, l'invio una tantum di /admin/risposte (rotta /saluto-recenti di worker/saluto-iscritti.mjs).
      // Dopo una pausa riprende dagli iscritti degli ultimi tre giorni, non da zero.
      if (c.tipo === TIPO_SALUTO && c.attivo) ar.sql.exec(`INSERT INTO email_config (chiave, valore) VALUES ('saluto-dal', ?)
        ON CONFLICT(chiave) DO NOTHING`, String(ora));
      return { ok: true };
    case '/em-testi':
      // Per gli invii a mano composti dal Worker (worker/promemoria.mjs).
      return { testi: leggiTesti(ar), ultimo: giorniStudio(leggiRegole(ar, 'studio')).at(-1) ?? null };
    case '/em-registra':
      registraInviiEmail(ar.sql, c.righe);
      return { ok: true };
    case '/em-storico':
      return storicoEmail(ar, c, ora);
    case '/em-dashboard': {
      const conteggi = ar.righe(`SELECT tipo, COUNT(inviato) AS inviate,
        SUM(CASE WHEN consegna = 'consegnata' THEN 1 ELSE 0 END) AS consegnate,
        SUM(CASE WHEN stato = 'errore' OR consegna = 'errore' THEN 1 ELSE 0 END) AS errori,
        SUM(CASE WHEN stato IN ('attesa', 'invio') THEN 1 ELSE 0 END) AS coda,
        COUNT(acquisto) AS acquisti
        FROM email_automatiche WHERE prossimo >= ? OR inviato >= ? GROUP BY tipo`, ora - 30 * GIORNO, ora - 30 * GIORNO);
      return {
        flussi: FLUSSI_EMAIL.map((tipo) => ({
          tipo, attivo: flussoAttivo(ar, tipo), disponibile: disponibile(ar.env, tipo),
          avvio: Number(ar.riga('SELECT valore FROM email_config WHERE chiave = ?', 'avvio-email/' + tipo)?.valore) || null,
          ...conteggi.find((r) => r.tipo === tipo),
        })),
        consensi: ar.riga('SELECT COUNT(*) AS n FROM email_preferenze WHERE confermato IS NOT NULL')?.n || 0,
        revoche: ar.riga(`SELECT COUNT(*) AS n FROM email_consensi WHERE evento = 'revoca' AND quando >= ?`, ora - 30 * GIORNO)?.n || 0,
        statoConsegne: ar.riga("SELECT valore FROM email_config WHERE chiave = 'stato-consegne'")?.valore || null,
        risposte: contaRisposte(ar),
      };
    }
    default:
      return null;
  }
}

function accoda(ar, ora, prove) {
  const inserisci = (tipo, r, evento, scadenza) => ar.sql.exec(`INSERT OR IGNORE INTO email_automatiche
    (id, email, tipo, evento, materia, argomento, riferimento, prossimo, scadenza) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    crypto.randomUUID(), r.email, tipo, evento, r.materia, r.argomento || null, r.ultima || null, ora, scadenza);

  if (flussoAttivo(ar, 'prima-prova') && disponibile(ar.env, 'prima-prova')) {
    for (const r of ar.righe(`SELECT u.email, u.creato, e.materia, e.confermato
      FROM email_preferenze e JOIN utenti u ON u.email = e.email
      WHERE u.hash IS NOT NULL AND e.confermato IS NOT NULL AND u.creato BETWEEN ? AND ?
      AND NOT EXISTS (SELECT 1 FROM sessioni WHERE email = u.email AND materia IS NOT NULL)
      AND NOT EXISTS (SELECT 1 FROM acquisti WHERE email = u.email)
      AND NOT EXISTS (SELECT 1 FROM email_automatiche f WHERE f.email = u.email AND f.tipo = 'prima-prova' AND f.evento = u.creato)
      ORDER BY u.creato LIMIT 40`, ISO(ora - 6 * GIORNO), ISO(ora - 2 * GIORNO))) {
      if (prove[r.materia]) inserisci('prima-prova', r, r.creato, Date.parse(r.creato) + 7 * GIORNO);
    }
  }

  if (flussoAttivo(ar, 'seconda-materia') && disponibile(ar.env, 'seconda-materia')) {
    for (const r of ar.righe(`SELECT e.email, MIN(a.creato) AS creato, ? AS materia
      FROM email_preferenze e JOIN acquisti a ON a.email = e.email AND a.materia = ?
      JOIN utenti u ON u.email = e.email AND u.hash IS NOT NULL
      WHERE e.confermato IS NOT NULL AND a.creato BETWEEN ? AND ?
      AND NOT EXISTS (SELECT 1 FROM abilitazioni WHERE email = e.email AND materia = ?)
      AND NOT EXISTS (SELECT 1 FROM acquisti WHERE email = e.email AND materia = ?)
      AND NOT EXISTS (SELECT 1 FROM email_automatiche f WHERE f.email = e.email AND f.tipo = 'seconda-materia' AND f.evento = ?)
      GROUP BY e.email ORDER BY creato LIMIT 40`, DESTINAZIONE, ORIGINE, ISO(ora - 15 * GIORNO), ISO(ora - 7 * GIORNO), DESTINAZIONE, DESTINAZIONE, DESTINAZIONE)) {
      inserisci('seconda-materia', r, DESTINAZIONE, Date.parse(r.creato) + 16 * GIORNO);
    }
  }
}

// Promemoria di studio: a ogni giro si accoda chi manca da almeno 24 ore, è in uno dei giorni di invio e oggi non ne ha
// ancora ricevuti. Chi resta fuori dal tetto del giorno torna fra i candidati al suo prossimo giorno di invio.
// Chi ha appena ricevuto il saluto di Carmine aspetta il giorno dopo. Prima chi ha studiato più di recente: se il tetto non basta per tutti, restano indietro gli assenti da più tempo.
function accodaStudio(ar, ora, posti, giorni) {
  if (posti <= 0 || !giorni.length || !flussoAttivo(ar, 'studio') || !disponibile(ar.env, 'studio')) return;
  const inCoda = ar.riga("SELECT COUNT(*) AS n FROM email_automatiche WHERE tipo = 'studio' AND stato IN ('attesa', 'invio')")?.n || 0;
  if (inCoda >= posti) return;
  for (const r of ar.righe(`SELECT u.email, s.materia, s.argomento, ${ULTIMA_ATTIVITA} AS ultima
    FROM utenti u ${CON_SESSIONE} WHERE u.hash IS NOT NULL AND u.sospeso IS NULL AND COALESCE(u.promemoria, 1) = 1
    AND COALESCE(u.attivo, 0) <= ? AND ${ULTIMA_ATTIVITA} <= ?
    AND ? - CAST(${ULTIMA_ATTIVITA} / ${GIORNO} AS INTEGER) IN (${giorni.join(', ')})
    AND NOT EXISTS (SELECT 1 FROM promemoria p WHERE p.email = u.email AND p.giorno >= ?)
    AND NOT EXISTS (SELECT 1 FROM email_automatiche f WHERE f.email = u.email AND f.tipo = ? AND f.inviato > ?)
    AND NOT EXISTS (SELECT 1 FROM email_automatiche f WHERE f.email = u.email AND f.tipo = 'studio'
      AND (f.stato IN ('attesa', 'invio') OR f.evento = CAST(${ULTIMA_ATTIVITA} AS TEXT) || '/' || ?))
    ORDER BY ultima DESC LIMIT ?`, ora - GIORNO, ora - GIORNO, Math.floor(ora / GIORNO),
    giornoDi(ora), TIPO_SALUTO, ora - GIORNO, giornoDi(ora), posti - inCoda)) {
    ar.sql.exec(`INSERT OR IGNORE INTO email_automatiche
      (id, email, tipo, evento, materia, argomento, riferimento, prossimo, scadenza) VALUES (?, ?, 'studio', ?, ?, ?, ?, ?, ?)`,
      crypto.randomUUID(), r.email, `${r.ultima}/${giornoDi(ora)}`, r.materia || '', r.argomento || null, r.ultima, ora, ora + 20 * ORA);
  }
}

// Saluto ai nuovi iscritti: si accoda a ogni giro (anche orario), così parte un'ora o due dopo l'iscrizione.
function accodaSaluti(ar, ora) {
  if (!flussoAttivo(ar, TIPO_SALUTO) || !disponibile(ar.env, TIPO_SALUTO)) return;
  const dal = Number(ar.riga("SELECT valore FROM email_config WHERE chiave = 'saluto-dal'")?.valore);
  if (!dal) return;
  const regole = leggiRegole(ar, TIPO_SALUTO);
  for (const r of candidatiSaluto(ar, ora, dal, oreAttesa(regole), pausaMassima(regole))) {
    ar.sql.exec(`INSERT OR IGNORE INTO email_automatiche (id, email, tipo, evento, materia, prossimo, scadenza)
      VALUES (?, ?, ?, 'iscrizione', '', ?, ?)`, crypto.randomUUID(), r.email, TIPO_SALUTO, ora, r.scadenza);
  }
}

function destinatarioValido(ar, f) {
  const u = ar.riga(`SELECT u.nome, u.lingua, u.exp, u.sospeso, COALESCE(u.promemoria, 1) AS promemoria,
      MAX(COALESCE(u.attivo, 0), COALESCE((SELECT MAX(ultimo) FROM sessioni WHERE email = u.email), 0),
          COALESCE((SELECT MAX(ultimo_uso) FROM dispositivi WHERE email = u.email), 0)) AS ultima,
      e.confermato, e.materia
    FROM utenti u LEFT JOIN email_preferenze e ON e.email = u.email WHERE u.email = ? AND u.hash IS NOT NULL`, f.email);
  if (!u) return null;
  if (f.tipo === 'studio') return u.promemoria && u.ultima === f.riferimento ? u : null;
  if (f.tipo === TIPO_SALUTO) {
    // Chi nel frattempo ha comprato, ha disattivato le email o è stato sospeso non riceve il saluto.
    const haMaterie = ar.riga('SELECT 1 FROM abilitazioni WHERE email = ? LIMIT 1', f.email)
      || ar.riga('SELECT 1 FROM acquisti WHERE email = ? LIMIT 1', f.email);
    return u.promemoria && !u.sospeso && !haMaterie ? u : null;
  }
  if (!u.confermato) return null;
  if (f.tipo === 'prima-prova') {
    const iniziato = ar.riga('SELECT 1 FROM sessioni WHERE email = ? AND materia IS NOT NULL LIMIT 1', f.email)
      || ar.riga('SELECT 1 FROM acquisti WHERE email = ? LIMIT 1', f.email);
    return u.materia === f.materia && !iniziato ? u : null;
  }
  const possiede = ar.riga('SELECT 1 FROM abilitazioni WHERE email = ? AND materia = ?', f.email, f.materia)
    || ar.riga('SELECT 1 FROM acquisti WHERE email = ? AND materia = ? LIMIT 1', f.email, f.materia);
  return possiede ? null : u;
}

export function componiCampagna(f, u, prove, linkNo) {
  const lingua = u.lingua === 'fr' ? 'fr' : u.lingua === 'de' ? 'de' : u.lingua === 'es' ? 'es' : u.lingua === 'en' ? 'en' : 'it';
  const fr = lingua === 'fr', de = lingua === 'de', es = lingua === 'es', en = lingua === 'en', titolo = titoloDi(f.materia, lingua);
  const saluto = fr ? (u.nome ? `Bonjour ${u.nome},` : 'Bonjour,') : de ? (u.nome ? `Hallo ${u.nome},` : 'Hallo,') : es ? (u.nome ? `Hola, ${u.nome}:` : 'Hola:') : u.nome ? `${en ? 'Hi' : 'Ciao'} ${u.nome},` : en ? 'Hi,' : 'Ciao,';
  const contesto = {
    lingua,
    motivo: fr ? 'Tu as accepté de recevoir des exercices et des offres par e-mail.' : de ? 'Du hast zugestimmt, Übungen und Angebote per E-Mail zu erhalten.' : es ? 'Has confirmado que quieres recibir ejercicios y ofertas por correo electrónico.' : en ? 'You confirmed that you want study suggestions and offers by email.' : 'Hai confermato di voler ricevere esercizi e offerte via email.',
    disattiva: [fr ? 'Ne plus recevoir d’exercices ni d’offres' : de ? 'Übungen und Angebote abbestellen' : es ? 'Dejar de recibir ejercicios y ofertas' : en ? 'Unsubscribe' : 'Disattiva esercizi e offerte', linkNo],
  };
  if (f.tipo === 'prima-prova') {
    const prova = prove[f.materia];
    if (!prova || !titolo) return null;
    return componiEmail({
      ...contesto,
      subject: fr ? `Ton premier exercice gratuit · ${titolo}` : de ? `Deine erste kostenlose Aufgabe in ${titolo}` : es ? `Tu primer ejercicio gratuito de ${titolo}` : en ? `Your first free exercise in ${titolo}` : `Il tuo primo esercizio gratuito di ${titolo}`,
      categoria: fr ? 'Ton premier exercice' : de ? 'Deine erste Aufgabe' : es ? 'Tu primer ejercicio' : en ? 'Your first exercise' : 'La tua prima prova',
      anteprima: fr ? 'Découvre un exercice corrigé dans la matière que tu as choisie.' : de ? 'Öffne eine gelöste Aufgabe aus deinem Fach.' : es ? 'Abre un ejercicio resuelto de la asignatura que elegiste.' : en ? 'Open a worked exercise in the subject you picked.' : 'Apri un esercizio svolto della materia che hai scelto.',
      titolo: fr ? 'Commence par un exercice corrigé' : de ? 'Beginne mit einem Lösungsbeispiel' : es ? 'Empieza con un ejercicio resuelto' : en ? 'Start with a worked exercise' : 'Comincia da un esercizio svolto',
      righe: [saluto, fr ? 'Voici un exercice corrigé gratuit pour faire tes premiers pas dans la matière de ton choix.' : de ? 'hier ist eine kostenlose Aufgabe mit Lösung für deinen Einstieg in das gewählte Fach.' : es ? 'Aquí tienes un ejercicio resuelto gratuito para empezar con la asignatura que elegiste.' : en ? 'Here is a free worked exercise to get started in the subject you picked.' : 'Ti propongo un esercizio svolto gratuito per iniziare dalla materia che hai scelto.'],
      scheda: { etichetta: titolo, valore: fr ? 'Exercice corrigé gratuit' : de ? 'Kostenloses Lösungsbeispiel' : es ? 'Ejercicio resuelto gratuito' : en ? 'Free worked exercise' : prova.titolo },
      pulsante: [fr ? 'Ouvrir l’exercice' : de ? 'Aufgabe öffnen' : es ? 'Abrir el ejercicio' : en ? 'Open the exercise' : 'Apri l’esercizio gratuito', `${SITO_EMAIL}${pref(lingua)}${prova.href}`],
    });
  }
  const locale = fr ? 'fr-FR' : de ? 'de-DE' : es ? 'es-ES' : en ? 'en-IE' : 'it-IT';
  const scadenza = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Rome' }).format(f.scade_sconto);
  const euro = (x) => new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' }).format(x);
  const prezzo = MATERIE_ATTIVE.get(DESTINAZIONE).prezzo;
  return componiEmail({
    ...contesto, bronzo: true,
    subject: fr ? `15 % de réduction sur le cours « ${titolo} »` : de ? `15 % Rabatt auf ${titolo}` : es ? `15 % de descuento en ${titolo}` : en ? `15% off ${titolo}` : `${titolo} con il 15% di sconto`,
    titolo: fr ? `Ta prochaine matière · ${titolo}` : de ? `Dein nächstes Fach ist ${titolo}` : es ? `Tu siguiente asignatura es ${titolo}` : en ? 'Your next subject is Calculus 2' : 'Il prossimo passo è Analisi 2',
    categoria: fr ? 'Ton offre personnelle' : de ? 'Dein persönliches Angebot' : es ? 'Tu oferta personal' : en ? 'Your personal offer' : 'Offerta riservata',
    anteprima: fr ? 'Une offre pour la prochaine matière de ton parcours.' : de ? 'Ein Angebot für das nächste Fach in deinem Studienplan.' : es ? 'Una oferta para la siguiente asignatura de tu plan de estudios.' : en ? 'An offer on the next subject in your study path.' : 'Un’offerta sulla seconda materia del tuo percorso.',
    righe: [saluto, fr ? `Si « ${titolo} » fait partie de ton programme, commence par les cours et les exercices corrigés sur les fonctions de plusieurs variables et les intégrales multiples.` : de ? `wenn ${titolo} zu deinem Studienplan gehört, kannst du mit der Theorie und gelösten Aufgaben zu Funktionen mehrerer Variablen und Mehrfachintegralen beginnen.` : es ? `Si ${titolo} está en tu plan de estudios, puedes empezar con la teoría y los ejercicios resueltos de funciones de varias variables e integrales múltiples.` : en ? 'If Calculus 2 is on your syllabus, start with functions of several variables and multiple integrals.' : 'Se Analisi 2 è nel tuo piano di studi, puoi iniziare da funzioni di più variabili e integrali multipli con teoria ed esercizi svolti.'],
    scheda: { etichetta: titolo, prima: euro(prezzo), valore: `${euro(prezzo * (1 - PERCENTUALE / 100))} · −15%`, nota: fr ? `Valable jusqu’au ${scadenza} (heure de Rome)` : de ? `Gültig bis ${scadenza} Uhr (Ortszeit in Italien)` : es ? `Válida hasta el ${scadenza} (hora de Italia)` : en ? `Valid until ${scadenza} (Italian time)` : `Valida fino al ${scadenza} (ora italiana)` },
    dopo: [fr ? `Connecte-toi. La réduction s’appliquera au moment du paiement. Elle est valable une seule fois pour le cours « ${titolo} ».` : de ? `Melde dich an. Der Rabatt wird beim Bezahlen abgezogen. Er ist einmalig für ${titolo} gültig.` : es ? `Inicia sesión y se aplicará el descuento al pagar. Solo puedes usarlo una vez para ${titolo}.` : en ? 'Your discount applies at checkout when you sign in. You can use it once on this subject.' : 'Lo sconto si applica al pagamento quando accedi al tuo account. È valido su Analisi 2 ed è utilizzabile una sola volta.'],
    pulsante: [fr ? `Découvrir le cours « ${titolo} »` : de ? `${titolo} entdecken` : es ? `Descubrir ${titolo}` : en ? 'Explore Calculus 2' : 'Scopri Analisi 2', `${SITO_EMAIL}${pref(lingua)}/${DESTINAZIONE}`],
  });
}

async function verificaConsegne(ar, ora) {
  const righe = ar.righe(`SELECT id, resend_id FROM email_automatiche WHERE resend_id IS NOT NULL
    AND consegna IS NULL AND inviato >= ? ORDER BY inviato LIMIT 4`, ora - 3 * GIORNO);
  for (const f of righe) {
    const r = await fetch(`https://api.resend.com/emails/${encodeURIComponent(f.resend_id)}`, {
      headers: { authorization: `Bearer ${ar.env.RESEND_API_KEY}` }, signal: AbortSignal.timeout(6000),
    }).catch(() => null);
    if (r?.status === 401 || r?.status === 403) {
      ar.sql.exec("INSERT OR REPLACE INTO email_config (chiave, valore) VALUES ('stato-consegne', 'permessi')");
      return;
    }
    if (!r?.ok) return;
    ar.sql.exec("INSERT OR REPLACE INTO email_config (chiave, valore) VALUES ('stato-consegne', 'ok')");
    const evento = (await r.json().catch(() => ({}))).last_event;
    if (['delivered', 'opened', 'clicked'].includes(evento)) ar.sql.exec("UPDATE email_automatiche SET consegna = 'consegnata' WHERE id = ?", f.id);
    if (['bounced', 'complained', 'failed', 'suppressed', 'canceled'].includes(evento)) ar.sql.exec("UPDATE email_automatiche SET consegna = 'errore' WHERE id = ?", f.id);
  }
}

export async function eseguiEmailAutomatiche(ar, { giornaliero, catalogo = {}, prove = {} }, firmaToken) {
  if (!ar.env.RESEND_API_KEY) return { inviati: 0 };
  const ora = Date.now(), oggi = giornoDi(ora);
  const abilitati = FLUSSI_EMAIL.filter((tipo) => flussoAttivo(ar, tipo) && disponibile(ar.env, tipo));
  registraAvvioEmail(ar.sql, abilitati, ora);
  // Argomenti con le domande a tempo: servono anche a «Manda ora» (worker/email-ora.mjs), che non passa dal cron.
  if (Object.keys(catalogo).length) ar.sql.exec("INSERT OR REPLACE INTO email_config (chiave, valore) VALUES ('catalogo-domande', ?)", JSON.stringify(catalogo));
  ar.sql.exec(`UPDATE email_automatiche SET stato = CASE WHEN iniziato IS NULL THEN 'annullata' ELSE 'errore' END, payload = NULL
    WHERE stato IN ('attesa', 'invio') AND (scadenza <= ? OR iniziato <= ?) `, ora, ora - 22 * ORA);
  if (giornaliero) {
    // Il saluto si riceve una volta sola: di chi lo ha avuto resta la riga, senza il testo.
    ar.sql.exec('DELETE FROM email_automatiche WHERE prossimo < ? AND COALESCE(inviato, 0) < ? AND NOT (tipo = ? AND inviato IS NOT NULL)', ora - 90 * GIORNO, ora - 90 * GIORNO, TIPO_SALUTO);
    ar.sql.exec('DELETE FROM email_inviate WHERE inviato < ?', ora - 91 * GIORNO);
    accoda(ar, ora, prove);
  }
  accodaSaluti(ar, ora);
  // Auguri (worker/auguri.mjs): nel giorno di una festa accesa partono prima delle altre email, a blocchi.
  const auguri = await mandaAuguri(ar, firmaToken).catch(() => { console.error('auguri: invio rinviato al giro successivo'); return 0; });
  // Chi riceve gli auguri non riceve lo stesso giorno anche l'invito a studiare: i promemoria riprendono il giorno dopo.
  const festa = flussoAttivo(ar, TIPO_AUGURI) && festaDiOggi(ora, leggiRegole(ar, TIPO_AUGURI).feste);

  // Frequenze e testi scelti dalla dashboard.
  const studio = leggiRegole(ar, 'studio'), saluto = leggiRegole(ar, TIPO_SALUTO), testi = leggiTesti(ar);
  const giorni = giorniStudio(studio), salutiOgniOra = saluto.oraria;
  // Nei giorni della settimana spenti non parte niente: chi doveva riceverlo in quei giorni lo riceve oggi.
  const spenti = giorniSpentiPrima(studio, ora);
  const giorniOggi = [...new Set(giorni.flatMap((g) => Array.from({ length: spenti + 1 }, (_, i) => g + i)))];
  // Posti rimasti: per il saluto quelli dell'ora in corso, per le altre email automatiche quelli del giorno (maxStudio).
  // Si conta per ora di orologio: alle 17 (ora solare) ci sono due giri, quello giornaliero e quello orario.
  const quota = () => {
    const dalle = Date.parse(oggi);
    const conta = (segno) => ar.riga(`SELECT COUNT(*) AS n FROM email_automatiche
      WHERE (inviato >= ? OR (stato = 'invio' AND iniziato >= ?)) AND tipo ${segno} ?`, dalle, dalle, TIPO_SALUTO)?.n || 0;
    const saluti = conta('='), altre = conta('!=');
    const rec = ar.riga("SELECT n FROM recuperi WHERE giorno = ? AND chiave = '*sito'", oggi)?.n || 0;
    // La tabella promemoria contiene anche gli invii automatici già contati in «altre»: qui restano solo quelli a mano.
    const automatici = ar.riga("SELECT COUNT(*) AS n FROM email_automatiche WHERE tipo = 'studio' AND inviato >= ?", dalle)?.n || 0;
    const prom = Math.max(0, (ar.riga('SELECT COUNT(*) AS n FROM promemoria WHERE giorno = ?', oggi)?.n || 0) - automatici);
    const lega = ar.riga("SELECT COUNT(*) AS n FROM email_inviate WHERE tipo = 'lega' AND inviato >= ?", Date.parse(oggi))?.n || 0;
    // Offerte partite con «Manda ora»: saluti, promemoria e lega mandati così sono già nei conti sopra.
    const offerte = ar.riga("SELECT COUNT(*) AS n FROM email_inviate WHERE tipo = 'offerta-24h' AND id LIKE 'ora/%' AND inviato >= ?", dalle)?.n || 0;
    const resto = tettoEmail(ar.env) - saluti - altre - rec - prom - lega - offerte - contaPromozioniOggi(ar, Date.now());
    const inizioOra = Math.floor(Date.now() / ORA) * ORA;
    const salutiOra = ar.riga(`SELECT COUNT(*) AS n FROM email_automatiche
      WHERE (inviato >= ? OR (stato = 'invio' AND iniziato >= ?)) AND tipo = ?`, inizioOra, inizioOra, TIPO_SALUTO)?.n || 0;
    return {
      saluti: Math.max(0, salutiOgniOra - salutiOra),
      altre: Math.max(0, Math.min(maxStudio(ar.env) - altre, resto)),
    };
  };
  const oraStudio = Number(!festa && inOrario(studio, ora));
  if (oraStudio) accodaStudio(ar, ora, quota().altre, giorniOggi);
  let inviati = 0;
  // Per giro orario: i saluti dell'ora e almeno 6 promemoria, di più quando il tetto del giorno è alto, così partono tutti entro sera.
  const giro = { saluti: salutiOgniOra, altre: Math.max(6, Math.ceil(maxStudio(ar.env) / Math.min(8, oreDi(studio)))) };
  while (abilitati.length && giro.saluti + giro.altre > 0) {
    // Il saluto aspetta il giorno anche se era già stato preso in carico; gli altri flussi ripartono a ogni ora.
    // Prima i nuovi iscritti, poi la coda dell'invio una tantum agli iscritti di prima (riferimento = 1).
    const q = quota();
    const f = ar.riga(`SELECT * FROM email_automatiche WHERE stato IN ('attesa','invio') AND prossimo <= ?
      AND tipo IN (${abilitati.map(() => '?').join(',')})
      AND (tipo != 'studio' OR ? = 1) AND CASE WHEN tipo = ? THEN ? > 0 ELSE ? > 0 END
      AND CASE WHEN tipo = ? THEN ? = 1 AND (iniziato IS NOT NULL OR ? > 0) ELSE (iniziato IS NOT NULL OR ? > 0) END
      ORDER BY CASE WHEN tipo != ? THEN 2 WHEN riferimento = 1 THEN 1 ELSE 0 END, prossimo LIMIT 1`,
      Date.now(), ...abilitati, oraStudio, TIPO_SALUTO, giro.saluti, giro.altre, TIPO_SALUTO, Number(inOrario(saluto, Date.now())), q.saluti, q.altre, TIPO_SALUTO);
    if (!f) break;
    giro[f.tipo === TIPO_SALUTO ? 'saluti' : 'altre']--;
    const annulla = () => ar.sql.exec("UPDATE email_automatiche SET stato = 'annullata', payload = NULL WHERE id = ? AND stato IN ('attesa','invio')", f.id);
    const u = destinatarioValido(ar, f);
    if (!u) { annulla(); continue; }
    // Al massimo un promemoria al giorno, contando anche quelli mandati a mano dalla dashboard, e nessuno nei giorni di
    // pausa (può succedere a un'email rimasta in coda dalla sera prima).
    if (f.tipo === 'studio' && (!giorniOggi.includes(giorniDiAssenza(ora, f.riferimento))
      || ar.riga('SELECT 1 FROM promemoria WHERE email = ? AND giorno >= ?', f.email, giornoDi(ora)))) {
      annulla(); continue;
    }
    if (f.tipo !== 'studio' && f.tipo !== TIPO_SALUTO) {
      const ultima = ar.riga(`SELECT MAX(COALESCE(inviato, iniziato)) AS t FROM email_automatiche
        WHERE email = ? AND tipo != 'studio' AND id != ? AND stato IN ('inviata','invio')`, f.email, f.id)?.t;
      if (ultima && Date.now() - ultima < 7 * GIORNO) {
        ar.sql.exec('UPDATE email_automatiche SET prossimo = ? WHERE id = ?', ultima + 7 * GIORNO, f.id);
        continue;
      }
    }
    // Con il tetto alto un respiro fra un invio e l'altro: Resend accetta poche richieste al secondo.
    if (inviati > 5) await new Promise((r) => setTimeout(r, Number(ar.env.EMAIL_PAUSA_MS ?? 250)));
    ar.sql.exec(`UPDATE email_automatiche SET stato = 'invio', prossimo = ?, iniziato = COALESCE(iniziato, ?), tentativi = tentativi + 1 WHERE id = ?`,
      Date.now() + 2 * ORA, Date.now(), f.id);
    try {
      if (f.tipo === 'seconda-materia' && !f.sconto) {
        const scade = f.scade_sconto || Date.now() + 7 * GIORNO;
        f.sconto = 'STUDIO-' + f.id;
        f.scade_sconto = scade;
        ar.sql.exec('UPDATE email_automatiche SET sconto = ?, scade_sconto = ? WHERE id = ?', f.sconto, scade, f.id);
      }
      if (!destinatarioValido(ar, f)) { annulla(); continue; }
      if (!flussoAttivo(ar, f.tipo)) continue;
      // Il saluto si disattiva come i promemoria: è un'email di servizio dell'account, non un'offerta.
      const diServizio = f.tipo === 'studio' || f.tipo === TIPO_SALUTO;
      const scopo = diServizio ? 'promemoria' : 'offerte-email';
      const percorso = diServizio ? '/promemoria/disattiva' : '/email/disattiva';
      const token = await firmaToken(ar.env, { scopo, r: f.email, l: u.lingua });
      const linkNo = `${SITO_EMAIL}${percorso}?t=${encodeURIComponent(token)}`;
      let mail = f.payload && JSON.parse(f.payload);
      if (!mail) {
        if (f.tipo === 'studio') {
          const n = ar.riga("SELECT COUNT(*) AS n FROM promemoria WHERE email = ?", f.email)?.n || 0;
          const m = componiPromemoria({ ...f, ...u, inviati: n, materia: f.materia, giorni: giorniDiAssenza(ora, f.riferimento) }, catalogo, linkNo, { testi, ultimo: giorni.at(-1) });
          mail = { subject: m.oggetto, html: m.html, text: m.testo };
        } else if (f.tipo === TIPO_SALUTO) mail = componiSaluto(u, linkNo, testi.saluto);
        else mail = componiCampagna(f, u, prove, linkNo);
        if (!mail) { annulla(); continue; }
        mail.from = f.tipo === TIPO_SALUTO ? mittenteSaluto(mittenteEmail(ar.env)) : mittenteEmail(ar.env);
        mail.headers = intestazioniDisiscrizione(linkNo);
        ar.sql.exec('UPDATE email_automatiche SET payload = ? WHERE id = ?', JSON.stringify(mail), f.id);
      }
      if (!destinatarioValido(ar, f)) { annulla(); continue; }
      if (!flussoAttivo(ar, f.tipo)) continue;
      const chiave = `flusso-email/${f.id}`;
      const r = await inviaEmailResend(ar.env, f.email, mail, chiave);
      if (r.ok) {
        const inviato = Date.now();
        ar.sql.exec("UPDATE email_automatiche SET stato = 'inviata', inviato = ?, resend_id = ?, payload = NULL, errore = NULL WHERE id = ?", inviato, r.id, f.id);
        if (f.tipo === 'studio') {
          ar.sql.exec('INSERT OR IGNORE INTO promemoria (email, giorno) VALUES (?, ?)', f.email, oggi);
          ar.sql.exec('DELETE FROM promemoria_coda WHERE email = ?', f.email);
        }
        registraInviiEmail(ar.sql, [{ id: chiave, tipo: f.tipo, email: f.email, oggetto: mail.subject, inviato }]);
        inviati++;
      } else if (r.stato === 409 || r.stato === 429 || r.stato >= 500) {
        ar.sql.exec('UPDATE email_automatiche SET errore = ? WHERE id = ?', r.stato, f.id);
        if (r.stato === 429) break;
      } else {
        ar.sql.exec("UPDATE email_automatiche SET stato = 'errore', errore = ?, payload = NULL WHERE id = ?", r.stato, f.id);
      }
    } catch {
      ar.sql.exec('UPDATE email_automatiche SET errore = 503 WHERE id = ?', f.id);
    }
  }
  if (!inviati) await verificaConsegne(ar, ora);
  return { inviati: inviati + auguri, ...(auguri ? { auguri } : {}) };
}

export async function inviaConfermaOfferte(env, email, token, lingua, firmaToken) {
  const fr = lingua === 'fr', de = lingua === 'de', es = lingua === 'es', en = lingua === 'en';
  const t = await firmaToken(env, { scopo: 'conferma-offerte-email', r: email, c: token, l: lingua, exp: Date.now() + 2 * GIORNO });
  const link = `${SITO_EMAIL}/email/conferma?t=${encodeURIComponent(t)}`;
  return inviaEmailResend(env, email, componiEmail({
    lingua, subject: fr ? 'Confirme tes préférences d’envoi' : de ? 'Bestätige deine E-Mail-Einstellungen' : es ? 'Confirma tus preferencias de correo electrónico' : en ? 'Confirm your email preferences' : 'Conferma le tue preferenze email',
    categoria: fr ? 'Préférences d’envoi' : de ? 'E-Mail-Einstellungen' : es ? 'Preferencias de correo electrónico' : en ? 'Email preferences' : 'Preferenze email',
    righe: [fr ? 'Confirme que tu souhaites recevoir des exercices gratuits et des offres de Ripetizioni di Analisi. Tu peux modifier ce choix à tout moment.' : de ? 'Bitte bestätige, dass du kostenlose Übungen und Angebote von Ripetizioni di Analisi erhalten möchtest. Du kannst diese Einstellung jederzeit ändern.' : es ? 'Confirma que quieres recibir ejercicios gratuitos y ofertas de Ripetizioni di Analisi. Puedes cambiar de opinión en cualquier momento.' : en ? 'Confirm to receive study suggestions and offers from Ripetizioni di Analisi. You can change your choice whenever you like.' : 'Conferma la tua scelta per ricevere esercizi gratuiti e offerte da Ripetizioni di Analisi. Puoi cambiare preferenza in qualsiasi momento.'],
    pulsante: [fr ? 'Vérifier et confirmer' : de ? 'Prüfen und bestätigen' : es ? 'Revisar y confirmar' : en ? 'Review and confirm' : 'Rivedi e conferma', link],
  }), `consenso-offerte/${token}`, 'preferenze-email');
}

export function paginaPreferenzeEmail(tipo, lingua, valido, fatto) {
  const fr = lingua === 'fr', de = lingua === 'de', es = lingua === 'es', en = lingua === 'en', conferma = tipo === 'conferma';
  const t = fr ? 'Préférences d’envoi' : de ? 'E-Mail-Einstellungen' : es ? 'Preferencias de correo electrónico' : en ? 'Email preferences' : 'Preferenze email';
  const azione = conferma ? (fr ? 'Confirmer' : de ? 'Bestätigen' : es ? 'Confirmar' : en ? 'Confirm' : 'Conferma') : (fr ? 'Me désabonner' : de ? 'Abbestellen' : es ? 'Darme de baja' : en ? 'Unsubscribe' : 'Disattiva');
  const testo = !valido ? (fr ? 'Ce lien est invalide ou a expiré.' : de ? 'Dieser Link ist ungültig oder abgelaufen.' : es ? 'Este enlace no es válido o ha caducado.' : en ? 'This link is invalid or expired.' : 'Il link è scaduto o non è valido.')
    : fatto ? (conferma ? (fr ? 'Tes préférences d’envoi ont été confirmées.' : de ? 'Du hast deine E-Mail-Einstellungen bestätigt.' : es ? 'Has confirmado tus preferencias de correo electrónico.' : en ? 'Your email preferences have been confirmed.' : 'Le tue preferenze email sono confermate.')
      : (fr ? 'Tu ne recevras plus d’exercices ni d’offres par e-mail.' : de ? 'Du erhältst keine Übungen und Angebote mehr per E-Mail.' : es ? 'Ya no recibirás ejercicios ni ofertas por correo electrónico.' : en ? 'You are unsubscribed from study suggestions and offers.' : 'Hai disattivato le email con esercizi e offerte.'))
      : conferma ? (fr ? 'Souhaites-tu recevoir des exercices gratuits et des offres par e-mail ?' : de ? 'Möchtest du kostenlose Übungen und Angebote per E-Mail erhalten?' : es ? '¿Confirmas que quieres recibir ejercicios gratuitos y ofertas por correo electrónico?' : en ? 'Confirm that you want study suggestions and offers by email.' : 'Confermi di voler ricevere esercizi gratuiti e offerte via email?')
        : (fr ? 'Souhaites-tu ne plus recevoir d’exercices gratuits ni d’offres par e-mail ?' : de ? 'Möchtest du kostenlose Übungen und Angebote per E-Mail abbestellen?' : es ? '¿Quieres dejar de recibir ejercicios gratuitos y ofertas por correo electrónico?' : en ? 'Unsubscribe from emails with study suggestions and offers?' : 'Vuoi disattivare le email con esercizi gratuiti e offerte?');
  return `<!doctype html><html lang="${fr ? 'fr' : de ? 'de' : es ? 'es' : en ? 'en' : 'it'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${t}</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#faf9f6;color:#23302e;font:17px/1.55 Georgia,serif}main{max-width:30rem;margin:16px;padding:24px;background:white;border:1px solid #e1dcd2;border-radius:12px}button{background:#214f50;color:white;border:0;border-radius:8px;padding:10px 15px;font:700 15px Arial;cursor:pointer}a{color:#214f50}</style>
<main><h1>${t}</h1><p>${testo}</p>${valido && !fatto ? `<form method="post"><button>${azione}</button></form>` : ''}
<p><a href="${pref(lingua)}/account#impostazioni">${fr ? 'Ton compte' : de ? 'Dein Konto' : es ? 'Tu cuenta' : en ? 'Your account' : 'Il tuo account'}</a></p></main></html>`;
}

export function esempioEmail(tipo) {
  const linkNo = `${SITO_EMAIL}/account#impostazioni`;
  if (tipo === 'lega') return componiAvvisoLega({ nome: 'Andrea', lega: 0, da: 2, a: 3 }, linkNo);
  if (tipo === TIPO_SALUTO) return componiSaluto({ nome: 'Andrea' }, linkNo);
  if (tipo === 'studio') {
    const m = componiPromemoria({ nome: 'Andrea', exp: 310, materia: ORIGINE, argomento: 'limiti' }, { [ORIGINE]: ['limiti'] }, linkNo);
    return { subject: m.oggetto, html: m.html, text: m.testo };
  }
  return componiCampagna({ tipo, materia: tipo === 'prima-prova' ? ORIGINE : DESTINAZIONE, scade_sconto: Date.now() + 7 * GIORNO },
    { nome: 'Andrea' }, { [ORIGINE]: { titolo: 'Limiti di rapporti di polinomi in un punto', href: '/analisi-1/limiti/esercizi-svolti/1' } }, linkNo);
}
