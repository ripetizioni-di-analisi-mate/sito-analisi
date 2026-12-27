// PDF dei post di Instagram.
//
// Collegamento con Instagram (12/12/2026, richiesta di Carmine: i commenti sotto i post erano calati perché il PDF
// si prendeva direttamente dal sito; «il sito deve sapere da solo se chi scarica mi segue e ha commentato»).
// Per scaricare il PDF di un post servono, oltre all'account del sito, due requisiti:
//   1. seguire la pagina Instagram;  2. aver commentato sotto quel post.
// Lo studente collega una volta sola il suo profilo: il sito gli mostra un codice (RDA-XXXXX), lui lo manda in DM
// alla pagina e il sito, trovato il messaggio, lega l'account al profilo. Da lì in poi a ogni download il sito
// controlla su Instagram il follow (ogni volta) e il commento (una volta per post, poi resta registrato).
// Il passaggio dal DM è necessario: Instagram dice se una persona segue la pagina solo dopo che quella persona ha
// scritto alla pagina, ed è anche la prova che il profilo è suo. Accesso a Instagram: worker/instagram.mjs.
//
// Interruttore PDF_POST_INSTAGRAM in wrangler.jsonc: "0" spento (tutti i PDF con il solo account, come dall'08/12),
// "gm" attivo solo per gli account GM (prova), "1" attivo per tutti. Con "1" scaricano senza requisiti gli account GM
// e chi aveva comprato «Tutti i PDF dei post». Se Instagram non è configurato vale sempre "0".
// Chi ha già il commento registrato non resta bloccato se Instagram non risponde.
// Dal 13/12/2026 (richiesta di Carmine: «chi ha comprato una materia deve poter scaricare tutti i PDF senza
// commentare, senza niente») chi ha almeno una materia o un videocorso nell'account scarica tutti i PDF senza
// collegare Instagram: la pagina riceve tutti = true e acquisto = true.
//
// Storia: 08/12 mattina limite di 5 post a scelta, 08/12 sera tutti gratis con l'account. La tabella post_scaricati
// resta con i dati di allora e non viene più scritta.
import { POST_PDF, POST_IN_ATTESA, CHIAVE_TUTTI_I_POST, copertinaPost } from '../src/data/post-instagram.ts';
import { materieProprie } from './demo.mjs';
import { instagramConfigurato, chiamaInstagram, nuovoCodiceCollegamento, scriviCodice, cercaCodiceNeiDm, seguePagina, haCommentato, elencoPost, postRecenti, PAGINA_INSTAGRAM } from './instagram.mjs';

const PER_SLUG = new Map(POST_PDF.map((p) => [p.slug, p]));
// Post in attesa (27/12/2026, richiesta di Carmine): PDF e copertina sono già nel sito, il post su Instagram non è
// ancora uscito. Restano nascosti finché il sito non trova fra gli ultimi post di Instagram quello che corrisponde
// (stesso inizio della caption, stesso numero di immagini, uscito dal giorno `dal` in poi): allora registra il suo
// codice nella tabella post_abbinati e il post vale come gli altri. Il controllo parte quando qualcuno apre la
// pagina o chiede il PDF, al massimo una volta ogni CONTROLLO_OGNI, e solo finché c'è un post in attesa.
const IN_ATTESA = new Map(POST_IN_ATTESA.filter((p) => !PER_SLUG.has(p.slug)).map((p) => [p.slug, p]));
const GIA_USATI = new Set(POST_PDF.map((p) => p.ig));
export const CONTROLLO_OGNI = 45 * 1000;
export const postEsiste = (slug) => PER_SLUG.has(slug) || IN_ATTESA.has(slug);
const piano = (x) => String(x ?? '').normalize('NFKC').toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
// Il post di Instagram che corrisponde a un post in attesa, fra quelli non ancora usati.
export function postCheCorrisponde(attesa, recenti, usati = new Set()) {
  const inizio = piano(attesa.caption), dal = Date.parse(attesa.dal + 'T00:00:00+01:00') || 0;
  if (!inizio) return null;
  return recenti.find((m) => !usati.has(m.shortcode) && !GIA_USATI.has(m.shortcode) && m.tipo === 'CAROUSEL_ALBUM'
    && (!m.quando || m.quando >= dal) && piano(m.caption).startsWith(inizio) && (m.slide === null || m.slide === attesa.slide)) || null;
}
// Controlli su Instagram ammessi in un giorno per account (collegamento e download insieme).
export const CONTROLLI_AL_GIORNO = 80;
const DURATA_CODICE = 24 * 3600 * 1000;
const DURATA_PASS = 3 * 60 * 1000;

