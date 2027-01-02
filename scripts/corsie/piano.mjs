// Smistatore: dai file cambiati decide la corsia e, per la corsia delle pagine, quali pagine rifare e in che ordine.
//   niente    → note e strumenti: il sito non cambia
//   programma → solo worker/ e dati letti dal Worker: circa un minuto
//   pagine    → le pagine toccate, prima le più importanti; le altre (`resto`) le rifà la ricostruzione completa
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, normalize, relative } from 'node:path';

const LINGUE = ['en', 'es', 'de', 'fr'];
const CONTENUTI = /^src\/content(?:-(en|es|de|fr|us))?\/([^/]+)\/([^/.]+)(?:\/([^/.]+))?/;
// Capitoli copiati da un'altra materia prima della build (scripts/*-condivisi.mjs).
const CONDIVISI = [
  ['analisi-1/equazioni-differenziali', 'analisi-2/equazioni-differenziali'],
  ['analisi-1/numeri-complessi', 'algebra-lineare/numeri-complessi'],
  ...['successioni-e-serie-di-funzioni', 'serie-di-potenze', 'serie-di-fourier'].map((a) => [`analisi-2/${a}`, `analisi-3/${a}`]),
];
// Sezioni del capitolo che mostrano ogni raccolta di contenuti (senza voce qui: tutto il capitolo).
const SEZIONI = { teoria: ['/teoria'], svolti: ['/esercizi-svolti'], dafare: ['/esercizi'], domande: ['/domande'], eserciziario: ['/eserciziario'] };
// Script che partecipano alla costruzione delle pagine: gli altri in scripts/ sono strumenti di lavoro.
const SCRIPT_BUILD = /^scripts\/(vetrine|raccogli-vetrine|lingue|immagini-og|sitemap-verificata|scoperta-pagine|orientamento-bundle|[a-z0-9-]+-condivisi)\.mjs$/;
// Ordine di importanza delle pagine quando sono troppe per la corsia veloce.
export const MASSIMO_PAGINE = Number(process.env.CORSIE_MASSIMO_PAGINE) || 700;

function fileSotto(cartella) {
  if (!existsSync(cartella)) return [];
  return readdirSync(cartella, { withFileTypes: true }).flatMap((v) => {
    const p = join(cartella, v.name);
    return v.isDirectory() ? fileSotto(p) : [p];
  });
}

