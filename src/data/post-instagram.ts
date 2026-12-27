// PDF dei post di Instagram (richiesta di Carmine del 06/12/2026): ogni carosello pubblicato si scarica in PDF
// dalla pagina /post-instagram con un account (il Worker controlla l'accesso a /pdf/post/<slug>.pdf):
// tutti i post, senza limite, con un account anche gratuito (dall'08/12/2026 sera, POST_GRATIS_PER_TUTTI in fondo).
// File: public/pdf/post/<slug>.pdf (le slide del carosello, una per pagina) e
// public/post-instagram/copertine/<slug>.webp (la prima slide, larga 640 px).
// Per aggiungere un post: i due file e una riga qui sotto, in cima (l'elenco è dal più recente).
// `pagine` è il numero di slide del carosello; `descrizione` riprende la prima frase della caption.
// `ig` è il codice breve del post su Instagram (instagram.com/p/<ig>/): serve al collegamento fra sito e Instagram
// (worker/pdf-post.mjs), che per rilasciare il PDF controlla il commento dello studente sotto quel post.
export const CATEGORIE_POST = ['Liceo', 'Analisi 1', 'Analisi 2', 'Algebra e geometria', 'Fisica', 'Statistica', 'Concorsi e test', 'Metodo di studio'] as const;
export type CategoriaPost = (typeof CATEGORIE_POST)[number];

export interface PostPdf {
  slug: string;
  titolo: string;
  descrizione: string;
  categoria: CategoriaPost;
  data: string; // giorno di pubblicazione su Instagram, AAAA-MM-GG
  ig: string; // codice breve del post su Instagram
  pagine: number;
}

// Post in attesa (27/12/2026, richiesta di Carmine: «un archivio che controlla i post pubblicati, li associa al
// materiale interno e, quando corrispondono, pubblica quel post anche sul sito»). Prima di pubblicare un post su
// Instagram si caricano PDF e copertina e si aggiunge qui una riga, senza il codice `ig`, che ancora non esiste.
// La riga resta nascosta nella pagina. Il sito guarda gli ultimi post di Instagram (worker/pdf-post.mjs,
// `abbinatiPost`) e, quando ne trova uno che comincia con `caption` e ha `slide` immagini, registra il suo codice:
// da quel momento il post compare in /post-instagram e il PDF si scarica, senza una nuova pubblicazione del sito.
// `caption` = l'inizio della caption, uguale a quello del post (maiuscole e spazi non contano);
// `slide` = numero di immagini del carosello; `dal` = giorno da cui il post può uscire (i post più vecchi non valgono).
// Alla pubblicazione successiva del sito la riga si sposta in POST_PDF con il suo `ig` e si toglie da qui.
export interface PostInAttesa extends Omit<PostPdf, 'ig'> {
  caption: string;
  slide: number;
  dal: string;
  ora?: string; // ora di uscita in coda, «13:00» o «20:30» (ora italiana): si legge nella dashboard, «Post in attesa»
}
export const POST_IN_ATTESA: PostInAttesa[] = [
  // In coda su Metricool per lunedì 28/12/2026 alle 13:00: la riga resta qui finché il post non è uscito.
  { slug: 'compito-analisi-1-28-dicembre', data: '2026-12-28', ora: '13:00', dal: '2026-12-28', slide: 18, caption: 'Compito svolto: Matematica del continuo, Informatica, Statale di Milano.', pagine: 18, categoria: 'Analisi 1', titolo: 'Compito di Analisi 1 svolto: Statale di Milano, 25 gennaio 2024', descrizione: 'La prova scritta di Matematica del continuo (Informatica, Statale di Milano) del 25 gennaio 2024: quesiti a risposta chiusa, serie geometrica, equazione in campo complesso, studio di funzione, teorema di Fermat.' },
  // In coda su Metricool per lunedì 28/12/2026 alle 20:30: la riga resta qui finché il post non è uscito.
  { slug: 'sei-errori-analisi-1', data: '2026-12-28', ora: '20:30', dal: '2026-12-28', slide: 8, caption: 'I 6 errori di Analisi 1 che ti costano l’esame.', pagine: 8, categoria: 'Analisi 1', titolo: 'I 6 errori di Analisi che ti costano l’esame', descrizione: 'Sei errori da compito di Analisi 1, ciascuno con lo svolgimento sbagliato, quello corretto e la spiegazione completa.' },
  // In coda su Metricool per martedì 29/12/2026 alle 13:00: la riga resta qui finché il post non è uscito.
  { slug: 'teoria-di-fisica-1', data: '2026-12-29', ora: '13:00', dal: '2026-12-29', slide: 20, caption: 'La teoria di Fisica 1, dalla cinematica', pagine: 20, categoria: 'Fisica', titolo: 'La teoria di Fisica 1', descrizione: 'Dalla cinematica all’entropia: ogni legge con ipotesi e tesi in evidenza, le dimostrazioni, un disegno e gli esempi, con tutte le formule in una pagina.' },
];

