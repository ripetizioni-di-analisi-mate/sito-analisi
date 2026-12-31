import { componiEmail, inviaEmailResend } from './email.mjs';
import { avvisaCarmine, linkDashboard } from './avvisi-carmine.mjs';
// Prenotazione delle lezioni individuali (pagina /prenota).
//  - fasce e limiti giornalieri in src/data/lezioni.ts;
//  - il calendario Google di Carmine (collegato dalla pagina /admin/lezioni) esclude gli orari già occupati
//    e riceve un evento con il link di Google Meet e l'invito allo studente;
//  - pagamento di 40 € con Stripe (account di Carmine); mentre si paga l'orario resta bloccato;
//  - spostamento o disdetta con rimborso fino a 24 ore prima, dal link nell'email di conferma;
//  - 2 minuti prima della lezione lo studente riceve l'email con il link di Google Meet (cron al minuto 58);
//  - fattura su Fatture in Cloud subito al pagamento (23/12/2026, scelta di Carmine), con i dati inseriti alla prenotazione:
//    FATTURE_LEZIONI = "1" e solo per le lezioni pagate da FATTURE_LEZIONI_DAL in poi (worker/fatture.mjs).
// Segreti su Cloudflare: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, GOOGLE_CLIENT_SECRET (GOOGLE_CLIENT_ID è in wrangler.jsonc).
import { LEZIONI, MATERIE_LEZIONI } from '../src/data/lezioni.ts';
import { materia } from '../src/data/materie.ts';
import { leggiFatturazione } from './fatturazione.mjs';
import { creaFatturaFic, personaFic } from './fatture.mjs';
// Orario dell'Aula (22/12/2026): le ore prenotate dagli studenti individuali o tolte da Carmine non si vendono.
import { occupatoOrario } from './aula-orario.mjs';

const ORA_MS = 3600 * 1000;
const MAX_ATTESE_EMAIL = 2;   // prenotazioni non ancora pagate per indirizzo email
const MAX_ATTESE_RETE = 3;    // e per connessione (impronta dell'indirizzo IP)
const WHATSAPP = 'https://wa.me/393885680393';

