// Catalogo del «Percorso verso l'esame» (anteprima del 28/11/2026, richiesta di Carmine): per una materia,
// i capitoli con le schede svolte vere (titolo, numero di esercizi, scheda aperta o riservata), i conteggi di
// esercizi da fare e domande a tempo, il prezzo e gli sconti in vigore. Lo legge src/scripts/percorso-esame/percorso.mjs.
// Tutti i numeri mostrati allo studente vengono da qui: nessuna cifra è scritta a mano nel codice del percorso.
// Per ogni capitolo anche i paragrafi della teoria e le voci (definizioni e teoremi, con i nomi alternativi):
// lo studente può cercare una voce del suo programma (Carmine, 29/11/2026).
// La guida vale per ogni materia a pagamento, con domande diverse secondo l'area (campo `tipo`):
//   esame     Università e Semestre filtro: crediti, corso di laurea, appello; basi lette dallo Studio guidato
//   verifica  Superiori (Matematica e Fisica): verifica, interrogazione, recupero, maturità (solo 5° anno)
//   test      test di ingresso · concorso: materie per concorsi · precorso: prima dell'inizio dei corsi
import { catalogoGuida } from '../../../data/guida-esame.mjs';
import { materieL } from '../../../i18n';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { MATERIE } from '../../../data/materie';
import PREZZI from '../../../data/prezzi.json';
import { SCONTO_BENVENUTO } from '../../../data/benvenuto';
import { schedeLibere } from '../../../data/schede-libere.mjs';
import { STUDIO_GUIDATO } from '../../../data/studio-guidato.mjs';
import { LEZIONI } from '../../../data/lezioni';
import { ALIAS } from '../../../data/alias-teoremi';
import { sezioniTeoria } from '../../../lib/catalogo-compatibilita';
import { indiceAnalitico } from '../../../lib/indice-analitico';

const prezzi = PREZZI as Record<string, number>;
const conPercorso = () => MATERIE.filter((m) => m.attiva && m.argomenti.length >= 3 && prezzi[m.slug] > 0);
const TIPO_PER_GRUPPO: Record<string, string> = { 'Università': 'esame', 'Semestre filtro': 'esame', Superiori: 'verifica', Concorsi: 'concorso' };
const tipoDi = (m: { slug: string; gruppo: string }) => (m.slug === 'precorso' ? 'precorso' : TIPO_PER_GRUPPO[m.gruppo] ?? 'test');
// Il semestre filtro è l'ingresso a tre corsi di laurea: si propongono quelli al posto dell'elenco generale.
const CORSI_SEMESTRE_FILTRO = {
  fr: [['medicina', 'Médecine et chirurgie'], ['odontoiatria', 'Odontologie et prothèse dentaire'], ['veterinaria', 'Médecine vétérinaire']],
  de: [['medicina', 'Humanmedizin'], ['odontoiatria', 'Zahnmedizin und Zahnprothetik'], ['veterinaria', 'Tiermedizin']],
  en: [['medicina', 'Medicine and Surgery'], ['odontoiatria', 'Dentistry and Prosthodontics'], ['veterinaria', 'Veterinary Medicine']],
  es: [['medicina', 'Medicina y Cirugía'], ['odontoiatria', 'Odontología y Prótesis Dental'], ['veterinaria', 'Veterinaria']],
  it: [['medicina', 'Medicina e Chirurgia'], ['odontoiatria', 'Odontoiatria e Protesi dentaria'], ['veterinaria', 'Medicina veterinaria']],
};
const QUANTE_BASI = 5;

// Le basi più richieste dai capitoli della materia, dalla più frequente. Un riferimento senza barra è un capitolo
// del Precorso; «materia/capitolo» è un capitolo di un'altra materia, e nel nome si dice quale.
function basiRichieste(materie: typeof MATERIE, dipendenze?: Record<string, { basi?: string[] }>) {
  const conto = new Map<string, number>();
  for (const d of Object.values(dipendenze ?? {})) for (const b of d.basi ?? []) conto.set(b, (conto.get(b) ?? 0) + 1);
  return [...conto.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([rif]) => {
      const [materia, capitolo] = rif.includes('/') ? rif.split('/') : ['precorso', rif];
      const m = materie.find((x) => x.slug === materia);
      const a = m?.argomenti.find((x) => x.slug === capitolo);
      return a && m ? { k: rif.replace('/', '--'), nome: materia === 'precorso' ? a.titolo : `${a.titolo} (${m.breve})` } : null;
    })
    .filter((x): x is { k: string; nome: string } => Boolean(x))
    .slice(0, QUANTE_BASI);
}

