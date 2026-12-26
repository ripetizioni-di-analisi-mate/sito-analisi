---
titolo: "Logica"
sommario: "Enunciati, connettivi e negazioni, implicazioni, sillogismi e insiemi, ordinamenti, dichiarazioni vere e false, successioni, ragionamento numerico e lettura di tabelle."
---

## Enunciati e connettivi

:::definizione{#enunciati titolo="Enunciati e premesse"}
Un **enunciato** è una frase che è vera oppure falsa. «Torino è in Piemonte» è un enunciato vero e «$9$ è un numero pari» è un enunciato falso. Una domanda o un ordine non sono enunciati, perché non sono né veri né falsi. Gli enunciati si indicano con le lettere $p$, $q$, $r$.

In un quesito di logica le frasi date nel testo si chiamano **premesse** e si assumono vere, anche quando descrivono situazioni inventate. Una **conclusione** è corretta quando è vera in *tutte* le situazioni in cui sono vere le premesse.

Dalla premessa «tutti i clienti della banca hanno una carta di credito» segue che Paolo, cliente della banca, ha una carta di credito. La stessa premessa è compatibile con una persona che ha una carta di credito e non è cliente della banca, quindi la frase «chi ha una carta di credito è cliente della banca» non è una conclusione corretta.
:::

:::definizione{#connettivi titolo="Negazione, congiunzione e disgiunzione"}
I **connettivi** sono le parole *non*, *e*, *o*, con cui da uno o due enunciati se ne costruisce uno nuovo.

- La **negazione** di $p$ si legge «non $p$» e si scrive $\lnot p$. È vera quando $p$ è falso ed è falsa quando $p$ è vero.
- La **congiunzione** di $p$ e $q$ si legge «$p$ e $q$» e si scrive $p \land q$. È vera solo quando $p$ e $q$ sono entrambi veri.
- La **disgiunzione** di $p$ e $q$ si legge «$p$ o $q$» e si scrive $p \lor q$. È vera quando *almeno uno* dei due enunciati è vero, quindi anche quando sono veri entrambi.

La **tavola di verità** elenca tutti i casi possibili. La lettera V indica «vero» e la lettera F indica «falso».

| $p$ | $q$ | $p \land q$ | $p \lor q$ |
|:-:|:-:|:-:|:-:|
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | F |

Se un bando richiede che il candidato abbia la laurea *e* conosca l'inglese, un candidato laureato che non conosce l'inglese non soddisfa il requisito. Se il bando richiede la laurea *o* la conoscenza dell'inglese, lo stesso candidato soddisfa il requisito, e lo soddisfa anche chi possiede entrambi i titoli.

Le parole «ma», «però», «sia … sia» hanno il valore logico della congiunzione. La frase «né $p$ né $q$» significa «non $p$ e non $q$».
:::

## Negazioni

:::definizione{#negazione titolo="Negazione di un enunciato"}
La negazione di un enunciato è vera in tutti i casi in cui l'enunciato è falso ed è falsa in tutti i casi in cui l'enunciato è vero. Per questo la negazione di «il prezzo è maggiore di $50$ euro» è «il prezzo è minore o uguale a $50$ euro».

La frase «il prezzo è minore di $50$ euro» non comprende il caso in cui il prezzo è esattamente $50$ euro. In quel caso sono false sia questa frase sia la frase di partenza, mentre un enunciato e la sua negazione hanno sempre valori di verità opposti.

Negando due volte si torna all'enunciato di partenza, quindi «non è vero che Sara non lavora» significa «Sara lavora».
:::

:::teorema{#leggi-di-de-morgan titolo="Leggi di De Morgan"}
Due enunciati sono **equivalenti** quando hanno lo stesso valore di verità in tutti i casi. Le leggi di De Morgan indicano l'enunciato equivalente alla negazione di una congiunzione e alla negazione di una disgiunzione.

- «Non ($p$ e $q$)» equivale a «non $p$ *o* non $q$».
- «Non ($p$ o $q$)» equivale a «non $p$ *e* non $q$».

La congiunzione «$p$ e $q$» è falsa quando almeno uno dei due enunciati è falso, e questo è il caso descritto da «non $p$ o non $q$». La disgiunzione «$p$ o $q$» è falsa solo quando sono falsi entrambi, cioè quando vale «non $p$ e non $q$». Nella negazione, quindi, la «e» diventa «o» e la «o» diventa «e».

La negazione di «Luca studia e lavora» è «Luca non studia o non lavora». La negazione di «il treno è in ritardo o è soppresso» è «il treno non è in ritardo e non è soppresso».
:::

:::definizione{#quantificatori titolo="Quantificatori"}
I **quantificatori** sono le espressioni che dicono a quanti elementi di un gruppo si riferisce una proprietà.

- «Tutti», «ogni», «ciascuno» affermano la proprietà per tutti gli elementi, senza eccezioni. «Nessuno» la nega per tutti gli elementi.
- «Esiste», «almeno uno», «qualche», «alcuni» affermano che la proprietà vale per uno o più elementi.

In logica «alcuni» significa «almeno uno» e non esclude «tutti». Se tutti i $20$ impiegati di un ufficio parlano inglese, la frase «alcuni impiegati dell'ufficio parlano inglese» è vera.

Un enunciato con «tutti» è falso quando esiste un elemento che non ha la proprietà. Questo elemento si chiama **controesempio**. L'enunciato «tutti i numeri dispari sono primi» è falso, perché $9$ è dispari e $9 = 3 \cdot 3$.
:::

:::teorema{#negazione-quantificatori titolo="Negazione di enunciati con quantificatori"}
Nella negazione il quantificatore si scambia, cioè «tutti» diventa «almeno uno» e «almeno uno» diventa «tutti», e la proprietà viene negata.

| Enunciato | Negazione |
|---|---|
| Tutti gli $A$ sono $B$ | Almeno un $A$ non è $B$ |
| Almeno un $A$ è $B$ | Nessun $A$ è $B$ |
| Nessun $A$ è $B$ | Almeno un $A$ è $B$ |
| Almeno un $A$ non è $B$ | Tutti gli $A$ sono $B$ |

La frase «tutti i negozi del centro sono aperti» è falsa quando c'è un negozio del centro chiuso, e un solo negozio chiuso è sufficiente. La sua negazione è quindi «almeno un negozio del centro è chiuso».
:::

:::attenzione
«Nessuno studente ha superato l'esame» non è la negazione di «tutti gli studenti hanno superato l'esame». In una classe di $30$ studenti in cui $12$ hanno superato l'esame le due frasi sono entrambe false, mentre la negazione di una frase falsa è vera. La negazione è «almeno uno studente non ha superato l'esame», che in quella classe è vera.
:::

## Implicazione e condizioni

:::definizione{#implicazione titolo="Implicazione"}
L'**implicazione** è l'enunciato «se $p$ allora $q$», che si scrive $p \Rightarrow q$. L'enunciato $p$ si chiama **ipotesi** e l'enunciato $q$ si chiama **tesi**. L'implicazione è falsa in un solo caso, quello in cui l'ipotesi è vera e la tesi è falsa.

| $p$ | $q$ | $p \Rightarrow q$ |
|:-:|:-:|:-:|
| V | V | V |
| V | F | F |
| F | V | V |
| F | F | V |

Un negozio promette ad Anna: «se la spesa supera $80$ euro, la consegna è gratuita». La promessa è falsa solo se Anna spende più di $80$ euro e paga la consegna. Per una spesa di $60$ euro la promessa non afferma nulla, quindi resta vera sia quando la consegna è a pagamento sia quando è gratuita.

Di conseguenza la negazione di «se $p$ allora $q$» è «$p$ e non $q$». La negazione della promessa del negozio è «la spesa supera $80$ euro e la consegna non è gratuita».
:::

:::teorema{#contronominale titolo="Contronominale, inversa e contraria"}
Da un'implicazione «se $p$ allora $q$» si ottengono altre tre implicazioni.

| Nome | Enunciato | Equivale a «se $p$ allora $q$» |
|---|---|:-:|
| Contronominale | se non $q$ allora non $p$ | sì |
| Inversa | se $q$ allora $p$ | no |
| Contraria | se non $p$ allora non $q$ | no |

La **contronominale** è equivalente all'implicazione di partenza perché le due frasi sono false nello stesso caso, quello in cui $p$ è vero e $q$ è falso.

L'implicazione «se un numero termina con $0$, allora è divisibile per $5$» è vera. La sua contronominale è «se un numero non è divisibile per $5$, allora non termina con $0$», ed è vera. L'inversa è «se un numero è divisibile per $5$, allora termina con $0$» ed è falsa, perché $15$ è divisibile per $5$ e termina con $5$. Lo stesso numero $15$ rende falsa la contraria, «se un numero non termina con $0$, allora non è divisibile per $5$».
:::

:::definizione{#condizione-necessaria-sufficiente titolo="Condizione sufficiente e condizione necessaria"}
Quando l'implicazione «se $p$ allora $q$» è vera, si dice che $p$ è **condizione sufficiente** per $q$ e che $q$ è **condizione necessaria** per $p$. *Sufficiente* significa che il verificarsi di $p$ garantisce $q$. *Necessaria* significa che senza $q$ non si verifica $p$, come afferma la contronominale.

Le tre frasi seguenti hanno lo stesso significato di «se $p$ allora $q$».

- $p$ è sufficiente per $q$.
- $q$ è necessaria per $p$.
- $p$ solo se $q$.

Essere nati a Napoli è sufficiente per essere nati in Italia e non è necessario, perché chi è nato a Bari è nato in Italia. La regola «per partecipare al concorso è necessaria la laurea» equivale a «se una persona partecipa al concorso, allora è laureata». Dalla regola non segue che ogni laureato possa partecipare, perché il concorso può richiedere altri requisiti.

L'enunciato «$p$ se e solo se $q$», in simboli $p \Leftrightarrow q$, afferma insieme «se $p$ allora $q$» e «se $q$ allora $p$». In questo caso ciascuna delle due condizioni è **necessaria e sufficiente** per l'altra. Per esempio, un numero è pari se e solo se è divisibile per $2$.
:::

:::teorema{#deduzioni titolo="Deduzioni corrette e deduzioni scorrette"}
Una **deduzione** ricava una conclusione da due o più premesse. Quando la prima premessa è «se $p$ allora $q$», la seconda premessa può dare quattro informazioni.

| Seconda premessa | Che cosa si deduce |
|---|---|
| $p$ è vero | $q$ è vero |
| $q$ è falso | $p$ è falso |
| $q$ è vero | nulla su $p$ |
| $p$ è falso | nulla su $q$ |

Nella seconda riga si applica la contronominale. Nelle ultime due righe le premesse sono compatibili con entrambi i valori di verità dell'altro enunciato, quindi ogni conclusione su di esso è una deduzione scorretta.

La premessa è «se una società è quotata in borsa, allora pubblica il bilancio». La società Alfa è quotata, quindi pubblica il bilancio. La società Beta non pubblica il bilancio, quindi non è quotata. La società Gamma pubblica il bilancio, e dalle premesse non si ricava se è quotata. La società Delta non è quotata, e dalle premesse non si ricava se pubblica il bilancio.

Due implicazioni in catena si compongono. Da «se piove, la partita è rinviata» e «se la partita è rinviata, i biglietti sono rimborsati» segue «se piove, i biglietti sono rimborsati».
:::

## Sillogismi e insiemi

:::definizione{#insiemi-e-quantificatori titolo="Quantificatori e diagrammi di Venn"}
Un **insieme** è un gruppo di oggetti, detti **elementi**, individuato da una proprietà, come l'insieme degli studenti di un corso o l'insieme delle persone che parlano inglese. In un **diagramma di Venn** ogni insieme è una regione chiusa del piano e i suoi elementi sono i punti interni alla regione. Gli enunciati con i quantificatori corrispondono a tre disegni.

- «Tutti gli $A$ sono $B$» significa che la regione di $A$ è contenuta nella regione di $B$.
- «Nessun $A$ è $B$» significa che le due regioni non hanno punti in comune.
- «Alcuni $A$ sono $B$» significa che la parte comune alle due regioni contiene almeno un elemento.
:::

::venn{tipo="incluso" nomi="B,A" zone="ab" titolo="Tutti gli $A$ sono $B$: l'insieme $A$ è contenuto nell'insieme $B$"}

::venn{tipo="disgiunti" nomi="A,B" titolo="Nessun $A$ è $B$: i due insiemi non hanno elementi in comune"}

::venn{zone="ab" nomi="A,B" elementi="ab:x" titolo="Alcuni $A$ sono $B$: nella parte comune c'è almeno un elemento $x$"}

:::teorema{#sillogismi titolo="Sillogismi"}
Un **sillogismo** è una deduzione con due premesse e una conclusione in cui compaiono tre insiemi. Uno dei tre, detto **termine medio**, compare in entrambe le premesse e non compare nella conclusione. Con il termine medio $B$, gli schemi seguenti sono corretti.

| Prima premessa | Seconda premessa | Conclusione |
|---|---|---|
| Tutti gli $A$ sono $B$ | Tutti i $B$ sono $C$ | Tutti gli $A$ sono $C$ |
| Tutti gli $A$ sono $B$ | Nessun $B$ è $C$ | Nessun $A$ è $C$ |
| Alcuni $A$ sono $B$ | Tutti i $B$ sono $C$ | Alcuni $A$ sono $C$ |
| Alcuni $A$ sono $B$ | Nessun $B$ è $C$ | Alcuni $A$ non sono $C$ |

Ogni schema si controlla con un disegno. Nel primo la regione di $A$ è contenuta in quella di $B$, che a sua volta è contenuta in quella di $C$, quindi la regione di $A$ è contenuta in quella di $C$. Da «tutti i ragionieri sono diplomati» e «tutti i diplomati hanno sostenuto l'esame di maturità» segue «tutti i ragionieri hanno sostenuto l'esame di maturità».
:::

:::attenzione
Da «tutti gli $A$ sono $B$» e «alcuni $B$ sono $C$» non segue «alcuni $A$ sono $C$». Tutti i gatti sono mammiferi e alcuni mammiferi sono cani, ma nessun gatto è un cane. Le premesse dicono che una parte di $B$ sta in $C$, e questa parte può trovarsi tutta fuori da $A$.
:::

:::teorema{#conteggi-con-insiemi titolo="Conteggi con due insiemi"}
L'**unione** $A \cup B$ è l'insieme degli elementi che appartengono ad $A$ o a $B$. L'**intersezione** $A \cap B$ è l'insieme degli elementi che appartengono sia ad $A$ sia a $B$. Indicando con $n(A)$ il numero degli elementi di $A$, vale
$$
n(A \cup B) = n(A) + n(B) - n(A \cap B).
$$
Nella somma $n(A) + n(B)$ gli elementi comuni sono contati due volte, quindi si sottraggono una volta.

In un gruppo di $40$ studenti, $25$ parlano inglese, $18$ parlano francese e $8$ parlano entrambe le lingue. Gli studenti che parlano almeno una delle due lingue sono $25 + 18 - 8 = 35$, quindi quelli che non ne parlano nessuna sono $40 - 35 = 5$. Gli studenti che parlano solo inglese sono $25 - 8 = 17$ e quelli che parlano solo francese sono $18 - 8 = 10$.
:::

::venn{zone="ab" nomi="I,F" universo=1 elementi="a:17;ab:8;b:10;u:5" titolo="L'insieme $U$ dei $40$ studenti, con l'insieme $I$ di chi parla inglese e l'insieme $F$ di chi parla francese: $17$ studenti parlano solo inglese, $8$ entrambe le lingue, $10$ solo francese e $5$ nessuna delle due"}

## Ordinamenti, disposizioni e dichiarazioni

:::definizione{#relazioni-ordine titolo="Ordinamenti"}
Relazioni come «è più alto di», «costa più di», «arriva prima di» hanno la proprietà **transitiva**, cioè se $a$ precede $b$ e $b$ precede $c$, allora $a$ precede $c$. Grazie a questa proprietà le informazioni di un quesito si riuniscono in un'unica catena.

Il testo dice: «Anna guadagna più di Bruno. Carla guadagna meno di Bruno. Dario guadagna più di Anna». Si indica ogni persona con l'iniziale e si scrive $A > B$ per «Anna guadagna più di Bruno». Le tre informazioni sono $A > B$, $B > C$ e $D > A$, quindi la catena è
$$
D > A > B > C.
$$
Dario ha lo stipendio più alto e Carla ha lo stipendio più basso.

Alcune informazioni non fissano l'ordine completo. Se si aggiunge «Elena guadagna più di Carla», Elena può occupare qualunque posto della catena prima di Carla, quindi dal testo non si ricava se Elena guadagna più o meno di Anna.
:::

:::definizione{#disposizioni-con-vincoli titolo="Disposizioni con vincoli"}
In un problema di **disposizione** alcune persone o alcuni oggetti occupano posti numerati, come le sedie di una fila, i giorni della settimana o i piani di un edificio. Il testo dà dei **vincoli**, cioè condizioni che la disposizione rispetta. Si parte dal vincolo che lascia meno possibilità e si esaminano i casi uno alla volta. Un caso che viola un vincolo si scarta.

Aldo, Bea, Ciro e Dina siedono in fila sui posti $1$, $2$, $3$ e $4$, numerati da sinistra a destra. Bea siede nel posto subito a destra di Aldo. Ciro non siede a un'estremità. Dina siede a sinistra di Aldo.

La coppia formata da Aldo e Bea occupa i posti $1$ e $2$, oppure $2$ e $3$, oppure $3$ e $4$. Dina siede a sinistra di Aldo, quindi Aldo non occupa il posto $1$. Se la coppia occupa i posti $2$ e $3$, per Ciro restano solo i posti $1$ e $4$, che sono le estremità. La coppia occupa perciò i posti $3$ e $4$, Ciro siede al posto $2$ e Dina al posto $1$.

| Posto | $1$ | $2$ | $3$ | $4$ |
|---|:-:|:-:|:-:|:-:|
| Persona | Dina | Ciro | Aldo | Bea |
:::

:::definizione{#vero-e-falso titolo="Dichiarazioni vere e false"}
In questi problemi alcuni personaggi fanno una dichiarazione ciascuno e il testo dice quante dichiarazioni sono vere. Si procede per ipotesi. Si suppone un fatto, si conta quante dichiarazioni risultano vere e si scarta l'ipotesi se il numero è diverso da quello indicato dal testo. Un'ipotesi si scarta anche quando porta a una **contraddizione**, cioè a due informazioni che non possono essere vere insieme.

Uno solo tra Ivo, Lea e Max ha rotto un vaso, e una sola delle tre dichiarazioni è vera. Ivo dice: «È stata Lea». Lea dice: «Non sono stata io». Max dice: «Non sono stato io».

| Ipotesi sul colpevole | Ivo | Lea | Max | Dichiarazioni vere |
|---|:-:|:-:|:-:|:-:|
| Ivo | F | V | V | $2$ |
| Lea | V | F | V | $2$ |
| Max | F | V | F | $1$ |

Solo l'ipotesi «è stato Max» dà una sola dichiarazione vera, quindi il vaso è stato rotto da Max.

Le dichiarazioni di Ivo e di Lea sono una la negazione dell'altra, quindi in ogni caso una è vera e l'altra è falsa. Poiché la dichiarazione vera è una sola, quella di Max è falsa, e si arriva alla stessa conclusione senza la tabella.
:::

## Successioni numeriche e di lettere

:::definizione{#successioni-numeriche titolo="Successioni numeriche"}
Una **successione** è un elenco ordinato di numeri, detti **termini**, costruito con una regola. Il quesito chiede il termine che continua l'elenco oppure un termine mancante. La regola si cerca calcolando le differenze tra termini consecutivi e, se le differenze non mostrano una regolarità, i rapporti.

| Regola | Successione | Termine successivo |
|---|---|:-:|
| Si aggiunge sempre $7$ | $4,\ 11,\ 18,\ 25$ | $32$ |
| Si moltiplica sempre per $2$ | $3,\ 6,\ 12,\ 24$ | $48$ |
| Le differenze aumentano di $1$ | $2,\ 3,\ 5,\ 8,\ 12$ | $17$ |
| Ogni termine è la somma dei due precedenti | $1,\ 3,\ 4,\ 7,\ 11$ | $18$ |
| Si alternano le operazioni $\cdot\, 3$ e $-2$ | $2,\ 6,\ 4,\ 12,\ 10,\ 30$ | $28$ |
| Si alternano due successioni | $5,\ 20,\ 7,\ 18,\ 9,\ 16$ | $11$ |

Nell'ultima riga i termini di posto dispari $5$, $7$, $9$ aumentano di $2$ e i termini di posto pari $20$, $18$, $16$ diminuiscono di $2$. Il termine richiesto è di posto dispari, quindi vale $9 + 2 = 11$.
:::

:::definizione{#successioni-di-lettere titolo="Successioni di lettere"}
In una successione di lettere ogni lettera si sostituisce con il suo numero di posto nell'alfabeto, e la successione diventa numerica. Il testo del quesito indica quale alfabeto si usa. Nell'alfabeto italiano le lettere sono $21$.

| Lettere | Posti |
|---|:-:|
| A, B, C, D, E, F, G | da $1$ a $7$ |
| H, I, L, M, N, O, P | da $8$ a $14$ |
| Q, R, S, T, U, V, Z | da $15$ a $21$ |

La successione B, E, H, M corrisponde ai numeri $2$, $5$, $8$, $11$, che aumentano di $3$. Il numero successivo è $14$, quindi la lettera successiva è P.
:::

## Ragionamento numerico

:::teorema{#problemi-di-eta titolo="Problemi sulle età"}
Nei problemi sulle età si indica con una lettera un'età di oggi e si scrivono le altre età per mezzo di questa lettera. Dopo $k$ anni l'età di ogni persona aumenta di $k$, quindi la differenza tra due età resta la stessa in ogni momento.

Oggi un padre ha il triplo dell'età del figlio e fra $12$ anni avrà il doppio dell'età del figlio. Se $x$ è l'età di oggi del figlio, il padre ha $3x$ anni. Fra $12$ anni le due età saranno $x + 12$ e $3x + 12$, quindi
$$
\begin{aligned}
3x + 12 &= 2(x + 12)\\[6pt]
3x + 12 &= 2x + 24\\[6pt]
x &= 12.
\end{aligned}
$$
Il figlio ha $12$ anni e il padre ne ha $36$. Fra $12$ anni avranno $24$ e $48$ anni, e $48$ è il doppio di $24$.
:::

:::teorema{#tempi-e-lavori titolo="Tempi e lavori"}
Se una persona completa un lavoro in $t$ ore, in un'ora ne completa la frazione $\dfrac{1}{t}$. Quando due persone lavorano insieme, le frazioni di lavoro svolte in un'ora si sommano.

Un impiegato archivia tutte le pratiche in $6$ ore e un collega le archivia in $3$ ore. In un'ora i due insieme archiviano
$$
\frac{1}{6} + \frac{1}{3} = \frac{1}{6} + \frac{2}{6} = \frac{1}{2}
$$
delle pratiche, quindi completano il lavoro in $2$ ore. Il tempo impiegato insieme è minore di ciascuno dei due tempi, perché ognuno svolge solo una parte del lavoro.
:::

:::teorema{#resti-e-cicli titolo="Resti e fenomeni che si ripetono"}
Dividendo un numero naturale $a$ per un numero naturale $b$ diverso da zero si ottengono un quoziente $q$ e un **resto** $r$ minore di $b$, con $a = b \cdot q + r$. La divisione di $100$ per $7$ ha quoziente $14$ e resto $2$, perché $100 = 7 \cdot 14 + 2$.

Il resto serve quando una sequenza si ripete sempre uguale. I giorni della settimana si ripetono ogni $7$ giorni, quindi dopo un multiplo di $7$ giorni il giorno della settimana è lo stesso. Se oggi è martedì, fra $100$ giorni saranno trascorse $14$ settimane intere e altri $2$ giorni, perciò sarà giovedì.
:::

:::teorema{#conteggi titolo="Conteggi"}
Nei quesiti di conteggio si incontrano due schemi.

- **Oggetti e intervalli.** Lungo una linea con due estremi, $n$ oggetti in fila sono separati da $n - 1$ intervalli. In un viale di $120\,\mathrm{m}$ con un albero ogni $10\,\mathrm{m}$, compresi i due estremi, gli intervalli sono $\dfrac{120}{10} = 12$ e gli alberi sono $13$.
- **Coppie.** In un gruppo di $n$ persone le coppie sono $\dfrac{n(n-1)}{2}$. Ognuna delle $n$ persone forma una coppia con ciascuna delle altre $n - 1$, e in questo modo ogni coppia è contata due volte. Se $6$ persone si stringono la mano, ogni coppia una sola volta, le strette di mano sono $\dfrac{6 \cdot 5}{2} = 15$.
:::

:::definizione{#media titolo="Media aritmetica"}
La **media aritmetica** di più numeri è la loro somma divisa per quanti sono. Di conseguenza la somma dei numeri è uguale alla media moltiplicata per quanti sono.

Uno studente ha la media del $25$ su $4$ esami, quindi la somma dei suoi voti è $4 \cdot 25 = 100$. Se al quinto esame prende $30$, la nuova media è
$$
\frac{100 + 30}{5} = 26.
$$
:::

## Lettura di tabelle e dati

:::definizione{#tabelle titolo="Lettura di una tabella"}
In una tabella ogni dato si trova all'incrocio di una riga e di una colonna. Le intestazioni dicono che cosa rappresenta il dato e in quale unità di misura è espresso. La tabella seguente riporta i ricavi di tre negozi in due anni consecutivi, in migliaia di euro.

| Negozio | Primo anno | Secondo anno |
|---|:-:|:-:|
| Centro | $200$ | $230$ |
| Porto | $120$ | $150$ |
| Stazione | $80$ | $70$ |
| Totale | $400$ | $450$ |

Da una tabella si ricavano tre tipi di informazione.

- La **differenza** tra due dati. I ricavi del negozio Centro aumentano di $230 - 200 = 30$ mila euro, e di $30$ mila euro aumentano anche i ricavi del negozio Porto.
- La **variazione percentuale**, cioè il rapporto tra la differenza e il valore iniziale. Per il negozio Centro è $\dfrac{30}{200} = 15\%$, per il negozio Porto è $\dfrac{30}{120} = 25\%$. Lo stesso aumento in euro corrisponde a percentuali diverse, perché i valori iniziali sono diversi.
- La **quota** di una parte sul totale. Nel secondo anno il negozio Porto realizza $\dfrac{150}{450} = \dfrac{1}{3}$ dei ricavi totali, cioè circa il $33{,}3\%$.

Per il calcolo delle percentuali si rimanda al capitolo sui numeri e sulle percentuali.
:::

## Metodi rapidi per i quiz

:::osservazione
Nella sezione di logica del TOLC-E i quesiti sono $13$ e il tempo è di $30$ minuti, quindi per ogni quesito ci sono in media poco più di due minuti. Ogni quesito ha cinque risposte, di cui una sola è corretta. Una risposta corretta vale $1$ punto, una risposta non data vale $0$ punti e una risposta sbagliata toglie $0{,}25$ punti.
:::

:::esempio{titolo="Negazione in due passaggi"}
La negazione di una frase con un quantificatore e un connettivo si costruisce in due passaggi. Si scambia il quantificatore e si nega la parte che segue con le leggi di De Morgan. Da «tutti i soci hanno pagato la quota e hanno firmato il modulo» si ottiene «almeno un socio non ha pagato la quota o non ha firmato il modulo».
:::

:::esempio{titolo="Premesse scritte con le frecce"}
Scrivendo ogni premessa come una freccia tra lettere, le catene e le contronominali si leggono direttamente. Indicando con $P$ «aumenta il prezzo», con $V$ «diminuiscono le vendite» e con $R$ «si riduce la produzione», le premesse «se aumenta il prezzo, diminuiscono le vendite» e «se diminuiscono le vendite, si riduce la produzione» diventano $P \Rightarrow V \Rightarrow R$. Se la produzione non si è ridotta, la catena percorsa al contrario dà «le vendite non sono diminuite» e poi «il prezzo non è aumentato».
:::

:::esempio{titolo="Un controesempio per scartare una risposta"}
Una risposta è una conclusione corretta solo se è vera in tutte le situazioni compatibili con le premesse. Per scartarla è sufficiente una situazione in cui le premesse sono vere e la risposta è falsa. Con la premessa «tutti i dirigenti parlano inglese», la risposta «chi parla inglese è un dirigente» si scarta pensando a un impiegato che parla inglese.
:::

:::esempio{titolo="Verifica delle risposte per sostituzione"}
Nei problemi sulle età, sui resti e sulle disposizioni ogni risposta si controlla direttamente sul testo. Alla domanda «quale numero, diviso per $7$, dà resto $3$?» la risposta $45$ si verifica con $45 = 7 \cdot 6 + 3$.
:::

:::esempio{titolo="Dichiarazioni opposte"}
Quando due personaggi fanno dichiarazioni che sono una la negazione dell'altra, una delle due è vera e l'altra è falsa. Se il testo afferma che una sola dichiarazione è falsa, la dichiarazione falsa è una di queste due e tutte le altre sono vere.
:::
