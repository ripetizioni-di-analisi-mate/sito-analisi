# Livelli di difficoltà di esercizi e domande (brief per gli agenti)

Richiesta di Carmine (29/11/2026): gli studenti alle prime armi non capiscono se stanno migliorando perché gli esercizi non sono divisi per difficoltà. Ogni capitolo riceve tre livelli, usati in tre posti: esercizi da fare, schede degli esercizi svolti, domande a tempo.

## I tre livelli (relativi al capitolo)

- **1 · Base**: una sola regola o definizione del capitolo, applicata in modo diretto; uno o due passaggi; numeri semplici. Uno studente che ha appena letto la teoria lo risolve.
- **2 · Intermedio**: due o tre passaggi, oppure due regole diverse nello stesso esercizio; un problema a parole con una sola richiesta; un caso che richiede attenzione (segni, eccezioni) ma con un procedimento lineare.
- **3 · Avanzato**: espressioni o calcoli con più operazioni in catena, problemi a più passaggi o con dati da interpretare, problemi inversi composti, ragionamenti che mettono insieme più parti del capitolo. È il livello di una verifica (superiori) o di un esame (università).

Il livello si giudica dentro il capitolo: «Base» di un capitolo avanzato resta un esercizio diretto di quel capitolo. Classificare con onestà, senza quote fisse; il numero di passaggi effettivi della soluzione è il criterio principale, non la lunghezza del testo né la presenza di un problema a parole.

Esempio approvato (Matematica zero · Frazioni, esercizi da fare): Base 1, 2, 3, 4, 11, 12 (impropria in intero più propria, minimi termini, frazione equivalente, confronto di due frazioni, frazione di un numero più una sottrazione); Intermedio 5, 6, 7, 8, 13 (ordinamento di quattro frazioni, somma algebrica di tre frazioni, sottrazione da un intero, prodotto e quoziente, problema inverso); Avanzato 9, 10, 14 (espressione con potenza e prodotto, espressione con parentesi annidate e frazioni negative, frazione del resto).

## Che cosa classificare

Per il capitolo assegnato `<materia>/<capitolo>` (file italiani):

1. `src/content/dafare/<materia>/<capitolo>/<n>.md` (esercizi da fare): livello di ogni esercizio, con un motivo di poche parole.
2. `src/content/svolti/<materia>/<capitolo>/<n>.md` (schede svolte, 3-4 esercizi per scheda): **un livello per scheda**, quello dell'esercizio tipico della scheda (se gli esercizi crescono di difficoltà, quello della maggioranza), con un motivo di poche parole.
3. `src/content/domande/<materia>/<capitolo>/<n>.md` (domande a tempo, 4 risposte): livello di ogni domanda. Una domanda con il testo vuoto prende il testo dall'esercizio da fare con lo stesso numero (`src/content/dafare/.../<n>.md`): classificarla su quel testo.

Leggere davvero ogni file e risolvere a mente (o con sympy se serve) per contare i passaggi. Non modificare nessun file del repository.

## Che cosa consegnare

Un solo file JSON `/home/claude/livelli-lavoro/<materia>__<capitolo>.json`:

```json
{
  "dafare": { "1": [1, "una divisione con resto"], "2": [2, "…"] },
  "svolti": { "1": [1, "…"] },
  "domande": { "1": 1, "2": 3 },
  "note": "eventuali osservazioni: livelli con meno di 3 esercizi da fare o di 2 schede, domande fuori tema, errori trovati"
}
```

Chiavi = numero del file, come stringa. Motivi in italiano, brevi, senza formule LaTeX. Controllare che il JSON sia valido e che ci siano tutti i file della cartella (`python3 -c "import json;json.load(open(...))"`). Rispondere con una riga di riepilogo: quanti 1, 2, 3 per tipo.
