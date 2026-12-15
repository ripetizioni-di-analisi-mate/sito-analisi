// Aula e Google Drive (richiesta di Carmine del 15/12/2026): il registro delle lezioni si riempie da solo.
//  - PDF: a fine lezione Carmine condivide il PDF di Samsung Notes nella cartella «Lezioni Aula» del suo Drive
//    (la crea il sito); il PDF nuovo va alla lezione aperta per ultima prima del caricamento, riceve il link
//    aperto a chi lo possiede e Claude ne scrive il riassunto (una riga, come nell'indice dei videocorsi);
//  - video: la registrazione di Google Meet («Meet Recordings») viene riconosciuta dal codice della stanza o dal
//    nome del corso e messa nella riga della lezione; resta privata;
//  - accessi: lo studente apre il video dalla pagina del corso e chiede l'accesso a Google come sempre; il sito
//    accetta da solo le richieste di chi è iscritto al corso (stessa email Google indicata nella sua pagina).
// Serve «Collega Google Drive» dal pannello (/admin/google/collega?drive=1, worker/prenotazioni.mjs).
// Nessuna chiamata a Google se non c'è niente da fare: il cron passa ogni 3 minuti (CRON_AULA in worker/index.mjs).
import { tokenGoogle } from './prenotazioni.mjs';
import { costoRighe, entrataEquivalente } from './pi-claude.mjs';

const API = 'https://www.googleapis.com/drive/v3';
const NOME_CARTELLA = 'Lezioni Aula';
const MAX_PDF_RIASSUNTO = 12 * 1024 * 1024; // oltre, il riassunto si scrive a mano dal pannello
const MODELLI_RIASSUNTO = ['claude-sonnet-5-5', 'claude-haiku-5-5'];

const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
export const idDrive = (x) => {
  const s = String(x || '').trim();
  const m = s.match(/\/(?:d|folders)\/([A-Za-z0-9_-]{15,})/) || s.match(/[?&]id=([A-Za-z0-9_-]{15,})/) || s.match(/^([A-Za-z0-9_-]{15,})$/);
  return m ? m[1] : '';
};
export const linkDrive = (id) => `https://drive.google.com/file/d/${id}/view`;
export const linkCartella = (id) => `https://drive.google.com/drive/folders/${id}`;

async function drive(token, metodo, percorso, corpo) {
  const r = await fetch(API + percorso, {
    method: metodo, headers: { authorization: `Bearer ${token}`, ...(corpo ? { 'content-type': 'application/json' } : {}) },
    body: corpo ? JSON.stringify(corpo) : undefined,
  });
  const dati = r.status === 204 ? {} : await r.json().catch(() => ({}));
  if (!r.ok) console.log('aula drive', metodo, percorso.split('?')[0], r.status, JSON.stringify(dati).slice(0, 200));
  return { ok: r.ok, status: r.status, dati };
}

// Lezione a cui appartiene un PDF appena caricato: fra le lezioni senza PDF aperte prima del caricamento
// (al più 36 ore prima) quella il cui corso è nominato nel file, altrimenti l'ultima aperta.
export function scegliLezionePdf(file, lezioni) {
  const t = Date.parse(file.createdTime);
  const candidate = lezioni.filter((l) => { const i = Date.parse(l.inizio); return i <= t + 5 * 60000 && t - i <= 36 * 3600e3; });
  if (!candidate.length) return null;
  const nome = ` ${norm(file.name)} `;
  const perNome = candidate.filter((l) => l.nome && nome.includes(` ${norm(l.nome)} `));
  return (perNome.length ? perNome : candidate).sort((a, b) => Date.parse(b.inizio) - Date.parse(a.inizio))[0];
}

// Registrazione di una lezione: un video creato dopo l'inizio (entro 14 ore) che porta nel nome il codice della
// stanza di Meet oppure «Aula · <nome del corso>» (il titolo dell'evento creato per la stanza fissa).
export function scegliVideo(lezione, video, usati = new Set()) {
  const i = Date.parse(lezione.inizio);
  const codice = norm(String(lezione.meet || '').split('?')[0].split('/').pop());
  const nome = norm(lezione.nome);
  return video.filter((v) => !usati.has(v.id))
    .filter((v) => { const t = Date.parse(v.createdTime); return t >= i - 10 * 60000 && t <= i + 14 * 3600e3; })
    .filter((v) => { const n = ` ${norm(v.name)} `; return (codice && n.includes(` ${codice} `)) || (nome && n.includes(` aula ${nome} `)); })
    .sort((a, b) => Date.parse(a.createdTime) - Date.parse(b.createdTime))[0] || null;
}

const driveCollegato = async (env, aDO) => (await aDO(env, '/pren-impostazione', { chiave: 'google_drive' })).valore === '1';

