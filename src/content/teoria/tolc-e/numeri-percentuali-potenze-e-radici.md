---
titolo: "Numeri, percentuali, potenze e radici"
sommario: "Numeri interi, razionali e reali, frazioni, proporzioni e percentuali, valore assoluto, potenze e radici con le loro proprietà."
---

## Numeri interi, razionali e reali

:::definizione{#insiemi-numerici titolo="Insiemi numerici"}
I **numeri naturali** sono i numeri che servono per contare: $0, 1, 2, 3, \dots$ Il loro insieme si indica con $\mathbb{N}$. Aggiungendo ai naturali i loro opposti $-1, -2, -3, \dots$ si ottengono i **numeri interi**, il cui insieme si indica con $\mathbb{Z}$. Un saldo di $-150$ euro su un conto è un numero intero che non è naturale.

Un **numero razionale** è un numero che si può scrivere come frazione $\dfrac{a}{b}$, dove $a$ e $b$ sono interi e $b$ è diverso da zero (in simboli, $b \neq 0$). L'insieme dei numeri razionali si indica con $\mathbb{Q}$. Ogni intero è razionale, perché $5 = \dfrac{5}{1}$.

I **numeri reali**, il cui insieme si indica con $\mathbb{R}$, sono tutti i numeri che hanno una scrittura decimale, finita o illimitata. Un numero reale che non è razionale si dice **irrazionale**. Sono irrazionali $\sqrt{2} = 1{,}41421\dots$, cioè il numero positivo il cui quadrato è $2$, e $\pi = 3{,}14159\dots$, cioè il rapporto tra la lunghezza di una circonferenza e il suo diametro.

Ogni insieme contiene il precedente. Il simbolo $\subset$ si legge «è contenuto in», quindi si scrive
$$
\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}.
$$
Nei quesiti questa classificazione serve a stabilire a quale insieme appartiene un risultato: $\dfrac{12}{4} = 3$ è un numero naturale, anche se è scritto come frazione, mentre $\dfrac{12}{5} = 2{,}4$ è razionale e non è intero.
:::

