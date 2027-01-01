import { NOMI_VIDEO_DE } from './offerte-de.mjs';
import type { Videocorso } from './videocorsi';

export function videocorsoDe(v: Videocorso): Videocorso {
  const breve = NOMI_VIDEO_DE[v.slug] || v.breve;
  const sommario = v.slug === 'analisi-1-e-2'
    ? 'Analysis einer und mehrerer Variablen von den Grundlagen bis zu weiterführenden Themen im Studium.'
    : `Bereite dich im Fach ${breve} mit Theorie und Schritt für Schritt gelösten Aufgaben auf schriftliche und mündliche Prüfungen vor.`;
  return { ...v, breve, titolo: 'Videokurs ' + breve, sommario };
}
