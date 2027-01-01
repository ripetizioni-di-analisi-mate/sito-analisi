// La prova di Semrush è finita il 28/11/2026 e la sua pagina è stata tolta dalla dashboard (01/01/2027, richiesta di
// Carmine: «togli Semrush»). Resta solo il rimando dal vecchio indirizzo /admin/semrush.
export async function gestisciProvaSemrush(req, env, ctx, p) {
  return p === '/admin/semrush' ? Response.redirect(new URL(req.url).origin + '/admin/sito', 302) : null;
}