// ---------- archivio (tabelle nel Durable Object) ----------
export function creaTabellePrenotazioni(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS lezioni (id TEXT PRIMARY KEY, inizio INTEGER, fine INTEGER, materia TEXT,
      nome TEXT, email TEXT, telefono TEXT, universita TEXT, note TEXT, cf TEXT, rete TEXT,
      stato TEXT, scadenza INTEGER, sessione TEXT, pagamento TEXT, importo REAL, evento TEXT, meet TEXT,
      spostamenti INTEGER DEFAULT 0, creato TEXT, aggiornato TEXT);
    CREATE INDEX IF NOT EXISTS lezioni_inizio ON lezioni (inizio);
    CREATE TABLE IF NOT EXISTS impostazioni (chiave TEXT PRIMARY KEY, valore TEXT);
  `);
  // momento in cui è partita l'email con il link di Meet, 2 minuti prima della lezione
  try { sql.exec('ALTER TABLE lezioni ADD COLUMN avvisata INTEGER'); } catch { /* già presente */ }
  try { sql.exec('ALTER TABLE lezioni ADD COLUMN fatturazione TEXT'); } catch { /* già presente */ }
  // fattura su Fatture in Cloud (23/12/2026): momento del pagamento, numero del documento, esito, tentativi falliti
  // e momento in cui un tentativo ha preso in carico la lezione (niente doppioni se il webhook arriva due volte)
  for (const colonna of ['pagata_il TEXT', 'fattura TEXT', 'fattura_stato TEXT', 'fattura_tentativi INTEGER DEFAULT 0', 'fattura_presa INTEGER']) {
    try { sql.exec('ALTER TABLE lezioni ADD COLUMN ' + colonna); } catch { /* già presente */ }
  }
}

// Orari occupati da lezioni pagate o in attesa di pagamento (escluso, se indicato, l'id dato).
function occupateDB(o, da, a, escluso = '') {
  return o.righe(`SELECT inizio, fine FROM lezioni WHERE inizio < ? AND fine > ? AND id != ?
                  AND (stato = 'pagata' OR (stato = 'in-attesa' AND scadenza > ?))`, a, da, escluso, Date.now());
}

function limiteRaggiunto(o, inizio, escluso = '') {
  const { y, m, d } = partiRoma(inizio);
  const da = daOraRoma(y, m, d, 0);
  const a = daOraRoma(y, m, d + 1, 0);
  return occupateDB(o, da, a, escluso).filter((l) => l.inizio >= da).length >= limiteGiorno(inizio, Date.now());
}

// Rotte interne del Durable Object (chiamate con aDO). Restituisce null se il percorso non è suo.
export function archivioPrenotazioni(o, pathname, c) {
  const ora = new Date().toISOString();
  const leggi = (id) => o.riga('SELECT * FROM lezioni WHERE id = ?', id);
  switch (pathname) {
    case '/pren-occupate':
      return { occupate: occupateDB(o, c.da, c.a), aula: occupatoOrario(o, c.da, c.a) };
    case '/pren-blocca': { // disponibilità e quota si controllano insieme all'inserimento
      if (occupateDB(o, c.inizio, c.fine).length || occupatoOrario(o, c.inizio, c.fine).length || limiteRaggiunto(o, c.inizio)) return { ok: false, motivo: 'occupato' };
      const attese = (campo, valore) => o.riga(`SELECT COUNT(*) AS n FROM lezioni WHERE ${campo} = ? AND stato = 'in-attesa' AND scadenza > ?`, valore, Date.now()).n;
      if (attese('email', c.email) >= MAX_ATTESE_EMAIL || (c.rete && attese('rete', c.rete) >= MAX_ATTESE_RETE)) return { ok: false, motivo: 'troppe' };
      o.sql.exec(`INSERT INTO lezioni (id, inizio, fine, materia, nome, email, telefono, universita, note, fatturazione, rete, stato, scadenza, creato, aggiornato)
                  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'in-attesa', ?, ?, ?)`,
        c.id, c.inizio, c.fine, c.materia, c.nome, c.email, c.telefono, c.universita, c.note, JSON.stringify(c.fatturazione), c.rete, c.scadenza, ora, ora);
      return { ok: true };
    }
    case '/pren-sessione':
      o.sql.exec('UPDATE lezioni SET sessione = ?, aggiornato = ? WHERE id = ?', c.sessione, ora, c.id);
      return { ok: true };
    case '/pren-pagata': { // dal webhook di Stripe; una seconda notifica dello stesso pagamento non fa nulla
      const r = leggi(c.id);
      if (!r) return { ok: false };
      if (r.stato === 'pagata' || r.stato === 'disdetta') return { ok: true, primaVolta: false, lezione: r };
      o.sql.exec("UPDATE lezioni SET stato = 'pagata', pagamento = ?, importo = ?, pagata_il = ?, aggiornato = ? WHERE id = ?", c.pagamento, c.importo, ora, ora, c.id);
      return { ok: true, primaVolta: true, lezione: leggi(c.id) };
    }
    // Fattura della lezione: si prende una lezione alla volta; dopo 5 errori il sito smette di riprovare da solo.
    case '/pren-fattura-prendi': {
      const adesso = Date.now();
      const r = o.riga(`SELECT id FROM lezioni WHERE id = ? AND stato = 'pagata' AND fattura IS NULL AND fatturazione IS NOT NULL
        AND COALESCE(fattura_tentativi, 0) < 5 AND (fattura_presa IS NULL OR fattura_presa < ?)`, c.id, adesso - 600000);
      if (!r) return { ok: false };
      o.sql.exec('UPDATE lezioni SET fattura_presa = ? WHERE id = ?', adesso, c.id);
      return { ok: true };
    }
    case '/pren-fattura':
      if (c.fattura) o.sql.exec('UPDATE lezioni SET fattura = ?, fattura_stato = ?, fattura_presa = NULL WHERE id = ?', c.fattura, c.stato, c.id);
      else o.sql.exec('UPDATE lezioni SET fattura_stato = ?, fattura_tentativi = COALESCE(fattura_tentativi, 0) + 1, fattura_presa = NULL WHERE id = ?', c.stato, c.id);
      return { ok: true };
    case '/pren-fattura-riapri': // «Riprova» dalla pagina /admin/lezioni: i tentativi ripartono da zero
      o.sql.exec('UPDATE lezioni SET fattura_tentativi = 0, fattura_presa = NULL WHERE id = ? AND fattura IS NULL', c.id);
      return { ok: true, lezione: leggi(c.id) };
    case '/pren-da-fatturare': // per le lezioni pagate prima del 23/12/2026 sera il momento del pagamento è quello della prenotazione
      return { righe: o.righe(`SELECT * FROM lezioni WHERE stato = 'pagata' AND fattura IS NULL AND fatturazione IS NOT NULL
        AND COALESCE(pagata_il, creato) >= ? AND COALESCE(fattura_tentativi, 0) < 5 ORDER BY creato LIMIT 6`, c.dal) };
    case '/pren-evento':
      o.sql.exec('UPDATE lezioni SET evento = ?, meet = ?, aggiornato = ? WHERE id = ?', c.evento, c.meet, ora, c.id);
      return { ok: true };
    case '/pren-libera': // pagamento annullato o scaduto: l'orario torna libero
      o.sql.exec("UPDATE lezioni SET stato = 'annullata', fatturazione = NULL, aggiornato = ? WHERE id = ? AND stato = 'in-attesa'", ora, c.id);
      return { ok: true };
    case '/pren-scadute':
      return { lezioni: o.righe(`SELECT id, sessione FROM lezioni WHERE stato = 'in-attesa'
        AND fatturazione IS NOT NULL AND scadenza < ? ORDER BY scadenza LIMIT 20`, Date.now() - 24 * ORA_MS) };
    case '/pren-leggi':
      return { lezione: leggi(c.id) };
    case '/pren-da-sessione':
      return { lezione: o.riga('SELECT * FROM lezioni WHERE sessione = ?', c.sessione) };
    case '/pren-disdici':
      o.sql.exec("UPDATE lezioni SET stato = 'disdetta', aggiornato = ? WHERE id = ? AND stato = 'pagata'", ora, c.id);
      return { ok: true, lezione: leggi(c.id) };
    case '/pren-sposta': {
      const r = leggi(c.id);
      if (!r || r.stato !== 'pagata') return { ok: false, motivo: 'stato' };
      if (occupateDB(o, c.inizio, c.fine, c.id).length || occupatoOrario(o, c.inizio, c.fine).length || limiteRaggiunto(o, c.inizio, c.id)) return { ok: false, motivo: 'occupato' };
      o.sql.exec('UPDATE lezioni SET inizio = ?, fine = ?, spostamenti = spostamenti + 1, avvisata = NULL, aggiornato = ? WHERE id = ?', c.inizio, c.fine, ora, c.id);
      return { ok: true, lezione: leggi(c.id), prima: r };
    }
    case '/pren-da-avvisare': // lezioni pagate che iniziano nell'intervallo e non hanno ancora ricevuto il link
      return { lezioni: o.righe("SELECT * FROM lezioni WHERE stato = 'pagata' AND avvisata IS NULL AND inizio > ? AND inizio <= ? ORDER BY inizio", c.da, c.a) };
    case '/pren-avvisata':
      o.sql.exec('UPDATE lezioni SET avvisata = ? WHERE id = ?', Date.now(), c.id);
      return { ok: true };
    case '/pren-elenco': // solo per la pagina riservata /admin/lezioni
      return { lezioni: o.righe(`SELECT * FROM lezioni WHERE inizio >= ? AND inizio < ? AND stato IN ('pagata', 'disdetta', 'in-attesa')
                                  ORDER BY inizio`, c.da ?? Date.now() - 30 * 24 * ORA_MS, c.a ?? Number.MAX_SAFE_INTEGER) };
    case '/pren-imposta':
      if (c.valore == null) o.sql.exec('DELETE FROM impostazioni WHERE chiave = ?', c.chiave);
      else o.sql.exec('INSERT INTO impostazioni (chiave, valore) VALUES (?, ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore', c.chiave, c.valore);
      return { ok: true };
    case '/pren-impostazione':
      return { valore: o.riga('SELECT valore FROM impostazioni WHERE chiave = ?', c.chiave)?.valore ?? null };
  }
  return null;
}

// ---------- ora italiana ----------
const fmtRoma = new Intl.DateTimeFormat('en-US', {
  timeZone: LEZIONI.fusoOrario, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
});
export function partiRoma(ms) {
  const o = {};
  for (const p of fmtRoma.formatToParts(new Date(ms))) o[p.type] = p.value;
  return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, min: +o.minute };
}
// Istante (ms UTC) di un'ora italiana: tiene conto dell'ora legale.
export function daOraRoma(y, m, d, h) {
  const voluto = Date.UTC(y, m - 1, d, h);
  let t = voluto;
  for (let i = 0; i < 3; i++) {
    const p = partiRoma(t);
    const diff = Date.UTC(p.y, p.m - 1, p.d, p.h, p.min) - voluto;
    if (!diff) break;
    t -= diff;
  }
  return t;
}
const due = (n) => String(n).padStart(2, '0');
const giornoRoma = (istante) => {
  const { y, m, d } = partiRoma(istante);
  return Date.UTC(y, m - 1, d);
};
// Giorni «imminenti»: i primi di limitiPrimiGiorni, dove l'agenda deve sembrare quasi piena.
function imminente(inizio, adesso) {
  return (giornoRoma(inizio) - giornoRoma(adesso)) / (24 * ORA_MS) < LEZIONI.limitiPrimiGiorni.length;
}
function limiteGiorno(inizio, adesso) {
  const giorni = (giornoRoma(inizio) - giornoRoma(adesso)) / (24 * ORA_MS);
  return LEZIONI.limitiPrimiGiorni[giorni] ?? LEZIONI.limiteSuccessivi;
}

// Considera tutte le fasce da oggi, comprese quelle già trascorse per contare le prenotazioni della giornata.
export function orariPrevisti(adesso = Date.now()) {
  const oggi = partiRoma(adesso);
  const fuori = [];
  for (let i = 0; i <= LEZIONI.settimane * 7; i++) {
    const g = new Date(Date.UTC(oggi.y, oggi.m - 1, oggi.d + i));
    if (!LEZIONI.giorni.includes(g.getUTCDay())) continue;
    const [y, m, d] = [g.getUTCFullYear(), g.getUTCMonth() + 1, g.getUTCDate()];
    for (const h of LEZIONI.ore) {
      const inizio = daOraRoma(y, m, d, h);
      fuori.push({ inizio, fine: inizio + LEZIONI.durata * 60000, giorno: `${y}-${due(m)}-${due(d)}`, ora: `${due(h)}:00` });
    }
  }
  return fuori;
}
const siSovrappone = (s, occ) => occ.some((x) => s.inizio < x.fine && s.fine > x.inizio);

// Ordine pseudocasuale stabile, derivato dall'istante dello slot.
function prioritaOrario({ inizio }) {
  let h = inizio / ORA_MS;
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  return (h ^ (h >>> 16)) >>> 0;
}

function selezionaOrari(previsti, impegni, prenotazioni, adesso, minimo) {
  const presi = new Map();
  for (const l of prenotazioni) {
    const giorno = giornoRoma(l.inizio);
    presi.set(giorno, (presi.get(giorno) ?? 0) + 1);
  }
  const candidati = new Map();
  for (const s of previsti) {
    if (s.inizio < minimo || siSovrappone(s, impegni) || siSovrappone(s, prenotazioni)) continue;
    if (imminente(s.inizio, adesso) && LEZIONI.oreSoloLontane.includes(partiRoma(s.inizio).h)) continue;
    const lista = candidati.get(s.giorno) ?? [];
    lista.push(s);
    candidati.set(s.giorno, lista);
  }
  return [...candidati.values()].flatMap((lista) => {
    const { inizio } = lista[0];
    const limite = Math.max(0, limiteGiorno(inizio, adesso) - (presi.get(giornoRoma(inizio)) ?? 0));
    lista.sort((a, b) => prioritaOrario(a) - prioritaOrario(b));
    return lista.slice(0, limite).sort((a, b) => a.inizio - b.inizio);
  });
}

const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
export function quando(inizio, fine) {
  const a = partiRoma(inizio), b = partiRoma(fine);
  const gs = new Date(Date.UTC(a.y, a.m - 1, a.d)).getUTCDay();
  return `${GIORNI[gs]} ${a.d} ${MESI[a.m - 1]} ${a.y}, ore ${due(a.h)}:${due(a.min)}-${due(b.h)}:${due(b.min)}`;
}
const titoloMateria = (slug) => materia(slug)?.titolo || slug;
const isoRoma = (ms) => { const p = partiRoma(ms); return `${p.y}-${due(p.m)}-${due(p.d)}T${due(p.h)}:${due(p.min)}:00`; };

// ---------- Google Calendar ----------
const SCOPI_GOOGLE = 'https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.freebusy';
// Aula (worker/aula-drive.mjs): con «Collega Google Drive» il sito legge i PDF e le registrazioni delle lezioni
// e accetta le richieste di accesso ai video degli iscritti. Permesso chiesto solo da /admin/google/collega?drive=1.
export const SCOPO_DRIVE = 'https://www.googleapis.com/auth/drive';
// Aula (worker/aula-meet.mjs, 16/12/2026): con lo stesso collegamento il sito legge da Google Meet quanto tempo
// docente e studenti sono stati insieme nella stanza, e conta la lezione solo da 30 minuti in su.
export const SCOPO_MEET = 'https://www.googleapis.com/auth/meetings.space.readonly';
const COOKIE_OAUTH_GOOGLE = '__Host-google_oauth';
const DURATA_OAUTH_GOOGLE = 15 * 60;
const cookieOAuthGoogle = (stato, durata = DURATA_OAUTH_GOOGLE) =>
  `${COOKIE_OAUTH_GOOGLE}=${encodeURIComponent(stato)}; Path=/; Max-Age=${durata}; HttpOnly; Secure; SameSite=Lax`;
function esitoOAuthGoogle(testo, collegato = false, aula = false) {
  // Una pagina del sito interrompe la navigazione iniziata su Google: il link successivo
  // riconosce di nuovo la sessione amministrativa, che conserva SameSite=Strict.
  const r = pagina(`<h1>${aula ? 'Google Drive' : 'Google Calendar'}</h1><p>${esc(testo)}</p><p><a class="tasto" href="${aula ? '/admin/aula' : `/admin/lezioni${collegato ? '?collegato=1' : ''}`}">${aula ? 'Torna all’Aula' : 'Torna alle lezioni'}</a></p>`, 'Collegamento Google');
  r.headers.set('set-cookie', cookieOAuthGoogle('', 0));
  r.headers.set('referrer-policy', 'no-referrer');
  return r;
}
let accessoGoogle = null; // { token, scade } tenuto in memoria finché il Worker resta acceso
export async function tokenGoogle(env, aDO) {
  if (accessoGoogle && accessoGoogle.scade > Date.now() + 60000) return accessoGoogle.token;
  const refresh = (await aDO(env, '/pren-impostazione', { chiave: 'google_refresh' })).valore;
  if (!refresh || !env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) return null;
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, refresh_token: refresh, grant_type: 'refresh_token' }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) { console.log('google token', r.status, JSON.stringify(d).slice(0, 300)); return null; }
  accessoGoogle = { token: d.access_token, scade: Date.now() + (d.expires_in || 3000) * 1000 };
  return accessoGoogle.token;
}
const calendario = (env) => encodeURIComponent(env.GOOGLE_CALENDARIO || 'primary');
export async function google(env, aDO, metodo, percorso, corpo) {
  const token = await tokenGoogle(env, aDO);
  if (!token) throw new Error('Google Calendar non collegato');
  const r = await fetch('https://www.googleapis.com/calendar/v3' + percorso, {
    method: metodo, headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: corpo ? JSON.stringify(corpo) : undefined,
  });
  if (r.status === 204 || r.status === 410) return {};
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Google ${r.status}: ${JSON.stringify(d).slice(0, 300)}`);
  return d;
}
// Google rifiuta gli intervalli troppo lunghi (timeRangeTooLong): oltre 8 settimane la richiesta si divide.
const TRATTO_GOOGLE = 56 * 24 * ORA_MS;
export async function occupatoGoogle(env, aDO, da, a) {
  if (a - da > TRATTO_GOOGLE) {
    const tratti = [];
    for (let t = da; t < a; t += TRATTO_GOOGLE) tratti.push(occupatoGoogle(env, aDO, t, Math.min(a, t + TRATTO_GOOGLE)));
    return (await Promise.all(tratti)).flat();
  }
  const id = env.GOOGLE_CALENDARIO || 'primary';
  const d = await google(env, aDO, 'POST', '/freeBusy', { timeMin: new Date(da).toISOString(), timeMax: new Date(a).toISOString(), items: [{ id }] });
  const cal = d.calendars?.[id];
  if (!cal || cal.errors?.length) throw new Error('freeBusy: ' + JSON.stringify(cal?.errors || d).slice(0, 200));
  return cal.busy.map((b) => ({ inizio: Date.parse(b.start), fine: Date.parse(b.end) }));
}
function descrizioneEvento(l, linkGestione) {
  const righe = [
    `Lezione individuale di ${titoloMateria(l.materia)} (prenotata dal sito).`,
    `Studente: ${l.nome} · ${l.email}${l.telefono ? ' · ' + l.telefono : ''}`,
    l.universita ? `Università e corso: ${l.universita}` : '',
    l.note ? `Argomenti: ${l.note}` : '',
  ].filter(Boolean);
  return `${righe.join('\n')}\n\nSpostamento o disdetta con rimborso fino a ${LEZIONI.rimborsoOre} ore prima: ${linkGestione}`;
}
async function creaEvento(env, aDO, l, linkGestione) {
  const corpo = {
    summary: `Lezione di ${titoloMateria(l.materia)} · ${l.nome}`,
    description: descrizioneEvento(l, linkGestione),
    start: { dateTime: isoRoma(l.inizio), timeZone: LEZIONI.fusoOrario },
    end: { dateTime: isoRoma(l.fine), timeZone: LEZIONI.fusoOrario },
    attendees: [{ email: l.email, displayName: l.nome }],
    conferenceData: { createRequest: { requestId: l.id, conferenceSolutionKey: { type: 'hangoutsMeet' } } },
    reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: LEZIONI.avvisoMinuti }] },
  };
  let ev = await google(env, aDO, 'POST', `/calendars/${calendario(env)}/events?conferenceDataVersion=1&sendUpdates=all`, corpo);
  if (!ev.hangoutLink && ev.id) { // il link di Meet a volte arriva un attimo dopo
    await new Promise((r) => setTimeout(r, 1500));
    ev = await google(env, aDO, 'GET', `/calendars/${calendario(env)}/events/${encodeURIComponent(ev.id)}`).catch(() => ev);
  }
  return { evento: ev.id || null, meet: ev.hangoutLink || ev.conferenceData?.entryPoints?.find((e) => e.entryPointType === 'video')?.uri || null };
}

