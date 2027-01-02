// Compiti, esercitazioni e simulazioni d'esame svolti fra i PDF dei post, per materia (slug di POST_PDF).
// Serve alla voce «Compiti d'esame svolti» nella pagina della materia. Un PDF entra qui solo se è una prova d'esame
// svolta o un foglio d'esercitazione per lo scritto: formulari, mappe e teoria restano nella pagina dei PDF.
import { POST_PDF, type PostPdf } from './post-instagram';
// I post ancora in attesa si possono già elencare: compaiono da soli quando la riga passa in POST_PDF.
const TUTTI: Record<string, string[]> = {
  'analisi-1': ['compito-analisi-1-28-dicembre', 'esercitazione-3-esame-scritto-analisi-1', 'compito-analisi-1-21-dicembre', 'esercitazione-2-esame-scritto-analisi-1', 'esercitazione-esame-scritto-analisi-1', 'compito-analisi-1-7-dicembre', 'compito-analisi-1-28-novembre', 'compito-analisi-1-22-novembre', 'compito-analisi-1-12-novembre', 'compito-analisi-1-3-novembre', 'compito-analisi-1-28-ottobre', 'maturita-2025-e-compito-analisi-1', 'compito-analisi-1-15-ottobre', 'compito-analisi-1-8-ottobre'],
  'analisi-2': ['compito-analisi-2-30-dicembre', 'esercitazione-esame-scritto-analisi-2', 'analisi-2-tre-esercizi-disegnati', 'compito-analisi-2-30-novembre', 'compito-analisi-2-6-novembre', 'compito-analisi-2-20-ottobre'],
  'algebra-lineare': ['esame-geometria-31-dicembre', 'compito-algebra-e-geometria-24-novembre'],
  'fisica-1': ['compito-fisica-1-4-gennaio', 'compito-fisica-1-17-novembre', 'compito-fisica-1-11-novembre'],
  'matematica-generale': ['compito-matematica-generale-31-dicembre', 'simulazione-cattolica-matematica-generale-modulo-a'],
  'matematica-superiori-5': ['maturita-2025-2024-seconda-prova-matematica'],
  'tiec': ['simulazione-tiec-parte-1'],
};
export const COMPITI_SVOLTI: Record<string, string[]> = Object.fromEntries(Object.entries(TUTTI).map(([m, s]) => [m, s.filter((x) => POST_PDF.some((p) => p.slug === x))]));
export const compitiDi = (materia: string): PostPdf[] => (COMPITI_SVOLTI[materia] ?? []).flatMap((s) => POST_PDF.filter((p) => p.slug === s));
