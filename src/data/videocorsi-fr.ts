import { NOMI_VIDEO_FR } from './offerte-fr.mjs';
import type { Videocorso } from './videocorsi';

export function videocorsoFr(v: Videocorso): Videocorso {
  const breve = NOMI_VIDEO_FR[v.slug] || v.breve;
  const sommario = v.slug === 'analisi-1-e-2'
    ? 'Analyse des fonctions d’une ou plusieurs variables, des bases aux notions avancées du programme universitaire.'
    : `Prépare tes épreuves écrites et orales de ${breve} grâce au cours et aux exercices corrigés pas à pas.`;
  return { ...v, breve, titolo: 'Cours vidéo · ' + breve, sommario };
}
