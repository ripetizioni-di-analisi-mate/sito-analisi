---
titolo: "Extremwerte mit und ohne Nebenbedingungen"
sommario: "Extrema bei zwei Variablen mithilfe stationärer Punkte und der Hesse-Matrix, globale Extrema auf abgeschlossenen beschränkten Mengen und Optimierung unter Nebenbedingungen durch Einsetzen und Lagrange-Multiplikatoren. Anwendungen auf Gewinn, Konsumentscheidungen und Kostenminimierung."
---

## Lokale und globale Maxima und Minima

:::definizione{#estremi-relativi titolo="Lokale und globale Maxima und Minima"}
Es sei $f$ eine Funktion zweier Variablen auf einer Menge $D \subseteq \mathbb{R}^2$ und es gelte $P_0 = (x_0, y_0) \in D$. Der Punkt $P_0$ ist eine **lokale Maximumstelle** von $f$, wenn es eine Kreisscheibe $B$ mit Mittelpunkt $P_0$ gibt, für die gilt:
$$
f(x, y) \leq f(x_0, y_0) \qquad \text{für alle } (x, y) \in B \cap D ,
$$
und es ist ein **Punkt des lokalen Minimums**, wenn die umgekehrte Ungleichung hält, $f(x, y) \geq f(x_0, y_0)$. Wenn die Ungleichung für *jede*$(x, y) \in D$ gilt, wird das Maximum oder das Minimum**absolute** genannt. Bei strengen Ungleichungen für $(x, y) \neq (x_0, y_0)$ spricht man von einem *strikt* Maximum oder Minimum. Maxima und Minima werden zusammen **extrema** genannt.

Mit anderen Worten, $P_0$ ist ein lokaler Minimalpunkt, wenn kein naher Punkt $f$ einen kleineren Wert und ein globaler Minimalpunkt gibt, wenn kein Punkt der Definitionsmenge dies tut. Zum Beispiel $f(x, y) = x^2 + y^2$ hat ein strenges absolutes Minimum bei $(0, 0)$, weil $f(0, 0) = 0$ und $x^2 + y^2 > 0$ für jeden $(x, y) \neq (0, 0)$. Disks, Innenpunkte und geschlossene und beschränkter Satz sind im Kapitel über Funktionen von zwei Variablen definiert.
:::

## Stationäre Punkte und Bedingung erster Ordnung

:::richiamo{titolo="Satz von Fermat"}
$g$ auf einem Intervall von $I$ definiert werden und $t_0$ auf einen inneren Punkt von $I$, der ein Punkt von lokalen maximal oder mindestens $g$ ist. Wenn $g$ bei $t_0$ differenzierbar ist, dann $g'(t_0) = 0$.
:::

::::teorema{#condizione-primo-ordine titolo="Satz von Fermat für Funktionen zweier Variablen"}
$P_0 = (x_0, y_0)$ ein Innenpunkt der Definitionsmenge von $f$ sein, die ein lokaler Maximum oder Minimum Punkt ist. Wenn die partiellen Ableitungen bei $P_0$ vorliegen, dann
$$
\begin{cases}
f_x(x_0, y_0) = 0 \\[4pt]
f_y(x_0, y_0) = 0
\end{cases}
\qquad \text{also} \qquad
\nabla f(x_0, y_0) = (0, 0) .
$$
Das Theorem reduziert die Suche nach inneren Extrema, um ein System von zwei Gleichungen in zwei Unbekannten zu lösen. Wie im ein-variablen Fall ist die Bedingung *notwendig* aber *nicht ausreichend*, und die gefundenen Punkte müssen dann klassifiziert werden.

:::dimostrazione
Der Nachweis beschränkt $f$ auf die horizontale Gerade durch $P_0$, wo es eine Funktion einer Variable ist. Es stellt sich $g(t) = f(x_0 + t, y_0)$. Da $P_0$ innen ist, ist $g$ auf einem Intervall definiert, das $t = 0$ in seinem Inneren enthält. Wenn $P_0$ ein lokaler Maximalpunkt von $f$ ist, dann $g(t) \leq g(0)$ für $t$ bei $0$, so ist $t = 0$ ein lokaler Maximalpunkt von $g$. Die Ableitung $g'(0)$ ist der Grenzwert des Differenzquotienten $\dfrac{f(x_0 + t, y_0) - f(x_0, y_0)}{t}$, d. h. der Definition $f_x(x_0, y_0)$. Das auf $g$ aufgebrachte **Fermat-Theorem** ergibt daher $f_x(x_0, y_0) = 0$. Mit der vertikalen Geraden, $h(t) = f(x_0, y_0 + t)$, erhält man auf die gleiche Weise $f_y(x_0, y_0) = 0$. Der Fall des Minimums ist analog.
:::
::::

:::definizione{#punto-stazionario titolo="Stationäre Stelle"}
Der innere Punkt $P_0$, an dem $\nabla f(P_0) = (0, 0)$ als ein **stationärer Punkt** (oder kritischer Punkt) von $f$ bezeichnet wird. Für eine Funktion mit partiellen Ableitungen an jedem Punkt einer offenen Definitionsmenge müssen die lokalen Maxima und Minima nur * nur* unter den stationären Punkten gesucht werden. Zum Beispiel, für $f(x, y) = x^2 + y^2 - 2x + 4y$ Sie haben
$$
\begin{cases}
f_x = 2x - 2 = 0 \\[4pt]
f_y = 2y + 4 = 0
\end{cases}
\iff
\begin{cases}
x = 1 \\[4pt]
y = -2
\end{cases}
$$
Der einzige stationäre Punkt ist $(1, -2)$. Die Quadrate zu schließen gibt $f(x, y) = (x - 1)^2 + (y + 2)^2 - 5$. Die Summe der beiden Quadrate ist an jedem anderen Punkt als $(1, -2)$ positiv, also ist $(1, -2)$ ein absolutes Minimum mit dem Wert $-5$.
:::

:::definizione{#punto-di-sella titolo="Sattelpunkt"}
Ein stationärer Punkt $P_0$ ist ein **Sitzpunkt**, wenn in jeder Mitte $P_0$-Disk Punkte sind, an denen $f > f(P_0)$ und $f < f(P_0)$ Punkte liegen. Ein Sattelpunkt ist daher weder ein Maximum noch ein relativer Minimalpunkt. Das typische Beispiel ist $f(x, y) = x^2 - y^2$ am Ursprung. Der Gradient $(2x, -2y)$ verschwindet bei $(0, 0)$, aber entlang der $x$-Achse entspricht die Funktion $x^2$, positiv für $x \neq 0$, und entlang der $y$-Achse entspricht sie $-y^2$, negativ für $y \neq 0$. Der Name stammt von der Form des Graphen nahe dem Ursprung, ähnlich einem Sattel, mit Höhen, die beim Bewegen entlang der $x$-Achse steigen und beim Bewegen entlang der $y$-Achse abnehmen.

::grafico{f="x^2;-x^2" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-5 ymax=5 nomi="t,z" legenda="z = f(t, 0) = t^2;z = f(0, t) = -t^2" titolo="Einschränkungen von $f(x, y) = x^2 - y^2$ auf die beiden Achsen. In $t = 0$ hat die erste ein Minimum und die zweite ein Maximum. Damit ist $(0, 0)$ ein Sattelpunkt"}

:::

## Hesse-Matrix und Hesse-Kriterium

::::teorema{#test-hessiana titolo="Hesse-Kriterium"}
Lassen $f$ haben stetige zweite partielle Ableitungen in einer Scheibe zentriert bei $P_0$, und lassen $P_0$ ein stationärer Punkt von $f$ sein. Denote von $H(P_0)$ die Hesse-Matrix von $f$ bei $P_0$, die symmetrisch ist durch Schwarzs Satz, und von
$$
\det H(P_0) = f_{xx}(P_0)\,f_{yy}(P_0) - f_{xy}(P_0)^2
$$
seine Determinante, berechnet mit der Regel für $2 \times 2$ Matrizen.

- Wenn $\det H(P_0) > 0$ und $f_{xx}(P_0) > 0$, dann $P_0$ ist ein **lokales Minimum** Punkt.
- Wenn $\det H(P_0) > 0$ und $f_{xx}(P_0) < 0$, dann $P_0$ ist ein **lokaler Maximum** Punkt.
- Wenn $\det H(P_0) < 0$, dann $P_0$ ist ein **Sattelpunkt**.
- Wenn $\det H(P_0) = 0$ nicht zum Abschluss gebracht wird.

Die Hesse-Matrix und Schwarzs Theorem sind im Kapitel über Funktionen von zwei Variablen behandelt. Der Test klassifiziert einen stationären Punkt, indem er drei Zahlen, $f_{xx}$, $f_{xy}$ und $f_{yy}$ bei $P_0$, berechnet und für Funktionen von zwei Variablen die Rolle des zweiten Ableitungskriteriums spielt. Wenn $\det H(P_0) > 0$, das Produkt $f_{xx} f_{yy}$ größer als $f_{xy}^2 \geq 0$ ist, so $f_{xx}$ und $f_{yy}$ haben das gleiche Vorzeichen und man kann einen von ihnen betrachten. Für $f(x, y) = x^2 - y^2$ bei $(0, 0)$ haben wir $\det H = 2 \cdot (-2) - 0 = -4 < 0$, in Übereinstimmung mit dem Sattelpunkt, den wir vorher gesehen haben.

:::dimostrazione
Die Idee ist, dass nahe einem stationären Punkt das Vorzeichen von $f(x_0 + h, y_0 + k) - f(x_0, y_0)$ das Vorzeichen von der quadratischen Form ist
$$
Q(h, k) = a h^2 + 2 b h k + c k^2,
\qquad
a = f_{xx}(P_0),\ \ b = f_{xy}(P_0),\ \ c = f_{yy}(P_0) .
$$
Dies folgt aus der zweiten Zeile Taylor Formel, wie im Kapitel über Differentialrechnung in mehreren Variablen in Mathematical Analysis 2 diskutiert:
$$
f(x_0 + h, y_0 + k) = f(x_0, y_0) + f_x(P_0)\,h + f_y(P_0)\,k + \frac{1}{2}\,Q(h, k) + R(h, k),
$$
Die übrigen $R$, geteilt durch $h^2 + k^2$, tendieren zu $0$. An einem stationären Punkt sind die Terme der ersten Ordnung Null, also ist die Differenz $\dfrac{1}{2}\,Q(h, k) + R(h, k)$, und bei kleinen $(h, k)$ ist ihr Vorzeichen das von $Q$, wenn $Q$ positiv oder negativ für alle $(h, k) \neq (0, 0)$ ist.

Wir studieren dann das Vorzeichen von $Q$. Wenn $a \neq 0$, Factoring aus $a$ und die Vollendung des Quadrats gibt
$$
Q(h, k) = a \left[ \left( h + \frac{b}{a}\,k \right)^2 + \frac{ac - b^2}{a^2}\,k^2 \right] .
$$

- Wenn $ac - b^2 > 0$, dann $a \neq 0$ und der Ausdruck in eckigen Klammern ist eine Summe von zwei nicht negativen Gliedern, die zusammen verschwinden *nur* für $h = k = 0$. $Q$ hat also das Vorzeichen $a$ und $P_0$ ist ein Minimalpunkt, wenn $a > 0$, ein Maximalpunkt, wenn $a < 0$.
- Wenn $ac - b^2 < 0$ und $a \neq 0$, für $k = 0$ haben wir $Q = a h^2$, die das Vorzeichen von $a$ hat; für $h = -\dfrac{b}{a}\,k$ mit $k \neq 0$ haben wir $Q = \dfrac{ac - b^2}{a}\,k^2$, die das entgegengesetzte Vorzeichen hat. Wenn stattdessen $a = 0$, dann $b \neq 0$ und $Q(h, 1) = 2bh + c$ positive und negative Werte als $h$ variiert. Entlang der Strecke durch $P_0$ mit Richtung $(h, k)$, mit $Q(h, k) \neq 0$, hat der Unterschied $f - f(P_0)$ das Vorzeichen $Q(h, k)$ an Punkten, die so nahe an $P_0$ liegen, weil der Rest im Vergleich zur zweiten Ordnung vernachlässigbar ist. In beiden Fällen ist die Funktion daher in einigen Richtungen größer als $f(P_0)$ und in anderen weniger, daher ist $P_0$ eine Sattelspitze.
:::
::::

:::esempio{titolo="Eine Funktion mit einem Minimum und einem Sattelpunkt"}
Wir finden und klassifizieren die stationären Punkte von $f(x, y) = x^3 + y^3 - 3xy$. Das System erster Ordnung ist
$$
\begin{cases}
f_x = 3x^2 - 3y = 0 \\[4pt]
f_y = 3y^2 - 3x = 0
\end{cases}
\iff
\begin{cases}
y = x^2 \\[4pt]
x^4 - x = 0
\end{cases}
$$
und seit $x^4 - x = x\,(x^3 - 1)$ sind die Lösungen $x = 0$ und $x = 1$, also die Punkte $(0, 0)$ und $(1, 1)$. Die zweiten Ableitungen sind $f_{xx} = 6x$, $f_{xy} = -3$, $f_{yy} = 6y$, also
$$
H(0, 0) = \begin{pmatrix} 0 & -3 \\ -3 & 0 \end{pmatrix},
\qquad
H(1, 1) = \begin{pmatrix} 6 & -3 \\ -3 & 6 \end{pmatrix} .
$$
Bei $(0, 0)$ haben wir $\det H = -9 < 0$, daher ist der Ursprung ein **Sattelpunkt**. Bei $(1, 1)$ haben wir $\det H = 36 - 9 = 27 > 0$ und $f_{xx} = 6 > 0$, daher $(1, 1)$ ist ein **lokales Minimum**, mit $f(1, 1) = -1$. Das Minimum ist nicht absolut, denn entlang der $x$-Achse entspricht die Funktion $x^3$, was auf $-\infty$ als $x \to -\infty$ neigt.

::grafico{f="2*x^3-3*x^2;3*x^2" punti="0,0,pieno;1,-1,pieno" xmin=-1 xmax=2 ymin=-2 ymax=4 nomi="t,z" legenda="z = f(t, t) = 2t^3 - 3t^2;z = f(t, -t) = 3t^2" titolo="Auf der Geraden $y = x$ hat $x^3 + y^3 - 3xy$ ein Maximum in $t = 0$ und ein Minimum in $t = 1$. Entlang $y = -x$ hat die Funktion ein Minimum in $t = 0$"}

:::

## Fälle ohne eindeutiges Testergebnis

:::osservazione{#casi-indecisi titolo="Der Fall einer verschwindenden Determinante"}
Wenn $\det H(P_0) = 0$ der stationäre Punkt ein Minimum, ein Maximum oder ein Sattel sein kann, und man studiert direkt das Vorzeichen der Differenz $f(x, y) - f(P_0)$ bei $P_0$. Für die drei Funktionen
$$
f_1(x, y) = x^4 + y^4,
\qquad
f_2(x, y) = x^4 - y^4,
\qquad
f_3(x, y) = x^2 + y^3
$$
Die Herkunft ist stationär, und in allen drei $\det H(0, 0) = 0$, weil die Hessen die Nullmatrix, die Nullmatrix und $\begin{pmatrix} 2 & 0 \\ 0 & 0 \end{pmatrix}$ sind.

- $f_1(x, y) > 0 = f_1(0, 0)$ für $(x, y) \neq (0, 0)$, so dass der Ursprung ist ein absolutes **Mindest**.
- $f_2(x, 0) = x^4 > 0$ für $x \neq 0$ und $f_2(0, y) = -y^4 < 0$ für $y \neq 0$, so dass der Ursprung ist ein **Sattelpunkt**.
- $f_3(0, y) = y^3$ ist positiv für $y > 0$ und negativ für $y < 0$, also ist auch hier der Ursprung ein **Sattelpunkt**.

Um zu zeigen, dass ein Punkt ein Sattel ist, genügt es, zwei Kurven durch $P_0$ zu finden, entlang deren der Unterschied $f - f(P_0)$ entgegengesetzte Vorzeichen hat; um zu zeigen, dass es ein Extremum ist, muss man stattdessen das Vorzeichen an *all* Punkten einer Scheibe überprüfen, oft indem man $f - f(P_0)$ als Summe von Quadraten schreibt.
:::

:::attenzione
Das Vorzeichen $f_{xx}$ und $f_{yy}$ reicht nicht aus, um einen stationären Punkt zu klassifizieren; auch die Determinante ist erforderlich. Die Funktion $f(x, y) = x^2 + 4xy + y^2$ hat den Ursprung als stationärer Punkt, mit $f_{xx} = f_{yy} = 2 > 0$, aber $\det H(0, 0) = 4 - 16 = -12 < 0$. Tatsächlich haben wir entlang der Geraden $y = -x$ $f(x, -x) = x^2 - 4x^2 + x^2 = -2x^2$, negativ für $x \neq 0$, während entlang der $x$-Achse $f(x, 0) = x^2$, positiv für $x \neq 0$, also ist der Ursprung ein **Sattelpunkt**, obwohl entlang der beiden Achsen ein Minimum ist.
:::

## Globale Maxima und Minima auf abgeschlossenen und beschränkten Mengen

:::richiamo{titolo="Satz von Weierstraß für Funktionen zweier Variablen"}
$K \subseteq \mathbb{R}^2$ ein geschlossenes und abgeschlossene Menge sein lassen und $f$ auf $K$ stetig sein lassen. Dann erreicht $f$ auf $K$ ein absolutes Maximum und ein absolutes Minimum, d.h. es gibt $P_1, P_2 \in K$ solcher $f(P_1) \leq f(x, y) \leq f(P_2)$ für jeden $(x, y) \in K$.
:::

:::osservazione{#metodo-insiemi-compatti titolo="Verfahren zur Bestimmung globaler Extrema"}
Lassen $f$ auf einem geschlossenen und gebundenen Satz $K$ mit partiellen Ableitungen an den Innenpunkten stetig sein. Ein absoluter Maximal- oder Minimalpunkt ist entweder innen bis $K$ oder liegt am Rand. Wenn es sich um einen stationären Punkt handelt, dann ist Fermats Satz in zwei Variablen enthalten. Die Methode ist daher die folgende.

- Finden Sie die stationären Punkte innen $K$; es besteht keine Notwendigkeit, sie zu klassifizieren.
- Studie $f$ über der Grenzwert. Jedes Stück der Grenzwert wird mit einer einzigen Variable beschrieben (z.B. $y = 0$ mit $x \in [0, 4]$, oder $x = 2\cos t$, $y = 2\sin t$ mit $t \in [0, 2\pi]$), und man sucht nach dem Maximum und Minimum der resultierenden Funktion einer Variable, einschließlich der Endpunkte des Intervalls.
- Fügen Sie die Eckpunkte der Grenzwert, wo zwei Stücke treffen.
- Berechnen $f$ an allen gefundenen Punkten. Der größte Wert ist das absolute Maximum und der kleinste ist das absolute Minimum.

Der **extreme Wert Satz** garantiert, dass das Maximum und Minimum vorhanden sind, so dass der Vergleich einer endlichen Anzahl von Werten sie identifiziert. Wenn der Satz nicht gebunden ist, kann der Schluss fehlschlagen. Zum Beispiel $f(x, y) = x + y$ ist stetig am geschlossenen Satz $\{(x, y) : x \geq 0,\ y \geq 0\}$ und hat kein Maximum, weil $f(t, t) = 2t$ ohne Bindung wächst.
:::

:::esempio{titolo="Globale Extremwerte auf einem Dreieck"}
Wir suchen nach dem absoluten Maximum und Minimum von $f(x, y) = x^2 + y^2 - 2x - 4y$ auf dem Dreieck $T$ mit Eckpunkten $(0, 0)$, $(4, 0)$ und $(0, 4)$, das heißt, dem Satz $x \geq 0$, $y \geq 0$, $x + y \leq 4$. Das Dreieck ist geschlossen und beschränkt und $f$ ist stetig, so dass die Extrema durch den Extremwertsatz existieren.

Das System $f_x = 2x - 2 = 0$, $f_y = 2y - 4 = 0$ gibt den Punkt $(1, 2)$, Innenausstattung, weil $1 + 2 < 4$, mit $f(1, 2) = -5$. Auf den drei Seiten erhält man Funktionen einer Variablen:
$$
\begin{aligned}
y = 0,\ x \in [0, 4]: &\quad f = x^2 - 2x, \ \text{ minimal bei } x = 1, \\[6pt]
x = 0,\ y \in [0, 4]: &\quad f = y^2 - 4y, \ \text{ minimal bei } y = 2, \\[6pt]
y = 4 - x,\ x \in [0, 4]: &\quad f = 2x^2 - 6x, \ \text{ minimal bei } x = \frac{3}{2} .
\end{aligned}
$$
Die Kandidaten sind daher die Punkte $(1, 2)$, $(1, 0)$, $(0, 2)$, $\left( \dfrac{3}{2}, \dfrac{5}{2} \right)$ und die Eckpunkte, mit Werten
$$
-5, \quad -1, \quad -4, \quad -\frac{9}{2}, \qquad f(0, 0) = 0, \quad f(4, 0) = 8, \quad f(0, 4) = 0 .
$$
Das **absolute Minimum**ist $-5$, an der Innenstelle $(1, 2)$; das**absolute Maximum** ist $8$, am Scheitel $(4, 0)$.

::grafico{poligoni="0,0 4,0 0,4" punti="1,2,pieno,minimo;4,0,pieno,massimo;1,0,vuoto;0,2,vuoto;1.5,2.5,vuoto" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 legenda=0 titolo="Dreieck $T$ mit den Kandidaten für Extrema, dem inneren stationären Punkt $(1, 2)$, den Minima auf den Seiten $(1, 0)$, $(0, 2)$ und $\left( \dfrac{3}{2}, \dfrac{5}{2} \right)$ sowie der Ecke $(4, 0)$"}

:::

## Gleichungsnebenbedingungen und Substitutionsverfahren

:::definizione{#estremo-vincolato titolo="Extremwert unter Nebenbedingungen"}
$f$ und $g$ werden Funktionen von zwei Variablen. Die **Konstraint** $g(x, y) = 0$ bestimmt eine Reihe von Punkten der Ebene, in der Regel eine Kurve. Ein Punkt $P_0$ der Bindung ist ein **maximal gebundener Punkt** von $f$, wenn es eine $B$-Scheibe von $P_0$ gibt, die $f(x, y) \leq f(P_0)$ für jede $(x, y) \in B$ entspricht, die $g(x, y) = 0$ erfüllt; ebenso wird der Mindest gebundene Punkt definiert. Die Werte von $f$ * nur* mit den Werten der Bindung werden dann verglichen. Zum Beispiel $f(x, y) = x + y$ hat keine stationären Punkte, aber auf dem Kreis $x^2 + y^2 = 2$ hat es maximal $2$ bei $(1, 1)$, weil durch die Ungleichung $(x - y)^2 \geq 0$ haben wir $(x + y)^2 \leq 2(x^2 + y^2) = 4$. Probleme der wirtschaftlichen Wahl mit einem festen Einkommen oder Kosten sind solche Probleme.
:::

:::osservazione{#metodo-di-sostituzione titolo="Substitutionsverfahren"}
Wenn eine Variable in Abhängigkeit von der anderen, z.B. $y = h(x)$ mit $x$ in einem Intervall $I$, aus der Beschränkung gewonnen werden kann, wird das eingeschränkte Problem zur Untersuchung der Funktion einer Variablen
$$
\varphi(x) = f(x, h(x)), \qquad x \in I ,
$$
mit den Methoden aus dem Kapitel über Ableitungen, Grenzfunktionen und Elastizität. Das gleiche gilt, wenn die Bindung mit einem Parameter wie dem Kreis $x = r\cos t$, $y = r\sin t$ beschrieben wird. Es wird das Minimum von $f(x, y) = x^2 + y^2$ auf der Geraden $x + 2y = 5$. Aus der Federung $x = 5 - 2y$ und somit
$$
\varphi(y) = (5 - 2y)^2 + y^2 = 5y^2 - 20y + 25,
\qquad
\varphi'(y) = 10y - 20 .
$$
Die Ableitung verschwindet bei $y = 2$, ist negativ vor und positiv nach, so $y = 2$ ist, wo $\varphi$ erreicht sein absolutes Minimum. Der eingeschränkte Minimalpunkt ist $(1, 2)$, mit $f(1, 2) = 5$; es gibt kein Maximum, weil $\varphi(y) \to +\infty$ als $y \to \pm\infty$. Da $x^2 + y^2$ das Quadrat des Abstandes von $(x, y)$ vom Ursprung ist, beträgt der Abstand der Linie vom Ursprung $\sqrt{5}$.

::grafico{f="(5-x)/2" curve="sqrt(5)*cos(t),sqrt(5)*sin(t),0,6.29" punti="1,2,pieno" xmin=-3 xmax=5 ymin=-3 ymax=4 uguale=1 legenda="x + 2y = 5;x^2 + y^2 = 5" titolo="Unter der Nebenbedingung $x + 2y = 5$ liegt das Minimum von $x^2 + y^2$ im Punkt $(1, 2)$, wo die Niveaulinie $x^2 + y^2 = 5$ die Gerade berührt"}

:::

## Lagrange-Multiplikatoren

:::richiamo{titolo="Ableitung entlang einer Kurve"}
Lassen $f$ stetige partielle Ableitungen haben und $x(t)$, $y(t)$ differenzierbar sein. Dann ist die Funktion $\varphi(t) = f(x(t), y(t))$ differenzierbar und
$$
\varphi'(t) = f_x(x(t), y(t))\,x'(t) + f_y(x(t), y(t))\,y'(t) = \nabla f(x(t), y(t)) \cdot (x'(t), y'(t)) .
$$
:::

::::teorema{#moltiplicatori-di-lagrange titolo="Satz über Lagrange-Multiplikatoren"}
Lassen $f$ und $g$ stetige partielle Ableitungen auf einem offenen Satz haben, der die Beschränkung $g(x, y) = 0$ enthält, und lassen $P_0$ einen maximalen oder minimalen Punkt von $f$ auf der Beschränkung sein. Wenn $\nabla g(P_0) \neq (0, 0)$, dann gibt es eine reelle Zahl $\lambda$, genannt **Lagrange Multiplikator**, so dass
$$
\nabla f(P_0) = \lambda\,\nabla g(P_0) .
$$
Das Theorem gibt eine *notwendige* Bedingung für eingeschränkte Extrema, die nicht die Lösung der Einschränkung für eine Variable erfordert. Die Punkte der Beschränkung, bei denen $\nabla g = (0, 0)$ getrennt zu prüfen ist. Für $f(x, y) = x + y$ und $g(x, y) = x^2 + y^2 - 2$ ist die Bedingung $(1, 1) = \lambda\,(2x, 2y)$, also $x = y = \dfrac{1}{2\lambda}$, und auf die Einschränkung erhält man die Punkte $(1, 1)$ und $(-1, -1)$, wo $f$ $2$ und $-2$ entspricht.

:::dimostrazione
Der Beweis parametrisiert die Einschränkung durch eine Kurve und wendet Fermat's Satz auf die resultierende Funktion einer Variable an. Da $\nabla g(P_0) \neq (0, 0)$, der Satz über implizite Funktionen (Dini's Theorem, diskutiert im Kapitel über implizite Funktionen in Mathematical Analysis 2) gewährleistet, dass in der Nähe von $P_0$ die Punkte der Beschränkung bilden eine Kurve $\big( x(t), y(t) \big)$, mit $t$ in einem offenen Intervall mit $0$, differenzierbar, mit $\big( x(0), y(0) \big) = P_0$ und Tangenten Vektor $\vec{v} = \big( x'(0), y'(0) \big) \neq (0, 0)$.

Die Funktion $\varphi(t) = f(x(t), y(t))$ hat ein lokales Maximum oder Minimum bei $t = 0$, weil $P_0$ ein Extrem von $f$ auf die Einschränkung ist. Mit Fermat's Theorem $\varphi'(0) = 0$ und mit der Ableitung entlang einer Kurve bedeutet dies $\nabla f(P_0) \cdot \vec{v} = 0$. Außerdem $g(x(t), y(t)) = 0$ für jeden $t$, so dass seine Ableitung ist auch Null, und bei $t = 0$ gibt es $\nabla g(P_0) \cdot \vec{v} = 0$. Die Vektoren der Ebene senkrecht zum Nicht-Null-Vektor $\vec{v}$ liegen alle auf einer Linie durch den Ursprung, daher sind $\nabla f(P_0)$ und $\nabla g(P_0)$ parallel. Da $\nabla g(P_0) \neq (0, 0)$ gibt es $\lambda$ mit $\nabla f(P_0) = \lambda\,\nabla g(P_0)$.
:::
::::

:::definizione{#funzione-lagrangiana titolo="Lagrange-Funktion"}
Die **Lagrangische Funktion** zur Bestimmung von Extrema von $f$ mit der Einschränkung $g = 0$ ist die Funktion von drei Variablen
$$
\mathcal{L}(x, y, \lambda) = f(x, y) - \lambda\,g(x, y) .
$$
Die Einstellung ihrer partielle Ableitungen gleich Null gibt sowohl die Bedingung des Lagrange Multiplikator Theorem und die Beschränkung:
$$
\begin{cases}
\mathcal{L}_x = f_x - \lambda\,g_x = 0 \\[4pt]
\mathcal{L}_y = f_y - \lambda\,g_y = 0 \\[4pt]
\mathcal{L}_\lambda = -g(x, y) = 0
\end{cases}
$$
Die Lösungen des Systems sind die Kandidatenpunkte. Wenn die Beschränkung geschlossen und beschränkt ist, wie ein Kreis oder eine Ellipse, existiert das Extrema durch den extremen Wertsatz, und sie werden durch den Vergleich der Werte von $f$ an den Kandidaten und an den Punkten der Beschränkung mit $\nabla g = (0, 0)$ gefunden. Eine Möglichkeit, das System zu lösen, ist, $\lambda$ von den ersten beiden Gleichungen zu erhalten und die resultierenden Ausdrücke gleichzusetzen.
:::

:::esempio{titolo="Maximum und Minimum von xy auf einem Kreis"}
Wir suchen nach dem Extrema von $f(x, y) = xy$ auf dem Kreis $x^2 + y^2 = 8$. Mit $g(x, y) = x^2 + y^2 - 8$ ist das Lagrange System
$$
\begin{cases}
y = 2\lambda x \\[4pt]
x = 2\lambda y \\[4pt]
x^2 + y^2 = 8
\end{cases}
$$
Die zweite Gleichung in die erste zu ersetzen, ergibt $y = 4\lambda^2 y$. Wenn $y = 0$, die zweite Gleichung würde geben $x = 0$, und der Ursprung nicht auf der Beschränkung liegen; so $y \neq 0$ und $\lambda^2 = \dfrac{1}{4}$. Für $\lambda = \dfrac{1}{2}$ haben wir $x = y$, und die Beschränkung gibt $2x^2 = 8$, das heißt, die Punkte $(2, 2)$ und $(-2, -2)$, wo $f = 4$. Für $\lambda = -\dfrac{1}{2}$ haben wir $x = -y$, mit den Punkten $(2, -2)$ und $(-2, 2)$, wo $f = -4$. Der Gradient $\nabla g = (2x, 2y)$ verschwindet nur am Ursprung, was nicht auf der Beschränkung liegt. Der Kreis ist geschlossen und beschränkt, daher ist das beschränkt **maximal**$4$ und das**minimum** $-4$.
:::

:::osservazione{#interpretazione-geometrica titolo="Geometrische Deutung"}
Durch den Satz auf der Steigung und Ebene Kurven, die in dem Kapitel über Funktionen von zwei Variablen abgedeckt, ist der Gradient von $f$ an einem Punkt senkrecht zur Ebene Kurve von $f$ durch diesen Punkt. Das gleiche gilt für $\nabla g$ und die Beschränkung, die die Niveaulinie $0$ von $g$ ist. Die Bedingung $\nabla f(P_0) = \lambda\,\nabla g(P_0)$ besagt dann, dass bei $P_0$ die Niveaulinie von $f$ und die Beschränkung die gleiche senkrechte Linie haben, also die gleiche Tangente. Daher ist bei einem eingeschränkten Extrem die Niveaulinie von $f$ **tangent zur Beschränkung**. An einem Punkt, an dem die Niveaulinie die Constraint überquert, sondern an einem Punkt, an dem sich die Constraint auf die eine Seite bewegt und auf die andere geht von größeren Werten von $f$ zu kleineren Werten, und der Punkt ist kein Extremum.

::grafico{f="4/x" curve="sqrt(8)*cos(t),sqrt(8)*sin(t),0,6.29" vettori="2,2,4,4,∇f" punti="2,2,pieno;-2,-2,pieno" xmin=-5 xmax=5 ymin=-5 ymax=5 uguale=1 legenda="xy = 4;x^2 + y^2 = 8" titolo="In den Maximalpunkten $(2, 2)$ und $(-2, -2)$ berührt die Niveaulinie $xy = 4$ den Kreis $x^2 + y^2 = 8$ und $\nabla f(2, 2) = (2, 2)$ steht senkrecht auf beiden"}

:::

:::attenzione
Die Voraussetzung $\nabla g(P_0) \neq (0, 0)$ des Lagrange Multiplikator Theorems kann nicht weggelassen werden. Auf der Kurve $y^2 - x^3 = 0$, die eine Spitze am Ursprung hat, haben wir $x^3 = y^2 \geq 0$, das heißt $x \geq 0$, also $f(x, y) = x$ hat mindestens $0$ an der Stelle $(0, 0)$. Das Lagrange-Gleichungssystem
$$
\begin{cases}
1 = -3\lambda x^2 \\[4pt]
0 = 2\lambda y \\[4pt]
y^2 = x^3
\end{cases}
$$
haben *keine* Lösungen. Tatsächlich erfordert die erste Gleichung $\lambda \neq 0$ und $x \neq 0$, die zweite dann gibt $y = 0$, und die Beschränkung gibt $x = 0$, was dem ersten widerspricht. Das Minimum liegt am Ursprung, wo $\nabla g = (-3x^2, 2y) = (0, 0)$, und deshalb müssen die Punkte mit Null-Beschränkung Gradient immer den Kandidaten hinzugefügt werden.

::grafico{curve="t^2,t^3,-1.4,1.4" vettori="0,0,1,0,∇f" punti="0,0,pieno" xmin=-2 xmax=4 ymin=-3 ymax=3 uguale=1 legenda="y^2 = x^3" titolo="Auf der Kurve $y^2 = x^3$ hat die Funktion $f(x, y) = x$ ihr Minimum an der Spitze $(0, 0)$. Dort gilt $\nabla g = (0, 0)$ und die Lagrange-Bedingung ist nicht erfüllt"}

:::

## Ökonomische Anwendungen

:::esempio{#profitto-due-beni titolo="Gewinnmaximum bei zwei Gütern"}
Ein Unternehmen im perfekten Wettbewerb produziert zwei Güter in Mengen von $q_1$ und $q_2$, die zu Preisen von $40$ und $50$ Euro verkauft werden, zu Kosten von $C(q_1, q_2) = q_1^2 + q_1 q_2 + q_2^2$. Der Gewinn ist Umsatz minus Kosten,
$$
\pi(q_1, q_2) = 40\,q_1 + 50\,q_2 - q_1^2 - q_1 q_2 - q_2^2 .
$$
In der ersten Bestellung ist der Preis jedes Gutes gleich seinen Grenzkosten.
$$
\begin{cases}
\pi_{q_1} = 40 - 2q_1 - q_2 = 0 \\[4pt]
\pi_{q_2} = 50 - q_1 - 2q_2 = 0
\end{cases}
\iff
\begin{cases}
q_1 = 10 \\[4pt]
q_2 = 20
\end{cases}
$$
Der Hessische ist konstant, $H = \begin{pmatrix} -2 & -1 \\ -1 & -2 \end{pmatrix}$, mit $\det H = 3 > 0$ und $\pi_{q_1 q_1} = -2 < 0$, also durch den **Hessischen Test** ist der Punkt ein maximaler Punkt. Der maximale Gewinn beträgt $\pi(10, 20) = 400 + 1000 - 100 - 200 - 400 = 700$ Euro. Das Glied $q_1 q_2$ in den Kosten macht die beiden Entscheidungen abhängig; ohne ihn würde jedes Gut allein studiert werden, wie im Thema Kurvenskizze und Optimierung.
:::

:::definizione{#problema-del-consumatore titolo="Haushaltsproblem"}
Ein Verbraucher mit Einkommen $m$ kauft $x$ und $y$ von zwei Waren zu Preisen $p_1$ und $p_2$, und seine Präferenzen werden durch eine Funktion $U(x, y)$ Gebrauchtwagen beschrieben. Die **Haushaltsproblem** ist
$$
\max\, U(x, y) \qquad \text{unter der Budgetrestriktion} \qquad p_1 x + p_2 y = m, \quad x, y > 0 .
$$
Die ersten beiden Lagrange Multiplikatorgleichungen sind $U_x = \lambda p_1$ und $U_y = \lambda p_2$, und teilen sie gibt
$$
\frac{U_x}{U_y} = \frac{p_1}{p_2} ,
$$
Das heißt, bei optimaler Wahl entspricht die **marginale Substitutionsrate** dem Preisverhältnis. Geometrisch gesehen ist die Gleichgültigkeitskurve tangent zur Haushaltslinie. Der Multiplikator $\lambda$ wird als **marginaler Nutzen des Einkommens** bezeichnet. Tatsächlich beweist man, dass $\lambda$ die Ableitung des maximalen Nutzens im Vergleich zu $m$ ist, so dass sie misst, wie viel der maximale Nutzen für jeden zusätzlichen Euro des Einkommens steigt.
:::

:::esempio{titolo="Optimale Wahl bei der Nutzenfunktion xy"}
$U(x, y) = xy$, mit $p_1 = 2$, $p_2 = 4$ und $m = 80$ Euro. Das Lagrange-System ist
$$
\begin{cases}
y = 2\lambda \\[4pt]
x = 4\lambda \\[4pt]
2x + 4y = 80
\end{cases}
$$
Die ersten beiden Gleichungen geben $x = 2y$, und die Beschränkung wird $8y = 80$, also $y = 10$, $x = 20$ und $\lambda = 5$. Der maximale Nutzen ist $U(20, 10) = 200$. Mit dem gleichen Verfahren und einem willkürlichen Einkommen $m$ findet man $x = \dfrac{m}{4}$, $y = \dfrac{m}{8}$, also ist das maximale Nutzen $\dfrac{m^2}{32}$, und seine Ableitung bei $m = 80$ gleich $\dfrac{80}{16} = 5 = \lambda$. Auf der Beschränkung, mit $x, y > 0$, ist den Nutzen $x \cdot \dfrac{80 - 2x}{4}$ eine Parabel, die nach unten öffnet, daher ist der Punkt, der gefunden wird, der Maximum.

::grafico{f="20-x/2+0*sqrt(x*(40-x));200/x+0*sqrt(x)" punti="20,10,pieno" segmenti="20,0,20,10;0,10,20,10" xmin=-5 xmax=45 ymin=-4 ymax=36 legenda="2x + 4y = 80;xy = 200" titolo="Die Indifferenzkurve $xy = 200$ berührt die Budgetgerade $2x + 4y = 80$ beim optimalen Güterbündel $(20, 10)$"}

:::

:::esempio{#minimo-costo titolo="Kostenminimum eines Unternehmens"}
Ein Unternehmen verwendet Arbeit $L$ und Kapital $K$, bezahlt $w = 2$ und $r = 8$ Euro pro Einheit, mit Produktionsfunktion $Q = \sqrt{LK}$, und will $Q = 4$ Stück zu den Mindestkosten produzieren. Das Problem ist, die Kosten $C = 2L + 8K$ auf dem Isoquant $\sqrt{LK} = 4$ zu minimieren, das heißt $LK = 16$, mit $L, K > 0$. Die Lagrange Multiplikatorgleichungen für die Beschränkung $LK - 16 = 0$ sind
$$
\begin{cases}
2 = \lambda K \\[4pt]
8 = \lambda L \\[4pt]
LK = 16
\end{cases}
$$
Die Trennung der zweiten Gleichung durch die erste ergibt $L = 4K$, und die Beschränkung ergibt $4K^2 = 16$, also $K = 2$, $L = 8$ und die Mindestkosten sind $C = 16 + 16 = 32$ Euro. Die Bedingung $\dfrac{w}{r} = \dfrac{K}{L}$ ist der Sonderfall der allgemeinen Regel, mit der das Verhältnis der Grenzprodukte dem Verhältnis der Faktorpreise entspricht. $K = \dfrac{16}{L}$ gibt $C = 2L + \dfrac{128}{L}$ an, was auf $+\infty$ als $L \to 0^+$ und $L \to +\infty$ neigt, daher ist der Punkt gefunden das Minimum.

::grafico{f="16/x+0*sqrt(x);4-x/4+0*sqrt(x*(16-x))" punti="8,2,pieno" xmin=-2 xmax=18 ymin=-1 ymax=9 nomi="L,K" legenda="LK = 16;2L + 8K = 32" titolo="Die Isoquante $LK = 16$ berührt die Isokostengerade $2L + 8K = 32$ bei der Minimalkostenkombination $(8, 2)$"}

:::
