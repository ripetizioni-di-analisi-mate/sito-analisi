---
titolo: "Geometria analitica"
sommario: "Coordinate cartesiane, distanza e punto medio, retta, parabola, circonferenza, ellisse e iperbole con le loro equazioni."
---

## Piano cartesiano, distanza e punto medio

:::definizione{#coordinate-cartesiane titolo="Coordinate cartesiane"}
Il **piano cartesiano** è un piano su cui sono fissate due rette orientate e perpendicolari, dette assi cartesiani. L'asse orizzontale si indica con $x$ ed è l'asse delle **ascisse**, l'asse verticale si indica con $y$ ed è l'asse delle **ordinate**. Il punto in cui gli assi si incontrano è l'**origine** e si indica con $O$.

Ogni punto $P$ del piano è individuato da una coppia ordinata di numeri reali, le sue coordinate, che si scrive $P(x; y)$. L'ascissa $x$ indica lo spostamento orizzontale a partire dall'origine, verso destra se è positiva e verso sinistra se è negativa. L'ordinata $y$ indica lo spostamento verticale, verso l'alto se è positiva e verso il basso se è negativa. Il punto $A(3; 2)$ si raggiunge dall'origine con $3$ unità verso destra e $2$ unità verso l'alto.

Gli assi dividono il piano in quattro **quadranti**, numerati in senso antiorario a partire da quello in alto a destra. I segni delle coordinate indicano il quadrante: il punto $B(-2; 3)$ ha ascissa negativa e ordinata positiva, quindi si trova nel secondo quadrante. I punti dell'asse $x$ hanno ordinata $0$ e i punti dell'asse $y$ hanno ascissa $0$.
:::

::grafico{uguale=1 xmin=-5 xmax=5 ymin=-5 ymax=5 punti="3,2,pieno,A;-2,3,pieno,B;-3,-2,pieno,C;2,-3,pieno,D" segmenti="3,0,3,2;0,2,3,2" etichette="1.5,4.2,I quadrante;-4.7,4.2,II quadrante;-4.7,-4.4,III quadrante;1.5,-4.4,IV quadrante" titolo="I punti $A(3; 2)$, $B(-2; 3)$, $C(-3; -2)$ e $D(2; -3)$ si trovano nei quattro quadranti; i tratti tratteggiati indicano l'ascissa e l'ordinata di $A$"}

:::teorema{#distanza-tra-due-punti titolo="Distanza tra due punti"}
Per andare dal punto $A(1; 2)$ al punto $B(5; 5)$ ci si sposta di $5 - 1 = 4$ unità in orizzontale e di $5 - 2 = 3$ unità in verticale. I due spostamenti sono i cateti di un triangolo rettangolo che ha il segmento $AB$ come ipotenusa. Per il teorema di Pitagora il quadrato dell'ipotenusa è la somma dei quadrati dei cateti, quindi la lunghezza di $AB$ è
$$
\sqrt{4^2 + 3^2} = \sqrt{25} = 5.
$$
Lo stesso ragionamento vale per due punti qualsiasi $A(x_1; y_1)$ e $B(x_2; y_2)$. La loro **distanza**, indicata con $AB$, è
$$
AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.
$$
Le due differenze sono elevate al quadrato, quindi l'ordine in cui si sottraggono le coordinate non cambia il risultato. Se i due punti hanno la stessa ordinata la distanza è $|x_2 - x_1|$: tra $(-2; 4)$ e $(6; 4)$ la distanza è $8$.
:::

::grafico{uguale=1 xmin=-1 xmax=7 ymin=-1 ymax=6 linee="1,2 5,5" segmenti="1,2,5,2;5,2,5,5" punti="1,2;5,5" etichette="0.45,2.1,A;5.2,5.15,B;2.9,1.5,4;5.2,3.4,3;2.5,3.9,5" titolo="Il segmento $AB$ è l'ipotenusa di un triangolo rettangolo con i cateti lunghi $4$ e $3$, quindi $AB = \sqrt{4^2 + 3^2} = 5$"}

:::teorema{#punto-medio titolo="Punto medio di un segmento"}
Il **punto medio** di un segmento è il punto del segmento che ha la stessa distanza dai due estremi. Le sue coordinate sono le medie delle coordinate degli estremi $A(x_1; y_1)$ e $B(x_2; y_2)$:
$$
M\left(\frac{x_1 + x_2}{2};\ \frac{y_1 + y_2}{2}\right).
$$
Per $A(1; 2)$ e $B(5; 5)$ si ottiene $M\left(3; \dfrac{7}{2}\right)$, perché $\dfrac{1 + 5}{2} = 3$ e $\dfrac{2 + 5}{2} = \dfrac{7}{2}$.

La stessa formula dà un estremo quando sono noti l'altro estremo e il punto medio. Se $A(2; -1)$ e il punto medio è $M(4; 3)$, l'ascissa $x_2$ di $B$ soddisfa $\dfrac{2 + x_2}{2} = 4$, quindi $x_2 = 6$. L'ordinata $y_2$ soddisfa $\dfrac{-1 + y_2}{2} = 3$, quindi $y_2 = 7$. L'altro estremo è $B(6; 7)$.
:::

## Equazione della retta

:::definizione{#equazione-esplicita titolo="Equazione esplicita della retta"}
Un taxi applica una quota fissa di $3$ euro e una tariffa di $2$ euro per ogni chilometro. Indicando con $x$ i chilometri percorsi e con $y$ il costo in euro, vale l'uguaglianza $y = 2x + 3$. I punti $(x; y)$ che la soddisfano, come $(0; 3)$, $(1; 5)$ e $(2; 7)$, sono allineati e formano una retta.

Ogni retta non verticale ha un'equazione della forma
$$
y = mx + q,
$$
detta **equazione esplicita**. Il numero $q$ è l'**ordinata all'origine**: la retta incontra l'asse $y$ nel punto $(0; q)$. Il numero $m$ è il **coefficiente angolare** e indica di quanto varia $y$ quando $x$ aumenta di $1$. Nell'esempio del taxi $q = 3$ è la quota fissa e $m = 2$ è il costo di un chilometro.
:::

::grafico{f="2*x+3" xmin=-3 xmax=5 ymin=-2 ymax=12 punti="0,3;1,5;2,7" segmenti="1,5,2,5;2,5,2,7" etichette="1.4,4.1,1;2.15,5.8,2" titolo="La retta $y = 2x + 3$ incontra l'asse $y$ nel punto $(0; 3)$; quando l'ascissa aumenta di $1$ l'ordinata aumenta di $2$"}

:::teorema{#appartenenza titolo="Appartenenza di un punto a una curva"}
Un punto appartiene a una curva se e solo se le sue coordinate soddisfano l'equazione della curva. La regola vale per le rette e per tutte le curve della geometria analitica, perché l'equazione di una curva è la condizione che individua i suoi punti.

Il punto $(4; 11)$ appartiene alla retta $y = 2x + 3$, perché $2 \cdot 4 + 3 = 11$. Il punto $(5; 12)$ non le appartiene, perché $2 \cdot 5 + 3 = 13$ e $13$ è diverso da $12$. Con la stessa regola si determina un coefficiente incognito: la retta $y = kx - 1$ passa per il punto $(2; 5)$ quando $5 = 2k - 1$, cioè per $k = 3$.
:::

:::teorema{#coefficiente-angolare titolo="Coefficiente angolare da due punti"}
Il coefficiente angolare della retta che passa per due punti $A(x_1; y_1)$ e $B(x_2; y_2)$ con $x_1 \neq x_2$ è il rapporto tra lo spostamento verticale e lo spostamento orizzontale:
$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$
Per $A(2; 1)$ e $B(6; 3)$ si ottiene $m = \dfrac{3 - 1}{6 - 2} = \dfrac{2}{4} = \dfrac{1}{2}$. Su una retta questo rapporto è lo stesso per ogni coppia di punti.

Il segno di $m$ indica l'andamento della retta da sinistra verso destra.

- Se $m > 0$ la retta è **crescente**: quando $x$ aumenta, aumenta anche $y$.
- Se $m < 0$ la retta è **decrescente**: quando $x$ aumenta, $y$ diminuisce.
- Se $m = 0$ la retta è orizzontale e ha equazione $y = q$.

Una retta **verticale** ha equazione $x = h$, perché tutti i suoi punti hanno la stessa ascissa $h$. Per una retta verticale il coefficiente angolare non è definito, dato che nella formula il denominatore $x_2 - x_1$ vale zero.
:::

:::definizione{#equazione-implicita titolo="Equazione implicita della retta"}
Ogni retta del piano, comprese le rette verticali, ha un'equazione della forma
$$
ax + by + c = 0,
$$
dove $a$ e $b$ non sono entrambi nulli. Questa scrittura si chiama **equazione implicita**. Se $b \neq 0$, ricavando $y$ si torna alla forma esplicita:
$$
y = -\frac{a}{b}\,x - \frac{c}{b}, \qquad m = -\frac{a}{b}, \qquad q = -\frac{c}{b}.
$$
Per la retta $2x + 5y - 10 = 0$ si ha $5y = -2x + 10$, quindi $y = -\dfrac{2}{5}x + 2$. Il coefficiente angolare è $-\dfrac{2}{5}$ e l'ordinata all'origine è $2$.

Le intersezioni con gli assi si ottengono ponendo uguale a zero una coordinata. Con $y = 0$ si ottiene $x = 5$, quindi la retta incontra l'asse $x$ nel punto $(5; 0)$. Con $x = 0$ si ottiene $y = 2$, quindi incontra l'asse $y$ nel punto $(0; 2)$.
:::

:::teorema{#retta-per-due-punti titolo="Retta per un punto e retta per due punti"}
La retta che passa per il punto $P(x_0; y_0)$ e ha coefficiente angolare $m$ ha equazione
$$
y - y_0 = m\,(x - x_0).
$$
L'equazione si ottiene imponendo che il coefficiente angolare calcolato tra $P$ e un altro punto $(x; y)$ della retta, cioè $\dfrac{y - y_0}{x - x_0}$, sia uguale a $m$. Per $P(2; 1)$ e $m = 3$ si ottiene $y - 1 = 3(x - 2)$, cioè $y = 3x - 5$.

Per due punti con ascisse diverse si calcola prima $m$ e poi si applica la formula a uno dei due punti. Per $A(1; 4)$ e $B(3; -2)$ il calcolo è il seguente.
$$
\begin{aligned}
m &= \frac{-2 - 4}{3 - 1} = -3\\[6pt]
y - 4 &= -3(x - 1)\\[6pt]
y &= -3x + 7
\end{aligned}
$$
Le coordinate di $B$ soddisfano l'equazione trovata, perché $-3 \cdot 3 + 7 = -2$. Se i due punti hanno la stessa ascissa $h$, la retta è verticale e ha equazione $x = h$.
:::

## Rette parallele, perpendicolari e incidenti

:::teorema{#rette-parallele-e-perpendicolari titolo="Rette parallele e rette perpendicolari"}
Siano date due rette non verticali con coefficienti angolari $m$ e $m'$. Il simbolo $m'$ si legge «emme primo».

- Le due rette sono **parallele** se e solo se $m = m'$.
- Se nessuna delle due rette è parallela agli assi, cioè se $m \neq 0$ e $m' \neq 0$, le due rette sono **perpendicolari** se e solo se $m \cdot m' = -1$, cioè $m' = -\dfrac{1}{m}$.

Due rette parallele hanno la stessa inclinazione rispetto all'asse $x$, quindi hanno lo stesso coefficiente angolare: $y = 2x + 1$ e $y = 2x - 4$ sono parallele. Il coefficiente angolare di una perpendicolare è l'opposto del reciproco. Le rette perpendicolari a $y = 2x + 1$ hanno coefficiente angolare $-\dfrac{1}{2}$, e una di esse è $y = -\dfrac{1}{2}x + 3$. Una retta orizzontale e una retta verticale sono perpendicolari tra loro.

La seconda condizione si ottiene applicando il teorema di Pitagora al triangolo che ha per vertici l'origine e i punti $(1; m)$ e $(1; m')$ delle rette $y = mx$ e $y = m'x$.
:::

:::teorema{#intersezione-di-due-rette titolo="Intersezione di due rette"}
Il punto comune a due rette ha coordinate che soddisfano entrambe le equazioni, quindi si trova risolvendo il sistema formato dalle due equazioni. Per le rette $y = x + 1$ e $y = -2x + 10$ il sistema è
$$
\begin{cases} y = x + 1\\ y = -2x + 10 \end{cases}
$$
Uguagliando i secondi membri si ottiene $x + 1 = -2x + 10$, quindi $3x = 9$ e $x = 3$. Sostituendo nella prima equazione si ottiene $y = 4$. Le due rette si incontrano nel punto $(3; 4)$.

Il numero dei punti comuni dipende dai coefficienti angolari e dalle ordinate all'origine.

- Se $m \neq m'$ le rette sono **incidenti** e hanno un solo punto comune.
- Se $m = m'$ e $q \neq q'$ le rette sono parallele e distinte, e il sistema non ha soluzioni.
- Se $m = m'$ e $q = q'$ le due equazioni rappresentano la stessa retta.

Per la risoluzione dei sistemi si rimanda al capitolo sulle equazioni.
:::

:::teorema{#distanza-punto-retta titolo="Distanza di un punto da una retta"}
La **distanza** di un punto $P$ da una retta è la lunghezza del segmento che parte da $P$ e arriva sulla retta perpendicolarmente. Se il punto è $P(x_0; y_0)$ e la retta ha equazione implicita $ax + by + c = 0$, la distanza è
$$
d = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}.
$$
Al numeratore si sostituiscono le coordinate di $P$ nel primo membro dell'equazione e si calcola il valore assoluto. Al denominatore compaiono solo i coefficienti di $x$ e di $y$. Per $P(2; 3)$ e la retta $3x + 4y - 8 = 0$ si ottiene
$$
d = \frac{|3 \cdot 2 + 4 \cdot 3 - 8|}{\sqrt{3^2 + 4^2}} = \frac{10}{5} = 2.
$$
La formula si applica all'equazione in forma implicita, quindi la retta $y = 2x + 1$ si scrive prima come $2x - y + 1 = 0$. Per una retta orizzontale $y = k$ la distanza di $P$ è $|y_0 - k|$, per una retta verticale $x = h$ è $|x_0 - h|$.
:::

::grafico{f="2-0.75*x" legenda="3x + 4y - 8 = 0" uguale=1 xmin=-2 xmax=5 ymin=-1 ymax=5 punti="2,3;0.8,1.4" segmenti="2,3,0.8,1.4" etichette="2.15,3.15,P;0.35,1.15,H;1.65,2.0,d = 2" titolo="La distanza di $P(2; 3)$ dalla retta $3x + 4y - 8 = 0$ è la lunghezza del segmento $PH$, perpendicolare alla retta"}

:::teorema{#area-del-triangolo titolo="Area di un triangolo con vertici dati"}
L'area di un triangolo è il semiprodotto di una base per l'altezza relativa. Nel piano cartesiano la base è la distanza tra due vertici e l'altezza è la distanza del terzo vertice dalla retta che passa per i primi due.

Se un lato è parallelo a un asse, base e altezza si leggono dalle coordinate. Nel triangolo di vertici $A(0; 0)$, $B(4; 0)$ e $C(1; 3)$ la base $AB$ sta sull'asse $x$ e misura $4$. L'altezza è l'ordinata di $C$, cioè $3$, quindi l'area è $\dfrac{4 \cdot 3}{2} = 6$.

Nel triangolo di vertici $A(0; 1)$, $B(4; 4)$ e $C(3; -2)$ nessun lato è parallelo agli assi. La base è $AB = \sqrt{4^2 + 3^2} = 5$. La retta $AB$ ha coefficiente angolare $\dfrac{3}{4}$ e ordinata all'origine $1$, quindi ha equazione $y = \dfrac{3}{4}x + 1$, cioè $3x - 4y + 4 = 0$. L'altezza $h$ è la distanza di $C$ da questa retta:
$$
h = \frac{|3 \cdot 3 - 4 \cdot (-2) + 4|}{\sqrt{3^2 + 4^2}} = \frac{21}{5}, \qquad \text{area} = \frac{1}{2} \cdot 5 \cdot \frac{21}{5} = \frac{21}{2}.
$$
:::

## Parabola

:::definizione{#parabola titolo="Parabola con asse verticale"}
I punti che soddisfano l'equazione $y = x^2$, come $(-2; 4)$, $(-1; 1)$, $(0; 0)$, $(1; 1)$ e $(2; 4)$, formano una curva detta **parabola**. Due ascisse opposte hanno la stessa ordinata, quindi la curva è simmetrica rispetto all'asse $y$.

In generale, una parabola con asse verticale è la curva di equazione
$$
y = ax^2 + bx + c, \qquad a \neq 0.
$$
La curva è simmetrica rispetto a una retta verticale, detta **asse** della parabola. Il punto in cui la parabola incontra il proprio asse è il **vertice**. Il segno di $a$ stabilisce la **concavità**.

- Se $a > 0$ la concavità è rivolta verso l'alto e il vertice è il punto più basso della curva.
- Se $a < 0$ la concavità è rivolta verso il basso e il vertice è il punto più alto della curva.

La parabola $y = 3x^2 - x + 2$ ha la concavità verso l'alto, la parabola $y = -x^2 + 5$ verso il basso.
:::

:::teorema{#vertice-e-asse titolo="Vertice e asse della parabola"}
Il vertice $V$ della parabola $y = ax^2 + bx + c$ ha ascissa
$$
x_V = -\frac{b}{2a},
$$
e l'asse è la retta verticale di equazione $x = -\dfrac{b}{2a}$. L'ordinata $y_V$ del vertice si calcola sostituendo $x_V$ nell'equazione. Per $y = x^2 - 4x + 3$ si ottiene $x_V = -\dfrac{-4}{2 \cdot 1} = 2$ e $y_V = 2^2 - 4 \cdot 2 + 3 = -1$, quindi il vertice è $V(2; -1)$ e l'asse è la retta $x = 2$.

La formula segue dalla simmetria. I punti della parabola con ordinata $c$ soddisfano $ax^2 + bx = 0$, cioè $x(ax + b) = 0$, quindi hanno ascisse $0$ e $-\dfrac{b}{a}$. L'asse passa a metà tra questi due punti, perciò ha ascissa $-\dfrac{b}{2a}$.

L'ordinata del vertice è il valore minimo di $y$ quando $a > 0$ ed è il valore massimo quando $a < 0$. Se il ricavo di un'impresa, in euro, è $R = -x^2 + 40x$, dove $x$ è il prezzo di vendita in euro, il ricavo massimo si ha per $x = -\dfrac{40}{2 \cdot (-1)} = 20$ e vale $-20^2 + 40 \cdot 20 = 400$ euro.
:::

:::teorema{#intersezioni-con-gli-assi titolo="Intersezioni della parabola con gli assi"}
La parabola $y = ax^2 + bx + c$ incontra l'asse $y$ nel punto $(0; c)$, che si ottiene ponendo $x = 0$.

Le intersezioni con l'asse $x$ si ottengono ponendo $y = 0$, cioè risolvendo l'equazione di secondo grado $ax^2 + bx + c = 0$. Il numero delle soluzioni dipende dal **discriminante** $\Delta = b^2 - 4ac$, per il quale si rimanda al capitolo sulle equazioni. La lettera $\Delta$ si legge «delta».

- Se $\Delta > 0$ la parabola incontra l'asse $x$ in due punti.
- Se $\Delta = 0$ la parabola ha in comune con l'asse $x$ il solo vertice.
- Se $\Delta < 0$ la parabola non incontra l'asse $x$.

Per $y = x^2 - 4x + 3$ l'intersezione con l'asse $y$ è $(0; 3)$. L'equazione $x^2 - 4x + 3 = 0$ ha discriminante $16 - 12 = 4$ e soluzioni $x = 1$ e $x = 3$, quindi le intersezioni con l'asse $x$ sono $(1; 0)$ e $(3; 0)$.
:::

::grafico{f="x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=6 asintoti="x=2" punti="2,-1;1,0;3,0;0,3" etichette="2.15,-1.5,V" titolo="La parabola $y = x^2 - 4x + 3$ ha vertice $V(2; -1)$ e asse $x = 2$ (tratteggiato); incontra gli assi nei punti $(1; 0)$, $(3; 0)$ e $(0; 3)$"}

:::teorema{#parabola-e-retta titolo="Intersezioni tra una parabola e una retta"}
I punti comuni alla parabola $y = ax^2 + bx + c$ e alla retta $y = mx + q$ si trovano uguagliando i secondi membri delle due equazioni. Si ottiene un'equazione di secondo grado nell'incognita $x$, e il suo discriminante $\Delta$ stabilisce la posizione della retta.

- Se $\Delta > 0$ la retta è **secante** e incontra la parabola in due punti.
- Se $\Delta = 0$ la retta è **tangente** e ha un solo punto in comune con la parabola.
- Se $\Delta < 0$ la retta è **esterna** e non ha punti in comune con la parabola.

Per la parabola $y = x^2$ e la retta $y = x + 2$ si ottiene $x^2 = x + 2$, cioè $x^2 - x - 2 = 0$. Il discriminante è $1 + 8 = 9$ e le soluzioni sono $x = -1$ e $x = 2$. Le ordinate si calcolano dall'equazione della retta, quindi i punti comuni sono $(-1; 1)$ e $(2; 4)$.

Per la stessa parabola e la retta $y = 2x - 1$ si ottiene $x^2 - 2x + 1 = 0$, cioè $(x - 1)^2 = 0$. Il discriminante è nullo e l'unica soluzione è $x = 1$, quindi la retta è tangente alla parabola nel punto $(1; 1)$.
:::

::grafico{f="x^2;x+2;2*x-1" xmin=-3 xmax=4 ymin=-2 ymax=8 punti="-1,1;2,4;1,1" titolo="La retta $y = x + 2$ è secante alla parabola $y = x^2$ nei punti $(-1; 1)$ e $(2; 4)$; la retta $y = 2x - 1$ è tangente nel punto $(1; 1)$"}

## Circonferenza

:::definizione{#circonferenza titolo="Equazione della circonferenza"}
La **circonferenza** di centro $C$ e raggio $r$ è l'insieme dei punti del piano che hanno distanza $r$ da $C$. Un punto $P(x; y)$ ha distanza $3$ dal punto $C(2; 1)$ quando $\sqrt{(x - 2)^2 + (y - 1)^2} = 3$. Elevando al quadrato i due membri si ottiene l'equazione della circonferenza di centro $(2; 1)$ e raggio $3$:
$$
(x - 2)^2 + (y - 1)^2 = 9.
$$
In generale la circonferenza di centro $C(x_C; y_C)$ e raggio $r > 0$ ha equazione
$$
(x - x_C)^2 + (y - y_C)^2 = r^2.
$$
Se il centro è l'origine l'equazione diventa $x^2 + y^2 = r^2$.

Il primo membro è il quadrato della distanza del punto $(x; y)$ dal centro, e il confronto con $r^2$ stabilisce la posizione di un punto. Il punto $(5; 1)$ appartiene alla circonferenza dell'esempio, perché $(5 - 2)^2 + (1 - 1)^2 = 9$. Il punto $(3; 2)$ è interno, perché $1 + 1 = 2$ è minore di $9$. Il punto $(6; 3)$ è esterno, perché $16 + 4 = 20$ è maggiore di $9$.
:::

:::teorema{#centro-e-raggio titolo="Centro e raggio dall'equazione sviluppata"}
Sviluppando i quadrati, l'equazione di una circonferenza assume la forma
$$
x^2 + y^2 + ax + by + c = 0.
$$
I termini $x^2$ e $y^2$ hanno lo stesso coefficiente e non compare il prodotto $xy$. Da questa forma si leggono il centro e il raggio:
$$
C\left(-\frac{a}{2};\ -\frac{b}{2}\right), \qquad r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c}.
$$
Per $x^2 + y^2 - 4x - 2y - 4 = 0$ si ha $a = -4$, $b = -2$ e $c = -4$. Il centro è $C(2; 1)$ e il raggio è $r = \sqrt{4 + 1 + 4} = 3$.

Le formule si ottengono ricostruendo i due quadrati, con il procedimento detto **completamento del quadrato**. Ai termini $x^2 - 4x$ si aggiunge $4$ per ottenere $(x - 2)^2$, ai termini $y^2 - 2y$ si aggiunge $1$ per ottenere $(y - 1)^2$, e gli stessi numeri si aggiungono al secondo membro.
$$
\begin{aligned}
x^2 - 4x + y^2 - 2y &= 4\\[6pt]
\left(x^2 - 4x + 4\right) + \left(y^2 - 2y + 1\right) &= 4 + 4 + 1\\[6pt]
(x - 2)^2 + (y - 1)^2 &= 9
\end{aligned}
$$
Se $x^2$ e $y^2$ hanno lo stesso coefficiente diverso da $1$, si dividono prima tutti i termini per quel coefficiente.
:::

:::attenzione
Un'equazione della forma $x^2 + y^2 + ax + by + c = 0$ rappresenta una circonferenza solo se $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$. Per $x^2 + y^2 + 2x + 5 = 0$ questa quantità vale $1 + 0 - 5 = -4$. L'equazione equivale a $(x + 1)^2 + y^2 = -4$ e nessun punto la soddisfa, perché una somma di quadrati non è negativa.
:::

:::teorema{#retta-e-circonferenza titolo="Posizione di una retta rispetto a una circonferenza"}
La posizione di una retta rispetto a una circonferenza di centro $C$ e raggio $r$ si stabilisce confrontando con $r$ la distanza $d$ del centro dalla retta.

- Se $d < r$ la retta è **secante** e incontra la circonferenza in due punti.
- Se $d = r$ la retta è **tangente** e ha un solo punto in comune con la circonferenza.
- Se $d > r$ la retta è **esterna** e non ha punti in comune con la circonferenza.

La circonferenza $x^2 + y^2 = 4$ ha centro nell'origine e raggio $2$. La distanza dell'origine dalla retta $3x + 4y + c = 0$ è $\dfrac{|c|}{5}$. La retta $3x + 4y - 5 = 0$ è quindi secante, perché $d = 1$. La retta $3x + 4y - 10 = 0$ è tangente, perché $d = 2$. La retta $3x + 4y - 15 = 0$ è esterna, perché $d = 3$.
:::

::grafico{f="(5-3*x)/4;(10-3*x)/4;(15-3*x)/4" curve="2*cos(t),2*sin(t),0,6.2832" legenda="3x + 4y - 5 = 0;3x + 4y - 10 = 0;3x + 4y - 15 = 0" uguale=1 xmin=-5 xmax=7 ymin=-5 ymax=6 punti="1.2,1.6" titolo="La circonferenza $x^2 + y^2 = 4$ e le rette $3x + 4y - 5 = 0$ (secante), $3x + 4y - 10 = 0$ (tangente) e $3x + 4y - 15 = 0$ (esterna)"}

:::teorema{#tangente-in-un-punto titolo="Retta tangente in un punto della circonferenza"}
La retta tangente a una circonferenza in un suo punto $P$ è perpendicolare al raggio che unisce il centro a $P$. Perciò il suo coefficiente angolare è l'opposto del reciproco di quello del raggio.

La circonferenza $(x - 1)^2 + (y - 1)^2 = 5$ ha centro $C(1; 1)$ e passa per $P(3; 2)$, perché $4 + 1 = 5$. Il raggio $CP$ ha coefficiente angolare $\dfrac{2 - 1}{3 - 1} = \dfrac{1}{2}$, quindi la tangente ha coefficiente angolare $-2$ e passa per $P$:
$$
y - 2 = -2(x - 3), \qquad \text{cioè} \qquad y = -2x + 8.
$$
:::

## Ellisse e iperbole

:::definizione{#ellisse titolo="Ellisse in forma canonica"}
L'**ellisse** in forma canonica è la curva di equazione
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a > 0,\ b > 0.
$$
È una curva chiusa, simmetrica rispetto ai due assi cartesiani. Ponendo $y = 0$ si ottiene $x^2 = a^2$, quindi l'ellisse incontra l'asse $x$ nei punti $(-a; 0)$ e $(a; 0)$. Ponendo $x = 0$ si ottiene $y^2 = b^2$, quindi incontra l'asse $y$ nei punti $(0; -b)$ e $(0; b)$. Questi quattro punti sono i **vertici**, e i numeri $a$ e $b$ sono le lunghezze dei **semiassi**.

L'ellisse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ ha $a = 5$ e $b = 3$, quindi i vertici sono $(\pm 5; 0)$ e $(0; \pm 3)$, dove il simbolo $\pm$ si legge «più o meno». Un'equazione come $9x^2 + 25y^2 = 225$ si porta in forma canonica dividendo i due membri per $225$, e rappresenta la stessa ellisse. Se $a = b$ l'equazione diventa $x^2 + y^2 = a^2$, cioè una circonferenza di raggio $a$.
:::

::grafico{curve="5*cos(t),3*sin(t),0,6.2832" legenda=0 uguale=1 xmin=-8 xmax=8 ymin=-6 ymax=6 punti="5,0;-5,0;0,3;0,-3" titolo="L'ellisse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ con i vertici $(\pm 5; 0)$ e $(0; \pm 3)$: il semiasse sull'asse $x$ misura $5$, quello sull'asse $y$ misura $3$"}

:::definizione{#iperbole titolo="Iperbole in forma canonica"}
Cambiando un segno nell'equazione dell'ellisse si ottiene l'**iperbole** in forma canonica:
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad a > 0,\ b > 0.
$$
La curva è formata da due parti separate, dette **rami**. Ponendo $y = 0$ si ottiene $x^2 = a^2$, quindi i **vertici** sono $(-a; 0)$ e $(a; 0)$. Ponendo $x = 0$ si ottiene $-\dfrac{y^2}{b^2} = 1$, che non ha soluzioni, quindi l'iperbole non incontra l'asse $y$.

Gli **asintoti** dell'iperbole sono le due rette
$$
y = \frac{b}{a}\,x, \qquad y = -\frac{b}{a}\,x.
$$
Un asintoto è una retta a cui la curva si avvicina sempre di più, senza toccarla, quando ci si allontana dall'origine. Per $x$ grande in valore assoluto il termine $1$ è trascurabile rispetto agli altri due, e l'equazione è vicina a $\dfrac{x^2}{a^2} = \dfrac{y^2}{b^2}$, cioè a $y = \pm\dfrac{b}{a}x$. L'iperbole $\dfrac{x^2}{25} - \dfrac{y^2}{9} = 1$ ha vertici $(\pm 5; 0)$ e asintoti $y = \pm\dfrac{3}{5}x$.
:::

::grafico{curve="5/cos(t),3*tan(t),-1.04,4.18" legenda=0 uguale=1 xmin=-10 xmax=10 ymin=-6 ymax=6 segmenti="-10,-6,10,6;-10,6,10,-6" punti="5,0;-5,0" titolo="L'iperbole $\dfrac{x^2}{25} - \dfrac{y^2}{9} = 1$ con i vertici $(\pm 5; 0)$ e gli asintoti $y = \pm\dfrac{3}{5}x$ (tratteggiati)"}

:::definizione{#iperbole-equilatera titolo="Iperbole equilatera riferita agli asintoti"}
La curva di equazione
$$
xy = k, \qquad k \neq 0,
$$
è un'iperbole che ha come asintoti gli assi cartesiani, e si chiama **iperbole equilatera** riferita ai propri asintoti. Ricavando $y$ si ottiene $y = \dfrac{k}{x}$, con $x \neq 0$. Se $k > 0$ le due coordinate hanno lo stesso segno e i rami si trovano nel primo e nel terzo quadrante. Se $k < 0$ i rami si trovano nel secondo e nel quarto quadrante.

Questa curva rappresenta due grandezze **inversamente proporzionali**, cioè con prodotto costante. Con una spesa fissa di $120$ euro, il prezzo unitario $x$ e la quantità acquistata $y$ soddisfano $xy = 120$: al prezzo di $4$ euro si acquistano $30$ unità, al prezzo di $8$ euro se ne acquistano $15$. Quando il prezzo raddoppia, la quantità si dimezza.
:::

## Riconoscere una curva dalla sua equazione

:::definizione{#luogo-geometrico titolo="Luogo geometrico"}
Un **luogo geometrico** è l'insieme di tutti i punti del piano che soddisfano una data proprietà. La circonferenza è il luogo dei punti che hanno distanza $r$ dal centro. Nel piano cartesiano la proprietà si traduce in un'equazione nelle incognite $x$ e $y$.

Il luogo dei punti $P(x; y)$ che hanno la stessa distanza da $A(0; 0)$ e da $B(4; 0)$ si ottiene uguagliando i quadrati delle due distanze:
$$
x^2 + y^2 = (x - 4)^2 + y^2.
$$
Sviluppando il quadrato si ottiene $0 = -8x + 16$, cioè $x = 2$. Il luogo è una retta verticale, detta **asse del segmento** $AB$: è la retta perpendicolare al segmento nel suo punto medio $(2; 0)$.
:::

:::teorema{#riconoscere-la-curva titolo="Dall'equazione alla curva"}
La forma dell'equazione indica il tipo di curva.

| Equazione | Curva | Elementi che si leggono |
|---|---|---|
| $ax + by + c = 0$ | retta | coefficiente angolare $-\dfrac{a}{b}$, se $b \neq 0$ |
| $y = ax^2 + bx + c$ | parabola con asse verticale | concavità, vertice |
| $x^2 + y^2 + ax + by + c = 0$ | circonferenza, se il raggio esiste | centro, raggio |
| $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ | ellisse | semiassi, vertici |
| $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ | iperbole | vertici, asintoti |
| $xy = k$ | iperbole equilatera | asintoti $x = 0$ e $y = 0$ |

Un'equazione di primo grado in $x$ e $y$ rappresenta una retta. Se compare $x^2$ e la $y$ è di primo grado, la curva è una parabola con asse verticale. Un'equazione della forma $px^2 + qy^2 = s$, con $s > 0$, si porta in forma canonica dividendo per $s$, e la curva dipende dai coefficienti $p$ e $q$.

- Se $p$ e $q$ sono positivi e uguali, la curva è una circonferenza con centro nell'origine.
- Se $p$ e $q$ sono positivi e diversi, la curva è un'ellisse.
- Se $p$ e $q$ hanno segno opposto, la curva è un'iperbole.
:::

:::esempio{titolo="Quattro equazioni a confronto"}
- L'equazione $x^2 + y^2 = 9$ rappresenta una circonferenza con centro nell'origine e raggio $3$.
- L'equazione $4x^2 + y^2 = 16$ diventa $\dfrac{x^2}{4} + \dfrac{y^2}{16} = 1$ dividendo per $16$, quindi rappresenta un'ellisse con semiasse $2$ sull'asse $x$ e semiasse $4$ sull'asse $y$.
- L'equazione $x^2 - y^2 = 9$ diventa $\dfrac{x^2}{9} - \dfrac{y^2}{9} = 1$, quindi rappresenta un'iperbole con vertici $(\pm 3; 0)$ e asintoti $y = \pm x$.
- L'equazione $x^2 - y - 9 = 0$ diventa $y = x^2 - 9$, quindi rappresenta una parabola con la concavità verso l'alto e vertice $(0; -9)$.
:::

## Metodi rapidi per i quiz

:::esempio{titolo="Verifica delle risposte per sostituzione"}
Quando le risposte sono equazioni e il testo assegna dei punti, ogni risposta si controlla sostituendo le coordinate. Per due punti passa una sola retta, quindi l'equazione corretta della retta per $(1; 3)$ e $(3; 7)$ è quella soddisfatta da entrambi i punti. L'equazione $y = 2x + 1$ è soddisfatta da entrambi, perché $2 \cdot 1 + 1 = 3$ e $2 \cdot 3 + 1 = 7$.
:::

:::esempio{titolo="Terne pitagoriche nelle distanze"}
Nel calcolo di una distanza, gli spostamenti orizzontale e verticale formano spesso una terna di numeri interi che soddisfa il teorema di Pitagora. Le più frequenti sono $3, 4, 5$, poi $5, 12, 13$ e $8, 15, 17$, con i loro multipli come $6, 8, 10$. Tra $A(2; -1)$ e $B(7; 11)$ gli spostamenti sono $5$ e $12$, quindi la distanza è $13$.
:::

:::esempio{titolo="Coefficiente angolare dalla forma implicita"}
Il coefficiente angolare della retta $ax + by + c = 0$ è $-\dfrac{a}{b}$, quindi per $4x - 6y + 1 = 0$ vale $\dfrac{4}{6} = \dfrac{2}{3}$. Una retta parallela ha gli stessi coefficienti di $x$ e di $y$, oppure coefficienti proporzionali: $2x - 3y + 7 = 0$ è parallela alla precedente. Una retta perpendicolare si ottiene scambiando i due coefficienti e cambiando il segno a uno di essi: $3x + 2y - 5 = 0$ ha coefficiente angolare $-\dfrac{3}{2}$, e $\dfrac{2}{3} \cdot \left(-\dfrac{3}{2}\right) = -1$.
:::

:::esempio{titolo="Vertice dalle intersezioni con l'asse x"}
L'ascissa del vertice di una parabola è la media delle ascisse delle sue intersezioni con l'asse $x$. La parabola $y = (x - 1)(x - 7)$ incontra l'asse $x$ per $x = 1$ e per $x = 7$, quindi $x_V = \dfrac{1 + 7}{2} = 4$ e $y_V = (4 - 1)(4 - 7) = -9$.
:::

:::esempio{titolo="Area di un triangolo dalle coordinate"}
L'area del triangolo di vertici $(x_1; y_1)$, $(x_2; y_2)$ e $(x_3; y_3)$ è
$$
\frac{1}{2}\,\bigl|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\bigr|.
$$
La formula si ottiene svolgendo con le lettere il calcolo di base e altezza. Per $A(0; 1)$, $B(4; 4)$ e $C(3; -2)$ dà $\dfrac{1}{2}\,|0 \cdot 6 + 4 \cdot (-3) + 3 \cdot (-3)| = \dfrac{21}{2}$.
:::
