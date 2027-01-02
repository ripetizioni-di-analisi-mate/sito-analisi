import { defineCollection, z } from 'astro:content';
import { glob, type LoaderContext } from 'astro/loaders';
import { CATALOGO_USA_PUBBLICO } from './data/cataloghi-studio.mjs';
import { parseFrontmatter } from '@astrojs/markdown-remark';
import { glob as cerca } from 'tinyglobby';
import fs from 'node:fs/promises';
import path from 'node:path';
import { MATERIE } from './data/materie';

// I contenuti delle materie in preparazione restano fuori dal sito finché la materia non è attivata.
const IN_PREPARAZIONE = MATERIE.filter((m) => !m.attiva).map((m) => m.slug);
const escludi = IN_PREPARAZIONE.map((s) => `!${s}/**`);

// Teoria: src/content/teoria/<materia>/<argomento>.md
const teoria = defineCollection({
  loader: senzaHtml('./src/content/teoria', ['*/*.md', ...escludi]),
  schema: z.object({
    titolo: z.string(),
    sommario: z.string().optional(),
  }),
});

// Esercizi svolti (schede per tipologia): src/content/svolti/<materia>/<argomento>/<n>.md
const svolti = defineCollection({
  loader: senzaHtml('./src/content/svolti'),
  schema: z.object({
    titolo: z.string(),
    sommario: z.string().optional(),
    gratis: z.boolean().default(false),
    teoria: z.array(z.string()).default([]), // ancore della pagina di teoria
    parole: z.array(z.string()).default([]), // parole chiave per la ricerca
  }),
});

// Esercizi da fare: src/content/dafare/<materia>/<argomento>/<n>.md
const dafare = defineCollection({
  loader: glob({ pattern: ['*/*/*.md', ...escludi], base: './src/content/dafare' }),
  schema: z.object({
    titolo: z.string(),
    teoria: z.array(z.string()).default([]),
    parole: z.array(z.string()).default([]),
  }),
});

// Eserciziario (26/12/2026, richiesta di Carmine: centinaia di esercizi per ogni parte del programma, come in un libro di testo).
// Qui stanno gli esercizi guida svolti: src/content/eserciziario/<materia>/<argomento>/<paragrafo>/<n>.md.
// Gli esercizi con il risultato sono dati: src/data/eserciziario/<materia>/<argomento>.json (vedi src/lib/eserciziario.ts).
// Nelle build parziali includi le guide di origine dei capitoli condivisi.
const escludiGuide = escludi.filter(s => {
  if (s === '!analisi-2/**' && !IN_PREPARAZIONE.includes('analisi-3')) return false;
  if (s === '!analisi-1/**' && !IN_PREPARAZIONE.includes('algebra-lineare')) return false;
  return true;
});
const eserciziario = defineCollection({
  loader: glob({ pattern: ['*/*/*/*.md', ...escludiGuide], base: './src/content/eserciziario' }),
  schema: z.object({ titolo: z.string() }),
});

const eserciziario_en = defineCollection({
  loader: glob({ pattern: ['*/*/*/*.md', ...escludiGuide], base: './src/content-en/eserciziario' }),
  schema: eserciziario.schema,
});
const eserciziario_es = defineCollection({
  loader: glob({ pattern: ['*/*/*/*.md', ...escludiGuide], base: './src/content-es/eserciziario' }),
  schema: eserciziario.schema,
});

