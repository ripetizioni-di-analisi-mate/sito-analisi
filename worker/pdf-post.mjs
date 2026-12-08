// PDF dei post di Instagram: limite dei download con il solo account gratuito (08/12/2026, richiesta di Carmine).
// Ogni account gratuito scarica POST_GRATIS post a scelta fra tutti; scaricare di nuovo un post già preso non conta.
// Oltre il limite servono «Tutti i PDF dei post» (abilitazione CHIAVE_TUTTI_I_POST, 39 €) oppure una materia qualsiasi.
// La tabella tiene, per account, i post presi con l'account gratuito: serve solo a contare fino al limite.
import { POST_GRATIS, POST_PDF } from '../src/data/post-instagram.ts';

const SLUG = new Set(POST_PDF.map((p) => p.slug));
export const postEsiste = (slug) => SLUG.has(slug);
// Chi scarica senza limite: account GM e chi ha almeno un'abilitazione (una materia, un videocorso o tutti i post).
export const senzaLimite = (io) => Boolean(io?.gm || io?.materie?.length);

export function creaTabellePdfPost(sql) {
  sql.exec(`CREATE TABLE IF NOT EXISTS post_scaricati (
    email TEXT NOT NULL, slug TEXT NOT NULL, creato TEXT NOT NULL, PRIMARY KEY (email, slug));`);
}

export function archivioPdfPost(o, pathname, c) {
  const presi = () => o.righe('SELECT slug FROM post_scaricati WHERE email = ? ORDER BY creato', c.email).map((r) => r.slug);
  switch (pathname) {
    case '/post-stato':
      return { scaricati: presi() };
    case '/post-scarica': // segna il post, se c'è ancora posto: una transazione sola, così due richieste insieme non superano il limite
      return o.state.storage.transactionSync(() => {
        const elenco = presi();
        if (elenco.includes(c.slug)) return { ok: true, scaricati: elenco };
        if (elenco.length >= POST_GRATIS) return { ok: false, scaricati: elenco };
        if (c.prova) return { ok: true, scaricati: elenco }; // HEAD: si controlla senza segnare
        o.sql.exec('INSERT INTO post_scaricati (email, slug, creato) VALUES (?, ?, ?)', c.email, c.slug, new Date().toISOString());
        return { ok: true, scaricati: [...elenco, c.slug] };
      });
    default:
      return null;
  }
}

// Stato per la pagina /post-instagram: quanti download restano e quali post sono già stati presi.
export async function statoPdfPost(env, io, aDO) {
  if (!io) return { collegato: false, limite: POST_GRATIS };
  if (senzaLimite(io)) return { collegato: true, tutti: true, limite: POST_GRATIS };
  const { scaricati } = await aDO(env, '/post-stato', { email: io.email });
  return { collegato: true, tutti: false, limite: POST_GRATIS, scaricati, restano: Math.max(0, POST_GRATIS - scaricati.length) };
}
