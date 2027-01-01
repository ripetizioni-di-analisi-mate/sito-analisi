---
titolo: "Geometrie in der Ebene und im Raum"
sommario: "Winkel, Dreiecke und Satz des Pythagoras, Umfang und Flächeninhalt ebener Figuren, Kreis, Ähnlichkeit, Oberflächen und Volumina von Körpern sowie Grundlagen des kartesischen Koordinatensystems. Methoden zur schnellen Lösung von Aufgaben in Auswahlprüfungen."
---

## Winkel

:::definizione{#angolo titolo="Winkel und Winkelmaß"}
Ein **Winkel** ist einer der beiden Bereiche, in die zwei Strahlen mit gemeinsamem Anfangspunkt die Ebene teilen. Der Anfangspunkt heißt **Scheitelpunkt**, die beiden Strahlen heißen **Schenkel**. Winkel misst man in Grad. Der Vollwinkel umfasst die ganze Ebene um den Scheitelpunkt und misst $360^\circ$. Daraus ergeben sich die Maße der häufigsten Winkel:

- Der Winkel **pitto**, dessen Seiten eine Gerade bilden, ist die Hälfte des Winkels um die Ecke und misst $180^\circ$;
- Der Winkel **gerade** ist die Hälfte des flachen Winkels und misst $90^\circ$;
- Ein Winkel ist **akut**, wenn er mehr als Null Grad, aber weniger als $90^\circ$ und **obtuse** misst, wenn er mehr als $90^\circ$, aber weniger als $180^\circ$ misst.

Mit den Messwinkeln in Grad können wir als Zahlen mit ihnen arbeiten. Zum Beispiel dreht sich in $20$ Minuten der Minutenzeiger einer Uhr durch $\dfrac{20}{60} \cdot 360^\circ = 120^\circ$, weil sie in $60$ Minuten eine volle Runde macht.
:::

:::definizione{#angoli-complementari-supplementari titolo="Komplementär- und Supplementärwinkel"}
Zwei Winkel sind **ergänzend**, wenn ihre Maßnahmen bis zu $90^\circ$ und **ergänzend** addieren, wenn ihre Maßnahmen bis zu $180^\circ$ betragen. So hat ein Winkel $\alpha$ Ergänzung $90^\circ - \alpha$ und Ergänzung $180^\circ - \alpha$. Das Gegenereignis zu $35^\circ$ ist $55^\circ$, und das Gegenereignis zu $35^\circ$ ist $145^\circ$. Diese beiden Definitionen kommen in fast jeder Frage nach Winkeln auf, weil sie uns einen unbekannten Winkel von einem bekannten finden lassen. Die Ergänzung eines akuten Winkels übersteigt seine Ergänzung um $90^\circ$, weil $(180^\circ - \alpha) - (90^\circ - \alpha) = 90^\circ$.
:::

:::teorema{#angoli-opposti-al-vertice titolo="Scheitelwinkel"}
Zwei Linien, die sich an einem Punkt kreuzen, bilden vier Winkel. Zwei Winkel, deren Seiten paarweise entgegengesetzte Strahlen sind, werden **Scheitelwinkel** genannt und haben gleiche Maße. Jeder ist zusätzlich zum gleichen benachbarten Winkel $\beta$, also messen beide $180^\circ - \beta$. Wenn einer der vier Winkel $50^\circ$ misst, messen die anderen $130^\circ$, $50^\circ$ und $130^\circ$.

::grafico{assi=0 uguale=1 linee="-2.82,-1.03 2.82,1.03;1.72,-2.46 -1.72,2.46;0.52,0.19 0.49,0.26 0.44,0.32 0.39,0.38 0.34,0.44 0.27,0.48 0.2,0.51 0.13,0.53 0.05,0.55 -0.03,0.55 -0.1,0.54 -0.18,0.52 -0.25,0.49 -0.32,0.45;-0.52,-0.19 -0.49,-0.26 -0.44,-0.32 -0.39,-0.38 -0.34,-0.44 -0.27,-0.48 -0.2,-0.51 -0.13,-0.53 -0.05,-0.55 0.03,-0.55 0.1,-0.54 0.18,-0.52 0.25,-0.49 0.32,-0.45;-0.4,0.57 -0.48,0.51 -0.55,0.43 -0.61,0.35 -0.65,0.26 -0.68,0.16 -0.7,0.06 -0.7,-0.04 -0.69,-0.14 -0.66,-0.24;0.4,-0.57 0.48,-0.51 0.55,-0.43 0.61,-0.35 0.65,-0.26 0.68,-0.16 0.7,-0.06 0.7,0.04 0.69,0.14 0.66,0.24" etichette="0.2,0.85,α;-0.4,-1.05,α;-1.05,0.2,β;0.85,-0.4,β" xmin=-3.2 xmax=3.2 ymin=-2.6 ymax=2.6 titolo="Zwei sich schneidende Geraden bilden zwei Paare von Scheitelwinkeln. Jeder Winkel $\alpha$ ergibt mit jedem der beiden Nebenwinkel $\beta$ zusammen 180°"}

:::

::::teorema{#rette-parallele-trasversale titolo="Parallele Geraden mit einer Schnittgeraden"}
Zwei parallele Geraden $r$ und $s$, die durch eine dritte Gerade $t$ gekreuzt werden, die als **transversal** bezeichnet wird, bilden acht Winkel. Diese Winkel haben die folgenden Beziehungen:

- Die Winkel **alterner innerer** zwischen den beiden parallelen und gegenüberliegenden Seiten des Querabschnitts sind gleich.
- Die Winkel **entsprechen**, die dieselbe Position haben wie $r$ und $s$.
- Die Winkel **verheiratet innen** zwischen den beiden parallelen und auf der gleichen Seite des Querwegs sind zusätzlich.

Die acht Winkel haben daher höchstens zwei verschiedene Maßen, $\alpha$ und $180^\circ - \alpha$. Wenn der Winkel der transversale bildet mit $r$ $60^\circ$, jeder Winkel in der Abbildung misst entweder $60^\circ$ oder $120^\circ$.

::grafico{assi=0 uguale=1 linee="-3,0 4,0;-3,2 4,2;-0.75,-1.3 1.91,3.3;0.45,0 0.44,0.07 0.43,0.13 0.41,0.2 0.37,0.25 0.33,0.31 0.28,0.35 0.23,0.39;0.7,2 0.71,1.93 0.72,1.87 0.75,1.8 0.78,1.75 0.82,1.69 0.87,1.65 0.93,1.61;1.6,2 1.6,2.07 1.58,2.13 1.56,2.2 1.53,2.25 1.48,2.31 1.44,2.35 1.38,2.39;0.3,0.52 0.22,0.56 0.15,0.58 0.06,0.6 -0.02,0.6 -0.1,0.59 -0.19,0.57 -0.26,0.54 -0.34,0.5 -0.4,0.45 -0.46,0.39 -0.51,0.32 -0.55,0.24 -0.58,0.17 -0.59,0.08 -0.6,0" etichette="0.6,0.12,α;0.15,1.65,α;1.7,2.15,α;-0.75,0.5,β;4.1,-0.1,r;4.1,1.9,s;2.01,3.2,t" xmin=-3.2 xmax=4.6 ymin=-1.5 ymax=3.5 titolo="Zwei Parallelen $r$ und $s$ mit der Transversalen $t$. Die drei mit $\alpha$ markierten Winkel sind als Wechsel- oder Stufenwinkel gleich groß. Die Winkel $\alpha$ und $\beta$ ergänzen sich zu 180°"}

:::dimostrazione
Eine Translation, die $r$ auf $s$ entlang der Querlinie führt, ändert die Winkel nicht, also sind die entsprechenden Winkel gleich. Ein innerer alternierender Winkel ist gegen den Gipfel eines entsprechenden Winkels, also ist er auch gleich. Ein innerer konjugierter Winkel ist zusätzlich zum benachbarten Winkel, der sich von dem anderen unterscheidet, so dass die beiden inneren Konjugierten $180^\circ$ betragen.
:::
::::

## Dreiecke und Vielecke

::::teorema{#somma-angoli-triangolo titolo="Innenwinkelsumme im Dreieck"}
In jedem Dreieck ist die Summe der inneren Ecken $180^\circ$. Beachten Sie zwei Ecken, der dritte wird durch Differenz: in einem Dreieck mit Ecken von $48^\circ$ und $77^\circ$ der dritte Winkel $180^\circ - 48^\circ - 77^\circ = 55^\circ$.

:::dimostrazione
Es ist für den Gipfel $C$ die gerade parallel zur Seite $AB$. Die Winkel, die diese gerade Form mit den Seiten $CA$ und $CB$ sind zweitrangig in den Winkeln $\alpha$ in $A$ und $\beta$ in $B$, so sind sie gleich $\alpha$ und $\beta$. Zusammen mit dem Winkel $\gamma$ in $C$ bilden sie einen flachen Winkel, also $\alpha + \beta + \gamma = 180^\circ$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 6.5,0 2.2,4" linee="0.7,0 0.69,0.11 0.67,0.21 0.63,0.31 0.57,0.4 0.51,0.48 0.43,0.55 0.34,0.61;5.99,0.48 5.92,0.39 5.87,0.3 5.83,0.21 5.81,0.1 5.8,0;1.5,4 1.51,3.89 1.53,3.79 1.57,3.69 1.63,3.6 1.69,3.52 1.77,3.45 1.86,3.39;2.71,3.52 2.78,3.61 2.83,3.7 2.87,3.79 2.89,3.9 2.9,4;1.98,3.61 2.04,3.58 2.11,3.56 2.17,3.55 2.24,3.55 2.3,3.56 2.37,3.58 2.43,3.61 2.48,3.65 2.53,3.69" segmenti="-1.2,4,6.5,4" etichette="0.85,0.2,α;5.55,0.2,β;1.05,3.55,α;3.05,3.55,β;2.05,3.2,γ;-0.4,-0.4,A;6.6,-0.4,B;2.1,4.25,C" xmin=-1.5 xmax=7.2 ymin=-0.8 ymax=4.7 titolo="Die gestrichelte Gerade verläuft durch $C$ parallel zu $AB$. Ihre Winkel mit den Seiten $CA$ und $CB$ sind Wechselwinkel zu $\alpha$ und $\beta$. Daher gilt bei $C$ die Beziehung $\alpha + \gamma + \beta = 180^\circ$"}

::::

:::definizione{#classificazione-triangoli titolo="Einteilung der Dreiecke"}
Im Vergleich zu den Seiten ist ein Dreieck **quilatero**, wenn es drei Seiten hat, **Isoskele**, wenn es mindestens zwei Seiten hat, **Skalen**, wenn es die drei Seiten hat. Im Vergleich zu den Winkeln ist ein Dreieck **akut**, wenn es drei akute Winkel hat, **Rekt**, wenn es einen rechten Winkel hat, **ottusEck**, wenn es einen stumpfen Winkel hat. In einem rechtwinkligen Dreieck sind die beiden Seiten, die den rechten Winkel bilden, die **Katheten** und die gegenüberliegende Seite die **Hypotenuse**.

Beide Klassifikationen geben Auskunft über die Winkel. In einem Isoskelendreieck sind die Grundwinkel gleich, wenn also der Scheitelpunktwinkel $40^\circ$ misst, misst jeder Grundwinkel $\dfrac{180^\circ - 40^\circ}{2} = 70^\circ$. In einem gleichseitigen Dreieck sind alle drei Winkel gleich und messen daher jeweils $60^\circ$. In einem rechtwinkligen Dreieck ergänzen sich die beiden akuten Winkel.
:::

:::teorema{#somma-angoli-poligono titolo="Innenwinkelsumme eines Vielecks"}
In einem konvexem Polygon mit $n$ Seiten ergeben sich die Innenwinkel bis zu
$$
(n - 2) \cdot 180^\circ .
$$
Die Diagonalen, die von einem Gipfel beginnen, teilen das Polygon in $n - 2$ Dreiecke, und die Winkel dieser Dreiecke bilden zusammen die Winkel des Polygons. Ein Sechseck hat dann innere Ecken mit Summe $4 \cdot 180^\circ = 720^\circ$. In einem **regulären Polygon**, das heißt mit den Seiten und Ecken alle gleich ist, jeder innere Winkel misst $\dfrac{(n - 2) \cdot 180^\circ}{n}$: im regulären Exgon ist $\dfrac{720^\circ}{6} = 120^\circ$.

::grafico{assi=0 uguale=1 poligoni="0,2 -1.9,0.62 -1.18,-1.62 1.18,-1.62 1.9,0.62" segmenti="0,2,-1.18,-1.62;0,2,1.18,-1.62" etichette="-1.3,0.35,1;-0.15,-0.9,2;1.05,0.35,3" xmin=-2.6 xmax=2.6 ymin=-2.1 ymax=2.4 titolo="Die beiden Diagonalen von einer Ecke aus zerlegen das Fünfeck in $5 - 2 = 3$ Dreiecke. Die Innenwinkelsumme beträgt daher $3 \cdot 180^\circ = 540^\circ$"}

:::

:::osservazione{#angoli-esterni titolo="Außenwinkel eines Vielecks"}
In jedem Gipfel ist der äußere Winkel das zusätzliche Element des inneren Winkels. Die Summe der äußeren Ecken eines konvexen Polygons beträgt $360^\circ$ für jede Anzahl von Seiten, da es $n \cdot 180^\circ - (n - 2) \cdot 180^\circ = 360^\circ$ wert ist. In einem Polygon wird jeder Außenwinkel so serienförmig $\dfrac{360^\circ}{n}$ gemessen. Diese Gleichheit gibt die Anzahl der Seiten eines regulären Polygons bekannt sein inneres Winkel: wenn der innere Winkel $150^\circ$ ist, ist der äußere Winkel $30^\circ$, und daher hat das Polygon $\dfrac{360}{30} = 12$ Seiten.
:::

## Satz des Pythagoras

:::teorema{#teorema-di-pitagora titolo="Satz des Pythagoras"}
In einem rechtwinkligen Dreieck mit Katheten $a$ und $b$ und Hypotenuse $c$,
$$
a^2 + b^2 = c^2 .
$$
Geometrisch entspricht die Fläche des Quadrats auf der Hypotenuse der Summe der Quadrate auf den Katheten. Das Theorem lässt uns eine Seite eines rechtwinkligen Dreiecks finden, wenn die anderen beiden bekannt sind:
$$
c = \sqrt{a^2 + b^2},
\qquad
a = \sqrt{c^2 - b^2} .
$$
Mit Katheten $6$ und $8$ Die Hypotenuse ist $\sqrt{36 + 64} = \sqrt{100} = 10$; mit Hypotenus $17$ und ein Kathet $8$ der andere Kathete ist $\sqrt{289 - 64} = \sqrt{225} = 15$. Die Hypotenuse ist immer die größte Seite, und das gibt eine sofortige Kontrolle des Ergebnisses.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,-4 0,-4;0,0 0,3 -3,3 -3,0;4,0 0,3 3,7 7,4" linee="0,0 4,0 0,3 0,0;0.35,0 0.35,0.35 0,0.35" etichette="1.6,-2.2,16;-1.75,1.3,9;3.2,3.4,25;1.8,0.25,4;0.15,1.3,3;2.15,1.75,5" xmin=-3.5 xmax=7.5 ymin=-4.5 ymax=7.5 titolo="Rechtwinkliges Dreieck mit Katheten $3$ und $4$ und Hypotenuse $5$. Das Hypotenusenquadrat hat den Flächeninhalt $25$, gleich der Summe $9 + 16$ der Flächeninhalte der Kathetenquadrate"}

:::

:::attenzione
Die Länge der Hypotenuse ist *nicht* die Summe der Kathetenlängen. Bei Katheten der Länge $3$ und $4$ ist die Summe $7$, die Länge der Hypotenuse aber $\sqrt{9 + 16} = 5$. Allgemein ist $\sqrt{a^2 + b^2}$ kleiner als $a + b$, wenn $a$ und $b$ positiv sind. Eine Antwort, die der Summe der Kathetenlängen entspricht, beruht auf diesem Fehler.
:::

:::osservazione{#terne-pitagoriche titolo="Pythagoreische Tripel"}
Eine **terna pythagorica** ist eine Sternenzahl von $a$, $b$, $c$ mit $a^2 + b^2 = c^2$. Die am häufigsten auftretenden Prüfungen sind
$$
(3, 4, 5),
\qquad
(5, 12, 13),
\qquad
(8, 15, 17),
\qquad
(7, 24, 25),
$$
Die Gleichheit bleibt mit ihren Vielfachen wahr, weil die Multiplikation der drei Zahlen mit dem gleichen Faktor wahr ist. Zum Beispiel $(6, 8, 10)$ und $(9, 12, 15)$ sind mehrere $(3, 4, 5)$. Eine Nante erkennen vermeidet die Wurzelberechnung: Ein rechtwinkliges Dreieck mit Katheten $15$ und $20$ hat $25$ hypotenus, weil die Katheten $5 \cdot 3$ und $5 \cdot 4$ sind.
:::

:::teorema{#triangoli-rettangoli-particolari titolo="Rechtwinklige Dreiecke mit Winkeln von 45°, 30° und 60°"}
Rechte Dreiecke mit akuten Winkeln von $45^\circ$ oder mit akuten Winkeln von $30^\circ$ und $60^\circ$ haben feste Seitenverhältnisse, die aus dem Pythagoreen-Theorem folgen.

- Eine Diagonale teilt ein Quadrat mit Seitenlänge $l$ in zwei Isoskelen rechtwinklige Dreiecke mit scharfen Winkeln von $45^\circ$. Die Hypotenuse, die Diagonale des Quadrats, ist $d = \sqrt{l^2 + l^2} = l\sqrt{2}$.
- Eine Höhe teilt ein gleichseitiges Dreieck der Seitenlänge $l$ in zwei rechtwinklige Dreiecke mit Winkeln von $30^\circ$ und $60^\circ$. Die Kathete gegenüber dem $30^\circ$ Winkel ist die Hälfte der Hypotenuse, oder $\dfrac{l}{2}$, und die andere Kathete, das die Höhe des gleichseitigen Dreiecks ist, ist $h = \sqrt{l^2 - \dfrac{l^2}{4}} = \dfrac{l\sqrt{3}}{2}$.

Ein Quadrat von Seite $5$ hat dann eine Diagonale von $5\sqrt{2} \approx 7{,}07$, und ein gleichseitiges Dreieck von Seite $8$ hat eine Höhe von $4\sqrt{3} \approx 6{,}93$. Dies gibt auch die Fläche des gleichseitigen Dreiecks, $\dfrac{l \cdot h}{2} = \dfrac{l^2\sqrt{3}}{4}$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,3 0,3" linee="0,0 3,0 3,3 0,3 0,0;0,0 3,3;0.42,0.42 0.35,0.49 0.27,0.53 0.19,0.57 0.09,0.59 0,0.6;2.4,3 2.41,2.91 2.43,2.81 2.47,2.73 2.51,2.65 2.58,2.58" etichette="1.35,-0.4,l;3.15,1.4,l;1.65,1.25,d;0.12,0.75,45°;1.75,2.6,45°" xmin=-0.6 xmax=3.8 ymin=-0.7 ymax=3.4 titolo="Die Diagonale teilt das Quadrat der Seitenlänge $l$ in zwei gleichschenklige rechtwinklige Dreiecke mit spitzen Winkeln von $45^\circ$. Nach Pythagoras gilt $d = l\sqrt{2}$"}

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 2,3.46" linee="0,0 4,0 2,3.46 0,0;2,0.3 1.7,0.3 1.7,0;0.6,0 0.59,0.09 0.57,0.18 0.54,0.26 0.5,0.34 0.44,0.41 0.37,0.47 0.3,0.52;1.65,2.86 1.73,2.82 1.82,2.79 1.91,2.77 2,2.76" segmenti="2,0,2,3.46" etichette="0.7,0.15,60°;1.65,2.55,30°;2.15,1.6,h;0.55,1.95,l;3.15,1.95,l" xmin=-0.6 xmax=4.6 ymin=-0.7 ymax=3.9 titolo="Die Höhe teilt das gleichseitige Dreieck der Seitenlänge $l$ in zwei rechtwinklige Dreiecke mit den Winkeln $30^\circ$ und $60^\circ$. Die kürzere Kathete misst $\dfrac{l}{2}$, die Höhe $h = \dfrac{l\sqrt{3}}{2}$"}

:::

## Vierecke, Umfänge und Flächeninhalte

:::definizione{#quadrilateri titolo="Vierecke"}
Ein **quadrilatero** ist ein Polygon mit vier Seiten, und die Summe seiner inneren Ecken ist $360^\circ$. Die vier Seiten der Fragen sind:

- **trapez** hat zwei parallele Seiten, die genannten Grundlagen;
- Das **Parallelogramm** hat parallele und gleiche gegenüberliegende Seiten und Diagonalen, die sich in der Mitte teilen.
- Der **Winkel** ist ein Parallelogramm mit vier geraden Ecken.
- **Rumbo** ist ein Parallelogramm mit vier gleichen Seiten, dessen Diagonalen senkrecht sind;
- Das **Quadrat** ist ein Rechteck mit vier gleichen Seiten, also auch ein Steinbutt.

Die Eigenschaften der Diagonalen dienen dem Bau rechteckiger Dreiecke. In einem Steinbutt mit Diagonalen $16$ und $12$ Halbdiagonale $8$ und $6$ sind die Katheten eines Rechtecks, das die Seite hypotenus hat, und deshalb ist die Seite $10$.
:::

:::teorema{#aree-poligoni titolo="Umfänge und Flächeninhalte von Vielecken"}
Das **perimeter** eines Polygons ist die Summe der Längen der Seiten; der **Bereich** ist die Messung der eingeschlossenen Oberfläche. Mit $b$ Basis, $h$ Höhe relativ zu dieser Basis, $l$ Seiten, $D$ und $d$ Diagonalen, $B$ und $b$ Trapez Grundlagen:
$$
\begin{aligned}
\text{Rechteck: } & A = b \cdot h, \qquad 2p = 2\,(b + h) \\[6pt]
\text{Quadrat: } & A = l^2, \qquad 2p = 4\,l \\[6pt]
\text{Parallelogramm: } & A = b \cdot h \\[6pt]
\text{Dreieck: } & A = \frac{b \cdot h}{2} \\[6pt]
\text{Raute: } & A = \frac{D \cdot d}{2} \\[6pt]
\text{Trapez: } & A = \frac{(B + b) \cdot h}{2}
\end{aligned}
$$
Das Symbol $2p$ bezeichnet den Umfang und $p$ den Halbperimeter. Alle Formeln folgen aus der Formel für ein Rechteck. Ein Dreieck hat die Hälfte der Fläche eines Parallelogramms mit der gleichen Basis und Höhe, und ein Rhombus hat die Hälfte der Fläche des Rechtecks, dessen Seiten die Längen seiner Diagonalen haben. Ein Trapez mit Basen $10$ und $6$ und Höhe $4$ hat eine Fläche $\dfrac{16 \cdot 4}{2} = 32$.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 4.5,2.5 1,2.5;8.1,1.25 9.5,3.25 10.9,1.25 9.5,-0.75" segmenti="1,2.5,1,0;8.1,1.25,10.9,1.25;9.5,3.25,9.5,-0.75" linee="1.25,0 1.25,0.25 1,0.25" etichette="2.8,-0.45,B;2.6,2.7,b;1.15,1.1,h;10.2,1.45,d;9.65,2.2,D" xmin=-0.5 xmax=11.5 ymin=-1.1 ymax=3.6 titolo="Links ein Trapez mit den parallelen Seiten $B$ und $b$, Höhe $h$ und Flächeninhalt $\dfrac{(B + b) \cdot h}{2}$. Rechts eine Raute mit Diagonalen $D$ und $d$ und Flächeninhalt $\dfrac{D \cdot d}{2}$"}

:::

:::osservazione{#unita-di-superficie titolo="Flächeneinheiten"}
Ein Bereich wird in Quadrateinheiten gemessen, und jeder Übergang zur unmittelbar unteren Längeneinheit multipliziert mit $100$ die Fläche. Da $1\ \text{m} = 100\ \text{cm}$, hat es
$$
1\ \text{m}^2 = 100\ \text{cm} \cdot 100\ \text{cm} = 10\,000\ \text{cm}^2 .
$$
Ebenso wie $1\ \text{km}^2 = 1\,000\,000\ \text{m}^2$ und $1\ \text{m}^3 = 1\,000\,000\ \text{cm}^3$. Eine Fläche von $3{,}5\ \text{m}^2$ beträgt also $35\,000\ \text{cm}^2$. Siehe das Argument Maßeinheiten für andere Umrechnungen.
:::

:::attenzione
Perimeter und Fläche variieren nicht **. Ein Rechteck $9 \times 1$ und ein Quadrat $5 \times 5$ haben den gleichen Umfang $20$, aber die Flächen sind $9$ und $25$. Zwei Zahlen mit dem gleichen Umfang können daher sehr unterschiedliche Bereiche haben, und umgekehrt.
:::

## Kreislinie und Kreisfläche

:::teorema{#circonferenza-e-cerchio titolo="Kreisumfang und Kreisfläche"}
Die **Kreis** In der Mitte $O$ und Radius $r$ ist die Gesamtheit der Punkte des Plans, die sich voneinander unterscheiden $r$ von $O$; am **Kreisscheibe** Es ist der Teil des Plans, den es enthält. Der Durchmesser ist $d = 2r$. Das Verhältnis zwischen Umfang und Durchmesser ist bei $\pi \approx 3{,}14$ angegeben und ist für alle Umgrenzungen gleich
$$
C = 2\pi r = \pi d,
\qquad
A = \pi r^2 .
$$
Mit $\pi \approx 3{,}14$, ein Kreis mit Radius $5$ cm hat Umfang $10\pi \approx 31{,}4$ cm und Fläche $25\pi \approx 78{,}5\ \text{cm}^2$. Beachte den Umfang, der Radius wird durch $2\pi$ geteilt und dann wird der Bereich berechnet: mit $C = 12\pi$ wird $r = 6$ und $A = 36\pi$. Die Formel der Fläche erfordert den Radius, so dass eine Angabe als Durchmesser halbiert werden muss, bevor sie zum Quadrat erhoben wird.
:::

:::teorema{#arco-e-settore titolo="Kreisbogen und Kreissektor"}
Ein **Eck in der Mitte**$\alpha$, d. h. ein Winkel mit dem Gipfel in der Mitte, zeigt auf dem Umfang ein**Akkus**und im Kreis ein**Kreis**. Der Bogen und der Sektor bilden jeweils den Bruch $\dfrac{\alpha}{360^\circ}$ des vollen Umfangs bzw. der Fläche:
$$
\ell = \frac{\alpha}{360^\circ} \cdot 2\pi r,
\qquad
A_{\text{Sektor}} = \frac{\alpha}{360^\circ} \cdot \pi r^2 .
$$
Die beiden Formeln sind Proportionen: Der Bogen liegt im ganzen Umfang, wie $\alpha$ bei $360^\circ$. Mit $r = 6$ und $\alpha = 60^\circ$ Der Bruch ist $\dfrac{1}{6}$, so dass der Bogen ist $2\pi$ und die Branche hat ein Gebiet $6\pi$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6" linee="3,0 2.99,0.26 2.95,0.52 2.9,0.78 2.82,1.03 2.72,1.27 2.6,1.5 2.46,1.72 2.3,1.93 2.12,2.12 1.93,2.3 1.72,2.46 1.5,2.6 1.27,2.72 1.03,2.82 0.78,2.9 0.52,2.95 0.26,2.99 0,3 -0.26,2.99 -0.52,2.95 -0.78,2.9 -1.03,2.82 -1.27,2.72 -1.5,2.6 -1.72,2.46 -1.93,2.3 -2.12,2.12 -2.3,1.93 -2.46,1.72 -2.6,1.5 -2.72,1.27 -2.82,1.03 -2.9,0.78 -2.95,0.52 -2.99,0.26 -3,0 -2.99,-0.26 -2.95,-0.52 -2.9,-0.78 -2.82,-1.03 -2.72,-1.27 -2.6,-1.5 -2.46,-1.72 -2.3,-1.93 -2.12,-2.12 -1.93,-2.3 -1.72,-2.46 -1.5,-2.6 -1.27,-2.72 -1.03,-2.82 -0.78,-2.9 -0.52,-2.95 -0.26,-2.99 0,-3 0.26,-2.99 0.52,-2.95 0.78,-2.9 1.03,-2.82 1.27,-2.72 1.5,-2.6 1.72,-2.46 1.93,-2.3 2.12,-2.12 2.3,-1.93 2.46,-1.72 2.6,-1.5 2.72,-1.27 2.82,-1.03 2.9,-0.78 2.95,-0.52 2.99,-0.26 3,0;0,0 3,0;0,0 1.5,2.6;0.6,0 0.59,0.09 0.57,0.18 0.54,0.26 0.5,0.34 0.44,0.41 0.37,0.47 0.3,0.52" punti="0,0,pieno,O" etichette="1.3,-0.35,r;0.65,0.25,α;2.85,2.0,arco" xmin=-3.4 xmax=3.6 ymin=-3.4 ymax=3.4 titolo="Der Mittelpunktswinkel $\alpha$ bestimmt einen Bogen und einen Kreissektor. Für $\alpha = 60^\circ$ entsprechen beide dem Anteil $\dfrac{60}{360} = \dfrac{1}{6}$ des Umfangs bzw. der Kreisfläche"}

:::

## Ähnlichkeit

:::definizione{#similitudine titolo="Ähnliche Figuren und Ähnlichkeitsverhältnis"}
Zwei Abbildungen sind **ähnlich**, wenn eine Vergrößerung oder Verringerung der anderen ist: die entsprechenden Winkel sind gleich und die entsprechenden Seiten sind proportional. Das konstante Verhältnis $k$ zwischen den entsprechenden Seiten wird **Gleichgewichtsverhältnis** genannt. Auch die Höhenmesser, die Höhen und alle anderen Längen sind im $k$-Verhältnis. Zwei Dreiecke mit zwei gleichen Winkeln sind ähnlich; der dritte Winkel ist ebenfalls gleich, weil in beiden Dreiecken die Summe der Winkel $180^\circ$ ist. Wenn ein Dreieck Seiten $3$, $4$, $5$ und ein ähnliches Dreieck die kleinere Seite hat, die $6$, dann $k = 2$ und die anderen Seiten sind $8$ und $10$. Die Skala einer Landkarte ist ein Vergleichsverhältnis, wie man in dem Proportionen-Thema gesehen hat.
:::

:::teorema{#rapporto-aree-volumi titolo="Flächen- und Volumenverhältnisse bei ähnlichen Figuren"}
Wenn zwei Abbildungen mit $k$ ähnlich sind, liegen ihre Bereiche im Verhältnis $k^2$ und für die Feststoffe sind die Volumen im Verhältnis $k^3$. Der Grund dafür ist, dass ein Bereich das Produkt von zwei Längen ist, jede mit $k$ multipliziert, während ein Volumen das Produkt von drei Längen ist. Die Verdoppelung der Seite eines Quadrats wird zu einem $4$ Mal größer; die Verdoppelung der Kanten eines Würfels wird zu einem $8$ Mal größeren Volumen. Eine Erhöhung um $10\%$ aller Größen multipliziert die Fläche mit $1{,}1^2 = 1{,}21$, d.h. die Zunahme um $21\%$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 0,2;5,0 11,0 5,4" linee="0.3,0 0.3,0.3 0,0.3;5.3,0 5.3,0.3 5,0.3" etichette="1.4,-0.45,3;-0.4,0.9,2;7.9,-0.45,6;4.6,1.9,4" xmin=-0.8 xmax=11.6 ymin=-0.9 ymax=4.4 titolo="Zwei ähnliche Dreiecke mit Ähnlichkeitsfaktor $k = 2$. Die Seiten verdoppeln sich, die Flächeninhalte steigen von $3$ auf $12$ und werden damit mit $k^2 = 4$ multipliziert"}

:::

:::osservazione{#cambio-di-una-dimensione titolo="Änderung nur einer Abmessung"}
Wenn sich eine einzelne Dimension ändert, bleibt die Abbildung im Allgemeinen nicht gleich. Der Änderungsfaktor des Bereichs oder Volumens hängt davon ab, wie diese Größe in der Formel erscheint. Ist der Bereich oder das Volumen proportional zu seiner Potenz, so ist der Größenskalierungsfaktor auf dieselbe Potenz zu erhöhen. Durch Verdopplung der Basis eines Rechtecks und unveränderte Höhe die Fläche verdoppelt. Im Zylinder und im Kegel erscheint der Radius im Quadrat, d. h. durch Verdoppelung des Radius und unveränderte Höhe wird das Volumen $4$mal größer als ursprünglich, während die Höhe verdoppelt und der Radius unverändert bleibt das Volumen verdoppelt.
:::

## Oberflächen und Volumina von Körpern

:::teorema{#prismi titolo="Würfel, Parallelepiped und Prisma"}
Ein **Rektumprisma** hat zwei gleich große, parallele polygonale Basen und rechteckige Mantelflächen. Die seitliche Fläche ist der Grundbereich für die Höhe, die Gesamtfläche fügt die beiden Basen hinzu und das Volumen ist die Grundfläche für die Höhe:
$$
S_{\text{Mantel}} = 2p \cdot h,
\qquad
S_{\text{ges}} = S_{\text{Mantel}} + 2\,A_{\text{Grundfläche}},
\qquad
V = A_{\text{Grundfläche}} \cdot h .
$$
Das **parallelepiped-Quadrat** der Größe $a$, $b$, $c$ ist ein Prisma mit rechteckiger Basis, so dass es Volumen $V = a \cdot b \cdot c$ und Gesamtfläche $2\,(ab + bc + ac)$ hat. Der **Kubber** von $l$ hat sechs quadratische Gesichter, also $S_{\text{ges}} = 6\,l^2$ und $V = l^3$. Ein rechteckiges Prisma mit den Dimensionen $5 \times 4 \times 3$ hat Volumen $60$ und Gesamtfläche $2\,(20 + 12 + 15) = 94$.
:::

:::teorema{#diagonale-parallelepipedo titolo="Raumdiagonale von Parallelepiped und Würfel"}
Die Raumdiagonale eines rechteckigen Prismas mit den Dimensionen $a$, $b$ und $c$ hat eine Länge von
$$
d = \sqrt{a^2 + b^2 + c^2} .
$$
Die Formel folgt, indem Sie das Pythagorean Theorem zweimal. Die Diagonale der Basis ist $e = \sqrt{a^2 + b^2}$; die Diagonale des Feststoffes ist die Hypotenuse des Dreiecks der Kathete $e$ und $c$, also $d = \sqrt{e^2 + c^2} = \sqrt{a^2 + b^2 + c^2}$. Für einen Würfel aus $l$ Kanten erhalten Sie $d = l\sqrt{3}$. Ein Quader $12 \times 4 \times 3$ hat eine Diagonale $\sqrt{144 + 16 + 9} = \sqrt{169} = 13$.

::grafico{assi=0 uguale=1 poligoni="0,0 5.2,0.9 5.2,2.9" linee="0,0 4,0 4,2 0,2 0,0;0,2 1.2,2.9 5.2,2.9 4,2;4,0 5.2,0.9 5.2,2.9;0,0 5.2,2.9" segmenti="0,0,1.2,0.9;1.2,0.9,5.2,0.9;1.2,0.9,1.2,2.9;0,0,5.2,0.9" etichette="1.9,-0.4,a;4.75,0.25,b;5.35,1.8,c;2.3,1.55,d;2.9,0.2,e" xmin=-0.5 xmax=6 ymin=-0.7 ymax=3.3 titolo="Beim Quader mit Kanten $a$, $b$, $c$ hat die Grundflächendiagonale $e$ die Länge $\sqrt{a^2 + b^2}$. Das farbige Dreieck ist rechtwinklig, daher beträgt die Raumdiagonale $d = \sqrt{e^2 + c^2} = \sqrt{a^2 + b^2 + c^2}$"}

:::

:::teorema{#piramide titolo="Pyramide"}
Eine **pyramide** hat ein Polygon und Seitenseiten-Dreiecks mit einem gemeinsamen Gipfel $V$. Sein Volumen ist ein Drittel des Volumens eines Prismas mit der gleichen Basis und Höhe:
$$
V = \frac{A_{\text{Grundfläche}} \cdot h}{3} .
$$
In einer regulären Pyramide ist die Mantelfläche $\dfrac{2p \cdot a}{2}$, wo $a$ die **Slanthöhe** ist, die Höhe einer seitlichen Seite. In einer regulären quadratischen Pyramide kann die schiefe Höhe aus der Höhe der Pyramide und die Hälfte der Seitenlänge der Basis mit dem Pythagoraean Satz gefunden werden. Mit der Grundlänge $6$ und Höhe $4$, erhalten wir $a = \sqrt{16 + 9} = 5$, seitliche Fläche $\dfrac{24 \cdot 5}{2} = 60$ und Volumen $\dfrac{36 \cdot 4}{3} = 48$.

::grafico{assi=0 uguale=1 poligoni="2.6,3.65 2.6,0.45 2,0" linee="0,0 4,0 5.2,0.9;2.6,3.65 0,0;2.6,3.65 4,0;2.6,3.65 5.2,0.9;2.6,3.65 2,0" segmenti="0,0,1.2,0.9;1.2,0.9,5.2,0.9;1.2,0.9,2.6,3.65;2.6,0.45,2.6,3.65;2.6,0.45,2,0" etichette="2.7,1.9,h;1.55,1.5,a;2.2,-0.4,l;2.7,3.8,V" xmin=-0.5 xmax=5.6 ymin=-0.7 ymax=4.3 titolo="Regelmäßige quadratische Pyramide mit Grundkante $l$. Die Höhe $h$, der Abstand $\dfrac{l}{2}$ vom Mittelpunkt der Grundfläche zur Seite und die Seitenhöhe $a$ bilden ein rechtwinkliges Dreieck. Somit gilt $a = \sqrt{h^2 + \left(\dfrac{l}{2}\right)^2}$"}

:::

:::teorema{#solidi-rotondi titolo="Zylinder, Kegel und Kugel"}
Die folgenden Formeln gelten für einen Zylinder und einen Kegel mit Grundradius $r$ und Höhe $h$ sowie für eine Kugel mit Radius $r$:
$$
\begin{aligned}
\text{Zylinder: } & S_{\text{Mantel}} = 2\pi r h, \qquad V = \pi r^2 h \\[6pt]
\text{Kegel: } & S_{\text{Mantel}} = \pi r a, \qquad V = \frac{\pi r^2 h}{3} \\[6pt]
\text{Kugel: } & S = 4\pi r^2, \qquad V = \frac{4}{3}\pi r^3
\end{aligned}
$$
Im Kegel $a = \sqrt{r^2 + h^2}$ ist das Apothema, das heißt die Hypotenuse des Dreiecks der Kathete $r$ und $h$. Wie bei einem Prisma wird das Volumen des Zylinders durch Multiplikation der Fläche seiner kreisförmigen Basis mit der Höhe berechnet. Der Kegel steht im Zylinder, wie die Pyramide im Prisma steht. Ein Kegel mit $r = 3$ und $h = 4$ hat apothema $5$, Mantelfläche $15\pi$ und Volumen $12\pi$; eine Kugel mit Radius $3$ hat Oberfläche $36\pi$ und Volumen $36\pi$.

::grafico{assi=0 uguale=1 linee="2,4 1.97,4.09 1.88,4.17 1.73,4.25 1.53,4.32 1.29,4.38 1,4.43 0.68,4.47 0.35,4.49 0,4.5 -0.35,4.49 -0.68,4.47 -1,4.43 -1.29,4.38 -1.53,4.32 -1.73,4.25 -1.88,4.17 -1.97,4.09 -2,4 -1.97,3.91 -1.88,3.83 -1.73,3.75 -1.53,3.68 -1.29,3.62 -1,3.57 -0.68,3.53 -0.35,3.51 0,3.5 0.35,3.51 0.68,3.53 1,3.57 1.29,3.62 1.53,3.68 1.73,3.75 1.88,3.83 1.97,3.91 2,4;-2,0 -1.97,-0.09 -1.88,-0.17 -1.73,-0.25 -1.53,-0.32 -1.29,-0.38 -1,-0.43 -0.68,-0.47 -0.35,-0.49 0,-0.5 0.35,-0.49 0.68,-0.47 1,-0.43 1.29,-0.38 1.53,-0.32 1.73,-0.25 1.88,-0.17 1.97,-0.09 2,0;-2,0 -2,4;2,0 2,4;4,0 4.03,-0.09 4.12,-0.17 4.27,-0.25 4.47,-0.32 4.71,-0.38 5,-0.43 5.32,-0.47 5.65,-0.49 6,-0.5 6.35,-0.49 6.68,-0.47 7,-0.43 7.29,-0.38 7.53,-0.32 7.73,-0.25 7.88,-0.17 7.97,-0.09 8,0;4,0 6,4 8,0" segmenti="2,0,1.97,0.09;1.88,0.17,1.73,0.25;1.53,0.32,1.29,0.38;1,0.43,0.68,0.47;0.35,0.49,0,0.5;-0.35,0.49,-0.68,0.47;-1,0.43,-1.29,0.38;-1.53,0.32,-1.73,0.25;-1.88,0.17,-1.97,0.09;8,0,7.97,0.09;7.88,0.17,7.73,0.25;7.53,0.32,7.29,0.38;7,0.43,6.68,0.47;6.35,0.49,6,0.5;5.65,0.49,5.32,0.47;5,0.43,4.71,0.38;4.47,0.32,4.27,0.25;4.12,0.17,4.03,0.09;0,0,0,4;0,0,2,0;6,0,6,4;6,0,8,0" punti="0,0,pieno;6,0,pieno" etichette="0.8,0.15,r;-0.45,2,h;6.8,0.15,r;5.6,2,h;7.25,2.2,a" xmin=-2.6 xmax=8.6 ymin=-0.9 ymax=4.9 titolo="Zylinder und Kegel mit Grundkreisradius $r$ und Höhe $h$. Beim Kegel ist die Mantellinie $a$ die Hypotenuse des rechtwinkligen Dreiecks mit den Katheten $r$ und $h$"}

:::

:::osservazione{#volumi-e-litri titolo="Volumina und Hohlmaße"}
Für Tanks und Behälter, konvertieren Volumen in Liter mit $1\ \text{dm}^3 = 1$ Liter, also $1\ \text{m}^3 = 1000$ Liter. Ein quadratförmiges Becken mit $3\ \text{m} \times 1{,}5\ \text{m} \times 0{,}8\ \text{m}$ Volumen $3{,}6\ \text{m}^3$ und enthält daher $3600$ Liter. Siehe das Argument Maßeinheiten für andere Umrechnungen zwischen Volumen und Kapazität.
:::

## Die kartesische Ebene

:::teorema{#distanza-e-punto-medio titolo="Abstand zweier Punkte und Mittelpunkt der Verbindungsstrecke"}
In der kartesischen Ebene gibt ein Paar von Zahlen $(x, y)$, die horizontalen und vertikalen Koordinaten, jeden Punkt an. Der Abstand zwischen $A(x_1, y_1)$ und $B(x_2, y_2)$ und der Mittelpunkt $M$ der Strecke $AB$ wird durch
$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2},
\qquad
M = \left( \frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2} \right) .
$$
Die Formel der Entfernung ist das Theorem von Pythagora, das auf das rechtwinkliges Dreieck mit den Katheten parallel zu den Achsen, $|x_2 - x_1|$ und $|y_2 - y_1|$ lang, angewendet wird. Die Koordinaten des Mittelpunkts sind die Mittelwerte der Extremkoordinaten. Für $A(1, 1)$ und $B(5, 4)$ man erhält $\overline{AB} = \sqrt{16 + 9} = 5$ und $M = (3;\ 2{,}5)$, wo der Semikolon-Punkt die Koordinaten trennt, weil der zweite ein Dezimalkomma enthält.

::grafico{xmin=-1 xmax=6 ymin=-1 ymax=5 uguale=1 linee="1,1 5,4" punti="1,1,pieno,A;5,4,pieno,B" segmenti="1,1,5,1;5,1,5,4" etichette="2.9,0.55,4;5.15,2.4,3;2.6,2.55,5" titolo="Der Abstand zwischen $A(1, 1)$ und $B(5, 4)$ ist die Hypotenusenlänge des rechtwinkligen Dreiecks mit den Katheten $5 - 1 = 4$ und $4 - 1 = 3$. Somit gilt $\overline{AB} = 5$"}

:::

:::definizione{#retta titolo="Gerade y = mx + q"}
Jede nicht vertikale Gerade hat Gleichung $y = mx + q$. Die Zahl $q$ ist der**Abfang**, d. h. die Reihenfolge der Stelle, an der die Gerade die Achse $y$ schneidet, da $x = 0$ $y = q$ erreicht. Die Zahl $m$ ist die **Steigung**, d.h. die Zunahme der $y$ wenn $x$ erhöht um $1$; wenn die Gerade durch zwei Punkte geht $(x_1, y_1)$ und $(x_2, y_2)$ es gilt
$$
m = \frac{y_2 - y_1}{x_2 - x_1} .
$$
Die Gerade steigt, wenn $m > 0$ fällt, wenn $m < 0$ und ist horizontal, wenn $m = 0$. Die Gerade $y = 2x - 1$ überquert die $y$-Achse bei $(0, -1)$ und die $x$-Achse bei $2x - 1 = 0$, das heißt bei $\left( \dfrac{1}{2}, 0 \right)$. In Prüfungsfragen kann eine Gerade eine Menge beschreiben, die von einem festen Startbetrag zu konstantem Kurs steigt, wie z.B. die Kosten für eine Dienstleistung mit einer festen Gebühr $q$ und einen Satz von $m$ pro Einheit.

::grafico{f="2*x-1" xmin=-2 xmax=4 ymin=-2 ymax=6 uguale=1 legenda="y = 2x - 1" punti="0,-1,pieno,q;0.5,0,pieno" segmenti="1,1,2,1;2,1,2,3" etichette="1.4,0.6,1;2.15,1.9,2" titolo="Die Gerade $y = 2x - 1$ schneidet die $y$-Achse im Punkt mit der Ordinate $q = -1$. Bei einer Verschiebung um $1$ nach rechts steigt sie um $2$. Die Steigung beträgt also $m = 2$"}

:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Kontrollen und Abkürzungen bei Geometrieaufgaben"}
Einige Beobachtungen können helfen, viele Geometriefragen in Sekunden zu lösen.

- **Erkennen Sie die Pythagorikterne** und Dreiecke mit Ecken von $30^\circ$, $45^\circ$ und $60^\circ$: mit Hypotenuse $26$ und einem Kathete $10$ ist der andere $24$, weil $(10, 24, 26)$ doppelt $(5, 12, 13)$ ist.
- **Größe prüfen**: Ein Umfang ist eine Länge, ein Bereich ist das Produkt von zwei Längen und ein Volumen von drei. Eine Option in $\text{cm}^2$ für ein Volumen ist sofort ausgeschlossen.
- **Verwenden Sie die Ähnlichkeitsfaktoren** $k$, $k^2$ und $k^3$ anstatt neu zu berechnen: Wenn der Radius einer dreifachen Kugel multipliziert mit $27$.
- **Stimmen** das Ergebnis mit $\pi \approx 3$: ein Kreis des Radius $10$ hat eine Fläche von etwas größer als $300$, so dass zwischen $31{,}4$, $314$ und $3140$ die Antwort $314$ ist.
- **Verstellen der Größe**: Hypotenus ist die längste Seite, aber kleiner als die Summe der Katheten, und die Diagonale eines Parallelpfeifens ist kleiner als die Summe der drei Dimensionen.

Falsche Entscheidungen kommen in der Regel von der Verwendung des Durchmessers anstelle des Radius, die Teilung durch $2$ oder $3$ im Bereich eines Dreiecks oder das Volumen eines Kegels oder Pyramide, oder mit einem Faktor von $10$ oder $100$ bei der Umwandlung Einheiten der Fläche.
:::
