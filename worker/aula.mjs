// Aula: gestionale delle lezioni individuali e dei corsi di gruppo dal vivo (richiesta di Carmine del 14/12/2026).
//  - Carmine crea un corso (gruppo o individuale) dal pannello /admin/aula e manda il link d'invito;
//  - lo studente si iscrive una volta (dati per la fattura compresi) e da lì entra sempre dallo stesso link;
//  - la prima entrata del giorno in un corso (studente o Carmine) registra la lezione: +1 a ogni iscritto attivo;
//  - i pagamenti arrivano con bonifico: l'SMS della banca (inoltrato dall'iPhone) o un tocco su «Pagato» li registra;
//  - gruppi: si paga ogni 6 lezioni (15 € l'una), la prima lezione si paga solo se si continua;
//    individuali: 40 € a lezione, anche più lezioni insieme (credito);
//  - verde = in regola, giallo = scadenza raggiunta, rosso = giallo da più di 3 giorni;
//  - un corso senza lezioni da 10 giorni si chiude da solo (resta «da saldare» finché qualcuno deve pagare);
//  - a ogni pagamento la fattura su Fatture in Cloud (segreto FIC_TOKEN; invio allo SdI solo con AULA_FIC_INVIO = "1").
// Segreti su Cloudflare: FIC_TOKEN, AULA_IBAN. Tutto il resto è in questo file.
import { componiEmail, inviaEmailResend } from './email.mjs';
import { leggiFatturazione } from './fatturazione.mjs';
import { stanzaMeet } from './prenotazioni.mjs';

