// Testi della richiesta di recensione (worker/recensioni.mjs, src/scripts/recensione/). Parla Carmine, in prima persona.
export const TESTI_RECENSIONE = {
  it: {
    regione: 'Recensione', titolo: 'Come ti trovi sul sito?', sotto: 'Mi aiuta a capire che cosa migliorare.', chiudi: 'Chiudi',
    stella: (n) => (n === 1 ? '1 stella' : n + ' stelle'), voti: ['', 'Per niente bene', 'Poco bene', 'Abbastanza bene', 'Bene', 'Molto bene'],
    commento: 'Commento', facoltativo: '(facoltativo)', esempio: 'Che cosa ti aiuta, che cosa manca…', solo: 'Scrivi solo un commento',
    invia: 'Invia', non: 'Non ora', grazie: 'Grazie.', arrivata: 'La tua recensione mi è arrivata e la leggerò.', torna: 'Torna a studiare',
    errore: 'La recensione non è partita. Il testo è ancora qui: riprova fra poco.', limite: 'Per oggi hai già inviato tre recensioni.',
  },
  en: {
    regione: 'Review', titolo: 'How are you finding the site?', sotto: 'It helps me understand what to improve.', chiudi: 'Close',
    stella: (n) => (n === 1 ? '1 star' : n + ' stars'), voti: ['', 'Not at all good', 'Not very good', 'Fairly good', 'Good', 'Very good'],
    commento: 'Comment', facoltativo: '(optional)', esempio: 'What helps you, what is missing…', solo: 'Write a comment only',
    invia: 'Send', non: 'Not now', grazie: 'Thank you.', arrivata: 'I have received your review and I will read it.', torna: 'Back to studying',
    errore: 'The review was not sent. Your text is still here: please try again shortly.', limite: 'You have already sent three reviews today.',
  },
  de: {
    regione: 'Bewertung', titolo: 'Wie gefällt dir die Website?', sotto: 'Deine Rückmeldung hilft mir, die Website zu verbessern.', chiudi: 'Schließen',
    stella: (n) => (n === 1 ? '1 Stern' : n + ' Sterne'), voti: ['', 'Sehr schlecht', 'Schlecht', 'In Ordnung', 'Gut', 'Sehr gut'],
    commento: 'Kommentar', facoltativo: '(optional)', esempio: 'Was hilft dir beim Lernen? Was fehlt dir?', solo: 'Nur einen Kommentar schreiben',
    invia: 'Absenden', non: 'Jetzt nicht', grazie: 'Vielen Dank!', arrivata: 'Deine Bewertung ist angekommen. Ich werde sie lesen.', torna: 'Weiterlernen',
    errore: 'Deine Bewertung konnte nicht gesendet werden. Dein Text ist noch da. Versuche es gleich noch einmal.', limite: 'Du hast heute schon drei Bewertungen abgegeben.',
  },
  fr: {
    regione: "Donner ton avis", titolo: "Que penses-tu du site ?", sotto: "Ton avis m’aide à savoir ce que je peux améliorer.", chiudi: "Fermer",
    stella: (n) => (n === 1 ? "1 étoile" : n + " étoiles"), voti: ['', "Pas du tout satisfaisant", "Peu satisfaisant", "Assez bien", "Bien", "Très bien"],
    commento: "Commentaire", facoltativo: '(facultatif)', esempio: "Ce qui t’aide, ce qui te manque…", solo: "Écrire seulement un commentaire",
    invia: "Envoyer", non: "Pas maintenant", grazie: "Merci !", arrivata: "J’ai bien reçu ton avis et je le lirai.", torna: "Reprendre mes révisions",
    errore: "Ton avis n’a pas été envoyé. Ton texte est toujours là. Réessaie dans un instant.", limite: "Tu as déjà envoyé trois avis aujourd’hui.",
  },
  es: {
    regione: 'Opinión', titolo: '¿Qué te parece el sitio?', sotto: 'Me ayuda a entender qué mejorar.', chiudi: 'Cerrar',
    stella: (n) => (n === 1 ? '1 estrella' : n + ' estrellas'), voti: ['', 'Nada bien', 'Poco bien', 'Bastante bien', 'Bien', 'Muy bien'],
    commento: 'Comentario', facoltativo: '(opcional)', esempio: 'Qué te ayuda, qué falta…', solo: 'Escribir solo un comentario',
    invia: 'Enviar', non: 'Ahora no', grazie: 'Gracias.', arrivata: 'He recibido tu opinión y la leeré.', torna: 'Volver a estudiar',
    errore: 'La opinión no se ha enviado. El texto sigue aquí: inténtalo de nuevo en un momento.', limite: 'Hoy ya has enviado tres opiniones.',
  },
};
