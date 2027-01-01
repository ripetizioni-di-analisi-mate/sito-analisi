---
titolo: "Differentialrechnung und Taylorentwicklung"
sommario: "Die Ableitung als Grenzwert des Differenzenquotienten, Ableitungsregeln, die Sätze von Fermat, Rolle und Lagrange und ihre Folgerungen, die Regel von de l’Hôpital und die Taylorformel."
---

## Die Ableitung

:::definizione{#derivata titolo="Ableitung und Differenzenquotient"}
$f : A \to \mathbb{R}$ und $x_0$ ein innerer Punkt $A$. Der **Differenzquotient** von $f$ bei $x_0$ im Verhältnis zum Erhöher $h \neq 0$ ist
$$
\frac{f(x_0 + h) - f(x_0)}{h} ,
$$
die Steigung der Linie durch die Punkte $(x_0, f(x_0))$ und $(x_0 + h, f(x_0 + h))$ des Diagramms. $f$ ist **differential**bei $x_0$, wenn die folgende Grenzwert existiert und*finite* ist:
$$
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h}
= \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0} ;
$$
Die beiden Schriftsätze entsprechen der Substitution $x = x_0 + h$. Wenn $f$ ist an jedem Punkt eines Satzes differenziert werden, die Funktion $x \mapsto f'(x)$ ist die **abgeleitete Funktion**. Die Ableitung misst die Geschwindigkeit, mit der $f$ sich in der Nähe von $x_0$ bewegt; mit seinem Vorzeichen wird eine Monotonie, eine maximale und eine minimale untersucht, wie die Theoretiker dieses Kapitels zeigen.

::grafico{f="x^2;3*x-2" xmin=-1 xmax=3 ymin=-1.5 ymax=6 punti="1,1,pieno;2,4,pieno" segmenti="1,1,2,1;2,1,2,4" etichette="1.4,0.55,h;2.08,2.4,f(x₀ + h) − f(x₀)" titolo="Für $f(x) = x^2$, $x_0 = 1$ und $h = 1$ beträgt der Differenzenquotient $\dfrac{4 - 1}{1} = 3$. Das ist die Steigung der gestrichelten Sekante $y = 3x - 2$"}

:::

:::esempio{titolo="Ableitung von x² anhand der Definition"}
$$
\lim_{h \to 0} \frac{(x + h)^2 - x^2}{h}
= \lim_{h \to 0} \frac{2xh + h^2}{h}
= \lim_{h \to 0} (2x + h)
= 2x
$$
Der Grenzwert ist für jedes $x \in \mathbb{R}$, also $f(x) = x^2$ ist **differenziert werden kann** nach $\mathbb{R}$ und $f'(x) = 2x$.
:::

