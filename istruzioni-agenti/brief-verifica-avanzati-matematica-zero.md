# Verifica dei contenuti avanzati nuovi di Matematica zero (29/11/2026)

Repository: /home/claude/sito-analisi. Non usare git, non lanciare la build. Lavori da verificatore indipendente: gli autori hanno seguito `istruzioni-agenti/brief-avanzati-matematica-zero.md` (leggilo, insieme a `brief-matematica-da-zero.md`, `brief-livelli-esercizi.md`, `GUIDA-CONTENUTI.md` e la skill di voce `/root/.claude/skills/synced/91e36f28-5687-4a5c-ba2a-91e5fd176dde_d4cbc623-8d44-4740-8b1e-b4778a1d8e85/scrittura-umana-carmine/SKILL.md`).

File da controllare, per ogni capitolo assegnato: i file **nuovi** del capitolo in `src/content/{domande,dafare,svolti}/matematica-da-zero/<capitolo>/` e le loro copie in `src/content-en/…` (domande da 91, esercizi da fare da 15, schede da 9; trovali con `ls`). I file esistenti non si toccano.

Per ogni file nuovo:
1. **Matematica**: rifai da zero ogni conto con sympy (python3; installa con `pip install --break-system-packages sympy` se manca). Domande: la risposta indicata da `corretta` è giusta, nessuna risposta sbagliata è difendibile, le sbagliate distano dalla giusta. Esercizi e schede: ogni passaggio e il risultato.
2. **Livello**: è davvero Avanzato secondo `brief-livelli-esercizi.md` (più passaggi in catena o più regole insieme)? Se un elemento è di livello 2, rendilo più completo oppure segnalalo; non lasciare un livello 3 falso.
3. **Doppioni**: confronta con tutte le domande, gli esercizi e le schede del capitolo; una situazione già presente con altri numeri va riscritta.
4. **Stile**: tono, notazioni (frazioni in colonna, punto per la moltiplicazione, virgola decimale `{,}` in italiano), connettivi espliciti, niente frasi da IA, spiegazioni con ogni passaggio. Ancore del campo `teoria` esistenti nella teoria del capitolo.
5. **Inglese**: traduzione fedele, stessa `corretta`, stesse ancore. **Grafia**: le pagine inglesi esistenti di Matematica zero usano la grafia americana (meters, liters, parentheses): porta i file nuovi alla stessa grafia americana del capitolo, punto decimale.
6. **Tecnica**: `python3 strumenti/yamlcheck.py <file…>` senza errori; nessuna formula `$$` di chiusura seguita da `?` sulla stessa riga; ogni domanda con 4 risposte e `## Spiegazione`; schede con `gratis: true`. Per gli esercizi da fare nuovi, chiave in `/home/claude/livelli-lavoro/chiavi/matematica-da-zero__<capitolo>.json` coerente con la soluzione e `node strumenti/chiavi-controlla.mjs matematica-da-zero <file>` senza errori. Figure: `node strumenti/anteprima_figure.mjs <png> <file>` dalla radice e guarda il PNG.
7. **Livelli**: `/home/claude/livelli-lavoro/matematica-da-zero__<capitolo>.json` contiene ogni file nuovo con livello 3 e tutti i file della cartella.

Correggi direttamente i file nuovi. Rispondi con un rapporto breve per capitolo: errori trovati e corretti, elementi riscritti, esito dei controlli.
