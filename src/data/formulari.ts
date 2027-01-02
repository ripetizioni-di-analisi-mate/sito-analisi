// Formulari gratuiti (richiesta di Carmine del 02/11/2026; Fisica 1 dal 09/11/2026): una pagina per materia, indicizzata,
// e il PDF scaricabile con un account gratuito (il Worker controlla l'accesso a /pdf/formulari/<materia>.pdf).
// Contenuti in src/content/formulari/<materia>.md (brief: istruzioni-agenti/brief-formulari.md).
// Dal 03/11/2026 anche in inglese: src/content-en/formulari/<materia>.md, pagine /en/formulari/<materia>,
// PDF in public/pdf/formulari/en/<materia>.pdf (stesse regole di accesso).
export const FORMULARI = ['precorso', 'analisi-1', 'analisi-2', 'fisica-1'] as const;
// In spagnolo si rendono visibili soltanto le materie con pagina e PDF pronti.
export const FORMULARI_ES: readonly string[] = ['analisi-1', 'analisi-2', 'fisica-1', 'precorso'];
export const FORMULARI_DE: readonly string[] = FORMULARI;
export const FORMULARI_FR: readonly string[] = FORMULARI;
export const pdfFormulario = (materia: string, lingua: 'it' | 'en' | 'es' | 'de' | 'fr' = 'it') => `/pdf/formulari/${lingua === 'it' ? '' : lingua + '/'}${materia}.pdf`;