export function creaTabellePdfPost(sql) {
  sql.exec(`CREATE TABLE IF NOT EXISTS post_scaricati (
    email TEXT NOT NULL, slug TEXT NOT NULL, creato TEXT NOT NULL, PRIMARY KEY (email, slug));`);
  // profilo Instagram collegato all'account del sito: un profilo vale per un solo account
  sql.exec(`CREATE TABLE IF NOT EXISTS ig_collegamenti (
    email TEXT PRIMARY KEY, igsid TEXT NOT NULL UNIQUE, username TEXT NOT NULL, creato TEXT NOT NULL);`);
  // codice da mandare in DM per collegare il profilo
  sql.exec(`CREATE TABLE IF NOT EXISTS ig_codici (
    email TEXT PRIMARY KEY, codice TEXT NOT NULL UNIQUE, creato INTEGER NOT NULL);`);
  // post per cui il commento dello studente è già stato trovato
  sql.exec(`CREATE TABLE IF NOT EXISTS post_sbloccati (
    email TEXT NOT NULL, slug TEXT NOT NULL, creato TEXT NOT NULL, PRIMARY KEY (email, slug));`);
  sql.exec(`CREATE TABLE IF NOT EXISTS ig_controlli (
    email TEXT NOT NULL, giorno TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (email, giorno));`);
  // codice breve del post → numero del post per le chiamate a Instagram
  sql.exec(`CREATE TABLE IF NOT EXISTS ig_media (shortcode TEXT PRIMARY KEY, media_id TEXT NOT NULL);`);
  // post in attesa abbinati al post uscito su Instagram, e ora dell'ultimo controllo (chiave 'controllo')
  sql.exec(`CREATE TABLE IF NOT EXISTS post_abbinati (
    slug TEXT PRIMARY KEY, shortcode TEXT NOT NULL UNIQUE, media_id TEXT NOT NULL, creato TEXT NOT NULL);`);
  sql.exec(`CREATE TABLE IF NOT EXISTS post_note (chiave TEXT PRIMARY KEY, valore TEXT NOT NULL);`);
}

const oggi = () => new Date().toISOString().slice(0, 10);