const lingue = ['it', 'en', 'es', 'de', 'fr'] as const;
export const getStaticPaths = () => conPercorso().flatMap((m) => lingue.map((lingua) => ({
  params: { materia: catalogoGuida(lingua, m.slug) },
  props: { lingua, slug: m.slug },
})));

export const GET: APIRoute = async ({ props }) => {
  const { lingua, slug } = props as { lingua: typeof lingue[number]; slug: string };
  const materie = materieL(lingua);
  const m = materie.find((x) => x.slug === slug)!;
  // La classificazione per area usa sempre le chiavi italiane. Solo i titoli cambiano.
  const originale = conPercorso().find((x) => x.slug === slug)!;
  const del = (id: string) => id.startsWith(`${m.slug}/`);
  const svolti = (await getCollection(lingua === 'fr' ? 'svolti_fr' : lingua === 'de' ? 'svolti_de' : lingua === 'en' ? 'svolti_en' : lingua === 'es' ? 'svolti_es' : 'svolti')).filter((v) => del(v.id));
  const dafare = (await getCollection(lingua === 'fr' ? 'dafare_fr' : lingua === 'de' ? 'dafare_de' : lingua === 'en' ? 'dafare_en' : lingua === 'es' ? 'dafare_es' : 'dafare')).filter((v) => del(v.id));
  const domande = (await getCollection(lingua === 'fr' ? 'domande_fr' : lingua === 'de' ? 'domande_de' : lingua === 'en' ? 'domande_en' : lingua === 'es' ? 'domande_es' : 'domande')).filter((v) => del(v.id));
  const teoria = new Map((await getCollection(lingua === 'fr' ? 'teoria_fr' : lingua === 'de' ? 'teoria_de' : lingua === 'en' ? 'teoria_en' : lingua === 'es' ? 'teoria_es' : 'teoria')).map((v) => [v.id, v.body || '']));
  const indice = await indiceAnalitico(lingua, m.slug, m.argomenti.map((a) => a.slug));
  const dipendenze = (STUDIO_GUIDATO as Record<string, { dipendenze: Record<string, { interni: string[]; basi?: string[] }> }>)[m.slug]?.dipendenze;
  const capitoli = m.argomenti.map((a) => {
    const base = `${m.slug}/${a.slug}/`;
    const libere = schedeLibere(m.slug, a.slug);
    const schede = svolti
      .filter((v) => v.id.startsWith(base))
      .map((v) => ({ n: Number(v.id.slice(base.length)), v }))
      .sort((x, y) => x.n - y.n)
      .map(({ n, v }) => ({
        n,
        t: v.data.titolo,
        // Aperta: segnata «gratis» nel file oppure fra le prime schede libere del capitolo.
        g: v.data.gratis || n <= libere ? 1 : 0,
        e: (v.body ?? '').match(/^## /gm)?.length ?? 0,
      }));
    return {
      slug: a.slug,
      nome: a.breve,
      titolo: a.titolo,
      schede,
      teoria: sezioniTeoria(teoria.get(`${m.slug}/${a.slug}`) || '').map((z) => z.titolo),
      voci: (indice.find((x) => x.argomento === a.slug)?.voci || []).map((v) => {
        const alias = lingua === 'it' && ALIAS[v.titolo.toLowerCase()];
        return alias ? { t: v.titolo, a: alias } : { t: v.titolo };
      }),
      dafare: dafare.filter((v) => v.id.startsWith(base)).length,
      domande: domande.filter((v) => v.id.startsWith(base)).length,
      dipende: dipendenze?.[a.slug]?.interni ?? [],
    };
  });
  return Response.json({
    slug: m.slug,
    nome: m.breve,
    titolo: m.titolo,
    prezzo: prezzi[m.slug],
    benvenuto: SCONTO_BENVENUTO,
    lezione: LEZIONI.prezzo,
    lezioneMinuti: LEZIONI.durata,
    studioGuidato: Boolean(dipendenze),
    tipo: tipoDi(originale),
    // Per i testi delle superiori («Voto di matematica nell'ultima pagella») e la maturità del quinto anno.
    disciplina: /^fisica/.test(m.slug) ? 'fisica' : 'matematica',
    maturita: tipoDi(originale) === 'verifica' && /-5$/.test(m.slug),
    corsi: originale.gruppo === 'Semestre filtro' ? CORSI_SEMESTRE_FILTRO[lingua] : [],
    prerequisiti: tipoDi(originale) === 'esame' ? basiRichieste(materie, dipendenze) : [],
    capitoli,
  });
};
