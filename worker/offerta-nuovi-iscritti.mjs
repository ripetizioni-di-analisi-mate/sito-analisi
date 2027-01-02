// Offerta di 24 ore ai nuovi iscritti che non hanno ancora acquistato (richiesta di Carmine del 26/11/2026).
// Dashboard → Email automatiche → «Offerta 24 ore ai nuovi iscritti». Una sola email per persona, con la foto di
// Carmine, e uno sconto valido 24 ore su un acquisto (riga di promozioni_email con materia '*').
// Lo sconto si usa una volta: sulla prima materia o sul primo pacchetto di materie, senza sommarsi ad altri sconti.
import { MATERIE } from '../src/data/materie.ts';
import { componiEmail, intestazioniDisiscrizione, mittenteEmail, SITO_EMAIL, tettoEmail } from './email.mjs';
import { registraInviiEmail } from './storico-email.mjs';
import { leggiTesti, paragrafi, riempi, scontoScritto, TESTI_OFFERTA } from './email-regole.mjs';

const GIORNO = 86400000;
export const TIPO_OFFERTA_24H = 'offerta-24h';
export const MATERIA_TUTTE = '*';
export const DURATA = GIORNO;
const FINESTRA_GIORNI = 10;
const DURATA_ANTEPRIMA = 30 * 60000;
const MAX_DESTINATARI = 100;
const BLOCCO_INVIO = 30000;
export const PERCENTUALE_PREDEFINITA = 30;
const prezzoMinimo = Math.min(...MATERIE.filter((m) => m.attiva && m.prezzo > 0).map((m) => m.prezzo));
const problema = (errore, stato = 400) => ({ errore, stato });

const quando = (t, en) => new Intl.DateTimeFormat(en ? 'en-GB' : 'it-IT', {
  weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Rome',
}).format(t).replace(/,? (alle ore |at )?(\d{1,2}:\d{2})$/, en ? ' at $2' : ' alle $2');

// Iscritti degli ultimi 10 giorni senza nessuna materia nell'account, che hanno dato il consenso alle offerte via email
// (casella all'iscrizione, dal 26/11/2026), non l'hanno revocato e non hanno già ricevuto questa email. Esclusi gli studenti dei corsi di Carmine e gli account Premium o GM.
export function candidatiOfferta24h(ar, ora = Date.now(), emails = null) {
  const dal = new Date(ora - FINESTRA_GIORNI * GIORNO).toISOString();
  return ar.righe(`
    SELECT u.email, u.nome, u.lingua, u.creato FROM utenti u
    JOIN email_preferenze p ON p.email = u.email
    WHERE u.hash IS NOT NULL AND u.sospeso IS NULL AND u.creato >= ?
      AND p.confermato IS NOT NULL AND p.revocato IS NULL
      AND COALESCE(u.corso, '') = '' AND u.premium_manuale IS NULL AND u.gm_manuale IS NULL
      AND (? = 0 OR u.email IN (SELECT value FROM json_each(?)))
      AND NOT EXISTS (SELECT 1 FROM abilitazioni a WHERE a.email = u.email)
      AND NOT EXISTS (SELECT 1 FROM email_inviate e WHERE e.email = u.email AND e.tipo = ?)
      AND NOT EXISTS (SELECT 1 FROM promozioni_email x WHERE x.email = u.email AND x.materia = ?)
    ORDER BY u.creato DESC, u.email`,
    dal, Number(Boolean(emails)), JSON.stringify(emails || []), TIPO_OFFERTA_24H, MATERIA_TUTTE);
}

// Iscritti degli ultimi 10 giorni che avrebbero i requisiti ma non hanno dato il consenso (solo il numero, per la dashboard).
function senzaConsenso(ar, ora = Date.now()) {
  const dal = new Date(ora - FINESTRA_GIORNI * GIORNO).toISOString();
  return ar.riga(`
    SELECT COUNT(*) AS n FROM utenti u LEFT JOIN email_preferenze p ON p.email = u.email
    WHERE u.hash IS NOT NULL AND u.creato >= ? AND p.confermato IS NULL
      AND COALESCE(u.corso, '') = '' AND u.premium_manuale IS NULL AND u.gm_manuale IS NULL
      AND NOT EXISTS (SELECT 1 FROM abilitazioni a WHERE a.email = u.email)`, dal)?.n || 0;
}

