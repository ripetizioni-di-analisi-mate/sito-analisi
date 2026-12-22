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

// Più indizi insieme (15/12/2026, richiesta di Carmine): nome del corso, nome e cognome di uno studente iscritto,
// materia nel nome del file, orari. Restituisce la lezione quando la scelta è sicura; altrimenti `dubbio` con le
// lezioni possibili, che passano a Claude (contenuto del PDF) o, se anche lui non è sicuro, a Carmine nel pannello.
const ORE = 3600e3;
export function indiziPdf(file, lezioni) {
  const t = Date.parse(file.createdTime);
  const candidate = lezioni.filter((l) => { const i = Date.parse(l.inizio); return i <= t + 5 * 60000 && t - i <= 36 * ORE; });
  if (!candidate.length) return { lezione: null, candidate };
  if (candidate.length === 1) return { lezione: candidate[0], motivo: 'unica lezione aperta' };
  const nome = ` ${norm(file.name)} `;
  const ha = (x) => { const n = norm(x); return n && nome.includes(` ${n} `); };
  const punti = candidate.map((l) => {
    let p = 0; const perche = [];
    if (ha(l.nome)) { p += 10; perche.push('nome del corso'); }
    const parole = new Set((l.studenti || []).flatMap((x) => norm(x).split(' ')).filter((x) => x.length >= 3));
    if ([...parole].some((x) => nome.includes(` ${x} `))) { p += 8; perche.push('nome dello studente'); }
    if (ha(l.materia)) { p += 4; perche.push('materia'); }
    return { l, p, perche };
  }).sort((a, b) => b.p - a.p || Date.parse(b.l.inizio) - Date.parse(a.l.inizio));
  const [primo, secondo] = punti;
  if (primo.p > 0 && primo.p - secondo.p >= 4) return { lezione: primo.l, motivo: primo.perche.join(' e ') + ' nel nome del file' };
  if (primo.p === 0) {
    // Nessun nome: se una sola lezione è cominciata nelle 3 ore prima del caricamento e le altre almeno 6 ore prima, è quella.
    const perOra = [...candidate].sort((a, b) => Date.parse(b.inizio) - Date.parse(a.inizio));
    const [r0, r1] = perOra;
    if (t - Date.parse(r0.inizio) <= 3 * ORE && Date.parse(r0.inizio) - Date.parse(r1.inizio) >= 6 * ORE) return { lezione: r0, motivo: 'orario' };
  }
  return { lezione: null, dubbio: true, candidate: punti.map((x) => x.l) };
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

const quando = (iso) => new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso));
const speseFinite = async (env, aDO) => {
  const { giorno = [], mese = [] } = await aDO(env, '/sg-ia-spesa', {}).catch(() => ({}));
  return costoRighe(giorno) >= (Number(env.PI_CLAUDE_USD_GIORNO) || 5) || costoRighe(mese) >= (Number(env.PI_CLAUDE_USD_MESE) || 150);
};
async function scaricaPdf(token, id) {
  const meta = await drive(token, 'GET', `/files/${id}?fields=size,name,mimeType`);
  if (!meta.ok) return { errore: 'lettura' };
  if (Number(meta.dati.size) > MAX_PDF_RIASSUNTO || !/pdf/i.test(meta.dati.mimeType || '')) return { errore: 'grande', nome: meta.dati.name };
  const f = await fetch(`${API}/files/${id}?alt=media`, { headers: { authorization: `Bearer ${token}` } });
  if (!f.ok) return { errore: 'lettura' };
  return { dati: base64(await f.arrayBuffer()), nome: meta.dati.name || '' };
}

const ISTRUZIONI_SCELTA = `Sei l'assistente di un docente universitario di matematica. Ricevi il PDF della lavagna scritta a mano durante una lezione e l'elenco delle lezioni a cui può appartenere.
Scegli la lezione giusta usando tutti gli indizi: materia e argomenti del PDF, argomenti delle ultime lezioni di ogni corso (una lezione di solito continua da dove si era fermata la precedente), nomi scritti nel PDF o nel nome del file, orario di inizio delle lezioni e del caricamento (il PDF si carica di solito subito dopo la fine della lezione).
Rispondi solo con un oggetto JSON, senza altro testo:
{"lezione": "L1" (il codice della lezione) oppure null, "sicurezza": "alta" | "media" | "bassa", "motivo": "una frase breve in italiano", "argomenti": "gli argomenti svolti, in una sola riga di al più 110 caratteri, senza frasi introduttive, senza formule, senza punto finale; stringa vuota se il PDF non si legge"}
Usa "bassa" quando due lezioni sono ugualmente possibili.`;