// ---------- archivio (Durable Object) ----------
export function archivioPdfPost(o, p, c) {
  switch (p) {
    case '/pdfpost-stato': { // { email } → { collegamento: { igsid, username } | null, sbloccati: [slug] }
      const collegamento = o.riga('SELECT igsid, username FROM ig_collegamenti WHERE email = ?', c.email);
      return { collegamento, sbloccati: o.righe('SELECT slug FROM post_sbloccati WHERE email = ? ORDER BY creato', c.email).map((r) => r.slug) };
    }
    case '/pdfpost-codice': { // { email, codice } → codice in corso (quello proposto diventa il nuovo se serve)
      const r = o.riga('SELECT codice, creato FROM ig_codici WHERE email = ?', c.email);
      if (r && Date.now() - r.creato < DURATA_CODICE) return r;
      const creato = Date.now();
      o.sql.exec('DELETE FROM ig_codici WHERE email = ? OR creato < ?', c.email, creato - 7 * DURATA_CODICE);
      if (o.riga('SELECT 1 AS x FROM ig_codici WHERE codice = ?', c.codice)) return { errore: 'doppio' };
      o.sql.exec('INSERT INTO ig_codici (email, codice, creato) VALUES (?, ?, ?)', c.email, c.codice, creato);
      return { codice: c.codice, creato };
    }
    case '/pdfpost-collega': { // { email, igsid, username }
      const altro = o.riga('SELECT email FROM ig_collegamenti WHERE igsid = ?', c.igsid);
      if (altro && altro.email !== c.email) return { errore: 'altro' };
      o.sql.exec(`INSERT INTO ig_collegamenti (email, igsid, username, creato) VALUES (?, ?, ?, ?)
                  ON CONFLICT(email) DO UPDATE SET igsid = excluded.igsid, username = excluded.username, creato = excluded.creato`,
        c.email, c.igsid, c.username, new Date().toISOString());
      o.sql.exec('DELETE FROM ig_codici WHERE email = ?', c.email);
      return { ok: true };
    }
    case '/pdfpost-scollega': // { email }: i commenti registrati erano del profilo di prima
      o.sql.exec('DELETE FROM ig_collegamenti WHERE email = ?', c.email);
      o.sql.exec('DELETE FROM post_sbloccati WHERE email = ?', c.email);
      return { ok: true };
    case '/pdfpost-nome': // { email, username }: il profilo ha cambiato nome
      o.sql.exec('UPDATE ig_collegamenti SET username = ? WHERE email = ?', c.username, c.email);
      return { ok: true };
    case '/pdfpost-sblocca': // { email, slug }: commento trovato
      if (!postEsiste(c.slug)) return { errore: 'post' };
      o.sql.exec('INSERT OR IGNORE INTO post_sbloccati (email, slug, creato) VALUES (?, ?, ?)', c.email, c.slug, new Date().toISOString());
      return { ok: true };
    case '/pdfpost-conta': { // { email } → { n }: un controllo in più oggi
      o.sql.exec(`INSERT INTO ig_controlli (email, giorno, n) VALUES (?, ?, 1)
                  ON CONFLICT(email, giorno) DO UPDATE SET n = n + 1`, c.email, oggi());
      o.sql.exec("DELETE FROM ig_controlli WHERE giorno < date('now', '-7 days')");
      return { n: o.riga('SELECT n FROM ig_controlli WHERE email = ? AND giorno = ?', c.email, oggi()).n };
    }
    case '/pdfpost-media': // { shortcode } → { media_id } o { media_id: null }
      return { media_id: o.riga('SELECT media_id FROM ig_media WHERE shortcode = ?', c.shortcode)?.media_id ?? null };
    case '/pdfpost-media-salva': // { righe: [[shortcode, media_id], …] }
      for (const [s, m] of c.righe || []) o.sql.exec('INSERT INTO ig_media (shortcode, media_id) VALUES (?, ?) ON CONFLICT(shortcode) DO UPDATE SET media_id = excluded.media_id', s, m);
      return { ok: true };
    case '/pdfpost-abbinati': // → { abbinati: [{ slug, shortcode, media_id, creato }] }
      return { abbinati: o.righe('SELECT slug, shortcode, media_id, creato FROM post_abbinati') };
    case '/pdfpost-controllo': { // { ora, ogni } → { via }: vero una volta ogni `ogni` millisecondi
      const ultimo = Number(o.riga("SELECT valore FROM post_note WHERE chiave = 'controllo'")?.valore || 0);
      if (c.ora - ultimo < c.ogni) return { via: false };
      o.sql.exec("INSERT INTO post_note (chiave, valore) VALUES ('controllo', ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore", String(c.ora));
      return { via: true };
    }
    case '/pdfpost-abbina': // { slug, shortcode, media_id }: il post in attesa è uscito su Instagram
      if (!IN_ATTESA.has(c.slug)) return { errore: 'post' };
      o.sql.exec('INSERT OR IGNORE INTO post_abbinati (slug, shortcode, media_id, creato) VALUES (?, ?, ?, ?)', c.slug, c.shortcode, c.media_id, new Date().toISOString());
      o.sql.exec('INSERT INTO ig_media (shortcode, media_id) VALUES (?, ?) ON CONFLICT(shortcode) DO UPDATE SET media_id = excluded.media_id', c.shortcode, c.media_id);
      return { ok: true };
    case '/pdfpost-numeri': // per la pagina di prova della dashboard
      return {
        collegati: o.riga('SELECT count(*) AS n FROM ig_collegamenti').n,
        sbloccati: o.riga('SELECT count(*) AS n FROM post_sbloccati').n,
      };
    default:
      return null;
  }
}

