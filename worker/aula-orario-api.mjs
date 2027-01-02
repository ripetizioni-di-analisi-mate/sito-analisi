// Aula: orario prenotabile, parte del Worker (22/12/2026). Archivio e regole in worker/aula-orario.mjs.
//  - quadroOrario: i dati della voce «Orario» del pannello (/admin/aula), con gli impegni di Google Calendar;
//  - azioneOrario: le azioni di Carmine (togli o riapri un'ora, chiudi un giorno, orario base, annulla una prenotazione);
//  - apiOrarioStudente: /api/aula/orario (ore libere e prenotazioni dello studente), /prenota, /disdici, /proposta;
//  - spostamento (25/12/2026): `orario-sposta` è l'azione di Carmine (trascinamento nel pannello), `/proposta` la risposta dello
//    studente (conferma o rifiuta), `proposteScadute` chiude nel calendario le proposte rimaste senza risposta;
//  - inserimento a mano (26/12/2026): `orario-aggiungi` (lezione individuale o di gruppo, un giorno solo oppure ogni settimana) e
//    `orario-fisso-togli`; `eventiMancanti` mette nel calendario le lezioni inserite da Carmine che non hanno ancora l'evento;
// Le ore prenotate e non disdette si contano come fatte dal cron dell'Aula (verificaLezioniMeet → /aula-orario-attiva).
// Ogni prenotazione diventa un evento nel Google Calendar di Carmine (così la vede anche dal telefono e l'ora
// risulta occupata per il calendario a pagamento); con la disdetta l'evento si cancella.
import { componiEmail, inviaEmailResend } from './email.mjs';
import { destinatariAvvisi } from './avvisi-carmine.mjs';
import { google, occupatoGoogle, tokenGoogle } from './prenotazioni.mjs';
import { chiaveDa, chiaveValida, istanteDa, quandoOra } from './aula-orario.mjs';
import { materia } from '../src/data/materie.ts';

const ORA_MS = 3600 * 1000;
const SITO = 'https://ripetizionidianalisi.com';
const calendario = (env) => encodeURIComponent(env.GOOGLE_CALENDARIO || 'primary');
const registra = (dove) => (e) => { console.log('aula orario ' + dove, String(e?.message || e)); return null; };

