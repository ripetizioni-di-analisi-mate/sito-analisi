// Aula: una lezione conta solo se docente e studenti sono stati insieme nella stanza di Google Meet
// per almeno 30 minuti (richiesta di Carmine del 16/12/2026: «se ci vediamo 5 secondi e cambiamo idea, la lezione non va contata»).
//  - All'entrata la lezione nasce «in verifica» (aula_lezioni.verifica = 'attesa'), solo se il permesso di Meet è collegato;
//    senza permesso tutto resta come prima (la lezione conta subito).
//  - A ogni giro del cron dell'Aula il sito chiede a Google Meet le chiamate fatte quel giorno nella stanza del corso
//    (API conferenceRecords, filtro sul codice della stanza) e le sessioni di ogni partecipante.
//  - «Tempo insieme» = minuti in cui almeno due persone erano collegate nello stesso momento: così non serve sapere chi è chi.
//  - Da 30 minuti in su: 'ok' (contata). Sotto i 30 minuti a chiamate finite: 'breve' (lezione annullata, non si paga).
//    Senza nessuna chiamata trovata dopo 12 ore: 'ignota' (resta contata, compare nel pannello da controllare).
//  - Dal pannello «Contala» la rimette fra le contate ('manuale').
//  - Dopo i 30 minuti la durata si continua a leggere fino alla fine delle chiamate: dà le ore della lezione
//    (da 90 minuti 2 ore, da 150 minuti 3 ore; `oreDaMinuti` in worker/aula.mjs), salvo ore scelte a mano.
import { tokenGoogle } from './prenotazioni.mjs';
import { proposteScadute, eventiMancanti } from './aula-orario-api.mjs';

export const MINUTI_LEZIONE = 30;
const ATTESA_MAX = 12 * 3600e3;    // oltre, senza dati, la lezione resta contata e va controllata a mano
const SILENZIO = 20 * 60e3;        // a chiamate finite da 20 minuti, una lezione breve si chiude come non contata

export const codiceStanza = (link) => (String(link || '').match(/meet\.google\.com\/([a-z]{3}-[a-z]{4}-[a-z]{3})/i) || [])[1]?.toLowerCase() || null;

// sessioni = [[{ inizio, fine }, ...], ...] una lista per partecipante (fine = null se ancora collegato → si usa `adesso`).
// Restituisce i millisecondi in cui almeno due partecipanti diversi erano collegati insieme.
export function tempoInsieme(sessioni, adesso = Date.now()) {
  const eventi = [];
  for (const lista of sessioni) {
    // sessioni dello stesso partecipante unite, così due finestre aperte non contano come due persone
    const iv = lista.map((s) => [Date.parse(s.inizio), s.fine ? Date.parse(s.fine) : adesso])
      .filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b) && b > a).sort((x, y) => x[0] - y[0]);
    const uniti = [];
    for (const [a, b] of iv) {
      if (uniti.length && a <= uniti[uniti.length - 1][1]) uniti[uniti.length - 1][1] = Math.max(uniti[uniti.length - 1][1], b);
      else uniti.push([a, b]);
    }
    for (const [a, b] of uniti) eventi.push([a, 1], [b, -1]);
  }
  eventi.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  let presenti = 0, da = 0, totale = 0;
  for (const [t, d] of eventi) {
    if (presenti >= 2) totale += t - da;
    presenti += d; da = t;
  }
  return totale;
}

