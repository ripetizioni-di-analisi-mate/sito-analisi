// Lettura locale. Nessun identificativo di studente, testo libero o nome di campagna
// esce da queste analisi. Le soglie servono a scegliere controlli, non a stimare causalità.
import PREZZI from '../src/data/prezzi.json' with { type: 'json' };

const numero = (x) => Number.isFinite(x) && x >= 0;
const it = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 1 });
const moneta = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const fmt = (x) => it.format(x);
const eur = (x) => moneta.format(x).replace(/\u00a0/g, ' ');
const quanti = (n, singolare, plurale) => fmt(n) + ' ' + (n === 1 ? singolare : plurale);
const vendite = (n) => quanti(n, 'riga di vendita', 'righe di vendita');
const test = (avvii, fini) => quanti(avvii, 'avvio', 'avvii') + ' e ' + quanti(fini, 'conclusione', 'conclusioni');
const nome = (m) => m[0].toUpperCase() + m.slice(1).replaceAll('-', ' ');
const somma = (righe, k) => Array.isArray(righe) && righe.every((r) => numero(r?.[k]))
  ? righe.reduce((n, r) => n + r[k], 0) : null;
const prima = (ora, ieri, f = fmt) => {
  if (!numero(ieri)) return 'Confronto non disponibile';
  const d = ora - ieri;
  return 'Prima ' + f(ieri) + (ieri > 0 ? ' (' + (d > 0 ? '+' : '') + fmt(100 * d / ieri) + '%)' : '');
};

// SQL raggruppato per periodo e materia. L'uso di una lista chiusa di eventi evita
// che tutorial o campagne scavalchino i test. Anche gli ospiti usano Studio guidato.
const STUDIO = `SELECT materia, giorno >= date('now','-29 days') AS recente,
  SUM(CASE WHEN evento IN ('sg-inizia','sg-inizia-ospite') THEN n ELSE 0 END) AS avvii,
  SUM(CASE WHEN evento IN ('sg-fine','sg-fine-ospite') THEN n ELSE 0 END) AS fini
  FROM eventi WHERE giorno BETWEEN date('now','-59 days') AND date('now')
    AND evento IN ('sg-inizia','sg-inizia-ospite','sg-fine','sg-fine-ospite')
  GROUP BY materia, recente ORDER BY avvii DESC, materia`;

// Confronta gli stessi canali nei due periodi. Ogni ingresso, iscrizione e acquisto
// è datato separatamente. La somma viene calcolata prima delle unioni per non
// moltiplicare righe di vendita o ripetere iscrizioni di chi acquista più volte.
function traffico(campagna) {
  const chiave = campagna ? 'u.campagna' : "COALESCE(NULLIF(u.fonte_conversione,''),u.fonte)";
  const ingresso = campagna ? "SELECT materia AS canale, giorno, n FROM eventi WHERE evento='campagna'"
    : 'SELECT fonte AS canale, giorno, n FROM ingressi';
  return `SELECT * FROM (WITH v AS (
    SELECT canale, SUM(CASE WHEN giorno >= date('now','-29 days') THEN n ELSE 0 END) AS oggi,
      SUM(CASE WHEN giorno < date('now','-29 days') THEN n ELSE 0 END) AS prima
    FROM (${ingresso}) WHERE giorno BETWEEN date('now','-59 days') AND date('now')
    GROUP BY canale HAVING oggi >= 5 ORDER BY oggi DESC, canale LIMIT 1
  ), i AS (
    SELECT COUNT(*) AS iscritti FROM utenti u JOIN v ON ${chiave}=v.canale
    WHERE substr(u.creato,1,10) BETWEEN date('now','-29 days') AND date('now')
  ), a AS (
    SELECT COUNT(DISTINCT u.email) AS acquirenti,
      ROUND(COALESCE(SUM(CASE WHEN upper(trim(p.valuta))='EUR' THEN p.importo END),0),2) AS euro
    FROM acquisti p JOIN utenti u ON p.email=u.email JOIN v ON ${chiave}=v.canale
    WHERE substr(p.creato,1,10) BETWEEN date('now','-29 days') AND date('now')
  )
  SELECT ${campagna ? "'Campagna'" : 'v.canale'} AS nome, oggi, prima, iscritti, acquirenti, euro FROM v,i,a)`;
}
const FONTI = new Set(['Instagram','Google','Google Ads','Bing','Facebook','TikTok','WhatsApp','X','YouTube',
  'DuckDuckGo','Telegram','ChatGPT organico','ChatGPT sponsorizzato','Perplexity','Claude','Diretto o app','Altro sito di Carmine']);