// Tutti gli account che hanno dato il consenso alle offerte (e non l'hanno revocato), con quanto hanno pagato e,
// se non possono ricevere l'offerta di 24 ore, il motivo. Per la dashboard (richiesta di Carmine del 26/11/2026).
export function consensi(ar, idonei, ora = Date.now()) {
  const dal = new Date(ora - FINESTRA_GIORNI * GIORNO).toISOString();
  return ar.righe(`
    SELECT u.email, u.nome, u.creato, p.confermato AS consenso,
      (SELECT COALESCE(SUM(a.importo), 0) FROM acquisti a WHERE a.email = u.email) AS pagato,
      (SELECT COUNT(*) FROM abilitazioni b WHERE b.email = u.email) AS materie,
      COALESCE(u.corso, '') <> '' OR u.premium_manuale IS NOT NULL OR u.gm_manuale IS NOT NULL AS speciale,
      EXISTS (SELECT 1 FROM email_inviate e WHERE e.email = u.email AND e.tipo = ?)
        OR EXISTS (SELECT 1 FROM promozioni_email x WHERE x.email = u.email AND x.materia = ?) AS ricevuta
    FROM utenti u JOIN email_preferenze p ON p.email = u.email
    WHERE u.hash IS NOT NULL AND p.confermato IS NOT NULL AND p.revocato IS NULL
    ORDER BY p.confermato DESC, u.email LIMIT 500`, TIPO_OFFERTA_24H, MATERIA_TUTTE).map((r) => ({
    email: r.email, nome: r.nome, creato: r.creato, consenso: r.consenso,
    pagato: Math.round(Number(r.pagato || 0) * 100) / 100,
    idoneo: idonei.has(r.email),
    motivo: idonei.has(r.email) ? '' : r.ricevuta ? 'Offerta già ricevuta'
      : r.pagato > 0 ? 'Ha già acquistato' : r.materie ? 'Ha già materie nell’account'
      : r.speciale ? 'Studente dei tuoi corsi o account Premium/GM'
      : r.creato < dal ? 'Iscritto da più di ' + FINESTRA_GIORNI + ' giorni' : '',
  }));
}

