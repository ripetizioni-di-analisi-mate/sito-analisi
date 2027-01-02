// Archivio su disco delle voci della teoria già ricavate (src/lib/voci-teoria.ts).
// Per conoscere gli indirizzi delle pagine dei teoremi bisogna rendere tutta la teoria, in ogni lingua: più di sette
// minuti a ogni build, su ogni macchina, anche quando la teoria non è cambiata (misurato il 02/01/2027).
// Qui il risultato di ogni capitolo si conserva in node_modules/.astro/voci-teoria con l'impronta del suo testo e del
// codice che lo produce: se cambia una delle due cose il capitolo si rende di nuovo.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync, gzipSync } from 'node:zlib';

const CARTELLA = join(process.cwd(), 'node_modules/.astro/voci-teoria');
let codice;
function improntaCodice() {
  if (codice) return codice;
  const h = createHash('sha1');
  for (const f of readdirSync('src/plugins').sort()) h.update(readFileSync(join('src/plugins', f)));
  for (const f of ['src/lib/voci-teoria.ts', 'src/lib/resa.ts', 'src/lib/deposito-voci.mjs', 'node_modules/katex/package.json', 'node_modules/@astrojs/markdown-remark/package.json']) h.update(readFileSync(f));
  // Le teorie incorporano le figure di public/figure (src/plugins/incorpora.mjs).
  for (const f of readdirSync('public/figure', { recursive: true }).sort()) if (f.endsWith('.svg')) h.update(f).update(readFileSync(join('public/figure', f)));
  return (codice = h.digest('hex'));
}
// I disegni numerano i propri id a partire da 1 in ogni build (g1, fg2, cursore3…). Una pagina può mostrare voci prese
// dall'archivio e disegni appena fatti: qui gli id delle voci salvate diventano unici, legati al capitolo.
const ID = '(?:cursore|fg|fi|g|s|v)\\d+';
export function idUnici(html, segno) {
  const basi = new Set([...html.matchAll(new RegExp(`\\sid="(${ID})(?=["-])`, 'g'))].map((m) => m[1]));
  if (!basi.size) return html;
  const cambia = (t, prima) => t.replace(new RegExp(`(${prima})(${ID})(?=["')\\s-]|$)`, 'g'), (tutto, p, base) => (basi.has(base) ? `${p}${base}k${segno}` : tutto));
  return html.replace(/<[^>]+>|[^<]+/g, (t) => (t[0] !== '<' ? cambia(t, '#')
    : t.split(/(\sclass="[^"]*")/).map((x, i) => (i % 2 ? x : cambia(x, `["'#\\s(]`))).join('')));
}
export async function dalDeposito(chiave, testo, produci) {
  let file;
  try { file = join(CARTELLA, `${createHash('sha1').update(improntaCodice()).update(chiave).update('\0').update(testo).digest('hex')}.gz`); }
  catch { return produci(); } // fuori dalla cartella del progetto si lavora senza archivio
  if (existsSync(file)) { try { return JSON.parse(gunzipSync(readFileSync(file)).toString()); } catch { /* file rovinato: si rifà */ } }
  const segno = createHash('sha1').update(chiave).digest('hex').slice(0, 7);
  const voci = (await produci())?.map((v) => ({ ...v, enunciato: idUnici(v.enunciato, segno), dimostrazione: idUnici(v.dimostrazione, segno) })) ?? null;
  mkdirSync(CARTELLA, { recursive: true });
  const provvisorio = `${file}.${process.pid}`;
  writeFileSync(provvisorio, gzipSync(JSON.stringify(voci), { level: 3 }));
  renameSync(provvisorio, file);
  return voci;
}
