---
titolo: "Equazioni, disequazioni e sistemi"
sommario: "Equazioni di primo e secondo grado, equazioni riconducibili, sistemi lineari, disequazioni, equazioni e disequazioni fratte, irrazionali e con valore assoluto."
---

## Equazioni di primo grado

:::definizione{#equazione-e-soluzione titolo="Equazione e soluzione"}
Un'**equazione** è un'uguaglianza tra due espressioni che contiene una lettera, detta **incognita** e indicata di solito con $x$, di cui si cercano i valori che rendono vera l'uguaglianza. L'espressione scritta a sinistra del segno $=$ è il **primo membro**, quella scritta a destra è il **secondo membro**. Una **soluzione** è un numero che, sostituito all'incognita, rende uguali i due membri.

Il numero $4$ è soluzione dell'equazione $3x - 5 = 7$, perché $3 \cdot 4 - 5 = 7$. Il numero $2$ non è soluzione, perché $3 \cdot 2 - 5 = 1$, che è diverso da $7$. Risolvere un'equazione significa trovare tutte le sue soluzioni.
:::

:::teorema{#principi-di-equivalenza titolo="Principi di equivalenza"}
Due equazioni sono **equivalenti** quando hanno le stesse soluzioni. Un'equazione si risolve trasformandola in equazioni equivalenti sempre più semplici, con due regole.

- **Primo principio.** Sommando o sottraendo a entrambi i membri uno stesso numero o una stessa espressione si ottiene un'equazione equivalente.
- **Secondo principio.** Moltiplicando o dividendo entrambi i membri per uno stesso numero diverso da zero si ottiene un'equazione equivalente.

Le due regole valgono perché due numeri uguali restano uguali dopo la stessa operazione, e l'operazione inversa riporta all'equazione di partenza. Dal primo principio segue la **regola del trasporto**: un termine passa da un membro all'altro cambiando segno.
$$
\begin{aligned}
5x - 3 &= 2x + 9\\[6pt]
5x - 2x &= 9 + 3\\[6pt]
3x &= 12\\[6pt]
x &= 4
\end{aligned}
$$
Nel secondo passaggio il termine $2x$ è passato al primo membro come $-2x$ e il termine $-3$ è passato al secondo membro come $+3$. Nell'ultimo passaggio i due membri sono stati divisi per $3$.
:::

:::definizione{#equazioni-di-primo-grado titolo="Equazione di primo grado"}
Un'**equazione di primo grado**, o lineare, è un'equazione che con i principi di equivalenza si porta alla forma $ax = b$, dove $a$ e $b$ sono numeri. Si presentano tre casi.

- Se $a \neq 0$ (il simbolo $\neq$ si legge «diverso da»), l'equazione è **determinata** e ha l'unica soluzione $x = \dfrac{b}{a}$.
- Se $a = 0$ e $b \neq 0$, l'equazione è **impossibile**, cioè non ha soluzioni, perché $0 \cdot x$ vale $0$ per ogni $x$.
- Se $a = 0$ e $b = 0$, l'equazione è **indeterminata**, cioè è verificata da ogni numero reale.

L'equazione $2(x + 1) = 2x + 5$ diventa $2x + 2 = 2x + 5$, cioè $0 \cdot x = 3$, quindi è impossibile. L'equazione $3(x - 2) = 3x - 6$ diventa $0 \cdot x = 0$, quindi è indeterminata.
:::

:::esempio{titolo="Equazione con coefficienti frazionari"}
I denominatori numerici si eliminano moltiplicando i due membri per il loro minimo comune multiplo. Nell'equazione $\dfrac{x - 1}{2} - \dfrac{x + 2}{3} = 1$ il minimo comune multiplo dei denominatori è $6$.
$$
\begin{aligned}
3(x - 1) - 2(x + 2) &= 6\\[6pt]
3x - 3 - 2x - 4 &= 6\\[6pt]
x &= 13
\end{aligned}
$$
Il segno meno davanti alla seconda frazione riguarda l'intero numeratore $x + 2$, quindi il prodotto $-2(x + 2)$ vale $-2x - 4$. La sostituzione conferma il risultato, perché $\dfrac{12}{2} - \dfrac{15}{3} = 6 - 5 = 1$.
:::

## Equazioni di secondo grado

:::definizione{#equazioni-di-secondo-grado titolo="Equazione di secondo grado"}
Un'**equazione di secondo grado** è un'equazione che si porta alla forma
$$
ax^2 + bx + c = 0, \qquad a \neq 0.
$$
I numeri $a$, $b$ e $c$ sono i **coefficienti**, e $c$ si chiama anche **termine noto**. L'equazione $3x^2 = 5x + 2$ si scrive $3x^2 - 5x - 2 = 0$, con $a = 3$, $b = -5$ e $c = -2$. Un'equazione di secondo grado ha al più due soluzioni reali.
:::

:::teorema{#equazioni-pure-e-spurie titolo="Equazioni pure e spurie"}
Quando manca uno dei termini, l'equazione si risolve senza formule.

- Se $b = 0$ l'equazione è **pura** e ha la forma $ax^2 + c = 0$. Si isola $x^2$. Se il numero ottenuto è positivo, le soluzioni sono due numeri opposti. Se è negativo non ci sono soluzioni reali, perché un quadrato non è negativo.
- Se $c = 0$ l'equazione è **spuria** e ha la forma $ax^2 + bx = 0$. Raccogliendo $x$ si ottiene $x(ax + b) = 0$. Un prodotto vale zero solo se vale zero uno dei fattori, quindi le soluzioni sono $x = 0$ e $x = -\dfrac{b}{a}$.

L'equazione pura $2x^2 - 50 = 0$ diventa $x^2 = 25$, quindi $x = \pm 5$. La scrittura $x = \pm 5$ si legge «$x$ uguale a più o meno $5$» e indica le due soluzioni $x = 5$ e $x = -5$. L'equazione $x^2 + 9 = 0$ non ha soluzioni reali, perché richiede $x^2 = -9$. Per l'equazione spuria $4x^2 + 6x = 0$ si scrive
$$
\begin{aligned}
4x^2 + 6x &= 0\\[6pt]
2x(2x + 3) &= 0\\[6pt]
x = 0 \;\vee\; x &= -\frac{3}{2}
\end{aligned}
$$
Il simbolo $\vee$ si legge «oppure».
:::

:::attenzione
Dividendo i due membri per $x$ si perde la soluzione $x = 0$. L'equazione $x^2 = 5x$ ha le soluzioni $x = 0$ e $x = 5$, mentre la divisione per $x$ dà solo $x = 5$. Il secondo principio di equivalenza richiede infatti un divisore diverso da zero, e l'incognita può valere zero.
:::

:::teorema{#formula-risolutiva titolo="Discriminante e formula risolutiva"}
Il **discriminante** dell'equazione $ax^2 + bx + c = 0$ è il numero
$$
\Delta = b^2 - 4ac,
$$
dove $\Delta$ è la lettera greca delta maiuscola. Il segno del discriminante stabilisce quante sono le soluzioni reali.

- Se $\Delta > 0$ le soluzioni sono due e distinte, e sono date dalla **formula risolutiva** $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$.
- Se $\Delta = 0$ le due soluzioni coincidono nell'unico valore $x = -\dfrac{b}{2a}$.
- Se $\Delta < 0$ non ci sono soluzioni reali.

Moltiplicando l'equazione per $4a$ e completando il quadrato si ottiene $(2ax + b)^2 = \Delta$. Un quadrato non è negativo, quindi per $\Delta < 0$ nessun numero reale verifica l'uguaglianza. Per $\Delta \geq 0$ si ricava $2ax + b = \pm\sqrt{\Delta}$, da cui la formula.

Per $3x^2 - 5x - 2 = 0$ si calcola
$$
\begin{aligned}
\Delta &= (-5)^2 - 4 \cdot 3 \cdot (-2)\\[6pt]
&= 25 + 24 = 49\\[6pt]
x &= \frac{5 \pm 7}{6}
\end{aligned}
$$
Le soluzioni sono $x = \dfrac{12}{6} = 2$ e $x = \dfrac{-2}{6} = -\dfrac{1}{3}$. L'equazione $4x^2 - 4x + 1 = 0$ ha $\Delta = 16 - 16 = 0$ e l'unica soluzione $x = \dfrac{4}{8} = \dfrac{1}{2}$. L'equazione $x^2 + 2x + 5 = 0$ ha $\Delta = 4 - 20 = -16$, quindi non ha soluzioni reali.
:::

:::teorema{#somma-e-prodotto titolo="Somma e prodotto delle soluzioni"}
Se $\Delta \geq 0$, le soluzioni $x_1$ e $x_2$ dell'equazione $ax^2 + bx + c = 0$ soddisfano le uguaglianze
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}.
$$
Nella somma delle due espressioni date dalla formula risolutiva i termini con $\sqrt{\Delta}$ hanno segni opposti, quindi resta $\dfrac{-2b}{2a} = -\dfrac{b}{a}$.

Con $a = 1$ l'equazione ha la forma $x^2 - sx + p = 0$, dove $s$ è la somma e $p$ è il prodotto delle soluzioni. Per $x^2 - 7x + 10 = 0$ si cercano due numeri con somma $7$ e prodotto $10$. I due numeri sono $2$ e $5$, che sono quindi le soluzioni.

Dalle soluzioni si ricava anche la scomposizione del trinomio, $ax^2 + bx + c = a(x - x_1)(x - x_2)$, usata nel capitolo sui polinomi. Per esempio $3x^2 - 5x - 2 = 3(x - 2)\left(x + \dfrac{1}{3}\right) = (x - 2)(3x + 1)$.
:::

## Equazioni riconducibili al primo e al secondo grado

:::teorema{#annullamento-del-prodotto titolo="Legge di annullamento del prodotto"}
Un prodotto vale zero se e solo se vale zero almeno uno dei fattori. Per due espressioni $A(x)$ e $B(x)$ si ha quindi
$$
\begin{aligned}
&A(x) \cdot B(x) = 0\\[6pt]
&\Leftrightarrow\quad A(x) = 0 \;\vee\; B(x) = 0
\end{aligned}
$$
dove la doppia freccia $\Leftrightarrow$ si legge «se e solo se». Nell'equazione $(x + 4)(2x - 3) = 0$ si annullano i due fattori.
$$
\begin{aligned}
&(x + 4)(2x - 3) = 0\\[6pt]
&\Rightarrow\quad x = -4 \;\vee\; x = \frac{3}{2}
\end{aligned}
$$
La freccia semplice $\Rightarrow$ si legge «implica» e indica che dalla scrittura a sinistra segue quella a destra.

Con questa legge si risolve un'equazione di grado superiore al secondo. Si portano tutti i termini al primo membro, si scompone il polinomio in fattori con i metodi del capitolo sui polinomi e si annulla ciascun fattore.
$$
\begin{aligned}
x^3 - 4x &= 0\\[6pt]
x(x - 2)(x + 2) &= 0\\[6pt]
x = 0 \;\vee\; x &= \pm 2
\end{aligned}
$$
Nell'equazione $x^3 - 3x^2 - x + 3 = 0$ il polinomio si scompone con un raccoglimento parziale.
$$
\begin{aligned}
x^2(x - 3) - (x - 3) &= 0\\[6pt]
(x - 3)\left(x^2 - 1\right) &= 0\\[6pt]
x = 3 \;\vee\; x &= \pm 1
\end{aligned}
$$
:::

:::attenzione
La legge riguarda solo i prodotti uguali a zero. Dall'equazione $x(x - 2) = 8$ non segue $x = 8$, perché per $x = 8$ il prodotto vale $8 \cdot 6 = 48$. L'equazione si scrive $x^2 - 2x - 8 = 0$ e ha le soluzioni $x = 4$ e $x = -2$.
:::

:::definizione{#equazioni-biquadratiche titolo="Equazione biquadratica"}
Un'**equazione biquadratica** ha la forma $ax^4 + bx^2 + c = 0$, con $a \neq 0$, e contiene quindi solo $x^4$, $x^2$ e il termine noto. Poiché $x^4 = \left(x^2\right)^2$, ponendo $t = x^2$ si ottiene l'equazione di secondo grado $at^2 + bt + c = 0$ nell'incognita $t$. Per ogni soluzione $t$ si risolve poi l'equazione pura $x^2 = t$, che ha soluzioni reali solo se $t \geq 0$.

Per $x^4 - 5x^2 + 4 = 0$ si ottiene $t^2 - 5t + 4 = 0$, con soluzioni $t = 1$ e $t = 4$. Da $x^2 = 1$ segue $x = \pm 1$ e da $x^2 = 4$ segue $x = \pm 2$, quindi le soluzioni sono quattro. Per $x^4 - 3x^2 - 4 = 0$ si ottiene $t = 4$ e $t = -1$. Il valore $t = -1$ si scarta, perché $x^2 = -1$ non ha soluzioni reali, e restano le soluzioni $x = \pm 2$.
:::

## Sistemi lineari e problemi

:::definizione{#sistema-lineare titolo="Sistema lineare di due equazioni"}
Un **sistema** è un insieme di equazioni che devono essere verificate insieme dagli stessi valori delle incognite. Le equazioni si scrivono una sotto l'altra, riunite da una parentesi graffa. Il sistema è **lineare** quando ogni equazione è di primo grado. Una **soluzione** di un sistema nelle incognite $x$ e $y$ è una coppia di numeri, scritta $(x; y)$, che verifica tutte le equazioni.
$$
\begin{cases} x + y = 7\\ x - y = 3 \end{cases}
$$
La coppia $(5; 2)$ è soluzione, perché $5 + 2 = 7$ e $5 - 2 = 3$.
:::

:::teorema{#sostituzione-e-riduzione titolo="Metodo di sostituzione e metodo di riduzione"}
Nel **metodo di sostituzione** si ricava un'incognita da un'equazione e si sostituisce l'espressione trovata nell'altra, che diventa un'equazione in una sola incognita.
$$
\begin{cases} y = 2x - 1\\ 3x + 2y = 12 \end{cases}
$$
Sostituendo $y = 2x - 1$ nella seconda equazione si ottiene $3x + 2(2x - 1) = 12$, cioè $7x = 14$ e $x = 2$. Dalla prima equazione si ricava $y = 2 \cdot 2 - 1 = 3$, quindi la soluzione è $(2; 3)$.

Nel **metodo di riduzione** le due equazioni si sommano o si sottraggono membro a membro, dopo averle moltiplicate per numeri scelti in modo che un'incognita si elimini. Sommando quantità uguali a quantità uguali si ottiene ancora un'uguaglianza.
$$
\begin{cases} 2x + 3y = 12\\ 4x - 3y = 6 \end{cases}
$$
Sommando membro a membro, i termini $3y$ e $-3y$ si eliminano e resta $6x = 18$, cioè $x = 3$. Sostituendo $x = 3$ nella prima equazione si ottiene $6 + 3y = 12$, quindi $y = 2$ e la soluzione è $(3; 2)$.
:::

::grafico{f="4-2*x/3;(4*x-6)/3" xmin=-1.5 xmax=7 ymin=-3 ymax=6 legenda=0 punti="3,2,pieno" segmenti="3,0,3,2;0,2,3,2" etichette="4.6,1.5,2x + 3y = 12;2.2,5.3,4x − 3y = 6;2.85,2.5,P" titolo="Le equazioni $2x + 3y = 12$ e $4x - 3y = 6$ rappresentano due rette, che si incontrano nel punto $P = (3; 2)$: le coordinate di $P$ sono la soluzione del sistema"}

:::teorema{#numero-di-soluzioni-di-un-sistema titolo="Sistemi determinati, indeterminati e impossibili"}
Un sistema lineare di due equazioni in due incognite è **determinato** se ha una sola soluzione, **impossibile** se non ne ha, **indeterminato** se ne ha infinite. Per il sistema
$$
\begin{cases} ax + by = c\\ a'x + b'y = c' \end{cases}
$$
con $a'$, $b'$ e $c'$ diversi da zero, i tre casi si riconoscono dai rapporti tra i coefficienti.

| Rapporti tra i coefficienti | Sistema |
|---|---|
| ${\dfrac{a}{a'} \neq \dfrac{b}{b'}}$ | determinato |
| ${\dfrac{a}{a'} = \dfrac{b}{b'} \neq \dfrac{c}{c'}}$ | impossibile |
| ${\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}}$ | indeterminato |

Il sistema formato da $x + y = 7$ e $x - y = 3$ è determinato, perché i rapporti $\dfrac{1}{1}$ e $\dfrac{1}{-1}$ sono diversi. Il sistema formato da $x + 2y = 3$ e $2x + 4y = 10$ è impossibile. Moltiplicando la prima equazione per $2$ si ottiene infatti $2x + 4y = 6$, in contrasto con $2x + 4y = 10$. Il sistema formato da $x + 2y = 3$ e $2x + 4y = 6$ è indeterminato. La seconda equazione è il doppio della prima, quindi le due equazioni hanno le stesse soluzioni, che sono tutte le coppie con $x = 3 - 2y$, come $(3; 0)$ e $(1; 1)$.

Nel piano cartesiano ogni equazione di primo grado in $x$ e $y$ rappresenta una retta, come spiega il capitolo sulla geometria analitica. I tre casi corrispondono a due rette che si incontrano in un punto, a due rette parallele e a due rette coincidenti.
:::

:::esempio{titolo="Problema che si traduce in un sistema"}
Un cinema vende biglietti interi a $8$ euro e biglietti ridotti a $5$ euro. In una serata vende $120$ biglietti e incassa $810$ euro. Si indicano con $x$ il numero dei biglietti interi e con $y$ il numero dei biglietti ridotti. Ogni informazione del testo diventa un'equazione.
$$
\begin{cases} x + y = 120\\ 8x + 5y = 810 \end{cases}
$$
Dalla prima equazione si ricava $y = 120 - x$. Sostituendo nella seconda si ottiene $8x + 5(120 - x) = 810$, cioè $3x = 210$, quindi $x = 70$ e $y = 50$. Il controllo sull'incasso dà $8 \cdot 70 + 5 \cdot 50 = 560 + 250 = 810$ euro. In un problema una soluzione è accettabile solo se ha senso nel contesto, e in questo caso i due numeri sono interi positivi.
:::

## Disequazioni di primo e secondo grado

:::definizione{#disequazioni-e-intervalli titolo="Disequazione e intervalli"}
Una **disequazione** è una disuguaglianza tra due espressioni che contiene un'incognita. I simboli sono $<$ (minore), $>$ (maggiore), $\leq$ (minore o uguale) e $\geq$ (maggiore o uguale). Le soluzioni sono in genere infiniti numeri, che formano uno o più **intervalli** della retta reale.

| Condizione | Intervallo | Numeri che contiene |
|---|---|---|
| $2 < x \leq 5$ | $(2, 5]$ | i numeri tra $2$ e $5$, con $2$ escluso e $5$ compreso |
| $x \geq 0$ | $[0, +\infty)$ | i numeri maggiori o uguali a $0$ |
| $x < 1 \;\vee\; x > 3$ | $(-\infty, 1) \cup (3, +\infty)$ | i numeri minori di $1$ e i numeri maggiori di $3$ |

La parentesi quadra indica che l'estremo appartiene all'intervallo, la parentesi tonda indica che ne è escluso. I simboli $+\infty$ e $-\infty$ si leggono «più infinito» e «meno infinito». Indicano che l'intervallo prosegue senza fine e, poiché non sono numeri, hanno sempre la parentesi tonda. Il simbolo $\cup$ si legge «unito a» e riunisce i numeri dei due intervalli.
:::

:::teorema{#disequazioni-di-primo-grado titolo="Disequazioni di primo grado"}
Per le disequazioni valgono principi di equivalenza analoghi a quelli delle equazioni. La differenza riguarda il verso della disuguaglianza.

- Sommando o sottraendo uno stesso numero ai due membri il verso resta lo stesso.
- Moltiplicando o dividendo i due membri per un numero *positivo* il verso resta lo stesso.
- Moltiplicando o dividendo i due membri per un numero *negativo* il verso **si inverte**.

La terza regola si controlla sui numeri. Vale $2 < 5$, e moltiplicando i due membri per $-1$ si ottiene $-2 > -5$.
$$
\begin{aligned}
3 - 2x &\geq 7\\[6pt]
-2x &\geq 4\\[6pt]
x &\leq -2
\end{aligned}
$$
Nell'ultimo passaggio i due membri sono stati divisi per $-2$, quindi il verso è cambiato. L'insieme delle soluzioni è l'intervallo $(-\infty, -2]$.
:::

:::teorema{#segno-del-trinomio titolo="Disequazioni di secondo grado e segno del trinomio"}
Una disequazione di secondo grado si porta alla forma $ax^2 + bx + c > 0$, oppure alla stessa forma con uno degli altri tre simboli. Il grafico di $y = ax^2 + bx + c$ è una **parabola**, studiata nel capitolo sulla geometria analitica, che per $a > 0$ ha la concavità rivolta verso l'alto. Le soluzioni dell'equazione associata $ax^2 + bx + c = 0$ sono i punti in cui la parabola incontra l'asse $x$. Il trinomio è positivo dove la parabola si trova sopra l'asse $x$ ed è negativo dove si trova sotto. Per $a > 0$ si presentano tre casi.

- Se $\Delta > 0$ e le soluzioni sono $x_1 < x_2$, il trinomio è positivo per $x < x_1 \;\vee\; x > x_2$ ed è negativo per $x_1 < x < x_2$.
- Se $\Delta = 0$ e l'unica soluzione è $x_1$, il trinomio è positivo per ogni $x \neq x_1$ e non è negativo per alcun $x$.
- Se $\Delta < 0$, il trinomio è positivo per ogni $x$ reale.

Con $\Delta > 0$ il trinomio è quindi positivo per i valori **esterni** all'intervallo delle due soluzioni ed è negativo per i valori **interni**. Con i simboli $\geq$ e $\leq$ si aggiungono i valori in cui il trinomio vale zero. Se $a < 0$, si moltiplicano i due membri per $-1$ e si inverte il verso.

Il trinomio $x^2 - x - 6$ si annulla per $x = -2$ e per $x = 3$. La disequazione $x^2 - x - 6 > 0$ ha le soluzioni $x < -2 \;\vee\; x > 3$, mentre $x^2 - x - 6 \leq 0$ ha le soluzioni $-2 \leq x \leq 3$.
:::

::grafico{f="x^2-x-6" xmin=-4.5 xmax=5.5 ymin=-7.5 ymax=7.5 punti="-2,0,pieno;3,0,pieno" etichette="-4.2,2.6,y > 0;3.9,2.6,y > 0;0.7,-3.6,y < 0" titolo="La parabola $y = x^2 - x - 6$ incontra l'asse $x$ nei punti $-2$ e $3$: si trova sopra l'asse per $x < -2$ e per $x > 3$, sotto l'asse per $-2 < x < 3$"}

:::esempio{titolo="Discriminante nullo o negativo e coefficiente negativo"}
- Il trinomio $x^2 - 4x + 4$ è il quadrato $(x - 2)^2$, che vale zero per $x = 2$ ed è positivo per ogni altro $x$. La disequazione $x^2 - 4x + 4 > 0$ è verificata per ogni $x \neq 2$, mentre $x^2 - 4x + 4 \leq 0$ è verificata solo per $x = 2$.
- Il trinomio $x^2 + x + 1$ ha $\Delta = 1 - 4 = -3$ e $a > 0$, quindi è positivo per ogni $x$. La disequazione $x^2 + x + 1 < 0$ non ha soluzioni.
- La disequazione $-x^2 + 4x - 3 > 0$ equivale a $x^2 - 4x + 3 < 0$. Il trinomio $x^2 - 4x + 3$ si annulla per $x = 1$ e per $x = 3$, quindi le soluzioni sono $1 < x < 3$.
:::

:::attenzione
La disequazione $x^2 > 9$ non equivale a $x > 3$. Il numero $-4$ è una soluzione, perché $(-4)^2 = 16 > 9$. Scrivendo $x^2 - 9 > 0$ e prendendo i valori esterni all'intervallo delle soluzioni $-3$ e $3$ si ottiene $x < -3 \;\vee\; x > 3$.
:::

:::definizione{#sistemi-di-disequazioni titolo="Sistema di disequazioni"}
Le soluzioni di un **sistema di disequazioni** sono i numeri che verificano tutte le disequazioni. Si risolve ogni disequazione e si prende la parte comune agli insiemi trovati, detta **intersezione**.
$$
\begin{cases} 2x - 1 > 3\\ x + 4 \geq 3x - 6 \end{cases}
$$
La prima disequazione dà $2x > 4$, cioè $x > 2$. La seconda dà $-2x \geq -10$, cioè $x \leq 5$. I numeri che verificano entrambe le condizioni formano l'intervallo $(2, 5]$.
:::

::grafico{assi=0 uguale=1 poligoni="2,-0.07 5,-0.07 5,0.07 2,0.07" linee="-0.8,0 7.8,0;7.55,0.15 7.8,0 7.55,-0.15;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1;7,-0.1 7,0.1;2,1.5 7.6,1.5;-0.6,0.8 5,0.8" punti="2,1.5,vuoto;5,0.8,pieno;2,0,vuoto;5,0,pieno" etichette="-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;6.93,-0.5,7;-2.2,1.4,x > 2;-2.2,0.7,x ≤ 5" xmin=-2.5 xmax=8.2 ymin=-0.9 ymax=2 titolo="Le soluzioni di $x > 2$ e di $x \leq 5$ sulla retta reale: i numeri comuni ai due insiemi formano l'intervallo $(2, 5]$"}

## Equazioni e disequazioni fratte

:::definizione{#equazioni-fratte titolo="Equazione fratta e condizioni di esistenza"}
Un'equazione è **fratta** quando l'incognita compare in almeno un denominatore. Una frazione con denominatore zero non ha significato, quindi i valori di $x$ che annullano un denominatore sono esclusi. Le disuguaglianze che li escludono si chiamano **condizioni di esistenza** e si abbreviano con C.E.

Scritte le condizioni di esistenza, si moltiplicano i due membri per il denominatore comune, che per i valori ammessi è diverso da zero. Si risolve l'equazione ottenuta e si scartano le soluzioni che non rispettano le condizioni.
Per l'equazione $\dfrac{x + 4}{x - 2} = 3$ la condizione di esistenza è $x \neq 2$.
$$
\begin{aligned}
x + 4 &= 3(x - 2)\\[6pt]
x + 4 &= 3x - 6\\[6pt]
x &= 5
\end{aligned}
$$
Il valore $x = 5$ rispetta la condizione, quindi è la soluzione. Nell'equazione $\dfrac{x^2}{x - 3} = \dfrac{9}{x - 3}$ la condizione è $x \neq 3$. Moltiplicando per $x - 3$ si ottiene $x^2 = 9$, cioè $x = \pm 3$. Il valore $x = 3$ si scarta e resta la sola soluzione $x = -3$.
:::

:::teorema{#disequazioni-fratte titolo="Disequazioni fratte e studio del segno"}
Una disequazione fratta si porta alla forma $\dfrac{N(x)}{D(x)} > 0$, oppure alla stessa forma con uno degli altri simboli, portando tutti i termini al primo membro e riunendoli in una sola frazione. Una frazione è positiva quando numeratore e denominatore hanno lo stesso segno ed è negativa quando hanno segni diversi. Lo **studio del segno** si svolge in tre passaggi.

1. Si trovano i valori di $x$ per cui il numeratore è positivo.
2. Si trovano i valori di $x$ per cui il denominatore è positivo.
3. Si riportano i segni in uno schema e in ogni intervallo si stabilisce il segno della frazione.

Per $\dfrac{x - 1}{x + 2} \geq 0$ il numeratore è positivo per $x > 1$ e il denominatore è positivo per $x > -2$.

::grafico{assi=0 uguale=1 linee="-4,4 3.7,4;3.5,4.12 3.7,4 3.5,3.88;-2,3.92 -2,4.08;1,3.92 1,4.08;-5.7,1.6 3.7,1.6" segmenti="-2,4,-2,0.4;1,4,1,0.4" punti="1,3.1,pieno;-2,2.2,pieno;1,0.9,pieno;-2,0.9,vuoto" etichette="-2.2,4.3,−2;0.93,4.3,1;-5.6,3,x − 1;-5.6,2.1,x + 2;-5.6,0.8,frazione;-3.2,3,−;-0.6,3,−;2.3,3,+;-3.2,2.1,−;-0.6,2.1,+;2.3,2.1,+;-3.2,0.8,+;-0.6,0.8,−;2.3,0.8,+" xmin=-5.8 xmax=4 ymin=0.2 ymax=4.8 titolo="Schema dei segni di $\dfrac{x - 1}{x + 2}$: le prime due righe riportano i segni di numeratore e denominatore, la terza il segno della frazione, che vale zero per $x = 1$ e non esiste per $x = -2$"}

Dallo schema risulta che la frazione è positiva per $x < -2$ e per $x > 1$. La frazione vale zero per $x = 1$, che è quindi una soluzione. Il valore $x = -2$ annulla il denominatore, quindi è escluso. Le soluzioni sono $x < -2 \;\vee\; x \geq 1$.

Lo stesso schema dà il segno di un prodotto di fattori, quindi si usa anche per le disequazioni di grado superiore al secondo scritte in forma scomposta.
:::

:::attenzione
In una disequazione fratta il denominatore non si elimina moltiplicando i due membri, perché il suo segno dipende da $x$ e con esso il verso della disuguaglianza. Moltiplicando $\dfrac{1}{x} < 1$ per $x$ si otterrebbe $x > 1$, mentre anche $x = -1$ è una soluzione, perché $\dfrac{1}{-1} = -1 < 1$. Portando tutti i termini al primo membro si ottiene $\dfrac{1 - x}{x} < 0$ e lo studio del segno dà le soluzioni $x < 0 \;\vee\; x > 1$.
:::

## Equazioni e disequazioni irrazionali

:::definizione{#equazioni-irrazionali titolo="Equazione irrazionale"}
Un'equazione è **irrazionale** quando l'incognita compare sotto il segno di radice. Nella forma $\sqrt{A(x)} = B(x)$ la radice si elimina elevando al quadrato i due membri. L'equazione ottenuta, $A(x) = B(x)^2$, può avere soluzioni in più, perché due numeri opposti hanno lo stesso quadrato. Una radice quadrata è maggiore o uguale a zero, quindi sono accettabili solo le soluzioni per cui $B(x) \geq 0$.
$$
\sqrt{A(x)} = B(x) \;\Leftrightarrow\; \begin{cases} B(x) \geq 0\\ A(x) = B(x)^2 \end{cases}
$$
La condizione $A(x) \geq 0$ è verificata di conseguenza, perché $A(x)$ è uguale a un quadrato. In alternativa al sistema, ogni soluzione trovata si controlla sostituendola nell'equazione di partenza.

Per $\sqrt{2x + 5} = x + 1$ si ottiene $2x + 5 = x^2 + 2x + 1$, cioè $x^2 = 4$ e $x = \pm 2$. Per $x = 2$ i due membri valgono $\sqrt{9} = 3$ e $2 + 1 = 3$, quindi $x = 2$ è soluzione. Per $x = -2$ il primo membro vale $\sqrt{1} = 1$ e il secondo vale $-1$, quindi $x = -2$ si scarta. Un'equazione come $\sqrt{x + 4} = -3$ non ha soluzioni, perché il secondo membro è negativo.
:::

:::teorema{#disequazioni-irrazionali titolo="Disequazioni irrazionali"}
L'elevamento al quadrato conserva l'ordine tra numeri maggiori o uguali a zero, cioè da $0 \leq a < b$ segue $a^2 < b^2$. Tra numeri negativi l'ordine si inverte, come mostrano le disuguaglianze $-3 < -2$ e $9 > 4$. Per questo motivo i due membri di una disequazione irrazionale si elevano al quadrato dopo averne stabilito il segno.
$$
\sqrt{A(x)} < B(x) \;\Leftrightarrow\; \begin{cases} A(x) \geq 0\\ B(x) > 0\\ A(x) < B(x)^2 \end{cases}
$$
$$
\begin{aligned}
\sqrt{A(x)} > B(x) \;\Leftrightarrow\;\; &\begin{cases} B(x) < 0\\ A(x) \geq 0 \end{cases}\\[6pt]
\vee\;\; &\begin{cases} B(x) \geq 0\\ A(x) > B(x)^2 \end{cases}
\end{aligned}
$$
Nella prima equivalenza la radice esiste per $A(x) \geq 0$ e può essere minore di $B(x)$ solo se $B(x)$ è positivo. Nella seconda, quando $B(x)$ è negativo la disequazione è verificata per tutti i valori in cui la radice esiste, perché una radice non è negativa.

Per $\sqrt{x + 3} < 3$ le condizioni sono $x + 3 \geq 0$ e $x + 3 < 9$, quindi le soluzioni sono $-3 \leq x < 6$. Per $\sqrt{x + 2} > x$ il primo sistema dà $-2 \leq x < 0$. Il secondo sistema richiede $x \geq 0$ e $x + 2 > x^2$, cioè $x^2 - x - 2 < 0$, che è verificata per $-1 < x < 2$, quindi dà $0 \leq x < 2$. Riunendo i due insiemi si ottiene $-2 \leq x < 2$.
:::

## Equazioni e disequazioni con un valore assoluto

:::teorema{#equazioni-con-valore-assoluto titolo="Equazioni con un valore assoluto"}
Il valore assoluto $|a|$ di un numero, definito nel capitolo sui numeri, è la distanza del punto $a$ dallo zero sulla retta reale. Vale $a$ se $a \geq 0$ e vale $-a$ se $a < 0$. I numeri che hanno valore assoluto $k > 0$ sono due, $k$ e $-k$. Per un'espressione $A(x)$ e un numero $k$ si presentano quindi tre casi.

- Se $k > 0$, l'equazione $|A(x)| = k$ equivale a $A(x) = k \;\vee\; A(x) = -k$.
- Se $k = 0$, l'equazione equivale a $A(x) = 0$.
- Se $k < 0$, l'equazione non ha soluzioni, perché un valore assoluto non è negativo.

Per $|2x - 1| = 5$ si risolvono $2x - 1 = 5$, che dà $x = 3$, e $2x - 1 = -5$, che dà $x = -2$.

Quando anche il secondo membro contiene l'incognita, si distinguono i due casi della definizione e ogni soluzione si accetta solo se rispetta la condizione del suo caso. Per $|x - 2| = 2x - 1$ si scrive
$$
\begin{cases} x \geq 2\\ x - 2 = 2x - 1 \end{cases} \,\vee\, \begin{cases} x < 2\\ 2 - x = 2x - 1 \end{cases}
$$
Nel primo sistema l'equazione dà $x = -1$, che non rispetta $x \geq 2$ e si scarta. Nel secondo sistema l'equazione dà $3x = 3$, cioè $x = 1$, che rispetta $x < 2$. L'unica soluzione è $x = 1$.
:::

:::teorema{#disequazioni-con-valore-assoluto titolo="Disequazioni con un valore assoluto"}
Si indica con $A$ un'espressione che contiene l'incognita. Per un numero $k > 0$ valgono le equivalenze
$$
\begin{aligned}
|A| < k \;&\Leftrightarrow\; -k < A < k\\[6pt]
|A| > k \;&\Leftrightarrow\; A < -k \;\vee\; A > k
\end{aligned}
$$
Infatti $|A|$ è la distanza di $A$ dallo zero. Questa distanza è minore di $k$ per i numeri compresi tra $-k$ e $k$ ed è maggiore di $k$ per i numeri esterni a questo intervallo.

La disequazione $|x - 1| < 3$ equivale a $-3 < x - 1 < 3$. Sommando $1$ ai tre membri si ottiene $-2 < x < 4$. Le soluzioni sono i punti della retta che distano meno di $3$ dal punto $1$. La disequazione $|x - 1| \geq 3$ ha le soluzioni $x \leq -2 \;\vee\; x \geq 4$.

Se $k$ è negativo la risposta segue dal segno del valore assoluto, che è maggiore o uguale a zero. La disequazione $|x + 4| > -1$ è verificata per ogni $x$ e la disequazione $|x + 4| < -1$ non ha soluzioni.
:::

::grafico{assi=0 uguale=1 poligoni="-2,-0.07 4,-0.07 4,0.07 -2,0.07" linee="-4.5,0 6.6,0;6.35,0.15 6.6,0 6.35,-0.15;-4,-0.1 -4,0.1;-3,-0.1 -3,0.1;-2,-0.1 -2,0.1;-1,-0.1 -1,0.1;0,-0.1 0,0.1;1,-0.1 1,0.1;2,-0.1 2,0.1;3,-0.1 3,0.1;4,-0.1 4,0.1;5,-0.1 5,0.1;6,-0.1 6,0.1" punti="-2,0,vuoto;4,0,vuoto;1,0,pieno" etichette="-4.12,-0.5,−4;-3.12,-0.5,−3;-2.12,-0.5,−2;-1.12,-0.5,−1;-0.07,-0.5,0;0.93,-0.5,1;1.93,-0.5,2;2.93,-0.5,3;3.93,-0.5,4;4.93,-0.5,5;5.93,-0.5,6;-1.4,0.45,distanza 3;1.7,0.45,distanza 3" xmin=-4.9 xmax=6.9 ymin=-0.9 ymax=0.9 titolo="Le soluzioni di $|x - 1| < 3$ sono i punti che distano meno di $3$ dal punto $1$: formano l'intervallo $(-2, 4)$, con gli estremi esclusi"}

## Metodi rapidi per i quiz

:::esempio{titolo="Sostituzione delle risposte"}
Quando le risposte sono numeri, ciascuna si controlla sostituendola nell'equazione. Per l'equazione $\sqrt{x + 12} = x$ e le risposte $x = -3$ e $x = 4$, con $x = 4$ i due membri valgono $\sqrt{16} = 4$ e $4$, quindi $4$ è soluzione. Con $x = -3$ il primo membro vale $\sqrt{9} = 3$ e il secondo vale $-3$, quindi $-3$ non è soluzione. Nelle equazioni fratte e irrazionali con la sostituzione si controllano insieme l'equazione e le condizioni di esistenza.
:::

:::esempio{titolo="Valore di prova in una disequazione"}
Due insiemi di soluzioni diversi si distinguono con un numero che appartiene a uno solo dei due. Per $\dfrac{x - 5}{x + 1} < 0$ le risposte $-1 < x < 5$ e $x < -1 \;\vee\; x > 5$ si distinguono con $x = 0$. Per $x = 0$ la frazione vale $\dfrac{-5}{1} = -5$, che è negativo, quindi $x = 0$ è una soluzione e tra le due risposte è corretta $-1 < x < 5$.
:::

:::esempio{titolo="Estremi inclusi ed esclusi"}
Due risposte che differiscono solo per un estremo si distinguono sostituendo quell'estremo. Nella disequazione $\dfrac{x - 5}{x + 1} \leq 0$ il valore $x = 5$ annulla il numeratore, quindi è una soluzione. Il valore $x = -1$ annulla il denominatore, quindi è escluso. L'insieme delle soluzioni è $(-1, 5]$.
:::

:::esempio{titolo="Somma e prodotto al posto della formula"}
Quando il coefficiente di $x^2$ è $1$, due numeri sono le soluzioni dell'equazione se hanno somma $-b$ e prodotto $c$. Per $x^2 + 3x - 28 = 0$ i numeri $4$ e $-7$ hanno somma $-3$ e prodotto $-28$, quindi sono le soluzioni. La coppia $-4$ e $7$ ha lo stesso prodotto e somma $3$, quindi non lo è.
:::
