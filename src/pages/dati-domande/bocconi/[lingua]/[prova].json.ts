import type { APIRoute } from 'astro';
import { createHash } from 'node:crypto';
import { BOCCONI, PROVE_BOCCONI } from '../../../../data/bocconi.mjs';
import { MATERIE } from '../../../../data/materie';
import bancaDe from '../../../../data/bocconi-prove-de.json';
import bancaFr from '../../../../data/bocconi-prove-fr.json';
import banca from '../../../../data/bocconi-prove.json';
import { processoreMarkdown, percorsoFinto } from '../../../../lib/resa';

export function getStaticPaths() {
  if (!MATERIE.some((m) => m.slug === BOCCONI.slug && m.attiva)) return [];
  return (['it', 'en', 'es', 'de', 'fr'] as const).flatMap((lingua) => PROVE_BOCCONI.map((prova) => ({ params: { lingua, prova } })));
}

export const GET: APIRoute = async ({ params }) => {
  const lingua = params.lingua === 'fr' || params.lingua === 'de' || params.lingua === 'en' || params.lingua === 'es' ? params.lingua : 'it';
  const prova = params.prova as keyof typeof banca;
  const originali = banca[prova];
  const tradotte = lingua === 'fr' ? bancaFr[prova] : lingua === 'de' ? bancaDe[prova] : undefined;
  const processore = await processoreMarkdown();
  const domande = await Promise.all(originali.map(async (q, i) => {
    const traduzione = tradotte?.[i];
    if (tradotte && (traduzione?.id !== q.id || traduzione.options.length !== q.options.it.length)) throw new Error(`Prova Bocconi ${lingua.toUpperCase()} non allineata: ${q.id}`);
    const testo = lingua === 'de' || lingua === 'fr' ? traduzione! : {
      prompt: q.prompt[lingua], options: q.options[lingua], explanation: q.explanation[lingua],
    };
    const fileURL = new URL(percorsoFinto(lingua, 'domande', `${BOCCONI.slug}/${q.capitolo}/${q.id}`));
    const render = (testo: string) => processore.render(testo, { fileURL }).then(({ code }) => code.trim());
    return {
      id: q.id,
      area: q.area,
      capitolo: q.capitolo,
      ancora: q.topic,
      testo: await render(testo.prompt),
      scelte: await Promise.all(testo.options.map(render)),
      corretta: q.correct,
      spiegazione: await render(testo.explanation),
    };
  }));
  // Ogni traduzione ha una propria versione e non invalida le prove iniziate nelle altre lingue.
  const chiaveVersione = tradotte ? JSON.stringify([originali.map(q => [q.id, q.correct]), tradotte]) : JSON.stringify(originali, (chiave, valore) =>
    lingua !== 'es' && chiave === 'es' ? undefined : valore);
  const versione = createHash('sha256').update(chiaveVersione).digest('hex').slice(0, 16);
  return Response.json({ versione, domande });
};
