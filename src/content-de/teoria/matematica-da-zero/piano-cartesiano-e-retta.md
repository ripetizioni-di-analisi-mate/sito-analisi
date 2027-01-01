---
titolo: "Kartesisches Koordinatensystem und Geraden"
sommario: "Punkte mit zwei Zahlen beschreiben, Abstände und Streckenmittelpunkte berechnen, Funktionen und ihre Graphen verstehen. Wir stellen Geradengleichungen auf, zeichnen Geraden, erkennen parallele und senkrechte Geraden und bestimmen Schnittpunkte mit Gleichungssystemen."
---

## Achsen, Ursprung und Koordinaten

:::definizione{#piano-cartesiano titolo="Kartesische Ebene"}
Zeichne zwei senkrecht aufeinander stehende Geraden, eine waagerecht und eine senkrecht. Lege auf jeder Geraden eine positive Richtung fest und markiere sie mit einem Pfeil. Verwende auf beiden Geraden dieselbe Längeneinheit. Die waagerechte Gerade heißt **$x$-Achse** oder Abszissenachse. Die senkrechte Gerade heißt **$y$-Achse** oder Ordinatenachse. Der Schnittpunkt beider Geraden heißt **Ursprung** und wird mit $O$ bezeichnet. Eine Ebene mit diesen beiden Achsen heißt **kartesische Ebene**.

Einfach ausgedrückt, ist jede Achse eine Gerade der Zahlen wie die des Themas auf den relativen Zahlen. Auf der Achse $x$ liegen die positiven Zahlen rechts von $O$ und die negativen links; auf der Achse $y$ liegen die positiven über $O$ und die negativen unten. Mit dem Kartenplan wird die Position eines Punktes mit zwei Zahlen beschrieben, und viele Geometrieprobleme werden zu Berechnungen.
:::

:::definizione{#coordinate titolo="Koordinaten eines Punkts"}
Es ist $P$ ein Punkt im Plan. Von $P$ wird man senkrecht zur Achse $x$ hinunter oder hoch, und die Zahl auf dieser Achse wird **ascissa** von $P$ genannt. Von $P$ wird horizontal zur Achse $y$ gedreht, und die Zahl, die man liest, wird **bestellt** von $P$. Assist und ordentlich sind die **Koordinaten** von $P$. Sie schreiben nach dem Namen des Punktes, zuerst die Abszisse und dann die Ordnung, durch ein Komma getrennt, wie in $P(x_P, y_P)$.

Um den Punkt $A(3, 2)$ zu erreichen, starten Sie bei $O$ und bewegen Sie $3$ Einheiten nach rechts und dann $2$ Einheiten nach oben. $B(-2, 3)$ erreichen, $2$ Einheiten nach links und $3$ Einheiten nach oben bewegen. Die Reihenfolge der Koordinaten zu wechseln ändert den Punkt, weil $(3, 2)$ $3$ Einheiten nach rechts und $2$ nach oben, $(2, 3)$ $2$ Einheiten nach rechts und $3$ nach oben sind. Jeder Punkt in der Ebene entspricht genau einem Koordinatenpaar, und jedes Zahlenpaar entspricht genau einem Punkt.
:::

:::osservazione{#punti-sugli-assi titolo="Punkte auf den Achsen"}
Um einen Punkt auf der $x$-Achse von $O$ zu erreichen, bewegen Sie sich nur horizontal, so dass seine Koordinaten $0$ sind. So liegen $(4, 0)$ und $(-1, 0)$ auf der $x$-Achse. Ähnlich hat ein Punkt auf der $y$-Achse abscissa $0$, wie in $(0, 5)$ und $(0, -3)$. Der Ursprung liegt auf beiden Achsen und hat Koordinaten $O(0, 0)$.
:::

:::definizione{#quadranti titolo="Quadranten"}
Die beiden Achsen teilen die Ebene in vier Regionen, die **Quadranten** genannt werden. Sie sind nummeriert I durch IV, beginnend oben rechts und bewegt sich gegen den Uhrzeigersinn. Die Vorzeichen der Koordinaten bestimmen, welcher Quadrant einen Punkt enthält.

- Quadrant I: $x > 0$ und $y > 0$, zum Beispiel $A(3, 2)$.
- Quadrant II: $x < 0$ und $y > 0$, zum Beispiel $B(-2, 3)$.
- Quadrant III: $x < 0$ und $y < 0$, z. B. $C(-3, -1)$.
- Quadrant IV: $x > 0$ und $y < 0$, zum Beispiel $D(2, -3)$.

Punkte auf den Achsen gehören keinem Quadranten an. Die Ziffer $(0, -3)$ liegt beispielsweise auf der $y$-Achse zwischen den Quadranten III und IV.

::grafico{xmin=-5 xmax=5 ymin=-4 ymax=4 uguale=1 punti="3,2,pieno,A;-2,3,pieno,B;-3,-1,pieno,C;2,-3,pieno,D" segmenti="3,0,3,2;0,2,3,2;-2,0,-2,3;0,3,-2,3" etichette="3.8,3.4,I;-4.2,3.4,II;-4.4,-3.2,III;3.8,-3.2,IV" titolo="Die Punkte $A(3, 2)$, $B(-2, 3)$, $C(-3, -1)$ und $D(2, -3)$ in den vier Quadranten. Bei $A$ und $B$ zeigen die gestrichelten Strecken, wie man die Koordinaten an den Achsen abliest"}

:::

## Abstand zweier Punkte und Mittelpunkt der Verbindungsstrecke

:::definizione{#distanza-sugli-assi titolo="Abstand zwischen Punkten mit gleicher Ordinate oder gleicher Abszisse"}
Die **Abstand** zwischen zwei Punkten $A$ und $B$ ist die Länge der Strecke $AB$ und wird mit $\overline{AB}$ angegeben. Wenn $A$ und $B$ die gleiche Ordination haben, ist die Strecke $AB$ horizontal und seine Länge ist der Unterschied zwischen der größeren und der kleineren Abszisse. Für $A(-2, 1)$ und $B(5, 1)$ hat man
$$
\overline{AB} = 5 - (-2) = 7 .
$$
Wenn $A$ und $B$ stattdessen die gleiche Abszisse haben, ist die Strecke vertikal und seine Länge der Unterschied zwischen den Koordinaten. Für $C(3, -4)$ und $D(3, 2)$ hat man $\overline{CD} = 2 - (-4) = 6$.

Im Allgemeinen hat ein horizontales Strecke die Länge $|x_B - x_A|$, wobei $|\ |$ den Betrag bezeichnet, der im Kapitel über die unterzeichneten Nummern eingeführt wurde. Der Betrag ergibt das gleiche Ergebnis unabhängig von der Reihenfolge der beiden Punkte, weil $|5 - (-2)| = 7$ und $|-2 - 5| = |-7| = 7$. Ebenso hat ein vertikales Strecke eine Länge von $|y_B - y_A|$.
:::

:::richiamo{titolo="Satz des Pythagoras"}
In einem rechtwinkligen Dreieck mit Katheten $a$, $b$ und Hypotenuse $c$, haben wir
$$
c^2 = a^2 + b^2 .
$$
:::

::::teorema{#distanza-tra-due-punti titolo="Abstand zwischen zwei Punkten"}
Der Abstand zwischen den Punkten $A(x_A, y_A)$ und $B(x_B, y_B)$ ist
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} .
$$
Für $A(1, -2)$ und $B(7, 6)$ erhält man
$$
\begin{aligned}
\overline{AB} &= \sqrt{(7 - 1)^2 + \big(6 - (-2)\big)^2} \\[6pt]
&= \sqrt{6^2 + 8^2} = \sqrt{36 + 64} \\[6pt]
&= \sqrt{100} = 10 .
\end{aligned}
$$
Diese Formel gibt die Länge einer Strecke von den Koordinaten seiner Endpunkte allein an. Die Unterschiede sind quadratisch, und eine Zahl und ihr Gegenteil haben das gleiche Quadrat, so dass die Wechsel $A$ und $B$ lässt das Ergebnis unverändert. Zum Beispiel $(1 - 7)^2 = 36$ und $(7 - 1)^2 = 36$.

:::dimostrazione
Die Idee ist, ein Rechteck Dreieck zu bauen, das die Strecke $AB$ als Hypotenuse hat. Sie nehmen den Punkt $H(x_B, y_A)$, der die gleiche Ordnung wie $A$ und die gleiche Abszisse wie $B$ hat. Die Strecke $AH$ ist horizontal und misst $|x_B - x_A|$; die Strecke $HB$ ist vertikal und misst $|y_B - y_A|$. Ein horizontales und ein vertikales Strecke sind senkrecht, so dass das Dreieck $AHB$ in $H$ rechteckig ist, mit Katheten $AH$, $HB$ und hypotenus $AB$. Durch das **Pythagoreische Theorem**
$$
\overline{AB}^2 = \overline{AH}^2 + \overline{HB}^2 = (x_B - x_A)^2 + (y_B - y_A)^2 ,
$$
weil das Quadrat des Betrags einer Zahl dem Quadrat der Zahl entspricht. Die Quadratwurzel zu nehmen, gibt die Formel. Wenn $A$ und $B$ haben die gleiche Ordnung, das Dreieck bildet sich nicht; in diesem Fall ist der zweite Unterschied ist $0$ und die Formel gibt $\sqrt{(x_B - x_A)^2} = |x_B - x_A|$, d.h. die Länge des horizontalen Segments. Das gleiche passiert für zwei Punkte mit der gleichen Abszisse. Im Beispiel ist $H(7, -2)$, die Katheten messen $6$ und $8$ und die hypothetische Größe $10$.

::grafico{xmin=-1 xmax=9 ymin=-4 ymax=7 uguale=1 linee="1,-2 7,6" punti="1,-2,pieno,A;7,6,pieno,B;7,-2,pieno,H" segmenti="1,-2,7,-2;7,-2,7,6" etichette="3.8,-3,6;7.3,1.8,8;3.1,2.6,10" titolo="Die Strecke $AB$ ist die Hypotenuse des rechtwinkligen Dreiecks $AHB$ mit den Katheten $\overline{AH} = 7 - 1 = 6$ und $\overline{HB} = 6 - (-2) = 8$. Somit gilt $\overline{AB} = \sqrt{36 + 64} = 10$"}

:::
::::

:::esempio{titolo="Abstand bei negativen Koordinaten"}
Für $P(-3, 2)$ und $Q(1, -1)$ sind die Koordinatenunterschiede $1 - (-3) = 4$ und $-1 - 2 = -3$. Also gilt
$$
\overline{PQ} = \sqrt{4^2 + (-3)^2} = \sqrt{16 + 9} = \sqrt{25} = 5 .
$$
Der Unterschied $-3$ ist negativ, aber sein Quadrat ist $9$ und das vertikale Kathete des Dreiecks hat die Länge $3$.
:::

::::teorema{#punto-medio titolo="Mittelpunkt einer Strecke"}
Der **-Mittelpunkt** der Strecke $AB$ ist der Punkt $M$ der Strecke, der ebenso weit von $A$ und $B$ entfernt ist. Seine Koordinaten sind die Durchschnittswerte der entsprechenden Endpunkt-Koordinaten:
$$
M\left( \frac{x_A + x_B}{2}, \frac{y_A + y_B}{2} \right) .
$$
Für $A(1, -2)$ und $B(7, 6)$ erhält man
$$
M\left( \frac{1 + 7}{2}, \frac{-2 + 6}{2} \right) = M(4, 2) .
$$
Die Entfernungsformel ergibt $\overline{AM} = \sqrt{3^2 + 4^2} = 5$ und $\overline{MB} = \sqrt{3^2 + 4^2} = 5$. $M$ ist also der gleiche Abstand von beiden Endpunkten, und dieser Abstand ist die Hälfte von $\overline{AB} = 10$.

:::dimostrazione
Um sich von $A$ auf $B$ zu bewegen, beträgt die horizontale Verschiebung $x_B - x_A$ und die vertikale Verschiebung $y_B - y_A$. Die Hälfte jeder Verschiebung bringt uns auf halbem Weg entlang der Strecke, weil das resultierende rechtwinklige Dreieck die gleiche Form hat wie Dreieck $AHB$ und Seiten halb so lang. Die Abszisse von $M$ ist daher
$$
x_A + \frac{x_B - x_A}{2} = \frac{2x_A + x_B - x_A}{2} = \frac{x_A + x_B}{2} ,
$$
und ähnlich ist seine Ordinate $\dfrac{y_A + y_B}{2}$. Im Beispiel, gehen von $A(1, -2)$ bis $B(7, 6)$ bringt uns $6$ Einheiten nach rechts und $8$ Einheiten nach oben. Die halbe Richtung, $3$ Einheiten nach rechts und $4$ Einheiten nach oben, bringt uns auf $M(4, 2)$.
:::
::::

:::esempio{titolo="Mittelpunkt mit negativen Koordinaten"}
Für $A(-5, 3)$ und $B(2, -1)$ hat man
$$
M\left( \frac{-5 + 2}{2}, \frac{3 + (-1)}{2} \right) = M\left( -\frac{3}{2}, 1 \right) .
$$
Die Koordinaten des Mittelpunktes können Brüche sein, auch wenn die Endpunkte ganze Koordinaten haben.
:::

## Funktionen, Tabellen und Graphen

:::definizione{#funzione titolo="Funktion"}
Eine **Funktion** ist eine Regel, die jede Zahl verbindet $x$ einer Reihe *eins und eins* Anzahl $y$. Die Zahl $x$ wird als unabhängige Variable, weil Sie wählen; die Zahl $y$ wird als abhängige Variable, weil es berechnet wird, ausgehend von $x$. Es wird $y = f(x)$ geschrieben, was heißt "$y$ gleich $x$"

Die Regel für viele Funktionen ist in einfachen Worten eine Abfolge von Berechnungen. Wir wählen $x$, führen die angegebenen Operationen aus und erhalten ein einziges Ergebnis. Für $f(x) = 2x + 1$ hat man $f(3) = 2 \cdot 3 + 1 = 7$ und $f(-2) = 2 \cdot (-2) + 1 = -3$. Die Werte können in einer Tabelle aufgezeichnet werden.

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| --- | --- | --- | --- | --- | --- |
| $y = 2x + 1$ | $-3$ | $-1$ | $1$ | $3$ | $5$ |

Viele Alltagssituationen werden durch eine Funktion beschrieben. Wenn Äpfel $2$ Euro pro Kilogramm kosten, dann sind die Ausgaben $y$ pro $x$ Pfund $y = 2x$; für $3$ Pfund werden $6$ Euro ausgegeben.
:::

:::definizione{#grafico-di-una-funzione titolo="Graph einer Funktion"}
Das **Grafik** einer Funktion $f$ ist die Menge der Punkte der kartesischen Ebene mit $\big( x, f(x) \big)$ Koordinaten, d. h. der Punkte, deren Ordnung der Wert der in ihrer Abszisse berechneten Funktion ist. Um den Graphen zu skizzieren, eine Tabelle erstellen, die Punkte aufzeichnen und mit einer Geraden oder Kurve verbinden.

Für $f(x) = x^2$ gibt die Tabelle die Punkte $(-2, 4)$, $(-1, 1)$, $(0, 0)$, $(1, 1)$ und $(2, 4)$, und die Linie, die sie verbindet, ist eine Kurve, die man Parabel nennt. Ein Punkt gehört zum Diagramm, wenn seine Koordinaten Gleichung $y = f(x)$ entsprechen. Die Ziffer $(3, 9)$ gehört zu der Abbildung von $f$, weil sie $3^2 = 9$; die Ziffer $(2, 5)$ nicht dazu gehört, weil $2^2 = 4$ von $5$ abweicht.

::grafico{f="x^2" xmin=-3 xmax=3 ymin=-1 ymax=9 punti="-2,4,pieno;-1,1,pieno;0,0,pieno;1,1,pieno;2,4,pieno" legenda="y = x^2" titolo="Die Tabellenpunkte von $f(x) = x^2$ für $x = -2, -1, 0, 1, 2$ und die Verbindungskurve, die den Funktionsgraphen bildet"}

:::

:::attenzione
Eine Kurve in der Ebene muss nicht der Graph einer Funktion sein. Eine Funktion weist jedem $x$ einen einzelnen Wert von $y$ zu, so dass jede vertikale Gerade höchstens in einem Punkt ihrem Graphen entspricht. Die Regel "$y$ ist eine Zahl, deren Quadrat $x$ ist" weist $x = 4$ die beiden Zahlen $y = 2$ und $y = -2$ zu, weil $2^2 = 4$ und $(-2)^2 = 4$. Die Punkte $(4, 2)$ und $(4, -2)$ liegen auf der gleichen vertikalen Geraden, daher ist diese Regel *nicht* eine Funktion.
:::

## Ursprungsgerade

:::definizione{#retta-per-l-origine titolo="Gerade durch den Ursprung"}
$m$ sei eine feste Zahl. Die Punkte in der Ebene, die die Gleichung erfüllen
$$
y = mx
$$
sie bilden ein **geraden durch den Ursprung**. Die Zahl $m$ wird **Winkel-Koeffizient** oder Steigung der Geraden genannt. Für $x = 0$ ist es $y = 0$, dann geht die Gerade durch $O(0, 0)$; für $x = 1$ ist es $y = m$, dann geht die Gerade durch $(1, m)$.

Für $y = 2x$ sind in der Tabelle die Punkte $(0, 0)$, $(1, 2)$, $(2, 4)$ und $(3, 6)$ angegeben. Wenn $x$ um $1$ erhöht, steigt $y$ um $2$. An jedem anderen Punkt als $O$ entspricht das Verhältnis $\dfrac{y}{x}$ $2$, zum Beispiel $\dfrac{6}{3} = 2$. Deshalb beschreibt die Gleichung $y = mx$ zwei direkt proportionale Größen, wie im Kapitel über Dezimalzahlen, Proportionen und Prozentsätze. So ist zum Beispiel die Grafik der Kosten $y = 2x$ von $x$ Kilogramm Äpfeln mit $2$ Euro pro Kilogramm Teil dieser Linie.
:::

:::osservazione{#segno-coefficiente-angolare titolo="Vorzeichen der Steigung"}
Die Steigung sagt uns, wie die Gerade geneigt ist.

- Wenn $m > 0$, steigt die Gerade von links nach rechts. Für $y = 2x$ von $x = 1$ auf $x = 2$ erhöht sich die Ordnung von $2$ auf $4$.
- Wenn $m < 0$, die Gerade fällt von links nach rechts. Für $y = -x$ von $x = 1$ auf $x = 2$ erhöht sich die Ordnung von $-1$ auf $-2$.
- Wenn $m = 0$, die Gleichung $y = 0$ ist, die die $x$-Achse repräsentiert.

Je größer der Betrag von $m$, desto steiler ist die Gerade. Für $x = 1$ erreicht die Gerade $y = 3x$ die bestellte Gerade $3$, während die Gerade $y = \dfrac{1}{2}x$ nur $\dfrac{1}{2}$ erreicht. Die Gerade $y = x$ wird als Winkelhalbierende des I. und III. Quadranten bezeichnet, da sie in der Mitte den rechten Winkel teilt, der sich aus dem positiven Teil der Achse $x$ und dem positiven Teil der Achse $y$ zusammensetzt; die Gerade $y = -x$ ist die Winkelhalbierende des II. und IV. Quadranten.

::grafico{f="2*x;-x" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="1,2,pieno;2,4,pieno;1,-1,pieno;2,-2,pieno" legenda="y = 2x;y = -x" titolo="Die Gerade $y = 2x$ hat $m = 2 > 0$ und steigt. Die Gerade $y = -x$ hat $m = -1 < 0$ und fällt. Beide verlaufen durch den Ursprung"}

:::

## Gerade y = mx + q

:::definizione{#retta-y-mx-q titolo="Geradengleichung in expliziter Form"}
$m$ und $q$ sollen zwei feste Zahlen sein. Die Punkte, die die Gleichung erfüllen
$$
y = mx + q
$$
Sie bilden eine Gerade. Diese Gerade wird aus der Geraden $y = mx$ durch die Hinzufügung von $q$ zu jeder Bestellung, dh durch die Verschiebung jeder Punkt von $q$ Einheiten in die Senkrechte, gewonnen; daher hat sie die gleiche Neigung, und die Zahl $m$ wird immer noch Steigung genannt. Die Zahl $q$ heißt **ordiniert nach Ursprung** oder Abfang. Für $x = 0$ ist es $y = q$, so dass $q$ die Reihenfolge von $(0, q)$ ist, in der die Gerade die Achse $y$ schneidet. Die Gleichung $y = mx + q$ wird als **deutliche Form** der Geraden bezeichnet, da die $y$ in einem Mitglied isoliert ist.

Für $y = 2x + 1$ hat man $m = 2$ und $q = 1$. Die Gerade führt durch $(0, 1)$, $(1, 3)$, und $(2, 5)$, und für jeden Schritt von $1$ Einheiten nach rechts steigt sie um $2$.

::grafico{f="2*x+1" xmin=-4 xmax=4 ymin=-3 ymax=6 uguale=1 punti="0,1,pieno;1,3,pieno;2,5,pieno" segmenti="0,1,1,1;1,1,1,3;1,3,2,3;2,3,2,5" etichette="0.35,0.45,1;1.15,1.9,2;1.35,2.45,1;2.15,3.9,2" legenda="y = 2x + 1" titolo="Die Gerade $y = 2x + 1$ schneidet die $y$-Achse im Punkt mit der Ordinate $q = 1$. Bei jedem Schritt um $1$ nach rechts steigt sie um $m = 2$"}

:::

:::esempio{titolo="Eine Gerade zeichnen und die Achsenschnittpunkte finden"}
Genau eine Gerade durchläuft zwei Punkte, also genügen zwei Punkte auf einer Geraden, um sie zu zeichnen. Für $y = -\dfrac{1}{2}x + 3$ hat man $m = -\dfrac{1}{2}$ und $q = 3$.

- Für $x = 0$ ergibt dies $y = 3$, also die Gerade kreuzt die $y$-Achse bei $(0, 3)$.
- Um zu finden, wo es die $x$-Achse überquert, setzen Sie $y = 0$. Die Gleichung $-\dfrac{1}{2}x + 3 = 0$ wird $\dfrac{1}{2}x = 3$, also $x = 6$ und der Punkt $(6, 0)$.

Die beiden Punkte werden markiert $(0, 3)$ und $(6, 0)$ Und sie verfolgen die Linie, die sie vereint. Der Steigung ist negativ, und die Gerade fällt um $\dfrac{1}{2}$ pro Schritt von $1$ nach rechts.
:::

:::attenzione
Die Steigung ist der Koeffizient von $x$, selbst wenn der Term, der es enthält, sekundenschnell geschrieben wird. Für die Gerade $y = 5 - 3x$ ist die Steigung $-3$ und der vertikale Abschnitt $5$. Tatsächlich, wenn $x = 1$ wir $y = 2$ haben und wenn $x = 2$ wir $y = -1$ haben, so fällt für jeden Schritt von $1$ nach rechts die Gerade um $3$.
:::

## Achsenparallele Geraden und implizite Form

:::teorema{#rette-parallele-agli-assi titolo="Achsenparallele Geraden"}
$h$ und $k$ sollen zwei feste Zahlen sein.

- Die Gleichung $y = k$ stellt die horizontale Gerade dar, die aus den Punkten mit der Koordinaten $k$ besteht. Sie ist parallel zur $x$-Achse und verläuft durch $(0, k)$. Seine Gleichung kann als $y = 0 \cdot x + k$ geschrieben werden, so dass seine Steigung ist $0$. $y = -2$ enthält beispielsweise die Punkte $(-1, -2)$, $(0, -2)$ und $(4, -2)$.
- Die Gleichung $x = h$ stellt die vertikale Gerade dar, die aus den Punkten mit Abszisse $h$ besteht. Sie ist parallel zur $y$-Achse und verläuft durch $(h, 0)$. $x = 3$ enthält beispielsweise die Punkte $(3, -1)$, $(3, 0)$ und $(3, 5)$.

Die Achse $x$ hat Gleichung $y = 0$ und die Achse $y$ hat Gleichung $x = 0$. Eine vertikale Gerade verbindet den Wert $x = h$ unendliche Werte von $y$, so ist es nicht das Diagramm einer Funktion und kann nicht in Form $y = mx + q$; für eine vertikale Gerade ist der Steigung nicht definiert.

::grafico{f="-2" linee="3,-4 3,4" xmin=-4 xmax=5 ymin=-4 ymax=4 uguale=1 punti="3,-2,pieno,P" etichette="3.2,3.3,x = 3" legenda="y = -2" titolo="Die Gerade $x = 3$ ist parallel zur $y$-Achse und die Gerade $y = -2$ parallel zur $x$-Achse. Sie schneiden sich im Punkt $P(3, -2)$"}

:::

:::definizione{#forma-implicita titolo="Geradengleichung in impliziter Form"}
Jede Linie in der Ebene hat eine Gleichung der Form
$$
ax + by + c = 0 ,
$$
bei denen $a$, $b$ und $c$ feste Zahlen sind und $a$ und $b$ nicht gleich $0$ sind. Dieses wird als **implizite Form** der Geraden bezeichnet, da die $y$ nicht isoliert ist. Die implizite Form umfasst vertikale Geraden und gilt daher für *jede* Linie.

- Wenn $b \neq 0$ isoliert $y$ und Sie die explizite Form erhalten. Für $2x + 3y - 6 = 0$ bringt man $2x - 6$ in die rechte Seite und erhält $3y = -2x + 6$; die Division durch $3$ liegt $y = -\dfrac{2}{3}x + 2$, dann $m = -\dfrac{2}{3}$ und $q = 2$. Im Allgemeinen $m = -\dfrac{a}{b}$.
- Wenn $b = 0$, wird die Gleichung $ax + c = 0$ und stellt eine vertikale Gerade. $2x - 8 = 0$ entspricht beispielsweise $x = 4$.

Um von der Form des Hang-Intercepts zur impliziten Form zu gelangen, bewegen Sie alle Terme auf die linke Seite, so dass $y = 3x - 1$ $3x - y - 1 = 0$ wird.
:::

## Gerade durch einen Punkt und Gerade durch zwei Punkte

::::teorema{#retta-per-un-punto titolo="Gerade durch einen Punkt mit vorgegebener Steigung"}
Die Gerade durch den Punkt $P(x_0, y_0)$ mit Steigung $m$ hat Gleichung
$$
y - y_0 = m\,(x - x_0) .
$$
Für $P(2, 1)$ und $m = 3$ ergibt dies $y - 1 = 3\,(x - 2)$ oder $y - 1 = 3x - 6$ und somit $y = 3x - 5$. Die Prüfung bei $x = 2$ ergibt $y = 6 - 5 = 1$, und der Punkt $P$ liegt auf der Geraden.

:::dimostrazione
$y_0$ auf die rechte Seite zu verschieben, ergibt $y = mx - mx_0 + y_0$. Das ist die Slope-Intercept Form $y = mx + q$ mit $q = y_0 - mx_0$, also stellt es eine Gerade mit Slope $m$ dar. $x = x_0$ gibt $y - y_0 = m \cdot 0 = 0$ oder $y = y_0$ an, so dass die Gerade $P$ durchquert.
:::
::::

::::teorema{#retta-per-due-punti titolo="Gerade durch zwei Punkte"}
$A(x_A, y_A)$ und $B(x_B, y_B)$ sollen zwei Punkte mit $x_A \neq x_B$ sein. Die Gerade durch $A$ und $B$ hat Steigung
$$
m = \frac{y_B - y_A}{x_B - x_A} ,
$$
und seine Gleichung folgt aus der Punkt-Slope-Formel, wobei $A$ und dieser Wert $m$ verwendet wird. Wenn stattdessen $x_A = x_B$, die Gerade ist vertikal und hat Gleichung $x = x_A$.

Für $A(-1, 4)$ und $B(3, -4)$ hat man
$$
m = \frac{-4 - 4}{3 - (-1)} = \frac{-8}{4} = -2 .
$$
Die Gerade hat die Gleichung $y - 4 = -2\,(x + 1)$ oder $y = -2x - 2 + 4 = -2x + 2$. Die Prüfung bei $B$ ergibt $-2 \cdot 3 + 2 = -4$, die Koordinaten von $B$.

:::dimostrazione
Da $x_A \neq x_B$ ist die Gerade nicht senkrecht und hat eine Gleichung $y = mx + q$. Beide Punkte liegen auf der Geraden, so $y_A = mx_A + q$ und $y_B = mx_B + q$. Die erste Gleichheit von der zweiten zu subtrahieren beseitigt $q$ und gibt
$$
y_B - y_A = mx_B - mx_A = m\,(x_B - x_A) .
$$
Da $x_B - x_A \neq 0$ können wir durch $x_B - x_A$ teilen, um die Formel für $m$ zu erhalten. Die Steigung ist also die vertikale Verschiebung, die durch die horizontale Verschiebung geteilt wird. Von $A(-1, 4)$ zu $B(3, -4)$ Sie bewegen sich um $4$ nach rechts und nach rechts $8$ nach unten, dann $m = \dfrac{-8}{4} = -2$.

::grafico{f="-2*x+2" xmin=-4 xmax=6 ymin=-5 ymax=6 uguale=1 punti="-1,4,pieno,A;3,-4,pieno,B" segmenti="-1,4,3,4;3,4,3,-4" etichette="0.8,4.4,4;3.2,0.2,8" legenda="y = -2x + 2" titolo="Von $A(-1, 4)$ nach $B(3, -4)$ geht man $4$ nach rechts und $8$ nach unten. Die Steigung beträgt also $m = \dfrac{-8}{4} = -2$"}

:::
::::

## Parallele und senkrechte Geraden

:::teorema{#rette-parallele titolo="Parallele Geraden"}
Die beiden Geraden $y = mx + q$ und $y = m'x + q'$ sind **parallel**, wenn sie die gleiche Steigung haben, d.h. wenn $m = m'$. Wenn wir neben $m = m'$ auch $q = q'$ haben, stimmen die Geraden überein. Zwei vertikale Geraden sind immer parallel zueinander.

Die zweite Linie wird aus der ersten durch Verschiebung jeder Punkt $q' - q$ Einheiten vertikal erhalten, und eine vertikale Verschiebung ändert nicht die Neigung. Die Geraden $y = 2x + 1$ und $y = 2x - 3$ sind daher parallel. Die Gerade parallel zu $y = 2x + 1$ bis $P(1, 5)$ hat Steigung $2$, also ist ihre Gleichung $y - 5 = 2\,(x - 1)$, oder $y = 2x + 3$.

::grafico{f="2*x+1;2*x-3" xmin=-4 xmax=5 ymin=-5 ymax=6 uguale=1 punti="0,1,pieno;0,-3,pieno" legenda="y = 2x + 1;y = 2x - 3" titolo="Die Geraden $y = 2x + 1$ und $y = 2x - 3$ haben dieselbe Steigung $2$ und sind parallel. Die zweite entsteht durch Verschieben der ersten um $4$ Einheiten nach unten"}

:::

::::teorema{#rette-perpendicolari titolo="Senkrechte Geraden"}
Betrachten Sie zwei nichtvertikale Geraden mit Pisten $m$ und $m'$, beide verschieden von $0$. Die beiden Geraden sind **senkrecht**, wenn
$$
m \cdot m' = -1 , \qquad \text{also} \qquad m' = -\frac{1}{m} .
$$
In Worten ist die Steigung der senkrechten Geraden die negative Gegenwert von $m$. Die Geraden $y = 2x$ und $y = -\dfrac{1}{2}x$ sind senkrecht, weil $2 \cdot \left( -\dfrac{1}{2} \right) = -1$. Die Gerade senkrecht zu $y = 3x - 2$ bis $P(3, 1)$ hat Steigung $-\dfrac{1}{3}$, also ist ihre Gleichung $y - 1 = -\dfrac{1}{3}\,(x - 3)$, oder $y = -\dfrac{1}{3}x + 2$. Eine horizontale Gerade und eine vertikale Gerade sind senkrecht, obwohl die Steigung der vertikalen Geraden nicht definiert ist.

:::dimostrazione
Sie gelten als gerade, die durch den Ursprung gehen; für die anderen wird auf den Ursprung gerade mit dem gleichen Steigung, die parallel zu ihnen sind, überdacht. Auf der Geraden $y = 2x$ von $O$ geht man von $1$ nach rechts und von $2$ nach oben und erreicht $A(1, 2)$. Diese Strecke wird um $O$ genau gegen den Uhrzeigersinn gedreht. Die Verschiebung von $1$ nach rechts wird zu einer Verschiebung von $1$ nach oben, und die Verschiebung von $2$ nach oben wird zu einer Verschiebung von $2$ nach links, so dass es $B(-2, 1)$ erreicht. Die Gerade $OB$ ist die gerade $OA$, die in einem rechten Winkel gedreht wird, also ist sie gerade bei $OA$, und ihre Winkelzahl ist $\dfrac{1}{-2} = -\dfrac{1}{2}$.

Im Allgemeinen nimmt die Rotation auf der Geraden $y = mx$ die Position $(1, m)$ bis zur Geraden $(-m, 1)$ ein. Die Steigung der rotierten Linie beträgt daher $\dfrac{1}{-m} = -\dfrac{1}{m}$, und das Produkt der beiden Steigungen ist $m \cdot \left( -\dfrac{1}{m} \right) = -1$.

::grafico{f="2*x;-x/2" xmin=-3 xmax=3 ymin=-2 ymax=3 uguale=1 punti="1,2,pieno,A;-2,1,pieno,B" segmenti="0,0,1,0;1,0,1,2;0,0,0,1;0,1,-2,1" legenda="y = 2x;y = -\dfrac{1}{2}x" titolo="Dreht man den Weg von $O$ nach $A(1, 2)$ um einen rechten Winkel, gelangt man nach $B(-2, 1)$. Die Gerade $OB$ hat die Steigung $-\dfrac{1}{2}$ und steht senkrecht auf $y = 2x$"}

:::
::::

:::attenzione
Für die senkrechte Winkelzahl ist das Gegenteil von *gegensätzlich*, und das Gegenteil allein ergibt ein falsches Ergebnis. Die Geraden $y = 2x$ und $y = -2x$ haben Koeffizienten mit Produkt $2 \cdot (-2) = -4$, ausgenommen $-1$, also *nicht* Sie sind senkrecht. Die beiden Geraden sind symmetrisch zur Achse $y$.
:::

## Schnitt zweier Geraden und lineare Gleichungssysteme

:::definizione{#sistema-lineare titolo="System aus zwei Gleichungen mit zwei Unbekannten"}
Ein Punkt, der zwei Geraden gemeinsam ist, hat Koordinaten, die *beide* Gleichungen erfüllen. Um es zu finden, schreiben Sie die beiden Gleichungen mit einer Klammer, was darauf hinweist, dass sie gleichzeitig halten müssen:
$$
\begin{cases}
x + y = 5 \\
2x - y = 1
\end{cases}
$$
Diese Notation stellt ein **System** von zwei Gleichungen in zwei Unbekannten dar. Eine **Lösung** des Systems ist ein Paar von $(x, y)$ Zahlen, die beide Gleichungen erfüllen. Das Paar $(2, 3)$ ist eine Lösung, weil $2 + 3 = 5$ und $2 \cdot 2 - 3 = 1$. Das Paar $(1, 4)$ erfüllt die erste Gleichung, weil $1 + 4 = 5$, aber es erfüllt nicht die zweite, weil $2 \cdot 1 - 4 = -2$, so dass es keine Lösung ist. Das System wird **linear** genannt, weil jede Gleichung den ersten Grad hat und eine Gerade darstellt.

::grafico{f="5-x;2*x-1" xmin=-2 xmax=6 ymin=-3 ymax=7 uguale=1 punti="2,3,pieno" segmenti="2,0,2,3;0,3,2,3" legenda="x + y = 5;2x - y = 1" titolo="Die Geraden $x + y = 5$ und $2x - y = 1$ schneiden sich im Punkt $(2, 3)$. Er ist die Lösung des Gleichungssystems"}

:::

:::teorema{#metodo-di-sostituzione titolo="Substitutionsverfahren"}
Die Methode hat vier Schritte.

1. Lösen Sie eine der beiden Gleichungen für eine unbekannte.
2. Ersetzen Sie den resultierenden Ausdruck in die andere Gleichung, um eine Gleichung in nur einer unbekannten zu erhalten.
3. Lösen Sie diese Gleichung wie im Kapitel über lineare Gleichungen.
4. Ersetzen Sie den resultierenden Wert in den Ausdruck aus dem ersten Schritt, um den anderen unbekannten zu finden.

In dem System bestehend aus $x + y = 5$ und $2x - y = 1$ ergibt die erste Gleichung $y = 5 - x$. In die zweite zu ersetzen, bekommt
$$
\begin{aligned}
2x - (5 - x) &= 1 \\[6pt]
3x - 5 &= 1 \\[6pt]
3x &= 6 \\[6pt]
x &= 2
\end{aligned}
$$
$y = 5 - 2 = 3$. Die Methode arbeitet, weil die erste Gleichung besagt, dass $y$ und $5 - x$ die gleiche Zahl sind, so kann entweder ersetzen die andere in der zweiten Gleichung.
:::

:::teorema{#metodo-di-riduzione titolo="Additionsverfahren"}
Fügen Sie die entsprechenden Seiten der beiden Gleichungen hinzu oder subtrahieren, so dass eine unbekannte storniert. Wenn nötig, multiplizieren Sie zuerst eine oder beide Gleichungen mit Zahlen, die gewählt werden, um diese unbekannten Gegenkoeffizienten zu geben. Die Methode funktioniert, weil die gleiche Menge zu gleichen Mengen gleich ergibt.

Im System
$$
\begin{cases}
2x + 3y = 8 \\
5x - y = 3
\end{cases}
$$
die zweite Gleichung mit $3$ multiplizieren, um $15x - 3y = 9$ zu erhalten. Nun sind die Koeffizienten $y$ $3$ und $-3$, die Gegensätze sind. Die entsprechenden Seiten von $2x + 3y = 8$ und $15x - 3y = 9$ geben $17x = 17$, also $x = 1$. $x = 1$ in die zweite Gleichung zu ersetzen ergibt $5 - y = 3$, oder $y = 2$. Die Überprüfung in der ersten Gleichung ergibt $2 \cdot 1 + 3 \cdot 2 = 8$.
:::

:::teorema{#sistemi-impossibili-indeterminati titolo="Systeme mit einer, keiner oder unendlich vielen Lösungen"}
Zwei Geraden in der Ebene können an einem Punkt zusammentreffen, voneinander abweichen und parallel sein oder zusammenfallen. Das System, das durch ihre Gleichungen gebildet wird, hat daher eine Lösung, keine Lösung oder unendlich viele Lösungen.

- Das System hat eine **unique Lösung**, wenn die Geraden genau an einem Punkt aufeinandertreffen, wie es bei zwei Geraden mit unterschiedlichen Steigungen der Fall ist. In diesem Fall ist die einzige Lösung der Schnittpunkt.
- Das System ist **inkonsistent**, wenn die Geraden voneinander getrennt und parallel sind. In dem System, das aus $y = 2x + 1$ und $2x - y = 3$ gebildet wird, entspricht die zweite Gleichung $y = 2x - 3$, also haben die beiden Geraden die gleiche Steigung $2$ und sind parallel. $y = 2x + 1$ in die zweite Gleichung zu ersetzen, ergibt $2x - 2x - 1 = 3$, oder $-1 = 3$, was falsch ist.
- Das System ist **unbestimmt**, wenn die Geraden übereinstimmen. Im System der $x + 2y = 4$ und $2x + 4y = 8$ Die zweite Gleichung ist die erste multipliziert mit $2$. Durch Multiplikation des ersten mit $2$ und durch Abzug erhalten Sie $0 = 0$, was für jedes Paar wahr ist; jeder Punkt der Geraden $x + 2y = 4$, wie $(0, 2)$ oder $(4, 0)$, ist eine Lösung.
:::