// ---------- Worker ----------
// h = { archivio(percorso, dati), firma(dati), leggi(token) }
const interruttore = (env) => (instagramConfigurato(env) ? String(env.PDF_POST_INSTAGRAM || '0') : '0');
// 'instagram' = servono follow e commento; 'libero' = basta l'account
export function modoPdfPost(env, io) {
  const m = interruttore(env);
  return m === '1' || (m === 'gm' && io?.gm) ? 'instagram' : 'libero';
}
// Almeno una materia o un videocorso nell'account (comprati, o attivati da Carmine dalla dashboard).
// Una materia aperta solo in demo (worker/demo.mjs) non è un acquisto.
export const haUnAcquisto = (io) => Boolean(materieProprie(io).some((m) => m !== CHIAVE_TUTTI_I_POST));
const senzaRequisiti = (env, io) =>
  modoPdfPost(env, io) === 'libero' || Boolean(io?.materie?.includes(CHIAVE_TUTTI_I_POST)) || haUnAcquisto(io) || Boolean(io?.gm && interruttore(env) === '1');

// I post in attesa già usciti su Instagram: Map slug → { shortcode, media_id }. Se ne manca qualcuno e l'ultimo
// controllo è abbastanza vecchio, guarda gli ultimi post di Instagram e registra quelli che corrispondono.
export async function abbinatiPost(env, h) {
  const mappa = new Map();
  if (!IN_ATTESA.size) return mappa;
  const s = await h.archivio('/pdfpost-abbinati', {});
  for (const a of s.abbinati || []) if (IN_ATTESA.has(a.slug)) mappa.set(a.slug, a);
  const mancanti = [...IN_ATTESA.values()].filter((p) => !mappa.has(p.slug));
  if (!mancanti.length || !instagramConfigurato(env)) return mappa;
  if (!(await h.archivio('/pdfpost-controllo', { ora: Date.now(), ogni: CONTROLLO_OGNI })).via) return mappa;
  try {
    const recenti = await postRecenti(env);
    const usati = new Set([...mappa.values()].map((a) => a.shortcode));
    for (const p of mancanti) {
      const m = postCheCorrisponde(p, recenti, usati);
      if (!m) continue;
      const r = await h.archivio('/pdfpost-abbina', { slug: p.slug, shortcode: m.shortcode, media_id: m.id });
      if (r.ok) { usati.add(m.shortcode); mappa.set(p.slug, { slug: p.slug, shortcode: m.shortcode, media_id: m.id }); console.log('pdf-post abbinato', p.slug, m.shortcode); }
    }
  } catch (e) { console.log('pdf-post abbinati', e.message); }
  return mappa;
}

// Stato per la pagina /post-instagram. `abbinati` (slug → codice del post) c'è solo se un post in attesa è uscito:
// la pagina lo usa per mostrare la sua riga.
export async function statoPdfPost(env, io, h) {
  const stato = await statoAccount(env, io, h);
  const abbinati = await abbinatiPost(env, h).catch(() => new Map());
  return abbinati.size ? { ...stato, abbinati: Object.fromEntries([...abbinati].map(([slug, a]) => [slug, a.shortcode])) } : stato;
}
async function statoAccount(env, io, h) {
  if (!io) return { collegato: false, modo: modoPdfPost(env, null) };
  if (senzaRequisiti(env, io)) {
    const modo = modoPdfPost(env, io);
    return { collegato: true, modo, tutti: true, ...(modo === 'instagram' && haUnAcquisto(io) ? { acquisto: true } : {}) };
  }
  const s = await h.archivio('/pdfpost-stato', { email: io.email });
  const stato = { collegato: true, modo: 'instagram', tutti: false, pagina: PAGINA_INSTAGRAM, sbloccati: s.sbloccati };
  if (s.collegamento) return { ...stato, instagram: s.collegamento.username };
  let c = await h.archivio('/pdfpost-codice', { email: io.email, codice: nuovoCodiceCollegamento() });
  if (c.errore) c = await h.archivio('/pdfpost-codice', { email: io.email, codice: nuovoCodiceCollegamento() });
  return { ...stato, instagram: null, codice: c.codice ? scriviCodice(c.codice) : null };
}

