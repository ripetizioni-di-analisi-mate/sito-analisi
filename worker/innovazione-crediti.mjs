// Registro locale del solo consumo OpenAI di Innovazione. Nessun testo o segreto.
// Le unità sono decimi di microdollaro, per sommare anche cache hit singoli senza arrotondare.
const UNITA = 10_000_000;
const LIMITE = 10 * UNITA;
const RISERVA = UNITA / 4; // Margine per 42.000 byte di prompt e 1.600 token in uscita.
const ATTESA = 120_000;
const GIORNO = 86_400_000;
const data = (ms) => new Date(ms).toISOString().slice(0, 10);
const valido = (giorno) => typeof giorno === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(giorno)
  && Number.isFinite(Date.parse(giorno)) && data(Date.parse(giorno)) === giorno;
const idValido = (id) => typeof id === 'string' && /^[a-zA-Z0-9._:-]{1,128}$/.test(id);
const cambioValido = (usd) => Number.isFinite(usd) && usd > 0.1 && usd < 10;
const ok = () => ({ ok: true });
const errore = (errore) => ({ errore });

export function creaCrediti(sql) {
  sql.exec(`
    CREATE TABLE IF NOT EXISTS inn_openai_uso (
      id TEXT PRIMARY KEY, quando INTEGER NOT NULL,
      stato TEXT NOT NULL CHECK (stato IN ('riservato','incerto','completato','annullato')),
      modello TEXT, entrata INTEGER, cache INTEGER, scrittura30 INTEGER, scrittura12 INTEGER, uscita INTEGER, unita INTEGER
    );
    CREATE INDEX IF NOT EXISTS inn_openai_mese ON inn_openai_uso(quando);
    CREATE INDEX IF NOT EXISTS inn_openai_blocco ON inn_openai_uso(stato, quando);
  `);
}

function riepilogo(o, ora) {
  const d = new Date(ora);
  const inizio = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
  const fine = Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
  const r = o.riga(`SELECT
    COUNT(unita) AS chiamate, COALESCE(SUM(entrata),0) AS entrata,
    COALESCE(SUM(cache),0) AS cache, COALESCE(SUM(uscita),0) AS uscita,
    COALESCE(SUM(unita),0) AS spesa,
    COUNT(CASE WHEN stato IN ('riservato','incerto') THEN 1 END) AS vincoli,
    COUNT(CASE WHEN stato='incerto' OR (stato='riservato' AND quando<=?) THEN 1 END) AS incerti
    FROM inn_openai_uso WHERE quando>=? AND quando<?`, ora - ATTESA, inizio, fine);
  // Vale anche a cavallo della mezzanotte dell'ultimo giorno del mese.
  const occupato = o.riga("SELECT 1 AS n FROM inn_openai_uso WHERE stato='riservato' AND quando>? LIMIT 1", ora - ATTESA);
  const blocco = occupato ? 'Un incarico OpenAI è già in corso.'
    : r.spesa + (r.vincoli + 1) * RISERVA > LIMITE ? 'Budget operativo insufficiente per un nuovo incarico OpenAI.' : '';
  return { ...r, dal: data(inizio), al: data(fine - 1), blocco };
}

export function statoCrediti(o, ora = Date.now(), fx=null) {
  const { dal, al, chiamate, entrata, cache, uscita, spesa, blocco, incerti } = riepilogo(o, ora);
  const recente = valido(fx?.giorno) && fx.giorno >= data(ora - 10 * GIORNO)
    && fx.giorno <= data(ora) && cambioValido(fx.usd);
  const cambio = recente ? fx.usd : null;
  const usd = spesa / UNITA;
  const eur = cambio ? usd / cambio : usd === 0 ? 0 : null;
  return {
    modello: 'GPT-6.2 Sol', dal, al, chiamate, entrata, cache, uscita, usd, eur,
    cambio, dataCambio: recente ? fx.giorno : '', percentualeEur: eur === null ? null : eur / 5,
    percentualeUsd: usd / 5, limite: LIMITE / UNITA, blocco, incerti
  };
}

// Le operazioni SQL sincrone nello stesso Durable Object evitano interleaving fra controllo e riserva.
export function prenotaCredito(o, { id, ora = Date.now() } = {}) {
  if (!idValido(id) || !Number.isSafeInteger(ora) || ora < 0 || !Number.isFinite(new Date(ora).getTime()))
    return errore('Riferimento incarico non valido.');
  if (o.riga('SELECT 1 AS n FROM inn_openai_uso WHERE id=?', id)) return errore('Incarico già registrato.');
  o.sql.exec("UPDATE inn_openai_uso SET stato='incerto' WHERE stato='riservato' AND quando<=?", ora - ATTESA);
  const { blocco } = riepilogo(o, ora);
  if (blocco) return errore(blocco);
  o.sql.exec("INSERT INTO inn_openai_uso(id,quando,stato) VALUES(?,?,'riservato')", id, ora);
  return ok();
}

function calcola({ entrata, cache, scrittura30 = 0, scrittura12 = 0, uscita, modello }) {
  // Tariffe per milione in USD. Ingresso 2, cache letta 0,10, scritture 30m e 12h 2,50 e 5, uscita 10.
  const m = typeof modello === 'string' && /^gpt-6\.2-sol(?:-(\d{4}-\d{2}-\d{2}))?$/.exec(modello);
  if (!m || (m[1] && !valido(m[1]))) return null;
  if (![entrata, cache, scrittura30, scrittura12, uscita].every(n => Number.isSafeInteger(n) && n >= 0)
    || cache + scrittura30 + scrittura12 > entrata || entrata === 0 || entrata > 272_000 || uscita > 1600) return null;
  return (entrata - cache - scrittura30 - scrittura12) * 20 + cache + scrittura30 * 25 + scrittura12 * 50 + uscita * 100;
}

export function registraCredito(o, dati = {}) {
  const { id, stato, entrata, cache, scrittura30 = 0, scrittura12 = 0, uscita, modello } = dati;
  const r = idValido(id) && o.riga('SELECT stato FROM inn_openai_uso WHERE id=?', id);
  if (!r) return errore('Prenotazione OpenAI assente.');
  if (r.stato === stato && stato !== 'riservato') return ok();
  if (r.stato !== 'riservato' && r.stato !== 'incerto') return errore('Incarico già chiuso.');
  if (stato === 'annullato' || stato === 'incerto') {
    o.sql.exec('UPDATE inn_openai_uso SET stato=? WHERE id=?', stato, id);
    return ok();
  }
  const unita = stato === 'completato' ? calcola(dati) : null;
  if (unita === null) {
    o.sql.exec("UPDATE inn_openai_uso SET stato='incerto' WHERE id=?", id);
    return errore('Consumo OpenAI non verificabile. La riserva resta impegnata.');
  }
  o.sql.exec(`UPDATE inn_openai_uso SET stato='completato',modello=?,entrata=?,cache=?,scrittura30=?,scrittura12=?,uscita=?,unita=?
    WHERE id=?`, modello, entrata, cache, scrittura30, scrittura12, uscita, unita, id);
  return ok();
}
