// Pubblicazione su Cloudflare senza rileggere tutto il sito.
// Cloudflare vuole, a ogni versione, l'elenco completo «percorso → impronta» dei file. wrangler lo ricalcola leggendo
// ogni volta più di centomila file; qui l'elenco dell'ultima versione si conserva e si cambiano solo le voci toccate.
// https://developers.cloudflare.com/workers/static-assets/direct-upload/
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import blake3 from 'blake3-wasm';
import mime from 'mime';

const API = process.env.CLOUDFLARE_API_BASE || 'https://api.cloudflare.com/client/v4';
const ATTESA_GUASTO = Number(process.env.CORSIE_ATTESA_GUASTO) || 20_000;
const MASSIMO_FILE = 25 * 1024 * 1024;
export const attesa = (ms) => new Promise((ok) => setTimeout(ok, ms));

// Stessa impronta di wrangler: così i file già caricati non si caricano di nuovo.
export function impronta(contenuto, nome) {
  return blake3.hash(contenuto.toString('base64') + extname(nome).slice(1)).toString('hex').slice(0, 32);
}
export const indirizzo = (rel) => '/' + rel.replaceAll('\\', '/').split('/').map(encodeURIComponent).join('/');

export function* fileDi(cartella, rel = '') {
  for (const v of readdirSync(join(cartella, rel), { withFileTypes: true })) {
    const r = rel ? `${rel}/${v.name}` : v.name;
    if (v.isDirectory()) yield* fileDi(cartella, r);
    else if (v.isFile()) yield r;
  }
}
function voce(cartella, rel) {
  const contenuto = readFileSync(join(cartella, rel));
  if (contenuto.length > MASSIMO_FILE) throw new Error(`File oltre 25 MiB: ${rel}`);
  return [indirizzo(rel), impronta(contenuto, rel), contenuto.length];
}
if (!isMainThread && workerData?.corsie === 'impronte') parentPort.postMessage(workerData.file.map((f) => voce(workerData.cartella, f)));

// { percorso: [impronta, byte] } di una cartella, con tutti i processori.
export async function elencoDi(cartella) {
  const file = [...fileDi(cartella)];
  const n = file.length < 400 ? 1 : availableParallelism();
  if (n === 1) return Object.fromEntries(file.map((f) => voce(cartella, f)).map(([p, h, s]) => [p, [h, s]]));
  const parti = Array.from({ length: n }, (_, i) => file.filter((_, k) => k % n === i));
  const esiti = await Promise.all(parti.map((f) => new Promise((ok, no) => {
    const w = new Worker(fileURLToPath(import.meta.url), { workerData: { corsie: 'impronte', cartella, file: f } });
    w.once('message', ok); w.once('error', no);
  })));
  return Object.fromEntries(esiti.flat().map(([p, h, s]) => [p, [h, s]]));
}

