import { tr } from './testi.mjs';
// Percorso verso l'esame: il modello della diagnosi. Nessun accesso alla pagina, così si prova da solo con Node.
//
// In ingresso le risposte dello studente su due fronti:
//   punto di arrivo   corso di laurea, crediti, tipo di prova, obiettivo di voto, argomenti del suo programma, data
//   punto di partenza scuola, voto di matematica, anni dal diploma, prerequisiti, lezioni seguite, tentativi,
//                     livello dichiarato capitolo per capitolo, dove si blocca
// In uscita: livello delle basi, livello della prova, ore di studio che servono, ore disponibili e il percorso
// a tappe con le date. Niente domande di esercizio: Carmine le ha tolte il 29/11/2026 («esempiucci inutili»),
// contano le domande specifiche allo studente.
// Dal 29/11/2026 chi sceglie «altro» precisa: un corso, una scuola, una prova o una difficoltà scritti dallo
// studente, un numero di crediti qualsiasi, voci del programma aggiunte a mano (senza ore).
//
// La base del conto delle ore è la norma: a un credito corrispondono 25 ore di impegno complessivo dello
// studente (DM 270/2004, art. 5). Tutti gli altri valori sono ipotesi dichiarate, da tarare con Carmine:
// stanno tutti qui sotto, e cambiandoli cambiano conti e testi.
export const MODELLO = {
  oreCfu: 25,
  // Ore di lezione in aula per credito (varia da ateneo ad ateneo): chi le ha seguite le ha già spese.
  oreLezioniPerCfu: 8,
  cfuSeNonSa: 9,
  fattoreBasi: { solide: 1, lacune: 1.2, deboli: 1.4 },
  // Ore di ripasso per ogni prerequisito secondo la risposta.
  orePrerequisito: { sicuro: 0, incerto: 4, difficolta: 8 },
};

// Fuori dall'università non ci sono crediti: le ore di un argomento sono il tempo per studiarne il materiale
// del sito (scelta di Carmine del 29/11/2026). I minuti per paragrafo e per esercizio sono ipotesi da tarare.
export const MATERIALE = {
  minutiParagrafo: 10,
  minutiSvolto: 15,
  minutiDaFare: 15,
  // Parte delle ore che le lezioni in classe hanno già coperto, per chi le ha seguite tutte.
  quotaLezioni: 0.3,
  quotaSimulazioni: 0.1,
};