// Claude legge il PDF e sceglie fra le lezioni possibili; nella stessa chiamata scrive la riga degli argomenti.
async function scegliConClaude(env, aDO, token, file, candidate) {
  if (!env.ANTHROPIC_API_KEY || await speseFinite(env, aDO)) return { rimanda: true };
  const pdf = await scaricaPdf(token, file.id);
  if (pdf.errore === 'grande') return { motivo: 'PDF troppo grande per leggerlo' };
  if (pdf.errore) return { rimanda: true };
  const codici = new Map(candidate.map((l, k) => [`L${k + 1}`, l]));
  const elenco = [...codici].map(([k, l]) => `${k} · corso «${l.nome}»${l.materia ? ' (' + l.materia + ')' : ''}, ${l.tipo === 'individuale' ? 'lezione individuale' : 'corso di gruppo'}, iniziata ${quando(l.inizio)}`
    + (l.studenti?.length ? `; iscritti: ${l.studenti.slice(0, 8).join(', ')}` : '') + (l.argomenti?.length ? `; ultime lezioni: ${l.argomenti.join(' | ')}` : '')).join('\n');
  for (const modello of MODELLI_RIASSUNTO) {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: modello, max_tokens: 400, system: ISTRUZIONI_SCELTA, messages: [{ role: 'user', content: [
        { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: pdf.dati } },
        { type: 'text', text: `Nome del file: ${pdf.nome || file.name}. Caricato ${quando(file.createdTime)}.\nLezioni possibili:\n${elenco}` },
      ] }] }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { console.log('aula scelta pdf', modello, r.status, JSON.stringify(d).slice(0, 200)); continue; }
    await aDO(env, '/sg-ia-conta', { modello: `aula:${modello}`, tin: entrataEquivalente(modello, d.usage || {}), tout: d.usage?.output_tokens || 0 }).catch(() => {});
    const testo = (d.content || []).filter((b) => b.type === 'text').map((b) => b.text).join(' ');
    let j = null;
    try { j = JSON.parse((testo.match(/\{[\s\S]*\}/) || ['{}'])[0]); } catch { j = null; }
    if (!j) continue;
    const l = codici.get(String(j.lezione || '').trim().toUpperCase()) || null;
    const argomenti = String(j.argomenti || '').replace(/\s+/g, ' ').replace(/^[«"“]|[»"”.]$/g, '').trim().slice(0, 160);
    return { lezione: l, sicura: Boolean(l) && j.sicurezza !== 'bassa', motivo: String(j.motivo || '').slice(0, 160), argomenti };
  }
  return { rimanda: true };
}

async function assegnaPdf(env, aDO, token, fileId, lezioneId, contenuto) {
  // Link aperto: chi ha il link legge il PDF senza chiedere l'accesso (scelta di Carmine).
  await drive(token, 'POST', `/files/${fileId}/permissions?sendNotificationEmail=false`, { role: 'reader', type: 'anyone' });
  return aDO(env, '/aula-pdf-assegna', { file: fileId, lezione: lezioneId, contenuto });
}
// Dal pannello: Carmine sceglie la lezione di un PDF rimasto in dubbio.
export async function assegnaPdfDaPannello(env, aDO, fileId, lezioneId) {
  if (!fileId || !lezioneId) return { errore: 'Scegli la lezione.' };
  const token = await tokenGoogle(env, aDO);
  if (!token) return { errore: 'Google Drive non è collegato.' };
  return assegnaPdf(env, aDO, token, fileId, lezioneId);
}

