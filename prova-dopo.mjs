import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileDi } from './scripts/corsie/cloudflare.mjs';
const elenco = readFileSync('/tmp/elenco', 'utf8').split('\n').map((x) => x.replace(/^\.\//, '')).filter((x) => x.endsWith('.html') || x.endsWith('.png'));
mkdirSync('.corsie', { recursive: true });
writeFileSync('.corsie/online.json', JSON.stringify(Object.fromEntries([...elenco.map((x) => ['/' + x, ['x', 1]])])));
const senzaAlternative = (h) => h.replace(/<link\b[^>]*hreflang="[^"]*"[^>]*>/g, '');
const { raccogliVetrine } = await import('./scripts/raccogli-vetrine.mjs');
rmSync('dist', { recursive: true, force: true }); cpSync('/tmp/intero', 'dist', { recursive: true });
execFileSync('node', ['scripts/vetrine.mjs'], { stdio: 'inherit' }); raccogliVetrine('dist');
rmSync('/tmp/A', { recursive: true, force: true }); cpSync('dist', '/tmp/A', { recursive: true });
const casi = [/^analisi-1\/limiti\//, /^en\/analisi-1\/derivate\/(teoria|esercizi)(\/|\.html)/, /^analisi-1\/integrali\/eserciziario\.html$/, /^formulari\//];
for (const re of casi) {
  rmSync('dist', { recursive: true, force: true });
  const mie = [...fileDi('/tmp/intero')].filter((f) => re.test(f));
  for (const f of mie) { mkdirSync(dirname(join('dist', f)), { recursive: true }); cpSync(join('/tmp/intero', f), join('dist', f)); }
  execFileSync('node', ['scripts/corsie/corsie.mjs', 'dopo'], { stdio: ['ignore', 'inherit', 'inherit'] });
  let uguali = 0, diversi = [], estranei = [];
  for (const f of fileDi('dist')) {
    if (f.startsWith('og/')) continue;
    if (!existsSync(join('/tmp/A', f))) { estranei.push(f); continue; }
    senzaAlternative(readFileSync(join('dist', f), 'utf8').replaceAll('\\"', '"')) === senzaAlternative(readFileSync(join('/tmp/A', f), 'utf8').replaceAll('\\"', '"')) ? uguali++ : diversi.push(f);
  }
  const attesi = [...fileDi('/tmp/A')].filter((f) => re.test(f.replace(/^(vetrine|dati-vetrine)\//, '').replace(/\.json$/, '/')) );
  const mancanti = attesi.filter((f) => !existsSync(join('dist', f)));
  console.log(`ESITO ${re}: pagine ${mie.length}, uguali ${uguali}, diversi ${diversi.length}, estranei ${estranei.length}, mancanti ${mancanti.length}`, diversi.slice(0, 4), estranei.slice(0, 4), mancanti.slice(0, 4));
}
