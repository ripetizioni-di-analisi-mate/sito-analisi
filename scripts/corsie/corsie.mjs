// Comandi delle corsie di pubblicazione (.github/workflows/pubblica.yml e completa.yml). Vedi LEGGIMI.md.
//   piano     decide la corsia e scrive corsie-piano.json
//   dopo      passi finali sulle sole pagine rifatte
//   programma mette online Worker e file di public/
//   pagine    mette online le pagine rifatte (più Worker e file di public/)
//   carica    prima della pubblicazione completa, carica i file nuovi senza cambiare il sito
//   completa  mette online il sito ricostruito per intero, tenendo le modifiche veloci più recenti
import { execFileSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { cloudflare, elencoDi, fileDi, impronta, indirizzo, leggiModulo, attesa } from './cloudflare.mjs';
import { impacchetta as prepara, impostazioniFile, leggiConfig } from './pacchetto.mjs';
import { piano, unita } from './piano.mjs';
import { baseCompleta, cambiatiFra, conLucchetto, elencoOnline, git, ordine, salvaStato, statoBreve } from './stato.mjs';

const RADICE = fileURLToPath(new URL('../..', import.meta.url));
process.chdir(RADICE);
const [comando] = process.argv.slice(2);
const PROVA = process.env.CORSIE_PROVA;                 // prova su un Worker separato
const A_VUOTO = process.env.CORSIE_A_VUOTO === '1';      // fa tutto tranne pubblicare
const SITO = process.env.CORSIE_SITO || 'https://ripetizionidianalisi.com';
const PIANO = 'corsie-piano.json', SCELTE = 'corsie-scelte.json', PACCHETTO = 'corsie-programma.bin';
const AGGIUNTE_GRANDI = 200; // oltre queste pagine nuove (una lingua, una materia) esce tutto insieme
const config = leggiConfig;
const NOME = PROVA ? `sito-analisi-${PROVA}` : config().name;
const uscita = (k, v) => { console.log(`${k}=${v}`); if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${k}=${v}\n`); };
const secondi = (da) => `${((Date.now() - da) / 1000).toFixed(1)} s`;
const leggi = (f) => JSON.parse(readFileSync(f, 'utf8'));

// ---------- pacchetto del programma ----------
const impacchetta = (cartella = '.') => prepara(cartella, join(RADICE, PACCHETTO));
// Il programma che va online è sempre il più recente fra questo commit e quello già pubblicato.
function programmaPiuRecente(stato, sha, n) {
  if (stato?.codice && stato.codice.ordine > n) {
    console.log(`Online c'è già un programma più recente (${stato.codice.sha.slice(0, 9)}): uso quello`);
    const dove = '/tmp/programma-recente';
    rmSync(dove, { recursive: true, force: true });
    git('fetch', '-q', '--depth=1', '--filter=blob:none', 'origin', stato.codice.sha);
    git('worktree', 'add', '-f', '--no-checkout', '--detach', dove, stato.codice.sha);
    const qui = (...a) => execFileSync('git', a, { cwd: dove, stdio: ['ignore', 'ignore', 'inherit'] });
    qui('sparse-checkout', 'set', '--no-cone', '/*', '!/src/content*/*', '/src/content*/studio-guidato', '!/public', '!/revisioni', '!/strumenti');
    qui('checkout', '-q', stato.codice.sha);
    const conf = config(dove);
    impacchetta(dove);
    git('worktree', 'remove', '--force', dove);
    return { codice: stato.codice, conf };
  }
  if (!existsSync(PACCHETTO)) impacchetta();
  return { codice: { sha, ordine: n }, conf: config() };
}

