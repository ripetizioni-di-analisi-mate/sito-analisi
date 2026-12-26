// Trasforma le direttive Markdown nei blocchi del sito.
//
//   :::definizione{#limite-finito titolo="Limite finito"}   ...   :::
//   :::teorema{#permanenza-del-segno titolo="Permanenza del segno"}
//   :::dimostrazione   (apribile)
//   :::esempio  :::osservazione  :::attenzione
//   :::richiamo{titolo="Teorema di ..."}   solo ipotesi e tesi
//   :::percorso   apertura dell'argomento: da dove si arriva e a cosa servirà (titolo facoltativo)
//   :::soluzione   (apribile, "Mostra soluzione")
//   ::grafico{f="sin(x)/x" xmin=-12 xmax=12 ymin=-0.4 ymax=1.2 punti="0,1"}   (tutti gli attributi in grafico.mjs)
//   ::venn{zone="ab" titolo="A ∩ B"}   diagrammi di Venn (attributi in venn.mjs)
//   ::figura{tipo="serie" celle="…"}   figure del ragionamento figurale: serie, matrici, opzioni, cubi (attributi in figura.mjs)
//   ::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello"}   schemi della Statica: travi, vincoli,
//   ::schema{acqua="…" condotte="A-B,0.4" pelo="0,6,3"}   stesso generatore, per gli schemi dell'Idraulica
//       carichi, quote, sezioni e diagrammi delle sollecitazioni (attributi in struttura.mjs)
//   ::simboli{curva="circonferenza" simbolo="<=" titolo="…"}   una curva e sei simboli da scegliere: la figura mostra la regione (simboli.mjs)
//   ::cursore{tipo="epsilon-delta" titolo="…"}   grafico con un cursore che ne cambia un parametro (cursore.mjs):
//       tipi epsilon-delta (ε nella definizione di limite), secante (h nel rapporto incrementale),
//       riemann (n nelle somme di Riemann), taylor (grado di McLaurin), somme-parziali (N di una serie);
//       gli altri attributi cambiano i parametri predefiniti (elenco in cursori-tipi.mjs).
//       A tempo di build la figura è statica e completa; lo script src/scripts/cursori.ts la rende manipolabile.
import { visit } from 'unist-util-visit';
import { h } from 'hastscript';
import { grafico } from './grafico.mjs';
import { venn } from './venn.mjs';
import { cursore } from './cursore.mjs';
import { simboli } from './simboli.mjs';
import { figura } from './figura.mjs';
import { struttura } from './struttura.mjs';
import { incorporaFigure } from './incorpora.mjs';

const ETICHETTE = {
  definizione: 'Definizione',
  teorema: 'Teorema',
  proposizione: 'Proposizione',
  dimostrazione: 'Dimostrazione',
  esempio: 'Esempio',
  osservazione: 'Osservazione',
  attenzione: 'Attenzione',
  richiamo: 'Richiamo',
  soluzione: 'Soluzione',
  percorso: 'Il percorso',
  formula: 'Formula', // formulari: l'etichetta è il titolo della formula
};

const APRIBILI = { dimostrazione: 'Dimostrazione', soluzione: 'Mostra soluzione' };

// Contenuti inglesi (src/content-en/ e src/content-us/): stesse direttive, etichette in inglese.
const EN = {
  definizione: 'Definition', teorema: 'Theorem', proposizione: 'Proposition', dimostrazione: 'Proof',
  esempio: 'Example', osservazione: 'Remark', attenzione: 'Warning', richiamo: 'Recall', soluzione: 'Solution',
  percorso: 'Where this fits', formula: 'Formula',
  mostra: 'Show solution', nascondi: 'Hide solution',
};
const DE = {
  definizione: 'Definition', teorema: 'Satz', proposizione: 'Aussage', dimostrazione: 'Beweis',
  esempio: 'Beispiel', osservazione: 'Bemerkung', attenzione: 'Hinweis', richiamo: 'Rückblick',
  soluzione: 'Lösung', percorso: 'Einordnung', formula: 'Formel',
  mostra: 'Lösung anzeigen', nascondi: 'Lösung ausblenden',
};
const ES = {
  definizione: 'Definición', teorema: 'Teorema', proposizione: 'Proposición', dimostrazione: 'Demostración',
  esempio: 'Ejemplo', osservazione: 'Observación', attenzione: 'Importante', richiamo: 'Recordatorio',
  soluzione: 'Solución', percorso: 'Dónde se usa', formula: 'Fórmula',
  mostra: 'Mostrar solución', nascondi: 'Ocultar solución',
};
const FR = {
  definizione: 'Définition', teorema: 'Théorème', proposizione: 'Proposition', dimostrazione: 'Démonstration',
  esempio: 'Exemple', osservazione: 'Remarque', attenzione: 'Attention', richiamo: 'Rappel',
  soluzione: 'Solution', percorso: 'Dans ce chapitre', formula: 'Formule',
  mostra: 'Afficher la solution', nascondi: 'Masquer la solution',
};
const IT = { ...ETICHETTE, mostra: 'Mostra soluzione', nascondi: 'Nascondi soluzione' };

