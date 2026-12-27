// Accesso del sito a Instagram (12/12/2026, richiesta di Carmine: «il sito deve essere collegato con Instagram»).
// Serve ai PDF dei post (worker/pdf-post.mjs): il sito collega l'account dello studente al suo profilo Instagram
// e controlla da solo se segue la pagina e se ha commentato sotto il post.
//
// Le chiamate sono di sola lettura (profilo, commenti, conversazioni): il sito non scrive mai su Instagram.
// Due modi, scelti dai segreti presenti su Cloudflare:
//  - COMPOSIO_API_KEY: le richieste passano da Composio, che usa il collegamento Instagram già attivo di Carmine
//    (COMPOSIO_IG_ACCOUNT facoltativo: il codice dell'account collegato; COMPOSIO_PROXY_URL per cambiare indirizzo);
//  - IG_TOKEN: un token di Instagram usato direttamente (non in uso: richiederebbe un'app Meta approvata).
// Senza nessuno dei due il collegamento resta spento e i PDF si scaricano come prima.
// Nelle prove env.INSTAGRAM_PROVA(percorso, parametri) prende il posto di Instagram.

const GRAPH = 'https://graph.instagram.com/v27.0';
const COMPOSIO = 'https://backend.composio.dev/api/v3/tools/execute/proxy';
export const PAGINA_INSTAGRAM = 'ripetizioni_di_analisi_mate';

export const instagramConfigurato = (env) => Boolean(env.INSTAGRAM_PROVA || env.COMPOSIO_API_KEY || env.IG_TOKEN);

function erroreInstagram(stato, corpo, dove = 'instagram') {
  const e = new Error(`${dove} ${stato}: ${String(corpo?.error?.message || corpo?.message || corpo?.error || '').slice(0, 200)}`);
  e.stato = stato;
  e.codice = corpo?.error?.code ?? null;
  e.dove = dove;
  return e;
}

// GET su Instagram: restituisce il JSON della risposta; lancia un errore con .stato e .codice se Instagram rifiuta.
export async function chiamaInstagram(env, percorso, parametri = {}) {
  if (typeof env.INSTAGRAM_PROVA === 'function') return env.INSTAGRAM_PROVA(percorso, parametri);
  if (env.COMPOSIO_API_KEY) {
    const chiedi = (conAccount) => fetch(env.COMPOSIO_PROXY_URL || COMPOSIO, {
      method: 'POST',
      headers: { 'x-api-key': env.COMPOSIO_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({
        endpoint: GRAPH + percorso,
        method: 'GET',
        parameters: Object.entries(parametri).map(([name, value]) => ({ name, value: String(value), type: 'query' })),
        ...(conAccount ? { connected_account_id: env.COMPOSIO_IG_ACCOUNT } : {}),
      }),
      signal: AbortSignal.timeout(15000),
    });
    let r = await chiedi(Boolean(env.COMPOSIO_IG_ACCOUNT));
    // se Composio non riconosce il codice dell'account collegato, si riprova con quello predefinito
    if (env.COMPOSIO_IG_ACCOUNT && [400, 404, 422].includes(r.status)) r = await chiedi(false);
    const j = await r.json().catch(() => null);
    if (!r.ok || !j) throw erroreInstagram(r.status, j, 'composio');
    // Composio riporta stato e dati di Instagram: { data, status, headers }, a volte dentro un altro `data`.
    const busta = j.status !== undefined ? j : j.data && j.data.status !== undefined ? j.data : j;
    const dati = busta.data ?? busta;
    if ((typeof busta.status === 'number' && busta.status >= 400) || dati?.error) throw erroreInstagram(busta.status || 502, dati);
    return dati;
  }
  if (env.IG_TOKEN) {
    const u = new URL(GRAPH + percorso);
    for (const [k, v] of Object.entries(parametri)) u.searchParams.set(k, String(v));
    const r = await fetch(u, { headers: { authorization: `Bearer ${env.IG_TOKEN}` }, signal: AbortSignal.timeout(12000) });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j || j.error) throw erroreInstagram(r.status, j);
    return j;
  }
  throw erroreInstagram(503, { message: 'collegamento con Instagram non configurato' }, 'sito');
}