// Schede svolte oltre le gratuite, lette come ospite: devono mostrare l'invito all'acquisto al posto dello svolgimento.
const RISERVATE = ['/analisi-1/limiti/esercizi-svolti/6', '/fisica-1/cinematica-1d/esercizi-svolti/5', '/en/analisi-1/derivate/esercizi-svolti/7'];
async function controllaProtezioni() {
  let viste = 0;
  for (const p of RISERVATE) {
    const r = await fetch(SITO + p, { headers: { 'cache-control': 'no-cache', 'accept-language': p.startsWith('/en') ? 'en' : 'it' }, signal: AbortSignal.timeout(15_000) }).catch(() => null);
    if (!r?.ok) { await r?.body?.cancel(); continue; }
    viste++;
    if (!(await r.text()).includes('svolgimento-riservato')) return `la pagina riservata ${p} si legge senza acquisto`;
  }
  return viste ? '' : 'non riesco a controllare le pagine riservate';
}
async function controllaSito(altre = []) {
  // Due volte: subito, e di nuovo quando la versione nuova è arrivata in tutta la rete di Cloudflare.
  if (!PROVA) for (const pausa of [0, 6000]) { await attesa(pausa); const aperta = await controllaProtezioni(); if (aperta) return aperta; }
  for (const p of ['/', '/accedi', '/analisi-1', ...altre]) {
    let ultimo;
    for (let k = 0; k < 4; k++) {
      try {
        const r = await fetch(SITO + p, { headers: { 'cache-control': 'no-cache' }, signal: AbortSignal.timeout(15_000) });
        ultimo = r.status; await r.body?.cancel();
        if (r.status < 500) break;
      } catch (e) { ultimo = e.message; }
      await attesa(1500);
    }
    if (typeof ultimo !== 'number' || ultimo >= 500) return `la pagina ${p} risponde ${ultimo}`;
  }
  return '';
}

// Copia dell'intero sito ricostruito (artefatto `sito-completo`): si scarica solo se Cloudflare chiede file che qui non ci sono.
async function dallaCopia(run, percorsi) {
  const inizio = Date.now(), dove = '/tmp/copia-completa';
  rmSync(dove, { recursive: true, force: true }); mkdirSync(join(dove, 'dist'), { recursive: true });
  try { execFileSync('gh', ['run', 'download', String(run), '-R', process.env.GITHUB_REPOSITORY, '-n', 'sito-completo', '-D', dove], { stdio: 'inherit' }); }
  catch { return () => null; }
  writeFileSync(join(dove, 'elenco'), percorsi.filter(Boolean).map((a) => `./${decodeURIComponent(a.slice(1))}`).join('\n'));
  try { execFileSync('tar', ['-I', 'zstd', '-xf', join(dove, 'sito.tar.zst'), '-C', join(dove, 'dist'), '-T', join(dove, 'elenco')], { stdio: ['ignore', 'ignore', 'ignore'] }); } catch { /* qualche file può mancare */ }
  console.log(`  copia completa aperta in ${secondi(inizio)}`);
  return (a) => { const f = join(dove, 'dist', decodeURIComponent(a.slice(1))); return existsSync(f) ? readFileSync(f) : null; };
}