// Tipi di guida, decisi dal catalogo (`tipo`): che cosa si prepara, con che parole e con quali schermate.
//   esame     materie universitarie e semestre filtro: crediti, corso di laurea, appello
//   verifica  superiori: verifica, interrogazione, recupero del debito o maturità, sugli argomenti scelti
//   test      test di ingresso · concorso: materie per concorsi · precorso: prima dell'inizio dei corsi
const articoli = (il, al, del) => ({ il, al, del });
export const TIPI = {
  esame: { fasi: ['corso', 'data', 'prova', 'programma', 'scuola', 'basi', 'studio', 'capitoli', 'tempo'], sezione: tr("Il tuo esame"), parole: articoli(tr("l’esame"), tr("all’esame"), tr("dell’esame")), simulazioni: tr("Simulazioni d’esame") },
  verifica: { fasi: ['prova', 'data', 'programma', 'scuola', 'studio', 'capitoli', 'tempo'], sezione: tr("La tua verifica"), parole: articoli(tr("la verifica"), tr("alla verifica"), tr("della verifica")), simulazioni: tr("Simulazioni di verifica") },
  test: { fasi: ['data', 'prova', 'programma', 'scuola', 'studio', 'capitoli', 'tempo'], sezione: tr("Il tuo test"), parole: articoli(tr("il test"), tr("al test"), tr("del test")), simulazioni: tr("Simulazioni del test") },
  concorso: { fasi: ['data', 'prova', 'programma', 'scuola', 'studio', 'capitoli', 'tempo'], sezione: tr("Il tuo concorso"), parole: articoli(tr("il concorso"), tr("al concorso"), tr("del concorso")), simulazioni: tr("Simulazioni della prova") },
  precorso: { fasi: ['data', 'programma', 'scuola', 'studio', 'capitoli', 'tempo'], sezione: tr("Il tuo traguardo"), parole: articoli(tr("l’inizio dei corsi"), tr("all’inizio dei corsi"), tr("dell’inizio dei corsi")), simulazioni: tr("Prove a tempo") },
};
export const tipoDi = (catalogo) => (TIPI[catalogo.tipo] ? catalogo.tipo : 'esame');
// Superiori: che cosa prepara lo studente. Verifica e interrogazione riguardano pochi argomenti, scelti da lui;
// recupero e maturità partono da tutti gli argomenti dell'anno. Il quarto valore sono le parole usate nei testi.
export const PROVE_SUPERIORI = [
  ['verifica', tr("Una verifica scritta"), 1, articoli(tr("la verifica"), tr("alla verifica"), tr("della verifica"))],
  ['interrogazione', tr("Un’interrogazione"), 1, articoli(tr("l’interrogazione"), tr("all’interrogazione"), tr("dell’interrogazione"))],
  ['recupero', tr("Il recupero del debito"), 1, articoli(tr("l’esame di recupero"), tr("all’esame di recupero"), tr("dell’esame di recupero"))],
  ['maturita', tr("L’esame di maturità"), 1, articoli(tr("la maturità"), tr("alla maturità"), tr("della maturità"))],
];
export const proveSuperiori = (catalogo) => PROVE_SUPERIORI.filter((v) => v[0] !== 'maturita' || catalogo.maturita);
export const SU_POCHI_ARGOMENTI = ['verifica', 'interrogazione'];
export const OBIETTIVI_SUPERIORI = [
  ['passare', tr("La sufficienza"), 0.85, '6'],
  ['buono', tr("Un buon voto"), 1, tr("7 o 8")],
  ['alto', tr("Un voto alto"), 1.2, tr("9 o 10")],
];
export const OBIETTIVI_TEST = [
  ['passare', tr("Superare la soglia"), 0.85, tr("il minimo richiesto")],
  ['buono', tr("Un punteggio sicuro"), 1, tr("sopra la soglia con margine")],
  ['alto', tr("Un punteggio alto"), 1.2, tr("per la graduatoria")],
];
export const obiettiviDi = (catalogo) => ({ esame: OBIETTIVI, verifica: OBIETTIVI_SUPERIORI })[tipoDi(catalogo)] || OBIETTIVI_TEST;
// Parole per ciò che si prepara: nelle superiori dipendono dalla scelta dello studente.
export const paroleDi = (catalogo, p) => (tipoDi(catalogo) === 'verifica' && PROVE_SUPERIORI.find((v) => v[0] === p.prova)?.[3]) || TIPI[tipoDi(catalogo)].parole;
// Corsi di laurea proposti: quelli del catalogo quando la materia ne ha di propri (semestre filtro).
export const corsiDi = (catalogo) => (catalogo.corsi?.length ? [...catalogo.corsi.map(([k, t]) => [k, t, 1]), CORSI.at(-1)] : CORSI);

