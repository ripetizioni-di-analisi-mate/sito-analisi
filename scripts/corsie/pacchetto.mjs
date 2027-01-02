// Prepara il programma (Worker) per l'API di Cloudflare con «wrangler deploy --dry-run --outfile».
// ATTENZIONE (02/01/2027): quel pacchetto NON contiene le impostazioni dei file (`assets` di wrangler.jsonc). Senza
// `run_worker_first` le pagine escono senza passare dal Worker, cioè senza il controllo degli acquisti: è successo per un
// minuto e mezzo alla prima attivazione. Le impostazioni si leggono quindi da wrangler.jsonc e si pretende che ci siano.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const WRANGLER = fileURLToPath(new URL('node_modules/.bin/wrangler', import.meta.url));
export const leggiConfig = (cartella = '.') => JSON.parse(readFileSync(join(cartella, 'wrangler.jsonc'), 'utf8')
  .replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (t, s) => s ?? '').replace(/,(\s*[}\]])/g, '$1'));

export function impostazioniFile(conf) {
  const { directory, binding, ...impostazioni } = conf.assets ?? {};
  if (impostazioni.run_worker_first !== true) throw new Error('wrangler.jsonc: assets.run_worker_first deve essere true, altrimenti le pagine riservate diventano pubbliche');
  return impostazioni;
}
export function impacchetta(cartella, uscita) {
  const inizio = Date.now(), vuota = resolve(cartella, '.corsie/vuota'), temporanea = join(cartella, 'corsie-wrangler.json');
  mkdirSync(vuota, { recursive: true });
  // wrangler legge tutta la cartella dei file anche quando non pubblica (oltre 4 minuti con il sito intero): gliene si dà una vuota.
  const conf = leggiConfig(cartella);
  impostazioniFile(conf);
  writeFileSync(temporanea, JSON.stringify({ ...conf, assets: { ...conf.assets, directory: vuota } }));
  try {
    execFileSync(WRANGLER, ['deploy', '--dry-run', '-c', resolve(temporanea), `--outfile=${resolve(uscita)}`],
      { cwd: cartella, stdio: ['ignore', 'pipe', 'inherit'], env: { ...process.env, WRANGLER_SEND_METRICS: 'false' } });
  } finally { rmSync(temporanea, { force: true }); }
  console.log(`Programma preparato in ${((Date.now() - inizio) / 1000).toFixed(1)} s`);
}
