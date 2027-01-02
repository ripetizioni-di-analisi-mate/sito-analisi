// Dashboard → Email e risposte → «Messaggi» e «Registro degli invii» (27/12/2026, richiesta di Carmine).
// Quadro dei messaggi, salvataggio di regole e testi (worker/email-regole.mjs), anteprima, prova a Carmine e
// «Manda ora»: lo stesso messaggio parte subito a un numero scelto di persone, a blocchi di 100 (Resend, invio batch).
// Un invio è un «lotto»: la dashboard chiede un blocco alla volta e, se la pagina si chiude a metà, si riprende o si
// ferma da lì. Un blocco senza risposta certa si ritenta con lo stesso testo e la stessa chiave: niente doppioni.
// Restano sempre fuori gli account sospesi e chi ha disattivato quelle email; l'offerta va solo a chi ha dato il consenso.
import { intestazioniDisiscrizione, inviaEmailResend, mittenteEmail, SITO_EMAIL, tettoEmail } from './email.mjs';
import { destinatariAvvisi } from './avvisi-carmine.mjs';
import { componiPromemoria } from './promemoria.mjs';
import { componiAvvisoLega } from './avvisi-lega.mjs';
import { fotografiaLega } from './sfide.mjs';
import { settimanaDi } from './livelli.mjs';
import { componiSaluto, DESTINATARI_ORA, mittenteSaluto, RISPONDI_A, salutiGiaAvuti, TIPO_SALUTO } from './saluto-iscritti.mjs';
import { candidatiOfferta24h, componiOfferta24h, consensi, DURATA, linkOfferta, MATERIA_TUTTE, percentualeValida } from './offerta-nuovi-iscritti.mjs';
import { registraInviiEmail, storicoEmail } from './storico-email.mjs';
import { flussoAttivo, SALITA } from './email-automatiche.mjs';
import { componiAuguri, daChiave, dataRoma, FESTE, festaDiOggi, festaVicina, lingueFesta, occasione, TIPO_AUGURI } from './auguri.mjs';
import {
  chiaviTesti, CON_SESSIONE, controllaTesto, FASI_STUDIO, leggiRegole, leggiTesti, MESSAGGI, paragrafi, regoleDiPartenza, riempi,
  salvaRegole, salvaTesto, testoOriginale, togliTesto, ULTIMA_ATTIVITA,
} from './email-regole.mjs';

const GIORNO = 86400000;
const BLOCCO = 100;              // email per richiesta, il massimo di Resend
const PRESO = 45000;             // un blocco in lavorazione non si prende due volte
const CHIAVE_VALIDA = 23 * GIORNO / 24; // Resend riconosce la stessa chiave per 24 ore
const ASSENZE = [2, 7, 30];
// Nomi nel registro degli invii (TIPI_EMAIL in worker/storico-email.mjs).
const TIPO_REGISTRO = { studio: 'studio', saluto: 'saluto', lega: 'lega', offerta: 'offerta-24h', auguri: TIPO_AUGURI };
const giornoDi = (t) => new Date(t).toISOString().slice(0, 10);
const errore = (testo, altro = {}) => ({ errore: testo, ...altro });

