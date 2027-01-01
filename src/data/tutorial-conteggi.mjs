// Conteggi anonimi del tutorial del sito (richiesta di Carmine del 31/12/2026, sì del 01/01/2027).
// Eventi della tabella `eventi`, accettati da /api/evento e mostrati in dashboard → «Tutorial».
//   tu-mostrato        la finestra si è aperta da sola (una volta per browser)
//   tu-non-ora         finestra chiusa con la X o con «Non ora», senza avviare
//   tu-avviato         «Avvia il tutorial» dalla finestra che si apre da sola
//   tu-avviato-indice  lo stesso, dopo aver aperto la finestra dalla voce «Come funziona il sito»
//   tu-t-<tappa>       tappa vista (una volta per giro)
//   tu-x-<tappa>       tutorial chiuso su quella tappa; tu-x-finale: chiuso sulla schermata finale
//   tu-finale          schermata finale raggiunta
//   tu-primo, tu-copre, tu-altra   tasto premuto nella schermata finale
// Al posto della materia: «home» se il tutorial è partito dalla home, altrimenti la materia della pagina.
export const TAPPE_TUTORIAL = ['materie', 'capitolo', 'svolti', 'domande', 'guidato', 'esame', 'spazio'];
const EVENTI = new Set([
  'tu-mostrato', 'tu-non-ora', 'tu-avviato', 'tu-avviato-indice', 'tu-finale', 'tu-x-finale', 'tu-primo', 'tu-copre', 'tu-altra',
  ...TAPPE_TUTORIAL.flatMap((t) => ['tu-t-' + t, 'tu-x-' + t]),
]);
export const eventoTutorial = (evento) => EVENTI.has(evento);
