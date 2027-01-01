---
titolo: "Logarithmen, logarithmische Gleichungen und Ungleichungen"
sommario: "Definition und Eigenschaften des Logarithmus, Basiswechsel und Graph der Logarithmusfunktion. Wir lösen logarithmische Gleichungen und Ungleichungen sowie Exponentialgleichungen mithilfe von Logarithmen. Anwendungen sind der pH-Wert, die Dezibelskala und die Magnitude von Erdbeben."
---

## Definition des Logarithmus

:::definizione{#definizione-logaritmo titolo="Logarithmus"}
Die Gleichung $2^x = 8$ hat die Lösung $x = 3$, denn $8$ ist die dritte Potenz von $2$. Auch die Gleichung $2^x = 3$ hat genau eine Lösung, weil die Funktion $y = 2^x$ streng monoton wächst und jeden positiven Wert annimmt. Das haben wir im Kapitel über Exponentialfunktionen gesehen. Diese Lösung ist jedoch keine ganze Zahl und lässt sich nicht ohne Weiteres im Kopf bestimmen. Ein solcher Exponent heißt Logarithmus.

$a$ und $b$ sind reelle Zahlen mit $a > 0$, $a \neq 1$ und $b > 0$. Der **logarithm** zu Basis $a$ von $b$ ist der Exponent, zu dem $a$ angehoben wird, um $b$ zu erhalten:
$$
\log_a b = x \iff a^x = b .
$$
Die Zahl $a$ wird als **base**bezeichnet, und $b$ wird als**argument** des Logarithmus bezeichnet. Zum Beispiel $\log_2 8 = 3$, weil $2^3 = 8$, $\log_5 \dfrac{1}{25} = -2$, weil $5^{-2} = \dfrac{1}{25}$, und $\log_9 3 = \dfrac{1}{2}$, weil $9^{\frac{1}{2}} = \sqrt{9} = 3$. Die Lösung von $2^x = 3$ wird dann $x = \log_2 3$ geschrieben und ist etwa $1{,}585$ wert.

::grafico{f="2^x;3" punti="1.585,3,pieno" segmenti="1.585,0,1.585,3" xmin=-3 xmax=4 ymin=-1 ymax=9 legenda="y = 2^x;y = 3" titolo="Der Graph von $2^x$ trifft die Gerade $y = 3$ im Punkt mit der Abszisse $\log_2 3 \approx 1{,}585$"}

:::

:::osservazione{#esistenza-logaritmo titolo="Voraussetzungen für die Begründung und das Argument"}
Die drei Bedingungen in der Definition stellen sicher, dass der erforderliche Exponent existiert und einzigartig ist.

- Die Basis ist positiv, weil Potenzen mit einer negativen Basis nicht für alle realen Exponenten definiert sind. $(-4)^{\frac{1}{2}}$ wäre zum Beispiel $\sqrt{-4}$, was keine reelle Zahl ist.
- Die Basis unterscheidet sich von $1$, da $1^x = 1$ für jeden $x$. Die Gleichung $1^x = 5$ hat daher keine Lösungen, während $1^x = 1$ unendlich viele hat.
- Das Argument ist positiv, weil für $a > 0$ die Potenz $a^x$ für jeden $x$ positiv ist. $\log_2 0$ und $\log_2 (-4)$ sind somit undefiniert, da keine Potenz von $2$ $0$ oder $-4$ entspricht.

Der Wert des Logarithmus selbst kann positiv, null oder negativ sein. Zum Beispiel $\log_{10} 0{,}1 = -1$, weil $10^{-1} = 0{,}1$.
:::

:::definizione{#logaritmo-naturale-decimale titolo="Natürliches und logarithmisches Logarithmus"}
Zwei Basen erscheinen häufiger als die anderen. Der **logaritmo naturale** basiert auf der Nummer $e \approx 2{,}718$, die in das Argument Exponentialfunktionen eingeführt wurde, und zeigt mit $\ln$:
$$
\ln b = \log_e b .
$$
Der **gemeinsame Logarithmus** hat Basis $10$ und ist $\log_{10}$ geschrieben. Auf einem Rechner entsprechen die beiden Logarithmen den Schlüsseln "ln" und "log". Zum Beispiel $\ln e^3 = 3$, $\ln 1 = 0$, $\log_{10} 1000 = 3$ und $\log_{10} 0{,}01 = -2$.

Der Dezimallogar erlaubt die Zählung einer Zahl. Eine Zahl $N$ mit $100 \leq N < 1000$ hat drei Ziffern und sein Dezimallogarium erfüllt $2 \leq \log_{10} N < 3$; zum Beispiel $\log_{10} 350 \approx 2{,}544$.
:::

::::teorema{#identita-logaritmiche titolo="Auswirkungen der Definition"}
Sowohl $a > 0$ mit $a \neq 1$. Gleichgestellte
$$
\log_a 1 = 0 ,
\qquad
\log_a a = 1 ,
\qquad
a^{\log_a b} = b \quad \text{für alle } b > 0 ,
\qquad
\log_a \left( a^x \right) = x \quad \text{für alle } x \in \mathbb{R} .
$$
Die letzten beiden Gleichheiten vereinfachen Ausdrücke, die eine Potenz und einen Logarithmus mit der gleichen Basis enthalten. Zum Beispiel $3^{\log_3 7} = 7$, $e^{\ln 5} = 5$ und $\log_2 2^{10} = 10$. Sie zeigen auch, dass die Funktionen $a^x$ und $\log_a x$ umgekehrt voneinander sind, was den Graphen der logarithmischen Funktion bestimmt.

:::dimostrazione
Jede Gleichheit folgt, indem man die Definition eines Logarithmus in die eine oder andere Richtung liest. Da $a^0 = 1$ ist der Exponent, auf den $a$ angehoben werden muß, um $1$ zu erhalten, $0$, also $\log_a 1 = 0$. Da $a^1 = a$, es ist $\log_a a = 1$.

Für die dritte Gleichheit, Satz $x = \log_a b$. Durch die Definition eines Logarithmus, $a^x = b$, und ersetzen $x$ ergibt $a^{\log_a b} = b$. Für die vierte Gleichheit, der Exponent, auf die $a$ muss angehoben werden, um $a^x$ zu erhalten, ist genau $x$, also $\log_a \left( a^x \right) = x$.
:::
::::

:::esempio{titolo="Berechnung eines Logarithmus mit Definition"}
Um $\log_8 32$ zu bewerten, finden Sie den Exponenten $x$ so dass $8^x = 32$. Schreibe die beiden Potenzen mit der gleichen Basis $2$:
$$
8^x = 32
\iff
\left( 2^3 \right)^x = 2^5
\iff
2^{3x} = 2^5
\iff
3x = 5 ,
$$
wenn der letzte Schritt hält, weil zwei Potenzen mit derselben positiven Basis, die von $1$ abweichen, nur gleich sind, wenn ihre Exponenten gleich sind. Also gilt $\log_8 32 = \dfrac{5}{3}$.

$\log_{\frac{1}{3}} 27 = -3$, weil $\left( \dfrac{1}{3} \right)^{-3} = 3^3 = 27$ und $\log_{\sqrt{5}} 125 = 6$, weil $\left( \sqrt{5} \right)^6 = 5^3 = 125$.
:::

## Logarithmengesetze

:::richiamo{titolo="Potenzgesetze"}
Für $a > 0$ und real $s$, $t$, $r$ haben wir
$$
a^s \cdot a^t = a^{s + t} ,
\qquad
\frac{a^s}{a^t} = a^{s - t} ,
\qquad
\left( a^s \right)^r = a^{r s} .
$$
:::

::::teorema{#logaritmo-prodotto titolo="Logirithmus eines Produktes"}
$a > 0$ mit $a \neq 1$ und $u > 0$ und $v > 0$. Dann gilt
$$
\log_a (u v) = \log_a u + \log_a v .
$$
Der Logarithmus eines Produkts ist daher die Summe der Logarithmen seiner Faktoren. Zum Beispiel $\log_2 (4 \cdot 8) = \log_2 32 = 5$ und $\log_2 4 + \log_2 8 = 2 + 3 = 5$. Diese Regel lässt uns auch eine Summe wie $\log_6 4 + \log_6 9 = \log_6 36 = 2$ bewerten, wenn die einzelnen Logarithmen nicht mental gefunden werden können.

:::dimostrazione
Die Idee ist, dass Logarithmen Exponenten sind, und wenn Potenzen mit der gleichen Basis multipliziert werden, fügen ihre Exponenten hinzu. $s = \log_a u$ und $t = \log_a v$. Mit der Definition eines Logarithmus, $u = a^s$ und $v = a^t$, so
$$
u v = a^s \cdot a^t = a^{s + t}
$$
durch die Produktregel für Befugnisse. $s + t$ ist daher der Exponent, auf den $a$ angehoben werden muss, um $u v$ zu erhalten, d. h. $\log_a (u v) = s + t = \log_a u + \log_a v$.
:::
::::

::::teorema{#logaritmo-quoziente titolo="Logarithmum eines Quotienten"}
$a > 0$ mit $a \neq 1$ und $u > 0$ und $v > 0$. Dann gilt
$$
\log_a \frac{u}{v} = \log_a u - \log_a v .
$$
Zum Beispiel $\log_3 54 - \log_3 2 = \log_3 27 = 3$. Mit $u = 1$ erhält man den Sonderfall $\log_a \dfrac{1}{v} = -\log_a v$, weil $\log_a 1 = 0$; z.B. $\log_2 \dfrac{1}{32} = -5$.

:::dimostrazione
Mit $s = \log_a u$ und $t = \log_a v$ hat es $u = a^s$ und $v = a^t$. Die quotient Regel für die Befugnisse gibt
$$
\frac{u}{v} = \frac{a^s}{a^t} = a^{s - t} ,
$$
$\log_a \dfrac{u}{v} = s - t = \log_a u - \log_a v$.
:::
::::

::::teorema{#logaritmo-potenza titolo="Logarithmus einer Potenz"}
$a > 0$ mit $a \neq 1$, $u > 0$ und $r$ eine reelle Zahl sein. Dann gilt
$$
\log_a \left( u^r \right) = r \log_a u .
$$
Der Exponent im Argument wird daher zu einem Koeffizienten, der den Logarithmus multipliziert. Zum Beispiel $\log_2 8^5 = 5 \log_2 8 = 15$ und $\log_3 \sqrt{3} = \log_3 3^{\frac{1}{2}} = \dfrac{1}{2}$. Diese Regel bringt einen unbekannten von einem Exponenten, weshalb es hilft, exponentielle Gleichungen mit verschiedenen Basen zu lösen.

:::dimostrazione
Mit $s = \log_a u$ gilt $u = a^s$. Durch die Macht-von-eine-Macht-Regel,
$$
u^r = \left( a^s \right)^r = a^{r s} ,
$$
$\log_a \left( u^r \right) = r s = r \log_a u$.
:::
::::

:::esempio{titolo="Logarithmenausdrücke entwickeln und zusammenführen"}
Für $p > 0$ und $q > 0$ lassen sich die drei Regeln den folgenden Logarithmus erweitern:
$$
\begin{aligned}
\log_3 \frac{27 p^2}{\sqrt{q}}
&= \log_3 27 + \log_3 p^2 - \log_3 q^{\frac{1}{2}} \\[6pt]
&= 3 + 2 \log_3 p - \frac{1}{2} \log_3 q .
\end{aligned}
$$
Lesen Sie von rechts nach links, die gleichen Regeln kombinieren mehrere Logarithmen zu einem:
$$
2 \ln 3 + \ln 5 - \ln 9 = \ln 9 + \ln 5 - \ln 9 = \ln \frac{9 \cdot 5}{9} = \ln 5 .
$$
:::

:::attenzione
Die Regeln gelten für die Produkte, die Quotienten und die Befugnisse in diesem Argument. Es gibt keine entsprechende Formel für den Logarithmus einer Summe. Zum Beispiel
$$
\log_2 (2 + 6) = \log_2 8 = 3 ,
\qquad
\log_2 2 + \log_2 6 = \log_2 12 \approx 3{,}585 ,
$$
$\log_2 (2 + 6) \neq \log_2 2 + \log_2 6$. Ebenso unterscheidet sich der Quotient von zwei Logarithmen vom Logarithmus ihres Quotients, weil $\dfrac{\log_2 8}{\log_2 4} = \dfrac{3}{2}$, wohingegen $\log_2 \dfrac{8}{4} = 1$.
:::

:::osservazione{#proprieta-e-dominio titolo="Die Eigenschaften und Bedingungen zu den Argumenten"}
Die Regeln halten, wenn *alle* die beteiligten Argumente positiv sind. Wenn die Argumente einen unbekannten enthalten, können die beiden Ausdrücke in einer Identität verschiedene Domänen haben.

- Der Ausdruck $\ln \left( x^2 \right)$ ist für jeden $x \neq 0$ definiert, während $2 \ln x$ nur für $x > 0$ definiert ist. Für $x \neq 0$ ist die richtige Gleichheit $\ln \left( x^2 \right) = 2 \ln |x|$, weil $x^2 = |x|^2$ und $|x| > 0$.
- Der Ausdruck $\ln \big( (x - 1)(x - 2) \big)$ ist für $x < 1$ oder $x > 2$ definiert, während $\ln (x - 1) + \ln (x - 2)$ nur für $x > 2$ definiert ist.

Die Anwendung einer Regel, die den Bereich einer Gleichung vergrößert, kann Lösungen einführen, die die ursprüngliche Gleichung nicht hat. Aus diesem Grund ist der erste Schritt bei der Lösung logarithmischer Gleichungen, die Domain-Bedingungen aufzuschreiben.
:::

## Basiswechsel

::::teorema{#cambiamento-base titolo="Formel für die grundlegende Änderung"}
Wissenschaftliche Rechner liefern in der Regel nur Logarithmen zu Basen $e$ und $10$. Die folgende Formel lässt uns einen Logarithmus in jeder Basis mit Logarithmen in einer anderen Basis berechnen.

$a$ und $c$ sind positive Zahlen, die sich von $1$ unterscheiden, und $b > 0$. Dann gilt
$$
\log_a b = \frac{\log_c b}{\log_c a} .
$$
Zum Beispiel
$$
\log_2 3 = \frac{\ln 3}{\ln 2} \approx \frac{1{,}0986}{0{,}6931} \approx 1{,}585 ,
\qquad
\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3} ,
$$
und das zweite Ergebnis stimmt mit dem aus der Definition gewonnenen überein.

:::dimostrazione
Die Idee ist, den Logarithmus auf Basis $c$ beider Seiten der Gleichheit zu bringen, die $\log_a b$ definiert. Es stellt sich $x = \log_a b$, dann $a^x = b$. Die beiden Seiten sind gleich positive Zahlen und haben daher den gleichen Logarithmus zu Basis $c$:
$$
\log_c \left( a^x \right) = \log_c b .
$$
Nach der Machtregel für Logarithmen ist die linke Seite $x \log_c a$, also $x \log_c a = \log_c b$. Da $a \neq 1$ haben wir $\log_c a \neq 0$, weil die einzige Zahl, deren Logarithmus Null ist, $1$ ist. Wir können also durch $\log_c a$ teilen, um $x = \dfrac{\log_c b}{\log_c a}$ zu erhalten.
:::
::::

:::esempio{titolo="Auswirkungen der Formel der grundlegenden Änderung"}
- Wenn wir auch $b \neq 1$ haben, dann gibt $c = b$ $\log_a b = \dfrac{\log_b b}{\log_b a} = \dfrac{1}{\log_b a}$ an. Zum Beispiel $\log_4 2 = \dfrac{1}{\log_2 4} = \dfrac{1}{2}$.
- Mit der gegenseitigen Basis haben Sie $\log_{\frac{1}{a}} b = \dfrac{\log_a b}{\log_a \frac{1}{a}} = -\log_a b$, weil $\log_a \dfrac{1}{a} = -1$. Zum Beispiel $\log_{\frac{1}{2}} 8 = -3$.
- Wenn die Basis eine Potenz ist, haben wir $\log_{a^2} b = \dfrac{\log_a b}{\log_a a^2} = \dfrac{1}{2} \log_a b$. Zum Beispiel $\log_9 x = \dfrac{1}{2} \log_3 x$ für $x > 0$.

Die letzte Gleichheit hilft, Gleichungen zu lösen, die Logarithmen mit verschiedenen Basen enthalten. Die Gleichung $\log_3 x + \log_9 x = 3$ mit $x > 0$ wird
$$
\log_3 x + \frac{1}{2} \log_3 x = 3
\iff
\frac{3}{2} \log_3 x = 3
\iff
\log_3 x = 2 ,
$$
$x = 3^2 = 9$.
:::

## Die Logarithmusfunktion

:::richiamo{titolo="Exponentialfunktion"}
Sowohl $a > 0$ mit $a \neq 1$. Funktion $y = a^x$ hat Domäne $\mathbb{R}$ und Bild $(0, +\infty)$, seine Grafik geht durch Punkt $(0, 1)$ und ist stark aufsteigend, wenn $a > 1$, strstreng monoton fallend, wenn $0 < a < 1$.
:::

:::definizione{#funzione-logaritmica titolo="Logarithmusfunktion"}
Da $y = a^x$ streng monoton ist und jeden positiven Wert nimmt, gibt es für jedes $x > 0$ genau einen Exponenten $y$, sodass $a^y = x$, nämlich $y = \log_a x$. Die Funktion
$$
y = \log_a x , \qquad x > 0 ,
$$
wird die **logarithmische Funktion**mit Basis $a$ genannt und ist die**inverse Funktion** von $y = a^x$. Der Punkt $(p, q)$ liegt auf dem Graphen der exponentiellen Funktion, wenn und nur, wenn der Punkt $(q, p)$ auf dem Graphen des Logarithmus liegt. Die Interchanging-Koordinaten spiegeln einen Punkt über den Winkel Winkelhalbierende $y = x$ wider, so dass die beiden Graphen Reflexionen von einander über diese Linie sind.

$(3, 8)$ liegt zum Beispiel auf dem Graphen von $2^x$, also liegt $(8, 3)$ auf dem Graphen von $\log_2 x$. Die Spalten der Tabelle für $2^x$ werden miteinander vertauscht
$$
\log_2 \frac{1}{4} = -2 ,
\quad
\log_2 \frac{1}{2} = -1 ,
\quad
\log_2 1 = 0 ,
\quad
\log_2 2 = 1 ,
\quad
\log_2 4 = 2 ,
\quad
\log_2 8 = 3 .
$$

::grafico{f="2^x;log(x)/log(2);x" punti="1,2,pieno;2,1,pieno" segmenti="1,2,2,1" xmin=-4 xmax=6 ymin=-4 ymax=6 uguale=1 legenda="y = 2^x;y = \log_2 x;y = x" titolo="Die Graphen von $2^x$ und $\log_2 x$ sind symmetrisch zur Geraden $y = x$. Dem Punkt $(1, 2)$ des ersten entspricht der Punkt $(2, 1)$ des zweiten"}

:::

::::teorema{#proprieta-funzione-logaritmica titolo="Eigenschaften der logarithmischen Funktion"}
Sowohl $a > 0$ mit $a \neq 1$. Die Funktion $y = \log_a x$ hat folgende Eigenschaften.

- Die Domäne ist $(0, +\infty)$ und die Reichweite ist $\mathbb{R}$.
- Die Grafik geht durch die Punkte $(1, 0)$ und $(a, 1)$.
- Wenn $a > 1$ die Funktion **extrem erhöht ist**; ist negativ für $0 < x < 1$ und positiv für $x > 1$.
- Wenn $0 < a < 1$ die Funktion **sehr monoton fallend** ist, ist sie positiv bei $0 < x < 1$ und negativ bei $x > 1$.
- Die $y$-Achse ist eine vertikale Asymptote. $x$ nähert sich $0$ von rechts, $\log_a x$ strebt gegen $-\infty$ wenn $a > 1$ und $+\infty$ wenn $0 < a < 1$.

Da $\log_{\frac{1}{a}} x = -\log_a x$ sind die Graphen von $\log_a x$ und $\log_{\frac{1}{a}} x$ Reflexionen von einander über die $x$-Achse. Zum Beispiel $\log_2 4 = 2$ und $\log_{\frac{1}{2}} 4 = -2$.

::grafico{f="log(x)/log(2);log(x)/log(0.5)" punti="1,0,pieno;2,1,pieno;2,-1,pieno" asintoti="x=0" xmin=-1 xmax=8 ymin=-4 ymax=4 legenda="y = \log_2 x;y = \log_{\frac{1}{2}} x" titolo="Bei der Basis $2$ steigt der Logarithmus, bei der Basis $\dfrac{1}{2}$ fällt er. Beide Graphen verlaufen durch $(1, 0)$ und haben die $y$-Achse als Asymptote"}

:::dimostrazione
Die Domäne und der Bereich des Logarithmus sind der Bereich und die Domäne der exponentiellen Funktion, da die beiden Funktionen invers sind. Die beiden Punkte folgen aus $\log_a 1 = 0$ und $\log_a a = 1$.

Um die Monotonizität zu beweisen, ist es die Idee, zwei Argumente zu vergleichen, indem sie als Potenzen von $a$. $a > 1$ und $0 < x_1 < x_2$. $y_1 = \log_a x_1$ und $y_2 = \log_a x_2$, also $x_1 = a^{y_1}$ und $x_2 = a^{y_2}$. Wenn $y_1 \geq y_2$, dann, weil $a^x$ steigt, würden wir $a^{y_1} \geq a^{y_2}$ haben, das heißt, $x_1 \geq x_2$, die der Voraussetzung widersprechen. $y_1 < y_2$, und die Funktion wird streng erhöht. Für $0 < a < 1$ verwendet dasselbe Argument eine abnehmende Exponentialfunktion.

Das Zeichen folgt aus der Monotonie. Für $a > 1$ und $x > 1$ haben wir $\log_a x > \log_a 1 = 0$ und für $0 < x < 1$ haben wir $\log_a x < 0$.
:::
::::

:::osservazione{titolo="Der Logarithmus wächst langsam"}
Für $a > 1$ steigt der Logarithmus, aber seine Werte wachsen sehr langsam. $\log_{10} x$ entspricht zum Beispiel $6$ nur, wenn $x = 1\,000\,000$. Aus diesem Grund sind Logarithmen nützlich, um Größen darzustellen, die viele Größenordnungen umfassen.

Eine natürliche Zahl von $N$ mit $k$ Ziffern entspricht $10^{k - 1} \leq N < 10^k$, also $k - 1 \leq \log_{10} N < k$. Zum Beispiel
$$
\log_{10} 2^{100} = 100 \log_{10} 2 \approx 30{,}1 ,
$$
$2^{100}$ hat also $31$ Ziffern.
:::

## Aus bekannten Graphen abgeleitete Graphen

:::teorema{#trasformazioni-grafico titolo="Logarithmus-Grafik-Umwandlungen"}
Ausgehend von dem Graphen von $y = \log_a x$ erhalten wir Graphen anderer Funktionen durch die geometrischen Transformationen, die für Exponentialfunktionen verwendet werden.

- $y = \log_a (x - h)$: Horizontale Translation von $h$; die Domain wird $x > h$ und das Asymptote wird $x = h$.
- $y = \log_a x + k$ ergibt eine vertikale Verschiebung um $k$.
- $y = -\log_a x$ gibt eine Reflexion über die $x$-Achse.
- $y = \log_a (-x)$: Symmetrie gegenüber der Achse $y$; die Domäne wird zu $x < 0$.
- $y = \left| \log_a x \right|$ spiegelt den Teil des Diagramms unter der $x$-Achse nach oben über die Achse.
- $y = \log_a |x|$ hat Domäne $x \neq 0$ und sein Graph ist symmetrisch um die $y$-Achse.

Diese Diagramme zeigen das Zeichen einer Funktion und die Anzahl der Lösungen einer Gleichung. $y = \log_2 (4x)$ kann zum Beispiel $y = \log_2 4 + \log_2 x = 2 + \log_2 x$ geschrieben werden, so dass sein Graph der Graph von $\log_2 x$ ist, der um $2$ nach oben verschoben wird.
:::

:::esempio{titolo="Ein translierter Logarithmus"}
Das Diagramm von $y = \log_2 (x + 3) - 1$ wird durch Verschiebung des Diagramms von $\log_2 x$ um $3$ Einheiten nach links und $1$ Einheit nach unten ermittelt. Die Domäne ist $x > -3$ und die Asymptote die Gerade $x = -3$. Die Grafik schneidet die $x$-Achse, in der
$$
\log_2 (x + 3) = 1
\iff
x + 3 = 2
\iff
x = -1 ,
$$
und trifft auf Achse $y$ am Punkt der Bestellung $\log_2 3 - 1 \approx 0{,}585$.

::grafico{f="log(x+3)/log(2)-1;log(x)/log(2)" punti="-1,0,pieno;0,0.585,pieno" asintoti="x=-3" xmin=-4 xmax=6 ymin=-4 ymax=4 legenda="y = \log_2 (x + 3) - 1;y = \log_2 x" titolo="Der Graph von $\log_2 (x + 3) - 1$ entsteht aus dem von $\log_2 x$ durch Verschiebung um $3$ nach links und um $1$ nach unten. Die Asymptote ist $x = -3$"}

:::

:::esempio{titolo="logarithmischer Absolutwert und absoluter Logarithmuswert"}
Die Funktion $y = \ln |x|$ ist für $x \neq 0$ definiert. Bei $x > 0$ ergibt sich die Zahl $\ln x$; außerdem $\ln |-x| = \ln |x|$, so dass die Abbildung symmetrisch zur Achse $y$ ist und durch $(1, 0)$ und $(-1, 0)$ geht.

::grafico{f="log(x);log(-x)" punti="1,0,pieno;-1,0,pieno" asintoti="x=0" xmin=-5 xmax=5 ymin=-4 ymax=3 legenda="y = \ln x,\ x > 0;y = \ln (-x),\ x < 0" titolo="Der Graph von $\ln |x|$ besteht aus dem Graphen von $\ln x$ für $x > 0$ und seinem Spiegelbild an der $y$-Achse für $x < 0$"}

Die Funktion $y = |\ln x|$ ist für $x > 0$ definiert. Für $x \geq 1$ ist es $\ln x \geq 0$, dann $|\ln x| = \ln x$; für $0 < x < 1$ ist es $\ln x < 0$, dann $|\ln x| = -\ln x$ und die Grafik wird über die Achse $x$ gekippt. Das Minimum ist $0$ und erreicht $x = 1$.

::grafico{f="abs(log(x))" punti="1,0,pieno" asintoti="x=0" xmin=-1 xmax=6 ymin=-1 ymax=4 titolo="Graph von $|\ln x|$. Der Abschnitt von $\ln x$ mit $0 < x < 1$ wird nach oben an der $x$-Achse gespiegelt"}

:::

## Definitionsbereich von Funktionen mit Logarithmen

:::teorema{#condizioni-esistenza titolo="Bedingungen für das Vorhandensein eines logarithmischen Ausdrucks"}
Für die Werte von $x$, die die folgenden Bedingungen erfüllen, ist ein Ausdruck definiert, der Logarithmen enthält *simultan*:

- das Argument jedes Logarithmus ist streng positiv;
- wenn die Basis $x$ enthält, ist die Basis positiv und unterscheidet sich von $1$;
- Jeder Nenner unterscheidet sich von $0$ und jeder Radikand einer Gleichindexwurzel ist größer oder gleich $0$.

Die Bedingungen sind systemisch, und die Domäne ist die Menge der Lösungen des Systems. Zum Beispiel $f(x) = \ln \left( 4 - x^2 \right) + \log_3 x$ erfordert
$$
\begin{cases}
4 - x^2 > 0 \\[4pt]
x > 0
\end{cases}
\iff
\begin{cases}
-2 < x < 2 \\[4pt]
x > 0
\end{cases}
\iff
0 < x < 2 ,
$$
also ist die Domäne $(0, 2)$.
:::

:::esempio{titolo="Eine Basis, die die Unbekannte enthält"}
Die Funktion $f(x) = \log_x (6 - x)$ hat ihre Variable in der Basis. Die Bedingungen sind
$$
\begin{cases}
x > 0 \\[4pt]
x \neq 1 \\[4pt]
6 - x > 0
\end{cases}
\iff
\begin{cases}
x > 0 \\[4pt]
x \neq 1 \\[4pt]
x < 6
\end{cases}
$$
also ist die Domäne $(0, 1) \cup (1, 6)$. Zum Beispiel $f(2) = \log_2 4 = 2$.

Die Funktion $g(x) = \sqrt{\ln x}$ erfordert stattdessen $x > 0$ und $\ln x \geq 0$. Da der natürliche Logarithmus steigt und $\ln 1 = 0$, die zweite Bedingung $x \geq 1$ entspricht, ist die Domäne $[1, +\infty)$.
:::

## Logarithmische Gleichungen

:::teorema{#equazioni-elementari titolo="Logarithmische Grundgleichungen"}
Eine **logarithmische Gleichung** ist eine Gleichung, bei der die Unbekannte im Argument oder in der Basis eines Logarithmus erscheint. Die einfachste Form ist $\log_a f(x) = c$, mit $a > 0$, $a \neq 1$ und einer reellen Zahl $c$. Durch die Definition des Logarithmus,
$$
\log_a f(x) = c
\iff
f(x) = a^c .
$$
In diesem Fall erfüllt jede Lösung die Domänenbedingung $f(x) > 0$, weil $a^c > 0$. Zum Beispiel
$$
\log_3 (2x + 1) = 2
\iff
2x + 1 = 9
\iff
x = 4 .
$$
:::

::::teorema{#equazioni-stessa-base titolo="Gleichstellung von zwei Logarithmen mit derselben Basis"}
Sowohl $a > 0$ mit $a \neq 1$. Für die Werte $x$, für die $f(x) > 0$ und $g(x) > 0$, haben wir
$$
\log_a f(x) = \log_a g(x)
\iff
f(x) = g(x) .
$$
Das Theorem gibt die folgende Methode zur Lösung logarithmischer Gleichungen.

1. Schreiben Sie die Domainbedingungen als System und finden Sie die Domäne der Gleichung.
2. Verwenden Sie die Logarithmusregeln, um die Gleichung in Form $\log_a A(x) = \log_a B(x)$ zu schreiben.
3. Gleichung $A(x) = B(x)$ wird gelöst.
4. Bewahren Sie nur die Lösungen in der Domäne auf.

:::dimostrazione
Die Idee ist, dass eine rein monotone Funktion unterschiedliche Werte an verschiedenen Punkten nimmt. Wenn $f(x) = g(x)$, die beiden Logarithmen haben das gleiche Argument und sind daher gleich. Umgekehrt, wenn $f(x) \neq g(x)$, zum Beispiel $f(x) < g(x)$, dann, weil $\log_a$ ist streng monoton haben wir $\log_a f(x) \neq \log_a g(x)$. Daher sind die Logarithmen nur dann gleich, wenn ihre Argumente gleich sind.
:::
::::

:::esempio{titolo="Eine Gleichung mit der Summe von zwei Logarithmen"}
Die Ungleichung ist $\log_2 (x + 2) + \log_2 (x - 1) = 2$. Die Domain-Bedingungen sind
$$
\begin{cases}
x + 2 > 0 \\[4pt]
x - 1 > 0
\end{cases}
\iff
x > 1 .
$$
Für $x > 1$ sind beide Argumente positiv, so dass wir die Produktregel anwenden und $2 = \log_2 4$ schreiben können:
$$
\log_2 \big( (x + 2)(x - 1) \big) = \log_2 4
\iff
x^2 + x - 2 = 4
\iff
x^2 + x - 6 = 0 .
$$
Die Lösungen von $x^2 + x - 6 = 0$ sind $x = 2$ und $x = -3$. Nur $x = 2$ erfüllt $x > 1$, so dass die Gleichung die einzigartige Lösung $x = 2$ hat. Tatsächlich gilt $\log_2 4 + \log_2 1 = 2 + 0 = 2$.
:::

:::attenzione
Ohne die Domainbedingungen würden wir auch $x = -3$ akzeptieren, was keine Lösung ist, denn bei $x = -3$ sind die Ausdrücke $\log_2 (-1)$ und $\log_2 (-4)$ undefiniert. Die Gleichung $(x + 2)(x - 1) = 4$ hat mehr Lösungen als die ursprüngliche Gleichung, weil $\log_2 \big( (x + 2)(x - 1) \big)$ auch für $x < -2$ definiert ist, wo die separaten Logarithmen undefiniert sind.
:::

:::esempio{#equazioni-sostituzione titolo="Gleichungen durch Substitution lösen"}
Wenn das Unbekannte nur innerhalb desselben Logarithmus erscheint, ersetzen Sie diesen Logarithmus durch eine neue Variable. In der Gleichung
$$
\left( \log_2 x \right)^2 - \log_2 x - 2 = 0 ,
\qquad
x > 0 ,
$$
$t = \log_2 x$ für $t^2 - t - 2 = 0$ mit den Lösungen $t = 2$ und $t = -1$. Dann zurück zum ursprünglichen unbekannten $x$:
$$
\log_2 x = 2 \iff x = 4 ,
\qquad
\log_2 x = -1 \iff x = \frac{1}{2} .
$$
Beide Werte sind positiv, so dass die Lösungen $x = 4$ und $x = \dfrac{1}{2}$ sind.
:::

:::osservazione{#metodo-grafico titolo="Die Gleichungen sind mit dem Diagramm gelöst"}
Gleichung $\log_2 x = 3 - x$ enthält die Unbekannte sowohl im Argument eines Logarithmus als auch aus, und sie löst sich nicht durch die vorherigen Methoden. Seine Lösungen sind die Abszissen der Punkte, die den Diagrammen von $y = \log_2 x$ und $y = 3 - x$ gemeinsam sind. Das erste Diagramm ist immer größer und das zweite ist monoton fallend, also treffen sie sich am meisten an einem Punkt. Für $x = 2$ ist es $\log_2 2 = 1$ und $3 - 2 = 1$, daher ist $x = 2$ die einzige Lösung.

::grafico{f="log(x)/log(2);3-x" punti="2,1,pieno" segmenti="2,0,2,1" xmin=-1 xmax=6 ymin=-3 ymax=4 legenda="y = \log_2 x;y = 3 - x" titolo="Der steigende Graph von $\log_2 x$ und die fallende Gerade $y = 3 - x$ schneiden sich nur in $(2, 1)$"}

Wenn die Lösung nicht gefunden wird, werden aus dem Diagramm die Anzahl der Lösungen und die Intervalle, in denen sie sich befinden, und die annähernden Werte mit dem Rechner berechnet.
:::

## Exponentialgleichungen durch Logarithmieren lösen

:::teorema{#esponenziali-con-logaritmi titolo="Exponentialgleichungen durch Logarithmieren lösen"}
Sowohl $a > 0$ mit $a \neq 1$. Wenn $b > 0$, dann durch die Definition eines Logarithmus,
$$
a^{f(x)} = b
\iff
f(x) = \log_a b .
$$
Wenn $b \leq 0$, die Gleichung hat keine Lösungen, weil $a^{f(x)} > 0$. Zum Beispiel
$$
3^{x - 1} = 5
\iff
x - 1 = \log_3 5
\iff
x = 1 + \log_3 5 \approx 2{,}465 .
$$
Wenn beide Seiten Potenzen mit unterschiedlichen Basen sind, $a^{f(x)} = c^{g(x)}$, sind sie beide positiv, also nehmen wir den natürlichen Logarithmus beider Seiten. Die Logarithmuseigenschaften einer Potenz ergeben sich aus
$$
f(x) \ln a = g(x) \ln c .
$$
:::

:::esempio{titolo="Zwei verschiedene Basen"}
Die Ungleichung ist $2^{x + 1} = 5^x$. Unter dem natürlichen Logarithmus beider Seiten gibt
$$
\begin{aligned}
(x + 1) \ln 2 &= x \ln 5 \\[6pt]
x \ln 5 - x \ln 2 &= \ln 2 \\[6pt]
x \left( \ln 5 - \ln 2 \right) &= \ln 2 .
\end{aligned}
$$
Da $\ln 5 - \ln 2 = \ln \dfrac{5}{2} > 0$ können wir teilen, um
$$
x = \frac{\ln 2}{\ln \frac{5}{2}} \approx 0{,}756 .
$$
:::

:::esempio{titolo="Ersatz durch Exponentielle"}
In der Gleichung $e^{2x} - e^x - 6 = 0$ Satz $t = e^x$, mit $t > 0$ und beobachten, dass $e^{2x} = \left( e^x \right)^2 = t^2$. Man erhält
$$
t^2 - t - 6 = 0
\iff
(t - 3)(t + 2) = 0 ,
$$
mit Lösungen $t = 3$ und $t = -2$. Der Wert $t = -2$ erfüllt $t > 0$ nicht, da ein Exponential immer positiv ist. Das bleibt $e^x = 3$, also hat die Gleichung die einzigartige Lösung $x = \ln 3$.
:::

:::esempio{titolo="Halbwertszeit und Verdoppelungszeit"}
In den Zerfallsmodellen ist die Menge, die zum Zeitpunkt $t$ vorhanden ist, $N(t) = N_0 e^{-k t}$, wobei $N_0$ die Anfangsmenge und $k > 0$ eine Konstante im Modell ist. Die **Halbwertszeit** $T$ ist die Zeit nach der $N(T) = \dfrac{N_0}{2}$:
$$
e^{-k T} = \frac{1}{2}
\iff
-k T = \ln \frac{1}{2} = -\ln 2
\iff
T = \frac{\ln 2}{k} .
$$
Mit $k = 0{,}05$ pro Jahr liegt es $T = \dfrac{\ln 2}{0{,}05} \approx 13{,}9$ Jahre. Die Menge wird ebenfalls auf $10\%$ des Anfangswerts nach $\dfrac{\ln 10}{0{,}05} \approx 46{,}1$ Jahre.

Für ein Kapital in Höhe von $2\%$ Mio. EUR pro Jahr beträgt das Kapital nach $t$ Jahren $C_0 \cdot 1{,}02^t$. Das Kapital verdoppelt sich, wenn $1{,}02^t = 2$, d.h. nach $t = \dfrac{\ln 2}{\ln 1{,}02} \approx 35{,}0$ Jahren.
:::

## Logarithmische und exponentielle Ungleichungen

::::teorema{#disequazioni-logaritmiche titolo="Logarithmische Ungleichungen"}
$a > 0$ mit $a \neq 1$ und $f(x) > 0$ und $g(x) > 0$.

- Wenn $a > 1$, dann $\log_a f(x) < \log_a g(x) \iff f(x) < g(x)$, so ist die Richtung der Ungleichung **erhalten bleibt**.
- Wenn $0 < a < 1$, dann $\log_a f(x) < \log_a g(x) \iff f(x) > g(x)$, so wird die Richtung der Ungleichung **umgekehrt**.

Das gleiche gilt für $\leq$, $>$ und $\geq$. Um eine logarithmische Ungleichung zu lösen, schreiben Sie ein System, das die Domänenbedingungen und die Ungleichung zwischen den Argumenten enthält. Zum Beispiel seit $3 = \log_2 8$,
$$
\log_2 (x - 1) \leq 3
\iff
\begin{cases}
x - 1 > 0 \\[4pt]
x - 1 \leq 8
\end{cases}
\iff
1 < x \leq 9 .
$$

::grafico{f="log(x-1)/log(2);3" punti="9,3,pieno;9,0,pieno;1,0,vuoto" segmenti="9,0,9,3" asintoti="x=1" xmin=-1 xmax=11 ymin=-3 ymax=5 legenda="y = \log_2 (x - 1);y = 3" titolo="Der Graph von $\log_2 (x - 1)$ liegt unter der Geraden $y = 3$ oder trifft sie für $1 < x \leq 9$"}

:::dimostrazione
Sowohl $a > 1$. Wenn $f(x) < g(x)$, dann seit $\log_a$ ist streng zu erhöhen, haben wir $\log_a f(x) < \log_a g(x)$. Wenn stattdessen $f(x) \geq g(x)$, die gleiche Argumentation ergibt $\log_a f(x) \geq \log_a g(x)$. Die Ungleichung zwischen den Logarithmen ist also genau dann, wenn die Ungleichung zwischen ihren Argumenten gilt. Für $0 < a < 1$ ist der Logarithmus strikt abnehmend, und die gleiche Argumentation gibt Ungleichungen in die entgegengesetzte Richtung.
:::
::::

:::esempio{titolo="Eine Basis von weniger als 1"}
Die Ungleichung ist $\log_{\frac{1}{3}} (x + 2) \geq -1$. Da $-1 = \log_{\frac{1}{3}} 3$ und die Basis weniger als $1$ ist, kehrt die Richtung um:
$$
\begin{cases}
x + 2 > 0 \\[4pt]
x + 2 \leq 3
\end{cases}
\iff
\begin{cases}
x > -2 \\[4pt]
x \leq 1
\end{cases}
\iff
-2 < x \leq 1 .
$$
:::

:::attenzione
Die Existenzsituation ist auch Teil des Systems in Ungleichungen. Nur $x + 2 \leq 3$ würde $x \leq 1$ erreichen, was beispielsweise $x = -5$; für diesen Wert ist das Argument $x + 2 = -3$ negativ und $\log_{\frac{1}{3}} (-3)$ nicht vorhanden.
:::

:::teorema{#disequazioni-esponenziali titolo="Exponentielle Abweichungen, die mit Logarithmen gelöst werden"}
$a > 0$ mit $a \neq 1$ und $b > 0$.

- Wenn $a > 1$, dann $a^{f(x)} > b \iff f(x) > \log_a b$.
- Wenn $0 < a < 1$, dann $a^{f(x)} > b \iff f(x) < \log_a b$.

Die Regel folgt aus der Anwendung der monotonen logarithmischen Funktion mit Basis $a$ auf die beiden positiven Seiten der Ungleichung. Wenn $b \leq 0$, die Ungleichung $a^{f(x)} > b$ für jeden $x$ im Bereich von $f$, weil $a^{f(x)} > 0$, und die Ungleichung $a^{f(x)} < b$ hat keine Lösungen. Zum Beispiel
$$
5^x > 2 \iff x > \log_5 2 \approx 0{,}431 ,
\qquad
\left( \frac{1}{2} \right)^x \geq 3 \iff x \leq \log_{\frac{1}{2}} 3 = -\log_2 3 .
$$
:::

:::esempio{titolo="Unterschiedliche Grundlagen in einer Ungleichung"}
Die Ungleichung ist $3^x < 2^{x + 1}$. Beide Seiten sind positiv und der natürliche Logarithmus nimmt zu, so dass die Ungleichung gleichbedeutend mit
$$
\begin{aligned}
x \ln 3 &< (x + 1) \ln 2 \\[6pt]
x \left( \ln 3 - \ln 2 \right) &< \ln 2 .
\end{aligned}
$$
Der Koeffizient $\ln 3 - \ln 2 = \ln \dfrac{3}{2}$ ist positiv, weil $\dfrac{3}{2} > 1$, so dass die Division die Richtung erhält:
$$
x < \frac{\ln 2}{\ln \frac{3}{2}} \approx 1{,}710 .
$$
:::

:::esempio{titolo="Ein Logarithmusprodukt"}
Die Ungleichung ist $\ln x \cdot \log_2 (3 - x) > 0$. Die Domainbedingungen $x > 0$ und $3 - x > 0$ geben die Domain $0 < x < 3$. Prüfen Sie das Vorzeichen jedes Faktors in der Domäne:

- $\ln x > 0 \iff x > 1$;
- $\log_2 (3 - x) > 0 \iff 3 - x > 1 \iff x < 2$.

| | $0 < x < 1$ | $1 < x < 2$ | $2 < x < 3$ |
| --- | --- | --- | --- |
| $\ln x$ | $-$ | $+$ | $+$ |
| $\log_2 (3 - x)$ | $+$ | $+$ | $-$ |
| Produkt | $-$ | $+$ | $-$ |

Das Produkt ist positiv, wenn die Faktoren das gleiche Vorzeichen haben, so dass die Lösung $1 < x < 2$ ist. Bei $x = 1$ und $x = 2$ ergibt das Produkt $0$, also sind diese Punkte ausgeschlossen.
:::

## Anwendungen auf pH-Wert, Dezibel und Richterskala

:::definizione{#ph titolo="pH-Wert einer Lösung"}
In einer wässrigen Lösung reicht die Wasserstoffionenkonzentration, die mit $\left[ \mathrm{H}^+ \right]$ bezeichnet und in Mol pro Liter gemessen wird, von etwa $1$ bis etwa $10^{-14}$. Um mit einfacheren Zahlen zu arbeiten, verwenden wir **pH**:
$$
\mathrm{pH} = -\log_{10} \left[ \mathrm{H}^+ \right] ,
\qquad
\text{und damit}
\qquad
\left[ \mathrm{H}^+ \right] = 10^{-\mathrm{pH}} .
$$
Reines Wasser bei $25\,°\mathrm{C}$ hat $\left[ \mathrm{H}^+ \right] = 10^{-7}$ mol/L, also seinen pH-Wert $7$. Eine Lösung mit einem pH-Wert von weniger als $7$ wird Säure genannt, eine Lösung mit einem pH-Wert von mehr als $7$ wird Basic genannt. Mit $\left[ \mathrm{H}^+ \right] = 2 \cdot 10^{-5}$ Mol/L haben wir zum Beispiel
$$
\mathrm{pH} = -\left( \log_{10} 2 + \log_{10} 10^{-5} \right) = 5 - \log_{10} 2 \approx 4{,}70 .
$$
Mit der Produktregel wird der pH-Wert durch Multiplikation der Konzentration um $10$ um $1$ gesenkt.
:::

:::definizione{#decibel titolo="Schallintensitätspegel"}
Die Intensität $I$ eines Schalls wird in $\mathrm{W/m^2}$ gemessen. Das menschliche Ohr nimmt Intensitäten von $I_0 = 10^{-12}\ \mathrm{W/m^2}$, der Schwelle des Gehörs, bis etwa $1\ \mathrm{W/m^2}$ wahr. Der **Schallintensitätspegel** wird in Dezibel (dB) gemessen und durch
$$
L = 10 \log_{10} \frac{I}{I_0} .
$$
$I = 10^{-6}\ \mathrm{W/m^2}$ gibt zum Beispiel $L = 10 \log_{10} 10^{6} = 60$ dB an. Durch die Quotientenregel haben zwei Klänge mit Intensitäten $I_1$ und $I_2$ Niveaus, die sich durch
$$
L_2 - L_1 = 10 \log_{10} \frac{I_2}{I_1} .
$$
Wenn sich die Intensität mit $10$ multipliziert, erhöht sich der Wert um $10$ dB; wenn sich die Intensität verdoppelt, erhöht sich der Wert um $10 \log_{10} 2 \approx 3$ dB.
:::

:::definizione{#scala-richter titolo="Erdbeben"}
Auf der Richterskala ist die **Magnitude** eines Erdbebens
$$
M = \log_{10} \frac{A}{A_0} ,
$$
wobei $A$ die maximale Amplitude ist, die von einem Seismographen in einem Referenzabstand vom Epizentrum aufgezeichnet wird, und $A_0$ eine feste Referenzamplitude ist. Für zwei Erdbeben gibt die Quotientenregel
$$
M_2 - M_1 = \log_{10} \frac{A_2}{A_1} ,
$$
Eine Erhöhung der Magnitude um $1$ erhöht die Amplitude um $10$. Ein Erdbeben der Stärke $5$ hat eine Amplitude $10^2 = 100$ mal so viel wie ein Erdbeben der Stärke $3$.

Die Energie $E$, die in Joule freigesetzt wird, ist mit der Pracht des Berichts Gutenberg und Richter $\log_{10} E = 4{,}8 + 1{,}5\, M$ verbunden. Eine Erhöhung der Stärke um $1$ entspricht somit einer $10^{1{,}5} \approx 31{,}6$-fachen Energie.
:::

:::osservazione{titolo="Was haben Logarithmustreppen gemeinsam"}
Auf allen drei Skalen wird aus den Logarithmusverhältnissen zwischen den Größen Unterschiede zwischen den Skalenwerten hergestellt. Die Multiplikation der Menge um $10$ fügt eine feste Menge auf der Skala hinzu, nämlich $-1$ für pH, $10$ dB für Schallpegel und $1$ für die Größenordnung. Aus diesem Grund werden logarithmische Skalen für Mengen von sehr kleinen bis sehr großen Werten verwendet.
:::