// Ore occupate nel calendario Google di Carmine, come chiavi; senza collegamento l'elenco è vuoto.
async function impegniGoogle(env, aDO, da, a) {
  if (!(await tokenGoogle(env, aDO).catch(() => null))) return [];
  const busy = await occupatoGoogle(env, aDO, da, a);
  const chiavi = new Set();
  for (const b of busy) for (let t = Math.floor(b.inizio / ORA_MS) * ORA_MS; t < b.fine; t += ORA_MS) chiavi.add(chiaveDa(Math.max(t, b.inizio)));
  return [...chiavi];
}
async function creaEvento(env, aDO, p, nome, docente) {
  const g = p.k.slice(0, 10), h = Number(p.k.slice(11, 13)), due = (n) => String(n).padStart(2, '0');
  const ev = await google(env, aDO, 'POST', `/calendars/${calendario(env)}/events`, {
    summary: `Lezione · ${nome}${p.corso ? '' : ' (prova GM)'}`,
    description: `Lezione individuale${p.corso?.materia ? ' di ' + p.corso.materia : ''} ${docente ? 'inserita da te nell’Orario dell’Aula' : 'prenotata dallo studente dal suo account'}, senza pagamento.`
      + (p.corso?.meet ? `\nStanza: ${p.corso.meet}` : '') + `\nOrario dell'Aula: ${SITO}/admin/aula#orario`,
    location: p.corso?.meet || undefined,
    start: { dateTime: `${g}T${due(h)}:00:00`, timeZone: 'Europe/Rome' },
    end: { dateTime: `${g}T${due(h + 1)}:00:00`, timeZone: 'Europe/Rome' },
    reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 10 }] },
  });
  return ev.id || null;
}
const togliEvento = (env, aDO, id) => (id ? google(env, aDO, 'DELETE', `/calendars/${calendario(env)}/events/${encodeURIComponent(id)}`).catch(registra('evento')) : null);
// Evento della lezione portato in un'altra ora. `attesa` = lo studente non ha ancora risposto alla proposta di spostamento.
const spostaEvento = (env, aDO, x, attesa) => {
  if (!x.evento) return null;
  const g = x.k.slice(0, 10), h = Number(x.k.slice(11, 13)), due = (n) => String(n).padStart(2, '0');
  return google(env, aDO, 'PATCH', `/calendars/${calendario(env)}/events/${encodeURIComponent(x.evento)}`, {
    summary: `Lezione · ${x.titolo}${x.prova ? ' (prova GM)' : ''}${attesa ? ' · da confermare' : ''}`,
    start: { dateTime: `${g}T${due(h)}:00:00`, timeZone: 'Europe/Rome' },
    end: { dateTime: `${g}T${due(h + 1)}:00:00`, timeZone: 'Europe/Rome' },
  }).catch(registra('evento'));
};
// Lezioni inserite da Carmine nell'Orario (a mano o da una ripetizione settimanale) senza evento nel calendario: lo crea adesso.
// Chiamata subito dopo l'inserimento e a ogni giro del cron (daCalendario di /aula-orario-attiva). Senza Google collegato non fa nulla.
export async function eventiMancanti(env, aDO, lista) {
  if (!lista?.length || !(await tokenGoogle(env, aDO).catch(() => null))) return 0;
  let fatti = 0;
  for (const p of lista) {
    const evento = await creaEvento(env, aDO, p, p.nome || 'studente', true).catch(registra('evento'));
    if (!evento) break; // Google non risponde: si riprova al prossimo giro
    await aDO(env, '/aula-orario-evento', { id: p.id, evento });
    fatti++;
  }
  return fatti;
}
const GIORNI_SETT = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const oraDue = (h) => String(h).padStart(2, '0') + ':00';
// «mercoledì 13 gennaio, 15:00-17:00» per una lezione di più ore
const quandoOre = (k, ore) => quandoOra(k).replace(/-\d{2}:00$/, '-' + oraDue(Number(k.slice(11, 13)) + ore));
const ACCOUNT = ['Apri il tuo account', SITO + '/account#prenota-lezione'];
const saluto = (x) => `Ciao${x.nome ? ' ' + x.nome : ''},`;
// A Carmine: la risposta dello studente a uno spostamento (EMAIL_AVVISI; senza il segreto non parte nulla).
async function avvisoRisposta(env, r) {
  const x = r.prenotazione, chi = [x.nome, x.cognome].filter(Boolean).join(' ') || x.email || 'Lo studente';
  const oggetto = r.accettata ? `${chi} ha confermato lo spostamento` : `${chi} ha rifiutato lo spostamento`;
  const righe = r.accettata ? [`La lezione è confermata per ${quandoOra(x.k)}.`, `L’ora di prima, ${quandoOra(x.prima)}, è di nuovo libera.`]
    : r.annullata ? [`La proposta era ${quandoOra(x.proposta)}.`, 'L’ora di prima era già passata, quindi la lezione è annullata.']
      : [`La lezione resta ${quandoOra(x.k)}.`, `L’ora proposta, ${quandoOra(x.proposta)}, è di nuovo libera.`];
  for (const a of destinatariAvvisi(env)) await email(env, a, oggetto, righe, ['Apri l’Orario', SITO + '/admin/aula#orario']);
}
// Giro del cron: proposte rimaste senza risposta e tornate nell'ora di prima (/aula-orario-attiva → tornate).
export async function proposteScadute(env, aDO, tornate) {
  for (const x of tornate || []) {
    await spostaEvento(env, aDO, x, false);
    await email(env, x.email, 'La lezione resta ' + quandoOra(x.k), [saluto(x), `la proposta di spostare la lezione a ${quandoOra(x.proposta)} è rimasta senza risposta.`,
      `La lezione resta quindi ${quandoOra(x.k)}, come l’avevi prenotata.`], ACCOUNT).catch(registra('email'));
  }
}
async function email(env, a, oggetto, righe, tasto, lingua = 'it') {
  if (!a) return false;
  const messaggio = componiEmail({ lingua, subject: oggetto, categoria: lingua === 'fr' ? 'Classe virtuelle' : 'Aula', righe, pulsante: tasto });
  return (await inviaEmailResend(env, a, messaggio, undefined, 'aula')).ok;
}

