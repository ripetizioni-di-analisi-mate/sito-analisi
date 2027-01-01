---
titolo: "Analytische Geometrie"
sommario: "Kartesische Koordinaten, Abstand und Mittelpunkt sowie Gleichungen von Geraden, Parabeln, Kreisen, Ellipsen und Hyperbeln."
---

## Kartesische Ebene, Abstand und Mittelpunkt

:::definizione{#coordinate-cartesiane titolo="Kartesische Koordinaten"}
In der **kartesischen Koordinatenebene** sind zwei gerichtete, senkrecht aufeinander stehende Geraden festgelegt, die Koordinatenachsen. Die waagerechte Achse $x$ heißt **Abszissenachse**, die senkrechte Achse $y$ heißt **Ordinatenachse**. Der Schnittpunkt der Achsen heißt **Ursprung** und wird mit $O$ bezeichnet.

Jeder Punkt $P$ in der Ebene wird durch ein geordnetes Paar von reellen Zahlen, seine Koordinaten, geschrieben $P(x; y)$ identifiziert. Die Abszisse $x$ zeigt die horizontale Verschiebung vom Ursprung an, nach rechts, wenn positiv und nach links, wenn negativ. Die Ordinate $y$ zeigt die vertikale Verschiebung an, wenn positiv und negativ. Um $A(3; 2)$ vom Ursprung zu erreichen, bewegen Sie $3$ Einheiten nach rechts und $2$ Einheiten nach oben.

Die Achsen teilen die Ebene in vier **Quadranten**, die gegen den Uhrzeigersinn von oben rechts nummeriert sind. Die Koordinatenzeichen zeigen das Quadranten an: Punkt $B(-2; 3)$ hat negatives und geordnetes Abschüben positiv, also befindet sich es im zweiten Quadranten. Die Punkte der Achse $x$ haben $0$ angeordnet und die Punkte der Achse $y$ haben $0$ swiss.
:::

::grafico{uguale=1 xmin=-5 xmax=5 ymin=-5 ymax=5 punti="3,2,pieno,A;-2,3,pieno,B;-3,-2,pieno,C;2,-3,pieno,D" segmenti="3,0,3,2;0,2,3,2" etichette="1.5,4.2,I Quadrant;-4.7,4.2,II Quadrant;-4.7,-4.4,III Quadrant;1.5,-4.4,IV Quadrant" titolo="Die Punkte $A(3; 2)$, $B(-2; 3)$, $C(-3; -2)$ und $D(2; -3)$ liegen in den vier Quadranten. Die gestrichelten Strecken zeigen die Abszisse und die Ordinate von $A$"}

:::teorema{#distanza-tra-due-punti titolo="Abstand zwischen zwei Punkten"}
Um $A(1; 2)$ bis $B(5; 5)$ zu bekommen, bewegen Sie $5 - 1 = 4$ Einheiten horizontal und $5 - 2 = 3$ Einheiten vertikal. Diese beiden Verschiebungen bilden die Katheten eines rechtwinkligen Dreiecks mit Hypotenuse $AB$. Durch das Pythagoreen-Theorem ist das Quadrat der Hypotenuse die Summe der Quadrate der Katheten, so dass die Länge von $AB$ ist
$$
\sqrt{4^2 + 3^2} = \sqrt{25} = 5.
$$
Dieselbe Argumentation gilt für die beiden Ziffern $A(x_1; y_1)$ und $B(x_2; y_2)$. Die durch $AB$ bezeichnete **Distanz** zwischen ihnen ist
$$
AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}.
$$
Die beiden Unterschiede sind hoch zum Quadrat, also ändert die Reihenfolge, in der die Koordinaten entfernt werden, das Ergebnis nicht. Wenn die beiden Punkte die gleiche Reihenfolge haben, ist der Abstand $|x_2 - x_1|$: zwischen $(-2; 4)$ und $(6; 4)$ der Abstand $8$.
:::

::grafico{uguale=1 xmin=-1 xmax=7 ymin=-1 ymax=6 linee="1,2 5,5" segmenti="1,2,5,2;5,2,5,5" punti="1,2;5,5" etichette="0.45,2.1,A;5.2,5.15,B;2.9,1.5,4;5.2,3.4,3;2.5,3.9,5" titolo="Die Strecke $AB$ ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Kathetenlängen $4$ und $3$. Daher gilt $AB = \sqrt{4^2 + 3^2} = 5$"}

:::teorema{#punto-medio titolo="Mittelpunkt einer Strecke"}
Der **-Mittelpunkt** einer Strecke ist der Punkt auf der Strecke, der von beiden Endpunkten gleich weit entfernt ist. Seine Koordinaten sind die Durchschnittswerte der entsprechenden Koordinaten der Endpunkte $A(x_1; y_1)$ und $B(x_2; y_2)$:
$$
M\left(\frac{x_1 + x_2}{2};\ \frac{y_1 + y_2}{2}\right).
$$
Für $A(1; 2)$ und $B(5; 5)$ beträgt der Mittelpunkt $M\left(3; \dfrac{7}{2}\right)$, weil $\dfrac{1 + 5}{2} = 3$ und $\dfrac{2 + 5}{2} = \dfrac{7}{2}$.

Die gleiche Formel gibt die Koordinaten eines Endpunktes an, wenn der andere Endpunkt und der Mittelpunkt bekannt sind. Wenn $A(2; -1)$ und der Mittelpunkt $M(4; 3)$ ist, erfüllt die Abszisse $x_2$ von $B$ $\dfrac{2 + x_2}{2} = 4$, also $x_2 = 6$. Die Koordinaten $y_2$ erfüllt $\dfrac{-1 + y_2}{2} = 3$, also $y_2 = 7$. Der andere Endpunkt ist $B(6; 7)$.
:::

## Geradengleichung

:::definizione{#equazione-esplicita titolo="Explizite Geradengleichung"}
Ein Taxi kostet eine Pauschalgebühr von $3$ Euro plus $2$ Euro pro Kilometer. Wenn $x$ ist die Strecke in Kilometer und $y$ die Kosten in Euro zurückgelegt, dann $y = 2x + 3$. Alle Punkte $(x; y)$, die diese Gleichung erfüllen, wie $(0; 3)$, $(1; 5)$ und $(2; 7)$, liegen auf einer Geraden.

Jede nichtvertikale Gerade hat eine Gleichung der Form
$$
y = mx + q,
$$
**explizite Gleichung**. Die Zahl $q$ ist die **Angegebene Stelle**: Die Gerade trifft auf die Achse $y$ in Punkt $(0; q)$. Die Zahl $m$ ist der **Steigung** und zeigt $y$ an, wenn $x$ um $1$ erhöht wird. Im Beispiel des Taxis $q = 3$ ist die feste Quote und $m = 2$ ist die Kosten für einen Kilometer.
:::

::grafico{f="2*x+3" xmin=-3 xmax=5 ymin=-2 ymax=12 punti="0,3;1,5;2,7" segmenti="1,5,2,5;2,5,2,7" etichette="1.4,4.1,1;2.15,5.8,2" titolo="Die Gerade $y = 2x + 3$ schneidet die $y$-Achse im Punkt $(0; 3)$. Wenn die Abszisse um $1$ zunimmt, steigt die Ordinate um $2$"}

:::teorema{#appartenenza titolo="Zugehörigkeit eines Punkts zu einer Kurve"}
Ein Punkt liegt auf einer Kurve, wenn und nur, wenn seine Koordinaten die Gleichung der Kurve erfüllen. Dieser Test arbeitet für Geraden und für alle anderen hier untersuchten Kurven.

Punkt $(4; 11)$ gehört zur Gerade $y = 2x + 3$, weil $2 \cdot 4 + 3 = 11$. Der Punkt $(5; 12)$ gehört nicht zu ihr, da $2 \cdot 5 + 3 = 13$ und $13$ von $12$ abweichen. Mit der gleichen Regel wird ein unbekannter Koeffizienten bestimmt: Die Gerade $y = kx - 1$ geht durch $(2; 5)$, wenn $5 = 2k - 1$, d. h. $k = 3$.
:::

:::teorema{#coefficiente-angolare titolo="Steigung aus zwei Punkten"}
Die Steigung der Geraden durch zwei Punkte $A(x_1; y_1)$ und $B(x_2; y_2)$ mit $x_1 \neq x_2$ ist das Verhältnis der vertikalen Änderung zur horizontalen Änderung:
$$
m = \frac{y_2 - y_1}{x_2 - x_1}.
$$
Für $A(2; 1)$ und $B(6; 3)$ erhalten wir $m = \dfrac{3 - 1}{6 - 2} = \dfrac{2}{4} = \dfrac{1}{2}$. Zwei verschiedene Punkte auf dieser Linie geben das gleiche Verhältnis.

Das Schild $m$ sagt uns, wie die Linie von links nach rechts verläuft.

- Wenn $m > 0$ die Gerade ist **wachsen**: Wenn $x$ steigt, steigt sie auch $y$.
- Wenn $m < 0$ die Gerade ist **dezentriert**: Wenn $x$ steigt, sinkt $y$.
- Wenn $m = 0$, die Linie ist horizontal und seine Gleichung ist $y = q$.

Eine gerade **vertikal** hat Gleichung $x = h$, weil alle Punkte die gleiche Abszisse $h$ haben. Für eine vertikale Gerade ist die Steigung nicht definiert, da in der Formel der Nenner $x_2 - x_1$ Null ist.
:::

:::definizione{#equazione-implicita titolo="Implizite Geradengleichung"}
Jede Linie in der Ebene, einschließlich einer vertikalen Geraden, hat eine Gleichung der Form
$$
ax + by + c = 0,
$$
wo $a$ und $b$ nicht beide gleich Null sein können. Das ist die **implicit Form** der Gleichung. Wenn $b \neq 0$, lösen für $y$, um die Neigung-Intercept-Form zu erhalten:
$$
y = -\frac{a}{b}\,x - \frac{c}{b}, \qquad m = -\frac{a}{b}, \qquad q = -\frac{c}{b}.
$$
Für die Linie $2x + 5y - 10 = 0$ ergibt das Umordnen $5y = -2x + 10$, also $y = -\dfrac{2}{5}x + 2$. Die Steigung ist $-\dfrac{2}{5}$ und das y-Intercept ist $2$.

Um die Abhöre zu finden, setzen Sie jede Koordinateneinheit auf Null. Mit $y = 0$ erhalten Sie $x = 5$, dann trifft die Gerade auf die Achse $x$ in $(5; 0)$. Mit $x = 0$ erhalten Sie $y = 2$, dann trifft er die Achse $y$ in Punkt $(0; 2)$.
:::

:::teorema{#retta-per-due-punti titolo="Gerade durch einen Punkt und Gerade durch zwei Punkte"}
Die Linie durch den Punkt $P(x_0; y_0)$ mit Steigung $m$ hat Gleichung
$$
y - y_0 = m\,(x - x_0).
$$
Die Gleichung wird dadurch errechnet, dass der Steigung zwischen $P$ und einem anderen Punkt $(x; y)$ der Geraden, d. h. $\dfrac{y - y_0}{x - x_0}$, $m$ beträgt. Für $P(2; 1)$ und $m = 3$ man erhält $y - 1 = 3(x - 2)$, d.h $y = 3x - 5$.

Bei zwei Punkten mit unterschiedlichen horizontalen Koordinaten berechnen Sie zunächst $m$, dann verwenden Sie beide Punkte in der Punkt-Abschlag-Gleichung. Für $A(1; 4)$ und $B(3; -2)$ erhalten wir
$$
\begin{aligned}
m &= \frac{-2 - 4}{3 - 1} = -3\\[6pt]
y - 4 &= -3(x - 1)\\[6pt]
y &= -3x + 7
\end{aligned}
$$
Die Koordinaten von $B$ erfüllen diese Gleichung, weil $-3 \cdot 3 + 7 = -2$. Wenn zwei verschiedene Punkte die gleiche horizontale Koordinaten $h$ haben, ist die Linie vertikal und ihre Gleichung $x = h$.
:::

## Parallele, senkrechte und sich schneidende Geraden

:::teorema{#rette-parallele-e-perpendicolari titolo="Parallele und senkrechte Geraden"}
Betrachten Sie zwei deutliche nichtvertikale Geraden mit Steigungen $m$ und $m'$. Das Symbol $m'$ wird mit "m prime" bezeichnet.

- Die beiden Linien sind **parallel** wenn und nur wenn $m = m'$.
- Wenn keine Linie parallel zu den Achsen ist, das heißt, wenn $m \neq 0$ und $m' \neq 0$, sind die beiden Linien **senkrecht** wenn und nur wenn $m \cdot m' = -1$, d.h. $m' = -\dfrac{1}{m}$.

Zwei parallele Geraden haben die gleiche Neigung wie die Achse $x$, so dass sie den gleichen Steigung haben: $y = 2x + 1$ und $y = 2x - 4$ sind parallel. Der Steigung eines senkrechten Winkels ist das Gegenteil von dem, was sich gegenseitig unterscheidet. Die geraden Geraden, die senkrecht zu $y = 2x + 1$ liegen, haben einen Steigung von $-\dfrac{1}{2}$, und eine davon ist $y = -\dfrac{1}{2}x + 3$. Eine horizontale und eine vertikale Gerade sind senkrecht zueinander.

Um die Rechtsform zu ermitteln, wenden Sie den Pythagoreensatz auf das Dreieck mit Eckpunkten am Ursprung und auf die Punkte $(1; m)$ und $(1; m')$ auf den Linien $y = mx$ bzw. $y = m'x$ an.
:::

:::teorema{#intersezione-di-due-rette titolo="Schnitt zweier Geraden"}
Der zwei gerade Punkt hat Koordinaten, die beide Gleichungen erfüllen, also wird das System der beiden Gleichungen gelöst. Um den Schnittpunkt der Geraden $y = x + 1$ und $y = -2x + 10$ zu finden, lösen Sie das System
$$
\begin{cases} y = x + 1\\ y = -2x + 10 \end{cases}
$$
Die rechte Seite gleicht $x + 1 = -2x + 10$, also $3x = 9$ und $x = 3$. Die Substitution in die erste Gleichung ergibt $y = 4$. Die beiden Linien treffen sich unter Punkt $(3; 4)$.

Für zwei nichtvertikale Geraden hängt die Anzahl der Schnittpunkte von ihren Hängen und y-Intercepts ab.

- Wenn $m \neq m'$, die Linien **intersect** an genau einem Punkt.
- Wenn $m = m'$ und $q \neq q'$ sind die Linien deutlich und parallel, so dass das System keine Lösung hat.
- Wenn $m = m'$ und $q = q'$, beide Gleichungen die gleiche Zeile darstellen.

Für mehr über die Lösung von Gleichungssystemen, siehe das Kapitel über Gleichungen.
:::

:::teorema{#distanza-punto-retta titolo="Abstand eines Punktes von einer Geraden"}
Die **Abstand** eines Punkts $P$ von einer Geraden ist die Länge der Strecke, das von $P$ beginnt und senkrecht auf der Geraden ankommt. Für den Punkt $P(x_0; y_0)$ und die Linie $ax + by + c = 0$ ist die Entfernung
$$
d = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}.
$$
Um den Zähler zu finden, ersetzen Sie die Koordinaten von $P$ in die linke Seite der Gleichung und nehmen Sie den Betrag. Der Nenner ist die Quadratwurzel der Summe der Quadrate der Koeffizienten $x$ und $y$. Für der Punkt $P(2; 3)$ und die Linie $3x + 4y - 8 = 0$ erhalten wir
$$
d = \frac{|3 \cdot 2 + 4 \cdot 3 - 8|}{\sqrt{3^2 + 4^2}} = \frac{10}{5} = 2.
$$
Die Formel gilt für die Gleichung in impliziter Form, so dass die Linie $y = 2x + 1$ zuerst als $2x - y + 1 = 0$ geschrieben wird. Für eine horizontale Gerade $y = k$ ist der Abstand von $P$ $|y_0 - k|$, für eine vertikale Gerade $x = h$ $|x_0 - h|$.
:::

::grafico{f="2-0.75*x" legenda="3x + 4y - 8 = 0" uguale=1 xmin=-2 xmax=5 ymin=-1 ymax=5 punti="2,3;0.8,1.4" segmenti="2,3,0.8,1.4" etichette="2.15,3.15,P;0.35,1.15,H;1.65,2.0,d = 2" titolo="Der Abstand von $P(2; 3)$ zur Geraden $3x + 4y - 8 = 0$ ist die Länge der Strecke $PH$, die senkrecht auf der Geraden steht"}

:::teorema{#area-del-triangolo titolo="Dreiecksfläche bei gegebenen Eckpunkten"}
Die Fläche eines Dreiecks ist halb so groß wie die eines Sockels und dessen Höhe. In der kartesischen Ebene ist die Basis der Abstand zwischen zwei Eckpunkten und die Höhe der Abstand des dritten Eckpunktes von der Geraden, die durch die ersten beiden.

Wenn eine Seite parallel zu einer Achse ist, lesen Sie die Basis und die Höhe direkt von den Koordinaten aus. Im Dreieck mit Eckpunkten $A(0; 0)$, $B(4; 0)$ und $C(1; 3)$ liegt die Basis $AB$ auf der $x$-Achse und hat eine Länge von $4$. Die Höhe ist die vertikale Koordinaten von $C$, nämlich $3$, so dass die Fläche $\dfrac{4 \cdot 3}{2} = 6$ ist.

Im Dreieck mit den Eckpunkten $A(0; 1)$, $B(4; 4)$ und $C(3; -2)$ ist keine Seite parallel zu beiden Achsen. Die Basis hat eine Länge von $AB = \sqrt{4^2 + 3^2} = 5$. Die Linie durch $AB$ hat Steigung $\dfrac{3}{4}$ und y-Intercept $1$, also ist ihre Gleichung $y = \dfrac{3}{4}x + 1$, oder äquivalent $3x - 4y + 4 = 0$. Die Höhe $h$ ist der Abstand von $C$ zu dieser Linie:
$$
h = \frac{|3 \cdot 3 - 4 \cdot (-2) + 4|}{\sqrt{3^2 + 4^2}} = \frac{21}{5}, \qquad \text{Fläche} = \frac{1}{2} \cdot 5 \cdot \frac{21}{5} = \frac{21}{2}.
$$
:::

## Parabel

:::definizione{#parabola titolo="Parabel mit senkrechter Achse"}
Die Punkte, die $y = x^2$, einschließlich $(-2; 4)$, $(-1; 1)$, $(0; 0)$, $(1; 1)$ und $(2; 4)$, befriedigen, bilden eine **Parabel**. Gegenüber liegenden horizontalen Koordinaten gibt die gleiche vertikale Koordinaten, so dass diese Kurve symmetrisch um die $y$-Achse ist.

Im Allgemeinen hat eine Parabel mit einer vertikalen Achse eine Gleichung der Form
$$
y = ax^2 + bx + c, \qquad a \neq 0.
$$
Die Kurve ist symmetrisch um eine vertikale Gerade, die **Achse** der Parabel genannt wird. Der Punkt, an dem die Parabel ihre Achse trifft, ist der **vertex**. Das Zeichen $a$ bestimmt seine **Konkavität**.

- Wenn $a > 0$, die Parabel nach oben öffnet und sein Wirbel der niedrigste Punkt auf der Kurve ist.
- Wenn $a < 0$, die Parabel nach unten öffnet und sein Wirbel der höchste Punkt auf der Kurve ist.

Die Parabel $y = 3x^2 - x + 2$ öffnet sich nach oben, während $y = -x^2 + 5$ nach unten öffnet.
:::

:::teorema{#vertice-e-asse titolo="Scheitelpunkt und Achse der Parabel"}
Der Wirbel $V$ der Parabel $y = ax^2 + bx + c$ hat eine horizontale Koordinaten
$$
x_V = -\frac{b}{2a},
$$
und die Achse ist die vertikale Gerade $x = -\dfrac{b}{2a}$. Um die vertikale Koordinaten $y_V$ zu finden, ersetzen Sie $x_V$ in die Gleichung der Parabel. Für $y = x^2 - 4x + 3$ erhalten wir $x_V = -\dfrac{-4}{2 \cdot 1} = 2$ und $y_V = 2^2 - 4 \cdot 2 + 3 = -1$, also ist der Scheitelpunkt $V(2; -1)$ und die Achse $x = 2$.

Die Formel folgt der Symmetrie. Die Punkte der Parabel mit ordinierter $c$ entsprechen $ax^2 + bx = 0$, das heißt $x(ax + b) = 0$, so haben sie $0$ und $-\dfrac{b}{a}$ sics. Die Achse geht zwischen diesen beiden Punkten auf halbem Weg, also hat sie $-\dfrac{b}{2a}$ swiss.

Die Ordinate des Scheitelpunkts ist der kleinste Wert von $y$ wenn $a > 0$ und der Höchstwert, wenn $a < 0$. Wenn die Einnahmen eines Unternehmens in Euro $R = -x^2 + 40x$ betragen, wo $x$ der Verkaufspreis in Euro ist, beträgt die maximale Rendite $x = -\dfrac{40}{2 \cdot (-1)} = 20$ und ist $-20^2 + 40 \cdot 20 = 400$ Euro wert.
:::

:::teorema{#intersezioni-con-gli-assi titolo="Achsenschnittpunkte der Parabel"}
Die Parabel $y = ax^2 + bx + c$ trifft auf die $y$-Achse bei $(0; c)$, wie wir bei Einstellung $x = 0$ sehen.

Um die Schnittpunkte mit der $x$-Achse zu finden, setzen Sie $y = 0$ und lösen Sie die quadratische Gleichung $ax^2 + bx + c = 0$. Die Anzahl der Lösungen hängt von der **Diskriminierungsform ab** $\Delta = b^2 - 4ac$, die im Kapitel über Gleichungen behandelt wird. Der Buchstabe $\Delta$ wird als "delta" bezeichnet.

- Wenn $\Delta > 0$, die Parabel die $x$-Achse an zwei Punkten erfüllt.
- Wenn $\Delta = 0$, die Parabel trifft die $x$-Achse nur an seinem Scheitel.
- Wenn $\Delta < 0$, die Parabel nie die $x$-Achse trifft.

Für $y = x^2 - 4x + 3$ ist der Schnittpunkt mit der $y$-Achse $(0; 3)$. Die Gleichung $x^2 - 4x + 3 = 0$ hat Diskriminante $16 - 12 = 4$ und Lösungen $x = 1$ und $x = 3$, so dass die Schnittpunkte mit der $x$-Achse $(1; 0)$ und $(3; 0)$ sind.
:::

::grafico{f="x^2-4*x+3" xmin=-1 xmax=5 ymin=-2 ymax=6 asintoti="x=2" punti="2,-1;1,0;3,0;0,3" etichette="2.15,-1.5,V" titolo="Die Parabel $y = x^2 - 4x + 3$ hat den Scheitelpunkt $V(2; -1)$ und die gestrichelte Achse $x = 2$. Sie schneidet die Koordinatenachsen in $(1; 0)$, $(3; 0)$ und $(0; 3)$"}

:::teorema{#parabola-e-retta titolo="Schnittpunkte einer Parabel mit einer Geraden"}
Die Schnittpunkte der Parabel $y = ax^2 + bx + c$ und der Geraden $y = mx + q$ findet man durch Gleichsetzen der rechten Seiten beider Gleichungen. Eine Gleichung zweiten Grades in der Unbekannten $x$ wird erreicht, und seine Diskriminante $\Delta$ bestimmt die Position der Gerade.

- Wenn $\Delta > 0$, die Linie ist ein **secant** und überquert die Parabel an zwei Punkten.
- Wenn $\Delta = 0$, die Linie ist **Tangent** bis zum Parabola an einem einzigen Punkt.
- Wenn $\Delta < 0$, die Linie ist **extern** und trifft nie auf die Parabel.

Für die Parabel $y = x^2$ und die Linie $y = x + 2$ erhalten wir $x^2 = x + 2$ oder $x^2 - x - 2 = 0$. Die Diskriminante ist $1 + 8 = 9$ und die Lösungen sind $x = -1$ und $x = 2$. Diese in die Gleichung der Linie zu ersetzen, ergibt die Schnittpunkte $(-1; 1)$ und $(2; 4)$.

Für die gleiche Parabel und die Linie $y = 2x - 1$ erhalten wir $x^2 - 2x + 1 = 0$, oder $(x - 1)^2 = 0$. Die einzige Lösung ist $x = 1$, also ist die Linie mit $(1; 1)$ tangential zum Parabol.
:::

::grafico{f="x^2;x+2;2*x-1" xmin=-3 xmax=4 ymin=-2 ymax=8 punti="-1,1;2,4;1,1" titolo="Die Gerade $y = x + 2$ schneidet die Parabel $y = x^2$ in den Punkten $(-1; 1)$ und $(2; 4)$. Die Gerade $y = 2x - 1$ ist Tangente im Punkt $(1; 1)$"}

## Kreis

:::definizione{#circonferenza titolo="Kreisgleichung"}
Der **Kreis** mit Zentrum $C$ und Radius $r$ ist der Satz aller Punkte in der Ebene in der Entfernung $r$ von $C$. Punkt $P(x; y)$ ist in der Entfernung $3$ von $C(2; 1)$, wenn $\sqrt{(x - 2)^2 + (y - 1)^2} = 3$. Beidseitig quadrieren gibt die Gleichung des Kreises mit Zentrum $(2; 1)$ und Radius $3$:
$$
(x - 2)^2 + (y - 1)^2 = 9.
$$
Im Allgemeinen hat ein Kreis mit Zentrum $C(x_C; y_C)$ und Radius $r > 0$ Gleichung
$$
(x - x_C)^2 + (y - y_C)^2 = r^2.
$$
Wenn das Zentrum der Ursprung ist, wird die Gleichung $x^2 + y^2 = r^2$.

Die linke Seite ist das Quadrat der Entfernung von Punkt $(x; y)$ vom Zentrum, und der Vergleich mit $r^2$ bestimmt die Position eines Punktes. Der Punkt $(5; 1)$ gehört zum Umfang des Beispiels, weil sie $(5 - 2)^2 + (1 - 1)^2 = 9$. Der Punkt $(3; 2)$ ist in der Innenseite, da $1 + 1 = 2$ weniger als $9$ beträgt. Der Punkt $(6; 3)$ ist außen, da $16 + 4 = 20$ größer als $9$ ist.
:::

:::teorema{#centro-e-raggio titolo="Mittelpunkt und Radius aus der ausmultiplizierten Gleichung"}
Die Quadrate erweitern und alle Terme auf der linken Seite sammeln gibt
$$
x^2 + y^2 + ax + by + c = 0.
$$
Die Begriffe $x^2$ und $y^2$ haben den gleichen Koeffizienten und es gibt keine $xy$ Bezeichnung. Die Mitte und der Radius sind:
$$
C\left(-\frac{a}{2};\ -\frac{b}{2}\right), \qquad r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c}.
$$
Für $x^2 + y^2 - 4x - 2y - 4 = 0$, $a = -4$, $b = -2$ und $c = -4$. Das Zentrum ist $C(2; 1)$ und der Radius $r = \sqrt{4 + 1 + 4} = 3$.

Die Formeln werden durch die Wiederverlegung der beiden Quadrate mit dem sogenannten Verfahren **Vervollständigung des Quadrats** erreicht. Zu den Begriffen $x^2 - 4x$ wird $4$ hinzugefügt, um $(x - 2)^2$ zu erhalten, zu $y^2 - 2y$ wird $1$ hinzugefügt, um $(y - 1)^2$ zu erhalten, und die gleichen Nummern werden dem zweiten Mitglied hinzugefügt.
$$
\begin{aligned}
x^2 - 4x + y^2 - 2y &= 4\\[6pt]
\left(x^2 - 4x + 4\right) + \left(y^2 - 2y + 1\right) &= 4 + 4 + 1\\[6pt]
(x - 2)^2 + (y - 1)^2 &= 9
\end{aligned}
$$
Wenn $x^2$ und $y^2$ einen gemeinsamen nicht-Null-Koeffizienten haben, der nicht $1$ ist, teilen Sie zunächst jeden Term durch diesen Koeffizienten.
:::

:::attenzione
Eine Gleichung der Form $x^2 + y^2 + ax + by + c = 0$ stellt nur einen Kreis dar, wenn $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$. Für $x^2 + y^2 + 2x + 5 = 0$ ergibt sich diese Menge $1 + 0 - 5 = -4$. Die Gleichung ist $(x + 1)^2 + y^2 = -4$ und kein Punkt erfüllt sie, weil eine Summe von Quadraten nicht negativ ist.
:::

:::teorema{#retta-e-circonferenza titolo="Lage einer Geraden zu einem Kreis"}
Um festzustellen, wie eine Linie einem Kreis mit Zentrum $C$ und Radius $r$ entspricht, vergleichen Sie $r$ mit der Entfernung $d$ vom Zentrum zur Geraden.

- Wenn $d < r$, die Linie ist ein **secant** und schneidet den Kreis an zwei Punkten.
- Wenn $d = r$, die Linie ist **Tangent** zum Kreis an einem einzigen Punkt.
- Wenn $d > r$, die Linie ist **extern** und nie trifft den Kreis.

Der Kreis $x^2 + y^2 = 4$ ist zentriert am Ursprung und hat einen Radius $2$. Die Entfernung vom Ursprung zur Geraden $3x + 4y + c = 0$ beträgt $\dfrac{|c|}{5}$. Die Linie $3x + 4y - 5 = 0$ ist eine Sekante, weil $d = 1$. Die Linie $3x + 4y - 10 = 0$ ist tangent, weil $d = 2$. Die Linie $3x + 4y - 15 = 0$ ist extern, weil $d = 3$.
:::

::grafico{f="(5-3*x)/4;(10-3*x)/4;(15-3*x)/4" curve="2*cos(t),2*sin(t),0,6.2832" legenda="3x + 4y - 5 = 0;3x + 4y - 10 = 0;3x + 4y - 15 = 0" uguale=1 xmin=-5 xmax=7 ymin=-5 ymax=6 punti="1.2,1.6" titolo="Der Kreis $x^2 + y^2 = 4$ und die Geraden $3x + 4y - 5 = 0$ (Sekante), $3x + 4y - 10 = 0$ (Tangente) und $3x + 4y - 15 = 0$ (Passante)"}

:::teorema{#tangente-in-un-punto titolo="Tangente in einem Punkt des Kreises"}
Die Tangente zu einem Kreis bei $P$ ist senkrecht zum Radius, der das Zentrum zu $P$ verbindet. Wenn beide Abhänge definiert sind, ist eine der negativen Gegenwert der anderen.

Der Umfang $(x - 1)^2 + (y - 1)^2 = 5$ hat $C(1; 1)$ Zentrum und geht durch $P(3; 2)$, weil $4 + 1 = 5$. Der Radius $CP$ hat die Steigung $\dfrac{2 - 1}{3 - 1} = \dfrac{1}{2}$, also hat die Tangente Steigung $-2$ und geht durch $P$:
$$
y - 2 = -2(x - 3), \qquad \text{also} \qquad y = -2x + 8.
$$
:::

## Ellipse und Hyperbel

:::definizione{#ellisse titolo="Ellipse in Normalform"}
Die Standardgleichung einer **ellipse** zentriert am Ursprung mit Achsen entlang der Koordinatenachsen ist
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a > 0,\ b > 0.
$$
Es ist eine geschlossene Kurve, symmetrisch zu den beiden kartesischen Achsen. Aufstellen $y = 0$ man erhält $x^2 = a^2$, dann trifft die Ellipse die Achse $x$ an den Punkten $(-a; 0)$ und $(a; 0)$. Punkt $x = 0$ ergibt $y^2 = b^2$, dann trifft er die Achse $y$ in den Punkten $(0; -b)$ und $(0; b)$. Diese vier Punkte sind die **vertics**, die Zahlen $a$ und $b$ sind die Längen der **halbachs**.

Die Ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ hat $a = 5$ und $b = 3$, also sind die Eckpunkte $(\pm 5; 0)$ und $(0; \pm 3)$, wo das Symbol $\pm$ "mehr oder weniger" liest. Eine Gleichung wie $9x^2 + 25y^2 = 225$ führt in kanonische Form, indem man die beiden Seiten durch $225$ teilt und die gleiche Ellipse darstellt. Wenn $a = b$ die Gleichung $x^2 + y^2 = a^2$ wird, das heißt, ein Radius von $a$.
:::

::grafico{curve="5*cos(t),3*sin(t),0,6.2832" legenda=0 uguale=1 xmin=-8 xmax=8 ymin=-6 ymax=6 punti="5,0;-5,0;0,3;0,-3" titolo="Die Ellipse $\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1$ mit den Scheitelpunkten $(\pm 5; 0)$ und $(0; \pm 3)$. Die Halbachse auf der $x$-Achse misst $5$ und die auf der $y$-Achse $3$"}

:::definizione{#iperbole titolo="Hyperbel in Normalform"}
Wenn man ein Zeichen in der Ellipsengleichung ändert, erhält man **Hyperbole** in kanonischen Formen:
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad a > 0,\ b > 0.
$$
Die Kurve hat zwei separate **Zweige**. Die Einstellung $y = 0$ gibt $x^2 = a^2$, also sind seine **Vertikale** $(-a; 0)$ und $(a; 0)$. Die Einstellung $x = 0$ gibt $-\dfrac{y^2}{b^2} = 1$, die keine reelle Lösung hat, also trifft die Hyperbel nie auf die $y$-Achse.

Die beiden **asymptote** der Hyperbel sind
$$
y = \frac{b}{a}\,x, \qquad y = -\frac{b}{a}\,x.
$$
Ein Asymptote ist eine Gerade, der die Kurve immer näher kommt, ohne sie zu berühren, wenn man sich vom Ursprung entfernt. Bei $x$, das absolut groß ist, ist der Begriff $1$ im Vergleich zu den beiden anderen nicht zu vernachlässigen, und die Gleichung ist bei $\dfrac{x^2}{a^2} = \dfrac{y^2}{b^2}$, d.h. bei $y = \pm\dfrac{b}{a}x$. Die Hyperbel $\dfrac{x^2}{25} - \dfrac{y^2}{9} = 1$ hat $(\pm 5; 0)$ und $y = \pm\dfrac{3}{5}x$ Asymptotischen Eckpunkte.
:::

::grafico{curve="5/cos(t),3*tan(t),-1.04,4.18" legenda=0 uguale=1 xmin=-10 xmax=10 ymin=-6 ymax=6 segmenti="-10,-6,10,6;-10,6,10,-6" punti="5,0;-5,0" titolo="Die Hyperbel $\dfrac{x^2}{25} - \dfrac{y^2}{9} = 1$ mit den Scheitelpunkten $(\pm 5; 0)$ und den gestrichelten Asymptoten $y = \pm\dfrac{3}{5}x$"}

:::definizione{#iperbole-equilatera titolo="Gleichseitige Hyperbel mit den Asymptoten als Koordinatenachsen"}
Die Gleichung
$$
xy = k, \qquad k \neq 0,
$$
beschreibt eine **rektanguläre Hyperbel**, deren Asymptome die Koordinatenachsen sind. Die Lösung für $y$ gibt $y = \dfrac{k}{x}$ mit $x \neq 0$. Wenn $k > 0$, die Koordinaten haben das gleiche Zeichen und die Zweige liegen im ersten und dritten Quadranten. Wenn $k < 0$, liegen sie im zweiten und vierten Quadranten.

Diese Kurve stellt zwei Größen dar **umgekehrt proportional**, d.h. mit konstantem Produkt. Mit einer festen Ausgaben $120$ Euro, Preis je Einheit $x$ und die gekaufte Menge $y$ erfüllen $xy = 120$: zum Preis von $4$ Euro kaufen $30$ Stück, zum Preis von $8$ Euro kaufen $15$. Die Preisdifferenzierung ist die Hälfte der Menge.
:::

## Eine Kurve an ihrer Gleichung erkennen

:::definizione{#luogo-geometrico titolo="Geometrischer Ort"}
Ein **Geometrischer Ort** ist die Menge aller Punkte der Ebene, die eine bestimmte Eigenschaft erfüllen. Ein Kreis ist der Ort der Punkte in der Entfernung $r$ von seinem Zentrum. In der kartesischen Ebene kann die Eigenschaft als Gleichung in den Unbekannten $x$ und $y$ ausgedrückt werden.

Den Ort der Punkte $P(x; y)$ gleichentscheidend von $A(0; 0)$ und $B(4; 0)$ zu finden, gleicht die Quadrate der beiden Entfernungen aus:
$$
x^2 + y^2 = (x - 4)^2 + y^2.
$$
Das Quadrat zu erweitern ergibt $0 = -8x + 16$, das heißt $x = 2$. Der Ort ist eine vertikale Gerade, genannt **Achse der Strecke** $AB$: die gerade Gerade senkrecht zum Strecke in seinem mittleren Punkt $(2; 0)$.
:::

:::teorema{#riconoscere-la-curva titolo="Von der Gleichung zur Kurve"}
Die Form der Gleichung zeigt die Art der Kurve an.

| Gleichung | Kurven | Lesezeichen |
|---|---|---|
| $ax + by + c = 0$ | Gerade | Steigung $-\dfrac{a}{b}$, wenn $b \neq 0$ |
| $y = ax^2 + bx + c$ | Parabel mit senkrechter Achse | Krümmung und Scheitelpunkt |
| $x^2 + y^2 + ax + by + c = 0$ | Umfang, wenn der Radius existiert | Mitte, Radius |
| $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ | Ellipse | Halbachsen, Scheitelpunkte |
| $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ | Hyperbel | Spitzen, Asymptotische |
| $xy = k$ | gleichseitige Hyperbel | Asymptoten $x = 0$ und $y = 0$ |

Eine Gleichung erster Stufe $x$ und $y$ ist eine Gerade. Wenn $x^2$ und $y$ erstklassig erscheinen, ist die Kurve eine Parabel mit vertikaler Achse. Eine Gleichung der Form $px^2 + qy^2 = s$ mit $s > 0$ wird in kanonische Form gebracht, indem man durch $s$ teilt, und die Kurve hängt von den Koeffizienten $p$ und $q$ ab.

- Wenn $p$ und $q$ positiv und gleich sind, ist die Kurve ein Kreis mit Zentrum am Ursprung.
- Wenn $p$ und $q$ positiv und unterschiedlich sind, ist die Kurve eine Ellipse.
- Wenn $p$ und $q$ gegenüberliegende Zeichen haben, ist die Kurve eine Hyperbel.
:::

:::esempio{titolo="Vier Gleichungen im Vergleich"}
- Die Gleichung $x^2 + y^2 = 9$ stellt einen Kreis mit Zentrum am Ursprung und Radius $3$ dar.
- Die Gleichung $4x^2 + y^2 = 16$ wird zu $\dfrac{x^2}{4} + \dfrac{y^2}{16} = 1$, geteilt durch $16$, und stellt somit eine Ellipse mit Halbachse $2$ auf der Achse $x$ und Halbachse $4$ auf der Achse $y$ dar.
- Die Gleichung $x^2 - y^2 = 9$ wird $\dfrac{x^2}{9} - \dfrac{y^2}{9} = 1$, also stellt sie eine Hyperbel mit den Eckpunkten $(\pm 3; 0)$ und aymptotes $y = \pm x$ dar.
- Die Gleichung $x^2 - y - 9 = 0$ wird $y = x^2 - 9$, so dass die Kurve eine nach oben öffnende Parabel mit Wirbel $(0; -9)$ ist.
:::

## Schnelle Lösungsverfahren für Testfragen

:::esempio{titolo="Antworten durch Einsetzen überprüfen"}
Wenn eine Frage Punkte gibt und Sie fragt, eine Gleichung zu wählen, ersetzen Sie die Koordinaten in jede Option. Für zwei Punkte geht eine Linie durch, dann die richtige Gleichung der Geraden für $(1; 3)$ und $(3; 7)$ Die beiden Punkte sind erfüllt. Die Gleichung $y = 2x + 1$ funktioniert für beide, weil $2 \cdot 1 + 1 = 3$ und $2 \cdot 3 + 1 = 7$.
:::

:::esempio{titolo="Pythagoreische Tripel bei der Abstandsberechnung"}
Die horizontale Verschiebung, vertikale Verschiebung und der Abstand zwischen zwei Punkten bilden oft ein Pythagorean-Dreifach. Zu den üblichen Dreifachen gehören $3, 4, 5$, $5, 12, 13$ und $8, 15, 17$ und deren Vielfaches, wie $6, 8, 10$. Zwischen $A(2; -1)$ und $B(7; 11)$ sind die Verschiebungen $5$ und $12$, so dass der Abstand $13$ ist.
:::

:::esempio{titolo="Steigung aus der impliziten Form"}
Der Steigung der Geraden $ax + by + c = 0$ beträgt $-\dfrac{a}{b}$, also $4x - 6y + 1 = 0$ beträgt $\dfrac{4}{6} = \dfrac{2}{3}$. Eine parallele Gerade hat die gleichen Koeffizienten wie $x$ und $y$, oder Proportionale Koeffizienten: $2x - 3y + 7 = 0$ ist parallel zu der vorhergehenden. Eine senkrechte Gerade wird durch Austausch der beiden Koeffizienten und durch Änderung des Zeichens zu einem von ihnen erreicht: $3x + 2y - 5 = 0$ hat die Steigung $-\dfrac{3}{2}$, und $\dfrac{2}{3} \cdot \left(-\dfrac{3}{2}\right) = -1$.
:::

:::esempio{titolo="Scheitelpunkt aus den Schnittpunkten mit der x-Achse"}
Wenn eine Parabel mit einer vertikalen Achse die $x$-Achse zweimal durchquert, ist die horizontale Koordinaten des Scheitelpunkts das Mittel der beiden Abschnitte. Die Parabel $y = (x - 1)(x - 7)$ trifft auf die $x$-Achse bei $x = 1$ und $x = 7$, also $x_V = \dfrac{1 + 7}{2} = 4$ und $y_V = (4 - 1)(4 - 7) = -9$.
:::

:::esempio{titolo="Dreiecksfläche aus den Koordinaten"}
Die Fläche eines Dreiecks mit den Eckpunkten $(x_1; y_1)$, $(x_2; y_2)$ und $(x_3; y_3)$ ist
$$
\frac{1}{2}\,\bigl|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\bigr|.
$$
Dies folgt durch die Angabe der Basis und Höhe in Bezug auf die Koordinaten und Vereinfachung. Für $A(0; 1)$, $B(4; 4)$ und $C(3; -2)$ bekommen wir $\dfrac{1}{2}\,|0 \cdot 6 + 4 \cdot (-3) + 3 \cdot (-3)| = \dfrac{21}{2}$.
:::
