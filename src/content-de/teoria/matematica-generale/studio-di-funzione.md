---
titolo: "Kurvendiskussion und Optimierung"
sommario: "Extremstellen mithilfe der ersten und zweiten Ableitung, Krümmung und Wendepunkte, vollständige Kurvendiskussion und Optimierung von Gewinn, Durchschnittskosten und Erlös."
---

## Extremwerte

:::definizione{#massimi-minimi-assoluti titolo="Globales Maximum und Minimum"}
Es seien $f : A \to \mathbb{R}$ und $x_0 \in A$ gegeben. Die Zahl $f(x_0)$ ist das **globale Maximum** von $f$, wenn
$$
f(x) \leq f(x_0) \qquad \text{für alle } x \in A ,
$$
Und dann $x_0$ Ja **absoluter Maximalwert**; mit Ungleichung $f(x) \geq f(x_0)$ werden definiert als: **globales Minimum** und der absolute Minimalpunkt. Der Maximalwert ist, wenn vorhanden, nur einer, während die Punkte, an denen es genommen werden kann, mehr als einer sein können. Zum Beispiel hat $f(x) = x^2$ auf dem Bereich $[-1, 2]$ mindestens $0$, in $x = 0$ aufgenommen, und maximal $4$ angenommen in $x = 2$; die Funktion $\cos x$ auf $\mathbb{R}$ maximal $1$, in allen Punkten $x = 2k\pi$ mit $k$ Ganz.
:::

:::definizione{#massimi-minimi-relativi titolo="Lokales Maximum und Minimum"}
Für ein lokales Maximum wird der Wert bei $x_0$ nur mit den Werten an nahe gelegenen Punkten verglichen. Der Punkt $x_0 \in A$ ist ein **Punkt des lokalen Maximums** (auch relativer Maximalpunkt genannt) von $f$, wenn es $\delta > 0$ solcher Art gibt, dass
$$
f(x) \leq f(x_0) \qquad \text{für alle } x \in A \text{ mit } |x - x_0| < \delta ,
$$
und auf die gleiche Weise, mit $f(x) \geq f(x_0)$, definiert als **relatives Minimum**. Die Höchsten und Kleinsten werden zusammen **Extrem** genannt. Jeder absolute Maximum Punkt ist auch relativ, während umgekehrt ist falsch. Funktion $f(x) = x^3 - 3x$ hat in $x = -1$ ein relatives Maximum, $f(-1) = 2$, weil die Werte in der Nähe von $-1$ unter $2$ sind; aber das Maximum ist nicht absolut, weil zum Beispiel $f(3) = 18$.

::grafico{f="x^3-3*x" punti="-1,2,pieno;1,-2,pieno;3,18,pieno" segmenti="-1,0,-1,2;1,0,1,-2" xmin=-4 xmax=4 ymin=-6 ymax=21 titolo="Die Funktion $f(x) = x^3 - 3x$ hat ein lokales Maximum in $x = -1$ und ein lokales Minimum in $x = 1$. Beide sind keine globalen Extrema, da beispielsweise $f(3) = 18 > 2$ gilt"}

:::

:::richiamo{titolo="Satz von Fermat"}
$f$ auf einem Intervall $I$ definiert werden und ein lokales Maximum oder Minimum bei einem inneren Punkt $x_0$ von $I$ erreichen. Wenn $f$ bei $x_0$ differenzierbar ist, dann $f'(x_0) = 0$.
:::

:::osservazione{#punti-candidati titolo="Wo nach Extrema gesucht wird"}
Durch Fermat's Theorem, ein Innenpunkt, wo $f$ ist differenzierbar kann ein Extremum *nur*, wenn die Ableitung dort verschwindet. Die Kandidaten für Extrema einer Funktion, die auf einem Intervall definiert ist, sind daher

- die inneren **stationären Punkte**, wobei $f'(x_0) = 0$;
- die Innenpunkte, an denen $f$ nicht differenzierbar ist;
- die Endpunkte des Intervalls, das zur Definitionsmenge gehört.

Alle drei Fälle treten tatsächlich auf. Die Funktion $|x|$ hat ein Minimum bei $0$, wo sie nicht differenzierbar ist, und die Funktion $f(x) = x$ bei $[0, 1]$ ein Maximum bei $1$, wo die Ableitung $1$ und nicht $0$ entspricht. Die Punkte in der Liste sind nur Kandidaten, und die Tests, die folgen, dienen dazu, zu entscheiden, ob sie Extrema sind.
:::

## Kriterium der ersten Ableitung

:::richiamo{titolo="Mittelwertsatz von Lagrange"}
$f$ stetig auf $[a, b]$ und differenzierbar auf $(a, b)$. Dann gibt es $c \in (a, b)$ so viel, dass $f(b) - f(a) = f'(c)\,(b - a)$.
:::

::::teorema{#criterio-derivata-prima titolo="Kriterium der ersten Ableitung"}
Die $f$ werden in einem Intervall von $(a, b)$ mit $x_0$ stetig und mit $(a, b)$ differenzierbar sein, mit Ausnahme möglicherweise unter Punkt $x_0$.

- Wenn $f'(x) > 0$ auf $(a, x_0)$ und $f'(x) < 0$ auf $(x_0, b)$, dann $x_0$ ist ein Punkt von **lokale Maximum**.
- Wenn $f'(x) < 0$ auf $(a, x_0)$ und $f'(x) > 0$ auf $(x_0, b)$, dann $x_0$ ist ein Punkt von **lokalen Minimum**.
- Wenn $f'$ das gleiche Vorzeichen auf $(a, x_0)$ und auf $(x_0, b)$ hat, dann ist $x_0$ *nicht* ein Extremum.

Mit anderen Worten, eine Funktion, die nach links um $x_0$ wächst und nach rechts abnimmt, hat in $x_0$ ein Maximum. Das Kriterium wird mit der Vorzeichentabelle $f'$ verwendet. Bei $f(x) = x^3 - 3x$ ist es $f'(x) = 3(x + 1)(x - 1)$, das ist positiv für $x < -1$, negativ für $-1 < x < 1$ und positiv für $x > 1$; so ist $x = -1$ ein relatives Maximum und $x = 1$ ein relatives Minimum. Das Kriterium gilt auch für Punkte, an denen $f$ nicht differenziert werden kann, sofern es weitergeht.

:::dimostrazione
Die Idee ist, $f(x_0)$ mit $f(x)$ durch den Mittelwert Theorem zu vergleichen. Betrachten wir den ersten Fall. Sowohl $x \in (a, x_0)$. Die Funktion ist stetig auf $[x, x_0]$ und differenzierbar auf $(x, x_0)$, so dass durch den Mittelwert Theorem gibt es $c \in (x, x_0)$ mit
$$
f(x_0) - f(x) = f'(c)\,(x_0 - x) > 0 ,
$$
weil $f'(c) > 0$ und $x_0 - x > 0$. Jetzt sei es $x \in (x_0, b)$. In der gleichen Weise gibt es $c \in (x_0, x)$ mit $f(x) - f(x_0) = f'(c)\,(x - x_0) < 0$, weil $f'(c) < 0$. In beiden Fällen $f(x) < f(x_0)$, also $x_0$ ist ein Punkt des lokalen Maximums. Der zweite Fall ist analog. Im dritten Fall, wenn zum Beispiel $f' > 0$ auf beiden Seiten, die gleichen Berechnungen geben $f(x) < f(x_0)$ auf der linken und $f(x) > f(x_0)$ auf der rechten Seite, daher $x_0$ ist weder ein Maximum noch ein Minimum Punkt.
:::
::::

:::attenzione
Ein Steady Point ist vielleicht kein Extrem. Die Funktion $f(x) = x^3$ hat $f'(0) = 0$, aber $f'(x) = 3x^2$ ist sowohl links als auch rechts von $0$ positiv; beim ersten Ableitungskriterium $x = 0$ ist *nicht* ein Extremum, und $f$ steigt sogar auf alle $\mathbb{R}$.
:::

## Konkavität und Wendepunkte

:::definizione{#convessita titolo="Konvexe und konkave Funktionen"}
Das Diagramm von $x^2$ steht über jeder seiner Tangente, das von $-x^2$ unten; diese Eigenschaft unterscheidet die beiden Formen des Diagramms. Sowohl $f$ aus dem Bereich $I$ differenziert werden kann. Die Funktion ist **konvex** von $I$ (mit Konkavität nach oben), wenn für jeden $x_0 \in I$
$$
f(x) \geq f(x_0) + f'(x_0)\,(x - x_0) \qquad \text{für alle } x \in I ,
$$
Das heißt, wenn der Graph an jedem seiner Punkte über der Tangente liegt, ist er **konkav** auf $I$ (es ist konkav unten), wenn die Ungleichung $\leq$ hält. Bei $f(x) = x^2$ ist der Unterschied zwischen der Funktion und der Tangente bei $x_0$
$$
x^2 - \big( x_0^2 + 2x_0\,(x - x_0) \big) = x^2 - 2x_0 x + x_0^2 = (x - x_0)^2 \geq 0 ,
$$
$x^2$ ist also konvex auf $\mathbb{R}$. Für nicht differenzierbare Funktionen wird die Konvexität mit Akkorden definiert, wie im Kapitel über Differentialrechnung in Mathematischer Analyse 1 beschrieben.

::grafico{f="x^2;2*x-1" punti="1,1,pieno" xmin=-3 xmax=3 ymin=-4 ymax=8 legenda="y = x^2;y = 2x - 1" titolo="Die Funktion $x^2$ ist konvex, da ihr Graph über jeder Tangente liegt, etwa der Tangente $y = 2x - 1$ im Punkt $(1, 1)$"}

:::

::::teorema{#convessita-derivata-seconda titolo="Vorzeichen der zweiten Ableitung und Konkavität"}
$f$ ist bei einem Intervall von $I$ zweimal differenzierbar.

- Wenn $f''(x) > 0$ für alle $x \in I$ ist, dann $f$ ist **convex** auf $I$.
- Wenn $f''(x) < 0$ für alle $x \in I$ ist, dann $f$ ist **konkav** auf $I$.

Die zweite Ableitung ist die Ableitung der Steigung; wenn es positiv ist, wächst die Steigung, und die Grafik nach oben faltet. Mit diesem Kriterium wird Konkavität als Monotonie mit der Vorzeichentabelle von $f''$ untersucht. Zum Beispiel ist $e^{x}$ auf $\mathbb{R}$, konvex, weil $\left( e^{x} \right)'' = e^{x} > 0$, und $\ln x$ konkav auf $(0, +\infty)$, weil $\left( \ln x \right)'' = -\dfrac{1}{x^2} < 0$.

:::dimostrazione
Es zeigt sich der erste Fall; die Idee ist, Lagranges Theorem auf die Differenz zwischen Funktion und Tangente anzuwenden. Er setzt sich $x_0 \in I$ und setzt sich
$$
g(x) = f(x) - f(x_0) - f'(x_0)\,(x - x_0),
\qquad
g'(x) = f'(x) - f'(x_0) .
$$
Da $f'' > 0$ von $I$ für das Kriterium des Ableitungszeichens und der Monotonie die Funktion $f'$ auf $I$ gestiegen ist. Sowohl $x \in I$ mit $x \neq x_0$. Für das Mittelwertsatz von Lagrange, das auf $g$ zwischen $x_0$ und $x$, mit $g(x_0) = 0$ angewendet wird, gibt es $c$ zwischen $x_0$ und $x$, so dass
$$
g(x) = g'(c)\,(x - x_0) = \big( f'(c) - f'(x_0) \big)\,(x - x_0) .
$$
Wenn $x > x_0$ auch $c > x_0$, dann $f'(c) > f'(x_0)$ und die beiden Faktoren positiv sind, wenn $x < x_0$ $c < x_0$ ist, dann $f'(c) < f'(x_0)$ und die beiden Faktoren negativ sind. In beiden Fällen $g(x) > 0$, d.h. das Diagramm steht über der Tangente in $x_0$, und $f$ ist konvex.
:::
::::

:::definizione{#punto-di-flesso titolo="Wendepunkt"}
Sowohl $f$ aus der Reihe in einem offenen Bereich, der $x_0$ enthält. Der Punkt $x_0$ ist ein **Wendepunkt**, wenn es $\delta > 0$ gibt, der $f$ in $(x_0 - \delta, x_0]$ konvex und $[x_0, x_0 + \delta)$ konkav ist oder umgekehrt. Im Wendepunkt ändert sich die Konkavität und durchquert die Tangente gerade. Wenn außerdem $f'(x_0) = 0$, die Tangente horizontal ist und der Wendepunkt **horizontal**, wie der von $x^3$ in $0$, sonst wird es **obliquo** genannt.
:::

:::teorema{#condizioni-flesso titolo="Zweite Ableitung und Wendepunkte"}
$f$ sollte zweimal unterschiedslos sein, wenn es sich um ein offenes Intervall mit $x_0$ handelt.

- *Notwendige Bedingung*: wenn $x_0$ ein Wendepunkt ist, dann $f''(x_0) = 0$.
- *Ausreichend* Bedingung: Wenn $f''$ das Vorzeichen bei $x_0$ ändert, also ein Vorzeichen links und das entgegengesetzte Vorzeichen rechts hat, dann ist $x_0$ ein Wendepunkt.

Die zweite Bedingung folgt dem Kriterium des Vorzeichens der zweiten Ableitung und der Konkavität. Für die erste wird verwendet, dass eine abgeleitete Funktion über einen Bereich konvex ist, wenn und nur, wenn ihre Ableitung wächst. In der Flesse $f'$ ist es folglich auf der einen Seite und monoton fallend auf der anderen Seite, so $f'$ hat in $x_0$ ein Extrem und für das Theorem von Fermat $f''(x_0) = 0$. Die Wendepunkte werden dann zwischen den Nullstellen von $f''$ durch die Kontrolle der Vorzeichenwechsel gesucht. Bei $f(x) = x^3 - 3x^2 + 4$ ist es $f''(x) = 6(x - 1)$, das ist negativ für $x < 1$ und positiv für $x > 1$; daher ist $x = 1$ ein Wendepunkt, mit $f(1) = 2$ und $f'(1) = -3$, und der Tangens von Wendepunkt $y = -3x + 5$.

::grafico{f="x^3-3*x^2+4;-3*x+5" punti="1,2,pieno" xmin=-2 xmax=4 ymin=-4 ymax=8 legenda="y = x^3 - 3x^2 + 4;y = -3x + 5" titolo="Im Wendepunkt $(1, 2)$ von $f(x) = x^3 - 3x^2 + 4$ wechselt der Graph von konkav zu konvex und schneidet die Tangente $y = -3x + 5$"}

:::

:::attenzione
Das Verschwinden der zweiten Ableitung reicht für einen Wendepunkt nicht aus. Die Funktion $f(x) = x^4$ hat $f''(0) = 0$, aber $f''(x) = 12x^2 \geq 0$ ändert kein Vorzeichen, und $x^4$ ist auf allen $\mathbb{R}$ konvex; bei $x = 0$ hat sie ein Minimum, *nicht* einen Wendepunkt.
:::

## Kriterium der zweiten Ableitung

::::teorema{#criterio-derivata-seconda titolo="Kriterium der zweiten Ableitung"}
$f$ werden in einem offenen Intervall mit $x_0$, mit $f'(x_0) = 0$ differenzierbar sein und bei $x_0$ zweimal differenzierbar sein.

- Wenn $f''(x_0) > 0$, dann $x_0$ ist ein Punkt von **lokalen Minimum**.
- Wenn $f''(x_0) < 0$, dann $x_0$ ist ein Punkt von **lokale Maximum**.
- Wenn $f''(x_0) = 0$, ist der Test nicht schlüssig.

Das Kriterium stuft einen Steady Point mit einer einzigen Berechnung ohne Vorzeichentabelle von $f'$ ein. Bei $f(x) = x^3 - 3x$ ist es $f''(x) = 6x$; da $f''(-1) = -6 < 0$, ist Punkt $x = -1$ relativ, und da $f''(1) = 6 > 0$ relativ klein ist, ist Punkt $x = 1$ relativ. Das Ergebnis entspricht dem des ersten Ableitungskriteriums. Das Kriterium ist der schnellste Weg, um den Zustand der zweiten Ordnung in Optimierungsproblemen zu überprüfen.

:::dimostrazione
Die Idee ist, das Vorzeichen von $f'$ bei $x_0$ vom Vorzeichen von $f''(x_0)$ abzuleiten. Betrachten wir den Fall $f''(x_0) > 0$. Da $f'(x_0) = 0$ gibt die Definition der Ableitung für $f'$
$$
f''(x_0) = \lim_{x \to x_0} \frac{f'(x) - f'(x_0)}{x - x_0} = \lim_{x \to x_0} \frac{f'(x)}{x - x_0} > 0 .
$$
Durch das Vorzeichen-Erhaltungstheorem ist der Quotient $\dfrac{f'(x)}{x - x_0}$ für $x$ bei $x_0$ positiv, mit $x \neq x_0$. Der Nenner ist negativ für $x < x_0$ und positiv für $x > x_0$, also $f'(x) < 0$ links von $x_0$ und $f'(x) > 0$ rechts. Beim ersten Ableitungskriterium ist $x_0$ ein Punkt des lokalen Minimums. Der Fall $f''(x_0) < 0$ ist analog.
:::
::::

:::attenzione
Wenn $f'(x_0) = f''(x_0) = 0$ der Punkt maximal, minimal oder floss sein kann. Die Funktionen $x^4$, $-x^4$ und $x^3$ haben alle erste abgeleitet und zweite Null in $0$ abgeleitet; die erste hat in $0$ ein Minimum, die zweite ein Maximum, die dritte ein horizontales Wendepunkt. In diesen Fällen kehren Sie zum Kriterium der ersten Ableitung zurück, indem Sie das Vorzeichen von $f'$ in der Nähe von $x_0$ studieren.
:::

## Ablauf einer Kurvendiskussion

:::definizione{#funzioni-pari-dispari titolo="Gerade und ungerade Funktionen"}
$A$ sei ein Satz symmetrisch in Bezug auf $0$, das heißt, $-x \in A$ für jeden $x \in A$, und $f : A \to \mathbb{R}$. Die Funktion ist

- **sogar** wenn $f(-x) = f(x)$ für alle $x \in A$ und sein Diagramm symmetrisch in Bezug auf die $y$-Achse ist;
- **Ungleich** wenn $f(-x) = -f(x)$ für jeden $x \in A$ und seine Grafik symmetrisch zum Ursprung ist.

Symmetrie halbiert die Arbeit, weil es genügt, die Funktion für $x \geq 0$ zu studieren und dann Symmetrie zu verwenden, um den Rest des Graphen zu erhalten. $x^2$ und $\dfrac{1}{x^2 + 1}$ sind zum Beispiel gleich, $x^3$ und $\dfrac{x}{x^2 + 1}$ sind ungerade, $x^2 + x$ dagegen weder gleich noch ungerade, weil $f(-1) = 0$ und $f(1) = 2$.
:::

:::osservazione{#schema-studio-di-funzione titolo="Ablauf einer Kurvendiskussion"}
Die folgenden Schritte sammeln die Informationen, die benötigt werden, um den Graphen einer Funktion zu zeichnen.

1. **Definitionsmenge**, mit den Bedingungen der maximalen Definitionsmenge, die im Thema über die reellen Funktionen gesehen werden.
2. **Simmetrie**: Es wird geprüft, ob $f$ gleich oder ungerade ist.
3. **Intersektionen mit Achsen und Vorzeichen**: $f(x) = 0$ und $f(x) > 0$ werden aufgelöst und $f(0)$ wird berechnet, wenn $0$ zur Definitionsmenge gehört.
4. **Limite und Asymptoti**: Die Grenzwerte an den Extremen der Definitionsmenge und an den ausgegrenzten Stellen werden berechnet, und die vertikalen, horizontalen und schrägen Asymptote werden gesucht, wie im Thema Grenzwerte und Stetigkeit.
5. **Erste Abweichung**: Das Vorzeichen von $f'$ ergibt die Wachstums- und Wachstumsintervalle sowie die relativen Maxima und Minima, deren Werte berechnet werden.
6. **Zweitleer**: Aus dem Vorzeichen von $f''$ werden die Winkel- und Konkavitätsintervalle und die Wendepunkte abgeleitet.
7. **Grafik**: Es werden Asymptate, markante Punkte und Vorzeichentabellen dargestellt und die Kurve wird entsprechend allen Informationen gezeichnet.

Wenn der Graph mit einem vorherigen Schritt in Konflikt steht, wie zum Beispiel ein Minimum, in dem das Vorzeichendiagramm für $f'$ ein Maximum anzeigt, gibt es einen Fehler in den Berechnungen.
:::

:::esempio{titolo="Kurvendiskussion einer rationalen Funktion"}
Wir studieren $f(x) = \dfrac{x}{x^2 + 1}$.

1. Der Nenner ist immer positiv, also ist die Definitionsmenge $\mathbb{R}$.
2. Wir haben $f(-x) = \dfrac{-x}{x^2 + 1} = -f(x)$, daher ist $f$ seltsam.
3. Das Vorzeichen von $f$ ist das des Zählers, also $f(x) > 0$ für $x > 0$, $f(x) < 0$ für $x < 0$, und der Graph durchläuft den Ursprung.
4. Der Nenner hat einen höheren Grad als der Zähler, also $f(x) \to 0$ als $x \to \pm\infty$, und die Gerade $y = 0$ ist ein horizontales Asymptote. Es gibt keine vertikalen Asymptoten, da die Definitionsmenge ist alle $\mathbb{R}$.
5. Durch die quotient Regel
$$
f'(x) = \frac{(x^2 + 1) - x \cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2} ,
$$
das ist positiv für $-1 < x < 1$ und negativ für $|x| > 1$. $f$ sinkt also auf $(-\infty, -1]$, steigt auf $[-1, 1]$ und sinkt auf $[1, +\infty)$; der Punkt $x = 1$ ist ein maximaler Punkt mit $f(1) = \dfrac{1}{2}$, der Punkt $x = -1$ ist ein minimaler Punkt mit $f(-1) = -\dfrac{1}{2}$. Für $x \geq 0$ steigt die Funktion bis zu $1$ und sinkt dann, also $f(x) \leq f(1)$, während für $x < 0$ sie negativ ist; daher ist das Maximum absolut und, da $f$ seltsam ist, so ist das Minimum.
6. Noch immer kommen Sie
$$
f''(x) = \frac{2x\,(x^2 - 3)}{(x^2 + 1)^3} ,
$$
die bei $0$ und bei $\pm\sqrt{3}$ verschwindet und an jedem dieser Punkte Änderungen ankündigt. Die Funktion ist konkav auf $(-\infty, -\sqrt{3}]$ und auf $[0, \sqrt{3}]$, konvex auf $[-\sqrt{3}, 0]$ und auf $[\sqrt{3}, +\infty)$ und hat drei Wendepunkte, an den Punkten mit x-Koordinaten $-\sqrt{3}$, $0$ und $\sqrt{3}$, mit $f(\pm\sqrt{3}) = \pm\dfrac{\sqrt{3}}{4}$.

::grafico{f="x/(x^2+1)" punti="1,0.5,pieno;-1,-0.5,pieno;0,0,vuoto;1.732,0.433,vuoto;-1.732,-0.433,vuoto" asintoti="y=0" xmin=-6 xmax=6 ymin=-1 ymax=1 titolo="Graph von $f(x) = \dfrac{x}{x^2 + 1}$ mit Maximum in $\left( 1, \dfrac{1}{2} \right)$, Minimum in $\left( -1, -\dfrac{1}{2} \right)$ und Wendepunkten (offene Kreise) in $0$ und $\pm\sqrt{3}$"}

:::

## Globale Maxima und Minima

:::richiamo{titolo="Extremwertsatz von Weierstraß"}
$f$ auf dem geschlossenen und beschränkten Intervall $[a, b]$ stetig sein. Dann hat $f$ ein Maximum und ein Minimum auf $[a, b]$.
:::

::::teorema{#estremi-intervallo-chiuso titolo="Globales Maximum und Minimum auf einem abgeschlossenen Intervall"}
Lassen $f$ stetig auf $[a, b]$ und differenzierbar auf $(a, b)$, außer möglicherweise an endlich vielen Punkten. Dann erreicht $f$ sein absolutes Maximum und Minimum auf $[a, b]$ an Punkten, die zu dem folgenden Satz gehören

- die Endpunkte $a$ und $b$;
- die stationären Punkte von $f$ in $(a, b)$;
- die Punkte $(a, b)$, bei denen $f$ nicht differenzierbar ist.

Um sie zu finden, wird in jedem dieser Punkte $f$ berechnet und die Werte verglichen; je größer der Höchste und desto kleiner ist der Mindeste. Es ist nicht notwendig, stationäre Punkte zu klassifizieren. Für $f(x) = x^3 - 3x$ nach $[-2, 3]$ Die stationären Punkte sind $\pm 1$, und
$$
f(-2) = -2, \qquad f(-1) = 2, \qquad f(1) = -2, \qquad f(3) = 18 ;
$$
Das absolute Maximum ist $18$, erreicht bei $x = 3$ und das absolute Minimum ist $-2$, erreicht sowohl bei $x = -2$ als auch bei $x = 1$.

::grafico{f="x^3-3*x" punti="-2,-2,pieno;-1,2,pieno;1,-2,pieno;3,18,pieno" segmenti="-2,0,-2,-2;3,0,3,18" xmin=-4 xmax=4 ymin=-6 ymax=21 titolo="Auf $[-2, 3]$ hat die Funktion $x^3 - 3x$ das Maximum $18$ am rechten Rand und das Minimum $-2$ am linken Rand sowie an der stationären Stelle $x = 1$"}

:::dimostrazione
Weierstraß Theorem gilt, weil $f$ auf dem geschlossenen und beschränkten Bereich $[a, b]$ weitergeht, so dass es einen absoluten Punkt $x_1$ gibt. Wenn $x_1$ innen ist und $f$ in $x_1$ differenziert werden kann, dann ist $x_1$ auch relativ minimal und für Fermat $f'(x_1) = 0$ Theorem. Ansonsten ist $x_1$ ein Extrem des Bereichs oder ein interner Punkt der Unentschiedenheit. In jedem Fall gehört $x_1$ zu dem angegebenen Satz. Für das Beste ist die Argumentation das Gleiche.
:::
::::

:::teorema{#unico-punto-stazionario titolo="Funktionen mit nur einem stationären Punkt"}
Sowohl $f$ aus einem Bereich von $I$, auch geöffnet oder unbeschränkt, und $x_0$ ein innerer Punkt zu $I$, als auch $f'(x) < 0$ für $x < x_0$ und $f'(x) > 0$ für $x > x_0$, mit $x \in I$. Dann gilt $x_0$ ist der Punkt, an dem **globales Minimum** von $f$ nach $I$; mit den ausgetauschten Vorzeichen ist der absolute Maximum.

Der Beweis folgt dem ersten Ableitungskriterium, wobei der Mittelwertsatz zwischen $x_0$ und einem beliebigen Punkt von $I$ verwendet wird. Wenn $f'$ stetig ist und verschwindet nur bei $x_0$, durch Bozens Satz ist sein Vorzeichen konstant nach links und rechts von $x_0$, so genügt es, es an einem Punkt auf jeder Seite zu berechnen. Das Ergebnis ist erforderlich, wenn das Intervall nicht geschlossen ist und der Extremwertsatz nicht angewendet werden kann. Für $f(x) = x + \dfrac{4}{x}$ auf $(0, +\infty)$ haben wir
$$
f'(x) = 1 - \frac{4}{x^2} = \frac{(x - 2)(x + 2)}{x^2} ,
$$
negativ für $0 < x < 2$ und positiv für $x > 2$; das absolute Minimum ist $f(2) = 4$. Die Funktion dagegen hat kein Maximum, da sie auf $+\infty$ an den Endpunkten des Intervalls neigt.
:::

## Optimierungsaufgaben

:::osservazione{#metodo-ottimizzazione titolo="Formulierung einer Optimierungsaufgabe"}
Ein Optimierungsproblem fragt nach dem Wert einer Menge, die eine andere maximiert oder minimiert. Das Verfahren hat die folgenden Schritte.

1. Die Variable $x$ wird gewählt und ihre Bedeutung und ihre Einheiten werden angegeben.
2. Die zu optimierende Menge wird allein in Funktion von $x$ ausgedrückt, indem die Einschränkungen zur Beseitigung der anderen Variablen verwendet werden.
3. Das für $x$ mögliche Intervall ergibt sich aus dem Kontext, wie positive Längen, nicht negative Mengen und Kapazitätsgrenzen.
4. Das absolute Maximum oder Minimum wird mit der Methode des geschlossenen Intervalls oder dem Theorem auf Funktionen mit einem einzigen stationären Punkt gefunden.
5. Die Lösung enthält die Werte aller gewünschten Mengen.

Ein Steady-point, der nicht zum zulässigen Bereich gehört, ist keine Lösung des Problems, daher wird der Bereich vor der Suche nach Extremen bestimmt.
:::

:::esempio{titolo="Schachtel mit maximalem Volumen"}
Aus einem quadratischen Blatt mit Seitenlänge $12\,\mathrm{cm}$ schneiden Sie an den vier Ecken gleich große Quadrate der Seitenlänge $x$ und falten dann die Kanten zu einem offenen Kasten zusammen. Die quadratische Basis hat eine Seitenlänge von $12 - 2x$, und die Höhe ist $x$, so dass das Volumen ist
$$
V(x) = x\,(12 - 2x)^2, \qquad 0 \leq x \leq 6 ,
$$
die Endpunkte entarteten Kästen mit Nullvolumen entsprechen. Die Ableitung ist
$$
\begin{aligned}
V'(x)
&= (12 - 2x)^2 - 4x\,(12 - 2x) \\[6pt]
&= (12 - 2x)(12 - 6x) ,
\end{aligned}
$$
die auf $(0, 6)$ nur bei $x = 2$ verschwindet. Mit der Methode des geschlossenen Bereichs werden $V(0) = 0$, $V(6) = 0$ und $V(2) = 2 \cdot 8^2 = 128$ verglichen. Das maximale Volumen ist daher $128\,\mathrm{cm^3}$, erhalten durch Schneiden Quadrate der Seitenlänge $2\,\mathrm{cm}$.

::grafico{f="x*(12-2*x)^2+0*sqrt(x*(6-x))" punti="2,128,pieno" segmenti="2,0,2,128" xmin=-1 xmax=7 ymin=-20 ymax=180 nomi="x,V" titolo="Das Volumen $V(x) = x\,(12 - 2x)^2$ der Schachtel für $0 \leq x \leq 6$ erreicht bei $x = 2$ sein Maximum mit dem Wert $128$"}

:::

:::esempio{titolo="Umzäunung mit minimalem Umfang"}
Unter allen Rechtecken der Fläche $400\,\mathrm{m^2}$, finden Sie das mit dem kleinsten Umfang. Wenn $x$ die Grundlänge ist, ist die Höhe $\dfrac{400}{x}$ und der Kreis ist
$$
P(x) = 2x + \frac{800}{x}, \qquad x > 0,
\qquad
P'(x) = 2 - \frac{800}{x^2} = \frac{2\,(x - 20)(x + 20)}{x^2} .
$$
Das Intervall $(0, +\infty)$ ist offen, so dass der Extremwertsatz nicht gilt. Die Ableitung ist negativ für $0 < x < 20$ und positiv für $x > 20$, daher ist das absolute Minimum für das Theorem auf Funktionen mit nur einem Steady-Point $x = 20$. Das erforderliche Rechteck ist das **Quadrat** der Seite $20\,\mathrm{m}$, mit Umfang $80\,\mathrm{m}$.
:::

## Ökonomische Anwendungen

::::teorema{#profitto-massimo titolo="Bedingungen für ein Gewinnmaximum"}
$R(q)$ und $C(q)$ seien die doppelt differenzierbaren Einnahmen- und Kostenfunktionen, und $\pi(q) = R(q) - C(q)$ seien der Gewinn. $q_0 > 0$ sei ein Innenpunkt des möglichen Mengenintervalls.

- **Zustand erster Ordnung**: wenn $q_0$ ein Punkt des maximalen Gewinns ist, dann $\pi'(q_0) = 0$, das heißt,
$$
R'(q_0) = C'(q_0) .
$$
- **Bedingung der zweiten Ordnung**: wenn $R'(q_0) = C'(q_0)$ und $R''(q_0) < C''(q_0)$, dann $q_0$ ein relatives Maximum des Profits ist.

In der guten Menge ist der Grenzwertrwerbssumme gleich den Grenzkosten. Wenn es $R'(q) > C'(q)$, eine zusätzliche Einheit würde mehr Ertrag als Kosten bringen und würde es zu produzieren, wenn es $R'(q) < C'(q)$, würde es weniger produzieren. In perfekter Konkurrenz ist der Preis $p$ konstant, $R(q) = p\,q$ und $R'(q) = p$, so dass die Bedingung der ersten Bestellung wird $p = C'(q_0)$ und die der zweiten Ordnung $C''(q_0) > 0$, d.h. die Grenzkosten müssen steigen.

:::dimostrazione
Die erste Bedingung ist Fermat's Satz auf $\pi$, mit $\pi'(q) = R'(q) - C'(q)$ angewendet. Für den zweiten, $\pi'(q_0) = 0$ und $\pi''(q_0) = R''(q_0) - C''(q_0) < 0$ ist der zweite Ableitungskriterium $q_0$ ein Punkt von maximal $\pi$.
:::
::::

:::esempio{titolo="Gewinn bei vollkommenem Wettbewerb"}
Ein Unternehmen verkauft $p = 39$ Euro zum Preis und kostet $C(q) = q^3 - 12q^2 + 60q + 50$, mit $q \geq 0$. Die erste Bestellung Zustand $p = C'(q)$ ist
$$
39 = 3q^2 - 24q + 60
\iff
3q^2 - 24q + 21 = 0
\iff
q^2 - 8q + 7 = 0 ,
$$
mit Lösungen $q = 1$ und $q = 7$. Für die Bedingung der zweiten Ordnung berechnet man $C''(q) = 6q - 24$. Wir haben $C''(1) = -18 < 0$, also $q = 1$ ist ein *Minimum* Punkt des Profits, während $C''(7) = 18 > 0$, also $q = 7$ ein Punkt des lokalen Maximums ist. Der Gewinn ist
$$
\pi(q) = 39q - C(q) = -q^3 + 12q^2 - 21q - 50 ,
$$
und ist $\pi(7) = 48$ EUR und $\pi(0) = -50$ EUR wert. Das Vorzeichen von $\pi'(q) = -3(q - 1)(q - 7)$ zeigt, dass $\pi$ auf $[0, 1]$ abfällt, auf $[1, 7]$ steigt und auf $[7, +\infty)$ abnimmt, so dass die maximale auf $[0, +\infty)$ die größte zwischen $\pi(0)$ und $\pi(7)$ ist. Der maximale Gewinn ist daher $48$ Euro, mit $7$ Einheiten.

::grafico{f="-x^3+12*x^2-21*x-50+0*sqrt(x*(10-x))" punti="1,-60,pieno;7,48,pieno;0,-50,pieno" segmenti="7,0,7,48;1,0,1,-60" xmin=-2 xmax=12 ymin=-100 ymax=100 nomi="q,π" titolo="Der Gewinn $\pi(q) = -q^3 + 12q^2 - 21q - 50$ hat ein Minimum in $q = 1$ und ein Maximum in $q = 7$. An beiden Stellen entspricht der Preis den Grenzkosten"}

:::

:::teorema{#costo-medio-minimo titolo="Minimale Durchschnittskosten"}
$C$ werden differenzierbar und $\bar{C}(q) = \dfrac{C(q)}{q}$ werden durchschnittliche Kosten für $q > 0$. Wenn die durchschnittlichen Kosten bei $q_0$ mindestens erreicht werden, dann
$$
C'(q_0) = \bar{C}(q_0) ,
$$
Das heißt, an der Stelle der durchschnittlichen Mindestkosten sind Grenzkosten gleich durchschnittlichen Kosten. Das Ergebnis ergibt sich aus Fermat's Theorem und aus der Formel $\bar{C}'(q) = \dfrac{1}{q} \left( C'(q) - \bar{C}(q) \right)$, die im Thema Ableitungen, Randfunktionen und Elastizität abgeleitet wird. Für $C(q) = q^2 + 4q + 100$ gilt
$$
\bar{C}(q) = q + 4 + \frac{100}{q},
\qquad
\bar{C}'(q) = 1 - \frac{100}{q^2} ,
$$
negativ für $0 < q < 10$ und positiv für $q > 10$. Durch den Satz auf Funktionen mit einem einzigen stationären Punkt die Mindestkosten betragen $\bar{C}(10) = 24$ Euro, und tatsächlich $C'(10) = 2 \cdot 10 + 4 = 24$.

::grafico{f="x+4+100/x+0*sqrt(x);2*x+4+0*sqrt(x)" punti="10,24,pieno" segmenti="10,0,10,24" xmin=-4 xmax=36 ymin=-10 ymax=90 nomi="q,€" legenda="\bar{C}(q) = q + 4 + \dfrac{100}{q};C'(q) = 2q + 4" titolo="Die Grenzkostenkurve $C'(q) = 2q + 4$ schneidet die Durchschnittskostenkurve in deren Tiefpunkt $q = 10$. Dort betragen beide Kostenwerte $24$ Euro"}

:::

:::osservazione{#ricavo-massimo titolo="Maximaler Erlös"}
Die Einnahme $R(q) = p(q)\,q$ ist am höchsten, wo die marginale Einnahme storniert, $R'(q) = 0$, mit der Überprüfung des Vorzeichens oder der zweiten Ableitung. Wenn die Einnahmen nach dem Preis geschrieben werden, wird für das Theorem über Elastizität und die Erträge $R'(p) = q(p)\,\big( 1 + \varepsilon(p) \big)$Der Preis, der den Ertrag maximiert, ist also derjenige, bei dem die Nachfrage eine gleichmäßige Elastizität hat. Für die umgekehrte Nachfrage $p(q) = 60\,e^{-\frac{q}{20}}$ sind die Erträge und ihre Ableitung
$$
R(q) = 60\,q\,e^{-\frac{q}{20}},
\qquad
R'(q) = 60\,e^{-\frac{q}{20}} \left( 1 - \frac{q}{20} \right) .
$$
Die Ableitung ist positiv für $0 \leq q < 20$ und negativ für $q > 20$, so dass maximale Einnahmen mit $q = 20$ Einheiten erzielt werden, zum Preis $p(20) = \dfrac{60}{e} \approx 22{,}07$ Euro, und entspricht $R(20) = \dfrac{1200}{e} \approx 441{,}46$ Euro.

::grafico{f="60*x*exp(-x/20)+0*sqrt(x)" punti="20,441.46,pieno" segmenti="20,0,20,441.46" xmin=-10 xmax=90 ymin=-50 ymax=450 nomi="q,R" titolo="Der Erlös $R(q) = 60\,q\,e^{-\frac{q}{20}}$ steigt bis $q = 20$ und sinkt danach. Der Höchstwert beträgt $\dfrac{1200}{e} \approx 441{,}46$ Euro"}

:::