// Cartella dei PDF: creata una volta sola nel Drive di Carmine; l'identificativo resta nelle impostazioni dell'Aula.
export async function cartellaPdf(env, aDO, token) {
  const { valore } = await aDO(env, '/aula-impostazione', { chiave: 'drive_cartella' });
  if (valore) return valore;
  const r = await drive(token, 'POST', '/files?fields=id', { name: NOME_CARTELLA, mimeType: 'application/vnd.google-apps.folder' });
  if (!r.ok || !r.dati.id) return null;
  await aDO(env, '/aula-impostazione', { chiave: 'drive_cartella', valore: r.dati.id });
  return r.dati.id;
}

// Per il pannello: Drive collegato o no, e il link della cartella dove condividere i PDF.
export async function statoDrive(env, aDO) {
  if (!(await driveCollegato(env, aDO))) return { collegato: false };
  const token = await tokenGoogle(env, aDO).catch(() => null);
  if (!token) return { collegato: false };
  const cartella = await cartellaPdf(env, aDO, token).catch(() => null);
  return { collegato: true, cartella: cartella ? linkCartella(cartella) : null, nomeCartella: NOME_CARTELLA };
}

function base64(buffer) {
  const b = new Uint8Array(buffer);
  let s = '';
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
  return btoa(s);
}

const ISTRUZIONI_RIASSUNTO = `Sei l'assistente di un docente universitario di matematica. Ricevi il PDF della lavagna scritta a mano durante una lezione.
Scrivi la riga dell'indice del corso per questa lezione: gli argomenti svolti, in italiano, in una sola riga di al più 110 caratteri.
Regole: solo gli argomenti (per esempio «Integrali per parti e per sostituzione; esercizi d'esame»), nessuna frase introduttiva, niente «lezione», niente punto finale, niente formule, niente virgolette.
Se il PDF non si legge o non contiene matematica, rispondi con la sola parola VUOTO.`;

// Riassunto di una lezione dal suo PDF. Restituisce il testo, '' se non si può fare adesso, null se non si farà mai (file troppo grande).
async function riassumi(env, aDO, token, l) {
  if (!env.ANTHROPIC_API_KEY) return '';
  const { giorno = [], mese = [] } = await aDO(env, '/sg-ia-spesa', {}).catch(() => ({}));
  if (costoRighe(giorno) >= (Number(env.PI_CLAUDE_USD_GIORNO) || 5) || costoRighe(mese) >= (Number(env.PI_CLAUDE_USD_MESE) || 150)) return '';
  const meta = await drive(token, 'GET', `/files/${l.pdf}?fields=size,name,mimeType`);
  if (!meta.ok) return '';
  if (Number(meta.dati.size) > MAX_PDF_RIASSUNTO || !/pdf/i.test(meta.dati.mimeType || '')) return null;
  const f = await fetch(`${API}/files/${l.pdf}?alt=media`, { headers: { authorization: `Bearer ${token}` } });
  if (!f.ok) return '';
  const dati = base64(await f.arrayBuffer());
  for (const modello of MODELLI_RIASSUNTO) {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: modello, max_tokens: 200, system: ISTRUZIONI_RIASSUNTO, messages: [{ role: 'user', content: [
        { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: dati } },
        { type: 'text', text: `Corso: ${l.nome}${l.materia ? ' · ' + l.materia : ''}. Nome del file: ${meta.dati.name || ''}. Scrivi la riga dell'indice.` },
      ] }] }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { console.log('aula riassunto', modello, r.status, JSON.stringify(d).slice(0, 200)); continue; }
    await aDO(env, '/sg-ia-conta', { modello: `aula:${modello}`, tin: entrataEquivalente(modello, d.usage || {}), tout: d.usage?.output_tokens || 0 }).catch(() => {});
    const testo = (d.content || []).filter((b) => b.type === 'text').map((b) => b.text).join(' ').replace(/\s+/g, ' ').replace(/^[«"“]|[»"”.]$/g, '').trim();
    if (testo && !/^VUOTO\b/i.test(testo)) return testo.slice(0, 160);
    return '';
  }
  return '';
}

// Richieste di accesso ai video: per ogni video aperto da poco da uno studente dalla pagina del corso, il sito legge le
// richieste in attesa e accetta quelle arrivate dall'email Google dello studente. Le altre restano a Carmine.
async function accettaAccessi(env, aDO, token, accessi) {
  let accettate = 0;
  const perFile = new Map();
  for (const a of accessi) { if (!perFile.has(a.file)) perFile.set(a.file, []); perFile.get(a.file).push(a); }
  for (const [file, attese] of perFile) {
    const r = await drive(token, 'GET', `/files/${file}/accessproposals?pageSize=50`);
    if (!r.ok) continue;
    for (const pr of r.dati.accessProposals || []) {
      const email = [pr.recipientEmailAddress, pr.requesterEmailAddress].filter(Boolean).map((e) => String(e).toLowerCase());
      const a = attese.find((x) => email.includes(String(x.email || '').toLowerCase()));
      if (!a || !pr.proposalId) continue;
      const percorso = `/files/${file}/accessproposals/${encodeURIComponent(pr.proposalId)}:resolve`;
      let ok = (await drive(token, 'POST', percorso, { action: 'ACCEPT', role: ['reader'], sendNotification: true })).ok;
      // La stessa chiamata nella forma con i parametri nell'indirizzo, accettata dalle versioni precedenti dell'API.
      if (!ok) ok = (await drive(token, 'POST', `${percorso}?action=ACCEPT&role=reader&sendNotification=true`)).ok;
      if (ok) { accettate++; await aDO(env, '/aula-accesso-dato', { file, studente: a.studente }); }
    }
  }
  return accettate;
}

