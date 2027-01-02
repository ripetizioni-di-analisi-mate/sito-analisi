// Solo le varianti della stessa pagina possono ricevere il riferimento alla prenotazione.
// Il token di gestione resta nel frammento, mai nei parametri inviati al server.
export function conservaRiferimento(pagina: 'confermata' | 'gestisci', valore: string) {
  if (!valore) return;
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[data-lingua]')) {
    const lingua = a.dataset.lingua;
    if (!lingua || !['it', 'en', 'es', 'de', 'fr'].includes(lingua)) continue;
    const destinazione = (lingua === 'it' ? '' : '/' + lingua) + '/prenota/' + pagina;
    const link = new URL(a.href);
    if (link.origin !== location.origin || link.pathname.replace(/(?:\.html|\/)$/, '') !== destinazione) continue;
    if (pagina === 'confermata') link.searchParams.set('s', valore);
    else link.hash = new URLSearchParams({ t: valore }).toString();
    a.setAttribute('href', link.pathname + link.search + link.hash);
    a.referrerPolicy = 'no-referrer';
  }
}

export function linkGestioneLocalizzato(link: string, lingua: 'en' | 'es' | 'de' | 'fr') {
  const destinazione = new URL(link, location.origin);
  const t = new URLSearchParams(destinazione.hash.slice(1)).get('t');
  if (destinazione.origin !== location.origin || destinazione.pathname !== '/prenota/gestisci' || !t) return '/' + lingua + '/prenota/gestisci';
  return '/' + lingua + '/prenota/gestisci#' + new URLSearchParams({ t }).toString();
}

export function orarioLocalizzato(inizio: number, durata: number, timeZone: string, en: boolean, de = false, fr = false) {
  const giorno = new Intl.DateTimeFormat(fr ? "fr-FR" : de ? 'de-DE' : en ? 'en-GB' : 'es-ES', { timeZone, dateStyle: 'full' }).format(inizio);
  const ore = new Intl.DateTimeFormat(fr ? "fr-FR" : de ? 'de-DE' : en ? 'en-GB' : 'es-ES', { timeZone, hour: '2-digit', minute: '2-digit' });
  if (fr) return `${giorno}, de ${ore.format(inizio)} à ${ore.format(inizio + durata * 60000)} (heure italienne)`;
  if (de) return `${giorno}, ${ore.format(inizio)}–${ore.format(inizio + durata * 60000)} Uhr (Ortszeit Italien)`;
  if (en) return `${giorno}, ${ore.format(inizio)}–${ore.format(inizio + durata * 60000)} (Italian time)`;
  return `${giorno}, de ${ore.format(inizio)} a ${ore.format(inizio + durata * 60000)} (hora de Italia)`;
}

// Errori restituiti dai servizi di prenotazione e fatturazione, che continuano a operare in italiano.
const messaggi: Record<string, string> = {
  'Le prenotazioni online non sono ancora attive.': 'Las reservas en línea aún no están disponibles.',
  'Il calendario non risponde. Riprova tra poco.': 'El calendario no responde. Vuelve a intentarlo en unos minutos.',
  'Scegli la materia.': 'Elige una asignatura.',
  'Scrivi nome e cognome.': 'Introduce el nombre y los apellidos.',
  'Scrivi un indirizzo email valido.': 'Introduce una dirección de correo electrónico válida.',
  'Scrivi un numero di telefono valido.': 'Introduce un número de teléfono válido.',
  'Controlla i dati di fatturazione inseriti.': 'Revisa los datos de facturación.',
  'Seleziona il Paese di residenza dell’intestatario.': 'Selecciona el país de residencia del titular de la factura.',
  'Completa nome, cognome, indirizzo e comune di residenza dell’intestatario.': 'Indica el nombre, los apellidos, la dirección y el municipio del titular de la factura.',
  'Il CAP italiano deve avere cinque cifre.': 'El código postal italiano debe tener cinco cifras.',
  'Inserisci la sigla della provincia (due lettere).': 'Introduce el código de provincia de dos letras.',
  'Controlla il codice fiscale dell’intestatario della fattura.': 'Revisa el código fiscal italiano del titular de la factura.',
  'Per prenotare servono le condizioni accettate.': 'Acepta las condiciones para reservar.',
  'Questo orario non è più libero. Scegline un altro.': 'Este horario ya no está disponible. Elige otro.',
  'Ci sono già prenotazioni in attesa di pagamento da questo indirizzo. Completa quelle o riprova tra mezz’ora.': 'Ya hay reservas pendientes de pago desde esta dirección. Completa el pago o vuelve a intentarlo dentro de media hora.',
  'Il pagamento non si è aperto. Riprova tra poco.': 'No se pudo abrir la página de pago. Vuelve a intentarlo en unos minutos.',
  'Prenotazione non trovata.': 'No se ha encontrado la reserva.',
  'Il rimborso non è andato a buon fine. Scrivimi su WhatsApp e lo sistemo io.': 'No se ha podido tramitar el reembolso. Escríbeme por WhatsApp para solucionarlo.',
};

