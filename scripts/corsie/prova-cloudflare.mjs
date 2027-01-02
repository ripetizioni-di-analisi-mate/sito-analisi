// Prova del motore di pubblicazione su un Worker a parte, creato e cancellato qui: non tocca il sito.
//   node scripts/corsie/prova-cloudflare.mjs
import { impronta, cloudflare, attesa } from './cloudflare.mjs';
const nome = `corsie-prova-${process.env.GITHUB_RUN_ID ?? Date.now()}`;
const cf = cloudflare({ nome });
const t0 = Date.now(), dico = (...a) => console.log(`[${((Date.now() - t0) / 1000).toFixed(1)} s]`, ...a);
const modulo = (testo) => {
  const f = new FormData();
  f.set('metadata', JSON.stringify({ main_module: 'index.mjs', compatibility_date: '2026-10-01', bindings: [{ name: 'ASSETS', type: 'assets' }, { name: 'V', type: 'plain_text', text: testo }],
    assets: { jwt: 'x', config: { run_worker_first: true, not_found_handling: '404-page' } } }));
  f.set('index.mjs', new File(["export default{async fetch(q,e){const r=await e.ASSETS.fetch(q);return new Response(e.V+'|'+r.status+'|'+(await r.text()).slice(0,40))}}"], 'index.mjs', { type: 'application/javascript+module' }));
  return f;
};
const contenuti = new Map(), file = {};
const metti = (p, t) => { const b = Buffer.from(t); contenuti.set(p, b); file[p] = [impronta(b, p), b.length]; };
const grandi = Number(process.env.QUANTI ?? 0);
try {
  for (let i = 0; i < 60; i++) metti(`/p${i}.html`, `<p>pagina ${i} ${nome}</p>`);
  let r = await cf.caricaFile(file, (p) => contenuti.get(p)); dico('primo caricamento', r.caricati);
  await cf.pubblica(modulo('uno'), { jwt: r.jwt, messaggio: 'prova 1' });
  const v1 = await cf.versioneOnline(); dico('versione', v1, 'ultima caricata uguale:', (await cf.ultimaCaricata()) === v1);
  const conto = await cf.chiama(`/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/workers/subdomain`);
  await cf.chiama(`${cf.base}/scripts/${nome}/subdomain`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, corpo: JSON.stringify({ enabled: true }) });
  const url = `https://${nome}.${conto.subdomain}.workers.dev`;
  const leggi = async (p, atteso) => { for (let k = 0; k < 40; k++) { const t = await (await fetch(url + p, { signal: AbortSignal.timeout(10_000) }).catch((e) => ({ text: () => e.message }))).text(); if (t.startsWith(atteso)) return `${t} ok`; await attesa(1500); if (k === 39) return `NON VA: ${t.slice(0, 200)}`; } };
  dico('pagina 3:', await leggi('/p3', 'uno|200'));
  metti('/p3.html', `<p>CAMBIATA ${nome}</p>`);
  const soloUna = new Map([['/p3.html', contenuti.get('/p3.html')]]);
  r = await cf.caricaFile(file, (p) => soloUna.get(p)); dico('una pagina cambiata, caricati', r.caricati);
  await cf.pubblica(modulo('due'), { jwt: r.jwt, messaggio: 'prova 2' });
  dico('pagina cambiata:', await leggi('/p3', 'due|200|<p>CAMBIATA')); dico('pagina non toccata:', await leggi('/p9', 'due|200'));
  await cf.pubblica(modulo('tre'), { messaggio: 'prova 3, solo programma' });
  dico('solo programma:', await leggi('/p3', 'tre|200|<p>CAMBIATA')); dico('pagina assente:', await leggi('/nonesiste', 'tre|404'));
  await cf.ripristina(v1);
  dico('ritorno indietro:', await leggi('/p3', 'uno|200|<p>pagina 3'), 'online = v1:', (await cf.versioneOnline()) === v1, 'ultima caricata diversa:', (await cf.ultimaCaricata()) !== v1);
} finally { await cf.elimina().then(() => dico('Worker di prova cancellato'), (e) => dico('NON cancellato', e.message)); }