export const POST_PDF: PostPdf[] = [
  { slug: 'eserciziario-limiti', data: '2026-12-27', ig: 'Dhcs0QXFeRC', pagine: 36, categoria: 'Analisi 1', titolo: 'Eserciziario sui limiti', descrizione: '200 limiti in ordine di difficoltà, dalle forme determinate agli sviluppi di Taylor, tutti svolti e spiegati.' },
  { slug: 'esercitazione-3-esame-scritto-analisi-1', data: '2026-12-26', ig: 'DhaXlBroQRX', pagine: 67, categoria: 'Analisi 1', titolo: 'Esercitazione n. 3 per l’esame scritto di Analisi 1', descrizione: '40 esercizi e 24 domande di teoria su estremo superiore, funzioni continue, derivabilità, massimi e minimi, asintoti, aree, somma di una serie e convergenza con parametro, tutti svolti.' },
  { slug: 'fisica-del-liceo-formulario', data: '2026-12-22', ig: 'DhQO87PIbx1', pagine: 16, categoria: 'Liceo', titolo: 'La Fisica del liceo in una pagina: il formulario', descrizione: 'Le formule dei cinque anni di fisica del liceo in una pagina, poi una pagina per argomento con la spiegazione, le formule, un disegno e gli esempi con i numeri.' },
  { slug: 'compito-analisi-1-21-dicembre', data: '2026-12-21', ig: 'DhNcj-UoW4S', pagine: 17, categoria: 'Analisi 1', titolo: 'Compito di Analisi 1 svolto: Tor Vergata, 9 luglio 2026', descrizione: 'La prova scritta di Tor Vergata del 9 luglio 2026: studio di funzione con valore assoluto ed esponenziale, limite con Taylor, integrale improprio con parametro, problema di Cauchy.' },
  { slug: 'maturita-2025-2024-seconda-prova-matematica', data: '2026-12-19', ig: 'DhIRramoWS6', pagine: 40, categoria: 'Liceo', titolo: 'Seconda prova di matematica svolta: maturità 2025 e 2024', descrizione: 'Il problema 1 e tutti gli 8 quesiti della seconda prova di matematica del 2025 e del 2024, con il testo ufficiale, svolti passo per passo con i grafici.' },
  { slug: 'le-equazioni-in-una-pagina', data: '2026-12-18', ig: 'DhFuhbioVLy', pagine: 11, categoria: 'Liceo', titolo: 'Le equazioni in una pagina', descrizione: 'Per ogni tipo di equazione i passaggi e le condizioni da controllare, dal primo grado ai sistemi lineari, poi una pagina per tipo con gli esempi svolti.' },
  { slug: 'domande-prima-dell-esame-analisi-1', data: '2026-12-17', ig: 'DhEC3QlHSUM', pagine: 5, categoria: 'Analisi 1', titolo: 'Ehi, prima dell’esame rispondi a queste domande', descrizione: 'Dieci domande d’esame di Analisi 1 a tre risposte, ciascuna con la risposta giusta, la spiegazione completa e l’errore in cui si cade.' },
  { slug: 'matematica-test-di-ingresso', data: '2026-12-17', ig: 'DhDTZGhof-H', pagine: 14, categoria: 'Concorsi e test', titolo: 'La matematica che serve per superare i test d’ingresso', descrizione: 'La matematica dei test d’ingresso in una pagina, con gli argomenti dei sillabi CISIA, e dodici quesiti tipo test svolti.' },
  { slug: 'il-dominio-in-una-pagina', data: '2026-12-16', ig: 'DhBVwgBnaVG', pagine: 9, categoria: 'Liceo', titolo: 'Il dominio in una pagina', descrizione: 'La condizione da scrivere per ogni tipo di funzione, dalle fratte alle goniometriche, poi la spiegazione di ogni condizione con 25 esercizi svolti.' },
  { slug: 'esercitazione-esame-scritto-analisi-2', data: '2026-12-16', ig: 'DhAi_QhIG_B', pagine: 26, categoria: 'Analisi 2', titolo: 'Esercitazione per l’esame scritto di Analisi 2', descrizione: '34 esercizi su limiti, massimi e minimi, integrali doppi, forme differenziali e campi conservativi, dal più semplice al più difficile, tutti svolti.' },
  { slug: 'le-disequazioni-in-una-pagina', data: '2026-12-15', ig: 'Dg9_6aLIL_n', pagine: 11, categoria: 'Liceo', titolo: 'Le disequazioni in una pagina', descrizione: 'Uno schema per ogni tipo di disequazione, dal primo grado alle goniometriche, poi la spiegazione di ogni schema con 25 esercizi svolti.' },
  { slug: 'simulazione-cattolica-matematica-generale-modulo-a', data: '2026-12-14', ig: 'Dg8LKwnmSaV', pagine: 17, categoria: 'Analisi 1', titolo: 'Simulazione CATTOLICA di Matematica Generale, Modulo A', descrizione: 'Simulazione d’esame di Matematica Generale (Cattolica), Modulo A: 8 domande a risposta multipla e 2 esercizi, con lo svolgimento completo.' },
  { slug: 'esercitazione-2-esame-scritto-analisi-1', data: '2026-12-14', ig: 'Dg7cxY_IY6Z', pagine: 47, categoria: 'Analisi 1', titolo: 'Esercitazione n. 2 per l’esame scritto di Analisi 1', descrizione: '64 esercizi su numeri complessi, successioni, derivabilità, integrali, Taylor, integrali impropri, serie di potenze ed equazioni differenziali, dal più semplice al più difficile, tutti svolti.' },
  { slug: 'simulazione-orale-analisi-1', data: '2026-12-13', ig: 'Dg5n0yOnQmo', pagine: 10, categoria: 'Analisi 1', titolo: 'Simulazione dell’orale di Analisi 1', descrizione: 'Nove domande del professore con le controdomande: per ciascuna la risposta completa, che cosa valuta il professore e che cosa fare quando non si ricorda.' },
  { slug: 'matematica-generale-in-una-pagina', data: '2026-12-13', ig: 'Dg4342xIUoF', pagine: 13, categoria: 'Analisi 1', titolo: 'Matematica generale in una pagina', descrizione: 'Matematica generale in una pagina, poi per ogni argomento le formule e l’esercizio tipico in cui si usano.' },
  { slug: 'esercitazione-esame-scritto-analisi-1', data: '2026-12-11', ig: 'Dg0ks85GYRB', pagine: 19, categoria: 'Analisi 1', titolo: 'Esercitazione per l’esame scritto di Analisi 1', descrizione: '32 esercizi su limiti, derivate, integrali e serie, dal più semplice al più difficile, tutti svolti.' },
  { slug: 'come-gestire-ansia-da-esame', data: '2026-12-10', ig: 'Dgx2-bjmZU4', pagine: 9, categoria: 'Metodo di studio', titolo: 'Come gestire l’ansia da esame', descrizione: 'Sei cose da fare prima di un esame o di una verifica, dal mese prima fino al banco, ciascuna con lo studio da cui viene.' },
  { slug: 'statistica-in-9-mappe', data: '2026-12-10', ig: 'DgxKFAJoLAT', pagine: 11, categoria: 'Statistica', titolo: 'Statistica in 9 mappe', descrizione: 'Statistica descrittiva, calcolo combinatorio, probabilità, distribuzioni discrete e continue, campionamento, intervalli di confidenza, test di ipotesi, regressione lineare.' },
  { slug: 'goniometria-e-trigonometria', data: '2026-12-09', ig: 'Dguq9dtIAJX', pagine: 14, categoria: 'Liceo', titolo: 'Goniometria e trigonometria', descrizione: 'Per ogni argomento le formule, un disegno e un esempio svolto, dai radianti ai teoremi sui triangoli.' },
  { slug: '10-domande-orale-analisi-1', data: '2026-12-08', ig: 'DgszZ3XHWdD', pagine: 8, categoria: 'Analisi 1', titolo: '10 domande da orale di Analisi 1', descrizione: 'Dieci domande a cui si risponde sì o no, ciascuna con la risposta e la spiegazione completa: continuità, monotonia, serie, integrali impropri.' },
  { slug: 'analisi-2-tre-esercizi-disegnati', data: '2026-12-08', ig: 'DgsDTsDoC0h', pagine: 10, categoria: 'Analisi 2', titolo: 'Tre esercizi d’esame di Analisi 2', descrizione: 'Tre esercizi d’esame di Analisi 2, ognuno con il suo disegno: il baricentro di una torre di raffreddamento, il flusso attraverso un’antenna parabolica e il teorema di Stokes su una cupola.' },
  { slug: 'compito-analisi-1-7-dicembre', data: '2026-12-07', ig: 'DgqD_kTCeXt', pagine: 19, categoria: 'Analisi 1', titolo: 'Compito di Analisi 1 svolto', descrizione: 'Studio di funzione con l’arcoseno, due limiti, due serie, funzione integrale, problema di Cauchy.' },
  { slug: 'basi-per-ingegneria', data: '2026-12-07', ig: 'DgpdAzsody5', pagine: 20, categoria: 'Liceo', titolo: 'Le basi per Ingegneria', descrizione: 'Gli argomenti di matematica delle superiori che servono per iniziare Ingegneria, ognuno con formule, esempi svolti e il punto di Analisi 1 in cui serve.' },
  { slug: 'fisica-del-liceo-in-una-pagina', data: '2026-12-05', ig: 'DgkRPi4oEnf', pagine: 18, categoria: 'Liceo', titolo: 'La Fisica del liceo in una pagina', descrizione: 'Cinque anni di fisica del liceo in una pagina, poi ogni argomento spiegato con un esempio.' },
  { slug: 'teoria-di-analisi-1', data: '2026-12-04', ig: 'DgiUr3aCYjo', pagine: 20, categoria: 'Analisi 1', titolo: 'La teoria di Analisi 1', descrizione: 'Dai numeri reali alle equazioni differenziali: ogni teorema con ipotesi e tesi in evidenza, un grafico e un esempio.' },
  { slug: 'matematica-e-logica-concorsi', data: '2026-12-04', ig: 'DghtGW1oAhk', pagine: 20, categoria: 'Concorsi e test', titolo: 'Matematica e logica per i concorsi', descrizione: 'Le formule nella prima pagina, poi ogni argomento spiegato con un quiz svolto.' },
  { slug: 'dalle-elementari-all-universita', data: '2026-12-03', ig: 'DgfPciPIQUk', pagine: 20, categoria: 'Liceo', titolo: 'Dalle elementari all’università', descrizione: 'La matematica dalla prima elementare all’università, un anno per pagina.' },
  { slug: 'matematica-del-liceo-in-una-pagina', data: '2026-12-01', ig: 'DgZ-zPUoD6_', pagine: 15, categoria: 'Liceo', titolo: 'La matematica del liceo in una pagina', descrizione: 'Cinque anni di matematica del liceo in una pagina, poi ogni argomento spiegato con un esempio.' },
  { slug: 'compito-analisi-2-30-novembre', data: '2026-11-30', ig: 'DgYL0KcHfAd', pagine: 20, categoria: 'Analisi 2', titolo: 'Compito di Analisi 2 svolto', descrizione: 'Differenziabilità, estremi vincolati con Lagrange, integrale doppio in coordinate polari, flusso con il teorema della divergenza, serie di Fourier.' },
  { slug: 'esame-orale-10-cose-da-sapere', data: '2026-11-30', ig: 'DgXS7qMoJNi', pagine: 12, categoria: 'Metodo di studio', titolo: '10 cose da sapere prima di un esame orale', descrizione: 'Dalle regole dell’appello a come si enuncia un teorema.' },
  { slug: 'studio-di-funzione-arcotangente-logaritmo', data: '2026-11-29', ig: 'DgVMS_8lPun', pagine: 14, categoria: 'Analisi 1', titolo: 'Studio di funzione con arcotangente e logaritmo', descrizione: 'Lo studio completo, dal dominio al grafico; il segno si ricava con il teorema degli zeri.' },
  { slug: 'compito-analisi-1-28-novembre', data: '2026-11-28', ig: 'DgTJon_HSHc', pagine: 20, categoria: 'Analisi 1', titolo: 'Compito di Analisi 1 svolto', descrizione: 'Studio di funzione con valore assoluto, equazione in campo complesso, due serie, integrale improprio, problema di Cauchy.' },
  { slug: 'fisica-1-in-9-mappe', data: '2026-11-27', ig: 'DgQkCgOHcdt', pagine: 11, categoria: 'Fisica', titolo: 'Fisica 1 in 9 mappe', descrizione: 'Cinematica, dinamica del punto, lavoro ed energia, urti, corpo rigido, oscillazioni, gravitazione, fluidi, termodinamica.' },
  { slug: 'limiti-parte-3', data: '2026-11-26', ig: 'DgNBq46oN76', pagine: 10, categoria: 'Analisi 1', titolo: 'Limiti, parte 3: 18 esercizi svolti', descrizione: 'Limiti notevoli, cambi di variabile, teorema del confronto, forme indeterminate esponenziali, sviluppi di Taylor, un limite con parametro e uno con integrale.' },
  { slug: 'analisi-1-16-situazioni-esame', data: '2026-11-25', ig: 'DgLTRBZmaYv', pagine: 18, categoria: 'Analisi 1', titolo: '16 situazioni dell’esame di Analisi 1', descrizione: 'Per ogni situazione il metodo che si applica e un esempio svolto, dai limiti alle equazioni differenziali.' },
  { slug: 'test-autovalutazione-analisi-1', data: '2026-11-25', ig: 'DgKf7F0oO41', pagine: 10, categoria: 'Analisi 1', titolo: 'Test di autovalutazione di Analisi 1', descrizione: 'Otto esercizi con due risposte ciascuno; ogni errore indica il capitolo da ripassare.' },
  { slug: 'compito-algebra-e-geometria-24-novembre', data: '2026-11-24', ig: 'DgH7GvUoAvL', pagine: 20, categoria: 'Algebra e geometria', titolo: 'Compito di Algebra e Geometria svolto', descrizione: 'Sistema lineare con parametro, nucleo e immagine di un’applicazione lineare, diagonalizzazione ortogonale, rette sghembe e una domanda di teoria.' },
  { slug: 'compito-analisi-1-22-novembre', data: '2026-11-22', ig: 'DgCi3N1FVs_', pagine: 18, categoria: 'Analisi 1', titolo: 'Compito di Analisi 1 svolto', descrizione: 'Studio di funzione con funzione inversa, successione per ricorrenza, due integrali, serie, problema di Cauchy.' },
  { slug: 'sette-errori-analisi-1', data: '2026-11-20', ig: 'Df9wLHmoRGY', pagine: 9, categoria: 'Analisi 1', titolo: 'Sette errori all’esame di Analisi 1', descrizione: 'Sette errori frequenti all’esame, ciascuno con lo svolgimento corretto.' },
  { slug: 'studi-di-funzione-4-esercizi', data: '2026-11-19', ig: 'Df7CQ6cIO48', pagine: 13, categoria: 'Analisi 1', titolo: 'Studi di funzione: 4 esercizi svolti', descrizione: 'Esponenziale, razionale con asintoto obliquo, logaritmo e valore assoluto, dal dominio al grafico.' },
  { slug: 'integrali-18-esercizi', data: '2026-11-18', ig: 'Df5R7KNnRkS', pagine: 16, categoria: 'Analisi 1', titolo: 'Integrali: 18 esercizi svolti', descrizione: 'Immediati, per parti, per sostituzione, funzioni razionali, valori assoluti e integrali generalizzati.' },
  { slug: 'manuale-fisica-2', data: '2026-11-18', ig: 'Df4j_wAofNS', pagine: 20, categoria: 'Fisica', titolo: 'Fisica 2, il manuale', descrizione: 'Leggi con le ipotesi, esempi svolti ed errori tipici, dall’elettrostatica all’ottica.' },
  { slug: 'compito-fisica-1-17-novembre', data: '2026-11-17', ig: 'Df2EXCjoWy3', pagine: 9, categoria: 'Fisica', titolo: 'Compito di Fisica 1 svolto', descrizione: 'Molla e tratto scabro, cilindro che rotola senza strisciare, rame in acqua con le variazioni di entropia, teorema dell’energia cinetica.' },
  { slug: 'formulario-analisi-1', data: '2026-11-16', ig: 'Df0Gwo8HTad', pagine: 18, categoria: 'Analisi 1', titolo: 'Formulario di Analisi 1', descrizione: '16 capitoli, una pagina ciascuno, con le ipotesi sotto cui vale ogni formula.' },
  { slug: 'simulazione-tiec-parte-1', data: '2026-11-16', ig: 'Dfzd9LHIWC6', pagine: 20, categoria: 'Concorsi e test', titolo: 'Simulazione TIEC svolta, parte 1', descrizione: 'Logica e matematica del test di ammissione a Economia dell’Università Cattolica.' },
  { slug: 'limiti-altri-18-esercizi', data: '2026-11-15', ig: 'Dfwra-SIXwf', pagine: 10, categoria: 'Analisi 1', titolo: 'Limiti: altri 18 esercizi svolti', descrizione: 'Limiti notevoli, razionalizzazioni, gerarchia degli infiniti, forme indeterminate, valori assoluti e sviluppi di Taylor.' },
  { slug: 'formulario-fisica-2', data: '2026-11-13', ig: 'Dfr4v3aFIdT', pagine: 14, categoria: 'Fisica', titolo: 'Formulario di Fisica 2', descrizione: 'Dalla legge di Coulomb alle equazioni di Maxwell e all’ottica; ogni formula ha le condizioni in cui si applica.' },
  { slug: 'compito-analisi-1-12-novembre', data: '2026-11-12', ig: 'DfpFdmcERjA', pagine: 17, categoria: 'Analisi 1', titolo: 'Compito di Analisi 1 svolto', descrizione: 'Studio di funzione, serie con parametro, integrale improprio, limite con parametro, problema di Cauchy.' },
  { slug: 'compito-fisica-1-11-novembre', data: '2026-11-11', ig: 'DfnMcnyHZIX', pagine: 12, categoria: 'Fisica', titolo: 'Compito di Fisica 1 svolto', descrizione: 'Piano inclinato con attrito, asta che ruota e urta una pallina, ciclo termodinamico, teorema di Huygens-Steiner.' },
  { slug: 'manuale-fisica-1', data: '2026-11-11', ig: 'DfmepHEII5W', pagine: 20, categoria: 'Fisica', titolo: 'Fisica 1, il manuale', descrizione: 'Leggi, teoremi con le ipotesi ed esempi svolti, dalla cinematica alla termodinamica.' },
  { slug: 'equazioni-differenziali-8-esercizi', data: '2026-11-10', ig: 'DfkO0jGlH1W', pagine: 14, categoria: 'Analisi 1', titolo: 'Equazioni differenziali: 8 esercizi svolti', descrizione: 'Otto esercizi svolti di Analisi 1, uno per ogni tipologia d’esame.' },
  { slug: 'formulario-fisica-1', data: '2026-11-09', ig: 'DfhPo3QFXTL', pagine: 14, categoria: 'Fisica', titolo: 'Formulario di Fisica 1', descrizione: 'Dai vettori al secondo principio; ogni formula con le condizioni in cui vale.' },
  { slug: 'compito-analisi-2-6-novembre', data: '2026-11-06', ig: 'Dfafgj_lGSO', pagine: 17, categoria: 'Analisi 2', titolo: 'Compito di Analisi 2 svolto', descrizione: 'Dominio e piano tangente, curve e lavoro, integrali di superficie, Gauss-Green, Stokes.' },
  { slug: 'compito-analisi-1-3-novembre', data: '2026-11-03', ig: 'DfSpjKsFKh9', pagine: 19, categoria: 'Analisi 1', titolo: 'Compito di Analisi 1 svolto', descrizione: 'Studio di funzione, numeri complessi, serie con parametro, integrale improprio, problema di Cauchy, teoria.' },
  { slug: 'orale-analisi-1-puntata-2', data: '2026-11-01', ig: 'DfMnt6xFdUF', pagine: 10, categoria: 'Analisi 1', titolo: 'Verso l’orale di Analisi 1, puntata 2', descrizione: 'Principio di induzione, somma di Gauss, somma geometrica, disuguaglianza di Bernoulli, coefficienti binomiali, formula di Stifel e binomio di Newton.' },
  { slug: 'derivate-61-formule', data: '2026-10-31', ig: 'DfKMF_moF87', pagine: 10, categoria: 'Analisi 1', titolo: '61 formule sulle derivate', descrizione: 'Le formule numerate per famiglia e, negli esempi, come si usano negli esercizi.' },
  { slug: 'integrazione-per-parti', data: '2026-10-30', ig: 'DfIbUBSHVSD', pagine: 7, categoria: 'Analisi 1', titolo: 'Integrazione per parti', descrizione: 'Polinomi, arcotangente, l’integrale che ricompare e un integrale definito con l’area.' },
  { slug: 'limiti-18-esercizi', data: '2026-10-30', ig: 'DfHk2aroCYA', pagine: 10, categoria: 'Analisi 1', titolo: 'Limiti: 18 esercizi svolti', descrizione: 'Limiti notevoli, gerarchia degli infiniti, valori assoluti e sviluppi di Taylor.' },
  { slug: 'integrali-53-formule', data: '2026-10-29', ig: 'DfE90A1ke9A', pagine: 10, categoria: 'Analisi 1', titolo: '53 formule sugli integrali', descrizione: 'Le formule numerate per famiglia in una pagina e, negli esempi, come si usano negli esercizi.' },
  { slug: 'compito-analisi-1-28-ottobre', data: '2026-10-28', ig: 'DfCgfcMlAEf', pagine: 17, categoria: 'Analisi 1', titolo: 'Compito di Analisi 1 svolto', descrizione: 'Studio di funzione, integrale indefinito, equazione nel campo complesso, carattere di due serie.' },
  { slug: 'analisi-2-in-9-mappe', data: '2026-10-27', ig: 'DfALy7SFNtR', pagine: 10, categoria: 'Analisi 2', titolo: 'Analisi 2 in 9 mappe', descrizione: 'Nove mappe per gli esercizi, dai limiti in due variabili alle serie di Fourier.' },
  { slug: 'formulario-geometria-analitica', data: '2026-10-26', ig: 'De9CvfyoBXD', pagine: 10, categoria: 'Algebra e geometria', titolo: 'Formulario di geometria analitica', descrizione: 'Vettori, rette e piani, distanze, coniche e quadriche, con un esempio per ogni argomento.' },
  { slug: 'studio-di-funzione-a-tratti', data: '2026-10-25', ig: 'De6boEEFdc_', pagine: 10, categoria: 'Analisi 1', titolo: 'Studio di una funzione definita a tratti', descrizione: 'Asintoto obliquo, punto angoloso nell’origine, immagine e numero di soluzioni di f(x) = k al variare di k.' },
  { slug: 'maturita-2025-e-compito-analisi-1', data: '2026-10-24', ig: 'De4L4JkCDhh', pagine: 20, categoria: 'Analisi 1', titolo: 'Maturità scientifica 2025 e compito di Analisi 1', descrizione: 'I testi integrali della maturità scientifica 2025 e di un compito di Analisi 1 di gennaio 2025, svolti passo per passo.' },
  { slug: 'diagonalizzazione-matrice-3x3', data: '2026-10-23', ig: 'De2Q4SjFfOT', pagine: 10, categoria: 'Algebra e geometria', titolo: 'Diagonalizzazione di una matrice 3×3', descrizione: 'Dal polinomio caratteristico alle matrici P e D, con il caso delle matrici non diagonalizzabili.' },
  { slug: 'analisi-1-in-9-mappe', data: '2026-10-23', ig: 'De1U9-4lXSX', pagine: 10, categoria: 'Analisi 1', titolo: 'Analisi 1 in 9 mappe', descrizione: 'Numeri complessi, successioni, limiti, continuità e derivabilità, sviluppi di Taylor, studio di funzione, integrali indefiniti, integrali impropri, serie.' },
  { slug: 'cauchy-de-l-hopital-taylor', data: '2026-10-22', ig: 'DezkHN_lNhJ', pagine: 10, categoria: 'Analisi 1', titolo: 'Cauchy, de l’Hôpital e Taylor', descrizione: 'Per ogni teorema ipotesi, tesi e che cosa succede quando un’ipotesi non è soddisfatta, con i grafici dei controesempi.' },
  { slug: 'orale-analisi-1-puntata-1', data: '2026-10-22', ig: 'DeywRUUlVGQ', pagine: 10, categoria: 'Analisi 1', titolo: 'Verso l’orale di Analisi 1, puntata 1', descrizione: 'I numeri reali: √2 irrazionale, disuguaglianza triangolare, sup e inf, assioma di completezza, Archimede e densità di ℚ, con le dimostrazioni.' },
  { slug: 'limiti-esercizi-svolti', data: '2026-10-21', ig: 'DewKHc3oKrS', pagine: 10, categoria: 'Analisi 1', titolo: 'Limiti: radici, arcotangenti e sviluppi di Taylor', descrizione: 'Esercizi svolti con radici e valore assoluto, arcotangenti all’infinito e sviluppi di Taylor.' },
  { slug: 'compito-analisi-2-20-ottobre', data: '2026-10-20', ig: 'DeuhZdSiPZ_', pagine: 14, categoria: 'Analisi 2', titolo: 'Compito di Analisi 2 svolto', descrizione: 'Un compito di Analisi 2 svolto dall’inizio alla fine.' },
  { slug: 'manuale-analisi-2', data: '2026-10-20', ig: 'Detau4uiNk6', pagine: 20, categoria: 'Analisi 2', titolo: 'Analisi 2, il manuale', descrizione: 'Definizioni, teoremi con le ipotesi e formule, dalle funzioni di più variabili alle serie di Fourier.' },
  { slug: 'equazioni-differenziali', data: '2026-10-19', ig: 'DerFnaOiJXX', pagine: 12, categoria: 'Analisi 1', titolo: 'Equazioni differenziali', descrizione: 'Separabili, lineari, a coefficienti costanti, metodo di somiglianza e problema di Cauchy, con esercizi svolti.' },
  { slug: 'come-si-studia-analisi', data: '2026-10-18', ig: 'DeoiBKHFfFe', pagine: 10, categoria: 'Metodo di studio', titolo: 'Come si studia Analisi matematica', descrizione: 'Il confronto fra rileggere il testo e provare a riscriverlo a memoria.' },
  { slug: 'manuale-analisi-1', data: '2026-10-16', ig: 'DejYS7OCK39', pagine: 20, categoria: 'Analisi 1', titolo: 'Analisi 1, il manuale', descrizione: 'Definizioni, teoremi con le ipotesi e formule, dai numeri reali alle equazioni differenziali.' },
  { slug: 'compito-analisi-1-15-ottobre', data: '2026-10-15', ig: 'Dehe8_fCN3n', pagine: 17, categoria: 'Analisi 1', titolo: 'Compito di Analisi 1 svolto', descrizione: 'Studio di funzione, serie con parametro, integrale improprio, limite con parametro, problema di Cauchy.' },
  { slug: '10-limiti-in-ordine-di-difficolta', data: '2026-10-15', ig: 'Deg1SvnlTMw', pagine: 10, categoria: 'Analisi 1', titolo: '10 limiti in ordine di difficoltà', descrizione: 'Dal primo, che si risolve con Ruffini, all’ultimo, con Taylor composto.' },
  { slug: 'derivate-da-zero-all-esame', data: '2026-10-14', ig: 'DeeM_xbIFef', pagine: 10, categoria: 'Analisi 1', titolo: 'Le derivate di Analisi 1, da zero all’esame', descrizione: 'Dalla retta secante alla tangente, punti angolosi e cuspidi, regole di derivazione, monotonia, massimi e minimi, de l’Hôpital e un esercizio con parametri.' },
  { slug: 'analisi-2-funzioni-di-due-variabili', data: '2026-10-13', ig: 'DebfgkiG0Je', pagine: 10, categoria: 'Analisi 2', titolo: 'Analisi 2: 10 esercizi sulle funzioni di due variabili', descrizione: 'Dieci esercizi svolti delle prime settimane del corso, in ordine di difficoltà.' },
  { slug: '5-teoremi-analisi-1', data: '2026-10-12', ig: 'DeZDOqkm8AQ', pagine: 10, categoria: 'Analisi 1', titolo: 'I 5 teoremi di Analisi 1', descrizione: 'Weierstrass, zeri, Fermat, Rolle e Lagrange spiegati da zero.' },
  { slug: 'disequazioni-goniometriche', data: '2026-10-09', ig: 'DeSLEXMHTn6', pagine: 10, categoria: 'Liceo', titolo: '9 disequazioni goniometriche', descrizione: 'Nove disequazioni goniometriche svolte, in ordine di difficoltà.' },
  { slug: 'compito-analisi-1-8-ottobre', data: '2026-10-08', ig: 'DePsh-RmQXr', pagine: 9, categoria: 'Analisi 1', titolo: 'Compito di Analisi 1 svolto', descrizione: 'Studio di funzione, serie numerica, integrale definito, limite con Taylor.' },
];