export function creaTabelleOra(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS email_ora_lotti (
      id TEXT PRIMARY KEY, tipo TEXT NOT NULL, creato INTEGER NOT NULL, scelta TEXT, percentuale INTEGER,
      preso INTEGER NOT NULL DEFAULT 0, chiuso INTEGER
    );
    CREATE TABLE IF NOT EXISTS email_ora (
      lotto TEXT NOT NULL, n INTEGER NOT NULL, email TEXT NOT NULL, stato TEXT NOT NULL DEFAULT 'attesa',
      blocco INTEGER, iniziato INTEGER, payload TEXT, codice TEXT, PRIMARY KEY (lotto, n)
    );
    CREATE INDEX IF NOT EXISTS email_ora_stato ON email_ora (lotto, stato, n);
  `);
}

// ---------- a chi si può mandare ----------
const GRUPPI = {
  studio: ASSENZE.map((g) => ['a' + g, `Chi non entra da almeno ${g} giorni`]),
  saluto: [10, 30, 90].map((g) => ['i' + g, `Iscritti negli ultimi ${g} giorni che non lo hanno ancora ricevuto`]),
  lega: [['settimana', 'Studenti nella lega di questa settimana']],
  offerta: [['recenti', 'Iscritti negli ultimi 10 giorni senza materie, con il consenso']],
  auguri: [['tutti', 'Tutti gli iscritti al sito']],
};
const ELENCO = 'elenco';

// Righe { email, nome, lingua, … } di chi può ricevere il messaggio adesso, da chi è arrivato più di recente.
function platea(ar, tipo, gruppo, ora) {
  if (gruppo !== ELENCO && !GRUPPI[tipo].some(([id]) => id === gruppo)) return null;
  const n = Number(String(gruppo).slice(1)) || 0;
  if (tipo === 'studio') {
    return ar.righe(`SELECT u.email, u.nome, u.lingua, u.exp, s.materia, s.argomento, ${ULTIMA_ATTIVITA} AS ultima
      FROM utenti u ${CON_SESSIONE} WHERE u.hash IS NOT NULL AND u.sospeso IS NULL AND COALESCE(u.promemoria, 1) = 1
      AND ${ULTIMA_ATTIVITA} <= ? ORDER BY ultima DESC, u.email`, gruppo === ELENCO ? ora : ora - n * GIORNO);
  }
  if (tipo === 'saluto') {
    return ar.righe(`SELECT u.email, u.nome, u.lingua FROM utenti u WHERE ${DESTINATARI_ORA} AND u.creato >= ?
      ORDER BY u.creato DESC, u.email`, gruppo === ELENCO ? '' : new Date(ora - n * GIORNO).toISOString());
  }
  if (tipo === 'lega') {
    return ar.righe(`SELECT u.email, u.nome, u.lingua FROM leghe l JOIN utenti u ON u.email = l.email
      WHERE l.settimana = ? AND u.hash IS NOT NULL AND u.sospeso IS NULL AND COALESCE(u.avvisi_lega, u.promemoria, 1) = 1
      ORDER BY l.entrato DESC, u.email`, settimanaDi()[0]);
  }
  // Auguri: ogni iscritto, anche chi ha comprato. Si disattivano insieme ai promemoria.
  if (tipo === 'auguri') {
    return ar.righe(`SELECT u.email, u.nome, u.lingua FROM utenti u WHERE u.hash IS NOT NULL AND u.sospeso IS NULL
      AND COALESCE(u.promemoria, 1) = 1 ORDER BY u.creato DESC, u.email`);
  }
  return candidatiOfferta24h(ar, ora);
}

// Auguri di una festa: una volta sola per persona, contando l'invio automatico e «Manda ora». Le feste solo italiane
// non vanno a chi usa il sito in un'altra lingua. fermati: anche chi è rimasto fuori da un invio fermato da Carmine.
function plateaAuguri(ar, righe, { festa, chiave }, fermati = false) {
  const avuti = new Set(ar.righe(`SELECT e.email FROM email_ora e JOIN email_ora_lotti l ON l.id = e.lotto
    WHERE l.tipo = 'auguri' AND l.scelta = ? AND e.stato IN ('attesa', 'invio', 'inviata', 'incerta'${fermati ? ", 'annullata'" : ''})`, chiave).map((r) => r.email));
  const lingue = lingueFesta(festa);
  return righe.filter((r) => !avuti.has(r.email) && lingue.includes(['en', 'es', 'de', 'fr'].includes(r.lingua) ? r.lingua : 'it'));
}

const ricevutaDaPoco = (ar, ora) => new Set(ar.righe("SELECT DISTINCT email FROM email_inviate WHERE inviato > ? AND tipo != 'prova'", ora - GIORNO).map((r) => r.email));

// Gli auguri hanno un posto loro: non entrano nel tetto del giorno e non lo consumano.
function limiti(ar, ora) {
  const oggi = giornoDi(ora);
  const inviate = ar.riga("SELECT COUNT(*) AS n FROM email_inviate WHERE inviato >= ? AND tipo NOT IN ('prova', 'auguri')", Date.parse(oggi))?.n || 0;
  const tetto = tettoEmail(ar.env);
  return { inviate, tetto, restano: Math.max(0, tetto - inviate), consiglio: SALITA[oggi] ? Math.max(0, SALITA[oggi] - inviate) : null };
}

// ---------- lotti ----------
const lottoDi = (ar, id) => ar.riga('SELECT * FROM email_ora_lotti WHERE id = ?', String(id || ''));
function statoLotto(ar, l) {
  const per = Object.fromEntries(ar.righe('SELECT stato, COUNT(*) AS n FROM email_ora WHERE lotto = ? GROUP BY stato', l.id).map((r) => [r.stato, r.n]));
  return {
    id: l.id, tipo: l.tipo, creato: l.creato, chiuso: Boolean(l.chiuso),
    totale: Object.values(per).reduce((a, b) => a + b, 0), inviate: per.inviata || 0, saltate: per.saltata || 0,
    errori: per.errore || 0, incerte: per.incerta || 0, annullate: per.annullata || 0, restano: (per.attesa || 0) + (per.invio || 0),
  };
}
const lottoAperto = (ar) => ar.riga('SELECT * FROM email_ora_lotti WHERE chiuso IS NULL ORDER BY creato DESC LIMIT 1');
function chiudiSeFinito(ar, l, ora) {
  if (ar.riga("SELECT 1 AS x FROM email_ora WHERE lotto = ? AND stato IN ('attesa', 'invio') LIMIT 1", l.id)) return;
  ar.sql.exec('UPDATE email_ora_lotti SET chiuso = ? WHERE id = ?', ora, l.id);
  l.chiuso = ora;
}

// Quale testo, per «Riprendi lo studio»: quello adatto ai giorni di assenza di ognuno, oppure uno scelto.
function sceltaStudio(x) {
  if (!x || x === 'assenza') return null;
  const m = /^(\d)\/(\d{1,2})$/.exec(x);
  return m && testoOriginale(`studio/it/${m[1]}/${m[2]}`) ? { fase: Number(m[1]), n: Number(m[2]) } : undefined;
}

function prepara(ar, c, ora) {
  if (!Object.hasOwn(GRUPPI, c.tipo)) return errore('Messaggio non valido.');
  if (!ar.env.RESEND_API_KEY) return errore('Invio non disponibile: manca la chiave di Resend.');
  if (lottoAperto(ar)) return errore('C’è un invio rimasto a metà: prima va continuato o fermato.');
  if (c.tipo === 'studio' && sceltaStudio(c.scelta) === undefined) return errore('Messaggio non trovato.');
  if (c.tipo === 'auguri' && !FESTE.includes(c.scelta)) return errore('Scegli la festa.');
  let righe = platea(ar, c.tipo, c.gruppo, ora);
  if (!righe) return errore('Gruppo non valido.');
  const festa = c.tipo === 'auguri' ? occasione(c.scelta, ora) : null;
  if (festa) righe = plateaAuguri(ar, righe, festa);
  if (c.gruppo === ELENCO) {
    const scelti = new Set((Array.isArray(c.emails) ? c.emails : []).map(String));
    righe = righe.filter((r) => scelti.has(r.email));
  }
  if (c.salta !== false && !festa) {
    const recenti = ricevutaDaPoco(ar, ora);
    righe = righe.filter((r) => !recenti.has(r.email));
  }
  const quante = c.gruppo === ELENCO ? righe.length : Math.trunc(Number(c.quante));
  if (!(quante >= 1) && c.gruppo !== ELENCO) return errore('Scrivi a quante persone mandare il messaggio.');
  if (!righe.length && festa) return errore('Questi auguri sono già arrivati a tutti quelli che si possono raggiungere.');
  if (!righe.length) return errore(c.salta !== false ? 'Nessuno a cui mandarlo: chi c’è ha già ricevuto un’email nelle ultime 24 ore.' : 'In questo gruppo non c’è nessuno a cui mandarlo.');
  righe = righe.slice(0, quante);
  const { restano, tetto } = limiti(ar, ora);
  if (!festa && righe.length > restano) return errore(`Oggi si possono mandare ancora ${restano} email, su ${tetto} al giorno.`);
  const percentuale = c.tipo === 'offerta' ? percentualeValida(leggiRegole(ar, 'offerta').sconto) : null;
  const l = nuovoLotto(ar, c.tipo, righe, ora, { scelta: festa ? festa.chiave : c.tipo === 'studio' ? c.scelta || 'assenza' : null, percentuale });
  return { ok: true, lotto: statoLotto(ar, l) };
}

function nuovoLotto(ar, tipo, righe, ora, { id = crypto.randomUUID(), scelta = null, percentuale = null } = {}) {
  const l = { id, tipo, creato: ora, chiuso: null };
  ar.sql.exec('DELETE FROM email_ora WHERE lotto IN (SELECT id FROM email_ora_lotti WHERE chiuso < ?)', ora - 91 * GIORNO);
  ar.sql.exec('DELETE FROM email_ora_lotti WHERE chiuso < ?', ora - 91 * GIORNO);
  ar.sql.exec('INSERT INTO email_ora_lotti (id, tipo, creato, scelta, percentuale) VALUES (?, ?, ?, ?, ?)', l.id, tipo, ora, scelta, percentuale);
  ar.sql.exec(`INSERT INTO email_ora (lotto, n, email) SELECT ?, key, value FROM json_each(?)`, l.id, JSON.stringify(righe.map((r) => r.email)));
  return l;
}

// Auguri: il mittente è Carmine e le risposte arrivano in «Risposte», come per il saluto.
const auguri = (u, festa, linkNo, testi) => {
  const mail = componiAuguri(u, festa, linkNo, testi, { paragrafi, riempi });
  return mail && { ...mail, reply_to: RISPONDI_A };
};

// Compone il messaggio per ogni riga del blocco: [{ n, email, mail }]; chi non può più riceverlo manca dal risultato.
async function componiBlocco(ar, l, righe, firmaToken, ora) {
  const possibili = new Map(platea(ar, l.tipo, ELENCO, ora).map((r) => [r.email, r]));
  const testi = leggiTesti(ar), posizioni = new Map();
  let catalogo = {};
  try { catalogo = JSON.parse(ar.riga("SELECT valore FROM email_config WHERE chiave = 'catalogo-domande'")?.valore || '{}'); } catch { /* si usa la teoria */ }
  const scade = ora + DURATA, festa = l.tipo === 'auguri' ? daChiave(l.scelta) : null;
  const [scopo, percorso] = l.tipo === 'lega' ? ['avvisi-lega', '/lega/avvisi/disattiva']
    : l.tipo === 'offerta' ? ['offerte-email', '/email/disattiva'] : ['promemoria', '/promemoria/disattiva'];
  const pronte = [];
  for (const r of righe) {
    const u = possibili.get(r.email);
    if (!u) continue;
    const linkNo = `${SITO_EMAIL}${percorso}?t=${encodeURIComponent(await firmaToken(ar.env, { scopo, r: u.email, l: u.lingua }))}`;
    let mail, codice = null;
    if (l.tipo === 'studio') {
      const m = componiPromemoria({
        ...u, inviati: ar.riga('SELECT COUNT(*) AS n FROM promemoria WHERE email = ?', u.email)?.n || 0,
        giorni: Math.floor(ora / GIORNO) - Math.floor((u.ultima || ora) / GIORNO),
      }, catalogo, linkNo, { testi, ultimo: null, scelta: sceltaStudio(l.scelta) });
      mail = { subject: m.oggetto, html: m.html, text: m.testo };
    } else if (l.tipo === 'saluto') mail = componiSaluto(u, linkNo, testi.saluto);
    else if (festa) {
      mail = auguri(u, festa, linkNo, testi);
      if (!mail) continue;
    } else if (l.tipo === 'lega') {
      if (!posizioni.has(u.email)) {
        const cl = fotografiaLega(ar, u.email);
        cl?.membri.forEach((m, i) => posizioni.set(m.email, { lega: cl.lega, a: i + 1 }));
      }
      const p = posizioni.get(u.email);
      if (!p) continue;
      mail = componiAvvisoLega({ ...u, ...p }, linkNo, testi);
    } else {
      codice = crypto.randomUUID();
      mail = componiOfferta24h(u, { percentuale: l.percentuale, scade, link: linkOfferta(codice, u.lingua), disattiva: linkNo, testi });
    }
    const from = l.tipo === 'saluto' || festa ? mittenteSaluto(mittenteEmail(ar.env)) : mittenteEmail(ar.env);
    pronte.push({ n: r.n, email: u.email, codice, scade, mail: { from, to: [u.email], ...mail, headers: intestazioniDisiscrizione(linkNo) } });
  }
  return pronte;
}

// Prenota chi sta per ricevere: il cron non manda lo stesso saluto e lo sconto è valido quando arriva l'email.
function prenota(ar, l, r, ora) {
  if (l.tipo === 'saluto') {
    ar.sql.exec(`INSERT INTO email_automatiche (id, email, tipo, evento, materia, prossimo, scadenza, stato, iniziato) VALUES (?, ?, ?, 'iscrizione', '', ?, ?, 'ora', ?)
      ON CONFLICT(email, tipo, evento) DO UPDATE SET stato = 'ora', iniziato = excluded.iniziato`, crypto.randomUUID(), r.email, TIPO_SALUTO, ora, ora + GIORNO, ora);
  } else if (l.tipo === 'offerta') {
    ar.sql.exec('INSERT OR IGNORE INTO promozioni_email (id, email, materia, percentuale, scade) VALUES (?, ?, ?, ?, ?)', r.codice, r.email, MATERIA_TUTTE, l.percentuale, r.scade);
  }
}
// L'email non è partita di sicuro: si torna a prima.
function libera(ar, l, r) {
  if (l.tipo === 'saluto') ar.sql.exec("DELETE FROM email_automatiche WHERE email = ? AND tipo = ? AND stato = 'ora'", r.email, TIPO_SALUTO);
  else if (l.tipo === 'offerta' && r.codice) ar.sql.exec('DELETE FROM promozioni_email WHERE id = ?', r.codice);
}
function partita(ar, l, r, ora) {
  if (l.tipo === 'saluto') ar.sql.exec("UPDATE email_automatiche SET stato = 'inviata', inviato = ? WHERE email = ? AND tipo = ? AND stato = 'ora'", ora, r.email, TIPO_SALUTO);
  else if (l.tipo === 'studio') {
    ar.sql.exec('INSERT OR IGNORE INTO promemoria (email, giorno) VALUES (?, ?)', r.email, giornoDi(ora));
    ar.sql.exec('DELETE FROM promemoria_coda WHERE email = ?', r.email);
  }
}

async function inviaBlocco(ar, id, firmaToken) {
  const ora = Date.now(), l = lottoDi(ar, id);
  if (!l) return errore('Invio non trovato.');
  if (l.chiuso) return { lotto: statoLotto(ar, l) };
  if (l.preso > ora - PRESO) return { occupato: true, lotto: statoLotto(ar, l) };
  ar.sql.exec('UPDATE email_ora_lotti SET preso = ? WHERE id = ?', ora, l.id);
  const lascia = () => ar.sql.exec('UPDATE email_ora_lotti SET preso = 0 WHERE id = ?', l.id);
  try {
    // Un blocco senza risposta certa si ritenta uguale; passate le 24 ore della chiave resta «non confermato».
    ar.sql.exec("UPDATE email_ora SET stato = 'incerta', payload = NULL WHERE lotto = ? AND stato = 'invio' AND iniziato < ?", l.id, ora - CHIAVE_VALIDA);
    let righe = ar.righe("SELECT n, email, blocco, payload, codice FROM email_ora WHERE lotto = ? AND stato = 'invio' ORDER BY n", l.id);
    if (!righe.length) {
      const prossime = ar.righe("SELECT n, email FROM email_ora WHERE lotto = ? AND stato = 'attesa' ORDER BY n LIMIT ?", l.id, BLOCCO);
      if (!prossime.length) { chiudiSeFinito(ar, l, ora); return { lotto: statoLotto(ar, l) }; }
      const pronte = await componiBlocco(ar, l, prossime, firmaToken, ora);
      const blocco = (ar.riga('SELECT MAX(blocco) AS b FROM email_ora WHERE lotto = ?', l.id)?.b || 0) + 1;
      const conMail = new Set(pronte.map((r) => r.n));
      // Durante la composizione l'invio può essere stato fermato.
      const ancora = new Set(ar.righe("SELECT n FROM email_ora WHERE lotto = ? AND stato = 'attesa'", l.id).map((r) => r.n));
      for (const r of prossime) if (!conMail.has(r.n) && ancora.has(r.n)) ar.sql.exec("UPDATE email_ora SET stato = 'saltata' WHERE lotto = ? AND n = ?", l.id, r.n);
      righe = pronte.filter((r) => ancora.has(r.n)).map((r) => {
        prenota(ar, l, r, ora);
        const payload = JSON.stringify(r.mail);
        ar.sql.exec("UPDATE email_ora SET stato = 'invio', blocco = ?, iniziato = ?, payload = ?, codice = ? WHERE lotto = ? AND n = ?", blocco, ora, payload, r.codice, l.id, r.n);
        return { n: r.n, email: r.email, blocco, payload, codice: r.codice };
      });
      if (!righe.length) { chiudiSeFinito(ar, l, ora); return { lotto: statoLotto(ar, l) }; }
    }
    const risposta = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${ar.env.RESEND_API_KEY}`, 'content-type': 'application/json',
        // Un indirizzo non valido non blocca gli altri: Resend lo riporta in «errors».
        'x-batch-validation': 'permissive', 'Idempotency-Key': `ora/${l.id}/${righe[0].blocco}`,
      },
      body: `[${righe.map((r) => r.payload).join(',')}]`,
      signal: AbortSignal.timeout(20000),
    }).catch(() => null);
    if (!risposta?.ok) {
      const stato = risposta?.status || 503;
      await risposta?.body?.cancel();
      if (stato >= 400 && stato < 500 && ![408, 409, 429].includes(stato)) {
        for (const r of righe) {
          libera(ar, l, r);
          ar.sql.exec("UPDATE email_ora SET stato = 'attesa', payload = NULL, codice = NULL WHERE lotto = ? AND n = ?", l.id, r.n);
        }
        return errore(`Resend ha rifiutato l’invio (errore ${stato}). Questo gruppo di email non è partito.`, { lotto: statoLotto(ar, l) });
      }
      return errore(stato === 429 ? 'Resend chiede di aspettare. Riprova fra qualche secondo: non partiranno doppioni.'
        : 'Resend non ha confermato l’invio. Si può continuare: non partiranno doppioni.', { riprova: true, lotto: statoLotto(ar, l) });
    }
    const esito = await risposta.json().catch(() => null);
    const rifiutati = new Set((Array.isArray(esito?.errors) ? esito.errors : []).map((e) => Number(e?.index)));
    const inviato = Date.now(), registro = [];
    righe.forEach((r, i) => {
      const no = rifiutati.has(i);
      if (no) libera(ar, l, r);
      else {
        partita(ar, l, r, inviato);
        registro.push({ id: `${daSolo(l) ? 'auguri' : 'ora'}/${l.id}/${r.n}`, tipo: TIPO_REGISTRO[l.tipo], email: r.email, oggetto: JSON.parse(r.payload).subject, inviato });
      }
      ar.sql.exec('UPDATE email_ora SET stato = ?, payload = NULL WHERE lotto = ? AND n = ?', no ? 'errore' : 'inviata', l.id, r.n);
    });
    registraInviiEmail(ar.sql, registro);
    chiudiSeFinito(ar, l, inviato);
    return { lotto: statoLotto(ar, l) };
  } finally { lascia(); }
}

