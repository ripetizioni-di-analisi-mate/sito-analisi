import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from './src/plugins/rehype-katex-tex.mjs';
import remarkDirective from 'remark-directive';
import remarkBlocchi from './src/plugins/remark-blocchi.mjs';
import remarkTracce from './src/plugins/remark-tracce.mjs';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { CATALOGO_USA_PUBBLICO, percorsoCatalogoUsa } from './src/data/cataloghi-studio.mjs';
import verificaBundleOrientamento from './scripts/orientamento-bundle.mjs';
import { frammentoDaAmbiente, pezzoDi } from './scripts/pezzi.mjs';
import { scegli } from './scripts/corsie/piano.mjs';

const frammento = frammentoDaAmbiente();

// Astro conserva in cache le pagine già rese e non si accorge se cambiano i plugin (figure, legende, blocchi):
// se il codice dei plugin è cambiato dall'ultima build, la cache dei contenuti si svuota.
const impronta = crypto.createHash('sha1')
  .update(fs.readdirSync('./src/plugins').sort().map((f) => fs.readFileSync(`./src/plugins/${f}`, 'utf8')).join('\n'))
  .digest('hex');
const fileImpronta = './node_modules/.astro/impronta-plugin';
if ((fs.existsSync(fileImpronta) ? fs.readFileSync(fileImpronta, 'utf8') : '') !== impronta) {
  fs.rmSync('./node_modules/.astro/data-store.json', { force: true });
  fs.rmSync('./node_modules/.astro/data-store', { recursive: true, force: true });
  fs.mkdirSync('./node_modules/.astro', { recursive: true });
  fs.writeFileSync(fileImpronta, impronta);
}

// ANTEPRIMA=1 produce un sito con link che finiscono in .html,
// adatto a un hosting di file statici senza riscrittura degli URL.
const anteprima = process.env.ANTEPRIMA === '1';
// SOLO_PAGINE="espressione regolare": costruisce soltanto le pagine il cui indirizzo corrisponde (anteprime locali di poche pagine).
const soloPagine = process.env.SOLO_PAGINE ? new RegExp(process.env.SOLO_PAGINE) : null;
// CORSIA_PIANO=corsie-piano.json: corsia veloce di pubblicazione (scripts/corsie/LEGGIMI.md), solo le pagine toccate dalla modifica.
const corsia = process.env.CORSIA_PIANO ? JSON.parse(fs.readFileSync(process.env.CORSIA_PIANO, 'utf8')) : null;
// Le pagine che la modifica non tocca non calcolano nemmeno i propri indirizzi: risparmia più di un minuto.
const pagineFerme = () => {
  const serve = new Set(corsia.componenti);
  return {
    name: 'corsia-pagine-ferme',
    enforce: 'pre',
    transform(codice, id) {
      const f = id.replaceAll('\\', '/').split('?')[0].match(/\/(src\/pages\/.+)$/)?.[1];
      if (!f || id.includes('?') || corsia.tutte || serve.has(f) || !/getStaticPaths/.test(codice)) return;
      if (corsia.gruppi.length && /\[materia\]/.test(f)) return;
      const nuovo = codice.replace(/export\s+async\s+function\s+getStaticPaths\s*\([^)]*\)\s*\{/, (t) => `${t} if (Date.now() > 0) return [];`);
      return nuovo === codice ? undefined : { code: nuovo, map: null };
    },
  };
};

export default defineConfig({
  site: 'https://ripetizionidianalisi.com',
  trailingSlash: 'never',
  build: { format: 'file', assets: 'risorse', concurrency: 2 },
  // Pagine escluse dalla build: catalogo statunitense sospeso e, con FRAMMENTO="i/N", le pagine degli altri pezzi.
  integrations: (CATALOGO_USA_PUBBLICO && !frammento && !soloPagine && !corsia) ? [] : [{
    name: 'filtro-pagine',
    hooks: {
      'astro:build:start': ({ setPrerenderer }) => {
        setPrerenderer((prerenderer) => ({
          ...prerenderer,
          async getStaticPaths() {
            const risultato = await prerenderer.getStaticPaths();
            const scelte = corsia && scegli(corsia, risultato.paths
              .filter(({ pathname }) => CATALOGO_USA_PUBBLICO || !percorsoCatalogoUsa(pathname))
              .map(({ pathname, route }) => ({ pathname, rotta: route.component })));
            if (scelte) {
              fs.writeFileSync('corsie-scelte.json', JSON.stringify({ ora: [...scelte.ora], rimaste: scelte.rimaste }));
              console.log(`corsia veloce: ${scelte.ora.size} pagine ora, ${scelte.rimaste} con la ricostruzione completa`);
              return { ...risultato, paths: risultato.paths.filter(({ pathname }) => scelte.ora.has(pathname)) };
            }
            const paths = risultato.paths.filter(({ pathname }) =>
              (CATALOGO_USA_PUBBLICO || !percorsoCatalogoUsa(pathname))
              && (!frammento || pezzoDi(pathname, frammento.totale) === frammento.indice)
              && (!soloPagine || soloPagine.test(pathname)));
            if (frammento) console.log(`pezzo ${frammento.indice}/${frammento.totale}: ${paths.length} pagine su ${risultato.paths.length}`);
            return { ...risultato, paths };
          },
        }));
      },
    },
  }],
  // Le formule rendono voluminoso il deposito: parti da 1 MiB evitano una singola stringa oltre il limite di V8.
  experimental: {
    collectionStorage: { type: 'chunked', chunkSize: 1024 * 1024 },
  },
  markdown: {
    remarkPlugins: [remarkMath, remarkDirective, remarkBlocchi, remarkTracce],
    rehypePlugins: [[rehypeKatex, { strict: false, output: 'html' }]],
    shikiConfig: { theme: 'github-light' },
  },
  vite: {
    define: { 'import.meta.env.ANTEPRIMA': JSON.stringify(anteprima) },
    plugins: [...(soloPagine ? [] : [verificaBundleOrientamento()]), ...(corsia ? [pagineFerme()] : [])],
  },
});
