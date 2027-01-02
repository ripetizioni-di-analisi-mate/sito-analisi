// Le chiavi sono condivise con lo script che raccoglie le sole pagine di anteprima.
// La lettura non ha accesso al percorso della pagina integrale.
export function indirizzoVetrina(percorso) {
  const m = percorso.match(/^\/vetrine\/((?:(?:en|es|de|fr)\/)?[a-z0-9-]+\/[a-z0-9-]+\/(?:teoria|esercizi|esercizi-svolti))\/([a-z0-9-]+)$/);
  return m ? { base: '/dati-vetrine/' + m[1], id: m[2] } : null;
}

async function leggi(assets, percorso, id) {
  // Leggiamo sempre il JSON completo, anche per HEAD o richieste con Range.
  const r = await assets.fetch(new Request('https://interno' + percorso));
  if (!r.ok || !r.headers.get('content-type')?.includes('application/json')) {
    await r.body?.cancel();
    return null;
  }
  const dati = await r.json();
  return dati && Object.hasOwn(dati, id) ? dati[id] : null;
}

async function leggiRaccolta(assets, { base, id }) {
  const html = await leggi(assets, base + '.json', id);
  return Number.isSafeInteger(html) && html > 0 ? leggi(assets, base + '-' + html + '.json', id) : html;
}

export async function leggiVetrina(assets, metodo, percorso) {
  const voce = indirizzoVetrina(percorso);
  if (!voce) return null;
  const html = await leggiRaccolta(assets, voce);
  if (typeof html !== 'string') return null;
  return new Response(metodo === 'HEAD' ? null : html, {
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, no-store' },
  });
}

// Pagine singole degli esercizi da fare (/<materia>/<argomento>/esercizi/<n>), raccolte per capitolo da
// scripts/raccogli-vetrine.mjs: una pagina per file portava il sito vicino ai 100.000 file ammessi da Cloudflare.
// Stanno sotto /dati-vetrine/, che il Worker rifiuta sempre al pubblico, perché contengono le soluzioni.
export function indirizzoEsercizio(percorso) {
  const m = percorso.match(/^\/((?!us\/|vetrine\/)(?:(?:en|es|de|fr)\/)?[a-z0-9-]+\/[a-z0-9-]+\/esercizi)\/(\d+)$/);
  return m ? { base: '/dati-vetrine/intere/' + m[1], id: m[2] } : null;
}

// Stesso contratto di env.ASSETS: cambia solo la lettura delle pagine raccolte. L'accesso si decide prima, nel Worker.
export function conPagineRaccolte(assets) {
  return {
    async fetch(richiesta, opzioni) {
      const req = opzioni || typeof richiesta === 'string' ? new Request(richiesta, opzioni) : richiesta;
      if (req.method !== 'GET' && req.method !== 'HEAD') return assets.fetch(req);
      const url = new URL(req.url);
      const voce = indirizzoEsercizio(url.pathname.replace(/(?:\.html|\/)$/, ''));
      const html = voce && await leggiRaccolta(assets, voce);
      if (typeof html !== 'string') return assets.fetch(req);
      // Come fa Cloudflare con le pagine vere: un solo indirizzo, senza .html e senza barra finale.
      if (/(?:\.html|\/)$/.test(url.pathname))
        return new Response(null, { status: 307, headers: { location: url.pathname.replace(/(?:\.html|\/)$/, '') + url.search } });
      return new Response(req.method === 'HEAD' ? null : html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
    },
  };
}