async function entroIlLimite(io, h) {
  return (await h.archivio('/pdfpost-conta', { email: io.email })).n <= CONTROLLI_AL_GIORNO;
}

// «Ho inviato il codice»: cerca il DM e collega il profilo. { ok, instagram } oppure { errore }.
export async function collegaInstagram(env, io, h) {
  if (senzaRequisiti(env, io)) return { errore: 'spento' };
  const s = await h.archivio('/pdfpost-stato', { email: io.email });
  if (s.collegamento) return { ok: true, instagram: s.collegamento.username };
  if (!(await entroIlLimite(io, h))) return { errore: 'troppi' };
  const c = await h.archivio('/pdfpost-codice', { email: io.email, codice: nuovoCodiceCollegamento() });
  if (!c.codice) return { errore: 'riprova' };
  let trovato;
  try { trovato = await cercaCodiceNeiDm(env, c.codice, c.creato); }
  catch (e) { console.log('pdf-post collega', e.message); return { errore: 'instagram' }; }
  if (!trovato) return { errore: 'non-trovato' };
  const r = await h.archivio('/pdfpost-collega', { email: io.email, igsid: trovato.igsid, username: trovato.username });
  if (r.errore) return { errore: r.errore };
  return { ok: true, instagram: trovato.username };
}

async function numeroDelPost(env, shortcode, h) {
  const { media_id } = await h.archivio('/pdfpost-media', { shortcode });
  if (media_id) return media_id;
  const righe = await elencoPost(env);
  if (righe.length) await h.archivio('/pdfpost-media-salva', { righe });
  return righe.find(([s]) => s === shortcode)?.[1] ?? null;
}

// I requisiti per scaricare il PDF di un post. { ok: true } oppure { ok: false, manca: [...] } con
// 'collegamento', 'segui', 'commento'; oppure { ok: false, errore: 'instagram' | 'troppi' | 'post' }.
export async function verificaPost(env, io, slug, h) {
  let post = PER_SLUG.get(slug);
  if (!post) {
    // post in attesa: vale solo dopo che è uscito su Instagram
    const attesa = IN_ATTESA.get(slug);
    if (!attesa) return { ok: false, errore: 'post' };
    const abbinato = (await abbinatiPost(env, h).catch(() => new Map())).get(slug);
    if (!abbinato) return { ok: false, errore: 'attesa' };
    post = { ...attesa, ig: abbinato.shortcode };
  }
  if (senzaRequisiti(env, io)) return { ok: true };
  const s = await h.archivio('/pdfpost-stato', { email: io.email });
  if (!s.collegamento) return { ok: false, manca: ['collegamento'] };
  const { igsid, username } = s.collegamento;
  const registrato = s.sbloccati.includes(slug);
  if (!(await entroIlLimite(io, h))) return { ok: false, errore: 'troppi' };
  let segue, commento = registrato;
  try {
    const profilo = await seguePagina(env, igsid);
    segue = profilo.segue;
    if (profilo.username && profilo.username !== username) await h.archivio('/pdfpost-nome', { email: io.email, username: profilo.username });
    if (!commento) {
      const numero = await numeroDelPost(env, post.ig, h);
      if (!numero) return { ok: false, errore: 'instagram' };
      commento = await haCommentato(env, numero, igsid, profilo.username || username);
      if (commento) await h.archivio('/pdfpost-sblocca', { email: io.email, slug });
    }
  } catch (e) {
    console.log('pdf-post verifica', e.message);
    // Instagram non risponde: chi aveva già il commento registrato scarica lo stesso
    return registrato ? { ok: true } : { ok: false, errore: 'instagram' };
  }
  const manca = [...(segue ? [] : ['segui']), ...(commento ? [] : ['commento'])];
  return manca.length ? { ok: false, manca } : { ok: true };
}