// ---------- pannello di Carmine ----------
export async function quadroOrario(env, aDO) {
  const q = await aDO(env, '/aula-orario-quadro', {});
  const impegni = await impegniGoogle(env, aDO, q.da, q.a).catch(registra('impegni'));
  const pagate = q.pagate.map((l) => ({ ...l, materia: materia(l.materia)?.titolo || l.materia }));
  return { ...q, pagate, impegni: impegni || [], google: impegni !== null };
}
export async function azioneOrario(env, aDO, azione, c, ctx) {
  switch (azione) {
    case 'orario-slot': return aDO(env, '/aula-orario-slot', { k: String(c.k || ''), stato: c.stato === 'aperto' || c.stato === 'chiuso' ? c.stato : '' });
    case 'orario-giorno': return aDO(env, '/aula-orario-giorno', { g: String(c.g || ''), chiudi: Boolean(c.chiudi) });
    case 'orario-base': return aDO(env, '/aula-orario-base', { base: c.base, aperto: c.aperto, regole: c.regole });
    case 'orario-sposta': { // la lezione trascinata su un'altra ora: resta fissata lì e lo studente conferma o rifiuta dal suo account
      const k = String(c.k || '');
      if (!chiaveValida(k)) return { errore: 'Scegli un’ora.' };
      const impegni = await impegniGoogle(env, aDO, istanteDa(k), istanteDa(k) + ORA_MS).catch(registra('impegni'));
      if (impegni?.includes(k)) return { errore: 'In quell’ora c’è un impegno nel tuo Google Calendar.' };
      const r = await aDO(env, '/aula-orario-sposta', { id: String(c.id || ''), k });
      if (!r.ok) return { errore: { tardi: 'La lezione è già cominciata: non si sposta più.', passata: 'Quell’ora è già passata.', occupata: 'Quell’ora è già occupata.',
        uguale: 'La lezione è già in quell’ora.' }[r.motivo] || 'Prenotazione non trovata.' };
      const x = r.prenotazione;
      const messaggio = r.ritirata
        ? email(env, x.email, 'La lezione resta ' + quandoOra(x.k), [saluto(x), `la proposta di spostare la lezione a ${quandoOra(x.proposta)} è stata ritirata da Carmine.`,
          `La lezione resta ${quandoOra(x.k)}.`], ACCOUNT)
        : email(env, x.email, 'Proposta di spostamento della lezione', [saluto(x), `Carmine propone di spostare la lezione di ${quandoOra(x.prima)} a ${quandoOra(x.k)}.`,
          'Dal tuo account confermi o rifiuti la proposta.',
          istanteDa(x.prima) > Date.now() ? 'Se rifiuti, la lezione resta nell’ora di prima.' : 'L’ora di prima è già passata: se rifiuti, la lezione viene annullata.'],
        ['Rispondi alla proposta', SITO + '/account#prenota-lezione']);
      ctx.waitUntil(Promise.all([spostaEvento(env, aDO, x, !r.ritirata), messaggio.catch(registra('email'))]));
      return { ok: true, ritirata: Boolean(r.ritirata) };
    }
    case 'orario-aggiungi': { // inserimento a mano: lezione individuale (vale come una prenotazione) o lezione di gruppo (solo nell'Aula)
      const tipo = c.tipo === 'gruppo' ? 'gruppo' : 'individuale';
      const r = await aDO(env, '/aula-orario-inserisci', { tipo, corso: String(c.corso || ''), studente: String(c.studente || ''), g: String(c.g || ''), h: Number(c.h), ore: Number(c.ore) || 1, ripete: Boolean(c.ripete) });
      if (!r.ok) return { errore: { ora: 'Scegli giorno e ora.', passata: 'Quell’ora è già passata.', corso: tipo === 'gruppo' ? 'Gruppo non trovato.' : 'Studente non trovato fra gli individuali attivi.',
        occupata: 'Alle ' + oraDue(Number(String(r.k || '').slice(11, 13))) + ' c’è già un’altra lezione.' }[r.motivo] || 'Non sono riuscito ad aggiungerla.' };
      if (tipo === 'gruppo') return { ok: true, conflitti: r.conflitti || [] };
      const x = r.studente, mat = r.corso.materia ? ' di ' + r.corso.materia : '', primo = r.g + 'T' + String(r.h).padStart(2, '0');
      const fine = 'Un’ora fissata e non disdetta conta come lezione svolta.';
      const messaggio = r.ripete
        ? email(env, x.email, `Lezione fissata ogni ${GIORNI_SETT[new Date(r.g + 'T12:00:00Z').getUTCDay()]} alle ${oraDue(r.h)}`, [saluto(x),
          `Carmine ha fissato la lezione${mat} ogni settimana, a partire da ${quandoOre(primo, r.ore)}.`,
          'Le lezioni compaiono nel tuo account. All’ora della lezione si entra dal tasto «Entra in lezione».',
          'Se una settimana hai un imprevisto, quella lezione si disdice dal tuo account fino all’inizio. ' + fine], ACCOUNT)
        : email(env, x.email, 'Lezione fissata: ' + quandoOre(primo, r.ore), [saluto(x), `Carmine ha fissato la lezione${mat} per ${quandoOre(primo, r.ore)}.`,
          'All’ora della lezione si entra dal tasto «Entra in lezione» del tuo account.',
          'Se hai un imprevisto, la lezione si disdice dal tuo account fino all’inizio. ' + fine], ACCOUNT);
      const nome = [x.nome, x.cognome].filter(Boolean).join(' ');
      ctx.waitUntil(Promise.all([eventiMancanti(env, aDO, r.nuove.map((n) => ({ ...n, nome, corso: r.corso }))).catch(registra('eventi')), messaggio.catch(registra('email'))]));
      return { ok: true, saltate: r.saltate || [] };
    }
    case 'orario-fisso-togli': { // lezione di gruppo tolta (quel giorno o da lì in poi), oppure ripetizione individuale fermata
      const r = await aDO(env, '/aula-orario-fisso-togli', { id: String(c.id || ''), g: String(c.g || ''), tutte: Boolean(c.tutte) });
      if (!r.ok) return { errore: 'Questa voce non c’è più.' };
      if (r.tipo === 'individuale') {
        const x = r.studente, n = r.annullate.length;
        ctx.waitUntil(Promise.all([...r.annullate.map((p) => togliEvento(env, aDO, p.evento)),
          email(env, x.email, 'Lezione settimanale tolta', [saluto(x), `la lezione fissa del ${GIORNI_SETT[r.gs]} alle ${oraDue(r.h)} è stata tolta da Carmine`
            + (n ? `, a partire da ${quandoOra(r.annullate[0].k)}.` : '.'), 'Dal tuo account puoi prenotare un’altra ora.'], ['Prenota un’altra ora', SITO + '/account#prenota-lezione']).catch(registra('email'))]));
        return { ok: true, annullate: n };
      }
      return { ok: true };
    }
    case 'orario-disdici': {
      const r = await aDO(env, '/aula-orario-disdici', { id: String(c.id || ''), docente: true });
      if (!r.ok) return { errore: r.motivo === 'tardi' ? 'L’ora è già cominciata: la lezione si annulla dal registro.' : 'Prenotazione non trovata.' };
      const p = r.prenotazione;
      ctx.waitUntil(Promise.all([togliEvento(env, aDO, p.evento),
        email(env, p.email, 'Lezione annullata: ' + quandoOra(p.k), [`Ciao${p.nome ? ' ' + p.nome : ''},`, `la lezione di ${quandoOra(p.k)} è stata annullata da Carmine.`,
          'Dal tuo account puoi prenotare un’altra ora.'], ['Prenota un’altra ora', SITO + '/account#prenota-lezione']).catch(registra('email'))]));
      return { ok: true };
    }
  }
  return { errore: 'Azione non riconosciuta.' };
}