// Chi importa chi, letto dai sorgenti: serve a sapere quali pagine usano un componente o un file di dati.
export function grafo(radice) {
  const cartelle = ['src/pages', 'src/viste', 'src/components', 'src/layouts', 'src/lib', 'src/scripts', 'src/styles', 'src/plugins', 'src/data', 'worker'];
  const file = [...cartelle.flatMap((c) => fileSotto(join(radice, c))), join(radice, 'src/i18n.ts'), join(radice, 'src/content.config.ts')]
    .filter((f) => existsSync(f)).map((f) => relative(radice, f));
  const esiste = new Set(file);
  const risolvi = (da, a) => {
    const b = normalize(join(dirname(da), a.split('?')[0]));
    return [b, `${b}.ts`, `${b}.mjs`, `${b}.js`, `${b}.astro`, `${b}.json`, `${b}/index.ts`, `${b}/index.mjs`, b.replace(/\.js$/, '.ts')].find((x) => esiste.has(x));
  };
  const usatoDa = new Map();
  for (const f of file) {
    if (!/\.(astro|ts|mjs|js|css)$/.test(f)) continue;
    const testo = readFileSync(join(radice, f), 'utf8');
    for (const m of testo.matchAll(/(?:from\s*|import\s*\(?\s*|@import\s+|src=|new URL\(\s*)['"](\.{1,2}\/[^'"]+)['"]/g)) {
      const d = risolvi(f, m[1]);
      if (!d) continue;
      if (!usatoDa.has(d)) usatoDa.set(d, new Set());
      usatoDa.get(d).add(f);
    }
    for (const m of testo.matchAll(/import\.meta\.glob\(\s*['"](\.{1,2}\/[^'"]+)['"]/g)) {
      const fisso = normalize(join(dirname(f), m[1].split('*')[0]));
      for (const d of file) if (d.startsWith(fisso)) { if (!usatoDa.has(d)) usatoDa.set(d, new Set()); usatoDa.get(d).add(f); }
    }
  }
  return usatoDa;
}
function chiUsa(usatoDa, partenza) {
  const visti = new Set(partenza), coda = [...partenza];
  while (coda.length) for (const u of usatoDa.get(coda.pop()) ?? []) if (!visti.has(u)) { visti.add(u); coda.push(u); }
  return visti;
}

// `cambiati`: righe di «git diff --name-status --no-renames», per esempio ['M', 'worker/admin.mjs'].
export function piano(radice, cambiati) {
  const p = { corsia: 'niente', programma: false, pubblici: [], tolti: [], componenti: [], gruppi: [], tutte: false, resto: false, motivi: [] };
  const codice = new Set(), gruppi = new Set();
  const gruppo = (lingua, materia, argomento, raccolta) => {
    const pref = lingua ? `/${lingua}` : '';
    if (argomento) for (const capitolo of [`${materia}/${argomento}`, ...CONDIVISI.filter(([da]) => da === `${materia}/${argomento}`).map(([, a]) => a)])
      for (const sezione of SEZIONI[raccolta] ?? ['']) gruppi.add(`${pref}/${capitolo}${sezione}`);
    gruppi.add(`${pref}/${materia}#`); // solo le pagine generali della materia
  };
  for (const [stato, f] of cambiati) {
    let m;
    if (f.startsWith('public/')) (stato === 'D' ? p.tolti : p.pubblici).push(f.slice(7));
    else if (f.startsWith('worker/') || f === 'wrangler.jsonc') { p.programma = true; codice.add(f); }
    else if ((m = f.match(/^strumenti\/eserciziario\/corsi\/([^/]+)\/([^/.]+)/))) { for (const l of ['', ...LINGUE]) gruppo(l, m[1], m[2], 'eserciziario'); p.resto = true; }
    else if (/^(strumenti|revisioni|istruzioni-agenti|\.github|scripts\/corsie)\//.test(f) || /^[^/]+\.md$/.test(f) || ['.gitignore', 'package.json'].includes(f)) continue;
    else if (f.startsWith('scripts/') && !SCRIPT_BUILD.test(f)) continue;
    else if (f === 'src/data/date-pagine.json') continue;
    else if (/^src\/content[^/]*\/studio-guidato\//.test(f)) codice.add(f);
    else if ((m = f.match(CONTENUTI))) {
      const [, lingua, raccolta, materia, argomento] = m;
      if (raccolta === 'formulari') gruppi.add(`${lingua ? `/${lingua}` : ''}/formulari/${materia}`);
      else gruppo(lingua, materia, argomento, raccolta);
      p.resto = true; // ricerca, mappa del sito, indici dei teoremi
    } else if (/^src\/contenuti-integrativi\/analisi-2\/(it|en)\//.test(f)) { gruppo(f.includes('/en/') ? 'en' : '', 'analisi-2', 'equazioni-differenziali'); p.resto = true; }
    else if ((m = f.match(/^src\/data\/eserciziario\/([^/]+)\/([^/.]+)\.json$/))) { for (const l of ['', ...LINGUE]) gruppo(l, m[1], m[2], 'eserciziario'); p.resto = true; }
    else if (/^src\/(pages|viste|components|layouts|lib|scripts|styles|plugins|data)\//.test(f) || f === 'src/i18n.ts') codice.add(f);
    else { p.tutte = true; p.motivi.push(f); } // configurazione, dipendenze, script della build
  }
  if (codice.size) {
    const usati = chiUsa(grafo(radice), codice);
    if ([...usati].some((f) => f.startsWith('worker/'))) p.programma = true;
    p.componenti = [...usati].filter((f) => f.startsWith('src/pages/'));
    if ([...codice].some((f) => f.startsWith('src/plugins/')) || usati.has('src/content.config.ts')) { p.tutte = true; p.motivi.push('resa dei contenuti'); }
  }
  p.gruppi = [...gruppi];
  const pagine = p.tutte || p.componenti.length || p.gruppi.length;
  p.corsia = pagine ? 'pagine' : p.pubblici.length || p.tolti.length || p.programma ? 'programma' : 'niente';
  return p;
}

// Le pagine protette si raccolgono per cartella (scripts/raccogli-vetrine.mjs): si rifanno tutte insieme o nessuna.
export const unita = (p) => p.match(/^(\/(?:(?:en|es|de|fr)\/)?[^/]+\/[^/]+\/(?:teoria|esercizi|esercizi-svolti))\/[^/]+$/)?.[1] ?? p;

function importanza(pathname, rotta) {
  const seg = pathname.split('/').filter(Boolean);
  const lingua = LINGUE.includes(seg[0]) ? seg.shift() : seg[0] === 'us' ? 'us' : '';
  const peso = { '': 0, en: 1, es: 2, de: 2, fr: 2, us: 9 }[lingua];
  if (/^dati-/.test(seg[0] ?? '')) return 90 + peso;
  if (!/\[/.test(rotta)) return peso;                       // home, prezzi, account, prenotazioni…
  if (seg.length === 1) return 10 + peso;                   // pagina della materia
  if (!/\[argomento\]/.test(rotta)) return 20 + peso;       // sblocca, simulazione, pratica, videocorsi
  if (seg.length === 3) return 30 + peso;                   // teoria ed elenchi del capitolo
  return 50 + peso;                                         // pagine singole
}

// Sceglie fra tutte le pagine del sito quelle da rifare ora. `percorsi`: [{ pathname, rotta }].
export function scegli(piano, percorsi, massimo = MASSIMO_PAGINE) {
  const componenti = new Set(piano.componenti);
  const interi = piano.gruppi.filter((g) => !g.endsWith('#'));
  const generali = piano.gruppi.filter((g) => g.endsWith('#')).map((g) => g.slice(0, -1));
  const dati = new Set(interi.filter((g) => g.endsWith('/domande') || g.split('/').length < 4).map((g) => { const s = g.split('/').filter(Boolean); const l = LINGUE.includes(s[0]) ? s.shift() : ''; return `/dati-domande/${l ? `${l}/` : ''}${s[0]}.json`; }));
  const nelGruppo = (p) => interi.some((g) => p === g || p.startsWith(`${g}/`)) || dati.has(p)
    || generali.some((g) => p === g || (p.startsWith(`${g}/`) && !percorsoDiCapitolo(p, g)));
  const percorsoDiCapitolo = (p, g) => p.slice(g.length + 1).includes('/');
  const scelte = new Map();
  for (const { pathname, rotta } of percorsi) {
    const p = '/' + pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '');
    const contenuto = nelGruppo(p);
    if (!contenuto && !piano.tutte && !componenti.has(rotta)) continue;
    const u = unita(p);
    const voce = scelte.get(u) ?? { unita: u, pagine: [], ordine: Infinity };
    voce.pagine.push(pathname);
    // Una modifica ai contenuti viene prima di tutto: è la pagina che si sta aspettando.
    voce.ordine = Math.min(voce.ordine, contenuto ? -1 : importanza(p, rotta));
    scelte.set(u, voce);
  }
  const ordinate = [...scelte.values()].sort((a, b) => a.ordine - b.ordine || a.pagine.length - b.pagine.length || a.unita.localeCompare(b.unita));
  const ora = [], totale = ordinate.reduce((n, v) => n + v.pagine.length, 0);
  for (const v of ordinate) { if (ora.length && ora.length + v.pagine.length > massimo) continue; ora.push(...v.pagine); }
  return { ora: new Set(ora), totale, rimaste: totale - ora.length };
}
