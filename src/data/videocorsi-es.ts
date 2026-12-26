import { NOMI_VIDEO_ES } from './offerte-es.mjs';
import type { Videocorso } from './videocorsi';

export function videocorsoEs(v: Videocorso): Videocorso {
  const breve = NOMI_VIDEO_ES[v.slug] || v.breve;
  const sommario = v.slug === 'analisi-1-e-2'
    ? 'El programa completo de Análisis 1 y 2, desde los fundamentos hasta los temas más avanzados del curso universitario.'
    : `Clases de ${breve} con teoría y ejercicios resueltos paso a paso para preparar las pruebas escritas y orales.`;
  return { ...v, breve, titolo: 'Curso en vídeo de ' + breve, sommario };
}
