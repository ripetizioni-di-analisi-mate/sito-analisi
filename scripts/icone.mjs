// Prepara le immagini di partenza di icona e schermata di avvio dal logo del sito (assets/logo.svg).
// Poi: npx capacitor-assets generate --android
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const BLU = '#10263f';   // cerchio del logo
const CARTA = '#faf9f6'; // fondo del sito
const logo = readFileSync('assets/logo.svg', 'utf8');
const soloGlifo = logo.replace(/<circle[^>]*\/>/, '');

const rendi = (svg, lato) => sharp(Buffer.from(svg), { density: 600 }).resize(lato, lato).png().toBuffer();

// Icona adattiva: il glifo sta nella zona sicura (66 dp su 108), il fondo è il blu del logo.
const lato = 1024;
const glifo = await rendi(soloGlifo, Math.round(lato * 66 / 108));
await sharp({ create: { width: lato, height: lato, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: glifo, gravity: 'centre' }]).png().toFile('assets/icon-foreground.png');
await sharp({ create: { width: lato, height: lato, channels: 4, background: BLU } }).png().toFile('assets/icon-background.png');

// Icona semplice (telefoni senza icone adattive): il glifo su fondo blu pieno.
const glifoGrande = await rendi(soloGlifo, Math.round(lato * 0.8));
await sharp({ create: { width: lato, height: lato, channels: 4, background: BLU } })
  .composite([{ input: glifoGrande, gravity: 'centre' }]).png().toFile('assets/icon-only.png');

// Schermata di avvio: logo tondo al centro sul fondo del sito.
const tela = 2732;
const tondo = await rendi(logo, 520);
for (const nome of ['splash.png', 'splash-dark.png']) {
  await sharp({ create: { width: tela, height: tela, channels: 4, background: CARTA } })
    .composite([{ input: tondo, gravity: 'centre' }]).png().toFile('assets/' + nome);
}
console.log('immagini pronte in assets/');
