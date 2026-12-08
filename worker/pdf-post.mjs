// PDF dei post di Instagram. Dall'08/12/2026 sera (richiesta di Carmine: «lascia tutti gratuiti i PDF») ogni account,
// anche gratuito, scarica tutti i post senza limite; serve solo l'iscrizione. Il limite di 5 post a scelta e lo sblocco
// «Tutti i PDF dei post» a 39 € (stessa giornata) sono stati tolti. La tabella post_scaricati resta con i dati già
// raccolti ma non viene più scritta.
import { POST_PDF } from '../src/data/post-instagram.ts';

const SLUG = new Set(POST_PDF.map((p) => p.slug));
export const postEsiste = (slug) => SLUG.has(slug);

export function creaTabellePdfPost(sql) {
  sql.exec(`CREATE TABLE IF NOT EXISTS post_scaricati (
    email TEXT NOT NULL, slug TEXT NOT NULL, creato TEXT NOT NULL, PRIMARY KEY (email, slug));`);
}

// Stato per la pagina /post-instagram: con l'account si scarica tutto.
export async function statoPdfPost(env, io) {
  return io ? { collegato: true, tutti: true } : { collegato: false };
}
