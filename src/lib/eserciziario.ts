// Eserciziario del capitolo (26/12/2026, richiesta di Carmine): per ogni parte del programma due esercizi guida svolti
// e decine di esercizi con il risultato, in tre livelli, come in un libro di testo.
// Dati: src/data/eserciziario/<materia>/<argomento>.json, scritti e verificati con strumenti/eserciziario/.
// Esercizi guida: collezione «eserciziario», src/content/eserciziario/<materia>/<argomento>/<paragrafo>/<n>.md.
import type { Livello } from './livelli-esercizi';
import { BANCHE_DE, BANCHE_FR, compilaBanca } from './banca-eserciziario.mjs';
import { compilaChiave } from '../../worker/valuta.mjs';
import { PARTI_LIBERE_ESERCIZIARIO, PUNTI_ESERCIZIARIO } from '../data/eserciziario-regole.mjs';

export type CasellaChiave = { e: string; t: string; v: unknown; opzioni?: string[]; fisso?: boolean; var?: string | string[]; ordine?: boolean };
export interface EsercizioE { n: number; l: Livello; t: string; r: string; chiave?: { campi: CasellaChiave[] } }
export type SchemaE = Record<string, string | number>;
export interface GruppoE { consegna: string; esercizi: EsercizioE[]; schema?: SchemaE }
export interface GuidaE { domanda: string; passaggi: string[]; spiegazione: string; schema?: SchemaE }
export interface ParagrafoE { slug: string; titolo: string; teoria: string[]; scheda: number | null; gruppi: GruppoE[]; guide?: GuidaE[] }
export interface Eserciziario { paragrafi: ParagrafoE[] }

const file = import.meta.glob('../data/eserciziario/*/*.json', { eager: true, import: 'default' }) as Record<string, Eserciziario>;
const TUTTI: Record<string, Eserciziario> = {};
for (const [percorso, dati] of Object.entries(file)) {
  const [materia, nome] = percorso.split('/').slice(-2);
  TUTTI[`${materia}/${nome.replace(/\.json$/, '')}`] = dati;
}

// Come per la teoria, i capitoli condivisi hanno una sola sorgente. URL e accesso restano quelli del corso acquistato.
const comuni = new Map<string, string>();
for (const a of ['successioni-e-serie-di-funzioni', 'serie-di-potenze', 'serie-di-fourier']) {
  comuni.set('analisi-3/' + a, 'analisi-2/' + a);
}
comuni.set('algebra-lineare/numeri-complessi', 'analisi-1/numeri-complessi');
for (const [dest, origine] of comuni) TUTTI[dest] = TUTTI[origine];
export const origineGuide = (id: string) => comuni.get(id) ?? id;

// Le banche con esempi e consegne nelle lingue disponibili vengono elaborate solo nella build statica.
const banche = new Map<string, Parameters<typeof compilaBanca>[0]>();
if (import.meta.env.SSR) {
  const moduli = import.meta.glob('../../strumenti/eserciziario/corsi/*/*.mjs', { eager: true, import: 'default' });
  for (const [path, scrivi] of Object.entries(moduli)) {
    const id = path.split('/').slice(-2).join('/').replace(/\.mjs$/, '');
    if (id in TUTTI) throw new Error('Doppia sorgente per ' + id);
    banche.set(id, scrivi);
    TUTTI[id] = compilaBanca(scrivi);
  }
}

// Le intestazioni e le linguette usano lo stesso nome in ogni vista.
export const nomeEserciziario = (lingua: string) => lingua === 'en' ? 'Workbook' : lingua === 'de' ? 'Aufgabensammlung' : lingua === 'es' ? 'Cuaderno de ejercicios' : lingua === 'fr' ? 'Cahier d’exercices' : 'Eserciziario';

function disponibile(id: string, lingua: string) {
  if (!(id in TUTTI)) return false;
  if (!banche.has(id)) return true;
  return lingua === 'de' ? BANCHE_DE.has(id) : lingua === 'fr' ? BANCHE_FR.has(id) : true;
}

