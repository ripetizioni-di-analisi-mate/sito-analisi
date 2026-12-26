---
titolo: "Funzioni e grafici"
sommario: "Funzione, dominio, immagine e grafico, lettura di un grafico, funzioni elementari, simmetrie e traslazioni, funzione composta e inversa, risoluzione grafica, costo, ricavo e profitto."
---

## Funzione, dominio e immagine

:::definizione{#funzione titolo="Funzione"}
Il costo di una corsa in taxi dipende dalla distanza percorsa, e a ogni distanza corrisponde un solo costo. Una **funzione** è una legge che associa a ogni numero $x$ di un insieme assegnato *uno e un solo* numero $y$. Il numero $x$ si chiama **variabile indipendente** e il numero $y$ si chiama **variabile dipendente**. La funzione si indica con una lettera, di solito $f$, e si scrive $y = f(x)$, che si legge «$y$ uguale a $f$ di $x$».

Se la corsa costa $3$ euro alla partenza e $2$ euro per ogni chilometro, il costo in euro di una corsa di $x$ chilometri è $f(x) = 2x + 3$. Il **valore** della funzione in un numero si calcola sostituendo quel numero al posto di $x$:
$$
f(4) = 2 \cdot 4 + 3 = 11.
$$
Una corsa di $4$ chilometri costa quindi $11$ euro.
:::

:::definizione{#intervalli titolo="Intervalli"}
Un **intervallo** è l'insieme dei numeri reali compresi tra due estremi, oppure l'insieme dei numeri maggiori o minori di un solo estremo. Una parentesi quadra indica un estremo che appartiene all'intervallo, una parentesi tonda un estremo escluso.

| Scrittura | Numeri $x$ dell'insieme |
|---|---|
| $[2, 5]$ | $2 \leq x \leq 5$ |
| $(2, 5]$ | $2 < x \leq 5$ |
| $[0, +\infty)$ | $x \geq 0$ |
| $(-\infty, 1)$ | $x < 1$ |

I simboli $+\infty$ e $-\infty$ si leggono «più infinito» e «meno infinito» e indicano che da quel lato l'intervallo non ha un estremo. Il simbolo $\cup$ si legge «unito a»: $(-\infty, 1) \cup (3, +\infty)$ è l'insieme dei numeri minori di $1$ oppure maggiori di $3$.
:::

:::definizione{#dominio-e-immagine titolo="Dominio e immagine"}
Il **dominio** di una funzione è l'insieme dei numeri $x$ per i quali il valore $f(x)$ si può calcolare. L'**immagine** è l'insieme dei valori $y$ che la funzione assume al variare di $x$ nel dominio.

Per $f(x) = x^2$ il dominio è l'insieme $\mathbb{R}$ di tutti i numeri reali, perché il quadrato si calcola per ogni numero. Un quadrato è maggiore o uguale a zero e ogni numero $y \geq 0$ è il quadrato di $\sqrt{y}$, quindi l'immagine è $[0, +\infty)$.

Quando il dominio non è indicato, si intende l'insieme di tutti i numeri reali per i quali la formula ha significato. In un problema concreto il dominio può essere più piccolo: per il costo della corsa $f(x) = 2x + 3$ la distanza soddisfa $x \geq 0$, quindi il dominio è $[0, +\infty)$ e l'immagine è $[3, +\infty)$.
:::

:::definizione{#grafico titolo="Grafico di una funzione"}
Nel piano cartesiano un punto è individuato da due coordinate $(x; y)$. La prima, l'**ascissa**, si legge sull'asse orizzontale, detto asse $x$, e la seconda, l'**ordinata**, sull'asse verticale, detto asse $y$. Il **grafico** di una funzione $f$ è l'insieme dei punti $(x; f(x))$, al variare di $x$ nel dominio. Un punto $(a; b)$ appartiene quindi al grafico quando $b = f(a)$.

Per $f(x) = 2x + 3$ il punto $(4; 11)$ appartiene al grafico, perché $f(4) = 11$. Il punto $(1; 6)$ è fuori dal grafico, perché $f(1) = 5$.

Il dominio si legge sull'asse $x$, come insieme delle ascisse dei punti del grafico. L'immagine si legge sull'asse $y$, come insieme delle loro ordinate. A ogni $x$ del dominio corrisponde un solo valore $f(x)$, quindi una retta verticale incontra il grafico di una funzione al più in un punto. Una circonferenza non è il grafico di una funzione, perché contiene coppie di punti con la stessa ascissa, come $(0; 1)$ e $(0; -1)$ sulla circonferenza di centro l'origine e raggio $1$.
:::

## Lettura di un grafico

:::definizione{#zeri-e-segno titolo="Zeri, segno e intersezioni con gli assi"}
Uno **zero** di una funzione $f$ è un numero $x$ del dominio per il quale $f(x) = 0$. Gli zeri sono le ascisse dei punti in cui il grafico incontra l'asse $x$. La funzione è **positiva** per i valori di $x$ in cui il grafico si trova sopra l'asse $x$ ed è **negativa** per quelli in cui si trova sotto.

Il grafico incontra l'asse $y$ nel solo punto $(0; f(0))$, se $0$ appartiene al dominio.

Per $f(x) = 2x - 6$ lo zero si ottiene dall'equazione $2x - 6 = 0$ ed è $x = 3$. Il grafico incontra l'asse $x$ nel punto $(3; 0)$ e l'asse $y$ nel punto $(0; -6)$, perché $f(0) = -6$. La funzione è positiva per $x > 3$ e negativa per $x < 3$.
:::

:::definizione{#crescenza titolo="Funzioni crescenti e decrescenti"}
Una funzione è **crescente** in un intervallo se, per ogni coppia di numeri $x_1 < x_2$ dell'intervallo, risulta $f(x_1) < f(x_2)$. Procedendo verso destra il grafico sale. La funzione è **decrescente** se risulta $f(x_1) > f(x_2)$, e in questo caso il grafico scende.

La funzione $f(x) = x^2$ è decrescente in $(-\infty, 0]$ ed è crescente in $[0, +\infty)$: da $-3 < -1$ segue $9 > 1$, mentre da $1 < 3$ segue $1 < 9$.
:::

:::definizione{#massimi-e-minimi titolo="Massimi e minimi"}
Il **massimo** di una funzione è il più grande dei valori che essa assume, il **minimo** è il più piccolo. Il numero $x$ in cui la funzione assume il massimo si chiama **punto di massimo**. Sul grafico il massimo è l'ordinata del punto più alto e il punto di massimo è la sua ascissa. Un **massimo relativo** è un valore maggiore di tutti quelli assunti nei punti vicini. Il grafico sale prima di quel punto e scende dopo. Le stesse definizioni valgono per il minimo, con il punto più basso del grafico.

La funzione $f(x) = x^2$ ha minimo $0$, assunto nel punto di minimo $x = 0$, e non ha massimo, perché assume valori grandi quanto si vuole. Il massimo è un valore di $y$, il punto di massimo è un valore di $x$.
:::

:::esempio{titolo="Lettura completa di un grafico"}
La funzione $f$ ha per grafico la spezzata che unisce, nell'ordine, i punti $(-4; -1)$, $(-2; 1)$, $(1; -2)$ e $(4; 4)$.

::grafico{linee="-4,-1 -2,1 1,-2 4,4" punti="-4,-1;-2,1;1,-2;4,4;-3,0;-1,0;2,0" segmenti="-2,0,-2,1;0,-2,1,-2;4,0,4,4;0,4,4,4" xmin=-5 xmax=5 ymin=-3 ymax=5 titolo="Grafico di $f$: gli zeri sono $-3$, $-1$ e $2$, il minimo è $-2$ e il massimo è $4$"}

- Le ascisse dei punti del grafico vanno da $-4$ a $4$, quindi il dominio è $[-4, 4]$. Le ordinate vanno da $-2$ a $4$, quindi l'immagine è $[-2, 4]$.
- Il grafico incontra l'asse $x$ nei punti di ascissa $-3$, $-1$ e $2$, che sono gli zeri.
- Il grafico è sopra l'asse $x$ per $-3 < x < -1$ e per $2 < x \leq 4$, dove la funzione è positiva. La funzione è negativa per $-4 \leq x < -3$ e per $-1 < x < 2$.
- La funzione è crescente in $[-4, -2]$ e in $[1, 4]$ ed è decrescente in $[-2, 1]$.
- Il massimo è $4$, assunto in $x = 4$, e il minimo è $-2$, assunto in $x = 1$. In $x = -2$ c'è un massimo relativo, uguale a $1$, che è minore del massimo $4$.
:::

## Funzioni elementari e loro grafici

:::definizione{#funzione-lineare titolo="Funzione lineare"}
Una **funzione lineare** ha la forma $f(x) = mx + q$, con $m$ e $q$ numeri assegnati, e il suo grafico è una retta. Il numero $q$ è il valore $f(0)$, cioè l'ordinata del punto in cui la retta incontra l'asse $y$. Il numero $m$ si chiama **coefficiente angolare** ed è la variazione di $y$ quando $x$ aumenta di $1$. La funzione è crescente se $m > 0$, decrescente se $m < 0$ e costante se $m = 0$.

Dati due punti del grafico, $(x_1; y_1)$ e $(x_2; y_2)$, il coefficiente angolare è il rapporto tra la variazione delle ordinate e la variazione delle ascisse:
$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$
Se una funzione lineare soddisfa $f(2) = 3$ e $f(6) = 5$, allora $m = \dfrac{5 - 3}{6 - 2} = \dfrac{1}{2}$. Dalla condizione $f(2) = 3$ si ottiene $\dfrac{1}{2} \cdot 2 + q = 3$, quindi $q = 2$ e $f(x) = \dfrac{1}{2}x + 2$. Per l'equazione della retta nel piano si rimanda al capitolo sulla geometria analitica.
:::

:::definizione{#funzione-quadratica titolo="Funzione quadratica"}
Una **funzione quadratica** ha la forma $f(x) = ax^2 + bx + c$, con $a \neq 0$, e il suo grafico è una parabola con asse verticale. Se $a > 0$ la parabola ha la concavità verso l'alto e il suo punto più basso è il **vertice**. Se $a < 0$ la concavità è verso il basso e il vertice è il punto più alto. L'ascissa del vertice è
$$
x_V = -\frac{b}{2a}
$$
e l'ordinata è il valore $f(x_V)$. Gli zeri sono le soluzioni dell'equazione $ax^2 + bx + c = 0$. La parabola è simmetrica rispetto alla retta verticale che passa per il vertice. Quando gli zeri sono due, $x_V$ è quindi la media dei due zeri.

Per $f(x) = x^2 - 4x + 3$ si ottiene $x_V = \dfrac{4}{2} = 2$ e $f(2) = 4 - 8 + 3 = -1$, perciò il vertice è $(2; -1)$. Poiché $a = 1 > 0$, il minimo della funzione è $-1$ e l'immagine è $[-1, +\infty)$. Gli zeri sono $1$ e $3$, la cui media è $2$.

::grafico{f="x^2-4*x+3" punti="2,-1;1,0;3,0;0,3" etichette="2.15,-1.6,V" xmin=-1.5 xmax=5.5 ymin=-2 ymax=6 titolo="Parabola $y = x^2 - 4x + 3$: vertice $V(2; -1)$, zeri $1$ e $3$, intersezione con l'asse $y$ nel punto $(0; 3)$"}
:::

:::definizione{#funzione-valore-assoluto titolo="Funzione valore assoluto"}
La funzione **valore assoluto** associa a ogni numero la sua distanza dallo zero:
$$
|x| = \begin{cases} x & \text{se } x \geq 0\\ -x & \text{se } x < 0 \end{cases}
$$
Il grafico è formato da due semirette che partono dall'origine: la parte della retta $y = x$ con $x \geq 0$ e la parte della retta $y = -x$ con $x < 0$. Il dominio è $\mathbb{R}$, l'immagine è $[0, +\infty)$ e il minimo è $0$, assunto in $x = 0$. La funzione $f(x) = |x - 3|$ assume il minimo $0$ in $x = 3$, cioè nel punto in cui l'espressione $x - 3$ si annulla.
:::

:::definizione{#funzioni-potenza-e-radice titolo="Funzioni potenza e radice"}
Una **funzione potenza** ha la forma $f(x) = x^n$, con $n$ naturale maggiore o uguale a $2$. Il dominio è $\mathbb{R}$ e la forma del grafico dipende dalla parità dell'esponente.

- Se $n$ è pari, i valori sono maggiori o uguali a zero e l'immagine è $[0, +\infty)$. La funzione è decrescente per $x \leq 0$ ed è crescente per $x \geq 0$, come $y = x^2$.
- Se $n$ è dispari, la funzione è crescente in tutto $\mathbb{R}$, è negativa per $x < 0$ e ha immagine $\mathbb{R}$, come $y = x^3$.

La funzione **radice quadrata** $f(x) = \sqrt{x}$ ha dominio $[0, +\infty)$ e immagine $[0, +\infty)$, ed è crescente. Il suo grafico passa per i punti $(0; 0)$, $(1; 1)$, $(4; 2)$ e $(9; 3)$. Quando $x$ passa da $4$ a $9$ il valore aumenta di una sola unità.

::grafico{f="x^2;x^3" punti="1,1;-1,1;-1,-1" xmin=-2.5 xmax=2.5 ymin=-4 ymax=5 titolo="I grafici di $y = x^2$ e di $y = x^3$ passano entrambi per l'origine e per il punto $(1; 1)$; in $x = -1$ valgono $1$ e $-1$"}
:::

:::definizione{#proporzionalita-inversa titolo="Proporzionalità inversa"}
Due grandezze positive sono inversamente proporzionali quando il loro prodotto è una costante $k$. La funzione corrispondente è
$$
f(x) = \frac{k}{x}, \qquad k \neq 0.
$$
Il dominio è l'insieme dei numeri diversi da zero, cioè $(-\infty, 0) \cup (0, +\infty)$. Il grafico è un'**iperbole** formata da due rami. Il grafico non incontra gli assi, perché $x$ è diverso da zero e una frazione con numeratore $k \neq 0$ è diversa da zero. Una retta a cui il grafico si avvicina sempre di più senza toccarla si chiama **asintoto**. Per questa funzione gli asintoti sono i due assi. Se $k > 0$ la funzione è decrescente in ciascuno dei due intervalli del dominio.

Con una somma di $600$ euro, il numero di pezzi acquistabili al prezzo unitario di $x$ euro è $f(x) = \dfrac{600}{x}$. Al prezzo di $20$ euro si acquistano $30$ pezzi, al prezzo di $40$ euro se ne acquistano $15$. Quando il prezzo raddoppia, la quantità si dimezza.

::grafico{f="4/x" punti="1,4;2,2;4,1;-1,-4;-2,-2;-4,-1" xmin=-5 xmax=5 ymin=-5 ymax=5 titolo="Iperbole $y = \dfrac{4}{x}$: in ogni punto del grafico il prodotto delle coordinate è $4$"}
:::

:::definizione{#esponenziale-e-logaritmo titolo="Funzione esponenziale e funzione logaritmica"}
Sia $a$ un numero positivo e diverso da $1$. La **funzione esponenziale** di base $a$ è $f(x) = a^x$. Il **logaritmo** in base $a$ di un numero positivo $x$, indicato con $\log_a x$, è l'esponente da dare ad $a$ per ottenere $x$: $\log_2 8 = 3$, perché $2^3 = 8$. La **funzione logaritmica** è $g(x) = \log_a x$.

| | $y = a^x$ | $y = \log_a x$ |
|---|---|---|
| Dominio | $\mathbb{R}$ | $(0, +\infty)$ |
| Immagine | $(0, +\infty)$ | $\mathbb{R}$ |
| Punto per cui passa il grafico | $(0; 1)$, perché $a^0 = 1$ | $(1; 0)$, perché $\log_a 1 = 0$ |
| Se $a > 1$ | crescente | crescente |
| Se $0 < a < 1$ | decrescente | decrescente |

La funzione esponenziale è sempre positiva, quindi non ha zeri. La funzione logaritmica ha il solo zero $x = 1$. Proprietà, equazioni e disequazioni sono trattate nel capitolo su esponenziali e logaritmi.

::grafico{f="2^x;x;log(x)/log(2)" legenda="y = 2^x;y = x;y = \log_2 x" punti="0,1;1,0;1,2;2,1" uguale=1 xmin=-4 xmax=6 ymin=-2.5 ymax=4.5 titolo="I grafici di $y = 2^x$ e di $y = \log_2 x$ sono simmetrici rispetto alla retta $y = x$"}
:::

## Dominio di una funzione

:::teorema{#condizioni-di-esistenza titolo="Condizioni di esistenza"}
Tre operazioni non si possono eseguire per tutti i numeri reali. Ciascuna di esse impone una condizione, detta **condizione di esistenza**, sull'espressione $A(x)$ a cui è applicata.

| Nella formula compare | Condizione | Motivo |
|---|---|---|
| una frazione con denominatore $A(x)$ | $A(x) \neq 0$ | la divisione per zero non è definita |
| una radice di indice pari $\sqrt{A(x)}$ | $A(x) \geq 0$ | nessun numero reale ha quadrato negativo |
| un logaritmo $\log_a A(x)$ | $A(x) > 0$ | una potenza con base positiva è sempre positiva |

Somme, prodotti, potenze con esponente naturale, radici di indice dispari ed esponenziali si calcolano per ogni numero reale. Il dominio è l'insieme dei numeri che soddisfano tutte le condizioni di esistenza.

- Per $f(x) = \dfrac{x + 1}{x^2 - 9}$ la condizione è $x^2 - 9 \neq 0$, cioè $x \neq -3$ e $x \neq 3$. Il dominio è $(-\infty, -3) \cup (-3, 3) \cup (3, +\infty)$. Il numeratore non impone condizioni, e infatti il numero $-1$ appartiene al dominio, con $f(-1) = 0$.
- Per $g(x) = \sqrt{6 - 2x}$ la condizione è $6 - 2x \geq 0$, cioè $x \leq 3$. Il dominio è $(-\infty, 3]$.
- Per $h(x) = \log_2 (x - 5)$ la condizione è $x - 5 > 0$. Il dominio è $(5, +\infty)$.
:::

:::esempio{titolo="Più condizioni nella stessa formula"}
Quando la formula contiene più operazioni con una condizione di esistenza, le condizioni valgono insieme e si scrivono in un sistema. Per $f(x) = \dfrac{\sqrt{x + 2}}{x - 1}$ il radicando è maggiore o uguale a zero e il denominatore è diverso da zero:
$$
\begin{cases} x + 2 \geq 0\\ x - 1 \neq 0 \end{cases} \quad\Longrightarrow\quad \begin{cases} x \geq -2\\ x \neq 1 \end{cases}
$$
La freccia $\Longrightarrow$ si legge «implica». Il dominio è $[-2, 1) \cup (1, +\infty)$.

Quando la radice si trova al denominatore, il radicando è maggiore o uguale a zero e nello stesso tempo diverso da zero, quindi è positivo. Per $g(x) = \dfrac{1}{\sqrt{4 - x}}$ la condizione è $4 - x > 0$ e il dominio è $(-\infty, 4)$.
:::

:::attenzione
Le condizioni di esistenza si scrivono sulla formula assegnata, prima di qualsiasi semplificazione. Per $x \neq 2$ la funzione $f(x) = \dfrac{x^2 - 4}{x - 2}$ coincide con $x + 2$, perché $x^2 - 4 = (x - 2)(x + 2)$. Il numero $2$ resta però escluso dal dominio, perché annulla il denominatore della formula assegnata.
:::

## Simmetrie e trasformazioni dei grafici

:::definizione{#funzioni-pari-e-dispari titolo="Funzioni pari e dispari"}
Sia $f$ una funzione il cui dominio contiene, con ogni numero $x$, anche l'opposto $-x$.

- La funzione è **pari** se $f(-x) = f(x)$ per ogni $x$ del dominio. Il suo grafico è simmetrico rispetto all'asse $y$.
- La funzione è **dispari** se $f(-x) = -f(x)$ per ogni $x$ del dominio. Il suo grafico è simmetrico rispetto all'origine.

Per riconoscere la simmetria si calcola $f(-x)$ e si confronta il risultato con $f(x)$ e con $-f(x)$.

- Per $f(x) = x^4 - 3x^2$ si ottiene $f(-x) = (-x)^4 - 3(-x)^2 = x^4 - 3x^2$, quindi $f$ è pari.
- Per $g(x) = x^3 - 5x$ si ottiene $g(-x) = -x^3 + 5x = -g(x)$, quindi $g$ è dispari.
- Per $h(x) = x^2 + x$ si ottiene $h(1) = 2$ e $h(-1) = 0$. Il valore $h(-1)$ è diverso sia da $h(1)$ sia da $-h(1)$, quindi $h$ non è né pari né dispari.

Un polinomio con soli esponenti pari, compreso l'eventuale termine noto, è una funzione pari. Un polinomio con soli esponenti dispari è una funzione dispari.
:::

:::teorema{#traslazioni titolo="Traslazioni del grafico"}
Sia $k$ un numero positivo. Il grafico di ciascuna delle funzioni della tabella si ottiene spostando il grafico di $y = f(x)$, senza cambiarne la forma.

| Funzione | Spostamento del grafico di $f$ |
|---|---|
| $y = f(x) + k$ | $k$ unità verso l'alto |
| $y = f(x) - k$ | $k$ unità verso il basso |
| $y = f(x - k)$ | $k$ unità verso destra |
| $y = f(x + k)$ | $k$ unità verso sinistra |

Nelle prime due righe a ogni ordinata si aggiunge o si toglie $k$. Nella terza riga la funzione $f(x - k)$ assume in $x$ il valore che $f$ assume in $x - k$, quindi ogni punto del grafico di $f$ si ritrova $k$ unità più a destra.

Il grafico di $y = |x - 2| + 1$ è il grafico di $y = |x|$ spostato di $2$ unità verso destra e di $1$ unità verso l'alto. Il punto $(0; 0)$, in cui $|x|$ assume il minimo, va nel punto $(2; 1)$, quindi il minimo di $|x - 2| + 1$ è $1$ ed è assunto in $x = 2$.

::grafico{f="abs(x-2)+1;abs(x)" legenda="y = |x - 2| + 1;y = |x|" punti="0,0;2,1" vettori="0,0,2,1" xmin=-4 xmax=6 ymin=-1 ymax=6 titolo="Il grafico di $y = |x|$, tratteggiato, e il grafico traslato $y = |x - 2| + 1$"}
:::

:::teorema{#simmetrie-del-grafico titolo="Simmetrie rispetto agli assi e valore assoluto"}
- Il grafico di $y = -f(x)$ è il simmetrico del grafico di $f$ rispetto all'asse $x$, perché ogni ordinata cambia segno. Il grafico di $y = -x^2$ è una parabola con la concavità verso il basso.
- Il grafico di $y = f(-x)$ è il simmetrico del grafico di $f$ rispetto all'asse $y$. Il grafico di $y = 2^{-x}$, che coincide con $y = \left(\dfrac{1}{2}\right)^x$, è il simmetrico del grafico di $y = 2^x$.
- Il grafico di $y = |f(x)|$ coincide con quello di $f$ dove $f(x) \geq 0$. Le parti che si trovano sotto l'asse $x$ sono sostituite dalle loro simmetriche rispetto all'asse $x$. La funzione $x^2 - 4$ vale $-4$ in $x = 0$, quindi $|x^2 - 4|$ vale $4$ in $x = 0$.
:::

## Funzione composta e funzione inversa

:::definizione{#funzione-composta titolo="Funzione composta"}
La **funzione composta** di $f$ e $g$ si ottiene applicando le due funzioni una dopo l'altra. Si indica con $g \circ f$, che si legge «$g$ composto $f$», ed è definita da
$$
(g \circ f)(x) = g(f(x)).
$$
Si calcola prima $f(x)$ e al risultato si applica $g$. Per $f(x) = x + 3$ e $g(x) = x^2$ si ottiene
$$
g(f(x)) = (x + 3)^2, \qquad f(g(x)) = x^2 + 3.
$$
In $x = 1$ la prima vale $16$ e la seconda vale $4$, quindi il risultato dipende dall'ordine in cui le funzioni sono applicate.

Uno sconto del $20\%$ su un prezzo di $x$ euro è descritto da $s(x) = 0{,}8x$ e un buono di $10$ euro da $b(x) = x - 10$. Su un prezzo di $100$ euro, applicando prima lo sconto e poi il buono si paga $b(s(100)) = 80 - 10 = 70$ euro. Applicando prima il buono e poi lo sconto si paga $s(b(100)) = 0{,}8 \cdot 90 = 72$ euro.
:::

:::definizione{#funzione-inversa titolo="Funzione inversa"}
Una funzione $f$ è **invertibile** quando a numeri diversi del dominio associa valori diversi. In questo caso ogni $y$ dell'immagine proviene da un solo $x$, e la **funzione inversa**, indicata con $f^{-1}$, associa a $y$ quel numero $x$. Per ogni $x$ del dominio vale quindi $f^{-1}(f(x)) = x$.

L'espressione dell'inversa si ottiene scrivendo $y = f(x)$, ricavando $x$ in funzione di $y$ e scambiando infine i nomi delle due variabili. Per $f(x) = 2x - 6$:
$$
\begin{aligned}
y &= 2x - 6\\[6pt]
x &= \frac{y + 6}{2}\\[6pt]
f^{-1}(x) &= \frac{x + 6}{2}
\end{aligned}
$$
Il controllo con un numero conferma il risultato: $f(5) = 4$ e $f^{-1}(4) = \dfrac{4 + 6}{2} = 5$.

Se il punto $(a; b)$ appartiene al grafico di $f$, il punto $(b; a)$ appartiene al grafico di $f^{-1}$. Per questo motivo i due grafici sono simmetrici rispetto alla retta $y = x$. La funzione esponenziale $a^x$ e la funzione logaritmica $\log_a x$ sono l'una l'inversa dell'altra.

La funzione $f(x) = x^2$ con dominio $\mathbb{R}$ non è invertibile, perché $f(3) = f(-3) = 9$. Con il dominio ristretto a $[0, +\infty)$ la funzione è invertibile e la sua inversa è $\sqrt{x}$.

::grafico{f="sqrt(x);x" curve="t,t^2,0,2.1" legenda="y = \sqrt{x};y = x;y = x^2" punti="2,4;4,2;1,1" uguale=1 xmin=-0.5 xmax=6.5 ymin=-0.5 ymax=4.5 titolo="Per $x \geq 0$ i grafici di $y = x^2$ e di $y = \sqrt{x}$ sono simmetrici rispetto alla retta $y = x$: al punto $(2; 4)$ corrisponde il punto $(4; 2)$"}
:::

:::attenzione
Il simbolo $f^{-1}$ indica la funzione inversa e ha un significato diverso dal reciproco $\dfrac{1}{f(x)}$. Per $f(x) = 2x - 6$ risulta $f^{-1}(4) = 5$, mentre $\dfrac{1}{f(4)} = \dfrac{1}{2}$.
:::

## Risoluzione grafica di equazioni e disequazioni

:::teorema{#risoluzione-grafica titolo="Equazioni e disequazioni lette sui grafici"}
Si rappresentano nello stesso piano i grafici di due funzioni $f$ e $g$.

- Le soluzioni dell'equazione $f(x) = g(x)$ sono le ascisse dei punti in cui i due grafici si incontrano.
- Le soluzioni della disequazione $f(x) > g(x)$ sono i valori di $x$ per i quali il grafico di $f$ si trova sopra il grafico di $g$.
- Le soluzioni della disequazione $f(x) < g(x)$ sono i valori di $x$ per i quali il grafico di $f$ si trova sotto il grafico di $g$.

In un punto comune ai due grafici le due funzioni assumono lo stesso valore, quindi nella sua ascissa $f(x) = g(x)$.

La parabola $y = x^2$ e la retta $y = x + 2$ si incontrano nei punti $(-1; 1)$ e $(2; 4)$, perciò l'equazione $x^2 = x + 2$ ha le soluzioni $x = -1$ e $x = 2$. Tra i due punti la parabola si trova sotto la retta, quindi la disequazione $x^2 < x + 2$ ha come soluzioni l'intervallo $(-1, 2)$. La disequazione $x^2 > x + 2$ ha come soluzioni $(-\infty, -1) \cup (2, +\infty)$.

::grafico{f="x^2;x+2" punti="-1,1;2,4" segmenti="-1,0,-1,1;2,0,2,4" xmin=-3.5 xmax=3.5 ymin=-1 ymax=7 titolo="La parabola $y = x^2$ e la retta $y = x + 2$ si incontrano nei punti di ascissa $-1$ e $2$"}

Le soluzioni di $f(x) = k$, con $k$ costante, sono le ascisse dei punti in cui il grafico di $f$ incontra la retta orizzontale $y = k$.
:::

:::esempio{titolo="Numero di soluzioni di un'equazione"}
I grafici permettono di contare le soluzioni di un'equazione anche quando mancano formule per risolverla.

Nell'equazione $2^x = 3 - x$ la funzione $2^x$ è crescente e la funzione $3 - x$ è decrescente, quindi i due grafici si incontrano al più in un punto. Per $x = 1$ i due membri valgono entrambi $2$, perciò $x = 1$ è l'unica soluzione.

Per l'equazione $x^2 - 4x + 3 = k$ si contano i punti in cui la retta $y = k$ incontra la parabola di vertice $(2; -1)$ con la concavità verso l'alto. Le soluzioni sono due se $k > -1$, una se $k = -1$ e nessuna se $k < -1$.
:::

## Funzioni in economia

:::definizione{#costo-ricavo-profitto titolo="Costo, ricavo e profitto"}
Un'impresa produce e vende $q$ unità di un bene, con $q \geq 0$.

- Il **costo totale** $C(q)$ è la somma dei **costi fissi**, che non dipendono dalla quantità prodotta, come un affitto, e dei **costi variabili**. Se ogni unità ha lo stesso costo di produzione $c$, allora $C(q) = F + c \cdot q$, dove $F$ indica i costi fissi.
- Il **ricavo** $R(q)$ è la somma incassata dalla vendita. Se ogni unità è venduta al prezzo $p$, allora $R(q) = p \cdot q$.
- Il **profitto** $P(q)$, detto anche utile, è la differenza $P(q) = R(q) - C(q)$. Un profitto negativo è una perdita.

Con costi fissi di $2\,000$ euro, un costo di $6$ euro per unità e un prezzo di $10$ euro per unità si ottiene
$$
\begin{aligned}
C(q) &= 2\,000 + 6q\\[6pt]
R(q) &= 10q\\[6pt]
P(q) &= 10q - (2\,000 + 6q) = 4q - 2\,000
\end{aligned}
$$
Per $q = 300$ il profitto è $4 \cdot 300 - 2\,000 = -800$ euro, cioè una perdita di $800$ euro. Per $q = 800$ il profitto è $1\,200$ euro.
:::

:::definizione{#punto-di-pareggio titolo="Punto di pareggio"}
Il **punto di pareggio** è la quantità per la quale il ricavo è uguale al costo totale, cioè il profitto è zero. Si ottiene dall'equazione $R(q) = C(q)$. Per $C(q) = 2\,000 + 6q$ e $R(q) = 10q$:
$$
\begin{aligned}
10q &= 2\,000 + 6q\\[6pt]
4q &= 2\,000\\[6pt]
q &= 500
\end{aligned}
$$
Nel piano il punto di pareggio è l'ascissa del punto in cui si incontrano i grafici del ricavo e del costo. Per $q < 500$ il grafico del costo si trova sopra quello del ricavo e l'impresa è in perdita. Per $q > 500$ il ricavo supera il costo e l'impresa è in utile.

Ogni unità venduta lascia la differenza $p - c$ tra prezzo e costo unitario, con $p > c$. Il pareggio si raggiunge quando la somma di queste differenze è uguale ai costi fissi, quindi
$$
q = \frac{F}{p - c} = \frac{2\,000}{10 - 6} = 500.
$$

::grafico{f="2000+6*x;10*x" legenda="C(q) = 2\,000 + 6q;R(q) = 10q" punti="500,5000" segmenti="500,0,500,5000;0,5000,500,5000" nomi="q (unità),euro" xmin=0 xmax=1000 ymin=0 ymax=10000 titolo="Costo totale e ricavo, in euro: i due grafici si incontrano per $q = 500$, dove costo e ricavo valgono $5\,000$ euro"}
:::

:::esempio{titolo="Profitto massimo con una funzione quadratica"}
Quando il prezzo di vendita diminuisce al crescere della quantità offerta, il ricavo è una funzione quadratica. Se $q$ unità si vendono al prezzo unitario di $60 - q$ euro, il ricavo è $R(q) = q(60 - q) = 60q - q^2$. Con il costo totale $C(q) = 20q + 300$ il profitto è
$$
P(q) = 60q - q^2 - (20q + 300) = -q^2 + 40q - 300.
$$
Il grafico di $P$ è una parabola con la concavità verso il basso, quindi il profitto massimo si trova nel vertice. L'ascissa del vertice è $q_V = -\dfrac{40}{2 \cdot (-1)} = 20$ e il profitto massimo è $P(20) = -400 + 800 - 300 = 100$ euro. Gli zeri di $P$, cioè $q = 10$ e $q = 30$, sono i punti di pareggio, e il profitto è positivo per $10 < q < 30$.
:::

## Metodi rapidi per i quiz

:::esempio{titolo="Valori di prova nei quesiti sul dominio"}
Un numero appartiene al dominio quando, sostituito nella formula, permette di eseguire tutti i calcoli. Ogni risposta si controlla quindi con pochi numeri scelti agli estremi degli intervalli proposti. Per $f(x) = \dfrac{\sqrt{x - 1}}{x - 3}$ il numero $3$ annulla il denominatore, quindi sono sbagliate le risposte che contengono $3$. Il numero $1$ dà $f(1) = \dfrac{0}{-2} = 0$, quindi sono sbagliate le risposte che escludono $1$. Il dominio è $[1, 3) \cup (3, +\infty)$.
:::

:::esempio{titolo="Punti noti delle funzioni elementari"}
Un grafico si riconosce dai punti per cui passa e dal dominio.

| Funzione | Punti del grafico | Dominio |
|---|---|---|
| $y = a^x$ | $(0; 1)$ e $(1; a)$ | $\mathbb{R}$ |
| $y = \log_a x$ | $(1; 0)$ e $(a; 1)$ | $(0, +\infty)$ |
| $y = \sqrt{x}$ | $(0; 0)$, $(1; 1)$ e $(4; 2)$ | $[0, +\infty)$ |
| $y = \dfrac{k}{x}$ | $(1; k)$ e $(k; 1)$ | $x \neq 0$ |

Il grafico di $y = \log_3 x$ passa quindi per $(1; 0)$ e per $(3; 1)$, e non ha punti con $x \leq 0$.
:::

:::esempio{titolo="Vertice come media degli zeri"}
Quando una funzione quadratica è scritta come prodotto, gli zeri si leggono dai fattori e l'ascissa del vertice è la loro media. Per $f(x) = (x - 1)(x - 7)$ gli zeri sono $1$ e $7$, quindi $x_V = \dfrac{1 + 7}{2} = 4$ e $f(4) = 3 \cdot (-3) = -9$. Il minimo della funzione è $-9$.
:::
