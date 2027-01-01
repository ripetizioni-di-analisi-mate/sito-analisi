// Recensioni private degli studenti (richiesta di Carmine del 01/01/2027): ogni tanto il sito chiede «Come ti trovi sul sito?».
// Da 1 a 5 stelle, un commento, tutti e due oppure niente. Non si pubblicano: si leggono in Dashboard → Recensioni.
// La prima volta è una finestra al centro, le volte dopo un cartoncino in basso (scelta di Carmine fra tre versioni).
// Quando chiederla lo decide `invitoDa`, qui; la parte che si vede è in src/scripts/recensione/.
import { inviaEmailResend } from './email.mjs';
import { componiRisposta } from './saluto-iscritti.mjs';

const ORA = 3600000, GIORNO = 24 * ORA;
export const REGOLE = {
  giorniDiStudio: 3, // in quanti giorni diversi deve aver studiato chi riceve la prima richiesta
  riprova: 14 * GIORNO, // dopo una richiesta rimasta senza risposta
  dopoRisposta: 60 * GIORNO,
  ricontrolla: 6 * ORA, // chi non ha ancora studiato abbastanza
};
const MAX_TESTO = 2000, MAX_RISPOSTA = 6000, MAX_AL_GIORNO = 3, PAGINA = 50;

// invito = { mostrate, ultimo, risposta } di quello studente (o null).
// → { modo: 'finestra' | 'cartoncino' | null, dopo: istante prima del quale il browser non chiede di nuovo }
export function invitoDa({ giorni, invito, ora }) {
  const attesa = Math.max(invito?.risposta ? invito.risposta + REGOLE.dopoRisposta : 0, invito?.ultimo ? invito.ultimo + REGOLE.riprova : 0);
  if (attesa > ora) return { modo: null, dopo: attesa };
  if (giorni < REGOLE.giorniDiStudio) return { modo: null, dopo: ora + REGOLE.ricontrolla };
  return { modo: invito?.mostrate ? 'cartoncino' : 'finestra', dopo: ora + REGOLE.riprova };
}

const pulisci = (x, n) => (typeof x === 'string' ? x.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n) : '');