// Le coordinate e i nomi degli assi nei sorgenti seguono l'originale italiano.
// Il testo di questi assi viene localizzato solo per le figure dei rispettivi corsi.
const ASSI_ANALISI_STATISTICA_FINANZIARIA_EN = new Map([
  ['valore', 'value'], ['modulo', 'magnitude'], ['massa', 'mass'], ['VPP', 'PPV'],
  ['densità', 'density'], ['euro', 'EUR'], ['euro/anno', 'EUR/year'], ['VAN', 'NPV'],
  ['fattore', 'factor'], ['peso', 'weight'], ['tasso (%)', 'rate (%)'], ['rate', 'payments'],
]);

const ASSI_FINANZIARIA_ES = new Map([
  ['euro', 'EUR'], ['euro/anno', 'EUR/año'], ['fattore', 'factor'],
  ['tasso (%)', 'tipo (%)'], ['rate', 'cuotas'],
]);

const ASSI_CONCORSI_SEMESTRE_TIEC_ES = new Map([
  ['euro', 'EUR'], ['ore', 'horas'], ['fattore', 'factor'],
  ['casi', 'casos'], ['voto', 'nota'], ['età', 'edad'],
]);

const NUMERATI = new Set(['definizione', 'teorema', 'proposizione']);
const testo = (n) => (n.value ?? '') + (n.children || []).map(testo).join('');
const norma = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