function ferma(ar, id, ora) {
  const l = lottoDi(ar, id);
  if (!l) return errore('Invio non trovato.');
  ar.sql.exec("UPDATE email_ora SET stato = 'annullata' WHERE lotto = ? AND stato = 'attesa'", l.id);
  // Un blocco già consegnato a Resend senza risposta: potrebbe essere partito, quindi non si manda di nuovo.
  if (l.preso <= ora - PRESO) ar.sql.exec("UPDATE email_ora SET stato = 'incerta', payload = NULL WHERE lotto = ? AND stato = 'invio'", l.id);
  chiudiSeFinito(ar, l, ora);
  return { ok: true, lotto: statoLotto(ar, l) };
}

// ---------- auguri automatici ----------
// A ogni giro orario (worker/email-automatiche.mjs). Nel giorno di una festa accesa, dall'ora scelta in dashboard e fino
// alle 21, prepara un solo invio per tutti gli iscritti e lo manda a blocchi; se un blocco non riesce si riprende al giro
// successivo. Un invio fermato da Carmine resta fermo.
const DA_SOLO = 'auto-', FATTI = 'auguri-fatti';
const daSolo = (l) => l.id.startsWith(DA_SOLO);
export async function mandaAuguri(ar, firmaToken) {
  const ora = Date.now(), regole = leggiRegole(ar, TIPO_AUGURI);
  const festa = flussoAttivo(ar, TIPO_AUGURI) ? festaDiOggi(ora, regole.feste) : null;
  const aperti = ar.righe(`SELECT * FROM email_ora_lotti WHERE tipo = 'auguri' AND chiuso IS NULL AND id LIKE '${DA_SOLO}%'`);
  // Auguri rimasti a metà e non più di oggi: non si mandano in ritardo.
  for (const l of aperti) if (l.scelta !== festa?.chiave && ora - l.creato > GIORNO / 2) ferma(ar, l.id, ora);
  // Il giro parte a due minuti dall'ora: alle 8:58 si manda quello delle 9.
  const adesso = dataRoma(ora + 5 * 60000).ora;
  if (!festa || !ar.env.RESEND_API_KEY || adesso < regole.ora || adesso >= 21) return 0;
  let l = aperti.find((x) => x.scelta === festa.chiave);
  if (!l) {
    if (ar.riga('SELECT valore FROM email_config WHERE chiave = ?', FATTI)?.valore === festa.chiave) return 0;
    const righe = plateaAuguri(ar, platea(ar, TIPO_AUGURI, 'tutti', ora), festa, true);
    ar.sql.exec('INSERT INTO email_config (chiave, valore) VALUES (?, ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore', FATTI, festa.chiave);
    if (!righe.length) return 0;
    l = nuovoLotto(ar, TIPO_AUGURI, righe, ora, { id: DA_SOLO + crypto.randomUUID(), scelta: festa.chiave });
  }
  const prima = statoLotto(ar, l).inviate;
  for (let giro = 0; giro < 60; giro++) {
    if (!flussoAttivo(ar, TIPO_AUGURI)) break;
    const r = await inviaBlocco(ar, l.id, firmaToken);
    if (r.errore || r.occupato || r.lotto?.chiuso) break;
    await new Promise((ok) => setTimeout(ok, Number(ar.env.EMAIL_PAUSA_MS ?? 250)));
  }
  return statoLotto(ar, l).inviate - prima;
}

