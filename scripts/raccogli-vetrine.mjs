// Dopo l'aggiornamento degli hreflang e la verifica dei link, raggruppa le
// vetrine già oscurate. Le pagine intere dei singoli esercizi da fare si raccolgono a parte
// (raccogliEsercizi), sotto /dati-vetrine/intere/: il Worker non le consegna mai come file.
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { indirizzoEsercizio, indirizzoVetrina } from '../worker/vetrine.mjs';

const DIMENSIONE_PARTE = 3 * 1024 * 1024;
const MASSIMO_FILE = 24 * 1024 * 1024;

export function raccogliVetrine(directory) {
  const esito = raccogli(directory, ['vetrine'], indirizzoVetrina);
  console.log(`Vetrine raggruppate: ${esito.raccolte} pagine in ${esito.file} file`);
  return esito;
}

// Un file per capitolo al posto di una pagina per esercizio. Va eseguito per ultimo: mappa del sito,
// immagini di anteprima ed elenco delle lingue leggono le pagine intere.
export function raccogliEsercizi(directory) {
  const radici = readdirSync(directory, { withFileTypes: true })
    .filter((v) => v.isDirectory() && v.name !== 'vetrine' && v.name !== 'us' && !v.name.startsWith('dati-')).map((v) => v.name);
  const esito = raccogli(directory, radici, indirizzoEsercizio);
  console.log(`Esercizi raggruppati: ${esito.raccolte} pagine in ${esito.file} file`);
  return esito;
}

function raccogli(directory, radici, indirizzo) {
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
      const chiave = indirizzo('/' + relative(directory, path).replaceAll('\\', '/').slice(0, -5));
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
  for (const nome of radici) if (existsSync(join(directory, nome))) visita(join(directory, nome));
  return { raccolte, file };
}
