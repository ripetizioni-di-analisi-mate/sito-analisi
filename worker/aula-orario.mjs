// Aula: orario prenotabile dagli studenti individuali (22/12/2026, richiesta di Carmine).
//  - Gli studenti con un corso individuale prenotano da soli un'ora dal loro account, senza pagare: la lezione si conta
//    e si salda nell'Aula come sempre. Gli estranei continuano a prenotare a pagamento da /prenota (worker/prenotazioni.mjs).
//  - I due calendari si parlano: un'ora prenotata da uno studente, o tolta da Carmine, non è più prenotabile a pagamento
//    (occupatoOrario, usato da worker/prenotazioni.mjs); un'ora pagata dal sito non è più prenotabile dagli studenti.
//  - Aperto a tutti gli studenti con un corso individuale dal 22/12/2026 (prima in prova per i soli account GM).
//  - Regole di Carmine: lun-sab 9-13 e 14-19 (l'ora 18-19 aggiunta il 22/12/2026 sera), nessun preavviso, disdetta fino all'inizio; un'ora prenotata e non disdetta
//    si conta come lezione fatta quando comincia (/aula-orario-attiva, chiamata dal cron dell'Aula).
//  - Spostamento (25/12/2026, richiesta di Carmine: «spostare le lezioni prenotate con un trascinamento, poi la lezione resta fissata
//    e sul sito si chiede l'accettazione con un conferma/rifiuta»): Carmine trascina una lezione prenotata da un suo studente su un'altra
//    ora. La lezione va subito nella nuova ora e l'ora di prima resta tenuta per lo studente (colonna `sposta_da`). Scelte di Carmine:
//    «Conferma» libera l'ora di prima; «Rifiuta» riporta la lezione nell'ora di prima; senza risposta la lezione nella nuova ora
//    non si conta da sola (si conta solo se si fa davvero, con l'entrata e Google Meet come ogni lezione). Solo le lezioni degli
//    studenti, non quelle pagate da /prenota.
//  - Inserimento a mano (26/12/2026, richiesta di Carmine: «una funzionalità manuale dove posso inserire sia lezioni individuali sia
//    gruppi»). Scelte di Carmine: la lezione individuale inserita da lui vale come una prenotazione (lo studente la vede nel suo account,
//    può disdirla, e quando comincia si conta come fatta); la lezione di gruppo si vede solo nell'Aula, occupa l'ora per gli studenti
//    individuali e per il sito a pagamento, e si conta come sempre con l'entrata in Meet; per ogni voce sceglie lui «solo questo giorno»
//    oppure «ogni settimana» finché non la toglie. Tabelle `aula_orario_fissi` (lezioni di gruppo e ripetizioni settimanali) e
//    `aula_orario_salti` (un giorno tolto da una ripetizione); le lezioni individuali sono righe di `aula_prenotazioni` (da = docente,
//    oppure da = fisso con `fisso` e `fisso_k` quando nascono da una ripetizione). Nei giorni festivi le ripetizioni non compaiono.
// Qui c'è solo l'archivio (rotte /aula-orario-* del Durable Object) e le funzioni pure; Google Calendar, email e
// pagine stanno in worker/aula-orario-api.mjs. Le ore sono chiavi «AAAA-MM-GGTHH» in ora italiana.
import { LEZIONI } from '../src/data/lezioni.ts';

const FUSO = 'Europe/Rome';
const ORA_MS = 3600 * 1000;
const due = (n) => String(n).padStart(2, '0');
const nuovoId = () => crypto.randomUUID().replace(/-/g, '').slice(0, 16);
const ORE_BASE = [9, 10, 11, 12, 14, 15, 16, 17, 18]; // 9-13 e 14-19: l'ultima lezione comincia alle 18 (22/12/2026, Carmine: «deve essere prenotabile anche 18-19»)
export const ORARIO = {
  base: { 0: [], 1: ORE_BASE, 2: ORE_BASE, 3: ORE_BASE, 4: ORE_BASE, 5: ORE_BASE, 6: ORE_BASE },
  aperto: 'tutti',                                // tutti = ogni studente con un corso individuale (dal 22/12/2026); gm = solo gli account GM; spento
  // 52 settimane = un anno, sempre in avanti da oggi (27/12/2026, Carmine: «vorrei non ci fosse un limite di giorni prenotabili»; prima 4).
  regole: { settimane: 52, preavviso: 0, disdetta: 0 }, // ore di preavviso per prenotare e per disdire (0 = fino all'inizio)
  settimaneMax: 104,
  // Una lezione individuale «ogni settimana» diventa prenotazione vera (account dello studente, Google Calendar) solo nelle prossime
  // 4 settimane; più avanti l'ora resta comunque tenuta (stato «fissa»). Così lo studente non si trova 52 lezioni in elenco.
  settimaneFisse: 4,
  maxFuture: 20,                                  // prenotazioni future per studente (tetto di sicurezza)
  oreLezione: 4,                                  // ore al massimo per una lezione (come ORE_MAX dell'Aula)
};

