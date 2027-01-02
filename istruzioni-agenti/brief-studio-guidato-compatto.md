# Studio guidato: abilità e livelli delle domande (un fascicolo per capitolo)

Lo Studio guidato è un test del sito ripetizionidianalisi.com. Lo studente sceglie il capitolo su cui è bloccato. Il test fa una domanda di livello medio per ogni abilità del capitolo; se sbaglia, una più semplice sulla stessa abilità. Alla fine indica per ogni lacuna il paragrafo di teoria e la scheda svolta da cui ripartire. La classificazione deve quindi essere precisa: una domanda messa nell'abilità sbagliata manda lo studente nel posto sbagliato.

Per ogni capitolo assegnato leggi SOLO il fascicolo `/home/claude/sg-pac/<MATERIA>__<CAPITOLO>.txt` (tutto, anche se va letto in più parti): paragrafi della teoria con l'ancora, schede svolte, tutte le domande con risposte (* = giusta) e inizio della spiegazione. Non leggere e non modificare il repository. Non leggere CLAUDE.md. Non lanciare altri agenti.

## Che cosa decidere
1. **Abilità**: da 6 a 8 per capitolo, nell'ordine della teoria. Nome breve in italiano (2-6 parole), comprensibile da uno studente, senza formule LaTeX, con l'iniziale maiuscola e senza punto finale. Ogni abilità è un procedimento o un concetto che si può sbagliare in modo riconoscibile e che ha un posto preciso nella teoria. Ogni abilità ha almeno 8 domande (mai meno di 6), di cui almeno 2 di livello 2 e almeno 2 di livello 1. Se ne ha troppo poche, uniscila a una vicina.
2. **Livello e abilità di ogni domanda**, leggendola davvero:
   - 1 base: applicazione diretta di una definizione o formula, uno o due passaggi;
   - 2 medio: il procedimento tipico del capitolo in più passaggi;
   - 3 avanzato: più tecniche insieme, parametri, casi da distinguere, ipotesi da verificare, risposte sbagliate costruite su errori sottili.
   Giudica per lo studente di quella materia (superiori, università, test d'ingresso). Almeno 12 domande per livello se possibile. Una domanda fuori tema va nell'abilità più vicina con livello 3. L'abilità è quella che la domanda verifica davvero, cioè quella da ripassare se la si sbaglia.
3. **Rimandi** di ogni abilità: `t` = 1-2 ancore di paragrafi dove è spiegata (copiate identiche dal fascicolo); `s` = 0-2 numeri di schede svolte che la esercitano davvero (la più adatta per prima; nessuna se non c'è).
4. **Nome dell'abilità in inglese, spagnolo, tedesco, francese**: termini dei libri di testo di quella lingua, non traduzioni letterali. Inglese e francese e spagnolo con la sola iniziale maiuscola.

## Uscita
Un file per capitolo, `/home/claude/sg-esiti/<MATERIA>__<CAPITOLO>.json`:
```
{"abilita":[{"it":"…","en":"…","es":"…","de":"…","fr":"…","t":["ancora"],"s":[2]}, …],
 "domande":{"1":[2,0],"2":[1,3], …}}
```
In `domande` la chiave è il numero della domanda e il valore è [livello, indice dell'abilità a partire da 0]. Ci devono essere tutte le domande del fascicolo.

Scrivi le classificazioni a mano, domanda per domanda: niente script che le assegnano per parole chiave o per numero. Poi controlla con `python3 /home/claude/sg-pac/controlla.py <MATERIA>__<CAPITOLO>` e correggi finché dice OK (spostando domande solo se è giusto, altrimenti unendo abilità). Alla fine rileggi una decina di domande a caso e verifica che l'abilità assegnata sia quella giusta.

Risposta finale: una riga per capitolo («OK» e gli eventuali casi dubbi: domande con due risposte giuste, risposta segnata sbagliata, testo rotto). Nient'altro.