// testi: quelli modificati dalla dashboard; gli originali stanno in TESTI_OFFERTA di worker/email-regole.mjs.
export function componiOfferta24h(r, { percentuale, scade, link, disattiva, testi = {} }) {
  const fr = r.lingua === 'fr', de = r.lingua === 'de', es = r.lingua === 'es', en = r.lingua === 'en', l = fr ? 'fr' : de ? 'de' : es ? 'es' : en ? 'en' : 'it';
  const mio = testi['offerta/' + l], { oggetto, testo } = mio || TESTI_OFFERTA[l];
  const nome = (r.nome || '').trim().split(/\s+/)[0];
  const fino = fr ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Europe/Rome' }).format(scade) + ' (heure de Rome)' : de ? new Intl.DateTimeFormat('de-DE', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Europe/Rome' }).format(scade) + ' Uhr (Ortszeit in Italien)' : es
    ? new Intl.DateTimeFormat('es-ES', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Europe/Rome' }).format(scade) + ' (hora de Italia)'
    : quando(scade, en);
  const dati = { nome, sconto: scontoScritto(percentuale, l) };
  const righe = paragrafi(testo, dati), subject = riempi(oggetto, dati);
  return componiEmail({
    lingua: l, subject,
    titolo: mio ? subject : fr ? `${percentuale} % de réduction sur ton achat` : de ? `${percentuale} % Rabatt auf deinen Einkauf` : es ? `${percentuale} % de descuento en tu compra` : en ? percentuale + '% off your purchase' : 'Il ' + percentuale + '% sul tuo acquisto',
    categoria: fr ? 'Offre personnelle · 24 heures' : de ? 'Persönliches Angebot · 24 Stunden' : es ? 'Oferta personal · 24 horas' : en ? 'Personal offer · 24 hours' : 'Offerta riservata · 24 ore',
    anteprima: fr ? `Un message de Carmine avec une réduction valable jusqu’au ${fino}.` : de ? `Eine Nachricht von Carmine mit einem Rabatt, gültig bis ${fino}.` : es ? `Un mensaje de Carmine con un descuento válido hasta el ${fino}.`
      : en ? 'A message from Carmine, with a discount valid until ' + fino + '.'
      : 'Un messaggio di Carmine, con uno sconto valido fino a ' + fino + '.',
    bronzo: true,
    autore: {
      foto: SITO_EMAIL + '/email/carmine.jpg',
      nome: fr ? 'Carmine Tornincasa, ingénieur' : en ? 'Carmine Tornincasa, Eng.' : 'Ing. Carmine Tornincasa',
      ruolo: fr ? 'Des milliers d’élèves et plus de dix mille heures de cours' : de ? 'Tausende Studierende und mehr als zehntausend Unterrichtsstunden' : es ? 'Miles de estudiantes y más de diez mil horas de clase'
        : en ? 'Thousands of students taught, more than ten thousand hours of lessons'
        : 'Migliaia di studenti seguiti, più di diecimila ore di lezione',
    },
    righe,
    biglietto: {
      etichetta: fr ? 'Ta réduction · 24 heures' : de ? 'Dein Rabatt · 24 Stunden' : es ? 'Tu descuento · 24 horas' : en ? 'Your discount · 24 hours' : 'Il tuo sconto · 24 ore',
      valore: '−' + percentuale + '%',
      sotto: fr ? 'sur l’achat d’une ou de plusieurs matières' : de ? 'beim Kauf eines oder mehrerer Fächer' : es ? 'en la compra de una o varias asignaturas' : en ? 'on your purchase of one or more subjects' : 'sul tuo acquisto di una o più materie',
      timer: SITO_EMAIL + '/email/timer.gif?f=' + Math.round(scade) + '&t=verde',
      nota: fr ? 'Valable jusqu’au ' + fino : de ? 'Gültig bis ' + fino : es ? 'Válido hasta el ' + fino : en ? 'Valid until ' + fino : 'Valido fino a ' + fino,
      pulsante: [fr ? 'Choisir mes matières' : de ? 'Fächer auswählen' : es ? 'Elegir asignaturas' : en ? 'Choose your subjects' : 'Scegli le materie', link],
    },
    dopo: [
      fr ? 'Connecte-toi avec le compte créé lors de ton inscription. La réduction s’applique automatiquement au paiement et n’est valable que pour un seul achat.' : de ? 'Melde dich mit dem Konto an, das du bei der Registrierung erstellt hast. Der Rabatt wird beim Bezahlen automatisch abgezogen und gilt für einen einzigen Einkauf.' : es ? 'Inicia sesión con la cuenta que creaste y el descuento se aplicará automáticamente al pagar. Solo es válido para una compra.'
        : en ? 'Sign in with the account you registered with and the discount is applied automatically at checkout, on a single purchase.'
        : 'Accedi con l’account con cui ti sei iscritto e lo sconto si applica da solo al pagamento, su un solo acquisto.',
    ],
    firma: 'Carmine',
    motivo: fr ? 'Tu reçois cet e-mail parce que tu as créé un compte sur ripetizionidianalisi.com.' : de ? 'Du erhältst diese E-Mail, weil du ein Konto auf ripetizionidianalisi.com erstellt hast.' : es ? 'Recibes este correo porque has creado una cuenta en ripetizionidianalisi.com.'
      : en ? 'You are receiving this email because you created an account on ripetizionidianalisi.com.'
      : 'Ricevi questa email perché hai creato un account su ripetizionidianalisi.com.',
    disattiva: [fr ? 'Ne plus recevoir d’offres' : de ? 'Angebote abbestellen' : es ? 'Dejar de recibir ofertas' : en ? 'Do not send me offers' : 'Non ricevere altre offerte', disattiva],
  });
}