// Lasciapassare di pochi minuti: la pagina controlla i requisiti e poi apre il PDF senza un secondo controllo.
export const lasciapassare = (io, slug, h) => h.firma({ scopo: 'pdf-post', email: io.email, slug, fino: Date.now() + DURATA_PASS });
export async function lasciapassareValido(io, slug, token, h) {
  if (!token) return false;
  const d = await Promise.resolve(h.leggi(token)).catch(() => null);
  return Boolean(d && d.scopo === 'pdf-post' && d.email === io.email && d.slug === slug && d.fino > Date.now());
}

// I post in attesa in ordine di uscita (giorno, poi ora), con lo stato: «in coda», «uscito» oppure «manca» se l'ora è
// passata da un quarto d'ora e il sito non ha ancora trovato il post su Instagram. `adesso` = «AAAA-MM-GGTHH:MM» italiano.
const oraItaliana = (t) => new Date(t).toLocaleString('sv-SE', { timeZone: 'Europe/Rome' }).slice(0, 16).replace(' ', 'T');
export function codaPost(usciti = new Map(), quando = Date.now(), righe = [...IN_ATTESA.values()]) {
  const limite = oraItaliana(quando - 15 * 60000);
  return righe.map((p) => {
    const uscita = `${p.data}T${p.ora || '23:59'}`;
    return { ...p, uscita, shortcode: usciti.get(p.slug)?.shortcode || null, stato: usciti.has(p.slug) ? 'uscito' : uscita < limite ? 'manca' : 'in coda' };
  }).sort((a, b) => a.uscita.localeCompare(b.uscita));
}

