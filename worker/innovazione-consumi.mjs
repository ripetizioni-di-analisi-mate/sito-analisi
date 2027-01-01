// Consumi della squadra di Innovazione (richiesta di Carmine del 01/01/2027: «un collegamento che mostri quanto stanno spendendo, token/€»).
// Due conti separati, perché si pagano in modo diverso:
//  - crediti API: risposte, confronti e prototipi della dashboard, contati dal Worker a ogni chiamata (tabella sg_ia, prefisso «inn:»);
//  - giri: lavorano con il piano Claude di Carmine. Ogni giro misura i propri token e li scrive nel campo `consumo` del suo file;
//    il valore in denaro è quanto costerebbero gli stessi token ai prezzi API, non una spesa in più.
// I prezzi API sono in dollari: gli euro usano il cambio del giorno della Banca centrale europea.
import { costoRighe } from './pi-claude.mjs';

const MODELLO = 'claude-opus-5-6';
// Dollari per milione di token nei giri: entrata, scrittura della cache (un'ora, il doppio dell'entrata), rilettura, uscita.
const PREZZI_GIRO = { entrata: 4, scrittura: 8, rilettura: 0.2, uscita: 20 };
const GIORNO = 86400000;
const BCE = 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml';

export function creaConsumi(sql) {
  sql.exec('CREATE TABLE IF NOT EXISTS inn_consumi (file TEXT PRIMARY KEY, quando INTEGER NOT NULL, richieste INTEGER, entrata INTEGER, scrittura INTEGER, rilettura INTEGER, uscita INTEGER)');
}

const intero = (x) => (Number.isSafeInteger(x) && x >= 0 && x < 1e10 ? x : null);
// Il consumo si salva solo se tutte le voci sono numeri misurati: un dato incompleto non diventa zero.
export function salvaConsumo(o, file, c, ora) {
  const v = ['richieste', 'entrata', 'scrittura', 'rilettura', 'uscita'].map((k) => intero(c?.[k]));
  if (v.includes(null) || !v[4]) return false;
  o.sql.exec('INSERT OR REPLACE INTO inn_consumi VALUES (?, ?, ?, ?, ?, ?, ?)', file, ora, ...v);
  return true;
}

const usdGiro = (r) => Object.entries(PREZZI_GIRO).reduce((s, [k, p]) => s + (r[k] || 0) * p, 0) / 1e6;
const tokenGiro = (r) => r.entrata + r.scrittura + r.rilettura + r.uscita;
const somma = (righe) => righe.reduce((s, r) => ({ n: s.n + r.n, token: s.token + r.token, usd: s.usd + r.usd }), { n: 0, token: 0, usd: 0 });

export function consumi(o, limiti, ora = Date.now()) {
  const data = (t) => new Date(t).toISOString().slice(0, 10), oggi = data(ora), mese = oggi.slice(0, 7), da7 = data(ora - 6 * GIORNO);
  let righeApi = null;
  try {
    righeApi = o.righe("SELECT giorno, modello, chiamate, tin, tout FROM sg_ia WHERE modello LIKE 'inn:%' AND (giorno >= ? OR giorno LIKE ?) ORDER BY giorno DESC", data(ora - 29 * GIORNO), mese + '%')
      .map((r) => ({ giorno: r.giorno, n: r.chiamate, token: r.tin + r.tout, usd: costoRighe([{ ...r, modello: r.modello.slice(4) }]) }));
  } catch { /* contatore non disponibile: la pagina lo dice, senza mostrare zero */ }
  const giri = o.righe('SELECT * FROM inn_consumi WHERE quando >= ? ORDER BY quando DESC', Math.min(ora - 30 * GIORNO, Date.parse(mese + '-01T00:00:00Z')))
    .map((r) => ({ quando: r.quando, giorno: data(r.quando), n: 1, token: tokenGiro(r), usd: usdGiro(r) }));
  const periodi = (righe) => righe && { oggi: somma(righe.filter((r) => r.giorno === oggi)), settimana: somma(righe.filter((r) => r.giorno >= da7)), mese: somma(righe.filter((r) => r.giorno.startsWith(mese))) };
  const giorni = righeApi && [...new Set(righeApi.map((r) => r.giorno))].map((g) => ({ giorno: g, ...somma(righeApi.filter((r) => r.giorno === g)) }));
  let cambio = null;
  try { cambio = JSON.parse(o.riga("SELECT valore FROM inn_conf WHERE chiave = 'cambio'")?.valore || 'null'); } catch { /* resta in dollari */ }
  return {
    modello: MODELLO, limiti, cambio: cambio?.usd > 0 ? { usd: cambio.usd, giorno: cambio.giorno } : null,
    api: righeApi && { ...periodi(righeApi), giorni },
    giri: { ...periodi(giri), elenco: giri.slice(0, 60).map(({ quando, token, usd }) => ({ quando, token, usd })) },
    senzaMisura: o.riga("SELECT COUNT(*) AS n FROM inn_giri g WHERE g.file NOT LIKE 'interno-%' AND g.sintesi <> '' AND g.quando >= ? AND NOT EXISTS (SELECT 1 FROM inn_consumi c WHERE c.file = g.file)", Date.parse(da7 + 'T00:00:00Z'))?.n || 0,
  };
}

// Dollari per un euro, una lettura al giorno. Se la pagina non risponde resta l'ultimo cambio, con la sua data.
export async function aggiornaCambio(env, aDO, prendi = fetch) {
  try {
    const { valore } = await aDO(env, '/inn-conf', { chiave: 'cambio' });
    const c = JSON.parse(valore || 'null');
    if (c?.letto > Date.now() - 20 * 3600000) return;
    const r = await prendi(BCE, { signal: AbortSignal.timeout(8000) });
    const t = r.ok ? await r.text() : '';
    const usd = Number(t.match(/currency=['"]USD['"]\s+rate=['"]([\d.]+)['"]/)?.[1]), giorno = t.match(/time=['"](\d{4}-\d\d-\d\d)['"]/)?.[1];
    if (usd > 0.5 && usd < 2 && giorno) await aDO(env, '/inn-conf', { chiave: 'cambio', valore: JSON.stringify({ usd, giorno, letto: Date.now() }) });
  } catch { /* si riprova alla prossima lettura */ }
}