// Unico punto in cui il sito cambia.
async function mettiOnline({ tipo, sha, voci = {}, tolte = [], intero, leggiFile = () => null, altre = [], veloce = true, riallinea = false }) {
  const inizio = Date.now(), n = ordine(sha);
  if (!existsSync(PACCHETTO)) impacchetta(); // prima del blocco, per tenerlo chiuso il meno possibile
  const cf = cloudflare({ nome: NOME });
  return conLucchetto(async () => {
    const stato = statoBreve();
    const online = await cf.versioneOnline().catch((e) => { if (e.stato === 404) return null; throw e; });
    if (!intero && !stato) throw Object.assign(new Error('Prima serve una ricostruzione completa'), { serveCompleta: true });
    if (!intero && !riallinea && online !== stato.versione) throw Object.assign(new Error('Il sito è stato pubblicato per un’altra strada: serve una ricostruzione completa'), { serveCompleta: true });
    const { codice, conf } = programmaPiuRecente(stato, sha, n);
    const crons = conf.triggers?.crons ?? [], migrazioni = (conf.migrations ?? []).length;
    if (stato && stato.migrazioni !== migrazioni) throw new Error('È cambiato l’archivio (migrations in wrangler.jsonc): pubblicare una volta con «npx wrangler deploy»');

    let recenti = { ...(stato?.recenti ?? {}) }, file, base = stato?.base, daDichiarare = true;
    if (intero) {
      if (stato?.base && stato.base.ordine > n) { console.log('Online c’è già una ricostruzione più recente'); return null; }
      recenti = Object.fromEntries(Object.entries(recenti).filter(([, v]) => v[2] > n));
      base = { sha, ordine: n, run: Number(process.env.GITHUB_RUN_ID) };
      file = elencoOnline(intero, recenti);
    } else {
      // Cloudflare copia i file dall'ultima versione caricata: se non è quella online (dopo un ritorno indietro) si ridichiarano.
      const allineato = !riallinea && (await cf.ultimaCaricata()) === online;
      const soloProgramma = allineato && !Object.keys(voci).length && !tolte.length;
      const vecchio = soloProgramma ? {} : elencoOnline(baseCompleta(stato).file, recenti);
      let cambiate = 0;
      if (!soloProgramma && stato.base.ordine < n) {
        const aggiorna = (p, v) => {
          if (recenti[p] && recenti[p][2] > n) return;
          const ora = vecchio[p];
          if (v[0] ? ora?.[0] === v[0] : !ora) return;
          recenti[p] = [...v, n]; cambiate++;
        };
        for (const [p, v] of Object.entries(voci)) aggiorna(p, v);
        for (const p of tolte) aggiorna(p, [null, 0]);
      }
      file = elencoOnline(vecchio, recenti);
      daDichiarare = cambiate > 0 || !allineato;
      console.log(`File cambiati: ${cambiate}`);
    }
    const jwt = daDichiarare ? (await cf.caricaFile(file, leggiFile, { recupera: (p) => dallaCopia(base.run, p) })).jwt : undefined;
    const modulo = await leggiModulo(PACCHETTO);
    if (A_VUOTO) { console.log('Prova a vuoto: niente pubblicazione'); return null; }
    await cf.pubblica(modulo, { jwt, impostazioni: impostazioniFile(conf), messaggio: `${tipo} ${sha.slice(0, 9)}` });
    if (JSON.stringify(crons) !== JSON.stringify(stato?.crons ?? null) && !PROVA) await cf.orari(crons);
    const problema = await controllaSito(altre);
    if (problema && online) {
      await cf.ripristina(online);
      // Il ritorno indietro crea una pubblicazione nuova con la versione di prima: lo stato resta valido.
      throw new Error(`Dopo la pubblicazione ${problema}: rimessa online la versione precedente`);
    }
    const versione = await cf.versioneOnline();
    const piuRecente = (a, b) => (!a || b.ordine > a.ordine ? b : a);
    salvaStato({ v: 1, versione, base, codice, recenti, crons, migrazioni,
      veloce: veloce || intero ? piuRecente(stato?.veloce, { sha, ordine: n }) : stato.veloce,
      quando: new Date().toISOString(), tipo }, stato?._ref);
    console.log(`Online (${tipo}) in ${secondi(inizio)}: versione ${versione}`);
    return versione;
  });
}

// ---------- file di public/ ----------
function pubblici(p) {
  const voci = {}, dati = new Map();
  for (const f of p.pubblici) {
    const contenuto = execFileSync('git', ['show', `HEAD:public/${f}`], { maxBuffer: 1 << 28 });
    const a = indirizzo(f);
    voci[a] = [impronta(contenuto, f), contenuto.length]; dati.set(a, contenuto);
  }
  return { voci, dati, tolte: p.tolti.map(indirizzo) };
}