// ---------- archivio (Durable Object) ----------
export function creaTabelleRecensioni(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS recensioni (
      id INTEGER PRIMARY KEY AUTOINCREMENT, quando INTEGER NOT NULL, email TEXT NOT NULL, voto INTEGER, testo TEXT,
      pagina TEXT, letta INTEGER, risposta TEXT, risposta_il INTEGER, invio INTEGER
    );
    CREATE INDEX IF NOT EXISTS recensioni_nuove ON recensioni(id) WHERE letta IS NULL;
    CREATE TABLE IF NOT EXISTS recensioni_inviti (email TEXT PRIMARY KEY, mostrate INTEGER DEFAULT 0, ultimo INTEGER, chiuse INTEGER DEFAULT 0, risposta INTEGER);
  `);
}

const nuove = (o) => o.riga('SELECT COUNT(*) AS n FROM recensioni WHERE letta IS NULL')?.n || 0;
const FILTRI = { tutte: '1', nuove: 'r.letta IS NULL', testo: "r.testo <> ''", basse: 'r.voto <= 3' };

function elenco(o, c) {
  const filtro = FILTRI[c.filtro] || '1', voto = [1, 2, 3, 4, 5].includes(c.voto) ? c.voto : 0, da = Math.max(0, Math.trunc(Number(c.da)) || 0);
  const righe = o.righe(`SELECT r.id, r.quando, r.email, r.voto, r.testo, r.pagina, r.letta, r.risposta, r.risposta_il, u.nome
    FROM recensioni r LEFT JOIN utenti u ON u.email = r.email WHERE ${filtro}${voto ? ' AND r.voto = ' + voto : ''} ORDER BY r.id DESC LIMIT ${PAGINA + 1} OFFSET ${da}`);
  const visibili = righe.slice(0, PAGINA).map((r) => ({ ...r, materie: o.righe('SELECT materia FROM abilitazioni WHERE email = ? LIMIT 40', r.email).map((x) => x.materia) }));
  const tot = o.riga("SELECT COUNT(*) AS n, AVG(voto) AS media, COUNT(voto) AS voti, COALESCE(SUM(testo <> ''), 0) AS testi FROM recensioni");
  const inviti = o.riga('SELECT COALESCE(SUM(mostrate), 0) AS mostrate, COALESCE(SUM(chiuse), 0) AS chiuse FROM recensioni_inviti');
  const per = Object.fromEntries(o.righe('SELECT voto, COUNT(*) AS n FROM recensioni WHERE voto IS NOT NULL GROUP BY voto').map((x) => [x.voto, x.n]));
  return { righe: visibili, altre: righe.length > PAGINA, ...tot, ...inviti, per, nuove: nuove(o) };
}

export function archivioRecensioni(o, p, c) {
  const ora = Date.now();
  switch (p) {
    case '/rec-chiedi': { // { email }: decide e registra insieme, così due schede aperte non mostrano due richieste
      const invito = o.riga('SELECT mostrate, ultimo, risposta FROM recensioni_inviti WHERE email = ?', c.email);
      const giorni = o.riga('SELECT COUNT(*) AS n FROM studio WHERE email = ? AND minuti > 0', c.email)?.n || 0;
      const r = invitoDa({ giorni, invito, ora });
      if (r.modo) {
        o.sql.exec(`INSERT INTO recensioni_inviti (email, mostrate, ultimo) VALUES (?, 1, ?)
          ON CONFLICT(email) DO UPDATE SET mostrate = mostrate + 1, ultimo = excluded.ultimo`, c.email, ora);
      }
      return r;
    }
    case '/rec-chiusa':
      o.sql.exec('UPDATE recensioni_inviti SET chiuse = chiuse + 1 WHERE email = ? AND chiuse < mostrate', c.email);
      return { ok: true };
    case '/rec-salva': {
      const oggi = o.riga('SELECT COUNT(*) AS n FROM recensioni WHERE email = ? AND quando > ?', c.email, ora - GIORNO)?.n || 0;
      if (oggi >= MAX_AL_GIORNO) return { errore: 'limite' };
      o.sql.exec('INSERT INTO recensioni (quando, email, voto, testo, pagina) VALUES (?, ?, ?, ?, ?)', ora, c.email, c.voto, c.testo, c.pagina);
      o.sql.exec('INSERT INTO recensioni_inviti (email, risposta) VALUES (?, ?) ON CONFLICT(email) DO UPDATE SET risposta = excluded.risposta', c.email, ora);
      return { ok: true, dopo: ora + REGOLE.dopoRisposta };
    }
    case '/rec-elenco':
      return elenco(o, c);
    case '/rec-conta':
      return { nuove: nuove(o) };
    case '/rec-letta':
      o.sql.exec('UPDATE recensioni SET letta = ? WHERE id = ?', c.letta ? ora : null, Number(c.id));
      return { ok: true, nuove: nuove(o) };
    case '/rec-elimina':
      o.sql.exec('DELETE FROM recensioni WHERE id = ?', Number(c.id));
      return { ok: true, nuove: nuove(o) };
    case '/rec-invio-prendi': { // una risposta sola per recensione; chi preme due volte non manda due email
      const r = o.riga('SELECT id, email, risposta_il, invio FROM recensioni WHERE id = ?', Number(c.id));
      if (!r) return { errore: 'Recensione non trovata.' };
      if (r.risposta_il) return { errore: 'A questa recensione hai già risposto.' };
      if (r.invio && ora - r.invio < 60000) return { errore: 'La risposta sta già partendo.' };
      o.sql.exec('UPDATE recensioni SET invio = ? WHERE id = ?', ora, r.id);
      return { id: r.id, email: r.email };
    }
    case '/rec-invio-esito':
      o.sql.exec('UPDATE recensioni SET invio = NULL WHERE id = ?', Number(c.id));
      if (c.testo) o.sql.exec('UPDATE recensioni SET risposta = ?, risposta_il = ?, letta = COALESCE(letta, ?) WHERE id = ?', c.testo, ora, ora, Number(c.id));
      return { ok: true, nuove: nuove(o) };
  }
  return null;
}

// ---------- studente (/api/recensione) e dashboard (/admin/recensioni) ----------
// h = { aDO, leggiCookie, leggiToken, utenteCollegato }
const json = (dati, stato = 200) => Response.json(dati, { status: stato, headers: { 'cache-control': 'private, no-store' } });

export async function gestisciRecensioni(req, env, p, h) {
  const url = new URL(req.url), dashboard = p === '/admin/recensioni';
  if (!dashboard && p !== '/api/recensione') return null;
  if (req.method !== 'POST') return dashboard ? Response.redirect(url.origin + '/admin/sito#recensioni', 302) : json({ errore: 'Metodo non consentito.' }, 405);
  if (req.headers.get('origin') !== url.origin) return json({ errore: 'Origine non valida.' }, 403);
  const corpo = await req.json().catch(() => null), c = corpo && typeof corpo === 'object' ? corpo : {};
  return dashboard ? daDashboard(req, env, h, c, url.searchParams.get('azione')) : daStudente(req, env, h, c);
}

async function daStudente(req, env, h, c) {
  const io = await h.utenteCollegato(env, req).catch(() => null);
  if (!io?.email) return json({ errore: 'accedi' }, 401);
  const email = io.email;
  if (c.azione === 'chiedi') return json(await h.aDO(env, '/rec-chiedi', { email }));
  if (c.azione === 'chiusa') return json(await h.aDO(env, '/rec-chiusa', { email }));
  if (c.azione !== 'invia') return json({ errore: 'Azione non valida.' }, 400);
  const voto = [1, 2, 3, 4, 5].includes(c.voto) ? c.voto : null, testo = pulisci(c.testo, MAX_TESTO), pagina = pulisci(c.pagina, 300);
  if (!voto && !testo) return json({ errore: 'vuota' }, 400);
  const r = await h.aDO(env, '/rec-salva', { email, voto, testo, pagina: pagina.startsWith('/') ? pagina : '' });
  return json(r, r.errore ? 429 : 200);
}

async function daDashboard(req, env, h, c, azione) {
  const cookie = h.leggiCookie(req, 'admin');
  const sessione = cookie ? await h.leggiToken(env, cookie) : null;
  if (!sessione?.admin) return json({ errore: 'La sessione è scaduta: accedi di nuovo alla dashboard.' }, 401);
  if (azione === 'elenco') return json(await h.aDO(env, '/rec-elenco', { filtro: String(c.filtro || ''), voto: Number(c.voto), da: c.da }));
  if (azione === 'conta') return json(await h.aDO(env, '/rec-conta', {}));
  if (azione === 'letta') return json(await h.aDO(env, '/rec-letta', { id: c.id, letta: Boolean(c.letta) }));
  if (azione === 'elimina') return json(await h.aDO(env, '/rec-elimina', { id: c.id }));
  if (azione === 'rispondi') return json(await rispondi(env, h.aDO, c));
  return json({ errore: 'Azione non valida.' }, 404);
}

// Parte solo il testo confermato da Carmine, dal suo indirizzo: se lo studente risponde, la mail arriva in «Email e risposte».
async function rispondi(env, aDO, c) {
  const testo = pulisci(c.testo, MAX_RISPOSTA);
  if (!testo) return { errore: 'La risposta è vuota.' };
  const r = await aDO(env, '/rec-invio-prendi', { id: c.id });
  if (r.errore) return r;
  const impronta = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(testo)))].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
  const invio = await inviaEmailResend(env, r.email, { ...componiRisposta({}, testo), subject: 'La tua recensione' }, `recensione/${r.id}/${impronta}`, 'risposta');
  const esito = await aDO(env, '/rec-invio-esito', { id: r.id, testo: invio.ok ? testo : '' });
  return invio.ok ? { ok: true, nuove: esito.nuove } : { errore: 'La risposta non è partita. Il testo è ancora qui: riprova fra poco.' };
}
