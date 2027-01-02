import { BOCCONI } from '../data/bocconi.mjs';
import { MATERIE_ES_COMPLETE } from '../data/materiali-es.mjs';

// Nomi comuni a indice, pagine, ricerca e anteprime dei link.
// Il gruppo italiano e quello tradotto identificano lo stesso percorso scolastico.
export function nomiAllenamento(materia, lingua = 'it') {
  if (lingua === 'fr') {
    const slug = materia?.slug;
    if (slug === BOCCONI.slug) return { ripasso: 'Entraînement au test Bocconi', simulazione: 'Tests blancs complets', diagnostico: 'Test de niveau gratuit' };
    if (['tolc-i', 'tolc-e', 'tolc-s', 'tiec'].includes(slug)) {
      const nom = slug.toUpperCase();
      return { ripasso: `Entraînement au ${nom}`, simulazione: `${nom} blanc` };
    }
    if (slug?.endsWith('-semestre-filtro')) return { ripasso: 'Exercices et révisions', simulazione: 'Exercices chronométrés' };
    if (/^(fisica|matematica)-superiori-/.test(slug) || materia?.gruppo === 'Superiori') return { ripasso: 'Préparer un contrôle', simulazione: 'Contrôle blanc' };
    if (slug?.endsWith('-concorsi')) return { ripasso: 'Préparation au concours', simulazione: 'Concours blanc' };
    return { ripasso: 'Révisions pour l’examen', simulazione: 'Examen blanc' };
  }
  if (lingua === 'de') {
    if (materia?.slug === BOCCONI.slug) return { ripasso: 'Übungen zum Bocconi-Test', simulazione: 'Vollständige Probetests', diagnostico: 'Kostenloser Einstufungstest' };
    if (['tolc-i', 'tolc-e', 'tolc-s', 'tiec'].includes(materia?.slug)) {
      const nome = materia.slug.toUpperCase();
      return { ripasso: `Übungen zum ${nome}`, simulazione: `Probetest für den ${nome}` };
    }
    if (materia?.slug?.endsWith('-semestre-filtro')) return { ripasso: 'Üben und wiederholen', simulazione: 'Übungen auf Zeit' };
    if (/^(fisica|matematica)-superiori-/.test(materia?.slug) || materia?.gruppo === 'Superiori') return { ripasso: 'Übungen für Klassenarbeiten', simulazione: 'Probeklassenarbeit' };
    if (materia?.slug?.endsWith('-concorsi')) return { ripasso: 'Prüfungsvorbereitung', simulazione: 'Probetest für Auswahlverfahren' };
    return { ripasso: 'Prüfungsvorbereitung', simulazione: 'Probeprüfung' };
  }
  const en = lingua === 'en';
  if (lingua === 'es' && MATERIE_ES_COMPLETE.includes(materia?.slug)) {
    if (materia.slug === BOCCONI.slug) return { ripasso: 'Práctica del Test Bocconi', simulazione: 'Simulacros completos', diagnostico: 'Diagnóstico gratuito' };
    if (['tolc-i', 'tolc-e', 'tolc-s'].includes(materia.slug)) return { ripasso: `Práctica del ${materia.slug.toUpperCase()}`, simulazione: 'Simulacro por secciones' };
    if (materia.slug === 'tiec') return { ripasso: 'Práctica del TIEC', simulazione: 'Simulacro de práctica del TIEC' };
    if (materia.slug.endsWith('-semestre-filtro')) return { ripasso: 'Repaso de todas las unidades', simulazione: 'Práctica con ejercicios' };
    return { ripasso: 'Práctica de examen', simulazione: 'Simulacro de examen' };
  }
  if (materia?.slug === BOCCONI.slug) {
    return en
      ? { ripasso: 'Bocconi practice', simulazione: 'Full mock tests', diagnostico: 'Free diagnostic' }
      : { ripasso: 'Allenamento Bocconi', simulazione: 'Simulazioni complete', diagnostico: 'Diagnostico gratuito' };
  }
  if (['tolc-i', 'tolc-s', 'tolc-e', 'tiec'].includes(materia?.slug)) { const nome = materia.slug.toUpperCase(); return { ripasso: en ? `${nome} practice` : `Allenamento ${nome}`, simulazione: en ? `${nome} simulation` : `Simulazione ${nome}` }; }
  if (materia?.gruppo === 'Superiori' || materia?.gruppo === 'High school') {
    return {
      ripasso: en ? 'Class test simulations' : 'Simulazioni di verifiche',
      simulazione: en ? 'Class test simulation' : 'Simulazione di verifica',
    };
  }
  if (materia?.slug?.endsWith('-semestre-filtro')) {
    return {
      ripasso: en ? 'Practice and review' : 'Allenamento e ripasso',
      simulazione: en ? 'Exercise practice' : 'Allenamento con esercizi',
    };
  }
  return {
    ripasso: en ? 'Exam practice' : "Prove d'esame",
    simulazione: en ? 'Exam simulation' : materia?.gruppo === 'Concorsi' ? 'Simulazione della prova' : "Simulazione d'esame",
  };
}
