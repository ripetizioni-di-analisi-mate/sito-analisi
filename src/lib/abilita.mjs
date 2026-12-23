// Grafico «Abilità e argomenti» in home (src/components/RadarStudente.astro).
// Conti puri, senza pagina né rete: i totali della materia li scrive la build (schede, esercizi con la verifica
// della risposta, domande a tempo di ogni capitolo), ciò che ha fatto lo studente arriva da /api/abilita.
//
// Totali di una materia: { s: slug, t: titolo, c: colore, pd: prefisso delle pagine delle domande,
//   a: [{ s: slug, b: nome breve, t: 1 se la teoria c'è, sv: schede svolte, ve: esercizi verificabili, d: domande a tempo }] }
// Fatti di una materia:  { argomenti: { slug: { teoria, schede, esercizi, domande, f } }, risposte, corrette, veloci, giorni, ultimo, f }
//
// Freschezza (23/12/2026, regola «A» scelta da Carmine: l'esagono si restringe nel tempo e ricresce con lo studio).
// I conteggi «da sempre» restano e servono per le frasi e per i collegamenti. Accanto a loro l'archivio manda i pesi
// freschi `f`: ogni capitolo letto, scheda aperta, esercizio risolto e domanda indovinata vale 1 per FRESCHEZZA.pieno
// giorni dall'ultima volta, poi il suo peso si dimezza ogni FRESCHEZZA.meta giorni. Riaprire o rifare riporta il peso a 1.
//   f di un capitolo: { teoria: peso, schede: somma dei pesi, esercizi: somma, domande: somma }
//   f della materia:  { risposte, corrette, veloci: somme pesate per giorno; ultima, ultimaOk: peso dell'ultima risposta e dell'ultima corretta }
// Senza `f` (dati vecchi, prove) i conti sono quelli da sempre.

/** Giorni di studio, nelle ultime due settimane, con cui la costanza è piena. */
export const GIORNI_PIENI = 10;

/** Giorni in cui una cosa fatta conta per intero, e giorni in cui poi il suo peso si dimezza. */
export const FRESCHEZZA = { pieno: 7, meta: 21 };
/** Peso di una cosa fatta `eta` giorni fa. */
export const peso = (eta) => (eta > FRESCHEZZA.pieno ? Math.pow(0.5, (eta - FRESCHEZZA.pieno) / FRESCHEZZA.meta) : 1);

const VUOTO = { teoria: false, schede: 0, esercizi: 0, domande: 0 };
const quota = (fatti, totale) => (totale > 0 ? Math.min(Math.max(fatti, 0), totale) / totale : 0);
const fattiDi = (fatti, slug) => fatti?.argomenti?.[slug] || VUOTO;
// Quanto vale oggi ciò che è stato fatto in un capitolo: il peso fresco se l'archivio lo manda, altrimenti il conto da sempre.
const valeOggi = (fatti, slug, chiave) => {
  const v = fattiDi(fatti, slug);
  if (v.f) return Number(v.f[chiave]) || 0;
  return chiave === 'teoria' ? (v.teoria ? 1 : 0) : v[chiave] || 0;
};

/** Gli stessi fatti senza i pesi freschi: i conti «da sempre», per sapere se un valore è sceso con il tempo. */
export function daSempre(fatti) {
  if (!fatti) return fatti;
  const argomenti = Object.fromEntries(Object.entries(fatti.argomenti || {}).map(([slug, v]) => [slug, { ...v, f: undefined }]));
  return { ...fatti, f: undefined, argomenti };
}

/** Le abilità della materia, in senso orario dall'alto. Un'abilità compare solo se la materia ha quel materiale. */
export function calcolaAbilita(totali, fatti) {
  const capitoli = totali.a.filter((a) => a.t);
  const somma = (campo) => totali.a.reduce((n, a) => n + (a[campo] || 0), 0);
  const fatto = (campo, chiave) => totali.a.reduce((n, a) => n + Math.min(valeOggi(fatti, a.s, chiave), a[campo] || 0), 0);
  const voci = [];
  if (capitoli.length) voci.push({ chiave: 'teoria', valore: quota(capitoli.reduce((n, a) => n + Math.min(valeOggi(fatti, a.s, 'teoria'), 1), 0), capitoli.length) });
  if (somma('sv')) voci.push({ chiave: 'svolti', valore: quota(fatto('sv', 'schede'), somma('sv')) });
  if (somma('ve')) voci.push({ chiave: 'dafare', valore: quota(fatto('ve', 'esercizi'), somma('ve')) });
  if (somma('d')) {
    // Con i pesi freschi le risposte recenti contano di più, e la quota si riduce se non si risponde da tempo.
    const f = fatti?.f;
    voci.push({ chiave: 'velocita', valore: f ? quota(f.veloci || 0, f.corrette || 0) * (f.ultimaOk ?? 1) : quota(fatti?.veloci || 0, fatti?.corrette || 0) });
    voci.push({ chiave: 'precisione', valore: f ? quota(f.corrette || 0, f.risposte || 0) * (f.ultima ?? 1) : quota(fatti?.corrette || 0, fatti?.risposte || 0) });
  }
  voci.push({ chiave: 'costanza', valore: quota(fatti?.giorni || 0, GIORNI_PIENI) });
  return voci;
}

