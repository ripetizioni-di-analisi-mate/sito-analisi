---
titolo: "Teorema di Cauchy: esistenza, unicità e dipendenza continua"
sommario: Il problema di Cauchy in forma integrale, il teorema di esistenza e unicità locale dimostrato con il teorema delle contrazioni, le iterate di Picard, il pennello di Peano, la soluzione massimale, l'esistenza globale, il lemma di Gronwall e la dipendenza continua dai dati.
---

## Problema di Cauchy e formulazione integrale

:::definizione{#problema-di-cauchy-e-soluzione titolo="Problema di Cauchy e soluzione"}
Siano $A \subseteq \mathbb{R}^2$, $f : A \to \mathbb{R}$ una funzione continua e $(x_0, y_0) \in A$. Una **soluzione** del problema di Cauchy
$$
\begin{cases}
y' = f(x, y) \\[4pt]
y(x_0) = y_0
\end{cases}
$$
è una funzione $y : I \to \mathbb{R}$, derivabile su un intervallo $I$ che contiene $x_0$, tale che $y(x_0) = y_0$ e tale che $(x, y(x)) \in A$ e $y'(x) = f(x, y(x))$ per ogni $x \in I$. L'intervallo $I$ fa parte della soluzione. Il capitolo sulle equazioni differenziali ha fornito i metodi per calcolare le soluzioni di alcune classi di equazioni. Questo capitolo stabilisce, senza risolvere l'equazione, se una soluzione esiste, se è unica, su quale intervallo è definita e come cambia quando cambiano i dati. Per esempio il problema $y' = y^2$, $y(0) = 1$ ha la soluzione $y(x) = \dfrac{1}{1 - x}$ sull'intervallo $(-\infty, 1)$. La funzione $f(x, y) = y^2$ è definita su tutto il piano, mentre la soluzione non è definita su tutto $\mathbb{R}$.
:::

:::definizione{#sistemi-e-ordine-n titolo="Sistemi del primo ordine ed equazioni di ordine n"}
Un **sistema del primo ordine** in forma vettoriale è un problema
$$
\begin{cases}
Y' = F(x, Y) \\[4pt]
Y(x_0) = Y_0
\end{cases}
$$
in cui l'incognita è la funzione vettoriale $Y(x) = (y_1(x), \dots, y_n(x))$ e $F : A \to \mathbb{R}^n$ è continua su $A \subseteq \mathbb{R} \times \mathbb{R}^n$. Un'equazione di ordine $n$ in forma normale, $y^{(n)} = g\bigl(x, y, y', \dots, y^{(n-1)}\bigr)$, con le condizioni iniziali $y(x_0) = c_0$, $y'(x_0) = c_1$, $\dots$, $y^{(n-1)}(x_0) = c_{n-1}$, si riduce a un sistema del primo ordine con le incognite $y_1 = y$, $y_2 = y'$, $\dots$, $y_n = y^{(n-1)}$:
$$
\begin{cases}
y_1' = y_2 \\[2pt]
\ \ \vdots \\[2pt]
y_{n-1}' = y_n \\[4pt]
y_n' = g(x, y_1, \dots, y_n)
\end{cases}
\qquad
Y(x_0) = (c_0, c_1, \dots, c_{n-1}) .
$$
La funzione $y$ risolve l'equazione di ordine $n$ *se e solo se* $Y = \bigl(y, y', \dots, y^{(n-1)}\bigr)$ risolve il sistema. Perciò i teoremi sui sistemi del primo ordine valgono per le equazioni di ogni ordine. Per l'equazione del pendolo $y'' = -\sin y$ con $y(0) = c_0$ e $y'(0) = c_1$ il sistema è $y_1' = y_2$, $y_2' = -\sin y_1$, cioè $F(x, y_1, y_2) = (y_2, -\sin y_1)$ e $Y_0 = (c_0, c_1)$.
:::

::::teorema{#lemma-di-volterra titolo="Lemma di Volterra: formulazione integrale"}
Siano $f : A \to \mathbb{R}$ continua, $I$ un intervallo che contiene $x_0$ e $y : I \to \mathbb{R}$ una funzione con $(x, y(x)) \in A$ per ogni $x \in I$. Le due affermazioni seguenti sono equivalenti.

- La funzione $y$ è derivabile su $I$ e risolve il problema di Cauchy $y' = f(x, y)$, $y(x_0) = y_0$.
- La funzione $y$ è continua su $I$ e soddisfa l'**equazione integrale di Volterra**
$$
y(x) = y_0 + \int_{x_0}^{x} f(t, y(t))\,dt \qquad \text{per ogni } x \in I .
$$

L'equazione integrale contiene la condizione iniziale e richiede soltanto la continuità di $y$. Le soluzioni del problema di Cauchy sono quindi i punti fissi dell'operatore che a una funzione continua $u$ associa la funzione $y_0 + \displaystyle\int_{x_0}^{x} f(t, u(t))\,dt$, e questa lettura permette di applicare il teorema delle contrazioni. Per esempio il problema $y' = y$, $y(0) = 1$ equivale a $y(x) = 1 + \displaystyle\int_0^x y(t)\,dt$, e la funzione $e^x$ soddisfa l'equazione perché $1 + \displaystyle\int_0^x e^t\,dt = 1 + (e^x - 1) = e^x$.

:::dimostrazione
Sia $y$ una soluzione del problema di Cauchy. La funzione $y$ è derivabile, quindi continua, e la funzione $t \mapsto f(t, y(t))$ è continua su $I$ perché è composta di funzioni continue. Poiché $y'(t) = f(t, y(t))$, la derivata $y'$ è continua, e per la formula fondamentale del calcolo integrale
$$
y(x) - y(x_0) = \int_{x_0}^{x} y'(t)\,dt = \int_{x_0}^{x} f(t, y(t))\,dt .
$$
Poiché $y(x_0) = y_0$, si ottiene l'equazione integrale. Viceversa, sia $y$ continua su $I$ e soluzione dell'equazione integrale. La funzione $t \mapsto f(t, y(t))$ è continua su $I$, quindi per il teorema fondamentale del calcolo integrale la funzione integrale $x \mapsto \displaystyle\int_{x_0}^{x} f(t, y(t))\,dt$ è derivabile e la sua derivata in $x$ vale $f(x, y(x))$. Perciò $y$ è derivabile e $y'(x) = f(x, y(x))$ per ogni $x \in I$. Per $x = x_0$ l'integrale è nullo, quindi $y(x_0) = y_0$.
:::
::::

:::osservazione
Il lemma vale con la stessa dimostrazione per i sistemi. La funzione vettoriale $Y$ risolve $Y' = F(x, Y)$, $Y(x_0) = Y_0$ se e solo se è continua e $Y(x) = Y_0 + \displaystyle\int_{x_0}^{x} F(t, Y(t))\,dt$, dove l'integrale si calcola componente per componente.
:::

## Funzioni lipschitziane rispetto a y

:::definizione{#lipschitz-rispetto-a-y titolo="Funzione lipschitziana rispetto a y"}
Una funzione $f : A \to \mathbb{R}$, con $A \subseteq \mathbb{R}^2$, è **lipschitziana rispetto a $y$** in $A$, uniformemente rispetto a $x$, se esiste una costante $L \geq 0$ tale che
$$
|f(x, y_1) - f(x, y_2)| \leq L\,|y_1 - y_2| \qquad \text{per ogni } (x, y_1),\ (x, y_2) \in A .
$$
Il numero $L$ è una **costante di Lipschitz**. Se $A$ è aperto, $f$ è **localmente lipschitziana rispetto a $y$** in $A$ se ogni punto di $A$ è il centro di un rettangolo chiuso contenuto in $A$ nel quale $f$ è lipschitziana rispetto a $y$, con una costante che può dipendere dal rettangolo. La condizione confronta i valori di $f$ in due punti con la stessa ascissa. I rapporti incrementali rispetto a $y$ sono quindi limitati da $L$, con la stessa costante per tutti i valori di $x$. Per esempio $f(x, y) = x^2 + 3y$ è lipschitziana rispetto a $y$ in $\mathbb{R}^2$ con $L = 3$, perché $|f(x, y_1) - f(x, y_2)| = 3\,|y_1 - y_2|$.
:::

::::teorema{#criterio-derivata-parziale titolo="Criterio della derivata parziale limitata"}
Sia $f$ definita nel rettangolo $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$. Se la derivata parziale $\dfrac{\partial f}{\partial y}$ esiste in ogni punto di $R$ e soddisfa $\left|\dfrac{\partial f}{\partial y}(x, y)\right| \leq L$ in $R$, allora $f$ è **lipschitziana rispetto a $y$** in $R$ con costante $L$. In particolare, se $f$ e $\dfrac{\partial f}{\partial y}$ sono continue in un aperto $A$, allora $f$ è localmente lipschitziana rispetto a $y$ in $A$. Infatti su ogni rettangolo chiuso contenuto in $A$ la funzione continua $\left|\dfrac{\partial f}{\partial y}\right|$ ha massimo per il teorema di Weierstrass, e questo massimo è una costante di Lipschitz. Negli esercizi l'ipotesi si verifica con questo criterio, calcolando $\dfrac{\partial f}{\partial y}$ e maggiorandone il valore assoluto.

:::dimostrazione
Siano $(x, y_1)$ e $(x, y_2)$ due punti di $R$ con $y_1 < y_2$. La funzione di una variabile $\varphi(y) = f(x, y)$ è derivabile nell'intervallo $[y_1, y_2]$, con $\varphi'(y) = \dfrac{\partial f}{\partial y}(x, y)$. Per il **teorema di Lagrange** esiste $\xi \in (y_1, y_2)$ tale che
$$
f(x, y_2) - f(x, y_1) = \frac{\partial f}{\partial y}(x, \xi)\,(y_2 - y_1) .
$$
Poiché $(x, \xi) \in R$, il valore assoluto della derivata è al più $L$, quindi $|f(x, y_2) - f(x, y_1)| \leq L\,|y_2 - y_1|$.
:::
::::

:::esempio{titolo="Lipschitziana in un rettangolo, non in una striscia"}
Sia $f(x, y) = x^2 + y^2$. Nel rettangolo $[-1, 1] \times [-1, 1]$ si ha $\left|\dfrac{\partial f}{\partial y}\right| = 2|y| \leq 2$, quindi $f$ è lipschitziana rispetto a $y$ con $L = 2$. Nella striscia $[-1, 1] \times \mathbb{R}$ il rapporto
$$
\frac{|f(x, y) - f(x, 0)|}{|y - 0|} = |y|
$$
è illimitato, quindi nessuna costante $L$ soddisfa la definizione. La funzione è localmente lipschitziana rispetto a $y$ in $\mathbb{R}^2$, ma non lo è globalmente.
:::

:::esempio{titolo="Lipschitziana senza essere derivabile"}
La funzione $f(x, y) = |y|$ soddisfa $\bigl|\,|y_1| - |y_2|\,\bigr| \leq |y_1 - y_2|$ per la disuguaglianza triangolare, quindi è lipschitziana rispetto a $y$ in $\mathbb{R}^2$ con $L = 1$, pur non essendo derivabile rispetto a $y$ nei punti con $y = 0$. Il criterio della derivata parziale è una condizione *sufficiente*, non necessaria.
:::

:::attenzione
Una funzione continua può non essere lipschitziana. Per $f(x, y) = \sqrt{|y|}$ e $y > 0$ il rapporto incrementale tra i punti $(x, y)$ e $(x, 0)$ vale
$$
\frac{\sqrt{y} - 0}{y - 0} = \frac{1}{\sqrt{y}} \xrightarrow[y \to 0^+]{} +\infty ,
$$
quindi $f$ **non è lipschitziana** rispetto a $y$ in alcun rettangolo che contiene punti con $y = 0$. Lo stesso accade per $f(x, y) = y^{\frac{2}{3}}$, per la quale il rapporto vale $y^{-\frac{1}{3}}$. In un rettangolo contenuto nel semipiano $y \geq c$, con $c > 0$, entrambe le funzioni sono lipschitziane. Per la prima, infatti, $\left|\dfrac{\partial f}{\partial y}\right| = \dfrac{1}{2\sqrt{y}} \leq \dfrac{1}{2\sqrt{c}}$.

::grafico{f="sqrt(abs(x));abs(x)" legenda="f = \sqrt{|y|};f = |y|" nomi="y,f" xmin=-2 xmax=2 ymin=-0.4 ymax=2 uguale=1 titolo="$\sqrt{|y|}$ (in colore) ha tangente verticale in $y = 0$, quindi i suoi rapporti incrementali sono illimitati; $|y|$ (tratteggiata) ha un punto angoloso, ma i suoi rapporti incrementali sono compresi tra $-1$ e $1$"}
:::

## Teorema di esistenza e unicità locale

:::richiamo{titolo="Teorema delle contrazioni"}
Siano $(X, d)$ uno spazio metrico completo e $T : X \to X$ una funzione tale che $d(T(x), T(y)) \leq L\,d(x, y)$ per ogni $x, y \in X$, con $L \in [0, 1)$. Allora $T$ ha un unico punto fisso $x^* \in X$, e per ogni $x_0 \in X$ le iterate $x_{n+1} = T(x_n)$ convergono a $x^*$.
:::

:::richiamo{titolo="Completezza dello spazio delle funzioni continue"}
Lo spazio $C([\alpha, \beta])$ delle funzioni continue su $[\alpha, \beta]$, con la distanza del sup $d_\infty(u, v) = \|u - v\|_\infty = \displaystyle\max_{[\alpha, \beta]} |u - v|$, è uno spazio metrico completo. Un sottoinsieme chiuso di uno spazio metrico completo, con la stessa distanza, è completo.
:::

::::teorema{#cauchy-lipschitz titolo="Teorema di Cauchy-Lipschitz: esistenza e unicità locale"}
Sia $f$ continua nel rettangolo $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$ e lipschitziana rispetto a $y$ in $R$ con costante $L$. Siano $M = \displaystyle\max_R |f|$ e $\delta > 0$ un numero tale che
$$
\begin{cases}
\delta \leq a \\[4pt]
M\delta \leq b \\[4pt]
L\delta < 1
\end{cases}
$$
Allora il problema di Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ ha **una e una sola soluzione** definita sull'intervallo $I_\delta = [x_0 - \delta, x_0 + \delta]$. Se $M > 0$, le prime due condizioni equivalgono a $\delta \leq \min\left\{a, \dfrac{b}{M}\right\}$. La prima condizione mantiene $x$ nella base del rettangolo. La seconda mantiene il grafico nel rettangolo, perché una soluzione ha pendenza $|y'| \leq M$ e quindi su $I_\delta$ si allontana da $y_0$ al più di $M\delta$. La terza rende l'operatore integrale una contrazione. Il teorema, detto anche di Picard-Lindelöf, assicura che il problema ha senso prima di ogni calcolo e fornisce un intervallo esplicito su cui la soluzione esiste.

:::dimostrazione
Il problema si scrive come equazione di punto fisso per un operatore integrale, al quale si applica il **teorema delle contrazioni**.

*Primo passo, lo spazio.* Sia $X$ l'insieme delle funzioni $u \in C(I_\delta)$ tali che $|u(x) - y_0| \leq b$ per ogni $x \in I_\delta$, con la distanza $d_\infty$. L'insieme $X$ contiene la funzione costante $y_0$. Se una successione $(u_n)$ di elementi di $X$ converge uniformemente a $u$, allora per ogni $x$ si passa al limite nella disuguaglianza $|u_n(x) - y_0| \leq b$ e si ottiene $|u(x) - y_0| \leq b$. Quindi $X$ è chiuso in $C(I_\delta)$, perciò è completo. Poiché $\delta \leq a$, il grafico di ogni $u \in X$ è contenuto in $R$.

*Secondo passo, l'operatore.* Per $u \in X$ si definisce
$$
(Tu)(x) = y_0 + \int_{x_0}^{x} f(t, u(t))\,dt , \qquad x \in I_\delta .
$$
La funzione $t \mapsto f(t, u(t))$ è continua su $I_\delta$, quindi $Tu$ è continua. Inoltre, poiché $|f| \leq M$ in $R$ e $M\delta \leq b$,
$$
|(Tu)(x) - y_0| \leq \left| \int_{x_0}^{x} |f(t, u(t))|\,dt \right| \leq M\,|x - x_0| \leq M\delta \leq b .
$$
Perciò $Tu \in X$, cioè $T$ manda $X$ in sé.

*Terzo passo, la contrazione.* Siano $u, v \in X$ e $x \in I_\delta$. Poiché $f$ è lipschitziana rispetto a $y$ in $R$,
$$
\begin{aligned}
|(Tu)(x) - (Tv)(x)|
&\leq \left| \int_{x_0}^{x} |f(t, u(t)) - f(t, v(t))|\,dt \right| \\[4pt]
&\leq L \left| \int_{x_0}^{x} |u(t) - v(t)|\,dt \right| \\[4pt]
&\leq L\,|x - x_0|\,\|u - v\|_\infty \leq L\delta\,\|u - v\|_\infty .
\end{aligned}
$$
Prendendo il massimo su $x \in I_\delta$ si ottiene $d_\infty(Tu, Tv) \leq L\delta\,d_\infty(u, v)$. Poiché $L\delta < 1$, l'operatore $T$ è una contrazione di costante $L\delta$, dove $L$ è la costante di Lipschitz di $f$.

*Quarto passo, la conclusione.* Per il teorema delle contrazioni $T$ ha un unico punto fisso $y \in X$. Una funzione definita su $I_\delta$ con il grafico in $R$ appartiene a $X$ se e solo se è continua. Per il **lemma di Volterra**, una tale funzione è soluzione del problema di Cauchy se e solo se è un punto fisso di $T$ in $X$. Quindi il punto fisso $y$ è una soluzione, ed è l'unica.
:::
::::

::::teorema{#intervallo-di-esistenza titolo="L'intervallo di esistenza non dipende dalla costante di Lipschitz"}
Nelle ipotesi del teorema di Cauchy-Lipschitz, la tesi vale per ogni $\delta > 0$ che soddisfa le sole condizioni $\delta \leq a$ e $M\delta \leq b$. In particolare, se $M > 0$, la soluzione esiste ed è unica sull'intervallo $I_\delta$ con
$$
\delta = \min\left\{a, \frac{b}{M}\right\} .
$$
La condizione $L\delta < 1$ serve soltanto a ottenere una contrazione rispetto alla distanza del sup. La dimostrazione la elimina misurando le funzioni con una distanza pesata.

:::dimostrazione
Se $L = 0$ la condizione $L\delta < 1$ è soddisfatta, e la tesi è il teorema precedente. Sia $L > 0$. Sullo stesso insieme $X$ si considera la distanza pesata
$$
d_*(u, v) = \max_{x \in I_\delta} \, e^{-2L|x - x_0|}\,|u(x) - v(x)| .
$$
Le proprietà di distanza seguono da quelle del valore assoluto, perché il peso è positivo. Poiché $e^{-2L\delta} \leq e^{-2L|x - x_0|} \leq 1$ su $I_\delta$, vale
$$
e^{-2L\delta}\,d_\infty(u, v) \leq d_*(u, v) \leq d_\infty(u, v) .
$$
Una successione di Cauchy rispetto a $d_*$ è quindi di Cauchy rispetto a $d_\infty$, perciò converge in $(X, d_\infty)$ a una funzione $u \in X$, e per la seconda disuguaglianza converge a $u$ anche rispetto a $d_*$. Dunque $(X, d_*)$ è completo. I primi due passi della dimostrazione precedente non usano la condizione $L\delta < 1$, quindi $T$ manda $X$ in sé. Siano $u, v \in X$. Dalla definizione di $d_*$ segue $|u(t) - v(t)| \leq e^{2L|t - x_0|}\,d_*(u, v)$, perciò
$$
\begin{aligned}
|(Tu)(x) - (Tv)(x)|
&\leq L \left| \int_{x_0}^{x} |u(t) - v(t)|\,dt \right| \\[4pt]
&\leq L\,d_*(u, v) \left| \int_{x_0}^{x} e^{2L|t - x_0|}\,dt \right| \\[4pt]
&= L\,d_*(u, v)\,\frac{e^{2L|x - x_0|} - 1}{2L}
\leq \frac{1}{2}\,e^{2L|x - x_0|}\,d_*(u, v) .
\end{aligned}
$$
Moltiplicando per $e^{-2L|x - x_0|}$ e prendendo il massimo su $I_\delta$ si ottiene $d_*(Tu, Tv) \leq \dfrac{1}{2}\,d_*(u, v)$. Quindi $T$ è una contrazione di costante $\dfrac{1}{2}$ nello spazio completo $(X, d_*)$, e il quarto passo della dimostrazione precedente dà la tesi.
:::
::::

:::esempio{titolo="Calcolo dell'intervallo di esistenza"}
Per il problema $y' = x^2 + y^2$, $y(0) = 0$ si sceglie il rettangolo $R = [-1, 1] \times [-1, 1]$, cioè $a = b = 1$. Il massimo di $|f|$ si raggiunge nei vertici e vale $M = 2$; inoltre $\left|\dfrac{\partial f}{\partial y}\right| = 2|y| \leq 2$, quindi $L = 2$. Le condizioni $\delta \leq 1$ e $2\delta \leq 1$ danno $\delta = \min\left\{1, \dfrac{1}{2}\right\} = \dfrac{1}{2}$, perciò la soluzione **esiste ed è unica** su $\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$. Con $\delta = \dfrac{1}{2}$ si ha $L\delta = 1$, quindi il teorema di Cauchy-Lipschitz si applica per ogni $\delta < \dfrac{1}{2}$, mentre il valore $\delta = \dfrac{1}{2}$ è coperto dal teorema sull'intervallo di esistenza. Con un rettangolo di semialtezza $b$ e $a = 1$ si ha $M = 1 + b^2$ e $\dfrac{b}{M} = \dfrac{b}{1 + b^2} \leq \dfrac{1}{2}$, con uguaglianza per $b = 1$. Quindi, con $a = 1$, nessun'altra semialtezza dà un intervallo più ampio. Un rettangolo con una base diversa può dare un valore di $\delta$ maggiore.

::grafico{f="(abs(x)<=1)?(x^3/3+x^7/63):NaN;2*x;-2*x" legenda="y = y₂(x), seconda iterata di Picard;y = 2x;y = -2x" area="2*abs(x);-2*abs(x);-0.5;0.5" linee="-1,-1 1,-1 1,1 -1,1 -1,-1" segmenti="0.5,-1,0.5,1;-0.5,-1,-0.5,1" etichette="0.58,0.84,x = δ;-0.98,0.84,x = −δ;1.1,1.12,R" xmin=-1.7 xmax=1.7 ymin=-1.45 ymax=1.45 uguale=1 titolo="Il rettangolo $R$ con $a = b = 1$ e le rette di pendenza $\pm M = \pm 2$: il grafico della soluzione resta nella regione colorata, che esce da $R$ per $|x| = \dfrac{b}{M} = \dfrac{1}{2}$"}
:::

:::osservazione
Il teorema si usa di solito in due forme. Se $f$ è continua e localmente lipschitziana rispetto a $y$ in un aperto $A$, in particolare se $f$ e $\dfrac{\partial f}{\partial y}$ sono continue in $A$, allora per ogni $(x_0, y_0) \in A$ esiste $\delta > 0$ tale che il problema di Cauchy ha una e una sola soluzione su $I_\delta$. Infatti il teorema si applica in un rettangolo di centro $(x_0, y_0)$ contenuto in $A$. Questo è l'enunciato usato nel capitolo sulle equazioni differenziali. Per i sistemi $Y' = F(x, Y)$ valgono lo stesso enunciato e la stessa dimostrazione, con la norma euclidea di $\mathbb{R}^n$ al posto del valore assoluto e con l'ipotesi $\|F(x, Y_1) - F(x, Y_2)\| \leq L\,\|Y_1 - Y_2\|$, che è soddisfatta localmente quando le derivate parziali di $F$ rispetto a $y_1, \dots, y_n$ sono continue. Per il pendolo, $F(x, y_1, y_2) = (y_2, -\sin y_1)$ soddisfa l'ipotesi con $L = 1$, perché $|\sin y_1 - \sin z_1| \leq |y_1 - z_1|$; quindi l'equazione $y'' = -\sin y$ ha un'unica soluzione per ogni scelta di $y(0)$ e $y'(0)$.
:::

## Iterate di Picard

:::definizione{#iterate-di-picard titolo="Iterate di Picard"}
Le **iterate di Picard** del problema $y' = f(x, y)$, $y(x_0) = y_0$ sono le funzioni definite per ricorrenza da
$$
y_0(x) = y_0 , \qquad
y_{n+1}(x) = y_0 + \int_{x_0}^{x} f(t, y_n(t))\,dt .
$$
La prima è la funzione costante uguale al dato iniziale, e ciascuna delle successive è $y_{n+1} = T(y_n)$, dove $T$ è l'operatore della dimostrazione del teorema di Cauchy-Lipschitz. Per il teorema delle contrazioni, nelle ipotesi del teorema le iterate convergono alla soluzione nella distanza di $X$, cioè **uniformemente** su $I_\delta$. Le iterate danno un procedimento costruttivo, perché ogni passo richiede soltanto il calcolo di un integrale, anche quando l'equazione non si risolve in forma chiusa.
:::

:::esempio{titolo="Iterate che ricostruiscono l'esponenziale"}
Per il problema $y' = y$, $y(0) = 1$ si ha $f(t, y) = y$ e
$$
\begin{aligned}
y_0(x) &= 1 \\[4pt]
y_1(x) &= 1 + \int_0^x 1\,dt = 1 + x \\[4pt]
y_2(x) &= 1 + \int_0^x (1 + t)\,dt = 1 + x + \frac{x^2}{2} \\[4pt]
y_3(x) &= 1 + \int_0^x \left(1 + t + \frac{t^2}{2}\right) dt = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}
\end{aligned}
$$
Per induzione $y_n(x) = \displaystyle\sum_{k=0}^{n} \frac{x^k}{k!}$, il polinomio di Taylor di ordine $n$ di $e^x$. Le iterate convergono quindi alla soluzione $y(x) = e^x$.

::grafico{f="exp(x);1+x;1+x+x^2/2" legenda="y = e^x;y = y_1(x);y = y_2(x)" xmin=-2 xmax=2 ymin=-1 ymax=6 punti="0,1,pieno" titolo="La soluzione $e^x$ (in colore) con le iterate $y_1(x) = 1 + x$ (tratteggiata) e $y_2(x) = 1 + x + \dfrac{x^2}{2}$ (rossa): vicino a $x_0 = 0$ le iterate sono quasi sovrapposte alla soluzione"}
:::

:::esempio{titolo="Iterate per un'equazione non risolubile in forma chiusa"}
Per il problema $y' = x^2 + y^2$, $y(0) = 0$ si ha $y_0(x) = 0$ e
$$
\begin{aligned}
y_1(x) &= \int_0^x t^2\,dt = \frac{x^3}{3} \\[4pt]
y_2(x) &= \int_0^x \left(t^2 + \frac{t^6}{9}\right) dt = \frac{x^3}{3} + \frac{x^7}{63} \\[4pt]
y_3(x) &= \int_0^x \left[t^2 + \left(\frac{t^3}{3} + \frac{t^7}{63}\right)^{2}\right] dt
= \frac{x^3}{3} + \frac{x^7}{63} + \frac{2x^{11}}{2079} + \frac{x^{15}}{59535}
\end{aligned}
$$
La soluzione non si esprime con funzioni elementari, ma le iterate la approssimano sull'intervallo $\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$ garantito dal teorema. In $x = \dfrac{1}{2}$ si trova $y_1 \approx 0{,}041667$, $y_2 \approx 0{,}041791$ e $y_3 \approx 0{,}041791$. Dalla seconda iterata il valore arrotondato alla sesta cifra decimale non cambia più.
:::

## Teorema di Peano e pennello di Peano

:::teorema{#teorema-di-peano titolo="Teorema di Peano"}
Sia $f$ continua nel rettangolo $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$, con $M = \displaystyle\max_R |f| > 0$, e sia $\delta = \min\left\{a, \dfrac{b}{M}\right\}$. Allora il problema di Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ ha **almeno una soluzione** definita su $I_\delta$. La sola continuità di $f$ garantisce quindi l'esistenza, ma non l'unicità. La dimostrazione richiede un teorema di compattezza nello spazio delle funzioni continue, il teorema di Ascoli-Arzelà, e qui non viene svolta.
:::

::::teorema{#pennello-di-peano titolo="Pennello di Peano"}
Le soluzioni definite su $\mathbb{R}$ del problema di Cauchy $y' = 2\sqrt{|y|}$, $y(0) = 0$ sono tutte e sole le funzioni
$$
y_{\alpha, \beta}(x) =
\begin{cases}
-(x - \alpha)^2 & \text{se } x < \alpha \\[4pt]
0 & \text{se } \alpha \leq x \leq \beta \\[4pt]
(x - \beta)^2 & \text{se } x > \beta
\end{cases}
\qquad \text{con } -\infty \leq \alpha \leq 0 \leq \beta \leq +\infty ,
$$
dove il primo ramo manca se $\alpha = -\infty$ e il terzo manca se $\beta = +\infty$. La funzione $f(x, y) = 2\sqrt{|y|}$ è continua ma non è lipschitziana rispetto a $y$ vicino a $y = 0$, e per l'origine passano infinite soluzioni: la soluzione nulla ($\alpha = -\infty$, $\beta = +\infty$), la funzione $x|x|$ ($\alpha = \beta = 0$) e tutte quelle che restano nulle su un intervallo $[\alpha, \beta]$ prima di staccarsi dall'asse $x$. L'insieme dei loro grafici è il **pennello di Peano**.

:::dimostrazione
Ogni $y_{\alpha, \beta}$ è una soluzione. Per $x > \beta$ si ha $y' = 2(x - \beta) = 2\sqrt{(x - \beta)^2} = 2\sqrt{|y|}$, perché $x - \beta > 0$. Per $x < \alpha$ si ha $y' = -2(x - \alpha) = 2(\alpha - x) = 2\sqrt{(x - \alpha)^2} = 2\sqrt{|y|}$, perché $\alpha - x > 0$. Su $[\alpha, \beta]$ entrambi i membri sono nulli. Nei punti $\alpha$ e $\beta$ le derivate destra e sinistra valgono $0$, quindi la funzione è derivabile e l'equazione è soddisfatta. Infine $y_{\alpha, \beta}(0) = 0$, perché $\alpha \leq 0 \leq \beta$.

Viceversa, sia $y$ una soluzione su $\mathbb{R}$. Poiché $y' = 2\sqrt{|y|} \geq 0$, la funzione $y$ è crescente in senso debole. L'insieme dei punti in cui $y$ si annulla contiene $0$, è un intervallo per la monotonia ed è chiuso per la continuità, quindi è un intervallo $[\alpha, \beta]$ con $-\infty \leq \alpha \leq 0 \leq \beta \leq +\infty$. Sia $\beta < +\infty$. Per $x > \beta$ si ha $y(x) > 0$, perché $y$ è crescente in senso debole e non si annulla fuori da $[\alpha, \beta]$. Quindi
$$
\frac{d}{dx}\sqrt{y(x)} = \frac{y'(x)}{2\sqrt{y(x)}} = 1 ,
$$
e perciò $\sqrt{y(x)} = x - c$ su $(\beta, +\infty)$ per una costante $c$. Per $x \to \beta^+$ il primo membro tende a $\sqrt{y(\beta)} = 0$, quindi $c = \beta$ e $y(x) = (x - \beta)^2$. Sia $\alpha > -\infty$. Per $x < \alpha$ si ha $y(x) < 0$ e
$$
\frac{d}{dx}\sqrt{-y(x)} = \frac{-y'(x)}{2\sqrt{-y(x)}} = -1 ,
$$
quindi $\sqrt{-y(x)} = c - x$ su $(-\infty, \alpha)$. Per $x \to \alpha^-$ si ottiene $c = \alpha$, cioè $y(x) = -(x - \alpha)^2$. Dunque $y = y_{\alpha, \beta}$.
:::
::::

:::esempio{titolo="Tre soluzioni del pennello"}
Le scelte $(\alpha, \beta) = (0, 0)$, $(-1, 1)$ e $\left(-\dfrac{1}{2}, 2\right)$ danno tre soluzioni diverse dello stesso problema di Cauchy. Tutte passano per l'origine con pendenza nulla.

::grafico{f="x*abs(x);max(x-1,0)^2-max(-1-x,0)^2;max(x-2,0)^2-max(-0.5-x,0)^2" legenda="\alpha = \beta = 0;\alpha = -1,\ \beta = 1;\alpha = -\tfrac{1}{2},\ \beta = 2" punti="0,0,pieno" xmin=-3 xmax=4 ymin=-4.5 ymax=4.5 titolo="Pennello di Peano per $y' = 2\sqrt{|y|}$, $y(0) = 0$: ogni soluzione resta sull'asse $x$ nell'intervallo $[\alpha, \beta]$ e ne esce lungo un arco di parabola"}
:::

## Conseguenze dell'unicità

::::teorema{#soluzioni-non-si-incontrano titolo="Due soluzioni distinte non si incontrano"}
Sia $f$ continua e localmente lipschitziana rispetto a $y$ in un aperto $A$, e siano $y$ e $z$ due soluzioni dell'equazione $y' = f(x, y)$ definite sullo stesso intervallo $I$. Se $y(x_1) = z(x_1)$ in un punto $x_1 \in I$, allora $y(x) = z(x)$ per **ogni** $x \in I$. In modo equivalente, i grafici di due soluzioni diverse non hanno punti in comune. Il teorema è lo strumento dello studio qualitativo, perché il grafico di ogni soluzione nota separa il dominio in regioni dalle quali le altre soluzioni non escono.

:::dimostrazione
Per assurdo esista $x_2 \in I$ con $y(x_2) \neq z(x_2)$; si tratta il caso $x_2 > x_1$, l'altro è analogo. Sia $s$ l'estremo superiore dei punti $x \in [x_1, x_2]$ tali che $y = z$ su $[x_1, x]$. Le due funzioni coincidono su $[x_1, s)$, quindi per continuità $y(s) = z(s)$; si indica con $y_s$ questo valore. Poiché $y(x_2) \neq z(x_2)$, risulta $s < x_2$. Il punto $(s, y_s)$ appartiene ad $A$, quindi è il centro di un rettangolo $R \subseteq A$, di semilati $a$ e $b$, nel quale $f$ è lipschitziana rispetto a $y$ con una costante $L$. Per la continuità di $y$ e di $z$ in $s$ esiste $\delta > 0$ tale che $\delta \leq a$, $s + \delta \leq x_2$, $L\delta < 1$ e
$$
|y(x) - y_s| \leq b , \qquad |z(x) - y_s| \leq b \qquad \text{per ogni } x \in [s, s + \delta] .
$$
Su questo intervallo i grafici di $y$ e di $z$ sono contenuti in $R$. Per il **lemma di Volterra** con punto iniziale $s$, per ogni $x \in [s, s + \delta]$ vale
$$
|y(x) - z(x)| = \left| \int_s^x \bigl[f(t, y(t)) - f(t, z(t))\bigr]\,dt \right| \leq L \int_s^x |y(t) - z(t)|\,dt \leq L\delta\,m ,
$$
dove $m$ è il massimo di $|y - z|$ su $[s, s + \delta]$. Prendendo il massimo del primo membro si ottiene $m \leq L\delta\,m$, cioè $(1 - L\delta)\,m \leq 0$. Poiché $L\delta < 1$, segue $m = 0$. Quindi $y = z$ su $[x_1, s + \delta]$, in contraddizione con la definizione di $s$.
:::
::::

:::proposizione{#soluzioni-costanti-barriere titolo="Soluzioni costanti come barriere"}
Se $f(x, c) = 0$ per ogni $x$, la funzione costante $y(x) = c$ è una soluzione dell'equazione $y' = f(x, y)$. Nelle ipotesi del teorema precedente, una soluzione $y$ con $y(x_0) > c$ soddisfa $y(x) > c$ in tutto il suo intervallo di definizione. Infatti, se fosse $y(x_1) \leq c$ in un punto $x_1$, per il teorema degli zeri esisterebbe un punto in cui $y$ vale $c$, e allora $y$ coinciderebbe con la soluzione costante, contro l'ipotesi $y(x_0) > c$. Lo stesso vale con le disuguaglianze opposte. Per l'equazione logistica $y' = y(1 - y)$ le soluzioni costanti sono $y = 0$ e $y = 1$. Una soluzione con $y(0) \in (0, 1)$ soddisfa quindi $0 < y(x) < 1$ per ogni $x$, perciò $y' = y(1 - y) > 0$. La soluzione è quindi **crescente**, e questa informazione si ottiene senza risolvere l'equazione.

::grafico{f="1/(1+3*exp(-x));1/(1+exp(-x)/3);1/(1+19*exp(-x))" legenda="y(0) = \tfrac{1}{4};y(0) = \tfrac{3}{4};y(0) = \tfrac{1}{20}" asintoti="y=1" xmin=-5 xmax=7 ymin=-0.3 ymax=1.4 titolo="Tre soluzioni di $y' = y(1 - y)$ con dato iniziale in $(0, 1)$: restano nella striscia tra le soluzioni costanti $y = 0$ e $y = 1$ (tratteggiata) e sono crescenti"}
:::

:::attenzione
Senza l'unicità le soluzioni costanti non sono barriere. Per l'equazione $y' = 2\sqrt{|y|}$ la funzione nulla è una soluzione costante, ma la soluzione $y = x|x|$ la incontra nell'origine e passa da valori negativi a valori positivi. Prima di usare una soluzione costante come barriera si verifica che $f$ sia localmente lipschitziana rispetto a $y$.
:::

## Prolungamento e soluzione massimale

:::definizione{#soluzione-massimale titolo="Prolungamento, soluzione massimale, intervallo massimale"}
Siano $y : I \to \mathbb{R}$ e $\tilde{y} : J \to \mathbb{R}$ due soluzioni dello stesso problema di Cauchy. La soluzione $\tilde{y}$ è un **prolungamento** di $y$ se $I$ è contenuto strettamente in $J$ e $\tilde{y} = y$ su $I$. Una soluzione è **massimale** se non ha prolungamenti, e il suo intervallo di definizione è l'**intervallo massimale** di esistenza. Il teorema locale fornisce una soluzione su un intervallo piccolo; la soluzione massimale è quella definita sull'intervallo più ampio possibile. Per il problema $y' = y^2$, $y(0) = 1$ la funzione $\dfrac{1}{1 - x}$ ristretta a $\left(-\dfrac{1}{2}, \dfrac{1}{2}\right)$ è una soluzione, e la stessa formula su $(-\infty, 1)$ ne è un prolungamento. Quest'ultima è massimale, perché tende a $+\infty$ per $x \to 1^-$ e quindi non si estende con continuità al punto $x = 1$.
:::

::::teorema{#esistenza-soluzione-massimale titolo="Esistenza e unicità della soluzione massimale"}
Sia $f$ continua e localmente lipschitziana rispetto a $y$ in un aperto $A$. Per ogni $(x_0, y_0) \in A$ il problema di Cauchy ha **un'unica soluzione massimale**. Il suo intervallo di definizione è aperto, e si indica con $(x_-, x_+)$. Ogni altra soluzione dello stesso problema è una restrizione della soluzione massimale. Negli esercizi la soluzione massimale è quella che si ottiene dall'integrale generale prendendo il più grande intervallo che contiene $x_0$ sul quale la formula definisce una funzione derivabile con il grafico in $A$.

:::dimostrazione
Si considerano tutte le soluzioni del problema; ne esiste almeno una per il teorema di Cauchy-Lipschitz. Due di esse, definite su $J$ e su $K$, sono soluzioni sull'intervallo $J \cap K$ e hanno lo stesso valore in $x_0$, quindi coincidono su $J \cap K$ perché **due soluzioni distinte non si incontrano**. Sia $I_{\max}$ l'unione di tutti gli intervalli di definizione, che è un intervallo perché tutti contengono $x_0$. Si definisce $y(x)$ come il valore comune in $x$ delle soluzioni definite in $x$. Sia $[c, d] \subseteq I_{\max}$ un intervallo che contiene $x_0$. La funzione $y$ coincide su $[c, x_0]$ con una soluzione e su $[x_0, d]$ con un'altra, perciò è continua su $[c, d]$ e soddisfa l'equazione integrale di Volterra in ogni punto di $[c, d]$. Per il lemma di Volterra $y$ è una soluzione su $[c, d]$, quindi su $I_{\max}$. Ogni soluzione è una restrizione di $y$ per costruzione, perciò $y$ è massimale ed è l'unica soluzione massimale.

Resta da provare che $I_{\max}$ è aperto. Per assurdo l'estremo destro $x_+$ appartenga a $I_{\max}$. Il punto $(x_+, y(x_+))$ appartiene ad $A$, quindi per il teorema di Cauchy-Lipschitz esiste una soluzione $z$ dell'equazione, definita su $[x_+ - \delta, x_+ + \delta]$, con $z(x_+) = y(x_+)$. Riducendo $\delta$ si può supporre $x_+ - \delta \in I_{\max}$. Le soluzioni $y$ e $z$ coincidono in $x_+$, quindi coincidono su $[x_+ - \delta, x_+]$. La funzione uguale a $y$ su $I_{\max}$ e a $z$ su $(x_+, x_+ + \delta]$ è allora derivabile e risolve l'equazione, cioè è un prolungamento di $y$, in contraddizione con la massimalità. Lo stesso argomento vale per l'estremo sinistro.
:::
::::

::::teorema{#comportamento-agli-estremi titolo="Comportamento agli estremi dell'intervallo massimale"}
Sia $f$ continua e localmente lipschitziana rispetto a $y$ nella striscia $S = (c, d) \times \mathbb{R}$, con $-\infty \leq c < d \leq +\infty$, e sia $y$ una soluzione massimale, definita su $(x_-, x_+)$. Se $x_+ < d$, allora $y$ **non è limitata** su $[x_0, x_+)$. Se $x_- > c$, allora $y$ non è limitata su $(x_-, x_0]$. Nella forma contrapposta, il teorema afferma che una soluzione che resta limitata è definita su tutto l'intervallo $(c, d)$.

:::dimostrazione
Per assurdo sia $x_+ < d$ e sia $|y(x)| \leq K$ per ogni $x \in [x_0, x_+)$. Il rettangolo $Q = [x_0, x_+] \times [-K, K]$ è contenuto in $S$, e sia $M_Q$ il massimo di $|f|$ su $Q$. La funzione $h(x) = y(x) + M_Q\,x$ ha derivata $h'(x) = f(x, y(x)) + M_Q \geq 0$ su $[x_0, x_+)$, quindi è crescente in senso debole, ed è limitata. Perciò $h$ ha limite finito per $x \to x_+^-$, e lo stesso vale per $y(x) = h(x) - M_Q\,x$; sia $\ell$ il limite di $y$. Si estende $y$ ponendo $y(x_+) = \ell$. La funzione estesa è continua su $(x_-, x_+]$ e per $x < x_+$ soddisfa l'equazione integrale di Volterra. Per $x \to x_+^-$ i due membri dell'equazione hanno limite, perché la funzione $t \mapsto f(t, y(t))$ è continua su $[x_0, x_+]$; quindi l'equazione integrale vale anche in $x_+$. Per il **lemma di Volterra** la funzione estesa è una soluzione su $(x_-, x_+]$, cioè un prolungamento di $y$, in contraddizione con la massimalità. Il caso dell'estremo $x_-$ è analogo.
:::
::::

:::osservazione
Se il dominio di $f$ non è una striscia, la soluzione massimale può restare limitata anche quando il suo intervallo è limitato. In tal caso il grafico si avvicina al bordo del dominio. Per il problema $y' = -\dfrac{x}{y}$, $y(0) = 1$, con $f$ definita nel semipiano $y > 0$, la soluzione massimale è $y(x) = \sqrt{1 - x^2}$ su $(-1, 1)$, e per $x \to \pm 1$ tende a $0$, cioè al bordo del semipiano. In generale il grafico di una soluzione massimale esce definitivamente da ogni insieme chiuso e limitato contenuto nell'aperto $A$.
:::

## Lemma di Gronwall

::::teorema{#lemma-di-gronwall titolo="Lemma di Gronwall"}
Siano $I$ un intervallo, $x_0 \in I$, $u : I \to \mathbb{R}$ una funzione continua con $u \geq 0$, e $C \geq 0$, $L \geq 0$ due costanti. Se
$$
u(x) \leq C + L \left| \int_{x_0}^{x} u(t)\,dt \right| \qquad \text{per ogni } x \in I ,
$$
allora
$$
u(x) \leq C\,e^{L|x - x_0|} \qquad \text{per ogni } x \in I .
$$
In particolare, se $C = 0$ allora $u$ è identicamente nulla. Il lemma trasforma una disuguaglianza in cui $u$ compare in entrambi i membri in una maggiorazione esplicita. Per esempio da $u(x) \leq 2 + 3\displaystyle\int_0^x u(t)\,dt$ per $x \geq 0$ segue $u(x) \leq 2e^{3x}$, e la funzione $u(x) = 2e^{3x}$ soddisfa l'ipotesi con il segno di uguaglianza, quindi la maggiorazione non si può migliorare.

:::dimostrazione
Sia $x \geq x_0$. La funzione
$$
v(x) = C + L \int_{x_0}^{x} u(t)\,dt
$$
è derivabile con $v'(x) = L\,u(x)$. Per ipotesi $u \leq v$, quindi $v' \leq L\,v$, e
$$
\frac{d}{dx}\Bigl[ e^{-L(x - x_0)}\,v(x) \Bigr] = e^{-L(x - x_0)}\,\bigl( v'(x) - L\,v(x) \bigr) \leq 0 .
$$
La funzione $e^{-L(x - x_0)}\,v(x)$ è perciò decrescente in senso debole, e il suo valore in $x$ è al più quello in $x_0$, che è $v(x_0) = C$. Ne segue $u(x) \leq v(x) \leq C\,e^{L(x - x_0)}$. Sia ora $x \leq x_0$. La funzione $w(s) = u(x_0 - s)$, definita per gli $s \geq 0$ con $x_0 - s \in I$, è continua e non negativa. Con la sostituzione $t = x_0 - \sigma$ si ha
$$
\left| \int_{x_0}^{x_0 - s} u(t)\,dt \right| = \int_{x_0 - s}^{x_0} u(t)\,dt = \int_0^s w(\sigma)\,d\sigma ,
$$
quindi $w(s) \leq C + L \displaystyle\int_0^s w(\sigma)\,d\sigma$. Per il caso già dimostrato, con punto iniziale $0$, risulta $w(s) \leq C\,e^{Ls}$, cioè $u(x) \leq C\,e^{L(x_0 - x)}$.
:::
::::

## Esistenza globale ed esplosione in tempo finito

::::teorema{#esistenza-globale titolo="Teorema di esistenza globale"}
Sia $f$ continua e localmente lipschitziana rispetto a $y$ nella striscia $S = (c, d) \times \mathbb{R}$. Se per ogni intervallo $[c', d'] \subset (c, d)$ esistono due costanti $K_1, K_2 \geq 0$ tali che
$$
|f(x, y)| \leq K_1 + K_2\,|y| \qquad \text{per ogni } x \in [c', d'] \text{ e ogni } y \in \mathbb{R} ,
$$
allora ogni soluzione massimale è definita su **tutto** l'intervallo $(c, d)$. L'ipotesi, detta di *crescita al più lineare*, è soddisfatta in particolare se $f$ è limitata su ogni striscia $[c', d'] \times \mathbb{R}$, oppure se $f$ è lipschitziana rispetto a $y$ su ogni tale striscia con una costante $L$. In questo secondo caso, infatti, $|f(x, y)| \leq |f(x, 0)| + L\,|y|$, e $|f(x, 0)|$ ha massimo su $[c', d']$. Per esempio $f(x, y) = x \sin y$ soddisfa $|f(x, y)| \leq |x|$, quindi tutte le soluzioni di $y' = x \sin y$ sono definite su $\mathbb{R}$.

:::dimostrazione
Per assurdo sia $x_+ < d$. Si applica l'ipotesi all'intervallo $[x_0, x_+]$. Per il lemma di Volterra, per ogni $x \in [x_0, x_+)$
$$
|y(x)| \leq |y_0| + \int_{x_0}^{x} \bigl( K_1 + K_2\,|y(t)| \bigr)\,dt
\leq |y_0| + K_1 (x_+ - x_0) + K_2 \int_{x_0}^{x} |y(t)|\,dt .
$$
Per il **lemma di Gronwall**, applicato a $u = |y|$ sull'intervallo $[x_0, x_+)$ con $C = |y_0| + K_1(x_+ - x_0)$ e $L = K_2$,
$$
|y(x)| \leq \bigl( |y_0| + K_1 (x_+ - x_0) \bigr)\,e^{K_2 (x_+ - x_0)} \qquad \text{per ogni } x \in [x_0, x_+) .
$$
Quindi $y$ è limitata su $[x_0, x_+)$, in contraddizione con il teorema sul comportamento agli estremi. Perciò $x_+ = d$, e allo stesso modo $x_- = c$.
:::
::::

::::teorema{#caso-lineare titolo="Equazioni lineari: esistenza globale"}
Siano $a(x)$ e $b(x)$ continue nell'intervallo $(c, d)$. Per ogni $x_0 \in (c, d)$ e ogni $y_0 \in \mathbb{R}$ il problema di Cauchy $y' = a(x)\,y + b(x)$, $y(x_0) = y_0$ ha **un'unica soluzione massimale**, definita su tutto $(c, d)$. L'intervallo di esistenza si legge quindi dai coefficienti, prima di ogni calcolo. Lo stesso enunciato vale per i sistemi lineari $Y' = A(x)\,Y + B(x)$ con coefficienti continui in $(c, d)$, e quindi per le equazioni lineari di ordine $n$. Per esempio nel problema $y' = (\tan x)\,y + 1$, $y(0) = 0$ i coefficienti sono continui in $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$, e la soluzione $y = \tan x$ è definita su tutto questo intervallo.

:::dimostrazione
La funzione $f(x, y) = a(x)\,y + b(x)$ è continua nella striscia $(c, d) \times \mathbb{R}$. Su ogni striscia $[c', d'] \times \mathbb{R}$ con $[c', d'] \subset (c, d)$ vale
$$
|f(x, y_1) - f(x, y_2)| = |a(x)|\,|y_1 - y_2| \leq L\,|y_1 - y_2| , \qquad L = \max_{[c', d']} |a| .
$$
Quindi $f$ è lipschitziana rispetto a $y$ su ogni tale striscia, e la tesi segue dal **teorema di esistenza globale**.
:::
::::

:::definizione{#esplosione-in-tempo-finito titolo="Esplosione in tempo finito"}
Una soluzione massimale di un'equazione definita in una striscia $(c, d) \times \mathbb{R}$ **esplode in tempo finito** se $x_+ < d$ oppure $x_- > c$. Per il teorema sul comportamento agli estremi, in questo caso la soluzione è illimitata vicino a quell'estremo. Il fenomeno può presentarsi quando $f$ cresce più che linearmente in $y$. Per il problema $y' = y^2$, $y(0) = y_0$ con $y_0 > 0$ la soluzione è
$$
y(x) = \frac{y_0}{1 - y_0\,x} , \qquad x \in \left(-\infty, \frac{1}{y_0}\right) ,
$$
e tende a $+\infty$ per $x \to \left(\dfrac{1}{y_0}\right)^{-}$. Il punto di esplosione $\dfrac{1}{y_0}$ dipende dal dato iniziale. Per il problema $y' = 1 + y^2$, $y(0) = 0$ la soluzione è $y = \tan x$ sull'intervallo $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$. In entrambi i casi $f$ è regolare in tutto il piano, ma l'ipotesi di crescita al più lineare non è soddisfatta.

::grafico{curve="t,1/(1-t),-3,0.92;t,tan(t),-1.47,1.47" legenda="y = \dfrac{1}{1 - x};y = \tan x" asintoti="x=1;x=1.5708;x=-1.5708" punti="0,1,pieno;0,0,pieno" xmin=-3 xmax=2.4 ymin=-6 ymax=8 titolo="La soluzione di $y' = y^2$, $y(0) = 1$ esplode in $x = 1$; la soluzione di $y' = 1 + y^2$, $y(0) = 0$ esplode in $x = \pm\dfrac{\pi}{2}$"}
:::

:::attenzione
La crescita al più lineare è una condizione *sufficiente*, non necessaria. Per l'equazione $y' = -y^3$ la funzione $f$ cresce come un cubo, ma la soluzione con $y(0) = 1$ è $y(x) = \dfrac{1}{\sqrt{1 + 2x}}$, definita su $\left(-\dfrac{1}{2}, +\infty\right)$. Verso destra la soluzione è limitata e non esplode, mentre esplode in $x_- = -\dfrac{1}{2}$.
:::

## Dipendenza continua dai dati

::::teorema{#dipendenza-dal-dato-iniziale titolo="Dipendenza continua dal dato iniziale"}
Sia $f$ continua in $A$ e lipschitziana rispetto a $y$ in $A$ con costante $L$. Siano $y$ e $z$ due soluzioni dell'equazione $y' = f(x, y)$ definite sullo stesso intervallo $I$, con $y(x_0) = y_0$ e $z(x_0) = z_0$. Allora
$$
|y(x) - z(x)| \leq |y_0 - z_0|\,e^{L|x - x_0|} \qquad \text{per ogni } x \in I .
$$
Un errore piccolo sul dato iniziale produce quindi un errore piccolo sulla soluzione su ogni intervallo limitato. Su $[x_0 - h, x_0 + h]$, infatti, lo scarto è al più $e^{Lh}\,|y_0 - z_0|$. Il fattore esponenziale cresce con la distanza da $x_0$, perciò la garanzia peggiora allontanandosi dal punto iniziale. Per $y_0 = z_0$ si ritrova l'unicità.

:::dimostrazione
Per il lemma di Volterra, per ogni $x \in I$
$$
y(x) - z(x) = y_0 - z_0 + \int_{x_0}^{x} \bigl[ f(t, y(t)) - f(t, z(t)) \bigr]\,dt .
$$
Sia $u(x) = |y(x) - z(x)|$, che è una funzione continua e non negativa. Poiché $f$ è lipschitziana rispetto a $y$,
$$
u(x) \leq |y_0 - z_0| + L \left| \int_{x_0}^{x} u(t)\,dt \right| .
$$
La tesi segue dal **lemma di Gronwall** con $C = |y_0 - z_0|$.
:::
::::

:::esempio{titolo="Due dati iniziali vicini"}
Per l'equazione $y' = \sin y$ si ha $\left|\dfrac{\partial f}{\partial y}\right| = |\cos y| \leq 1$, quindi $L = 1$ in tutto il piano. Le soluzioni con $y(0) = 1$ e $z(0) = \dfrac{6}{5}$ soddisfano $|y(x) - z(x)| \leq \dfrac{1}{5}\,e^{x}$ per $x \geq 0$. La stima è una maggiorazione dello scarto. Lo scarto reale è più piccolo, perché le due soluzioni sono crescenti e tendono entrambe a $\pi$, quindi per $x \to +\infty$ la loro differenza tende a $0$.

::grafico{f="2*atan(tan(0.5)*exp(x));2*atan(tan(0.6)*exp(x))" legenda="y(0) = 1;z(0) = \tfrac{6}{5}" area="2*atan(tan(0.5)*exp(x))+0.2*exp(x);2*atan(tan(0.5)*exp(x))-0.2*exp(x);0;3" punti="0,1,pieno;0,1.2,pieno" xmin=-0.4 xmax=3 ymin=-1.3 ymax=5.3 titolo="Due soluzioni di $y' = \sin y$: la soluzione $z$ (tratteggiata) resta nella regione colorata, formata dai punti che distano da $y(x)$ al più $\dfrac{1}{5}\,e^{x}$"}
:::

::::teorema{#dipendenza-dal-secondo-membro titolo="Dipendenza continua dal secondo membro"}
Siano $f$ e $g$ continue in $A$, con $f$ lipschitziana rispetto a $y$ in $A$ con costante $L > 0$, e sia $\varepsilon \geq 0$ tale che $|f(x, y) - g(x, y)| \leq \varepsilon$ in $A$. Siano $y$ una soluzione di $y' = f(x, y)$ con $y(x_0) = y_0$ e $z$ una soluzione di $z' = g(x, z)$ con $z(x_0) = z_0$, definite sullo stesso intervallo $I$. Allora
$$
|y(x) - z(x)| \leq |y_0 - z_0|\,e^{L|x - x_0|} + \frac{\varepsilon}{L}\,\bigl( e^{L|x - x_0|} - 1 \bigr) \qquad \text{per ogni } x \in I .
$$
La stima controlla l'effetto di un errore sull'equazione. Se il secondo membro è noto a meno di $\varepsilon$ e il dato iniziale è lo stesso, la soluzione è nota a meno del secondo addendo. L'ipotesi di Lipschitz è richiesta soltanto a $f$.

:::dimostrazione
Sia $u(x) = |y(x) - z(x)|$. Per ogni $t \in I$, aggiungendo e togliendo $f(t, z(t))$,
$$
|f(t, y(t)) - g(t, z(t))| \leq |f(t, y(t)) - f(t, z(t))| + |f(t, z(t)) - g(t, z(t))| \leq L\,u(t) + \varepsilon .
$$
Sottraendo le equazioni integrali di $y$ e di $z$ si ottiene
$$
u(x) \leq |y_0 - z_0| + \varepsilon\,|x - x_0| + L \left| \int_{x_0}^{x} u(t)\,dt \right| .
$$
Sia $w(x) = u(x) + \dfrac{\varepsilon}{L}$, continua e non negativa. Poiché $L \left| \displaystyle\int_{x_0}^{x} w(t)\,dt \right| = L \left| \displaystyle\int_{x_0}^{x} u(t)\,dt \right| + \varepsilon\,|x - x_0|$, la disuguaglianza precedente diventa
$$
w(x) \leq \left( |y_0 - z_0| + \frac{\varepsilon}{L} \right) + L \left| \int_{x_0}^{x} w(t)\,dt \right| .
$$
Per il **lemma di Gronwall** risulta $w(x) \leq \left( |y_0 - z_0| + \dfrac{\varepsilon}{L} \right) e^{L|x - x_0|}$, e sottraendo $\dfrac{\varepsilon}{L}$ si ottiene la tesi.
:::
::::

:::esempio{titolo="Un'equazione vicina a una risolubile"}
Il problema $z' = z + \dfrac{1}{100}\cos(xz)$, $z(0) = 1$ non si risolve in forma chiusa. Il secondo membro $g(x, z)$ differisce da $f(x, y) = y$ al più di $\varepsilon = \dfrac{1}{100}$, e $f$ è lipschitziana rispetto a $y$ con $L = 1$. La soluzione di $y' = y$, $y(0) = 1$ è $e^x$, quindi per $0 \leq x \leq 1$
$$
|z(x) - e^x| \leq \frac{1}{100}\,(e^{x} - 1) \leq \frac{e - 1}{100} \approx 0{,}017 .
$$
La soluzione $z$ è definita su tutto $\mathbb{R}$ per il teorema di esistenza globale, perché $|g(x, z)| \leq \dfrac{1}{100} + |z|$.
:::