// /admin/instagram: i post in attesa con giorno e ora di uscita e, in fondo, il collegamento con Instagram.
// Si vede anche dentro la dashboard, voce «Post in attesa» (27/12/2026, richiesta di Carmine).
export async function provaInstagram(env, h, quando = Date.now()) {
  const pulito = (x) => String(x ?? '').replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]);
  let esito = 'Non configurato: manca la chiave (COMPOSIO_API_KEY) nelle impostazioni di Cloudflare';
  if (instagramConfigurato(env)) {
    try {
      const io = await chiamaInstagram(env, '/me', { fields: 'username' });
      esito = `Funziona, profilo @${String(io.username || '').replace(/[^\w.]/g, '')}`;
    } catch (e) { esito = `La chiave c’è ma Instagram non risponde: ${pulito(e.message)}`; }
  }
  const n = await h.archivio('/pdfpost-numeri', {});
  const coda = codaPost(await abbinatiPost(env, h).catch(() => new Map()), quando);
  const oggi = oraItaliana(quando).slice(0, 10), domani = oraItaliana(quando + 864e5).slice(0, 10);
  const giorno = (g) => {
    const t = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(g + 'T12:00:00Z'));
    return g === oggi ? `Oggi, ${t}` : g === domani ? `Domani, ${t}` : t[0].toUpperCase() + t.slice(1);
  };
  const testo = { 'in coda': 'In attesa', uscito: 'Uscito', manca: 'Non ancora trovato su Instagram' };
  const riga = (p) => `<li><img src="${pulito(copertinaPost(p.slug))}" alt="" width="64" height="80" loading="lazy">
<div><p class="quando">${giorno(p.data)}${p.ora ? ` · <b>${pulito(p.ora)}</b>` : ' · ora non indicata'}</p><h3>${pulito(p.titolo)}</h3>
<p class="nota">${pulito(p.categoria)} · carosello di ${p.slide} slide · PDF di ${p.pagine} pagine</p>
<p><span class="et ${p.stato.replace(' ', '-')}">${testo[p.stato]}</span>${p.shortcode ? ` <a href="https://www.instagram.com/p/${pulito(p.shortcode)}/" target="_blank" rel="noopener">Apri il post</a>` : ''}</p></div></li>`;
  const parte = (titolo, righe) => righe.length ? `<h2>${titolo}</h2><ul>${righe.map(riga).join('')}</ul>` : '';
  const attesa = coda.filter((p) => p.stato !== 'uscito'), usciti = coda.filter((p) => p.stato === 'uscito').reverse();
  const stato = { 0: 'Spento (i PDF si scaricano con il solo account)', gm: 'Attivo solo per gli account GM (prova)', 1: 'Attivo per tutti' }[interruttore(env)] || interruttore(env);
  return new Response(`<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Post in attesa</title><style>
:root{--ink:#1f2b2a;--nota:#5d6967;--riga:#e6e1d6;--fondo:#f4f2ec;--card:#fff;--acc:#2f6f68;--et:#e3efec;--ok:#2e7d4f;--no:#a3341f;--not:#fbe9e4;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--ink:#e6ebe8;--nota:#a3aeab;--riga:#2b3533;--fondo:#111615;--card:#192120;--acc:#6fb8ad;--et:#1e3532;--ok:#6cc28f;--no:#e3826f;--not:#3a241f;color-scheme:dark}}
*{box-sizing:border-box}body{font:15px/1.5 'Source Sans 3',system-ui,sans-serif;color:var(--ink);background:var(--fondo);margin:0;padding:24px 16px}main{max-width:820px;margin:0 auto}
.dentro .solo-fuori{display:none}.dentro body{background:transparent;padding:0 0 4px;display:flow-root}.dentro main{margin:0}.dentro h2:first-of-type{margin-top:0}
a{color:var(--acc)}h1{font:600 1.55rem/1.2 Georgia,serif;margin:.4rem 0 1rem}h2{font-size:1rem;margin:1.6rem 0 .6rem}h3{font-size:1.02rem;line-height:1.3;margin:0}p{margin:0}
ul{list-style:none;margin:0;padding:0;display:grid;gap:.7rem}li{display:flex;gap:.9rem;background:var(--card);border:1px solid var(--riga);border-radius:14px;padding:.8rem}li>div{display:grid;gap:.25rem;align-content:start;min-width:0}
img{border-radius:8px;border:1px solid var(--riga);object-fit:cover;flex:none}.quando{color:var(--acc);font-weight:600}.nota,.vuoto{color:var(--nota);font-size:.88rem}
.et{display:inline-block;font-size:.82rem;font-weight:600;border-radius:999px;padding:.1rem .65rem;background:var(--et);color:var(--acc);margin-right:.4rem}.et.uscito{color:var(--ok)}.et.manca{background:var(--not);color:var(--no)}
details{margin-top:1.6rem}summary{cursor:pointer;color:var(--nota);font-weight:600}dl{display:grid;grid-template-columns:auto 1fr;gap:.3rem 1rem;margin:.6rem 0 0}dt{color:var(--nota)}dd{margin:0}
</style><script>if(self!==top)document.documentElement.classList.add('dentro')</script></head><body><main>
<p class="solo-fuori"><a href="/admin/sito#post">← Dashboard</a></p><h1 class="solo-fuori">Post in attesa</h1>
${parte('Prossime uscite', attesa) || '<h2>Prossime uscite</h2><p class="vuoto">Nessun post in attesa.</p>'}${parte('Appena usciti', usciti)}
<details${instagramConfigurato(env) && esito.startsWith('Funziona') ? '' : ' open'}><summary>Collegamento con Instagram</summary><dl><dt>Accesso</dt><dd>${esito}</dd><dt>PDF dei post</dt><dd>${stato}</dd><dt>Profili collegati</dt><dd>${n.collegati}</dd><dt>Commenti registrati</dt><dd>${n.sbloccati}</dd></dl></details>
</main></body></html>`, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}