:::definizione{#numeri-decimali titolo="Scrittura decimale di un numero"}
Eseguendo la divisione tra numeratore e denominatore, una frazione diventa un numero decimale. Si presentano due casi.

- La divisione termina e si ottiene un **decimale finito**: $\dfrac{3}{8} = 0{,}375$.
- La divisione prosegue e un gruppo di cifre, detto **periodo**, si ripete senza fine. Si ottiene un **decimale periodico**: $\dfrac{1}{3} = 0{,}333\dots$, che si scrive $0{,}\overline{3}$ con una linea sopra il periodo.

I numeri razionali sono esattamente i numeri con scrittura decimale finita o periodica. Un numero irrazionale ha infinite cifre decimali che non si ripetono con un periodo, quindi una scrittura come $\sqrt{2} \approx 1{,}41$ è un valore approssimato. Il simbolo $\approx$ si legge «circa uguale a».
:::

:::teorema{#frazione-generatrice titolo="Dal numero decimale alla frazione"}
Un decimale finito si scrive come frazione mettendo al denominatore una potenza di $10$ con tanti zeri quante sono le cifre dopo la virgola. La frazione ottenuta si semplifica:
$$
0{,}125 = \frac{125}{1000} = \frac{1}{8}.
$$
Per un decimale periodico come $x = 0{,}\overline{27} = 0{,}272727\dots$ si moltiplica per $100$, perché il periodo ha due cifre, e si sottrae il numero di partenza. In questo modo le cifre dopo la virgola si cancellano:
$$
\begin{aligned}
100x &= 27{,}2727\dots\\[6pt]
100x - x &= 27{,}2727\dots - 0{,}2727\dots = 27\\[6pt]
x &= \frac{27}{99} = \frac{3}{11}.
\end{aligned}
$$
:::

:::definizione{#retta-reale titolo="Retta reale e ordinamento"}
I numeri reali si rappresentano sui punti di una retta orientata, la **retta reale**: si fissano il punto che corrisponde a $0$, un'unità di misura e un verso positivo. Un numero $a$ è **minore** di un numero $b$, e si scrive $a < b$, quando $a$ si trova a sinistra di $b$. Il simbolo $\leq$ si legge «minore o uguale». Allo stesso modo $b > a$ si legge «$b$ è maggiore di $a$» e il simbolo $\geq$ si legge «maggiore o uguale».

Tra due numeri negativi è minore quello più lontano dallo zero: $-0{,}6$ si trova a sinistra di $-0{,}55$, quindi $-0{,}6 < -0{,}55$.
:::

::grafico{assi=0 uguale=1 linee="-3.6,0 3.7,0;3.45,0.15 3.7,0 3.45,-0.15;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1" punti="-2.5,0,pieno;0.75,0,pieno;2.236,0,pieno" etichette="-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;-2.57,0.35,a;0.68,0.35,b;2.17,0.35,c" xmin=-3.9 xmax=4 ymin=-0.9 ymax=0.8 titolo="I punti $a = -\dfrac{5}{2}$, $b = \dfrac{3}{4}$ e $c = \sqrt{5}$ sulla retta reale: da sinistra a destra i numeri sono in ordine crescente, quindi $a < b < c$"}

## Divisibilità, numeri primi, MCD e mcm

:::definizione{#divisori-e-multipli titolo="Divisori, multipli e numeri primi"}
Un intero $a$ è **divisibile** per un intero $b \neq 0$ quando la divisione di $a$ per $b$ ha resto zero. In questo caso $b$ è un **divisore** di $a$ e $a$ è un **multiplo** di $b$. Il numero $91$ è divisibile per $7$, perché $91 = 7 \cdot 13$.

Un **numero primo** è un numero naturale maggiore di $1$ che ha come soli divisori positivi $1$ e se stesso. I primi numeri primi sono $2, 3, 5, 7, 11, 13, 17, 19$. Ogni naturale maggiore di $1$ che non è primo si scrive in un solo modo come prodotto di numeri primi. Questa scrittura si chiama **scomposizione in fattori primi**:
$$
60 = 2^2 \cdot 3 \cdot 5, \qquad 72 = 2^3 \cdot 3^2.
$$
:::

:::teorema{#criteri-di-divisibilita titolo="Criteri di divisibilità"}
Un numero naturale è divisibile

- per $2$ se la sua ultima cifra è pari;
- per $3$ se la somma delle sue cifre è divisibile per $3$, e per $9$ se la somma delle cifre è divisibile per $9$;
- per $5$ se la sua ultima cifra è $0$ oppure $5$.

La somma delle cifre di $6291$ è $6 + 2 + 9 + 1 = 18$, che è divisibile per $9$, quindi $6291$ è divisibile per $9$.

Per stabilire se un numero $n$ è primo è sufficiente provare a dividerlo per i numeri primi il cui quadrato non supera $n$. Infatti, in un prodotto $n = a \cdot b$ con $a \leq b$ il fattore minore soddisfa $a^2 \leq n$. Per $n = 101$ si provano $2$, $3$, $5$ e $7$, perché $11^2 = 121 > 101$. Nessuna di queste divisioni ha resto zero, quindi $101$ è primo.
:::

:::definizione{#mcd-e-mcm titolo="Massimo comune divisore e minimo comune multiplo"}
Il **massimo comune divisore** di due o più naturali, indicato con $\mathrm{MCD}$, è il più grande numero che li divide tutti. Il **minimo comune multiplo**, indicato con $\mathrm{mcm}$, è il più piccolo naturale diverso da zero che è multiplo di tutti. Entrambi si leggono dalle scomposizioni in fattori primi.

- Il $\mathrm{MCD}$ è il prodotto dei fattori primi *comuni*, ciascuno con l'esponente più piccolo.
- Il $\mathrm{mcm}$ è il prodotto di *tutti* i fattori primi, comuni e non comuni, ciascuno con l'esponente più grande.

Per $60 = 2^2 \cdot 3 \cdot 5$ e $72 = 2^3 \cdot 3^2$ i fattori comuni sono $2$ e $3$, quindi
$$
\mathrm{MCD}(60, 72) = 2^2 \cdot 3 = 12, \qquad \mathrm{mcm}(60, 72) = 2^3 \cdot 3^2 \cdot 5 = 360.
$$
Il $\mathrm{MCD}$ serve per semplificare una frazione in un solo passaggio: $\dfrac{60}{72} = \dfrac{60 \div 12}{72 \div 12} = \dfrac{5}{6}$. Il $\mathrm{mcm}$ dei denominatori è il più piccolo denominatore comune per sommare due frazioni. Nei problemi il $\mathrm{mcm}$ indica dopo quanto tempo due eventi che si ripetono a intervalli regolari tornano a coincidere.
:::

## Frazioni e ordine delle operazioni

:::definizione{#frazioni-equivalenti titolo="Frazioni equivalenti e confronto"}
In una frazione $\dfrac{a}{b}$ il numero $a$ è il **numeratore** e $b$ è il **denominatore**. Il denominatore indica in quante parti uguali è divisa l'unità, il numeratore quante di queste parti si considerano. Moltiplicando o dividendo numeratore e denominatore per uno stesso numero diverso da zero si ottiene una frazione **equivalente**, cioè una frazione che rappresenta lo stesso numero:
$$
\frac{3}{5} = \frac{3 \cdot 4}{5 \cdot 4} = \frac{12}{20}.
$$
Una frazione è **ridotta ai minimi termini** quando numeratore e denominatore hanno $\mathrm{MCD}$ uguale a $1$.

Due frazioni con lo stesso denominatore positivo si confrontano guardando i numeratori. Per confrontare $\dfrac{4}{7}$ e $\dfrac{5}{9}$ si passa al denominatore comune $63$:
$$
\frac{4}{7} = \frac{36}{63}, \qquad \frac{5}{9} = \frac{35}{63}.
$$
Poiché $36 > 35$, risulta $\dfrac{4}{7} > \dfrac{5}{9}$. Lo stesso confronto si esegue sulle scritture decimali: $\dfrac{4}{7} = 0{,}571\dots$ e $\dfrac{5}{9} = 0{,}555\dots$
:::

:::teorema{#operazioni-frazioni titolo="Operazioni tra frazioni"}
- **Somma e differenza.** Si scrivono le frazioni con lo stesso denominatore e si sommano o si sottraggono i numeratori.
- **Prodotto.** Si moltiplicano tra loro i numeratori e tra loro i denominatori.
- **Quoziente.** Il **reciproco** di una frazione diversa da zero si ottiene scambiando numeratore e denominatore. Dividere per una frazione equivale a moltiplicare per il suo reciproco.

$$
\begin{aligned}
\frac{3}{4} + \frac{1}{6} &= \frac{9}{12} + \frac{2}{12} = \frac{11}{12}\\[6pt]
\frac{4}{9} \cdot \frac{3}{8} &= \frac{12}{72} = \frac{1}{6}\\[6pt]
\frac{2}{3} \div \frac{4}{5} &= \frac{2}{3} \cdot \frac{5}{4} = \frac{10}{12} = \frac{5}{6}
\end{aligned}
$$
Nella somma il denominatore comune $12$ è il $\mathrm{mcm}$ di $4$ e $6$. La regola del quoziente vale perché dividere $\dfrac{2}{3}$ per $\dfrac{4}{5}$ significa cercare il numero che, moltiplicato per $\dfrac{4}{5}$, dà $\dfrac{2}{3}$. Il numero trovato soddisfa questa richiesta, perché $\dfrac{5}{6} \cdot \dfrac{4}{5} = \dfrac{20}{30} = \dfrac{2}{3}$.

La frazione di una quantità si calcola con un prodotto: i $\dfrac{3}{8}$ di $240$ euro sono $\dfrac{3}{8} \cdot 240 = 90$ euro.
:::

:::teorema{#ordine-delle-operazioni titolo="Ordine delle operazioni"}
In un'espressione si calcolano prima le potenze, poi moltiplicazioni e divisioni nell'ordine in cui sono scritte, infine addizioni e sottrazioni. Le operazioni racchiuse tra parentesi si eseguono per prime.
$$
\begin{aligned}
1 - \frac{2}{3} \cdot \left(\frac{1}{4} + \frac{1}{2}\right) &= 1 - \frac{2}{3} \cdot \frac{3}{4}\\[6pt]
&= 1 - \frac{1}{2}\\[6pt]
&= \frac{1}{2}
\end{aligned}
$$
Il prodotto $\dfrac{2}{3} \cdot \dfrac{3}{4}$ si calcola prima della sottrazione, perché la moltiplicazione ha la precedenza. Eseguendo per prima la sottrazione $1 - \dfrac{2}{3}$ si otterrebbe $\dfrac{1}{3} \cdot \dfrac{3}{4} = \dfrac{1}{4}$, che è un valore diverso.
:::

## Proporzioni e percentuali

:::definizione{#rapporti-e-proporzioni titolo="Rapporti e proporzioni"}
Il **rapporto** tra due numeri $a$ e $b$, con $b \neq 0$, è il quoziente $\dfrac{a}{b}$, che si scrive anche $a : b$. Se in un'azienda lavorano $12$ impiegati e $30$ operai, il rapporto tra impiegati e operai è $\dfrac{12}{30} = \dfrac{2}{5}$, cioè ci sono $2$ impiegati ogni $5$ operai.

Una **proporzione** è l'uguaglianza di due rapporti, $a : b = c : d$. I numeri $a$ e $d$ si chiamano **estremi**, i numeri $b$ e $c$ si chiamano **medi**. In ogni proporzione il prodotto dei medi è uguale al prodotto degli estremi:
$$
\frac{a}{b} = \frac{c}{d} \quad\Longrightarrow\quad a \cdot d = b \cdot c.
$$
La freccia $\Longrightarrow$ si legge «implica». L'uguaglianza a destra si ottiene moltiplicando i due membri della proporzione per $b \cdot d$. Con questa proprietà si calcola il termine incognito di una proporzione: da $x : 12 = 5 : 8$ segue $8x = 60$, quindi $x = \dfrac{15}{2} = 7{,}5$.
:::

:::definizione{#proporzionalita titolo="Proporzionalità diretta e inversa"}
Due grandezze sono **direttamente proporzionali** quando il loro rapporto resta costante: se una raddoppia, raddoppia anche l'altra. Il costo di una merce venduta a peso è direttamente proporzionale alla quantità acquistata. Se $4\,\mathrm{kg}$ costano $10$ euro, il prezzo di $1\,\mathrm{kg}$ è $\dfrac{10}{4} = 2{,}5$ euro, quindi $6\,\mathrm{kg}$ costano $6 \cdot 2{,}5 = 15$ euro.

Due grandezze sono **inversamente proporzionali** quando il loro prodotto resta costante: se una raddoppia, l'altra si dimezza. Il tempo necessario per un lavoro è inversamente proporzionale al numero di persone che lo svolgono allo stesso ritmo. Se $4$ persone impiegano $9$ ore, il lavoro richiede in tutto $4 \cdot 9 = 36$ ore di una persona, quindi $6$ persone impiegano $\dfrac{36}{6} = 6$ ore.

Per dividere una quantità in parti proporzionali a più numeri si divide la quantità per la somma dei numeri e si moltiplica il risultato per ciascuno di essi. Dividendo $600$ euro in parti proporzionali a $1$, $2$ e $3$ si ottiene una parte unitaria di $\dfrac{600}{1 + 2 + 3} = 100$ euro, quindi le tre quote sono $100$, $200$ e $300$ euro.
:::

:::definizione{#percentuale titolo="Percentuale"}
Il simbolo $\%$ si legge «per cento» e indica una frazione con denominatore $100$: $p\% = \dfrac{p}{100}$. Quindi $35\% = \dfrac{35}{100} = 0{,}35$. Nei problemi compaiono tre quantità, il totale, la parte e la percentuale, legate dalla relazione
$$
\text{parte} = \frac{p}{100} \cdot \text{totale}.
$$
Note due quantità, la terza si ricava da questa uguaglianza.

- Il $15\%$ di $240$ è $0{,}15 \cdot 240 = 36$.
- Se $18$ studenti su $60$ sono fuori sede, la percentuale è $\dfrac{18}{60} = 0{,}30 = 30\%$.
- Se il $40\%$ di un numero è $26$, il numero è $\dfrac{26}{0{,}40} = 65$.
:::

:::teorema{#variazioni-percentuali titolo="Aumenti e sconti percentuali"}
Aumentare una quantità $Q$ del $p\%$ significa aggiungere a $Q$ la sua frazione $\dfrac{p}{100}$, quindi il valore finale è
$$
Q + \frac{p}{100}\,Q = Q \cdot \left(1 + \frac{p}{100}\right).
$$
Diminuire $Q$ del $p\%$ dà $Q \cdot \left(1 - \dfrac{p}{100}\right)$. Il numero per cui si moltiplica $Q$ si chiama **fattore di variazione**: un aumento del $12\%$ corrisponde al fattore $1{,}12$, uno sconto del $30\%$ al fattore $0{,}70$.

Un televisore da $450$ euro scontato del $30\%$ costa $450 \cdot 0{,}70 = 315$ euro. Se invece è noto il prezzo scontato, il prezzo iniziale si ricava dividendo per il fattore: un prezzo di $315$ euro dopo uno sconto del $30\%$ viene da $\dfrac{315}{0{,}70} = 450$ euro.

La **variazione percentuale** tra un valore iniziale e un valore finale è il rapporto tra la loro differenza e il valore iniziale:
$$
\frac{\text{valore finale} - \text{valore iniziale}}{\text{valore iniziale}}.
$$
Un affitto che passa da $500$ a $540$ euro aumenta di $\dfrac{540 - 500}{500} = \dfrac{40}{500} = 0{,}08 = 8\%$.
:::

:::teorema{#variazioni-successive titolo="Variazioni percentuali successive"}
Quando due variazioni percentuali si applicano una dopo l'altra, la seconda si calcola sul valore già modificato dalla prima. Per questo motivo i fattori di variazione si moltiplicano. Un prezzo di $100$ euro che aumenta del $10\%$ e poi diminuisce del $20\%$ diventa
$$
100 \cdot 1{,}10 \cdot 0{,}80 = 88 \text{ euro}.
$$
Il fattore complessivo è $1{,}10 \cdot 0{,}80 = 0{,}88$, quindi la variazione complessiva è una diminuzione del $12\%$.
:::

::grafico{assi=0 uguale=1 poligoni="0,4 100,4 100,5.4 0,5.4;0,2 110,2 110,3.4 0,3.4;0,0 88,0 88,1.4 0,1.4" etichette="26,4.5,100 euro (prezzo iniziale);28,2.5,110 euro (dopo +10%);20,0.5,88 euro (dopo −20%)" xmin=-5 xmax=120 ymin=-1 ymax=6.5 titolo="Un prezzo di $100$ euro aumentato del $10\%$ e poi diminuito del $20\%$: la diminuzione si calcola su $110$ euro e vale $22$ euro"}

:::attenzione
Le percentuali di due variazioni successive non si sommano. Un aumento del $10\%$ seguito da una diminuzione del $10\%$ non riporta al valore iniziale: $100$ euro diventano $110$ euro e poi $110 \cdot 0{,}90 = 99$ euro, perché il secondo $10\%$ è calcolato su $110$ euro e vale $11$ euro.
:::

## Valore assoluto

:::definizione{#valore-assoluto titolo="Valore assoluto"}
Il **valore assoluto** di un numero reale $a$, indicato con $|a|$, è il numero stesso se $a$ è positivo o nullo, ed è il suo opposto se $a$ è negativo:
$$
|a| = \begin{cases} a & \text{se } a \geq 0\\ -a & \text{se } a < 0 \end{cases}
$$
Quando $a$ è negativo, il numero $-a$ è positivo: per $a = -7$ si ottiene $|-7| = -(-7) = 7$. Sulla retta reale $|a|$ è la distanza del punto $a$ dallo zero. Perciò il valore assoluto è sempre maggiore o uguale a zero e vale zero solo per $a = 0$.
:::

:::teorema{#distanza titolo="Distanza tra due punti della retta"}
La distanza tra i punti che corrispondono ai numeri $a$ e $b$ è $|a - b|$, e coincide con $|b - a|$. La distanza tra $-3$ e $5$ è
$$
|5 - (-3)| = |8| = 8.
$$
La differenza si calcola prima del valore assoluto: $|5 - (-3)|$ vale $8$, mentre $|5| - |-3|$ vale $2$.
:::

::grafico{assi=0 uguale=1 poligoni="-3,-0.07 5,-0.07 5,0.07 -3,0.07" linee="-4.5,0 6.6,0;6.35,0.15 6.6,0 6.35,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-3,0,pieno;5,0,pieno" etichette="-4.12,-0.5,−4;-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;0.1,0.45,distanza 8" xmin=-4.9 xmax=6.9 ymin=-0.9 ymax=0.9 titolo="Il segmento che unisce i punti $-3$ e $5$ è lungo $|5 - (-3)| = 8$"}

:::teorema{#proprieta-valore-assoluto titolo="Proprietà del valore assoluto"}
Per tutti i numeri reali $a$ e $b$ valgono le uguaglianze
$$
|a \cdot b| = |a| \cdot |b|, \qquad \left|\frac{a}{b}\right| = \frac{|a|}{|b|} \quad (b \neq 0), \qquad |-a| = |a|.
$$
Per la somma vale la disuguaglianza $|a + b| \leq |a| + |b|$. I due membri sono uguali quando $a$ e $b$ hanno lo stesso segno. Con $a = 6$ e $b = -2$ si ottiene $|a + b| = 4$, mentre $|a| + |b| = 8$.

Per togliere il valore assoluto da un'espressione con lettere si stabilisce prima il segno dell'espressione. Se $x < 2$, la differenza $x - 2$ è negativa, quindi $|x - 2| = -(x - 2) = 2 - x$.
:::

## Potenze

:::definizione{#potenze titolo="Potenza con esponente naturale"}
Per un numero reale $a$ e un naturale $n \geq 1$, la **potenza** $a^n$ è il prodotto di $n$ fattori uguali ad $a$. Il numero $a$ è la **base** e $n$ è l'**esponente**:
$$
2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32.
$$
Una potenza con base negativa è positiva se l'esponente è pari ed è negativa se l'esponente è dispari, perché il prodotto di due fattori negativi è positivo: $(-3)^2 = 9$ e $(-3)^3 = -27$. La scrittura $-3^2$ indica invece l'opposto di $3^2$, cioè $-9$, perché l'esponente si riferisce solo al numero $3$.
:::

:::teorema{#proprieta-potenze titolo="Proprietà delle potenze"}
Per basi $a$ e $b$ diverse da zero ed esponenti naturali $m$ e $n$ valgono le seguenti regole. Nel quoziente con la stessa base l'esponente $m$ è maggiore di $n$.

| Operazione | Regola | Esempio |
|---|---|---|
| Prodotto con la stessa base | $a^m \cdot a^n = a^{m+n}$ | $2^3 \cdot 2^4 = 2^7$ |
| Quoziente con la stessa base | $\dfrac{a^m}{a^n} = a^{m-n}$ | $\dfrac{5^6}{5^2} = 5^4$ |
| Potenza di potenza | $\left(a^m\right)^n = a^{m \cdot n}$ | $\left(3^2\right)^4 = 3^8$ |
| Prodotto con lo stesso esponente | $a^n \cdot b^n = (a \cdot b)^n$ | $2^3 \cdot 5^3 = 10^3$ |
| Quoziente con lo stesso esponente | $\dfrac{a^n}{b^n} = \left(\dfrac{a}{b}\right)^n$ | $\dfrac{6^4}{3^4} = 2^4$ |

La prima regola si ottiene contando i fattori: $2^3 \cdot 2^4$ è il prodotto di $3 + 4 = 7$ fattori uguali a $2$. Le regole riguardano prodotti e quozienti. Per una somma di potenze non esiste una regola analoga: $2^3 + 2^4 = 8 + 16 = 24$, che è diverso da $2^7 = 128$.
:::

:::definizione{#esponente-zero-negativo titolo="Esponente zero ed esponente negativo"}
Per $a \neq 0$ e per $n$ naturale si pone
$$
a^0 = 1, \qquad a^{-n} = \frac{1}{a^n}.
$$
Queste definizioni sono scelte in modo che la regola del quoziente resti valida per tutti gli esponenti interi. Con esse tutte le proprietà delle potenze valgono per esponenti interi, positivi, negativi o nulli. Infatti $\dfrac{a^3}{a^3}$ vale $1$ e la regola dà $a^{3-3} = a^0$. Allo stesso modo $\dfrac{a^2}{a^5} = \dfrac{1}{a^3}$ e la regola dà $a^{2-5} = a^{-3}$.

Un esponente negativo indica quindi un reciproco: $2^{-3} = \dfrac{1}{8}$ e $\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$.
:::

:::definizione{#notazione-scientifica titolo="Notazione scientifica"}
Un numero positivo è scritto in **notazione scientifica** quando ha la forma $a \cdot 10^k$, con $1 \leq a < 10$ e $k$ intero. L'esponente $k$ conta di quanti posti si sposta la virgola: è positivo per i numeri maggiori o uguali a $10$ ed è negativo per i numeri minori di $1$.
$$
4\,700\,000 = 4{,}7 \cdot 10^6, \qquad 0{,}00032 = 3{,}2 \cdot 10^{-4}.
$$
Questa scrittura serve per i conti con numeri molto grandi o molto piccoli, come le voci di un bilancio pubblico. Nel prodotto e nel quoziente si operano separatamente i numeri decimali e le potenze di $10$:
$$
\frac{8{,}4 \cdot 10^9}{2 \cdot 10^4} = \frac{8{,}4}{2} \cdot 10^{9-4} = 4{,}2 \cdot 10^5.
$$
:::

:::teorema{#confronto-potenze titolo="Confronto tra potenze"}
Due potenze si confrontano dopo averle scritte con la stessa base oppure con lo stesso esponente.

- Con la stessa base maggiore di $1$ è maggiore la potenza con l'esponente maggiore: $2^{10} < 2^{12}$. Se la base è compresa tra $0$ e $1$ l'ordine si inverte, perché ogni fattore in più rende il prodotto più piccolo: $\left(\dfrac{1}{2}\right)^{3} = \dfrac{1}{8}$ è maggiore di $\left(\dfrac{1}{2}\right)^{4} = \dfrac{1}{16}$.
- Con lo stesso esponente positivo e basi positive è maggiore la potenza con la base maggiore: $7^5 < 8^5$.

Per confrontare $4^{15}$ e $8^{9}$ si passa alla base $2$: $4^{15} = \left(2^2\right)^{15} = 2^{30}$ e $8^9 = \left(2^3\right)^9 = 2^{27}$, quindi $4^{15} > 8^9$. Per confrontare $2^{15}$ e $3^{10}$ si passa all'esponente $5$: $2^{15} = \left(2^3\right)^5 = 8^5$ e $3^{10} = \left(3^2\right)^5 = 9^5$, quindi $2^{15} < 3^{10}$.
:::

## Radici e potenze con esponente razionale

:::definizione{#radice titolo="Radice n-esima"}
Sia $a \geq 0$ e sia $n$ un naturale maggiore o uguale a $2$. La **radice $n$-esima** di $a$, indicata con $\sqrt[n]{a}$, è il numero maggiore o uguale a zero che, elevato alla $n$, dà $a$. Il numero $a$ si chiama **radicando** e $n$ si chiama **indice**. Per $n = 2$ l'indice non si scrive e si parla di **radice quadrata**; per $n = 3$ si parla di radice cubica.
$$
\sqrt{49} = 7 \ \text{ perché } \ 7^2 = 49, \qquad \sqrt[3]{8} = 2 \ \text{ perché } \ 2^3 = 8.
$$
Anche $(-7)^2$ vale $49$, ma il simbolo $\sqrt{49}$ indica solo il valore positivo $7$.

L'indice stabilisce per quali radicandi la radice esiste nei numeri reali.

- Con indice **pari** il radicando è maggiore o uguale a zero, perché una potenza con esponente pari non è mai negativa. La scrittura $\sqrt{-4}$ non indica alcun numero reale.
- Con indice **dispari** la radice esiste anche per un radicando negativo: $\sqrt[3]{-27} = -3$, perché $(-3)^3 = -27$.
:::

:::teorema{#radice-di-un-quadrato titolo="Radice di un quadrato"}
Per ogni numero reale $a$ vale
$$
\sqrt{a^2} = |a|.
$$
La radice quadrata è per definizione maggiore o uguale a zero, quindi per $a = -5$ si ottiene $\sqrt{(-5)^2} = \sqrt{25} = 5 = |-5|$. Con le lettere il valore assoluto si toglie quando è noto il segno: se $x \geq 0$ allora $\sqrt{x^2} = x$, se $x < 0$ allora $\sqrt{x^2} = -x$.
:::

:::teorema{#proprieta-radici titolo="Proprietà delle radici"}
Per $a \geq 0$ e $b \geq 0$ valgono le uguaglianze
$$
\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}, \qquad \sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}} \quad (b > 0).
$$
La prima regola permette di **portare fuori** dal segno di radice i fattori che sono quadrati:
$$
\sqrt{72} = \sqrt{36 \cdot 2} = \sqrt{36} \cdot \sqrt{2} = 6\sqrt{2}.
$$
Due radicali con la stessa radice si sommano sommando i coefficienti, come si fa con $6x + 3x = 9x$. Quindi $6\sqrt{2} + 3\sqrt{2} = 9\sqrt{2}$. Per sommare radicali con radicandi diversi si portano prima fuori i quadrati:
$$
\sqrt{12} + \sqrt{75} = \sqrt{4 \cdot 3} + \sqrt{25 \cdot 3} = 2\sqrt{3} + 5\sqrt{3} = 7\sqrt{3}.
$$
:::

:::attenzione
La radice di una somma è diversa dalla somma delle radici. Con $a = 9$ e $b = 16$ si ottiene $\sqrt{9 + 16} = \sqrt{25} = 5$, mentre $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.
:::

:::teorema{#razionalizzazione titolo="Razionalizzazione del denominatore"}
**Razionalizzare** una frazione significa scriverne una equivalente senza radici al denominatore. Si moltiplicano numeratore e denominatore per uno stesso fattore, scelto in modo che il nuovo denominatore sia un numero razionale.

Se il denominatore è $\sqrt{a}$, il fattore è $\sqrt{a}$, perché $\sqrt{a} \cdot \sqrt{a} = a$:
$$
\frac{6}{\sqrt{3}} = \frac{6 \cdot \sqrt{3}}{\sqrt{3} \cdot \sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}.
$$
Se il denominatore è $\sqrt{a} - \sqrt{b}$, il fattore è $\sqrt{a} + \sqrt{b}$. Il prodotto della differenza di due numeri per la loro somma è infatti la differenza dei quadrati, quindi $\left(\sqrt{a} - \sqrt{b}\right)\left(\sqrt{a} + \sqrt{b}\right) = a - b$. Per il denominatore $\sqrt{a} + \sqrt{b}$ il fattore è $\sqrt{a} - \sqrt{b}$.
$$
\frac{4}{\sqrt{7} - \sqrt{3}} = \frac{4\left(\sqrt{7} + \sqrt{3}\right)}{\left(\sqrt{7} - \sqrt{3}\right)\left(\sqrt{7} + \sqrt{3}\right)} = \frac{4\left(\sqrt{7} + \sqrt{3}\right)}{7 - 3} = \sqrt{7} + \sqrt{3}.
$$
:::

:::definizione{#esponente-razionale titolo="Potenza con esponente razionale"}
Per $a > 0$ e per una frazione $\dfrac{m}{n}$ con $n \geq 2$ si pone
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m.
$$
Il denominatore dell'esponente è l'indice della radice, il numeratore è l'esponente della potenza. In particolare $a^{\frac{1}{2}} = \sqrt{a}$. Con questa definizione le proprietà delle potenze valgono anche per gli esponenti razionali. Per esempio $a^{\frac{1}{2}} \cdot a^{\frac{1}{2}} = a^{\frac{1}{2} + \frac{1}{2}} = a$, in accordo con $\sqrt{a} \cdot \sqrt{a} = a$.

Estraendo prima la radice ed elevando poi a potenza, i numeri del calcolo restano piccoli:
$$
8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4, \qquad 25^{-\frac{3}{2}} = \frac{1}{25^{\frac{3}{2}}} = \frac{1}{\left(\sqrt{25}\right)^3} = \frac{1}{125}.
$$
:::

:::esempio{titolo="Confronto tra radicali"}
Due numeri positivi sono nello stesso ordine dei loro quadrati. Per confrontare $3\sqrt{2}$ e $2\sqrt{5}$ si calcolano i quadrati: $\left(3\sqrt{2}\right)^2 = 9 \cdot 2 = 18$ e $\left(2\sqrt{5}\right)^2 = 4 \cdot 5 = 20$. Poiché $18 < 20$, risulta $3\sqrt{2} < 2\sqrt{5}$.
:::

## Metodi rapidi per i quiz

:::osservazione
Nella sezione di matematica del TOLC-E i quesiti sono $13$ e il tempo è di $30$ minuti, quindi per ogni quesito ci sono in media poco più di due minuti. Ogni quesito ha cinque risposte, di cui una sola è corretta. Una risposta corretta vale $1$ punto, una risposta non data vale $0$ punti e una risposta sbagliata toglie $0{,}25$ punti.
:::

:::esempio{titolo="Stima dell'ordine di grandezza"}
Arrotondando i dati si ottiene un valore vicino al risultato. Quando le risposte sono lontane tra loro, questo valore è sufficiente per scegliere. Il $19\%$ di $412$ è vicino al $20\%$ di $400$, cioè a $80$. Tra le risposte $7{,}83$, $78{,}28$, $216{,}8$ e $782{,}8$ solo $78{,}28$ è vicina alla stima.
:::

:::esempio{titolo="Verifica delle risposte per sostituzione"}
Quando la domanda chiede un numero che soddisfa una condizione, ogni risposta si può controllare direttamente. Alla domanda «il $24\%$ di quale numero è $60$?» la risposta $250$ si verifica calcolando $0{,}24 \cdot 250 = 60$.
:::

:::esempio{titolo="Controllo del segno"}
Il segno del risultato esclude alcune risposte prima di fare i conti. Un valore assoluto e una radice quadrata sono maggiori o uguali a zero, quindi per queste espressioni una risposta negativa è sbagliata. Una potenza con base negativa ed esponente dispari è negativa, quindi per $(-2)^7$ le risposte positive sono sbagliate.
:::

:::esempio{titolo="Variazioni percentuali con il valore 100"}
Nei quesiti sulle variazioni percentuali in cui il valore iniziale non è dato, la variazione complessiva non dipende da quel valore. Assegnando al valore iniziale il numero $100$, il valore finale si legge direttamente come percentuale. Dopo un aumento del $50\%$ e una diminuzione del $50\%$ si ottiene $100 \cdot 1{,}5 \cdot 0{,}5 = 75$, quindi la variazione complessiva è una diminuzione del $25\%$.
:::
