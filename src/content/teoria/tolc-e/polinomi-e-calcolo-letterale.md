---
titolo: "Polinomi e calcolo letterale"
sommario: "Espressioni letterali e formule inverse, monomi e polinomi, prodotti notevoli, scomposizione in fattori, divisione tra polinomi con la regola di Ruffini e frazioni algebriche."
---

## Espressioni letterali e formule inverse

:::definizione{#espressioni-letterali titolo="Espressione letterale e valore numerico"}
Un'**espressione letterale** è una scrittura in cui numeri e lettere sono legati dalle operazioni. Ogni lettera indica un numero che non è stato fissato e si chiama **variabile**. Se un biglietto costa $12$ euro e la prenotazione costa $3$ euro, la spesa per $n$ biglietti è $12n + 3$ euro. Tra un numero e una lettera il segno di moltiplicazione si omette, quindi $12n$ indica $12 \cdot n$.

Il **valore numerico** di un'espressione si ottiene sostituendo a ogni lettera il numero assegnato ed eseguendo i calcoli. Per $n = 5$ la spesa è $12 \cdot 5 + 3 = 63$ euro. Un numero negativo si sostituisce racchiuso tra parentesi. Per $x = -3$ l'espressione $x^2 - 2x$ vale
$$
(-3)^2 - 2 \cdot (-3) = 9 + 6 = 15.
$$
:::

:::esempio{titolo="Dalla frase all'espressione"}
Nei quesiti una relazione descritta a parole si traduce in un'espressione. L'ordine delle parole stabilisce l'ordine delle operazioni.

| Frase | Espressione |
|---|---|
| il doppio di $a$ aumentato di $3$ | $2a + 3$ |
| il doppio della somma di $a$ e $3$ | $2(a + 3)$ |
| il quadrato della differenza tra $a$ e $b$ | $(a - b)^2$ |
| la differenza tra i quadrati di $a$ e di $b$ | $a^2 - b^2$ |
| il prezzo $p$ scontato del $20\%$ | $0{,}80\,p$ |
| la metà del numero intero che segue $n$ | $\dfrac{n + 1}{2}$ |

Per $a = 5$ e $b = 2$ la terza espressione vale $(5 - 2)^2 = 9$, mentre la quarta vale $25 - 4 = 21$.
:::

:::teorema{#formule-inverse titolo="Formule inverse"}
Una **formula** è un'uguaglianza che lega più grandezze. Le due espressioni scritte a sinistra e a destra del segno di uguale si chiamano **membri**. Ricavare la **formula inversa** rispetto a una lettera significa riscrivere l'uguaglianza con quella lettera da sola in un membro. Si usano due regole. Un'uguaglianza resta vera se ai due membri si aggiunge o si sottrae la stessa quantità. Resta vera anche se i due membri si moltiplicano o si dividono per la stessa quantità diversa da zero.

Nel regime di interesse semplice un capitale $C$ investito per $t$ anni al tasso annuo $i$ dà alla fine una somma $M$, detta **montante**, con $M = C(1 + i\,t)$. Per ricavare $t$, con $C$ e $i$ diversi da zero, si dividono i due membri per $C$, poi si sottrae $1$ e infine si divide per $i$:
$$
\begin{aligned}
\frac{M}{C} &= 1 + i\,t\\[6pt]
\frac{M}{C} - 1 &= i\,t\\[6pt]
t &= \frac{1}{i}\left(\frac{M}{C} - 1\right) = \frac{M - C}{C\,i}.
\end{aligned}
$$
Con $C = 2\,000$ euro, $i = 0{,}05$ e $M = 2\,300$ euro si ottiene $t = \dfrac{300}{2\,000 \cdot 0{,}05} = \dfrac{300}{100} = 3$ anni. Le stesse due regole sono i principi di equivalenza con cui si risolvono le equazioni, trattate nel capitolo sulle equazioni.
:::

## Monomi

:::definizione{#monomi titolo="Monomio"}
Un **monomio** è il prodotto di un numero e di lettere con esponenti naturali, come $-5a^2b$. Il numero è il **coefficiente**, le lettere con i loro esponenti formano la **parte letterale**. Un coefficiente non scritto vale $1$, quindi $x^3$ ha coefficiente $1$ e $-x^3$ ha coefficiente $-1$.

Il **grado** di un monomio è la somma degli esponenti delle sue lettere. Il monomio $-5a^2b$ ha grado $2 + 1 = 3$, perché la lettera $b$ ha esponente $1$. Un numero diverso da zero è un monomio di grado $0$.

Due monomi sono **simili** quando hanno la stessa parte letterale. I monomi $3a^2b$ e $-7a^2b$ sono simili, mentre $3a^2b$ e $3ab^2$ hanno parti letterali diverse.
:::

:::teorema{#operazioni-monomi titolo="Operazioni con i monomi"}
- **Somma.** Due monomi simili si sommano sommando i coefficienti, e la parte letterale resta la stessa. La somma di due monomi non simili non si riduce a un solo monomio.
- **Prodotto.** Si moltiplicano i coefficienti e, per ogni lettera, si sommano gli esponenti.
- **Quoziente.** Si dividono i coefficienti e, per ogni lettera, si sottraggono gli esponenti.
- **Potenza.** Si eleva il coefficiente e si moltiplica ogni esponente per l'esponente della potenza.

$$
\begin{aligned}
3a^2b - 7a^2b &= -4a^2b\\[6pt]
\left(-2x^3y\right) \cdot \left(5xy^2\right) &= -10x^4y^3\\[6pt]
12a^5b^2 \div \left(4a^2b\right) &= 3a^3b\\[6pt]
\left(-2a^3b\right)^3 &= -8a^9b^3
\end{aligned}
$$
La somma di monomi simili è un conteggio: $3$ volte $a^2b$ meno $7$ volte $a^2b$ dà $-4$ volte $a^2b$. Le altre tre regole sono le proprietà delle potenze applicate a ogni lettera, per le quali si rimanda al capitolo su numeri, percentuali, potenze e radici. Nel quoziente le lettere del divisore indicano numeri diversi da zero.
:::

## Polinomi

:::definizione{#polinomi titolo="Polinomio"}
Un **polinomio** è una somma di monomi, che si chiamano **termini** del polinomio. Un polinomio con due termini è un **binomio**, con tre termini è un **trinomio**. Sommando tra loro i termini simili si ottiene il polinomio in **forma ridotta**: il polinomio $3x^2 + 5x - x^2 + 2$ in forma ridotta è $2x^2 + 5x + 2$.

:::

:::definizione{#grado-di-un-polinomio titolo="Grado, coefficiente direttore e termine noto"}
Il **grado** di un polinomio in forma ridotta è il più grande tra i gradi dei suoi termini. Un polinomio in una sola variabile $x$ si scrive con gli esponenti in ordine decrescente:
$$
P(x) = 4x^3 - 2x^2 + 7x - 5.
$$
La scrittura $P(x)$ si legge «$P$ di $x$». Questo polinomio ha grado $3$. Il coefficiente del termine di grado più alto, qui $4$, è il **coefficiente direttore**. Il termine senza la variabile, qui $-5$, è il **termine noto**. Il valore del polinomio per $x = 2$ si indica con $P(2)$ e vale $4 \cdot 8 - 2 \cdot 4 + 7 \cdot 2 - 5 = 33$.
:::

:::teorema{#operazioni-polinomi titolo="Somma e prodotto di polinomi"}
La **somma** di due polinomi si calcola sommando i termini simili. Nella **differenza** il segno meno davanti al secondo polinomio cambia il segno di *tutti* i suoi termini:
$$
\begin{aligned}
\left(3x^2 - 2x + 1\right) - \left(x^2 - 5x + 4\right) &= 3x^2 - 2x + 1 - x^2 + 5x - 4\\[6pt]
&= 2x^2 + 3x - 3.
\end{aligned}
$$
Il **prodotto** di due polinomi si calcola moltiplicando ogni termine del primo per ogni termine del secondo e sommando i risultati. Questa regola è la proprietà distributiva del prodotto rispetto alla somma, $a(b + c) = ab + ac$, applicata più volte.
$$
\begin{aligned}
(x + 3)(x + 2) &= x \cdot x + x \cdot 2 + 3 \cdot x + 3 \cdot 2\\[6pt]
&= x^2 + 5x + 6
\end{aligned}
$$
Il grado del prodotto di due polinomi diversi da zero è la somma dei gradi dei fattori, perché il termine di grado più alto del prodotto è il prodotto dei termini di grado più alto. Il prodotto $\left(2x^3 - 1\right)\left(x^2 + 4\right)$ ha grado $3 + 2 = 5$ e il suo termine di grado più alto è $2x^3 \cdot x^2 = 2x^5$.
:::

::grafico{assi=0 uguale=1 poligoni="0,2 4,2 4,6 0,6" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,2 7,2" etichette="1.8,3.9,x²;5.3,3.9,3x;1.8,0.9,2x;5.4,0.9,6;1.9,6.3,x;5.4,6.3,3;-0.5,3.9,x;-0.5,0.9,2" xmin=-1.2 xmax=8 ymin=-0.6 ymax=7 titolo="Un rettangolo di lati $x + 3$ e $x + 2$ è formato da quattro rettangoli di aree $x^2$, $3x$, $2x$ e $6$: la sua area è $x^2 + 5x + 6$"}

:::teorema{#principio-di-identita titolo="Principio di identità dei polinomi"}
Un'uguaglianza tra due espressioni che vale per *ogni* valore delle lettere si chiama **identità**. Due polinomi nella stessa variabile, scritti in forma ridotta, assumono lo stesso valore per ogni valore della variabile esattamente quando hanno gli stessi coefficienti nei termini dello stesso grado.

Il principio serve a determinare coefficienti incogniti. Si supponga che l'uguaglianza
$$
(a - 1)x^2 + 3x + b = 2x^2 + 3x - 4
$$
valga per ogni $x$. I coefficienti di $x^2$ sono allora uguali e i termini noti sono uguali, quindi $a - 1 = 2$ e $b = -4$. Ne segue $a = 3$ e $b = -4$.
:::

## Prodotti notevoli

:::teorema{#prodotti-notevoli titolo="Prodotti notevoli"}
I **prodotti notevoli** sono prodotti di polinomi che ricorrono spesso e di cui si conosce il risultato senza eseguire la moltiplicazione termine per termine. Le lettere $a$, $b$ e $c$ indicano numeri o espressioni qualsiasi.

| Nome | Formula |
|---|---|
| Quadrato di una somma | $(a + b)^2 = a^2 + 2ab + b^2$ |
| Quadrato di una differenza | $(a - b)^2 = a^2 - 2ab + b^2$ |
| Somma per differenza | $(a + b)(a - b) = a^2 - b^2$ |
| Cubo di una somma | $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ |
| Cubo di una differenza | $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ |
| Quadrato di un trinomio | $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$ |

Ogni formula si ottiene eseguendo il prodotto. Per il quadrato di una somma si ha $(a + b)(a + b) = a^2 + ab + ba + b^2$. I termini $ab$ e $ba$ sono uguali, quindi la loro somma è $2ab$, che si chiama **doppio prodotto**. Nella somma per differenza i termini $-ab$ e $+ba$ hanno somma zero e restano i due quadrati.
:::

::grafico{assi=0 uguale=1 poligoni="0,2 4,2 4,6 0,6;4,0 6,0 6,2 4,2" linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,2 6,2" etichette="1.8,3.9,a²;4.8,3.9,ab;1.8,0.9,ab;4.8,0.9,b²;1.9,6.3,a;4.9,6.3,b;-0.5,3.9,a;-0.5,0.9,b" xmin=-1.2 xmax=7 ymin=-0.6 ymax=7 titolo="Un quadrato di lato $a + b$ è formato da un quadrato di area $a^2$, da un quadrato di area $b^2$ e da due rettangoli di area $ab$: la sua area è $a^2 + 2ab + b^2$"}

:::esempio{titolo="Uso dei prodotti notevoli"}
Nelle formule $a$ e $b$ sono i due termini del binomio, ciascuno con il proprio coefficiente.
$$
\begin{aligned}
(3x - 2)^2 &= (3x)^2 - 2 \cdot 3x \cdot 2 + 2^2 = 9x^2 - 12x + 4\\[6pt]
(2x + 5y)(2x - 5y) &= (2x)^2 - (5y)^2 = 4x^2 - 25y^2\\[6pt]
(x + 2)^3 &= x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 + 2^3 = x^3 + 6x^2 + 12x + 8\\[6pt]
(x - y + 3)^2 &= x^2 + y^2 + 9 - 2xy + 6x - 6y
\end{aligned}
$$
Nell'ultimo sviluppo i doppi prodotti sono $2 \cdot x \cdot (-y) = -2xy$, $2 \cdot x \cdot 3 = 6x$ e $2 \cdot (-y) \cdot 3 = -6y$.

I prodotti notevoli abbreviano anche i calcoli numerici. Il prodotto $47 \cdot 53$ è $(50 - 3)(50 + 3) = 2\,500 - 9 = 2\,491$, e $31^2 = (30 + 1)^2 = 900 + 60 + 1 = 961$.
:::

:::attenzione
Il quadrato di una somma è diverso dalla somma dei quadrati, perché nello sviluppo compare il doppio prodotto. Con $a = 3$ e $b = 4$ si ottiene $(3 + 4)^2 = 49$, mentre $3^2 + 4^2 = 25$. La differenza tra i due valori è il doppio prodotto $2 \cdot 3 \cdot 4 = 24$.
:::

## Scomposizione in fattori

:::definizione{#scomposizione titolo="Scomposizione in fattori"}
**Scomporre in fattori** un polinomio significa scriverlo come prodotto di polinomi di grado più basso. È l'operazione inversa della moltiplicazione: da $(x + 3)(x + 2) = x^2 + 5x + 6$ segue che $x^2 + 5x + 6$ si scompone in $(x + 3)(x + 2)$. Un polinomio che non si può scrivere come prodotto di polinomi di grado più basso si dice **irriducibile**. Tutti i polinomi di primo grado, come $x - 4$, sono irriducibili.

La scomposizione serve per semplificare le frazioni algebriche e per calcolare il massimo comune divisore e il minimo comune multiplo di polinomi. Serve anche per risolvere le equazioni di grado superiore al primo, trattate nel capitolo sulle equazioni.
:::

:::teorema{#raccoglimento titolo="Raccoglimento totale e parziale"}
Nel **raccoglimento totale** si scrive il polinomio come prodotto tra un fattore comune a tutti i termini e il polinomio che resta. Il fattore comune è formato dal massimo comune divisore dei coefficienti e dalle lettere presenti in tutti i termini, ciascuna con l'esponente più piccolo:
$$
6x^3y - 9x^2y^2 = 3x^2y\,(2x - 3y).
$$
Ogni termine è stato diviso per $3x^2y$. Infatti $6x^3y \div 3x^2y = 2x$ e $9x^2y^2 \div 3x^2y = 3y$. Eseguendo il prodotto a destra si ritrova il polinomio di partenza.

Il **raccoglimento parziale** si usa quando i termini non hanno un fattore comune a tutti. Si raccoglie un fattore in ciascun gruppo di termini, in modo che nei gruppi compaia lo stesso polinomio, e poi si raccoglie questo polinomio:
$$
\begin{aligned}
ax + ay + 3x + 3y &= a(x + y) + 3(x + y)\\[6pt]
&= (x + y)(a + 3).
\end{aligned}
$$
:::

:::teorema{#scomposizione-prodotti-notevoli titolo="Scomposizione con i prodotti notevoli"}
Le formule dei prodotti notevoli, lette da destra a sinistra, scompongono i polinomi che hanno la forma del risultato.

| Polinomio | Scomposizione |
|---|---|
| Differenza di quadrati | $a^2 - b^2 = (a + b)(a - b)$ |
| Quadrato di una somma | $a^2 + 2ab + b^2 = (a + b)^2$ |
| Quadrato di una differenza | $a^2 - 2ab + b^2 = (a - b)^2$ |
| Somma di cubi | $a^3 + b^3 = (a + b)\left(a^2 - ab + b^2\right)$ |
| Differenza di cubi | $a^3 - b^3 = (a - b)\left(a^2 + ab + b^2\right)$ |

$$
\begin{aligned}
9x^2 - 16 &= (3x)^2 - 4^2 = (3x + 4)(3x - 4)\\[6pt]
x^2 - 10x + 25 &= x^2 - 2 \cdot x \cdot 5 + 5^2 = (x - 5)^2\\[6pt]
x^3 - 8 &= x^3 - 2^3 = (x - 2)\left(x^2 + 2x + 4\right)
\end{aligned}
$$
Un trinomio è il quadrato di un binomio quando due suoi termini sono quadrati e il terzo è il loro doppio prodotto. In $x^2 - 10x + 25$ i quadrati sono $x^2$ e $5^2$, e $10x = 2 \cdot x \cdot 5$. Le formule dei cubi si verificano eseguendo il prodotto: in $(a + b)\left(a^2 - ab + b^2\right)$ i termini $-a^2b$ e $+a^2b$ hanno somma zero, come i termini $ab^2$ e $-ab^2$, e restano $a^3$ e $b^3$.

Quando i termini hanno un fattore comune, il raccoglimento totale si esegue per primo: $2x^3 - 18x = 2x\left(x^2 - 9\right) = 2x(x + 3)(x - 3)$.
:::

:::attenzione
La somma di due quadrati non si scompone con i prodotti notevoli. Il polinomio $x^2 + 9$ è diverso sia da $(x + 3)^2 = x^2 + 6x + 9$ sia da $(x + 3)(x - 3) = x^2 - 9$: per $x = 1$ i tre polinomi valgono $10$, $16$ e $-8$. Inoltre $x^2 + 9$ non è il prodotto di due polinomi di primo grado con coefficienti reali. Un prodotto di questo tipo vale zero per qualche valore di $x$, mentre $x^2 + 9$ vale almeno $9$ per ogni $x$ reale.
:::

:::teorema{#trinomio-di-secondo-grado titolo="Trinomio di secondo grado"}
Il prodotto $(x + m)(x + n)$ vale $x^2 + (m + n)x + mn$. Perciò un trinomio $x^2 + sx + p$ si scompone in $(x + m)(x + n)$ quando si trovano due numeri $m$ e $n$ che hanno somma $s$ e prodotto $p$:
$$
\begin{cases}
m + n = s\\
m \cdot n = p
\end{cases}
$$
Per $x^2 - x - 12$ si cercano due numeri con somma $-1$ e prodotto $-12$. Il prodotto è negativo, quindi i due numeri hanno segno opposto. Tra le coppie con prodotto $-12$, quella con somma $-1$ è formata da $3$ e $-4$, quindi
$$
x^2 - x - 12 = (x + 3)(x - 4).
$$
Se il coefficiente di $x^2$ è un numero $a$ diverso da $1$, si cercano due numeri con somma uguale al coefficiente di $x$ e con prodotto uguale ad $a$ moltiplicato per il termine noto. Con questi due numeri si divide in due il termine in $x$ e si esegue un raccoglimento parziale. Per $2x^2 + 7x + 3$ la somma è $7$ e il prodotto è $2 \cdot 3 = 6$, quindi i due numeri sono $1$ e $6$:
$$
\begin{aligned}
2x^2 + 7x + 3 &= 2x^2 + x + 6x + 3\\[6pt]
&= x(2x + 1) + 3(2x + 1)\\[6pt]
&= (2x + 1)(x + 3).
\end{aligned}
$$
La scomposizione di un trinomio con la formula risolutiva è trattata nel capitolo sulle equazioni.
:::

## Divisione tra polinomi e regola di Ruffini

:::teorema{#divisione-con-resto titolo="Divisione con resto"}
Dividendo $17$ per $5$ si ottiene quoziente $3$ e resto $2$, perché $17 = 5 \cdot 3 + 2$ e il resto è minore del divisore. Per i polinomi in una variabile vale una proprietà analoga. Dati un polinomio $A(x)$, detto **dividendo**, e un polinomio $B(x)$ diverso da zero, detto **divisore**, esistono un solo **quoziente** $Q(x)$ e un solo **resto** $R(x)$ tali che
$$
A(x) = B(x) \cdot Q(x) + R(x),
$$
dove il resto è il polinomio nullo oppure ha grado minore del grado di $B(x)$. Quando il resto è nullo, $A(x)$ è **divisibile** per $B(x)$. Se il grado di $A(x)$ è maggiore o uguale al grado di $B(x)$, il grado del quoziente è la differenza tra i due gradi.

Per dividere $A(x) = 2x^3 - 3x^2 + 4x - 5$ per $B(x) = x^2 - x + 1$ si divide il termine di grado più alto del dividendo per quello del divisore, si moltiplica il risultato per il divisore e si sottrae il prodotto dal dividendo. Il procedimento si ripete sul polinomio ottenuto, finché il suo grado è minore di quello del divisore.
$$
\begin{aligned}
2x^3 \div x^2 &= 2x\\[6pt]
A(x) - 2x \cdot B(x) &= -x^2 + 2x - 5\\[6pt]
-x^2 \div x^2 &= -1\\[6pt]
\left(-x^2 + 2x - 5\right) - (-1) \cdot B(x) &= x - 4
\end{aligned}
$$
Il quoziente è $Q(x) = 2x - 1$ e il resto è $R(x) = x - 4$.
:::

:::teorema{#regola-di-ruffini titolo="Regola di Ruffini"}
La **regola di Ruffini** è uno schema che esegue la divisione di un polinomio per un binomio della forma $x - a$ usando solo i coefficienti. Per dividere $x^3 - 4x^2 + x + 8$ per $x - 2$ si scrivono in una riga i coefficienti $1$, $-4$, $1$ e $8$ del dividendo e, a sinistra nella seconda riga, il numero $a = 2$.
$$
\begin{array}{c|ccc|c}
 & 1 & -4 & 1 & 8\\
2 & & 2 & -4 & -6\\
\hline
 & 1 & -2 & -3 & 2
\end{array}
$$
Il primo coefficiente si riporta nella terza riga. Ogni numero della terza riga si moltiplica per $2$ e il prodotto si scrive nella seconda riga, nella colonna successiva. La somma dei due numeri di quella colonna si scrive nella terza riga. I primi tre numeri della terza riga sono i coefficienti del quoziente, che ha un grado in meno del dividendo, e l'ultimo numero è il resto:
$$
x^3 - 4x^2 + x + 8 = (x - 2)\left(x^2 - 2x - 3\right) + 2.
$$
Se nel dividendo manca una potenza di $x$, al suo posto si scrive il coefficiente $0$. Nella divisione per $x + 3$ il numero a sinistra è $a = -3$, perché $x + 3 = x - (-3)$.
:::

::::teorema{#teorema-del-resto titolo="Teorema del resto e divisibilità per x − a"}
Il resto della divisione di un polinomio $P(x)$ per $x - a$ è il numero $P(a)$, cioè il valore del polinomio per $x = a$. Di conseguenza $P(x)$ è divisibile per $x - a$ esattamente quando $P(a) = 0$. Un numero $a$ per cui $P(a) = 0$ si chiama **zero** del polinomio.

Per $P(x) = x^3 - 4x^2 + x + 8$ si calcola $P(2) = 8 - 16 + 2 + 8 = 2$, che è il resto ottenuto con la regola di Ruffini. Il teorema dà il resto senza eseguire la divisione. Il resto della divisione di $x^4 - 3x + 1$ per $x + 1$ è il valore per $x = -1$, cioè $1 + 3 + 1 = 5$.

:::dimostrazione
Il divisore $x - a$ ha grado $1$, quindi il resto è un numero $r$ e vale l'uguaglianza $P(x) = (x - a) \cdot Q(x) + r$. Sostituendo $x = a$ il prodotto $(a - a) \cdot Q(a)$ vale zero, perciò $P(a) = r$.
:::
::::

:::esempio{titolo="Scomposizione con la regola di Ruffini"}
Un polinomio di grado $3$ o superiore si scompone cercando un suo zero $a$ e dividendolo per $x - a$. Se il polinomio ha coefficienti interi, i suoi zeri interi sono divisori del termine noto. Infatti, se $a$ è uno zero intero, il termine noto è l'opposto della somma degli altri termini, che sono tutti multipli di $a$. Per $P(x) = x^3 - 2x^2 - 5x + 6$ si provano quindi i divisori di $6$, positivi e negativi. Poiché $P(1) = 1 - 2 - 5 + 6 = 0$, il polinomio è divisibile per $x - 1$.
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6\\
1 & & 1 & -1 & -6\\
\hline
 & 1 & -1 & -6 & 0
\end{array}
$$
Il quoziente è $x^2 - x - 6$, un trinomio che si scompone con i numeri $2$ e $-3$, di somma $-1$ e prodotto $-6$:
$$
x^3 - 2x^2 - 5x + 6 = (x - 1)\left(x^2 - x - 6\right) = (x - 1)(x + 2)(x - 3).
$$
Gli zeri del polinomio sono $1$, $-2$ e $3$, uno per ciascun fattore. Nel piano cartesiano la curva di equazione $y = P(x)$ incontra l'asse $x$ nei punti che hanno questi valori di $x$.
:::

::grafico{f="x^3-2*x^2-5*x+6" xmin=-3.2 xmax=4.2 ymin=-6 ymax=10 punti="-2,0,pieno;1,0,pieno;3,0,pieno" etichette="-2.95,1,x = −2;1.15,1,x = 1;2.2,1,x = 3" titolo="La curva $y = x^3 - 2x^2 - 5x + 6$ incontra l'asse $x$ per $x = -2$, $x = 1$ e $x = 3$, che sono gli zeri del polinomio"}

## MCD e mcm di polinomi

:::definizione{#mcd-e-mcm-polinomi titolo="MCD e mcm di polinomi"}
Il massimo comune divisore ($\mathrm{MCD}$) e il minimo comune multiplo ($\mathrm{mcm}$) di due o più polinomi si calcolano come per i numeri naturali, dopo aver scomposto ogni polinomio in fattori irriducibili.

- Il $\mathrm{MCD}$ è il prodotto dei fattori *comuni*, ciascuno con l'esponente più piccolo.
- Il $\mathrm{mcm}$ è il prodotto di *tutti* i fattori, comuni e non comuni, ciascuno con l'esponente più grande.

Per $x^2 - 4$ e $x^2 - 4x + 4$ le scomposizioni sono
$$
x^2 - 4 = (x + 2)(x - 2), \qquad x^2 - 4x + 4 = (x - 2)^2.
$$
Il solo fattore comune è $x - 2$, che compare con gli esponenti $1$ e $2$, quindi
$$
\mathrm{MCD} = x - 2, \qquad \mathrm{mcm} = (x + 2)(x - 2)^2.
$$
Per i monomi la regola si applica ai coefficienti e a ogni lettera: per $6a^2b$ e $4ab^3$ si ottiene $\mathrm{MCD} = 2ab$ e $\mathrm{mcm} = 12a^2b^3$. Il $\mathrm{MCD}$ è il fattore per cui si dividono numeratore e denominatore nella semplificazione di una frazione algebrica. Il $\mathrm{mcm}$ dei denominatori è il denominatore comune nella somma di frazioni algebriche.
:::

## Frazioni algebriche

:::definizione{#frazioni-algebriche titolo="Frazione algebrica e condizioni di esistenza"}
Una **frazione algebrica** è il quoziente di due polinomi, come $\dfrac{x + 1}{x - 3}$. Un'espressione costruita con frazioni algebriche si chiama anche espressione razionale fratta. La divisione per zero non è definita, quindi una frazione algebrica ha significato solo per i valori delle lettere che non annullano il denominatore. Le **condizioni di esistenza**, abbreviate in C.E., indicano questi valori.

La frazione $\dfrac{x + 1}{x - 3}$ esiste per $x \neq 3$. Per la frazione $\dfrac{5}{x^2 - 4}$ si scompone il denominatore, $x^2 - 4 = (x + 2)(x - 2)$. Un prodotto vale zero quando vale zero almeno uno dei fattori, quindi le condizioni di esistenza sono
$$
\begin{cases}
x \neq -2\\
x \neq 2
\end{cases}
$$
:::

:::teorema{#semplificazione-frazioni-algebriche titolo="Semplificazione di una frazione algebrica"}
Una frazione algebrica si semplifica dividendo numeratore e denominatore per un loro fattore comune, come si fa con $\dfrac{6}{8} = \dfrac{3}{4}$. Numeratore e denominatore si scompongono in fattori e si eliminano i fattori uguali:
$$
\frac{x^2 - 9}{x^2 + 3x} = \frac{(x + 3)(x - 3)}{x(x + 3)} = \frac{x - 3}{x}.
$$
Le condizioni di esistenza si leggono sul denominatore della frazione di partenza e sono $x \neq 0$ e $x \neq -3$. L'uguaglianza vale per i valori di $x$ che le soddisfano. Per $x = -3$ la frazione di partenza non esiste, anche se la frazione semplificata si può calcolare.
:::

:::attenzione
Si semplificano i *fattori* comuni all'intero numeratore e all'intero denominatore, mentre i singoli addendi non si semplificano. Nella frazione $\dfrac{x + 6}{x + 2}$ la lettera $x$ è un addendo e la frazione è già ridotta. Per $x = 2$ la frazione vale $\dfrac{8}{4} = 2$, mentre eliminando $x$ si otterrebbe $\dfrac{6}{2} = 3$.
:::

:::teorema{#operazioni-frazioni-algebriche titolo="Operazioni con le frazioni algebriche"}
Le regole sono quelle delle frazioni numeriche.

- **Somma e differenza.** Si scrivono le frazioni con lo stesso denominatore, che è il $\mathrm{mcm}$ dei denominatori, e si sommano o si sottraggono i numeratori.
- **Prodotto.** Si moltiplicano tra loro i numeratori e tra loro i denominatori. I fattori comuni a un numeratore e a un denominatore si semplificano.
- **Quoziente.** Si moltiplica la prima frazione per il **reciproco** della seconda, cioè per la frazione che si ottiene scambiando il numeratore con il denominatore. Alle condizioni di esistenza si aggiunge che il numeratore della seconda frazione sia diverso da zero.

$$
\begin{aligned}
\frac{1}{x - 1} + \frac{2}{x + 1} &= \frac{(x + 1) + 2(x - 1)}{(x - 1)(x + 1)} = \frac{3x - 1}{x^2 - 1}\\[6pt]
\frac{x^2 - 1}{x} \cdot \frac{3x}{x + 1} &= \frac{(x + 1)(x - 1) \cdot 3x}{x \cdot (x + 1)} = 3(x - 1)\\[6pt]
\frac{x}{x - 2} \div \frac{x^2}{x^2 - 4} &= \frac{x}{x - 2} \cdot \frac{(x + 2)(x - 2)}{x^2} = \frac{x + 2}{x}
\end{aligned}
$$
Nella somma ogni numeratore è moltiplicato per il fattore che manca al suo denominatore per ottenere il denominatore comune $(x - 1)(x + 1)$. Nel quoziente le condizioni di esistenza sono $x \neq 2$, $x \neq -2$ e $x \neq 0$.
:::

:::esempio{titolo="Costo medio di produzione"}
Se la produzione di $x$ pezzi costa in tutto $4x + 500$ euro, il costo medio di un pezzo è il quoziente tra il costo totale e il numero di pezzi, con $x > 0$:
$$
\frac{4x + 500}{x} = \frac{4x}{x} + \frac{500}{x} = 4 + \frac{500}{x}.
$$
Una frazione con un solo termine al denominatore si divide in una somma di frazioni, una per ciascun termine del numeratore. Per $x = 100$ pezzi il costo medio è $4 + 5 = 9$ euro.
:::

## Metodi rapidi per i quiz

:::esempio{titolo="Verifica di un'identità con un valore numerico"}
Due espressioni uguali per ogni valore delle lettere assumono lo stesso valore anche per un numero scelto a piacere. Quando le risposte sono cinque sviluppi o cinque scomposizioni, la sostituzione di un numero esclude le risposte che danno un valore diverso da quello dell'espressione di partenza. Per $x = 1$ il polinomio $x^2 - x - 12$ vale $-12$. La risposta $(x - 3)(x + 4)$ vale $(-2) \cdot 5 = -10$, quindi è sbagliata, mentre $(x + 3)(x - 4)$ vale $4 \cdot (-3) = -12$.

Due espressioni diverse possono avere lo stesso valore per un numero particolare. Per questo motivo una risposta non esclusa si conferma con un secondo valore oppure con il calcolo.
:::

:::esempio{titolo="Termine di grado più alto e termine noto di un prodotto"}
In un prodotto di polinomi il termine di grado più alto è il prodotto dei termini di grado più alto dei fattori, e il termine noto è il prodotto dei termini noti. Lo sviluppo di $(2x - 3)(x + 5)(x - 1)$ ha come termine di grado più alto $2x \cdot x \cdot x = 2x^3$ e come termine noto $(-3) \cdot 5 \cdot (-1) = 15$. Una risposta con termine noto $-15$ è quindi sbagliata.
:::

:::esempio{titolo="Somma dei coefficienti"}
Il valore $P(1)$ è la somma dei coefficienti del polinomio, perché ogni potenza di $1$ vale $1$. Il polinomio $x^3 + 2x^2 - 7x + 4$ ha somma dei coefficienti $1 + 2 - 7 + 4 = 0$. Quindi $P(1) = 0$ e il polinomio è divisibile per $x - 1$.
:::

:::esempio{titolo="Resto e divisibilità senza eseguire la divisione"}
Quando il divisore è $x - a$ e la domanda chiede solo il resto, il teorema del resto dà la risposta con una sostituzione. Lo stesso calcolo determina il valore di una lettera che compare tra i coefficienti. Il polinomio $x^3 + kx - 6$ è divisibile per $x - 2$ quando il suo valore per $x = 2$ è zero, cioè quando $8 + 2k - 6 = 0$. Questa uguaglianza è verificata per $k = -1$.
:::

:::esempio{titolo="Condizioni di esistenza e semplificazione"}
Le condizioni di esistenza di una frazione algebrica si stabiliscono prima di semplificare. La frazione $\dfrac{x - 2}{x^2 - 2x}$ ha denominatore $x(x - 2)$, quindi esiste per $x \neq 0$ e $x \neq 2$. Dopo la semplificazione diventa $\dfrac{1}{x}$, e in questa scrittura la condizione $x \neq 2$ non è più visibile.
:::
