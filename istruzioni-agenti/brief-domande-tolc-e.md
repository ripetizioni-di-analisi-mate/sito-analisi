# Domande a tempo della materia "TOLC-E": 90 per capitolo, nessuna ripetizione

Repository: `/home/claude/sito-analisi`. Non usare git, non lanciare la build, non avviare altri agenti. Scrivi **solo** i file `1.md` … `90.md` in `src/content/domande/tolc-e/<capitolo>/`. Non toccare teoria, schede e tracce.

## A che cosa servono
Le domande a tempo del sito: una domanda alla volta, due minuti, cinque risposte, conferma, poi la spiegazione. Nel TOLC-E sono anche la banca della **simulazione** (Logica 13 quesiti in 30 minuti, Comprensione verbale 10 in 30, Matematica 13 in 30, Inglese 30 in 15): devono avere la forma, la lunghezza e la difficoltà dei quesiti dei TOLC. Le domande 1–10 compaiono anche nell'anteprima gratuita: falle rappresentative e curate.

## Prima di scrivere
1. Leggi `istruzioni-agenti/brief-tolc-e.md` (che cos'è il TOLC-E, pubblico, programma del tuo capitolo, regole di lingua e notazioni): vale tutto anche qui.
2. Leggi `GUIDA-CONTENUTI.md` e carica la skill **scrittura-umana-carmine** con lo strumento Skill (`anthropic-skills:scrittura-umana-carmine`; in alternativa il file indicato in `brief-tolc-e.md`).
3. Leggi la teoria del capitolo `src/content/teoria/tolc-e/<capitolo>.md` (tutte le sezioni), le 8 schede svolte e le 14 tracce: usa le stesse notazioni e gli stessi nomi delle regole.
4. Guarda tre domande già pubblicate per il formato: `src/content/domande/tiec/insiemi-numeri-e-percentuali/1.md`, `src/content/domande/tolc-i/aritmetica-e-algebra/7.md`, `src/content/domande/tiec/comprensione-del-testo/1.md`.

## Formato di ogni file
```
---
corretta: 3
---

Testo completo della domanda, autosufficiente.

- prima risposta
- seconda risposta
- terza risposta
- quarta risposta
- quinta risposta

## Spiegazione

Da 3 a 6 frasi.
```
- **Cinque risposte**, elenco puntato `- …` **senza lettere**; `corretta: 1..5` nel frontmatter (posizione della risposta giusta nell'elenco).
- Ogni file ha il testo completo della domanda: nessuna domanda rimanda a una traccia o a un'altra domanda. Le domande possono riprendere il tipo di una traccia, mai copiarne testo e numeri, né quelli delle schede o degli esempi della teoria.
- La spiegazione è un piccolo svolgimento: motiva il metodo, sostituisce i dati, esplicita i passaggi, dice da quale errore nasce almeno una risposta sbagliata. Non si riferisce mai alla posizione o alla lettera delle risposte (vengono mescolate): le nomina per il loro valore. Nessuna frase standard ripetuta in tutte le spiegazioni.
- Risposte sbagliate nate da errori tipici, tutte della stessa forma della corretta; nessuna equivalente alla corretta in altra scrittura (frazione, decimale, percentuale, intervallo e disuguaglianza).
- Conti possibili a mano in circa due minuti.
- Una formula `$$` di chiusura seguita da `?` sulla stessa riga fa fallire la build: chiudi la formula e scrivi il punto interrogativo nel testo.

## Capitoli non matematici
- **Comprensione verbale**: ogni file contiene un brano originale (120–220 parole, in citazione `> …`) e una domanda su quel brano. Al massimo 5 domande sullo stesso brano (il brano si ripete per intero in ciascun file, identico); quindi almeno 22 brani diversi, su temi vari (lavoro, consumi, tecnologia, ambiente, demografia, scuola, impresa, città, salute pubblica, scienza, cultura). Niente enti, aziende o ricerche reali a cui attribuire dati. Tipi di domanda vari: informazione esplicita, inferenza, significato di una parola nel contesto, funzione di un connettivo, tesi dell'autore, titolo adatto, affermazione *non* deducibile, dato numerico del brano.
- **Inglese**: testo e risposte in inglese, spiegazione in italiano. Tipi vari: completamento di frasi (tempi, condizionali, modali, passivo, relativi, comparativi, quantificatori, preposizioni, phrasal verbs), sinonimi e lessico in contesto, falsi amici, avvisi e messaggi brevi, brevi brani di 60–120 parole con una domanda. Livello A2–B1. Una sola risposta grammaticalmente corretta e naturale.
- **Logica**: tutti i tipi del programma. Se servono figure usa `::venn` o `::grafico` come nella teoria.

## Piano anti-ripetizione (obbligatorio, prima di scrivere)
Lavora in `/tmp/lavoro-domande-tolc-e/<capitolo>/`. Scrivi `piano.md` con una riga per ciascuna delle 90 domande: «n · sezione della teoria · abilità richiesta · situazione/tipo di testo · che cosa si chiede». Regole:
- nessuna coppia (abilità, situazione) ripetuta;
- **vietato** fare famiglie di varianti: stessa domanda con numeri cambiati, dato e incognita invertiti sullo stesso oggetto, testi a stampo con parole diverse;
- copri **tutte** le sezioni della teoria, in proporzione al loro peso;
- difficoltà mista: circa 30 semplici (un passaggio), 40 medie, 20 più impegnative ma risolvibili in due minuti;
- almeno 10 domande su casi che nelle tracce e nelle schede non compaiono (interpretazione di un grafico o di una tabella, riconoscere un'ipotesi, trovare l'errore in un procedimento, confronti, casi concreti di economia).
Prima di consegnare rileggi le 90 una accanto all'altra: se due si somigliano, riscrivine una. Puoi aiutarti con `python3 strumenti/domande-simili.py src/content/domande/tolc-e/<capitolo> 0.7`, ma il controllo vero è la lettura.

## Posizioni
Ogni posizione 1–5 è corretta fra 16 e 20 volte sulle 90. Conta prima di consegnare.

## Controllo (obbligatorio)
- Matematica e logica numerica: ricalcola ogni risposta corretta con Python (sympy, `fractions.Fraction`) e verifica che le quattro sbagliate siano diverse anche numericamente e non difendibili.
- Logica verbale, comprensione e inglese: nel file di lavoro, per ogni domanda, una riga che dice perché la corretta è l'unica difendibile (in comprensione: la frase del brano che la giustifica) e perché le altre sono sbagliate.
- Figure (se ci sono): `node strumenti/anteprima_figure.mjs /tmp/lavoro-domande-tolc-e/<capitolo>/figure.png <file…>` dalla radice del repository, 0 problemi, guarda il PNG.
- `python3 strumenti/yamlcheck.py src/content/domande/tolc-e/<capitolo>/*.md` senza errori.
- Controlla con uno script che i file siano esattamente 90, ciascuno con 5 risposte, `corretta` fra 1 e 5 e il titolo `## Spiegazione`.

## Rapporto (breve, in italiano)
File scritti, divisione fra le sezioni della teoria, quante semplici/medie/impegnative, posizioni 1–5, conferma di Python o del ragionamento scritto, figure e yamlcheck, eventuali dubbi.