// ---------- quadro, ricerca, anteprima ----------
function quadro(ar, ora) {
  const daPoco = ricevutaDaPoco(ar, ora);
  const conta = (tipo, gruppo) => {
    const righe = platea(ar, tipo, gruppo, ora);
    return { tutti: righe.length, liberi: righe.filter((r) => !daPoco.has(r.email)).length };
  };
  const aperto = lottoAperto(ar), iscritti = platea(ar, TIPO_AUGURI, 'tutti', ora);
  return {
    messaggi: Object.fromEntries(Object.entries(MESSAGGI).map(([tipo, m]) => [tipo, {
      ...m, attivo: m.interruttore ? flussoAttivo(ar, tipo) : null, valori: leggiRegole(ar, tipo), partenza: regoleDiPartenza(ar, tipo),
      gruppi: [...GRUPPI[tipo].map(([id, nome]) => ({
        id, nome, ...conta(tipo, id),
        ...(tipo === TIPO_SALUTO ? { gia: salutiGiaAvuti(ar, new Date(ora - Number(id.slice(1)) * GIORNO).toISOString()) } : {}),
      })), { id: ELENCO, nome: 'Scelgo io dall’elenco degli studenti' }],
      // Per ogni festa, a quanti si può ancora mandare; vicina = quella proposta.
      ...(tipo === TIPO_AUGURI ? { vicina: festaVicina(ora), possibili: Object.fromEntries(FESTE.map((f) => [f, plateaAuguri(ar, iscritti, occasione(f, ora)).length])) } : {}),
    }])),
    originali: Object.fromEntries(chiaviTesti().map((k) => [k, testoOriginale(k)])),
    testi: leggiTesti(ar), fasi: FASI_STUDIO,
    limiti: limiti(ar, ora), disponibile: Boolean(ar.env.RESEND_API_KEY),
    lotto: aperto ? statoLotto(ar, aperto) : null,
    risposte: { nuove: ar.riga('SELECT COUNT(DISTINCT email) AS n FROM saluto_risposte WHERE gestita IS NULL')?.n || 0 },
  };
}

