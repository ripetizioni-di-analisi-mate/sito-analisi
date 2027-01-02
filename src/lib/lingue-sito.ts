import { coppieEserciziario } from './eserciziario';
import { VIDEOCORSI } from '../data/videocorsi';
import { STUDIO_GUIDATO } from '../data/studio-guidato.mjs';
import { FORMULARI_ES } from '../data/formulari';
import { MATERIE_ES_COMPLETE, PERCORSI_STUDIO_ES } from '../data/materiali-es.mjs';
import { RIPASSO, RIPASSO_OGGI } from '../data/livelli';
import { MATERIE } from '../data/materie';
import { MATERIE_DE, ARGOMENTI_DE, GRUPPI_DE, SOTTOGRUPPI_DE } from '../data/materie-de';
import { MATERIE_ES, ARGOMENTI_ES, GRUPPI_ES, SOTTOGRUPPI_ES } from '../data/materie-es';
import { MATERIE_FR, ARGOMENTI_FR, GRUPPI_FR, SOTTOGRUPPI_FR } from '../data/materie-fr';
import { CODICI_LINGUA, LINGUE_CATALOGO, prefissoLingua } from '../data/codici-lingua.mjs';

export type Lingua = (typeof CODICI_LINGUA)[number];
export type LinguaCatalogo = (typeof LINGUE_CATALOGO)[number];

export const LINGUE: { codice: Lingua; nome: string }[] = [
  { codice: 'it', nome: 'Italiano' },
  { codice: 'en', nome: 'English' },
  { codice: 'es', nome: 'Español' },
  { codice: 'de', nome: 'Deutsch' },
  { codice: 'fr', nome: 'Français' },
];

export const LOCALE = { it: 'it_IT', en: 'en_US', de: 'de_DE', es: 'es_ES', fr: 'fr_FR' };

export function linguaCatalogo(lingua: Lingua): lingua is LinguaCatalogo {
  return (LINGUE_CATALOGO as readonly Lingua[]).includes(lingua);
}

export function senzaLingua(path: string) {
  const normalizzato = path.replace(/\/(?:index\.html)$/, '/').replace(/\.html$/, '').replace(/\/$/, '');
  return normalizzato.slice(prefissoLingua(normalizzato).length) || '/';
}

export const nellaLingua = (lingua: Lingua, path: string) => lingua === 'it' ? path : `/${lingua}${path === '/' ? '' : path}`;

export const CATALOGHI_LOCALIZZATI = {
  de: { materie: MATERIE_DE, argomenti: ARGOMENTI_DE, gruppi: GRUPPI_DE, sottogruppi: SOTTOGRUPPI_DE },
  es: { materie: MATERIE_ES, argomenti: ARGOMENTI_ES, gruppi: GRUPPI_ES, sottogruppi: SOTTOGRUPPI_ES },
  fr: { materie: MATERIE_FR, argomenti: ARGOMENTI_FR, gruppi: GRUPPI_FR, sottogruppi: SOTTOGRUPPI_FR },
};

const pagineComuni = ['/', '/cerca', '/chi-sono', '/contatti', '/prezzi', '/accedi', '/account', '/reimposta-password'];
const lezioni: Record<LinguaCatalogo, string[]> = {
  de: ['/fisica-zero/lavoro-ed-energia/teoria'],
  es: ['/fisica-zero/lavoro-ed-energia/teoria', ...PERCORSI_STUDIO_ES],
  fr: ['/fisica-zero/lavoro-ed-energia/teoria'],
};
const pagine = Object.fromEntries(LINGUE_CATALOGO.map((lingua) => [lingua, new Set([
  ...pagineComuni,
  ...lezioni[lingua].filter((path) => MATERIE.some((m) => m.attiva && m.slug === path.split('/')[1])),
  ...MATERIE.filter((m) => m.attiva && Object.hasOwn(CATALOGHI_LOCALIZZATI[lingua].materie, m.slug)).map((m) => `/${m.slug}`),
])])) as Record<LinguaCatalogo, Set<string>>;

