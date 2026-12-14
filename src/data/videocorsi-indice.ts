// Programma dei videocorsi, lezione per lezione: è il testo degli indici che Carmine dà agli iscritti
// (PDF «Indice …» nelle cartelle Drive dei corsi), senza i link ai video e ai PDF.
// Una lezione è una stringa; le righe dopo la prima (separate da \n) sono i punti dell'elenco
// così come compaiono nell'indice. Le formule sono fra $…$ (KaTeX).
// I titoli dei blocchi servono solo a raggruppare le lezioni nella pagina: nell'indice originale non ci sono.

export interface BloccoProgramma { titolo: string; lezioni: string[] }
export interface ParteProgramma { titolo?: string; blocchi: BloccoProgramma[] }

const INF = '$\\left[\\frac{\\infty}{\\infty}\\right]$';
const ZERO = '$\\left[\\frac{0}{0}\\right]$';
const POL = '$\\left[\\frac{\\text{Polinomio}}{\\text{Polinomio}}\\right]$';
const FS = '$\\left[\\frac{\\text{Funzione strana}}{\\text{Funzione strana}}\\right]$';

const PREREQUISITI = [
  'Disequazioni di primo e secondo grado polinomiali intere; differenza tra sistema di disequazioni e disequazione fratta',
  'Fattorizzazione; divisione tra polinomi; disequazioni di grado superiore al secondo; funzione valore assoluto; equazioni e disequazioni associate',
  'Disequazioni irrazionali; quattro casi tipici, varianti particolari; posso elevare al quadrato a destra e a sinistra per togliere la radice?',
  'Logaritmi: introduzione, regole, equazioni e disequazioni',
  'Esponenziali: introduzione, regole, equazioni e disequazioni',
];
const GONIOMETRIA = [
  'Goniometria: introduzione, circonferenza goniometrica; seno e coseno; angoli e radianti; identità fondamentale; equazioni e disequazioni con valori noti; arcoseno e arcocoseno',
  'Tangente; equazioni e disequazioni con tangente; rappresentazione grafica delle funzioni goniometriche',
];
const LIMITI = [
  `Introduzione al concetto di limite; forme determinate e indeterminate;\n• ${INF}, ${POL} risolto con strategia “chi vince?”;\n• ${INF}, ${FS} risolto con la gerarchia degli infiniti;\n• ${ZERO}, ${POL} risolto con strategia “chi vince?”;\n• ${ZERO}, ${FS} risolto mediante vari strumenti (limiti notevoli, sviluppi asintotici e Taylor)`,
  `${ZERO}, ${FS}: introduzione agli strumenti operativi, esercizi, esempi classici, trabocchetti; algebra dell’o-piccolo e suo utilizzo nei limiti`,
  'Esercizi sui limiti; esami svolti',
  'Forma indeterminata: $\\left[1^{\\infty}\\right]$ risolto mediante la strategia “e alla…” + sviluppi di Taylor',
  'Esami svolti sui limiti; asintoti di una funzione: come e dove trovarli; asintoti orizzontali, verticali e obliqui; simmetria di una funzione',
];
const CONTINUITA_DERIVATE = [
  'Continuità di una funzione; metateorema sulla continuità; differenza tra funzioni elementari e non elementari; esempi pratici sullo studio di continuità di una funzione; classificazione dei punti di non continuità: prima, seconda e terza specie',
  'Derivata di una funzione: introduzione, significato geometrico e analitico, rapporto incrementale; introduzione alle applicazioni: mero calcolo, formule di derivazione, monotonia',
  'Regole di derivazione; retta tangente al grafico in un suo punto; derivabilità',
  'Classificazione dei punti di non derivabilità',
];
const STUDIO_FUNZIONE = [
  'Studio completo di funzione (esami svolti)',
  'Studio completo di funzione (esami svolti)',
  'Studio completo di funzione (esami svolti)',
];
const INTEGRALI = [
  'Verifica limiti tramite la definizione; idea alla base delle verifiche: ipotesi e tesi; introduzione al calcolo integrale',
  'Integrale come operatore lineare; antiderivata; integrali immediati; esempi per familiarizzare con le formule immediate; integrale definito di una funzione pari e dispari',
  'Introduzione alla tecnica per parti; strategie vincenti; esempi per ogni tipologia',
  'Introduzione alla tecnica per sostituzione; strategie vincenti; esempi per ogni tipologia; sostituzioni speciali',
  'Esempio sostituzione speciale; introduzione agli integrali razionali: 1°, 2° e 3° step; focus sulla “decomposizione in fratti semplici” del 2° step',
  'Esercizi sul 3° step; esercizi su esami',
];
const SERIE = [
  'Successioni e serie numeriche: introduzione; differenza concettuale e pratica; strumenti per la convergenza: serie a termini positivi (regolari), serie armonica generalizzata, serie armonica generalizzata modificata, serie geometrica',
  'Strumenti per la convergenza: criterio del rapporto, serie a termini alterni (non regolari), criterio dell’assoluta convergenza, criterio di Leibniz',
  'Esercizi sulla convergenza di una serie numerica al variare di un parametro',
];
const ESAMI_ANALISI_1 = [
  'Svolgimento esami: 2 esercizi sui limiti risolti mediante sviluppi di Taylor, 1 esercizio sulla convergenza della serie numerica al variare di un parametro',
  'Svolgimento esami: 2 studi di funzioni definite a tratti',
];
const IMPROPRI = [
  'Svolgimento esami: esercizio sull’integrale definito mediante l’utilizzo della tecnica del per parti + sostituzione; introduzione agli integrali impropri: quando l’integrale si dice improprio, come si determina la sua primitiva; calcolo effettivo a integrale classico + limite; studio della convergenza a stima asintotica e tabella di convergenza',
  'Integrali impropri: esercizi esame, convergenza al variare del parametro',
  'Integrali impropri: esercizi esame, convergenza al variare del parametro',
];
const COMPLESSI = [
  'Numeri complessi: introduzione, parte reale e parte immaginaria; differenza con i reali; come si rappresenta un numero complesso; tipologie di esercizi possibili:\n1) Rappresentare un numero complesso nelle sue tre forme algebrica, trigonometrica, esponenziale; passare da una forma all’altra;\n2) Saper determinare la forma algebrica (parte reale e immaginaria) a partire da un’espressione complessa;\n3) Elevamento a potenza di un numero complesso: formula di Moivre.',
  '(segue) Numeri complessi: tipologie di esercizi possibili:\n4) Radici di un numero complesso;\n5) Risolvere equazioni in campo complesso.',
];

