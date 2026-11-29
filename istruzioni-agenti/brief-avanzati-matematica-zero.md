# Matematica zero: esercizi e domande di livello Avanzato (29/11/2026, «sì» di Carmine)

Repository: /home/claude/sito-analisi. Non usare git, non lanciare la build, non toccare file fuori dal tuo capitolo e dai tuoi file di lavoro.

Il 29/11/2026 ogni esercizio da fare, scheda svolta e domanda a tempo di Matematica zero ha ricevuto un livello (1 Base, 2 Intermedio, 3 Avanzato: criteri in `istruzioni-agenti/brief-livelli-esercizi.md`, da leggere). Il livello Avanzato ha pochi elementi. Il tuo compito: **aggiungere** al capitolo assegnato esercizi, schede e domande nuovi di livello 3, nel numero indicato nella consegna, senza modificare nulla di esistente.

## Che cosa vuol dire «Avanzato» qui
Più passaggi in catena (almeno tre passaggi distinti), oppure due o più regole del capitolo nello stesso esercizio, oppure un problema a parole a più richieste o inverso. Resta materia del capitolo e del pubblico di Matematica zero (adulti che ripartono dalle basi): niente argomenti dei capitoli successivi, niente trucchi, numeri ragionevoli. Classificazione onesta: un esercizio con un solo passaggio lungo non è avanzato.

## Prima di scrivere (obbligatorio)
1. `istruzioni-agenti/brief-matematica-da-zero.md` (tono, notazioni, struttura degli esercizi, blocchi): vale per intero.
2. `GUIDA-CONTENUTI.md` e la skill di voce `/root/.claude/skills/synced/91e36f28-5687-4a5c-ba2a-91e5fd176dde_d4cbc623-8d44-4740-8b1e-b4778a1d8e85/scrittura-umana-carmine/SKILL.md`.
3. La teoria del capitolo `src/content/teoria/matematica-da-zero/<capitolo>.md` (le ancore `#id` che citerai), tutte le schede, tutti gli esercizi da fare e tutte le domande esistenti del capitolo, e il file dei livelli `/home/claude/livelli-lavoro/matematica-da-zero__<capitolo>.json`. Le cose nuove non devono ripetere situazioni già presenti (stessa richiesta con altri numeri è un doppione).

## Che cosa produrre (italiano e inglese)
Numerazione: i file nuovi continuano quella esistente (domande da 91, esercizi da fare da 15, schede da 9), senza buchi.
- **Domande a tempo** `src/content/domande/matematica-da-zero/<capitolo>/<n>.md`: stesso formato delle esistenti (frontmatter `corretta: 1..4`, testo, elenco di 4 risposte, `## Spiegazione`). Risposte sbagliate plausibili (errori tipici veri), distanti dalla giusta, mai due risposte difendibili. La posizione della risposta giusta varia. Spiegazione completa con il risultato (circa 50-90 parole), senza rimandi alla posizione delle risposte. Attenzione: una formula `$$` di chiusura seguita da `?` sulla stessa riga fa fallire la build.
- **Esercizi da fare** `src/content/dafare/matematica-da-zero/<capitolo>/<n>.md`: stesso formato (frontmatter `titolo`, `teoria` con ancore esistenti, `parole`; traccia; `:::soluzione` con il risultato).
- **Schede svolte** `src/content/svolti/matematica-da-zero/<capitolo>/<n>.md`: stesso formato (frontmatter `titolo` al plurale, `gratis: true`, `teoria`, `parole`; 3 esercizi `## Esercizio k` con il calcolo e la `<div class="spiegazione">` sotto, ogni passaggio esplicito).
- **Inglese**: la traduzione di ogni file nuovo con lo stesso nome in `src/content-en/…/matematica-da-zero/<capitolo>/`, seguendo `istruzioni-agenti/brief-traduzione.md` e `brief-traduzione-domande.md` (grafia britannica, punto decimale, stesse ancore, stessa `corretta`).
- **Chiavi di correzione** per ogni esercizio da fare nuovo, secondo `istruzioni-agenti/brief-chiavi-correzione.md`, in un file di lavoro `/home/claude/livelli-lavoro/chiavi/matematica-da-zero__<capitolo>.json` (forma `{"<capitolo>/<n>": {"campi": [...]}}`), controllato con `node strumenti/chiavi-controlla.mjs matematica-da-zero <file>` senza errori.
- **Livelli**: aggiungi i file nuovi (tutti livello 3) al tuo file `/home/claude/livelli-lavoro/matematica-da-zero__<capitolo>.json`, nelle sezioni `dafare` e `svolti` come `[3, "motivo"]` e in `domande` come `3`.

Ogni risultato si controlla con sympy (python3) prima di scriverlo. Frontmatter: `python3 strumenti/yamlcheck.py <file…>`.

## Consegna
Una risposta breve: file creati (IT ed EN), esito di yamlcheck e di chiavi-controlla.
