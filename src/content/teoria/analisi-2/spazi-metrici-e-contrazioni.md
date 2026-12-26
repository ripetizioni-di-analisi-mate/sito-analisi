---
titolo: Spazi metrici e teorema delle contrazioni
sommario: La distanza e gli spazi metrici, le successioni di Cauchy e la completezza, le contrazioni e il teorema di Banach-Caccioppoli con le stime dell'errore e le applicazioni a equazioni numeriche, sistemi lineari ed equazioni integrali.
---

## Distanza e spazio metrico

:::definizione{#distanza titolo="Distanza e spazio metrico"}
Sia $X$ un insieme non vuoto. Una **distanza** su $X$ è una funzione $d : X \times X \to [0, +\infty)$ che per ogni $x, y, z \in X$ soddisfa le tre condizioni
$$
\begin{cases}
d(x, y) = 0 \iff x = y & \text{(annullamento)} \\[4pt]
d(x, y) = d(y, x) & \text{(simmetria)} \\[4pt]
d(x, y) \leq d(x, z) + d(z, y) & \text{(disuguaglianza triangolare)}
\end{cases}
$$
La coppia $(X, d)$ si chiama **spazio metrico** e gli elementi di $X$ si chiamano punti, anche quando sono vettori o funzioni. Le tre condizioni sono le proprietà del valore assoluto $|x - y|$ usate in Analisi 1 per definire limiti e continuità; con esse le stesse nozioni si trasportano a insiemi di vettori e di funzioni. Negli esercizi la condizione che richiede un conto è quasi sempre la disuguaglianza triangolare.
:::

:::esempio{titolo="La retta reale e le tre distanze di ℝⁿ"}
Su $\mathbb{R}$ la funzione $d(x, y) = |x - y|$ è una distanza. Su $\mathbb{R}^n$, per $x = (x_1, \dots, x_n)$ e $y = (y_1, \dots, y_n)$, si usano la **distanza euclidea**, la **distanza della somma** e la **distanza del massimo**:
$$
\begin{aligned}
d_2(x, y) &= \sqrt{\sum_{i=1}^{n} (x_i - y_i)^2} \\[4pt]
d_1(x, y) &= \sum_{i=1}^{n} |x_i - y_i| \\[4pt]
d_\infty(x, y) &= \max_{1 \leq i \leq n} |x_i - y_i|
\end{aligned}
$$
Per $P = (1, 2)$ e $Q = (4, 6)$ le differenze delle coordinate sono $3$ e $4$, quindi
$$
d_2(P, Q) = \sqrt{9 + 16} = 5, \qquad d_1(P, Q) = 7, \qquad d_\infty(P, Q) = 4 .
$$
Per $d_1$ e $d_\infty$ la disuguaglianza triangolare segue da quella del valore assoluto applicata a ogni coordinata; per $d_2$ segue dalla disuguaglianza di Cauchy-Schwarz. Le tre distanze sono legate dalle disuguaglianze
$$
d_\infty(x, y) \leq d_2(x, y) \leq d_1(x, y) \leq n \, d_\infty(x, y) .
$$
:::

:::esempio{titolo="Metrica discreta"}
Su un insieme $X$ qualunque la funzione
$$
d(x, y) =
\begin{cases}
0 & \text{se } x = y \\[4pt]
1 & \text{se } x \neq y
\end{cases}
$$
è una distanza, detta **metrica discreta**. Per la disuguaglianza triangolare, se $x = y$ il primo membro è $0$; se $x \neq y$, il punto $z$ è diverso da almeno uno fra $x$ e $y$, quindi $d(x, z) + d(z, y) \geq 1 = d(x, y)$. In questo spazio la palla di centro $x_0$ e raggio $1$ contiene il solo punto $x_0$, e una successione converge solo se è definitivamente costante.
:::

:::definizione{#spazio-normato titolo="Norma e distanza indotta"}
Sia $V$ uno spazio vettoriale reale. Una **norma** su $V$ è una funzione $\| \cdot \| : V \to [0, +\infty)$ tale che, per ogni $u, v \in V$ e ogni $\lambda \in \mathbb{R}$,
$$
\begin{cases}
\|v\| = 0 \iff v = 0 \\[4pt]
\|\lambda v\| = |\lambda| \, \|v\| \\[4pt]
\|u + v\| \leq \|u\| + \|v\|
\end{cases}
$$
La coppia $(V, \|\cdot\|)$ si chiama **spazio normato**. Ogni spazio normato è uno spazio metrico con la **distanza indotta** $d(u, v) = \|u - v\|$. L'annullamento segue dalla prima proprietà, la simmetria dalla seconda con $\lambda = -1$, e la disuguaglianza triangolare dalla terza:
$$
\|u - v\| = \|(u - w) + (w - v)\| \leq \|u - w\| + \|w - v\| .
$$
Le distanze $d_2$, $d_1$, $d_\infty$ di $\mathbb{R}^n$ sono indotte dalle norme $\|x\|_2$, $\|x\|_1$, $\|x\|_\infty$. La metrica discreta su $\mathbb{R}$ non è indotta da alcuna norma, poiché una distanza indotta soddisfa $d(2u, 2v) = 2\,d(u, v)$, mentre nella metrica discreta $d(2, 0) = d(1, 0) = 1$.
:::

:::definizione{#distanze-su-c titolo="Distanza del sup e distanza integrale su C([a, b])"}
Sia $C([a, b])$ lo spazio vettoriale delle funzioni continue $f : [a, b] \to \mathbb{R}$. La **norma del sup** e la **distanza del sup** sono
$$
\|f\|_\infty = \max_{x \in [a, b]} |f(x)|, \qquad
d_\infty(f, g) = \|f - g\|_\infty ,
$$
dove il massimo esiste per il teorema di Weierstrass. La **distanza integrale** è
$$
d_1(f, g) = \int_a^b |f(x) - g(x)| \, dx .
$$
Entrambe sono indotte da una norma. Per l'annullamento di $d_1$ si usa la continuità, poiché una funzione continua e non negativa con integrale nullo è identicamente nulla. Il numero $d_\infty(f, g)$ è il massimo scarto verticale fra i due grafici, mentre $d_1(f, g)$ è l'area compresa fra i due grafici. Per il criterio del sup del capitolo sulle successioni di funzioni, $f_n \to f$ uniformemente su $[a, b]$ se e solo se $d_\infty(f_n, f) \to 0$.
:::

:::esempio{titolo="Due distanze fra le stesse funzioni"}
In $C([0, 1])$ siano $f(x) = x$ e $g(x) = x^2$. Su $[0, 1]$ risulta $x - x^2 \geq 0$ e la derivata $1 - 2x$ si annulla in $x = \dfrac{1}{2}$, che è il punto di massimo. Quindi
$$
d_\infty(f, g) = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}, \qquad
d_1(f, g) = \int_0^1 (x - x^2)\,dx = \frac{1}{6} .
$$

::grafico{f="x;x^2" legenda="y = x;y = x^2" area="x;x^2;0;1" xmin=0 xmax=1.15 ymin=0 ymax=1.15 uguale=1 segmenti="0.5,0.25,0.5,0.5" punti="0.5,0.25,pieno;0.5,0.5,pieno" titolo="Il segmento tratteggiato è lungo $d_\infty(f, g) = \dfrac{1}{4}$; l'area colorata vale $d_1(f, g) = \dfrac{1}{6}$"}
:::

:::attenzione
La disuguaglianza triangolare non segue dalle altre due condizioni. La funzione $d(x, y) = (x - y)^2$ su $\mathbb{R}$ è non negativa, simmetrica e nulla solo per $x = y$, ma
$$
d(0, 2) = 4 > 2 = d(0, 1) + d(1, 2) ,
$$
quindi **non è una distanza**.
:::

## Palle, insiemi aperti e chiusi

:::definizione{#palla titolo="Palla aperta e palla chiusa"}
Siano $(X, d)$ uno spazio metrico, $x_0 \in X$ e $r > 0$. La **palla aperta** e la **palla chiusa** di centro $x_0$ e raggio $r$ sono
$$
B(x_0, r) = \{ x \in X : d(x, x_0) < r \}, \qquad
\overline{B}(x_0, r) = \{ x \in X : d(x, x_0) \leq r \} .
$$
Nella retta reale la palla $B(x_0, r)$ è l'intervallo $(x_0 - r, x_0 + r)$. In un altro spazio la sua forma dipende dalla distanza. In $\mathbb{R}^2$ la palla $B(O, 1)$ con centro nell'origine è il cerchio $x^2 + y^2 < 1$ per $d_2$, il quadrato $|x| + |y| < 1$ per $d_1$ e il quadrato $\max\{|x|, |y|\} < 1$ per $d_\infty$. In $C([a, b])$ con $d_\infty$ la palla $B(f, r)$ è formata dalle funzioni continue il cui grafico è contenuto nella striscia aperta compresa fra $f - r$ e $f + r$.

::grafico{curve="cos(t),sin(t),0,6.29" legenda=0 linee="1,0 0,1 -1,0 0,-1 1,0;1,1 -1,1 -1,-1 1,-1 1,1" xmin=-1.7 xmax=1.7 ymin=-1.5 ymax=1.5 uguale=1 etichette="0.2,0.3,d₁;0.74,0.82,d₂;1.12,1.15,d∞" titolo="Bordo della palla $B(O, 1)$ di $\mathbb{R}^2$: quadrato con i vertici sugli assi per $d_1$, circonferenza per $d_2$, quadrato con i lati paralleli agli assi per $d_\infty$"}
:::

:::definizione{#aperti-e-chiusi titolo="Insiemi aperti, insiemi chiusi, chiusura"}
Sia $A$ un sottoinsieme di uno spazio metrico $(X, d)$.

- $A$ è **aperto** se per ogni $x \in A$ esiste $r > 0$ tale che $B(x, r) \subseteq A$.
- $A$ è **chiuso** se il complementare $X \setminus A$ è aperto.
- Un punto $x \in X$ è **di accumulazione** per $A$ se ogni palla $B(x, r)$ contiene un punto di $A$ diverso da $x$.
- La **chiusura** $\overline{A}$ è l'unione di $A$ e dei suoi punti di accumulazione.

In $\mathbb{R}$ con la distanza usuale $(0, 1)$ è aperto, $[0, 1]$ è chiuso e $(0, 1]$ non è né aperto né chiuso; la chiusura di $(0, 1)$ è $[0, 1]$. Un insieme è chiuso se e solo se contiene tutti i propri punti di accumulazione. Gli insiemi chiusi intervengono nel teorema delle contrazioni attraverso la completezza, perché un sottoinsieme chiuso di uno spazio completo è completo.
:::

:::proposizione{#palla-aperta-e-aperta titolo="La palla aperta è un insieme aperto"}
In ogni spazio metrico la palla aperta $B(x_0, r)$ è un insieme aperto. Infatti, per $x \in B(x_0, r)$ si pone $\rho = r - d(x, x_0)$, che è positivo. Per ogni $y \in B(x, \rho)$ la disuguaglianza triangolare dà
$$
d(y, x_0) \leq d(y, x) + d(x, x_0) < \rho + d(x, x_0) = r ,
$$
quindi $B(x, \rho) \subseteq B(x_0, r)$. Con lo stesso argomento applicato ai punti con $d(x, x_0) > r$ si prova che la palla chiusa $\overline{B}(x_0, r)$ è un insieme chiuso. Su una palla chiusa di $C([a, b])$ il capitolo sul teorema di Cauchy applica il teorema delle contrazioni.
:::

## Successioni convergenti e successioni di Cauchy

:::definizione{#successione-convergente titolo="Successione convergente"}
Una successione $(x_n)$ di punti di $(X, d)$ **converge** a $x \in X$ se la successione numerica delle distanze tende a zero,
$$
\lim_{n \to +\infty} d(x_n, x) = 0 ,
$$
cioè se per ogni $\varepsilon > 0$ esiste $N$ tale che $d(x_n, x) < \varepsilon$ per ogni $n \geq N$. Si scrive $x_n \to x$. La definizione riconduce la convergenza in uno spazio qualunque a un limite di numeri reali. In $\mathbb{R}^n$ con $d_\infty$ si ottiene la convergenza coordinata per coordinata e in $C([a, b])$ con $d_\infty$ la convergenza uniforme.
:::

::::teorema{#unicita-del-limite titolo="Unicità del limite"}
Se $x_n \to x$ e $x_n \to y$ in $(X, d)$, allora $x = y$. Il teorema permette di identificare due punti mostrando che sono limiti della stessa successione; in questo modo la dimostrazione del teorema delle contrazioni prova che $T(x^*) = x^*$.

:::dimostrazione
Per ogni $n$ la disuguaglianza triangolare e la simmetria danno
$$
0 \leq d(x, y) \leq d(x, x_n) + d(x_n, y) .
$$
Il secondo membro tende a $0$ per $n \to +\infty$, mentre $d(x, y)$ non dipende da $n$. Quindi $d(x, y) = 0$, e per la condizione di annullamento $x = y$.
:::
::::

:::definizione{#successione-di-cauchy titolo="Successione di Cauchy"}
Una successione $(x_n)$ in $(X, d)$ è **di Cauchy** se per ogni $\varepsilon > 0$ esiste $N$ tale che
$$
d(x_n, x_m) < \varepsilon \qquad \text{per ogni } n, m \geq N .
$$
La condizione riguarda le distanze fra i termini della successione e non contiene alcun limite. Per questo si verifica anche quando il limite non è noto, come accade per le iterate di una contrazione.
:::

::::teorema{#convergente-implica-cauchy titolo="Ogni successione convergente è di Cauchy"}
Se $x_n \to x$ in $(X, d)$, allora $(x_n)$ è di Cauchy. Di conseguenza una successione che non è di Cauchy non converge.

:::dimostrazione
Fissato $\varepsilon > 0$, esiste $N$ tale che $d(x_n, x) < \dfrac{\varepsilon}{2}$ per ogni $n \geq N$. Per $n, m \geq N$ la disuguaglianza triangolare dà
$$
d(x_n, x_m) \leq d(x_n, x) + d(x, x_m) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon .
$$
:::
::::

:::attenzione
Una successione di Cauchy può non convergere. In $X = (0, 1]$ con la distanza usuale la successione $x_n = \dfrac{1}{n}$ è di Cauchy, perché converge in $\mathbb{R}$ e le distanze in $X$ sono le stesse di $\mathbb{R}$. In $X$ però **non converge**. Infatti, se convergesse a un punto $x \in (0, 1]$, convergerebbe a $x$ anche in $\mathbb{R}$, e per l'unicità del limite si avrebbe $x = 0$, che non appartiene a $X$.
:::

## Spazi metrici completi

:::definizione{#spazio-completo titolo="Spazio metrico completo"}
Uno spazio metrico $(X, d)$ è **completo** se ogni successione di Cauchy di punti di $X$ converge a un punto di $X$. Uno spazio normato completo rispetto alla distanza indotta si chiama **spazio di Banach**. In uno spazio completo la condizione di Cauchy, che si verifica sui soli termini della successione, garantisce l'esistenza del limite. Nella dimostrazione del teorema delle contrazioni il punto fisso si ottiene in questo modo, come limite di una successione di Cauchy.
:::

:::teorema{#completezza-di-rn titolo="Completezza di ℝⁿ"}
$\mathbb{R}$ con la distanza usuale è completo per il criterio di Cauchy di Analisi 1, e $\mathbb{R}^n$ è completo rispetto a ciascuna delle distanze $d_2$, $d_1$, $d_\infty$. Infatti, se $(P_k)$ è di Cauchy per $d_\infty$, ogni coordinata di $P_k$ è una successione di Cauchy in $\mathbb{R}$, quindi converge, e il punto $P$ che ha per coordinate i limiti soddisfa $d_\infty(P_k, P) \to 0$. Per le altre due distanze si usano le disuguaglianze $d_\infty \leq d_2 \leq d_1 \leq n \, d_\infty$. Non sono completi l'intervallo $(0, 1)$, in cui la successione di Cauchy $x_n = \dfrac{1}{n+1}$ ha limite $0 \notin (0, 1)$, e l'insieme $\mathbb{Q}$ dei numeri razionali, in cui la successione dei troncamenti decimali $1$; $1{,}4$; $1{,}41$; $1{,}414$; $\dots$ è di Cauchy e ha limite $\sqrt{2} \notin \mathbb{Q}$.
:::

::::teorema{#chiuso-di-un-completo titolo="Un chiuso di uno spazio completo è completo"}
Siano $(X, d)$ uno spazio metrico completo e $C \subseteq X$ un sottoinsieme chiuso non vuoto. Allora $(C, d)$ è completo. Il teorema fornisce gli spazi su cui si applica il teorema delle contrazioni: gli intervalli chiusi $[a, b]$ e $[a, +\infty)$ di $\mathbb{R}$, le palle chiuse di $\mathbb{R}^n$ e di $C([a, b])$.

:::dimostrazione
Sia $(x_n)$ una successione di Cauchy di punti di $C$. Essa è di Cauchy anche in $X$, che è completo, quindi converge a un punto $x \in X$. Si prova che $x \in C$. Per assurdo, sia $x \in X \setminus C$. Poiché $C$ è chiuso, $X \setminus C$ è aperto, quindi esiste $r > 0$ tale che $B(x, r) \subseteq X \setminus C$. Per la convergenza esiste $N$ tale che $d(x_N, x) < r$, cioè $x_N \in B(x, r)$. Allora $x_N \notin C$, in contraddizione con l'ipotesi che i termini della successione appartengano a $C$. Quindi $x \in C$ e la successione converge in $C$.
:::
::::

::::teorema{#completezza-di-c titolo="Completezza di C([a, b]) con la distanza del sup"}
Lo spazio $C([a, b])$ con la distanza $d_\infty$ è completo. In questo spazio si cercano le soluzioni delle equazioni integrali e, nel capitolo sul teorema di Cauchy, delle equazioni differenziali.

:::dimostrazione
Sia $(f_n)$ una successione di Cauchy in $(C([a, b]), d_\infty)$. Fissato $\varepsilon > 0$, esiste $N$ tale che $d_\infty(f_n, f_m) < \varepsilon$ per $n, m \geq N$, cioè
$$
|f_n(x) - f_m(x)| < \varepsilon \qquad \text{per ogni } n, m \geq N \text{ e per ogni } x \in [a, b] .
$$
Per la **condizione di Cauchy per la convergenza uniforme**, $(f_n)$ converge uniformemente su $[a, b]$ a una funzione $f$. Per il teorema sulla **continuità del limite uniforme**, $f$ è continua, quindi $f \in C([a, b])$. Per il criterio del sup la convergenza uniforme equivale a $d_\infty(f_n, f) \to 0$, quindi $f_n \to f$ nello spazio $(C([a, b]), d_\infty)$.
:::
::::

:::richiamo{titolo="Condizione di Cauchy e continuità del limite uniforme"}
Se per ogni $\varepsilon > 0$ esiste $N$ tale che $|f_n(x) - f_m(x)| < \varepsilon$ per ogni $n, m \geq N$ e per ogni $x \in A$, allora $(f_n)$ converge uniformemente su $A$. Se le $f_n$ sono continue su $A$ e $f_n \to f$ uniformemente su $A$, allora $f$ è continua su $A$.
:::

::::teorema{#distanza-integrale-non-completa titolo="C([a, b]) con la distanza integrale non è completo"}
Lo spazio $C([-1, 1])$ con la distanza $d_1$ non è completo. La successione
$$
f_n(x) =
\begin{cases}
0 & \text{se } -1 \leq x \leq 0 \\[4pt]
n x & \text{se } 0 < x < \dfrac{1}{n} \\[8pt]
1 & \text{se } \dfrac{1}{n} \leq x \leq 1
\end{cases}
$$
è di Cauchy per $d_1$ e non converge ad alcuna funzione continua rispetto a $d_1$. La completezza dipende quindi dalla distanza e non dal solo insieme.

::grafico{f="min(1,max(0,2*x));min(1,max(0,6*x))" legenda="y = f_2(x);y = f_6(x)" xmin=-1.1 xmax=1.25 ymin=-0.25 ymax=1.35 area="min(1,max(0,6*x));min(1,max(0,2*x));0;0.5" titolo="Le funzioni $f_2$ e $f_6$: l'area colorata è $d_1(f_2, f_6) = \dfrac{1}{4} - \dfrac{1}{12} = \dfrac{1}{6}$"}

:::dimostrazione
Ogni $f_n$ è continua e il suo integrale su $[-1, 1]$, somma dell'area di un triangolo di base $\dfrac{1}{n}$ e di un rettangolo di base $1 - \dfrac{1}{n}$, entrambi di altezza $1$, vale $1 - \dfrac{1}{2n}$. Per $n \leq m$ si ha $f_n \leq f_m$, quindi
$$
d_1(f_n, f_m) = \int_{-1}^{1} (f_m - f_n)\,dx = \frac{1}{2n} - \frac{1}{2m} \leq \frac{1}{2n} ,
$$
e la successione è di Cauchy. Per assurdo, esista $f \in C([-1, 1])$ tale che $d_1(f_n, f) \to 0$. Su $[-1, 0]$ ogni $f_n$ è nulla, quindi
$$
\int_{-1}^{0} |f(x)|\,dx \leq d_1(f_n, f) \to 0 .
$$
L'integrale a primo membro non dipende da $n$, quindi è nullo; poiché $|f|$ è continua e non negativa, $f = 0$ su $[-1, 0]$. Sia ora $a \in (0, 1)$. Per $n \geq \dfrac{1}{a}$ si ha $f_n = 1$ su $[a, 1]$, quindi
$$
\int_{a}^{1} |1 - f(x)|\,dx \leq d_1(f_n, f) \to 0 ,
$$
e per lo stesso motivo $f = 1$ su $[a, 1]$. Poiché $a$ è arbitrario, $f = 1$ su $(0, 1]$. Allora $f(0) = 0$ e $\displaystyle\lim_{x \to 0^+} f(x) = 1$, in contraddizione con la continuità di $f$ in $0$.
:::
::::

:::definizione{#compattezza titolo="Compattezza per successioni"}
Uno spazio metrico $(X, d)$ è **compatto** se ogni successione di punti di $X$ ha una sottosuccessione convergente a un punto di $X$. In $\mathbb{R}^n$ sono compatti gli insiemi chiusi e limitati. Ogni spazio metrico compatto è completo; il viceversa non vale, poiché $\mathbb{R}$ è completo e la successione $x_n = n$ non ha sottosuccessioni convergenti. Il teorema delle contrazioni richiede la sola completezza, e per questo si applica anche a spazi non compatti come $\mathbb{R}$ e $C([a, b])$.
:::

## Funzioni continue, lipschitziane e contrazioni

:::definizione{#funzione-continua titolo="Funzione continua fra spazi metrici"}
Siano $(X, d_X)$ e $(Y, d_Y)$ spazi metrici. Una funzione $f : X \to Y$ è **continua** in $x_0 \in X$ se per ogni $\varepsilon > 0$ esiste $\delta > 0$ tale che
$$
d_X(x, x_0) < \delta \implies d_Y(f(x), f(x_0)) < \varepsilon .
$$
È la definizione di Analisi 1 con le distanze al posto dei valori assoluti. Come sulla retta reale, $f$ è continua in $x_0$ se e solo se da $x_n \to x_0$ segue $f(x_n) \to f(x_0)$; in questa forma la continuità permette di scambiare $f$ con il limite di una successione.
:::

:::definizione{#funzione-lipschitziana titolo="Funzione lipschitziana"}
Una funzione $f : X \to Y$ è **lipschitziana** se esiste una costante $L \geq 0$, detta **costante di Lipschitz**, tale che
$$
d_Y(f(x), f(y)) \leq L \, d_X(x, y) \qquad \text{per ogni } x, y \in X .
$$
La condizione limita il fattore di cui $f$ può dilatare le distanze. Una funzione lipschitziana è continua. Infatti, se $L > 0$ e $\varepsilon > 0$, con $\delta = \dfrac{\varepsilon}{L}$ da $d_X(x, x_0) < \delta$ segue $d_Y(f(x), f(x_0)) \leq L \, d_X(x, x_0) < \varepsilon$; se $L = 0$ la funzione è costante. Il viceversa non vale. Per esempio $f(x) = \sqrt{x}$ è continua su $[0, 1]$, ma il rapporto $\dfrac{\sqrt{x} - \sqrt{0}}{x - 0} = \dfrac{1}{\sqrt{x}}$ non è limitato per $x \to 0^+$, quindi nessuna costante $L$ soddisfa la definizione.
:::

:::definizione{#contrazione titolo="Contrazione e punto fisso"}
Sia $(X, d)$ uno spazio metrico. Una funzione $T : X \to X$ è una **contrazione** se è lipschitziana con una costante *minore di* $1$, cioè se esiste $L \in [0, 1)$ tale che
$$
d(T(x), T(y)) \leq L \, d(x, y) \qquad \text{per ogni } x, y \in X .
$$
Un punto $x^* \in X$ è un **punto fisso** di $T$ se $T(x^*) = x^*$. Risolvere un'equazione della forma $x = T(x)$ equivale a cercare un punto fisso di $T$, e in questa forma si scrivono equazioni numeriche, sistemi lineari, equazioni integrali ed equazioni differenziali. Per esempio $T(x) = \dfrac{x}{2} + 1$ è una contrazione di $\mathbb{R}$ con $L = \dfrac{1}{2}$, poiché $|T(x) - T(y)| = \dfrac{1}{2}\,|x - y|$, e il suo punto fisso è $x^* = 2$. Da $x_0 = 0$, applicando $T$ più volte, si ottengono $1$, $\dfrac{3}{2}$, $\dfrac{7}{4}$, $\dfrac{15}{8}$, e a ogni passo la distanza da $2$ si dimezza.
:::

## Il teorema delle contrazioni

::::teorema{#teorema-delle-contrazioni titolo="Teorema delle contrazioni (Banach-Caccioppoli)"}
Siano $(X, d)$ uno spazio metrico **completo** e $T : X \to X$ una **contrazione** con costante $L \in [0, 1)$. Allora:

- $T$ ha un punto fisso $x^* \in X$, ed esso è *unico*;
- per ogni punto iniziale $x_0 \in X$ la successione delle iterate $x_{n+1} = T(x_n)$ converge a $x^*$.

Il teorema dà insieme l'esistenza e l'unicità della soluzione di $x = T(x)$ e un procedimento per calcolarla, detto **metodo delle approssimazioni successive**.

:::dimostrazione
Le distanze fra iterate consecutive sono maggiorate da una progressione geometrica di ragione $L$, e da questo segue che la successione delle iterate è di Cauchy.

Passo 1, iterate consecutive. Per ogni $n \geq 1$,
$$
d(x_{n+1}, x_n) = d(T(x_n), T(x_{n-1})) \leq L \, d(x_n, x_{n-1}) .
$$
Applicando la disuguaglianza $n$ volte si ottiene $d(x_{n+1}, x_n) \leq L^n \, d(x_1, x_0)$.

Passo 2, condizione di Cauchy. Per $m > n$ la disuguaglianza triangolare, applicata lungo le iterate intermedie, e la somma della serie geometrica danno
$$
\begin{aligned}
d(x_m, x_n)
&\leq \sum_{k=n}^{m-1} d(x_{k+1}, x_k)
\leq d(x_1, x_0) \sum_{k=n}^{m-1} L^k \\[4pt]
&\leq d(x_1, x_0) \sum_{k=n}^{\infty} L^k
= \frac{L^n}{1 - L} \, d(x_1, x_0) .
\end{aligned}
$$
Poiché $0 \leq L < 1$, si ha $L^n \to 0$. Quindi per ogni $\varepsilon > 0$ esiste $N$ tale che l'ultimo membro è minore di $\varepsilon$ per $n \geq N$, e $(x_n)$ è di Cauchy.

Passo 3, esistenza. Poiché $X$ è completo, $(x_n)$ converge a un punto $x^* \in X$. La funzione $T$ è lipschitziana, quindi continua, perciò $T(x_n) \to T(x^*)$. D'altra parte $T(x_n) = x_{n+1} \to x^*$. Per l'**unicità del limite**, $T(x^*) = x^*$.

Passo 4, unicità. Se $x^*$ e $y^*$ sono punti fissi di $T$, allora
$$
d(x^*, y^*) = d(T(x^*), T(y^*)) \leq L \, d(x^*, y^*) ,
$$
cioè $(1 - L)\, d(x^*, y^*) \leq 0$. Poiché $1 - L > 0$, segue $d(x^*, y^*) = 0$, quindi $x^* = y^*$.
:::
::::

::::teorema{#stime-dell-errore titolo="Stime dell'errore a priori e a posteriori"}
Nelle ipotesi del teorema delle contrazioni, per ogni $n \geq 1$ valgono la **stima a priori** e la **stima a posteriori**
$$
d(x_n, x^*) \leq \frac{L^n}{1 - L} \, d(x_1, x_0), \qquad
d(x_n, x^*) \leq \frac{L}{1 - L} \, d(x_n, x_{n-1}) .
$$
La prima usa solo l'iterata $x_1$ e permette di stabilire, prima del calcolo, quante iterazioni garantiscono una tolleranza assegnata. La seconda usa le ultime due iterate calcolate, di solito è più precisa e serve come criterio di arresto.

:::dimostrazione
Per la stima a priori si usa la disuguaglianza del passo 2 della dimostrazione del teorema delle contrazioni, valida per $m > n$. Con la disuguaglianza triangolare si ottiene
$$
d(x_n, x^*) \leq d(x_n, x_m) + d(x_m, x^*) \leq \frac{L^n}{1 - L}\, d(x_1, x_0) + d(x_m, x^*) .
$$
Per $m \to +\infty$ con $n$ fissato si ha $d(x_m, x^*) \to 0$, e si ottiene la prima stima. Per la seconda, poiché $x_n = T(x_{n-1})$ e $x^* = T(x^*)$,
$$
d(x_n, x^*) \leq L \, d(x_{n-1}, x^*) \leq L \bigl[ d(x_{n-1}, x_n) + d(x_n, x^*) \bigr] .
$$
Portando a primo membro il termine $L \, d(x_n, x^*)$ si ha $(1 - L)\, d(x_n, x^*) \leq L \, d(x_n, x_{n-1})$, e dividendo per $1 - L > 0$ si ottiene la seconda stima.
:::
::::

:::esempio{titolo="Iterate e stime dell'errore"}
Sia $T(x) = 2 + \dfrac{1}{2}\cos x$ su $\mathbb{R}$, che è completo. Per il teorema di Lagrange $|\cos x - \cos y| \leq |x - y|$, perché $|\sin c| \leq 1$ per ogni $c$; quindi $T$ è una contrazione con $L = \dfrac{1}{2}$ e l'equazione $x = 2 + \dfrac{1}{2}\cos x$ ha **una sola soluzione** $x^*$. Da $x_0 = 0$ si ottiene
$$
x_1 = 2{,}5, \qquad x_2 \approx 1{,}5994, \qquad x_3 \approx 1{,}9857, \qquad x_4 \approx 1{,}7985 .
$$
Poiché $d(x_1, x_0) = \dfrac{5}{2}$, la stima a priori è
$$
|x_n - x^*| \leq \frac{\left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} \cdot \frac{5}{2} = \frac{5}{2^n} ,
$$
quindi l'errore è minore di $10^{-3}$ per $n \geq 13$, dato che $2^{12} = 4096 < 5000 < 8192 = 2^{13}$. La stima a posteriori con $n = 4$ dà $|x_4 - x^*| \leq |x_4 - x_3| \approx 0{,}187$. Il punto fisso è $x^* \approx 1{,}8582$ e l'errore effettivo di $x_4$ è circa $0{,}060$.

::grafico{f="2+cos(x)/2;x" legenda="y = 2 + \dfrac{1}{2}\cos x;y = x" linee="0,0 0,2.5 2.5,2.5 2.5,1.5994 1.5994,1.5994 1.5994,1.9857 1.9857,1.9857 1.9857,1.7985 1.7985,1.7985" punti="1.8582,1.8582,pieno" xmin=-0.4 xmax=3.3 ymin=-0.4 ymax=3.3 uguale=1 titolo="Le iterate da $x_0 = 0$: la spezzata passa dal grafico di $T$ alla bisettrice e si avvolge attorno al punto fisso $x^* \approx 1{,}86$"}
:::

## Le ipotesi del teorema: controesempi

Nessuna delle ipotesi del teorema delle contrazioni si può omettere, come mostrano gli esempi seguenti.

:::esempio{titolo="Spazio non completo"}
Siano $X = (0, 1]$ con la distanza usuale e $T(x) = \dfrac{x}{2}$. La funzione $T$ manda $X$ in sé ed è una contrazione con $L = \dfrac{1}{2}$, ma l'equazione $x = \dfrac{x}{2}$ ha la sola soluzione $x = 0$, che non appartiene a $X$. Quindi $T$ **non ha punti fissi** in $X$. Le iterate $x_n = \dfrac{x_0}{2^n}$ formano una successione di Cauchy il cui limite $0$ non appartiene a $X$, che infatti non è completo.
:::

:::esempio{titolo="Costante di Lipschitz uguale a 1"}
Siano $X = \mathbb{R}$ e $T(x) = x + 1$. Si ha $|T(x) - T(y)| = |x - y|$, quindi la disuguaglianza della definizione è soddisfatta con $L = 1$ e con nessuna costante minore. L'equazione $x = x + 1$ non ha soluzioni, quindi $T$ **non ha punti fissi**. La funzione $T(x) = x$ soddisfa la stessa uguaglianza e ogni punto di $\mathbb{R}$ è un suo punto fisso, quindi con $L = 1$ non è garantita nemmeno l'unicità.
:::

:::attenzione
La condizione $d(T(x), T(y)) < d(x, y)$ per ogni $x \neq y$ è più debole della definizione di contrazione e **non garantisce** l'esistenza del punto fisso. Sia $X = [1, +\infty)$, che è completo perché chiuso in $\mathbb{R}$, e sia $T(x) = x + \dfrac{1}{x}$, che manda $X$ in sé. Per $x \neq y$ in $X$ si ha $xy > 1$, quindi
$$
|T(x) - T(y)| = \left| (x - y) - \frac{x - y}{x y} \right| = |x - y| \left( 1 - \frac{1}{x y} \right) < |x - y| ,
$$
ma l'equazione $x = x + \dfrac{1}{x}$ non ha soluzioni. Il fattore $1 - \dfrac{1}{xy}$ tende a $1$ quando $x$ e $y$ tendono a $+\infty$, quindi nessuna costante $L < 1$ soddisfa la definizione di contrazione.

::grafico{f="x+1/x;x" legenda="y = x + \dfrac{1}{x};y = x" xmin=0 xmax=8.5 ymin=0 ymax=8.5 uguale=1 punti="1,2,pieno" titolo="Su $[1, +\infty)$ il grafico di $T$ si avvicina alla bisettrice senza incontrarla"}
:::

## Criteri con la derivata e contrazioni delle iterate

::::teorema{#criterio-della-derivata titolo="Criterio della derivata"}
Sia $I \subseteq \mathbb{R}$ un intervallo chiuso, limitato o illimitato, e sia $f : I \to \mathbb{R}$ continua su $I$ e derivabile nei punti interni, tale che
$$
\begin{cases}
f(I) \subseteq I \\[4pt]
|f'(x)| \leq L < 1 \ \text{ per ogni } x \text{ interno a } I
\end{cases}
$$
Allora $f$ è una contrazione di $I$ con costante $L$, e l'equazione $x = f(x)$ ha in $I$ una e una sola soluzione, limite delle iterate $x_{n+1} = f(x_n)$ per ogni $x_0 \in I$. La costante più piccola è $L = \sup |f'|$, che si determina con lo studio di $f'$ su $I$. La prima condizione è indipendente dalla seconda. Per esempio $f(x) = \dfrac{x}{2} + 1$ ha derivata $\dfrac{1}{2}$, ma manda $[0, 1]$ in $\left[1, \dfrac{3}{2}\right]$ e non ha punti fissi in $[0, 1]$.

:::dimostrazione
Siano $x, y \in I$ con $x < y$. Per il **teorema di Lagrange** esiste $c \in (x, y)$ tale che $f(y) - f(x) = f'(c)(y - x)$. Poiché $c$ è interno a $I$,
$$
|f(x) - f(y)| = |f'(c)| \, |x - y| \leq L \, |x - y| .
$$
Insieme all'ipotesi $f(I) \subseteq I$, questo prova che $f : I \to I$ è una contrazione. L'intervallo $I$ è un sottoinsieme chiuso di $\mathbb{R}$, che è completo, quindi $I$ è completo. Il **teorema delle contrazioni** dà la tesi.
:::
::::

:::richiamo{titolo="Teorema di Lagrange"}
Se $f$ è continua su $[a, b]$ e derivabile in $(a, b)$, esiste $c \in (a, b)$ tale che $f(b) - f(a) = f'(c)(b - a)$.
:::

:::teorema{#criterio-della-jacobiana titolo="Criterio della jacobiana in ℝⁿ"}
Sia $K \subseteq \mathbb{R}^n$ un insieme chiuso e convesso e sia $F : K \to K$ la restrizione di una funzione di classe $C^1$ su un aperto contenente $K$, con matrice jacobiana $J_F$. Se esiste $L < 1$ tale che
$$
\|J_F(x)\|_\infty = \max_{1 \leq i \leq n} \, \sum_{j=1}^{n} \left| \frac{\partial F_i}{\partial x_j}(x) \right| \leq L \qquad \text{per ogni } x \in K ,
$$
allora $F$ è una contrazione di $(K, d_\infty)$ con costante $L$ e ha in $K$ un unico punto fisso. La quantità $\|A\|_\infty$ è il massimo delle somme dei valori assoluti degli elementi di ciascuna riga di $A$. Con la distanza $d_1$ il criterio vale con le somme per colonne. La dimostrazione, che si omette, applica il teorema di Lagrange a ogni componente di $F$ lungo il segmento che unisce due punti di $K$.
:::

:::esempio{titolo="Una contrazione di ℝ²"}
Sia $F(x, y) = \left( \dfrac{1}{3}\cos y, \ \dfrac{1}{2}\sin x + 1 \right)$ su $\mathbb{R}^2$. La matrice jacobiana è
$$
J_F(x, y) =
\begin{pmatrix}
0 & -\dfrac{1}{3}\sin y \\[8pt]
\dfrac{1}{2}\cos x & 0
\end{pmatrix} ,
$$
e le somme per righe sono $\dfrac{1}{3}|\sin y| \leq \dfrac{1}{3}$ e $\dfrac{1}{2}|\cos x| \leq \dfrac{1}{2}$. Quindi $F$ è una contrazione di $(\mathbb{R}^2, d_\infty)$ con $L = \dfrac{1}{2}$, e il sistema $x = \dfrac{1}{3}\cos y$, $y = \dfrac{1}{2}\sin x + 1$ ha **una sola soluzione**.
:::

::::teorema{#contrazione-delle-iterate titolo="Corollario per le iterate"}
Siano $(X, d)$ uno spazio metrico completo e $T : X \to X$ una funzione tale che, per un intero $m \geq 1$, l'iterata $T^m = T \circ \dots \circ T$ ($m$ volte) è una contrazione. Allora $T$ ha un punto fisso $x^*$, ed esso è unico; inoltre le iterate $x_{n+1} = T(x_n)$ convergono a $x^*$ per ogni $x_0 \in X$. Il corollario si applica a funzioni che non sono contrazioni e che lo diventano dopo alcune composizioni, come gli operatori delle equazioni integrali di Volterra.

:::dimostrazione
Per il teorema delle contrazioni, $T^m$ ha un unico punto fisso $x^*$. Poiché $T^m \circ T = T \circ T^m$,
$$
T^m(T(x^*)) = T(T^m(x^*)) = T(x^*) ,
$$
quindi $T(x^*)$ è un punto fisso di $T^m$. Per l'unicità, $T(x^*) = x^*$. Se $y^*$ è un punto fisso di $T$, applicando $T$ per $m$ volte si ha $T^m(y^*) = y^*$, quindi $y^*$ è un punto fisso di $T^m$ e $y^* = x^*$. Per la convergenza, sia $r \in \{0, 1, \dots, m - 1\}$. I termini $x_{km + r}$, con $k = 0, 1, 2, \dots$, sono le iterate della contrazione $T^m$ a partire da $x_r$, quindi convergono a $x^*$ per $k \to +\infty$. La successione $(x_n)$ è l'unione di queste $m$ sottosuccessioni, tutte convergenti a $x^*$, quindi $x_n \to x^*$.
:::
::::

:::esempio{titolo="Il coseno su ℝ"}
La funzione $T(x) = \cos x$ su $\mathbb{R}$ non è una contrazione. Infatti $T'\!\left(\dfrac{\pi}{2}\right) = -1$, quindi il rapporto $\dfrac{|T(x) - T(y)|}{|x - y|}$ assume valori arbitrariamente vicini a $1$. L'iterata $T^2(x) = \cos(\cos x)$ ha derivata $\sin(\cos x)\,\sin x$. Poiché $\cos x \in [-1, 1]$ e il seno è crescente su $[-1, 1]$, si ha $|\sin(\cos x)| \leq \sin 1$, quindi $|(T^2)'(x)| \leq \sin 1 \approx 0{,}84$. Per il **criterio della derivata** $T^2$ è una contrazione di $\mathbb{R}$, e per il corollario l'equazione $x = \cos x$ ha **una sola soluzione** reale, $x^* \approx 0{,}7391$.
:::

## Applicazioni: equazioni numeriche e sistemi lineari

:::esempio{titolo="Approssimazioni successive per un'equazione algebrica"}
L'equazione $x^3 + 4x - 1 = 0$ si riscrive nella forma $x = f(x)$ con $f(x) = \dfrac{1 - x^3}{4}$. Sull'intervallo chiuso $I = \left[0, \dfrac{1}{2}\right]$ la funzione $f$ è decrescente, quindi $f(I) = \left[\dfrac{7}{32}, \dfrac{1}{4}\right] \subseteq I$. La derivata è $f'(x) = -\dfrac{3x^2}{4}$ e su $I$ risulta $|f'(x)| \leq \dfrac{3}{16}$. Per il **criterio della derivata** $f$ è una contrazione di $I$ con $L = \dfrac{3}{16}$, quindi l'equazione ha in $I$ una sola soluzione $x^*$. Da $x_0 = 0$ si ottiene
$$
x_1 = 0{,}25, \qquad x_2 \approx 0{,}24609, \qquad x_3 \approx 0{,}24627 .
$$
La stima a posteriori dà
$$
|x_3 - x^*| \leq \frac{L}{1 - L}\,|x_3 - x_2| \approx \frac{3}{13} \cdot 0{,}00018 \approx 0{,}00004 .
$$
La forma $x = f(x)$ di un'equazione non è unica. La stessa equazione, scritta come $x = 1 - x^3 - 3x$, porta a una funzione con $|f'(x)| = 3x^2 + 3 \geq 3$, che non è una contrazione su alcun intervallo.
:::

::::teorema{#sistemi-lineari titolo="Sistemi lineari in forma di punto fisso"}
Siano $A = (a_{ij})$ una matrice $n \times n$ e $b \in \mathbb{R}^n$. Se
$$
L = \|A\|_\infty = \max_{1 \leq i \leq n} \, \sum_{j=1}^{n} |a_{ij}| < 1 ,
$$
allora $T(x) = Ax + b$ è una contrazione di $(\mathbb{R}^n, d_\infty)$ con costante $L$. Di conseguenza il sistema lineare $x = Ax + b$ ha una e una sola soluzione, limite delle iterate di $T$ a partire da un qualunque vettore iniziale. Il criterio garantisce la risolubilità del sistema senza calcolare determinanti.

:::dimostrazione
Siano $x, y \in \mathbb{R}^n$. La componente $i$-esima di $T(x) - T(y) = A(x - y)$ è $\displaystyle\sum_{j=1}^{n} a_{ij}(x_j - y_j)$. Poiché $|x_j - y_j| \leq d_\infty(x, y)$ per ogni $j$,
$$
\left| \sum_{j=1}^{n} a_{ij}(x_j - y_j) \right|
\leq \left( \sum_{j=1}^{n} |a_{ij}| \right) d_\infty(x, y)
\leq L \, d_\infty(x, y) .
$$
Passando al massimo su $i$ si ottiene $d_\infty(T(x), T(y)) \leq L \, d_\infty(x, y)$. Lo spazio $(\mathbb{R}^n, d_\infty)$ è completo, quindi il **teorema delle contrazioni** dà la tesi.
:::
::::

:::esempio{titolo="Un sistema lineare 2 × 2"}
Nel sistema
$$
\begin{cases}
x = \dfrac{1}{2}\,y + 1 \\[8pt]
y = \dfrac{1}{4}\,x + 1
\end{cases}
$$
le somme per righe dei coefficienti sono $\dfrac{1}{2}$ e $\dfrac{1}{4}$, quindi $L = \dfrac{1}{2}$. Da $P_0 = (0, 0)$ le iterate sono
$$
P_1 = (1, 1), \qquad P_2 = \left( \frac{3}{2}, \frac{5}{4} \right), \qquad P_3 = \left( \frac{13}{8}, \frac{11}{8} \right) .
$$
La soluzione esatta, calcolata per sostituzione, è $P^* = \left( \dfrac{12}{7}, \dfrac{10}{7} \right)$. Poiché $d_\infty(P_1, P_0) = 1$, la stima a priori dà $d_\infty(P_3, P^*) \leq \dfrac{1}{4}$; l'errore effettivo è $\dfrac{12}{7} - \dfrac{13}{8} = \dfrac{5}{56}$.
:::

## Applicazioni: equazioni integrali

In un'equazione integrale l'incognita è una funzione $y$ che compare sotto il segno di integrale. Lo spazio in cui si lavora è $C([a, b])$ con la distanza del sup, che è completo.

::::teorema{#equazione-di-fredholm titolo="Equazione integrale di Fredholm"}
Siano $g \in C([a, b])$, $K$ una funzione continua sul quadrato $[a, b] \times [a, b]$, $M = \max |K|$ e $\lambda \in \mathbb{R}$. Se
$$
|\lambda| \, M \, (b - a) < 1 ,
$$
l'**equazione di Fredholm**
$$
y(x) = g(x) + \lambda \int_a^b K(x, t)\, y(t)\,dt, \qquad x \in [a, b],
$$
ha una e una sola soluzione $y \in C([a, b])$. Essa è il limite uniforme delle iterate $y_{n+1} = T(y_n)$, dove $T(y)$ è il secondo membro dell'equazione, a partire da una qualunque $y_0 \in C([a, b])$.

:::dimostrazione
Per $y \in C([a, b])$ sia $T(y)$ la funzione definita dal secondo membro; le soluzioni continue dell'equazione sono i punti fissi di $T$. La funzione $T(y)$ è continua. Infatti $K$ è uniformemente continua sul quadrato per il teorema di Heine-Cantor. Fissato $\varepsilon > 0$ esiste quindi $\delta > 0$ tale che $|K(x, t) - K(x', t)| < \varepsilon$ per $|x - x'| < \delta$ e per ogni $t$, e allora
$$
\left| \int_a^b \bigl[ K(x, t) - K(x', t) \bigr]\, y(t)\,dt \right| \leq \varepsilon \, (b - a)\, \|y\|_\infty .
$$
Poiché anche $g$ è continua, $T(y)$ è continua e $T$ manda $C([a, b])$ in sé. Per $y, z \in C([a, b])$ e per ogni $x \in [a, b]$,
$$
|T(y)(x) - T(z)(x)|
\leq |\lambda| \int_a^b |K(x, t)|\,|y(t) - z(t)|\,dt
\leq |\lambda| \, M \, (b - a)\, d_\infty(y, z) .
$$
Passando al massimo su $x$ si ottiene $d_\infty(T(y), T(z)) \leq L\, d_\infty(y, z)$ con $L = |\lambda| \, M \, (b - a) < 1$. Poiché $(C([a, b]), d_\infty)$ è completo, il **teorema delle contrazioni** dà la tesi, e la convergenza rispetto a $d_\infty$ è la convergenza uniforme.
:::
::::

:::esempio{titolo="Un'equazione di Fredholm e le sue prime iterate"}
Nell'equazione
$$
y(x) = x + \frac{1}{2}\int_0^1 x\,t\,y(t)\,dt, \qquad x \in [0, 1] ,
$$
si ha $K(x, t) = x t$, $M = 1$, $\lambda = \dfrac{1}{2}$ e $b - a = 1$, quindi $L = \dfrac{1}{2}$ e la soluzione esiste ed è unica. Da $y_0 = 0$ si ottiene
$$
y_1(x) = x, \qquad
y_2(x) = x + \frac{x}{2}\int_0^1 t^2\,dt = \frac{7}{6}\,x, \qquad
y_3(x) = \frac{43}{36}\,x .
$$
Per la soluzione esatta si pone $c = \displaystyle\int_0^1 t\,y(t)\,dt$, che è un numero. L'equazione diventa $y(x) = \left(1 + \dfrac{c}{2}\right) x$, e sostituendo nella definizione di $c$ si ha $c = \dfrac{1}{3}\left(1 + \dfrac{c}{2}\right)$, da cui $c = \dfrac{2}{5}$ e $y(x) = \dfrac{6}{5}\,x$. I coefficienti $1$, $\dfrac{7}{6} \approx 1{,}167$, $\dfrac{43}{36} \approx 1{,}194$ delle iterate si avvicinano a $\dfrac{6}{5} = 1{,}2$.
:::

::::teorema{#equazione-di-volterra titolo="Equazione integrale di Volterra"}
Siano $g \in C([a, b])$, $K$ una funzione continua sul quadrato $[a, b] \times [a, b]$, $M = \max|K|$ e $\lambda \in \mathbb{R}$. L'**equazione di Volterra**
$$
y(x) = g(x) + \lambda \int_a^x K(x, t)\, y(t)\,dt, \qquad x \in [a, b],
$$
ha una e una sola soluzione $y \in C([a, b])$ per *ogni* valore di $\lambda$, limite uniforme delle iterate. Rispetto all'equazione di Fredholm l'estremo superiore di integrazione è la variabile $x$, e non è richiesta alcuna condizione su $\lambda$, $M$ e $b - a$.

:::dimostrazione
Sia $T(y)$ la funzione definita dal secondo membro. Essa è continua come nel caso di Fredholm; nella differenza $T(y)(x) - T(y)(x')$ compare in più l'integrale fra $x'$ e $x$, maggiorato da $|\lambda| \, M \, \|y\|_\infty \, |x - x'|$. In generale $T$ non è una contrazione, e si prova che lo è una sua iterata. Per $y, z \in C([a, b])$, $x \in [a, b]$ e $m \geq 1$ vale
$$
|T^m(y)(x) - T^m(z)(x)| \leq \frac{(|\lambda| M)^m \, (x - a)^m}{m!}\; d_\infty(y, z) .
$$
La disuguaglianza si dimostra per induzione su $m$. Per $m = 1$,
$$
|T(y)(x) - T(z)(x)| \leq |\lambda| \int_a^x M \, |y(t) - z(t)|\,dt \leq |\lambda| M \,(x - a)\, d_\infty(y, z) .
$$
Se la disuguaglianza vale per $m$, allora
$$
\begin{aligned}
|T^{m+1}(y)(x) - T^{m+1}(z)(x)|
&\leq |\lambda| M \int_a^x |T^m(y)(t) - T^m(z)(t)|\,dt \\[4pt]
&\leq |\lambda| M \int_a^x \frac{(|\lambda| M)^m (t - a)^m}{m!}\,dt \; d_\infty(y, z) \\[4pt]
&= \frac{(|\lambda| M)^{m+1} (x - a)^{m+1}}{(m+1)!}\; d_\infty(y, z) .
\end{aligned}
$$
Passando al massimo su $x \in [a, b]$,
$$
d_\infty(T^m(y), T^m(z)) \leq \frac{\bigl[ |\lambda| M (b - a) \bigr]^m}{m!}\; d_\infty(y, z) .
$$
Poiché $\dfrac{c^m}{m!} \to 0$ per ogni $c \geq 0$, esiste $m$ per cui il coefficiente è minore di $1$, e per tale $m$ l'iterata $T^m$ è una contrazione. Il **corollario per le iterate** dà la tesi.
:::
::::

:::esempio{titolo="Un'equazione di Volterra e la funzione esponenziale"}
Nell'equazione
$$
y(x) = 1 + \int_0^x y(t)\,dt, \qquad x \in [0, b] ,
$$
le iterate $y_{n+1}(x) = 1 + \displaystyle\int_0^x y_n(t)\,dt$ a partire da $y_0 = 1$ sono
$$
y_1(x) = 1 + x, \qquad
y_2(x) = 1 + x + \frac{x^2}{2}, \qquad
y_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} ,
$$
cioè le somme parziali della serie esponenziale. Esse convergono uniformemente su $[0, b]$ a $y(x) = e^x$, che è la soluzione, poiché $1 + \displaystyle\int_0^x e^t\,dt = e^x$. Derivando l'equazione si ottiene $y' = y$ e ponendo $x = 0$ si ottiene $y(0) = 1$, quindi l'equazione integrale equivale al problema di Cauchy $y' = y$, $y(0) = 1$.
:::

:::osservazione
Il problema di Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ equivale all'equazione integrale $y(x) = y_0 + \displaystyle\int_{x_0}^{x} f(t, y(t))\,dt$, che ha la struttura di un'equazione di Volterra con una dipendenza da $y$ in generale non lineare. Nel capitolo sul teorema di Cauchy il teorema delle contrazioni, applicato all'operatore definito dal secondo membro su una palla chiusa di $C([x_0 - \delta, x_0 + \delta])$, dà l'esistenza e l'unicità locale della soluzione.
:::