export function errorePrenotazioneEs(messaggio: string, ore?: number) {
  if (ore && messaggio === `Mancano meno di ${ore} ore alla lezione: non si può più spostare dal sito.`)
    return `Faltan menos de ${ore} horas para la clase. Ya no puedes cambiar la fecha desde la web.`;
  if (ore && messaggio === `Mancano meno di ${ore} ore alla lezione: il rimborso non è più previsto.`)
    return `Faltan menos de ${ore} horas para la clase. Ya no se puede solicitar el reembolso.`;
  return Object.hasOwn(messaggi, messaggio) ? messaggi[messaggio] : 'No se ha podido completar la solicitud. Vuelve a intentarlo en unos minutos.';
}

const messaggiEn: Record<string, string> = {
  'Le prenotazioni online non sono ancora attive.': 'Online booking is not available yet.',
  'Il calendario non risponde. Riprova tra poco.': 'The calendar is not responding. Please try again shortly.',
  'Scegli la materia.': 'Choose a subject.',
  'Scrivi nome e cognome.': 'Enter your full name.',
  'Scrivi un indirizzo email valido.': 'Enter a valid email address.',
  'Scrivi un numero di telefono valido.': 'Enter a valid phone number.',
  'Controlla i dati di fatturazione inseriti.': 'Check your billing details.',
  'Seleziona il Paese di residenza dell’intestatario.': 'Select the country of residence of the person being billed.',
  'Completa nome, cognome, indirizzo e comune di residenza dell’intestatario.': 'Enter the first name, surname, address and town of the person being billed.',
  'Il CAP italiano deve avere cinque cifre.': 'Italian postcodes must have five digits.',
  'Inserisci la sigla della provincia (due lettere).': 'Enter the two-letter province code.',
  'Controlla il codice fiscale dell’intestatario della fattura.': 'Check the Italian tax code of the person being billed.',
  'Per prenotare servono le condizioni accettate.': 'Accept the terms to book your lesson.',
  'Questo orario non è più libero. Scegline un altro.': 'That time is no longer available. Choose another slot.',
  'Ci sono già prenotazioni in attesa di pagamento da questo indirizzo. Completa quelle o riprova tra mezz’ora.': 'There are already bookings awaiting payment from this address. Complete those payments or try again in half an hour.',
  'Il pagamento non si è aperto. Riprova tra poco.': 'Unable to open checkout. Please try again shortly.',
  'Prenotazione non trovata.': 'Booking not found.',
  'Il rimborso non è andato a buon fine. Scrivimi su WhatsApp e lo sistemo io.': 'The refund failed. Contact me on WhatsApp so I can help.',
};

export function errorePrenotazioneEn(messaggio: string, ore?: number) {
  if (ore && messaggio === `Mancano meno di ${ore} ore alla lezione: non si può più spostare dal sito.`)
    return `The lesson starts in less than ${ore} hours. You can no longer reschedule online.`;
  if (ore && messaggio === `Mancano meno di ${ore} ore alla lezione: il rimborso non è più previsto.`)
    return `The lesson starts in less than ${ore} hours. A refund is no longer available.`;
  return Object.hasOwn(messaggiEn, messaggio) ? messaggiEn[messaggio] : 'Unable to complete the request. Please try again shortly.';
}

const messaggiDe: Record<string, string> = {
  'Le prenotazioni online non sono ancora attive.': 'Die Online-Buchung ist noch nicht verfügbar.',
  'Il calendario non risponde. Riprova tra poco.': 'Der Kalender antwortet gerade nicht. Bitte versuche es später erneut.',
  'Scegli la materia.': 'Wähle ein Fach aus.',
  'Scrivi nome e cognome.': 'Gib deinen Vor- und Nachnamen ein.',
  'Scrivi un indirizzo email valido.': 'Gib eine gültige E-Mail-Adresse ein.',
  'Scrivi un numero di telefono valido.': 'Gib eine gültige Telefonnummer ein.',
  'Controlla i dati di fatturazione inseriti.': 'Überprüfe deine Rechnungsdaten.',
  'Seleziona il Paese di residenza dell’intestatario.': 'Wähle das Wohnsitzland des Rechnungsempfängers aus.',
  'Completa nome, cognome, indirizzo e comune di residenza dell’intestatario.': 'Gib Vorname, Nachname, Anschrift und Wohnort des Rechnungsempfängers ein.',
  'Il CAP italiano deve avere cinque cifre.': 'Italienische Postleitzahlen müssen fünf Ziffern haben.',
  'Inserisci la sigla della provincia (due lettere).': 'Gib das zweistellige Provinzkürzel ein.',
  'Controlla il codice fiscale dell’intestatario della fattura.': 'Überprüfe die italienische Steuernummer des Rechnungsempfängers.',
  'Per prenotare servono le condizioni accettate.': 'Akzeptiere die Bedingungen, um Unterricht zu buchen.',
  'Questo orario non è più libero. Scegline un altro.': 'Dieser Termin ist nicht mehr frei. Wähle einen anderen Termin aus.',
  'Ci sono già prenotazioni in attesa di pagamento da questo indirizzo. Completa quelle o riprova tra mezz’ora.': 'Für diese Adresse gibt es bereits unbezahlte Buchungen. Schließe die Zahlungen ab oder versuche es in einer halben Stunde erneut.',
  'Il pagamento non si è aperto. Riprova tra poco.': 'Die Bezahlseite konnte nicht geöffnet werden. Bitte versuche es später erneut.',
  'Prenotazione non trovata.': 'Buchung nicht gefunden.',
  'Il rimborso non è andato a buon fine. Scrivimi su WhatsApp e lo sistemo io.': 'Die Rückerstattung ist fehlgeschlagen. Schreib mir auf WhatsApp, damit ich dir helfen kann.',
};

