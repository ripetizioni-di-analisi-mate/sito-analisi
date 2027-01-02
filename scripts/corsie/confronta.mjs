// Confronta le pagine rifatte da una corsia con quelle di una ricostruzione completa, tolti i numeri progressivi dei disegni
// e i nomi dei file di stile e di programma (cambiano a ogni build).   node scripts/corsie/confronta.mjs <complete> <rifatte>
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileDi } from './cloudflare.mjs';
const [a, b] = process.argv.slice(2);
const pulisci = (h) => h.replace(/\b(cursore|fg|fi|g|s|v)\d+(?:k[0-9a-f]{7})?(?=["')\s-])/g, '$1N').replace(/\/risorse\/([\w@-]+?)[._-][\w-]{8}\.(js|css)/g, '/risorse/$1.$2').replace(/data-astro-cid-\w+/g, '')
  .replace(/<meta (?:property="article:modified_time"|name="last-modified") content="[^"]*">/g, '').replace(/,?"dateModified":"[^"]*"/g, '');
let uguali = 0, assenti = 0; const diverse = [];
for (const f of fileDi(b)) {
  if (!f.endsWith('.html')) continue;
  if (!existsSync(join(a, f))) { assenti++; continue; }
  const x = pulisci(readFileSync(join(a, f), 'utf8')), y = pulisci(readFileSync(join(b, f), 'utf8'));
  if (x === y) { uguali++; continue; }
  let i = 0; while (x[i] === y[i]) i++;
  diverse.push([f, x.slice(Math.max(0, i - 60), i + 120), y.slice(Math.max(0, i - 60), i + 120)]);
}
console.log(`confronto: ${uguali} uguali, ${diverse.length} diverse, ${assenti} assenti nella versione completa`);
for (const d of diverse.slice(0, 12)) console.log(`confronto: ${d[0]}\n   prima: ${JSON.stringify(d[1])}\n   dopo:  ${JSON.stringify(d[2])}`);