// Stanza di Google Meet fissa per un corso di Aula (worker/aula.mjs): un evento di un'ora oggi, senza invitati,
// il cui link resta valido per tutte le lezioni del corso.
// Stanza fissa di Google Meet per un corso dell'Aula: un evento nel calendario di Carmine con la videoconferenza.
// Restituisce il link e l'id dell'evento (per cancellarlo insieme al corso).
export async function stanzaMeet(env, aDO, titolo, id) {
  const ora = Date.now();
  const ev = await google(env, aDO, 'POST', `/calendars/${calendario(env)}/events?conferenceDataVersion=1&sendUpdates=none`, {
    summary: `Aula · ${titolo} (stanza fissa)`,
    description: 'Stanza di Google Meet fissa del corso, creata dalla piattaforma Aula. Gli studenti entrano dal link «Entra in lezione».',
    start: { dateTime: isoRoma(ora), timeZone: LEZIONI.fusoOrario }, end: { dateTime: isoRoma(ora + ORA_MS), timeZone: LEZIONI.fusoOrario },
    conferenceData: { createRequest: { requestId: `aula-${id}`, conferenceSolutionKey: { type: 'hangoutsMeet' } } },
    reminders: { useDefault: false, overrides: [] }, transparency: 'transparent',
  });
  let link = ev.hangoutLink || ev.conferenceData?.entryPoints?.find((e) => e.entryPointType === 'video')?.uri || null;
  if (!link && ev.id) {
    await new Promise((r) => setTimeout(r, 1500));
    const ev2 = await google(env, aDO, 'GET', `/calendars/${calendario(env)}/events/${encodeURIComponent(ev.id)}`).catch(() => ({}));
    link = ev2.hangoutLink || null;
  }
  return { link, evento: ev.id || null };
}

