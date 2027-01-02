// Come sg-ancore.mjs, per le altre lingue. Uso: node strumenti/sg-ancore-lingue.mjs en,de,es <materie…> → .sg/rif/ancore-<lingua>-<materia>.txt
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import remarkBlocchi from '../src/plugins/remark-blocchi.mjs';
import remarkTracce from '../src/plugins/remark-tracce.mjs';
import rehypeKatex from '../src/plugins/rehype-katex-tex.mjs';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
const p = await createMarkdownProcessor({ remarkPlugins: [remarkMath, remarkDirective, remarkBlocchi, remarkTracce], rehypePlugins: [[rehypeKatex, { strict: false, output: 'html' }]], shikiConfig: { theme: 'github-light' } });
mkdirSync('.sg/rif', { recursive: true });
for (const l of process.argv[2].split(",")) for (const m of process.argv.slice(3)) {
  const dir = `src/content-${l}/teoria/${m}`;
  const righe = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
    const a = f.replace(/\.md$/, '');
    const body = readFileSync(`${dir}/${f}`, 'utf8').replace(/^---[\s\S]*?\n---\n/, '');
    const r = await p.render(body, { fileURL: new URL(`file:///src/content/teoria/${m}/${f}`) });
    const h = r.metadata.headings.filter((x) => x.depth === 2);
    righe.push(`## ${a}`, ...h.map((x) => `${x.slug}\t${x.text}`), '');
  }
  writeFileSync(`.sg/rif/ancore-${l}-${m}.txt`, righe.join('\n'));
  console.log(l, m, righe.filter((r) => r && !r.startsWith('##')).length, 'paragrafi');
}