async function meet(token, percorso) {
  const r = await fetch('https://meet.googleapis.com/v2/' + percorso, { headers: { authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(15000) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(`Meet ${r.status}: ${JSON.stringify(d.error || d).slice(0, 240)}`), { status: r.status });
  return d;
}
async function tutte(token, percorso, chiave) {
  const out = [];
  let pagina = '';
  for (let i = 0; i < 10; i++) {
    const d = await meet(token, percorso + (percorso.includes('?') ? '&' : '?') + 'pageSize=100' + (pagina ? '&pageToken=' + encodeURIComponent(pagina) : ''));
    out.push(...(d[chiave] || []));
    if (!d.nextPageToken) break;
    pagina = d.nextPageToken;
  }
  return out;
}

// Chiamate fatte nella stanza dall'inizio della lezione (meno mezz'ora) con le sessioni di ogni partecipante.
export async function chiamateStanza(token, codice, dal) {
  const filtro = `space.meeting_code = "${codice}" AND start_time >= "${new Date(dal).toISOString()}"`;
  const conf = await tutte(token, 'conferenceRecords?filter=' + encodeURIComponent(filtro), 'conferenceRecords');
  const sessioni = [];
  let inCorso = false, ultimaFine = 0;
  for (const c of conf) {
    if (!c.endTime) inCorso = true; else ultimaFine = Math.max(ultimaFine, Date.parse(c.endTime));
    const part = await tutte(token, `${c.name}/participants`, 'participants');
    for (const p of part) {
      const s = await tutte(token, `${p.name}/participantSessions`, 'participantSessions').catch(() => []);
      sessioni.push(s.length ? s.map((x) => ({ inizio: x.startTime, fine: x.endTime || null }))
        : [{ inizio: p.earliestStartTime, fine: p.latestEndTime || null }]);
    }
  }
  return { chiamate: conf.length, sessioni, inCorso, ultimaFine, persone: sessioni.length };
}

export const meetCollegato = async (env, aDO) => (await aDO(env, '/pren-impostazione', { chiave: 'google_meet' })).valore === '1';

// Giro del cron: controlla le lezioni in verifica. Pochissime chiamate: solo lezioni «in verifica» iniziate da almeno 30 minuti.
export async function verificaLezioniMeet(env, aDO, adesso = Date.now()) {
  // Ore prenotate dagli studenti e non disdette che sono cominciate: la lezione si conta come fatta (worker/aula-orario.mjs).
  const attiva = await aDO(env, '/aula-orario-attiva', { adesso }).catch((e) => console.log('aula orario attiva', String(e?.message || e)));
  // proposte di spostamento rimaste senza risposta: la lezione è tornata nell'ora di prima, il calendario e lo studente lo vengono a sapere
  if (attiva?.tornate?.length) await proposteScadute(env, aDO, attiva.tornate).catch((e) => console.log('aula orario proposte', String(e?.message || e)));
  // lezioni inserite a mano da Carmine nell'Orario (anche da una ripetizione settimanale) che non sono ancora nel suo Google Calendar
  if (attiva?.daCalendario?.length) await eventiMancanti(env, aDO, attiva.daCalendario).catch((e) => console.log('aula orario eventi', String(e?.message || e)));
  const { lezioni } = await aDO(env, '/aula-da-verificare', { adesso });
  const esito = { controllate: 0, contate: 0, brevi: 0, ignote: 0 };
  const pronte = (lezioni || []).filter((l) => adesso - Date.parse(l.inizio) >= MINUTI_LEZIONE * 60e3);
  if (!pronte.length) return esito;
  if (!(await meetCollegato(env, aDO))) return { ...esito, meet: false };
  const token = await tokenGoogle(env, aDO).catch(() => null);
  if (!token) return { ...esito, meet: false };
  for (const l of pronte.slice(0, 6)) {
    const codice = codiceStanza(l.meet);
    const eta = adesso - Date.parse(l.inizio);
    let dati = null;
    if (codice) {
      try { dati = await chiamateStanza(token, codice, Date.parse(l.inizio) - 30 * 60e3); }
      catch (e) {
        console.log('aula meet', l.id, String(e?.message || e));
        if (e.status === 403 || e.status === 401) { await aDO(env, '/aula-impostazione', { chiave: 'meet_errore', valore: String(e.message).slice(0, 300) }); return { ...esito, errore: true }; }
        continue;
      }
      await aDO(env, '/aula-impostazione', { chiave: 'meet_errore', valore: null });
    }
    esito.controllate++;
    const ms = dati ? tempoInsieme(dati.sessioni, adesso) : 0;
    const minuti = Math.round(ms / 60e3);
    // a chiamate finite da 20 minuti (o dopo 12 ore) la durata non cambia più: la misura delle ore è chiusa
    const finita = (dati && dati.chiamate && !dati.inCorso && adesso - dati.ultimaFine >= SILENZIO) || eta >= ATTESA_MAX;
    // Lezione già contata: si continua solo a misurare la durata, che dà le ore (18/12/2026, «dopo 1,5 h risulta 2 ore»).
    if (l.verifica === 'ok') {
      await aDO(env, '/aula-lezione-verifica', { id: l.id, ...(dati ? { durata: minuti, persone: dati.persone || 0 } : {}), fine: finita });
      continue;
    }
    let stato = null;
    if (minuti >= MINUTI_LEZIONE) stato = 'ok';
    else if (dati && dati.chiamate && !dati.inCorso && adesso - dati.ultimaFine >= SILENZIO) stato = 'breve';
    else if (eta >= ATTESA_MAX) stato = dati && dati.chiamate ? 'breve' : 'ignota';
    if (!stato) { if (dati) await aDO(env, '/aula-lezione-verifica', { id: l.id, durata: minuti }); continue; }
    await aDO(env, '/aula-lezione-verifica', { id: l.id, verifica: stato, durata: minuti, persone: dati?.persone || 0, fine: finita || stato !== 'ok' });
    if (stato === 'ok') esito.contate++; else if (stato === 'breve') esito.brevi++; else esito.ignote++;
  }
  return esito;
}
