---
titolo: "Logarithmische Gleichungen und Ungleichungen"
sommario: "Der Logarithmus als Exponent, seine Eigenschaften und die Logarithmusfunktion. So bestimmst du die Definitionsmenge und löst logarithmische Gleichungen und Ungleichungen."
---

## Der Logarithmus

:::definizione{#definizione-logaritmo titolo="Logarithmus"}
Für $a > 0$, $a \neq 1$ und $b > 0$, ist der **logaritmo**auf $a$ von $b$ der**Exponent**, der $a$ gegeben werden soll, um $b$ zu erhalten:
$$
\log_a b = c \iff a^{c} = b .
$$
Die Nummer $b$ heißt **Thema** des Logarithmus. Der Logarithmus existiert nur **für**positive Themen**, da $a^{c} > 0$ für jeden $c$. Die Definition folgt den beiden Identitäten
$$
\log_a (a^{x}) = x \quad (x \in \mathbb{R}), \qquad
a^{\log_a x} = x \quad (x > 0),
$$
Die Gleichungen der Typen $\log_a A = k$ und $a^{A} = k$ basieren auf diesen Identitäten.

::grafico{f="2^x;x;log(x)/log(2)" uguale=1 xmin=-4 xmax=6 ymin=-4 ymax=6 punti="1,2,pieno;2,1,pieno" etichette="0.2,4.6,y = 2ˣ;4.2,1.4,y = log₂ x" titolo="Die Graphen von $y = 2^{x}$ und $y = \log_2 x$ (rot) sind zueinander symmetrisch bezüglich der Geraden $y = x$. Dem Punkt $(1, 2)$ des ersten Graphen entspricht der Punkt $(2, 1)$ des zweiten"}
:::

:::esempio
$\log_2 8 = 3$ weil $2^{3} = 8$; $\log_3 \dfrac{1}{9} = -2$ weil $3^{-2} = \dfrac{1}{9}$; $\log_5 1 = 0$ weil $5^{0} = 1$.
:::

:::esempio{titolo="Argumente mit Wurzeln und Brüche als Basen"}
Wenn die Basis und das Argument Potenzen der gleichen Zahl sind, schreiben sie beide als Potenzen dieser Zahl und vergleichen die Exponenten.
$$
\begin{gathered}
\log_2 \sqrt{8} = \frac{3}{2} \quad \text{denn} \quad \sqrt{8} = 2^{\frac{3}{2}}, \\[6pt]
\log_9 27 = \frac{3}{2} \quad \text{denn} \quad 9^{\frac{3}{2}} = \left(3^{2}\right)^{\frac{3}{2}} = 3^{3} = 27, \\[6pt]
\log_{\frac{1}{2}} 8 = -3 \quad \text{denn} \quad \left(\frac{1}{2}\right)^{-3} = 2^{3} = 8 .
\end{gathered}
$$
Im zweiten Fall erfüllt der Exponent $c$ $3^{2c} = 3^{3}$, also $2c = 3$ und $c = \dfrac{3}{2}$.
:::

:::osservazione
Zwei Basen haben ein eigenes Symbol. Der natürliche **logaritmo** ist der Logarithmus zur Basis $e \approx 2{,}718$ und wird mit $\ln x$ angegeben; der Logarithmus zur Basis $10$ wird oft mit $\operatorname{Log} x$ oder $\log x$ angegeben. In den Analysekursen bedeutet Schreiben $\log x$ stattdessen den natürlichen Logarithmus, so dass die Bedeutung von $\log x$ ohne Basis vom Text abhängt. Zum Beispiel $\ln e^{3} = 3$, $\ln 1 = 0$ und $\log_{10} 1000 = 3$.
:::

## Die Logarithmengesetze

::::teorema{#proprieta-logaritmi titolo="Logarithmengesetze"}
Für $a > 0$, $a \neq 1$ und $x > 0$, $y > 0$:
$$
\begin{gathered}
\log_a (x y) = \log_a x + \log_a y, \qquad
\log_a \frac{x}{y} = \log_a x - \log_a y, \\[6pt]
\log_a (x^{p}) = p \log_a x \quad (p \in \mathbb{R}).
\end{gathered}
$$
Die drei Formeln gelten, wenn die Argumente $x$ und $y$ sind positiv. Vor der Anwendung auf Terme mit der Unbekannten bestimmt man daher die **Bedingungen für die Definitionsmenge**. In Gleichungen und Ungleichungen werden mehr logarithmische in einem **logaritmo nur** zusammengefasst.

:::dimostrazione
Die Idee ist, $x$ und $y$ als Potenzen von $a$ zu schreiben und die Eigenschaften der Potenzen zu nutzen. Siano $m = \log_a x$ und $n = \log_a y$; für die Definition von Logarithmus sind $x = a^{m}$ und $y = a^{n}$.

- Für die Regel des Produkts von Potenzen mit der gleichen Basis, $x y = a^{m} \cdot a^{n} = a^{m + n}$. Also ist der Exponent zu geben $a$, um $xy$ zu erhalten $m + n$, das heißt $\log_a (xy) = \log_a x + \log_a y$.
- Für die Quotient-Regel $\dfrac{x}{y} = \dfrac{a^{m}}{a^{n}} = a^{m - n}$, also $\log_a \dfrac{x}{y} = m - n = \log_a x - \log_a y$.
- Für die Potenzregel $x^{p} = \left(a^{m}\right)^{p} = a^{p m}$, also $\log_a (x^{p}) = p m = p \log_a x$.
:::
::::

:::esempio{titolo="Je ein Beispiel zu jedem Gesetz"}
$$
\begin{gathered}
\log_6 2 + \log_6 3 = \log_6 6 = 1, \qquad
\log_2 40 - \log_2 5 = \log_2 8 = 3, \\[6pt]
\log_3 (9^{5}) = 5 \log_3 9 = 10 .
\end{gathered}
$$
In jedem Fall sind die Argumente positive Zahlen, so dass die Eigenschaften **gelten**.
:::

:::attenzione
Der Logarithmus einer Summe *nicht* ist die Summe der Logarithmen, und das Quadrat eines Logarithmus *nicht* ist der Logarithmus des Quadrats. Mit Basis $2$:
$$
\begin{gathered}
\log_2 (4 + 4) = \log_2 8 = 3, \qquad \log_2 4 + \log_2 4 = 2 + 2 = 4, \\[6pt]
(\log_2 8)^{2} = 3^{2} = 9, \qquad \log_2 (8^{2}) = 2 \log_2 8 = 6 .
\end{gathered}
$$
Das Schreiben $(\log_a x)^{2}$, das auch als $\log_a^{2} x$ erscheint, zeigt das Quadrat der Zahl $\log_a x$ an und erscheint in den Gleichungen mit der Substitution.
:::

:::attenzione
Mit der Unkenntnis in diesem Thema erfordert die Formel $\log_a (x^{p}) = p \log_a x$ $x > 0$, während $x^{2}$ auch für $x < 0$ positiv ist. Deshalb wird mit einem gleichnamigen Exponent $\log_a (x^{2}) = 2 \log_a |x|$ geschrieben, die für jeden $x \neq 0$ gültig sind. Die Gleichung $\log_3 (x^{2}) = 2$ entspricht $x^{2} = 9$ und hat die Lösungen $x = 3$ und $x = -3$; das Schreiben $2 \log_3 x = 2$ erfordert $x > 0$ und führt nur zu $x = 3$, so dass die Lösung $x = -3$ nicht gefunden wird.
:::

::::teorema{#cambio-di-base titolo="Basiswechsel"}
Für $a, b > 0$ andere als $1$ und $x > 0$:
$$
\log_a x = \frac{\log_b x}{\log_b a} .
$$
Ermöglicht zum Ausdruck *alle* Logarithmus in einer gewählten Basis, z. B. in der Basis $e$ oder in der Basis $10$ auf dem Rechner erhältlich. Zum Beispiel $\log_4 8 = \dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$.

:::dimostrazione
Die Idee ist, $\log_b$ auf die beiden Seiten der Gleichheit, die $\log_a x$ definiert anzuwenden. Sowohl $c = \log_a x$; für die Definition des Logarithmus ist es $a^{c} = x$. Die beiden Seiten sind positiv und gleich, so dass sie den gleichen Logarithmus auf Basis $b$ haben:
$$
\log_b \left(a^{c}\right) = \log_b x .
$$
Für die Eigenschaft des Logarithmus einer Potenz ist die linke Seite $c \log_b a$, also $c \log_b a = \log_b x$ wert. Da $a \neq 1$, es ist $\log_b a \neq 0$, und Division durch $\log_b a$ erhalten $c = \dfrac{\log_b x}{\log_b a}$.
:::
::::

:::esempio{titolo="Rechnen mit dem Taschenrechner und mit Kehrwerten als Basen"}
Die Zahl $10$ ist keine volle Potenz von $2$, also wird $\log_2 10$ berechnet, indem man zum natürlichen Logarithmus übergeht:
$$
\log_2 10 = \frac{\ln 10}{\ln 2} \approx \frac{2{,}3026}{0{,}6931} \approx 3{,}322 .
$$
Mit $x = b$ gibt die Formel $\log_a b = \dfrac{1}{\log_b a}$; z.B. $\log_4 2 = \dfrac{1}{\log_2 4} = \dfrac{1}{2}$. Für einen Logarithmus auf Basis $a^{n}$ mit $a$ als neuer Basis wird $\log_{a^{n}} x = \dfrac{1}{n} \log_a x$, die verwendet wird, um auf die gleiche logarithmische Basis wie $\log_4 x$ und $\log_2 x$ zurückzubringen: $\log_4 x = \dfrac{\log_2 x}{\log_2 4} = \dfrac{1}{2} \log_2 x$.
:::

## Die Logarithmusfunktion

:::definizione{#funzione-logaritmica titolo="Logarithmusfunktion"}
Für $a > 0$, $a \neq 1$, ist die Funktion $\log_a x$ für $x > 0$ definiert. Eigenschaften:

- Die Abbildung geht durch Punkt $(1, 0)$, weil sie $\log_a 1 = 0$;
- Die Linie $x = 0$ ist vertikal asyntot, d. h. das Diagramm nähert sich der Achse $y$, ohne dass es berührt wird.
- Die Funktion ist **injektiv**: verschiedene Argumente Logarithmusschäden;
- für $a > 1$ ist die Funktion eng **wachsend**, d.h. von $x_1 < x_2$ folgt $\log_a x_1 < \log_a x_2$; für $0 < a < 1$ ist sie eng **verringert**, d.h. von $x_1 < x_2$ folgt $\log_a x_1 > \log_a x_2$.

Die Inhietät rechtfertigt den Übergang von Logarithmen zu Argumenten in den Gleichungen, und die Tatsache, dass die Funktion immer mehr oder absteigend ist, bestimmt die Richtung der Ungleichungen. Die gleichen Eigenschaften gelten für die Exponentialfunktion, die im Kapitel über Exponentialgleichungen und Ungleichungen behandelt wird.
:::

:::esempio{titolo="Die beiden Grundtypen von Graphen"}
Bei $a = 2$ nimmt die Funktion zu; bei $a = \dfrac{1}{2}$ nimmt sie ab.

::grafico{f="log(x)/log(2)" xmin=-1 xmax=8 ymin=-4 ymax=4 asintoti="x=0" titolo="$y = \log_2 x$ hat eine Basis größer als $1$ und ist streng monoton wachsend"}

::grafico{f="log(x)/log(0.5)" xmin=-1 xmax=8 ymin=-4 ymax=4 asintoti="x=0" titolo="$y = \log_{\frac{1}{2}} x$ hat eine Basis zwischen $0$ und $1$ und ist streng monoton fallend"}
:::

## Bedingungen für die Definitionsmenge

:::definizione{#condizioni-di-esistenza titolo="Bedingungen für die Definitionsmenge"}
Bevor eine logarithmische Gleichung oder Ungleichung gelöst wird, ist es erforderlich, dass *alle* Logarithmenargumente **positiv sind**. Die Bedingungen müssen gemeinsam erfüllt werden, so dass sie eine **System**; gefundene Lösungen, die dem System nicht entsprechen, sind zu verwerfen. Für den Term $\log_2 (x - 1) + \log_2 (x + 3)$:
$$
\begin{cases}
x - 1 > 0 \\
x + 3 > 0
\end{cases}
\iff
\begin{cases}
x > 1 \\
x > -3
\end{cases}
\iff x > 1 .
$$
:::

:::attenzione
Ohne Definitionsbedingungen zu lösen, erzeugt **fremde Lösungen**. Gleichung $\log_{10} x + \log_{10} (x - 3) = 1$ führt zu $x(x - 3) = 10$, d.h. $x = 5$ oder $x = -2$; $x = -2$ sind die Argumente $x$ und $x - 3$ negativ, so dass die Logarithmen der gegebenen Gleichung nicht existieren und $x = -2$ **verworfen werden**. Die einzige Lösung ist $x = 5$.

::grafico{f="log(x)/log(10)+log(x-3)/log(10);1;log(x*(x-3))/log(10)+0*sqrt(-x)" xmin=-4 xmax=8 ymin=-2 ymax=2 asintoti="x=3" punti="5,1,pieno;-2,1,vuoto" titolo="Der Graph von $y = \log_{10} x + \log_{10} (x - 3)$ schneidet die Gerade $y = 1$ nur bei $x = 5$. Die rote Kurve $y = \log_{10} \bigl(x(x - 3)\bigr)$ für $x < 0$ schneidet die Gerade bei $x = -2$"}
:::

## Logarithmische Gleichungen

:::teorema{#equazioni-logaritmiche titolo="Gleichheit von Logarithmen mit gleicher Basis"}
Für $a > 0$, $a \neq 1$, Gleichung $\log_a A = \log_a B$ entspricht dem System
$$
\begin{cases}
A = B \\
A > 0
\end{cases}
$$
Die Bedingung $B > 0$ muss *nicht* gesondert aufgeführt werden, da sie aus $A = B$ und $A > 0$ folgt. Für positive Argumente sind $\log_a A = \log_a B$ und $A = B$ äquivalent, weil die Logarithmusfunktion **injektiv** ist.
:::

:::esempio
$$
\log_3 (2x - 1) = \log_3 (x + 4) \iff
\begin{cases}
2x - 1 = x + 4 \\
2x - 1 > 0
\end{cases}
\iff
\begin{cases}
x = 5 \\
x > \dfrac{1}{2}
\end{cases}
\iff x = 5
$$
Der Wert $x = 5$ erfüllt die Definitionsbedingungen, also **ist die Lösung**.
:::

:::teorema{#logaritmo-uguale-k titolo="Logarithmus gleich einer Zahl"}
Für $a > 0$, $a \neq 1$ und $k \in \mathbb{R}$, für die Definition von Logarithmus
$$
\log_a A = k \iff A = a^{k} .
$$
Die Definitionsbedingung $A > 0$ ist **automatisch erfüllt**, weil $a^{k} > 0$. Die Gleichung auf dem Thema ist eine algebraische Gleichung und löst sich mit den üblichen Methoden.
:::

:::esempio
$$
\log_2 (x - 3) = 4 \iff x - 3 = 2^{4} = 16 \iff x = 19
$$
Die Definitionsbedingung $x - 3 > 0$ ist **erfüllt**, da $x - 3 = 16 > 0$.
:::

## Gleichungen durch Substitution lösen

:::teorema{#sostituzione-logaritmica titolo="Substitutionsverfahren"}
Wenn in der Gleichung $(\log_a x)^{2}$ und $\log_a x$ erscheinen, verwandelt die Substitution $t = \log_a x$ sie in eine algebraische Gleichung in $t$. A Unterschied der exponentiellen Substitution, $t$ kann *jeder *reelle Wert annehmen, so**keine Lösung** in $t$ ist für das Zeichen zu verwerfen; bleibt die Definitionsbedingungen $x > 0$. Aus jedem Wert von $t$ ergibt sich $x = a^{t}$, für die Definition des Logarithmus.
:::

:::esempio
$$
(\log_2 x)^{2} - 3 \log_2 x + 2 = 0
$$
Die Definitionsbedingung ist $x > 0$. Mit $t = \log_2 x$ wird die Gleichung $t^{2} - 3t + 2 = 0$, mit Lösungen $t = 1$ und $t = 2$, dann $x = 2^{1} = 2$ oder $x = 2^{2} = 4$, beide positiv und damit **akzeptierbar**.
:::

## Logarithmische Ungleichungen

:::teorema{#disequazioni-logaritmiche titolo="Ungleichungen mit gleicher Basis"}
Für $a > 0$, $a \neq 1$, die Ungleichung $\log_a A > \log_a B$ entspricht einem System, das die Definitionsbedingung enthält:

- wenn $a > 1$ Vers **sich aufrechterhält**, weil die Logarithmusfunktion streng monoton wächst:
$$
\begin{cases}
A > B \\
B > 0
\end{cases}
$$
- wenn $0 < a < 1$ **kehrt sich die Ungleichungsrichtung um**, weil die Funktion streng monoton fällt:
$$
\begin{cases}
A < B \\
A > 0
\end{cases}
$$

In jedem System erscheint die Bedingung für das **kleinere Thema**, da die positive Einstellung des anderen Themas auf die erste Ungleichung folgt. Die gleichen Regeln gelten für die Symbole $\geq$, $<$, $\leq$.
:::

:::esempio{titolo="Basis größer als 1"}
$$
\log_2 (3x - 2) > \log_2 (x + 4) \iff
\begin{cases}
3x - 2 > x + 4 \\
x + 4 > 0
\end{cases}
\iff
\begin{cases}
x > 3 \\
x > -4
\end{cases}
\iff x > 3
$$
Die Basis $2$ ist größer als $1$, also hält Vers **beim Wechsel zu Argumenten**.

::grafico{f="log(3*x-2)/log(2);log(x+4)/log(2)" xmin=-4.5 xmax=8.5 ymin=-3 ymax=5 area="log(3*x-2)/log(2);log(x+4)/log(2);3;8.5" punti="3,2.807,vuoto" titolo="Der Graph von $y = \log_2 (3x - 2)$ liegt oberhalb des gestrichelten Graphen von $y = \log_2 (x + 4)$, wenn $x > 3$ gilt"}
:::

:::esempio{titolo="Basis zwischen 0 und 1"}
$$
\log_{\frac{1}{3}} (x + 1) > \log_{\frac{1}{3}} (5 - x) \iff
\begin{cases}
x + 1 < 5 - x \\
x + 1 > 0
\end{cases}
\iff
\begin{cases}
x < 2 \\
x > -1
\end{cases}
\iff -1 < x < 2
$$
Die Basis $\dfrac{1}{3}$ liegt zwischen $0$ und $1$, also die Ungleichungsrichtung **gedreht** beim Wechsel zu den Argumenten.

::grafico{f="log(x+1)/log(1/3);log(5-x)/log(1/3)" xmin=-2 xmax=6 ymin=-3 ymax=3 area="log(x+1)/log(1/3);log(5-x)/log(1/3);-0.99;2" punti="2,-1,vuoto" legenda="y = \log_{\frac{1}{3}} (x + 1);y = \log_{\frac{1}{3}} (5 - x)" titolo="Bei der Basis $\dfrac{1}{3}$ fallen die Graphen. Der Graph von $y = \log_{\frac{1}{3}} (x + 1)$ liegt oberhalb des gestrichelten Graphen von $y = \log_{\frac{1}{3}} (5 - x)$, wenn $-1 < x < 2$ gilt"}
:::

:::teorema{#disequazioni-logaritmo-numero titolo="Ungleichung mit einer Zahl auf der rechten Seite"}
Die Ungleichung $\log_a A > k$ wird auf **Vergleich von Logarithmen** schriftlich $k = \log_a (a^{k})$:

- wenn $a > 1$, es ist $A > a^{k}$, und die Definitionsbedingung $A > 0$ folgt $A > a^{k} > 0$;
- wenn $0 < a < 1$ dem System entspricht
$$
\begin{cases}
A < a^{k} \\
A > 0
\end{cases}
$$

Für die Ungleichung $\log_a A < k$ tauschen sich die beiden Fälle aus: Wenn $0 < a < 1$ $A > a^{k}$ ergibt, und die Definitionsbedingung von $A > a^{k} > 0$; wenn $a > 1$ dem System entspricht
$$
\begin{cases}
A < a^{k} \\
A > 0
\end{cases}
$$

Zum Beispiel, mit einer Basis von mehr als $1$: $\log_3 (x - 1) > 2$ entspricht $x - 1 > 3^{2} = 9$, das heißt $x > 10$.

::grafico{f="log(x-1)/log(3);2" xmin=-0.5 xmax=14 ymin=-3 ymax=4 area="log(x-1)/log(3);2;10;14" asintoti="x=1" punti="10,2,vuoto" titolo="Der Graph von $y = \log_3 (x - 1)$ liegt oberhalb der Geraden $y = 2$, wenn $x > 10$ gilt"}
:::
