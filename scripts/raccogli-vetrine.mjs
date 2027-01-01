// Dopo l'aggiornamento degli hreflang e la verifica dei link, raggruppa le
// vetrine già oscurate. Le pagine complete non entrano mai in questo passaggio.
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { indirizzoVetrina } from '../worker/vetrine.mjs';

const DIMENSIONE_PARTE = 3 * 1024 * 1024;
const MASSIMO_FILE = 24 * 1024 * 1024;

export function raccogliVetrine(directory) {
  let raccolte = 0, file = 0;
  function scrivi(nome, dati) {
    const testo = JSON.stringify(dati);
    if (Buffer.byteLength(testo) > MASSIMO_FILE) throw new Error('Raccolta di vetrine troppo grande ' + nome);
    const destinazione = join(directory, nome);
    mkdirSync(dirname(destinazione), { recursive: true });
    writeFileSync(destinazione, testo);
    file++;
  }
  function visita(cartella) {
    let base;
    const pagine = [], indice = Object.create(null);
    let parte = Object.create(null), numero = 1, bytes = 2;
    for (const voce of readdirSync(cartella, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const path = join(cartella, voce.name);
      if (voce.isDirectory()) { visita(path); continue; }
      if (!voce.isFile() || !voce.name.endsWith('.html')) continue;
      const chiave = indirizzoVetrina('/' + relative(directory, path).replaceAll('\\', '/').slice(0, -5));
      if (!chiave) continue;
      base = chiave.base;
      const html = readFileSync(path, 'utf8');
      const peso = Buffer.byteLength(JSON.stringify(html)) + chiave.id.length + 4;
      // Un'anteprima molto grande può restare nel formato HTML originario.
      if (peso + 2 > DIMENSIONE_PARTE) continue;
      if (bytes + peso > DIMENSIONE_PARTE) {
        scrivi(base + '-' + numero + '.json', parte);
        numero++;
        parte = Object.create(null);
        bytes = 2;
      }
      parte[chiave.id] = html;
      indice[chiave.id] = numero;
      bytes += peso;
      pagine.push(path);
    }
    if (!pagine.length) return;
    if (numero > 1) scrivi(base + '-' + numero + '.json', parte);
    scrivi(base + '.json', numero === 1 ? parte : indice);
    for (const pagina of pagine) unlinkSync(pagina);
    raccolte += pagine.length;
  }
  const radice = join(directory, 'vetrine');
  if (existsSync(radice)) visita(radice);
  console.log(`Vetrine raggruppate: ${raccolte} pagine in ${file} file`);
  return { raccolte, file };
}