export function eserciziarioDi(materia: string, argomento: string, lingua = 'it'): Eserciziario | undefined {
  const id = materia + '/' + argomento;
  if (!disponibile(id, lingua)) return undefined;
  const banca = banche.get(id);
  return banca && lingua !== 'it' ? compilaBanca(banca, lingua) : TUTTI[id];
}
export const haEserciziario = (materia: string, argomento: string, lingua = 'it') => disponibile(materia + '/' + argomento, lingua);
export const coppieEserciziario = (lingua = 'it') => Object.keys(TUTTI).filter((id) => disponibile(id, lingua)).map((k) => { const [materia, argomento] = k.split('/'); return { materia, argomento }; });
export const esercizi = (e: Eserciziario) => e.paragrafi.flatMap((p) => p.gruppi.flatMap((g) => g.esercizi));

// Un esercizio ridotto alla sua forma: via i numeri e i segni. Se tutti gli esercizi di un gruppo hanno la stessa forma,
// il gruppo è un problema solo con più serie di dati.
const forma = (t: string) => t.replace(/\d+(?:\{,\}\d+|[.,]\d+)?/g, '#').replace(/[+-]/g, '').replace(/#(?=[a-zA-Z\\(])/g, '').replace(/\s+/g, '');
/**
 * Quanti esercizi ha l'eserciziario di una materia e quanti problemi diversi. «serie» è vero quando in quasi tutti i
 * gruppi cambiano soltanto i numeri: dove si compra va scritto, altrimenti il numero degli esercizi promette troppo.
 */
export function contaEserciziario(materia: string, argomenti: string[], lingua = 'it') {
  let n = 0, problemi = 0, soloNumeri = 0;
  for (const a of argomenti) for (const p of eserciziarioDi(materia, a, lingua)?.paragrafi ?? []) for (const g of p.gruppi) {
    n += g.esercizi.length; problemi++;
    if (g.esercizi.length > 1 && new Set(g.esercizi.map((e) => forma(e.t))).size === 1) soloNumeri++;
  }
  return { n, problemi, serie: n > 0 && soloNumeri / problemi >= 0.6 };
}

/** La parte k (da 0) si usa per intero anche senza la materia. */
export const parteLibera = (k: number) => k < PARTI_LIBERE_ESERCIZIARIO;

/** Chiave compilata di un esercizio: una sola casella (un numero o una funzione di x) diventa un risultato semplice (una risposta, non un elenco). */
export function risultatoEsercizio(e: EsercizioE): Record<string, unknown> | null {
  if (!e.chiave) return null;
  const k = compilaChiave(e.chiave) as { tipo: string; campi: Record<string, unknown>[] };
  if (k.campi.length === 1 && k.campi[0].t === 'numero') {
    const { v, u, d } = k.campi[0] as { v: number; u?: string; d?: number };
    return { tipo: 'numero', v, ...(u ? { u } : {}), ...(d !== undefined ? { d } : {}) };
  }
  // Una sola funzione di x (una derivata, un polinomio di Taylor, una primitiva a meno di una costante): risultato semplice, come negli esercizi da fare.
  if (k.campi.length === 1 && k.campi[0].t === 'funzione' && String(k.campi[0].vars) === 'x') return { tipo: 'funzione', e: k.campi[0].e2, ...(k.campi[0].primitiva ? { primitiva: true } : {}) };
  return k;
}

/** Risultati dell'eserciziario di una materia per /api/verifica: { "<argomento>/e<n>": risultato + ez: [libero, EXP] }. */
export function risultatiEserciziario(materia: string): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [chiave, dati] of Object.entries(TUTTI)) {
    const [m, argomento] = chiave.split('/');
    if (m !== materia) continue;
    dati.paragrafi.forEach((p, k) => {
      for (const g of p.gruppi) for (const e of g.esercizi) {
        const r = risultatoEsercizio(e);
        if (r) out[`${argomento}/e${e.n}`] = { ...r, ez: [parteLibera(k) ? 1 : 0, PUNTI_ESERCIZIARIO[e.l - 1]] };
      }
    });
  }
  return out;
}

/** Casella della risposta dell'esercizio: «numero», «funzione» o «primitiva» (una sola risposta scritta) oppure «multi» (più caselle o menu). */
export function moduloEsercizio(e: EsercizioE): 'numero' | 'funzione' | 'primitiva' | 'multi' | undefined {
  const r = risultatoEsercizio(e) as { tipo?: string; primitiva?: boolean } | null;
  if (!r) return undefined;
  if (r.tipo === 'funzione') return r.primitiva ? 'primitiva' : 'funzione';
  return r.tipo === 'numero' ? 'numero' : 'multi';
}
