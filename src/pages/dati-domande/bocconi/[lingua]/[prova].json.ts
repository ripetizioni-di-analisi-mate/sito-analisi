import type { APIRoute } from 'astro';
import { createHash } from 'node:crypto';
import { BOCCONI, PROVE_BOCCONI } from '../../../../data/bocconi.mjs';
import { MATERIE } from '../../../../data/materie';
import bancaDe from '../../../../data/bocconi-prove-de.json';
import banca from '../../../../data/bocconi-prove.json';
import { processoreMarkdown, percorsoFinto } from '../../../../lib/resa';

export function getStaticPaths() {
  if (!MATERIE.some((m) => m.slug === BOCCONI.slug && m.attiva)) return [];
  return (['it', 'en', 'es', 'de'] as const).flatMap((lingua) => PROVE_BOCCONI.map((prova) => ({ params: { lingua, prova } })));
}

export const GET: APIRoute = async ({ params }) => {
  const lingua = params.lingua === 'de' || params.lingua === 'en' || params.lingua === 'es' ? params.lingua : 'it';
  const prova = params.prova as keyof typeof banca;
  const originali = banca[prova];
  const processore = await processoreMarkdown();
  const domande = await Promise.all(originali.map(async (q, i) => {
    const de = bancaDe[prova][i];
    if (lingua === 'de' && (de?.id !== q.id || de.options.length !== q.options.it.length)) throw new Error(`Prova Bocconi DE non allineata: ${q.id}`);
    const fileURL = new URL(percorsoFinto(lingua, 'domande', `${BOCCONI.slug}/${q.capitolo}/${q.id}`));
    const render = (testo: string) => processore.render(testo, { fileURL }).then(({ code }) => code.trim());
    return {
      id: q.id,
      area: q.area,
      capitolo: q.capitolo,
      ancora: q.topic,
      testo: await render(lingua === 'de' ? de.prompt : q.prompt[lingua]),
      scelte: await Promise.all((lingua === 'de' ? de.options : q.options[lingua]).map(render)),
      corretta: q.correct,
      spiegazione: await render(lingua === 'de' ? de.explanation : q.explanation[lingua]),
    };
  }));
  // L’aggiunta dello spagnolo non deve invalidare le prove già avviate in italiano e inglese.
  const chiaveVersione = lingua === 'de' ? JSON.stringify([originali.map(q => [q.id, q.correct]), bancaDe[prova]]) : JSON.stringify(originali, (chiave, valore) =>
    lingua !== 'es' && chiave === 'es' ? undefined : valore);
  const versione = createHash('sha256').update(chiaveVersione).digest('hex').slice(0, 16);
  return Response.json({ versione, domande });
};