// ---------- ora italiana ----------
const fmt = new Intl.DateTimeFormat('en-US', { timeZone: FUSO, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
function parti(ms) {
  const o = {};
  for (const p of fmt.formatToParts(new Date(ms))) o[p.type] = p.value;
  return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, min: +o.minute };
}
// Istante (ms) di un'ora italiana: tiene conto dell'ora legale.
function daOra(y, m, d, h) {
  const voluto = Date.UTC(y, m - 1, d, h);
  let t = voluto;
  for (let i = 0; i < 3; i++) {
    const p = parti(t), diff = Date.UTC(p.y, p.m - 1, p.d, p.h, p.min) - voluto;
    if (!diff) break;
    t -= diff;
  }
  return t;
}
export const chiaveValida = (k) => /^\d{4}-\d{2}-\d{2}T\d{2}$/.test(String(k || '')) && Number(String(k).slice(11)) < 24;
export const chiaveDa = (ms) => { const p = parti(ms); return `${p.y}-${due(p.m)}-${due(p.d)}T${due(p.h)}`; };
export const istanteDa = (k) => daOra(+k.slice(0, 4), +k.slice(5, 7), +k.slice(8, 10), +k.slice(11, 13));
const giornoSett = (g) => new Date(g + 'T12:00:00Z').getUTCDay();
const giornoPiu = (g, n) => { const d = new Date(g + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
// «mercoledì 23 dicembre, 15:00-16:00»
export function quandoOra(k) {
  const g = k.slice(0, 10), h = +k.slice(11, 13);
  return `${GIORNI[giornoSett(g)]} ${+g.slice(8)} ${MESI[+g.slice(5, 7) - 1]}, ${due(h)}:00-${due(h + 1)}:00`;
}

// ---------- festività ----------
// Solo le festività nazionali, i «giorni rossi» del calendario (richiesta di Carmine del 22/12/2026): in quei giorni l'orario è vuoto
// per gli studenti e per il sito a pagamento. Vigilie e ponti restano giorni normali. Carmine può sempre aprire un'ora in più con «+».
// Il 4 ottobre è festa nazionale dal 2026 (legge 8 ottobre 2025, n. 151).
const FESTE_FISSE = { '01-01': 'Capodanno', '01-06': 'Epifania', '04-25': 'Liberazione', '05-01': 'Festa del lavoro', '06-02': 'Festa della Repubblica',
  '08-15': 'Ferragosto', '10-04': 'San Francesco', '11-01': 'Ognissanti', '12-08': 'Immacolata', '12-25': 'Natale', '12-26': 'Santo Stefano' };
function pasqua(y) { // calendario gregoriano, algoritmo di Meeus
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  return `${y}-${due(Math.floor((h + l - 7 * m + 114) / 31))}-${due(((h + l - 7 * m + 114) % 31) + 1)}`;
}
// Nome della festività di un giorno «AAAA-MM-GG», oppure stringa vuota.
export function festa(g) {
  const fissa = FESTE_FISSE[String(g).slice(5, 10)];
  if (fissa) return fissa;
  const p = pasqua(+String(g).slice(0, 4));
  return g === p ? 'Pasqua' : g === giornoPiu(p, 1) ? 'Lunedì dell’Angelo' : '';
}

// ---------- archivio ----------
export function creaTabelleOrario(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS aula_orario_ecc (k TEXT PRIMARY KEY, stato TEXT, creato TEXT);
    CREATE TABLE IF NOT EXISTS aula_prenotazioni (id TEXT PRIMARY KEY, k TEXT, inizio INTEGER, fine INTEGER, studente TEXT, corso TEXT,
      email TEXT, nome TEXT, stato TEXT DEFAULT 'prenotata', da TEXT, evento TEXT, contata TEXT, creato TEXT, aggiornato TEXT);
    CREATE INDEX IF NOT EXISTS aula_prenotazioni_k ON aula_prenotazioni (k);
    CREATE TABLE IF NOT EXISTS aula_orario_fissi (id TEXT PRIMARY KEY, tipo TEXT, corso TEXT, studente TEXT, gs INTEGER, h INTEGER, ore INTEGER DEFAULT 1,
      dal TEXT, fino TEXT, ripete INTEGER DEFAULT 0, creato TEXT);
    CREATE TABLE IF NOT EXISTS aula_orario_salti (fisso TEXT, g TEXT, PRIMARY KEY (fisso, g));
  `);
  // Lezione nata da una ripetizione settimanale inserita da Carmine (26/12/2026): fisso = la ripetizione, fisso_k = l'ora in cui è nata
  // (resta quella anche se la lezione viene spostata o disdetta, così la stessa settimana non si rigenera).
  for (const col of ['fisso TEXT', 'fisso_k TEXT']) { try { sql.exec('ALTER TABLE aula_prenotazioni ADD COLUMN ' + col); } catch { /* già presente */ } }
  // Spostamento proposto da Carmine (25/12/2026): sposta_da = ora di prima, tenuta per lo studente finché non risponde;
  // sposta_esito = accettata | rifiutata | ritirata | scaduta (solo come traccia dell'ultima proposta).
  for (const col of ['sposta_da TEXT', 'sposta_il TEXT', 'sposta_esito TEXT']) { try { sql.exec('ALTER TABLE aula_prenotazioni ADD COLUMN ' + col); } catch { /* già presente */ } }
  // ore prenotate e non disdette che hanno fatto contare la lezione: una lezione così non si annulla per la durata breve
  try { sql.exec('ALTER TABLE aula_lezioni ADD COLUMN prenotate INTEGER DEFAULT 0'); } catch { /* già presente */ }
  // Apertura a tutti gli studenti con un corso individuale (22/12/2026, Carmine dopo la prova con i GM: «Pubblica per tutti»).
  // Una volta sola: poi vale quello che Carmine sceglie in «Orario base e regole».
  try {
    if (![...sql.exec("SELECT valore FROM aula_impostazioni WHERE chiave = 'orario_per_tutti'")].length) {
      sql.exec("INSERT INTO aula_impostazioni (chiave, valore) VALUES ('orario_aperto', 'tutti') ON CONFLICT(chiave) DO UPDATE SET valore = 'tutti'");
      sql.exec("INSERT INTO aula_impostazioni (chiave, valore) VALUES ('orario_per_tutti', '1')");
    }
    // Ora 18-19 (22/12/2026 sera, Carmine: «deve essere prenotabile anche 18-19»). Se in «Orario base e regole» è già stato salvato
    // un orario, le 18 si aggiungono ai giorni che hanno già ore di pomeriggio; i giorni vuoti o di sola mattina restano come sono.
    // Una volta sola: poi vale quello che Carmine sceglie nel pannello.
    if (![...sql.exec("SELECT valore FROM aula_impostazioni WHERE chiave = 'orario_ore_18'")].length) {
      const salvato = [...sql.exec("SELECT valore FROM aula_impostazioni WHERE chiave = 'orario_base'")][0]?.valore;
      const base = salvato ? leggiJson(salvato, null) : null;
      if (base) {
        for (const gs of Object.keys(base)) {
          const ore = Array.isArray(base[gs]) ? base[gs] : [];
          if (ore.some((h) => h >= 14) && !ore.includes(18)) base[gs] = [...ore, 18].sort((x, y) => x - y);
        }
        sql.exec("UPDATE aula_impostazioni SET valore = ? WHERE chiave = 'orario_base'", JSON.stringify(base));
      }
      sql.exec("INSERT INTO aula_impostazioni (chiave, valore) VALUES ('orario_ore_18', '1')");
    }
    // Orario prenotabile per un anno (27/12/2026): se in «Orario base e regole» era stato salvato un numero di settimane, si porta a 52.
    // Una volta sola: poi vale quello che Carmine sceglie nel pannello.
    if (![...sql.exec("SELECT valore FROM aula_impostazioni WHERE chiave = 'orario_un_anno'")].length) {
      const salvate = [...sql.exec("SELECT valore FROM aula_impostazioni WHERE chiave = 'orario_regole'")][0]?.valore;
      if (salvate) sql.exec("UPDATE aula_impostazioni SET valore = ? WHERE chiave = 'orario_regole'", JSON.stringify({ ...leggiJson(salvate, {}), settimane: ORARIO.regole.settimane }));
      sql.exec("INSERT INTO aula_impostazioni (chiave, valore) VALUES ('orario_un_anno', '1')");
    }
  } catch { /* archivio senza le impostazioni dell'Aula (prove) */ }
}

const leggiJson = (testo, riserva) => { try { const v = JSON.parse(testo); return v && typeof v === 'object' ? v : riserva; } catch { return riserva; } };
function impostazioni(o) {
  const v = (chiave) => o.riga('SELECT valore FROM aula_impostazioni WHERE chiave = ?', chiave)?.valore ?? null;
  const base = leggiJson(v('orario_base'), null) || ORARIO.base;
  const aperto = ['gm', 'tutti', 'spento'].includes(v('orario_aperto')) ? v('orario_aperto') : ORARIO.aperto;
  return { base, aperto, regole: { ...ORARIO.regole, ...leggiJson(v('orario_regole'), {}) } };
}
const salva = (o, chiave, valore) => o.sql.exec('INSERT INTO aula_impostazioni (chiave, valore) VALUES (?, ?) ON CONFLICT(chiave) DO UPDATE SET valore = excluded.valore', chiave, valore);
const eccezione = (o, k) => o.riga('SELECT stato FROM aula_orario_ecc WHERE k = ?', k)?.stato || null;
// Lezioni a pagamento del sito che toccano l'intervallo (pagate, o con il pagamento in corso).
function pagateIn(o, da, a, adesso = Date.now()) {
  try {
    return o.righe(`SELECT id, inizio, fine, nome, materia, importo, stato FROM lezioni WHERE inizio < ? AND fine > ?
      AND (stato = 'pagata' OR (stato = 'in-attesa' AND scadenza > ?)) ORDER BY inizio`, a, da, adesso);
  } catch { return []; } // archivio senza la tabella delle prenotazioni a pagamento (prove)
}
const oreSito = (g, h) => LEZIONI.giorni.includes(giornoSett(g)) && LEZIONI.ore.includes(h);
// Lezioni di gruppo inserite a mano da Carmine nei giorni da `primo` a `ultimo` (compresi). Una ripetizione settimanale salta
// i giorni festivi (non il primo giorno, scelto da Carmine) e i giorni tolti uno per uno; un gruppo eliminato dall'Aula non compare più.
function gruppiTra(o, primo, ultimo) {
  let fissi;
  try {
    fissi = o.righe(`SELECT f.id, f.corso, f.gs, f.h, f.ore, f.dal, f.fino, f.ripete, c.nome, c.materia FROM aula_orario_fissi f JOIN aula_corsi c ON c.id = f.corso
      WHERE f.tipo = 'gruppo' AND f.dal <= ? AND (f.fino IS NULL OR f.fino >= ?)`, ultimo, primo);
  } catch { return []; } // archivio senza le tabelle dell'Aula (prove)
  if (!fissi.length) return [];
  const salti = new Set(o.righe('SELECT fisso, g FROM aula_orario_salti WHERE g >= ? AND g <= ?', primo, ultimo).map((x) => x.fisso + ' ' + x.g));
  const trovate = [];
  for (let g = primo; g <= ultimo; g = giornoPiu(g, 1)) {
    const gs = giornoSett(g), rosso = !!festa(g);
    for (const f of fissi) {
      if (f.gs !== gs || f.dal > g || (f.fino && f.fino < g) || (f.ripete && rosso && g !== f.dal) || salti.has(f.id + ' ' + g)) continue;
      trovate.push({ id: f.id, corso: f.corso, nome: f.nome || '', materia: f.materia || '', g, h: f.h, ore: f.ore || 1, ripete: Boolean(f.ripete) });
    }
  }
  return trovate;
}
// Lezioni individuali «ogni settimana» non ancora diventate prenotazioni (generaFissi le crea nelle prossime ORARIO.settimaneFisse
// settimane), nei giorni da `primo` a `ultimo` compresi: quelle ore restano dello studente. Una settimana già nata (anche se poi
// disdetta o spostata) non compare più; stesse regole di generaFissi per festività, fine della ripetizione e corso lasciato.
function fisseTra(o, primo, ultimo) {
  let fissi;
  try {
    fissi = o.righe(`SELECT f.*, s.nome, s.cognome, c.materia FROM aula_orario_fissi f
      JOIN aula_iscrizioni i ON i.corso = f.corso AND i.studente = f.studente AND i.stato = 'attivo'
      LEFT JOIN aula_studenti s ON s.id = f.studente LEFT JOIN aula_corsi c ON c.id = f.corso
      WHERE f.tipo = 'individuale' AND f.ripete = 1 AND f.dal <= ? AND (f.fino IS NULL OR f.fino >= ?)`, ultimo, primo);
  } catch { return []; } // archivio senza le tabelle dell'Aula (prove)
  const trovate = [];
  for (const f of fissi) {
    const nate = new Set(o.righe('SELECT fisso_k FROM aula_prenotazioni WHERE fisso = ? AND fisso_k >= ? AND fisso_k <= ?', f.id, primo + 'T00', ultimo + 'T23').map((x) => x.fisso_k));
    for (let g = giornoPiu(primo, (f.gs - giornoSett(primo) + 7) % 7); g <= ultimo; g = giornoPiu(g, 7)) {
      if (g < f.dal || (f.fino && g > f.fino) || (festa(g) && g !== f.dal)) continue;
      for (let i = 0; i < (f.ore || 1); i++) {
        const k = `${g}T${due(f.h + i)}`;
        if (!nate.has(k)) trovate.push({ fisso: f.id, k, studente: f.studente, nome: f.nome || '', cognome: f.cognome || '', materia: f.materia || '' });
      }
    }
  }
  return trovate;
}
// Tutto ciò che occupa o cambia le ore dei giorni da `primo` a `ultimo` (compresi), letto una volta sola: con un anno di orario
// (oltre 3000 ore) interrogare l'archivio ora per ora sarebbe troppo lento.
function fotografia(o, primo, ultimo, adesso) {
  const da = primo + 'T00', a = ultimo + 'T23', pagate = new Set();
  for (const l of pagateIn(o, istanteDa(da), istanteDa(giornoPiu(ultimo, 1) + 'T00'), adesso)) {
    for (let t = Math.floor(l.inizio / ORA_MS) * ORA_MS; t < l.fine; t += ORA_MS) pagate.add(chiaveDa(t));
  }
  return {
    prenotate: new Set(o.righe("SELECT k FROM aula_prenotazioni WHERE stato = 'prenotata' AND k >= ? AND k <= ?", da, a).map((x) => x.k)),
    // ora di prima di una lezione spostata da Carmine: resta dello studente finché non risponde alla proposta
    tenute: new Set(o.righe("SELECT sposta_da FROM aula_prenotazioni WHERE stato = 'prenotata' AND sposta_da >= ? AND sposta_da <= ?", da, a).map((x) => x.sposta_da)),
    pagate,
    gruppi: new Set(gruppiTra(o, primo, ultimo).flatMap((x) => Array.from({ length: x.ore }, (_, i) => `${x.g}T${due(x.h + i)}`))),
    fisse: new Set(fisseTra(o, primo, ultimo).map((x) => x.k)),
    ecc: new Map(o.righe('SELECT k, stato FROM aula_orario_ecc WHERE k >= ? AND k <= ?', da, a).map((x) => [x.k, x.stato])),
  };
}
// Stato di un'ora: prenotata (da uno studente), tenuta (ora di prima di una lezione spostata, in attesa della risposta),
// pagata (dal sito), gruppo (lezione di gruppo inserita da Carmine), fissa (lezione individuale di ogni settimana, non ancora nata),
// chiusa (tolta da Carmine), libera, fuori (non offerta). `foto` = fotografia dei giorni, quando si leggono molte ore insieme.
// stud = prenotabile dagli studenti, sito = offerta anche a pagamento.
function statoOra(o, k, cfg, adesso, foto) {
  const g = k.slice(0, 10), h = +k.slice(11, 13), f = foto || fotografia(o, g, g, adesso);
  if (f.prenotate.has(k)) return { t: 'prenotata' };
  if (f.tenute.has(k)) return { t: 'tenuta' };
  if (f.pagate.has(k)) return { t: 'pagata' };
  if (f.gruppi.has(k)) return { t: 'gruppo' };
  if (f.fisse.has(k)) return { t: 'fissa' };
  const ecc = f.ecc.get(k) || null;
  const rosso = !!festa(g); // festività: niente orario base e niente vendita dal sito; resta solo un'ora aperta apposta da Carmine
  const stud = (!rosso && (cfg.base[giornoSett(g)] || []).includes(h)) || ecc === 'aperto', sito = !rosso && oreSito(g, h);
  if (!stud && !sito) return { t: 'fuori', stud, sito };
  return { t: ecc === 'chiuso' ? 'chiusa' : 'libera', stud, sito };
}

// Ore non prenotabili a pagamento per via dell'Aula: prenotate dagli studenti, tenute per uno studente in attesa della sua
// risposta a uno spostamento, tolte da Carmine, occupate da una lezione di gruppo inserita da Carmine, oppure di un giorno festivo.
// Per worker/prenotazioni.mjs: entrano fra gli impegni, non fra le prenotazioni a pagamento della giornata.
export function occupatoOrario(o, da, a) {
  try {
    const pren = o.righe("SELECT inizio, fine FROM aula_prenotazioni WHERE stato = 'prenotata' AND inizio < ? AND fine > ?", a, da);
    const chiuse = o.righe("SELECT k FROM aula_orario_ecc WHERE stato = 'chiuso' AND k >= ? AND k <= ?", chiaveDa(da - ORA_MS), chiaveDa(a))
      .map((r) => ({ inizio: istanteDa(r.k), fine: istanteDa(r.k) + ORA_MS })).filter((x) => x.inizio < a && x.fine > da);
    const tenute = o.righe("SELECT sposta_da AS k FROM aula_prenotazioni WHERE stato = 'prenotata' AND sposta_da IS NOT NULL AND sposta_da >= ? AND sposta_da <= ?", chiaveDa(da - ORA_MS), chiaveDa(a))
      .map((r) => ({ inizio: istanteDa(r.k), fine: istanteDa(r.k) + ORA_MS })).filter((x) => x.inizio < a && x.fine > da);
    const feste = [];
    for (let g = chiaveDa(da).slice(0, 10), ultimo = chiaveDa(a).slice(0, 10); g <= ultimo; g = giornoPiu(g, 1)) {
      if (!festa(g)) continue;
      const x = { inizio: istanteDa(g + 'T00'), fine: istanteDa(giornoPiu(g, 1) + 'T00') };
      if (x.inizio < a && x.fine > da) feste.push(x);
    }
    const gruppi = gruppiTra(o, chiaveDa(da - ORA_MS).slice(0, 10), chiaveDa(a).slice(0, 10))
      .map((x) => ({ inizio: istanteDa(`${x.g}T${due(x.h)}`), fine: istanteDa(`${x.g}T${due(x.h)}`) + x.ore * ORA_MS })).filter((x) => x.inizio < a && x.fine > da);
    const fisse = fisseTra(o, chiaveDa(da - ORA_MS).slice(0, 10), chiaveDa(a).slice(0, 10))
      .map((x) => ({ inizio: istanteDa(x.k), fine: istanteDa(x.k) + ORA_MS })).filter((x) => x.inizio < a && x.fine > da);
    return [...pren, ...tenute, ...chiuse, ...gruppi, ...fisse, ...feste];
  } catch { return []; }
}

// Corsi individuali attivi di uno studente: sono quelli per cui può prenotare.
const corsiIndividuali = (o, studente) => (studente ? o.righe(`SELECT c.id, c.nome, c.materia, c.meet FROM aula_iscrizioni i JOIN aula_corsi c ON c.id = i.corso
  WHERE i.studente = ? AND i.stato = 'attivo' AND c.tipo = 'individuale' ORDER BY i.creato`, studente) : []);

// Fine (esclusa) dei giorni che compaiono nell'orario: il lunedì dopo l'ultima settimana prenotabile.
function orizzonte(cfg, adesso) {
  const oggi = chiaveDa(adesso).slice(0, 10), lunedi = giornoPiu(oggi, -((giornoSett(oggi) + 6) % 7));
  return { oggi, lunedi, fine: giornoPiu(lunedi, 7 * Math.max(1, cfg.regole.settimane)) };
}
const PRESA = ['prenotata', 'tenuta', 'pagata', 'gruppo'], OCCUPATA = [...PRESA, 'fissa'];
// Fine (esclusa) delle settimane in cui le ripetizioni diventano prenotazioni vere.
const fineFisse = (cfg, adesso) => orizzonte({ regole: { settimane: Math.min(cfg.regole.settimane, ORARIO.settimaneFisse) } }, adesso).fine;
// Ripetizioni settimanali delle lezioni individuali inserite da Carmine: per ognuna delle prossime settimane (settimaneFisse) crea la lezione (una riga di
// aula_prenotazioni per ogni ora), una volta sola. Una settimana già creata non si rigenera, nemmeno se la lezione è stata disdetta o
// spostata. Se quell'ora è già di un'altra lezione la settimana si salta. Si ferma se lo studente ha lasciato il corso.
// `solo` = id di una ripetizione (appena inserita). Restituisce le lezioni create.
function generaFissi(o, cfg, adesso, solo) {
  let fissi;
  try { fissi = o.righe(`SELECT * FROM aula_orario_fissi WHERE tipo = 'individuale' AND ripete = 1${solo ? ' AND id = ?' : ''}`, ...(solo ? [solo] : [])); } catch { return []; }
  if (!fissi.length) return [];
  const { oggi } = orizzonte(cfg, adesso), fine = fineFisse(cfg, adesso), ora = new Date().toISOString(), nuove = [];
  for (const f of fissi) {
    if (f.fino && f.fino < oggi) continue;
    if (!o.riga("SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ? AND stato = 'attivo'", f.corso, f.studente)) continue;
    const s = o.riga('SELECT nome, cognome, email FROM aula_studenti WHERE id = ?', f.studente);
    for (let g = f.dal > oggi ? f.dal : oggi; g < fine && (!f.fino || g <= f.fino); g = giornoPiu(g, 1)) {
      if (giornoSett(g) !== f.gs || (festa(g) && g !== f.dal)) continue; // il primo giorno l'ha scelto Carmine: vale anche se è festivo
      for (let i = 0; i < (f.ore || 1); i++) {
        const k = `${g}T${due(f.h + i)}`, inizio = istanteDa(k);
        if (inizio <= adesso || o.riga('SELECT 1 FROM aula_prenotazioni WHERE fisso = ? AND fisso_k = ?', f.id, k)) continue;
        if (PRESA.includes(statoOra(o, k, cfg, adesso).t)) continue;
        const id = nuovoId();
        o.sql.exec(`INSERT INTO aula_prenotazioni (id, k, inizio, fine, studente, corso, email, nome, stato, da, creato, aggiornato, fisso, fisso_k)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'prenotata', 'fisso', ?, ?, ?, ?)`, id, k, inizio, inizio + ORA_MS, f.studente, f.corso, s?.email || '',
        [s?.nome, s?.cognome].filter(Boolean).join(' '), ora, ora, f.id, k);
        nuove.push({ id, k, fisso: f.id });
      }
    }
  }
  return nuove;
}
// Lezioni inserite da Carmine che non hanno ancora l'evento nel suo Google Calendar (lo crea il Worker: qui non si chiama Google).
const senzaEvento = (o, adesso) => o.righe(`SELECT p.id, p.k, p.nome, c.materia, c.meet FROM aula_prenotazioni p LEFT JOIN aula_corsi c ON c.id = p.corso
  WHERE p.stato = 'prenotata' AND p.da IN ('docente', 'fisso') AND p.evento IS NULL AND p.inizio > ? AND p.creato < ? ORDER BY p.inizio LIMIT 12`,
  adesso, new Date(Date.now() - 5 * 60000).toISOString()) // non quelle appena inserite: il loro evento lo sta creando la richiesta del pannello
  .map((p) => ({ id: p.id, k: p.k, nome: p.nome || '', corso: { materia: p.materia || '', meet: p.meet || '' } }));

// Dati di uno spostamento per email e Google Calendar: k = ora in cui la lezione si trova adesso, prima = ora prenotata dallo studente,
// proposta = ora proposta da Carmine. `titolo` è il nome scritto nell'evento del calendario alla prenotazione.
function datiSpostamento(o, p, k, prima, proposta) {
  const s = p.studente ? o.riga('SELECT nome, cognome, email FROM aula_studenti WHERE id = ?', p.studente) : null;
  const co = p.corso ? o.riga('SELECT materia FROM aula_corsi WHERE id = ?', p.corso) : null;
  return { id: p.id, k, prima, proposta, evento: p.evento || null, email: s?.email || p.email || '', nome: s?.nome || p.nome || '', cognome: s?.cognome || '',
    titolo: p.nome || s?.nome || p.email || '', prova: !p.corso, materia: co?.materia || '' };
}

// Rotte interne del Durable Object. Restituisce null se il percorso non è suo.
// Chi si è registrato da solo dal sito (/prenota, aula_corsi.dal_sito = 1) può avere una sola lezione prenotata alla volta finché
// non risulta un suo pagamento (27/12/2026, scelta A di Carmine: così uno sconosciuto non gli blocca l'agenda). Dopo il primo
// pagamento, con la carta o segnato da Carmine, vale il tetto di tutti. Le lezioni inserite da Carmine non contano.
export function limiteDalSito(o, studente, corsi, adesso) {
  if (!studente || !corsi.length || !corsi.every((x) => o.riga('SELECT dal_sito FROM aula_corsi WHERE id = ?', x.id)?.dal_sito)) return false;
  if (o.riga('SELECT 1 AS si FROM aula_pagamenti WHERE studente = ? AND importo > 0', studente)) return false;
  return Boolean(o.riga("SELECT 1 AS si FROM aula_prenotazioni WHERE stato = 'prenotata' AND da = 'studente' AND inizio > ? AND studente = ?", adesso, studente));
}

export function archivioOrario(o, pathname, c = {}) {
  const ora = new Date().toISOString();
  const adesso = Number(c.adesso) || Date.now();
  const cfg = () => impostazioni(o);
  const futura = (k) => chiaveValida(k) && istanteDa(k) > adesso;
  switch (pathname) {
    case '/aula-orario-quadro': { // per il pannello: dalla settimana in corso fino all'ultima prenotabile
      const s = cfg(), { oggi, lunedi, fine } = orizzonte(s, adesso);
      generaFissi(o, s, adesso); // le ripetizioni settimanali delle prossime settimane; quelle più lontane sono in `fisse`
      const da = istanteDa(lunedi + 'T00'), a = istanteDa(fine + 'T00');
      const ecc = o.righe('SELECT k, stato FROM aula_orario_ecc WHERE k >= ? AND k < ?', lunedi + 'T00', fine + 'T00');
      const prenotate = o.righe(`SELECT p.id, p.k, p.studente, p.corso, p.nome AS nomeScritto, p.email, p.da, p.creato, p.sposta_da, p.sposta_il, p.contata, p.fisso, s.nome, s.cognome, c.materia,
        f.id AS fissoId, f.fino AS fissoFino
        FROM aula_prenotazioni p LEFT JOIN aula_studenti s ON s.id = p.studente LEFT JOIN aula_corsi c ON c.id = p.corso LEFT JOIN aula_orario_fissi f ON f.id = p.fisso
        WHERE p.stato = 'prenotata' AND p.inizio >= ? AND p.inizio < ? ORDER BY p.inizio`, da, a)
        .map((p) => ({ id: p.id, k: p.k, studente: p.studente || '', corso: p.corso || '', nome: p.nome || p.nomeScritto || p.email || 'Account GM', cognome: p.cognome || '',
          materia: p.materia || (p.studente ? '' : 'Prova GM'), da: p.da, creato: p.creato,
          // fisso = ripetizione settimanale inserita da Carmine da cui nasce la lezione; ripete = la ripetizione continua anche dopo questa lezione
          fisso: p.fissoId || '', ripete: Boolean(p.fissoId && (!p.fissoFino || p.fissoFino > p.k.slice(0, 10))),
          // prima = ora di prima di una lezione spostata, tenuta finché lo studente non risponde; nonConfermata = proposta rimasta senza risposta
          prima: p.sposta_da || '', spostataIl: p.sposta_da ? p.sposta_il || '' : '', nonConfermata: p.contata === 'non-confermata' }));
      const feste = {};
      for (let g = lunedi; g < fine; g = giornoPiu(g, 1)) if (festa(g)) feste[g] = festa(g);
      const pagate = pagateIn(o, da, a, adesso).map((l) => ({ id: l.id, k: chiaveDa(l.inizio), nome: l.nome || '', cognome: '', materia: l.materia || '', importo: l.importo || null, attesa: l.stato !== 'pagata' }));
      // lezioni di gruppo inserite da Carmine: una voce per ogni ora (una lezione di due ore occupa due caselle)
      const gruppi = gruppiTra(o, lunedi, giornoPiu(fine, -1)).flatMap((x) => Array.from({ length: x.ore }, (_, i) => ({ id: x.id, k: `${x.g}T${due(x.h + i)}`, corso: x.corso,
        nome: x.nome, materia: x.materia, ripete: x.ripete, ore: x.ore, inizio: `${x.g}T${due(x.h)}` })));
      const fisse = fisseTra(o, oggi, giornoPiu(fine, -1)).filter((x) => futura(x.k)); // ore future tenute dalle lezioni individuali di ogni settimana
      return { ...s, gruppi, fisse, chiuse: ecc.filter((e) => e.stato === 'chiuso').map((e) => e.k), aperte: ecc.filter((e) => e.stato === 'aperto').map((e) => e.k),
        prenotate, pagate, feste, adesso: chiaveDa(adesso), da, a, sito: { giorni: LEZIONI.giorni, ore: LEZIONI.ore, prezzo: LEZIONI.prezzo, fino: giornoPiu(oggi, LEZIONI.settimane * 7) } };
    }
    case '/aula-orario-slot': { // chiuso = toglie l'ora (o richiude un'ora aperta in più), aperto = apre un'ora fuori dall'orario base, vuoto = riapre
      if (!futura(c.k)) return { errore: 'Quest’ora è già passata.' };
      const st = statoOra(o, c.k, cfg(), adesso), ecc = eccezione(o, c.k);
      if (c.stato === 'aperto') {
        if (st.t === 'fuori') o.sql.exec("INSERT INTO aula_orario_ecc (k, stato, creato) VALUES (?, 'aperto', ?) ON CONFLICT(k) DO UPDATE SET stato = 'aperto'", c.k, ora);
      } else if (c.stato === 'chiuso') {
        if (st.t === 'prenotata' || st.t === 'pagata') return { errore: 'Quest’ora è già prenotata: prima va annullata la prenotazione.' };
        if (st.t === 'tenuta') return { errore: 'Quest’ora è tenuta per lo studente della lezione spostata, finché non risponde alla proposta.' };
        if (st.t === 'fissa') return { errore: 'Quest’ora è di una lezione fissa di ogni settimana: si toglie dalla prossima lezione di quello studente.' };
        if (st.t === 'gruppo') return { errore: 'In quest’ora c’è una lezione di gruppo inserita da te: si toglie dalla sua casella.' };
        const g = c.k.slice(0, 10), h = +c.k.slice(11, 13), s = cfg();
        const diBase = !festa(g) && ((s.base[giornoSett(g)] || []).includes(h) || oreSito(g, h));
        if (ecc === 'aperto' && !diBase) o.sql.exec('DELETE FROM aula_orario_ecc WHERE k = ?', c.k);
        else if (st.t === 'libera') o.sql.exec("INSERT INTO aula_orario_ecc (k, stato, creato) VALUES (?, 'chiuso', ?) ON CONFLICT(k) DO UPDATE SET stato = 'chiuso'", c.k, ora);
      } else o.sql.exec("DELETE FROM aula_orario_ecc WHERE k = ? AND stato = 'chiuso'", c.k);
      return { ok: true };
    }
    case '/aula-orario-giorno': { // chiude tutte le ore ancora libere di un giorno, oppure le riapre
      if (!/^\d{4}-\d{2}-\d{2}$/.test(c.g || '')) return { errore: 'Giorno non valido.' };
      for (let h = 0; h < 24; h++) {
        const k = `${c.g}T${due(h)}`;
        if (!futura(k)) continue;
        archivioOrario(o, '/aula-orario-slot', { k, stato: c.chiudi ? 'chiuso' : '', adesso });
      }
      return { ok: true };
    }
    case '/aula-orario-base': { // orario della settimana tipo, chi può prenotare, regole
      const base = {};
      for (let gs = 0; gs < 7; gs++) base[gs] = [...new Set((Array.isArray(c.base?.[gs]) ? c.base[gs] : []).map(Number).filter((h) => Number.isInteger(h) && h >= 0 && h < 24))].sort((x, y) => x - y);
      const num = (x, min, max, riserva) => (Number.isFinite(Number(x)) ? Math.max(min, Math.min(max, Math.round(Number(x)))) : riserva);
      const regole = { settimane: num(c.regole?.settimane, 1, ORARIO.settimaneMax, ORARIO.regole.settimane), preavviso: num(c.regole?.preavviso, 0, 168, 0), disdetta: num(c.regole?.disdetta, 0, 168, 0) };
      salva(o, 'orario_base', JSON.stringify(base));
      salva(o, 'orario_regole', JSON.stringify(regole));
      if (['gm', 'tutti', 'spento'].includes(c.aperto)) salva(o, 'orario_aperto', c.aperto);
      return { ok: true };
    }
    case '/aula-orario-liberi': { // per lo studente: può prenotare? quali ore sono libere? quali ha già prenotato?
      const s = cfg(), corsi = corsiIndividuali(o, c.studente);
      generaFissi(o, s, adesso); // prima le lezioni fisse inserite da Carmine: quelle ore non sono libere
      const puo = s.aperto !== 'spento' && (c.gm || (s.aperto === 'tutti' && corsi.length > 0));
      if (!puo) return { attivo: false };
      const { oggi, fine: ultimo } = orizzonte(s, adesso);
      const minimo = adesso + s.regole.preavviso * ORA_MS, liberi = [], foto = fotografia(o, oggi, giornoPiu(ultimo, -1), adesso);
      const aperte = [...foto.ecc].filter(([, stato]) => stato === 'aperto').map(([k]) => k);
      const feste = {}, righe = new Set(), colonne = new Set(); // ore e giorni della settimana che compaiono nell'orario: righe e colonne della tabella dello studente al computer
      for (let g = oggi; g < ultimo; g = giornoPiu(g, 1)) {
        const ore = new Set(festa(g) ? [] : s.base[giornoSett(g)] || []);
        if (festa(g)) feste[g] = festa(g);
        for (const k of aperte) if (k.startsWith(g)) ore.add(+k.slice(11, 13));
        for (const h of ore) righe.add(h);
        if (ore.size) colonne.add(giornoSett(g));
        for (const h of [...ore].sort((x, y) => x - y)) {
          const k = `${g}T${due(h)}`;
          if (istanteDa(k) <= minimo) continue;
          const st = statoOra(o, k, s, adesso, foto);
          if (st.t === 'libera' && st.stud) liberi.push(k);
        }
      }
      const mie = o.righe(`SELECT p.id, p.k, p.corso, p.inizio, p.sposta_da, c.materia FROM aula_prenotazioni p LEFT JOIN aula_corsi c ON c.id = p.corso
        WHERE p.stato = 'prenotata' AND p.fine > ? AND ${c.studente ? 'p.studente = ?' : 'p.studente IS NULL AND p.email = ?'} ORDER BY p.inizio`, adesso, c.studente || c.email || '')
        .map((p) => ({ id: p.id, k: p.k, corso: p.corso || '', materia: p.materia || '', disdici: p.inizio - s.regole.disdetta * ORA_MS > adesso,
          // proposta di spostamento di Carmine: prima = ora di prima; annulla = l'ora di prima è già passata, quindi rifiutando la lezione si annulla
          ...(p.sposta_da ? { prima: p.sposta_da, annulla: istanteDa(p.sposta_da) <= adesso } : {}) }));
      return { attivo: true, prova: s.aperto === 'gm', limite: limiteDalSito(o, c.studente, corsi, adesso), corsi: corsi.map(({ id, nome, materia }) => ({ id, nome, materia })), liberi, mie, ore: [...righe].sort((x, y) => x - y), giorni: [...colonne], feste, regole: s.regole, adesso: chiaveDa(adesso) };
    }
    case '/aula-orario-prenota': { // disponibilità e inserimento insieme: due studenti non prendono la stessa ora
      const s = cfg(), corsi = corsiIndividuali(o, c.studente);
      if (s.aperto === 'spento' || !(c.gm || (s.aperto === 'tutti' && corsi.length))) return { ok: false, motivo: 'accesso' };
      if (!chiaveValida(c.k) || istanteDa(c.k) <= adesso + s.regole.preavviso * ORA_MS) return { ok: false, motivo: 'passata' };
      generaFissi(o, s, adesso);
      const st = statoOra(o, c.k, s, adesso);
      if (st.t !== 'libera' || !st.stud) return { ok: false, motivo: 'occupata' };
      // lo studente prenota per un suo corso individuale; un account GM senza corsi fa una prenotazione di prova (non conta lezioni)
      const corso = corsi.find((x) => x.id === c.corso) || corsi[0] || null;
      const future = o.riga(`SELECT COUNT(*) AS n FROM aula_prenotazioni WHERE stato = 'prenotata' AND inizio > ? AND ${corso ? 'studente = ?' : 'studente IS NULL AND email = ?'}`,
        adesso, corso ? c.studente : c.email || '').n;
      if (future >= ORARIO.maxFuture) return { ok: false, motivo: 'troppe' };
      if (limiteDalSito(o, c.studente, corsi, adesso)) return { ok: false, motivo: 'prima' };
      const id = nuovoId(), inizio = istanteDa(c.k);
      o.sql.exec(`INSERT INTO aula_prenotazioni (id, k, inizio, fine, studente, corso, email, nome, stato, da, creato, aggiornato)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'prenotata', ?, ?, ?)`, id, c.k, inizio, inizio + ORA_MS, corso ? c.studente : null, corso ? corso.id : null,
      c.email || '', c.nome || '', corso ? 'studente' : 'gm', ora, ora);
      return { ok: true, id, k: c.k, inizio, fine: inizio + ORA_MS, corso: corso ? { id: corso.id, nome: corso.nome, materia: corso.materia, meet: corso.meet } : null };
    }
    case '/aula-orario-evento':
      o.sql.exec('UPDATE aula_prenotazioni SET evento = ?, aggiornato = ? WHERE id = ?', c.evento || null, ora, c.id);
      return { ok: true };
    case '/aula-orario-disdici': { // lo studente la sua (fino all'inizio, o fino a «disdetta» ore prima), Carmine qualsiasi ora non ancora cominciata
      const p = o.riga("SELECT * FROM aula_prenotazioni WHERE id = ? AND stato = 'prenotata'", c.id);
      if (!p) return { ok: false, motivo: 'manca' };
      if (!c.docente) {
        const sua = p.studente ? p.studente === c.studente : Boolean(c.email) && p.email === c.email;
        if (!sua) return { ok: false, motivo: 'manca' };
        if (p.inizio - cfg().regole.disdetta * ORA_MS <= adesso) return { ok: false, motivo: 'tardi' };
      } else if (p.inizio <= adesso) return { ok: false, motivo: 'tardi' };
      o.sql.exec("UPDATE aula_prenotazioni SET stato = 'disdetta', da = ?, aggiornato = ? WHERE id = ?", c.docente ? 'disdetta-docente' : 'disdetta-studente', ora, p.id);
      const s = p.studente ? o.riga('SELECT nome, cognome, email FROM aula_studenti WHERE id = ?', p.studente) : null;
      return { ok: true, prenotazione: { id: p.id, k: p.k, evento: p.evento, email: s?.email || p.email || '', nome: s?.nome || p.nome || '' } };
    }
    case '/aula-orario-sposta': { // Carmine sposta una lezione prenotata da uno studente: va nella nuova ora, l'ora di prima resta tenuta finché lo studente risponde
      const p = o.riga("SELECT * FROM aula_prenotazioni WHERE id = ? AND stato = 'prenotata'", c.id);
      if (!p) return { ok: false, motivo: 'manca' };
      if (p.inizio <= adesso) return { ok: false, motivo: 'tardi' };
      if (!futura(c.k)) return { ok: false, motivo: 'passata' };
      if (c.k === p.k) return { ok: false, motivo: 'uguale' };
      const inizio = istanteDa(c.k);
      if (p.sposta_da && c.k === p.sposta_da) { // rimessa nell'ora di prima: la proposta è ritirata
        o.sql.exec("UPDATE aula_prenotazioni SET k = ?, inizio = ?, fine = ?, sposta_da = NULL, sposta_esito = 'ritirata', aggiornato = ? WHERE id = ?", c.k, inizio, inizio + ORA_MS, ora, p.id);
        return { ok: true, ritirata: true, prenotazione: datiSpostamento(o, p, c.k, '', p.k) };
      }
      const st = statoOra(o, c.k, cfg(), adesso);
      if (OCCUPATA.includes(st.t)) return { ok: false, motivo: 'occupata' };
      const prima = p.sposta_da || p.k; // spostata una seconda volta prima della risposta: l'ora di prima resta quella prenotata dallo studente
      o.sql.exec('UPDATE aula_prenotazioni SET k = ?, inizio = ?, fine = ?, sposta_da = ?, sposta_il = ?, sposta_esito = NULL, aggiornato = ? WHERE id = ?', c.k, inizio, inizio + ORA_MS, prima, ora, ora, p.id);
      return { ok: true, prenotazione: datiSpostamento(o, p, c.k, prima, p.k) };
    }
    case '/aula-orario-proposta': { // lo studente risponde alla proposta: conferma (l'ora di prima torna libera) o rifiuta (la lezione torna nell'ora di prima)
      const p = o.riga("SELECT * FROM aula_prenotazioni WHERE id = ? AND stato = 'prenotata' AND sposta_da IS NOT NULL", c.id);
      const sua = p && (p.studente ? p.studente === c.studente : Boolean(c.email) && p.email === c.email);
      if (!sua) return { ok: false, motivo: 'manca' };
      if (c.accetta) {
        o.sql.exec("UPDATE aula_prenotazioni SET sposta_da = NULL, sposta_esito = 'accettata', aggiornato = ? WHERE id = ?", ora, p.id);
        return { ok: true, accettata: true, prenotazione: datiSpostamento(o, p, p.k, p.sposta_da, p.k) };
      }
      const vecchio = istanteDa(p.sposta_da);
      if (vecchio > adesso) {
        o.sql.exec("UPDATE aula_prenotazioni SET k = ?, inizio = ?, fine = ?, sposta_da = NULL, sposta_esito = 'rifiutata', aggiornato = ? WHERE id = ?", p.sposta_da, vecchio, vecchio + ORA_MS, ora, p.id);
        return { ok: true, tornata: true, prenotazione: datiSpostamento(o, p, p.sposta_da, p.sposta_da, p.k) };
      }
      // l'ora di prima è già passata: non c'è più un'ora in cui tornare, la lezione si annulla
      o.sql.exec("UPDATE aula_prenotazioni SET stato = 'disdetta', da = 'rifiuto-studente', sposta_da = NULL, sposta_esito = 'rifiutata', aggiornato = ? WHERE id = ?", ora, p.id);
      return { ok: true, annullata: true, prenotazione: datiSpostamento(o, p, p.k, p.sposta_da, p.k) };
    }
    case '/aula-orario-attiva': { // l'ora prenotata e non disdetta è cominciata: la lezione si conta come fatta
      // Proposte di spostamento rimaste senza risposta quando la nuova ora comincia (scelta di Carmine del 25/12/2026: «conta solo se si fa»).
      // Se l'ora di prima deve ancora venire la lezione torna lì, com'era prenotata. Altrimenti la lezione resta nella nuova ora senza
      // contarsi da sola: si conta se la lezione si fa davvero (entrata e Google Meet, come ogni lezione).
      const tornate = [];
      generaFissi(o, cfg(), adesso); // a ogni giro le ripetizioni settimanali coprono anche la settimana appena entrata nell'orario
      const daCalendario = senzaEvento(o, adesso);
      for (const p of o.righe("SELECT * FROM aula_prenotazioni WHERE stato = 'prenotata' AND sposta_da IS NOT NULL AND inizio <= ? ORDER BY inizio LIMIT 40", adesso)) {
        const vecchio = istanteDa(p.sposta_da);
        if (vecchio > adesso) {
          o.sql.exec("UPDATE aula_prenotazioni SET k = ?, inizio = ?, fine = ?, sposta_da = NULL, sposta_esito = 'scaduta', aggiornato = ? WHERE id = ?", p.sposta_da, vecchio, vecchio + ORA_MS, ora, p.id);
          tornate.push(datiSpostamento(o, p, p.sposta_da, p.sposta_da, p.k));
        } else o.sql.exec("UPDATE aula_prenotazioni SET contata = 'non-confermata', sposta_da = NULL, sposta_esito = 'scaduta', aggiornato = ? WHERE id = ?", ora, p.id);
      }
      const pronte = o.righe("SELECT * FROM aula_prenotazioni WHERE stato = 'prenotata' AND contata IS NULL AND inizio <= ? ORDER BY inizio LIMIT 40", adesso);
      if (!pronte.length) return { contate: 0, tornate, daCalendario };
      // Con Google Meet collegato la lezione nasce «in verifica» come le altre, ma con le ore prenotate non può essere annullata.
      let meet = Boolean(c.verifica);
      if (c.verifica === undefined) { try { meet = o.riga("SELECT valore FROM impostazioni WHERE chiave = 'google_meet'")?.valore === '1'; } catch { meet = false; } }
      let contate = 0;
      for (const p of pronte) {
        const co = p.corso ? o.riga('SELECT * FROM aula_corsi WHERE id = ?', p.corso) : null;
        const iscritto = co && o.riga("SELECT 1 FROM aula_iscrizioni WHERE corso = ? AND studente = ? AND stato = 'attivo'", co.id, p.studente);
        if (!iscritto) { o.sql.exec("UPDATE aula_prenotazioni SET contata = ? WHERE id = ?", p.studente ? 'senza-corso' : 'prova', p.id); continue; }
        const giorno = p.k.slice(0, 10);
        // ore prenotate e cominciate di quel corso in quel giorno: due ore di fila valgono una lezione di 2 ore
        const ore = Math.min(ORARIO.oreLezione, o.riga("SELECT COUNT(*) AS n FROM aula_prenotazioni WHERE corso = ? AND stato = 'prenotata' AND IFNULL(contata, '') <> 'non-confermata' AND k LIKE ? AND inizio <= ?", co.id, giorno + 'T%', adesso).n);
        let l = o.riga('SELECT * FROM aula_lezioni WHERE corso = ? AND giorno = ?', co.id, giorno);
        const verifica = meet && co.meet ? 'attesa' : 'prenotata';
        if (!l) {
          l = { id: nuovoId() };
          o.sql.exec('INSERT INTO aula_lezioni (id, corso, giorno, inizio, verifica, ore, prenotate) VALUES (?, ?, ?, ?, ?, ?, ?)', l.id, co.id, giorno, new Date(p.inizio).toISOString(), verifica, ore, ore);
        } else {
          o.sql.exec('UPDATE aula_lezioni SET prenotate = ? WHERE id = ?', ore, l.id);
          if (!l.ore_mano && ore > (Number(l.ore) || 1)) o.sql.exec('UPDATE aula_lezioni SET ore = ? WHERE id = ?', ore, l.id);
          // un incontro breve già chiuso come non contato: con l'ora prenotata la lezione conta
          if (l.annullata && l.verifica === 'breve') o.sql.exec("UPDATE aula_lezioni SET annullata = 0, verifica = 'prenotata' WHERE id = ?", l.id);
        }
        if (co.stato === 'chiuso') o.sql.exec("UPDATE aula_corsi SET stato = 'attivo', chiuso = NULL WHERE id = ?", co.id);
        o.sql.exec('UPDATE aula_prenotazioni SET contata = ? WHERE id = ?', l.id, p.id);
        contate++;
      }
      return { contate, tornate, daCalendario };
    }
    case '/aula-orario-inserisci': { // Carmine inserisce a mano una lezione individuale (vale come una prenotazione) o una lezione di gruppo
      const g = String(c.g || ''), h = Number(c.h), ore = Math.max(1, Math.min(ORARIO.oreLezione, Math.round(Number(c.ore)) || 1)), ripete = Boolean(c.ripete);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(g) || !Number.isInteger(h) || h < 0 || h + ore > 24) return { ok: false, motivo: 'ora' };
      const chiavi = Array.from({ length: ore }, (_, i) => `${g}T${due(h + i)}`);
      if (!futura(chiavi[0])) return { ok: false, motivo: 'passata' };
      const s = cfg(), { fine } = orizzonte(s, adesso);
      const co = o.riga('SELECT id, tipo, nome, materia, meet FROM aula_corsi WHERE id = ?', String(c.corso || ''));
      const occupata = chiavi.find((k) => OCCUPATA.includes(statoOra(o, k, s, adesso).t));
      if (c.tipo === 'gruppo') {
        if (!co || co.tipo !== 'gruppo') return { ok: false, motivo: 'corso' };
        if (occupata) return { ok: false, motivo: 'occupata', k: occupata };
        const id = nuovoId();
        o.sql.exec("INSERT INTO aula_orario_fissi (id, tipo, corso, studente, gs, h, ore, dal, fino, ripete, creato) VALUES (?, 'gruppo', ?, NULL, ?, ?, ?, ?, ?, ?, ?)",
          id, co.id, giornoSett(g), h, ore, g, ripete ? null : g, ripete ? 1 : 0, ora);
        // settimane successive in cui l'ora è già di una lezione individuale o a pagamento: quella lezione resta, Carmine lo viene a sapere
        const conflitti = [];
        const foto = fotografia(o, g, giornoPiu(fine > g ? fine : giornoPiu(g, 1), -1), adesso);
        if (ripete) for (let d = giornoPiu(g, 7); d < fine; d = giornoPiu(d, 7)) {
          if (festa(d)) continue;
          for (let i = 0; i < ore; i++) { const k = `${d}T${due(h + i)}`; if (['prenotata', 'tenuta', 'pagata'].includes(statoOra(o, k, s, adesso, foto).t) || foto.fisse.has(k)) conflitti.push(k); }
        }
        return { ok: true, tipo: 'gruppo', id, conflitti };
      }
      if (!co || co.tipo !== 'individuale') return { ok: false, motivo: 'corso' };
      const isc = c.studente ? o.riga("SELECT studente FROM aula_iscrizioni WHERE corso = ? AND studente = ? AND stato = 'attivo'", co.id, String(c.studente))
        : o.riga("SELECT studente FROM aula_iscrizioni WHERE corso = ? AND stato = 'attivo' ORDER BY creato LIMIT 1", co.id);
      if (!isc) return { ok: false, motivo: 'corso' };
      if (occupata) return { ok: false, motivo: 'occupata', k: occupata };
      const st = o.riga('SELECT nome, cognome, email FROM aula_studenti WHERE id = ?', isc.studente) || {};
      const nome = [st.nome, st.cognome].filter(Boolean).join(' ');
      let nuove = [], fisso = '';
      const saltate = [];
      if (ripete) {
        fisso = nuovoId();
        o.sql.exec("INSERT INTO aula_orario_fissi (id, tipo, corso, studente, gs, h, ore, dal, fino, ripete, creato) VALUES (?, 'individuale', ?, ?, ?, ?, ?, ?, NULL, 1, ?)",
          fisso, co.id, isc.studente, giornoSett(g), h, ore, g, ora);
        nuove = generaFissi(o, s, adesso, fisso);
        const fatte = new Set(nuove.map((x) => x.k)), vicine = fineFisse(s, adesso), foto = fotografia(o, g, giornoPiu(fine > g ? fine : giornoPiu(g, 1), -1), adesso);
        for (let d = giornoPiu(g, 7); d < fine; d = giornoPiu(d, 7)) {
          if (festa(d)) continue;
          for (let i = 0; i < ore; i++) { const k = `${d}T${due(h + i)}`; if (d < vicine ? !fatte.has(k) : PRESA.includes(statoOra(o, k, s, adesso, foto).t)) saltate.push(k); }
        }
      } else {
        for (const k of chiavi) {
          const id = nuovoId(), inizio = istanteDa(k);
          o.sql.exec(`INSERT INTO aula_prenotazioni (id, k, inizio, fine, studente, corso, email, nome, stato, da, creato, aggiornato)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'prenotata', 'docente', ?, ?)`, id, k, inizio, inizio + ORA_MS, isc.studente, co.id, st.email || '', nome, ora, ora);
          nuove.push({ id, k });
        }
      }
      return { ok: true, tipo: 'individuale', fisso, ripete, g, h, ore, nuove: nuove.map((x) => ({ id: x.id, k: x.k })), saltate,
        studente: { id: isc.studente, nome: st.nome || '', cognome: st.cognome || '', email: st.email || '' }, corso: { id: co.id, nome: co.nome, materia: co.materia || '', meet: co.meet || '' } };
    }
    case '/aula-orario-fisso-togli': { // toglie una lezione di gruppo (un giorno solo, oppure da quel giorno in poi) o ferma una ripetizione individuale
      const f = o.riga('SELECT * FROM aula_orario_fissi WHERE id = ?', String(c.id || ''));
      if (!f) return { ok: false, motivo: 'manca' };
      const g = /^\d{4}-\d{2}-\d{2}$/.test(c.g || '') ? c.g : chiaveDa(adesso).slice(0, 10);
      const cancella = () => { o.sql.exec('DELETE FROM aula_orario_fissi WHERE id = ?', f.id); o.sql.exec('DELETE FROM aula_orario_salti WHERE fisso = ?', f.id); };
      if (f.tipo === 'gruppo') {
        if (!f.ripete || (c.tutte && f.dal >= g)) cancella();
        else if (c.tutte) o.sql.exec('UPDATE aula_orario_fissi SET fino = ? WHERE id = ?', giornoPiu(g, -1), f.id);
        else o.sql.exec('INSERT OR IGNORE INTO aula_orario_salti (fisso, g) VALUES (?, ?)', f.id, g);
        return { ok: true, tipo: 'gruppo' };
      }
      // ripetizione individuale: finisce il giorno prima di g; le lezioni già in tabella da g in poi e non ancora cominciate si annullano
      o.sql.exec('UPDATE aula_orario_fissi SET fino = ? WHERE id = ?', giornoPiu(g, -1), f.id);
      const annullate = o.righe("SELECT id, k, evento FROM aula_prenotazioni WHERE fisso = ? AND stato = 'prenotata' AND inizio > ? AND k >= ? ORDER BY inizio", f.id, adesso, g + 'T00');
      for (const p of annullate) o.sql.exec("UPDATE aula_prenotazioni SET stato = 'disdetta', da = 'disdetta-docente', sposta_da = NULL, aggiornato = ? WHERE id = ?", ora, p.id);
      const st = o.riga('SELECT nome, cognome, email FROM aula_studenti WHERE id = ?', f.studente) || {};
      return { ok: true, tipo: 'individuale', gs: f.gs, h: f.h, ore: f.ore || 1, annullate, studente: { nome: st.nome || '', email: st.email || '' } };
    }
  }
  return null;
}