:::definizione{#derivate-laterali titolo="Einseitige Ableitungen"}
Die **Rechtsabfolge** und **links abgeleitet** von $f$ in $x_0$ Die Werte für die einzelnen Parameter sind die einseitigen Grenzwerte des inkrementalen Verhältnisses:
$$
f'_{+}(x_0) = \lim_{h \to 0^{+}} \frac{f(x_0 + h) - f(x_0)}{h} , \qquad
f'_{-}(x_0) = \lim_{h \to 0^{-}} \frac{f(x_0 + h) - f(x_0)}{h} .
$$
$f$ ist differenzierbar in $x_0$ *genau dann, wenn* die beiden einseitigen Ableitungen bestehen endlich und **passen**. Sie werden an den Anschlusspunkten der abschnittsspezifischen Funktionen und an den Stellen verwendet, an denen ein Betrag den Ausdruck ändert.
:::

:::definizione{#retta-tangente titolo="Tangente an den Graphen"}
Wenn $f$ ist differenzierbar in $x_0$, **Tangente** graphische Darstellung von $f$ unter Punkt $(x_0, f(x_0))$ ist
$$
y = f(x_0) + f'(x_0)\,(x - x_0) .
$$
Für $h \to 0$ nähert sich der Punkt $(x_0 + h, f(x_0 + h))$ $(x_0, f(x_0))$ und die sektivierende Gerade für die beiden Punkte neigen zur Tangente; da die Steigung der Sekte das zusätzliche Verhältnis ist, beträgt die Steigung der Tangente $f'(x_0)$. Das ist der **geometrische Bedeutung** der Ableitung.

::cursore{tipo="secante" titolo="Für $f(x) = x^2$ hat die rote Sekante durch $(1, 1)$ und $(1 + h, (1 + h)^2)$ die Steigung, die dem Differenzenquotienten $2 + h$ entspricht. Für $h \to 0$ nähert sie sich der gestrichelten Tangente $y = 2x - 1$ mit der Steigung $f'(1) = 2$"}

::grafico{f="x*x;2*x-1" xmin=-2.5 xmax=2.5 ymin=-1 ymax=5 punti="1,1" titolo="Der Graph von $y = x^2$ hat im Punkt $(1, 1)$ die gestrichelte Tangente $y = 2x - 1$, da $f'(1) = 2$ gilt"}

:::

:::esempio{titolo="Die Momentangeschwindigkeit als physikalische Bedeutung der Ableitung"}
Ein Punkt bewegt sich entlang einer Geraden und $s(t)$ ist seine Position auf dem Moment $t$. Zwischen den Augenblicken $t_0$ und $t_0 + h$ Die Verschiebung ist $s(t_0 + h) - s(t_0)$, dann die **mittlere Geschwindigkeit** in diesem Zeitintervall ist der Differenzenquotient
$$
\frac{s(t_0 + h) - s(t_0)}{h} .
$$
Die **Instant-Geschwindigkeit** sofort $t_0$ ist die durchschnittliche Geschwindigkeitsbegrenzung für $h \to 0$, d.h. die Ableitung $v(t_0) = s'(t_0)$. Ebenso**Beschleunigung** ist die Geschwindigkeitsabfolge, $a(t_0) = v'(t_0)$. Für einen Körper im freien Fall, der von festem Motorradgesetz beginnt, ist $s(t) = \dfrac{1}{2}\, g\, t^2$ mit $g$ konstant; da die Ableitung von $t^2$ ist $2t$, die Geschwindigkeit ist $v(t) = g\,t$ und die Beschleunigung ist $a(t) = g$. Im Allgemeinen, wenn eine Größe von $y$ von einer Größe von $x$ abhängig ist, ist die Ableitung $y'(x_0)$ der **Variationsrate** von $y$ gegenüber $x$ in $x_0$. Zum Beispiel ist die Energie die Energie abgeleitet von der Zeit, und die Stromintensität ist die Energie abgeleitet von der Zeit.
:::

## Differenzierbarkeit und Stetigkeit

::::teorema{#derivabile-implica-continua titolo="Aus Differenzierbarkeit folgt Stetigkeit"}
Wenn $f$ bei $x_0$ differenzierbar ist, dann ist $f$ bei $x_0$ **stetig**. Daher beginnt die Untersuchung der Ableitungsfähigkeit mit Stetigkeit: an einem Punkt, an dem $f$ *nicht*stetig ist, ist $f$**nicht differenziert werden kann**.

:::dimostrazione
Für $x \neq x_0$ ist die Identität wert
$$
f(x) - f(x_0) = \frac{f(x) - f(x_0)}{x - x_0} \cdot (x - x_0) .
$$
Als $x \to x_0$ neigt der erste Faktor zu $f'(x_0)$ und der zweite zu $0$, also durch die **Grenzwert eines Produkts** $f(x) - f(x_0) \to f'(x_0) \cdot 0 = 0$, d.h. $f(x) \to f(x_0)$, d.h. die Definition der Stetigkeit bei $x_0$.
:::
::::

:::attenzione
Die Umkehrung gilt *nicht*. Die Funktion $f(x) = |x|$ ist bei $0$ **stetig**, aber bei $0$ **nicht differenzierbar**. Der Differenzenquotient $\dfrac{|h|}{h}$ hat den Wert $1$ für $h > 0$ und den Wert $-1$ für $h < 0$. Die einseitigen Ableitungen existieren also, sind aber **verschieden**.
:::

:::definizione{#punti-di-non-derivabilita titolo="Knicke, Spitzen und Wendepunkte mit senkrechter Tangente"}
Sowohl $f$ stetig in $x_0$ aber *nicht* abgeleitet in $x_0$. Der Punkt wird durch die einseitigen Grenzwerte des Differenzquotienten klassifiziert.

- **Kornerpunkt**: Die einseitigen Ableitungen existieren, sind unterschiedlich und *mindestens ein* ist endlich. Beispiel $f(x) = |x|$ in $0$, mit einseitigen Ableitungenn $-1$ und $1$.
- **Spitze**: Das Verhältnis in der Folge beträgt $+\infty$ einerseits und $-\infty$ andererseits. Beispiel $f(x) = \sqrt{|x|}$ in $0$: Das Verhältnis ist $\dfrac{1}{\sqrt{h}}$ zu $h > 0$ und $-\dfrac{1}{\sqrt{-h}}$ zu $h < 0$.
- **Hintergrund-Tensid-Wendepunkt**: Das Verhältnis zwischen den beiden Seiten liegt bei $+\infty$ oder $-\infty$. Beispiel $f(x) = \sqrt[3]{x}$ in $0$, wobei das Verhältnis $\dfrac{\sqrt[3]{h}}{h} = \dfrac{1}{\sqrt[3]{h^2}}$ bei $+\infty$ liegt; Tangente ist die vertikale Gerade $x = x_0$.

::grafico{f="abs(x)" xmin=-3 xmax=3 ymin=-0.8 ymax=3 punti="0,0" titolo="Der Graph von $y = |x|$ hat bei $0$ einen Knick"}

::grafico{f="sqrt(abs(x))" xmin=-4 xmax=4 ymin=-0.6 ymax=2.4 punti="0,0" titolo="Der Graph von $y = \sqrt{|x|}$ hat bei $0$ eine Spitze"}

::grafico{f="sign(x)*abs(x)^(1/3)" xmin=-3 xmax=3 ymin=-2 ymax=2 punti="0,0" titolo="Der Graph von $y = \sqrt[3]{x}$ hat bei $0$ einen Wendepunkt mit senkrechter Tangente"}

:::

## Ableitungsregeln

::::teorema{#regole-di-derivazione titolo="Ableitung einer Summe, eines Produkts und eines Quotienten"}
Wenn $f$ und $g$ sind abgeleitet in $x$, dann, mit $c \in \mathbb{R}$:
$$
\begin{gathered}
(f + g)'(x) = f'(x) + g'(x), \qquad (c\,f)'(x) = c\, f'(x), \\[6pt]
(f\,g)'(x) = f'(x)\, g(x) + f(x)\, g'(x), \\[6pt]
\left( \frac{f}{g} \right)'(x) = \frac{f'(x)\, g(x) - f(x)\, g'(x)}{g(x)^2} \quad \text{falls } g(x) \neq 0 .
\end{gathered}
$$
Mit diesen Regeln und der Tabelle der Ableitungen elementarer Funktionen lässt sich jede aus den vier Grundrechenarten gebildete Funktion ableiten, *ohne* zur Definition zurückzukehren.

:::dimostrazione
Für das Produkt wird der Zähler des zusätzlichen Verhältnisses um $f(x)\,g(x+h)$ ergänzt und abgezogen:
$$
\frac{f(x+h)\,g(x+h) - f(x)\,g(x)}{h}
= \frac{f(x+h) - f(x)}{h}\; g(x+h) + f(x)\; \frac{g(x+h) - g(x)}{h} .
$$
Als $h \to 0$ neigt der Differenzquotienten von $f$ zu $f'(x)$ und der von $g$ zu $g'(x)$; darüber hinaus ist $g$ bei $x$ unterschiedsfähig, daher **stetig** bei $x$, also $g(x+h) \to g(x)$. Durch die **Algebra der Grenzwerte** neigt der Ausdruck zu $f'(x)\,g(x) + f(x)\,g'(x)$. Die Summenregel wird durch Aufspalten des Differenzquotienten in die beiden Quotienten $f$ und $g$ nachgewiesen; die Quotientenregel wird durch Anwendung der **Produktregel** auf $f \cdot \dfrac{1}{g}$, wobei die Ableitung von $\dfrac{1}{g}$ mit der Kettenregel berechnet wird, erreicht.
:::
::::

:::richiamo{titolo="Aus Differenzierbarkeit folgt Stetigkeit"}
Wenn $f$ in $x_0$ differenziert werden kann, dann $f$ ist in $x_0$ stetig.
:::

::::teorema{#derivata-della-composta titolo="Ableitung der verketteten Funktion"}
Wenn $g$ in $x$ differenziert werden kann und $f$ in $g(x)$ differenziert werden kann, dann ist $f \circ g$ in $x$ differenziert werden und
$$
(f \circ g)'(x) = f'(g(x)) \cdot g'(x) .
$$
Die **externe Funktion** lassen Sie das Argument intakt, dann multiplizieren Sie mit der **Ergebnis des Arguments**: die Ableitung von $e^{x^2}$ ist $e^{x^2} \cdot 2x$. Bei wiederholten Kompositionen wird die Regel **in einer Kette**, von außen nach innen angewendet.

:::dimostrazione
Es stellt sich $y_0 = g(x)$. Die Idee ist, die Erhöhung von $f$ als Produkt der Erhöhung des Arguments für eine Funktion zu schreiben, die auf $f'(y_0)$ neigt, so dass nicht durch $g(x + h) - g(x)$, die abbrechen kann. Definition
$$
\varphi(y) =
\begin{cases}
\dfrac{f(y) - f(y_0)}{y - y_0} & \text{falls } y \neq y_0 \\[10pt]
f'(y_0) & \text{falls } y = y_0
\end{cases}
$$
Da $f$ bei $y_0$ unterschiedsfähig ist, haben wir $\varphi(y) \to f'(y_0) = \varphi(y_0)$ als $y \to y_0$, also $\varphi$ ist **stetig** bei $y_0$. Außerdem ist für jede $y$ $f(y) - f(y_0) = \varphi(y)\,(y - y_0)$ wert. Denn für $y \neq y_0$ ist diese Gleichheit die Definition von $\varphi$, während für $y = y_0$ die beiden Seiten sind null. Wählen Sie $y = g(x + h)$ und teilen Sie durch $h \neq 0$ erhalten Sie
$$
\frac{f(g(x + h)) - f(g(x))}{h} = \varphi(g(x + h)) \cdot \frac{g(x + h) - g(x)}{h} .
$$
Die Funktion $g$ ist in $x$ differenziert werden kann, so dass sie in $x$ weitergeht, also $g(x + h) \to y_0$ für $h \to 0$. Da $\varphi$ in $y_0$ weitergeht, folgt es $\varphi(g(x + h)) \to \varphi(y_0) = f'(g(x))$. Der zweite Faktor liegt bei $g'(x)$. Für die**-Grenzwerte-Algebra** liegt das zusätzliche Verhältnis von $f \circ g$ bei $f'(g(x)) \cdot g'(x)$.
:::
::::

:::teorema{#derivata-dell-inversa titolo="Ableitung der Umkehrfunktion"}
Sowohl $f$ invertiert und differenzierbar in $x_0$ mit $f'(x_0) \neq 0$, mit $f^{-1}$ stetig in $y_0 = f(x_0)$. Dann ist $f^{-1}$ **differentiable** bei $y_0$ und
$$
(f^{-1})'(y_0) = \frac{1}{f'(x_0)} .
$$
Mit diesem Theorem entstehen die Umkehrungen der elementaren Funktionen. Für $f(x) = \tan x$ und $y = \tan x$ man erhält
$$
(\arctan)'(y) = \frac{1}{1 + \tan^2 x} = \frac{1}{1 + y^2} .
$$
:::

:::teorema{#derivate-elementari titolo="Ableitungen elementarer Funktionen"}
$$
\begin{array}{ll|ll}
f(x) & f'(x) & f(x) & f'(x) \\
\hline
x^{\alpha} & \alpha\, x^{\alpha - 1} & \cos x & -\sin x \\[6pt]
e^{x} & e^{x} & \tan x & \dfrac{1}{\cos^2 x} = 1 + \tan^2 x \\[6pt]
a^{x} & a^{x} \ln a & \arcsin x & \dfrac{1}{\sqrt{1 - x^2}} \\[6pt]
\ln x & \dfrac{1}{x} & \arccos x & -\dfrac{1}{\sqrt{1 - x^2}} \\[6pt]
\sin x & \cos x & \arctan x & \dfrac{1}{1 + x^2}
\end{array}
$$
Die Ableitung einer konstanten Funktion ist **null**, da der Differenzquotienten gleich Null ist. Jede Formel hält an den *inneren Punkten* der Definitionsmenge. Die Exponentiell, logarithmisch und sinus-Ableitungen werden aus der Definition der **wichtige Grenzwerte**; zum Beispiel
$$
\frac{e^{x+h} - e^{x}}{h} = e^{x} \cdot \frac{e^{h} - 1}{h} \to e^{x} .
$$
Die Ableitungen der Umkehrfunktionen folgen dem vorhergehenden Theorem.
:::

## Maxima, Minima und Mittelwertsätze

:::definizione{#estremi-locali titolo="Lokales Maximum und Minimum"}
$x_0 \in A$ ist ein **Platzpunkt**für $f : A \to \mathbb{R}$, wenn es eine $U$ von $x_0$ gibt, die $f(x) \leq f(x_0)$ für jeden $x \in U \cap A$ ist ein**Platz**, wenn die entgegengesetzte Ungleichung gilt. Ein Punkt von absoluter oder maximaler Minimum, dh, in dem Ungleichung gilt für alles $A$, ist *auch* Lokal. Die Suche nach lokalen Extremen ist eines der Ziele der Differenzberechnung; Fermats Theorem sagt, wo man sie sucht.
:::

::::teorema{#teorema-di-fermat titolo="Satz von Fermat"}
Wenn $x_0$ ein lokaler Maximal- oder Mindestpunkt von $f$, Innenbereich der Definitionsmenge ist und $f$ bei $x_0$ differenzierbar ist, dann $f'(x_0) = 0$. Die Punkte, an denen die Ableitung verschwindet, werden **stationäre Punkte** genannt. Das Theorem reduziert die Suche nach Extrema in einem Intervall auf eine Liste von **candidats**: die stationären Punkte, die Punkte der Nichtdifferenzierbarkeit und die Endpunkte des Intervalls.

::grafico{f="sin(x)" xmin=-4 xmax=4 ymin=-1.6 ymax=1.6 punti="1.5708,1,pieno;-1.5708,-1,pieno" segmenti="0.6,1,2.54,1;-2.54,-1,-0.6,-1" titolo="Beim Graphen von $y = \sin x$ ist die Tangente im Hochpunkt $\dfrac{\pi}{2}$ und im Tiefpunkt $-\dfrac{\pi}{2}$ waagerecht"}

:::dimostrazione
Sowohl $x_0$ als auch ein maximaler Ort, für das Minimum, das man mit den entgegengesetzten Ungleichungen zu denken. Da $x_0$ in der Definitionsmenge untergebracht ist, gehört für $|h|$ klein genug der Punkt $x_0 + h$ zur Definitionsmenge und $f(x_0 + h) - f(x_0) \leq 0$. Für $h > 0$ hat das Zusatzverhältnis $\leq 0$ und $> 0$ Zähler, also $\leq 0$, da der Grenzwert die Ungleichungen *breite* behält, ergibt sich $h \to 0^{+}$ $f'(x_0) \leq 0$. Für $h < 0$ hat das Verhältnis $\leq 0$ und $< 0$ Zähler, also $\geq 0$, und für $h \to 0^{-}$ ergibt es $f'(x_0) \geq 0$. Von den beiden Ungleichungen folgt $f'(x_0) = 0$.
:::
::::

:::attenzione
Die Bedingung $f'(x_0) = 0$ ist *notwendig*für ein inneres lokales Extremum,*nicht ausreichend*: $f(x) = x^3$ hat bei $0$ die Ableitung null und bei $0$ hat es **weder ein lokales Maximum noch ein lokales Minimum**, da es streng zunimmt. $x_0$ muss außerdem **Innen** sein: $f(x) = x$ auf $[0, 1]$ hat ein Maximum bei $x = 1$ mit $f'(1) = 1 \neq 0$.
:::

::::teorema{#teorema-di-rolle titolo="Satz von Rolle"}
Sowohl $f$ stetig in $[a, b]$, abgeleitet in $(a, b)$, mit $f(a) = f(b)$. Dann gibt es $c \in (a, b)$ so viel, dass $f'(c) = 0$. Zwischen zwei Punkten des Graphen in der gleichen Höhe befindet sich daher ein Punkt mit einer **horizontalen Tangente**. Aus dem Theorem von Rolle ergibt sich das Theorem von Lagrange.

::grafico{f="x^3-4*x+1+0*sqrt(4-x^2)" xmin=-2.6 xmax=2.6 ymin=-3 ymax=5.5 punti="-2,1,pieno,A;2,1,pieno,B;-1.1547,4.0792,pieno,c₁;1.1547,-2.0792,pieno,c₂" segmenti="-2,1,2,1;-1.9,4.0792,-0.4,4.0792;0.4,-2.0792,1.9,-2.0792" titolo="Für $f(x) = x^3 - 4x + 1$ auf $[-2, 2]$ gilt $f(-2) = f(2) = 1$. An den Stellen $c = \pm\dfrac{2}{\sqrt{3}}$ ist die Tangente waagerecht"}

:::dimostrazione
Da $f$ ist stetig in $[a, b]$, für den **Weierstraßess-Theorem** $f$ nehmen Sie $[a, b]$ einem Höchstwert $M$ und einen Mindestwert $m$.

- Wenn $M = m$, die Funktion ist **konstant** auf $[a, b]$, also $f'(c) = 0$ für alle $c \in (a, b)$.
- Wenn $M > m$, *mindestens einen* Die Werte sind unterschiedlich $f(a) = f(b)$, dann wird es an einem Punkt $c$ innerhalb des Bereichs. Der Punkt $c$ ist ein innerorts gelegenes Extremum und $f$ ist bei $c$ unterschiedsbar, daher durch **Fermats Satz** $f'(c) = 0$.
:::
::::

:::richiamo{titolo="Extremwertsatz von Weierstraß"}
Wenn $f$ in $[a, b]$ stetig ist, dann nimmt $f$ die maximale und die niedrigste von $[a, b]$ an.
:::

::::teorema{#teorema-di-lagrange titolo="Mittelwertsatz von Lagrange"}
Sowohl $f$ in $[a, b]$ stetig und in $(a, b)$ differenziert werden kann. Dann gibt es $c \in (a, b)$ so, dass
$$
f'(c) = \frac{f(b) - f(a)}{b - a} .
$$
Das Verhältnis rechts ist die Steigung der Linie durch die Endpunkte des Graphen: Es gibt einen Punkt, an dem die Tangente **parallel** zu dieser Linie ist. Vom Theorem folgen sie der Verbindung zwischen dem Vorzeichen der Ableitung und Monotonie und den Schätzungen des Typs $|f(b) - f(a)| \leq K\,|b - a|$, wenn $|f'| \leq K$ auf dem Bereich.

::grafico{f="sqrt(x)+0*sqrt(4-x);x/2+0*sqrt(x*(4-x));x/2+1/2" xmin=-0.5 xmax=5 ymin=-0.5 ymax=3 uguale=1 punti="0,0,pieno;4,2,pieno;1,1,pieno,c" titolo="Beim Graphen von $f(x) = \sqrt{x}$ auf $[0, 4]$ hat die gestrichelte Sehne die Steigung $\dfrac{2 - 0}{4 - 0} = \dfrac{1}{2}$. An der Stelle $c = 1$ ist die rote Tangente parallel zur Sehne"}

:::dimostrazione
Definieren Sie die **Hilfsfunktion**
$$
g(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}\,(x - a) ,
$$
Die Differenz zwischen $f$ und der Geraden für die Punkte $(a, f(a))$ und $(b, f(b))$. $g$ ist in $[a, b]$ stetig und kann in $(a, b)$ differenziert werden, da die Summe von $f$ und einer Polynom ersten Grades, sowie $g(a) = 0$ und $g(b) = f(b) - f(a) - \bigl( f(b) - f(a) \bigr) = 0$. Die Voraussetzungn von **Rolle's Satz**sind daher**zufrieden** und es gibt $c \in (a, b)$ mit $g'(c) = 0$. Da
$$
g'(x) = f'(x) - \frac{f(b) - f(a)}{b - a} ,
$$
von $g'(c) = 0$ folgt $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::
::::

:::richiamo{titolo="Satz von Rolle"}
Wenn $f$ in $[a, b]$ stetig ist, kann es in $(a, b)$ und $f(a) = f(b)$ differenziert werden, dann gibt es $c \in (a, b)$ mit $f'(c) = 0$.
:::

::::teorema{#teorema-di-cauchy titolo="Verallgemeinerter Mittelwertsatz von Cauchy"}
Sian $f$ und $g$ stetig in $[a, b]$ und aus $(a, b)$. Dann gibt es $c \in (a, b)$ so, dass
$$
\bigl( f(b) - f(a) \bigr)\, g'(c) = \bigl( g(b) - g(a) \bigr)\, f'(c) .
$$
Wenn darüber hinaus $g'(x) \neq 0$ auf $(a, b)$, dann $g(b) \neq g(a)$ von **Rolle's Satz** und die Gleichheit kann geschrieben werden
$$
\frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)} .
$$
Für $g(x) = x$ wird am **Mittelwertsatz der Differentialrechnung**. Das Cauchy Theorem ist der Schritt, mit dem das Theorem von de l'Hôpital bewiesen wird.

:::dimostrazione
Die Funktion
$$
h(x) = \bigl( f(b) - f(a) \bigr)\, g(x) - \bigl( g(b) - g(a) \bigr)\, f(x)
$$
ist in $[a, b]$ stetig und kann in $(a, b)$ differenziert werden, da es eine lineare Kombination von $f$ und $g$ ist. Bei der Entwicklung der Produkte ist es so, dass sie an den Extremen den gleichen Wert hat:
$$
h(a) = f(b)\, g(a) - g(b)\, f(a) = h(b) .
$$
Die Voraussetzungn des **Theorems von Rolle** sind somit erfüllt und bestehen $c \in (a, b)$ mit $h'(c) = 0$, d.h
$$
\bigl( f(b) - f(a) \bigr)\, g'(c) - \bigl( g(b) - g(a) \bigr)\, f'(c) = 0 ,
$$
Das ist die erste Gleichheit. Jetzt $g'(x) \neq 0$ in $(a, b)$. Wenn es $g(b) = g(a)$ wäre, würde das auf $g$ angewandte Rolle-Theorem einen Punkt von $(a, b)$ geben, in dem $g'$ sich gegen die Voraussetzung abmeldet; daher $g(b) \neq g(a)$. Die Teilung durch $g'(c)\, \bigl( g(b) - g(a) \bigr)$ ergibt die zweite Gleichheit.
:::
::::

## Folgerungen aus dem Mittelwertsatz der Differentialrechnung

::::teorema{#monotonia-e-derivata titolo="Monotonie und Vorzeichen der Ableitung"}
Sowohl $f$ aus dem Bereich $I$ differenziert werden kann.

- $f'(x) \geq 0$ für alle $x \in I$ *genau dann, wenn* $f$ ist **monoton wachsend** nach $I$; ähnlich $f'(x) \leq 0$ nach $I$ genau dann, wenn $f$ ist **monoton fallend** nach $I$.
- Wenn $f'(x) > 0$ für jeden $x \in I$, dann $f$ ist **streng steigend** auf $I$. Diese Bedingung ist *ausreichend*, *nicht notwendig*: $x^3$ erhöht sich streng auf $\mathbb{R}$ und hat bei $0$ die Ableitung null.

Die Untersuchung des Vorzeichens von $f'$ bestimmt die Eintönungsintervalle und, mit Fermat Theorem, rangiert die stationären Punkte; so wird die Kurvendiskussion aufgebaut.

:::dimostrazione
Sowohl $f'(x) \geq 0$ nach $I$ und $x_1 < x_2$ in $I$. Mit dem **Mittelwertsatz** auf $[x_1, x_2]$ gibt es $c \in (x_1, x_2)$ mit
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) \geq 0 ,
$$
somit $f(x_1) \leq f(x_2)$ und $f$ ist **monoton wachsend** nach $I$; wenn $f' > 0$ nach $I$ Ungleichung ist streng und Monotonie ist streng. Umgekehrt, sowohl $f$ auf $I$ und $x_0 \in I$: für jede $x \neq x_0$ hat das Verhältnis $\dfrac{f(x) - f(x_0)}{x - x_0}$ Zähler und Nenner des gleichen Vorzeichens, also $\geq 0$, also auch seinen Grenzwert $f'(x_0)$ ist $\geq 0$.
:::
::::

:::richiamo{titolo="Mittelwertsatz von Lagrange"}
Wenn $f$ in $[a, b]$ stetig ist und in $(a, b)$ differenziert werden kann, gibt es $c \in (a, b)$ mit $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::

::::teorema{#derivata-nulla-costante titolo="Auf einem Intervall verschwindende Ableitung"}
Wenn $f$ ist über einen Bereich differenziert werden $I$ und $f'(x) = 0$ für alle $x \in I$, dann $f$ ist **Konstante** nach $I$. Folglich unterscheiden sich zwei Funktionen mit derselben Ableitung auf einem Intervall durch einen **konstanten**; die Berechnung von Stammfunktionen, die im Kapitel über Integrale behandelt werden, basiert auf dieser Tatsache.

:::dimostrazione
Seien Sie $x_1 < x_2$ zwei Punkte von $I$. Mit dem **-Mittelwertsatz** am $[x_1, x_2]$ gibt es $c \in (x_1, x_2)$ mit $f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) = 0$, also $f(x_1) = f(x_2)$. Die Werte für $f$ an zwei Stellen, die sich alle aufeinander abstimmen, also $f$ ist **Konstante** nach $I$.
:::
::::

:::attenzione
Die Annahme, dass die Definitionsmenge ein Intervall * nicht*ist, kann entfernt werden: $f(x) = \dfrac{|x|}{x}$ hat an jedem Punkt von $\mathbb{R} \setminus \{0\}$, Wert $-1$ auf Negativen und $1$ auf Positiven, also**ist nicht konstant**. Theorem gilt *separat* in jedem der beiden Bereiche $(-\infty, 0)$ und $(0, +\infty)$.
:::

:::teorema{#limite-della-derivata titolo="Grenzwert der Ableitung"}
Sowohl $f$ in $x_0$ stetig und in einem Kreis von $x_0$ differenziert werden, außer zu $x_0$. Wenn $f'(x) \to L \in \mathbb{R}$ als $x \to x_0$, dann $f$ ist **differential** bei $x_0$ und $f'(x_0) = L$; die Version mit einseitigen Grenzwerte gibt die einseitigen Ableitungen. Es wird durch Anwendung des **-Mittelwert-Theorems** auf das Intervall mit den Endpunkten $x_0$ und $x$ nachgewiesen. Mit diesem Kriterium wird die Abzweigbarkeit der Funktionen untersucht: Jeder Ausdruck wird abgeleitet und die seitlichen Grenzwerte der Ableitung an den Anschlusspunkten werden berechnet. Wenn der Grenzwert von $f'$ nicht existiert, gibt das Kriterium **keine Informationen** und man geht auf den Differenzquotienten zurück.
:::

:::definizione{#funzione-lipschitziana titolo="Lipschitz-stetige Funktion"}
Eine Funktion $f : I \to \mathbb{R}$ mit $I$ Bereich ist **lipschitzian** von $I$, wenn eine Konstante $K \geq 0$ vorhanden ist, die
$$
|f(x_1) - f(x_2)| \leq K\,|x_1 - x_2| \qquad \text{für alle } x_1, x_2 \in I .
$$
Jede $K$ mit dieser Eigenschaft ist eine **Lipschitz Konstante** für $f$. Für $x_1 \neq x_2$ wird der Zustand $\left| \dfrac{f(x_1) - f(x_2)}{x_1 - x_2} \right| \leq K$ geschrieben, so dass die Steigungen der Geraden die Abbildung in Betragen von $K$ beschränkt sind. Eine lipschitzische Funktion ist **continue**, da von $|f(x) - f(x_0)| \leq K\,|x - x_0|$ $f(x) \to f(x_0)$ zu $x \to x_0$ folgt. Eine lipschitzische Funktion kann nicht differenziert werden. Zum Beispiel ist $|x|$ lipschitzianisch auf $\mathbb{R}$ mit $K = 1$, für die Ungleichung $\bigl|\, |x_1| - |x_2| \,\bigr| \leq |x_1 - x_2|$ und ist nicht in $0$ differenziert werden kann. Die lipschitzianität ist die Voraussetzung, mit der das Theorem der Existenz und Eindeutigkeit für das Cauchy Problem der Differenzgleichungen ausdrückt.
:::

::::teorema{#lipschitzianita-e-derivata titolo="Beschränkte Ableitung und Lipschitz-Stetigkeit"}
Sowohl $f$ aus einem Bereich von $I$ und $K \geq 0$ differenziert werden kann. Dann $f$ Lipschitz stetig auf $I$ mit konstant $K$ *if und nur wenn*
$$
|f'(x)| \leq K \qquad \text{für alle } x \in I .
$$
Das Kriterium reduziert die Überprüfung auf eine Schätzung der Ableitung. Da $|\cos x| \leq 1$ die Funktion $\sin x$ lipschitzisch auf $\mathbb{R}$ mit $K = 1$ ist, d.h. $|\sin x_1 - \sin x_2| \leq |x_1 - x_2|$. Die Funktion $x^2$ abgeleitet $2x$, die absolut von $2$ zu $[-1, 1]$ beschränkt ist und nicht auf $\mathbb{R}$; daher ist $x^2$ lipschitzisch auf $[-1, 1]$ mit $K = 2$ und **nicht lipschitzisch** auf $\mathbb{R}$.

:::dimostrazione
Sowohl $|f'(x)| \leq K$ nach $I$ und $x_1 < x_2$ in $I$. Mit dem **Mittelwert Theorem** auf $[x_1, x_2]$ gibt es $c \in (x_1, x_2)$ so dass $f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1)$, so
$$
|f(x_2) - f(x_1)| = |f'(c)|\,|x_2 - x_1| \leq K\,|x_2 - x_1| .
$$
Umgekehrt sind $f$ lipschitzische mit $K$ und $x_0 \in I$ konstant. Für jede $x \in I$ mit $x \neq x_0$ das inkrementale Verhältnis erfüllt $\left| \dfrac{f(x) - f(x_0)}{x - x_0} \right| \leq K$. Bei $x \to x_0$ liegt der Wert bei $f'(x_0)$, und der Betrag liegt bei $|f'(x_0)|$; da eine undichte Ungleichung im Grenzwert bleibt, ergibt sich $|f'(x_0)| \leq K$.
:::
::::

:::attenzione
Eine stetige Funktion auf einem geschlossenen und beschränkten Bereich *kann* Sei nicht lipschitzisch. Für $f(x) = \sqrt{x}$ nach $[0, 1]$ die inkrementale Beziehung zu den Punkten $0$ und $x > 0$ gilt
$$
\frac{\sqrt{x} - \sqrt{0}}{x - 0} = \frac{1}{\sqrt{x}} ,
$$
und neigt bei $+\infty$ mal $x \to 0^{+}$, so dass keine Konstante $K$ entspricht der Definition. Gemäß dem Kriterium ist die Ableitung $\dfrac{1}{2\sqrt{x}}$ nicht auf $(0, 1]$ beschränkt.
:::

## Die Regel von de l’Hôpital

::::teorema{#de-l-hopital titolo="Regel von de l’Hôpital"}
Sior $x_0 \in \mathbb{R} \cup \{\pm\infty\}$ und $U$ eine rund $x_0$. Wenn
$$
\begin{cases}
f \text{ und } g \text{ differenzierbar auf } U \setminus \{x_0\}, \text{ mit } g'(x) \neq 0 \text{ in } U \setminus \{x_0\} \\[4pt]
f(x) \to 0 \text{ und } g(x) \to 0 \text{ für } x \to x_0, \text{ oder } |f(x)| \to +\infty \text{ und } |g(x)| \to +\infty \\[4pt]
\displaystyle \lim_{x \to x_0} \frac{f'(x)}{g'(x)} = L \in \mathbb{R} \cup \{\pm\infty\}
\end{cases}
$$
dann
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = L .
$$
Das gleiche gilt für die einseitigen Grenzwerte. Theorem wird auf **unbestimmte Formen** $\dfrac{0}{0}$ und $\dfrac{\infty}{\infty}$; die Formen $0 \cdot \infty$ und $\infty - \infty$ Sie führen zu algebraischen Veränderungen, exponentielle Formen $1^{\infty}$, $0^{0}$, $\infty^{0}$ mit Schreibweise $f(x)^{g(x)} = e^{g(x) \ln f(x)}$. Der Beweis verwendet Cauchy Theorem und wird für Form $\dfrac{0}{0}$ mit $x_0$ Real durchgeführt. Mit diesem Theorem zeigt sich die **Wachstumshierarchie**, die im Kapitel über der Grenzwertn dargelegt wird.

:::dimostrazione
Sowohl $x_0 \in \mathbb{R}$ mit $f(x) \to 0$ und $g(x) \to 0$ für $x \to x_0$. Der Grenzwert des Verhältnisses hängt nicht von den Funktionswerten in $x_0$ ab, so dass man $f(x_0) = g(x_0) = 0$; mit dieser Wahl $f$ und $g$ sind **stetig** in $x_0$. Sowohl $x \in U$ mit $x > x_0$. Im Bereich $[x_0, x]$ sind die beiden Funktionen stetig, sie sind in $(x_0, x)$ abgeleitet und $g'$ wird nicht aufgehoben, so dass für das **Theorem von Cauchy** ein Punkt $c_x \in (x_0, x)$ existiert, der
$$
\frac{f(x)}{g(x)} = \frac{f(x) - f(x_0)}{g(x) - g(x_0)} = \frac{f'(c_x)}{g'(c_x)} .
$$
Sowohl $V$ ein rund $L$, dh ein Bereich $(L - \varepsilon, L + \varepsilon)$, wenn $L$ endlich ist und ein Halb gerade wenn $L = \pm\infty$. Für die Annahme des Grenzwerts von $\dfrac{f'}{g'}$ gibt es $\delta > 0$ so, dass $\dfrac{f'(t)}{g'(t)} \in V$ für jede $t$ mit $0 < |t - x_0| < \delta$. Wenn $x_0 < x < x_0 + \delta$ auch $c_x$ $x_0 < c_x < x_0 + \delta$ entspricht, dann
$$
\frac{f(x)}{g(x)} = \frac{f'(c_x)}{g'(c_x)} \in V .
$$
Für die Definition der Grenzwert bedeutet dies, dass $\dfrac{f(x)}{g(x)} \to L$ mal $x \to x_0^{+}$. Für $x < x_0$ wird der gleiche Wert wie für den Bereich $[x, x_0]$ verwendet und der gleiche Grenzwert von links erreicht, so dass der Grenzwert für $x \to x_0$ existiert und $L$ wert ist. Die Sache $x_0 = \pm\infty$ ist auf die durch die Substitution $x = \dfrac{1}{t}$ nachgewiesene Sache zurückzuführen. Der Fall $\dfrac{\infty}{\infty}$ zeigt sich noch mit dem Cauchy Theorem, mit einer längeren Schätzung, die Sie auslassen.
:::
::::

:::richiamo{titolo="Verallgemeinerter Mittelwertsatz von Cauchy"}
Wenn $f$ und $g$ sind stetig in $[a, b]$ und aus $(a, b)$, mit $g'(x) \neq 0$ in $(a, b)$, existiert $c \in (a, b)$ mit $\dfrac{f'(c)}{g'(c)} = \dfrac{f(b) - f(a)}{g(b) - g(a)}$.
:::

:::esempio
Für $x \to +\infty$ ist das Verhältnis $\dfrac{x}{e^{x}}$ in Form $\dfrac{\infty}{\infty}$, mit $f$ und $g$ abgeleitet und $g'(x) = e^{x} \neq 0$. Da das Quotient der Ableitungen zu den
$$
\lim_{x \to +\infty} \frac{1}{e^{x}} = 0 ,
$$
Das Theorem **gilt** und $\displaystyle\lim_{x \to +\infty} \frac{x}{e^{x}} = 0$.
:::

:::attenzione
Das Theorem erfordert *alle* seine Voraussetzungn.

- Ist das Verhältnis *nicht* eine unbestimmte Form, so ist der Austausch mit dem Quotient der Ableitungen **altera das Ergebnis**: $\displaystyle\lim_{x \to 0} \frac{x + 1}{x + 2} = \frac{1}{2}$, während das Quotient der Ableitungen $1$ beträgt.
- Wenn der Grenzwert von $\dfrac{f'}{g'}$ nicht existiert, gilt der Satz **nicht** und der Grenzwert muss anders berechnet werden: Als $x \to +\infty$ haben wir $\dfrac{x + \sin x}{x} \to 1$, während das Quotient der Ableitungen $\dfrac{1 + \cos x}{1}$ keinen Grenzwert hat.
:::

## Höhere Ableitungen

:::definizione{#derivate-successive titolo="Höhere Ableitungen und Differenzierbarkeitsklassen"}
Wenn die Ableitungsfunktion $f'$ ist wiederum differenziert werden, seine Ableitung $f'' = (f')'$ ist die **zweite Ableitung** von $f$; Iterando definiert die Ableitung $n$-dies $f^{(n)}$, durch das Übereinkommen $f^{(0)} = f$. $f$ ist **Klasse** $C^{n}$ über einen Bereich, wenn er differenziert werden kann $n$ und $f^{(n)}$ ist stetig; ist Klasse $C^{\infty}$ wenn sie erlaubt, Ableitungen von *alle* Ich hab's. Die elementaren Funktionen sind $C^{\infty}$ an den Innenpunkten ihres Bereichs. Die zweite Ableitung wird in die Konkavitätsstudie einbezogen, die im Kapitel über die Kurvendiskussion behandelt wird; die höheren Ableitungen bauen Taylors Polynom.
:::

:::esempio
Für $f(x) = \sin x$ ist es $f'(x) = \cos x$, $f''(x) = -\sin x$, $f'''(x) = -\cos x$, $f^{(4)}(x) = \sin x$, und von hier aus wiederholen sich die Ableitungen mit Periode $4$. In $x = 0$ gültig $0, 1, 0, -1$, dann wieder $0, 1, 0, -1$: die Koeffizienten, die in der **Maclaurin-Entwicklung** Sinuskrebs.
:::

## Die Taylorformel

:::teorema{#formula-di-taylor titolo="Taylorformel mit Peano-Restglied"}
Sowohl $f$ monoton fallend $n$ mal in $x_0$. Also, $x \to x_0$,
$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + o\bigl((x - x_0)^n\bigr) .
$$
Polynom $T_n(x) = \displaystyle\sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k$ ist das **Taylorpolynom**der Ordnung $n$ von $f$ zentriert in $x_0$; für $x_0 = 0$ wird von Formel und Polynom von**Maclaurin** gesprochen. Der Rest $o\bigl((x - x_0)^n\bigr)$ sagt, dass der Fehler bei $0$ schneller als $(x - x_0)^n$, dann die ungefähre Polynom $f$ in der Nähe von $x_0$ weniger als ein vernachlässigbarer Fehler als die letzte schriftliche Potenz. Für $n = 1$ Die Formel wird $f(x) = f(x_0) + f'(x_0)(x - x_0) + o(x - x_0)$, die Annäherung an die **Tangente**. Diese Form dient übrigens bei der Berechnung der Grenzwerte; der Beweis wendet das Theorem von de l'Hôpital mehrmals auf das Verhältnis von $f(x) - T_n(x)$ zu $(x - x_0)^n$ an und läßt sich auslassen.

::cursore{tipo="taylor" funzione="exp" titolo="$y = e^x$ mit dem gestrichelt gezeichneten Maclaurin-Polynom $T_n(x) = 1 + x + \dfrac{x^2}{2} + \dots + \dfrac{x^n}{n!}$. In der Nähe von $0$ wird die Näherung mit zunehmender Ordnung $n$ genauer"}

:::

:::teorema{#resto-di-lagrange titolo="Taylorformel mit Lagrange-Restglied"}
Sowohl $f$ differenzierbar $n + 1$ mal in einem Bereich $I$ und $x_0, x \in I$ mit $x \neq x_0$. Dann gibt es sie $c$ einschließlich *eng* zwischen $x_0$ und $x$ so dass
$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + \frac{f^{(n+1)}(c)}{(n+1)!}\,(x - x_0)^{n+1} .
$$
Für $n = 0$ ist die Formel der **Mittelwert des Theorems**. Der Punkt $c$ *nicht* bekannt ist; jedoch, wenn $|f^{(n+1)}| \leq K$ nach $I$Die Schätzung folgt der Formel
$$
\bigl| f(x) - T_n(x) \bigr| \leq \frac{K}{(n+1)!}\,|x - x_0|^{n+1} ,
$$
die zur Berechnung von ungefähren Werten einer Funktion mit einem **kontrollierten Fehler** verwendet wird.
:::

:::teorema{#sviluppi-di-mclaurin titolo="Maclaurin-Entwicklungen elementarer Funktionen"}
Für $x \to 0$:
$$
\begin{gathered}
e^{x} = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \dots + \frac{x^n}{n!} + o(x^n) , \\[6pt]
\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} + o(x^6) , \qquad
\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + o(x^5) , \\[6pt]
\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} + o(x^3) , \qquad
(1 + x)^{\alpha} = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}\,x^2 + o(x^2) , \\[6pt]
\frac{1}{1 - x} = 1 + x + x^2 + \dots + x^n + o(x^n) , \qquad
\arctan x = x - \frac{x^3}{3} + \frac{x^5}{5} + o(x^6) .
\end{gathered}
$$
Die Entwicklung wird durch **Taylorformel** die folgenden Ableitungen in $0$Die folgenden Terme werden mit dem gleichen Schema fortgesetzt (für Sinus und Arkustangenst erscheinen) *nur* ungerade Potenzen bei zwei Vorzeichen, für Kosinus nur gleich Potenzen). Die Entwicklung, die auf die erste nützliche Reihenfolge gesetzt wurde, ist in der Tat ein Vorzeichen für die **wichtige Grenzwerte**: $\sin x = x + o(x)$ entspricht $\dfrac{\sin x}{x} \to 1$.

::grafico{f="cos(x);1-x^2/2;1-x^2/2+x^4/24" xmin=-5 xmax=5 ymin=-2 ymax=2 titolo="$y = \cos x$ mit $T_2(x) = 1 - \dfrac{x^2}{2}$ (gestrichelt) und $T_4(x) = 1 - \dfrac{x^2}{2} + \dfrac{x^4}{24}$ (rot). Der Kosinus ist eine gerade Funktion, daher enthalten seine Maclaurin-Polynome nur gerade Potenzen"}

:::

:::definizione{#algebra-degli-o-piccolo titolo="Rechenregeln für das Klein-o-Symbol"}
Bei den Berechnungen für $x \to 0$ werden die Reste mit festen Regeln kombiniert ($m, n$ ganze positive, $c \neq 0$):
$$
\begin{gathered}
o(x^n) + o(x^n) = o(x^n) , \qquad c \cdot o(x^n) = o(x^n) , \\[6pt]
x^m \cdot o(x^n) = o(x^{m+n}) , \qquad o(x^m) \cdot o(x^n) = o(x^{m+n}) , \\[6pt]
o(x^m) = o(x^n) \quad \text{für } m > n .
\end{gathered}
$$
Jede Gleichheit wird *von links nach rechts* gelesen: die Summe von zwei vernachlässigbaren Mengen im Vergleich zu $x^n$ ist im Vergleich zu $x^n$ vernachlässigbar und auch für die anderen. Die letzte Regel **senkt die Reihenfolge** eines Rests, um sie mit den anderen Bedingungen zu vereinbaren. In zusammengesetzten Funktionen ersetzt man die **Erweiterung der inneren Funktion** für die Variable der äußeren Erweiterung, wie die bearbeiteten Beispiele für Erweiterungen von zusammengesetzten Funktionen zeigen.
:::

:::esempio{titolo="Grenzwert mit der Taylorformel bestimmen"}
$$
\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2}
= \lim_{x \to 0} \frac{\left( 1 + x + \dfrac{x^2}{2} + o(x^2) \right) - 1 - x}{x^2}
= \lim_{x \to 0} \frac{\dfrac{x^2}{2} + o(x^2)}{x^2}
= \frac{1}{2}
$$
Glieder $1$ und $x$ Entwicklung **löschen** mit den gestohlenen, so dass die erste Bezeichnung, die im Zähler bleibt ist $\dfrac{x^2}{2}$; da $\dfrac{o(x^2)}{x^2} \to 0$Der Grenzwert ist $\dfrac{1}{2}$.
:::

:::attenzione
Die Reihenfolge der Entwicklung muß so gewählt werden, dass der Zähler einen Term behält *Nicht nichtig*. In der Grenzwert $\displaystyle\lim_{x \to 0} \frac{\sin x - x}{x^3}$, die Ausdehnung $\sin x = x + o(x)$ Blätter nur $o(x)$ im Zähler, die **nicht ausreichend** Informationen im Verhältnis zu $x^3$; mit $\sin x = x - \dfrac{x^3}{6} + o(x^3)$ der Zähler wird $-\dfrac{x^3}{6} + o(x^3)$ und der Grenzwert entspricht $-\dfrac{1}{6}$.
:::
