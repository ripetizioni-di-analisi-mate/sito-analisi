// I chiamanti passano solo i parametri del servizio da conservare. Le sessioni di
// pagamento e le altre informazioni dell'URL non vengono copiate nel selettore.
export function aggiornaLingueServizio(pagina, parametri, ancora = '') {
  for (const a of document.querySelectorAll('a[data-lingua]')) {
    const lingua = a.dataset.lingua;
    if (!['it', 'en', 'es', 'de', 'fr'].includes(lingua)) continue;
    const percorso = (lingua === 'it' ? '' : '/' + lingua) + pagina;
    const link = new URL(a.href);
    if (link.origin !== location.origin || link.pathname.replace(/(?:\.html|\/)$/, '') !== percorso) continue;
    link.search = parametri.toString();
    link.hash = ancora;
    a.setAttribute('href', link.pathname + link.search + link.hash);
    a.referrerPolicy = 'no-referrer';
  }
}