export function errorePrenotazioneDe(messaggio: string, ore?: number) {
  if (ore && messaggio === `Mancano meno di ${ore} ore alla lezione: non si può più spostare dal sito.`)
    return `Der Unterricht beginnt in weniger als ${ore} Stunden. Du kannst ihn online nicht mehr verschieben.`;
  if (ore && messaggio === `Mancano meno di ${ore} ore alla lezione: il rimborso non è più previsto.`)
    return `Der Unterricht beginnt in weniger als ${ore} Stunden. Eine Rückerstattung ist nicht mehr möglich.`;
  return Object.hasOwn(messaggiDe, messaggio) ? messaggiDe[messaggio] : 'Anfrage fehlgeschlagen. Bitte versuche es später erneut.';
}

const messaggiFr: Record<string, string> = {
  'Le prenotazioni online non sono ancora attive.': 'Les réservations en ligne ne sont pas encore disponibles.',
  'Il calendario non risponde. Riprova tra poco.': 'Le calendrier ne répond pas. Réessaie dans quelques instants.',
  'Scegli la materia.': 'Choisis une matière.',
  'Scrivi nome e cognome.': 'Indique ton prénom et ton nom.',
  'Scrivi un indirizzo email valido.': 'Saisis une adresse e-mail valide.',
  'Scrivi un numero di telefono valido.': 'Saisis un numéro de téléphone valide.',
  'Controlla i dati di fatturazione inseriti.': 'Vérifie tes coordonnées de facturation.',
  'Seleziona il Paese di residenza dell’intestatario.': 'Sélectionne le pays de résidence du destinataire de la facture.',
  'Completa nome, cognome, indirizzo e comune di residenza dell’intestatario.': 'Renseigne le prénom, le nom, l’adresse et la commune de résidence du destinataire de la facture.',
  'Il CAP italiano deve avere cinque cifre.': 'Le code postal italien doit comporter cinq chiffres.',
  'Inserisci la sigla della provincia (due lettere).': 'Saisis le code de la province en deux lettres.',
  'Controlla il codice fiscale dell’intestatario della fattura.': 'Vérifie le code fiscal italien du destinataire de la facture.',
  'Per prenotare servono le condizioni accettate.': 'Accepte les conditions pour réserver.',
  'Questo orario non è più libero. Scegline un altro.': 'Ce créneau n’est plus disponible. Choisis-en un autre.',
  'Ci sono già prenotazioni in attesa di pagamento da questo indirizzo. Completa quelle o riprova tra mezz’ora.': 'Des réservations sont déjà en attente de paiement pour cette adresse. Finalise-les ou réessaie dans une demi-heure.',
  'Il pagamento non si è aperto. Riprova tra poco.': 'La page de paiement n’a pas pu s’ouvrir. Réessaie dans quelques instants.',
  'Prenotazione non trovata.': 'Réservation introuvable.',
  'Il rimborso non è andato a buon fine. Scrivimi su WhatsApp e lo sistemo io.': 'Le remboursement a échoué. Écris-moi sur WhatsApp pour que je puisse régler le problème.',
};

export function errorePrenotazioneFr(messaggio: string, ore?: number) {
  if (ore && messaggio === `Mancano meno di ${ore} ore alla lezione: non si può più spostare dal sito.`)
    return `Le cours commence dans moins de ${ore} heures. Tu ne peux plus le déplacer en ligne.`;
  if (ore && messaggio === `Mancano meno di ${ore} ore alla lezione: il rimborso non è più previsto.`)
    return `Le cours commence dans moins de ${ore} heures. Le remboursement n’est plus possible.`;
  return Object.hasOwn(messaggiFr, messaggio) ? messaggiFr[messaggio] : 'La demande a échoué. Réessaie dans quelques instants.';
}