// Le domande a tempo sono più di trentaseimila file. Astro le rendeva tutte in HTML (KaTeX compreso)
// durante la sincronizzazione dei contenuti, e il risultato veniva poi buttato via: la versione già resa
// faceva superare la lunghezza massima di una stringa nel deposito dei contenuti (build fallita l'01/11),
// perciò veniva scartata. Quel lavoro inutile prendeva la maggior parte del tempo di build, quindi questo
// caricatore legge soltanto il frontmatter e il corpo Markdown: l'HTML lo produce src/lib/domande.ts
// quando i dati servono, una volta per file.
function senzaHtml(base: string, includi: string[] = ['*/*/*.md', ...escludi]) {
  const radice = path.resolve(base);

  async function leggi(ctx: any, assoluto: string, id: string) {
    const testo = await fs.readFile(assoluto, 'utf8');
    const digest = ctx.generateDigest(testo);
    if (ctx.store.get(id)?.digest === digest) return;
    const { frontmatter, content } = parseFrontmatter(testo);
    const data = await ctx.parseData({ id, data: frontmatter, filePath: assoluto });
    ctx.store.set({ id, data, body: content, filePath: path.relative(process.cwd(), assoluto), digest });
  }

  return {
    name: 'glob-senza-html',
    load: async (ctx: any) => {
      const file = await cerca(includi, { cwd: radice });
      const visti = new Set<string>();
      for (const f of file) {
        const id = f.slice(0, -3);
        visti.add(id);
        await leggi(ctx, path.join(radice, f), id);
      }
      for (const id of ctx.store.keys()) if (!visti.has(id)) ctx.store.delete(id);

      // In sviluppo le modifiche ai file devono arrivare alla pagina aperta.
      if (!ctx.watcher) return;
      ctx.watcher.add(radice);
      const idDi = (f: string) => {
        const rel = path.relative(radice, f);
        return rel.startsWith('..') || !rel.endsWith('.md') ? undefined : rel.slice(0, -3);
      };
      const aggiorna = async (f: string) => {
        const id = idDi(f);
        if (id) await leggi(ctx, f, id).catch((e: any) => ctx.logger.error(`${id}: ${e.message}`));
      };
      ctx.watcher.on('add', aggiorna);
      ctx.watcher.on('change', aggiorna);
      ctx.watcher.on('unlink', (f: string) => {
        const id = idDi(f);
        if (id) ctx.store.delete(id);
      });
    },
  };
}

// Domande a tempo: src/content/domande/<materia>/<argomento>/<n>.md, una per traccia degli esercizi da fare
// (stesso n). Corpo: eventuale domanda riformulata, elenco di 4 risposte, "## Spiegazione".
const domande = defineCollection({
  loader: senzaHtml('./src/content/domande'),
  schema: z.object({ corretta: z.number().int().min(1).max(5) }),
});

// Traduzioni inglesi: stessa struttura, in src/content-en/. Quando una voce manca si mostra l'italiano.
const teoria_en = defineCollection({ loader: senzaHtml('./src/content-en/teoria', ['*/*.md', ...escludi]), schema: teoria.schema });
const svolti_en = defineCollection({ loader: senzaHtml('./src/content-en/svolti'), schema: svolti.schema });
const domande_en = defineCollection({ loader: senzaHtml('./src/content-en/domande'), schema: domande.schema });
const dafare_en = defineCollection({ loader: glob({ pattern: ['*/*/*.md', ...escludi], base: './src/content-en/dafare' }), schema: dafare.schema });

// Corsi americani: stessa struttura, in src/content-us/, con lo slug del corso al posto della materia
// (src/content-us/teoria/physics-1-mechanics/<argomento>.md). I contenuti sono scritti in inglese sul
// programma americano, non tradotti dall'italiano.
const catalogoUsaSospeso = {
  name: 'catalogo-usa-sospeso',
  async load({ store }: LoaderContext) { store.clear(); },
};
const teoria_us = defineCollection({ loader: CATALOGO_USA_PUBBLICO ? senzaHtml('./src/content-us/teoria', ['*/*.md']) : catalogoUsaSospeso, schema: teoria.schema });
const svolti_us = defineCollection({ loader: CATALOGO_USA_PUBBLICO ? senzaHtml('./src/content-us/svolti', ['*/*/*.md']) : catalogoUsaSospeso, schema: svolti.schema });
const dafare_us = defineCollection({ loader: CATALOGO_USA_PUBBLICO ? glob({ pattern: ['*/*/*.md'], base: './src/content-us/dafare' }) : catalogoUsaSospeso, schema: dafare.schema });
const domande_us = defineCollection({ loader: CATALOGO_USA_PUBBLICO ? senzaHtml('./src/content-us/domande', ['*/*/*.md']) : catalogoUsaSospeso, schema: domande.schema });