// Ogni voce: [valore, testo, peso o fattore, descrizione].
export const CORSI = [
  ['ingegneria', tr("Ingegneria"), 1],
  ['matematica', tr("Matematica o Fisica"), 1.2],
  ['informatica', tr("Informatica"), 1],
  ['economia', tr("Economia o Statistica"), 0.85],
  ['scienze', tr("Chimica, Biologia, Farmacia o Scienze naturali"), 0.8],
  ['architettura', tr("Architettura o Design"), 0.8],
  ['altro', tr("Un altro corso di laurea"), 1],
];
export const CFU_POSSIBILI = [6, 8, 9, 10, 12];
export const PROVE = [
  ['scritto', tr("Scritto con soli esercizi"), 1],
  ['teoria', tr("Scritto con esercizi e domande di teoria"), 1.1],
  ['orale', tr("Scritto e orale"), 1.2],
  ['altra', tr("Un’altra modalità"), 1.1],
  ['nonso', tr("Non lo so ancora"), 1.1],
];
export const OBIETTIVI = [
  ['passare', tr("Passare l’esame"), 0.85, tr("dal 18 in su")],
  ['buono', tr("Un buon voto"), 1, tr("24 o più")],
  ['alto', tr("Un voto alto"), 1.2, tr("27 o più")],
];
export const SCUOLE = [
  ['scientifico', tr("Liceo scientifico"), 2],
  ['applicate', tr("Liceo scientifico, scienze applicate"), 2],
  ['classico', tr("Liceo classico"), 1],
  ['umanistico', tr("Liceo linguistico, artistico o delle scienze umane"), 0.5],
  ['tecnologico', tr("Istituto tecnico tecnologico"), 1.5],
  ['economico', tr("Istituto tecnico economico"), 1],
  ['professionale', tr("Istituto professionale"), 0.5],
  ['altro', tr("Altra scuola o diploma estero"), 1],
];
export const VOTI = [
  ['5', tr("5 o meno"), 0],
  ['6', '6', 0.5],
  ['7', '7', 1],
  ['8', '8', 1.5],
  ['9', '9', 2],
  ['10', '10', 2],
];
export const DIPLOMA = [
  ['scuola', tr("Sono ancora a scuola"), 0],
  ['ora', tr("Da meno di 2 anni"), 0],
  ['medio', tr("Da 2 o 3 anni"), -0.5],
  ['lungo', tr("Da più di 3 anni"), -1],
];
// Basi generali di matematica, per le materie di cui il catalogo non indica le basi richieste.
export const PREREQUISITI = [
  ['disequazioni', tr("Equazioni e disequazioni")],
  ['logaritmi', tr("Esponenziali e logaritmi")],
  ['trigonometria', tr("Trigonometria")],
  ['analitica', tr("Rette e parabole nel piano")],
];
export const SICUREZZA = [
  ['sicuro', tr("Sicuro"), 1],
  ['incerto', tr("Incerto"), 0.5],
  ['difficolta', tr("In difficoltà"), 0],
];
export const LEZIONI = [
  ['tutte', tr("Tutte"), 1],
  ['molte', tr("Più della metà"), 0.7],
  ['poche', tr("Meno della metà"), 0.3],
  ['no', tr("Nessuna"), 0],
];
// Il terzo valore è la quota delle ore riservata alle simulazioni d'esame finali.
export const TENTATIVI = [
  ['prima', tr("È la prima volta"), 0.1],
  ['una', tr("L’ho già provato una volta"), 0.12],
  ['piu', tr("L’ho provato più volte"), 0.15],
];
// Dove lo studente si blocca: può indicare più difficoltà (Carmine, 29/11/2026). Il quarto valore è ciò su cui
// il percorso insiste in ogni tappa.
export const BLOCCHI = [
  ['teoria', tr("Capire la teoria"), 0, tr("più tempo sulla teoria prima delle schede")],
  ['impostare', tr("Impostare l’esercizio davanti al foglio bianco"), 0, tr("schede svolte un passaggio alla volta")],
  ['calcoli', tr("Arrivare in fondo ai calcoli senza errori"), 0, tr("esercizi da fare con la verifica della risposta")],
  ['tempo', tr("Finire nel tempo della prova"), 0, tr("domande a tempo")],
  ['inizio', tr("Non so da dove cominciare"), 0, tr("un ordine preciso, una tappa alla volta")],
  ['altro', tr("Un’altra difficoltà"), 0, ''],
];
// Livello dichiarato per ogni capitolo: il terzo valore è la parte delle ore del capitolo che resta da fare.
export const LIVELLI = [
  ['mai', tr("Mai visto"), 1, tr("da studiare")],
  ['lezione', tr("Visto a lezione"), 0.8, tr("da studiare, già visto a lezione")],
  ['errori', tr("Esercizi con errori"), 0.5, tr("da consolidare")],
  ['so', tr("Lo so fare"), 0.2, tr("ripasso")],
];
// Da mezz'ora a quattro ore al giorno (Carmine, 28/11/2026: c'è chi studia tre o quattro ore).
// Crediti che si possono scrivere a mano quando l'esame non ne vale 6, 8, 9, 10 o 12.
export const CFU_MINIMI = 1;
export const CFU_MASSIMI = 30;
export const MINUTI_POSSIBILI = [30, 60, 90, 120, 180, 240];
export const SETTIMANE_SENZA_DATA = 6;

