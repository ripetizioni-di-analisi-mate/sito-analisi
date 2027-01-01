import tedesco from '../data/eserciziario-banche-de.json' with { type: 'json' };

// Banche aggiuntive per le quali esiste anche la traduzione tedesca.
// Gli eserciziari su file JSON e i capitoli condivisi usano le traduzioni della sorgente.
export const BANCHE_DE = new Set([
  'algebra-lineare/applicazioni-lineari',
  'algebra-lineare/autovalori',
  'algebra-lineare/coniche-e-quadriche',
  'algebra-lineare/determinanti',
  'algebra-lineare/matrici',
  'algebra-lineare/prodotto-scalare',
  'algebra-lineare/rette-e-piani',
  'algebra-lineare/sistemi-lineari',
  'algebra-lineare/spazi-vettoriali',
  'algebra-lineare/vettori',
  'analisi-3/banach-e-operatori',
  'analisi-3/equazioni-derivate-parziali',
  'analisi-3/funzioni-complesse',
  'analisi-3/integrali-complessi-e-residui',
  'analisi-3/misura-e-integrale-di-lebesgue',
  'analisi-3/spazi-lp-e-hilbert',
  'analisi-3/trasformata-di-fourier',
  'analisi-3/trasformata-di-laplace',
  'fisica-1/cinematica-1d',
  'fisica-1/corpo-rigido',
  'fisica-1/fluidi',
  'fisica-1/grandezze-e-vettori',
  'fisica-1/gravitazione',
  'fisica-1/lavoro-ed-energia',
  'fisica-1/leggi-di-newton',
  'fisica-1/moto-nel-piano',
  'fisica-1/oscillazioni',
  'fisica-1/primo-principio',
  'fisica-1/quantita-di-moto',
  'fisica-1/secondo-principio',
  'fisica-2/campo-elettrico',
  'fisica-2/campo-magnetico',
  'fisica-2/carica-e-coulomb',
  'fisica-2/circuiti-in-corrente-alternata',
  'fisica-2/conduttori-e-condensatori',
  'fisica-2/corrente-e-circuiti',
  'fisica-2/equazioni-di-maxwell-e-onde',
  'fisica-2/induzione-elettromagnetica',
  'fisica-2/legge-di-gauss',
  'fisica-2/ottica',
  'fisica-2/potenziale-elettrico',
  'fisica-2/sorgenti-del-campo-magnetico',
  'fisica-superiori-1/archimede-galleggiamento',
  'fisica-superiori-1/densita',
  'fisica-superiori-1/equilibrio-corpo-rigido',
  'fisica-superiori-1/equilibrio-punto',
  'fisica-superiori-1/forze',
  'fisica-superiori-1/grandezze-e-unita',
  'fisica-superiori-1/misure-e-incertezze',
  'fisica-superiori-1/pressione-fluidi',
  'fisica-superiori-1/proporzionalita-e-grafici',
  'fisica-superiori-1/vettori',
  'fisica-superiori-2/calore',
  'fisica-superiori-2/cambiamenti-stato',
  'fisica-superiori-2/lavoro-energia',
  'fisica-superiori-2/luce-riflessione',
  'fisica-superiori-2/moti-nel-piano',
  'fisica-superiori-2/moto-accelerato',
  'fisica-superiori-2/moto-uniforme',
  'fisica-superiori-2/principi-dinamica',
  'fisica-superiori-2/rifrazione-lenti',
  'fisica-superiori-2/temperatura-dilatazione',
  'fisica-superiori-3/cinematica-rettilinea',
  'fisica-superiori-3/fluidi-equilibrio',
  'fisica-superiori-3/fluidi-movimento',
  'fisica-superiori-3/forze-equilibrio',
  'fisica-superiori-3/gravitazione',
  'fisica-superiori-3/lavoro-energia',
  'fisica-superiori-3/leggi-newton',
  'fisica-superiori-3/misure-vettori',
  'fisica-superiori-3/moti-nel-piano',
  'fisica-superiori-3/quantita-moto-urti',
  'fisica-superiori-3/riferimenti-galileiani',
  'fisica-superiori-3/rotazioni',
  'fisica-superiori-4/carica-campo-elettrico',
  'fisica-superiori-4/circuiti-elettrici',
  'fisica-superiori-4/corrente-leggi-ohm',
  'fisica-superiori-4/flusso-teorema-gauss',
  'fisica-superiori-4/interferenza-diffrazione',
  'fisica-superiori-4/oscillazioni-onde',
  'fisica-superiori-4/ottica-geometrica',
  'fisica-superiori-4/potenziale-condensatori',
  'fisica-superiori-4/primo-principio-termodinamica',
  'fisica-superiori-4/secondo-principio-entropia',
  'fisica-superiori-4/suono',
  'fisica-superiori-4/temperatura-calore-gas',
  'fisica-superiori-5/atomo-e-onde-di-materia',
  'fisica-superiori-5/autoinduzione-circuiti-rl',
  'fisica-superiori-5/campo-magnetico',
  'fisica-superiori-5/cariche-nei-campi',
  'fisica-superiori-5/corrente-alternata',
  'fisica-superiori-5/crisi-fisica-classica',
  'fisica-superiori-5/induzione-elettromagnetica',
  'fisica-superiori-5/maxwell-onde-elettromagnetiche',
  'fisica-superiori-5/relativita-dinamica-energia',
  'fisica-superiori-5/relativita-spazio-tempo',
  'fisica-superiori-5/sorgenti-campo-magnetico',
  'fisica-zero/accelerazione-e-caduta',
  'fisica-zero/dinamica-ed-equilibrio',
  'fisica-zero/elettricita-e-circuiti',
  'fisica-zero/grandezze-e-unita',
  'fisica-zero/lavoro-ed-energia',
  'fisica-zero/misure-formule-e-grafici',
  'fisica-zero/moto-rettilineo',
  'fisica-zero/pressione-e-fluidi',
  'fisica-zero/temperatura-e-calore',
  'fisica-zero/vettori-e-forze',
  'idraulica/cinematica-dei-fluidi',
  'idraulica/correnti-a-pelo-libero',
  'idraulica/equazione-globale',
  'idraulica/foronomia',
  'idraulica/idrostatica',
  'idraulica/lunghe-condotte',
  'idraulica/perdite-di-carico',
  'idraulica/profili-e-risalto',
  'idraulica/sistemi-di-condotte',
  'idraulica/spinte-idrostatiche',
  'idraulica/teorema-di-bernoulli',
  'logica-concorsi/condizioni-necessarie-e-sufficienti',
  'logica-concorsi/connettivi-e-negazioni',
  'logica-concorsi/insiemi-e-venn',
  'logica-concorsi/logica-verbale',
  'logica-concorsi/problemi-di-deduzione',
  'logica-concorsi/ragionamento-figurale',
  'logica-concorsi/ragionamento-numerico',
  'logica-concorsi/sillogismi',
  'matematica-concorsi/calcolo-combinatorio',
  'matematica-concorsi/equazioni-e-problemi',
  'matematica-concorsi/geometria',
  'matematica-concorsi/numeri-e-calcolo',
  'matematica-concorsi/probabilita',
  'matematica-concorsi/problemi-con-le-grandezze',
  'matematica-concorsi/proporzioni-e-percentuali',
  'matematica-concorsi/statistica-e-grafici',
  'matematica-concorsi/successioni-numeriche',
  'matematica-da-zero/decimali-e-percentuali',
  'matematica-da-zero/disequazioni-primo-grado',
  'matematica-da-zero/divisibilita',
  'matematica-da-zero/equazioni-primo-grado',
  'matematica-da-zero/frazioni',
  'matematica-da-zero/geometria-di-base',
  'matematica-da-zero/monomi-e-polinomi',
  'matematica-da-zero/numeri-naturali',
  'matematica-da-zero/numeri-relativi',
  'matematica-da-zero/piano-cartesiano-e-retta',
  'matematica-da-zero/potenze-e-radici',
  'matematica-da-zero/scomposizione',
  'matematica-finanziaria/ammortamenti',
  'matematica-finanziaria/duration-convexity',
  'matematica-finanziaria/equivalenza-finanziaria',
  'matematica-finanziaria/immunizzazione',
  'matematica-finanziaria/obbligazioni',
  'matematica-finanziaria/regimi-e-tassi',
  'matematica-finanziaria/rendite-costanti',
  'matematica-finanziaria/rendite-variabili',
  'matematica-finanziaria/struttura-a-termine',
  'matematica-finanziaria/valutazione-investimenti',
  'matematica-generale/derivate',
  'matematica-generale/funzioni',
  'matematica-generale/funzioni-di-due-variabili',
  'matematica-generale/integrali',
  'matematica-generale/limiti-e-continuita',
  'matematica-generale/matematica-finanziaria',
  'matematica-generale/matrici-e-sistemi',
  'matematica-generale/ottimizzazione',
  'matematica-generale/studio-di-funzione',
  'matematica-generale/successioni-e-serie',
  'matematica-superiori-1/dati-e-statistica',
  'matematica-superiori-1/disequazioni-primo-grado',
  'matematica-superiori-1/equazioni-primo-grado',
  'matematica-superiori-1/frazioni-algebriche',
  'matematica-superiori-1/geometria-piano-triangoli',
  'matematica-superiori-1/insiemi-e-logica',
  'matematica-superiori-1/monomi-e-polinomi',
  'matematica-superiori-1/numeri-e-operazioni',
  'matematica-superiori-1/parallele-e-quadrilateri',
  'matematica-superiori-1/potenze-proporzioni-percentuali',
  'matematica-superiori-1/prodotti-notevoli',
  'matematica-superiori-1/scomposizioni',
  'matematica-superiori-2/circonferenza-e-poligoni',
  'matematica-superiori-2/disequazioni-secondo-grado',
  'matematica-superiori-2/equazioni-e-sistemi-non-lineari',
  'matematica-superiori-2/equazioni-secondo-grado',
  'matematica-superiori-2/equivalenza-e-aree',
  'matematica-superiori-2/piano-cartesiano-e-retta',
  'matematica-superiori-2/pitagora-e-teoremi-di-euclide',
  'matematica-superiori-2/probabilita',
  'matematica-superiori-2/radicali',
  'matematica-superiori-2/similitudine-e-talete',
  'matematica-superiori-2/sistemi-lineari',
  'matematica-superiori-2/statistica',
  'matematica-superiori-3/circonferenza',
  'matematica-superiori-3/ellisse',
  'matematica-superiori-3/equazioni-e-disequazioni',
  'matematica-superiori-3/esponenziali',
  'matematica-superiori-3/funzioni',
  'matematica-superiori-3/iperbole',
  'matematica-superiori-3/logaritmi',
  'matematica-superiori-3/parabola',
  'matematica-superiori-3/piano-cartesiano-e-retta',
  'matematica-superiori-3/statistica',
  'matematica-superiori-3/trasformazioni-e-coniche',
  'matematica-superiori-3/valore-assoluto-e-irrazionali',
  'matematica-superiori-4/calcolo-combinatorio',
  'matematica-superiori-4/disequazioni-goniometriche',
  'matematica-superiori-4/equazioni-goniometriche',
  'matematica-superiori-4/esponenziali',
  'matematica-superiori-4/formule-goniometriche',
  'matematica-superiori-4/funzioni-goniometriche',
  'matematica-superiori-4/geometria-solida',
  'matematica-superiori-4/logaritmi',
  'matematica-superiori-4/numeri-complessi',
  'matematica-superiori-4/probabilita',
  'matematica-superiori-4/successioni-e-progressioni',
  'matematica-superiori-4/trigonometria',
  'matematica-superiori-5/continuita-e-asintoti',
  'matematica-superiori-5/derivate',
  'matematica-superiori-5/equazioni-differenziali',
  'matematica-superiori-5/funzioni',
  'matematica-superiori-5/geometria-spazio',
  'matematica-superiori-5/integrali-definiti',
  'matematica-superiori-5/integrali-indefiniti',
  'matematica-superiori-5/limiti',
  'matematica-superiori-5/probabilita-e-distribuzioni',
  'matematica-superiori-5/studio-di-funzione',
  'matematica-superiori-5/teoremi-calcolo-differenziale',
  'meccanica-razionale/cinematica-del-punto',
  'meccanica-razionale/cinematica-del-rigido',
  'meccanica-razionale/dinamica-dei-sistemi',
  'meccanica-razionale/dinamica-del-punto',
  'meccanica-razionale/dinamica-del-rigido',
  'meccanica-razionale/equazioni-di-lagrange',
  'meccanica-razionale/geometria-delle-masse',
  'meccanica-razionale/lavori-virtuali',
  'meccanica-razionale/stabilita-e-oscillazioni',
  'meccanica-razionale/statica-dei-sistemi',
  'meccanica-razionale/vettori-applicati',
  'meccanica-razionale/vincoli-e-coordinate-lagrangiane',
  'precorso/equazioni-polinomiali',
  'precorso/esponenziali',
  'precorso/geometria-analitica',
  'precorso/goniometriche',
  'precorso/irrazionali',
  'precorso/logaritmiche',
  'precorso/logica',
  'precorso/polinomi',
  'precorso/potenze-e-radici',
  'precorso/valore-assoluto',
  'scienza-delle-costruzioni/criteri-resistenza',
  'scienza-delle-costruzioni/de-saint-venant',
  'scienza-delle-costruzioni/geometria-sezioni',
  'scienza-delle-costruzioni/iperstatiche',
  'scienza-delle-costruzioni/lastre-piane',
  'scienza-delle-costruzioni/linea-elastica',
  'scienza-delle-costruzioni/metodi-energetici-spostamenti',
  'scienza-delle-costruzioni/reticolari',
  'scienza-delle-costruzioni/sollecitazioni',
  'scienza-delle-costruzioni/stabilita',
  'scienza-delle-costruzioni/statica-vincoli',
  'scienza-delle-costruzioni/tensioni-deformazioni',
  'statica/analisi-cinematica',
  'statica/caratteristiche-della-sollecitazione',
  'statica/cinematica-dei-rigidi',
  'statica/equazioni-indefinite',
  'statica/geometria-delle-masse',
  'statica/lavori-virtuali',
  'statica/linee-di-influenza',
  'statica/reazioni-vincolari',
  'statica/sistemi-di-forze',
  'statica/strutture-composte',
  'statica/travature-reticolari',
  'statistica/campionamento-e-teoremi-limite',
  'statistica/dati-e-frequenze',
  'statistica/distribuzioni-congiunte',
  'statistica/indici-descrittivi',
  'statistica/intervalli-di-confidenza',
  'statistica/probabilita-condizionata',
  'statistica/probabilita-e-combinatoria',
  'statistica/regressione-e-correlazione',
  'statistica/stima-puntuale',
  'statistica/test-di-ipotesi',
  'statistica/variabili-continue',
  'statistica/variabili-discrete',
  'matematica-semestre-filtro/calcolo-e-proporzioni',
  'matematica-semestre-filtro/equazioni-e-formule',
  'matematica-semestre-filtro/esponenziali-e-logaritmi',
  'matematica-semestre-filtro/funzioni-e-grafici',
  'matematica-semestre-filtro/potenze-e-notazione-scientifica',
  'matematica-semestre-filtro/trigonometria',
  'matematica-semestre-filtro/unita-di-misura',
  'matematica-semestre-filtro/vettori-e-componenti',
]);

// Sorgenti comuni alle edizioni. La numerazione riparte a ogni capitolo.
// Le formule sono condivise, i nuovi testi usano [it, en, es, de] oppure "it|en|es|de".
// Per le banche a tre lingue il tedesco è nel dizionario storico.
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
    if (![3,4].includes(v.length) || v.some(s => typeof s !== 'string' || !s.trim())) {
      throw new Error('Traduzione incompleta: ' + valore);
    }
    if (lingua === 'de' && v.length === 3) {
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
