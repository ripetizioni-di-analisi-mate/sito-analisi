// Collegamento del sito con Metricool, dove sono in coda i caroselli di Instagram (28/12/2026, richiesta di Carmine:
// «nella dashboard deve essere possibile scegliere o modificare la data di pubblicazione»).
//
// Si usa il server MCP ufficiale di Metricool (https://ai.metricool.com/mcp), che vale con ogni piano; l'API REST
// chiede il piano Advanced. L'accesso è OAuth con PKCE: Carmine preme una volta «Collega Metricool» nella dashboard e
// dà il permesso sul sito di Metricool. Nessuna chiave da copiare: il sito si registra da solo (registrazione dinamica)
// e tiene i codici di accesso nell'archivio, tabella post_note, chiave 'metricool'.
//
// h = { archivio(percorso, dati) }. Nelle prove env.METRICOOL_PROVA(indirizzo, opzioni) prende il posto di fetch.

const MCP = 'https://ai.metricool.com/mcp';
const OAUTH = 'https://app.metricool.com/oauth';
const PERMESSI = 'mcp:read mcp:write';
export const MARCHIO = '7478911'; // il profilo di Carmine su Metricool
export const FUSO = 'Europe/Rome';
const DURATA_RICHIESTA = 15 * 60 * 1000;

const chiedi = (env, indirizzo, opzioni) =>
  (env.METRICOOL_PROVA || fetch)(indirizzo, { signal: AbortSignal.timeout(25000), ...opzioni });
const leggi = async (h) => (await h.archivio('/pdfpost-metricool', {})).dati || {};
const salva = (h, dati) => h.archivio('/pdfpost-metricool-salva', { dati });
const base64url = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const casuale = (n = 32) => base64url(crypto.getRandomValues(new Uint8Array(n)));

export class ErroreMetricool extends Error {
  constructor(testo, scollegato = false) { super(testo); this.scollegato = scollegato; }
}

// ---------- accesso ----------
export const metricoolCollegato = async (h) => Boolean((await leggi(h)).accesso);

// Primo passo: indirizzo di Metricool dove Carmine dà il permesso.
export async function indirizzoCollegamento(env, h, ritorno) {
  const dati = await leggi(h);
  let cliente = dati.cliente;
  if (!cliente || cliente.ritorno !== ritorno) {
    const r = await chiedi(env, `${OAUTH}/register`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        client_name: 'Dashboard ripetizionidianalisi.com', redirect_uris: [ritorno], scope: PERMESSI,
        grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], token_endpoint_auth_method: 'none',
      }),
    });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j?.client_id) throw new ErroreMetricool(`Metricool non ha accettato la richiesta di collegamento (${r.status}).`);
    cliente = { id: j.client_id, segreto: j.client_secret || null, ritorno };
  }
  const verifica = casuale(48), stato = casuale(24);
  const impronta = base64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifica)));
  await salva(h, { ...dati, cliente, richiesta: { stato, verifica, scade: Date.now() + DURATA_RICHIESTA } });
  const u = new URL(`${OAUTH}/authorize`);
  for (const [k, v] of Object.entries({
    response_type: 'code', client_id: cliente.id, redirect_uri: ritorno, scope: PERMESSI, state: stato,
    code_challenge: impronta, code_challenge_method: 'S256', resource: MCP,
  })) u.searchParams.set(k, v);
  return u.href;
}

async function prendiAccesso(env, cliente, campi) {
  const corpo = new URLSearchParams({ client_id: cliente.id, resource: MCP, ...campi });
  if (cliente.segreto) corpo.set('client_secret', cliente.segreto);
  const r = await chiedi(env, `${OAUTH}/token`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: corpo.toString() });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j?.access_token) {
    throw new ErroreMetricool(`Metricool non ha dato l’accesso (${r.status}${j?.error ? ', ' + String(j.error).slice(0, 60) : ''}).`, r.status === 400 || r.status === 401);
  }
  return { token: j.access_token, rinnovo: j.refresh_token || campi.refresh_token || null, scade: Date.now() + (Number(j.expires_in) || 3600) * 1000 };
}

