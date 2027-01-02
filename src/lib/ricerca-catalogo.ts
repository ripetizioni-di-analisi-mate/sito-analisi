import { numeriMostrati } from './livelli-esercizi';
import { getCollection } from 'astro:content';
import { VIDEOCORSI } from '../data/videocorsi';
import { videocorsoFr } from '../data/videocorsi-fr';
import { ALIAS_DE, ALIAS_FR } from '../data/alias-teoremi';
import { MATERIE_ES_COMPLETE } from '../data/materiali-es.mjs';
import { RIPASSO, RIPASSO_OGGI } from '../data/livelli';
import { link, materieL } from '../i18n';
import { nomiAllenamento } from './allenamento.mjs';
import { paginaLocalizzata, type LinguaCatalogo } from './lingue-sito';

export async function indiceRicercaCatalogo(lingua: LinguaCatalogo) {
  const voci = materieL(lingua).filter((m) => paginaLocalizzata(lingua, `/${m.slug}`)).flatMap((m) => [
    { t: m.titolo, s: m.descrizione, h: link(lingua, `/${m.slug}`), c: 'corsi', m: m.gruppo, p: '' },
    ...m.argomenti.map((a) => ({ t: a.titolo, s: '', h: link(lingua, lingua === 'fr' ? `/${m.slug}/${a.slug}/teoria` : lingua === 'de' ? `/${m.slug}/${a.slug}/teoria` : `/${m.slug}#${a.slug}`), c: 'argomenti', m: m.titolo, p: '' })),
  ]);
  if (lingua === 'es' || lingua === 'de' || lingua === 'fr') {
    const de = lingua === 'de', fr = lingua === 'fr';
    if (fr) {
      for (const [t, path, p] of [
        ['Cours particuliers', '/prenota', 'réserver un cours leçon individuelle'],
        ['Cours en groupe', '/corsi-di-gruppo', 'inscription petit groupe en direct'],
        ['Concours', '/concorsi', 'logique mathématiques préparation'],
        ['Concours blanc', '/concorsi/simulazione', 'entraînement chronométré concours'],
        ['Questions chronométrées', '/domande-a-tempo', 'quiz QCM exercices'],
        ['Coffrets et réductions', '/pacchetti', 'tarifs matières'],
        ['Mon compte', '/account', 'progression hexagone compétences révisions'],
      ]) voci.push({ t, s: '', m: 'Cours et outils', h: link(lingua, path), p, c: 'corsi' });
      voci.push({ t: 'Cours vidéo', s: 'Tous les cours vidéo', m: 'Cours vidéo', h: '/fr/videocorsi', p: 'vidéos enregistrées en italien', c: 'videocorsi' });
      for (const v of VIDEOCORSI.map(videocorsoFr)) {
        voci.push({ t: v.titolo, s: `${v.lezioni} leçons enregistrées en italien`, m: 'Cours vidéo', h: `/fr/videocorsi/${v.slug}`, p: v.sommario, c: 'videocorsi' });
      }
    }
    const [teoria, svolti, esercizi] = await Promise.all([
      getCollection(fr ? "teoria_fr" : de ? 'teoria_de' : 'teoria_es'), getCollection(fr ? "svolti_fr" : de ? 'svolti_de' : 'svolti_es'), getCollection(fr ? "dafare_fr" : de ? 'dafare_de' : 'dafare_es'),
    ]);
    const argomentiQuiz = fr ? new Set((await getCollection('domande_fr')).map((v) => v.id.split('/').slice(0, 2).join('/'))) : de ? new Set((await getCollection('domande_de')).map((v) => v.id.split('/').slice(0, 2).join('/'))) : null;
    const alias = new Map<string, string>();
    if (de || fr) {
      for (const { id, body } of await getCollection('teoria')) {
        for (const y of (body ?? '').matchAll(/:{3,4}(?:teorema|proposizione)\{#([\w-]+)[^}]*?titolo="([^"]+)"/g)) {
          const nomi = (fr ? ALIAS_FR : ALIAS_DE)[y[2].trim().toLowerCase()];
          if (nomi) alias.set(id + '#' + y[1], nomi.join(' '));
        }
      }
      for (const [t, path, p] of fr ? [
        ['Théorèmes et démonstrations', '/teoremi', 'index théorèmes'], ['Définitions', '/definizioni', 'glossaire notions'],
        ['Plan de révision pour l’examen', '/guida-esame', 'orientation programme de travail'], ['Comparer un sujet d’examen', '/compatibilita', 'examens programme chapitres'],
        ['Formulaires', '/formulari', 'formules PDF'], ['Défis en duel', '/duelli', 'quiz à deux'], ['Ligue', '/lega', 'classement'], ['Niveaux et points', '/livelli-e-punti', 'expérience XP'],
      ] : [
        ['Sätze und Beweise', '/teoremi', 'Theorem Register'], ['Definitionen', '/definizioni', 'Glossar Begriffe'],
        ['Studienplan für die Prüfung', '/guida-esame', 'Orientierung Lernplan'], ['Prüfungsinhalte vergleichen', '/compatibilita', 'Klausur Lehrplan Themen'],
        ['Formelsammlungen', '/formulari', 'Formeln PDF'],
      ]) voci.push({ t, s: '', m: fr ? 'Outils de révision' : 'Lernhilfen', h: link(lingua, path), p, c: 'corsi' });
    }
    for (const corso of materieL(lingua).filter((m) => m.attiva && (de || fr || MATERIE_ES_COMPLETE.includes(m.slug)))) {
      const m = corso.titolo;
      const base = '/' + corso.slug;
      const aggiungi = (t: string, s: string, path: string, p = '', c = 'esercizi') => {
        voci.push({ t, s, h: link(lingua, path), c, m, p });
      };
      for (const a of corso.argomenti) {
        const id = corso.slug + '/' + a.slug;
        const url = '/' + id + '/teoria';
        const body = teoria.find((x) => x.id === id)?.body ?? '';
        const tipi = fr ? { definizione: 'Définition', teorema: 'Théorème', proposizione: 'Proposition' } : de ? { definizione: 'Definition', teorema: 'Satz', proposizione: 'Aussage' } : { definizione: 'Definición', teorema: 'Teorema', proposizione: 'Proposición' };
        for (const y of body.matchAll(/:{3,4}(definizione|teorema|proposizione)\{#([\w-]+)\s+titolo="([^"]+)"/g)) {
          aggiungi(y[3], tipi[y[1] as keyof typeof tipi] + ' · ' + a.titolo, fr ? url + '/' + y[2] : de ? url + '/' + y[2] : url + '#' + y[2], alias.get(id + '#' + y[2]) ?? '', 'argomenti');
        }
        for (const y of body.matchAll(/^##\s+(.+)$/gm)) aggiungi(y[1].replace(/<span id="[^"]+"(?: hidden)?><\/span>/g, '').trim(), (fr ? 'Théorie · ' : de ? 'Theorie · ' : 'Teoría · ') + a.titolo, url, '', 'argomenti');
        for (const [lista, sezione, tipo, parole] of [
          [svolti, 'esercizi-svolti', fr ? 'Fiche' : de ? 'Aufgabenblatt' : 'Ficha', fr ? 'exercices corrigés solutions détaillées' : de ? 'gelöste Aufgaben Rechenweg' : 'ejercicios resueltos'], [esercizi, 'esercizi', fr ? 'Exercice' : de ? 'Aufgabe' : 'Ejercicio', fr ? 'exercices à faire solution' : de ? 'Übungsaufgaben Lösung' : 'ejercicios para practicar solución'],
        ] as const) {
          const nelCapitolo = lista.filter((x) => x.id.startsWith(id + '/'));
          const mostrati = sezione === 'esercizi' ? numeriMostrati(corso.slug, a.slug, nelCapitolo.map((x) => x.id.split('/')[2])) : null;
          for (const v of nelCapitolo) {
            const n = v.id.split('/')[2];
            aggiungi(`${tipo} ${mostrati?.[n] ?? n} · ${v.data.titolo}`, a.titolo, mostrati ? `/${id}/esercizi#esercizio-${n}` : `/${id}/${sezione}/${n}`, [...(v.data.parole ?? []), parole].join(' '));
          }
        }
        if (!argomentiQuiz || argomentiQuiz.has(id)) aggiungi((fr ? 'Quiz chronométré · ' : de ? 'Quiz auf Zeit · ' : 'Preguntas cronometradas · ') + a.titolo, m, '/' + id + '/domande', fr ? 'questions à choix multiple QCM' : de ? 'Multiple-Choice-Fragen' : 'preguntas de opción múltiple');
      }
      if (paginaLocalizzata(lingua, '/studio-guidato' + base)) aggiungi((fr ? 'Étude guidée · ' : de ? 'Geführtes Lernen · ' : 'Estudio guiado · ') + m, m, '/studio-guidato' + base);
      if (paginaLocalizzata(lingua, '/formulari' + base)) aggiungi((fr ? 'Formulaire · ' : de ? 'Formelsammlung für ' : 'Formulario de ') + m, m, '/formulari' + base, fr ? 'formules PDF' : de ? 'Formeln PDF' : 'fórmulas pdf', 'argomenti');
      aggiungi((fr ? 'Théorèmes et définitions · ' : de ? 'Sätze und Definitionen · ' : 'Teoremas y definiciones · ') + m, m, base + '/teoremi', '', 'argomenti');
      const nomi = nomiAllenamento(corso, lingua);
      aggiungi(nomi.simulazione + ' · ' + m, m, base + '/simulazione', fr ? 'Examen blanc' : de ? 'Prüfungssimulation' : 'simulacro de examen');
      aggiungi(nomi.ripasso + ' · ' + m, m, base + '/' + RIPASSO + '/domande', fr ? 'Révisions pour l’examen' : de ? 'Prüfungstraining' : 'práctica de examen');
      aggiungi((fr ? 'Révisions du jour · ' : de ? 'Heutige Wiederholung · ' : 'Repaso de hoy · ') + m, m, base + '/' + RIPASSO_OGGI + '/domande');
    }
  }
  return Response.json(voci);
}