export const AULA = {
  gruppo: { prezzo: 15, ogni: 6 },
  individuale: { prezzo: 40, ogni: 1 },
  giorniRosso: 3,       // giorni di giallo prima del rosso
  giorniChiusura: 10,   // giorni senza lezioni dopo i quali un corso si chiude
  assenzeAvviso: 3,     // lezioni di fila senza entrare: «forse ha lasciato?»
  intestatario: 'Carmine Tornincasa',
  whatsapp: '393885680393',
};
const FUSO = 'Europe/Rome';
const ALFABETO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const codice = (n) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => ALFABETO[b % ALFABETO.length]).join('');
const nuovoId = () => crypto.randomUUID().replace(/-/g, '').slice(0, 16);
export const giornoRoma = (ms = Date.now()) => new Intl.DateTimeFormat('en-CA', { timeZone: FUSO, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms);
const giorni = (da, a) => Math.round((Date.parse(a + 'T12:00:00Z') - Date.parse(da + 'T12:00:00Z')) / 864e5);
const tondo = (x) => Math.round(x * 100) / 100;
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const senzaAccenti = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// ---------- archivio (tabelle nel Durable Object) ----------
export function creaTabelleAula(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS aula_corsi (id TEXT PRIMARY KEY, tipo TEXT, nome TEXT, materia TEXT, orari TEXT, meet TEXT,
      prezzo REAL, ogni INTEGER, invito TEXT UNIQUE, stato TEXT DEFAULT 'attivo', creato TEXT, chiuso TEXT);
    CREATE TABLE IF NOT EXISTS aula_studenti (id TEXT PRIMARY KEY, nome TEXT, cognome TEXT, email TEXT UNIQUE, telefono TEXT,
      fatturazione TEXT, fic_cliente INTEGER, creato TEXT, aggiornato TEXT);
    CREATE TABLE IF NOT EXISTS aula_iscrizioni (corso TEXT, studente TEXT, causale TEXT UNIQUE, dal TEXT, al TEXT,
      stato TEXT DEFAULT 'attivo', creato TEXT, PRIMARY KEY (corso, studente));
    CREATE TABLE IF NOT EXISTS aula_lezioni (id TEXT PRIMARY KEY, corso TEXT, giorno TEXT, inizio TEXT, annullata INTEGER DEFAULT 0,
      manuale INTEGER DEFAULT 0, UNIQUE (corso, giorno));
    CREATE TABLE IF NOT EXISTS aula_presenze (lezione TEXT, chi TEXT, ora TEXT, PRIMARY KEY (lezione, chi));
    CREATE TABLE IF NOT EXISTS aula_pagamenti (id TEXT PRIMARY KEY, studente TEXT, corso TEXT, importo REAL, data TEXT, fonte TEXT,
      testo TEXT, fattura TEXT, fattura_stato TEXT, creato TEXT);
    CREATE TABLE IF NOT EXISTS aula_bonifici (id TEXT PRIMARY KEY, testo TEXT, importo REAL, data TEXT, stato TEXT DEFAULT 'da-abbinare', creato TEXT);
    CREATE TABLE IF NOT EXISTS aula_impostazioni (chiave TEXT PRIMARY KEY, valore TEXT);
  `);
}

// Quadro di ogni iscrizione: lezioni contate, pagato, colore. Funzione pura, usata dal pannello e dalla pagina dello studente.
export function calcolaIscrizione(isc, corso, lezioni, pagato, presenze, oggi) {
  const fino = isc.stato === 'uscito' ? isc.al : null;
  const sue = lezioni.filter((l) => !l.annullata && l.giorno >= isc.dal && (!fino || l.giorno <= fino)).sort((a, b) => a.giorno.localeCompare(b.giorno));
  let fatte = sue.length;
  // Gruppi: la prima lezione si paga solo se lo studente continua.
  if (corso.tipo === 'gruppo' && isc.stato === 'uscito' && fatte === 1) fatte = 0;
  const prezzo = corso.prezzo, ogni = corso.ogni;
  const coperte = Math.floor((pagato + 0.005) / prezzo);
  const nonPagate = Math.max(0, fatte - coperte);
  const credito = Math.max(0, coperte - fatte);
  const dovuto = tondo(Math.max(0, fatte * prezzo - pagato));
  let gialloDal = null;
  if (nonPagate >= ogni) gialloDal = sue[coperte + ogni - 1]?.giorno || oggi;
  else if (dovuto > 0 && (isc.stato === 'uscito' || corso.stato === 'chiuso')) gialloDal = (isc.stato === 'uscito' ? isc.al : corso.chiuso) || oggi;
  const ritardo = gialloDal ? Math.max(0, giorni(gialloDal, oggi)) : 0;
  const colore = gialloDal ? (ritardo > AULA.giorniRosso ? 'rosso' : 'giallo') : (isc.stato === 'uscito' ? 'uscito' : 'verde');
  // Assenze di fila nelle ultime lezioni del gruppo (solo iscritti attivi)
  let assenze = 0;
  // Solo per chi entra dal tasto della sua pagina (altrimenti le assenze non si possono contare).
  if (corso.tipo === 'gruppo' && isc.stato === 'attivo' && presenze.size > 0) {
    for (const l of [...sue].reverse()) { if (presenze.has(l.id)) break; assenze++; }
  }
  return {
    fatte, pagato: tondo(pagato), dovuto, nonPagate, credito, gialloDal, ritardo, colore, assenze,
    verso: corso.tipo === 'gruppo' ? Math.min(nonPagate, ogni) : null, ogni, prezzo,
    // importo della prossima scadenza: tutte le lezioni non pagate (almeno un blocco)
    daPagare: tondo(Math.max(dovuto, 0)),
  };
}

export function archivioAula(o, pathname, c) {
  const ora = new Date().toISOString();
  const oggi = c.oggi || giornoRoma();
  const corso = (id) => o.riga('SELECT * FROM aula_corsi WHERE id = ?', id);
  const studente = (id) => o.riga('SELECT * FROM aula_studenti WHERE id = ?', id);
  const quadroIscrizione = (isc, co) => {
    const lez = o.righe('SELECT id, giorno, annullata FROM aula_lezioni WHERE corso = ?', co.id);
    const pag = o.riga('SELECT COALESCE(SUM(importo), 0) AS t FROM aula_pagamenti WHERE studente = ? AND corso = ?', isc.studente, co.id).t;
    const pres = new Set(o.righe('SELECT p.lezione FROM aula_presenze p JOIN aula_lezioni l ON l.id = p.lezione WHERE l.corso = ? AND p.chi = ?', co.id, isc.studente).map((r) => r.lezione));
    return calcolaIscrizione(isc, co, lez, pag, pres, oggi);
  };
  switch (pathname) {
    case '/aula-crea-corso': {
      const invito = codice(8);
      o.sql.exec(`INSERT INTO aula_corsi (id, tipo, nome, materia, orari, meet, prezzo, ogni, invito, stato, creato)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'attivo', ?)`, c.id, c.tipo, c.nome, c.materia, c.orari || '', c.meet || '', c.prezzo, c.ogni, invito, ora);
      return { ok: true, corso: corso(c.id) };
    }
    case '/aula-corso-aggiorna': {
      const campi = ['nome', 'materia', 'orari', 'meet', 'prezzo', 'ogni', 'stato'].filter((k) => k in (c.campi || {}));
      if (!campi.length) return { ok: true };
      const val = campi.map((k) => c.campi[k]);
      const chiuso = 'stato' in c.campi ? (c.campi.stato === 'chiuso' ? oggi : null) : undefined;
      o.sql.exec(`UPDATE aula_corsi SET ${campi.map((k) => `${k} = ?`).join(', ')}${chiuso !== undefined ? ', chiuso = ?' : ''} WHERE id = ?`,
        ...val, ...(chiuso !== undefined ? [chiuso] : []), c.id);
      return { ok: true, corso: corso(c.id) };
    }
    case '/aula-invito':
      return { corso: o.riga('SELECT id, tipo, nome, materia, orari, prezzo, ogni, stato FROM aula_corsi WHERE invito = ?', c.codice) };
    case '/aula-iscrivi': {
      const co = o.riga('SELECT * FROM aula_corsi WHERE invito = ?', c.codice);
      if (!co) return { ok: false, motivo: 'invito' };
      let s = o.riga('SELECT * FROM aula_studenti WHERE email = ?', c.email);
      if (s) {
        o.sql.exec('UPDATE aula_studenti SET nome = ?, cognome = ?, telefono = ?, fatturazione = ?, aggiornato = ? WHERE id = ?',
          c.nome, c.cognome, c.telefono, JSON.stringify(c.fatturazione), ora, s.id);
      } else {
        s = { id: nuovoId() };
        o.sql.exec(`INSERT INTO aula_studenti (id, nome, cognome, email, telefono, fatturazione, creato, aggiornato) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          s.id, c.nome, c.cognome, c.email, c.telefono, JSON.stringify(c.fatturazione), ora, ora);
      }
      const gia = o.riga('SELECT * FROM aula_iscrizioni WHERE corso = ? AND studente = ?', co.id, s.id);
      if (gia) {
        if (gia.stato !== 'attivo') o.sql.exec("UPDATE aula_iscrizioni SET stato = 'attivo', al = NULL WHERE corso = ? AND studente = ?", co.id, s.id);
      } else {
        o.sql.exec(`INSERT INTO aula_iscrizioni (corso, studente, causale, dal, stato, creato) VALUES (?, ?, ?, ?, 'attivo', ?)`,
          co.id, s.id, 'AULA-' + codice(5), oggi, ora);
      }
      if (co.stato === 'chiuso') o.sql.exec("UPDATE aula_corsi SET stato = 'attivo', chiuso = NULL WHERE id = ?", co.id);
      return { ok: true, studente: s.id, corso: co.id };
    }
    case '/aula-studente-email':
      return { studente: o.riga('SELECT id, nome, email FROM aula_studenti WHERE email = ?', c.email) };
    case '/aula-studente': { // pagina dello studente
      const s = studente(c.id);
      if (!s) return { studente: null };
      const iscr = o.righe('SELECT * FROM aula_iscrizioni WHERE studente = ? ORDER BY creato', s.id).map((isc) => {
        const co = corso(isc.corso);
        if (!co) return null;
        const lez = o.righe(`SELECT l.giorno, l.annullata, EXISTS (SELECT 1 FROM aula_presenze p WHERE p.lezione = l.id AND p.chi = ?) AS presente
          FROM aula_lezioni l WHERE l.corso = ? AND l.giorno >= ? ORDER BY l.giorno DESC LIMIT 60`, s.id, co.id, isc.dal);
        return { corso: { id: co.id, tipo: co.tipo, nome: co.nome, materia: co.materia, orari: co.orari, stato: co.stato, prezzo: co.prezzo, ogni: co.ogni, meet: Boolean(co.meet) },
          stato: isc.stato, dal: isc.dal, al: isc.al, causale: isc.causale, quadro: quadroIscrizione(isc, co), lezioni: lez };
      }).filter(Boolean);
      const pagamenti = o.righe('SELECT id, corso, importo, data, fonte, fattura_stato FROM aula_pagamenti WHERE studente = ? ORDER BY data DESC, creato DESC', s.id);
      return { studente: { id: s.id, nome: s.nome, cognome: s.cognome, email: s.email, telefono: s.telefono, fatturazione: JSON.parse(s.fatturazione || '{}') }, iscrizioni: iscr, pagamenti };
    }
    case '/aula-entra': { // prima entrata del giorno = lezione registrata
      const co = corso(c.corso);
      if (!co) return { ok: false, motivo: 'corso' };
      if (c.chi !== 'docente' && !o.riga("SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ? AND stato = 'attivo'", co.id, c.chi)) return { ok: false, motivo: 'iscrizione' };
      let l = o.riga('SELECT * FROM aula_lezioni WHERE corso = ? AND giorno = ?', co.id, oggi);
      // Gruppi: la lezione la conta solo l'entrata di Carmine; lo studente va su Meet e basta.
      if (!l && co.tipo === 'gruppo' && c.chi !== 'docente') return { ok: true, meet: co.meet };
      if (!l) {
        l = { id: nuovoId() };
        o.sql.exec('INSERT INTO aula_lezioni (id, corso, giorno, inizio) VALUES (?, ?, ?, ?)', l.id, co.id, oggi, ora);
      }
      o.sql.exec('INSERT OR IGNORE INTO aula_presenze (lezione, chi, ora) VALUES (?, ?, ?)', l.id, c.chi, ora);
      if (co.stato === 'chiuso') o.sql.exec("UPDATE aula_corsi SET stato = 'attivo', chiuso = NULL WHERE id = ?", co.id);
      return { ok: true, meet: co.meet };
    }
    case '/aula-lezione-annulla':
      o.sql.exec('UPDATE aula_lezioni SET annullata = ? WHERE id = ?', c.annullata ? 1 : 0, c.id);
      return { ok: true };
    case '/aula-lezione-aggiungi': {
      if (!corso(c.corso) || !/^\d{4}-\d{2}-\d{2}$/.test(c.giorno || '')) return { ok: false };
      const gia = o.riga('SELECT id FROM aula_lezioni WHERE corso = ? AND giorno = ?', c.corso, c.giorno);
      if (gia) o.sql.exec('UPDATE aula_lezioni SET annullata = 0 WHERE id = ?', gia.id);
      else o.sql.exec('INSERT INTO aula_lezioni (id, corso, giorno, inizio, manuale) VALUES (?, ?, ?, ?, 1)', nuovoId(), c.corso, c.giorno, ora);
      return { ok: true };
    }
    case '/aula-esci':
      o.sql.exec("UPDATE aula_iscrizioni SET stato = 'uscito', al = ? WHERE corso = ? AND studente = ? AND stato = 'attivo'", c.giorno || oggi, c.corso, c.studente);
      return { ok: true };
    case '/aula-rientra':
      o.sql.exec("UPDATE aula_iscrizioni SET stato = 'attivo', al = NULL WHERE corso = ? AND studente = ?", c.corso, c.studente);
      return { ok: true };
    case '/aula-paga': {
      if (!o.riga('SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ?', c.corso, c.studente)) return { ok: false };
      const id = c.id || nuovoId();
      o.sql.exec(`INSERT INTO aula_pagamenti (id, studente, corso, importo, data, fonte, testo, fattura_stato, creato) VALUES (?, ?, ?, ?, ?, ?, ?, 'da-fare', ?)`,
        id, c.studente, c.corso, tondo(c.importo), c.data || oggi, c.fonte || 'manuale', c.testo || '', ora);
      return { ok: true, id };
    }
    case '/aula-pagamento-annulla':
      o.sql.exec("DELETE FROM aula_pagamenti WHERE id = ? AND (fattura IS NULL OR fattura = '')", c.id);
      return { ok: true };
    case '/aula-pagamento': { // dati per la fattura
      const p = o.riga('SELECT * FROM aula_pagamenti WHERE id = ?', c.id);
      if (!p) return { pagamento: null };
      const s = studente(p.studente);
      return { pagamento: p, studente: s ? { ...s, fatturazione: JSON.parse(s.fatturazione || '{}') } : null, corso: corso(p.corso) };
    }
    case '/aula-fattura':
      o.sql.exec('UPDATE aula_pagamenti SET fattura = COALESCE(?, fattura), fattura_stato = ? WHERE id = ?', c.fattura ?? null, c.stato, c.id);
      if (c.cliente) o.sql.exec('UPDATE aula_studenti SET fic_cliente = ? WHERE id = ?', c.cliente, c.studente);
      return { ok: true };
    case '/aula-iscrizioni-attive': // per abbinare gli SMS della banca
      return { iscrizioni: o.righe(`SELECT i.corso, i.studente, i.causale, i.stato, s.nome, s.cognome FROM aula_iscrizioni i
        JOIN aula_studenti s ON s.id = i.studente`).map((r) => {
        const co = corso(r.corso);
        return { ...r, dovuto: co ? quadroIscrizione(r, co).dovuto : 0, corsoStato: co?.stato };
      }) };
    case '/aula-bonifico':
      o.sql.exec("INSERT INTO aula_bonifici (id, testo, importo, data, stato, creato) VALUES (?, ?, ?, ?, 'da-abbinare', ?)", nuovoId(), c.testo, c.importo ?? null, oggi, ora);
      return { ok: true };
    case '/aula-bonifico-chiudi':
      o.sql.exec('UPDATE aula_bonifici SET stato = ? WHERE id = ?', c.stato, c.id);
      return { ok: true, bonifico: o.riga('SELECT * FROM aula_bonifici WHERE id = ?', c.id) };
    case '/aula-manutenzione': { // corsi senza lezioni da 10 giorni: chiusi
      const chiusi = [];
      for (const co of o.righe("SELECT * FROM aula_corsi WHERE stato = 'attivo'")) {
        const ult = o.riga('SELECT MAX(giorno) AS g FROM aula_lezioni WHERE corso = ? AND annullata = 0', co.id).g || co.creato.slice(0, 10);
        if (giorni(ult, oggi) >= AULA.giorniChiusura) {
          o.sql.exec("UPDATE aula_corsi SET stato = 'chiuso', chiuso = ? WHERE id = ?", oggi, co.id);
          chiusi.push(co.nome);
        }
      }
      return { chiusi };
    }
    case '/aula-impostazione':
      if ('valore' in c) {
        if (c.valore == null) o.sql.exec('DELETE FROM aula_impostazioni WHERE chiave = ?', c.chiave);
        else o.sql.exec('INSERT INTO aula_impostazioni (chiave, valore) VALUES (?, ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore', c.chiave, c.valore);
        return { ok: true };
      }
      return { valore: o.riga('SELECT valore FROM aula_impostazioni WHERE chiave = ?', c.chiave)?.valore ?? null };
    case '/aula-quadro': { // tutto il pannello di Carmine
      const corsi = o.righe('SELECT * FROM aula_corsi ORDER BY stato, creato DESC');
      const studenti = new Map(o.righe('SELECT id, nome, cognome, email, telefono, creato FROM aula_studenti').map((s) => [s.id, s]));
      const righe = [];
      const elenco = corsi.map((co) => {
        const lez = o.righe('SELECT id, giorno, annullata, manuale FROM aula_lezioni WHERE corso = ? ORDER BY giorno DESC', co.id);
        const oggiL = lez.find((l) => l.giorno === oggi) || null;
        const presOggi = oggiL ? o.righe('SELECT chi FROM aula_presenze WHERE lezione = ?', oggiL.id).map((r) => r.chi) : [];
        const iscritti = o.righe('SELECT * FROM aula_iscrizioni WHERE corso = ? ORDER BY creato', co.id).map((isc) => {
          const s = studenti.get(isc.studente) || {};
          const r = { corso: co.id, corsoNome: co.nome, tipo: co.tipo, studente: isc.studente, nome: s.nome, cognome: s.cognome, email: s.email,
            telefono: s.telefono, causale: isc.causale, stato: isc.stato, dal: isc.dal, al: isc.al, presenteOggi: presOggi.includes(isc.studente), ...quadroIscrizione(isc, co) };
          righe.push(r);
          return r;
        });
        return { ...co, invito: co.invito, lezioniFatte: lez.filter((l) => !l.annullata).length, ultima: lez.find((l) => !l.annullata)?.giorno || null,
          recenti: lez.slice(0, 40), oggi: oggiL ? { id: oggiL.id, annullata: oggiL.annullata, presenti: presOggi.length, docente: presOggi.includes('docente') } : null, iscritti };
      });
      const pagamenti = o.righe(`SELECT p.*, s.nome, s.cognome, c.nome AS corsoNome FROM aula_pagamenti p LEFT JOIN aula_studenti s ON s.id = p.studente
        LEFT JOIN aula_corsi c ON c.id = p.corso ORDER BY p.data DESC, p.creato DESC LIMIT 300`);
      const mesi = o.righe("SELECT substr(data, 1, 7) AS mese, SUM(importo) AS totale, COUNT(*) AS n FROM aula_pagamenti GROUP BY mese ORDER BY mese DESC LIMIT 24");
      const bonifici = o.righe("SELECT * FROM aula_bonifici WHERE stato = 'da-abbinare' ORDER BY creato DESC");
      return { oggi, corsi: elenco, righe, pagamenti, mesi, bonifici };
    }
  }
  return null;
}