// ---------- studente ----------
// io = account collegato (con io.gm), id = scheda dello studente nell'Aula (stessa email), oppure null.
export async function apiOrarioStudente(req, env, ctx, p, { aDO, json, io, id, privato }) {
  if (!io) return json({ errore: 'accesso' }, 401, privato);
  const chi = { studente: id || null, email: io.email, gm: Boolean(io.gm) };
  if (p === '/api/aula/orario') {
    const d = await aDO(env, '/aula-orario-liberi', chi);
    if (!d.attivo) return json({ attivo: false }, 200, privato);
    // le ore con un impegno nel calendario di Carmine non sono prenotabili
    if (d.liberi.length) {
      const impegni = await impegniGoogle(env, aDO, istanteDa(d.liberi[0]), istanteDa(d.liberi.at(-1)) + ORA_MS).catch(registra('impegni'));
      if (impegni?.length) { const occ = new Set(impegni); d.liberi = d.liberi.filter((k) => !occ.has(k)); }
    }
    return json(d, 200, privato);
  }
  if (req.method !== 'POST') return null;
  const c = await req.json().catch(() => ({}));
  if (p === '/api/aula/orario/prenota') {
    const k = String(c.k || '');
    if (!chiaveValida(k)) return json({ errore: 'Scegli un’ora.' }, 400, privato);
    const impegni = await impegniGoogle(env, aDO, istanteDa(k), istanteDa(k) + ORA_MS).catch(registra('impegni'));
    if (impegni?.includes(k)) return json({ errore: 'Quest’ora non è più libera. Scegline un’altra.', occupata: true }, 409, privato);
    const nome = (io.nome || '').trim() || io.email;
    const r = await aDO(env, '/aula-orario-prenota', { ...chi, k, corso: String(c.corso || ''), nome });
    if (!r.ok) return json({ errore: r.motivo === 'occupata' ? 'Quest’ora non è più libera. Scegline un’altra.' : r.motivo === 'passata' ? 'Quest’ora è già passata.'
      : r.motivo === 'prima' ? 'Fino al primo pagamento puoi avere una sola lezione prenotata alla volta.'
      : r.motivo === 'troppe' ? 'Hai già molte lezioni prenotate: prima di prenotarne altre scrivi a Carmine.' : 'La prenotazione delle lezioni non è attiva per il tuo account.', occupata: r.motivo === 'occupata' }, r.motivo === 'accesso' ? 403 : 409, privato);
    // l'evento nel calendario di Carmine: se Google non risponde la prenotazione resta valida
    const evento = await creaEvento(env, aDO, r, nome).catch(registra('evento'));
    if (evento) await aDO(env, '/aula-orario-evento', { id: r.id, evento });
    if (c.lingua === 'fr') {
      const debut = istanteDa(k);
      const horaire = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Rome', weekday: 'long', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' }).formatRange(debut, debut + ORA_MS);
      ctx.waitUntil(email(env, io.email, 'Cours réservé · ' + horaire, [
        `Ton cours${r.corso?.materia ? ' « ' + r.corso.materia + ' »' : ''} est réservé pour le ${horaire} (heure de Rome).`,
        'À l’heure prévue, clique sur « Rejoindre le cours » dans ton compte.',
        'Tu peux annuler ta réservation depuis ton compte jusqu’au début du cours. Toute séance réservée et non annulée est considérée comme effectuée.',
      ], ['Accéder à mon compte', SITO + '/fr/account#prenota-lezione'], 'fr').catch(registra('email')));
    } else ctx.waitUntil(email(env, io.email, 'Lezione prenotata: ' + quandoOra(k), [`La lezione${r.corso?.materia ? ' di ' + r.corso.materia : ''} è prenotata per ${quandoOra(k)}.`,
      'All’ora della lezione si entra dal tasto «Entra in lezione» del tuo account.',
      'La prenotazione si disdice dal tuo account fino all’inizio della lezione. Un’ora prenotata e non disdetta conta come lezione svolta.'],
    ['Apri il tuo account', SITO + '/account#prenota-lezione']).catch(registra('email')));
    return json({ ok: true, id: r.id, k }, 200, privato);
  }
  if (p === '/api/aula/orario/proposta') { // risposta alla proposta di spostamento di Carmine
    const r = await aDO(env, '/aula-orario-proposta', { ...chi, id: String(c.id || ''), accetta: c.accetta === true });
    if (!r.ok) return json({ errore: 'La proposta non c’è più.' }, 409, privato);
    const x = r.prenotazione;
    ctx.waitUntil(Promise.all([Promise.resolve(r.annullata ? togliEvento(env, aDO, x.evento) : spostaEvento(env, aDO, x, false)), avvisoRisposta(env, r).catch(registra('avviso'))]));
    return json({ ok: true, k: x.k, esito: r.accettata ? 'accettata' : r.annullata ? 'annullata' : 'tornata' }, 200, privato);
  }
  if (p === '/api/aula/orario/disdici') {
    const r = await aDO(env, '/aula-orario-disdici', { ...chi, id: String(c.id || '') });
    if (!r.ok) return json({ errore: r.motivo === 'tardi' ? 'La lezione è già cominciata: non si può più disdire.' : 'Prenotazione non trovata.' }, 409, privato);
    ctx.waitUntil(Promise.resolve(togliEvento(env, aDO, r.prenotazione.evento)));
    return json({ ok: true }, 200, privato);
  }
  return null;
}
