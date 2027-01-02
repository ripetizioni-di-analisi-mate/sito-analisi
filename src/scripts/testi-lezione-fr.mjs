// Messaggi comuni alla prenotazione dalla home e dall’account.
const erroriFr = {
  accesso: 'Reconnecte-toi.',
  'Scegli un’ora.': 'Choisis un horaire.',
  'Quest’ora non è più libera. Scegline un’altra.': 'Ce créneau n’est plus disponible. Choisis-en un autre.',
  'Fino al primo pagamento puoi avere una sola lezione prenotata alla volta.': 'Jusqu’à ton premier paiement, tu ne peux réserver qu’un seul cours à la fois.',
  'Quest’ora è già passata.': 'Ce créneau est déjà passé.',
  'Hai già molte lezioni prenotate: prima di prenotarne altre scrivi a Carmine.': 'Tu as déjà réservé plusieurs cours. Écris à Carmine avant d’en réserver d’autres.',
  'La prenotazione delle lezioni non è attiva per il tuo account.': 'La réservation de cours n’est pas activée pour ton compte.',
  'La proposta non c’è più.': 'Le changement d’horaire proposé n’est plus disponible.',
  'La lezione è già cominciata: non si può più disdire.': 'Le cours a déjà commencé, tu ne peux plus l’annuler.',
  'Prenotazione non trovata.': 'Réservation introuvable.',
};
export const erroreLezioneFr = (errore) => Object.hasOwn(erroriFr, errore)
  ? erroriFr[errore] : 'Impossible de traiter ta demande. Réessaie dans quelques instants.';
