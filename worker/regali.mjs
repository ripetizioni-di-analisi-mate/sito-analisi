// Regali (richiesta di Carmine del 21/12/2026: «una sezione per fare regali, deve essere possibile pagare per fare regali»).
// Scelte di Carmine: si regala un prodotto preciso (una o più materie, un videocorso); chi regala sceglie se il sito
// scrive al destinatario (subito o in una data) oppure se consegna lui codice e biglietto.
//  - Chi regala paga dalla pagina di acquisto in modalità regalo (worker/stripe-digitale.mjs, `c.regalo`):
//    stesso pagamento, stessa fattura intestata a chi paga, ma il materiale NON entra nel suo account.
//  - Al pagamento nasce un codice (tabella `regali`). Chi lo riceve apre /regalo?c=CODICE, entra con il suo account
//    (o lo crea) e conferma: il materiale entra nel suo account con origine `regalo:<codice>`.
//  - Un regalo si riscatta una volta sola. Il rimborso completo dell'ordine lo annulla e toglie il materiale a chi lo
//    aveva riscattato (worker/stripe-postvendita.mjs).
// Prezzo: listino, con lo sconto dei pacchetti per più materie e i codici promozionali; il 10% del primo acquisto,
// l'invito e le offerte personali non si applicano, perché riguardano il materiale di chi compra.
import { MATERIE_EN } from '../src/data/materie-en.ts';
import { MATERIE_FR } from '../src/data/materie-fr.ts';
import { NOMI_VIDEO_FR } from '../src/data/offerte-fr.mjs';
import { MATERIE_DE } from '../src/data/materie-de.ts';
import { NOMI_VIDEO_DE } from '../src/data/offerte-de.mjs';
import { MATERIE_ES } from '../src/data/materie-es.ts';
import { NOMI_VIDEO_EN } from '../src/data/offerte-en.mjs';
import { NOMI_VIDEO_ES } from '../src/data/offerte-es.mjs';
import { componiEmail, inviaEmailResend, SITO_EMAIL } from './email.mjs';

const ALFABETO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const LUNGHEZZA = 10;
export const ORIGINE_REGALO = 'regalo:';
export const CHIAVE_ACQUISTO_REGALO = 'regalo:';

