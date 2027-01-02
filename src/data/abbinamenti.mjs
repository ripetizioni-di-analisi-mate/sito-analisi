// Materia da proporre insieme nella pagina di acquisto: stesso anno, oppure l'esame che viene subito prima o dopo.
// Prezzo e sconto si calcolano con riepilogoMaterie, come nella pagina dei pacchetti.
export const ABBINATA = {
  precorso: 'analisi-1',
  'analisi-1': 'analisi-2',
  'analisi-2': 'analisi-1',
  'algebra-lineare': 'analisi-1',
  'fisica-1': 'fisica-2',
  'fisica-2': 'fisica-1',
  'matematica-concorsi': 'logica-concorsi',
  'logica-concorsi': 'matematica-concorsi',
  'matematica-semestre-filtro': 'fisica-semestre-filtro',
  'fisica-semestre-filtro': 'matematica-semestre-filtro',
  ...Object.fromEntries([1, 2, 3, 4, 5].flatMap((n) => [
    [`matematica-superiori-${n}`, `fisica-superiori-${n}`], [`fisica-superiori-${n}`, `matematica-superiori-${n}`]])),
};