// PDF trascinato nel pannello sopra una lezione (18/12/2026, richiesta di Carmine: «nei gruppi i PDF li devo inserire
// trascinandoli, non con i link di Drive; i video con Drive sì»). Il file va nella stessa cartella «Lezioni Aula», riceve
// il link aperto e si collega subito alla lezione, così il registro, i segni del pannello e il riassunto restano quelli
// di sempre. Caricamento «resumable» di Drive: vale anche oltre i 5 MB. Il PDF che la lezione aveva prima resta su Drive.
export const MAX_PDF_CARICA = 60 * 1024 * 1024;
export async function caricaPdfLezione(env, aDO, { lezione, nome, dati }) {
  if (!lezione) return { errore: 'Lezione non indicata.' };
  if (!dati || !dati.byteLength) return { errore: 'Il file è vuoto.' };
  if (dati.byteLength > MAX_PDF_CARICA) return { errore: 'Il PDF supera i 60 MB.' };
  const testa = new TextDecoder().decode(new Uint8Array(dati, 0, Math.min(1024, dati.byteLength)));
  if (!testa.includes('%PDF')) return { errore: 'Il file non è un PDF.' };
  if (!(await driveCollegato(env, aDO))) return { errore: 'Google Drive non è collegato: collegalo da Impostazioni.' };
  const token = await tokenGoogle(env, aDO);
  if (!token) return { errore: 'Google Drive non è collegato: collegalo da Impostazioni.' };
  const cartella = await cartellaPdf(env, aDO, token);
  const nomeFile = (String(nome || '').replace(/[\u0000-\u001f\\/]/g, ' ').trim().slice(0, 150) || 'Lezione') .replace(/(\.pdf)?$/i, '.pdf');
  const avvio = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id', {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json; charset=UTF-8', 'x-upload-content-type': 'application/pdf', 'x-upload-content-length': String(dati.byteLength) },
    body: JSON.stringify({ name: nomeFile, mimeType: 'application/pdf', ...(cartella ? { parents: [cartella] } : {}) }),
  });
  const dove = avvio.headers.get('location');
  if (!avvio.ok || !dove) { console.log('aula pdf carica avvio', avvio.status, (await avvio.text().catch(() => '')).slice(0, 200)); return { errore: 'Drive non ha accettato il caricamento. Riprova.' }; }
  const su = await fetch(dove, { method: 'PUT', headers: { 'content-type': 'application/pdf' }, body: dati });
  const file = await su.json().catch(() => ({}));
  if (!su.ok || !file.id) { console.log('aula pdf carica', su.status, JSON.stringify(file).slice(0, 200)); return { errore: 'Caricamento su Drive non riuscito. Riprova.' }; }
  const r = await assegnaPdf(env, aDO, token, file.id, lezione);
  if (!r || !r.ok) { await drive(token, 'DELETE', `/files/${file.id}`); return { errore: 'Lezione non trovata: ricarica la pagina.' }; }
  return { ok: true, pdf: file.id, link: linkDrive(file.id) };
}

// Video di una lezione letto da Drive con il permesso del sito, per guardarlo dentro il pannello (22/12/2026, richiesta
// di Carmine: «deve essere possibile visualizzare videolezioni e PDF nel gestionale»). Il video resta privato su Drive:
// qui passa solo a chi ha la sessione della dashboard. Si inoltra l'intestazione Range, così il lettore del browser
// può spostarsi avanti e indietro senza scaricare tutto il file. null = non leggibile (il pannello ripiega su Drive).
export async function leggiVideoDrive(env, aDO, file, range) {
  if (!file || !(await driveCollegato(env, aDO))) return null;
  const token = await tokenGoogle(env, aDO);
  if (!token) return null;
  const r = await fetch(`${API}/files/${file}?alt=media&supportsAllDrives=true`, { headers: { authorization: `Bearer ${token}`, ...(range ? { range } : {}) } });
  const tipo = r.headers.get('content-type') || '';
  if (!r.ok || !/^video\//i.test(tipo)) {
    console.log('aula video leggi', r.status, tipo.slice(0, 60));
    await r.body?.cancel().catch(() => {});
    return null;
  }
  const h = new Headers({ 'content-type': tipo, 'accept-ranges': 'bytes', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex', 'content-disposition': 'inline' });
  for (const k of ['content-length', 'content-range']) { const v = r.headers.get(k); if (v) h.set(k, v); }
  return new Response(r.body, { status: r.status === 206 ? 206 : 200, headers: h });
}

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
      let letture = 0; // al più due PDF letti da Claude per giro
      for (const f of r.dati.files || []) {
        if (usati.has(f.id) || !(/pdf/i.test(f.mimeType || '') || /\.pdf$/i.test(f.name || ''))) continue;
        const ind = indiziPdf(f, libere);
        let l = ind.lezione, contenuto = '';
        if (!l && ind.dubbio) {
          if (letture >= 2) continue;
          letture++;
          const c = await scegliConClaude(env, aDO, token, f, ind.candidate).catch((e) => { console.log('aula scelta pdf', String(e?.message || e)); return { rimanda: true }; });
          if (c.rimanda) continue;
          if (c.sicura) { l = c.lezione; contenuto = c.argomenti; esito.letti = (esito.letti || 0) + 1; }
          else {
            await aDO(env, '/aula-pdf-attesa-salva', { file: f.id, nome: f.name, creato: f.createdTime, proposta: c.lezione?.id || ind.candidate[0]?.id, motivo: c.motivo || 'Due lezioni sono ugualmente possibili' });
            usati.add(f.id); esito.attesa = (esito.attesa || 0) + 1; continue;
          }
        }
        if (!l) {
          // Nessuna lezione aperta nelle 36 ore prima: decide Carmine (solo nel giro lento, che vede tutte le lezioni recenti).
          if (lav.lento) { await aDO(env, '/aula-pdf-attesa-salva', { file: f.id, nome: f.name, creato: f.createdTime, motivo: 'Nessuna lezione aperta prima del caricamento' }); usati.add(f.id); esito.attesa = (esito.attesa || 0) + 1; }
          continue;
        }
        await assegnaPdf(env, aDO, token, f.id, l.id, contenuto);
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