function cerca(ar, c, ora) {
  if (!Object.hasOwn(GRUPPI, c.tipo)) return errore('Messaggio non valido.');
  const q = String(c.q || '').trim().toLowerCase().slice(0, 120);
  const giusta = (r) => !q || r.email.toLowerCase().includes(q) || (r.nome || '').toLowerCase().includes(q);
  const possibili = platea(ar, c.tipo, ELENCO, ora), daPoco = ricevutaDaPoco(ar, ora);
  // Per l'offerta si vedono tutti quelli che hanno dato il consenso, con il motivo di chi non la può ricevere.
  const righe = (c.tipo === 'offerta' ? consensi(ar, new Set(possibili.map((r) => r.email)), ora) : possibili).filter(giusta);
  return {
    totale: righe.length,
    righe: righe.slice(0, 40).map((r) => ({ email: r.email, nome: r.nome || '', no: r.motivo || '', pagato: r.pagato || 0, daPoco: daPoco.has(r.email) })),
  };
}

// Il messaggio come lo riceve uno studente di esempio.
function esempio(chiave, testi, percentuale) {
  const [tipo, lingua = 'it', fase, n] = chiave.split('/');
  const linkNo = `${SITO_EMAIL}/account#impostazioni`, u = { nome: 'Andrea', lingua };
  if (tipo === 'saluto') return componiSaluto(u, linkNo, testi.saluto);
  if (tipo === 'auguri') return auguri(u, occasione(fase, Date.now()), linkNo, testi);
  if (tipo === 'lega') return componiAvvisoLega({ ...u, lega: 0, da: 2, a: 3 }, linkNo, testi);
  if (tipo === 'lega-ora') return componiAvvisoLega({ ...u, lega: 0, a: 3 }, linkNo, testi);
  if (tipo === 'offerta') return componiOfferta24h(u, { percentuale, scade: Date.now() + DURATA, link: SITO_EMAIL + '/prezzi', disattiva: linkNo, testi });
  const m = componiPromemoria({ ...u, exp: 310, materia: 'analisi-1', argomento: 'limiti', giorni: 1000 }, { 'analisi-1': ['limiti'] }, linkNo,
    { testi, ...(fase === 'ultima' ? {} : { scelta: { fase: Number(fase), n: Number(n) } }) });
  return { subject: m.oggetto, html: m.html, text: m.testo };
}
function componiEsempio(ar, c) {
  const chiave = String(c.chiave || ''), r = controllaTesto(chiave, c.oggetto, c.testo);
  if (r.errore) return r;
  const percentuale = percentualeValida(c.sconto) || leggiRegole(ar, 'offerta').sconto;
  return { mail: esempio(chiave, r.originale ? {} : { [chiave]: { oggetto: r.oggetto, testo: r.testo } }, percentuale) };
}