const comandi = {
  async piano() {
    const sha = git('rev-parse', 'HEAD');
    const stato = statoBreve();
    const esito = { sha, corsia: 'completa', programma: false };
    if (stato) {
      const cambiati = cambiatiFra(stato.veloce.sha, sha);
      const nuove = cambiati.filter(([s, f]) => s === 'A' && /^src\/content/.test(f)).length;
      Object.assign(esito, piano(RADICE, cambiati), { sha, da: stato.veloce.sha });
      if (nuove > AGGIUNTE_GRANDI) { esito.corsia = 'completa'; esito.motivi.push(`${nuove} contenuti nuovi: escono tutti insieme`); }
      // Il programma si confronta con quello online, non con le pagine: la dashboard non aspetta.
      if (stato.codice.sha !== sha) esito.programma = piano(RADICE, cambiatiFra(stato.codice.sha, sha)).programma;
      console.log(`${cambiati.length} file cambiati da ${stato.veloce.sha.slice(0, 9)}`);
    } else esito.motivi = ['manca l’elenco di ciò che è online'];
    writeFileSync(PIANO, JSON.stringify(esito));
    console.log(JSON.stringify({ ...esito, componenti: esito.componenti?.length, gruppi: esito.gruppi?.length, pubblici: esito.pubblici?.length }, null, 1));
    uscita('corsia', esito.corsia);
    uscita('programma', esito.programma || esito.pubblici?.length || esito.tolti?.length ? 'si' : 'no');
  },

  async programma() {
    const p = leggi(PIANO), { voci, dati, tolte } = pubblici({ pubblici: p.pubblici ?? [], tolti: p.tolti ?? [] });
    // Se mancano ancora delle pagine, il punto di ripresa resta indietro: lo sposta la corsia delle pagine.
    await mettiOnline({ tipo: 'programma', sha: p.sha, voci, tolte, leggiFile: (a) => dati.get(a), veloce: p.corsia === 'programma' });
  },

  // Date di modifica delle pagine senza rileggere tutta la storia: quelle dell'ultima ricostruzione, oggi per i file cambiati.
  async date() {
    const stato = statoBreve(), base = baseCompleta(stato), p = leggi(PIANO);
    mkdirSync('.corsie', { recursive: true });
    writeFileSync('.corsie/online.json', JSON.stringify(elencoOnline(base.file, stato.recenti)));
    if (base.date) writeFileSync('src/data/date-pagine.json', JSON.stringify(base.date));
    const { createHash } = await import('node:crypto');
    const date = leggi('src/data/date-pagine.json'), oggi = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
    for (const [s, f] of cambiatiFra(p.da, p.sha)) {
      if (s === 'D' || !/^src\/content[^/]*\/.*\.mdx?$/.test(f) || f.includes('/domande/')) continue;
      date[f] = { data: oggi, impronta: createHash('sha1').update(readFileSync(f)).digest('hex').slice(0, 12) };
    }
    writeFileSync('src/data/date-pagine.json', JSON.stringify(date));
  },

  async dopo() {
    const online = leggi('.corsie/online.json');
    const costruite = new Set([...fileDi('dist')].filter((f) => f.endsWith('.html') && !f.startsWith('vetrine/')));
    // Le anteprime per gli ospiti citano quante schede ha la materia: le pagine non rifatte si segnano con un file vuoto.
    const materie = new Set([...costruite].map((f) => f.match(/^((?:(?:en|es|de|fr)\/)?[a-z0-9-]+)\/[a-z0-9-]+\/[^/]/)?.[1]).filter(Boolean));
    const finte = [];
    for (const a of Object.keys(online)) {
      const f = decodeURIComponent(a.slice(1));
      if (!f.endsWith('.html') || costruite.has(f)) continue;
      const m = f.match(/^((?:(?:en|es|de|fr)\/)?[a-z0-9-]+)\/[a-z0-9-]+\/[^/]/)?.[1];
      if (!m || !materie.has(m)) continue;
      mkdirSync(dirname(join('dist', f)), { recursive: true });
      writeFileSync(join('dist', f), ''); finte.push(f);
    }
    execFileSync('node', ['scripts/vetrine.mjs'], { stdio: ['ignore', 'inherit', 'ignore'] });
    for (const f of finte) { rmSync(join('dist', f), { force: true }); rmSync(join('dist/vetrine', f), { force: true }); }
    // Collegamenti fra le lingue: restano solo quelli verso pagine che esistono.
    const esiste = (href) => { const p = new URL(href).pathname.replace(/^\/|\/$/g, ''); return !p || costruite.has(`${p}.html`) || costruite.has(`${p}/index.html`) || online[`/${p}.html`] || online[`/${p}/index.html`]; };
    for (const f of [...costruite].flatMap((x) => [x, `vetrine/${x}`])) {
      const pieno = join('dist', f);
      if (!existsSync(pieno)) continue;
      const html = readFileSync(pieno, 'utf8'), fine = html.indexOf('</head>');
      if (fine === -1 || !html.includes('</html>')) throw new Error(`Pagina incompleta: ${f}`);
      const testa = html.slice(0, fine).replace(/<link\b[^>]*rel="alternate"[^>]*hreflang="[^"]*"[^>]*>/g, (t) => (esiste(t.match(/href="([^"]+)"/)[1]) ? t : ''));
      if (testa.length !== fine) writeFileSync(pieno, testa + html.slice(fine));
    }
    // Immagini di anteprima dei link: si disegnano solo se ne manca qualcuna.
    const mancano = [...costruite].some((f) => { const og = readFileSync(join('dist', f), 'utf8').match(/<meta property="og:image" content="https:\/\/ripetizionidianalisi\.com(\/og\/[^"]+)"/)?.[1]; return og && !online[og]; });
    if (mancano) execFileSync('node', ['scripts/immagini-og.mjs'], { stdio: 'inherit' });
    const { raccogliVetrine } = await import('../raccogli-vetrine.mjs');
    raccogliVetrine('dist');
  },

  async pagine() {
    const p = leggi(PIANO), online = leggi('.corsie/online.json'), scelte = existsSync(SCELTE) ? leggi(SCELTE) : { ora: [], rimaste: 0 };
    const nuovi = await elencoDi('dist');
    const tolte = (p.tolti ?? []).map(indirizzo);
    // Dentro una cartella rifatta per intero, ciò che non c'è più va tolto anche dal sito.
    const rifatte = new Set(scelte.ora.map((x) => '/' + x.replace(/^\/+|\/+$/g, '')).filter((x) => unita(x) !== x).map(unita));
    for (const a of Object.keys(online)) { const u = unita(a.replace(/\.html$/, '')); if (a.endsWith('.html') && rifatte.has(u) && !nuovi[a]) tolte.push(a); }
    const voci = Object.fromEntries(Object.entries(nuovi).filter(([a, v]) => online[a]?.[0] !== v[0]));
    const altre = scelte.ora.slice(0, 3).map((x) => '/' + x.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '')).filter((x) => !x.startsWith('/dati-'));
    console.log(`Pagine rifatte ${scelte.ora.length}, file diversi da quelli online ${Object.keys(voci).length}, da togliere ${tolte.length}`);
    await mettiOnline({ tipo: 'pagine', sha: p.sha, voci, tolte, altre, leggiFile: (a) => { const f = join('dist', decodeURIComponent(a.slice(1))); return existsSync(f) ? readFileSync(f) : null; } });
    uscita('resto', scelte.rimaste > 0 || p.tutte ? 'subito' : p.resto ? 'notte' : 'no');
  },

  // La modifica grande resta in attesa della ricostruzione completa: le corsie veloci ripartono da qui.
  async rimanda() {
    const p = leggi(PIANO);
    if (!statoBreve()) return;
    await conLucchetto(async () => { const s = statoBreve(), n = ordine(p.sha); if (n > s.veloce.ordine) salvaStato({ ...s, veloce: { sha: p.sha, ordine: n } }, s._ref); });
  },

  // Rimette online l'ultimo sito conosciuto (elenco conservato e programma di main) dopo un ritorno indietro.
  async riallinea() {
    await mettiOnline({ tipo: 'riallinea', sha: git('rev-parse', 'HEAD'), riallinea: true, veloce: false });
  },

  async daFare() {
    const s = statoBreve(), sha = git('ls-remote', 'origin', 'refs/heads/main').split(/\s/)[0];
    uscita('sha', sha);
    uscita('serve', s?.base?.sha === sha ? 'no' : 'si');
  },

  async carica() {
    const file = await elencoDi('dist');
    writeFileSync('corsie-dist.json', JSON.stringify(file));
    const date = existsSync('src/data/date-pagine.json') ? leggi('src/data/date-pagine.json') : undefined;
    writeFileSync('stato-completo.json.gz', gzipSync(JSON.stringify({ file, date })));
    console.log(`${Object.keys(file).length} file, elenco di ${(statSync('stato-completo.json.gz').size / 1048576).toFixed(1)} MB`);
    await cloudflare({ nome: NOME }).caricaFile(file, (a) => readFileSync(join('dist', decodeURIComponent(a.slice(1)))));
  },
  async completa() {
    await mettiOnline({ tipo: 'completa', sha: git('rev-parse', 'HEAD'), intero: leggi('corsie-dist.json'),
      leggiFile: (a) => { const f = join('dist', decodeURIComponent(a.slice(1))); return existsSync(f) ? readFileSync(f) : null; } });
  },
  async impacchetta() { impacchetta(); },
  // Verifiche dei contenuti che la ricostruzione completa fa sempre: qui solo se la modifica li riguarda.
  async controlli() {
    const g = leggi(PIANO).gruppi ?? [];
    if (g.some((x) => x.includes('/analisi-3/'))) execFileSync('node', ['strumenti/verifica-analisi3.mjs'], { stdio: 'inherit' });
    if (g.some((x) => x.includes('/matematica-finanziaria/'))) execFileSync('node', ['strumenti/finanziaria/verifica.mjs'], { stdio: 'inherit' });
  },
};

try { await (comandi[comando] ?? (() => { throw new Error(`Comando sconosciuto: ${comando}`); }))(); }
catch (e) {
  console.error(`::error::${e.message}`);
  if (e.serveCompleta) uscita('resto', 'subito');
  process.exit(e.serveCompleta ? 3 : 1);
}
