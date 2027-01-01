// Confronti locali su dati già acquisiti. Gli estratti restano dati non fidati.
// Dai testi delle pagine escono solo etichette del catalogo, riscontri e valori identificabili.
import { materia, SEZIONI } from '../src/data/materie.ts';

const corso = materia('analisi-1');
const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const soldi = (centesimi) => euro.format(centesimi / 100).replace(/\u00a0/g, ' ');
const stringa = (s, n = 1500) => typeof s === 'string' ? s.slice(0, n).replace(/[\u0000-\u001f<>]/g, ' ').trim() : '';
const lista = (x) => Array.isArray(x) ? x : [];
const trova = (mappa, s) => Object.keys(mappa).filter((k) => mappa[k].test(s));
const temi = {
  insiemi: /\b(insiem[ei]|induzione|funzioni elementari)\b/i,
  'numeri-complessi': /\b(numeri complessi|forma trigonometrica|formula di de moivre)\b/i,
  successioni: /\bsuccession[ei]\b(?!\s+di funzioni)/i,
  limiti: /\b(limit[ei]|continuit[àa]|discontinuit[àa])/i,
  derivate: /\b(derivat[ae]|derivabil|taylor|calcolo differenziale|maclaurin)/i,
  'studio-di-funzione': /\bstudio (?:di |delle |della |di una |d'una )?funzion[ei]/i,
  integrali: /\b(integral[ei](?!\s+(?:impropr|doppi|tripli|multipli))|primitiv[ae]|integrazione)\b/i,
  'integrali-impropri': /\bintegral[ei]\s+(?:impropr[io]|generalizzat[io])\b/i,
  serie: /\b(serie(?!\s+di (?:funzioni|fourier|potenze|taylor))|sommabilit)/i,
  'equazioni-differenziali': /\b(equazion[ei] differenzial[ei]|problema di cauchy)\b/i,
};
const approfondimenti = {
  'serie di Fourier': /serie di fourier/i, 'serie di potenze': /serie di potenze/i,
  'uniforme continuità': /uniforme continuit|continuit. uniforme/i, 'integrali doppi': /integrali doppi/i,
  'ottimizzazione vincolata': /ottimizzazione vincolata/i, 'spazi metrici': /spazi metrici/i,
};
function didattica(fonti) {
  const indice = corso.argomenti, righe = [
    'Analisi 1 · ' + indice.length + ' capitoli nel catalogo. Confronto lessicale, senza valutare la difficoltà delle tracce.',
    'Un tema non citato nell’estratto può essere presente nel documento o nel corso.'
  ];
  const visti = new Set(), extra = new Set(), confermati = new Set();
  for (const f of fonti) {
    const s = f.estratto;
    const prova = /\b(prov[ae]|tracc[ei]|tem[ai] d.esame|simulazion[ei]|compit[io]|scritto|appell[io])\b/i.test(f.titolo + ' ' + s);
    const programma = /programma|syllabus|contenuti del corso|insegnament/i.test(f.titolo + ' ' + s);
    if (prova) visti.add('prova');
    if (programma) visti.add('programma');
    const capitoli = indice.filter((a) => temi[a.slug]?.test(s));
    for (const a of capitoli) confermati.add(a.slug);
    for (const voce of trova(approfondimenti, s)) if (!indice.some((a) => a.titolo.toLowerCase().includes(voce))) extra.add(voce);
    const tipo = [programma && 'programma', prova && 'riferimento a prova'].filter(Boolean).join(' e ') || 'materiale didattico';
    righe.push(f.rif + ' · ' + tipo + ' · ' + (capitoli.map((a) => a.breve).join(', ') || 'nessun tema riconoscibile') + '.');
  }
  if (!visti.has('programma')) righe.push('Manca un programma riconoscibile negli estratti.');
  if (!visti.has('prova')) righe.push('Manca una prova riconoscibile negli estratti.');
  if (visti.has('prova')) righe.push('La citazione di una prova non dimostra che siano leggibili i singoli quesiti.');
  const mancanti = indice.filter((a) => !confermati.has(a.slug)).map((a) => a.breve);
  if (mancanti.length) righe.push('Voci del sito non riconosciute negli estratti · ' + mancanti.join(', ') + '.');
  if (extra.size) righe.push('Cercare nei sottocapitoli i temi senza titolo dedicato · ' + [...extra].join(', ') + '.');
  righe.push('Prima di proporre aggiunte, abbinare ogni quesito originale a un esercizio del sito e verificare lo svolgimento.');
  return righe;
}

function letture(nome, f) {
  const s = f.estratto.replace(/&euro;|&#8364;/gi,'€');
  if (nome === 'Luca') {
    const prezzi = [...new Set((s.match(/(?:€|\bEUR(?:O)?\b)\s*\d+(?:[,.]\d{1,2})?|\b\d+(?:[,.]\d{1,2})?\s*(?:€|EUR(?:O)?\b)/gi) || []).map(x => x.trim()))].slice(0,4);
    const voci = trova({ teoria:/teoria/i, esercizi:/eserciz/i, 'soluzioni o svolgimenti':/soluzion|svolti|svolgiment/i,
      video:/video/i, PDF:/\bpdf\b/i, 'e-book':/e-?book/i, 'accesso periodico':/mese|mensil|annuale|abbonament/i }, s);
    return [f.rif, prezzi.length ? 'importi citati ' + prezzi.join(', ') : 'prezzo non rilevato',
      voci.length ? 'riferimenti a ' + voci.join(', ') : 'materiali non identificati'].join(' · ');
  }
  if (nome === 'Paolo') {
    const voci = { beneficiari:/beneficiari|destinatar|chi pu[oò]|a chi si rivolge/i, requisiti:/requisit|ammissibil/i,
      'spese ammesse':/spese (?:ammissibili|finanziabili)|cosa finanzia/i, scadenze:/scadenz|termine|entro il|sportello/i,
      'presentazione della domanda':/presenta.{0,30}domand|come fare domanda/i };
    const dati = trova(voci, s);
    const date = s.match(/\b(?:[0-3]?\d[./-][01]?\d[./-]20\d\d|[0-3]?\d (?:gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre) 20\d\d)\b/gi);
    return f.rif + ' · Riferimenti a ' + (dati.join(', ') || 'nessuna voce riconosciuta') +
      '. Da documentare nell’originale · ' + (Object.keys(voci).filter(k=>!dati.includes(k)).join(', ') || 'dettagli e stato attuale') +
      (date ? '. Date citate, da qualificare · ' + date.slice(0,3).join(', ') : '. Nessuna data riconoscibile.');
  }
  const voci = trova({ recesso:/recess/i, consenso:/consens/i, 'contenuti digitali':/digital/i,
    'dati personali':/privacy|dati personali|gdpr/i, cookie:/cookie/i, rimborsi:/rimbors/i, eccezioni:/eccezion|esclusion/i }, s);
  return f.rif + ' · ' + (voci.length ? 'Rinvii da leggere nel testo integrale · ' + voci.join(', ') : 'Nessun termine pertinente riconosciuto nell’estratto.');
}

// Solo un oggetto esplicito, mai importi dedotti dal testo o dal prezzo di listino.
function pareggio(p) {
  let d = p?.economia ?? p?.conti;
  if (typeof d === 'string') {
    try { d = JSON.parse(d.slice(0, 1000)); } catch { d = null; }
  }
  const cent = (x) => typeof x === 'number' && x >= 0 && x <= 1e9 && Math.abs(x * 100 - Math.round(x * 100)) < 0.0001 ? Math.round(x * 100) : null;
  const prezzo = cent(d?.prezzoNetto), variabile = cent(d?.costoVariabileUnitario), fissi = cent(d?.costiFissi);
  if (d?.valuta !== 'EUR' || [prezzo,variabile,fissi].includes(null)) return 'Pareggio non calcolabile. Servono prezzo netto, costo variabile unitario e costi fissi espliciti in EUR.';
  const m = prezzo - variabile;
  let r = 'Ipotesi della proposta. Margine unitario di ' + soldi(m) + ' con costi fissi di ' + soldi(fissi) + '. ';
  if (m > 0) r += 'Soglia di pareggio di ' + Math.ceil(fissi/m) + ' unità aggiuntive.';
  else r += 'Con margine non positivo le vendite non coprono ulteriori costi fissi.';
  const n = d.unitaAggiuntive;
  if (Number.isSafeInteger(n) && n >= 0 && Number.isSafeInteger(m*n) && Number.isSafeInteger(m*n-fissi))
    r += ' Con ' + n + ' unità aggiuntive, saldo ipotetico di ' + soldi(m*n-fissi) + '.';
  return r;
}

const ruoli = { Elena:'Didattica', Luca:'Concorrenti', Livia:'Legale', Paolo:'Bandi' };
const obiettivi = {
  Marco: 'Confrontare per materia i clic, le visite a Sblocca e le vendite. Un clic non identifica una persona.',
  Sofia: 'Servono una schermata di partenza e una prova da telefono. Gli indicatori di uso non dimostrano un problema grafico.',
  Giulia: 'Controllare la corrispondenza tra campagna, periodo e valuta. Senza spesa abbinata non si calcola il ritorno pubblicitario.',
  Bruno: 'Verificare obiezioni, spiegazioni alternative e dati mancanti prima di raccomandare cambiamenti.',
  Nina: 'Servono esiti ripetibili su telefono e computer. Un prototipo privato non prova il funzionamento del sito.',
  Ada: 'Separare lavori completati, proposte e risultati osservati. Dare precedenza ai controlli con una misura iniziale.',
  Vito: 'Controllare la data e la provenienza delle prove. Valutare gli incarichi conclusi rispetto ai risultati misurati.',
  Enrico: 'Servono il sorgente pertinente e il risultato dei test. Evitare di dichiarare una modifica online senza verifica.'
};
export function confronta(operativo, nome, proposta) {
  const op = operativo || {}, tipo = Object.hasOwn(ruoli,nome) ? ruoli[nome] : null;
  const righe = [], adesso = Date.parse(op.rilevato) || Date.now();
  if (tipo) {
    const estratti = [];
    for (const f of lista(op.fonti)) {
      if (f?.tipo !== tipo || !stringa(f.estratto)) continue;
      const quando = Date.parse(f.quando), eta = adesso - quando;
      if (!(eta >= 0 && eta <= 8 * 86400000)) continue;
      let u;
      try { u = new URL(f.url); } catch { continue; }
      if (u.protocol !== 'https:' || u.username || u.password) continue;
      estratti.push({ rif:u.hostname.slice(0,65) + ' (' + new Date(quando).toISOString().slice(0,10) + ')',
        titolo:stringa(f.titolo,110), estratto:stringa(f.estratto) });
      if (estratti.length >= 3) break;
    }
    if (!estratti.length) righe.push('Manca un estratto recente e leggibile per ' + tipo + '.');
    if (nome === 'Elena') righe.push(...didattica(estratti));
    else {
      if (nome === 'Luca') righe.push('Analisi 1 · listino ' + soldi(Math.round(corso.prezzo * 100)) + ' · ' + SEZIONI.map(s=>s.titolo).join(', ') + '.',
        'Verificare stesso prodotto, durata, promozioni e contenuti inclusi prima di confrontare i prezzi.');
      if (nome === 'Paolo') righe.push('Le date citate non provano che il bando sia aperto. Verificare testo ufficiale, proroghe e requisiti con il commercialista. Ammissibilità da accertare.');
      if (nome === 'Livia') righe.push('Nessuna conclusione legale. Chiedere al professionista quali regole si applicano allo specifico servizio e quali documenti servono.');
      for (const f of estratti) righe.push(letture(nome,f));
    }
    if (estratti.length) righe.push('Le date tra parentesi indicano la lettura. I riscontri sono limitati agli estratti disponibili.');
  } else {
    righe.push(nome === 'Dario' ? pareggio(proposta) : (Object.hasOwn(obiettivi,nome) ? obiettivi[nome] : 'Ruolo senza un confronto dedicato. Chiarire obiettivo e criterio di verifica.'));
    const pertinenti = (x) => !proposta?.id || !x?.proposta || x.proposta === proposta.id;
    const risultati = lista(op.risultati).filter(pertinenti), incarichi = lista(op.incarichi).filter(pertinenti);
    righe.push('Incarichi nel riepilogo · ' + incarichi.length + '. Misure prima e dopo · ' + risultati.length + '.');
    if (!risultati.length) righe.push('Nessun effetto documentato per la proposta.');
  }
  const limiti = lista(op.limiti).slice(0,3).map(x=>stringa(x,130)).filter(Boolean);
  if (limiti.length) righe.push(...limiti);
  if (!stringa(op.dati)) righe.push('Dati del sito non disponibili.');
  else if (!tipo) righe.push(stringa(op.dati,1200));
  return righe.join('\n').slice(0,2000);
}