for (const path of ['/formulari', '/teoremi', '/definizioni', '/domande-a-tempo', '/acquisto',
  '/post-instagram', '/privacy', '/termini', '/rimborsi', '/recesso', '/corso-dal-vivo', '/corso-dal-vivo/iscrizione',
  '/pacchetti', '/videocorsi', ...VIDEOCORSI.map((v) => '/videocorsi/' + v.slug), '/invito', '/offerta', '/livelli-e-punti', '/lega', '/duelli', '/404',
  '/compatibilita', '/guida-esame', '/regalo', '/regalo/biglietto', '/prenota', '/prenota/confermata', '/prenota/gestisci', '/corsi-di-gruppo', '/corsi-di-gruppo/la-tua-iscrizione']) pagine.es.add(path);
for (const path of ['/materie', '/recensioni', '/gratis', '/ripetizioni-analisi', '/concorsi', '/concorsi/simulazione']) pagine.es.add(path);
for (const m of ['tolc-i', 'tolc-e', 'tolc-s', 'tiec', 'test-bocconi', 'matematica-concorsi', 'logica-concorsi']) {
  if (pagine.es.has('/' + m)) pagine.es.add(`/${m}/pratica`);
}
for (const m of MATERIE_ES_COMPLETE) {
  if (!pagine.es.has('/' + m)) continue;
  for (const path of [
    ...(MATERIE.some((x) => x.slug === m && x.prezzo) ? [`/${m}/sblocca`] : []),
    ...(Object.hasOwn(STUDIO_GUIDATO, m) ? [`/studio-guidato/${m}`] : []),
    ...(FORMULARI_ES.includes(m) ? [`/formulari/${m}`, `/formulari/${m}/stampa`] : []),
    `/${m}/teoremi`, `/${m}/simulazione`, `/${m}/esercizi-svolti-gratuiti`,
    `/${m}/${RIPASSO}/domande`, `/${m}/${RIPASSO_OGGI}/domande`,
  ]) pagine.es.add(path);
}
// Le tre edizioni condividono il piano dei percorsi.
// Gli eserciziari vengono registrati separatamente in base alle traduzioni disponibili.
for (const path of pagine.es) {
  pagine.de.add(path);
  pagine.fr.add(path);
}
pagine.fr.add('/orientamento');
for (const lingua of ['es', 'de', 'fr'] as const) {
  for (const { materia, argomento } of coppieEserciziario(lingua)) {
    if (pagine[lingua].has('/' + materia) && MATERIE_ES_COMPLETE.includes(materia)) {
      pagine[lingua].add(`/${materia}/${argomento}/eserciziario`);
    }
  }
}

export function paginaLocalizzata(lingua: LinguaCatalogo, path: string) {
  if (pagine[lingua].has(path)) return true;
  const voce = path.match(/^\/([a-z0-9-]+)\/([a-z0-9-]+)\/teoria\/[a-z0-9-]+$/);
  return Boolean(voce && MATERIE_ES_COMPLETE.includes(voce[1]) && pagine[lingua].has(`/${voce[1]}/${voce[2]}/teoria`));
}
export const lingueLocalizzate = (path: string) => LINGUE_CATALOGO.filter((lingua) => paginaLocalizzata(lingua, path));

// Una pagina priva di traduzione porta all'argomento o al corso corrispondente nel catalogo.
export function destinazioneLocalizzata(lingua: LinguaCatalogo, path: string) {
  if (paginaLocalizzata(lingua, path)) return nellaLingua(lingua, path);
  const [, materia, argomento] = path.split('/');
  const m = MATERIE.find((x) => x.slug === materia);
  if (!m || !paginaLocalizzata(lingua, `/${materia}`)) return nellaLingua(lingua, '/');
  return nellaLingua(lingua, `/${materia}${m.argomenti.some((a) => a.slug === argomento) ? `#${argomento}` : ''}`);
}
