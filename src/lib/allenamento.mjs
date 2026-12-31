import { BOCCONI } from '../data/bocconi.mjs';
import { MATERIE_ES_COMPLETE } from '../data/materiali-es.mjs';

// Nomi comuni a indice, pagine, ricerca e anteprime dei link.
// Il gruppo italiano e quello tradotto identificano lo stesso percorso scolastico.
export function nomiAllenamento(materia, lingua = 'it') {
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
