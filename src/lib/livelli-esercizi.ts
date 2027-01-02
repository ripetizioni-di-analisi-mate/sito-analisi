// Livelli di difficoltà di esercizi da fare, schede svolte e domande a tempo (29/11/2026, richiesta di Carmine:
// gli studenti alle prime armi devono poter partire dal livello base e vedere i progressi fino al livello d'esame).
// Classificazione per capitolo in src/data/livelli-esercizi.json, scritta da agenti con istruzioni-agenti/brief-livelli-esercizi.md:
// { materia: { capitolo: { dafare: { n: livello }, svolti: { n: livello }, domande: { n: livello } } } }.
import dati from '../data/livelli-esercizi.json';
import { MATERIE } from '../data/materie';

export type Livello = 1 | 2 | 3;
export type TipoLivelli = 'dafare' | 'svolti' | 'domande';
type Capitolo = Partial<Record<TipoLivelli, Record<string, number>>>;
const LIVELLI = dati as Record<string, Record<string, Capitolo>>;

/** Livelli di una sezione del capitolo, solo se ogni elemento ne ha uno; altrimenti null (la pagina resta com'è). */
export function livelliSezione(materia: string, argomento: string, tipo: TipoLivelli, numeri: (string | number)[]): Record<string, Livello> | null {
  const sezione = LIVELLI[materia]?.[argomento]?.[tipo];
  if (!sezione || !numeri.length) return null;
  const out: Record<string, Livello> = {};
  for (const n of numeri) {
    const l = sezione[String(n)];
    if (l !== 1 && l !== 2 && l !== 3) return null;
    out[String(n)] = l;
  }
  return out;
}

/** Livello di una domanda (per i dati delle domande a tempo letti dal Worker). */
export function livelloDomanda(materia: string, argomento: string, n: number): Livello | undefined {
  const l = LIVELLI[materia]?.[argomento]?.domande?.[String(n)];
  return l === 1 || l === 2 || l === 3 ? l : undefined;
}

/** Nomi dei tre livelli: il terzo è «Livello esame» all'università, «Livello verifica» alle superiori, «Avanzato» altrove. */
export function nomiLivelli(materia: string, lingua: string): [string, string, string] {
  const gruppo = MATERIE.find((m) => m.slug === materia)?.gruppo || '';
  if (lingua === 'fr') return ['Débutant', 'Intermédiaire', gruppo === 'Università' ? 'Niveau examen' : 'Avancé'];
  if (lingua === 'de') return ['Grundlagen', 'Mittelstufe', gruppo === 'Università' ? 'Prüfungsniveau' : gruppo === 'Superiori' ? 'Klassenarbeitsniveau' : 'Fortgeschritten'];
  if (lingua === 'es') return ['Básico', 'Intermedio', gruppo === 'Università' ? 'Nivel de examen' : 'Avanzado'];
  const en = lingua === 'en';
  const terzo = gruppo === 'Università' ? (en ? 'Exam level' : 'Livello esame')
    : ['Superiori', 'Matematica', 'Fisica'].includes(gruppo) ? (en ? 'Test level' : 'Livello verifica')
    : (en ? 'Advanced' : 'Avanzato');
  return en ? ['Basic', 'Intermediate', terzo] : ['Base', 'Intermedio', terzo];
}

/** Tre tacche di altezza crescente, piene fino al livello. */
export function tacche(l: Livello): string {
  return `<span class="lv-t" data-l="${l}" aria-hidden="true"><i></i><i></i><i></i></span>`;
}

/** Numero che l'elenco degli esercizi da fare mostra per ogni file: con i livelli conta la posizione, altrimenti il numero del file. */
export function numeriMostrati(materia: string, argomento: string, numeri: (string | number)[]): Record<string, number> {
  const livelli = livelliSezione(materia, argomento, 'dafare', numeri);
  const ordine = [...numeri].sort((a, b) => Number(a) - Number(b));
  return Object.fromEntries(livelli ? perLivello(ordine, (n) => livelli[String(n)]).map((n, i) => [String(n), i + 1]) : ordine.map((n) => [String(n), Number(n)]));
}

/** Ordina per livello, lasciando l'ordine di partenza dentro ogni livello. */
export function perLivello<T>(elementi: T[], livello: (x: T) => Livello): T[] {
  return elementi.map((x, i) => ({ x, i })).sort((a, b) => livello(a.x) - livello(b.x) || a.i - b.i).map(({ x }) => x);
}