export default function remarkBlocchi() {
  return (tree, file) => {
    incorporaFigure(tree); // disegni SVG di /figure/ dentro la pagina (incorpora.mjs)
    const percorso = String(file?.path || file?.history?.[0] || '');
    const E = /content-fr[\\/]/.test(percorso) ? FR : /content-es[\\/]/.test(percorso) ? ES : /content-de[\\/]/.test(percorso) ? DE : /content-(en|us)[\\/]/.test(percorso) ? EN : IT;
    const traduciAssi = E === EN && /[\\/](analisi-3|statistica|matematica-finanziaria)[\\/]/.test(percorso);
    const schemaInglese = E === EN && /[\\/](statica|scienza-delle-costruzioni|idraulica)[\\/]/.test(percorso);
    // Numerazione: dentro ogni sezione (##), se ci sono almeno due definizioni/teoremi/proposizioni,
    // i loro titoli diventano "1. …", "2. …"; un blocco da solo resta senza numero.
    // Un blocco che ha lo stesso titolo della sua sezione non ripete il titolo.
    const numeri = new Map();
    const senzaTitolo = new Set();
    let sezione = [], titoloSezione = '';
    const chiudi = () => { if (sezione.length > 1) sezione.forEach((n, i) => numeri.set(n, i + 1)); sezione = []; };
    for (const n of tree.children || []) {
      if (n.type === 'heading' && n.depth <= 2) { chiudi(); titoloSezione = norma(testo(n)); continue; }
      if (n.type !== 'containerDirective' || !ETICHETTE[n.name]) continue;
      if (titoloSezione && norma(n.attributes?.titolo || '') === titoloSezione) { senzaTitolo.add(n); continue; }
      if (NUMERATI.has(n.name)) sezione.push(n);
    }
    chiudi();
    visit(tree, (node, indice, padre) => {
      // remark-directive interpreta i minuti di un orario come una direttiva inline (es. 8:30).
      if (node.type === 'textDirective' && /^\d{2}$/.test(node.name)) {
        const prima = padre?.children[indice - 1];
        const lunghezza = node.position?.end.offset - node.position?.start.offset;
        if (prima?.type === 'text' && /\d$/.test(prima.value) && lunghezza === 3) {
          node.type = 'text';
          node.value = ':' + node.name;
          return;
        }
      }
      if (node.type === 'leafDirective' && (node.name === 'grafico' || node.name === 'venn' || node.name === 'cursore' || node.name === 'simboli' || node.name === 'figura' || node.name === 'struttura' || node.name === 'schema')) {
        node.type = 'html';
        const attr = { ...(node.attributes || {}), inglese: E === EN, spagnolo: E === ES };
        if (node.name === 'grafico' && traduciAssi && attr.nomi) {
          attr.nomi = String(attr.nomi).split(',').map((nome) => ASSI_ANALISI_STATISTICA_FINANZIARIA_EN.get(nome.trim()) ?? nome).join(',');
        }
        if (E === ES && node.name === 'grafico' && attr.nomi && /[\\/]matematica-finanziaria[\\/]/.test(percorso)) {
          attr.nomi = String(attr.nomi).split(',').map((nome) => ASSI_FINANZIARIA_ES.get(nome.trim()) ?? nome).join(',');
        }
        if (E === ES && node.name === 'grafico' && attr.nomi && /[\\/](matematica-concorsi|logica-concorsi|matematica-semestre-filtro|fisica-semestre-filtro|tiec)[\\/]/.test(percorso)) {
          attr.nomi = String(attr.nomi).split(',').map((nome) => ASSI_CONCORSI_SEMESTRE_TIEC_ES.get(nome.trim()) ?? nome).join(',');
        }
        if (E === ES && node.name === 'grafico' && attr.nomi === 'books,students' && /[\\/]test-bocconi[\\/]/.test(percorso)) {
          attr.nomi = 'libros,alumnos';
        }
        node.value = node.name === 'grafico' ? grafico(attr) : node.name === 'struttura' || node.name === 'schema' ? struttura(node.attributes || {}, schemaInglese) : node.name === 'cursore' ? cursore(attr) : node.name === 'simboli' ? simboli(attr) : node.name === 'figura' ? figura(attr) : venn(attr);
        return;
      }
      if (node.type !== 'containerDirective') return;
      const nome = node.name;
      if (!ETICHETTE[nome]) return;
      const a = node.attributes || {};
      const titolo = a.titolo || '';
      const data = (node.data ||= {});
      const classi = ['blocco', `blocco-${nome}`];

      if (APRIBILI[nome]) {
        // La soluzione cambia etichetta quando è aperta: "Mostra soluzione" / "Nascondi soluzione".
        const summary = nome === 'soluzione'
          ? h('summary', { class: 'blocco-etichetta' }, [h('span', { class: 'se-chiuso' }, E.mostra), h('span', { class: 'se-aperto' }, E.nascondi)])
          : h('summary', { class: 'blocco-etichetta' }, E[nome]);
        data.hName = 'details';
        data.hProperties = { class: classi.join(' '), id: a.id };
        node.children.unshift({ type: 'html', value: toHtml(summary) });
        return;
      }

      const num = numeri.get(node);
      const intestazione = senzaTitolo.has(node) ? '' : `<p class="blocco-etichetta">${num ? `<span class="numero-blocco">${num}.</span> ` : ''}${titolo || E[nome]}</p>`;
      data.hName = nome === 'richiamo' ? 'aside' : 'div';
      data.hProperties = { class: classi.join(' '), id: a.id };
      node.children.unshift({ type: 'html', value: intestazione });
    });
  };
}

function toHtml(el) {
  const attrs = Object.entries(el.properties || {})
    .map(([k, v]) => ` ${k === 'className' ? 'class' : k}="${Array.isArray(v) ? v.join(' ') : v}"`)
    .join('');
  const inner = el.children.map((c) => (c.type === 'text' ? c.value : toHtml(c))).join('');
  return `<${el.tagName}${attrs}>${inner}</${el.tagName}>`;
}