// Tutte le stanze fisse create dall'Aula nel calendario (anche quelle rimaste senza corso, come i doppioni di un clic ripetuto).
export async function stanzeMeet(env, aDO) {
  const q = new URLSearchParams({ q: 'stanza fissa', maxResults: '250', singleEvents: 'true', showDeleted: 'false', timeMin: '2026-12-01T00:00:00Z' });
  const d = await google(env, aDO, 'GET', `/calendars/${calendario(env)}/events?${q}`);
  return (d.items || []).filter((e) => /^Aula · /.test(e.summary || '') && /stanza fissa/.test(e.summary || ''))
    .map((e) => ({ id: e.id, titolo: e.summary, creato: e.created, link: e.hangoutLink || e.conferenceData?.entryPoints?.find((x) => x.entryPointType === 'video')?.uri || '',
      registrazioni: (e.attachments || []).filter((a) => /recording|registrazione/i.test(a.title || '')).length }));
}
export async function eliminaStanzaMeet(env, aDO, idEvento) {
  if (!idEvento) return { ok: false };
  await google(env, aDO, 'DELETE', `/calendars/${calendario(env)}/events/${encodeURIComponent(idEvento)}?sendUpdates=none`);
  return { ok: true };
}

// ---------- Stripe ----------
function campiStripe(oggetto, prefisso = '', fuori = new URLSearchParams()) {
  for (const [k, v] of Object.entries(oggetto)) {
    if (v == null) continue;
    const nome = prefisso ? `${prefisso}[${k}]` : k;
    if (typeof v === 'object') campiStripe(v, nome, fuori);
    else fuori.append(nome, String(v));
  }
  return fuori;
}
export async function stripe(env, metodo, percorso, campi, idempotenza) {
  const h = { authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, 'content-type': 'application/x-www-form-urlencoded' };
  if (idempotenza) h['idempotency-key'] = idempotenza;
  const r = await fetch('https://api.stripe.com/v1' + percorso, { method: metodo, headers: h, body: campi ? campiStripe(campi) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(`Stripe ${r.status}: ${d.error?.message || ''}`), { status: r.status });
  return d;
}
const esa = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
export async function verificaStripe(intestazione, corpo, segreto, adesso = Date.now()) {
  const parti = String(intestazione || '').split(',').map((x) => x.trim().split('='));
  const t = parti.find(([k]) => k === 't')?.[1];
  const firme = parti.filter(([k]) => k === 'v1').map(([, v]) => v);
  if (!t || !firme.length || Math.abs(adesso / 1000 - Number(t)) > 300) return false;
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(segreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const atteso = esa(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(`${t}.${corpo}`)));
  return firme.some((f) => f.length === atteso.length && [...f].reduce((acc, ch, i) => acc | (ch.charCodeAt(0) ^ atteso.charCodeAt(i)), 0) === 0);
}

// ---------- email (Resend) ----------
const esc = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
async function inviaEmail(env, tipo, a, oggetto, righe, tasto, dettagli = {}) {
  const messaggio = componiEmail({
    subject: oggetto, categoria: 'Lezioni individuali', righe, pulsante: tasto, ...dettagli,
  });
  return (await inviaEmailResend(env, a, messaggio, undefined, tipo)).ok;
}
const rigaMeet = (l) => (l.meet ? `Link della lezione su Google Meet: ${l.meet}` : 'Il link di Google Meet arriva con l’invito di Google Calendar a questo indirizzo.');
const rigaRegole = () => `La lezione si può spostare o disdire con rimborso completo fino a ${LEZIONI.rimborsoOre} ore prima dell’inizio. Dopo quel momento non è previsto il rimborso.`;

// ---------- fattura della lezione su Fatture in Cloud ----------
// Subito al pagamento (23/12/2026, scelta di Carmine fra «subito» e «quando la lezione non è più rimborsabile»).
// Intestata con i dati inseriti alla prenotazione; invio allo SdI e copia al cliente seguono AULA_FIC_INVIO.
// Gli errori non fermano la prenotazione: il controllo orario (avvisiLezioni) riprova fino a 5 volte e al primo
// errore Carmine riceve un avviso. Se la lezione viene poi rimborsata, la nota di credito la fa Carmine (avviso).
export const fattureLezioni = (env) => env.FATTURE_LEZIONI === '1' && Boolean(env.FATTURE_LEZIONI_DAL);
const pagataIl = (l) => l?.pagata_il || l?.creato || '';
const daFatturare = (env, l) => Boolean(fattureLezioni(env) && l && l.stato === 'pagata' && !l.fattura && l.fatturazione
  && pagataIl(l) >= env.FATTURE_LEZIONI_DAL);
const dataFattura = (iso) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(Date.parse(iso));
export async function fatturaLezione(env, aDO, l) {
  if (!daFatturare(env, l)) return { ok: false };
  if (!(await aDO(env, '/pren-fattura-prendi', { id: l.id })).ok) return { ok: false, gia: true };
  const importo = Number(l.importo) > 0 ? Number(l.importo) : LEZIONI.prezzo;
  try {
    const f = JSON.parse(l.fatturazione);
    const { doc, stato } = await creaFatturaFic(env, aDO, {
      persona: personaFic(f, { email: l.email }), data: dataFattura(pagataIl(l)), importo,
      voce: `Lezione individuale di ${titoloMateria(l.materia)}`.slice(0, 250), metodo: 'carta', email: l.email,
    });
    await aDO(env, '/pren-fattura', { id: l.id, fattura: String(doc.id), stato });
    return { ok: true, stato };
  } catch (e) {
    const msg = String(e?.message || e).slice(0, 240);
    console.log('fattura lezione', l.id, msg);
    await aDO(env, '/pren-fattura', { id: l.id, stato: 'errore: ' + msg });
    if (!l.fattura_tentativi) {
      await avvisaCarmine(env, {
        chiave: 'fattura-lezione-' + l.id,
        oggetto: `Fattura non emessa: lezione di ${l.nome}`,
        titolo: 'Fattura della lezione non emessa',
        righe: [
          `Studente: ${l.nome} (${l.email})`,
          `Lezione: ${titoloMateria(l.materia)} · ${quando(l.inizio, l.fine)}`,
          `Errore: ${msg}`,
          'Il sito riprova da solo ogni ora, fino a 5 volte. Dalla pagina Lezioni si può riprovare subito con «Riprova».',
        ],
        prodotto: 'Lezione individuale · ' + titoloMateria(l.materia),
        importo,
        link: linkDashboard('/admin/lezioni'),
      }).catch(() => false);
    }
    return { ok: false, errore: msg };
  }
}

// ---------- link di Meet 2 minuti prima della lezione ----------
// Cron di Cloudflare al minuto 58 di ogni ora (le lezioni iniziano sempre all'ora esatta):
// a chi ha una lezione pagata che inizia nei prossimi minuti arriva l'email con il link di Google Meet.
export async function avvisiLezioni(env, aDO, firmaToken, adesso = Date.now()) {
  const { lezioni } = await aDO(env, '/pren-da-avvisare', { da: adesso, a: adesso + (LEZIONI.avvisoMinuti + 3) * 60000 });
  let inviate = 0;
  for (const l of lezioni) {
    const p = partiRoma(l.inizio);
    const ok = await inviaEmail(env, 'lezione-promemoria', l.email, `La lezione inizia alle ${due(p.h)}:${due(p.min)}: ecco il link`, [
      `Ciao ${l.nome.split(' ')[0]},`,
      `la lezione di ${titoloMateria(l.materia)} inizia alle ${due(p.h)}:${due(p.min)}.`,
      l.meet ? `Si entra su Google Meet da questo link: ${l.meet}` : 'Il link di Google Meet è nell’invito di Google Calendar che hai ricevuto alla prenotazione.',
    ], l.meet ? ['Entra nella lezione', l.meet] : null);
    await aDO(env, '/pren-avvisata', { id: l.id });
    if (ok) inviate++;
  }
  // Recupera anche i checkout abbandonati per i quali manca il webhook di scadenza.
  if (env.STRIPE_SECRET_KEY) {
    const scadute = await aDO(env, '/pren-scadute', {});
    for (const l of scadute.lezioni) {
      const sessione = l.sessione && await stripe(env, 'GET', `/checkout/sessions/${l.sessione}`).catch(() => null);
      if (!l.sessione || sessione?.status === 'expired') await aDO(env, '/pren-libera', { id: l.id });
    }
  }
  // Fatture delle lezioni pagate che ancora non l'hanno (errore al primo tentativo, webhook perso).
  let fatture = 0;
  if (fattureLezioni(env)) {
    const { righe } = await aDO(env, '/pren-da-fatturare', { dal: env.FATTURE_LEZIONI_DAL });
    for (const l of righe || []) if ((await fatturaLezione(env, aDO, l).catch(() => null))?.ok) fatture++;
  }
  return { lezioni: lezioni.length, inviate, fatture };
}

// ---------- percorsi del Worker ----------
// h = { aDO, firmaToken, leggiToken, json, leggiCookie, emailValida, normalizza }
export async function gestisciPrenotazioni(req, env, ctx, p, h) {
  const POST = req.method === 'POST';
  const { aDO, json } = h;
  const origine = new URL(req.url).origin;
  const corpo = async () => (POST ? req.json().catch(() => ({})) : {});
  const linkGestione = async (id) => `${origine}/prenota/gestisci#t=${await h.firmaToken(env, { l: id, scopo: 'lezione' })}`;
  const daToken = async (t) => {
    const d = typeof t === 'string' ? await h.leggiToken(env, t) : null;
    if (d?.scopo !== 'lezione' || !d.l) return null;
    return (await aDO(env, '/pren-leggi', { id: d.l })).lezione;
  };
  const attivo = async () => Boolean(env.STRIPE_SECRET_KEY && (await tokenGoogle(env, aDO).catch(() => null)));

  const orariLiberi = async (nostre = null) => {
    const adesso = Date.now();
    const previsti = orariPrevisti(adesso);
    if (!previsti.length) return [];
    const da = previsti[0].inizio, a = previsti.at(-1).fine;
    const [g, db] = await Promise.all([occupatoGoogle(env, aDO, da, a), aDO(env, '/pren-occupate', { da, a })]);
    // la lezione che si sta spostando occupa il suo orario anche in Google: quell'intervallo non conta
    const daGoogle = nostre ? g.filter((x) => !(x.inizio >= nostre.inizio && x.fine <= nostre.fine)) : g;
    const daDB = db.occupate.filter((x) => !(nostre && x.inizio === nostre.inizio && x.fine === nostre.fine));
    const minimo = adesso + (nostre ? LEZIONI.preavvisoSpostamentoOre * ORA_MS : LEZIONI.preavvisoOre * ORA_MS);
    const alternative = nostre ? previsti.filter((s) => s.inizio !== nostre.inizio) : previsti;
    // le ore dell'Aula (prenotate dagli studenti individuali, tolte da Carmine) contano come impegni, non come lezioni vendute
    return selezionaOrari(alternative, [...daGoogle, ...(db.aula || [])], daDB, adesso, minimo);
  };
  const pubblico = (l) => ({ materia: titoloMateria(l.materia), quando: quando(l.inizio, l.fine), inizio: l.inizio, stato: l.stato, meet: l.meet,
    nome: l.nome, email: l.email, rimborsabile: l.stato === 'pagata' && Date.now() <= l.inizio - LEZIONI.rimborsoOre * ORA_MS });

  // ===== disponibilità =====
  if (p === '/api/prenota/disponibilita') {
    const base = { materie: MATERIE_LEZIONI, regole: LEZIONI };
    if (!(await attivo())) return json({ ...base, attivo: false, orari: [] }, 200, { 'cache-control': 'no-store' });
    try {
      const orari = (await orariLiberi()).map(({ inizio, giorno, ora }) => ({ inizio, giorno, ora }));
      return json({ ...base, attivo: true, orari }, 200, { 'cache-control': 'no-store' });
    } catch (e) {
      console.log('prenota disponibilita', String(e?.message || e));
      return json({ ...base, attivo: false, orari: [], errore: 'Il calendario non risponde. Riprova tra poco.' }, 503);
    }
  }

  // ===== nuova prenotazione: blocca l'orario e apre il pagamento =====
  if (p === '/api/prenota/inizia' && POST) {
    if (!(await attivo())) return json({ errore: 'Le prenotazioni online non sono ancora attive.' }, 503);
    const c = await corpo();
    const pulisci = (x, n) => (typeof x === 'string' ? x.replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n) : '');
    const email = h.normalizza(c.email);
    const dati = {
      materia: MATERIE_LEZIONI.some((m) => m.slug === c.materia) ? c.materia : null,
      nome: pulisci(c.nome, 80), email, telefono: pulisci(c.telefono, 30), universita: pulisci(c.universita, 120),
      note: pulisci(c.note, 500),
    };
    if (!dati.materia) return json({ errore: 'Scegli la materia.' }, 400);
    if (dati.nome.length < 2) return json({ errore: 'Scrivi nome e cognome.' }, 400);
    if (!h.emailValida(email)) return json({ errore: 'Scrivi un indirizzo email valido.' }, 400);
    if (!/^[+0-9 ]{6,20}$/.test(dati.telefono)) return json({ errore: 'Scrivi un numero di telefono valido.' }, 400);
    const fattura = leggiFatturazione(c.fatturazione);
    if (fattura.errore) return json({ errore: fattura.errore }, 400);
    dati.fatturazione = fattura.dati;
    if (c.condizioni !== true) return json({ errore: 'Per prenotare servono le condizioni accettate.' }, 400);
    let orari;
    try { orari = await orariLiberi(); } catch { return json({ errore: 'Il calendario non risponde. Riprova tra poco.' }, 503); }
    const scelto = orari.find((s) => s.inizio === Number(c.inizio));
    if (!scelto) return json({ errore: 'Questo orario non è più libero. Scegline un altro.', occupato: true }, 409);

    const id = crypto.randomUUID().replace(/-/g, '').slice(0, 20);
    const ip = req.headers.get('cf-connecting-ip') || '';
    const rete = ip ? esa(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('lezioni:' + ip))).slice(0, 24) : null;
    const scadeStripe = Math.floor(Date.now() / 1000) + LEZIONI.attesaPagamentoMin * 60 + 60;
    const b = await aDO(env, '/pren-blocca', { id, ...dati, rete, inizio: scelto.inizio, fine: scelto.fine, scadenza: scadeStripe * 1000 + 5 * 60000 });
    if (!b.ok) return json({ errore: b.motivo === 'troppe'
      ? 'Ci sono già prenotazioni in attesa di pagamento da questo indirizzo. Completa quelle o riprova tra mezz’ora.'
      : 'Questo orario non è più libero. Scegline un altro.', occupato: b.motivo === 'occupato' }, 409);

    const prefisso = c.lingua === 'es' ? '/es' : '';
    const annulla = `${origine}${prefisso}/prenota?annullata=${encodeURIComponent(await h.firmaToken(env, { l: id, scopo: 'annulla' }))}`;
    try {
      const sessione = await stripe(env, 'POST', '/checkout/sessions', {
        mode: 'payment', locale: 'it', customer_email: email, client_reference_id: id, expires_at: scadeStripe,
        payment_method_types: { 0: 'card' },
        line_items: { 0: { quantity: 1, price_data: { currency: 'eur', unit_amount: LEZIONI.prezzo * 100,
          product_data: { name: `Lezione individuale di ${titoloMateria(dati.materia)}`, description: `${quando(scelto.inizio, scelto.fine)} · online su Google Meet` } } } },
        metadata: { prenotazione: id },
        payment_intent_data: { metadata: { prenotazione: id }, description: `Lezione di ${titoloMateria(dati.materia)} · ${quando(scelto.inizio, scelto.fine)} · ${dati.nome}` },
        success_url: `${origine}${prefisso}/prenota/confermata?s={CHECKOUT_SESSION_ID}`,
        cancel_url: annulla,
      }, 'sessione-' + id);
      await aDO(env, '/pren-sessione', { id, sessione: sessione.id });
      return json({ url: sessione.url });
    } catch (e) {
      console.log('prenota stripe', String(e?.message || e));
      await aDO(env, '/pren-libera', { id });
      return json({ errore: 'Il pagamento non si è aperto. Riprova tra poco.' }, 502);
    }
  }

  // ===== pagamento annullato dallo studente: l'orario torna subito libero =====
  if (p === '/api/prenota/libera' && POST) {
    const d = await h.leggiToken(env, String((await corpo()).t || ''));
    if (d?.scopo !== 'annulla' || !d.l) return json({ ok: false }, 400);
    const l = (await aDO(env, '/pren-leggi', { id: d.l })).lezione;
    if (l?.stato === 'in-attesa') {
      // Il webhook di un pagamento completato può ancora dover arrivare.
      // In quel caso non cancelliamo i dati fiscali solo perché si è aperto il link di annullamento.
      if (l.sessione) {
        const scaduta = await stripe(env, 'POST', `/checkout/sessions/${l.sessione}/expire`).catch(() => null);
        if (scaduta?.status !== 'expired') return json({ ok: false }, 409);
      }
      await aDO(env, '/pren-libera', { id: l.id });
    }
    return json({ ok: true });
  }

  // ===== pagina di conferma: stato della prenotazione dopo il pagamento =====
  if (p === '/api/prenota/stato' && POST) {
    const s = String((await corpo()).s || '');
    if (!/^cs_[A-Za-z0-9_]{10,}$/.test(s)) return json({ errore: 'non trovata' }, 404);
    const l = (await aDO(env, '/pren-da-sessione', { sessione: s })).lezione;
    if (!l) return json({ errore: 'non trovata' }, 404);
    return json({ ...pubblico(l), gestione: l.stato === 'pagata' ? await linkGestione(l.id) : null }, 200, { 'cache-control': 'no-store' });
  }

  // ===== gestione dal link dell'email: vedere, spostare, disdire =====
  if (p === '/api/prenota/dettaglio' && POST) {
    const l = await daToken((await corpo()).t);
    if (!l || !['pagata', 'disdetta'].includes(l.stato)) return json({ errore: 'Prenotazione non trovata.' }, 404);
    return json(pubblico(l), 200, { 'cache-control': 'no-store' });
  }
  if (p === '/api/prenota/orari-spostamento' && POST) {
    const l = await daToken((await corpo()).t);
    if (!l || l.stato !== 'pagata') return json({ errore: 'Prenotazione non trovata.' }, 404);
    try {
      const orari = await orariLiberi(l);
      return json({ orari: orari.map(({ inizio, giorno, ora }) => ({ inizio, giorno, ora })) }, 200, { 'cache-control': 'no-store' });
    } catch { return json({ errore: 'Il calendario non risponde. Riprova tra poco.' }, 503); }
  }
  if (p === '/api/prenota/sposta' && POST) {
    const c = await corpo();
    const l = await daToken(c.t);
    if (!l || l.stato !== 'pagata') return json({ errore: 'Prenotazione non trovata.' }, 404);
    if (Date.now() > l.inizio - LEZIONI.rimborsoOre * ORA_MS) return json({ errore: `Mancano meno di ${LEZIONI.rimborsoOre} ore alla lezione: non si può più spostare dal sito.` }, 409);
    let orari;
    try { orari = await orariLiberi(l); } catch { return json({ errore: 'Il calendario non risponde. Riprova tra poco.' }, 503); }
    const scelto = orari.find((s) => s.inizio === Number(c.inizio));
    if (!scelto) return json({ errore: 'Questo orario non è più libero. Scegline un altro.' }, 409);
    const r = await aDO(env, '/pren-sposta', { id: l.id, inizio: scelto.inizio, fine: scelto.fine });
    if (!r.ok) return json({ errore: 'Questo orario non è più libero. Scegline un altro.' }, 409);
    const nuova = r.lezione;
    if (nuova.evento) {
      ctx.waitUntil(google(env, aDO, 'PATCH', `/calendars/${calendario(env)}/events/${encodeURIComponent(nuova.evento)}?sendUpdates=all`, {
        start: { dateTime: isoRoma(nuova.inizio), timeZone: LEZIONI.fusoOrario }, end: { dateTime: isoRoma(nuova.fine), timeZone: LEZIONI.fusoOrario },
      }).catch((e) => console.log('prenota sposta google', String(e?.message || e))));
    }
    ctx.waitUntil(inviaEmail(env, 'lezione-spostata', nuova.email, `Lezione spostata: ${quando(nuova.inizio, nuova.fine)}`, [
      `Ciao ${nuova.nome.split(' ')[0]},`,
      `la lezione di ${titoloMateria(nuova.materia)} è stata spostata a ${quando(nuova.inizio, nuova.fine)}. Prima era fissata per ${quando(r.prima.inizio, r.prima.fine)}.`,
      rigaMeet(nuova), rigaRegole(),
    ], ['Gestisci la prenotazione', await linkGestione(nuova.id)]));
    return json(pubblico(nuova));
  }
  if (p === '/api/prenota/disdici' && POST) {
    const l = await daToken((await corpo()).t);
    if (!l || l.stato !== 'pagata') return json({ errore: 'Prenotazione non trovata.' }, 404);
    if (Date.now() > l.inizio - LEZIONI.rimborsoOre * ORA_MS)
      return json({ errore: `Mancano meno di ${LEZIONI.rimborsoOre} ore alla lezione: il rimborso non è più previsto.` }, 409);
    try {
      if (l.pagamento) await stripe(env, 'POST', '/refunds', { payment_intent: l.pagamento, metadata: { prenotazione: l.id } }, 'rimborso-' + l.id);
    } catch (e) {
      console.log('prenota rimborso', String(e?.message || e));
      return json({ errore: 'Il rimborso non è andato a buon fine. Scrivimi su WhatsApp e lo sistemo io.' }, 502);
    }
    const r = await aDO(env, '/pren-disdici', { id: l.id });
    if (l.fattura) {
      const avviso = avvisaCarmine(env, {
        chiave: 'nota-credito-lezione-' + l.id,
        oggetto: `Lezione rimborsata con fattura già emessa: ${l.nome}`,
        titolo: 'Serve la nota di credito',
        righe: [
          `Studente: ${l.nome} (${l.email})`,
          `Lezione disdetta: ${titoloMateria(l.materia)} · ${quando(l.inizio, l.fine)}`,
          'Il rimborso è partito su Stripe. La fattura di questa lezione era già stata emessa: la nota di credito va fatta da Fatture in Cloud.',
        ],
        prodotto: 'Lezione individuale · ' + titoloMateria(l.materia),
        importo: l.importo || LEZIONI.prezzo,
        link: linkDashboard('/admin/lezioni'),
      }).catch(() => false);
      if (ctx?.waitUntil) ctx.waitUntil(avviso); else await avviso;
    }
    if (l.evento) ctx.waitUntil(google(env, aDO, 'DELETE', `/calendars/${calendario(env)}/events/${encodeURIComponent(l.evento)}?sendUpdates=all`)
      .catch((e) => console.log('prenota disdici google', String(e?.message || e))));
    ctx.waitUntil(inviaEmail(env, 'lezione-disdetta', l.email, 'Lezione disdetta e rimborsata', [
      `Ciao ${l.nome.split(' ')[0]},`,
      `la lezione di ${titoloMateria(l.materia)} di ${quando(l.inizio, l.fine)} è stata disdetta.`,
      `Il rimborso di ${LEZIONI.prezzo} € è partito sulla carta usata per il pagamento; di solito compare sull’estratto conto entro 5-10 giorni lavorativi.`,
    ]));
    return json(pubblico(r.lezione));
  }

  // ===== webhook di Stripe =====
  if (p === '/api/stripe/webhook' && POST) {
    const testo = await req.text();
    if (!env.STRIPE_WEBHOOK_SECRET || !(await verificaStripe(req.headers.get('stripe-signature'), testo, env.STRIPE_WEBHOOK_SECRET)))
      return new Response('firma non valida', { status: 400 });
    const ev = JSON.parse(testo);
    const digitale = await h.altriEventiStripe?.(ev);
    if (digitale) return digitale;
    const s = ev.data?.object || {};
    const id = s.metadata?.prenotazione || s.client_reference_id;
    if (!id) return json({ ok: true });
    if (ev.type === 'checkout.session.completed' && s.payment_status === 'paid') {
      const r = await aDO(env, '/pren-pagata', { id, pagamento: s.payment_intent, importo: (s.amount_total || 0) / 100 });
      if (r.ok && r.primaVolta) {
        const l = r.lezione;
        const gestione = await linkGestione(id);
        try {
          const e = await creaEvento(env, aDO, l, gestione);
          await aDO(env, '/pren-evento', { id, ...e });
          l.meet = e.meet;
        } catch (e) { console.log('prenota evento google', String(e?.message || e)); }
        await avvisaCarmine(env, {
          chiave: 'lezione-' + id,
          oggetto: `Nuova lezione prenotata: ${titoloMateria(l.materia)} · ${quando(l.inizio, l.fine)}`,
          titolo: 'Nuova lezione prenotata',
          righe: [
            `Studente: ${l.nome} (${l.email})`,
            `Telefono: ${l.telefono}`,
            `Quando: ${quando(l.inizio, l.fine)}`,
            ...(l.universita ? [`Università: ${l.universita}`] : []),
            ...(l.note ? [`Argomenti: ${l.note}`] : []),
          ],
          prodotto: 'Lezione individuale · ' + titoloMateria(l.materia),
          importo: l.importo || LEZIONI.prezzo,
          link: linkDashboard('/admin/lezioni'),
        });
        await inviaEmail(env, 'lezione-confermata', l.email, `Lezione confermata: ${quando(l.inizio, l.fine)}`, [
          `Ciao ${l.nome.split(' ')[0]},`,
          `ho ricevuto il pagamento di ${LEZIONI.prezzo} € per la tua lezione di ${titoloMateria(l.materia)}.`,
        ], ['Gestisci la prenotazione', gestione], {
          titolo: 'La tua lezione è confermata',
          anteprima: quando(l.inizio, l.fine),
          scheda: { etichetta: 'La tua prenotazione', valore: quando(l.inizio, l.fine), nota: 'Ora italiana · Google Meet' },
          dopo: [rigaMeet(l), 'Se hai una traccia d’esame o degli esercizi su cui lavorare, mandameli su WhatsApp prima della lezione.', rigaRegole()],
          motivo: 'Ricevi questa email perché hai prenotato una lezione individuale.',
        });
        // Fattura subito al pagamento; se Fatture in Cloud non risponde, riprova il controllo orario.
        const fattura = fatturaLezione(env, aDO, l).catch((e) => console.log('fattura lezione', String(e?.message || e)));
        if (ctx?.waitUntil) ctx.waitUntil(fattura); else await fattura;
      }
    } else if (ev.type === 'checkout.session.expired') {
      await aDO(env, '/pren-libera', { id });
    }
    return json({ ok: true });
  }

  // ===== pagina riservata /admin/lezioni e collegamento di Google Calendar =====
  if (p === '/admin/lezioni' || p.startsWith('/admin/google/')) {
    const ritorno = `${origine}/admin/google/ritorno`;
    if (p === '/admin/google/ritorno') {
      if (req.method !== 'GET') return new Response('Metodo non consentito', { status: 405, headers: { allow: 'GET' } });
      const u = new URL(req.url);
      const stato = u.searchParams.get('state') || '';
      const inviato = h.leggiCookie(req, COOKIE_OAUTH_GOOGLE);
      const st = await h.leggiToken(env, stato);
      // Google torna da un altro sito, quindi il cookie admin Strict non viene inviato.
      // Il solo ritorno usa un cookie separato, breve e legato allo stato firmato
      // creato dopo l'accesso amministrativo. Uno stato di un altro browser non basta.
      if (!stato || stato !== inviato || st?.scopo !== 'google' || typeof st.nonce !== 'string' || !st.nonce
          || !Number.isFinite(st.t) || st.t > Date.now() + 60000 || Date.now() - st.t > DURATA_OAUTH_GOOGLE * 1000) {
        return esitoOAuthGoogle('Il collegamento è scaduto o non appartiene a questo browser. Riprova da Collega Google Calendar.');
      }
      if (!u.searchParams.get('code')) return esitoOAuthGoogle('Collegamento annullato.');
      const r = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ code: u.searchParams.get('code'), client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET || '', redirect_uri: ritorno, grant_type: 'authorization_code' }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.refresh_token) {
        console.log('google collega', r.status, typeof d.error === 'string' ? d.error : 'refresh_token_assente');
        return esitoOAuthGoogle('Google non ha concesso l’accesso. Riprova da Collega Google Calendar.');
      }
      const concessi = new Set((d.scope || '').split(/\s+/));
      if (d.scope && !concessi.has('https://www.googleapis.com/auth/calendar') && !SCOPI_GOOGLE.split(' ').every((s) => concessi.has(s))) {
        return esitoOAuthGoogle('Google ha concesso solo parte dei permessi. Riprova selezionando sia la disponibilità sia la gestione degli eventi.');
      }
      await aDO(env, '/pren-imposta', { chiave: 'google_refresh', valore: d.refresh_token });
      // Il permesso su Drive resta annotato a parte: senza, l'Aula non prova nemmeno a leggere Drive.
      await aDO(env, '/pren-imposta', { chiave: 'google_drive', valore: concessi.has(SCOPO_DRIVE) ? '1' : null });
      await aDO(env, '/pren-imposta', { chiave: 'google_meet', valore: concessi.has(SCOPO_MEET) ? '1' : null });
      accessoGoogle = null;
      if (st.drive) {
        const mancano = [!concessi.has(SCOPO_DRIVE) && 'Google Drive', !concessi.has(SCOPO_MEET) && 'Google Meet'].filter(Boolean);
        return esitoOAuthGoogle(mancano.length ? `Google non ha concesso il permesso su ${mancano.join(' e ')}. Riprova e lascia selezionate tutte le voci.`
          : 'Google Drive e Google Meet collegati: PDF, registrazioni, accessi ai video e durata delle lezioni ora sono gestiti dal sito.', true, true);
      }
      return esitoOAuthGoogle('Google Calendar collegato.', true);
    }
    const ma = h.leggiCookie(req, 'admin');
    const sess = ma ? await h.leggiToken(env, ma) : null;
    if (!sess?.admin) return Response.redirect(`${origine}/admin`, 302);
    if (p === '/admin/google/collega') {
      if (!env.GOOGLE_CLIENT_ID) return pagina('Manca il codice GOOGLE_CLIENT_ID nelle impostazioni del sito.');
      if (!env.GOOGLE_CLIENT_SECRET) return pagina('Manca il segreto GOOGLE_CLIENT_SECRET nelle impostazioni del sito.');
      const conDrive = new URL(req.url).searchParams.get('drive') === '1';
      const stato = await h.firmaToken(env, { scopo: 'google', t: Date.now(), nonce: crypto.randomUUID(), ...(conDrive ? { drive: true } : {}) });
      const q = new URLSearchParams({ client_id: env.GOOGLE_CLIENT_ID, redirect_uri: ritorno, response_type: 'code', scope: SCOPI_GOOGLE + (conDrive ? ' ' + SCOPO_DRIVE + ' ' + SCOPO_MEET : ''),
        access_type: 'offline', prompt: 'consent', include_granted_scopes: 'true', state: stato });
      return new Response(null, { status: 302, headers: {
        location: `https://accounts.google.com/o/oauth2/v2/auth?${q}`, 'set-cookie': cookieOAuthGoogle(stato),
      } });
    }
    if (p === '/admin/google/scollega' && POST) {
      await aDO(env, '/pren-imposta', { chiave: 'google_refresh', valore: null });
      await aDO(env, '/pren-imposta', { chiave: 'google_drive', valore: null });
      await aDO(env, '/pren-imposta', { chiave: 'google_meet', valore: null });
      accessoGoogle = null;
      return Response.redirect(`${origine}/admin/lezioni`, 303);
    }
    if (p === '/admin/lezioni') {
      const u = new URL(req.url);
      const daRifare = u.searchParams.get('fattura');
      if (daRifare) { // «Riprova» accanto a una fattura non emessa
        const { lezione } = await aDO(env, '/pren-fattura-riapri', { id: daRifare });
        if (lezione) await fatturaLezione(env, aDO, lezione).catch(() => null);
        u.searchParams.delete('fattura');
        return Response.redirect(u.toString(), 303);
      }
      return paginaAdminLezioni(env, aDO, u);
    }
  }
  return null;
}

