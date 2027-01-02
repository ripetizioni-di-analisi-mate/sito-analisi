import { AREE_BOCCONI, BOCCONI, PROVE_BOCCONI } from '../src/data/bocconi.mjs';

export function accessoBocconi(env, utente) {
  return env.VENDITA === '0' || Boolean(utente?.materie?.includes(BOCCONI.slug));
}

export function correggiBocconi(domande, risposte, simulazione) {
  const aree = Object.fromEntries(Object.keys(AREE_BOCCONI).map((area) => [
    area, { corrette: 0, errate: 0, omesse: 0, massimo: 0, centesimi: 0 },
  ]));
  const esiti = domande.map((q, i) => {
    const area = aree[q.area];
    const scelta = risposte[i];
    area.massimo++;
    if (scelta === null) {
      area.omesse++;
    } else if (scelta === q.corretta) {
      area.corrette++;
      area.centesimi += 100;
    } else {
      area.errate++;
      if (simulazione) area.centesimi -= q.area === 'critico' && q.scelte.length === 3 ? 33 : 20;
    }
    return { corretta: q.corretta, spiegazione: q.spiegazione };
  });
  return {
    massimo: domande.length,
    punti: Object.values(aree).reduce((somma, area) => somma + area.centesimi, 0) / 100,
    sezioni: Object.entries(aree).map(([area, { centesimi, ...dati }]) => ({ area, ...dati, punti: centesimi / 100 })),
    esiti,
  };
}

export async function gestisciBocconi(req, env, path, h) {
  const risposta = (dati, stato = 200) => h.json(dati, stato, { 'cache-control': 'no-store' });
  if (req.method !== 'POST') return risposta({ errore: h.richiestaFr ? 'Méthode non autorisée.' : h.richiestaDe ? 'Methode nicht erlaubt.' : 'Method not allowed' }, 405);
  const b = await req.json().catch(() => null);
  const lingua = b?.lingua === 'fr' || b?.lingua === 'de' || b?.lingua === 'en' || b?.lingua === 'es' ? b.lingua : 'it';
  const messaggio = (it, en, es, de, fr) => lingua === 'fr' ? fr : lingua === 'de' ? de : lingua === 'es' ? es : lingua === 'en' ? en : it;
  const simulazione = b?.prova !== 'diagnostico';
  if (!PROVE_BOCCONI.includes(b?.prova) || !['/api/bocconi/inizia', '/api/bocconi/correggi'].includes(path)) {
    return risposta({ errore: messaggio('Prova non disponibile.', 'Test unavailable.', 'Prueba no disponible.', 'Test nicht verfügbar.', 'Test indisponible.') }, 404);
  }
  const io = simulazione ? await h.utenteCollegato(env, req).catch(() => null) : null;
  if (simulazione && !accessoBocconi(env, io)) {
    return risposta({
      errore: messaggio('Le simulazioni complete sono incluse nel corso Test Bocconi.', 'The full mock tests are included in the Bocconi Test course.', 'El curso Test Bocconi incluye los simulacros completos.', 'Die vollständigen Probetests sind im Kurs zum Bocconi-Test enthalten.', 'Les examens blancs complets sont inclus dans le cours de préparation au test Bocconi.'),
      sblocca: `${lingua === 'it' ? '' : '/' + lingua}/${BOCCONI.slug}/sblocca`,
    }, 403);
  }
  const identita = io?.email ?? null;
  const inizia = path.endsWith('/inizia');
  const token = !inizia && typeof b.token === 'string' ? await h.leggiToken(env, b.token) : null;
  if (!inizia && (token?.tipo !== BOCCONI.slug || token.prova !== b.prova ||
      token.lingua !== lingua || token.e !== identita || Date.now() - token.t > 24 * 3600000)) {
    return risposta({ errore: messaggio('La sessione è scaduta. Avvia una nuova prova.', 'This session has expired. Start a new test.', 'La sesión ha caducado. Inicia una nueva prueba.', 'Diese Sitzung ist abgelaufen. Starte einen neuen Test.', 'Ta session a expiré. Lance un nouveau test.') }, 400);
  }
  const dati = await env.ASSETS.fetch(new Request(`https://interno/dati-domande/bocconi/${lingua}/${b.prova}.json`))
    .then((r) => r.ok ? r.json() : null).catch(() => null);
  const domande = dati?.domande;
  if (!Array.isArray(domande) || domande.length !== (simulazione ? BOCCONI.quesiti : BOCCONI.diagnostico)) {
    return risposta({ errore: messaggio('I quesiti non sono disponibili. Riprova tra poco.', 'The questions are unavailable. Please try again in a moment.', 'Las preguntas no están disponibles. Vuelve a intentarlo en unos instantes.', 'Die Fragen sind derzeit nicht verfügbar. Versuche es gleich noch einmal.', 'Les questions ne sont pas disponibles. Réessaie dans quelques instants.') }, 503);
  }
  if (inizia) {
    const adesso = Date.now();
    return risposta({
      token: await h.firmaToken(env, { tipo: BOCCONI.slug, prova: b.prova, lingua, e: identita, t: adesso, versione: dati.versione }),
      scadenza: simulazione ? adesso + BOCCONI.minuti * 60000 : null,
      domande: domande.map(({ corretta, spiegazione, ...domanda }) => domanda),
    });
  }
  if (token.versione !== dati.versione) {
    return risposta({ errore: messaggio('La prova è stata aggiornata. Avviala di nuovo.', 'This test has been updated. Please start it again.', 'La prueba se ha actualizado. Vuelve a iniciarla.', 'Dieser Test wurde aktualisiert. Bitte starte ihn neu.', 'Le test a été mis à jour. Relance-le.') }, 409);
  }
  const { risposte } = b;
  if (!Array.isArray(risposte) || risposte.length !== domande.length ||
      risposte.some((r, i) => r !== null && (!Number.isInteger(r) || r < 0 || r >= domande[i].scelte.length))) {
    return risposta({ errore: messaggio('Formato delle risposte non valido.', 'Invalid answer format.', 'El formato de las respuestas no es válido.', 'Ungültiges Antwortformat.', 'Format des réponses non valide.') }, 400);
  }
  return risposta(correggiBocconi(domande, risposte, simulazione));
}
