// Grafico «Abilità e argomenti» in home (src/components/RadarStudente.astro).
// Conti puri, senza pagina né rete: i totali della materia li scrive la build (schede, esercizi con la verifica
// della risposta, domande a tempo di ogni capitolo), ciò che ha fatto lo studente arriva da /api/abilita.
//
// Totali di una materia: { s: slug, t: titolo, c: colore, pd: prefisso delle pagine delle domande,
//   a: [{ s: slug, b: nome breve, t: 1 se la teoria c'è, sv: schede svolte, ve: esercizi verificabili, d: domande a tempo }] }
// Fatti di una materia:  { argomenti: { slug: { teoria, schede, esercizi, domande } }, risposte, corrette, veloci, giorni, ultimo, forma }
//
// Il grafico si restringe e si allarga tutto insieme (regola «B», velocità media, scelta di Carmine del 23/12/2026):
// ogni materia ha una «forma» fra 0 e 1, che scende nei giorni senza studio in quella materia e risale nei giorni
// di studio. Tutti i vertici, tranne la Costanza (che guarda già gli ultimi 14 giorni), sono il conto da sempre
// moltiplicato per la forma. Senza `forma` (o con daSempre) valgono i conti da sempre.

/** Giorni di studio, nelle ultime due settimane, con cui la costanza è piena. */
export const GIORNI_PIENI = 10;

/** Forma della materia: un giorno senza studio toglie il 4% di ciò che resta, un giorno di studio rimette 15 punti. */
export const FORMA = { perde: .04, recupera: .15 };

/**
 * Forma di oggi, dai giorni (AAAA-MM-GG) in cui lo studente ha studiato la materia. Parte da 1 il primo giorno di
 * studio. Il giorno di oggi conta solo se lo studente ha già studiato: finché non è finito non toglie niente.
 */
export function formaDi(giorni, oggi) {
  const studio = new Set([...giorni].filter((g) => g && g <= oggi));
  if (!studio.size) return 1;
  const mezzogiorno = (g) => Date.parse(`${g}T12:00:00Z`);
  const primo = [...studio].sort()[0];
  const n = Math.round((mezzogiorno(oggi) - mezzogiorno(primo)) / 86400000);
  let f = 1;
  for (let k = 0; k <= n; k++) {
    const g = new Date(mezzogiorno(primo) + k * 86400000).toISOString().slice(0, 10);
    if (studio.has(g)) f = Math.min(1, f + FORMA.recupera);
    else if (g !== oggi) f *= 1 - FORMA.perde;
  }
  return f;
}

/** La forma con cui moltiplicare i vertici: 1 se l'archivio non la manda. */
const formaFatti = (fatti) => (Number.isFinite(fatti?.forma) ? Math.min(Math.max(fatti.forma, 0), 1) : 1);

/** Gli stessi fatti senza la forma: servono i conti da sempre per le frasi («4 capitoli su 10»). */
export const daSempre = (fatti) => (fatti ? { ...fatti, forma: undefined } : fatti);

const VUOTO = { teoria: false, schede: 0, esercizi: 0, domande: 0 };
const quota = (fatti, totale) => (totale > 0 ? Math.min(Math.max(fatti, 0), totale) / totale : 0);
const fattiDi = (fatti, slug) => fatti?.argomenti?.[slug] || VUOTO;

/** Le abilità della materia, in senso orario dall'alto. Un'abilità compare solo se la materia ha quel materiale. */
export function calcolaAbilita(totali, fatti) {
  const capitoli = totali.a.filter((a) => a.t);
  const somma = (campo) => totali.a.reduce((n, a) => n + (a[campo] || 0), 0);
  const fatto = (campo, chiave) => totali.a.reduce((n, a) => n + Math.min(fattiDi(fatti, a.s)[chiave] || 0, a[campo] || 0), 0);
  const forma = formaFatti(fatti);
  const voci = [];
  if (capitoli.length) voci.push({ chiave: 'teoria', valore: forma * quota(capitoli.filter((a) => fattiDi(fatti, a.s).teoria).length, capitoli.length) });
  if (somma('sv')) voci.push({ chiave: 'svolti', valore: forma * quota(fatto('sv', 'schede'), somma('sv')) });
  if (somma('ve')) voci.push({ chiave: 'dafare', valore: forma * quota(fatto('ve', 'esercizi'), somma('ve')) });
  if (somma('d')) {
    voci.push({ chiave: 'velocita', valore: forma * quota(fatti?.veloci || 0, fatti?.corrette || 0) });
    voci.push({ chiave: 'precisione', valore: forma * quota(fatti?.corrette || 0, fatti?.risposte || 0) });
  }
  voci.push({ chiave: 'costanza', valore: quota(fatti?.giorni || 0, GIORNI_PIENI) });
  return voci;
}

/** Avanzamento di ogni capitolo: la stessa media della pagina della materia (teoria, schede, esercizi, domande). */
export function calcolaArgomenti(totali, fatti) {
  const forma = formaFatti(fatti);
  return totali.a.filter((a) => a.t).map((a) => {
    const f = fattiDi(fatti, a.s);
    const quote = [f.teoria ? 1 : 0];
    if (a.sv) quote.push(quota(f.schede, a.sv));
    if (a.ve) quote.push(quota(f.esercizi, a.ve));
    if (a.d) quote.push(quota(f.domande, a.d));
    return { chiave: a.s, nome: a.b, valore: forma * quote.reduce((x, y) => x + y, 0) / quote.length };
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
