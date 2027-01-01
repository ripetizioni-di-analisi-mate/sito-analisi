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

export async function leggiVetrina(assets, metodo, percorso) {
  const voce = indirizzoVetrina(percorso);
  if (!voce) return null;
  const { base, id } = voce;
  let html = await leggi(assets, base + '.json', id);
  if (Number.isSafeInteger(html) && html > 0) html = await leggi(assets, base + '-' + html + '.json', id);
  if (typeof html !== 'string') return null;
  return new Response(metodo === 'HEAD' ? null : html, {
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, no-store' },
  });
}