// Secondo passo: Metricool rimanda al sito con un codice da scambiare.
export async function completaCollegamento(env, h, { codice, stato }) {
  const dati = await leggi(h), r = dati.richiesta;
  if (!r || !stato || r.stato !== stato || r.scade < Date.now()) throw new ErroreMetricool('La richiesta di collegamento è scaduta: premi di nuovo «Collega Metricool».');
  const accesso = await prendiAccesso(env, dati.cliente, { grant_type: 'authorization_code', code: codice, redirect_uri: dati.cliente.ritorno, code_verifier: r.verifica });
  await salva(h, { cliente: dati.cliente, accesso });
}

async function tokenValido(env, h, forza = null) {
  const dati = await leggi(h), a = dati.accesso;
  if (!a) throw new ErroreMetricool('Metricool non è collegato.', true);
  // `forza` è il token appena rifiutato: se nel frattempo ne è stato salvato un altro si usa quello
  if (a.token !== forza && a.scade > Date.now() + 60000) return a.token;
  if (!a.rinnovo) throw new ErroreMetricool('Il collegamento con Metricool è scaduto.', true);
  try {
    const nuovo = await prendiAccesso(env, dati.cliente, { grant_type: 'refresh_token', refresh_token: a.rinnovo });
    await salva(h, { ...dati, accesso: nuovo });
    return nuovo.token;
  } catch (e) {
    const ora = (await leggi(h)).accesso; // un'altra pagina aperta può averlo rinnovato un attimo prima
    if (ora && ora.token !== a.token) return ora.token;
    if (e.scollegato) throw new ErroreMetricool('Il collegamento con Metricool è scaduto.', true);
    throw e;
  }
}

// ---------- chiamate ----------
// La risposta arriva come JSON oppure come flusso di eventi: si legge fino al messaggio con l'id cercato.
async function messaggio(r, id) {
  if (!(r.headers.get('content-type') || '').includes('text/event-stream')) return r.json().catch(() => null);
  const lettore = r.body.getReader(), testo = new TextDecoder();
  let resto = '';
  for (;;) {
    const { done, value } = await lettore.read();
    resto += done ? '\n\n' : testo.decode(value, { stream: true }).replace(/\r\n?/g, '\n');
    let fine;
    while ((fine = resto.indexOf('\n\n')) >= 0) {
      const dati = resto.slice(0, fine).split('\n').filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trimStart()).join('\n');
      resto = resto.slice(fine + 2);
      let j = null;
      try { j = dati ? JSON.parse(dati) : null; } catch { /* evento non JSON */ }
      if (j && j.id === id) { lettore.cancel().catch(() => {}); return j; }
    }
    if (done) return null;
  }
}

