import { getCollection } from 'astro:content';
import { MATERIE_ES_COMPLETE } from '../data/materiali-es.mjs';
import { RIPASSO, RIPASSO_OGGI } from '../data/livelli';
import { link, materieL } from '../i18n';
import { nomiAllenamento } from './allenamento.mjs';
import { paginaLocalizzata, type LinguaCatalogo } from './lingue-sito';

export async function indiceRicercaCatalogo(lingua: LinguaCatalogo) {
  const voci = materieL(lingua).filter((m) => paginaLocalizzata(lingua, `/${m.slug}`)).flatMap((m) => [
    { t: m.titolo, s: m.descrizione, h: link(lingua, `/${m.slug}`), c: 'corsi', m: m.gruppo, p: '' },
    ...m.argomenti.map((a) => ({ t: a.titolo, s: '', h: link(lingua, `/${m.slug}#${a.slug}`), c: 'argomenti', m: m.titolo, p: '' })),
  ]);
  if (lingua === 'es') {
    const [teoria, svolti, esercizi] = await Promise.all([getCollection('teoria_es'), getCollection('svolti_es'), getCollection('dafare_es')]);
    for (const corso of materieL('es').filter((m) => m.attiva && MATERIE_ES_COMPLETE.includes(m.slug))) {
      const m = corso.titolo;
      const base = '/' + corso.slug;
      const aggiungi = (t: string, s: string, path: string, p = '', c = 'esercizi') => {
        voci.push({ t, s, h: link('es', path), c, m, p });
      };
      for (const a of corso.argomenti) {
        const id = corso.slug + '/' + a.slug;
        const url = '/' + id + '/teoria';
        const body = teoria.find((x) => x.id === id)?.body ?? '';
        const tipi = { definizione: 'Definición', teorema: 'Teorema', proposizione: 'Proposición' };
        for (const y of body.matchAll(/:{3,4}(definizione|teorema|proposizione)\{#([\w-]+)\s+titolo="([^"]+)"/g)) {
          aggiungi(y[3], tipi[y[1] as keyof typeof tipi] + ' · ' + a.titolo, url + '#' + y[2], '', 'argomenti');
        }
        for (const y of body.matchAll(/^##\s+(.+)$/gm)) aggiungi(y[1].trim(), 'Teoría · ' + a.titolo, url, '', 'argomenti');
        for (const [lista, sezione, tipo, parole] of [
          [svolti, 'esercizi-svolti', 'Ficha', 'ejercicios resueltos'], [esercizi, 'esercizi', 'Ejercicio', 'ejercicios para practicar solución'],
        ] as const) {
          for (const v of lista.filter((x) => x.id.startsWith(id + '/'))) {
            const n = v.id.split('/')[2];
            aggiungi(`${tipo} ${n} · ${v.data.titolo}`, a.titolo, `/${id}/${sezione}/${n}`, [...(v.data.parole ?? []), parole].join(' '));
          }
        }
        aggiungi('Preguntas cronometradas · ' + a.titolo, m, '/' + id + '/domande', 'preguntas de opción múltiple');
      }
      if (paginaLocalizzata('es', '/studio-guidato' + base)) aggiungi('Estudio guiado · ' + m, m, '/studio-guidato' + base);
      if (paginaLocalizzata('es', '/formulari' + base)) aggiungi('Formulario de ' + m, m, '/formulari' + base, 'fórmulas pdf', 'argomenti');
      aggiungi('Teoremas y definiciones · ' + m, m, base + '/teoremi', '', 'argomenti');
      const nomi = nomiAllenamento(corso, 'es');
      aggiungi(nomi.simulazione + ' · ' + m, m, base + '/simulazione', 'simulacro de examen');
      aggiungi(nomi.ripasso + ' · ' + m, m, base + '/' + RIPASSO + '/domande', 'práctica de examen');
      aggiungi('Repaso de hoy · ' + m, m, base + '/' + RIPASSO_OGGI + '/domande');
    }
  }
  return Response.json(voci);
}