async function prova(ar, c) {
  const { mail, errore: problema } = componiEsempio(ar, c);
  if (problema) return errore(problema);
  const [indirizzo] = destinatariAvvisi(ar.env);
  if (!ar.env.RESEND_API_KEY || !indirizzo) return errore('Prova non disponibile: manca la chiave di Resend o il tuo indirizzo per gli avvisi.');
  const r = await inviaEmailResend(ar.env, indirizzo, mail, 'prova/' + crypto.randomUUID());
  if (!r.ok) return errore('Resend non ha accettato la prova. Riprova fra poco.');
  registraInviiEmail(ar.sql, [{ id: r.id || crypto.randomUUID(), tipo: 'prova', email: indirizzo, oggetto: mail.subject, inviato: Date.now() }]);
  return { ok: true };
}

// ---------- registro ----------
function registro(ar, c, ora) {
  const s = storicoEmail(ar, c, ora);
  const tipi = Object.values(TIPO_REGISTRO).filter((t) => !c.tipo || t === c.tipo), elenco = JSON.stringify(tipi);
  const conta = (q, ...p) => ar.riga(q, ...p)?.n || 0;
  const lega = tipi.includes('lega'), { da, a } = s.intervallo;
  return {
    ...s,
    coda: conta("SELECT COUNT(*) AS n FROM email_automatiche WHERE stato IN ('attesa', 'invio') AND tipo IN (SELECT value FROM json_each(?))", elenco)
      + (lega ? conta("SELECT COUNT(*) AS n FROM leghe_avvisi WHERE stato IN ('attesa', 'invio')") : 0),
    errori: conta(`SELECT COUNT(*) AS n FROM email_automatiche WHERE (stato = 'errore' OR consegna = 'errore')
        AND COALESCE(inviato, iniziato, prossimo) >= ? AND COALESCE(inviato, iniziato, prossimo) < ? AND tipo IN (SELECT value FROM json_each(?))`, da, a, elenco)
      + (lega ? conta("SELECT COUNT(*) AS n FROM leghe_avvisi WHERE stato = 'errore' AND creato >= ? AND creato < ?", da, a) : 0)
      + conta(`SELECT COUNT(*) AS n FROM email_ora e JOIN email_ora_lotti l ON l.id = e.lotto WHERE e.stato = 'errore' AND l.creato >= ? AND l.creato < ?
        AND l.tipo IN (SELECT value FROM json_each(?))`, da, a, JSON.stringify(Object.keys(TIPO_REGISTRO).filter((t) => tipi.includes(TIPO_REGISTRO[t])))),
    // Acquisti pagati nei sette giorni dopo una di queste email: dicono quanto spesso le due cose stanno vicine.
    acquisti: conta(`SELECT COUNT(DISTINCT COALESCE(q.transazione, q.id)) AS n FROM acquisti q WHERE q.importo > 0 AND EXISTS (
        SELECT 1 FROM email_inviate e WHERE e.email = q.email AND e.tipo IN (SELECT value FROM json_each(?)) AND e.inviato >= ? AND e.inviato < ?
        AND e.inviato <= unixepoch(q.creato) * 1000 AND e.inviato > (unixepoch(q.creato) - 604800) * 1000)`, elenco, da, a),
  };
}

