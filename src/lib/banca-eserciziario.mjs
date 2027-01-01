import tedesco from '../data/eserciziario-banche-de.json' with { type: 'json' };

// Banche aggiuntive per le quali esiste anche la traduzione tedesca.
// Gli eserciziari su file JSON e i capitoli condivisi usano le traduzioni della sorgente.
export const BANCHE_DE = new Set([
  'analisi-3/banach-e-operatori',
  'analisi-3/equazioni-derivate-parziali',
  'analisi-3/funzioni-complesse',
  'analisi-3/integrali-complessi-e-residui',
  'analisi-3/misura-e-integrale-di-lebesgue',
  'analisi-3/spazi-lp-e-hilbert',
  'analisi-3/trasformata-di-fourier',
  'analisi-3/trasformata-di-laplace',
]);

// Sorgenti comuni alle edizioni. La numerazione riparte a ogni capitolo.
// Le formule sono condivise, il testo in lingua si specifica con [it, en, es] o "it|en|es".
export function compilaBanca(scrivi, lingua = 'it') {
  const indice = ['it', 'en', 'es', 'de'].indexOf(lingua);
  if (indice < 0) throw new Error('Lingua sconosciuta: ' + lingua);
  const paragrafi = [];
  let p, g, disegno, n = 0;
  // Nei dati fisici la virgola decimale è protetta da parentesi graffe.
  // Le virgole che separano coordinate, indici e intervalli rimangono invariate.
  const decimali = s => lingua === 'en' ? s.replace(/(\d)\{,\}(?=\d)/g, '$1.') : s;
  function localizza(valore) {
    const v = Array.isArray(valore) ? valore : valore.split(/\|(?=(?:[^$]*\$[^$]*\$)*[^$]*$)/);
    if (v.length !== 3 || v.some(s => typeof s !== 'string' || !s.trim())) {
      throw new Error('Traduzione incompleta: ' + valore);
    }
    if (lingua === 'de') {
      const originale = v[0].trim();
      const tradotto = tedesco[originale];
      if (typeof tradotto !== 'string' || !tradotto.trim()) throw new Error('Eserciziario: traduzione tedesca mancante per ' + originale);
      return tradotto;
    }
    return decimali(v[indice].trim());
  }
  function formula(valore) {
    const s = Array.isArray(valore) ? localizza(valore) : String(valore).trim();
    if (!s || /\$|undefined|NaN|\[object Object\]/.test(s)) throw new Error('Formula non valida: ' + s);
    return decimali(s);
  }
  scrivi({
    // Schema quotato comune alle varianti del gruppo e alla relativa guida.
    schema(attributi) {
      if (disegno || !attributi || !Object.keys(attributi).length) throw new Error('Schema mancante o ripetuto');
      disegno = { ...attributi };
    },
    parte(slug, titolo, teoria) {
      if (disegno) throw new Error('Schema senza consegna prima di ' + slug);
      p = { slug, titolo: localizza(titolo), teoria, scheda: null, gruppi: [], guide: [] };
      paragrafi.push(p);
      g = undefined;
    },
    guida(domanda, passaggi, spiegazione) {
      const testo = localizza(domanda);
      const guida = { domanda: testo, passaggi: passaggi.map(formula), spiegazione: localizza(spiegazione) };
      if (g?.schema && g.consegna === testo) guida.schema = g.schema;
      p.guide.push(guida);
    },
    gruppo(consegna) {
      g = { consegna: localizza(consegna), esercizi: [] };
      if (disegno) {
        g.schema = disegno;
        disegno = undefined;
      }
      p.gruppi.push(g);
    },
    es(l, t, r) {
      if (![1, 2, 3].includes(l)) throw new Error('Livello errato: ' + l);
      g.esercizi.push({ n: ++n, l, t: '$$' + formula(t) + '$$', r: formula(r) });
    },
  });
  if (disegno) throw new Error('Schema senza consegna');
  const unici = new Set();
  for (const parte of paragrafi) {
    if (!/^[a-z0-9-]+$/.test(parte.slug) || unici.has(parte.slug) || !parte.teoria?.length ||
        parte.guide.length !== 2 || !parte.gruppi.length || parte.gruppi.some(gr => !gr.esercizi.length)) {
      throw new Error('Parte incompleta o duplicata: ' + parte.slug);
    }
    unici.add(parte.slug);
  }
  if (paragrafi.length < 2) throw new Error('Capitolo incompleto');
  return { paragrafi };
}