// Un giro completo. Con soloAccessi guarda soltanto le richieste di accesso (dopo il clic di uno studente su un video);
// con tutte guarda anche le lezioni meno recenti, senza aspettare il giro della mezz'ora (tasto del pannello).
export async function sincronizzaAula(env, aDO, { soloAccessi = false, tutte = false } = {}) {
  const esito = { pdf: 0, video: 0, riassunti: 0, accessi: 0 };
  const lav = await aDO(env, '/aula-drive-lavoro', { tutte });
  const altro = !soloAccessi && (lav.senzaPdf.length || lav.senzaVideo.length || lav.daRiassumere.length);
  if (!lav.accessi.length && !altro) return esito;
  if (!(await driveCollegato(env, aDO))) return { ...esito, drive: false };
  const token = await tokenGoogle(env, aDO);
  if (!token) return { ...esito, drive: false };

  if (lav.accessi.length) esito.accessi = await accettaAccessi(env, aDO, token, lav.accessi);
  if (!altro) return esito;
  const usati = new Set(lav.usati);

  if (lav.senzaPdf.length) {
    const cartella = await cartellaPdf(env, aDO, token);
    if (cartella) {
      const dal = new Date(Date.now() - 5 * 864e5).toISOString();
      const q = encodeURIComponent(`'${cartella}' in parents and trashed = false and createdTime > '${dal}'`);
      const r = await drive(token, 'GET', `/files?q=${q}&orderBy=createdTime&pageSize=100&fields=files(id,name,createdTime,mimeType)`);
      if (r.status === 404) await aDO(env, '/aula-impostazione', { chiave: 'drive_cartella', valore: null }); // cartella eliminata: si ricrea
      let libere = [...lav.senzaPdf];
      for (const f of r.dati.files || []) {
        if (usati.has(f.id) || !(/pdf/i.test(f.mimeType || '') || /\.pdf$/i.test(f.name || ''))) continue;
        const l = scegliLezionePdf(f, libere);
        if (!l) continue;
        // Link aperto: chi ha il link legge il PDF senza chiedere l'accesso (scelta di Carmine).
        await drive(token, 'POST', `/files/${f.id}/permissions?sendNotificationEmail=false`, { role: 'reader', type: 'anyone' });
        await aDO(env, '/aula-lezione-dati', { id: l.id, campi: { pdf: f.id } });
        libere = libere.filter((x) => x.id !== l.id); usati.add(f.id); esito.pdf++;
      }
    }
  }

  if (lav.senzaVideo.length) {
    const primo = lav.senzaVideo.map((l) => Date.parse(l.inizio)).sort((a, b) => a - b)[0];
    const q = encodeURIComponent(`mimeType contains 'video/' and trashed = false and createdTime > '${new Date(primo - 3600e3).toISOString()}'`);
    const r = await drive(token, 'GET', `/files?q=${q}&orderBy=createdTime&pageSize=100&fields=files(id,name,createdTime)`);
    for (const l of [...lav.senzaVideo].sort((a, b) => Date.parse(a.inizio) - Date.parse(b.inizio))) {
      const v = scegliVideo(l, r.dati.files || [], usati);
      if (!v) continue;
      await aDO(env, '/aula-lezione-dati', { id: l.id, campi: { video: v.id } });
      usati.add(v.id); esito.video++;
    }
  }

  // Un riassunto per giro: il PDF passa per la memoria del Worker.
  const l = (esito.pdf ? (await aDO(env, '/aula-drive-lavoro', { tutte })).daRiassumere : lav.daRiassumere)[0]; // un PDF appena arrivato si riassume subito
  if (l) {
    const testo = await riassumi(env, aDO, token, l).catch((e) => { console.log('aula riassunto', String(e?.message || e)); return ''; });
    if (testo) { await aDO(env, '/aula-lezione-dati', { id: l.id, campi: { contenuto: testo }, soloSeVuoto: true }); esito.riassunti++; }
    else await aDO(env, '/aula-lezione-dati', { id: l.id, tentativo: testo === null ? 9 : 1 });
  }
  return esito;
}
