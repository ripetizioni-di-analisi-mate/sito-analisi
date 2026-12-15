// Soli corsi pubblicati con tutte le sezioni in spagnolo.
export const MATERIE_ES_COMPLETE = ['analisi-1', 'analisi-3', 'fisica-1', 'fisica-2'];

const numeri = (n) => Array.from({ length: n }, (_, i) => i + 1);
const capitolo = (svolti, esercizi, quiz) => ({
  svolti: numeri(svolti), esercizi: numeri(esercizi), domande: quiz > 0, quiz,
});

export const MATERIALI_ES = {
  'analisi-3/successioni-e-serie-di-funzioni': capitolo(7, 14, 90),
  'analisi-3/serie-di-potenze': capitolo(8, 14, 90),
  'analisi-3/serie-di-fourier': capitolo(6, 12, 90),
  'analisi-3/funzioni-complesse': capitolo(10, 14, 90),
  'analisi-3/integrali-complessi-e-residui': capitolo(10, 14, 90),
  'analisi-3/misura-e-integrale-di-lebesgue': capitolo(10, 18, 90),
  'analisi-3/spazi-lp-e-hilbert': capitolo(10, 18, 90),
  'analisi-3/banach-e-operatori': capitolo(10, 14, 90),
  'analisi-3/trasformata-di-fourier': capitolo(10, 14, 90),
  'analisi-3/trasformata-di-laplace': capitolo(10, 18, 90),
  'analisi-3/equazioni-derivate-parziali': capitolo(10, 18, 90),
  'fisica-1/grandezze-e-vettori': capitolo(7, 13, 90),
  'fisica-1/cinematica-1d': capitolo(7, 13, 90),
  'fisica-1/moto-nel-piano': capitolo(7, 13, 90),
  'fisica-1/leggi-di-newton': capitolo(7, 13, 90),
  'fisica-1/lavoro-ed-energia': capitolo(7, 13, 90),
  'fisica-1/oscillazioni': capitolo(7, 13, 90),
  'fisica-1/quantita-di-moto': capitolo(7, 13, 90),
  'fisica-1/corpo-rigido': capitolo(7, 13, 90),
  'fisica-1/gravitazione': capitolo(7, 13, 90),
  'fisica-1/fluidi': capitolo(7, 13, 90),
  'fisica-1/primo-principio': capitolo(7, 13, 90),
  'fisica-1/secondo-principio': capitolo(7, 13, 90),
  'fisica-2/carica-e-coulomb': capitolo(7, 13, 90),
  'fisica-2/campo-elettrico': capitolo(7, 13, 90),
  'fisica-2/legge-di-gauss': capitolo(7, 13, 90),
  'fisica-2/potenziale-elettrico': capitolo(7, 13, 90),
  'fisica-2/conduttori-e-condensatori': capitolo(7, 13, 90),
  'fisica-2/corrente-e-circuiti': capitolo(7, 13, 90),
  'fisica-2/campo-magnetico': capitolo(7, 13, 90),
  'fisica-2/sorgenti-del-campo-magnetico': capitolo(7, 13, 90),
  'fisica-2/induzione-elettromagnetica': capitolo(7, 13, 90),
  'fisica-2/circuiti-in-corrente-alternata': capitolo(7, 13, 90),
  'fisica-2/equazioni-di-maxwell-e-onde': capitolo(7, 13, 90),
  'fisica-2/ottica': capitolo(7, 13, 90),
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