export function esempioOfferta24h(percentuale = PERCENTUALE_PREDEFINITA) {
  return componiOfferta24h({ nome: 'Andrea', lingua: 'it' },
    { percentuale, scade: Date.now() + DURATA, link: SITO_EMAIL + '/prezzi', disattiva: SITO_EMAIL + '/account#impostazioni' });
}

export function percentualeValida(x) {
  const n = Number(x);
  return Number.isInteger(n) && n >= 5 && n <= 60 && Math.round(prezzoMinimo * (100 - n)) >= 50 ? n : null;
}

export const linkOfferta = (id, lingua) => SITO_EMAIL + '/offerta-email/tutte/' + id + (lingua === 'fr' ? '?l=fr' : lingua === 'de' ? '?l=de' : lingua === 'es' ? '?l=es' : lingua === 'en' ? '?l=en' : '');

async function anteprima(ar, c, firmaToken) {
  const percentuale = percentualeValida(c.percentuale);
  if (!percentuale) return problema('Indica uno sconto intero fra 5 e 60%.');
  if (!Array.isArray(c.emails) || !c.emails.length || c.emails.length > MAX_DESTINATARI ||
    c.emails.some((e) => typeof e !== 'string' || e.length > 200))
    return problema('Seleziona da 1 a ' + MAX_DESTINATARI + ' destinatari.');
  const emails = [...new Set(c.emails)];
  const scelti = candidatiOfferta24h(ar, Date.now(), emails);
  if (scelti.length !== emails.length) return problema('Uno o più destinatari non sono più disponibili. Aggiorna l’elenco.', 409);
  const bozza = {
    scopo: 'offerta-24h-admin', id: crypto.randomUUID(), exp: Date.now() + DURATA_ANTEPRIMA, percentuale,
    destinatari: scelti.map((r) => ({ email: r.email, nome: r.nome, lingua: r.lingua, id: crypto.randomUUID() })),
  };
  const scade = Date.now() + DURATA;
  const modelli = bozza.destinatari.map((r) => {
    const m = componiOfferta24h(r, { percentuale, scade, link: '#', disattiva: '#', testi: leggiTesti(ar) });
    return { email: r.email, subject: m.subject, html: m.html };
  });
  return { token: await firmaToken(ar.env, bozza), modelli };
}