const voce = (lista, valore) => lista.find((v) => v[0] === valore);
const GIORNO = 86400000;
export const mezzanotte = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const aggiungi = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const daIso = (s) => {
  const [a, m, g] = String(s).split('-').map(Number);
  return new Date(a, m - 1, g);
};
export const giorniFra = (a, b) => Math.round((mezzanotte(b) - mezzanotte(a)) / GIORNO);

// Giorni di studio: da domani al giorno prima dell'esame, nei giorni della settimana scelti (0 = domenica).
export function giorniDiStudio(oggi, esame, giorni) {
  const fine = esame ? aggiungi(esame, -1) : aggiungi(oggi, SETTIMANE_SENZA_DATA * 7);
  const out = [];
  for (let d = aggiungi(oggi, 1); d <= fine; d = aggiungi(d, 1)) if (giorni.includes(d.getDay())) out.push(d);
  return out;
}

// Le basi che la materia dà per note: quelle del catalogo (lette dallo Studio guidato), altrimenti le generali.
// Solo le guide per un esame chiedono le basi.
export const prerequisitiDi = (catalogo) => (tipoDi(catalogo) !== 'esame' ? [] : catalogo.prerequisiti?.length ? catalogo.prerequisiti.map((x) => [x.k, x.nome]) : PREREQUISITI);
// Chi è già diplomato non vede «Sono ancora a scuola» quando la guida è per un esame universitario.
export const diplomaDi = (catalogo) => (tipoDi(catalogo) === 'esame' ? DIPLOMA.filter((v) => v[0] !== 'scuola') : DIPLOMA);

const mezzeOre = (ore) => Math.round((ore * 60) / 30) * 30;
const scritto = (testo) => String(testo || '').trim();