export const normalizzaCodiceRegalo = (x) => {
  const c = String(x ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return c.length === LUNGHEZZA && [...c].every((l) => ALFABETO.includes(l)) ? c : '';
};
export const mostraCodiceRegalo = (c) => `${c.slice(0, 5)}-${c.slice(5)}`;
function nuovoCodice() {
  const v = crypto.getRandomValues(new Uint8Array(LUNGHEZZA));
  return [...v].map((n) => ALFABETO[n % ALFABETO.length]).join('');
}

const pulisci = (x, max) =>
  typeof x === 'string' ? x.replace(/[\u0000-\u0008\u000b-\u001f<>]/g, '').replace(/[ \t]+/g, ' ').trim().slice(0, max) : '';
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i;
const GIORNI_MAX = 90;
const oggiRoma = (t = Date.now()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(t);
const dataLunga = (giorno, lingua = 'it') =>
  new Intl.DateTimeFormat({ it: 'it-IT', en: 'en-GB', es: 'es-ES', de: 'de-DE', fr: 'fr-FR' }[lingua], { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(Date.parse(giorno + 'T12:00:00Z'));

// Dati del regalo scritti nella pagina di acquisto. Restituisce { dati } oppure { errore }.
export function leggiRegalo(input, adesso = Date.now()) {
  const r = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const da = pulisci(r.da, 60);
  if (da.length < 2) return { errore: 'Scrivi il tuo nome: compare nel biglietto del regalo.' };
  const a = pulisci(r.a, 60);
  const messaggio = pulisci(String(r.messaggio ?? '').replace(/\r\n?/g, '\n'), 400);
  const consegna = r.consegna === 'email' ? 'email' : r.consegna === 'mano' ? 'mano' : '';
  if (!consegna) return { errore: 'Scegli come consegnare il regalo.' };
  const dati = { da, a, messaggio, consegna };
  if (consegna === 'email') {
    const email = pulisci(r.email, 200).toLowerCase();
    if (!EMAIL.test(email)) return { errore: 'Scrivi l’indirizzo email di chi riceve il regalo.' };
    dati.email = email;
    if (r.giorno) {
      const giorno = String(r.giorno);
      const oggi = oggiRoma(adesso);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(giorno) || Number.isNaN(Date.parse(giorno + 'T00:00:00Z')))
        return { errore: 'La data di consegna non è valida.' };
      if (giorno < oggi) return { errore: 'La data di consegna è già passata.' };
      if (Date.parse(giorno + 'T00:00:00Z') - Date.parse(oggi + 'T00:00:00Z') > GIORNI_MAX * 86400000)
        return { errore: `La data di consegna può essere al massimo fra ${GIORNI_MAX} giorni.` };
      // oggi = subito; un giorno futuro = dalle 8 del mattino, ora italiana d'inverno
      if (giorno > oggi) dati.giorno = giorno;
    }
  }
  return { dati };
}

// Riga del riepilogo su come arriva il regalo (email di conferma, biglietto, dashboard).
export function fraseConsegna(d, lingua = 'it') {
  if (lingua === 'fr') {
    if (d.consegna !== 'email') return 'Donne au destinataire le code et le lien qui figurent sur cette carte.';
    return d.giorno ? `Envoi prévu à ${d.email} dans la matinée du ${dataLunga(d.giorno, lingua)}.` : `Envoi immédiat par e-mail à ${d.email}.`;
  }
  if (lingua === 'de') {
    if (d.consegna !== 'email') return 'Gib der beschenkten Person den Code und den Link dieser Karte.';
    return d.giorno ? `Versand an ${d.email} am Vormittag des ${dataLunga(d.giorno, lingua)}.` : `Sofortiger Versand per E-Mail an ${d.email}.`;
  }
  if (lingua === 'en') {
    if (d.consegna !== 'email') return 'Give the recipient the code and link printed on this card.';
    return d.giorno ? `Scheduled delivery to ${d.email} on the morning of ${dataLunga(d.giorno, lingua)}.` : `Immediate email delivery to ${d.email}.`;
  }
  if (lingua === 'es') {
    if (d.consegna !== 'email') return 'Entrega al destinatario el código y el enlace de esta tarjeta.';
    return d.giorno ? `Envío programado a ${d.email} la mañana del ${dataLunga(d.giorno, lingua)}.` : `Envío inmediato por correo a ${d.email}.`;
  }
  if (d.consegna !== 'email') return 'Lo consegni tu: nel biglietto trovi il codice e il link da dare a chi lo riceve.';
  return d.giorno
    ? `Il sito scrive a ${d.email} la mattina del ${dataLunga(d.giorno)}.`
    : `Il sito scrive subito a ${d.email}.`;
}

// ---------- archivio (Durable Object) ----------
export function creaTabelleRegali(sql) {
  sql.exec(`CREATE TABLE IF NOT EXISTS regali (
    codice TEXT PRIMARY KEY, ordine TEXT NOT NULL UNIQUE, da_email TEXT NOT NULL, creato TEXT NOT NULL,
    titolo TEXT NOT NULL, prodotti TEXT NOT NULL, abilitazioni TEXT NOT NULL, importo INTEGER NOT NULL,
    dati TEXT NOT NULL, stato TEXT NOT NULL DEFAULT 'attivo', invio_da INTEGER, inviato TEXT,
    invio_tentativi INTEGER NOT NULL DEFAULT 0, riscattato TEXT, riscattato_da TEXT);
    CREATE INDEX IF NOT EXISTS regali_invio ON regali(stato, inviato, invio_da);`);
}

const leggi = (r) => r && { ...r, prodotti: JSON.parse(r.prodotti), abilitazioni: JSON.parse(r.abilitazioni), dati: JSON.parse(r.dati) };

// Chiamata da /dig-pagato dentro la transazione del pagamento: un regalo per ordine, mai due.
export function creaRegalo(o, r, q, adesso) {
  const gia = o.riga('SELECT codice FROM regali WHERE ordine=?', r.id);
  if (gia) return gia.codice;
  let codice = nuovoCodice();
  while (o.riga('SELECT 1 AS x FROM regali WHERE codice=?', codice)) codice = nuovoCodice();
  const d = q.regalo;
  const invioDa = d.consegna === 'email' && d.giorno ? Date.parse(d.giorno + 'T07:00:00Z') : null;
  o.sql.exec(
    'INSERT INTO regali (codice,ordine,da_email,creato,titolo,prodotti,abilitazioni,importo,dati,invio_da) VALUES (?,?,?,?,?,?,?,?,?,?)',
    codice, r.id, r.email, adesso, q.titolo, JSON.stringify(q.prodotti), JSON.stringify(d.abilitazioni), r.in_centesimi,
    JSON.stringify({ da: d.da, a: d.a, messaggio: d.messaggio, consegna: d.consegna, email: d.email || '', giorno: d.giorno || '' }),
    invioDa,
  );
  return codice;
}

// Rimborso completo dell'ordine: il regalo non vale più e il materiale esce dall'account di chi lo aveva riscattato.
export function annullaRegaloDiOrdine(o, ordine) {
  const r = o.riga('SELECT codice,stato,riscattato_da FROM regali WHERE ordine=?', ordine);
  if (!r || r.stato === 'annullato') return false;
  if (r.riscattato_da) o.sql.exec('DELETE FROM abilitazioni WHERE email=? AND origine=?', r.riscattato_da, ORIGINE_REGALO + r.codice);
  o.sql.exec("UPDATE regali SET stato='annullato' WHERE codice=?", r.codice);
  o.copiaDati = null;
  return true;
}

export function archivioRegali(o, p, c) {
  switch (p) {
    case '/regalo-leggi':
      return { r: leggi(o.riga('SELECT * FROM regali WHERE codice=?', normalizzaCodiceRegalo(c.codice))) };
    case '/regalo-di-ordine':
      return { r: leggi(o.riga('SELECT * FROM regali WHERE ordine=?', String(c.ordine || ''))) };
    case '/regalo-riscatta':
      return o.state.storage.transactionSync(() => {
        const r = leggi(o.riga('SELECT * FROM regali WHERE codice=?', normalizzaCodiceRegalo(c.codice)));
        if (!r) return { errore: 'inesistente' };
        if (r.stato === 'annullato') return { errore: 'annullato' };
        if (r.stato === 'riscattato') return r.riscattato_da === c.email ? { ok: true, gia: true, r } : { errore: 'riscattato' };
        if (!o.riga('SELECT 1 AS x FROM utenti WHERE email=?', c.email)) return { errore: 'account' };
        const posseduti = o.materieDi(c.email);
        const nuove = r.abilitazioni.filter((k) => !posseduti.includes(k));
        if (!nuove.length) return { errore: 'posseduto', r };
        const adesso = new Date().toISOString();
        for (const k of nuove)
          o.sql.exec('INSERT OR IGNORE INTO abilitazioni(email,materia,origine,creato) VALUES (?,?,?,?)', c.email, k, ORIGINE_REGALO + r.codice, adesso);
        o.sql.exec("UPDATE regali SET stato='riscattato',riscattato=?,riscattato_da=? WHERE codice=?", adesso, c.email, r.codice);
        o.copiaDati = null;
        return { ok: true, r: leggi(o.riga('SELECT * FROM regali WHERE codice=?', r.codice)) };
      });
    case '/regalo-da-inviare': {
      const ora = Date.now();
      return {
        righe: o.righe(
          `SELECT * FROM regali WHERE stato='attivo' AND inviato IS NULL AND invio_tentativi<8
           AND json_extract(dati,'$.consegna')='email' AND (invio_da IS NULL OR invio_da<=?) ORDER BY creato LIMIT 6`, ora,
        ).map(leggi),
      };
    }
    case '/regalo-inviato': {
      const codice = normalizzaCodiceRegalo(c.codice);
      if (c.ok) o.sql.exec('UPDATE regali SET inviato=? WHERE codice=? AND inviato IS NULL', new Date().toISOString(), codice);
      else o.sql.exec('UPDATE regali SET invio_tentativi=invio_tentativi+1 WHERE codice=?', codice);
      return { ok: true };
    }
    case '/regalo-elenco':
      return { righe: o.righe('SELECT * FROM regali ORDER BY creato DESC LIMIT 500').map(leggi) };
    default:
      return null;
  }
}

// ---------- email a chi riceve il regalo ----------
export async function inviaEmailRegalo(env, aDO, r) {
  const d = r.dati;
  if (d.consegna !== 'email' || !d.email || r.inviato || r.stato !== 'attivo') return false;
  const messaggio = componiEmail({
    subject: `${d.da} ti ha fatto un regalo: ${r.titolo}`,
    categoria: 'Regalo',
    titolo: 'Hai ricevuto un regalo',
    righe: [
      `${d.a ? `Ciao ${d.a}, ` : ''}${d.da} ti ha regalato ${r.titolo} su ripetizionidianalisi.com, il sito di teoria ed esercizi svolti dell’Ing. Carmine Tornincasa.`,
      ...(d.messaggio ? [`Il suo messaggio: «${d.messaggio}»`] : []),
      'Per riceverlo apri il regalo, entra con il tuo account oppure creane uno gratuito, e conferma. Da quel momento il materiale resta nel tuo account.',
    ],
    scheda: { etichetta: 'Il tuo regalo', valore: r.titolo,
      nota: (r.prodotti.length > 3 ? r.prodotti.join(', ') + ' · ' : '') + 'Codice ' + mostraCodiceRegalo(r.codice) },
    pulsante: ['Apri il regalo', `${SITO_EMAIL}/regalo?c=${r.codice}`],
    motivo: `Ricevi questa email perché ${d.da} ha indicato il tuo indirizzo per consegnarti un regalo. Il sito non userà questo indirizzo per altre comunicazioni.`,
  });
  const esito = await inviaEmailResend(env, d.email, messaggio, 'regalo-' + r.codice, 'regalo');
  await aDO(env, '/regalo-inviato', { codice: r.codice, ok: esito.ok });
  return esito.ok;
}

// Regali da consegnare per email: subito dopo il pagamento e a ogni controllo orario (quelli con la data).
export async function inviaRegaliProgrammati(env, aDO) {
  const { righe } = await aDO(env, '/regalo-da-inviare', {});
  for (const r of righe || []) await inviaEmailRegalo(env, aDO, r).catch(() => console.log('regalo: invio rinviato'));
}

// ---------- pagine e API ----------
const risposta = (d, status = 200) => Response.json(d, { status, headers: { 'cache-control': 'private, no-store' } });
const ERRORI = {
  fr: {
    inesistente: 'Aucun cadeau ne correspond à ce code. Vérifie que tu l’as saisi en entier.',
    annullato: 'Ce cadeau a été annulé. Écris à Carmine pour en savoir plus.',
    riscattato: 'Ce cadeau a déjà été activé sur un autre compte.',
    posseduto: 'Tu as déjà accès à toutes les ressources de ce cadeau. Écris à Carmine pour l’échanger contre une autre matière.',
    account: 'Connecte-toi pour activer ton cadeau.',
    vietato: 'Requête non autorisée.',
  },
  de: {
    inesistente: 'Für diesen Code wurde kein Geschenk gefunden. Prüfe, ob du den vollständigen Code eingegeben hast.',
    annullato: 'Dieses Geschenk wurde storniert. Bei Fragen wende dich an Carmine.',
    riscattato: 'Dieses Geschenk wurde bereits mit einem anderen Konto eingelöst.',
    posseduto: 'Du hast bereits alle Materialien dieses Geschenks. Schreib Carmine, um es gegen ein anderes Fach einzutauschen.',
    account: 'Melde dich an, um dein Geschenk einzulösen.',
    vietato: 'Anfrage nicht erlaubt.',
  },
  en: {
    inesistente: 'We couldn’t find a gift for this code. Check that you entered the full code.',
    annullato: 'This gift has been cancelled. Contact Carmine for more information.',
    riscattato: 'This gift has already been redeemed by another account.',
    posseduto: 'You already have all the materials in this gift. Contact Carmine to exchange it for another subject.',
    account: 'Sign in to redeem your gift.',
    vietato: 'Request not allowed.',
  },
  es: {
    inesistente: 'No hay ningún regalo con este código. Comprueba que lo has escrito entero.',
    annullato: 'Se ha cancelado este regalo. Escribe a Carmine para más información.',
    riscattato: 'Ya se ha canjeado este regalo con otra cuenta.',
    posseduto: 'Ya tienes todo el material de este regalo. Escribe a Carmine para cambiarlo por otra asignatura.',
    account: 'Inicia sesión para canjear tu regalo.',
    vietato: 'Solicitud no permitida.',
  },
  it: {
    vietato: 'Richiesta non consentita.',
    inesistente: 'Questo codice non corrisponde a nessun regalo. Controlla di averlo scritto per intero.',
    annullato: 'Questo regalo è stato annullato. Per informazioni scrivi a Carmine dalla pagina Contatti.',
    riscattato: 'Questo regalo è già stato aperto con un altro account.',
    posseduto: 'Nel tuo account c’è già tutto il materiale di questo regalo. Scrivi a Carmine dalla pagina Contatti per cambiarlo con un’altra materia.',
    account: 'Accedi al tuo account per aprire il regalo.',
  },
};

// Cambiano soltanto i nomi mostrati. L’ordine, il messaggio del mittente e le abilitazioni restano invariati.
function descrizioneRegalo(r, lingua) {
  if (lingua === 'it') return { titolo: r.titolo, prodotti: r.prodotti };
  const en = lingua === 'en', de = lingua === 'de', fr = lingua === 'fr';
  // Le materie incluse nei video non sono prodotti acquistati separatamente.
  const video = r.abilitazioni.filter((k) => k.startsWith('video-'));
  const chiavi = video.length ? video : r.abilitazioni;
  const prodotti = r.prodotti.map((originale, i) => {
    const k = chiavi[i];
    if (!k) return originale;
    if (!video.length) return (fr ? MATERIE_FR[k]?.[0] : de ? MATERIE_DE[k]?.[0] : en ? MATERIE_EN[k]?.titolo : MATERIE_ES[k]?.[0]) || originale;
    const nome = (fr ? NOMI_VIDEO_FR : de ? NOMI_VIDEO_DE : en ? NOMI_VIDEO_EN : NOMI_VIDEO_ES)[k.slice(6)];
    return nome ? fr ? `Cours vidéo « ${nome} » (en italien)` : de ? `Videokurs ${nome} (auf Italienisch)` : en ? `${nome} video course (in Italian)` : `Videocurso de ${nome} (en italiano)` : originale;
  });
  const titolo = prodotti.length === 1 ? prodotti[0]
    : video.length ? fr ? 'Pack de cours vidéo (en italien)' : de ? 'Videokurspaket (auf Italienisch)' : en ? 'Video course bundle (in Italian)' : 'Paquete de videocursos (en italiano)'
    : prodotti.length > 3 ? `${prodotti.length} ${fr ? 'matières' : de ? 'Fächer' : en ? 'subjects' : 'asignaturas'}`
    : new Intl.ListFormat(lingua).format(prodotti);
  return { titolo: titolo || r.titolo, prodotti };
}

// Dove porta il regalo dopo l'apertura: la materia, il videocorso oppure l'account.
function destinazione(r, lingua) {
  const pref = lingua === 'it' ? '' : '/' + lingua;
  const video = r.abilitazioni.find((k) => k.startsWith('video-'));
  if (video) return pref + '/account#videocorsi';
  return pref + (r.abilitazioni.length === 1 ? '/' + r.abilitazioni[0] : '/account');
}

// h = { aDO, utenteCollegato, leggiCookie, leggiToken }
export async function gestisciRegali(req, env, p, h) {
  const url = new URL(req.url);
  if (p === '/admin/regali') return paginaAdmin(req, env, h);
  const richiesta = url.searchParams.get('l');
  const lingua = richiesta === 'fr' || richiesta === 'de' || richiesta === 'es' || richiesta === 'en' ? richiesta : 'it';
  const TESTI = ERRORI[lingua];
  if (p === '/api/regalo' && req.method === 'GET') {
    const codice = normalizzaCodiceRegalo(url.searchParams.get('c'));
    const { r } = codice ? await h.aDO(env, '/regalo-leggi', { codice }) : {};
    if (!r) return risposta({ errore: TESTI.inesistente, stato: 'inesistente' }, 404);
    const io = await h.utenteCollegato(env, req).catch(() => null);
    return risposta({
      codice: mostraCodiceRegalo(r.codice), stato: r.stato, ...descrizioneRegalo(r, lingua),
      da: r.dati.da, a: r.dati.a, messaggio: r.dati.messaggio,
      // chi ha pagato vede anche come arriva il regalo (pagina del biglietto)
      mio: io?.email === r.da_email ? { consegna: fraseConsegna(r.dati, lingua), inviato: Boolean(r.inviato) } : undefined,
      aperto: r.stato === 'riscattato' && io?.email === r.riscattato_da ? destinazione(r, lingua) : undefined,
    });
  }
  if (p === '/api/regalo/riscatta' && req.method === 'POST') {
    if (req.headers.get('origin') !== url.origin || req.headers.get('sec-fetch-site') === 'cross-site')
      return risposta({ errore: TESTI.vietato }, 403);
    const io = await h.utenteCollegato(env, req).catch(() => null);
    if (!io) return risposta({ errore: TESTI.account, accedi: true }, 401);
    const c = await req.json().catch(() => ({}));
    const esito = await h.aDO(env, '/regalo-riscatta', { codice: c?.codice, email: io.email });
    if (!esito.ok) return risposta({ errore: TESTI[esito.errore] || TESTI.inesistente, stato: esito.errore }, esito.errore === 'inesistente' ? 404 : 409);
    return risposta({ ok: true, titolo: descrizioneRegalo(esito.r, lingua).titolo, destinazione: destinazione(esito.r, lingua) });
  }
  return null;
}

// ---------- pagina /admin/regali ----------
const esc = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dataOra = (t) =>
  t ? new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(Date.parse(t)) : '';
const euro = (c) => (c / 100).toLocaleString('it-IT', { style: 'currency', currency: 'EUR' });

async function paginaAdmin(req, env, h) {
  const url = new URL(req.url);
  const ma = h.leggiCookie(req, 'admin');
  const sess = ma ? await h.leggiToken(env, ma) : null;
  if (!sess?.admin) return Response.redirect(`${url.origin}/admin`, 302);
  const { righe } = await h.aDO(env, '/regalo-elenco', {});
  const stato = (r) =>
    r.stato === 'riscattato' ? `<span class="et">Aperto</span><br><span class="piccolo">${esc(r.riscattato_da)}<br>${dataOra(r.riscattato)}</span>`
    : r.stato === 'annullato' ? '<span class="et spento">Annullato</span>' : '<span class="et attesa">Da aprire</span>';
  const consegna = (r) => {
    const d = r.dati;
    if (d.consegna !== 'email') return 'A mano';
    const quando = r.inviato ? 'inviata il ' + dataOra(r.inviato) : d.giorno ? 'parte il ' + esc(dataLunga(d.giorno)) : 'in partenza';
    return `Email a ${esc(d.email)}<br><span class="piccolo">${quando}</span>`;
  };
  const tab = righe.map((r) => `<tr><td>${dataOra(r.creato)}</td><td><b>${esc(r.titolo)}</b><br><span class="piccolo">${esc(r.prodotti.join(', '))}</span></td>
<td>${euro(r.importo)}</td><td>${esc(r.dati.da)}<br><span class="piccolo">${esc(r.da_email)}</span></td>
<td>${esc(r.dati.a || '—')}${r.dati.messaggio ? `<br><span class="piccolo">«${esc(r.dati.messaggio)}»</span>` : ''}</td>
<td>${consegna(r)}</td><td><span class="cod">${mostraCodiceRegalo(r.codice)}</span></td><td>${stato(r)}</td></tr>`).join('');
  const aperti = righe.filter((r) => r.stato === 'riscattato').length;
  const incasso = righe.filter((r) => r.stato !== 'annullato').reduce((a, r) => a + r.importo, 0);
  return new Response(
    `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Regali</title><style>
body{font-family:'Source Sans 3',system-ui,sans-serif;background:#faf8f2;color:#22302f;margin:0;padding:24px 16px;line-height:1.45}
main{max-width:1180px;margin:0 auto}h1{font-family:Georgia,serif;font-weight:600;margin:0 0 6px}a{color:#2f6f68}
table{border-collapse:collapse;width:100%;background:#fff;border:1px solid #ddd6c8;font-size:15px}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid #eee8dc;vertical-align:top}
th{background:#f1ede4;font-size:13px;text-transform:uppercase;letter-spacing:.05em;color:#5a6664}.piccolo{font-size:13px;color:#5a6664}.tab{overflow-x:auto}
.cod{font-family:ui-monospace,Menlo,monospace;letter-spacing:.04em;white-space:nowrap}
.numeri{display:flex;gap:12px;flex-wrap:wrap;margin:14px 0 18px}.numeri div{background:#fff;border:1px solid #ddd6c8;border-radius:12px;padding:10px 16px;min-width:130px}
.numeri b{display:block;font-size:22px}
.et{font-size:13px;font-weight:600;color:#2f6f68;background:#e4f1ec;border-radius:999px;padding:2px 10px}.et.spento{color:#7a6a55;background:#f1ece2}.et.attesa{color:#8a5a12;background:#fbeed6}
</style></head><body><main>
<p class="piccolo"><a href="/admin/sito">← Dashboard</a></p>
<h1>Regali</h1>
<p class="piccolo">I regali pagati dalla pagina <a href="/regala">/regala</a>. Chi riceve il regalo lo apre con il codice e il materiale entra nel suo account. Il rimborso completo dell’ordine (Vendite → Fatture e rimborsi Stripe) annulla il regalo.</p>
<div class="numeri"><div><b>${righe.length}</b>regali venduti</div><div><b>${aperti}</b>già aperti</div><div><b>${euro(incasso)}</b>incasso</div></div>
${righe.length
    ? `<div class="tab"><table><thead><tr><th>Pagato il</th><th>Regalo</th><th>Importo</th><th>Da</th><th>Per</th><th>Consegna</th><th>Codice</th><th>Stato</th></tr></thead><tbody>${tab}</tbody></table></div>`
    : '<p class="piccolo">Nessun regalo per ora.</p>'}
</main></body></html>`,
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } },
  );
}
