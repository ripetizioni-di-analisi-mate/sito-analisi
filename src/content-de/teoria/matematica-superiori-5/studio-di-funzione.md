---
titolo: "Extrempunkte, Wendepunkte und Kurvendiskussion"
sommario: "Mit der ersten Ableitung Maxima und Minima bestimmen, mit der zweiten Ableitung Krümmung und Wendepunkte untersuchen und nach einer vollständigen Kurvendiskussion den Graphen zeichnen. Wir verwenden Ableitungen für Extremwertaufgaben, die grafische Untersuchung von Gleichungen mit einem Parameter und die näherungsweise Lösung von Gleichungen."
---

## Extremwerte

:::definizione{#massimi-minimi-assoluti titolo="Globales Maximum und Minimum"}
Es sei $f$ eine Funktion mit der Definitionsmenge $D$ und $x_0$ ein Punkt von $D$. Die Zahl $f(x_0)$ ist das **globale Maximum** von $f$, wenn
$$
f(x) \leq f(x_0) \qquad \text{für alle } x \in D ,
$$
und in diesem Fall $x_0$ wird ein Punkt von absoluter Maximalheit genannt. Die Ungleichung $f(x) \geq f(x_0)$ definiert das **absolute Minimum** und einen Punkt des absoluten Minimums. Das Maximum, wenn es existiert, ist eine einzige Zahl, obwohl die Funktion kann es an mehr als einem Punkt erreichen. $f(x) = \sin x$ hat beispielsweise ein absolutes Maximum von $1$, erreicht an jedem Punkt $x = \dfrac{\pi}{2} + 2k\pi$ und ein absolutes Minimum von $-1$. Die Funktion $f(x) = x^2$ hat ein absolutes Minimum von $0$, erreicht bei $x = 0$ und hat kein Maximum, weil sie willkürlich große Werte benötigt.
:::

:::definizione{#massimi-minimi-relativi titolo="Lokales Maximum und Minimum"}
Ein relatives Maximum vergleicht den Wert in $x_0$ nur mit den Werten in den Punkten nahe $x_0$. Der Punkt $x_0$ von $D$ ist ein **Höchster relativer Punkt** von $f$ wenn es eine Umgebung gibt $I(x_0)$ so dass
$$
f(x) \leq f(x_0) \qquad \text{für alle } x \in I(x_0) \cap D .
$$
In ähnlicher Weise definiert die Ungleichung $f(x) \geq f(x_0)$ einen **Punkt des lokalen Minimums**. Maxima und Minima werden zusammen **extrema** genannt. Jedes absolute Maximum ist auch ein lokales Maximum, während ein lokales Maximum nicht absolut sein muss. Die Funktion $f(x) = x^3 - 6x^2 + 9x$ hat ein lokales Maximum bei $x = 1$, mit $f(1) = 4$, da die Werte bei $1$ weniger als $4$ sind. Dieses Maximum ist nicht absolut, weil zum Beispiel $f(5) = 20$.

::grafico{f="x^3-6*x^2+9*x" punti="1,4,pieno;3,0,pieno;5,20,pieno" segmenti="1,0,1,4;5,0,5,20" xmin=-1 xmax=6 ymin=-3 ymax=21 titolo="Die Funktion $f(x) = x^3 - 6x^2 + 9x$ hat ein lokales Maximum bei $(1, 4)$ und ein lokales Minimum bei $(3, 0)$. Beide sind keine globalen Extrema, wie etwa $f(5) = 20 > 4$ zeigt"}

:::

:::richiamo{titolo="Satz von Fermat"}
$f$ auf einem Intervall $I$ definiert werden und ein lokales Maximum oder Minimum bei einem inneren Punkt $x_0$ von $I$ erreichen. Wenn $f$ bei $x_0$ differenzierbar ist, dann $f'(x_0) = 0$.
:::

:::osservazione{#punti-stazionari titolo="Ortsfeste Punkte und Punkte, an denen man nach Extremen suchen kann"}
Ein Punkt $x_0$ wobei $f'(x_0) = 0$ Ja **stationärer Punkt**, weil an diesem Punkt Tangente an der Grafik ist horizontal. Durch Fermat's Theorem, ein Innenpunkt, an dem $f$ ist differenzierbar kann ein Extremum * nur, wenn* die Ableitung ist Null dort. Daher sind für eine Funktion, die auf einem Intervall definiert ist, die Kandidaten für Extrema

- stationäre Punkte im Innenraum des Intervalls,
- die Innenpunkte, an denen $f$ nicht differenzierbar ist;
- die Endpunkte des Intervalls, das zur Definitionsmenge gehört.

Alle drei Fälle sind aufgetreten. Für $f(x) = x^3 - 6x^2 + 9x$ ist es $f'(x) = 3x^2 - 12x + 9 = 3\,(x - 1)(x - 3)$, also sind es $x = 1$ und $x = 3$ stationäre Punkte. Funktion $|x|$ hat minimal in $0$, wo es nicht differenziert werden kann. Funktion $f(x) = x$ auf dem Bereich $[0, 2]$ hat im Extrem $x = 2$ die maximale Funktion, wo die Ableitung $1$ wert ist. Die Punkte in der Liste sind nur Kandidaten, und die nachstehenden Kriterien erlauben es, zu entscheiden, ob sie extrem sind.
:::

## Extremwerte mit der ersten Ableitung bestimmen

:::richiamo{titolo="Monotoniekriterium"}
Sowohl $f$ stetig in einem Bereich $I$ und abgeleitet an den inneren Punkten bei $I$. Wenn $f'(x) > 0$ in jedem inneren Punkt, dann $f$ in $I$ streng monoton wächst, wenn $f'(x) < 0$ in jedem inneren Punkt, dann $f$ in $I$ streng abnimmt.
:::

:::teorema{#criterio-derivata-prima titolo="Kriterium der ersten Ableitung"}
Die $f$ werden in einem Intervall von $(a, b)$ mit $x_0$ stetig und mit $(a, b)$ differenzierbar sein, mit Ausnahme möglicherweise unter Punkt $x_0$.

- Wenn $f'(x) > 0$ auf $(a, x_0)$ und $f'(x) < 0$ auf $(x_0, b)$, dann $x_0$ ist ein Punkt von **lokale Maximum**.
- Wenn $f'(x) < 0$ auf $(a, x_0)$ und $f'(x) > 0$ auf $(x_0, b)$, dann $x_0$ ist ein Punkt von **lokalen Minimum**.
- Wenn $f'$ das gleiche Vorzeichen auf $(a, x_0)$ und auf $(x_0, b)$ hat, dann ist $x_0$ *nicht* ein Extremum.

Im ersten Fall, bei dem Kriterium der Monotonie, $f$ stieg in $(a, x_0]$ und monoton fallend in $[x_0, b)$, dann $f(x) < f(x_0)$ für jede $x \neq x_0$ des Bereichs; die anderen Fälle sind ähnlich. Das Kriterium wird mit der Markierungstabelle der Ableitung verwendet. Für $f(x) = x^3 - 6x^2 + 9x$ ist es $f'(x) = 3\,(x - 1)(x - 3)$, und

| | $x < 1$ | $1 < x < 3$ | $x > 3$ |
| --- | --- | --- | --- |
| $f'(x)$ | $+$ | $-$ | $+$ |
| $f$ | monoton wachsend | monoton fallend | monoton wachsend |

$x = 1$ ist ein Punkt des lokalen Maximums, mit $f(1) = 4$ und $x = 3$ ist ein Punkt des lokalen Minimums, mit $f(3) = 0$.
:::

:::esempio{titolo="Ein Minimum an einem Punkt der Nicht-Ableitung"}
Die Funktion $f(x) = \sqrt[3]{x^2}$ ist stetig auf $\mathbb{R}$ und für $x \neq 0$ hat die Ableitung
$$
f'(x) = \frac{2}{3\sqrt[3]{x}} .
$$
Die Ableitung ist negativ für $x < 0$ und positiv für $x > 0$. Beim ersten Ableitungskriterium ist $x = 0$ also ein Punkt von **lokalem Minimum**, mit $f(0) = 0$, obwohl bei $0$ die Funktion nicht differenzierbar ist. Wie im Kapitel über Ableitungen gezeigt, hat das Diagramm eine Spitze am Ursprung.
:::

:::attenzione
Eine stationäre Stelle muss keine Extremstelle sein. Für $f(x) = x^3$ gilt $f'(0) = 0$, doch $f'(x) = 3x^2$ ist links und rechts von $0$ positiv. Nach dem Vorzeichenkriterium für die erste Ableitung ist $x = 0$ somit *keine* Extremstelle. Tatsächlich ist $x^3$ auf ganz $\mathbb{R}$ streng monoton steigend.
:::

## Globale Maxima und Minima

:::richiamo{titolo="Extremwertsatz von Weierstraß"}
$f$ auf dem geschlossenen, beschränkten Intervall $[a, b]$ stetig sein. Dann erreicht $f$ sowohl ein absolutes Maximum als auch ein absolutes Minimum auf $[a, b]$.
:::

:::teorema{#estremi-intervallo-chiuso titolo="Absolute Höchst- und Mindestwerte in einem geschlossenen Bereich"}
Lassen $f$ stetig auf $[a, b]$ und differenzierbar auf $(a, b)$, außer möglicherweise an einigen Punkten. Mit dem Extremwertsatz, das absolute Maximum und Minimum von $f$ auf $[a, b]$ existieren und werden unter den unten aufgeführten Punkten erreicht

- die Endpunkte $a$ und $b$;
- die stationären Punkte von $f$ in $(a, b)$;
- die Punkte $(a, b)$, bei denen $f$ nicht differenzierbar ist.

Tatsächlich ist ein absolutes Extremum, das an einem inneren Punkt erreicht wird, an dem $f$ differenzierbar ist, auch ein lokales Extremum, und durch Fermats Satz, dass Punkt ist stationär. Um das Maximum und Minimum zu finden, bewerten Sie $f$ an jedem dieser Punkte und vergleichen Sie die Werte. Für $f(x) = x^3 - 6x^2 + 9x$ auf $[-1, 4]$, die stationären Punkte sind $1$ und $3$, und
$$
f(-1) = -16 ,
\qquad
f(1) = 4 ,
\qquad
f(3) = 0 ,
\qquad
f(4) = 4 .
$$
Das absolute Maximum ist daher $4$, erreicht bei $x = 1$ und $x = 4$, und das absolute Minimum ist $-16$, erreicht bei $x = -1$.

::grafico{f="x^3-6*x^2+9*x+0*sqrt((x+1)*(4-x))" punti="-1,-16,pieno;1,4,pieno;3,0,pieno;4,4,pieno" segmenti="-1,0,-1,-16;4,0,4,4" xmin=-2 xmax=5 ymin=-18 ymax=6 titolo="Auf $[-1, 4]$ hat die Funktion $x^3 - 6x^2 + 9x$ das Maximum $4$ bei $x = 1$ und am Randpunkt $x = 4$ sowie das Minimum $-16$ am Randpunkt $x = -1$"}

:::

:::teorema{#unico-punto-stazionario titolo="Absolute Einstellungen in beliebigem Bereich"}
$f$ sei differenzierbar bei einem Intervall $I$, das offen oder unbeschränkt sein kann, und $x_0$ sei ein Innenpunkt von $I$, so dass $f'(x) < 0$ für $x < x_0$ und $f'(x) > 0$ für $x > x_0$, mit $x$ in $I$. Dann ist $x_0$ der Punkt von **absolute Minimum** von $f$ auf $I$. Wenn die Vorzeichen umgekehrt sind, ist $x_0$ der Punkt des absoluten Maximums.

Durch den Monotoniekriterium nimmt $f$ auf dem gesamten Teil von $I$ links von $x_0$ ab und steigt auf dem gesamten Teil rechts, also ist kein Wert weniger als $f(x_0)$. Dieser Satz gilt, wenn das Intervall nicht geschlossen ist und der Extremwertsatz nicht verwendet werden kann. Für $f(x) = x^2 + \dfrac{16}{x}$ auf $(0, +\infty)$ ist der Ableitung
$$
f'(x) = 2x - \frac{16}{x^2} = \frac{2\,(x^3 - 8)}{x^2} ,
$$
was für $0 < x < 2$ negativ und für $x > 2$ positiv ist. Das absolute Minimum ist also $f(2) = 4 + 8 = 12$.
:::

## Konkavität und Wendepunkte

:::definizione{#concavita titolo="Konkavität nach oben und unten"}
Der Graph von $x^2$ liegt über jeder seiner Tangenten, während der Graph von $-x^2$ unter jeder seiner Tangenten liegt. $f$ kann bei einem Intervall von $I$ differenzierbar sein. Das Diagramm von $f$ hat die **Konkavität nach oben** in $I$, wenn an jedem Punkt von $I$ das Diagramm über der Tangente gerade an diesem Punkt liegt, d.h. wenn für jede $x_0$ von $I$
$$
f(x) \geq f(x_0) + f'(x_0)\,(x - x_0) \qquad \text{für alle } x \in I .
$$
Das Diagramm ist **konkav unten**, wenn die Ungleichung mit $\leq$ hält. Eine Funktion mit Konkavität nach oben heißt auch **konvex**, eine mit Konkavität nach unten **konkav**. Bei $f(x) = x^2$ ist der Unterschied zwischen der Funktion und der Tangente bei $x_0$
$$
x^2 - \big( x_0^2 + 2x_0\,(x - x_0) \big) = x^2 - 2x_0 x + x_0^2 = (x - x_0)^2 \geq 0 ,
$$
So ist der Graph von $x^2$ auf alle $\mathbb{R}$ konkav.
:::

:::teorema{#concavita-derivata-seconda titolo="Vorzeichen der zweiten Ableitung und Konkavität"}
$f$ ist bei einem Intervall von $I$ zweimal differenzierbar.

- Wenn $f''(x) > 0$ für alle $x$ im Inneren von $I$, dann ist der Graph von $f$ **konkav bis** auf $I$.
- Wenn $f''(x) < 0$ für alle $x$ im Innenraum von $I$, dann ist der Graph von $f$ **konkav unten** auf $I$.

Das zweite Ableitung ist die Ableitung von $f'$, der Steigung der Tangente. Wenn die zweite Ableitung positiv ist, steigt die Neigung der Tangente mit $x$ Anstiegen. Dieses Theorem ermöglicht es, Konkavität in der gleichen Weise wie Monotonizität zu analysieren, mit einem Vorzeichendiagramm für $f''$. $e^{x}$ ist zum Beispiel konkav auf $\mathbb{R}$, weil $\left( e^{x} \right)'' = e^{x} > 0$ und $\ln x$ auf $(0, +\infty)$ konkav ist, weil $(\ln x)'' = -\dfrac{1}{x^2} < 0$. Der Beweis wird auf dem College studiert.
:::

:::definizione{#punto-di-flesso titolo="Wendepunkt"}
$f$ wird in einer Umgebung von $x_0$ stetig sein. Der Punkt $x_0$ ist ein **Wendepunkt**, wenn der Graph auf der einen Seite von $x_0$ konkav und auf der anderen Seite konkav ist und wenn der Graph eine Tangentelinie bei $\big( x_0, f(x_0) \big)$ hat. Am Wendepunkt überquert der Graph diese Linie, die **Tangente am Wendepunkt** genannt wird. Ein Wendepunkt wird genannt

- **horizontal** wenn die Tangente horizontal ist, d.h. wenn $f'(x_0) = 0$, wie bei $x^3$ am Ursprung,
- **oblique** wenn $f'(x_0)$ eine andere Zahl als $0$ ist
- **vertikal** wenn die Tangente vertikal ist, wie bei $\sqrt[3]{x}$ am Ursprung im Kapitel über Ableitungen.
:::

:::teorema{#condizioni-flesso titolo="Zweite Ableitung und Wendepunkte"}
$f$ sei in einer Umgebung von $x_0$ zweimal differenzierbar.

- *Notwendige Bedingung*: wenn $x_0$ ein Wendepunkt ist, dann $f''(x_0) = 0$.
- Wenn $f''(x_0) = 0$ und $f''$ ein Vorzeichen links von $x_0$ und das entgegengesetzte Vorzeichen rechts haben, ist das *ausreichend* für $x_0$ ein Wendepunkt.

Die zweite Bedingung folgt aus dem Satz auf dem Vorzeichen der zweiten Ableitung. Suchen Sie daher nach Wendepunkten unter den Nullstellen von $f''$ und überprüfen Sie, ob sich das Vorzeichen an jedem einzelnen ändert. Für $f(x) = x^3 - 6x^2 + 9x$ ist die zweite Ableitung $f''(x) = 6x - 12$, das für $x < 2$ negativ und für $x > 2$ positiv ist. $x = 2$ ist daher ein **Wendepunkt mit einer schrägen Tangente**, mit $f(2) = 2$ und $f'(2) = -3$, und die Tangente am Wendepunkt ist
$$
y - 2 = -3\,(x - 2) ,
\qquad
\text{also}
\qquad
y = -3x + 8 .
$$

::grafico{f="x^3-6*x^2+9*x;-3*x+8" punti="2,2,pieno" xmin=-1 xmax=5 ymin=-4 ymax=8 legenda="y = x^3 - 6x^2 + 9x;y = -3x + 8" titolo="Im Wendepunkt $(2, 2)$ wechselt der Graph von $x^3 - 6x^2 + 9x$ von Rechts- zu Linkskrümmung und schneidet die Wendetangente $y = -3x + 8$"}

:::

:::attenzione
Das Verschwinden des zweiten Ableitung reicht für einen Wendepunkt nicht aus. Die Funktion $f(x) = x^4$ erfüllt $f''(0) = 0$, aber $f''(x) = 12x^2$ ist auf beiden Seiten positiv von $0$, so dass der Graph konkav auf alle $\mathbb{R}$. Bei $x = 0$ hat die Funktion einen minimalen und *nicht* einen Wendepunkt.
:::

:::teorema{#criterio-derivata-seconda titolo="Kriterium der zweiten Ableitung für Extreme"}
$f$ sei zweimal unterschiedsfähig in einer Umgebung von $x_0$, mit $f''$ stetig, und nehme an, dass $f'(x_0) = 0$.

- Wenn $f''(x_0) > 0$, dann $x_0$ ist ein Punkt von **lokalen Minimum**.
- Wenn $f''(x_0) < 0$, dann $x_0$ ist ein Punkt von **lokale Maximum**.

Wenn $f''(x_0) > 0$ für der Satz des Vorzeichens $f''$ bleibend positiv in einer Umgebung von $x_0$ ist. In dieser Umgebung hat das Diagramm die Konkavität nach oben und steht über der horizontalen Tangente $y = f(x_0)$, so dass $x_0$ ein minimaler Punkt ist. Mit diesem Kriterium wird ein stationärer Punkt mit einer einzigen Berechnung klassifizieren. Für $f(x) = x^3 - 6x^2 + 9x$ hat es $f''(1) = -6 < 0$ und $f''(3) = 6 > 0$, so $x = 1$ ist von max und $x = 3$ ist minimal, wie mit der Vorzeichentabelle von $f'$. Wenn das Kriterium $f''(x_0) = 0$ nicht zu einem Abschluss führt. Die Funktionen $x^4$, $-x^4$ und $x^3$ haben zuerst und dann zweite Null in $0$ abgeleitet, und in $0$ haben sie jeweils ein Minimum, ein Maximum und eine horizontale Wendepunkt; in diesen Fällen ist es zurück zu dem Vorzeichen $f'$.
:::

## Ablauf einer Kurvendiskussion

:::osservazione{#schema-studio-di-funzione titolo="Ablauf einer Kurvendiskussion"}
Die folgenden Schritte sammeln die Informationen, die benötigt werden, um den Graphen einer Funktion zu zeichnen.

1. Bestimmen Sie die **Definitionsmenge** mit den Bedingungen aus dem Kapitel über Funktionen.
2. Überprüfen Sie **Symmetrie und Periodizität** durch die Bestimmung, ob $f$ gleich, ungerade oder periodisch ist.
3. **Intersektionen mit Achsen und Vorzeichen**: $f(x) = 0$ und $f(x) > 0$ werden aufgelöst und $f(0)$ wird berechnet, wenn $0$ zur Definitionsmenge gehört.
4. Finde **Grenzwerte und Asymptote** durch Bewertung der Grenzwerte an den Endpunkten der Definitionsmenge und suche nach vertikalen, horizontalen und schiefen Asymptote, wie im Kapitel über Stetigkeit und Asymptote.
5. Mit dem **ersten Ableitung** können Punkte identifiziert werden, an denen die Funktion nicht differenzierbar ist, und das Vorzeichen $f'$ verwendet werden, um die Intervalle von Zunahme und Abnahme sowie die lokalen Maxima und Minima zu finden.
6. **Zweite Determination**: Das Vorzeichen von $f''$ ergibt Konkavität und Wendepunkte, und für jeden Flex wird die inflexionale Tangente aufgeschrieben, wenn es erforderlich ist.
7. Um den **graph** zu zeichnen, zeichne die gefundenen Asymptoten und Punkte und skizzieren die Kurve so, dass sie mit allen diesen Eigenschaften übereinstimmt.

Diese Eigenschaften können gegeneinander überprüft werden. Wenn beispielsweise das Vorzeichendiagramm für $f'$ ein Maximum an einem Punkt anzeigt, an dem das Vorzeichen $f$ und die Grenzwerte ein Minimum erfordern, gibt es einen Berechnungsfehler.
:::

:::esempio{titolo="Untersuchung einer rationalen Funktion"}
Wir studieren $f(x) = \dfrac{x^2}{x - 1}$.

1. Der Nenner ist Null für $x = 1$, also $D = (-\infty, 1) \cup (1, +\infty)$.
2. Die Definitionsmenge enthält $-1$ und schließt $1$ aus, also ist sie nicht symmetrisch um $0$ und $f$ ist weder gleichmäßig noch ungerade.
3. Der Zähler ist positiv für $x \neq 0$, also hat $f$ das gleiche Vorzeichen wie $x - 1$. Die Funktion ist negativ für $x < 1$, mit $x \neq 0$ und positiv für $x > 1$. Der Graph durchläuft den Ursprung.
4. Für $x \to 1^-$ neigt der Zähler bei $1$ und der Nenner bei $0^-$, dann $f(x) \to -\infty$; für $x \to 1^+$ ist $f(x) \to +\infty$. Die Gerade $x = 1$ ist daher eine vertikale Asymptote. Der Zähler hat einen höheren Nenner als einen, so dass man nach einem schrägen Asymptote sucht:
$$
m = \lim_{x \to \pm\infty} \frac{f(x)}{x} = \lim_{x \to \pm\infty} \frac{x^2}{x^2 - x} = 1 ,
\qquad
q = \lim_{x \to \pm\infty} \left( \frac{x^2}{x - 1} - x \right) = \lim_{x \to \pm\infty} \frac{x}{x - 1} = 1 .
$$
Die Gerade $y = x + 1$ ist die schiefe Asymptote sowohl als $x \to +\infty$ als auch als $x \to -\infty$.
5. Durch die quotient Regel
$$
f'(x) = \frac{2x\,(x - 1) - x^2}{(x - 1)^2} = \frac{x\,(x - 2)}{(x - 1)^2} .
$$
Der Nenner ist positiv, $f'$ ist also positiv für $x < 0$ und $x > 2$, und negativ für $0 < x < 1$ und $1 < x < 2$. $x = 0$ ist ein Punkt des lokalen Maximums, mit $f(0) = 0$ und $x = 2$ ist ein Punkt des lokalen Minimums, mit $f(2) = 4$.
6. Die Unterscheidung ergibt $f''(x) = \dfrac{2}{(x - 1)^3}$, was für $x < 1$ negativ und für $x > 1$ positiv ist. Das Diagramm ist konkav auf $(-\infty, 1)$ und konkav auf $(1, +\infty)$. Der Punkt $x = 1$ ist außerhalb der Definitionsmenge, so dass die Funktion keine Wendepunkte hat.

::grafico{f="x^2/(x-1);x+1" punti="0,0,pieno;2,4,pieno" asintoti="x=1" xmin=-4 xmax=6 ymin=-6 ymax=10 legenda="y = \dfrac{x^2}{x - 1};y = x + 1" titolo="Graph von $f(x) = \dfrac{x^2}{x - 1}$ mit senkrechter Asymptote $x = 1$, schiefer Asymptote $y = x + 1$, lokalem Maximum $(0, 0)$ und lokalem Minimum $(2, 4)$"}

Der lokale Maximalwert, $0$, ist kleiner als der lokale Minimalwert, $4$. Dies ist möglich, weil die beiden Punkte in verschiedenen Intervallen der Definitionsmenge liegen, getrennt durch die vertikale Asymptote.
:::

## Transzendente Funktionen und Betragsfunktionen

:::esempio{titolo="Exponentielle Untersuchung"}
Betrachten Sie $f(x) = \dfrac{e^{x}}{x}$, definiert für $x \neq 0$. Die Funktion ist weder gleichmäßig noch ungerade, weil $f(-1) = -\dfrac{1}{e}$ und $f(1) = e$. Der Zähler ist immer positiv, so dass $f$ das gleiche Vorzeichen wie $x$ hat und der Graph keine Achse schneidet.

Für $x \to 0^-$ ist es $f(x) \to -\infty$ und für $x \to 0^+$ ist es $f(x) \to +\infty$, also ist $x = 0$ ein vertikales Asymptot. Für $x \to -\infty$ ist der Zähler bei $0$ und der Nenner bei $-\infty$, daher ist $f(x) \to 0$ und $y = 0$ ein horizontaler Asymptote nach links. Für $x \to +\infty$ ist die Exponential ist eine unendliche Ordnung von mehr als $x$, also $f(x) \to +\infty$; auch $\dfrac{f(x)}{x} = \dfrac{e^{x}}{x^2}$ liegt bei $+\infty$, so dass es keine obligatorische Asymptote gibt.

Die ersten und zweiten Ableitungen sind
$$
f'(x) = \frac{e^{x}\,(x - 1)}{x^2} ,
\qquad
f''(x) = \frac{e^{x}\,\left( x^2 - 2x + 2 \right)}{x^3} .
$$
Die erste Ableitung ist negativ für $x < 1$, mit $x \neq 0$ und positiv für $x > 1$, also $x = 1$ ist ein Punkt des lokalen Minimums, mit $f(1) = e$. Das Trinom $x^2 - 2x + 2$ hat negative Diskriminanz und ist immer positiv, so dass $f''$ das gleiche Vorzeichen wie $x^3$ hat. Das Diagramm ist konkave unten für $x < 0$ und konkave bis für $x > 0$, und es gibt keine Wendepunkte.

::grafico{f="exp(x)/x" punti="1,2.718,pieno" asintoti="x=0;y=0" xmin=-4 xmax=4 ymin=-6 ymax=10 titolo="Graph von $f(x) = \dfrac{e^{x}}{x}$ mit den Asymptoten $x = 0$ und $y = 0$ und dem lokalen Minimum $(1, e)$"}

:::

:::osservazione{#funzioni-valore-assoluto titolo="Funktionen mit dem Betrag"}
Um eine Funktion zu analysieren, die einen Betrag enthält, schreiben Sie ihn in stückweiser Form und entfernen Sie den Betrag auf jedem Intervall nach dem Vorzeichen seines Arguments. Der Graph von $y = |g(x)|$ fällt mit dem Graphen von $g$ zusammen, wobei $g(x) \geq 0$ und seine Reflexion über die $x$-Achse, wo $g(x) < 0$. An den Punkten, wo $g(x_0) = 0$ und $g'(x_0) \neq 0$, die rechte Hand und linke Ableitung von $|g|$ Gegensätze sind, so dass der Graph eine **Eck** hat. Für $g(x) = x^3 - 6x^2 + 9x = x\,(x - 3)^2$ haben wir $g(x) < 0$ nur für $x < 0$ und $g'(0) = 9$. $|g|$ hat daher eine Ecke bei $x = 0$, mit Links-Ableitung $-9$ und Rechts-Ableitung $9$ und hat dort ein lokales Minimum.
:::

:::osservazione{#funzioni-goniometriche titolo="Trigonometrische Funktionen"}
Wenn $f$ mit Periode $T$ periodisch ist, wiederholt sich sein Graph auf jedem Längenintervall $T$, so genügt es, ihn über einen einzigen Zeitraum zu analysieren, zum Beispiel $[0, T]$. Für $f(x) = \sin^2 x$ haben wir $\sin^2 (x + \pi) = (-\sin x)^2 = \sin^2 x$, also ist die Periode $\pi$. Die Ableitungen sind
$$
f'(x) = 2 \sin x \cos x = \sin (2x) ,
\qquad
f''(x) = 2 \cos (2x) .
$$
$[0, \pi]$ ist die erste Ableitung positiv für $0 < x < \dfrac{\pi}{2}$ und für $\dfrac{\pi}{2} < x < \pi$ negativ, $x = \dfrac{\pi}{2}$ ist also ein Punkt des Maximalen, mit $f\left( \dfrac{\pi}{2} \right) = 1$, während bei $0$ und $\pi$ die Funktion ihren Mindestwert von $0$ erreicht. Die zweite Ableitung wechselt das Vorzeichen bei $x = \dfrac{\pi}{4}$ und $x = \dfrac{3\pi}{4}$, die Wendepunkte mit vertikaler Koordinaten $\dfrac{1}{2}$.
:::

## Extremwertaufgaben

:::osservazione{#problemi-massimo-minimo titolo="Einstellung eines Fehlers von maximal oder minimal"}
Ein Optimierungsproblem verlangt nach dem Wert einer Menge, die eine andere maximiert oder minimiert, wie z.B. eine Fläche, ein Volumen, eine Zeit oder eine Potenzsabgabe. Das Verfahren hat die folgenden Schritte.

1. Die Variable $x$ wird gewählt und ihre Bedeutung und ihre Einheiten werden angegeben.
2. Expressieren Sie die zu maximierende oder zu minimierende Menge in Funktion von $x$ allein, mit Hilfe der gegebenen Informationen, um die anderen Variablen zu beseitigen.
3. Bestimmen Sie das Intervall der zulässigen Werte von $x$ aus der Geometrie oder Physik des Problems.
4. Bestimmen Sie das absolute Maximum oder Minimum auf diesem Intervall mit der geschlossenen Intervallmethode oder dem Satz auf absolute Extrema auf einem beliebigen Intervall.
5. Die Lösung enthält die Werte aller gewünschten Mengen.

Ein Steady-point, der nicht zu dem akzeptablen Bereich gehört, ist keine Lösung des Problems, daher wird der Bereich vor der Suche nach Extremen bestimmt.
:::

:::esempio{titolo="Rechteck in einem Parabelngment geschrieben"}
Wir suchen das Rechteck der größten Fläche mit seiner Basis auf der $x$-Achse und seinen beiden oberen Eckpunkten auf der Parabel $y = 12 - x^2$. $x$ sei die horizontalen Koordinaten des oberen rechten Eckpunktes, mit $x > 0$. Das Rechteck ist symmetrisch um die $y$-Achse, so dass seine Basis hat Länge $2x$ und seine Höhe ist $12 - x^2$. Die Höhe ist positiv für $x < \sqrt{12}$, so dass die Fläche ist
$$
A(x) = 2x\,\left( 12 - x^2 \right) = 24x - 2x^3 ,
\qquad
0 \leq x \leq \sqrt{12} ,
$$
wobei die Endpunkte den degenerierten Rechtecken des Bereichs Null entsprechen. Die Ableitung $A'(x) = 24 - 6x^2$ verschwindet in $(0, \sqrt{12})$ nur bei $x = 2$. Mit der Methode des geschlossenen Bereichs werden $A(0) = 0$, $A(\sqrt{12}) = 0$ und $A(2) = 4 \cdot 8 = 32$ verglichen. Die größte Fläche ist daher $32$, mit Basis $4$ und Höhe $8$.

::grafico{f="12-x^2" poligoni="-2,0 -2,8 2,8 2,0" punti="2,8,pieno,P" xmin=-4 xmax=4 ymin=-2 ymax=14 titolo="Das flächengrößte unter der Parabel $y = 12 - x^2$ einbeschriebene Rechteck hat den Eckpunkt $P(2, 8)$, die Grundseite $4$ und die Höhe $8$"}

:::

:::esempio{titolo="Maximale Potenz eines Generators"}
Ein Generator mit elektromotorischer Kraft $12\,\mathrm{V}$ und internem Widerstand $r = 2\,\Omega$ füttert einen Widerstandswiderstand $R$. Nach Ohm's Gesetz für die komplette Schaltung, ist der Strom $i = \dfrac{12}{R + 2}$, so dass die Energie im Widerstand aufgelöst ist
$$
P(R) = R\,i^2 = \frac{144\,R}{(R + 2)^2} ,
\qquad
R > 0 .
$$
Durch die quotient Regel
$$
P'(R) = \frac{144\,(R + 2)^2 - 144\,R \cdot 2\,(R + 2)}{(R + 2)^4} = \frac{144\,(2 - R)}{(R + 2)^3} .
$$
Die Ableitung ist positiv für $0 < R < 2$ und negativ für $R > 2$, also durch der Satz auf absolute Extrema auf einem beliebigen Intervall, ist die Potenz **größte** für $R = 2\,\Omega$, das heißt, wenn der äußere Widerstand dem inneren Widerstand entspricht. Die maximale Potenz ist $P(2) = \dfrac{288}{16} = 18\,\mathrm{W}$.
:::

## Vom Graphen einer Funktion zum Graphen ihrer Ableitung

:::osservazione{#grafico-derivata titolo="Übereinstimmungen zwischen dem f-Grafik und dem f-Graph"}
Der Wert $f'(x)$ ist die Neigung der Tangente zum Graphen von $f$ an der Stelle mit horizontaler Koordinaten $x$. Das Diagramm von $f$ gibt daher Eigenschaften des Diagramms von $f'$ und umgekehrt.

- Wo $f$ wächst, steht das Diagramm von $f'$ über Achse $x$; wo $f$ abnimmt, ist es unten.
- Bei den lokalen Maxima und Minima von $f$, wo $f$ differenzierbar ist, kreuzt der Graph von $f'$ die $x$-Achse.
- Wo die Graph von $f$ hat die Konkavität nach oben, $f'$ ist immer größer; wo die Konkavität nach unten, $f'$ ist monoton fallend.
- An den Wendepunkten von $f$ hat die Ableitung $f'$ ein lokales Maximum oder ein lokales Minimum.

Für $f(x) = x^3 - 6x^2 + 9x$ ist der Graph der Ableitung $f'(x) = 3x^2 - 12x + 9$ eine Parabel. Die Parabel entspricht der $x$-Achse an den horizontalen Koordinaten $1$ und $3$ des Maximums und Minimums $f$ und liegt unterhalb der Achse zwischen ihnen, wobei $f$ sinkt. Sein Wirbel hat eine horizontale Koordinaten $2$, die horizontalen Koordinaten des Wendepunktes $f$ und die vertikalen Koordinaten $f'(2) = -3$, die Neigung des Tangenten am Wendepunkt.

::grafico{f="x^3-6*x^2+9*x;3*x^2-12*x+9" punti="1,0,pieno;3,0,pieno;2,-3,pieno" segmenti="1,0,1,4;2,-3,2,2" xmin=-1 xmax=5 ymin=-6 ymax=10 legenda="y = f(x);y = f'(x)" titolo="Der Graph von $f'(x) = 3x^2 - 12x + 9$ trifft die $x$-Achse an der Maximum- und der Minimumstelle von $f(x) = x^3 - 6x^2 + 9x$. Die Abszisse seines Scheitels ist die Abszisse $2$ des Wendepunkts"}

:::

## Grafische Untersuchung von Gleichungen mit einem Parameter

:::osservazione{#discussione-grafica titolo="Grafik einer Gleichung"}
Eine Gleichung mit einem Parameter $k$, die in Form $f(x) = k$ geschrieben werden kann, kann mit dem Graphen $f$ analysiert werden. Die Gleichungslösungen sind die Abszissen der Punkte, die dem Diagramm von $y = f(x)$ und der horizontalen Gerade $y = k$ gemeinsam sind. Die Anzahl der Lösungen ändert sich, wenn die Gerade durch ein lokales Maximum oder Minimum von $f$ geht oder die Höhe eines horizontalen Asymptotes erreicht. Diese Werte von $k$ können durch Analyse der Funktion gefunden werden.
:::

:::esempio{titolo="Anzahl der Lösungen einer Gleichung dritten Grades"}
Es wird festgestellt, dass bei unterschiedlichen $k$, die Anzahl der reellen Gleichungslösungen $x^3 - 6x^2 + 9x = k$. Funktion $f(x) = x^3 - 6x^2 + 9x$ hat die maximale relative $4$ in $x = 1$ und die relative Mindest $0$ in $x = 3$ und ist in den drei Intervallen $(-\infty, 1]$, $[1, 3]$ und $[3, +\infty)$ immer mehr, monoton fallend und immer größer. Außerdem $f(x) \to -\infty$ mal $x \to -\infty$ und $f(x) \to +\infty$ mal $x \to +\infty$. Die Gerade $y = k$ trifft dann auf die Grafik

- an einer Stelle, wenn $k < 0$ oder $k > 4$
- an zwei Punkten, wenn $k = 0$ oder $k = 4$, in denen eine Lösung die horizontalen Koordinaten des Minimums oder Maximums ist,
- an drei Punkten, wenn $0 < k < 4$.

::grafico{f="x^3-6*x^2+9*x;2" segmenti="-1,4,5,4" punti="1,4,pieno;3,0,pieno" xmin=-1 xmax=5 ymin=-4 ymax=8 legenda="y = x^3 - 6x^2 + 9x;y = 2" titolo="Für $0 < k < 4$ trifft die Gerade $y = k$, hier $y = 2$, den Graphen dreimal. Für $k = 0$ und für $k = 4$ gibt es je zwei Schnittpunkte"}

:::

## Näherungsweises Lösen von Gleichungen

:::richiamo{titolo="Nullstellensatz von Bolzano"}
Lassen $f$ auf dem geschlossenen Intervall $[a, b]$ mit $f(a)$ und $f(b)$ gegenüberliegenden Vorzeichen stetig sein. Dann gibt es mindestens einen Punkt $c$ in $(a, b)$ so dass $f(c) = 0$.
:::

:::teorema{#unicita-zero titolo="Eindeutigkeit der Nullstelle"}
Sowohl $f$ stetig in $[a, b]$, mit $f(a)$ und $f(b)$ gegensätzlichen Vorzeichen, und entweder $f'(x) > 0$ für jede $x$ von $(a, b)$ oder $f'(x) < 0$ für jede $x$ von $(a, b)$. Dann hat Gleichung $f(x) = 0$ in $(a, b)$ **ein und nur eine Lösung**.

Die Existenz folgt aus dem Satz von Bozen. Beim Monotoniekriterium ist $f$ streng monoton auf $[a, b]$, also nimmt er jeden Wert höchstens einmal ein und seine Null ist einzigartig. Für $f(x) = x^3 + x - 1$ haben wir $f(0) = -1$, $f(1) = 1$ und $f'(x) = 3x^2 + 1 > 0$, so dass die Gleichung $x^3 + x - 1 = 0$ eine einzigartige Lösung $\alpha$ zwischen $0$ und $1$ hat. Theorem dient **trennen** Lösungen, d.h. Intervalle zu finden, die jeweils eine Lösung enthalten, bevor sie annähernd erreicht werden.
:::

:::esempio{#metodo-bisezione titolo="Die Zweiteilungsmethode wird angewendet"}
Die Methode des Bisektions-Verfahrens ist im Kapitel Stetigkeit und Asymptoten beschrieben. Für $f(x) = x^3 + x - 1$ in $[0, 1]$ die nachfolgenden Mittelwerte schaden $f(0{,}5) < 0$, $f(0{,}75) > 0$, $f(0{,}625) < 0$ und $f(0{,}6875) > 0$. Nach vier Schritten liegt die Lösung im Bereich $[0{,}625;\ 0{,}6875]$, der Amplitude $\dfrac{1}{16}$. Der Wert der Lösung mit vier Dezimalstellen ist $\alpha \approx 0{,}6823$.
:::

:::osservazione{#metodo-tangenti titolo="Tangentenverfahren"}
In der **Tangentenmethode**, auch Newtons Methode genannt, wird der Graph von $f$ durch eine seiner Tangenten ersetzt. Beginnen Sie mit einem Wert $x_0$ in der Nähe der Lösung und ziehen Sie die Tangente auf den Graphen bei $\big( x_0, f(x_0) \big)$, dessen Gleichung $y = f(x_0) + f'(x_0)\,(x - x_0)$ ist. Wenn $f'(x_0) \neq 0$, die Tangente die $x$-Achse an der Stelle mit horizontaler Koordinatenlänge erfüllt
$$
x_1 = x_0 - \frac{f(x_0)}{f'(x_0)} ,
$$
Dass man es als neue Annäherung nimmt. Wiederholen Sie die Passage erhalten Sie $x_2$, $x_3$ und so weiter. Wenn $f'$ und $f''$ nicht stornieren in $[a, b]$, Sie wählen, wie $x_0$ das Extrem, in dem $f$ und $f''$ Sie haben das gleiche Vorzeichen, und dann nähern sich die Annäherungen der Lösung. Für $f(x) = x^3 + x - 1$ im Bereich von $[0{,}5;\ 1]$, das die Lösung enthält, beträgt sie $f'(x) = 3x^2 + 1 > 0$, $f''(x) = 6x > 0$ und $f(1) = 1 > 0$, also beginnt sie bei $x_0 = 1$:
$$
x_1 = 1 - \frac{f(1)}{f'(1)} = 1 - \frac{1}{4} = 0{,}75 ,
\qquad
x_2 = 0{,}75 - \frac{f(0{,}75)}{f'(0{,}75)} = 0{,}75 - \frac{0{,}171875}{2{,}6875} \approx 0{,}6860 .
$$
Bei zwei Schritten ist der Fehler weniger als $0{,}004$, während bei der Zweiteiligkeit mehr Schritte für die gleiche Genauigkeit benötigt werden.

::grafico{f="x^3+x-1;4*x-3" punti="1,1,pieno;0.75,0,pieno;0.682,0,vuoto" segmenti="1,0,1,1" etichette="1.05,-0.35,x₀;0.7,-0.35,x₁" xmin=-1 xmax=2 ymin=-2 ymax=4 legenda="y = x^3 + x - 1;y = 4x - 3" titolo="Die Tangente an den Graphen von $x^3 + x - 1$ an der Stelle $x_0 = 1$ trifft die $x$-Achse bei $x_1 = 0{,}75$ näher an der Lösung $\alpha \approx 0{,}68$ (offener Punkt)"}

:::
