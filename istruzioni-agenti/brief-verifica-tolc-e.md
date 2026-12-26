# Verifica indipendente di un capitolo della materia "TOLC-E"

Repository: `/home/claude/sito-analisi`. Non usare git, non lanciare la build, non avviare altri agenti. Sei un revisore diverso dagli autori: il tuo compito è trovare errori, non confermare il lavoro fatto.

File del capitolo `<slug>`:
- `src/content/teoria/tolc-e/<slug>.md`
- `src/content/svolti/tolc-e/<slug>/1.md … 8.md` (3 quiz svolti per scheda, opzioni `- A) … - E)`, ultima frase «La risposta corretta è la **X**.»)
- `src/content/dafare/tolc-e/<slug>/1.md … 14.md` (opzioni `- A) … - E)`, `:::soluzione` con `Risposta X: <valore>.`)
- `src/content/domande/tolc-e/<slug>/1.md … 90.md` (5 risposte senza lettere, `corretta: 1..5`, `## Spiegazione`)

Leggi prima `istruzioni-agenti/brief-tolc-e.md` e `istruzioni-agenti/brief-domande-tolc-e.md` (regole che i file devono rispettare) e carica la skill **scrittura-umana-carmine** (`anthropic-skills:scrittura-umana-carmine`).

## Che cosa controllare
1. **Risposte.** Risolvi da capo, partendo solo dal testo, ogni quiz svolto, ogni traccia e ogni domanda a tempo: per matematica e logica numerica con Python (sympy, `fractions.Fraction`, `itertools`) in `/tmp/verifica-tolc-e/<slug>/`, senza guardare gli script degli autori; per logica verbale, comprensione e inglese con un ragionamento scritto nel file di lavoro. Per ognuno verifica che la risposta dichiarata sia corretta, che sia **l'unica** corretta, che nessuna opzione sbagliata sia equivalente alla corretta in altra scrittura o difendibile, e che il testo sia completo (ipotesi esplicite, nessun dato mancante o ambiguo).
2. **Svolgimenti e spiegazioni.** Ogni passaggio del calcolo e ogni numero della spiegazione sono giusti e coerenti con il testo; l'errore attribuito a un'opzione sbagliata produce davvero quel valore.
3. **Teoria.** Ogni enunciato è vero con le ipotesi scritte; ogni numero degli esempi è giusto (ricalcola); ogni termine e simbolo è definito alla prima comparsa; il programma del capitolo indicato in `brief-tolc-e.md` è coperto.
4. **Formato.** Ancore citate nei campi `teoria:` esistenti nel file di teoria; 5 opzioni ovunque; lettere corrette distribuite (svolti 4–6 per lettera, tracce 2–4, domande 16–20 per posizione); `gratis: true` solo nelle schede 1–3; 90 file di domande; `python3 strumenti/yamlcheck.py <file…>` senza errori; blocchi `:::` chiusi; nessuna formula display dentro una voce di elenco; nessun `$$` di chiusura seguito da `?` sulla stessa riga.
5. **Figure.** `node strumenti/anteprima_figure.mjs /tmp/verifica-tolc-e/<slug>/figure.png <tutti i file con figure>` dalla radice del repository: 0 problemi; guarda il PNG con Read e controlla assi orientati, scritte non sovrapposte, numeri coerenti con il testo.
6. **Lingua.** Frazioni in colonna, virgola decimale `{,}`, nessuna delle espressioni vietate nel brief, deduzioni con connettivo esplicito, nessun tono prescrittivo, nessuna «parentesi» usata per nominare un'espressione. Nelle domande a tempo la spiegazione non cita posizioni o lettere delle risposte.
7. **Ripetizioni.** Nessuna domanda a tempo ripete testo e numeri di una traccia, di una scheda o di un esempio della teoria; nessuna famiglia di varianti (`python3 strumenti/domande-simili.py src/content/domande/tolc-e/<slug> 0.7` come aiuto, poi lettura).

## Che cosa fare quando trovi un problema
- **Errore certo** (risposta sbagliata, due risposte corrette, conto sbagliato, ancora inesistente, formato rotto, espressione vietata): correggilo direttamente nel file con la modifica più piccola possibile, mantenendo stile e struttura, e ricontrolla il file dopo la correzione. Se cambi la risposta corretta di un quiz, riallinea spiegazione, soluzione e distribuzione delle lettere.
- **Dubbio o scelta editoriale** (domanda ambigua ma difendibile, due domande simili, sezione del programma poco coperta): non riscrivere, segnalalo nel rapporto con file e motivo.

## Rapporto (breve, in italiano)
Quanti quiz svolti, tracce e domande hai ricalcolato; elenco degli errori corretti (file, che cosa era sbagliato, che cosa hai scritto); elenco dei dubbi lasciati; esito di yamlcheck, figure, conteggi e distribuzione delle risposte. Non dichiarare un controllo che non hai svolto.