/** Avanzamento di ogni capitolo: la media della pagina della materia (teoria, schede, esercizi, domande), con i pesi freschi se ci sono. */
export function calcolaArgomenti(totali, fatti) {
  return totali.a.filter((a) => a.t).map((a) => {
    const quote = [Math.min(valeOggi(fatti, a.s, 'teoria'), 1)];
    if (a.sv) quote.push(quota(valeOggi(fatti, a.s, 'schede'), a.sv));
    if (a.ve) quote.push(quota(valeOggi(fatti, a.s, 'esercizi'), a.ve));
    if (a.d) quote.push(quota(valeOggi(fatti, a.s, 'domande'), a.d));
    return { chiave: a.s, nome: a.b, valore: quote.reduce((x, y) => x + y, 0) / quote.length };
  });
}

/** L'abilità più bassa (la prima, a parità) e la pagina in cui allenarla; null se sono tutte al massimo. */
export function daAllenare(totali, fatti, pref = '') {
  const voci = calcolaAbilita(totali, fatti);
  const minima = voci.reduce((m, v) => (v.valore < m.valore ? v : m), voci[0]);
  if (!minima || minima.valore >= 1) return null;
  const base = `${pref}/${totali.s}`;
  const primo = (test) => totali.a.find((a) => a.t && test(a, fattiDi(fatti, a.s)));
  let capitolo;
  let sezione = '';
  if (minima.chiave === 'teoria') { capitolo = primo((a, f) => !f.teoria); sezione = 'teoria'; }
  else if (minima.chiave === 'svolti') { capitolo = primo((a, f) => a.sv && f.schede < a.sv); sezione = 'esercizi-svolti'; }
  else if (minima.chiave === 'dafare') { capitolo = primo((a, f) => a.ve && f.esercizi < a.ve); sezione = 'esercizi'; }
  else if (minima.chiave === 'velocita' || minima.chiave === 'precisione') {
    capitolo = primo((a, f) => a.d && f.domande < a.d) || primo((a) => a.d);
    sezione = 'domande';
  }
  const href = !capitolo ? base : sezione === 'domande' ? `${totali.pd ?? pref}/${totali.s}/${capitolo.s}/domande` : `${base}/${capitolo.s}/${sezione}`;
  return { chiave: minima.chiave, sezione: capitolo ? sezione : '', href };
}

/** Il primo capitolo non ancora cominciato; se sono tutti cominciati, quello più indietro. Null se è tutto completo. */
export function prossimoArgomento(totali, fatti, pref = '') {
  const voci = calcolaArgomenti(totali, fatti);
  const scelto = voci.find((v) => v.valore === 0) || voci.filter((v) => v.valore < 1).reduce((m, v) => (!m || v.valore < m.valore ? v : m), null);
  return scelto ? { chiave: scelto.chiave, nome: scelto.nome, href: `${pref}/${totali.s}/${scelto.chiave}/teoria` } : null;
}

/** Materie da mettere nel menu: quelle del catalogo in cui lo studente ha studiato qualcosa, dalla più recente. */
export function materieStudiate(catalogo, risposta) {
  const fatti = risposta?.materie || {};
  return catalogo.filter((t) => haAttivita(fatti[t.s])).sort((x, y) => (fatti[y.s].ultimo || 0) - (fatti[x.s].ultimo || 0));
}

/** Vero se nella materia lo studente ha fatto qualcosa. */
export function haAttivita(fatti) {
  return Boolean(fatti && (fatti.risposte > 0 || Object.values(fatti.argomenti || {}).some((a) => a.teoria || a.schede > 0 || a.esercizi > 0 || a.domande > 0)));
}

/**
 * Menu delle materie per tutti (14/12/2026): prima «le tue» (quelle studiate, dalla più recente, poi quelle
 * dell'account), poi le altre divise per area. Una materia a pagamento (p: 1) che non è nell'account è bloccata.
 */
export function menuMaterie(catalogo, risposta, account = []) {
  const fatti = risposta?.materie || {};
  const mie = new Set(account);
  const bloccata = (t) => Boolean(t.p) && !mie.has(t.s);
  const studiate = materieStudiate(catalogo, risposta);
  const viste = new Set(studiate.map((t) => t.s));
  const tue = [...studiate, ...catalogo.filter((t) => !viste.has(t.s) && t.p && mie.has(t.s))];
  const prese = new Set(tue.map((t) => t.s));
  const gruppi = [];
  for (const t of catalogo) {
    if (prese.has(t.s)) continue;
    let g = gruppi.find((x) => x.nome === t.g);
    if (!g) gruppi.push((g = { nome: t.g, materie: [] }));
    g.materie.push(t);
  }
  // Materia aperta all'inizio: l'ultima studiata, poi la prima dell'account, poi la prima del catalogo.
  const iniziale = tue[0] || catalogo[0] || null;
  return { tue, gruppi, bloccata, iniziale, studiata: (t) => haAttivita(fatti[t.s]) };
}

/** Punti del poligono regolare con n vertici, primo in alto, in senso orario. */
export function vertice(i, n, raggio, cx, cy) {
  const angolo = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  return [cx + raggio * Math.cos(angolo), cy + raggio * Math.sin(angolo)];
}
