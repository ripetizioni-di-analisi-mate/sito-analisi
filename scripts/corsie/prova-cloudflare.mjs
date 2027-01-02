// Prova del motore di pubblicazione su un Worker a parte, creato e cancellato qui: non tocca il sito.
//   node scripts/corsie/prova-cloudflare.mjs
// Il pacchetto si prepara con lo stesso codice delle corsie (pacchetto.mjs): una prova con impostazioni scritte a mano
// non aveva visto che le pagine riservate diventavano pubbliche (02/01/2027).
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { impronta, cloudflare, attesa, leggiModulo } from './cloudflare.mjs';
import { impacchetta, impostazioniFile, leggiConfig } from './pacchetto.mjs';

const nome = `corsie-prova-${process.env.GITHUB_RUN_ID ?? Date.now()}`;
const cf = cloudflare({ nome });
const t0 = Date.now(), dico = (...a) => console.log(`[${((Date.now() - t0) / 1000).toFixed(1)} s]`, ...a);
const progetto = mkdtempSync(join(tmpdir(), 'prova-'));
mkdirSync(join(progetto, 'worker')); mkdirSync(join(progetto, 'dist'));
writeFileSync(join(progetto, 'worker/index.mjs'), `export default { async fetch(q, e) {
  if (new URL(q.url).pathname === '/riservata') return new Response(e.V + '|BLOCCATA');
  const r = await e.ASSETS.fetch(q);
  return new Response(e.V + '|' + r.status + '|' + (await r.text()).slice(0, 40));
} };`);
async function pubblica(testo, jwt) {
  writeFileSync(join(progetto, 'wrangler.jsonc'), `{ // commento
    "name": "${nome}", "compatibility_date": "2026-10-01", "main": "worker/index.mjs",
    "assets": { "directory": "./dist", "binding": "ASSETS", "run_worker_first": true, "not_found_handling": "404-page" },
    "vars": { "V": "${testo}" },
  }`);
  const pacchetto = join(progetto, 'p.bin');
  impacchetta(progetto, pacchetto);
  await cf.pubblica(await leggiModulo(pacchetto), { jwt, impostazioni: impostazioniFile(leggiConfig(progetto)), messaggio: testo });
}
const contenuti = new Map(), file = {};
const metti = (p, t) => { const b = Buffer.from(t); contenuti.set(p, b); file[p] = [impronta(b, p), b.length]; };

try {
  metti('/riservata.html', '<p>CONTENUTO A PAGAMENTO</p>');
  for (let i = 0; i < 60; i++) metti(`/p${i}.html`, `<p>pagina ${i} ${nome}</p>`);
  let r = await cf.caricaFile(file, (p) => contenuti.get(p));
  await pubblica('uno', r.jwt);
  let v1;
  for (let k = 0; k < 20 && !v1; k++) { v1 = await cf.versioneOnline().catch(() => null); if (!v1) await attesa(1000); }
  const conto = await cf.chiama(`/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/workers/subdomain`);
  await cf.chiama(`${cf.base}/scripts/${nome}/subdomain`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, corpo: JSON.stringify({ enabled: true }) });
  const url = `https://${nome}.${conto.subdomain}.workers.dev`;
  const controlla = async (che, p, atteso) => {
    let t = '';
    for (let k = 0; k < 40; k++) {
      t = await fetch(url + p, { signal: AbortSignal.timeout(10_000) }).then((x) => x.text(), (e) => e.message);
      if (t.startsWith(atteso)) return dico('OK', che, t);
      await attesa(1500);
    }
    process.exitCode = 1;
    dico('NON VA', che, t.slice(0, 200));
  };
  const riservata = (v) => controlla('pagina riservata bloccata:', '/riservata', `${v}|BLOCCATA`);
  await controlla('primo sito:', '/p3', 'uno|200'); await riservata('uno');

  metti('/p3.html', `<p>CAMBIATA ${nome}</p>`);
  r = await cf.caricaFile(file, (p) => (p === '/p3.html' ? contenuti.get(p) : null));
  await pubblica('due', r.jwt);
  await controlla('pagina cambiata:', '/p3', 'due|200|<p>CAMBIATA'); await controlla('pagina non toccata:', '/p9', 'due|200'); await riservata('due');

  await pubblica('tre');
  await controlla('solo programma:', '/p3', 'tre|200|<p>CAMBIATA'); await controlla('pagina assente:', '/nonesiste', 'tre|404'); await riservata('tre');

  // Un pacchetto senza protezione deve essere rifiutato prima di andare online.
  const aperto = await leggiModulo(join(progetto, 'p.bin'));
  for (const [che, impostazioni] of [['senza impostazioni', undefined], ['con protezione spenta', { run_worker_first: false }]]) {
    const esito = await cf.pubblica(aperto, { impostazioni }).then(() => 'PUBBLICATO', (e) => e.message);
    if (esito === 'PUBBLICATO') process.exitCode = 1;
    dico(esito === 'PUBBLICATO' ? 'NON VA' : 'OK', `pacchetto ${che}:`, esito);
  }
  const { jwt } = await cf.caricaFile(file, (p) => contenuti.get(p));
  const finto = { run_worker_first: true, toJSON: () => ({ not_found_handling: '404-page' }) }; // come il 02/01: l'impostazione si perde per strada
  const esito = await cf.pubblica(aperto, { jwt, impostazioni: finto }).then(() => 'PUBBLICATO', (e) => e.message);
  if (esito === 'PUBBLICATO') process.exitCode = 1;
  dico(esito === 'PUBBLICATO' ? 'NON VA' : 'OK', 'impostazione persa:', esito); await riservata('tre');

  await cf.ripristina(v1);
  await controlla('ritorno indietro:', '/p3', 'uno|200|<p>pagina 3'); await riservata('uno');
} finally { await cf.elimina().then(() => dico('Worker di prova cancellato'), (e) => dico('NON cancellato', e.message)); }