// ---------- pagina /admin/lezioni ----------
// Numero per il link di WhatsApp: solo cifre; un cellulare italiano scritto senza prefisso riceve il 39.
function numeroWhatsApp(t) {
  const cifre = String(t || '').replace(/^\+/, '').replace(/[^0-9]/g, '');
  return /^3\d{8,9}$/.test(cifre) ? '39' + cifre : cifre.replace(/^00/, '');
}
function pagina(corpo, titolo = 'Lezioni prenotate') {
  return new Response(`<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${esc(titolo)}</title><style>
body{font-family:'Source Sans 3',system-ui,sans-serif;background:#faf8f2;color:#22302f;margin:0;padding:24px 16px;line-height:1.45}
main{max-width:1100px;margin:0 auto}h1{font-family:Georgia,serif;font-weight:600;margin:0 0 4px}a{color:#2f6f68}
.riga{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:16px 0}.box{background:#fff;border:1px solid #ddd6c8;border-radius:8px;padding:14px 16px;margin:16px 0}
.ok{color:#2f6f68;font-weight:600}.no{color:#b23c2a;font-weight:600}button,.tasto{font:inherit;font-weight:600;background:#2f6f68;color:#fff;border:0;border-radius:999px;padding:8px 18px;cursor:pointer;text-decoration:none;display:inline-block}
button.secondario{background:none;color:#5a6664;border:1px solid #ddd6c8}
table{border-collapse:collapse;width:100%;background:#fff;border:1px solid #ddd6c8;border-radius:8px;overflow:hidden;font-size:15px}
th,td{text-align:left;padding:8px 10px;border-bottom:1px solid #eee8dc;vertical-align:top}th{background:#f1ede4;font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:#5a6664}
.passata td{color:#8a928f}.stato{font-size:13px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}
.s-pagata{background:#e3efe9;color:#2f6f68}.s-disdetta{background:#f6e3df;color:#b23c2a}.s-in-attesa{background:#f4ecd9;color:#8a6420}
.piccolo{font-size:13px;color:#5a6664}.tab{overflow-x:auto}</style></head><body><main>${corpo}</main></body></html>`,
  { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}
async function paginaAdminLezioni(env, aDO, url) {
  const collegato = Boolean((await aDO(env, '/pren-impostazione', { chiave: 'google_refresh' })).valore);
  let googleOk = false;
  if (collegato) googleOk = Boolean(await tokenGoogle(env, aDO).catch(() => null));
  const mese = url.searchParams.get('mese') || '';
  const periodo = {};
  if (/^\d{4}-(0[1-9]|1[0-2])$/.test(mese)) {
    const [y, m] = mese.split('-').map(Number);
    periodo.da = daOraRoma(y, m, 1, 0);
    periodo.a = daOraRoma(y, m + 1, 1, 0);
  }
  const { lezioni } = await aDO(env, '/pren-elenco', periodo);
  const adesso = Date.now();
  const STATI = { pagata: 'Pagata', disdetta: 'Disdetta e rimborsata', 'in-attesa': 'In attesa di pagamento' };
  const visibili = lezioni.filter((l) => l.stato !== 'in-attesa' || l.scadenza > adesso);
  const righe = visibili.map((l) => `<tr class="${l.fine < adesso ? 'passata' : ''}">
<td>${esc(quando(l.inizio, l.fine))}</td><td>${esc(titoloMateria(l.materia))}</td>
<td>${esc(l.nome)}<br><span class="piccolo"><a href="mailto:${esc(l.email)}">${esc(l.email)}</a> · <a href="https://wa.me/${esc(numeroWhatsApp(l.telefono))}">${esc(l.telefono)}</a></span></td>
<td>${esc(l.universita || '')}${l.note ? `<br><span class="piccolo">${esc(l.note)}</span>` : ''}</td>
<td>${dettagliFattura(l)}${statoFattura(env, l, mese)}</td>
<td><span class="stato s-${esc(l.stato)}">${esc(STATI[l.stato] || l.stato)}</span>${l.spostamenti ? `<br><span class="piccolo">spostata ${l.spostamenti} ${l.spostamenti === 1 ? 'volta' : 'volte'}</span>` : ''}</td>
<td>${l.meet ? `<a href="${esc(l.meet)}" target="_blank" rel="noopener">Meet</a>` : ''}</td></tr>`).join('');
  return pagina(`<p class="piccolo"><a href="/admin/sito">← Dashboard</a></p>
<h1>Lezioni prenotate</h1>
<p class="piccolo">Prenotazioni dalla pagina <a href="/prenota" target="_blank">/prenota</a>: ${LEZIONI.prezzo} € a lezione, pagamento con Stripe, evento e link di Meet nel tuo Google Calendar.</p>
${url.searchParams.get('collegato') ? '<div class="box ok">Google Calendar collegato.</div>' : ''}
<div class="box"><div class="riga" style="margin:0">
<div><strong>Google Calendar</strong><br>${collegato ? (googleOk ? '<span class="ok">Collegato</span>' : '<span class="no">Collegato, ma Google rifiuta l’accesso: ricollegalo</span>') : '<span class="no">Non collegato</span>'}</div>
<a class="tasto" href="/admin/google/collega">${collegato ? 'Ricollega' : 'Collega Google Calendar'}</a>
${collegato ? '<form method="post" action="/admin/google/scollega" style="margin:0"><button class="secondario" type="submit">Scollega</button></form>' : ''}
<div style="margin-left:auto"><strong>Stripe</strong><br>${env.STRIPE_SECRET_KEY ? '<span class="ok">Chiave inserita</span>' : '<span class="no">Chiave mancante</span>'} · ${env.STRIPE_WEBHOOK_SECRET ? '<span class="ok">webhook pronto</span>' : '<span class="no">segreto del webhook mancante</span>'}</div>
</div></div>
<form action="/admin/lezioni" class="riga"><label>Mese della lezione <input type="month" name="mese" value="${esc(mese)}" required></label>
<button type="submit">Mostra</button>${periodo.da ? '<a href="/admin/lezioni">Torna alle lezioni recenti</a>' : ''}</form>
${righe ? `<div class="tab"><table><thead><tr><th>Quando</th><th>Materia</th><th>Studente</th><th>Università e argomenti</th><th>Fatturazione</th><th>Stato</th><th></th></tr></thead><tbody>${righe}</tbody></table></div>`
    : '<p>Nessuna lezione da mostrare per il periodo selezionato.</p>'}
<p class="piccolo">Lezioni dal lunedì al sabato nelle fasce 9–13 e 14–17. ${LEZIONI.preavvisoOre > 0 ? `Per prenotare servono almeno ${LEZIONI.preavvisoOre} ore di anticipo.` : 'Si prenota senza preavviso, fino all\'inizio dell\'ora.'} Oggi e nei 6 giorni successivi si mostrano pochi orari (mai alle 9 e alle 10); dalle settimane dopo tutte le fasce, salvo gli impegni del calendario Google.</p>`);
}

// Riga sotto i dati di fatturazione: esito della fattura automatica su Fatture in Cloud.
function statoFattura(env, l, mese = '') {
  if (l.fattura) return `<br><span class="piccolo ok">Fattura ${esc(l.fattura_stato || 'creata')}</span>`;
  if (!daFatturare(env, l)) return '';
  if (!/^errore/.test(l.fattura_stato || '')) return '<br><span class="piccolo">Fattura in preparazione</span>';
  const q = new URLSearchParams({ ...(mese ? { mese } : {}), fattura: l.id });
  return `<br><span class="piccolo no">Fattura non emessa</span><br><span class="piccolo">${esc(l.fattura_stato.replace(/^errore: /, ''))}</span>
<br><a class="piccolo" href="/admin/lezioni?${esc(q)}">Riprova</a>`;
}

function dettagliFattura(l) {
  if (l.stato === 'in-attesa') return '—';
  if (!l.fatturazione) return l.cf ? esc(l.cf) : '—'; // prenotazioni precedenti
  const f = JSON.parse(l.fatturazione);
  const righe = [
    `${f.nome} ${f.cognome}`, f.indirizzo, [f.cap, f.comune, f.provincia, f.paese].filter(Boolean).join(' '),
    f.cf && `CF ${f.cf}`, l.importo != null && `${l.importo} €`, l.pagamento,
  ];
  return `<details><summary>Dati fattura</summary>${righe.filter(Boolean).map(esc).join('<br>')}</details>`;
}