export const PAGINA_POST = '/post-instagram';
// Dall'08/12/2026 sera (richiesta di Carmine: «lascia tutti gratuiti i PDF») tutti i post si scaricano con un account,
// anche gratuito, senza limite. Il prodotto «Tutti i PDF dei post» (39 €, in vendita solo l'08/12) non si vende più:
// le costanti qui sotto restano per l'abilitazione di chi l'avesse comprato (account, dashboard, vendite).
export const POST_GRATIS_PER_TUTTI = true;
export const PREZZO_TUTTI_I_POST = 39;
export const CHIAVE_TUTTI_I_POST = 'post-instagram';
export const TITOLO_TUTTI_I_POST = 'Tutti i PDF dei post di Instagram';
export const ACQUISTO_TUTTI_I_POST = '/acquisto?tipo=post';
export const PROFILO_INSTAGRAM = 'ripetizioni_di_analisi_mate';
export const linkInstagram = (p: PostPdf) => `https://www.instagram.com/p/${p.ig}/`;
export const pdfPost = (slug: string) => `/pdf/post/${slug}.pdf`;
export const copertinaPost = (slug: string) => `/post-instagram/copertine/${slug}.webp`;
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
export const dataPost = (iso: string) => {
  const [a, m, g] = iso.split('-').map(Number);
  return `${g} ${MESI[m - 1]} ${a}`;
};