// ---------- SMS della banca ----------
// Testo libero: si cerca un importo in euro, la causale AULA-XXXXX e, in mancanza, nome e cognome di un iscritto.
export function leggiSms(testo) {
  const t = String(testo || '');
  const piccolo = senzaAccenti(t);
  const uscita = /(addebit|pagamento con carta|prelievo|hai pagato|bonifico disposto|bonifico inviato|spesa)/.test(piccolo)
    && !/(accredit|ricevut|in entrata|a tuo favore)/.test(piccolo);
  const num = '([0-9]{1,3}(?:[.\\s][0-9]{3})+(?:,[0-9]{1,2})?|[0-9]+(?:[.,][0-9]{1,2})?)';
  const m = t.match(new RegExp(`(?:€|eur(?:o)?)\\s*${num}`, 'i')) || t.match(new RegExp(`${num}\\s*(?:€|eur)`, 'i'));
  let importo = null;
  if (m) {
    let x = m[1].replace(/\s/g, '');
    if (x.includes(',')) x = x.replace(/\./g, '').replace(',', '.');
    else if (/\.\d{3}$/.test(x)) x = x.replace(/\./g, '');
    importo = Number(x);
    if (!Number.isFinite(importo) || importo <= 0) importo = null;
  }
  const causale = (t.match(/AULA[-\s]?([A-Z2-9]{5})\b/i) || [])[1];
  return { importo, causale: causale ? 'AULA-' + causale.toUpperCase() : null, uscita, piccolo };
}
export function abbinaSms(letto, iscrizioni) {
  if (letto.causale) {
    const r = iscrizioni.find((i) => i.causale === letto.causale);
    if (r) return { corso: r.corso, studente: r.studente, come: 'causale' };
  }
  const nomi = iscrizioni.filter((i) => {
    const n = senzaAccenti(i.nome).trim(), c = senzaAccenti(i.cognome).trim();
    return n && c && letto.piccolo.includes(n) && letto.piccolo.includes(c);
  });
  const persone = [...new Set(nomi.map((i) => i.studente))];
  if (persone.length !== 1) return null;
  const sue = nomi.filter((i) => i.studente === persone[0]).sort((a, b) => b.dovuto - a.dovuto || (a.stato === 'attivo' ? -1 : 1));
  return { corso: sue[0].corso, studente: persone[0], come: 'nome' };
}