function percorsi(righe) {
  if (!Array.isArray(righe)) return null;
  const gruppi = new Map();
  for (const { materia, evento, n } of righe) {
    if (!Object.hasOwn(PREZZI, materia) || !numero(n)) continue;
    if (!gruppi.has(materia)) gruppi.set(materia, { materia, 'ap-clic': 0, 'fine-anteprima': 0, sblocca: 0, tasto: 0, pagati: 0 });
    const v = gruppi.get(materia);
    if (evento !== 'materia' && Object.hasOwn(v, evento)) v[evento] += n;
  }
  return gruppi;
}
const dettaglio = (v) => `${v['ap-clic']} clic su Anteprima, ${quanti(v['fine-anteprima'], 'anteprima conclusa', 'anteprime concluse')}, ${quanti(v.sblocca, 'visita', 'visite')} a Sblocca, ${v.tasto} clic di acquisto, ${vendite(v.pagati)}`;

export function analizzaDati(o, numeri = {}) {
  const indicatori = [], segnali = [], limiti = [], dettagli = [], assenti = [];
  const mostra = (titolo, valore, nota) => indicatori.push({ titolo, valore, nota });
  const segnala = (id, agente, titolo, testo, prova, conti, obiezione, verifica) => {
    // Un solo controllo per responsabile. L'ordine di visita dà priorità alle anomalie più visibili.
    if (!segnali.some((s) => s.agente === agente)) segnali.push({ id, agente, titolo, testo, prova, conti, obiezione, verifica });
  };
  const leggi = (sql, campo) => {
    try {
      const righe = o.righe(sql);
      if (Array.isArray(righe)) return righe;
    } catch { /* La sezione resta consultabile anche durante una migrazione. */ }
    assenti.push(campo);
    return null;
  };
  const recente = (k) => numeri?.[k]?.ultimi30;
  const storico = (k) => numeri?.[k]?.precedenti30;
  const digitale = somma(recente('acquisti'), 'euro'), digitalePrima = somma(storico('acquisti'), 'euro');
  const lezioni = somma(recente('lezioniPagate'), 'euro'), lezioniPrima = somma(storico('lezioniPagate'), 'euro');
  const estere = somma(recente('acquistiAltreValute'), 'n');
  if (numero(digitale) && numero(lezioni)) {
    const totalePrima = numero(digitalePrima) && numero(lezioniPrima) ? digitalePrima + lezioniPrima : null;
    mostra('Incassi lordi in euro', eur(digitale + lezioni), `Digitale ${eur(digitale)} · Lezioni ${eur(lezioni)}. ${prima(digitale + lezioni, totalePrima, eur)}`);
  } else {
    if (numero(digitale)) mostra('Digitale in euro', eur(digitale), prima(digitale, digitalePrima, eur));
    else assenti.push('vendite digitali');
    if (numero(lezioni)) mostra('Lezioni pagate', eur(lezioni), prima(lezioni, lezioniPrima, eur));
    else assenti.push('lezioni pagate');
  }
  if (estere > 0 || somma(storico('acquistiAltreValute'), 'n') > 0)
    limiti.push('Gli incassi escludono le vendite in altre valute o senza valuta. I conteggi le includono.');
  if (numero(recente('iscritti'))) mostra('Nuove iscrizioni', fmt(recente('iscritti')), prima(recente('iscritti'), storico('iscritti')));
  else assenti.push('iscrizioni');
  if (numero(recente('pagineViste'))) mostra('Pagine viste', fmt(recente('pagineViste')), prima(recente('pagineViste'), storico('pagineViste')));
  if (numero(digitale) && digitalePrima > 0 && somma(storico('acquisti'), 'n') >= 10 && digitale <= digitalePrima * 0.75) {
    segnala('digitale-calo-eur', 'Dario', 'Verificare il calo degli incassi digitali in euro',
      'Separare l’effetto dei prezzi da quello del numero di articoli venduti, materia per materia.',
      `Incassi digitali lordi da ${eur(digitalePrima)} a ${eur(digitale)} in due periodi di 30 giorni.`,
      `Calo di ${eur(digitalePrima - digitale)}. Le lezioni sono escluse.`,
      'Sessioni d’esame, sconti e cambi di valuta possono spiegare parte dello scarto.',
      'Confrontare prezzo medio e quantità per materia con lo stesso periodo della scorsa sessione.');
  }

  const oggi = percorsi(recente('percorsoAcquisto')), ieri = percorsi(storico('percorsoAcquisto'));
  if (!oggi) assenti.push('percorso di acquisto');
  else {
    const righe = [...oggi.values()].sort((a,b) => b.tasto-a.tasto || b.sblocca-a.sblocca || b['fine-anteprima']-a['fine-anteprima']);
    for (const v of righe) {
      const m = nome(v.materia), p = ieri?.get(v.materia);
      const prova = dettaglio(v) + '.' + (p ? ` Prima ${p.tasto} clic di acquisto e ${vendite(p.pagati)}.` : '');
      const articolo = (righe) => righe?.find?.((a) => a.materia === v.materia)?.euro;
      const ricavo = numero(digitale) ? articolo(recente('acquisti')) ?? 0 : null;
      const ricavoPrima = numero(digitalePrima) ? articolo(storico('acquisti')) ?? 0 : null;
      const conti = numero(ricavo) ? `Incasso digitale lordo della materia di ${eur(ricavo)}. ${prima(ricavo, ricavoPrima, eur)}.` : 'Nessuna stima di incasso aggiuntivo dai soli clic.';
      if (dettagli.length < 4) dettagli.push(m + ' · ' + prova + ' ' + conti);
      if (v.tasto >= 20 && v.pagati === 0)
        segnala('acquisto-' + v.materia, 'Marco', m + ' · Clic senza vendite registrate',
          'Provare il passaggio dal pulsante alla cassa in ambiente di prova e controllare la registrazione degli ordini.',
          prova, conti, 'Più clic possono appartenere alla stessa persona. Anche le registrazioni in ritardo alterano il confronto.',
          'Ripetere da telefono e computer. Verificare che un ordine di prova produca una sola registrazione.');
      if (v.sblocca >= 50 && v.tasto === 0 && v.pagati === 0)
        segnala('sblocca-' + v.materia, 'Sofia', m + ' · Verificare l’assenza di clic su Sblocca',
          'Controllare la visibilità del prezzo e del pulsante di acquisto su uno schermo piccolo.',
          prova, conti, 'Un evento assente può dipendere dal tracciamento del pulsante.',
          'Verificare il clic di prova e confrontare clic e visite a Sblocca nei prossimi 30 giorni.');
      if (v['fine-anteprima'] >= 30 && v.sblocca === 0 && v.tasto === 0 && v.pagati === 0)
        segnala('anteprima-' + v.materia, 'Nina', m + ' · Controllare il link dopo l’anteprima',
          'Provare il collegamento a Sblocca nelle diverse lingue del sito.', prova, conti,
          'La lettura può terminare senza intenzione di acquisto.',
          'Controllare sia la destinazione del link sia il conteggio della visita nella materia corretta.');
    }
    // Controllo secondario. Non confondere il rapporto fra eventi con una probabilità per utente.
    for (const v of righe) {
      const p = ieri?.get(v.materia);
      if (!(p?.tasto >= 50 && p.pagati >= 10 && v.tasto >= 50 && v.pagati > 0)) continue;
      const prima100 = 100 * p.pagati / p.tasto, adesso100 = 100 * v.pagati / v.tasto;
      if (adesso100 > prima100 / 2 || prima100 - adesso100 < 5) continue;
      segnala('andamento-' + v.materia, 'Marco', nome(v.materia) + ' · Meno articoli venduti ogni 100 clic',
        'Verificare il funzionamento della cassa prima di valutare un cambio di prezzo.',
        dettaglio(v) + '. Prima ' + p.tasto + ' clic di acquisto e ' + vendite(p.pagati) + '.',
        'Gli articoli venduti ogni 100 clic di acquisto sono passati da ' + fmt(prima100) + ' a ' + fmt(adesso100) + '.',
        'Il rapporto cambia anche con pacchetti o clic ripetuti. Non è un tasso per studente.',
        'Confrontare ordini, pacchetti e clic ripetuti su due periodi di pari durata.');
    }
  }

  const studio = leggi(STUDIO, 'Studio guidato');
  if (studio) {
    const adesso = studio.filter((v) => v.recente), primaStudio = studio.filter((v) => !v.recente);
    const avvii = somma(adesso, 'avvii'), fini = somma(adesso, 'fini');
    if (avvii || fini || primaStudio.length) mostra('Studio guidato', quanti(fini, 'conclusione', 'conclusioni'), quanti(avvii, 'avvio', 'avvii') + '. Prima ' + test(somma(primaStudio, 'avvii'), somma(primaStudio, 'fini')) + '.');
    const v = adesso.find((x) => Object.hasOwn(PREZZI, x.materia) && x.avvii >= 30 && x.fini * 4 <= x.avvii);
    if (v) {
      const p = primaStudio.find((x) => x.materia === v.materia);
      segnala('studio-' + v.materia, 'Elena', nome(v.materia) + ' · Pochi test conclusi rispetto agli avvii',
        'Provare il test come ospite e come iscritto, controllando istruzioni, lunghezza e schermata finale.',
        test(v.avvii, v.fini) + '.' + (p ? ' Prima ' + test(p.avvii, p.fini) + '.' : ''),
        'Il dato permette di valutare l’uso dello strumento. Manca una misura del beneficio economico.',
        'I test iniziati in un periodo possono finire nel successivo. Questi eventi non misurano il profitto scolastico.',
        'Controllare il conteggio delle conclusioni e ripetere il confronto tra 30 giorni.');
    }
  }
  // Recensioni aggregate su tutto lo storico, senza esportare testi o indirizzi.
  const giudizi = numeri?.recensioni;
  if (giudizi?.voti >= 5 && giudizi.media >= 1 && giudizi.media <= 5) {
    mostra('Recensioni', fmt(giudizi.media) + ' su 5', fmt(giudizi.voti) + ' voti in tutto lo storico.');
    if (giudizi.voti >= 15 && giudizi.media <= 3.5) {
      segnala('qualita-recensioni', 'Nina', 'Individuare i problemi più segnalati',
        'Raggruppare le criticità ricorrenti nella pagina delle recensioni senza copiare messaggi o nomi.',
        'Voto medio storico di ' + fmt(giudizi.media) + ' su 5, calcolato su ' + fmt(giudizi.voti) + ' voti.',
        'Dai voti non si può dedurre un danno economico.',
        'Chi lascia un voto potrebbe avere un’esperienza diversa da chi non risponde.',
        'Provare il problema più frequente e confrontare i nuovi voti dopo una correzione.');
    }
  }
  for (const campagna of [false, true]) {
    const titolo = campagna ? 'Campagna con più ingressi' : 'Fonte con più ingressi';
    const righe = leggi(traffico(campagna), campagna ? 'campagne' : 'fonti di traffico');
    const v = righe?.[0];
    if (!v) continue;
    const canale = campagna ? 'Prima campagna' : FONTI.has(v.nome) ? v.nome : 'Prima fonte';
    const nota = `${v.oggi} ingressi, prima ${v.prima}. ${quanti(v.iscritti, 'iscrizione', 'iscrizioni')}, ${quanti(v.acquirenti, 'acquirente digitale', 'acquirenti digitali')}, ${eur(v.euro)} lordi.`;
    mostra(titolo, campagna || canale === 'Prima fonte' ? fmt(v.oggi) + ' ingressi' : canale, nota);
    if (v.oggi >= 100 && v.iscritti === 0 && v.acquirenti === 0)
      segnala(campagna ? 'campagna-ingressi' : 'fonte-ingressi', 'Giulia', canale + ' · Nessuna iscrizione attribuita',
        'Aprire il link di ingresso, verificare la lingua della pagina e seguire il percorso fino all’iscrizione.',
        nota, 'La spesa pubblicitaria non è disponibile in questo archivio. Verificarla prima di variare il budget.',
        'Il rifiuto dei cookie o una provenienza diversa al momento dell’iscrizione possono cambiare l’attribuzione.',
        'Controllare l’attribuzione con un account di prova e ricontare le iscrizioni nel periodo successivo.');
  }
  if (assenti.length) limiti.push('Dati non disponibili per ' + assenti.join(', ') + '.');
  limiti.push('Ultimi 30 giorni, compreso oggi in UTC, rispetto ai 30 precedenti. Oggi è parziale.',
    'Clic e visite possono ripetersi. Un pacchetto può generare più righe di vendita.',
    'Per fonte e campagna si mostra la prima per ingressi, da 5 in su. Possono acquistare anche iscritti precedenti.',
    'ROI non calcolabile. Mancano costi completi e margini attribuibili.');
  const contesto = [...limiti, ...indicatori.map((v) => v.titolo + ' · ' + v.valore + '. ' + v.nota),
    ...segnali.map((s) => s.agente + ' · ' + s.titolo + '. ' + s.prova), ...dettagli].join('\n').slice(0, 3000);
  return { indicatori, segnali, limiti, contesto };
}