export function cloudflare({ conto = process.env.CLOUDFLARE_ACCOUNT_ID, chiave = process.env.CLOUDFLARE_API_TOKEN, nome }) {
  if (!conto || !chiave) throw new Error('Mancano CLOUDFLARE_ACCOUNT_ID o CLOUDFLARE_API_TOKEN');
  const base = `/accounts/${conto}/workers`;
  async function chiama(percorso, { tentativi = 5, autorizzazione = chiave, corpo, ...opzioni } = {}) {
    for (let k = 1; ; k++) {
      let risposta, dati, errore;
      try {
        risposta = await fetch(API + percorso, { ...opzioni, body: typeof corpo === 'function' ? corpo() : corpo,
          headers: { Authorization: `Bearer ${autorizzazione}`, ...opzioni.headers }, signal: AbortSignal.timeout(120_000) });
        dati = await risposta.json().catch(() => null);
        if (risposta.ok && dati?.success !== false) return dati?.result ?? dati;
        errore = new Error(`Cloudflare ${risposta.status} su ${percorso.replace(conto, '…').split('?')[0]}: ${JSON.stringify(dati?.errors ?? null)?.slice(0, 600)}`);
        errore.stato = risposta.status;
      } catch (e) { errore = e; }
      const riprova = !risposta || risposta.status === 429 || risposta.status >= 500;
      if (!riprova || k >= tentativi) throw errore;
      const pausa = Number(risposta?.headers.get('retry-after')) * 1000 || 1000 * 2 ** (k - 1);
      console.log(`  riprovo fra ${Math.round(pausa / 1000)} s (${errore.message.slice(0, 120)})`);
      await attesa(pausa);
    }
  }
  const segno = (jwt) => { try { return JSON.parse(Buffer.from(jwt.split('.')[1], 'base64').toString()); } catch { return {}; } };

  async function carica(sessione, perImpronta, leggi, contemporanei, inizio) {
    const diretto = segno(sessione.jwt), singoli = diretto.wrangler_single_asset_uploads === true;
    const gruppi = singoli ? sessione.buckets.flat().map((h) => [h]) : sessione.buckets;
    const quanti = singoli ? Math.max(1, Math.floor(Number(diretto.edge_kv_upload_concurrency)) || 20) : contemporanei;
    const totale = gruppi.reduce((n, g) => n + g.length, 0);
    const tipo = (p) => { const t = mime.getType(p); return !t ? 'application/null' : t.startsWith('text/') ? `${t}; charset=utf-8` : t; };
    // Se Cloudflare si inceppa (errori 500, permesso scaduto) il giro si chiude qui e il prossimo riparte da ciò che manca.
    let jwt = '', k = 0, fatti = 0, detto = Date.now(), guasto = null;
    await Promise.all(Array.from({ length: Math.min(quanti, gruppi.length) }, async () => {
      while (k < gruppi.length && !guasto) try {
        const gruppo = gruppi[k++].map((h) => { const p = perImpronta.get(h); return { h, dati: leggi(p), tipo: tipo(p) }; });
        const r = singoli
          ? await chiama(`${base}/assets/upload/${gruppo[0].h}`, { method: 'POST', autorizzazione: sessione.jwt, headers: { 'Content-Type': gruppo[0].tipo }, corpo: gruppo[0].dati })
          : await chiama(`${base}/assets/upload?base64=true`, { method: 'POST', autorizzazione: sessione.jwt, corpo: () => {
            const f = new FormData();
            for (const g of gruppo) f.append(g.h, new File([g.dati.toString('base64')], g.h, { type: g.tipo }), g.h);
            return f;
          } });
        if (r?.jwt) jwt = r.jwt;
        fatti += gruppo.length;
        if (Date.now() - detto > 30_000) { detto = Date.now(); console.log(`  caricati ${fatti} di ${totale}`); }
      } catch (e) {
        if (e.stato && e.stato !== 401 && e.stato < 429) throw e; // richiesta sbagliata: riprovare non serve
        guasto ??= e;
      }
    }));
    if (guasto) { console.log(`  interrotto dopo ${fatti} file di ${totale} (${guasto.message.slice(0, 140)}): riprendo fra 20 s`); await attesa(ATTESA_GUASTO); return ''; }
    if (!jwt) throw new Error('Caricamento senza conferma finale');
    console.log(`  caricati ${fatti} file in ${((Date.now() - inizio) / 1000).toFixed(1)} s`);
    return jwt;
  }

  return {
    chiama, base,
    // Dichiara l'elenco completo e carica solo i file che Cloudflare non ha. `leggi(percorso)` restituisce il file locale,
    // `recupera(percorsi)` prepara un lettore per quelli che qui non ci sono.
    // Dopo un caricamento grande Cloudflare può perdere una parte dei file senza segnalarlo (02/01/2027: 28.987 caricati,
    // 9.683 ancora mancanti al controllo, poi 3.324): si ripete finché non ne manca più nessuno.
    async caricaFile(file, leggi, { contemporanei = 4, recupera, giri = 12 } = {}) {
      const manifest = Object.fromEntries(Object.entries(file).map(([p, [hash, size]]) => [p, { hash, size }]));
      const perImpronta = new Map(Object.entries(file).map(([p, [h]]) => [h, p]));
      // Si carica solo un contenuto che corrisponde all'impronta dichiarata: qui può esserci una versione più vecchia dello stesso file.
      const giusto = (leggi) => (p) => { const d = leggi?.(p); return d && impronta(d, p) === file[p][0] ? d : null; };
      leggi = giusto(leggi);
      let caricati = 0, jwt = '', riserva, chiesti = [];
      for (let giro = 1; giro <= giri; giro++) {
        const inizio = Date.now();
        const sessione = await chiama(`${base}/scripts/${nome}/assets-upload-session`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, corpo: JSON.stringify({ manifest }) });
        chiesti = (sessione.buckets ?? []).flat();
        console.log(`  elenco di ${Object.keys(file).length} file accettato in ${((Date.now() - inizio) / 1000).toFixed(1)} s, da caricare ${chiesti.length}${giro > 1 ? ` (controllo ${giro - 1})` : ''}`);
        if (!chiesti.length) {
          if (!sessione.jwt) throw new Error('Cloudflare non ha dato il permesso di completare');
          return { jwt: sessione.jwt, caricati };
        }
        const assenti = chiesti.map((h) => perImpronta.get(h)).filter((p) => !p || !(leggi(p) ?? riserva?.(p)));
        if (assenti.length) {
          if (recupera && !riserva) { console.log(`  ${assenti.length} file non sono qui: li prendo dalla copia completa`); riserva = giusto(await recupera(assenti)); }
          const ancora = assenti.filter((p) => !p || !riserva?.(p));
          if (ancora.length) throw Object.assign(new Error(`Cloudflare chiede ${ancora.length} file che non si trovano, per esempio ${ancora[0]}`), { serveCompleta: true });
        }
        jwt = await carica(sessione, perImpronta, (p) => leggi(p) ?? riserva?.(p), contemporanei, inizio);
        caricati += chiesti.length;
      }
      // Pochi file richiesti ogni volta non sono una perdita: l'ultimo caricamento è confermato e basta.
      if (jwt && chiesti.length <= 50) return { jwt, caricati };
      throw new Error(`Dopo ${giri} giri a Cloudflare mancano ancora ${chiesti.length} file: non pubblico`);
    },
    // Mette online il programma (Worker). Con jwt usa i file appena dichiarati, senza jwt tiene quelli già online
    // con le loro impostazioni (keep_assets). `impostazioni` viene da impostazioniFile() in pacchetto.mjs.
    async pubblica(modulo, { jwt, impostazioni, messaggio = '' } = {}) {
      const dati = JSON.parse(modulo.get('metadata'));
      if (impostazioni?.run_worker_first !== true) throw new Error('Mancano le impostazioni di protezione delle pagine: non pubblico');
      if (jwt) { dati.assets = { jwt, config: impostazioni }; delete dati.keep_assets; }
      else { delete dati.assets; dati.keep_assets = true; }
      // I segreti (password, chiavi) restano quelli già salvati su Cloudflare.
      dati.keep_bindings = [...new Set([...(dati.keep_bindings ?? []), 'secret_text', 'secret_key'])];
      dati.annotations = { 'workers/message': messaggio.slice(0, 100) };
      modulo.set('metadata', JSON.stringify(dati));
      const esiste = await chiama(`${base}/scripts/${nome}/deployments`).then((r) => r.deployments?.length > 0, (e) => { if (e.stato === 404) return false; throw e; });
      if (!esiste) return void await chiama(`${base}/scripts/${nome}?excludeScript=true`, { method: 'PUT', corpo: () => modulo, tentativi: 3 });
      // Prima si carica la versione senza attivarla, si legge come la vede Cloudflare e solo se è protetta va online.
      const { id } = await chiama(`${base}/scripts/${nome}/versions`, { method: 'POST', corpo: () => modulo, tentativi: 3 });
      // Appena caricata, la versione può non essere ancora leggibile (404 per qualche secondo).
      let file;
      for (let k = 0; k < 30 && !file; k++) {
        file = await chiama(`${base}/scripts/${nome}/versions/${id}`).then((r) => r.resources?.script_runtime?.assets, (e) => { if (e.stato === 404) return null; throw e; });
        if (!file) await attesa(1000);
      }
      if (file?.raw_run_worker_first !== true || file?.serve_directly !== false) throw new Error(`La versione ${id} lascerebbe aperte le pagine riservate (${JSON.stringify(file)}): non è andata online`);
      await this.ripristina(id, messaggio);
      return id;
    },
    async versioneOnline() {
      const r = await chiama(`${base}/scripts/${nome}/deployments`);
      const versioni = r.deployments?.[0]?.versions ?? [];
      return versioni.length === 1 ? versioni[0].version_id : null;
    },
    async ultimaCaricata() {
      const r = await chiama(`${base}/scripts/${nome}/versions?per_page=5`);
      return [...(r.items ?? [])].sort((a, b) => b.number - a.number)[0]?.id ?? null;
    },
    // Attiva una versione già caricata: quella nuova oppure, per tornare indietro, una precedente.
    async ripristina(versione, messaggio = 'Ritorno automatico alla versione precedente') {
      return chiama(`${base}/scripts/${nome}/deployments`, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        corpo: JSON.stringify({ strategy: 'percentage', versions: [{ version_id: versione, percentage: 100 }], annotations: { 'workers/message': messaggio.slice(0, 100) } }) });
    },
    async orari(crons) {
      return chiama(`${base}/scripts/${nome}/schedules`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, corpo: JSON.stringify(crons.map((cron) => ({ cron }))) });
    },
    elimina: () => chiama(`${base}/scripts/${nome}?force=true`, { method: 'DELETE' }),
  };
}

// Il pacchetto prodotto da «wrangler deploy --dry-run --outfile» è un modulo multipart già pronto per l'API.
export async function leggiModulo(file) {
  const dati = readFileSync(file);
  const limite = dati.subarray(0, 200).toString('latin1').match(/^--([^\r\n]+)/)?.[1];
  if (!limite) throw new Error(`Pacchetto del programma non riconosciuto: ${file}`);
  const modulo = await new Response(dati, { headers: { 'Content-Type': `multipart/form-data; boundary=${limite}` } }).formData();
  // wrangler non carica la mappa dei sorgenti (25 MB): serve solo per le prove in locale.
  for (const k of [...modulo.keys()]) if (k.endsWith('.map')) modulo.delete(k);
  return modulo;
}
