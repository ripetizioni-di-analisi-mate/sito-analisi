---
titolo: "Sätze der Differentialrechnung"
sommario: "Die Sätze von Fermat, Rolle, Lagrange und Cauchy und ihre geometrische Bedeutung. Aus dem Mittelwertsatz von Lagrange leiten wir das Monotoniekriterium und Eigenschaften von Funktionen mit verschwindender Ableitung ab. Bei unbestimmten Formen berechnen wir Grenzwerte mit der Regel von de l’Hôpital."
---

## Satz von Fermat

:::definizione{#estremi-relativi titolo="Lokale Maxima und Minima"}
Es sei $f$ auf einem Intervall $I$ definiert und $x_0$ ein Punkt von $I$. Der Punkt $x_0$ ist eine **lokale Maximumstelle** von $f$, wenn es eine Umgebung $I(x_0)$ gibt, für die gilt
$$
f(x) \leq f(x_0) \qquad \text{für alle } x \text{ von } I(x_0) \text{ aus } I .
$$
Mit Ungleichung $f(x) \geq f(x_0)$ wird definiert als **relatives Minimum**. Mit anderen Worten, der Wert $f(x_0)$ ist nur mit $f$ in den Punkten nahe $x_0$ verglichen. Für $f(x) = x^3 - 3x$ ist es $f(-1) = 2$, und an den Punkten nahe $-1$ nimmt die Funktion Werte unter $2$, so ist $x_0 = -1$ ein relativer Maximum. Der Wert $2$ ist jedoch nicht der größte Wert von $f$, da zum Beispiel $f(3) = 18$. Die relativen und absoluten Höchst- und Tiefstwerte werden in diesem Thema ausführlich auf die Höchst-, Minimal-, Flex- und Kurvendiskussionen untersucht; hier dienen sie, um Fermats Theorem zu erklären.
:::

:::richiamo{titolo="Theorie der Vorzeichenerhaltung"}
Wenn $\displaystyle\lim_{h \to 0} g(h) = \ell$ und $g(h) \geq 0$ in einer Umgebung von $0$, außer möglicherweise bei $h = 0$, dann $\ell \geq 0$. Das gleiche gilt für $\leq$ statt $\geq$ und für die Rechte- und Linke-Grenzwert.
:::

::::teorema{#teorema-fermat titolo="Satz von Fermat"}
$f$ werden auf einem Intervall $I$ definiert und $x_0$ auf einen Innenpunkt $I$, bei dem $f$ ein lokales Maximum oder Minimum hat. Wenn $f$ bei $x_0$ differenzierbar ist, dann
$$
f'(x_0) = 0 .
$$
Ein Punkt, an dem die Ableitung rückgängig gemacht wird, ist **Steady Point**. Geometrisch sagt der Theorem, dass bei einem inneren lokalen Maximum oder Minimum die Tangente horizontal ist, wenn sie existiert. Für $f(x) = x^3 - 3x$ haben wir $f'(x) = 3x^2 - 3$ und bei den lokalen maximal $x = -1$ und dem lokalen Minimum $x = 1$ entspricht die Ableitung $3 - 3 = 0$. Der Satz hilft, die Maxima und die Minima einer differenzierbaren Funktion zu finden, weil es die Suche auf Punkte, wo $f'(x) = 0$, einschränkt.

::grafico{f="x^3-3*x" punti="-1,2,pieno;1,-2,pieno" segmenti="-2,2,0,2;0,-2,2,-2" xmin=-3 xmax=3 ymin=-4 ymax=4 titolo="Am lokalen Maximum $(-1, 2)$ und am lokalen Minimum $(1, -2)$ von $f(x) = x^3 - 3x$ sind die gestrichelten Tangenten waagerecht, weil $f'(-1) = f'(1) = 0$ gilt"}

:::dimostrazione
Die Idee ist, das Vorzeichen des Zusatzberichts auf der rechten und der linken Seite von $x_0$ zu studieren. Es wird angenommen, dass $x_0$ ein relativer Höchstwert ist; der Fall des Minimums ist ähnlich. Da $x_0$ bei $I$, für $h$ ziemlich klein, positiv oder negativ ist, gehört Nummer $x_0 + h$ zur Umgebung der Definition, also
$$
f(x_0 + h) - f(x_0) \leq 0 .
$$
Für $h > 0$ hat der Differenzquotient $\dfrac{f(x_0 + h) - f(x_0)}{h}$ den Zähler $\leq 0$ und den positiven Nenner, also $\leq 0$. Durch die Erhaltung des Vorzeichens ist seine rechte Grenzwert $\leq 0$, das heißt $f'_+(x_0) \leq 0$.

Für $h < 0$ ist der Zähler immer noch $\leq 0$ und der Nenner ist negativ, so dass der Differenzquotienten $\geq 0$ ist. Ebenso ist der linksseitige Grenzwert $\geq 0$, d.h. $f'_-(x_0) \geq 0$.

Da $f$ bei $x_0$ differenzierbar ist, sind die rechts- und die linksseitige Ableitung gleich $f'(x_0)$. So $f'(x_0) \leq 0$ und $f'(x_0) \geq 0$ und damit $f'(x_0) = 0$.
:::
::::

:::attenzione
Ein stationärer Punkt kann weder von maximaler noch von minimaler Bedeutung sein. Die Funktion $f(x) = x^3$ hat $f'(0) = 0$, aber sie wächst, weil $x_1 < x_2$ $x_1^3 < x_2^3$ impliziert, so dass in $0$ hat weder ein Maximum noch ein relatives Minimum. Die Annahme, dass $x_0$ * innen* ist, ist ebenfalls notwendig. Die Funktion $f(x) = x$ auf dem Bereich $[0, 1]$ hat im Extrem $x_0 = 1$ die maximale, aber seine Ableitung ist $1$ an jedem Punkt.
:::

## Satz von Rolle

:::richiamo{titolo="Extremwertsatz von Weierstraß"}
Wenn $f$ auf dem geschlossenen, beschränkten Intervall $[a, b]$ stetig ist, dann erreicht $f$ auf $[a, b]$ sowohl einen Maximalwert $M$ als auch einen Mindestwert $m$.
:::

::::teorema{#teorema-rolle titolo="Satz von Rolle"}
$f$ eine Funktion sein, die
$$
\begin{cases}
f \text{ ist stetig auf } [a, b] \\
f \text{ ist differenzierbar in } (a, b) \\
f(a) = f(b)
\end{cases}
$$
Dann gibt es mindestens einen Punkt $c$ in $(a, b)$ so dass $f'(c) = 0$.

Das hat eine geometrische Interpretation. Wenn die Punkte auf dem Graphen mit horizontalen Koordinaten $a$ und $b$ die gleiche vertikale Koordinaten haben, ist die Linie, die sie verbindet, horizontal, und an einem gewissen inneren Punkt ist die Tangente zum Graphen auch horizontal. $f(x) = x^2 - 4x + 3$ ist zum Beispiel ein Polynom, also ist es stetig und differenzierbar auf $\mathbb{R}$, und auf dem Intervall $[0, 4]$ haben wir $f(0) = f(4) = 3$. Die Voraussetzungen halten, und tatsächlich $f'(x) = 2x - 4$ ist Null bei $c = 2$, das zu $(0, 4)$ gehört.

::grafico{f="x^2-4*x+3" punti="0,3,pieno,A;4,3,pieno,B;2,-1,pieno" segmenti="0,3,4,3;1,-1,3,-1" xmin=-1 xmax=5 ymin=-2 ymax=5 titolo="Für $f(x) = x^2 - 4x + 3$ gilt $f(0) = f(4) = 3$. Daher ist die Strecke $AB$ waagerecht. Im Punkt $c = 2$ ist auch die Tangente waagerecht"}

:::dimostrazione
Die Idee ist zu zeigen, dass $f$ erreicht entweder sein Maximum oder sein Minimum an einem Innenpunkt und dann Fermat's Satz. Da $f$ auf $[a, b]$ stetig ist, garantiert der Extremwertsatz, dass $f$ auf $[a, b]$ sowohl einen Maximalwert $M$ als auch einen Minimalwert $m$ erreicht. Wir unterscheiden zwei Fälle.

- Wenn $M = m$, die Maximal- und Mindestwerte übereinstimmen, ist $f$ auf $[a, b]$ konstant. Dann $f'(x) = 0$ für jeden $x$ in $(a, b)$, und für $c$ können wir jeden Punkt in $(a, b)$ wählen.
- Wenn $M \neq m$ mindestens einer der beiden Werte vom gemeinsamen Wert $f(a) = f(b)$ abweicht. Es wird angenommen, dass es $M$; der Fall $m$ ist ähnlich. Dann wird $M$ in einem Punkt $c$ angenommen, der weder $a$ noch $b$ ist, d. h. an einem inneren Punkt im Bereich. Der Punkt $c$ ist maximal $f$ in der gesamten $[a, b]$, so dass es auch relativ maximale. Außerdem ist $f$ in $c$ differenziert werden können, weil $c$ $(a, b)$ gehört. Für Fermat**** ist daher $f'(c) = 0$ zu verwenden.
:::
::::

:::attenzione
Ist eine der Annahmen nicht erfüllt, so kann es unter Umständen keine $c$ geben. Funktion $f(x) = |x|$ im Bereich $[-1, 1]$ ist stetig und hat $f(-1) = f(1) = 1$, aber ist nicht in $0$ differenziert werden. Seine Ableitung ist $-1$ mal $x < 0$ und $1$ mal $x > 0$, also wird *nicht* nirgendwo aufgehoben. Ebenso ist die Funktion, die $x$ für $0 \leq x < 1$ und $0$ für $x = 1$ hat $f(0) = f(1) = 0$ wert ist, und ist in $(0, 1)$ abgeleitet, aber nicht in $1$ fortgefahren; seine Ableitung in $(0, 1)$ ist immer $1$ wert.
:::

:::esempio{titolo="Prüfung der Annahmen und Punktesuche"}
Betrachten Sie $f(x) = \sin x + \cos x$ für das Intervall $\left[ 0, \dfrac{\pi}{2} \right]$. Die Funktion ist stetig und differenzierbar am $\mathbb{R}$, weil es die Summe der stetigen, differenzierbaren Funktionen ist. Außerdem
$$
f(0) = 0 + 1 = 1 ,
\qquad
f\left( \frac{\pi}{2} \right) = 1 + 0 = 1 ,
$$
Rolles Satz gilt. Die Ableitung ist $f'(x) = \cos x - \sin x$, und die Gleichung $\cos x = \sin x$ hat genau eine Lösung in $\left( 0, \dfrac{\pi}{2} \right)$, nämlich $c = \dfrac{\pi}{4}$, wo Sinus und Kosinus beide gleich $\dfrac{\sqrt{2}}{2}$.
:::

## Mittelwertsatz von Lagrange

::::teorema{#teorema-lagrange titolo="Mittelwertsatz von Lagrange"}
$f$ eine Funktion sein, die
$$
\begin{cases}
f \text{ ist stetig auf } [a, b] \\
f \text{ ist differenzierbar in } (a, b)
\end{cases}
$$
Dann gibt es mindestens einen Punkt $c$ in $(a, b)$, so dass
$$
f'(c) = \frac{f(b) - f(a)}{b - a} .
$$
Der Satz wird auch als **Mittelwertsatz** bezeichnet. Der Quotient $\dfrac{f(b) - f(a)}{b - a}$ ist die Steigung der Linie, die die Punkte $A\big( a, f(a) \big)$ und $B\big( b, f(b) \big)$ auf dem Graphen verbindet. Geometrisch bedeutet dies, dass an einem gewissen Punkt des Inneren der Tangente zum Graphen *parallel* zur Geraden $AB$ ist. Rolle's Theorem ist der besondere Fall, in dem $f(a) = f(b)$.

$f(x) = \sqrt{x}$ ist beispielsweise stetig auf $[0, 4]$ und differenzierbar auf $(0, 4)$, obwohl es bei $0$ nicht differenzierbar ist. Die Gerade $AB$ hat Steigung $\dfrac{2 - 0}{4 - 0} = \dfrac{1}{2}$, und die Gleichung $f'(c) = \dfrac{1}{2\sqrt{c}} = \dfrac{1}{2}$ ergibt $c = 1$. Die Tangente bei $(1, 1)$ hat die Gleichung $y = \dfrac{x}{2} + \dfrac{1}{2}$.

::grafico{f="sqrt(x);x/2+1/2" punti="0,0,pieno,A;4,2,pieno,B;1,1,pieno" segmenti="0,0,4,2" xmin=-1 xmax=5 ymin=-1 ymax=3 uguale=1 legenda="y = \sqrt{x};y = \dfrac{x}{2} + \dfrac{1}{2}" titolo="Die Strecke $AB$ durch $(0, 0)$ und $(4, 2)$ hat die Steigung $\dfrac{1}{2}$. Die Tangente an den Graphen von $\sqrt{x}$ an der Stelle $c = 1$ hat dieselbe Steigung und ist parallel zu $AB$"}

:::dimostrazione
Die Idee ist, den Unterschied zwischen $f$ und die lineare Funktion, die $AB$ definiert, zu nehmen und Rolles Satz auf den Unterschied anzuwenden. Sowohl $m = \dfrac{f(b) - f(a)}{b - a}$. Die Zeile $AB$ hat Gleichung $y = f(a) + m\,(x - a)$, und wir setzen
$$
g(x) = f(x) - f(a) - m\,(x - a) .
$$
Die Funktion $g$ ist stetig auf $[a, b]$ und differenzierbar auf $(a, b)$, weil sie der Unterschied zwischen $f$ und einem Polynom Grad eins ist. An den Endpunkten haben wir
$$
g(a) = f(a) - f(a) - 0 = 0 ,
\qquad
g(b) = f(b) - f(a) - \frac{f(b) - f(a)}{b - a}\,(b - a) = 0 .
$$
So $g(a) = g(b)$, und $g$ erfüllt die Voraussetzungen von Rolle's Theorem. Es gibt also einen Punkt $c$ in $(a, b)$ mit $g'(c) = 0$. Da $g'(x) = f'(x) - m$ bedeutet die Gleichheit $g'(c) = 0$, dass $f'(c) = m$, wie behauptet.
:::
::::

:::esempio{titolo="Lagrange - Punkt einer Parabel"}
Für $f(x) = x^2$ im Intervall $[1, 3]$ halten die Voraussetzungen, weil $f$ ein Polynom ist. Die Steigung der Geraden $AB$ ist $\dfrac{9 - 1}{3 - 1} = 4$, und die Gleichung $f'(c) = 2c = 4$ ergibt $c = 2$, den Mittelpunkt des Intervalls. Für jede Parabel $y = px^2 + qx + r$ ist der Punkt, der durch den Mittelwert des Satzes angegeben wird, der Mittelpunkt von $[a, b]$, weil $\dfrac{f(b) - f(a)}{b - a} = p\,(a + b) + q$ und $f'(c) = 2pc + q$.
:::

:::osservazione{#lagrange-velocita titolo="Physikalische Lektüre des Lagrange Theorem"}
$s(t)$ soll die Position eines Autos auf einer Straße sein, die $t$ mal die Zeit erreicht. Der Quotient $\dfrac{s(t_2) - s(t_1)}{t_2 - t_1}$ ist seine mittlere Geschwindigkeit zwischen den Zeiten $t_1$ und $t_2$, während $s'(t)$ seine momentane Geschwindigkeit ist. Die Position des Autos ist stetig und differenzierbar, so dass der Mittelwert des Satzes eine Zeit zwischen $t_1$ und $t_2$ garantiert, bei der seine momentane Geschwindigkeit der durchschnittlichen Geschwindigkeit entspricht. Wenn ein Auto $150\,\mathrm{km}$ in $2$ Stunden fährt, liest der Tacho in einem Augenblick $75\,\mathrm{km/h}$. Die Durchsetzung der Autobahndurchschnittsgeschwindigkeit basiert auf dieser Tatsache.
:::

:::esempio{titolo="Schätze eine Wurzel mit Lagrange Theorem"}
Der Satz kann auch als $f(b) - f(a) = f'(c)\,(b - a)$ geschrieben werden, die verwendet werden kann, um eine Differenz zwischen den Funktionswerten zu schätzen. Für $f(x) = \sqrt{x}$ im Bereich von $[100, 101]$ es gibt $c$ von $(100, 101)$ mit
$$
\sqrt{101} - \sqrt{100} = \frac{1}{2\sqrt{c}} \cdot (101 - 100) = \frac{1}{2\sqrt{c}} .
$$
Da $c > 100$, es $\sqrt{c} > 10$, dann $\dfrac{1}{2\sqrt{c}} < \dfrac{1}{20}$. Daraus folgt, dass $\sqrt{101} < 10 + \dfrac{1}{20} = 10{,}05$. Der wahre Wert ist $\sqrt{101} = 10{,}0498\ldots$
:::

## Folgerungen aus dem Mittelwertsatz der Differentialrechnung

::::teorema{#derivata-nulla titolo="Funktionen mit abgeleiteten Nullen"}
Sowohl $f$ differenzierbar in einem Bereich von $I$, mit $f'(x) = 0$ pro $x$ von $I$. Dann ist $f$ konstant auf $I$.

Das Gegenteil ist aus dem Kapitel über Ableitungen bekannt, da die Ableitung einer Konstante $0$ ist. Der Satz kann verwendet werden, um Identitäten zwischen Funktionen zu beweisen. Die Funktion $f(x) = \sin^2 x + \cos^2 x$ hat zum Beispiel die Ableitung $2\sin x \cos x - 2\cos x \sin x = 0$ auf $\mathbb{R}$, also ist sie konstant und ihr Wert $f(0) = 0 + 1 = 1$.

:::dimostrazione
$x_1$ und $x_2$ sind zwei Punkte in $I$ mit $x_1 < x_2$. Die Funktion $f$ ist auf $I$ differenzierbar, so dass sie stetig auf $[x_1, x_2]$ und differenzierbar auf $(x_1, x_2)$ ist. Mit dem **Mittelwertsatz** gibt es $c$ in $(x_1, x_2)$ mit
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) .
$$
Da $f'(c) = 0$ ist die rechte Seite gleich Null und damit $f(x_2) = f(x_1)$. Die beiden Punkte sind beliebig, $f$ nimmt also an jedem Punkt in $I$ den gleichen Wert an.
:::
::::

:::teorema{#stessa-derivata titolo="Funktionen mit demselben Ableitung"}
Angenommen $f$ und $g$ sind differenzierbar auf einem Intervall $I$, mit $f'(x) = g'(x)$ für alle $x$ in $I$. Dann gibt es eine konstante $k$, die
$$
f(x) = g(x) + k \qquad \text{für alle } x \text{ von } I .
$$
Die Behauptung folgt aus dem Satz über Funktionen mit abgeleiteten nichts angewendet auf die Differenz $f - g$, deren Ableitung ist $f' - g' = 0$. Zum Beispiel sind die Funktionen, die $2x$ in $\mathbb{R}$ abgeleitet haben, alle Funktionen $x^2 + k$; darunter sind die Funktionen $5$ in $x = 1$ $x^2 + 4$. Der Satz wird in dem Argument über die undefinierten Vollkommenheiten dienen.
:::

:::attenzione
Die Voraussetzung, dass $I$ ein *Interval* ist, ist notwendig. Die Funktion $f(x) = \arctan x + \arctan \dfrac{1}{x}$ ist für $x \neq 0$ definiert und hat Ableitungen
$$
f'(x) = \frac{1}{1 + x^2} + \frac{1}{1 + \dfrac{1}{x^2}} \cdot \left( -\frac{1}{x^2} \right) = \frac{1}{1 + x^2} - \frac{1}{x^2 + 1} = 0 .
$$
$f$ ist jedoch nicht konstant, weil $f(1) = \dfrac{\pi}{4} + \dfrac{\pi}{4} = \dfrac{\pi}{2}$ und $f(-1) = -\dfrac{\pi}{2}$. Der Bereich von $f$ besteht aus zwei Intervallen, und $f$ ist auf jedem von ihnen konstant.

::grafico{f="atan(x)+atan(1/x)" legenda="y = \arctan x + \arctan \dfrac{1}{x}" punti="0,1.5708,vuoto;0,-1.5708,vuoto" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="Die Ableitung von $\arctan x + \arctan \dfrac{1}{x}$ ist im gesamten Definitionsbereich null. Die Funktion hat den Wert $\dfrac{\pi}{2}$ für $x > 0$ und $-\dfrac{\pi}{2}$ für $x < 0$"}

:::

::::teorema{#criterio-monotonia titolo="Monotoniekriterium"}
$f$ kann bei einem Intervall von $I$ differenzierbar sein.

- Wenn $f'(x) > 0$ für jeden $x$ in $I$, dann $f$ ist **streng steigend** auf $I$, das heißt, $x_1 < x_2$ impliziert $f(x_1) < f(x_2)$.
- Wenn $f'(x) < 0$ für jeden $x$ in $I$, dann $f$ ist **eng mit dem Rückgang** auf $I$, das heißt, $x_1 < x_2$ impliziert $f(x_1) > f(x_2)$.

Der Test identifiziert die Intervalle, in denen eine Funktion vom Vorzeichen ihres Ableitung steigt oder abnimmt. Für $f(x) = x^3 - 6x^2 + 9x$ gilt
$$
f'(x) = 3x^2 - 12x + 9 = 3\,(x - 1)(x - 3) .
$$
Das Trinom ist positiv für $x < 1$ und für $x > 3$ und negativ für $1 < x < 3$. $f$ steigt also auf $(-\infty, 1]$ und $[3, +\infty)$ und sinkt auf $[1, 3]$. Die Endpunkte $1$ und $3$ können in diese Intervalle aufgenommen werden, da der Test auch für eine Funktion gilt, die stetig auf $[a, b]$ und deren Ableitung positiv oder negativ auf $(a, b)$ ist. Das Kriterium gilt auch, wenn $f'$ nur in einer Endzahl von $I$ Punkten aufgehoben wird, wie es bei $x^3$ in $0$ der Fall ist.

::grafico{f="x^3-6*x^2+9*x;3*x^2-12*x+9" punti="1,4,pieno;3,0,pieno" segmenti="1,0,1,4" xmin=-1 xmax=5 ymin=-4 ymax=8 legenda="y = x^3 - 6x^2 + 9x;y = 3x^2 - 12x + 9" titolo="Die Ableitung $f'(x) = 3x^2 - 12x + 9$ ist zwischen $1$ und $3$ negativ, wo $f(x) = x^3 - 6x^2 + 9x$ fällt. Außerhalb von $[1, 3]$ ist sie positiv, wo $f$ steigt"}

:::dimostrazione
Der erste Fall ist erwiesen; der zweite Fall ist ähnlich. Sia $x_1$ und $x_2$ zwei Punkte von $I$ mit $x_1 < x_2$. Die Funktion $f$ ist in $[x_1, x_2]$ stetig und kann in $(x_1, x_2)$ differenziert werden, so dass für das **Mittelwertsatz von Lagrange** $c$ von $(x_1, x_2)$ mit
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) .
$$
Der Faktor $f'(c)$ ist durch Voraussetzung positiv, und der Faktor $x_2 - x_1$ ist positiv, weil $x_1 < x_2$. Das Produkt ist daher positiv, so $f(x_2) > f(x_1)$.
:::
::::

:::osservazione{#monotonia-derivata-segno titolo="Das umgekehrte Kriterium"}
Wenn $f$ unterschieds- und anstiegsfähig ist, dann $f'(x) \geq 0$ an jedem Punkt. Tatsächlich haben sowohl für $h > 0$ als auch $h < 0$ der Zähler und Nenner des Differenzquotienten $\dfrac{f(x + h) - f(x)}{h}$ dasselbe Vorzeichen, so dass der Quotienten $\geq 0$ ist und durch die Erhaltung des Vorzeichens sein Grenzwert $\geq 0$ ist. Die Ableitung einer streng wachsenden Funktion kann jedoch an einigen Punkten Null sein, wie es bei $x^3$ bei $0$ der Fall ist. Der im Kapitel über Ableitungen diskutierte Unterschiedlichkeitstest ergibt sich auch aus dem Mittelwertsatz.
:::

:::attenzione
Das Monotoniekriterium erfordert ein *Intervall*. Die Funktion $f(x) = \dfrac{1}{x}$ hat die Ableitung $-\dfrac{1}{x^2} < 0$ an jedem Punkt ihrer Definitionsmenge, aber sie nimmt nicht auf ihrer Definitionsmenge ab, weil $-1 < 1$ und $f(-1) = -1 < f(1) = 1$. Die Funktion nimmt in jedem der Intervalle $(-\infty, 0)$ und $(0, +\infty)$ separat ab.
:::

## Satz von Picard-Lindelöf

:::teorema{#teorema-cauchy titolo="Satz von Picard-Lindelöf"}
$f$ und $g$ zwei Funktionen sein, so dass
$$
\begin{cases}
f \text{ und } g \text{ sind stetig in } [a, b] \\
f \text{ und } g \text{ sind differenzierbar in } (a, b) \\
g'(x) \neq 0 \text{ für alle } x \text{ von } (a, b)
\end{cases}
$$
Dann $g(b) \neq g(a)$, und es gibt mindestens einen Punkt $c$ in $(a, b)$, so dass
$$
\frac{f(b) - f(a)}{g(b) - g(a)} = \frac{f'(c)}{g'(c)} .
$$
Der Mittelwert ist der Sonderfall $g(x) = x$, seitdem $g(b) - g(a) = b - a$ und $g'(c) = 1$. Rolle's Theorem impliziert, dass $g(b) \neq g(a)$, weil sonst $g'$ würde verschwinden an einem Punkt in $(a, b)$. Die Schlussfolgerung folgt, indem Rollen's Satz auf die Funktion
$$
h(x) = f(x)\,\big( g(b) - g(a) \big) - g(x)\,\big( f(b) - f(a) \big) ,
$$
die bei $a$ und $b$ den gleichen Wert $f(a)\,g(b) - g(a)\,f(b)$ aufnimmt. Cauchys Mittelwertsatz kann verwendet werden, um die Regel des Hôpitals zu beweisen.
:::

:::esempio{titolo="Cauchy-Punkt für zwei Potenzen"}
$f(x) = x^2$ und $g(x) = x^3$ auf das Intervall $[1, 2]$. Beide Funktionen sind Polynome, und $g'(x) = 3x^2$ unterscheidet sich von $0$ auf $(1, 2)$, so dass die Voraussetzungen halten. Es gilt
$$
\frac{f(2) - f(1)}{g(2) - g(1)} = \frac{4 - 1}{8 - 1} = \frac{3}{7} ,
\qquad
\frac{f'(c)}{g'(c)} = \frac{2c}{3c^2} = \frac{2}{3c} .
$$
Gleichung $\dfrac{2}{3c} = \dfrac{3}{7}$ gibt $9c = 14$, d.h. $c = \dfrac{14}{9} \approx 1{,}56$, die $(1, 2)$ gehört.
:::

## Regel von de l’Hôpital

:::teorema{#teorema-de-l-hopital titolo="Regel von de l’Hôpital"}
Angenommen, $f$ und $g$ sind in einem Viertel $I(x_0)$ differenzierbar, außer möglicherweise an der Stelle $x_0$, mit $g'(x) \neq 0$ in diesem Viertel. Angenommen, der Grenzwert $\displaystyle\lim_{x \to x_0} \frac{f(x)}{g(x)}$ hat die unbestimmte Form $\dfrac{0}{0}$ oder $\dfrac{\infty}{\infty}$. Wenn der Grenzwert des Quotienten der Ableitungen existiert, ob endlich oder unendlich, dann
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)} .
$$
Der Satz gilt auch für die rechte und der linksseitige Grenzwert, und für $x \to +\infty$ und $x \to -\infty$. Der Zähler und der Nenner ergeben sich *separat*; der Quotient $\dfrac{f}{g}$ ergibt sich nicht aus der Regel des Quotienten. Zum Beispiel ist der Grenzwert $\displaystyle\lim_{x \to 1} \frac{\ln x}{x^2 - 1}$ in Form $\dfrac{0}{0}$ und
$$
\lim_{x \to 1} \frac{\ln x}{x^2 - 1} = \lim_{x \to 1} \frac{\dfrac{1}{x}}{2x} = \lim_{x \to 1} \frac{1}{2x^2} = \frac{1}{2} .
$$
Im Falle $\dfrac{0}{0}$ mit $x_0$ Der Beweis wird aus dem Cauchy Theorem gewonnen; der allgemeine Fall wird an der Universität studiert.
:::

:::esempio{titolo="Wiederholte Anwendung des Satzes"}
Wenn der Grenzwert von $\dfrac{f'}{g'}$ auch eine unbestimmte Form hat, gilt die Regel erneut, diesmal unter Verwendung der zweiten Ableitungen. Der Grenzwert
$$
\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2}
$$
hat die Form $\dfrac{0}{0}$. Die Differentiation des Zählers und Nenners ergibt $\dfrac{e^{x} - 1}{2x}$, die, wie $x \to 0$, noch die Form $\dfrac{0}{0}$ hat. Die Unterscheidung gibt $\dfrac{e^{x}}{2}$ wieder, was auf $\dfrac{1}{2}$ neigt. So zeigt die Anwendung der Regel von l'Hôpital zweimal, dass die ursprüngliche Grenzwert $\dfrac{1}{2}$ entspricht.
:::

:::attenzione
Vor Anwendung der Regel ist zu prüfen, ob wirklich eine der Formen $\dfrac{0}{0}$ oder $\dfrac{\infty}{\infty}$ vorliegt. Der Grenzwert $\displaystyle\lim_{x \to 0} \frac{x + 1}{x + 2}$ hat *keine* unbestimmte Form. Direktes Einsetzen ergibt $\dfrac{1}{2}$. Der Quotient der Ableitungen liefert dagegen den falschen Wert $\dfrac{1}{1} = 1$. Außerdem ist die Regel nur dann aussagekräftig, wenn der Grenzwert von $\dfrac{f'}{g'}$ existiert. Beim Grenzwert $\displaystyle\lim_{x \to +\infty} \frac{x + \sin x}{x}$ ergibt der Quotient der Ableitungen $1 + \cos x$, was keinen Grenzwert hat. Der ursprüngliche Grenzwert existiert dennoch und beträgt $1$, denn es gilt $\dfrac{x + \sin x}{x} = 1 + \dfrac{\sin x}{x}$ und $\dfrac{\sin x}{x}$ strebt gegen $0$.
:::

:::teorema{#confronto-infiniti titolo="Wachstumshierarchie"}
Für jede $a > 0$ und jede natürliche Zahl $n$ mit $n \geq 1$ gelten folgende Grenzwerte:
$$
\lim_{x \to +\infty} \frac{\ln x}{x^{a}} = 0 ,
\qquad
\lim_{x \to +\infty} \frac{x^{n}}{e^{x}} = 0 .
$$
Mit anderen Worten, als $x \to +\infty$ wächst der Logarithmus langsamer als jede Kraft von $x$ und jede Kraft von $x$ wächst langsamer als $e^{x}$. Beide Grenzwerte haben die Form $\dfrac{\infty}{\infty}$. Für die erste, l'Hôpital's Regel gibt
$$
\lim_{x \to +\infty} \frac{\dfrac{1}{x}}{a\,x^{a-1}} = \lim_{x \to +\infty} \frac{1}{a\,x^{a}} = 0 .
$$
Für die zweite wird jede Anwendung des Satzes um $1$ die $x$ und verlässt $e^{x}$ dem Nenner; danach $n$ Anwendungen erhalten Sie $\dfrac{n!}{e^{x}}$, die tendenziell $0$. Zum Beispiel $\displaystyle\lim_{x \to +\infty} \frac{x^2}{e^{x}} = \lim_{x \to +\infty} \frac{2x}{e^{x}} = \lim_{x \to +\infty} \frac{2}{e^{x}} = 0$. Auf diese Weise zeigen sich für die Basis $e$, die Grenzwerte der Wachstumshierarchie, die im Thema Grenzwerte genannt wird.
:::

## Unbestimmte Formen 0 · ∞ und ∞ − ∞

:::osservazione{#forma-zero-per-infinito titolo="Unbestimmte Form null mal unendlich"}
Sowohl $\displaystyle\lim_{x \to x_0} f(x) = 0$ als auch $\displaystyle\lim_{x \to x_0} g(x) = \infty$. Das Produkt $f \cdot g$ kann auf zwei Arten als Quotient geschrieben werden:
$$
f \cdot g = \frac{f}{\dfrac{1}{g}}
\qquad \text{oder} \qquad
f \cdot g = \frac{g}{\dfrac{1}{f}} ,
$$
Die erste Form $\dfrac{0}{0}$ und die zweite Form $\dfrac{\infty}{\infty}$ und der Quotient werden mit dem De L'Hôpital Theorem behandelt. Für $\displaystyle\lim_{x \to 0^+} x \ln x$ wird $x$ zum Nenner gebracht:
$$
\lim_{x \to 0^+} x \ln x = \lim_{x \to 0^+} \frac{\ln x}{\dfrac{1}{x}} = \lim_{x \to 0^+} \frac{\dfrac{1}{x}}{-\dfrac{1}{x^2}} = \lim_{x \to 0^+} (-x) = 0 .
$$
Wählen Sie die Form mit den einfacheren Ableitungen. In der anderen Form ist $\dfrac{x}{\dfrac{1}{\ln x}}$, die Ableitung des Nenners $-\dfrac{1}{x \ln^2 x}$ und der Quotient der Ableitungen ist komplizierter als der ursprüngliche Ausdruck.

::grafico{f="x*log(x)" punti="0,0,vuoto" xmin=-1 xmax=3 ymin=-1 ymax=3 titolo="Der Graph von $x \ln x$ nähert sich für $x \to 0^+$ dem Ursprung, weil der Grenzwert der Form $0 \cdot \infty$ gleich $0$ ist. Der kleinste Wert ist $-\dfrac{1}{e}$ im Punkt $x = \dfrac{1}{e}$"}

:::

:::osservazione{#forma-infinito-meno-infinito titolo="Unbestimmte Form unendlich minus unendlich"}
Die Differenz zweier Funktionen, die beide auf $+\infty$ neigen oder beide auf $-\infty$ neigen, kann als Quotient geschrieben werden, in der Regel durch die Festlegung der Brüche über einen gemeinsamen Nenner. Der Rand $\displaystyle\lim_{x \to 0^+} \left( \frac{1}{x} - \frac{1}{e^{x} - 1} \right)$ hat die Form $\infty - \infty$. Mit dem gemeinsamen Nenner gibt
$$
\lim_{x \to 0^+} \frac{e^{x} - 1 - x}{x\,\left( e^{x} - 1 \right)} ,
$$
die in Form $\dfrac{0}{0}$ ist. Die Differentiation des Zählers und Nenners ergibt $\dfrac{e^{x} - 1}{e^{x} - 1 + x\,e^{x}}$, noch der Form $\dfrac{0}{0}$. Wieder differenziert
$$
\frac{e^{x}}{2e^{x} + x\,e^{x}} = \frac{1}{2 + x} ,
$$
mit einer Neigung von $\dfrac{1}{2}$. Daher ist der Grenzwert $\dfrac{1}{2}$, und der gleiche Wert wird für $x \to 0^-$ ermittelt.
:::

## Unbestimmte Formen 1^∞, 0^0 und ∞^0

:::osservazione{#forme-esponenziali titolo="Unbestimmte Formen mit der Variablen zum Exponent"}
Um einen Grenzwert der Form $\displaystyle\lim_{x \to x_0} f(x)^{g(x)}$ mit $f(x) > 0$ zu bewerten, schreiben Sie die Potenz als ein Exponential mit Basis $e$:
$$
f(x)^{g(x)} = e^{\,g(x) \ln f(x)} .
$$
Wenn der Exponent $g(x) \ln f(x)$ bei $L$, dann $f(x)^{g(x)}$ bei $e^{L}$ neigt, weil die Exponentialfunktion fortfährt. Der Rand wird auf der Grenzwert des Exponenten reduziert. In den Formen $1^{\infty}$, $0^{0}$ und $\infty^{0}$ ist der Exponent in der Form $0 \cdot \infty$ und wird als Quotient und Anwendung des Satzes von De L'Hôpital berechnet.

- Form $0^{0}$: für $\displaystyle\lim_{x \to 0^+} x^{x}$ ist der Exponent $x \ln x$, was auf $0$ neigt, also ist der Grenzwert $e^{0} = 1$.
- Form $1^{\infty}$: Für $\displaystyle\lim_{x \to 0} (\cos x)^{\frac{1}{x^2}}$ ist der Exponent $\dfrac{\ln \cos x}{x^2}$, das die Form $\dfrac{0}{0}$ hat. Durch die Regel des l'Hôpitals ist sein Grenzwert gleich der von $\dfrac{-\dfrac{\sin x}{\cos x}}{2x} = -\dfrac{1}{2 \cos x} \cdot \dfrac{\sin x}{x}$, die auf $-\dfrac{1}{2}$ neigt. Somit ist der Grenzwert $e^{-\frac{1}{2}} = \dfrac{1}{\sqrt{e}}$.
- Form $\infty^{0}$: für $\displaystyle\lim_{x \to +\infty} x^{\frac{1}{x}}$ ist der Exponent $\dfrac{\ln x}{x}$, die Tendenz zu $0$ durch die relativen Wachstumsraten bei Unendlichkeit. Somit ist der Grenzwert $e^{0} = 1$.

::grafico{f="x^x" punti="0,1,vuoto" xmin=-1 xmax=2 ymin=-1 ymax=4 titolo="Der Graph von $x^{x}$ nähert sich für $x > 0$ dem Punkt $(0, 1)$, weil der Grenzwert der Form $0^{0}$ gleich $1$ ist. Für $x = 2$ hat die Funktion den Wert $2^{2} = 4$"}

:::

:::attenzione
Bei den unbestimmten Formen $1^{\infty}$, $0^{0}$ und $\infty^{0}$ schreibt man die Potenz als Exponentialfunktion und untersucht den Grenzwert des Exponenten. Die Ergebnisse können verschieden sein. Der Grenzwert $\displaystyle\lim_{x \to 0} (\cos x)^{\frac{1}{x^2}}$ hat die Form $1^{\infty}$ und beträgt $\dfrac{1}{\sqrt{e}}$, *nicht* $1$. Der Grenzwert $\displaystyle\lim_{x \to +\infty} \left( 1 + \frac{1}{x} \right)^{x}$ hat dieselbe Form, beträgt aber $e$, wie im Kapitel über Grenzwerte gezeigt wurde.
:::
