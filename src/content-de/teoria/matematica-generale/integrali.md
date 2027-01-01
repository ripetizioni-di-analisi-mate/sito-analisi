---
titolo: "Integralrechnung und ökonomische Anwendungen"
sommario: "Stammfunktionen aus Grundintegralen, Substitution, partieller Integration und Partialbruchzerlegung, bestimmtes Integral, Integralfunktion, Mittelwertsatz und Hauptsatz der Differential- und Integralrechnung. Anwendungen auf Flächen, Gesamtkosten, ökonomische Renten und Barwerte."
---

## Stammfunktionen und unbestimmtes Integral

:::definizione{#primitiva titolo="Stammfunktion"}
Beim Ableiten bestimmt man die Steigung einer Funktion. Hier geht es um die Umkehrung dieser Operation. Gesucht ist eine Funktion, deren Ableitung bekannt ist. Es sei $f$ auf einem Intervall $I$ definiert. Eine Funktion $F$, die auf $I$ differenzierbar ist, heißt **Stammfunktion** von $f$ auf $I$, wenn
$$
F'(x) = f(x) \qquad \text{für alle } x \in I .
$$
Zum Beispiel ist $F(x) = x^3$ eine Stammfunktion $f(x) = 3x^2$ zu $\mathbb{R}$, weil $\left( x^3 \right)' = 3x^2$. Auch $x^3 + 5$ und $x^3 - 2$ sind primitiv $3x^2$, weil die Ableitung einer Konstante Null ist; eine Funktion, die eine Stammfunktion hat, hat daher unendliche.
:::

::::teorema{#primitive-di-una-funzione titolo="Stammfunktionen derselben Funktion"}
$F$ sei eine Stammfunktion von $f$ im Intervall $I$. Dann sind die Stammfunktionen von $f$ auf $I$ *alle und nur* Funktionen
$$
F(x) + c, \qquad c \in \mathbb{R} .
$$
Die Graphen der Stammfunktionen sind vertikale Verschiebungen voneinander, und die Konstante wird durch die Zuweisung des Wertes an einem Punkt fixiert. Die Stammfunktion von $2x$, das $3$ bei $x = 1$ ergibt, ist $x^2 + c$ bei $1 + c = 3$, das heißt $x^2 + 2$.

::grafico{f="x^2;x^2+2" segmenti="1,1,1,3;-1.5,2.25,-1.5,4.25" punti="1,3,pieno" xmin=-3 xmax=3 ymin=-1 ymax=9 legenda="y = x^2;y = x^2 + 2" titolo="Zwei Stammfunktionen von $2x$. Die Graphen von $x^2$ und $x^2 + 2$ haben den vertikalen Abstand $2$ für jedes $x$ und an jeder Stelle dieselbe Steigung. Der Punkt $(1, 3)$ legt $x^2 + 2$ fest"}

:::dimostrazione
Jede Funktion $F + c$ ist eine Stammfunktion von $f$, weil $(F + c)' = F' + 0 = f$.

Umgekehrt, $G$ ein weiteres Stammfunktion von $f$ auf $I$ und $H = G - F$. Die Funktion $H$ ist differenzierbar auf $I$ und
$$
H'(x) = G'(x) - F'(x) = f(x) - f(x) = 0 \qquad \text{für alle } x \in I .
$$
Da $I$ ein Intervall ist, ist die Funktion $H$ durch das Theorem auf dem **Vorzeichen der Ableitungie und Monotonie** konstant auf $I$. $c \in \mathbb{R}$ mit $H(x) = c$ für jeden $x \in I$, das heißt $G(x) = F(x) + c$.
:::
::::

:::richiamo{titolo="Vorzeichen der Ableitung und Monotonie"}
Wenn $f$ im Bereich $I$ und $f'(x) = 0$ für jeden $x \in I$ differenziert werden kann, dann ist $f$ konstant bei $I$.
:::

:::definizione{#integrale-indefinito titolo="Unbestimmtes Integral"}
Das **unendliche Integral** von $f$ ist der Satz aller seiner Stammfunktionen, und es ist geschrieben
$$
\int f(x)\,dx = F(x) + c ,
$$
$F$ ist jede Stammfunktion und $c$ eine willkürliche Konstante. Die Funktion $f$ ist die **integrand**, und $dx$ zeigt die Variable der Integration an. Die Regeln für die Unterscheidung einer Summe und eines konstanten Vielfachen geben **Linearität** für $h, k \in \mathbb{R}$
$$
\int \big( h\,f(x) + k\,g(x) \big)\,dx = h \int f(x)\,dx + k \int g(x)\,dx .
$$
Zum Beispiel $\displaystyle\int \left( 3x^2 - 4x + 5 \right) dx = x^3 - 2x^2 + 5x + c$, wie durch Differenzierung des Ergebnisses überprüft werden kann. Die Unterscheidung kann verwendet werden, um jedes unbestimmte Integral zu überprüfen.
:::

## Grundintegrale

:::teorema{#integrali-immediati titolo="Grundintegrale"}
Die Umkehrung der Ableitungsformeln für Elementarfunktionen gibt die folgenden Integrale auf den Intervallen, in denen die Funktionen definiert sind.

| $f(x)$ | $\displaystyle\int f(x)\,dx$ |
| --- | --- |
| $x^{a}$, mit $a \neq -1$ | $\dfrac{x^{a + 1}}{a + 1} + c$ |
| $\dfrac{1}{x}$ | $\ln \lvert x \rvert + c$ |
| $e^{x}$ | $e^{x} + c$ |
| $a^{x}$, mit $a > 0$ und $a \neq 1$ | $\dfrac{a^{x}}{\ln a} + c$ |
| $\sin x$ | $-\cos x + c$ |
| $\cos x$ | $\sin x + c$ |

Der Betrag im Stammfunktion von $\dfrac{1}{x}$ wird für $x < 0$ benötigt, da wir für $x < 0$ $\big( \ln(-x) \big)' = \dfrac{-1}{-x} = \dfrac{1}{x}$ haben. Die Potenzgesetz für Integration gilt für Wurzeln und Gegenseitigkeit, wenn sie als Potenzen geschrieben werden:
$$
\int \left( \sqrt{x} + \frac{1}{x^2} \right) dx
= \int \left( x^{\frac{1}{2}} + x^{-2} \right) dx
= \frac{2}{3}\,x^{\frac{3}{2}} - \frac{1}{x} + c .
$$
:::

:::teorema{#integrali-forma-composta titolo="Grundintegrale bei verketteten Funktionen"}
$g$ kann in einem Intervall unterschieden werden. Die Kettenregel gibt die folgenden Formeln an
$$
\int g(x)^{a}\,g'(x)\,dx = \frac{g(x)^{a + 1}}{a + 1} + c \quad (a \neq -1),
\qquad
\int \frac{g'(x)}{g(x)}\,dx = \ln \lvert g(x) \rvert + c,
\qquad
\int e^{g(x)}\,g'(x)\,dx = e^{g(x)} + c .
$$
Sie werden erkannt, wenn die Integrandenfunktion eine Funktion $g$ und als Faktor ihre Ableitung $g'$, gegebenenfalls mit weniger als einer Multiplikativkonstante, die sich repariert. Zum Beispiel
$$
\int \frac{2x}{x^2 + 3}\,dx = \ln\left( x^2 + 3 \right) + c,
\qquad
\int x \left( x^2 + 1 \right)^3 dx = \frac{1}{2} \int 2x \left( x^2 + 1 \right)^3 dx = \frac{\left( x^2 + 1 \right)^4}{8} + c ,
$$
und der Betrag wird im ersten Fall weggelassen, weil $x^2 + 3 > 0$. Im zweiten Integral fehlt der Faktor $2$ der Ableitung von $x^2 + 1$, so dass wir uns multiplizieren und durch $2$ teilen. Mit $g(x) = 3x$ erhalten wir auch $\displaystyle\int e^{3x}\,dx = \dfrac{e^{3x}}{3} + c$.
:::

## Substitution und partielle Integration

:::teorema{#integrazione-per-sostituzione titolo="Integration durch Substitution"}
$f$ stetig sein, und $\varphi$ unumkehrbar und stetig differenzierbar sein lassen. Dann gibt die Substitution $x = \varphi(t)$
$$
\int f(x)\,dx = \int f\big( \varphi(t) \big)\,\varphi'(t)\,dt ,
$$
Und am Ende kehrt man zurück zur Variablen $x$ mit umgekehrter Funktion $t = \varphi^{-1}(x)$. In der Praxis wird eine neue Variable $t$ gewählt, die die Integrandenfunktion vereinfacht, $x$ und $dx = \varphi'(t)\,dt$ in Funktion $t$ ausdrückt, integriert und rückwärts ersetzt. Die Formel folgt der Regel der zusammengesetzten Funktion; denn wenn $G(t)$ ist eine Stammfunktion der rechten Seite, die Ableitung von $G\big( \varphi^{-1}(x) \big)$ ist $f(x)$. Zum Beispiel mit $t = \sqrt{x}$, d.h. $x = t^2$ und $dx = 2t\,dt$, für $x > 0$
$$
\int \frac{e^{\sqrt{x}}}{\sqrt{x}}\,dx = \int \frac{e^{t}}{t}\,2t\,dt = 2 \int e^{t}\,dt = 2\,e^{\sqrt{x}} + c .
$$
:::

::::teorema{#integrazione-per-parti titolo="Partielle Integration"}
$f$ und $g$ werden mit stetigen Ableitungen differenzierbar sein. Dann gilt
$$
\int f(x)\,g'(x)\,dx = f(x)\,g(x) - \int f'(x)\,g(x)\,dx .
$$
Der Faktor $g'$ Ja *zu integrierender Faktor*, und es dient einer Stammfunktion; der Faktor $f$ Ja *zu differenzierender Faktor*, und es dient der Ableitung. Die Formel ist sinnvoll, wenn $f'$ einfacher als $f$, wie es bei Polynomen und $\ln x$ und $g'$ hat eine einfache Stammfunktion, wie $e^{x}$. Zum Beispiel mit $f(x) = x$ und $g'(x) = e^{x}$,
$$
\int x\,e^{x}\,dx = x\,e^{x} - \int e^{x}\,dx = (x - 1)\,e^{x} + c .
$$
Für $\displaystyle\int \ln x\,dx$ wählen wir $f(x) = \ln x$ und $g'(x) = 1$ und erhalten $x \ln x - \displaystyle\int x \cdot \dfrac{1}{x}\,dx = x \ln x - x + c$.

:::dimostrazione
Die Produktregel gibt $(f g)' = f' g + f g'$, also $f g$ ist eine Stammfunktion von $f' g + f g'$. Die Integration beider Seiten und die Linearität ergibt $f g = \displaystyle\int f' g\,dx + \displaystyle\int f g'\,dx$, was die Formel ergibt.
:::
::::

## Integrale rationaler Funktionen

:::teorema{#razionali-primo-grado titolo="Rationale Funktionen mit linearem Nenner"}
Betrachten wir $\dfrac{N(x)}{x - a}$ mit $N$ einem Polynom. Wir teilen $N(x)$ durch $x - a$, erhalten den Quotient $Q(x)$ und den konstanten Rest $r = N(a)$, und wir schreiben
$$
\frac{N(x)}{x - a} = Q(x) + \frac{r}{x - a},
\qquad
\int \frac{N(x)}{x - a}\,dx = \int Q(x)\,dx + r \ln \lvert x - a \rvert + c .
$$
Die erste Ganzheit ist die eines Polynoms, die zweite ist sofort. Zum Beispiel $2x + 3 = 2\,(x + 1) + 1$, dann
$$
\int \frac{2x + 3}{x + 1}\,dx = \int \left( 2 + \frac{1}{x + 1} \right) dx = 2x + \ln \lvert x + 1 \rvert + c .
$$
Mit einem Nenner $m x + k$ faktorisieren wir $m$ und reduzieren auf den gleichen Fall.
:::

:::teorema{#razionali-secondo-grado titolo="Rationale Funktionen mit quadratischem Nenner"}
Es sei $\dfrac{N(x)}{D(x)}$ mit $D$ zweiten Grades mit reellen Nullstellen und $N$ kleiner als $2$; wenn der Grad der $N$ Es ist nicht kleiner, bevor Sie die Teilung durchführen, wie im Fall der ersten Instanz. Es gibt $A$ und $B$ Konstanten, die

- wenn $D(x) = (x - x_1)(x - x_2)$ mit $x_1 \neq x_2$ haben wir $\dfrac{N(x)}{D(x)} = \dfrac{A}{x - x_1} + \dfrac{B}{x - x_2}$;
- Wenn $D(x) = (x - x_1)^2$, haben wir $\dfrac{N(x)}{D(x)} = \dfrac{A}{x - x_1} + \dfrac{B}{(x - x_1)^2}$.

Die Brüche nach Seiten werden als **einfache Frakti** bezeichnet; die Stammfunktion von $\dfrac{1}{x - x_1}$ und $\dfrac{1}{(x - x_1)^2}$ sind $\ln \lvert x - x_1 \rvert$ und $-\dfrac{1}{x - x_1}$. Die Konstanten werden durch die Verringerung der rechten Seite auf den gleichen Nenner und durch die Gleichsetzung der Zähler erreicht. Wenn der Zähler die Ableitung des Nenners ist, wie in $\dfrac{2x - 3}{x^2 - 3x + 2}$, braucht man nicht zu zerlegen, weil das Integral $\ln \lvert x^2 - 3x + 2 \rvert + c$ für die zusammengesetzte Form ist. Wenn $D$ keine reellen Wurzeln hat, erscheint in der Stammfunktion der Arkustangens und es wird auf das Argument der Analyse-Integratoren 1 verwiesen.
:::

:::esempio{titolo="Partialbruchzerlegung"}
Der Nenner von $\dfrac{x + 5}{x^2 + x - 2}$ hat Wurzeln $1$ und $-2$, also $x^2 + x - 2 = (x - 1)(x + 2)$ und
$$
\frac{x + 5}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}
\iff
x + 5 = A\,(x + 2) + B\,(x - 1) .
$$
Gleichheit gilt für $x$. Mit $x = 1$ erhalten Sie $6 = 3A$, dann $A = 2$; mit $x = -2$ erhalten Sie $3 = -3B$, dann $B = -1$. Daher gilt
$$
\int \frac{x + 5}{x^2 + x - 2}\,dx = 2 \ln \lvert x - 1 \rvert - \ln \lvert x + 2 \rvert + c .
$$
Mit der doppelte Nullstelle, $\dfrac{x}{(x - 1)^2} = \dfrac{(x - 1) + 1}{(x - 1)^2} = \dfrac{1}{x - 1} + \dfrac{1}{(x - 1)^2}$, und das Integral ist $\ln \lvert x - 1 \rvert - \dfrac{1}{x - 1} + c$.
:::

## Bestimmtes Integral

:::definizione{#somme-di-riemann titolo="Riemann-Summen"}
Rechtecke nähern sich dem Bereich zwischen dem Graphen einer positiven Funktion und der $x$-Achse. $f$ werden auf dem Intervall $[a, b]$ definiert. Teilen $[a, b]$ in $n$ gleiche Teile der Breite $\Delta x = \dfrac{b - a}{n}$ mit den Partitionspunkten
$$
x_k = a + k\,\Delta x, \qquad k = 0, 1, \ldots, n ,
$$
und in jedem Teilabschnitt $[x_{k-1}, x_k]$ wählen wir einen Punkt $\xi_k$. Die **Summe von Riemann** ist
$$
S_n = \sum_{k=1}^{n} f(\xi_k)\,\Delta x ,
$$
Das heißt, die Summe der Flächen der Rechtecke mit Basis $\Delta x$ und Höhe $f(\xi_k)$, wenn $f$ positiv ist. Bei $f(x) = 4 - x^2$ von $[0, 2]$, mit $n = 4$ und $\xi_k$ gleich dem linken Extrem, beträgt es $\Delta x = \dfrac{1}{2}$ und
$$
S_4 = \frac{1}{2} \left( 4 + \frac{15}{4} + 3 + \frac{7}{4} \right) = \frac{25}{4} .
$$

::grafico{f="4-x^2+0*sqrt(x*(2-x))" area="4-(floor(2*x)/2)^2;0;0;1.999" segmenti="0.5,0,0.5,4;1,0,1,3.75;1.5,0,1.5,3;2,0,2,1.75" xmin=-1 xmax=3 ymin=-1 ymax=5 legenda="y = 4 - x^2" titolo="Vier Rechtecke der Summe $S_4 = \dfrac{25}{4}$ für $y = 4 - x^2$ auf $[0, 2]$ mit den Höhen an den linken Randpunkten. Die Fläche unter dem Graphen beträgt $\dfrac{16}{3}$"}

:::

:::definizione{#integrale-definito titolo="Bestimmtes Integral"}
Sowohl $f$ stetig auf $[a, b]$. Bei einem Anstieg um $n$ haben die Riemann-Beträge eine endgültige Grenzwert, die nicht von der Wahl der Punkte $\xi_k$ abhängt; der Grenzwert wird als **integral definiert** von $f$ $a$ bis $b$ bezeichnet:
$$
\int_a^b f(x)\,dx = \lim_{n \to +\infty} \sum_{k=1}^{n} f(\xi_k)\,\Delta x .
$$
Die Zahlen $a$ und $b$ Es ist die **Integrationsgrenzen**. Die Existenz der Grenzwert für jede laufende Funktion zeigt sich in Analyse 1, auf die verwiesen wird; das Ergebnis gilt auch für beschränkte Funktionen mit einer endlichen Anzahl von Unterbrechungen. Für $f(x) = x$ von $[0, 1]$, mit $\xi_k = x_k = \dfrac{k}{n}$, die Summe der Terme einer arithmetischen Folge, die in dem Thema auf Folgen, Progressionen und Reihen gesehen wird, gibt
$$
S_n = \sum_{k=1}^{n} \frac{k}{n} \cdot \frac{1}{n} = \frac{1}{n^2} \cdot \frac{n\,(n + 1)}{2} = \frac{n + 1}{2n} \to \frac{1}{2} ,
$$
also $\displaystyle\int_0^1 x\,dx = \dfrac{1}{2}$, das ist die Fläche des Dreiecks mit den Eckpunkten $(0, 0)$, $(1, 0)$ und $(1, 1)$. Wir haben auch $\displaystyle\int_a^a f(x)\,dx = 0$ und $\displaystyle\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$ eingestellt.
:::

:::teorema{#proprieta-integrale-definito titolo="Eigenschaften des bestimmten Integrals"}
$f$ und $g$ werden in einem Intervall, das die Punkte $a$, $b$, $c$, mit $a < b$ in den letzten beiden Eigenschaften enthält, und $h, k \in \mathbb{R}$.

- **Linearität**: $\displaystyle\int_a^b \big( h\,f(x) + k\,g(x) \big)\,dx = h \int_a^b f(x)\,dx + k \int_a^b g(x)\,dx$.
- **Hinzufügung in Bezug auf das Intervall**: $\displaystyle\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$.
- **Monotonia**: wenn $f(x) \leq g(x)$ zu $[a, b]$, dann $\displaystyle\int_a^b f(x)\,dx \leq \int_a^b g(x)\,dx$.
- **Vergleich mit den Konstanten**: wenn $m \leq f(x) \leq M$ zu $[a, b]$, dann $m\,(b - a) \leq \displaystyle\int_a^b f(x)\,dx \leq M\,(b - a)$.

Die ersten drei folgen den ähnlichen Eigenschaften der Riemann-Beträge, die sich auf der Grenzwert bewegen; die letzte ist die Monotonie, die auf die konstanten Funktionen $m$ und $M$ angewandt wird. Der Vergleich dient dazu, einen Ganzkörper ohne Berechnung zu schätzen. Zum Beispiel ist von $[0, 1]$ $1 \leq e^{x^2} \leq e$, dann $1 \leq \displaystyle\int_0^1 e^{x^2}\,dx \leq e$.
:::

:::osservazione{#integrale-e-area titolo="Integral und Fläche"}
Wenn $f \geq 0$ auf $[a, b]$ ist der integrale $\displaystyle\int_a^b f(x)\,dx$ der Bereich zwischen dem Graphen und der $x$-Achse. Wo $f < 0$, die Terme $f(\xi_k)\,\Delta x$ negativ sind, so geben die Bereiche unterhalb der Achse das Integral * mit einem Minuszeichen* ein. Der geometrische Bereich wird durch die Division des Intervalls gefunden, in dem $f$ Vorzeichen ändert und die Vorzeichen der Integralen über die Teile umkehrt, in denen die Funktion negativ ist. Für $f(x) = x^2 - 1$ auf $[0, 2]$, die definitive integrale Bewertung Formel gibt
$$
\int_0^2 \left( x^2 - 1 \right) dx = \frac{2}{3},
\qquad
\text{Fläche} = \int_0^1 \left( 1 - x^2 \right) dx + \int_1^2 \left( x^2 - 1 \right) dx = \frac{2}{3} + \frac{4}{3} = 2 .
$$

::grafico{f="x^2-1" area="x^2-1;0;0;2" etichette="0.45,-0.45,−;1.65,1.1,+" xmin=-1 xmax=3 ymin=-2 ymax=4 legenda="y = x^2 - 1" titolo="Auf $[0, 2]$ beträgt der Flächeninhalt unterhalb der Achse $\dfrac{2}{3}$ und oberhalb der Achse $\dfrac{4}{3}$. Das Integral ist die Differenz $\dfrac{2}{3}$ und der gesamte Flächeninhalt die Summe $2$"}

:::

## Mittelwertsatz und Hauptsatz der Differential- und Integralrechnung

:::richiamo{titolo="Extremwertsatz von Weierstraß"}
Wenn $f$ auf dem geschlossenen und beschränkten Intervall $[a, b]$ stetig ist, dann erreicht $f$ auf $[a, b]$ sowohl ein Minimum $m$ als auch ein Maximum $M$.
:::

:::richiamo{titolo="Zwischenwertsatz"}
Wenn $f$ im Intervall $[a, b]$ stetig ist, dann nimmt $f$ alle Werte zwischen $f(a)$ und $f(b)$ ein.
:::

::::teorema{#teorema-della-media titolo="Mittelwertsatz der Integralrechnung"}
Sowohl $f$ stetig auf $[a, b]$. Dann gibt es mindestens einen Punkt $c \in [a, b]$, so dass
$$
\frac{1}{b - a} \int_a^b f(x)\,dx = f(c) .
$$
Die Zahl links ist der **Durchschnittswert** von $f$ auf $[a, b]$. Wenn $f \geq 0$, das Rechteck mit Basis $[a, b]$ und Höhe $f(c)$ die gleiche Fläche wie die Region unter dem Graphen hat. $f(x) = x^2$ auf $[0, 3]$, der Durchschnitt ist $\dfrac{1}{3} \cdot 9 = 3$, und $c^2 = 3$ mit $c \in [0, 3]$ gibt $c = \sqrt{3}$.

::grafico{f="x^2" area="x^2;0;0;3" segmenti="0,3,3,3;3,0,3,3;1.732,0,1.732,3" punti="1.732,3,pieno" xmin=-1 xmax=4 ymin=-1 ymax=9 legenda="y = x^2" titolo="Die Fläche unter $y = x^2$ auf $[0, 3]$ und das gestrichelte Rechteck der Höhe $3$ haben denselben Flächeninhalt $9$. Die Höhe ist der Wert von $f$ an der Stelle $c = \sqrt{3}$"}

:::dimostrazione
Der Durchschnitt liegt zwischen dem Minimum und dem Maximum von $f$, also erreicht $f$ es. $f$ erreicht mit dem Extremwertsatz ein Minimum von $m$ und ein Maximum von $M$ auf $[a, b]$, was $m \leq f(x) \leq M$ ergibt. Vergleich mit Konstanten ergibt
$$
m\,(b - a) \leq \int_a^b f(x)\,dx \leq M\,(b - a),
\qquad
\text{also}
\qquad
m \leq \frac{1}{b - a} \int_a^b f(x)\,dx \leq M .
$$
Der Mittelwert ist also ein Wert zwischen dem Minimum und dem Maximum von $f$. $x_1$ und $x_2$ sollen zwei Punkte von $[a, b]$ mit $f(x_1) = m$ und $f(x_2) = M$ sein. Mit dem Zwischenwertsatz, der auf das Intervall mit den Endpunkten $x_1$ und $x_2$ angewendet wird, nimmt die Funktion jeden Wert zwischen $m$ und $M$, also gibt es $c$ in diesem Intervall, und somit in $[a, b]$, bei dem $f(c)$ dem Mittelwert entspricht.
:::
::::

:::definizione{#funzione-integrale titolo="Integralfunktion"}
Lassen $f$ auf dem Intervall $I$ und $a \in I$ stetig sein. Die **Akkumulationsfunktion** von $f$ ab $a$ beträgt
$$
F(x) = \int_a^x f(t)\,dt, \qquad x \in I .
$$
Die Integrationsvariable wird $t$ genannt, weil der Buchstabe $x$ das Supremum anzeigt. Wenn $f \geq 0$ und $x > a$, ist der Wert $F(x)$ der Bereich unter dem Diagramm von $f$ zwischen $a$ und $x$ und wächst, wenn $x$ nach rechts bewegt. Es ist immer $F(a) = 0$. Für $f(t) = \dfrac{1}{t}$ und $a = 1$ ist der Wert $F(x)$ für $x > 1$ der Bereich unter der Hyperbel zwischen $1$ und $x$, und die grundlegende Formel der Berechnung gibt $F(x) = \ln x$.

::grafico{f="1/x+0*sqrt(x)" area="1/x;0;1;3" punti="1,0,pieno;3,0,pieno,x" nomi="t,y" xmin=-1 xmax=5 ymin=-1 ymax=3 legenda="y = \dfrac{1}{t}" titolo="Die Integralfunktion $F(x) = \int_1^x \dfrac{1}{t}\,dt$ an der Stelle $x = 3$ entspricht der farbigen Fläche unter dem Graphen von $\dfrac{1}{t}$ zwischen $1$ und $3$ und hat den Wert $\ln 3$"}

:::

::::teorema{#teorema-fondamentale titolo="Hauptsatz der Differential- und Integralrechnung"}
$f$ auf dem Intervall $I$, $a \in I$ und $F(x) = \displaystyle\int_a^x f(t)\,dt$ stetig sein lassen. Dann ist $F$ differenzierbar auf $I$ und
$$
F'(x) = f(x) \qquad \text{für alle } x \in I .
$$
Die Akkumulationsfunktion ist eine Stammfunktion von $f$, so dass jede Funktion stetig auf einem Intervall eine Stammfunktion hat. Das Theorem ermöglicht es, eine Akkumulationsfunktion zu untersuchen, ohne dessen Integral zu bewerten. $F(x) = \displaystyle\int_0^x e^{-t^2}\,dt$ hat zum Beispiel Ableitung $F'(x) = e^{-x^2} > 0$ und steigt daher auf $\mathbb{R}$ an, obwohl $e^{-t^2}$ keine elementare Stammfunktion besitzt. Wenn die obere Schranke eine differenzierbare Funktion $g(x)$ ist, gibt die Kettenregel $\dfrac{d}{dx} \displaystyle\int_a^{g(x)} f(t)\,dt = f\big( g(x) \big)\,g'(x)$ an.

:::dimostrazione
Der Beweis drückt den Differenzquotienten von $F$ als Mittelwert aus. Sia $x \in I$ und $h \neq 0$ mit $x + h \in I$. Für die Summandigkeit
$$
F(x + h) - F(x) = \int_a^{x + h} f(t)\,dt - \int_a^{x} f(t)\,dt = \int_x^{x + h} f(t)\,dt .
$$
Für das Theorem des Ganzen Mittels, das auf die Extreme $x$ und $x + h$ angewandt wird, gibt es einen Punkt $c_h$ zwischen $x$ und $x + h$, der $\displaystyle\int_x^{x + h} f(t)\,dt = h\,f(c_h)$; für $h < 0$ gilt die Formel noch, weil der Austausch der Extreme das Vorzeichen sowohl der Ganzen als auch der Breite verändert. Also gilt
$$
\frac{F(x + h) - F(x)}{h} = f(c_h) .
$$
Wenn $h \to 0$ Punkt $c_h$, die zwischen $x$ und $x + h$ liegt, liegt es bei $x$, und da $f$ ist stetig $f(c_h) \to f(x)$. Der Differenzenquotient hat daher den Grenzwert $f(x)$, d.h $F'(x) = f(x)$.
:::
::::

::::teorema{#formula-fondamentale titolo="Grundformel der Integralrechnung"}
$f$ auf $[a, b]$ stetig sein und $G$ jedes Stammfunktion von $f$ auf $[a, b]$ sein. Dann gilt
$$
\int_a^b f(x)\,dx = G(b) - G(a) = \Big[ G(x) \Big]_a^b .
$$
Die Formel bewertet ein bestimmtes Integral, indem sie eine Stammfunktion, ohne Berechnung Riemann Summen. Zum Beispiel
$$
\int_1^3 (2x + 1)\,dx = \Big[ x^2 + x \Big]_1^3 = 12 - 2 = 10,
\qquad
\int_0^2 \left( 4 - x^2 \right) dx = \left[ 4x - \frac{x^3}{3} \right]_0^2 = 8 - \frac{8}{3} = \frac{16}{3} ,
$$
und der zweite Wert ist die Fläche, die durch die Riemann-Zahlen angenähert wird. Die Konstante der Integration storniert im Unterschied $G(b) - G(a)$.

:::dimostrazione
Durch das fundamentale Theorem ist die Akkumulationsfunktion $F(x) = \displaystyle\int_a^x f(t)\,dt$ eine Stammfunktion von $f$. Zwei Stammfunktionen derselben Funktion in einem Intervall unterscheiden sich durch eine Konstante, also $G(x) = F(x) + k$ für jeden $x \in [a, b]$. Dann gilt
$$
G(b) - G(a) = \big( F(b) + k \big) - \big( F(a) + k \big) = F(b) - F(a) = \int_a^b f(t)\,dt - 0 ,
$$
weil $F(a) = 0$.
:::
::::

:::osservazione{#sostituzione-integrale-definito titolo="Substitution in bestimmten Integralen"}
Bei der Substitution eines definierten Ganzen ändern sich auch die Extreme. Wenn $x$ von $a$ bis $b$ reicht, reicht die neue Variable von $\varphi^{-1}(a)$ bis $\varphi^{-1}(b)$, und es ist nicht nötig, auf $x$ zurückzukommen. Mit $t = x^2$ ist es $dt = 2x\,dx$, und $t$ von $0$ bis $1$, wenn $x$ von $0$ bis $1$ geht, also
$$
\int_0^1 x\,e^{x^2}\,dx = \frac{1}{2} \int_0^1 e^{t}\,dt = \frac{e - 1}{2} .
$$
:::

## Flächen zwischen Kurven

:::teorema{#area-tra-curve titolo="Fläche zwischen zwei Kurven"}
Siano $f$ und $g$ continue auf $[a, b]$ mit $f(x) \geq g(x)$ pro $x \in [a, b]$. Die Fläche der Region zwischen den beiden Graphen und den Zeilen $x = a$ und $x = b$ ist
$$
A = \int_a^b \big( f(x) - g(x) \big)\,dx .
$$
Wenn die beiden Funktionen positiv sind, ist die Fläche der Unterschied zwischen der Fläche unter $f$ und der Fläche unter $g$; wenn sie nicht sind, wird eine gleiche Konstante hinzugefügt, die die Region nach oben bewegt, ohne die Fläche zu verändern und ändert den Unterschied $f - g$ nicht. Für eine Region, die nur durch zwei Diagramme beschränkt ist, sind die $a$ und $b$ Die Kurven der Schnittpunkte, d.h. die Lösungen für die $f(x) = g(x)$. Wenn sich die Diagramme innerhalb des Bereichs kreuzen, bricht man den Bereich an den Kreuzungspunkten und in jedem Teil nimmt man die niedrigste Funktion von der höchsten ab.
:::

:::esempio{titolo="Gebiet zwischen einer Parabel und einer Geraden"}
Wir berechnen die Fläche der Region, die durch $y = 4 - x^2$ und $y = x + 2$ beschränkt ist. Die Schnittpunkte sind die Lösungen von
$$
4 - x^2 = x + 2
\iff
x^2 + x - 2 = 0
\iff
x = -2 \ \text{ oder } \ x = 1 .
$$
In der Mitte Punkt $x = 0$ ist die Parabel $4$ und die Gerade $2$ ist $-2$ und $1$ steht die Parabel über der Geraden, und
$$
\begin{aligned}
A
&= \int_{-2}^{1} \left( 2 - x - x^2 \right) dx
= \left[ 2x - \frac{x^2}{2} - \frac{x^3}{3} \right]_{-2}^{1} \\[6pt]
&= \left( 2 - \frac{1}{2} - \frac{1}{3} \right) - \left( -4 - 2 + \frac{8}{3} \right)
= \frac{7}{6} + \frac{10}{3}
= \frac{9}{2} .
\end{aligned}
$$

::grafico{f="4-x^2;x+2" area="4-x^2;x+2;-2;1" punti="-2,0,pieno;1,3,pieno" xmin=-4 xmax=3 ymin=-3 ymax=5 legenda="y = 4 - x^2;y = x + 2" titolo="Das Gebiet zwischen der Parabel $y = 4 - x^2$ und der Geraden $y = x + 2$ mit den Schnittpunkten $(-2, 0)$ und $(1, 3)$ hat den Flächeninhalt $\dfrac{9}{2}$"}

:::

## Uneigentliche Integrale

:::definizione{#integrale-improprio titolo="Uneigentliches Integral auf einer Halbgeraden"}
Das festgelegte Integral erfordert einen beschränkten Abstand; für einen Halb geraden wird der Grenzwert überschritten. Sowohl $f$ stetig auf $[a, +\infty)$. Wenn der Grenzwert existiert
$$
\int_a^{+\infty} f(x)\,dx = \lim_{t \to +\infty} \int_a^{t} f(x)\,dx ,
$$
Das Integral wird als **improper integral** bezeichnet. Das Integral **konvergt** wenn der Grenzwert endlich ist und **divergt** wenn der Grenzwert $+\infty$ oder $-\infty$ beträgt. Für $f \geq 0$ gibt ein konvergentes Integral den endlichen Bereich einer ungebundenen Region an. Zum Beispiel
$$
\int_0^{+\infty} e^{-x}\,dx = \lim_{t \to +\infty} \Big[ -e^{-x} \Big]_0^{t} = \lim_{t \to +\infty} \left( 1 - e^{-t} \right) = 1 .
$$
:::

::::teorema{#impropri-potenze titolo="Uneigentliches Integral von Potenzfunktionen"}
$a$ ist eine reelle Zahl. Dann gilt
$$
\int_1^{+\infty} \frac{1}{x^{a}}\,dx =
\begin{cases}
\dfrac{1}{a - 1} & \text{falls } a > 1 \\[8pt]
+\infty & \text{falls } a \leq 1
\end{cases}
$$
so konvergiert das Integral *wenn und nur wenn* $a > 1$. Zum Beispiel, $\displaystyle\int_1^{+\infty} \dfrac{1}{x^2}\,dx = 1$, während $\displaystyle\int_1^{+\infty} \dfrac{1}{x}\,dx$ auseinander. Bei großen $x$ sind beide Graphen nahe an der $x$-Achse, aber $\dfrac{1}{x^2}$ nähert sich schnell genug Null, um einen endlichen Bereich zu geben, während $\dfrac{1}{x}$ sich zu langsam Null nähert.

::grafico{f="1/x^2+0*sqrt(x);1/x+0*sqrt(x)" area="1/x^2;0;1;9" segmenti="1,0,1,1" xmin=-1 xmax=9 ymin=-1 ymax=2 legenda="y = \dfrac{1}{x^2};y = \dfrac{1}{x}" titolo="Das unbeschränkte Gebiet unter $y = \dfrac{1}{x^2}$ für $x \geq 1$ hat den Flächeninhalt $1$. Unter $y = \dfrac{1}{x}$ ist die Fläche unendlich groß"}

:::dimostrazione
Für $a \neq 1$ ist eine Stammfunktion $x^{-a}$ $\dfrac{x^{1 - a}}{1 - a}$, also
$$
\int_1^{t} x^{-a}\,dx = \frac{t^{1 - a} - 1}{1 - a} .
$$
Wenn $a > 1$ der Exponent $1 - a$ negativ ist, so neigt $t^{1 - a} \to 0$ und das Integral zu $\dfrac{-1}{1 - a} = \dfrac{1}{a - 1}$. Wenn $a < 1$ der Exponent positiv ist, dann ist $t^{1 - a} \to +\infty$ und der Integral divergiert. Wenn $a = 1$ haben wir $\displaystyle\int_1^{t} \dfrac{1}{x}\,dx = \ln t \to +\infty$.
:::
::::

:::teorema{#impropri-esponenziale titolo="Uneigentliches Integral der Exponentialfunktion"}
Sowohl $k > 0$. Dann gilt
$$
\int_0^{+\infty} e^{-kx}\,dx = \frac{1}{k} .
$$
Tatsächlich $\displaystyle\int_0^{t} e^{-kx}\,dx = \left[ -\frac{e^{-kx}}{k} \right]_0^{t} = \dfrac{1 - e^{-kt}}{k}$ und $e^{-kt} \to 0$ als $t \to +\infty$, weil $k > 0$. Zum Beispiel $\displaystyle\int_0^{+\infty} e^{-2x}\,dx = \dfrac{1}{2}$. Für $k \leq 0$ divergiert das Integral, weil der Integrand mindestens $1$ ist, also $\displaystyle\int_0^{t} e^{-kx}\,dx \geq t$. Dieses Integral gibt den gegenwärtigen Wert eines ewigen Zahlungsstroms, wie in den wirtschaftlichen Anwendungen diskutiert. Integrale wie $\displaystyle\int_0^{+\infty} x\,e^{-x}\,dx$ werden durch die partielle Integration bewertet, wobei die Restgrenze durch den Vergleich der Wachstumsraten ermittelt wird.
:::

## Ökonomische Anwendungen

:::teorema{#costo-dal-marginale titolo="Gesamtkosten aus den Grenzkosten"}
$C(q)$ sind die Gesamtkosten, mit stetigen Grenzkosten $C'(q)$. Da $C$ eine Stammfunktion von $C'$ ist, ergibt die definitive integrale Bewertungsformel
$$
C(q) = C(0) + \int_0^{q} C'(x)\,dx,
\qquad
C(q_2) - C(q_1) = \int_{q_1}^{q_2} C'(q)\,dq ,
$$
wobei $C(0)$ die Festkosten ist. Die zweite Vollversion ist die zusätzlichen Kosten für die Produktion von $q_1$ auf $q_2$, und im Grenzkostendiagramm ist die Fläche unter der Kurve zwischen $q_1$ und $q_2$. Ebenso erhält man die Einnahmen aus dem marginalen Erlös mit $R(0) = 0$. Mit Grenzkosten $C'(q) = 10 + 2q$ und Festkosten von $500$ Euro hat man $C(q) = 500 + 10q + q^2$, und von $5$ auf $15$ Stück Kosten
$$
\int_5^{15} (10 + 2q)\,dq = \Big[ 10q + q^2 \Big]_5^{15} = 375 - 75 = 300 \text{ Euro} .
$$

::grafico{f="10+2*x+0*sqrt(x)" area="10+2*x;0;5;15" segmenti="5,0,5,20;15,0,15,40" xmin=-2 xmax=17 ymin=-5 ymax=45 nomi="q,C′" legenda="C'(q) = 10 + 2q" titolo="Die Fläche unter der Grenzkostenkurve $C'(q) = 10 + 2q$ zwischen $q = 5$ und $q = 15$ entspricht den zusätzlichen Kosten von $300$ Euro"}

:::

:::definizione{#valore-medio titolo="Mittelwert einer Größe"}
Der **Durchschnittswert** einer Menge $f(t)$, die sich stetig über das Zeitintervall $[t_1, t_2]$ ändert, wird durch den integralen Durchschnitt angegeben
$$
\bar{f} = \frac{1}{t_2 - t_1} \int_{t_1}^{t_2} f(t)\,dt .
$$
Es ist der konstante Wert, der, während des gesamten Bereichs gehalten, würde die gleiche Summe geben, und für das Theorem des Durchschnitts wird von $f$ in mindestens einem Moment angenommen. Wenn die stündliche Produktion einer Anlage in den ersten $4$ Stunden einer Schicht $q(t) = 40 + 12t - 3t^2$ Stück pro Stunde beträgt, ist die durchschnittliche stündliche Produktion
$$
\bar{q} = \frac{1}{4} \int_0^4 \left( 40 + 12t - 3t^2 \right) dt = \frac{1}{4} \Big[ 40t + 6t^2 - t^3 \Big]_0^4 = \frac{192}{4} = 48 .
$$
Die Definition bezieht sich auf die Grenzkosten und gibt $\dfrac{C(q_2) - C(q_1)}{q_2 - q_1}$, d. h. die durchschnittlichen Kosten jeder der zusätzlichen Einheiten; im vorhergehenden Beispiel ist sie $\dfrac{300}{10} = 30$ Euro wert.
:::

:::definizione{#surplus titolo="Konsumenten- und Produzentenrente"}
$p_d(q)$ sei die abnehmende inverse Nachfragefunktion, $p_s(q)$ die zunehmende inverse Angebotsfunktion, und $(q^*, p^*)$ sei das Marktgleichgewicht. Die Verbraucher sind bereit, $p_d(q)$ für die $q$-te Einheit zu zahlen, aber der Marktpreis, den sie zahlen, ist $p^*$. Diese Unterschiede gegenüber den gehandelten Einheiten ergeben den **Verbraucherüberschuss**
$$
S_C = \int_0^{q^*} \big( p_d(q) - p^* \big)\,dq ,
$$
und in gleicher Weise der **-Erzeugerüberschuss**, d. h. der Gewinn an die Erzeuger, die zu einem Preis unter $p^*$ verkauft hätten:
$$
S_P = \int_0^{q^*} \big( p^* - p_s(q) \big)\,dq .
$$
Bei der Menge auf der horizontalen Achse ist $S_C$ die Fläche zwischen der Nachfragekurve und der Geraden $p = p^*$, und $S_P$ die Fläche zwischen der Geraden $p = p^*$ und der Versorgungskurve.
:::

:::esempio{titolo="Renten bei quadratischer Nachfrage und linearem Angebot"}
Die inverse Nachfrage ist $p_d(q) = 84 - q^2$ und das inverse Angebot ist $p_s(q) = 4 + 2q$. Im Gleichgewicht
$$
84 - q^2 = 4 + 2q
\iff
q^2 + 2q - 80 = 0
\iff
q = 8 \ \text{ oder } \ q = -10 ,
$$
und die Lösung mit $q \geq 0$ ist $q^* = 8$, mit $p^* = 4 + 16 = 20$. Die Überschüsse sind
$$
S_C = \int_0^8 \left( 64 - q^2 \right) dq = 512 - \frac{512}{3} = \frac{1024}{3} \approx 341{,}33,
\qquad
S_P = \int_0^8 (16 - 2q)\,dq = 128 - 64 = 64 ,
$$
in Euro. Der zweite Wert wird mit der Fläche des Dreiecks mit Basis $8$ und Höhe $16$ geprüft, was $64$ entspricht.

::grafico{f="84-x^2+0*sqrt(x);4+2*x+0*sqrt(x)" area="84-x^2;20;0;8|20;4+2*x;0;8" punti="8,20,pieno" segmenti="0,20,10,20;8,0,8,20" xmin=-2 xmax=10 ymin=-10 ymax=90 nomi="q,p" legenda="p = 84 - q^2;p = 4 + 2q" titolo="Die Konsumentenrente ist die Fläche zwischen Nachfragekurve und Gerade $p = 20$ und beträgt $\dfrac{1024}{3}$. Die Produzentenrente ist die Fläche zwischen der Geraden $p = 20$ und der Angebotskurve und beträgt $64$"}

:::

:::definizione{#valore-attuale-flusso titolo="Barwert eines stetigen Zahlungsstroms"}
Eine Investition erzeugt eine **Cash-Flow** mit einer Intensität von $f(t)$, in Euro pro Jahr, für $0 \leq t \leq T$; in kurzen Abständen $[t, t + \Delta t]$ Einlösung dann etwa $f(t)\,\Delta t$ Euro. In der stetigen Verzinsung mit sofortiger Zinsintensität $\delta > 0$ ist ein Euro sofort $t$ ist heute $e^{-\delta t}$ Euro. Summe der Barwerte für kleine Einnahmen $f(t)\,e^{-\delta t}\,\Delta t$ Sie erhalten eine Summe von Riemann, und beim Grenzübergang **Barwert** Durchfluss
$$
V = \int_0^{T} f(t)\,e^{-\delta t}\,dt .
$$
Für einen konstanten Fluss von $1000$ Euro pro Jahr für $5$ Jahre, mit $\delta = 0{,}05$,
$$
V = 1000 \int_0^5 e^{-0{,}05\,t}\,dt = \frac{1000}{0{,}05} \left( 1 - e^{-0{,}25} \right) = 20\,000 \left( 1 - e^{-0{,}25} \right) \approx 4423{,}98 \text{ Euro},
$$
weniger als die insgesamt $5000$ Euro erhalten, weil die zukünftigen Zahlungen diskontiert werden. Für einen ewigen Fluss ist der Barwert der unsachgemäße integrale $\displaystyle\int_0^{+\infty} 1000\,e^{-0{,}05\,t}\,dt = \dfrac{1000}{0{,}05} = 20\,000$ Euro. Die stetige Compoundierung wird im Kapitel Finanzmathematik behandelt.
:::