async function invia(ar, bozza, firmaToken, contaPromozioniOggi) {
  const { sql, env } = ar;
  if (bozza?.scopo !== 'offerta-24h-admin' || !(bozza.exp > Date.now()) || !percentualeValida(bozza.percentuale))
    return problema('L’anteprima è scaduta. Preparane una nuova.', 409);
  const leggiLotto = () => ar.riga('SELECT iniziato, scade, inviate FROM promozioni_email_lotti WHERE id = ?', bozza.id);
  const esistente = leggiLotto();
  if (esistente?.inviate != null) return { inviate: esistente.inviate, rimasti: 0 };
  if (esistente?.iniziato > Date.now() - BLOCCO_INVIO)
    return problema('Invio in corso. Attendi qualche secondo e riprova.', 409);
  // Chi nel frattempo ha comprato, si è disiscritto o ha già ricevuto l'offerta non riceve nulla.
  const ancora = new Set(candidatiOfferta24h(ar, Date.now(), bozza.destinatari.map((r) => r.email)).map((r) => r.email));
  const validi = bozza.destinatari.filter((r) => ancora.has(r.email));
  if (!validi.length) return { inviate: 0, rimasti: 0, saltati: bozza.destinatari.length };
  const ora = Date.now();
  const oggi = Date.parse(new Date(ora).toISOString().slice(0, 10));
  const altri = ar.riga("SELECT COUNT(*) AS n FROM email_inviate WHERE inviato >= ? AND tipo != 'promozione' AND tipo != ?", oggi, TIPO_OFFERTA_24H)?.n || 0;
  const residui = Math.max(0, tettoEmail(ar.env) - altri - contaPromozioniOggi(ar, ora, bozza.id));
  if (!residui) return problema('Per oggi il limite di invii è raggiunto. Riprova domani.', 429);
  const lotto = validi.slice(0, residui);
  const scade = ora + DURATA;
  const testi = leggiTesti(ar);
  const payload = await Promise.all(lotto.map(async (r) => {
    const t = await firmaToken(env, { scopo: 'offerte-email', r: r.email, l: r.lingua });
    const disattiva = SITO_EMAIL + '/email/disattiva?t=' + encodeURIComponent(t);
    const link = linkOfferta(r.id, r.lingua);
    return { from: mittenteEmail(env), to: [r.email], ...componiOfferta24h(r, { percentuale: bozza.percentuale, scade, link, disattiva, testi }),
      headers: intestazioniDisiscrizione(disattiva) };
  }));
  sql.exec(`INSERT INTO promozioni_email_lotti (id, iniziato, scade, destinatari) VALUES (?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET iniziato = excluded.iniziato`, bozza.id, ora, scade, payload.length);
  const risposta = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: {
      authorization: 'Bearer ' + env.RESEND_API_KEY, 'content-type': 'application/json',
      'Idempotency-Key': 'offerta-24h/' + bozza.id,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15000),
  }).catch(() => null);
  if (!risposta?.ok) {
    if (risposta && risposta.status < 500 && risposta.status !== 409)
      sql.exec('UPDATE promozioni_email_lotti SET iniziato = 0 WHERE id = ?', bozza.id);
    return problema(risposta?.status === 429 ? 'Limite di invio di Resend raggiunto. Riprova più tardi.'
      : 'Resend non ha confermato l’invio. Riprova con la stessa anteprima: non partiranno doppioni.', risposta?.status === 429 ? 429 : 502);
  }
  const esito = await risposta.json().catch(() => null);
  if (!Array.isArray(esito?.data) || esito.data.length !== payload.length)
    return problema('Resend non ha confermato tutti gli invii. Riprova con la stessa anteprima.', 502);
  const inviato = Date.now();
  for (const r of lotto) {
    sql.exec('INSERT OR IGNORE INTO promozioni_email (id, email, materia, percentuale, scade) VALUES (?, ?, ?, ?, ?)',
      r.id, r.email, MATERIA_TUTTE, bozza.percentuale, scade);
  }
  registraInviiEmail(sql, lotto.map((r, i) => ({
    id: 'offerta-24h/' + r.id, tipo: TIPO_OFFERTA_24H, email: r.email, oggetto: payload[i].subject, inviato,
  })));
  sql.exec('UPDATE promozioni_email_lotti SET inviate = ? WHERE id = ?', payload.length, bozza.id);
  return { inviate: payload.length, rimasti: validi.length - payload.length, saltati: bozza.destinatari.length - validi.length };
}

export async function archivioOfferta24h(ar, p, c, { firmaToken, leggiToken, contaPromozioniOggi }) {
  if (p === '/promo-nuovi-candidati') {
    return {
      disponibile: Boolean(ar.env.RESEND_API_KEY), giorni: FINESTRA_GIORNI, percentuale: PERCENTUALE_PREDEFINITA,
      massimoDestinatari: MAX_DESTINATARI,
      destinatari: candidatiOfferta24h(ar).map(({ email, nome, creato }) => ({ email, nome, creato })),
      consensi: consensi(ar, new Set(candidatiOfferta24h(ar).map((r) => r.email))),
      senzaConsenso: senzaConsenso(ar),
    };
  }
  if (!ar.env.RESEND_API_KEY) return problema('Invio delle email non disponibile (manca la chiave di Resend).', 503);
  if (p === '/promo-nuovi-anteprima') return anteprima(ar, c, firmaToken);
  if (p === '/promo-nuovi-invia')
    return invia(ar, await leggiToken(ar.env, typeof c.token === 'string' ? c.token : ''), firmaToken, contaPromozioniOggi);
  return problema('Pagina non trovata.', 404);
}