export function diagnosi(catalogo, p, adesso = new Date()) {
  const M = MODELLO;
  const oggi = mezzanotte(adesso);
  const esame = p.esame ? daIso(p.esame) : null;
  const cfu = p.cfu >= CFU_MINIMI && p.cfu <= CFU_MASSIMI ? p.cfu : M.cfuSeNonSa;
  const tipo = tipoDi(catalogo);
  const conCrediti = tipo === 'esame';
  const corso = voce(corsiDi(catalogo), p.corso) || CORSI.at(-1);
  const prova = conCrediti ? voce(PROVE, p.prova) || PROVE.at(-1) : voce(proveSuperiori(catalogo), tipo === 'verifica' ? p.prova : '') || ['', '', 1];
  const obiettivo = voce(obiettiviDi(catalogo), p.obiettivo) || obiettiviDi(catalogo)[1];
  const scuola = voce(SCUOLE, p.scuola);
  const voto = voce(VOTI, p.voto);
  const diploma = voce(DIPLOMA, p.diploma);
  // Le lezioni si chiedono per esami e superiori, i tentativi per esami, test e concorsi.
  const chiedeLezioni = conCrediti || tipo === 'verifica';
  const chiedeTentativi = conCrediti || tipo === 'test' || tipo === 'concorso';
  const lezioni = chiedeLezioni ? voce(LEZIONI, p.lezioni) || LEZIONI[2] : LEZIONI.at(-1);
  const tentativi = chiedeTentativi ? voce(TENTATIVI, p.tentativi) || TENTATIVI[0] : null;
  // Più difficoltà, nell'ordine dell'elenco; una guida salvata prima ne aveva una sola (p.blocco).
  const scelti = Array.isArray(p.blocchi) ? p.blocchi : p.blocco ? [p.blocco] : [];
  const blocchi = BLOCCHI.filter((b) => b[0] !== 'altro' && scelti.includes(b[0]));

  // 1. Punto di partenza: scuola, voto, anni dal diploma e prerequisiti danno un punteggio da 0 a 8.
  const prerequisiti = prerequisitiDi(catalogo).map(([k, nome]) => ({ k, nome, risposta: p.prerequisiti?.[k] || 'incerto' }));
  // Le basi valgono da 0 a 4 punti qualunque sia il loro numero (quattro le generali, fino a cinque dal catalogo).
  const puntiBasi = prerequisiti.length ? (prerequisiti.reduce((a, r) => a + voce(SICUREZZA, r.risposta)[2], 0) / prerequisiti.length) * 4 : 2;
  const punti = (scuola?.[2] ?? 1) + (voto?.[2] ?? 1) + (diploma?.[2] ?? 0) + puntiBasi;
  // Nelle superiori conta solo il voto dell'ultima pagella: da 8 in su solide, 6 o 7 con lacune, sotto da ricostruire.
  const basi = tipo === 'verifica' ? ((voto?.[2] ?? 1) >= 1.5 ? 'solide' : (voto?.[2] ?? 1) >= 0.5 ? 'lacune' : 'deboli') : punti >= 6 ? 'solide' : punti >= 4 ? 'lacune' : 'deboli';
  const daRipassare = prerequisiti.filter((r) => r.risposta !== 'sicuro');

  // 2. Punto di arrivo: corso di laurea e tipo di prova danno il livello della prova.
  const fattoreProva = corso[2] * prova[2];
  const livelloProva = fattoreProva >= 1.2 ? 'alto' : fattoreProva >= 1 ? 'medio' : 'base';

  // 3. Ore: crediti × ore di studio individuale per credito, corrette per prova e obiettivo, ripartite sui
  // capitoli del programma dello studente in proporzione alle schede.
  // Senza crediti (superiori, test, concorsi, precorso) le ore di un argomento sono il tempo per studiarne il
  // materiale del sito: paragrafi di teoria, esercizi svolti, esercizi da fare.
  const nelProgramma = catalogo.capitoli.filter((c) => !p.programma || p.programma.includes(c.slug));
  const capitoli = nelProgramma.length ? nelProgramma : catalogo.capitoli;
  const schedeTotali = capitoli.reduce((a, c) => a + c.schede.length, 0);
  const oreMateriale = (c) => ((c.teoria?.length || 0) * MATERIALE.minutiParagrafo + c.schede.reduce((a, sc) => a + (sc.e || 0), 0) * MATERIALE.minutiSvolto + (c.dafare || 0) * MATERIALE.minutiDaFare) / 60;
  const fattoreSenzaCrediti = obiettivo[2] * (1 - MATERIALE.quotaLezioni * lezioni[2]);
  const orePerCfu = M.oreCfu - M.oreLezioniPerCfu * lezioni[2];
  const oreProgramma = conCrediti ? cfu * orePerCfu * fattoreProva * obiettivo[2] : capitoli.reduce((a, c) => a + oreMateriale(c), 0) * fattoreSenzaCrediti;
  const quotaSimulazioni = tentativi ? tentativi[2] : MATERIALE.quotaSimulazioni;
  const oreCapitolo = (c) => (conCrediti ? (oreProgramma * (1 - quotaSimulazioni) * c.schede.length) / schedeTotali : oreMateriale(c) * fattoreSenzaCrediti);

  const tappe = [];
  if (daRipassare.length)
    tappe.push({
      fase: 'basi',
      tipo: 'prerequisiti',
      slug: 'prerequisiti',
      nome: tr("Prerequisiti"),
      stato: tr("da ripassare"),
      argomenti: daRipassare.map((r) => r.nome),
      minuti: mezzeOre(daRipassare.reduce((a, r) => a + M.orePrerequisito[r.risposta], 0)),
    });
  for (const c of capitoli) {
    const livello = voce(LIVELLI, p.capitoli?.[c.slug]) || LIVELLI[0];
    const piene = oreCapitolo(c);
    tappe.push({
      fase: 'programma',
      tipo: 'capitolo',
      slug: c.slug,
      nome: c.titolo,
      breve: c.nome,
      livello: livello[0],
      dichiarato: livello[1],
      stato: livello[3],
      minuti: Math.max(60, mezzeOre(piene * livello[2] * M.fattoreBasi[basi])),
      schede: c.schede.length,
      riservate: c.schede.filter((s) => !s.g).length,
      dafare: c.dafare,
      domande: c.domande,
    });
  }
  tappe.push({ fase: 'esame', tipo: 'simulazioni', slug: 'simulazioni', nome: TIPI[tipo].simulazioni, stato: tr("prova finale"), minuti: Math.max(30, mezzeOre(oreProgramma * quotaSimulazioni)) });

  // 4. Calendario: le tappe si mettono in fila nei giorni di studio; quelle che non entrano restano senza date.
  const date = giorniDiStudio(oggi, esame, p.giorni);
  const minutiNecessari = tappe.reduce((a, t) => a + t.minuti, 0);
  const minutiDisponibili = date.length * p.minuti;
  let giorno = 0,
    resto = p.minuti;
  for (const t of tappe) {
    let daFare = t.minuti;
    t.inizio = null;
    t.fine = null;
    while (daFare > 0 && giorno < date.length) {
      if (!t.inizio) t.inizio = date[giorno];
      const uso = Math.min(daFare, resto);
      daFare -= uso;
      resto -= uso;
      t.fine = date[giorno];
      if (resto === 0) {
        giorno++;
        resto = p.minuti;
      }
    }
    t.completa = daFare === 0;
  }
  const basta = minutiDisponibili >= minutiNecessari;
  const ultima = tappe.at(-1);
  // Al ritmo scelto, il giorno in cui il percorso finirebbe (anche oltre la data dell'esame).
  const giorniNecessari = Math.ceil(minutiNecessari / p.minuti);
  let finisceIl = null;
  if (p.giorni.length) {
    let n = 0;
    for (let d = aggiungi(oggi, 1); n < giorniNecessari && giorniFra(oggi, d) < 1200; d = aggiungi(d, 1)) {
      if (p.giorni.includes(d.getDay())) {
        n++;
        finisceIl = d;
      }
    }
  }
  const conta = (livelli) => tappe.filter((t) => t.tipo === 'capitolo' && livelli.includes(t.livello)).length;
  return {
    tipo,
    conCrediti,
    parole: paroleDi(catalogo, p),
    chiedeLezioni,
    chiedeTentativi,
    oggi,
    esame,
    cfu,
    cfuDichiarati: cfu === p.cfu,
    corso: (p.corso === 'altro' && scritto(p.corsoAltro)) || corso[1],
    prova: (p.prova === 'altra' && scritto(p.provaAltro)) || prova[1],
    obiettivo: obiettivo[1],
    obiettivoVoto: obiettivo[3],
    livelloProva,
    basi,
    punti,
    scuola: (p.scuola === 'altro' && scritto(p.scuolaAltro)) || scuola?.[1] || '',
    voto: voto?.[1] || '',
    diploma: diploma?.[1] || '',
    lezioni: lezioni[1],
    tentativi: tentativi?.[1] || '',
    blocchi: blocchi.map((b) => ({ testo: b[1], insiste: b[3] })),
    bloccoScritto: scelti.includes('altro') ? scritto(p.bloccoAltro) : '',
    prerequisitiDaRipassare: daRipassare.map((r) => r.nome),
    capitoliNelProgramma: capitoli.length,
    capitoliEsclusi: catalogo.capitoli.length - capitoli.length,
    // Voci del programma scritte dallo studente e non trovate fra i titoli della materia: non hanno ore.
    aggiunti: (p.aggiunti || []).map(scritto).filter(Boolean),
    daStudiare: conta(['mai', 'lezione']),
    daConsolidare: conta(['errori']),
    daRipassare: conta(['so']),
    orePerCfu,
    oreProgramma,
    tappe,
    giorniDisponibili: date.length,
    minutiNecessari,
    minutiDisponibili,
    basta,
    copertura: minutiNecessari ? Math.min(1, minutiDisponibili / minutiNecessari) : 1,
    fineStudio: basta ? ultima.fine : null,
    giorniDiMargine: basta && ultima.fine ? date.filter((d) => d > ultima.fine).length : 0,
    finisceIl,
    // Le schede riservate contano nelle tappe in cui le schede si studiano (non nei capitoli in solo ripasso).
    schedeRiservate: tappe.reduce((a, t) => a + (t.livello !== 'so' ? t.riservate || 0 : 0), 0),
    primaRiservata: tappe.find((t) => t.riservate && t.livello !== 'so') || null,
  };
}

