// Soli corsi pubblicati con tutte le sezioni in spagnolo.
export const MATERIE_ES_COMPLETE = ['analisi-1'];

const numeri = (n) => Array.from({ length: n }, (_, i) => i + 1);
const capitolo = (svolti, esercizi, quiz) => ({
  svolti: numeri(svolti), esercizi: numeri(esercizi), domande: quiz > 0, quiz,
});

export const MATERIALI_ES = {
  'analisi-1/derivate': capitolo(8, 14, 90),
  'analisi-1/equazioni-differenziali': capitolo(8, 14, 90),
  'analisi-1/insiemi': capitolo(16, 34, 90),
  'analisi-1/integrali-impropri': capitolo(8, 14, 90),
  'analisi-1/integrali': capitolo(8, 14, 90),
  'analisi-1/limiti': capitolo(10, 14, 90),
  'analisi-1/numeri-complessi': capitolo(8, 14, 90),
  'analisi-1/serie': capitolo(8, 14, 90),
  'analisi-1/studio-di-funzione': capitolo(8, 14, 90),
  'analisi-1/successioni': capitolo(8, 14, 90),
};

export const PERCORSI_STUDIO_ES = Object.entries(MATERIALI_ES).flatMap(([capitolo, risorse]) => [
  '/' + capitolo + '/teoria',
  ...(risorse.svolti.length ? ['/' + capitolo + '/esercizi-svolti', ...risorse.svolti.map((n) => '/' + capitolo + '/esercizi-svolti/' + n)] : []),
  ...(risorse.esercizi.length ? ['/' + capitolo + '/esercizi', ...risorse.esercizi.map((n) => '/' + capitolo + '/esercizi/' + n)] : []),
  ...(risorse.domande ? ['/' + capitolo + '/domande'] : []),
]);