export async function archivioMessaggi(ar, azione, c, firmaToken) {
  const ora = Date.now();
  switch (azione) {
    case 'quadro': return quadro(ar, ora);
    case 'regole': return salvaRegole(ar, c.tipo, c.regole);
    case 'interruttore': {
      if (!MESSAGGI[c.tipo]?.interruttore || typeof c.attivo !== 'boolean') return errore('Messaggio non valido.');
      ar.sql.exec('INSERT INTO email_config (chiave, valore) VALUES (?, ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore', c.tipo, c.attivo ? '1' : '0');
      // Il saluto automatico vale per chi si iscrive dopo la prima accensione.
      if (c.tipo === TIPO_SALUTO && c.attivo) ar.sql.exec("INSERT INTO email_config (chiave, valore) VALUES ('saluto-dal', ?) ON CONFLICT(chiave) DO NOTHING", String(ora));
      return { ok: true, attivo: flussoAttivo(ar, c.tipo) };
    }
    case 'testo': return c.originale ? togliTesto(ar, String(c.chiave || '')) : salvaTesto(ar, String(c.chiave || ''), c.oggetto, c.testo);
    case 'anteprima': {
      const r = componiEsempio(ar, c);
      return r.errore ? r : { subject: r.mail.subject, html: r.mail.html };
    }
    case 'prova': return prova(ar, c);
    case 'cerca': return cerca(ar, c, ora);
    case 'prepara': return prepara(ar, c, ora);
    case 'invia': return inviaBlocco(ar, c.id, firmaToken);
    case 'ferma': return ferma(ar, c.id, ora);
    case 'storico': return registro(ar, c, ora);
    default: return errore('Azione non valida.');
  }
}