const DOMINI_OTTIMIZZAZIONE = [
  'Funzioni di più variabili; grafico di una funzione di più variabili; come si studia e rappresenta un dominio di una funzione in più variabili (condizione di esistenza); situazioni classiche di disequazioni grafiche:\n1) retta con pendenza;\n2) retta orizzontale;\n3) retta verticale;\n4) disequazioni polinomiali di 2° grado rispetto alla variabile $x$ e alla variabile $y$;\n5) parabola con asse di simmetria parallelo all’asse delle ordinate',
  'Situazioni classiche di disequazioni grafiche:\n6) parabola con asse di simmetria parallelo all’asse delle ascisse;\n7) circonferenza;\n8) ellisse;\n9) iperbole;\nintroduzione all’ottimizzazione libera: passaggi standard e varianti: metodo dei segni o si porta la soluzione $P(t, f(t))$ nella matrice Hessiana',
  'Derivate parziali; esercizi di ottimizzazione libera con passaggi standard; derivata direzionale',
  'Esercizi di ottimizzazione libera risolti mediante il metodo del segno',
];
const VINCOLATA = [
  'Ottimizzazione vincolata, differenze con quella libera; prima metodologia: parametrizzazione',
  'Ottimizzazione vincolata: seconda metodologia: moltiplicatori di Lagrange; terza metodologia: misto (parametrizzazione + Lagrange)',
  'Esame svolto: dominio, derivata direzionale, massimo e minimo vincolato',
];
const INTEGRALI_PIU_VARIABILI = [
  'Integrali curvilinei:\n1) lunghezza di una curva (integrale del $ds$);\n2) integrale curvilineo (integrale di $f(x(t), y(t))\\,ds$);\n3) polinomio di Taylor 1° ordine (piano tangente o approssimazione lineare) e 2° ordine',
  'Introduzione agli integrali doppi; insiemi normali (rispetto a $x$ e a $y$); esempi svolti; esercizio esame integrali doppi',
  'Tecniche di integrazione: cambio di variabile in coordinate polari, cambio di variabile in coordinate ellittiche (spiegazioni + applicazioni)',
  'Introduzione agli integrali tripli: primi esempi, dominio cubico; tecnica di integrazione: cambio di variabile in coordinate sferiche (spiegazione + applicazione, come si determina lo Jacobiano); introduzione al concetto di limite in due variabili, esempio pratico mediante la strategia delle direzioni',
];
const LIMITI_DUE_VARIABILI = [
  'Limite in due variabili mediante il cambio di coordinate polari; differenziabilità, passaggi da seguire (continuità, derivabilità e “limitone”); esempi esame',
];
const EQUAZIONI_DIFFERENZIALI = [
  'Introduzione alle equazioni differenziali; problema di Cauchy; equazioni differenziali lineari di primo ordine',
  'Equazioni differenziali di primo ordine “a variabili separabili” e problema di Cauchy associato; equazioni differenziali del secondo ordine a coefficienti costanti omogenee, vari esempi e problema di Cauchy associato',
  'Equazioni differenziali del secondo ordine a coefficienti costanti non omogenee risolte con il metodo della somiglianza:\n• $f(x)$ esponenziale\n• $f(x)$ combinazione lineare seno-coseno',
  'Equazioni differenziali del secondo ordine a coefficienti costanti non omogenee risolte con il metodo della somiglianza:\n• $f(x)$ polinomio\n• $f(x)$ misto di funzioni\nsvolgimento equazioni differenziali tratte da prove di esame',
];

