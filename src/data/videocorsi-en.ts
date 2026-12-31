import { NOMI_VIDEO_EN } from './offerte-en.mjs';
import type { Videocorso } from './videocorsi';

export function videocorsoEn(v: Videocorso): Videocorso {
  const breve = NOMI_VIDEO_EN[v.slug] || v.breve;
  const sommario = v.slug === 'analisi-1-e-2'
    ? 'A complete course in single and multivariable calculus, from the fundamentals to advanced university topics.'
    : `Prepare for written and oral exams with ${breve} lessons, theory and step-by-step worked examples.`;
  return { ...v, breve, titolo: breve + ' video course', sommario };
}