// ---------- Fatture in Cloud ----------
const FIC = 'https://api-v2.fattureincloud.it';
async function fic(env, metodo, percorso, corpo) {
  if (!env.FIC_TOKEN) throw new Error('Fatture in Cloud non collegato (manca FIC_TOKEN)');
  const r = await fetch(FIC + percorso, {
    method: metodo, headers: { authorization: `Bearer ${env.FIC_TOKEN}`, 'content-type': 'application/json', accept: 'application/json' },
    body: corpo ? JSON.stringify(corpo) : undefined, signal: AbortSignal.timeout(20000),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Fatture in Cloud ${r.status}: ${JSON.stringify(d.error || d).slice(0, 300)}`);
  return d;
}
async function impostazione(aDO, env, chiave, valore) {
  return valore === undefined ? (await aDO(env, '/aula-impostazione', { chiave })).valore : aDO(env, '/aula-impostazione', { chiave, valore });
}
async function aziendaFic(env, aDO) {
  const gia = await impostazione(aDO, env, 'fic_azienda');
  if (gia) return Number(gia);
  const d = await fic(env, 'GET', '/user/companies');
  const id = d.data?.companies?.[0]?.id;
  if (!id) throw new Error('Nessuna azienda su Fatture in Cloud');
  await impostazione(aDO, env, 'fic_azienda', String(id));
  return id;
}
// Le scelte fiscali (aliquota, conto di saldo, numerazione, bollo) si copiano dall'ultima fattura emessa da Carmine.
async function modelloFic(env, aDO, az) {
  const gia = await impostazione(aDO, env, 'fic_modello');
  if (gia) return JSON.parse(gia);
  const elenco = await fic(env, 'GET', `/c/${az}/issued_documents?type=invoice&per_page=5&sort=-date&fieldset=detailed`);
  const f = (elenco.data || []).find((x) => x.items_list?.length && x.payments_list?.length);
  if (!f) throw new Error('Nessuna fattura precedente da usare come modello');
  const voce = f.items_list.find((i) => !/bollo/i.test(i.name || '')) || f.items_list[0];
  const m = {
    vat: voce.vat?.id ?? 0, conto: f.payments_list.find((p) => p.payment_account?.id)?.payment_account?.id ?? null,
    vat_kind: f.ei_data?.vat_kind || 'I', numeration: f.numeration || '', bollo: Boolean(f.stamp_duty) || f.items_list.some((i) => /bollo/i.test(i.name || '')),
    da: f.id,
  };
  if (!m.conto) throw new Error('Nell\'ultima fattura manca il conto di saldo');
  await impostazione(aDO, env, 'fic_modello', JSON.stringify(m));
  return m;
}
export async function emettiFattura(env, aDO, idPagamento) {
  const { pagamento: p, studente: s, corso: co } = await aDO(env, '/aula-pagamento', { id: idPagamento });
  if (!p || !s || !co) return { ok: false };
  if (p.fattura) return { ok: true, gia: true };
  if (env.AULA_FIC !== '1') { await aDO(env, '/aula-fattura', { id: p.id, stato: 'da-fare' }); return { ok: false, errore: 'Fatture automatiche spente (AULA_FIC)' }; }
  try {
    const az = await aziendaFic(env, aDO);
    const m = await modelloFic(env, aDO, az);
    const f = s.fatturazione || {};
    const persona = {
      name: `${f.nome || s.nome} ${f.cognome || s.cognome}`.trim(), first_name: f.nome || s.nome, last_name: f.cognome || s.cognome, type: 'person',
      tax_code: f.cf || '', address_street: f.indirizzo || '', address_postal_code: f.cap || '', address_city: f.comune || '',
      address_province: f.provincia || '', country: (f.paese || 'IT') === 'IT' ? 'Italia' : f.paese, email: s.email, phone: s.telefono || '',
      e_invoice: true, ei_code: '0000000',
    };
    let cliente = s.fic_cliente;
    if (!cliente) cliente = (await fic(env, 'POST', `/c/${az}/entities/clients`, { data: persona })).data?.id;
    const n = Math.round(p.importo / co.prezzo);
    const voce = `${co.tipo === 'gruppo' ? 'Lezioni del corso di gruppo' : 'Lezioni individuali'} di ${co.materia || co.nome}`
      + (Math.abs(n * co.prezzo - p.importo) < 0.01 && n > 0 ? ` (${n} ${n === 1 ? 'lezione' : 'lezioni'})` : '');
    const corpo = { data: {
      type: 'invoice', entity: { id: cliente, ...persona }, date: p.data, ...(m.numeration ? { numeration: m.numeration } : {}),
      use_gross_prices: true, items_list: [{ name: voce, gross_price: p.importo, qty: 1, vat: { id: m.vat } }],
      payments_list: [{ amount: p.importo, due_date: p.data, paid_date: p.data, status: 'paid', payment_account: { id: m.conto } }],
      e_invoice: true, ei_data: { vat_kind: m.vat_kind, payment_method: 'MP05' },
      ...(m.bollo && p.importo > 77.47 ? { stamp_duty: 2 } : {}),
    } };
    const doc = (await fic(env, 'POST', `/c/${az}/issued_documents`, corpo)).data;
    let stato = 'creata';
    if (env.AULA_FIC_INVIO === '1') {
      await fic(env, 'POST', `/c/${az}/issued_documents/${doc.id}/e_invoice/send`, { data: {} });
      stato = 'inviata';
    }
    await aDO(env, '/aula-fattura', { id: p.id, fattura: String(doc.id), stato, cliente, studente: s.id });
    return { ok: true, stato };
  } catch (e) {
    const msg = String(e?.message || e).slice(0, 240);
    console.log('aula fattura', p.id, msg);
    await aDO(env, '/aula-fattura', { id: p.id, stato: 'errore: ' + msg });
    return { ok: false, errore: msg };
  }
}

// ---------- email ----------
async function emailStudente(env, a, oggetto, righe, tasto) {
  const messaggio = componiEmail({ subject: oggetto, categoria: 'Aula', righe, pulsante: tasto });
  return (await inviaEmailResend(env, a, messaggio, undefined, 'aula')).ok;
}

// ---------- percorsi del Worker ----------
// h = { aDO, firmaToken, leggiToken, json, leggiCookie, emailValida, normalizza }
export async function gestisciAula(req, env, ctx, p, h) {
  const { aDO, json } = h;
  const url = new URL(req.url);
  const origine = url.origin;
  const POST = req.method === 'POST';
  const admin = async () => {
    const t = h.leggiCookie(req, 'admin');
    return Boolean(t && (await h.leggiToken(env, t))?.admin);
  };
  const studenteDaCookie = async () => {
    const t = h.leggiCookie(req, 'aula');
    const d = t ? await h.leggiToken(env, t) : null;
    return d?.scopo === 'aula' && d.s ? d.s : null;
  };
  const cookieStudente = async (id) => `aula=${encodeURIComponent(await h.firmaToken(env, { s: id, scopo: 'aula' }))}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax`;
  const linkPersonale = async (id) => `${origine}/aula/link/${encodeURIComponent(await h.firmaToken(env, { s: id, scopo: 'aula-link', scade: Date.now() + 30 * 864e5 }))}`;
  const pulisci = (x, n) => (typeof x === 'string' ? x.replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n) : '');
  const pagina = (html, titolo) => new Response(paginaHtml(html, titolo), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
  const iban = env.AULA_IBAN || '';

  // ===== pannello di Carmine =====
  if (p === '/admin/aula' || p.startsWith('/admin/aula/')) {
    if (!(await admin())) return Response.redirect(`${origine}/admin`, 302);
    if (p === '/admin/aula') return pagina(PANNELLO, 'Aula · pannello');
    if (p.startsWith('/admin/aula/entra/')) {
      const r = await aDO(env, '/aula-entra', { corso: p.split('/').pop(), chi: 'docente' });
      if (r.ok && r.meet) return Response.redirect(r.meet, 302);
      return pagina('<h1>Aula</h1><p>Lezione registrata, ma il corso non ha ancora il link di Google Meet. Aggiungilo dal pannello.</p><p><a class="tasto" href="/admin/aula">Torna al pannello</a></p>', 'Aula');
    }
    if (p === '/admin/aula/api/quadro') {
      const q = await aDO(env, '/aula-quadro', {});
      const k = await h.firmaToken(env, { scopo: 'aula-sms' });
      return json({ ...q, iban, intestatario: AULA.intestatario, regole: AULA, sms: `${origine}/api/aula/sms?k=${encodeURIComponent(k)}`,
        fic: Boolean(env.FIC_TOKEN), ficAttive: env.AULA_FIC === '1', ficInvio: env.AULA_FIC_INVIO === '1' }, 200, { 'cache-control': 'no-store' });
    }
    if (!POST) return null;
    const c = await req.json().catch(() => ({}));
    const azione = p.slice('/admin/aula/api/'.length);
    switch (azione) {
      case 'corso-nuovo': {
        const tipo = c.tipo === 'individuale' ? 'individuale' : 'gruppo';
        const nome = pulisci(c.nome, 80), materia = pulisci(c.materia, 80);
        if (nome.length < 2) return json({ errore: 'Scrivi il nome del corso.' }, 400);
        const id = nuovoId();
        let meet = /^https:\/\/meet\.google\.com\/[a-z0-9-]+$/i.test(c.meet || '') ? c.meet : '';
        if (!meet) meet = await stanzaMeet(env, aDO, nome, id).catch((e) => { console.log('aula meet', String(e?.message || e)); return ''; }) || '';
        const r = await aDO(env, '/aula-crea-corso', { id, tipo, nome, materia, orari: pulisci(c.orari, 120), meet,
          prezzo: Number(c.prezzo) > 0 ? Number(c.prezzo) : AULA[tipo].prezzo, ogni: Number(c.ogni) > 0 ? Math.round(Number(c.ogni)) : AULA[tipo].ogni });
        return json({ ok: true, corso: r.corso, invito: `${origine}/aula/invito/${r.corso.invito}`, meetCreato: Boolean(meet) });
      }
      case 'corso-aggiorna': {
        const campi = {};
        if (typeof c.nome === 'string') campi.nome = pulisci(c.nome, 80);
        if (typeof c.materia === 'string') campi.materia = pulisci(c.materia, 80);
        if (typeof c.orari === 'string') campi.orari = pulisci(c.orari, 120);
        if (typeof c.meet === 'string' && (c.meet === '' || /^https:\/\/meet\.google\.com\/[a-z0-9-]+$/i.test(c.meet))) campi.meet = c.meet;
        if (c.stato === 'attivo' || c.stato === 'chiuso') campi.stato = c.stato;
        if (Number(c.prezzo) > 0) campi.prezzo = Number(c.prezzo);
        if (Number(c.ogni) > 0) campi.ogni = Math.round(Number(c.ogni));
        return json(await aDO(env, '/aula-corso-aggiorna', { id: String(c.id || ''), campi }));
      }
      case 'lezione-annulla': return json(await aDO(env, '/aula-lezione-annulla', { id: String(c.id || ''), annullata: Boolean(c.annullata) }));
      case 'lezione-aggiungi': return json(await aDO(env, '/aula-lezione-aggiungi', { corso: String(c.corso || ''), giorno: String(c.giorno || '') }));
      case 'esci': return json(await aDO(env, '/aula-esci', { corso: String(c.corso || ''), studente: String(c.studente || ''), giorno: c.giorno }));
      case 'rientra': return json(await aDO(env, '/aula-rientra', { corso: String(c.corso || ''), studente: String(c.studente || '') }));
      case 'paga': {
        const importo = Number(String(c.importo).replace(',', '.'));
        if (!(importo > 0)) return json({ errore: 'Importo non valido.' }, 400);
        const r = await aDO(env, '/aula-paga', { corso: String(c.corso || ''), studente: String(c.studente || ''), importo, fonte: 'manuale',
          data: /^\d{4}-\d{2}-\d{2}$/.test(c.data || '') ? c.data : undefined });
        if (r.ok) ctx.waitUntil(emettiFattura(env, aDO, r.id));
        if (r.ok && c.bonifico) await aDO(env, '/aula-bonifico-chiudi', { id: String(c.bonifico), stato: 'abbinato' });
        return json(r);
      }
      case 'pagamento-annulla': return json(await aDO(env, '/aula-pagamento-annulla', { id: String(c.id || '') }));
      case 'fattura-riprova': return json(await emettiFattura(env, aDO, String(c.id || '')));
      case 'bonifico-scarta': return json(await aDO(env, '/aula-bonifico-chiudi', { id: String(c.id || ''), stato: 'scartato' }));
      case 'modello-fic-azzera': await impostazione(aDO, env, 'fic_modello', null); return json({ ok: true });
    }
    return json({ errore: 'Azione sconosciuta' }, 404);
  }

  // ===== SMS della banca, inoltrato dall'automazione di Comandi Rapidi =====
  if (p === '/api/aula/sms' && POST) {
    const k = url.searchParams.get('k') || '';
    if ((await h.leggiToken(env, k))?.scopo !== 'aula-sms') return json({ errore: 'chiave' }, 403);
    const tipo = req.headers.get('content-type') || '';
    const testo = tipo.includes('json') ? String((await req.json().catch(() => ({}))).testo || '') : await req.text();
    const letto = leggiSms(testo.slice(0, 2000));
    if (letto.uscita || !letto.importo) return json({ ok: true, ignorato: true });
    const { iscrizioni } = await aDO(env, '/aula-iscrizioni-attive', {});
    const a = abbinaSms(letto, iscrizioni);
    if (!a) {
      await aDO(env, '/aula-bonifico', { testo: testo.slice(0, 600), importo: letto.importo });
      return json({ ok: true, abbinato: false });
    }
    const r = await aDO(env, '/aula-paga', { corso: a.corso, studente: a.studente, importo: letto.importo, fonte: 'sms', testo: testo.slice(0, 600) });
    if (r.ok) ctx.waitUntil(emettiFattura(env, aDO, r.id));
    return json({ ok: true, abbinato: true, come: a.come });
  }

  // ===== studenti =====
  if (p.startsWith('/aula/invito/')) {
    const cod = p.split('/').pop();
    const { corso } = await aDO(env, '/aula-invito', { codice: cod });
    if (!corso) return pagina('<h1>Invito non valido</h1><p>Il link d’iscrizione non è corretto. Chiedi a Carmine un link nuovo.</p>', 'Aula');
    return pagina(paginaIscrizione(corso, cod), `Iscrizione · ${corso.nome}`);
  }
  if (p === '/api/aula/iscriviti' && POST) {
    const c = await req.json().catch(() => ({}));
    const email = h.normalizza(c.email);
    const nome = pulisci(c.nome, 60), cognome = pulisci(c.cognome, 60), telefono = pulisci(c.telefono, 30);
    if (nome.length < 2 || cognome.length < 2) return json({ errore: 'Scrivi nome e cognome.' }, 400);
    if (!h.emailValida(email)) return json({ errore: 'Scrivi un indirizzo email valido.' }, 400);
    if (!/^[+0-9 ]{6,20}$/.test(telefono)) return json({ errore: 'Scrivi un numero di telefono valido.' }, 400);
    if (c.accetto !== true) return json({ errore: 'Per iscriverti devi accettare le condizioni.' }, 400);
    const f = leggiFatturazione({ nome: c.f_nome || nome, cognome: c.f_cognome || cognome, indirizzo: c.indirizzo || '', cap: c.cap || '',
      comune: c.comune || '', provincia: c.provincia || '', paese: c.paese || 'IT', cf: c.cf || '' });
    if (f.errore) return json({ errore: f.errore }, 400);
    const r = await aDO(env, '/aula-iscrivi', { codice: String(c.codice || ''), email, nome, cognome, telefono, fatturazione: f.dati });
    if (!r.ok) return json({ errore: 'Invito non valido.' }, 400);
    const link = await linkPersonale(r.studente);
    ctx.waitUntil(emailStudente(env, email, 'La tua iscrizione all’Aula di Carmine', [
      `Ciao ${nome},`, 'la tua iscrizione è registrata. Dalla tua pagina entri in lezione, vedi le lezioni seguite e quanto c’è da pagare, con IBAN e causale già pronti.',
      'Il link qui sotto apre la tua pagina anche da un altro dispositivo.',
    ], ['Apri la tua pagina', link]));
    return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json', 'set-cookie': await cookieStudente(r.studente) } });
  }
  if (p.startsWith('/aula/link/')) {
    const d = await h.leggiToken(env, decodeURIComponent(p.slice('/aula/link/'.length)));
    if (d?.scopo !== 'aula-link' || !(d.scade > Date.now())) return pagina('<h1>Link scaduto</h1><p>Il link non è più valido. <a href="/aula">Chiedine uno nuovo</a>.</p>', 'Aula');
    return new Response(null, { status: 302, headers: { location: '/aula', 'set-cookie': await cookieStudente(d.s) } });
  }
  if (p === '/api/aula/accedi' && POST) {
    const email = h.normalizza((await req.json().catch(() => ({}))).email);
    if (h.emailValida(email)) {
      const { studente } = await aDO(env, '/aula-studente-email', { email });
      if (studente) ctx.waitUntil(emailStudente(env, email, 'Il link alla tua pagina dell’Aula', [
        `Ciao ${studente.nome},`, 'ecco il link per aprire la tua pagina dell’Aula su questo dispositivo. Vale 30 giorni.',
      ], ['Apri la tua pagina', await linkPersonale(studente.id)]));
    }
    return json({ ok: true }); // stessa risposta che l'email sia iscritta o no
  }
  if (p === '/aula/esci') return new Response(null, { status: 302, headers: { location: '/aula', 'set-cookie': 'aula=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax' } });
  if (p === '/aula' || p === '/aula/') {
    const id = await studenteDaCookie();
    if (!id) return pagina(PAGINA_ACCEDI, 'Aula');
    return pagina(PAGINA_STUDENTE, 'La tua Aula');
  }
  if (p === '/api/aula/io') {
    const id = await studenteDaCookie();
    if (!id) return json({ errore: 'accesso' }, 401);
    const d = await aDO(env, '/aula-studente', { id });
    if (!d.studente) return json({ errore: 'accesso' }, 401);
    return json({ ...d, iban, intestatario: AULA.intestatario, whatsapp: AULA.whatsapp }, 200, { 'cache-control': 'private, no-store' });
  }
  if (p.startsWith('/aula/entra/')) {
    const id = await studenteDaCookie();
    if (!id) return Response.redirect(`${origine}/aula`, 302);
    const r = await aDO(env, '/aula-entra', { corso: p.split('/').pop(), chi: id });
    if (r.ok && r.meet) return Response.redirect(r.meet, 302);
    return pagina(`<h1>Lezione</h1><p>${r.ok ? 'Il link della lezione non è ancora pronto: scrivi a Carmine su WhatsApp.' : 'Non risulti iscritto a questo corso.'}</p><p><a class="tasto" href="/aula">Torna alla tua pagina</a></p>`, 'Aula');
  }
  if (p === '/api/aula/lascio' && POST) {
    const id = await studenteDaCookie();
    if (!id) return json({ errore: 'accesso' }, 401);
    return json(await aDO(env, '/aula-esci', { corso: String((await req.json().catch(() => ({}))).corso || ''), studente: id }));
  }
  return null;
}

// Cron orario: chiude i corsi fermi e riprova le fatture rimaste in errore (una volta al giorno, alle 9).
export async function manutenzioneAula(env, aDO) {
  const r = await aDO(env, '/aula-manutenzione', {});
  if (r.chiusi?.length) console.log('aula: corsi chiusi', r.chiusi.join(', '));
  return r;
}

// ---------- pagine ----------
function paginaHtml(corpo, titolo) {
  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${esc(titolo)}</title><style>${CSS}</style></head><body>${corpo.startsWith('<main') ? corpo : `<main>${corpo}</main>`}</body></html>`;
}
const CSS = `
*{box-sizing:border-box}body{margin:0;font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;background:#f6f7f9;color:#0f172a;-webkit-font-smoothing:antialiased}
main{max-width:720px;margin:0 auto;padding:18px 16px 96px}h1{font-size:24px;margin:4px 0 2px}h2{font-size:13px;font-weight:600;color:#475569;margin:20px 4px 8px}
a{color:#1d4ed8;text-decoration:none}.piccolo{font-size:12px;color:#64748b}.scheda{background:#fff;border-radius:14px;padding:12px 14px}
.tasto{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:44px;padding:0 16px;border-radius:12px;background:#1d4ed8;color:#fff;font-weight:600;font-size:14px;border:0;cursor:pointer;font-family:inherit}
.tasto.chiaro{background:#fff;color:#0f172a;box-shadow:inset 0 0 0 1px #d1d5db}.tasto.piccolo{height:34px;padding:0 12px;font-size:12px;border-radius:10px}
label{display:block;font-size:12px;font-weight:600;color:#475569;margin:10px 0 5px}input,select,textarea{width:100%;height:44px;border:1px solid #d1d5db;border-radius:10px;padding:0 12px;font:inherit;font-size:15px;background:#fff;color:#0f172a}
textarea{height:auto;padding:10px 12px}.griglia2{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.errore{color:#b91c1c;font-size:14px;margin-top:10px}
.riga{display:flex;align-items:center;gap:12px;background:#fff;border-radius:14px;padding:12px 14px;margin-bottom:8px}.riga .testo{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.riga b{font-size:14px}.riga .sotto{font-size:12px;color:#64748b}.rosso{box-shadow:inset 3px 0 0 #dc2626}.giallo{box-shadow:inset 3px 0 0 #f5b301}.verde{box-shadow:inset 3px 0 0 #16a34a}
.pallino{width:10px;height:10px;border-radius:99px;flex:none}.seg{display:flex;gap:3px}.seg span{width:12px;height:6px;border-radius:3px;background:#e5e7eb}
.conta{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.conta div{border-radius:14px;padding:12px;display:flex;flex-direction:column}.conta b{font-size:24px}
.nascosto{display:none!important}.schede{display:flex;gap:6px;overflow-x:auto;padding:2px 0}.schede button{height:36px;padding:0 14px;border-radius:999px;border:0;background:#eef2f7;font:inherit;font-size:13px;font-weight:600;color:#0f172a;cursor:pointer;white-space:nowrap}
.schede button.sel{background:#1d4ed8;color:#fff}.barrato{text-decoration:line-through;color:#94a3b8}
.copia{display:flex;align-items:center;gap:10px;background:#f6f7f9;border-radius:12px;padding:10px 12px;margin-top:8px}.copia div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.copia b{font-size:14px;word-break:break-all}dialog{border:0;border-radius:18px;padding:18px;max-width:420px;width:calc(100% - 32px)}dialog::backdrop{background:rgba(15,23,42,.35)}
`;

function paginaIscrizione(co, cod) {
  const pagamento = co.tipo === 'gruppo'
    ? `${co.prezzo} € a lezione, con bonifico ogni ${co.ogni} lezioni. La prima lezione la paghi solo se decidi di continuare. Puoi lasciare il corso quando vuoi: paghi solo le lezioni fatte.`
    : `${co.prezzo} € a lezione, con bonifico. Puoi pagare anche più lezioni insieme: restano come credito.`;
  return `<main><p class="piccolo">Invito di ${esc(AULA.intestatario)}</p><h1>${esc(co.nome)}</h1>
<p style="color:#475569;margin:4px 0 14px">${esc(co.materia || '')}${co.orari ? ' · ' + esc(co.orari) : ''}${co.materia || co.orari ? ' · ' : ''}su Google Meet</p>
<div class="scheda" style="background:#eff4ff;font-size:14px;line-height:1.5">${esc(pagamento)}</div>
<form id="f" autocomplete="on">
<div class="griglia2"><div><label for="nome">Nome</label><input id="nome" name="given-name" autocomplete="given-name" required></div>
<div><label for="cognome">Cognome</label><input id="cognome" name="family-name" autocomplete="family-name" required></div></div>
<label for="telefono">Telefono WhatsApp</label><input id="telefono" type="tel" autocomplete="tel" required>
<label for="email">Email</label><input id="email" type="email" autocomplete="email" required>
<h2 style="margin-left:0">Dati per la fattura</h2>
<label for="cf">Codice fiscale</label><input id="cf" autocapitalize="characters" required>
<label for="indirizzo">Indirizzo</label><input id="indirizzo" autocomplete="street-address" required>
<div class="griglia2"><div><label for="cap">CAP</label><input id="cap" inputmode="numeric" autocomplete="postal-code" required></div>
<div><label for="comune">Comune</label><input id="comune" autocomplete="address-level2" required></div></div>
<label for="provincia">Provincia (sigla)</label><input id="provincia" maxlength="2" autocapitalize="characters" required>
<details style="margin-top:12px"><summary class="piccolo">La fattura va intestata a un’altra persona (per esempio un genitore)</summary>
<div class="griglia2"><div><label for="f_nome">Nome dell’intestatario</label><input id="f_nome"></div><div><label for="f_cognome">Cognome dell’intestatario</label><input id="f_cognome"></div></div>
<p class="piccolo">Codice fiscale e indirizzo qui sopra vanno allora riferiti all’intestatario.</p></details>
<label style="display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:13px;color:#334155;margin-top:16px"><input id="ok" type="checkbox" style="width:20px;height:20px;flex:none;margin:0">
<span>I miei dati servono per le lezioni e per la fattura. Accetto le condizioni del corso descritte qui sopra e l’<a href="/privacy" target="_blank">informativa privacy</a>.</span></label>
<p id="err" class="errore" role="alert"></p>
<button class="tasto" style="width:100%;margin-top:14px;height:52px;font-size:16px" type="submit">Iscriviti</button></form></main>
<script>
document.getElementById('f').addEventListener('submit', async (e) => {
  e.preventDefault();
  const v = (id) => document.getElementById(id).value.trim();
  const err = document.getElementById('err'); err.textContent = '';
  const corpo = { codice: ${JSON.stringify(cod)}, nome: v('nome'), cognome: v('cognome'), telefono: v('telefono'), email: v('email'), cf: v('cf'), indirizzo: v('indirizzo'),
    cap: v('cap'), comune: v('comune'), provincia: v('provincia'), paese: 'IT', f_nome: v('f_nome'), f_cognome: v('f_cognome'), accetto: document.getElementById('ok').checked };
  const r = await fetch('/api/aula/iscriviti', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { err.textContent = d.errore || 'Qualcosa non ha funzionato. Riprova.'; return; }
  location.href = '/aula';
});
</script>`;
}

const PAGINA_ACCEDI = `<main><p class="piccolo">Aula · ${esc(AULA.intestatario)}</p><h1>La tua Aula</h1>
<p style="color:#475569">Scrivi l’email con cui ti sei iscritto: ti mando il link per aprire la tua pagina su questo dispositivo.</p>
<form id="f"><label for="email">Email</label><input id="email" type="email" autocomplete="email" required>
<button class="tasto" style="width:100%;margin-top:14px" type="submit">Mandami il link</button><p id="ok" class="piccolo" style="margin-top:12px"></p></form></main>
<script>document.getElementById('f').addEventListener('submit', async (e) => { e.preventDefault();
await fetch('/api/aula/accedi', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: document.getElementById('email').value }) });
document.getElementById('ok').textContent = 'Se l’email è iscritta, tra poco ricevi il link. Controlla anche lo spam.'; });</script>`;

const PAGINA_STUDENTE = `<main id="app"><p class="piccolo">Caricamento…</p></main>
<script>
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euro = (n) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
const data = (g) => new Date(g + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'long' });
const ibanSpazi = (x) => x.replace(/(.{4})/g, '$1 ').trim();
const VERDI = ['#86d9a4', '#22a355', '#166534', '#14532d'];
function copia(t, b) { navigator.clipboard?.writeText(t); const p = b.textContent; b.textContent = 'Copiato'; setTimeout(() => b.textContent = p, 1500); }
async function carica() {
  const r = await fetch('/api/aula/io'); if (!r.ok) { location.href = '/aula/esci'; return; }
  const d = await r.json(); const s = d.studente;
  let h = '<p class="piccolo">Aula · ' + esc(d.intestatario) + '</p><h1>Ciao ' + esc(s.nome) + '</h1>';
  for (const i of d.iscrizioni) {
    const q = i.quadro, c = i.corso, attivo = i.stato === 'attivo';
    h += '<h2>' + esc(c.nome) + (c.materia && !c.nome.includes(c.materia) ? ' · ' + esc(c.materia) : '') + (attivo ? '' : ' · <span class="barrato">corso lasciato</span>') + '</h2>';
    if (attivo) h += '<div class="scheda" style="background:#1d4ed8;color:#fff;display:flex;flex-direction:column;gap:10px">'
      + (c.orari ? '<span style="font-size:13px;color:#dbe5ff">' + esc(c.orari) + '</span>' : '')
      + '<a class="tasto" style="background:#fff;color:#1d4ed8;height:52px;font-size:16px" href="/aula/entra/' + esc(c.id) + '">Entra in lezione</a>'
      + '<span style="font-size:12px;color:#c7d6ff">Il link è sempre lo stesso: entrando, la lezione si registra da sola.</span></div>';
    const coordinate = (sfondo) => (d.iban ? '<div class="copia"' + sfondo + '><div><span class="piccolo">IBAN · ' + esc(d.intestatario) + '</span><b>' + esc(ibanSpazi(d.iban)) + '</b></div><button class="tasto chiaro piccolo" onclick="copia(\\'' + esc(d.iban) + '\\', this)">Copia</button></div>' : '')
      + '<div class="copia"' + sfondo + '><div><span class="piccolo">Causale</span><b>' + esc(i.causale) + '</b></div><button class="tasto chiaro piccolo" onclick="copia(\\'' + esc(i.causale) + '\\', this)">Copia</button></div>';
    if (q.daPagare > 0 && q.colore !== 'verde') {
      const col = q.colore === 'rosso' ? '#dc2626' : '#f5b301';
      h += '<div class="scheda" style="margin-top:10px;box-shadow:inset 0 0 0 2px ' + col + '"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><b style="color:#92400e">Da pagare</b><b style="font-size:24px">' + euro(q.daPagare) + '</b></div>'
        + '<p class="piccolo" style="margin:6px 0 0">' + q.nonPagate + ' ' + (q.nonPagate === 1 ? 'lezione' : 'lezioni') + ' da ' + euro(q.prezzo) + '</p>'
        + coordinate('') + '<p class="piccolo" style="margin:10px 0 0">Quando il bonifico arriva, questa scheda diventa verde da sola e la fattura ti arriva per email.</p></div>';
    } else if (c.tipo === 'individuale') {
      const k = Math.min(q.credito, 4);
      h += '<div class="scheda" style="margin-top:10px;background:' + (k ? VERDI[k - 1] : '#e7f5ec') + ';color:' + (k >= 2 ? '#fff' : '#14532d') + '">'
        + '<span style="font-size:12px;font-weight:600">Credito</span><div style="font-size:32px;font-weight:700">' + q.credito + ' <span style="font-size:15px">' + (q.credito === 1 ? 'lezione già pagata' : 'lezioni già pagate') + '</span></div>'
        + '<span style="font-size:12px">A ogni lezione il credito scende di 1. Per pagarne altre: ' + euro(q.prezzo) + ' a lezione, anche più insieme.</span></div>'
        + coordinate(' style="background:#fff"');
    } else {
      const manca = c.ogni - q.verso;
      h += '<div class="scheda" style="margin-top:10px;background:#e7f5ec;color:#14532d"><b>In regola</b><p style="margin:4px 0 0;font-size:13px;color:#166534">'
        + (q.verso ? 'Sei a ' + q.verso + (q.verso === 1 ? ' lezione' : ' lezioni') + ' su ' + c.ogni + '. Il pagamento di ' + euro(c.ogni * q.prezzo) + ' arriva dopo la ' + c.ogni + 'ª lezione' + (manca ? ' (ne ' + (manca === 1 ? 'manca 1' : 'mancano ' + manca) + ')' : '') + '.' : 'Nessuna lezione da pagare.') + '</p>'
        + (q.verso ? '<details style="margin-top:8px"><summary class="piccolo" style="color:#166534">Vuoi pagare in anticipo?</summary>' + coordinate(' style="background:#fff"') + '</details>' : '') + '</div>';
    }
    h += '<div class="conta" style="grid-template-columns:1fr 1fr;margin-top:10px"><div class="scheda"><b>' + q.fatte + '</b><span class="piccolo">lezioni contate</span></div><div class="scheda"><b>' + euro(q.pagato) + '</b><span class="piccolo">pagati</span></div></div>';
    if (i.lezioni.length) h += '<details style="margin-top:8px"><summary class="piccolo">Lezioni registrate</summary><div class="scheda" style="margin-top:6px">' + i.lezioni.map((l) => '<div class="piccolo" style="padding:4px 0">' + (l.annullata ? '<span class="barrato">' : '') + esc(data(l.giorno)) + (l.annullata ? '</span> annullata' : l.presente ? ' · presente' : ' · assente (vale comunque per il gruppo)') + '</div>').join('') + '</div></details>';
    if (attivo) h += '<p style="text-align:center;margin:14px 0 0"><button class="tasto chiaro piccolo" onclick="lascia(\\'' + esc(c.id) + '\\')">Lascio il corso</button></p>';
  }
  if (d.pagamenti.length) h += '<h2>Pagamenti</h2><div class="scheda">' + d.pagamenti.map((p) => '<div style="display:flex;justify-content:space-between;padding:6px 0;font-size:13px"><span>' + esc(data(p.data)) + ' · bonifico</span><b>' + euro(p.importo) + '</b></div>').join('') + '</div>';
  h += '<p class="piccolo" style="margin-top:24px">Per qualsiasi cosa: <a href="https://wa.me/' + esc(d.whatsapp) + '">WhatsApp</a> · <a href="/aula/esci">Esci</a></p>';
  document.getElementById('app').innerHTML = h;
}
async function lascia(corso) {
  if (!confirm('Vuoi davvero lasciare il corso? Da oggi non ti vengono più contate lezioni.')) return;
  await fetch('/api/aula/lascio', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ corso }) });
  carica();
}
carica();
</script>`;

// Pannello di Carmine: versione A (semaforo) con la barra delle domande, scheda Gruppi (versione B), Studenti e Soldi.
const PANNELLO = `<main id="app"><p class="piccolo">Caricamento…</p></main>
<dialog id="dlg"></dialog>
<script>
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const euro = (n) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);
const data = (g) => g ? new Date(g + 'T12:00:00').toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }) : '';
const ibanSpazi = (x) => x.replace(/(.{4})/g, '$1 ').trim();
const COL = { rosso: '#dc2626', giallo: '#f5b301', verde: '#16a34a', uscito: '#94a3b8' };
let Q = null, scheda = 'oggi', filtro = '', gruppoSel = null;
async function api(azione, corpo) {
  const r = await fetch('/admin/aula/api/' + azione, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(corpo || {}) });
  const d = await r.json().catch(() => ({})); if (!r.ok) alert(d.errore || 'Errore'); return d;
}
async function carica() { const r = await fetch('/admin/aula/api/quadro'); if (r.status === 401 || r.redirected) { location.href = '/admin'; return; } Q = await r.json(); disegna(); }
function tel(t) { const c = String(t || '').replace(/^\\+/, '').replace(/[^0-9]/g, ''); return /^3\\d{8,9}$/.test(c) ? '39' + c : c.replace(/^00/, ''); }
function messaggio(r) {
  return 'Ciao ' + r.nome + ', ti ricordo il pagamento di ' + euro(r.daPagare) + ' per ' + (r.tipo === 'gruppo' ? 'le lezioni del ' + r.corsoNome : 'le lezioni individuali') + '.'
    + (Q.iban ? ' IBAN ' + ibanSpazi(Q.iban) + ' intestato a ' + Q.intestatario + ',' : '') + ' causale ' + r.causale + '. Grazie!';
}
function rigaStudente(r, conTasti) {
  const sotto = r.colore === 'rosso' ? r.corsoNome + ' · in ritardo da ' + r.ritardo + ' gg' : r.colore === 'giallo' ? r.corsoNome + ' · da ' + (r.ritardo ? r.ritardo + ' gg' : 'oggi')
    : r.colore === 'uscito' ? r.corsoNome + ' · uscito il ' + data(r.al) : r.tipo === 'individuale' ? r.corsoNome + (r.credito ? ' · credito ' + r.credito : '') : r.corsoNome + ' · ' + r.verso + ' di ' + r.ogni;
  return '<div class="riga ' + (r.colore === 'uscito' ? '' : r.colore) + '"><div class="testo"><b class="' + (r.stato === 'uscito' ? 'barrato' : '') + '">' + esc(r.nome + ' ' + r.cognome) + '</b><span class="sotto">' + esc(sotto)
    + (r.assenze >= ${AULA.assenzeAvviso} ? ' · <span style="color:#b45309">assente da ' + r.assenze + ' lezioni: ha lasciato?</span>' : '') + '</span></div>'
    + (r.daPagare > 0 ? '<b style="font-size:14px">' + euro(r.daPagare) + '</b>' : '')
    + (conTasti && r.daPagare > 0 ? '<a class="tasto chiaro piccolo" target="_blank" href="https://wa.me/' + tel(r.telefono) + '?text=' + encodeURIComponent(messaggio(r)) + '" aria-label="Scrivi su WhatsApp">WhatsApp</a>'
      + '<button class="tasto piccolo" onclick="paga(\\'' + r.corso + '\\',\\'' + r.studente + '\\',' + r.daPagare + ')">Pagato</button>' : '')
    + '<button class="tasto chiaro piccolo" aria-label="Scheda" onclick="apriStudente(\\'' + r.studente + '\\')">›</button></div>';
}
function disegna() {
  const tutte = Q.righe, att = tutte.filter((r) => r.stato === 'attivo' || r.daPagare > 0);
  const rossi = tutte.filter((r) => r.colore === 'rosso'), gialli = tutte.filter((r) => r.colore === 'giallo');
  const oggiLez = Q.corsi.filter((c) => c.oggi);
  let h = '<div style="display:flex;justify-content:space-between;align-items:center"><div><span class="piccolo">' + new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }) + '</span><h1>Aula</h1></div><a class="piccolo" href="/admin">Dashboard</a></div>'
    + '<input id="cerca" placeholder="Chiedi, per esempio «gruppo 10» o un nome" value="' + esc(filtro) + '" style="margin:10px 0 4px" oninput="filtro=this.value;disegnaRisposta()"><div id="risposta"></div>'
    + '<div class="schede" style="margin:10px 0">' + [['oggi', 'Oggi'], ['gruppi', 'Gruppi'], ['studenti', 'Studenti'], ['soldi', 'Soldi']].map(([k, t]) => '<button class="' + (scheda === k ? 'sel' : '') + '" onclick="scheda=\\'' + k + '\\';disegna()">' + t + '</button>').join('') + '</div>';
  if (scheda === 'oggi') {
    h += '<div class="conta"><div style="background:#fdecec"><b style="color:#b91c1c">' + rossi.length + '</b><span class="piccolo" style="color:#7f1d1d">in ritardo</span></div>'
      + '<div style="background:#fff4cc"><b style="color:#92400e">' + gialli.length + '</b><span class="piccolo" style="color:#78350f">devono pagare</span></div>'
      + '<div style="background:#e7f5ec"><b style="color:#166534">' + att.filter((r) => r.colore === 'verde').length + '</b><span class="piccolo" style="color:#14532d">in regola</span></div></div>';
    h += '<h2>Oggi</h2>' + (oggiLez.length ? oggiLez.map((c) => '<div class="riga"><div class="testo"><b' + (c.oggi.annullata ? ' class="barrato"' : '') + '>' + esc(c.nome) + '</b><span class="sotto">' + (c.tipo === 'gruppo' ? c.oggi.presenti - (c.oggi.docente ? 1 : 0) + ' entrati su ' + c.iscritti.filter((i) => i.stato === 'attivo').length : 'individuale') + ' · lezione n. ' + c.lezioniFatte + '</span></div>'
      + '<button class="tasto chiaro piccolo" onclick="annulla(\\'' + c.oggi.id + '\\',' + (c.oggi.annullata ? 0 : 1) + ')">' + (c.oggi.annullata ? 'Ripristina' : 'Annulla') + '</button></div>').join('') : '<p class="piccolo" style="margin:0 4px">Nessuna lezione registrata oggi.</p>');
    if (Q.bonifici.length) h += '<h2>Bonifici da abbinare</h2>' + Q.bonifici.map((b) => '<div class="riga giallo"><div class="testo"><b>' + (b.importo ? euro(b.importo) : 'Importo non letto') + '</b><span class="sotto">' + esc(b.testo) + '</span></div><button class="tasto piccolo" onclick="abbina(\\'' + b.id + '\\',' + (b.importo || 0) + ')">Abbina</button><button class="tasto chiaro piccolo" onclick="scarta(\\'' + b.id + '\\')">Scarta</button></div>').join('');
    h += '<h2 style="color:#b91c1c">In ritardo</h2>' + (rossi.map((r) => rigaStudente(r, true)).join('') || '<p class="piccolo" style="margin:0 4px">Nessuno.</p>');
    h += '<h2 style="color:#92400e">Devono pagare</h2>' + (gialli.map((r) => rigaStudente(r, true)).join('') || '<p class="piccolo" style="margin:0 4px">Nessuno.</p>');
    const avvisi = tutte.filter((r) => r.assenze >= ${AULA.assenzeAvviso} && r.stato === 'attivo');
    if (avvisi.length) h += '<h2 style="color:#b45309">Forse hanno lasciato</h2>' + avvisi.map((r) => '<div class="riga"><div class="testo"><b>' + esc(r.nome + ' ' + r.cognome) + '</b><span class="sotto">' + esc(r.corsoNome) + ' · assente alle ultime ' + r.assenze + ' lezioni</span></div><button class="tasto piccolo" onclick="esci(\\'' + r.corso + '\\',\\'' + r.studente + '\\')">Ha lasciato</button></div>').join('');
  }
  if (scheda === 'gruppi') {
    const corsi = Q.corsi; if (!gruppoSel && corsi.length) gruppoSel = corsi[0].id;
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="tasto piccolo" onclick="nuovoCorso(\\'gruppo\\')">+ Nuovo gruppo</button><button class="tasto chiaro piccolo" onclick="nuovoCorso(\\'individuale\\')">+ Nuovo individuale</button></div>';
    h += '<div class="schede">' + corsi.map((c) => '<button class="' + (c.id === gruppoSel ? 'sel' : '') + '" onclick="gruppoSel=\\'' + c.id + '\\';disegna()">' + esc(c.nome) + (c.stato === 'chiuso' ? ' · chiuso' : '') + '</button>').join('') + '</div>';
    const c = corsi.find((x) => x.id === gruppoSel);
    if (c) {
      const attivi = c.iscritti.filter((i) => i.stato === 'attivo').length, debito = c.iscritti.reduce((s, i) => s + i.daPagare, 0);
      h += '<div class="scheda" style="background:#eff4ff;margin-top:10px"><div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:17px">' + esc(c.materia || c.nome) + '</b><span class="piccolo" style="color:#1e3a8a;font-weight:600">' + esc(c.orari || '') + '</span></div>'
        + '<div style="display:flex;gap:20px;margin-top:8px"><div><b style="font-size:20px">' + c.lezioniFatte + '</b><div class="piccolo">lezioni</div></div><div><b style="font-size:20px">' + attivi + '</b><div class="piccolo">iscritti attivi</div></div><div><b style="font-size:20px">' + euro(c.prezzo) + '</b><div class="piccolo">a lezione · ogni ' + c.ogni + '</div></div><div><b style="font-size:20px">' + euro(debito) + '</b><div class="piccolo">da incassare</div></div></div>'
        + (c.stato === 'chiuso' ? '<p class="piccolo" style="color:#92400e">Chiuso il ' + data(c.chiuso) + ' (10 giorni senza lezioni). Si riapre da solo alla prossima entrata.</p>' : '') + '</div>';
      h += '<h2>Iscritti</h2>' + (c.iscritti.map((r) => '<div class="riga"><span class="pallino" style="background:' + COL[r.colore] + '"></span><div class="testo"><b class="' + (r.stato === 'uscito' ? 'barrato' : '') + '">' + esc(r.nome + ' ' + r.cognome) + '</b><span class="sotto">'
        + (r.stato === 'uscito' ? 'Uscito il ' + data(r.al) + (r.daPagare > 0 ? ' · deve ' + euro(r.daPagare) : ' · saldato') : r.daPagare > 0 && r.colore !== 'verde' ? euro(r.daPagare) + ' da pagare' : c.tipo === 'gruppo' ? r.verso + ' di ' + r.ogni + (r.dal > (c.recenti.at(-1)?.giorno || '') ? '' : '') : (r.credito ? 'Credito ' + r.credito + ' lezioni' : 'In regola')) + '</span></div>'
        + (c.tipo === 'gruppo' ? '<div class="seg">' + Array.from({ length: c.ogni }, (_, k) => '<span style="background:' + (k < r.verso ? COL[r.colore] === COL.verde ? '#1d4ed8' : COL[r.colore] : '#e5e7eb') + '"></span>').join('') + '</div>' : '')
        + '<button class="tasto chiaro piccolo" onclick="apriStudente(\\'' + r.studente + '\\')">›</button></div>').join('') || '<p class="piccolo" style="margin:0 4px">Ancora nessuno iscritto: manda il link d’iscrizione.</p>');
      h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="tasto" onclick="copiaInvito(\\'' + c.invito + '\\', this)">Copia link d’iscrizione</button><a class="tasto chiaro" href="/admin/aula/entra/' + c.id + '" target="_blank">Apri l’aula</a><button class="tasto chiaro" onclick="modificaCorso(\\'' + c.id + '\\')">Modifica</button></div>'
        + '<h2>Lezioni registrate</h2><div class="scheda">' + (c.recenti.map((l) => '<div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;font-size:13px"><span' + (l.annullata ? ' class="barrato"' : '') + '>' + data(l.giorno) + (l.manuale ? ' · aggiunta a mano' : '') + '</span><button class="tasto chiaro piccolo" onclick="annulla(\\'' + l.id + '\\',' + (l.annullata ? 0 : 1) + ')">' + (l.annullata ? 'Ripristina' : 'Annulla') + '</button></div>').join('') || '<span class="piccolo">Nessuna</span>')
        + '</div><button class="tasto chiaro piccolo" style="margin-top:8px" onclick="aggiungiLezione(\\'' + c.id + '\\')">+ Lezione fatta fuori dall’aula</button>';
    }
  }
  if (scheda === 'studenti') {
    const per = new Map(); for (const r of Q.righe) { if (!per.has(r.studente)) per.set(r.studente, []); per.get(r.studente).push(r); }
    h += [...per.values()].sort((a, b) => b.reduce((s, r) => s + r.daPagare, 0) - a.reduce((s, r) => s + r.daPagare, 0) || a[0].cognome.localeCompare(b[0].cognome))
      .map((rr) => { const r = rr[0], tot = rr.reduce((s, x) => s + x.daPagare, 0), peggio = rr.some((x) => x.colore === 'rosso') ? 'rosso' : rr.some((x) => x.colore === 'giallo') ? 'giallo' : 'verde';
        return '<div class="riga ' + peggio + '"><div class="testo"><b>' + esc(r.nome + ' ' + r.cognome) + '</b><span class="sotto">' + esc(rr.map((x) => x.corsoNome).join(' · ')) + '</span></div>' + (tot > 0 ? '<b>' + euro(tot) + '</b>' : '') + '<button class="tasto chiaro piccolo" onclick="apriStudente(\\'' + r.studente + '\\')">›</button></div>'; }).join('') || '<p class="piccolo">Nessuno studente ancora.</p>';
  }
  if (scheda === 'soldi') {
    const daInc = Q.righe.reduce((s, r) => s + r.daPagare, 0);
    h += '<div class="conta" style="grid-template-columns:1fr 1fr"><div style="background:#e7f5ec"><span class="piccolo" style="color:#14532d">Incassato questo mese</span><b style="color:#166534">' + euro(Q.mesi.find((m) => m.mese === Q.oggi.slice(0, 7))?.totale || 0) + '</b></div><div style="background:#fff4cc"><span class="piccolo" style="color:#78350f">Da incassare</span><b style="color:#92400e">' + euro(daInc) + '</b></div></div>';
    h += '<h2>Per mese</h2><div class="scheda">' + (Q.mesi.map((m) => '<div style="display:flex;justify-content:space-between;padding:5px 0;font-size:14px"><span>' + new Date(m.mese + '-15').toLocaleDateString('it-IT', { month: 'long', year: 'numeric' }) + ' · ' + m.n + ' bonifici</span><b>' + euro(m.totale) + '</b></div>').join('') || '<span class="piccolo">Nessun incasso ancora.</span>') + '</div>';
    h += '<h2>Ultimi pagamenti</h2>' + (Q.pagamenti.slice(0, 40).map((p) => '<div class="riga"><div class="testo"><b>' + esc((p.nome || '') + ' ' + (p.cognome || '')) + ' · ' + euro(p.importo) + '</b><span class="sotto">' + data(p.data) + ' · ' + esc(p.corsoNome || '') + ' · ' + (p.fonte === 'sms' ? 'SMS della banca' : 'segnato a mano') + ' · fattura: ' + esc(p.fattura_stato || '') + '</span></div>'
      + (String(p.fattura_stato || '').startsWith('errore') || p.fattura_stato === 'da-fare' ? '<button class="tasto chiaro piccolo" onclick="riprova(\\'' + p.id + '\\')">Rifai fattura</button>' : '') + (!p.fattura ? '<button class="tasto chiaro piccolo" onclick="togliPag(\\'' + p.id + '\\')">Togli</button>' : '') + '</div>').join('') || '<p class="piccolo">Nessuno.</p>');
    h += '<h2>Impostazioni</h2><div class="scheda" style="font-size:13px;line-height:1.6">IBAN mostrato agli studenti: ' + (Q.iban ? esc(ibanSpazi(Q.iban)) : '<b style="color:#b91c1c">manca (segreto AULA_IBAN su Cloudflare)</b>')
      + '<br>Fatture in Cloud: ' + (Q.fic ? 'collegato · ' + (!Q.ficAttive ? 'fatture automatiche spente' : Q.ficInvio ? 'le fatture si creano e partono allo SdI' : 'le fatture si creano, l’invio allo SdI lo fai tu') : '<b style="color:#b91c1c">non collegato (segreto FIC_TOKEN)</b>')
      + '<br>Regole: gruppi ' + euro(Q.regole.gruppo.prezzo) + ' a lezione, pagamento ogni ' + Q.regole.gruppo.ogni + '; individuali ' + euro(Q.regole.individuale.prezzo) + '; rosso dopo ' + Q.regole.giorniRosso + ' giorni; corso chiuso dopo ' + Q.regole.giorniChiusura + ' giorni senza lezioni.'
      + '<details style="margin-top:8px"><summary>Indirizzo per gli SMS della banca (Comandi Rapidi)</summary><p class="piccolo" style="word-break:break-all">' + esc(Q.sms) + '</p></details></div>';
  }
  document.getElementById('app').innerHTML = h; disegnaRisposta();
}
function disegnaRisposta() {
  const el = document.getElementById('risposta'); if (!el) return;
  const t = filtro.trim().toLowerCase(); if (!t) { el.innerHTML = ''; return; }
  const n = (t.match(/\\d+/) || [])[0];
  const corsi = Q.corsi.filter((c) => c.nome.toLowerCase().includes(t) || (n && new RegExp('\\\\b' + n + '\\\\b').test(c.nome)) || (c.materia || '').toLowerCase().includes(t));
  const righe = Q.righe.filter((r) => (r.nome + ' ' + r.cognome).toLowerCase().includes(t) || corsi.some((c) => c.id === r.corso));
  const dov = righe.filter((r) => r.daPagare > 0 && r.colore !== 'verde');
  el.innerHTML = '<div class="scheda" style="margin-top:8px"><b style="font-size:15px">' + (dov.length ? dov.length + (dov.length === 1 ? ' deve pagare, ' : ' devono pagare, ') + euro(dov.reduce((s, r) => s + r.daPagare, 0)) + ' in tutto' : 'Nessuno deve pagare') + '</b>'
    + '<div style="margin-top:8px">' + righe.slice(0, 30).map((r) => rigaStudente(r, true)).join('') + '</div></div>';
}
async function annulla(id, si) { await api('lezione-annulla', { id, annullata: !!si }); carica(); }
async function esci(corso, studente) { if (confirm('Segnare che ha lasciato il corso da oggi?')) { await api('esci', { corso, studente }); carica(); } }
async function paga(corso, studente, importo, bonifico) {
  const v = prompt('Importo ricevuto (€)', String(importo).replace('.', ',')); if (!v) return;
  await api('paga', { corso, studente, importo: v, bonifico }); carica();
}
async function riprova(id) { const d = await api('fattura-riprova', { id }); if (d.errore) alert(d.errore); carica(); }
async function togliPag(id) { if (confirm('Togliere questo pagamento?')) { await api('pagamento-annulla', { id }); carica(); } }
async function scarta(id) { await api('bonifico-scarta', { id }); carica(); }
function abbina(id, importo) {
  const opzioni = Q.righe.filter((r) => r.stato === 'attivo' || r.daPagare > 0).map((r, k) => '<option value="' + k + '">' + esc(r.nome + ' ' + r.cognome + ' · ' + r.corsoNome + (r.daPagare ? ' · ' + euro(r.daPagare) : '')) + '</option>').join('');
  const d = document.getElementById('dlg');
  d.innerHTML = '<h2 style="margin:0 0 8px">Di chi è il bonifico?</h2><select id="chi">' + opzioni + '</select><label for="imp">Importo</label><input id="imp" value="' + String(importo || '').replace('.', ',') + '"><div style="display:flex;gap:8px;margin-top:14px"><button class="tasto" id="okb">Abbina</button><button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Annulla</button></div>';
  const lista = Q.righe.filter((r) => r.stato === 'attivo' || r.daPagare > 0);
  d.querySelector('#okb').onclick = async () => { const r = lista[Number(d.querySelector('#chi').value)]; await api('paga', { corso: r.corso, studente: r.studente, importo: d.querySelector('#imp').value, bonifico: id }); d.close(); carica(); };
  d.showModal();
}
function nuovoCorso(tipo) {
  const d = document.getElementById('dlg'), R = Q.regole[tipo];
  d.innerHTML = '<h2 style="margin:0 0 4px">' + (tipo === 'gruppo' ? 'Nuovo gruppo' : 'Nuovo studente individuale') + '</h2>'
    + '<label for="cn">' + (tipo === 'gruppo' ? 'Nome del gruppo' : 'Nome (per esempio il nome dello studente)') + '</label><input id="cn" placeholder="' + (tipo === 'gruppo' ? 'Gruppo 11 · Analisi 1' : 'Marco · Analisi 1') + '">'
    + '<label for="cm">Materia</label><input id="cm" placeholder="Analisi 1"><label for="co">Giorni e orari (facoltativo)</label><input id="co" placeholder="Lun · Mer · Ven 15:00">'
    + '<div class="griglia2"><div><label for="cp">€ a lezione</label><input id="cp" inputmode="decimal" value="' + R.prezzo + '"></div><div><label for="cg">Pagamento ogni (lezioni)</label><input id="cg" inputmode="numeric" value="' + R.ogni + '"></div></div>'
    + '<label for="cmeet">Link di Google Meet (facoltativo)</label><input id="cmeet" placeholder="Se lo lasci vuoto lo creo io"><p id="cerr" class="errore"></p>'
    + '<div style="display:flex;gap:8px;margin-top:10px"><button class="tasto" id="okc">Crea</button><button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Annulla</button></div>';
  d.querySelector('#okc').onclick = async () => {
    const r = await api('corso-nuovo', { tipo, nome: d.querySelector('#cn').value, materia: d.querySelector('#cm').value, orari: d.querySelector('#co').value, prezzo: d.querySelector('#cp').value.replace(',', '.'), ogni: d.querySelector('#cg').value, meet: d.querySelector('#cmeet').value.trim() });
    if (!r.ok) return;
    gruppoSel = r.corso.id;
    d.innerHTML = '<h2 style="margin:0 0 8px">Corso creato</h2><p style="font-size:14px">Manda questo link a ' + (tipo === 'gruppo' ? 'tutti i ragazzi del gruppo' : 'lo studente') + ':</p><div class="copia"><div><b>' + esc(r.invito) + '</b></div></div>'
      + (r.meetCreato ? '' : '<p class="errore">Non sono riuscito a creare la stanza di Meet: aggiungi il link con «Modifica».</p>')
      + '<div style="display:flex;gap:8px;margin-top:12px"><button class="tasto" onclick="navigator.clipboard.writeText(\\'' + r.invito + '\\');this.textContent=\\'Copiato\\'">Copia il link</button><button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Fatto</button></div>';
    carica();
  };
  d.showModal();
}
function modificaCorso(id) {
  const c = Q.corsi.find((x) => x.id === id), d = document.getElementById('dlg');
  d.innerHTML = '<h2 style="margin:0 0 4px">Modifica ' + esc(c.nome) + '</h2><label for="mn">Nome</label><input id="mn" value="' + esc(c.nome) + '"><label for="mm">Materia</label><input id="mm" value="' + esc(c.materia || '') + '"><label for="mo">Giorni e orari</label><input id="mo" value="' + esc(c.orari || '') + '">'
    + '<div class="griglia2"><div><label for="mp">€ a lezione</label><input id="mp" value="' + c.prezzo + '"></div><div><label for="mg">Pagamento ogni</label><input id="mg" value="' + c.ogni + '"></div></div>'
    + '<label for="mmeet">Link di Google Meet</label><input id="mmeet" value="' + esc(c.meet || '') + '"><label for="ms">Stato</label><select id="ms"><option value="attivo"' + (c.stato === 'attivo' ? ' selected' : '') + '>In corso</option><option value="chiuso"' + (c.stato === 'chiuso' ? ' selected' : '') + '>Chiuso</option></select>'
    + '<div style="display:flex;gap:8px;margin-top:14px"><button class="tasto" id="okm">Salva</button><button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Annulla</button></div>';
  d.querySelector('#okm').onclick = async () => { await api('corso-aggiorna', { id, nome: d.querySelector('#mn').value, materia: d.querySelector('#mm').value, orari: d.querySelector('#mo').value, prezzo: d.querySelector('#mp').value.replace(',', '.'), ogni: d.querySelector('#mg').value, meet: d.querySelector('#mmeet').value.trim(), stato: d.querySelector('#ms').value }); d.close(); carica(); };
  d.showModal();
}
async function aggiungiLezione(corso) { const g = prompt('Data della lezione (AAAA-MM-GG)', Q.oggi); if (g) { await api('lezione-aggiungi', { corso, giorno: g }); carica(); } }
function copiaInvito(cod, b) { navigator.clipboard.writeText(location.origin + '/aula/invito/' + cod); b.textContent = 'Link copiato'; setTimeout(() => b.textContent = 'Copia link d’iscrizione', 1500); }
function apriStudente(id) {
  const rr = Q.righe.filter((r) => r.studente === id), r = rr[0], pag = Q.pagamenti.filter((p) => p.studente === id), d = document.getElementById('dlg');
  d.innerHTML = '<h2 style="margin:0">' + esc(r.nome + ' ' + r.cognome) + '</h2><p class="piccolo">' + esc(r.email || '') + ' · <a target="_blank" href="https://wa.me/' + tel(r.telefono) + '">' + esc(r.telefono || '') + '</a></p>'
    + rr.map((x) => '<div class="scheda" style="background:#f6f7f9;margin-top:8px;font-size:13px;line-height:1.6"><b>' + esc(x.corsoNome) + '</b>' + (x.stato === 'uscito' ? ' · uscito il ' + data(x.al) : '') + '<br>Lezioni contate: ' + x.fatte + ' · pagato ' + euro(x.pagato) + (x.daPagare ? ' · <b>deve ' + euro(x.daPagare) + '</b>' : '') + (x.credito ? ' · credito ' + x.credito + ' lezioni' : '') + '<br>Causale: ' + esc(x.causale)
      + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button class="tasto piccolo" onclick="paga(\\'' + x.corso + '\\',\\'' + id + '\\',' + (x.daPagare || x.prezzo) + ')">Segna un pagamento</button>' + (x.stato === 'attivo' ? '<button class="tasto chiaro piccolo" onclick="esci(\\'' + x.corso + '\\',\\'' + id + '\\')">Ha lasciato</button>' : '<button class="tasto chiaro piccolo" onclick="rientra(\\'' + x.corso + '\\',\\'' + id + '\\')">Rientra</button>') + '</div></div>').join('')
    + (pag.length ? '<h2>Pagamenti</h2>' + pag.map((p) => '<div style="font-size:13px;padding:3px 0">' + data(p.data) + ' · ' + euro(p.importo) + ' · ' + esc(p.corsoNome || '') + ' · fattura ' + esc(p.fattura_stato || '') + '</div>').join('') : '')
    + '<div style="margin-top:14px"><button class="tasto chiaro" onclick="this.closest(\\'dialog\\').close()">Chiudi</button></div>';
  d.showModal();
}
async function rientra(corso, studente) { await api('rientra', { corso, studente }); carica(); }
carica(); setInterval(() => { if (!document.getElementById('dlg').open && document.activeElement?.id !== 'cerca') carica(); }, 60000);
</script>`;