const VETTORI_MATRICI = [
  'Introduzione all’algebra lineare: rappresentazione di un vettore, operazioni tra vettori, coordinate polari, angolo compreso fra due vettori, ortogonalità e parallelismo; operatori lineari: chiusura rispetto alla somma ed al prodotto',
  'Operatori lineari: chiusura rispetto alla somma ed al prodotto; introduzione alle matrici, operazioni di somma e prodotto, definizioni (triangolare superiore, inferiore, diagonale, simmetrica, emisimmetrica)',
];
const DETERMINANTE_SISTEMI = [
  'Determinante di una matrice (Laplace e Sarrus); rango di una matrice, esercizi svolti',
  'Altri esercizi sul rango di una matrice; sistemi lineari: Cramer e Rouché-Capelli (esempi)',
];
const AUTOVALORI = [
  'Autovalori e autovettori; polinomio caratteristico (esempi); molteplicità algebrica e geometrica',
  'Diagonalizzabilità (esempi)',
];
const APPLICAZIONI_INVERSA = [
  'Applicazioni lineari: trovare una base e la dimensione del $\\operatorname{Ker}(f)$ e $\\operatorname{Im}(f)$',
  'Proprietà determinante; matrice inversa; condizione necessaria per la sua esistenza, determinazione tramite il metodo dei cofattori; verifica tramite la relazione $A \\cdot A^{-1} = I$',
];

const ANALISI_1: BloccoProgramma[] = [
  { titolo: 'Prerequisiti', lezioni: [...PREREQUISITI, ...GONIOMETRIA] },
  { titolo: 'Limiti e asintoti', lezioni: LIMITI },
  { titolo: 'Continuità e derivate', lezioni: CONTINUITA_DERIVATE },
  { titolo: 'Studio di funzione', lezioni: STUDIO_FUNZIONE },
  { titolo: 'Integrali', lezioni: INTEGRALI },
  { titolo: 'Serie numeriche', lezioni: SERIE },
  { titolo: 'Esami svolti', lezioni: ESAMI_ANALISI_1 },
  { titolo: 'Integrali impropri', lezioni: IMPROPRI },
  { titolo: 'Numeri complessi', lezioni: COMPLESSI },
];
const ANALISI_2: BloccoProgramma[] = [
  { titolo: 'Domini e ottimizzazione libera', lezioni: DOMINI_OTTIMIZZAZIONE },
  { titolo: 'Ottimizzazione vincolata', lezioni: VINCOLATA },
  { titolo: 'Integrali curvilinei, doppi e tripli', lezioni: INTEGRALI_PIU_VARIABILI },
  { titolo: 'Limiti in due variabili e differenziabilità', lezioni: LIMITI_DUE_VARIABILI },
  { titolo: 'Equazioni differenziali', lezioni: EQUAZIONI_DIFFERENZIALI },
];
const ALGEBRA: BloccoProgramma[] = [
  { titolo: 'Vettori e matrici', lezioni: VETTORI_MATRICI },
  { titolo: 'Determinante, rango e sistemi lineari', lezioni: DETERMINANTE_SISTEMI },
  { titolo: 'Autovalori e diagonalizzabilità', lezioni: AUTOVALORI },
  { titolo: 'Applicazioni lineari e matrice inversa', lezioni: APPLICAZIONI_INVERSA },
];
const MATEMATICA_GENERALE: BloccoProgramma[] = [
  { titolo: 'Prerequisiti', lezioni: PREREQUISITI },
  { titolo: 'Limiti e asintoti', lezioni: LIMITI },
  { titolo: 'Continuità e derivate', lezioni: CONTINUITA_DERIVATE },
  { titolo: 'Studio di funzione', lezioni: STUDIO_FUNZIONE },
  { titolo: 'Integrali', lezioni: INTEGRALI },
  { titolo: 'Funzioni di più variabili e ottimizzazione', lezioni: [...DOMINI_OTTIMIZZAZIONE, ...VINCOLATA] },
  { titolo: 'Algebra lineare', lezioni: [...VETTORI_MATRICI, ...DETERMINANTE_SISTEMI, ...AUTOVALORI, ...APPLICAZIONI_INVERSA] },
];

/** Programma per slug del videocorso (`src/data/videocorsi.ts`). */
export const PROGRAMMI: Record<string, ParteProgramma[]> = {
  'analisi-1': [{ blocchi: ANALISI_1 }],
  'analisi-2': [{ blocchi: ANALISI_2 }],
  'analisi-1-e-2': [{ titolo: 'Analisi 1', blocchi: ANALISI_1 }, { titolo: 'Analisi 2', blocchi: ANALISI_2 }],
  'matematica-generale': [{ blocchi: MATEMATICA_GENERALE }],
  algebra: [{ blocchi: ALGEBRA }],
};

export const lezioniProgramma = (slug: string) =>
  (PROGRAMMI[slug] || []).reduce((s, p) => s + p.blocchi.reduce((t, b) => t + b.lezioni.length, 0), 0);
