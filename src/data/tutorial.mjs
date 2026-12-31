// Tutorial del sito (richiesta di Carmine del 31/12/2026): finestra «avvia il tutorial» a chi entra, poi una guida
// con frecce sulle parti principali. Si chiude in ogni momento con la X.
// Apertura scelta da Carmine il 31/12/2026 fra tre: A, la finestra con un tasto solo (prima aveva indicato la B).
// `chi`: 'gm' = solo account GM (in prova), 'tutti' = ogni visitatore senza acquisti, 'nessuno' = spento.
// `apertura`: a finestra con un tasto solo, b finestra con la scelta della materia, c cartoncino in basso.
export const TUTORIAL = {
  chi: 'tutti',
  apertura: 'a',
};

// Materia usata come esempio quando il visitatore non ne ha scelta una.
export const MATERIA_ESEMPIO = 'analisi-1';

// Capitolo su cui si mostrano esercizi svolti e domande; dove manca vale il primo capitolo della materia.
export const CAPITOLO_ESEMPIO = { 'analisi-1': 'limiti' };