// Formulari gratuiti: src/content/formulari/<materia>.md (pagina /formulari/<materia>, PDF con account gratuito).
const formulari = defineCollection({
  loader: glob({ pattern: ['*.md'], base: './src/content/formulari' }),
  schema: z.object({
    titolo: z.string(),
    sommario: z.string(),
    descrizione: z.string().max(170),
  }),
});
// Formulari in inglese: src/content-en/formulari/<materia>.md (pagina /en/formulari/<materia>).
const formulari_en = defineCollection({ loader: glob({ pattern: ['*.md'], base: './src/content-en/formulari' }), schema: formulari.schema });

const formulari_es = defineCollection({ loader: glob({ pattern: ['*.md'], base: './src/content-es/formulari' }), schema: formulari.schema });
const teoria_es = defineCollection({ loader: senzaHtml('./src/content-es/teoria', ['*/*.md', ...escludi]), schema: teoria.schema });
const svolti_es = defineCollection({ loader: senzaHtml('./src/content-es/svolti'), schema: svolti.schema });
const dafare_es = defineCollection({ loader: glob({ pattern: ['*/*/*.md', ...escludi], base: './src/content-es/dafare' }), schema: dafare.schema });
const domande_es = defineCollection({ loader: senzaHtml('./src/content-es/domande'), schema: domande.schema });

const eserciziario_de = defineCollection({
  loader: glob({ pattern: ['*/*/*/*.md', ...escludiGuide], base: './src/content-de/eserciziario' }),
  schema: eserciziario.schema,
});

const formulari_de = defineCollection({ loader: glob({ pattern: ['*.md'], base: './src/content-de/formulari' }), schema: formulari.schema });
const teoria_de = defineCollection({ loader: senzaHtml('./src/content-de/teoria', ['*/*.md', ...escludi]), schema: teoria.schema });
const svolti_de = defineCollection({ loader: senzaHtml('./src/content-de/svolti'), schema: svolti.schema });
const dafare_de = defineCollection({ loader: glob({ pattern: ['*/*/*.md', ...escludi], base: './src/content-de/dafare' }), schema: dafare.schema });
const domande_de = defineCollection({ loader: senzaHtml('./src/content-de/domande'), schema: domande.schema });

const eserciziario_fr = defineCollection({
  loader: glob({ pattern: ['*/*/*/*.md', ...escludiGuide], base: './src/content-fr/eserciziario' }),
  schema: eserciziario.schema,
});

const formulari_fr = defineCollection({ loader: glob({ pattern: ['*.md'], base: './src/content-fr/formulari' }), schema: formulari.schema });
const teoria_fr = defineCollection({ loader: senzaHtml('./src/content-fr/teoria', ['*/*.md', ...escludi]), schema: teoria.schema });
const svolti_fr = defineCollection({ loader: senzaHtml('./src/content-fr/svolti'), schema: svolti.schema });
const dafare_fr = defineCollection({ loader: glob({ pattern: ['*/*/*.md', ...escludi], base: './src/content-fr/dafare' }), schema: dafare.schema });
const domande_fr = defineCollection({ loader: senzaHtml('./src/content-fr/domande'), schema: domande.schema });

export const collections = { teoria, svolti, dafare, eserciziario, eserciziario_en, eserciziario_es, domande, domande_en, teoria_en, svolti_en, dafare_en, teoria_es, svolti_es, dafare_es, domande_es, teoria_us, svolti_us, dafare_us, domande_us, formulari, formulari_en, formulari_es, teoria_de, svolti_de, dafare_de, domande_de, formulari_de, eserciziario_de, teoria_fr, svolti_fr, dafare_fr, domande_fr, formulari_fr, eserciziario_fr };