// Apre una sessione e restituisce chiama(strumento, argomenti).
export async function apriMetricool(env, h) {
  let token = await tokenValido(env, h), sessione = null, versione = '2025-06-18', n = 0;
  const manda = async (corpo, ripeti = true) => {
    const r = await chiedi(env, MCP, {
      method: 'POST', body: JSON.stringify({ jsonrpc: '2.0', ...corpo }),
      headers: {
        authorization: `Bearer ${token}`, 'content-type': 'application/json', accept: 'application/json, text/event-stream',
        'mcp-protocol-version': versione, ...(sessione ? { 'mcp-session-id': sessione } : {}),
      },
    });
    if (r.status === 401 && ripeti) { token = await tokenValido(env, h, token); return manda(corpo, false); }
    if (r.status === 401 || r.status === 403) throw new ErroreMetricool('Metricool non riconosce più il collegamento.', true);
    if (!r.ok) throw new ErroreMetricool(`Metricool non risponde (${r.status}).`);
    if (r.headers.get('mcp-session-id')) sessione = r.headers.get('mcp-session-id');
    if (corpo.id === undefined) { r.body?.cancel().catch(() => {}); return null; }
    const m = await messaggio(r, corpo.id);
    if (!m) throw new ErroreMetricool('Metricool ha dato una risposta vuota.');
    if (m.error) throw new ErroreMetricool(`Metricool: ${String(m.error.message || 'errore').slice(0, 200)}`);
    return m.result;
  };
  const inizio = await manda({ id: ++n, method: 'initialize', params: { protocolVersion: versione, capabilities: {}, clientInfo: { name: 'ripetizionidianalisi.com', version: '1.0' } } });
  if (inizio?.protocolVersion) versione = inizio.protocolVersion;
  await manda({ method: 'notifications/initialized' });
  return async (nome, argomenti) => {
    const r = await manda({ id: ++n, method: 'tools/call', params: { name: nome, arguments: argomenti } });
    const testo = (r?.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('\n');
    if (r?.isError) throw new ErroreMetricool(`Metricool: ${testo.slice(0, 200) || 'operazione rifiutata'}`);
    try { return JSON.parse(testo); } catch { return r?.structuredContent || { testo }; }
  };
}

// ---------- coda ----------
const giornoDopo = (g, n) => new Date(Date.parse(g + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);

// I post di Instagram in coda da `oggi` a 90 giorni, com'è scritto su Metricool.
export async function codaMetricool(chiama, oggi) {
  const r = await chiama('getScheduledPosts', { brandId: MARCHIO, fromDate: `${oggi}T00:00:00+01:00`, toDate: `${giornoDopo(oggi, 90)}T00:00:00+01:00`, timezone: FUSO });
  const elenco = Array.isArray(r) ? r : r?.data;
  if (!Array.isArray(elenco)) throw new ErroreMetricool('Metricool non ha dato l’elenco dei post in coda.');
  return elenco.filter((p) => !p.draft && p.uuid && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(p.publicationDate?.dateTime || '')
    && (p.instagramData?.type || 'POST') === 'POST'
    && (p.providers || []).some((x) => x.network === 'instagram' && x.status !== 'PUBLISHED'));
}

// Metricool sostituisce il post intero: si rimanda tutto com'era, cambiando solo la data o solo il testo.
const CAMPI = ['autoPublish', 'descendants', 'draft', 'firstCommentText', 'hasNotReadNotes', 'location', 'media', 'videoThumbnailUrl', 'videoCoverMilliseconds', 'shortener', 'smartLinkData', 'text'];
export function postCon(p, { quando = null, testo = null }) {
  const info = {};
  for (const c of CAMPI) if (p[c] !== undefined && p[c] !== null) info[c] = p[c];
  info.mediaAltText = (p.mediaAltText || []).some(Boolean) ? p.mediaAltText : [];
  info.providers = p.providers.map((x) => ({ network: x.network }));
  for (const { network } of info.providers) if (p[network + 'Data']) info[network + 'Data'] = p[network + 'Data'];
  if (p.brandTags?.length) info.brandTags = p.brandTags.map((t) => (typeof t === 'string' ? t : t.name)).filter(Boolean);
  info.publicationDate = quando ? { dateTime: `${quando}:00`, timezone: FUSO } : { dateTime: p.publicationDate.dateTime, timezone: p.publicationDate.timezone };
  if (testo !== null) info.text = testo;
  return info;
}
const aggiorna = (chiama, p, cosa) =>
  chiama('updateScheduledPost', { id: String(p.id), uuid: String(p.uuid), blogId: MARCHIO, info: JSON.stringify(postCon(p, cosa)) });
export const cambiaData = (chiama, p, quando) => aggiorna(chiama, p, { quando });
export const cambiaTesto = (chiama, p, testo) => aggiorna(chiama, p, { testo });