// ---------- codice di collegamento ----------
// Lo studente lo manda in DM alla pagina: «RDA» più cinque caratteri che non si confondono a schermo.
const ALFABETO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export function nuovoCodiceCollegamento() {
  const casuali = crypto.getRandomValues(new Uint8Array(5));
  return 'RDA' + [...casuali].map((b) => ALFABETO[b % ALFABETO.length]).join('');
}
export const scriviCodice = (codice) => `${codice.slice(0, 3)}-${codice.slice(3)}`;
const soloLettere = (x) => String(x ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');

// Cerca fra i DM più recenti un messaggio che contiene il codice: { igsid, username } di chi l'ha mandato, o null.
// Le conversazioni arrivano dalla più recente; ci si ferma a quelle ferme da prima che il codice esistesse.
// 16/12/2026: prima si leggevano solo gli ultimi 4 messaggi di ogni conversazione. Se dopo il codice lo studente
// o la pagina scrivevano altro (domande, risposte, il DM automatico di un altro post), il codice usciva dai 4 e il
// sito diceva «non è ancora arrivato» (caso ezio.coccia__: codice al 10° messaggio). Ora si leggono gli ultimi 25
// messaggi e fino a 6 pagine di conversazioni (circa un giorno e mezzo di DM, quanto dura un codice).
export const MESSAGGI_PER_CONVERSAZIONE = 25;
export async function cercaCodiceNeiDm(env, codice, creato) {
  let dopo = '';
  for (let pagina = 0; pagina < 6; pagina++) {
    const r = await chiamaInstagram(env, '/me/conversations', {
      platform: 'instagram', fields: `updated_time,messages.limit(${MESSAGGI_PER_CONVERSAZIONE}){message,from,created_time}`, limit: 25, ...(dopo ? { after: dopo } : {}),
    });
    const conversazioni = r.data || [];
    for (const c of conversazioni) {
      for (const m of c.messages?.data || []) {
        if (!m.from?.id || m.from.username === PAGINA_INSTAGRAM) continue;
        if (soloLettere(m.message).includes(codice)) return { igsid: String(m.from.id), username: String(m.from.username || '') };
      }
    }
    const ultima = conversazioni.at(-1);
    if (!ultima || (creato && Date.parse(ultima.updated_time) < creato - 60000)) break;
    dopo = r.paging?.cursors?.after || '';
    if (!dopo) break;
  }
  return null;
}

// Lo studente segue la pagina? Instagram lo dice solo per chi ha scritto almeno un messaggio alla pagina
// (per questo il collegamento passa da un DM). { segue, username }.
export async function seguePagina(env, igsid) {
  const r = await chiamaInstagram(env, `/${igsid}`, { fields: 'username,is_user_follow_business' });
  return { segue: r.is_user_follow_business === true, username: r.username || '' };
}

// Lo studente ha commentato sotto il post? Si leggono i commenti dal più recente (al massimo `pagine` × 100).
export async function haCommentato(env, mediaId, igsid, username, pagine = 3) {
  let dopo = '';
  for (let i = 0; i < pagine; i++) {
    const r = await chiamaInstagram(env, `/${mediaId}/comments`, { fields: 'id,from,timestamp', limit: 100, ...(dopo ? { after: dopo } : {}) });
    for (const c of r.data || []) {
      if (c.from && (String(c.from.id) === igsid || (username && c.from.username === username))) return true;
    }
    dopo = r.paging?.cursors?.after || '';
    if (!dopo || !r.paging?.next) break;
  }
  return false;
}

// Elenco «codice breve → numero del post» dei post pubblicati (al massimo 300, dal più recente).
export async function elencoPost(env) {
  const righe = [];
  let dopo = '';
  for (let i = 0; i < 3; i++) {
    const r = await chiamaInstagram(env, '/me/media', { fields: 'id,shortcode', limit: 100, ...(dopo ? { after: dopo } : {}) });
    for (const m of r.data || []) if (m.shortcode && m.id) righe.push([String(m.shortcode), String(m.id)]);
    dopo = r.paging?.cursors?.after || '';
    if (!dopo || !r.paging?.next) break;
  }
  return righe;
}

// Gli ultimi post pubblicati, con la caption e il numero di immagini (27/12/2026: servono ad abbinare i post in
// attesa di worker/pdf-post.mjs). `slide` è null se Instagram non dice quante immagini ha il post; `quando` è 0 se
// la data non si legge. Se Instagram rifiuta la richiesta con le immagini, si ripete senza.
export async function postRecenti(env, quanti = 12) {
  const campi = 'id,shortcode,caption,media_type,timestamp';
  let r;
  try { r = await chiamaInstagram(env, '/me/media', { fields: campi + ',children{id}', limit: quanti }); }
  catch (e) { r = await chiamaInstagram(env, '/me/media', { fields: campi, limit: quanti }); }
  return (r.data || []).filter((m) => m.shortcode && m.id).map((m) => ({
    id: String(m.id), shortcode: String(m.shortcode), caption: String(m.caption || ''), tipo: String(m.media_type || ''),
    quando: Date.parse(String(m.timestamp || '').replace(/([+-]\d{2})(\d{2})$/, '$1:$2')) || 0,
    slide: Array.isArray(m.children?.data) ? m.children.data.length : null,
  }));
}
