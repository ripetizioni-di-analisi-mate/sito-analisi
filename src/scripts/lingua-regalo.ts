// Le pagine sono statiche. Trasferisci il solo codice ai link della stessa pagina nelle altre lingue.
export function mantieniCodiceRegalo() {
  const codice = new URLSearchParams(location.search).get('c');
  if (!codice) return;
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-lingua]')) {
    const url = new URL(link.href);
    if (url.origin !== location.origin || !/^\/(?:(?:en|es|de|fr)\/)?regalo(?:\/biglietto)?(?:\.html|\/)?$/.test(url.pathname)) continue;
    url.searchParams.set('c', codice);
    link.href = url.href;
  }
}
