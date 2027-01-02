import { testiTest, sezioneTest } from '../src/data/test-lingue.mjs';
import { TOLC, provaTolc, esitoTiec } from '../src/data/tolc.mjs';
import { correggiSezioneTolc } from '../src/data/tolc-i.mjs';

export async function gestisciTolcI(req, env, path, h) {
  const materia = path.split('/')[2];
  const conf = Object.hasOwn(TOLC, materia) ? TOLC[materia] : null;
  const risposta = (d, stato = 200) => h.json(d, stato, { 'cache-control': 'no-store' });
  if (!conf) return risposta({ errore: h.richiestaFr ? 'Examen blanc introuvable.' : h.richiestaDe ? 'Probetest nicht gefunden.' : 'Percorso non trovato.' }, 404);
  if (req.method !== 'POST') return risposta({ errore: h.richiestaFr ? 'Méthode non autorisée.' : h.richiestaDe ? 'Methode nicht erlaubt.' : 'Metodo non consentito.' }, 405);
  const b = (await req.json().catch(() => null)) || {};
  const lingua = ['en', 'es', 'de', 'fr'].includes(b.lingua) ? b.lingua : 'it';
  const tr = testiTest(lingua);
  const io = await h.utenteCollegato(env, req).catch(() => null);
  if (env.VENDITA !== '0' && !io?.materie?.includes(materia)) {
    return risposta({ errore: tr(`La simulazione completa è inclusa nell’accesso ${conf.nome}. Puoi iniziare dai dieci quiz in anteprima.`, `The full test is part of the ${conf.nome} course. Start with ten sample questions.`, `El simulacro completo forma parte del curso ${conf.nome}. Puedes empezar por las diez preguntas de muestra.`, `Der vollständige Probetest ist im Kurs zum ${conf.nome} enthalten. Du kannst mit zehn Beispielfragen beginnen.`, `L’examen blanc complet est inclus dans le cours de préparation au ${conf.nome}. Commence par les dix questions d’essai.`), sblocca: `${lingua === 'it' ? '' : '/' + lingua}/${materia}/sblocca` }, 403);
  }
  const dati = await h.domandeDi(env, materia, lingua);
  if (!dati?.argomenti) return risposta({ errore: tr('Le domande non sono disponibili. Riprova tra poco.', 'Questions are unavailable. Try again shortly.', 'Las preguntas no están disponibles. Vuelve a intentarlo en unos minutos.', 'Die Fragen sind gerade nicht verfügbar. Versuche es gleich noch einmal.', 'Les questions ne sont pas disponibles. Réessaie dans quelques instants.') }, 503);
  if (path === `/api/${materia}/inizia`) {
    let prova;
    try { prova = provaTolc(materia, dati.argomenti, b.inglese !== false).map((s) => ({ ...s, titolo: sezioneTest(s.titolo, lingua) })); }
    catch { return risposta({ errore: tr('La banca quesiti è in aggiornamento. Riprova tra poco.', 'We are updating the questions. Try again shortly.', 'Estamos actualizando las preguntas. Vuelve a intentarlo en unos minutos.', 'Die Fragen werden aktualisiert. Versuche es gleich noch einmal.', 'Les questions sont en cours de mise à jour. Réessaie dans quelques instants.') }, 503); }
    const sezioni = prova.map((s) => ({ slug: s.slug, titolo: s.titolo, minuti: s.minuti, ids: s.domande.map((q) => q.id) }));
    const token = await h.firmaToken(env, { tipo: materia, lingua, e: io?.email || null, t: Date.now(), sezioni });
    return risposta({ token, sezioni: prova.map((s) => ({ ...s, domande: s.domande.map((q) => ({ id: q.id, testo: q.testo, scelte: q.scelte })) })) });
  }
  if (path === `/api/${materia}/correggi`) {
    const tok = typeof b.token === 'string' ? await h.leggiToken(env, b.token) : null;
    if (tok?.tipo !== materia || (tok.lingua ?? 'it') !== lingua || tok.e !== (io?.email || null) || !Array.isArray(tok.sezioni) || Date.now() - tok.t > 6 * 3600000) {
      return risposta({ errore: tr('La sessione non è più valida. Avvia una nuova simulazione.', 'Session expired. Start a new test.', 'La sesión ha caducado. Inicia otro simulacro.', 'Sitzung abgelaufen. Starte einen neuen Test.', 'Ta session a expiré. Lance un nouvel examen blanc.') }, 400);
    }
    if (!Array.isArray(b.risposte) || b.risposte.length !== tok.sezioni.length) return risposta({ errore: tr('Risposte incomplete.', 'Incomplete answers.', 'Respuestas incompletas.', 'Die Antworten sind unvollständig.', 'Les réponses sont incomplètes.') }, 400);
    const sezioni = [];
    for (let i = 0; i < tok.sezioni.length; i++) {
      const s = tok.sezioni[i];
      const domande = s.ids.map((id) => dati.argomenti[id.split('/')[0]]?.find((q) => q.id === id));
      const rs = b.risposte[i];
      if (domande.some((q) => !q) || !Array.isArray(rs) || rs.length !== domande.length || rs.some((r, j) => r !== null && (!Number.isInteger(r) || r < 0 || r >= domande[j].scelte.length))) {
        return risposta({ errore: tr('Formato delle risposte non valido.', 'Invalid answer format.', 'Formato de respuesta no válido.', 'Ungültiges Antwortformat.', 'Format des réponses non valide.') }, 400);
      }
      sezioni.push({ slug: s.slug, titolo: s.titolo, ...correggiSezioneTolc(domande, rs, s.slug === 'inglese'), esiti: domande.map((q) => ({ id: q.id, corretta: q.corretta, spiegazione: q.spiegazione })) });
    }
    // TIEC: nessun punteggio ufficiale per risposta; conta il numero di risposte esatte per area.
    if (conf.tempoUnico) return risposta({ sezioni, tiec: esitoTiec(sezioni.map(({ slug, titolo, corrette, errate, omesse, massimo }) => ({ slug, titolo, corrette, errate, omesse, massimo }))) });
    return risposta({ sezioni, punti: sezioni.filter((s) => s.slug !== 'inglese').reduce((n, s) => n + s.punti, 0), massimo: conf.quesiti, inglese: sezioni.find((s) => s.slug === 'inglese')?.punti ?? null });
  }
  return risposta({ errore: lingua === 'fr' ? 'Examen blanc introuvable.' : lingua === 'de' ? 'Probetest nicht gefunden.' : 'Percorso non trovato.' }, 404);
}