// Quando il tempo non basta: i modi di cambiare il ritmo che lo fanno bastare (più ore al giorno, giorni in più,
// una via di mezzo fra le due). Per ciascun modo la modifica più piccola; si propone solo ciò che basta davvero.
export function aggiustamenti(catalogo, p, adesso = new Date()) {
  if (diagnosi(catalogo, p, adesso).basta) return [];
  const basta = (modifica) => diagnosi(catalogo, { ...p, ...modifica }, adesso).basta;
  const liberi = [6, 0, 1, 2, 3, 4, 5].filter((g) => !p.giorni.includes(g)); // prima il fine settimana
  const conGiorni = (quanti) => [...p.giorni, ...liberi.slice(0, quanti)].sort((a, b) => a - b);
  const piuLunghe = MINUTI_POSSIBILI.filter((m) => m > p.minuti);
  const out = [];
  // Più ore al giorno: la prima durata che basta.
  const piuLunga = piuLunghe.find((m) => basta({ minuti: m }));
  if (piuLunga) out.push({ tipo: 'minuti', minuti: piuLunga });
  // Più giorni a settimana: il minor numero di giorni che basta.
  let giorniInPiu = 0;
  for (let n = 1; n <= liberi.length && !giorniInPiu; n++) if (basta({ giorni: conGiorni(n) })) giorniInPiu = n;
  if (giorniInPiu) out.push({ tipo: 'giorni', giorni: conGiorni(giorniInPiu), nuovi: liberi.slice(0, giorniInPiu) });
  // Una via di mezzo: meno ore della prima scelta e meno giorni della seconda, insieme.
  // Se nessuna delle due basta da sola, è l'unico rimedio sul ritmo.
  const durate = piuLunga ? piuLunghe.filter((m) => m < piuLunga) : piuLunghe;
  const giorniMax = giorniInPiu ? giorniInPiu - 1 : liberi.length;
  mezzo: for (const m of durate) {
    for (let n = 1; n <= giorniMax; n++) {
      if (basta({ minuti: m, giorni: conGiorni(n) })) {
        out.push({ tipo: 'entrambi', minuti: m, giorni: conGiorni(n), nuovi: liberi.slice(0, n) });
        break mezzo;
      }
    }
  }
  return out;
}

export function totali(catalogo) {
  const somma = (f) => catalogo.capitoli.reduce((a, c) => a + f(c), 0);
  return {
    capitoli: catalogo.capitoli.length,
    schede: somma((c) => c.schede.length),
    esercizi: somma((c) => c.schede.reduce((a, s) => a + s.e, 0)),
    dafare: somma((c) => c.dafare),
    domande: somma((c) => c.domande),
  };
}

// Prezzo con lo sconto in vigore: l'offerta a tempo dell'account se c'è (vale lo sconto più alto, come al
// pagamento), altrimenti lo sconto del primo acquisto. Centesimi interi, come worker/stripe-digitale.mjs.
export function prezzo(catalogo, { primoAcquisto, offerta }) {
  const pieno = Math.round(catalogo.prezzo * 100);
  const benvenuto = primoAcquisto ? catalogo.benvenuto : 0;
  const perc = Math.max(benvenuto, offerta?.percentuale || 0);
  const totale = Math.round((pieno * (100 - perc)) / 100);
  return { pieno, perc, sconto: pieno - totale, totale, daOfferta: Boolean(offerta?.percentuale) && offerta.percentuale >= benvenuto };
}
