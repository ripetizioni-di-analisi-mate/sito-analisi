// Tutorial del sito (richiesta di Carmine del 31/12/2026): finestra «avvia il tutorial» a chi entra, poi una guida
// con frecce sulle parti principali. Si chiude in ogni momento con la X.
// `aperto`: false = i visitatori non vedono nulla; si prova con ?tutorial=a (oppure b, c).
// `apertura`: A finestra al centro, B finestra con la scelta della materia, C cartoncino in basso.
export const TUTORIAL = {
  aperto: false,
  apertura: 'a',
};

// Materia usata come esempio quando il visitatore non ne ha scelta una.
export const MATERIA_ESEMPIO = 'analisi-1';

// Capitolo su cui si mostrano esercizi svolti e domande; dove manca vale il primo capitolo della materia.
export const CAPITOLO_ESEMPIO = { 'analisi-1': 'limiti' };
