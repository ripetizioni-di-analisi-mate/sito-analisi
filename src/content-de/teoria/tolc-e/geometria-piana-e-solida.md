---
titolo: "Geometrie in der Ebene und im Raum"
sommario: "Winkel, Dreiecke, Satz des Pythagoras, Ähnlichkeit, Vielecke, Kreislinie und Kreisfläche, Umfänge und Flächeninhalte, Oberflächen und Volumina von Körpern."
---

## Strecken und Winkel

:::definizione{#segmenti-e-angoli titolo="Strecken, Winkel und ihre Maße"}
Eine **Strecke** ist der Teil einer Geraden zwischen zwei Punkten, den Endpunkten. Die Strecke mit den Endpunkten $A$ und $B$ bezeichnet man mit $AB$. Dieselbe Schreibweise verwendet man auch für ihre Länge. Der **Mittelpunkt** einer Strecke teilt sie in zwei gleich lange Teile.

Ein **Winkel**ist die Region der Ebene zwischen zwei Strahlen mit einem gemeinsamen Endpunkt, dem**vertex**. Der Winkel mit dem Wirbel $O$, dessen Seiten durch $A$ und $B$ verlaufen, wird durch $A\widehat{O}B$ bezeichnet. Winkel werden in **Grad** gemessen, mit $^\circ$ bezeichnet. Eine volle Wende um den Scheitelpunkt misst $360^\circ$.

| Winkel | Breite |
|---|---|
| Rund | $360^\circ$ |
| flach | $180^\circ$ |
| Rekt | $90^\circ$ |
| akute | unter $90^\circ$ |
| Oktus | zwischen $90^\circ$ und $180^\circ$ |

Zwei Linien, die sich im rechten Winkel treffen, sind **senkrecht**. Zwei Winkel sind **komplementär**, wenn ihre Maßnahmen bis zu $90^\circ$ und **zusätzlich** addieren, wenn sie bis zu $180^\circ$ betragen. Ein Winkel von $28^\circ$ hat eine Ergänzung von $90^\circ - 28^\circ = 62^\circ$ und eine Ergänzung von $180^\circ - 28^\circ = 152^\circ$.

In einem Tortendiagramm stellt eine volle Kurve das Gesamtbild dar, so dass eine Kategorie, die $25\%$ der Gesamtsumme ausmacht, einen Winkel von $0{,}25 \cdot 360^\circ = 90^\circ$ einnimmt.
:::

:::teorema{#angoli-tra-rette titolo="Scheitelwinkel und parallele Geraden"}
Zwei Linien, die sich an einem Punkt kreuzen, bilden vier Winkel. Zwei von ihnen, die sich gegenübereinander befinden, sagen sich **gegensätzlich zum Gipfel** und haben dieselbe Breite, weil sie um den gleichen Winkel ergänzt werden.

Zwei verschiedene Linien in der gleichen Ebene sind **parallel**, wenn sie nie kreuzen. Eine Linie, die beide durchquert, wird als **transversal** bezeichnet. Es bildet acht Winkel mit den parallelen Geraden.

- **Korrespondierende Winkel** nehmen die gleiche Position relativ zu den parallelen Geraden ein und sind gleich.
- Die Winkel **alterni innen** zwischen den parallelen Winkeln und zwischen den gegenüberliegenden Seiten des Querabschnitts sind gleich.
- Die inneren **verheirateten Winkel** zwischen den parallelen Winkeln und zwischen den Querflächen sind zusätzlich zu berücksichtigen.

Wenn einer der acht Winkel $58^\circ$ misst, messen die vier akuten Winkel $58^\circ$ und die vier stumpfen Winkel $180^\circ - 58^\circ = 122^\circ$.
:::

::grafico{assi=0 uguale=1 linee="-3,0 4.4,0;-3,2 4.4,2;-0.79,-1.27 2.07,3.31;0.6,0 0.6,0.07 0.58,0.13 0.57,0.2 0.54,0.26 0.51,0.32 0.47,0.37 0.42,0.43 0.37,0.47 0.32,0.51;1.85,2 1.85,2.07 1.83,2.13 1.82,2.2 1.79,2.26 1.76,2.32 1.72,2.37 1.67,2.43 1.62,2.47 1.57,2.51;0.65,2 0.65,1.93 0.66,1.87 0.68,1.8 0.71,1.74 0.74,1.68 0.78,1.63 0.83,1.57 0.88,1.53 0.93,1.49;1.01,1.62 1.05,1.6 1.1,1.58 1.14,1.56 1.19,1.55 1.24,1.55 1.29,1.55 1.33,1.56 1.38,1.57 1.42,1.59 1.47,1.61 1.51,1.63 1.55,1.66 1.58,1.69 1.61,1.73 1.64,1.77 1.66,1.81 1.68,1.86 1.69,1.9 1.7,1.95 1.7,2" etichette="0.72,0.22,58°;1.97,2.22,58°;-0.2,1.55,58°;1.7,1.35,122°;4.55,-0.1,r;4.55,1.9,s;2.22,3.31,t" xmin=-3.4 xmax=5.2 ymin=-1.6 ymax=3.7 legenda=0 titolo="Die parallelen Geraden $r$ und $s$ werden von der Transversalen $t$ geschnitten. Die vier spitzen Winkel messen $58^\circ$ und die vier stumpfen $122^\circ$"}

## Dreiecke

:::definizione{#classificazione-triangoli titolo="Einteilung der Dreiecke"}
Ein **Dreieck** ist die ebene Abbildung, die durch drei Strecken, die **late**, begrenzt wird, die zwei bis zwei nicht harmonierte Punkte, die **vertics**, verbindet. Im Vergleich zu den Seiten ist ein Dreieck

- Ein **equilateral** Dreieck hat drei gleiche Seiten.
- **Isoskeln**, wenn sie zwei gleiche Seiten hat. Die dritte Seite wird als **base** bezeichnet und die beiden Ecken, die die Basis als Seite haben, sind gleich, so genannte Ecken an der Basis.
- **Skalen** wenn er die drei Seiten hat.

Im Vergleich zu den Ecken ist ein Dreieck **akutwinkel**, wenn es drei akute Winkel hat, **Rektwinkel**, wenn es einen rechten Winkel hat, **ottusEckwinkel**, wenn es einen stumpfen Winkel hat.

Die **Höhe** einer Seite ist die Strecke, das vom gegenüberliegenden Gipfel beginnt und senkrecht zur Seite oder zu ihrer Verlängerung verläuft. In einem gleichschenkligen Dreieck geht die Höhe der Basis durch den mittleren Punkt der Basis, dann teilt das Dreieck in zwei gleiche rechtwinklige Dreiecke.

In jedem Dreieck ist jede Seite kleiner als die Summe der beiden anderen. Strecken der Längen $3$, $4$ und $9$ können kein Dreieck bilden, weil $9 > 3 + 4$.
:::

:::teorema{#somma-angoli-triangolo titolo="Innenwinkelsumme im Dreieck"}
Die Innenwinkel eines beliebigen Dreiecks addieren sich zu $180^\circ$. Bezeichnend ihre Maßnahmen durch $\alpha$, $\beta$ und $\gamma$ (alpha, beta und gamma), schreiben wir
$$
\alpha + \beta + \gamma = 180^\circ.
$$
Die Eigenschaft wird durch die Verfolgung eines Punktes parallel zur gegenüberliegenden Seite erreicht. In diesem Gipfel bilden sich drei Ecken, die einen flachen Winkel bilden: einer ist ein Winkel des Dreiecks und die anderen beiden sind gleich den beiden verbleibenden Ecken, weil sie abwechselnd innen sind.

Wenn zwei Winkel bekannt sind, finden Sie den dritten durch Subtraktion. Wenn $\alpha = 52^\circ$ und $\beta = 71^\circ$, dann $\gamma = 180^\circ - 52^\circ - 71^\circ = 57^\circ$. Drei nützliche Fakten folgen aus der Winkelsumme.

- In einem gleichseitigen Dreieck sind die drei Winkel gleich, also misst jeder $60^\circ$.
- In einem rechtwinkligen Dreieck ergänzen sich die beiden akuten Winkel.
- Ein **Außenwinkel** wird von einer Seite und der Verlängerung einer angrenzenden Seite gebildet. Es ist zusätzlich zum Innenwinkel an diesem Eckpunkt, so dass es die Summe der beiden verbleibenden Innenwinkel entspricht. In unserem Beispiel misst der Außenwinkel neben $\gamma$ $180^\circ - 57^\circ = 123^\circ$, was $52^\circ + 71^\circ$ entspricht.
:::

:::teorema{#criteri-di-congruenza titolo="Kongruenzsätze"}
Zwei Dreiecke sind **kongruente**, wenn Sie Punkt für Punkt überlappen können, und in diesem Fall haben sie die gleichen drei Seiten und die drei Ecken. Zwei Dreiecke sind kongruent, wenn sie gleich sind

- zwei Seiten und der Winkel zwischen ihnen (erstes Kriterium);
- eine Seite und die beiden Ecken, die diese Seite gemeinsam haben (zweites Kriterium);
- die drei Seiten (drittes Kriterium).

Die Diagonale eines Rechtecks, das heißt die Strecke, das zwei gegensätzliche Eckpunkte verbindet, teilt es in zwei Dreiecke mit den drei gleichen Seiten. Die beiden Dreiecke sind für das dritte Kriterium kongruent, so dass die Fläche jedes einzelnen ist die Hälfte der Fläche des Rechtecks.
:::

:::teorema{#teorema-di-pitagora titolo="Satz des Pythagoras"}
In einem rechtwinkligen Dreieck sind die beiden Seiten, die den rechten Winkel bilden, die **Katheten** und die Seite gegenüber dem rechten Winkel ist die **Hypotenuse**. Die Hypotenuse ist die längste Seite. Wenn $a$ und $b$ die Länge der Katheten und $c$ die Länge der Hypotenuse sind, dann
$$
a^2 + b^2 = c^2.
$$
Diese Relation erlaubt es, eine Seite zu berechnen, wenn die anderen beiden bekannt sind.

- Mit den Katheten $6$ und $8$, bekommen wir $c^2 = 36 + 64 = 100$, also $c = \sqrt{100} = 10$.
- Mit einer Hypotenuse von Länge $26$ und einer Kathete Länge $10$, erhalten wir $b^2 = 26^2 - 10^2 = 676 - 100 = 576$, also $b = 24$.

Auch umgekehrt: Wenn die Seiten eines Dreiecks $a^2 + b^2 = c^2$ erfüllen, ist das Dreieck Rechteck und der gerade Winkel ist Seite $c$ gegenübergestellt. Ein Dreieck mit Seiten $20$, $21$ und $29$ ist Rechteck, weil $400 + 441 = 841 = 29^2$.

Drei ganze Zahlen, die den Bericht erfüllen, bilden eine **pythagorische**-terna. Die häufigsten Terne sind $(3, 4, 5)$, $(5, 12, 13)$, $(8, 15, 17)$ und $(7, 24, 25)$. Wenn man die drei Zahlen einer Niere mit einer anderen Zahl multipliziert, erhält man eine andere Niere: von $(3, 4, 5)$ erhält man $(6, 8, 10)$ und $(9, 12, 15)$.
:::

:::teorema{#triangoli-notevoli titolo="Dreiecke mit Winkeln von 45°, 30° und 60°"}
Die Diagonale teilt ein Quadrat der Seite $l$ in zwei rechtwinklige Dreiecke, die gleichschenkelig rechteckig sind, die die scharfen Winkel von $45^\circ$ haben. Für der Satz von Pythagora erfüllt die Diagonale $d$ $d^2 = l^2 + l^2 = 2l^2$, also
$$
d = l\sqrt{2}.
$$
Eine Höhe teilt ein gleichseitiges Dreieck der Seitenlänge $l$ in zwei rechtwinklige Dreiecke mit akuten Winkeln von $30^\circ$ und $60^\circ$. In jedem Dreieck hat die Hypotenuse Länge $l$ und die Kathete gegenüber dem $30^\circ$ Winkel hat Länge $\dfrac{l}{2}$. Die Höhe $h$ erfüllt daher $h^2 = l^2 - \left(\dfrac{l}{2}\right)^2 = \dfrac{3}{4}\,l^2$, so
$$
h = \frac{l\sqrt{3}}{2}.
$$
In einem rechtwinkligen Dreieck mit Winkeln von $30^\circ$ und $60^\circ$ ist der kleinere Kathete daher die Hälfte der Hypotenuse, und der größere Kathet ist der kleinere Kathet mit $\sqrt{3}$ multipliziert. Mit hypothetischer $10$ messen die Katheten $5$ und $5\sqrt{3}$. Ein Quadrat der Seite $7$ hat eine Diagonale $7\sqrt{2}$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 2.6,0 2.6,2.6;5,0 7,0 7,3.46" linee="0,0 2.6,0 2.6,2.6 0,2.6 0,0;0,0 2.6,2.6;5,0 9,0 7,3.46 5,0;0.6,0 0.6,0.07 0.58,0.13 0.57,0.2 0.54,0.26 0.51,0.32 0.47,0.37 0.42,0.42;5.6,0 5.6,0.06 5.59,0.12 5.57,0.19 5.55,0.24 5.52,0.3 5.49,0.35 5.45,0.4 5.4,0.45 5.35,0.49 5.3,0.52;6.62,2.81 6.68,2.78 6.74,2.76 6.81,2.74 6.87,2.73 6.93,2.72 7,2.71;2.35,0 2.35,0.25 2.6,0.25;6.75,0 6.75,0.25 7,0.25" segmenti="7,0,7,3.46" etichette="1.2,-0.45,1;2.75,1.2,1;0.55,1.4,√2;0.75,0.16,45°;5.9,-0.45,1;5.45,1.83,2;7.15,1.53,√3;5.72,0.2,60°;6.38,2.26,30°" xmin=-0.7 xmax=9.8 ymin=-0.8 ymax=4.1 legenda=0 titolo="Links ein Quadrat mit Seitenlänge $1$ und Diagonalenlänge $\sqrt{2}$. Rechts ein gleichseitiges Dreieck mit Seitenlänge $2$. Die Höhe zerlegt es in zwei rechtwinklige Dreiecke mit den Katheten $1$ und $\sqrt{3}$"}

## Ähnlichkeit und Strahlensätze

:::definizione{#triangoli-simili titolo="Ähnliche Dreiecke"}
Zwei Dreiecke sind **ähnlich**, wenn sie die Ecken ordentlich gleich haben. Die Seiten, die gleichen Winkeln gegenüberstehen, sind gleich. In zwei ähnlichen Dreiecken ist das Verhältnis zwischen zwei entsprechenden Seiten für die drei Seitenpaare gleich und wird als **Quality-Verhältnis** bezeichnet, angegeben mit $k$.

Umgekehrt sind zwei Dreiecke mit proportionalen Seitenlängen ähnlich. Das Dreieck mit den Seiten $2$, $3$ und $4$ ist ähnlich dem Dreieck mit den Seiten $5$, $7{,}5$ und $10$, da die drei Verhältnisse gleich sind:
$$
\frac{5}{2} = \frac{7{,}5}{3} = \frac{10}{4} = 2{,}5.
$$
Die Summe der Winkel eines Dreiecks ist $180^\circ$, also zwei Dreiecke, die zwei gleiche Winkel haben, sind auch das dritte gleich und sind ähnlich. Mit diesem Kriterium werden Längen berechnet, die nicht direkt gemessen werden können. Zu einem Zeitpunkt bilden die Sonnenstrahlen mit dem Boden den gleichen Winkel, dann bilden ein senkrechter Pfahl und ein Gebäude mit ihren Schatten zwei ähnliche rechtwinklige Dreiecke. Wenn ein Pfosten von $3\,\mathrm{m}$ einen Schatten von $2\,\mathrm{m}$ hat und das Gebäude einen Schatten von $14\,\mathrm{m}$, die Höhe $x$ des Gebäudes entspricht dem Anteil $x : 14 = 3 : 2$, von dem $x = \dfrac{3 \cdot 14}{2} = 21\,\mathrm{m}$.
:::

:::teorema{#teorema-di-talete titolo="Strahlensatz"}
Drei oder mehr parallele Geraden trennen auf zwei quervergrenzten Strecken: Das Verhältnis zwischen zwei Strecken eines Querschnitts entspricht dem Verhältnis zwischen den entsprechenden Strecken des anderen. Wenn die Parallelen den ersten Querschnitt in den Punkten $A$, $B$, $C$ und den zweiten in den Punkten $A'$, $B'$, $C'$ treffen, gilt:
$$
\frac{AB}{BC} = \frac{A'B'}{B'C'}.
$$
Wenn $AB = 2$, $BC = 3$ und $A'B' = 4$, dann $\dfrac{2}{3} = \dfrac{4}{B'C'}$, was $B'C' = 6$.

Im Dreieck $ABC$ trifft eine Linie parallel zur Seite $BC$ die Seite $AB$ in $D$ und die Seite $AC$ in $E$. Das Dreieck $ADE$ hat die gleichen Winkel wie $ABC$, weil die Winkel in $D$ und in $B$ entsprechen, so dass die beiden Dreiecke sind ähnlich:
$$
\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}.
$$
Mit $AD = 2$, $AB = 8$ und $BC = 12$ erhalten Sie $DE = \dfrac{2}{8} \cdot 12 = 3$.
:::

::grafico{assi=0 uguale=1 linee="-1.2,0 13,0;-1.2,2.94 13,2.94;-1.2,4.9 13,4.9;-0.13,-0.64 1.11,5.54;12.73,-0.34 2.79,5.24" punti="0.98,4.9,pieno;0.59,2.94,pieno;0,0,pieno;3.4,4.9,pieno;6.89,2.94,pieno;12.12,0,pieno" etichette="0.43,5.15,A;-0.01,3.19,B;-0.6,0.25,C;3.7,5.15,A′;7.19,3.19,B′;12.42,0.25,C′;0.98,3.82,2;0.49,1.37,3;5.39,3.97,4;9.75,1.52,6" xmin=-1.6 xmax=13.6 ymin=-1 ymax=5.9 legenda=0 titolo="Drei Parallelen schneiden zwei Transversalen. Die Strecken $AB = 2$ und $BC = 3$ stehen im selben Verhältnis wie die entsprechenden Strecken $A'B' = 4$ und $B'C' = 6$"}

:::attenzione
Beim Vergleich der ähnlichen Dreiecke $ADE$ und $ABC$, passen $AD$ mit der gesamten Seite $AB$. Für $AD = 2$ und $DB = 6$ beträgt das Verhältnis der entsprechenden Seiten $\dfrac{DE}{BC} = \dfrac{2}{8}$. Das Verhältnis $\dfrac{2}{6}$ entspricht stattdessen $\dfrac{AE}{EC}$ durch das Abfangtheorem.
:::

## Vierecke und regelmäßige Vielecke

:::definizione{#quadrilateri titolo="Vierecke"}
Ein **Polygon** ist die ebene Abbildung, die durch eine geschlossene Bruchlinie begrenzt ist, deren Strecken die Seiten sind. Eine **diagonale** ist eine Strecke, das zwei nicht aufeinander folgende Eckpunkte verbindet. Ein **quadrilatero** ist ein Polygon mit vier Seiten.

| Viereck | Begriffsbestimmung | Eigenschaften |
|---|---|---|
| Trapez | zwei parallele Seiten, so genannte Basen | Höhe ist der Abstand zwischen den Basen |
| Parallelogramm | Parallel gegenüberliegende Seiten | gleiche gegenüberliegende Seiten, gleiche gegenüberliegende Winkel, diagonale, die sich in der Mitte teilen |
| Richtig | vier gerade Winkel | Diagonale gleich |
| Steinbutt | vier gleiche Seiten | Diagonalen senkrecht |
| Quadrat | Vier gerade Ecken und vier gleiche Seiten | Diagonalen gleich und senkrecht |

Rechtecke, Rauten und Quadrate sind alle Parallelogramme und teilen ihre Eigenschaften. In einem Parallelogramm sind die benachbarten Winkel zusätzlich, weil sie simultane Innenwinkel zwischen parallelen Geraden sind. Wenn ein Winkel $70^\circ$ misst, messen die restlichen Winkel $110^\circ$, $70^\circ$ und $110^\circ$.

Die Diagonalen eines Steinbutts teilen ihn in vier gleiche rechtwinklige Dreiecke, die für die Kathete die zwei halben Diagonalen und für die hypotenus Seite haben. Ein Steinbutt mit Diagonalen $6$ und $8$ hat Seite $\sqrt{3^2 + 4^2} = 5$.
:::

:::teorema{#somma-angoli-poligono titolo="Innenwinkelsumme eines Vielecks"}
Ein Polygon ist **convex**, wenn alle seine inneren Winkel kleiner als $180^\circ$ sind. Die Summe der Innenwinkel eines konvexen Polygons mit $n$ Seiten ist
$$
(n - 2) \cdot 180^\circ.
$$
Die Diagonalen von einem Eckpunkt aus, teilen das Polygon in $n - 2$ Dreiecke, und die Summe der Winkel jedes Dreiecks ist $180^\circ$. Für einen Vierecks ist die Summe $2 \cdot 180^\circ = 360^\circ$, für einen Sechsecks ist $4 \cdot 180^\circ = 720^\circ$.

Ein **Normales Polygon** hat alle gleichen Seiten und Winkel, so dass jeder innere Winkel durch Division der Summe durch $n$ entsteht. In einem Sechseck ist jeder Winkel $\dfrac{720^\circ}{6} = 120^\circ$.

In einem konvexen Polygon ist die Summe der äußeren Ecken, einer für jeden Gipfel, $360^\circ$ für jede Anzahl von Seiten. In einem regelbaren Polygon misst jeder Außenwinkel daher $\dfrac{360^\circ}{n}$. Dieser Bericht gibt die Anzahl der Seiten, wenn ein Winkel bekannt ist: ein regelmäßiger Polygon mit Außenwinkeln von $40^\circ$ hat $\dfrac{360}{40} = 9$ Seiten.
:::

::grafico{assi=0 uguale=1 poligoni="0,2.4 -2.08,1.2 -2.08,-1.2 0,-2.4 2.08,-1.2 2.08,1.2" linee="0,2.4 -2.08,1.2 -2.08,-1.2 0,-2.4 2.08,-1.2 2.08,1.2 0,2.4" segmenti="0,2.4,-2.08,-1.2;0,2.4,0,-2.4;0,2.4,2.08,-1.2" etichette="-1.6,0.75,1;-0.75,-0.55,2;0.55,-0.55,3;1.4,0.75,4" xmin=-4.4 xmax=4.4 ymin=-2.8 ymax=2.9 legenda=0 titolo="Die Diagonalen von einer Ecke aus zerlegen das Sechseck in $6 - 2 = 4$ Dreiecke. Die Innenwinkelsumme beträgt daher $4 \cdot 180^\circ = 720^\circ$"}

## Umfänge und Flächeninhalte

:::teorema{#aree-poligoni titolo="Umfang und Fläche von Vielecken"}
Das **Perimeter** eines Polygons ist die Summe der Längen seiner Seiten. Die **Flächeninhalt** misst die Fläche: ein Quadrat der Seite $1\,\mathrm{cm}$ Fläche $1\,\mathrm{cm}^2$, das heißt "ein Quadratzentimeter."

| Abbildung | Gebiet | Beispiel |
|---|---|---|
| Grundwinkel $b$ und Höhe $h$ | $b \cdot h$ | $7 \cdot 4 = 28$ |
| Seitenquarrat $l$ | $l^2$ | $5^2 = 25$ |
| Basis-Gleichbildbild $b$ und Höhe $h$ | $b \cdot h$ | $8 \cdot 5 = 40$ |
| Grunddreieck $b$ und Höhe $h$ | $\dfrac{b \cdot h}{2}$ | $\dfrac{10 \cdot 6}{2} = 30$ |
| Diagonalrutsche $d_1$ und $d_2$ | $\dfrac{d_1 \cdot d_2}{2}$ | $\dfrac{8 \cdot 6}{2} = 24$ |
| Basistrapez $B$ und $b$ und Höhe $h$ | $\dfrac{(B + b) \cdot h}{2}$ | $\dfrac{(9 + 5) \cdot 4}{2} = 28$ |

In jeder Formel ist die Höhe senkrecht zur Basis. Ein dreieckiges Stück von einem Ende eines Parallelogramms zu einem anderen Ende zu schneiden, gibt ein Rechteck mit der gleichen Basis, Höhe und Fläche. Eine Diagonale teilt ein Parallelogramm in zwei kongruente Dreiecke, so dass die Fläche eines Dreiecks das halbe Produkt seiner Basis und Höhe ist. In einem rechtwinkligen Dreieck dient eine Kathete als Basis und das andere als Höhe.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 5.2,2.5 1.2,2.5;7,0 12.2,0 10.6,2.5 8,2.5" linee="0,0 4,0 5.2,2.5 1.2,2.5 0,0;7,0 12.2,0 10.6,2.5 8,2.5 7,0;1.2,0.25 1.45,0.25 1.45,0;8,0.25 8.25,0.25 8.25,0" segmenti="1.2,2.5,1.2,0;8,2.5,8,0" etichette="2.4,-0.5,b;1.35,1.15,h;9.5,-0.5,B;9.2,2.7,b;8.15,1.15,h" xmin=-0.6 xmax=12.8 ymin=-0.9 ymax=3.3 legenda=0 titolo="Links ein Parallelogramm mit Grundseite $b$, Höhe $h$ und Flächeninhalt $b \cdot h$. Rechts ein Trapez mit den parallelen Seiten $B$ und $b$, Höhe $h$ und Flächeninhalt $\dfrac{(B + b) \cdot h}{2}$"}

:::esempio{titolo="Fläche eines gleichseitigen Dreiecks und eines regelmäßigen Sechsecks"}
Ein gleichseitiges Dreieck der Seite $l$ hat Höhe $\dfrac{l\sqrt{3}}{2}$, also ist sein Bereich
$$
\frac{1}{2} \cdot l \cdot \frac{l\sqrt{3}}{2} = \frac{l^2\sqrt{3}}{4}.
$$
Für $l = 4$ ist die Fläche $4\sqrt{3}$. Ein reguläres Sechseck besteht aus sechs gleichseitigen Dreiecken mit der gleichen Seite wie seine, so dass ein gleichmäßiges Sechseck der Seite $4$ hat Fläche $6 \cdot 4\sqrt{3} = 24\sqrt{3}$.
:::

## Kreislinie und Kreisfläche

:::definizione{#circonferenza-e-cerchio titolo="Kreislinie und Kreisfläche"}
Der **Kreis** mit Zentrum $O$ und Radius $r$ ist die Punktemenge in der Ebene in der Entfernung $r$ von $O$. Der **Kreis** ist der durch den Umfang abgegrenzte Teil der Ebene. Ein **cord** ist eine Strecke mit Extremen auf dem Umfang. Ein Sehne, der durch die Mitte verläuft, ist ein **Durchmesser** und hat eine Länge von $2r$. Ein **Bogen** ist der Umfang zwischen zwei Punkten.

Das Verhältnis zwischen der Länge eines Umfangs und seinem Durchmesser ist bei allen Umfängen gleich. Diese Zahl wird mit dem griechischen Buchstaben $\pi$ (griechische Pi) bezeichnet und ist irrational: $\pi = 3{,}14159\dots$ Bei den Zahlen wird der ungefähre Wert $\pi \approx 3{,}14$, wobei das Symbol $\approx$ "etwa gleich" lautet, verwendet. Die Länge $C$ des Umfanges und die Fläche $A$ des Kreises sind
$$
C = 2\pi r, \qquad A = \pi r^2.
$$
Für $r = 4\,\mathrm{cm}$ erhalten Sie $C = 8\pi \approx 25{,}12\,\mathrm{cm}$ und $A = 16\pi \approx 50{,}24\,\mathrm{cm}^2$.

Die Region zwischen zwei Zirkussen mit demselben Zentrum und $R > r$ Strahlen wird **Kronkreis** genannt. Seine Fläche wird durch den Unterschied zwischen den Bereichen der beiden Kreise berechnet: mit $R = 5$ und $r = 3$ ist $25\pi - 9\pi = 16\pi$.
:::

:::teorema{#arco-e-settore titolo="Bogenlänge und Sektorfläche"}
Ein **Eck in der Mitte** ist ein Winkel, der den Höhepunkt in der Mitte des Umfanges hat. Der **Rundkreis** ist der Teil eines Kreises zwischen den beiden Strahlen, die den Winkel bilden. Die Länge des Bogens und der Bereich des Sektors sind direkt proportional zur Breite $\alpha$ des Winkels in der Mitte, und der Winkel um den Kreis entsprechen den gesamten Umfang und den ganzen Kreis. Also gilt
$$
\text{Bogen} = \frac{\alpha}{360^\circ} \cdot 2\pi r, \qquad \text{Sektor} = \frac{\alpha}{360^\circ} \cdot \pi r^2.
$$
Mit $r = 6$ und $\alpha = 60^\circ$ ist der Anteil $\dfrac{60}{360} = \dfrac{1}{6}$. Der Bogen hat eine Länge von $\dfrac{1}{6} \cdot 12\pi = 2\pi$ und der Sektor hat eine Fläche von $\dfrac{1}{6} \cdot 36\pi = 6\pi$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 5.98,0.52 5.91,1.04 5.8,1.55 5.64,2.05 5.44,2.54 5.2,3 4.91,3.44 4.6,3.86 4.24,4.24 3.86,4.6 3.44,4.91 3,5.2" linee="6,0 5.99,0.42 5.94,0.84 5.87,1.25 5.77,1.65 5.64,2.05 5.48,2.44 5.3,2.82 5.09,3.18 4.85,3.53 4.6,3.86 4.32,4.17 4.01,4.46 3.69,4.73 3.36,4.97 3,5.2 2.63,5.39 2.25,5.56 1.85,5.71 1.45,5.82 1.04,5.91 0.63,5.97 0.21,6 -0.21,6 -0.63,5.97 -1.04,5.91 -1.45,5.82 -1.85,5.71 -2.25,5.56 -2.63,5.39 -3,5.2 -3.36,4.97 -3.69,4.73 -4.01,4.46 -4.32,4.17 -4.6,3.86 -4.85,3.53 -5.09,3.18 -5.3,2.82 -5.48,2.44 -5.64,2.05 -5.77,1.65 -5.87,1.25 -5.94,0.84 -5.99,0.42 -6,0 -5.99,-0.42 -5.94,-0.84 -5.87,-1.25 -5.77,-1.65 -5.64,-2.05 -5.48,-2.44 -5.3,-2.82 -5.09,-3.18 -4.85,-3.53 -4.6,-3.86 -4.32,-4.17 -4.01,-4.46 -3.69,-4.73 -3.36,-4.97 -3,-5.2 -2.63,-5.39 -2.25,-5.56 -1.85,-5.71 -1.45,-5.82 -1.04,-5.91 -0.63,-5.97 -0.21,-6 0.21,-6 0.63,-5.97 1.04,-5.91 1.45,-5.82 1.85,-5.71 2.25,-5.56 2.63,-5.39 3,-5.2 3.36,-4.97 3.69,-4.73 4.01,-4.46 4.32,-4.17 4.6,-3.86 4.85,-3.53 5.09,-3.18 5.3,-2.82 5.48,-2.44 5.64,-2.05 5.77,-1.65 5.87,-1.25 5.94,-0.84 5.99,-0.42 6,0;0,0 6,0;0,0 3,5.2;1.3,0 1.29,0.14 1.27,0.27 1.24,0.4 1.19,0.53 1.13,0.65 1.05,0.76 0.97,0.87 0.87,0.97 0.76,1.05 0.65,1.13" punti="0,0,pieno" etichette="-0.75,-0.75,O;2.8,-0.75,6;1.6,0.55,60°;5.6,3.4,arco" xmin=-10.5 xmax=10.5 ymin=-6.9 ymax=6.9 legenda=0 titolo="Bei Radius $6$ und Mittelpunktswinkel $60^\circ$ entspricht der farbige Sektor $\dfrac{1}{6}$ der Kreisfläche und sein Bogen $\dfrac{1}{6}$ des Umfangs"}

:::teorema{#angoli-al-centro-e-alla-circonferenza titolo="Mittelpunkts- und Umfangswinkel"}
Ein **eingeschriebener Winkel** hat seinen Scheitelpunkt auf einem Kreis und seine Seiten treffen auf den Kreis an zwei anderen Punkten. Der Bogen zwischen diesen Punkten ist der Bogen der Winkel *unterlegt*. Ein eingeschriebener Winkel ist der halbe Zentralwinkel, der denselben Bogen unterwirft. Wenn der Zentralwinkel $100^\circ$ misst, misst der Eingeschriebene Winkel $50^\circ$.

- Eingeschriebene Winkel, die denselben Bogen unterordnen, sind gleich, weil jeder halb denselben Zentralwinkel misst.
- Ein eingeschriebener Winkel, der einen Halbkreis unterwirft, ist ein rechter Winkel, weil der entsprechende Zentralwinkel gerade ist. Ein Dreieck mit einem Durchmesser als eine Seite und seinem dritten Wirbel auf dem Kreis ist daher ein rechtwinkliges Dreieck mit dem Durchmesser als seine Hypotenuse.
:::

::grafico{assi=0 uguale=1 linee="3,0 2.99,0.21 2.97,0.42 2.93,0.62 2.88,0.83 2.82,1.03 2.74,1.22 2.65,1.41 2.54,1.59 2.43,1.76 2.3,1.93 2.16,2.08 2.01,2.23 1.85,2.36 1.68,2.49 1.5,2.6 1.32,2.7 1.12,2.78 0.93,2.85 0.73,2.91 0.52,2.95 0.31,2.98 0.1,3 -0.1,3 -0.31,2.98 -0.52,2.95 -0.73,2.91 -0.93,2.85 -1.12,2.78 -1.32,2.7 -1.5,2.6 -1.68,2.49 -1.85,2.36 -2.01,2.23 -2.16,2.08 -2.3,1.93 -2.43,1.76 -2.54,1.59 -2.65,1.41 -2.74,1.22 -2.82,1.03 -2.88,0.83 -2.93,0.62 -2.97,0.42 -2.99,0.21 -3,0 -2.99,-0.21 -2.97,-0.42 -2.93,-0.62 -2.88,-0.83 -2.82,-1.03 -2.74,-1.22 -2.65,-1.41 -2.54,-1.59 -2.43,-1.76 -2.3,-1.93 -2.16,-2.08 -2.01,-2.23 -1.85,-2.36 -1.68,-2.49 -1.5,-2.6 -1.32,-2.7 -1.12,-2.78 -0.93,-2.85 -0.73,-2.91 -0.52,-2.95 -0.31,-2.98 -0.1,-3 0.1,-3 0.31,-2.98 0.52,-2.95 0.73,-2.91 0.93,-2.85 1.12,-2.78 1.32,-2.7 1.5,-2.6 1.68,-2.49 1.85,-2.36 2.01,-2.23 2.16,-2.08 2.3,-1.93 2.43,-1.76 2.54,-1.59 2.65,-1.41 2.74,-1.22 2.82,-1.03 2.88,-0.83 2.93,-0.62 2.97,-0.42 2.99,-0.21 3,0;2.6,-1.5 0,0 1.03,2.82;2.6,-1.5 -2.82,-1.03 1.03,2.82;0.48,-0.27 0.5,-0.22 0.52,-0.17 0.54,-0.11 0.55,-0.05 0.55,0.01 0.55,0.07 0.53,0.13 0.52,0.19 0.49,0.24 0.46,0.3 0.43,0.34 0.39,0.39 0.34,0.43 0.3,0.46 0.24,0.49 0.19,0.52;-1.92,-1.1 -1.92,-1.01 -1.93,-0.91 -1.94,-0.81 -1.97,-0.72 -2.01,-0.63 -2.06,-0.54 -2.12,-0.46 -2.18,-0.39" punti="0,0,pieno;2.6,-1.5,pieno;1.03,2.82,pieno;-2.82,-1.03,pieno" etichette="-0.45,-0.55,O;2.8,-1.85,A;1.13,3.07,B;-3.37,-1.23,C;0.7,0.25,100°;-1.72,-0.73,50°" xmin=-5 xmax=5.2 ymin=-3.6 ymax=3.6 legenda=0 titolo="Der Mittelpunktswinkel $A\widehat{O}B$ misst $100^\circ$. Der Umfangswinkel $A\widehat{C}B$ steht über demselben Bogen $AB$ und misst $50^\circ$"}

## Geometrische Körper

:::definizione{#prismi titolo="Würfel, Parallelepiped und Prisma"}
Ein **-Rekt-Prisma** ist der feste, durch zwei gleich- und parallele Polygone, die **-Basen**, und durch so viele Rechtecke wie die Seiten der Basis, die **-Seitenfronten** begrenzt. Der Abstand zwischen den Basen ist **Höhe**. Die Seiten der Gesichter heißen **Ähren**. Das **parallelepipedum** ist das gerade Prisma, das ein Rechteck auf der Basis hat: es hat sechs rechteckige Gesichter und drei Dimensionen $a$, $b$ und $c$. Der **cubo** ist der Parallelpfeifen mit den drei gleichen Dimensionen, also hat er sechs Quadrate.

Der **Volume** misst den Raum, der von einem festen Raum besetzt wird: ein Würfel $1\,\mathrm{cm}$ hat ein Volumen $1\,\mathrm{cm}^3$, das "einen Kubikzentimeter" liest. Die **seitliche Fläche**$S_l$ ist die Summe der Mantelflächen, die**Mantelfläche** $S_t$ umfasst auch die beiden Seiten. Die Basisfläche wird mit $A_b$ angegeben, mit $p$ der Basisfläche und mit $h$ der Höhe, für jedes Rektalpisma gilt
$$
V = A_b \cdot h, \qquad S_l = p \cdot h, \qquad S_t = S_l + 2A_b.
$$
Das Prisma teilt sich in eine hohe Schicht und jede Schicht enthält so viele Würfel, wie die Flächeneinheiten der Basis sind, also ist das Volumen $A_b \cdot h$. Die Mantelflächen, die nebeneinander angebracht werden, bilden ein Grund Rechteck $p$ und eine Höhe $h$.

- Ein rechteckiges Prisma mit den Dimensionen $2$, $3$ und $6$ hat Volumen $2 \cdot 3 \cdot 6 = 36$ und Gesamtfläche $2 \cdot (2 \cdot 3 + 2 \cdot 6 + 3 \cdot 6) = 72$.
- Ein Würfel mit Kantenlänge $l$ hat Volumen $l^3$ und Gesamtfläche $6l^2$. Für $l = 3$ sind dies $27$ bzw. $54$.
- Ein hoher Prisma $10$, das ein Rechteck Dreieck mit $3$ und $4$ Katheten hat, hat Grundfläche $6$ und Volumen $6 \cdot 10 = 60$.
:::

:::teorema{#diagonale-parallelepipedo titolo="Raumdiagonale von Parallelepiped und Würfel"}
Die Diagonale eines Quaders ist die Strecke, das zwei Eckpunkte verbindet, die nicht zu einem Gesicht gehören. Für ein Prisma mit den Dimensionen $a$, $b$ und $c$ ist seine Länge
$$
d = \sqrt{a^2 + b^2 + c^2}.
$$
Die Formel folgt, indem Sie das Pythagorean Theorem zweimal. Die Diagonale $e$ der Basis erfüllt $e^2 = a^2 + b^2$, und zusammen mit der vertikalen Kantenlinie $c$ bildet sie die Katheten eines rechtwinkligen Dreiecks mit Hypotenuse $d$, also $d^2 = e^2 + c^2$. Mit den Dimensionen $6$, $3$ und $2$ erhalten Sie $d = \sqrt{36 + 9 + 4} = \sqrt{49} = 7$. In einem Würfel mit einer Kantenlänge von $l$ ist die Diagonale $\sqrt{3l^2} = l\sqrt{3}$.
:::

::grafico{assi=0 uguale=1 poligoni="0,0 7.7,1.2 7.7,3.2" linee="0,0 6,0 6,2 0,2 0,0;0,2 1.7,3.2 7.7,3.2 6,2;6,0 7.7,1.2 7.7,3.2;0,0 7.7,3.2" segmenti="0,0,1.7,1.2;1.7,1.2,7.7,1.2;1.7,1.2,1.7,3.2;0,0,7.7,1.2" etichette="2.9,-0.5,6;7.05,0.25,3;7.85,2.05,2;3.3,1.65,d;4.6,0.35,e" xmin=-0.7 xmax=8.6 ymin=-0.8 ymax=3.8 legenda=0 titolo="Quader mit Kantenlängen $6$, $3$ und $2$. Die Diagonale $e$ der Grundfläche und die senkrechte Kante sind die Katheten eines rechtwinkligen Dreiecks mit der Raumdiagonalen $d$ als Hypotenuse"}

:::definizione{#cilindro titolo="Zylinder"}
Der **Zylinder** ist der Feststoff, der durch Drehen eines Rechtecks um eine Seite entsteht. Es hat zwei gleiche Kreise im Radius $r$ und der Abstand zwischen den Basen ist die Höhe $h$. Wie bei Prisma ist das Volumen das Produkt des Grundfläche für die Höhe:
$$
V = \pi r^2 h, \qquad S_l = 2\pi r h, \qquad S_t = 2\pi r h + 2\pi r^2.
$$
Die seitliche Fläche, die entlang eines vertikalen Segments geschnitten und auf einer Ebene ausgebreitet wird, ist ein Rechteck, das den Basisumfang von $2\pi r$ und $h$ Höhe hat. Ein Zylinder mit $r = 3$ und $h = 5$ hat Volumen $9\pi \cdot 5 = 45\pi$, Mantelfläche $6\pi \cdot 5 = 30\pi$ und Gesamtfläche $30\pi + 18\pi = 48\pi$.
:::

:::definizione{#piramide-e-cono titolo="Pyramide und Kegel"}
Eine **pyramide** hat ein Polygon und für Mantelflächen Dreiecke mit einem gemeinsamen Gipfel, dem Gipfel der Pyramide. Die Höhe ist der Abstand vom Scheitel zur Ebene der Basis. In einer **regelmäßigen Pyramide** ist die Basis ein reguläres Polygon und die Mantelflächen sind kongruente gleichschenklig-Dreiecke. Die Höhe jeder Seite ist **apothema**. Der **con** ist der Feststoff, der durch Drehen eines Rechtecks um einen Kathete entsteht. Die Basis ist ein Kreis im Radius $r$ und das Apothema des Kegels ist die Hypotenuse des Dreiecks.

Das Volumen einer Pyramide oder eines Kegels ist ein Drittel des Produkts seiner Grundfläche und Höhe:
$$
V = \frac{1}{3}\,A_b \cdot h, \qquad V_{\text{Kegel}} = \frac{1}{3}\,\pi r^2 h.
$$
Ein Würfel aus $l$ Kanten zum Beispiel besteht aus drei gleichen Pyramiden, die drei Seiten und die Höhe der Kanten haben, so dass jede Band $\dfrac{1}{3}\,l^3$ hat.

Mit $a$ Beschriftung der Schräghöhe und $p$ dem Grundumfang sind die seitlichen Flächen
$$
S_l = \frac{p \cdot a}{2} \ \text{ für die regelmäßige Pyramide}, \qquad S_l = \pi r a \ \text{ für den Kegel}.
$$
Das Apothema ist die Hypotenuse eines rechtwinkligen Dreiecks. Im Kegel sind die Katheten Höhe und Radius, in einer regelmäßigen Pyramide auf quadratischer Basis sind die Höhe und die Hälfte der Basisseite.

- Ein Kegel mit $r = 3$ und $h = 4$ hat eine schräge Höhe $\sqrt{9 + 16} = 5$, Volumen $\dfrac{1}{3} \cdot 9\pi \cdot 4 = 12\pi$ und eine seitliche Fläche $\pi \cdot 3 \cdot 5 = 15\pi$.
- Eine regelmäßige quadratische Pyramide mit Grundlänge $10$ und Höhe $12$ hat eine schräge Höhe $\sqrt{12^2 + 5^2} = 13$, Volumen $\dfrac{1}{3} \cdot 100 \cdot 12 = 400$ und eine seitliche Fläche $\dfrac{40 \cdot 13}{2} = 260$.
:::

::grafico{assi=0 uguale=1 poligoni="6.2,0 8,0 6.2,2.4" linee="-1.8,0 -1.78,-0.07 -1.74,-0.13 -1.66,-0.19 -1.56,-0.25 -1.43,-0.3 -1.27,-0.35 -1.1,-0.4 -0.9,-0.43 -0.69,-0.46 -0.47,-0.48 -0.23,-0.5 0,-0.5 0.23,-0.5 0.47,-0.48 0.69,-0.46 0.9,-0.43 1.1,-0.4 1.27,-0.35 1.43,-0.3 1.56,-0.25 1.66,-0.19 1.74,-0.13 1.78,-0.07 1.8,0;1.8,3 1.78,3.07 1.74,3.13 1.66,3.19 1.56,3.25 1.43,3.3 1.27,3.35 1.1,3.4 0.9,3.43 0.69,3.46 0.47,3.48 0.23,3.5 0,3.5 -0.23,3.5 -0.47,3.48 -0.69,3.46 -0.9,3.43 -1.1,3.4 -1.27,3.35 -1.43,3.3 -1.56,3.25 -1.66,3.19 -1.74,3.13 -1.78,3.07 -1.8,3 -1.78,2.93 -1.74,2.87 -1.66,2.81 -1.56,2.75 -1.43,2.7 -1.27,2.65 -1.1,2.6 -0.9,2.57 -0.69,2.54 -0.47,2.52 -0.23,2.5 0,2.5 0.23,2.5 0.47,2.52 0.69,2.54 0.9,2.57 1.1,2.6 1.27,2.65 1.43,2.7 1.56,2.75 1.66,2.81 1.74,2.87 1.78,2.93 1.8,3;-1.8,0 -1.8,3;1.8,0 1.8,3;4.4,0 4.42,-0.07 4.46,-0.13 4.54,-0.19 4.64,-0.25 4.77,-0.3 4.93,-0.35 5.1,-0.4 5.3,-0.43 5.51,-0.46 5.73,-0.48 5.97,-0.5 6.2,-0.5 6.43,-0.5 6.67,-0.48 6.89,-0.46 7.1,-0.43 7.3,-0.4 7.47,-0.35 7.63,-0.3 7.76,-0.25 7.86,-0.19 7.94,-0.13 7.98,-0.07 8,0;4.4,0 6.2,2.4 8,0" segmenti="1.8,0,1.74,0.13;1.74,0.13,1.56,0.25;1.56,0.25,1.27,0.35;1.27,0.35,0.9,0.43;0.9,0.43,0.47,0.48;0.47,0.48,0,0.5;0,0.5,-0.47,0.48;-0.47,0.48,-0.9,0.43;-0.9,0.43,-1.27,0.35;-1.27,0.35,-1.56,0.25;-1.56,0.25,-1.74,0.13;-1.74,0.13,-1.8,0;8,0,7.94,0.13;7.94,0.13,7.76,0.25;7.76,0.25,7.47,0.35;7.47,0.35,7.1,0.43;7.1,0.43,6.67,0.48;6.67,0.48,6.2,0.5;6.2,0.5,5.73,0.48;5.73,0.48,5.3,0.43;5.3,0.43,4.93,0.35;4.93,0.35,4.64,0.25;4.64,0.25,4.46,0.13;4.46,0.13,4.4,0;0,0,0,3;0,0,1.8,0;6.2,0,6.2,2.4;6.2,0,8,0" etichette="0.7,0.08,r;-0.4,1.5,h;6.9,0.08,r;5.8,1,h;7.3,1.35,a" xmin=-2.5 xmax=8.7 ymin=-0.9 ymax=3.8 legenda=0 titolo="Zylinder und Kegel mit Grundkreisradius $r$ und Höhe $h$. Beim Kegel ist die Mantellinie $a$ die Hypotenuse des rechtwinkligen Dreiecks mit den Katheten $r$ und $h$"}

:::definizione{#sfera titolo="Kugel"}
Die **sphäre** des Zentrums $O$ und des Radius $r$ ist der feste Wert, der aus den Punkten des Raumes besteht, die $O$ Distanzen kleiner oder gleich $r$ haben. Seine Oberfläche und sein Volumen sind
$$
S = 4\pi r^2, \qquad V = \frac{4}{3}\,\pi r^3.
$$
Die Oberfläche ist viermal so groß wie eine Scheibe mit einem Radius von $r$. Eine Kugel mit Radius $6$ hat eine Fläche von $4\pi \cdot 36 = 144\pi$ und ein Volumen von $\dfrac{4}{3}\,\pi \cdot 216 = 288\pi$.
:::

:::definizione{#unita-di-misura titolo="Flächen- und Volumeneinheiten"}
Um Einheiten zu konvertieren, Quadrat den Längenumwandlungsfaktor für Flächen und Würfel es für Volumen. Da $1\,\mathrm{m} = 100\,\mathrm{cm}$ erhalten wir
$$
1\,\mathrm{m}^2 = 100^2\,\mathrm{cm}^2 = 10\,000\,\mathrm{cm}^2, \qquad 1\,\mathrm{m}^3 = 100^3\,\mathrm{cm}^3 = 1\,000\,000\,\mathrm{cm}^3.
$$
Ein Quadrat der Seitenlänge $1\,\mathrm{m}$ enthält $100$ Reihen von $100$ Quadraten der Seitenlänge $1\,\mathrm{cm}$. Eine Fläche von $4500\,\mathrm{cm}^2$ ist also gleich $\dfrac{4500}{10\,000} = 0{,}45\,\mathrm{m}^2$.

Das **liter** ist das Volumen eines Würfels mit einer Kantenlänge von einem Dezimeter, d. h. $10\,\mathrm{cm}$. Ein Meter enthält $10$ Dezimeter, ein Kubikmeter also $10^3 = 1000$ Liter.
:::

## Flächen und Volumina ähnlicher Figuren

:::teorema{#rapporto-aree-volumi titolo="Flächen- und Volumenverhältnisse bei ähnlichen Figuren"}
Zwei Abbildungen, flach oder fest, sind **ähnlich**, wenn eine die Vergrößerung oder die Verringerung im Maßstab der anderen ist: Alle Längen der zweiten werden von der Länge der ersten durch Multiplikation mit einer gleichen Zahl $k$, das Ähnlichkeitsverhältnis. In zwei ähnlichen Abbildungen

- Seitenlängen, Höhen, Radien und Umfange werden mit $k$ multipliziert.
- Die Flächen werden mit $k^2$ multipliziert.
- Die Volumina werden mit $k^3$ multipliziert.

Eine Fläche wird mit dem Produkt von zwei Längen und einem Volumen mit dem Produkt von drei Längen berechnet, und jede Länge wird mit $k$ multipliziert. Zwei Würfel mit Kanten $2$ und $6$ haben Ähnlichkeiten $k = 3$. Die Gesamtfläche beträgt $24$ und $216 = 24 \cdot 9$, die Volumen $8$ und $216 = 8 \cdot 27$.

Auf einer Karte mit einer Skala von $1 : 1000$ sind die tatsächlichen Distanzen $1000$ mal die entsprechenden Kartenabstände. A $1\,\mathrm{cm}$ auf dem Papier entsprechen $1000\,\mathrm{cm} = 10\,\mathrm{m}$, und $1\,\mathrm{cm}^2$ auf dem Papier entsprechen $1000^2\,\mathrm{cm}^2 = 1\,000\,000\,\mathrm{cm}^2$, das heißt $100\,\mathrm{m}^2$.
:::

## Schnelle Lösungsverfahren für Testfragen

:::esempio{titolo="Pythagoreische Tripel und ihre Vielfachen"}
Wenn zwei Seiten eines rechtwinkligen Dreiecks zwei Zahlen in einem Pythagorean Triple mit einem gemeinsamen Faktor multipliziert entsprechen, multiplizieren Sie die dritte Zahl mit diesem Faktor auch. So entsprechen die Katheten der Längen $21$ und $28$ $7 \cdot 3$ und $7 \cdot 4$, so dass die Hypotenuse die Länge $7 \cdot 5 = 35$ hat.
:::

:::esempio{titolo="Abschätzung mit einem Näherungswert für Pi"}
Mit $\pi \approx 3$ unterschätzt man leicht die Fläche eines Kreises. Wenn die Antworten weit voneinander entfernt sind, reicht dieser Wert aus, um zu wählen. Ein Kreis von Radius $10$ hat eine Fläche von nahe $3 \cdot 100 = 300$. Von den Antworten $31{,}4$, $62{,}8$, $314$ und $628$ ist nur $314$ der Schätzung nahe.
:::

:::esempio{titolo="Maßeinheit überprüfen"}
Die Maßeinheit einer Antwort zeigt an, wie viele Längen sich untereinander multipliziert haben. Für einen Kreis mit Radius $5\,\mathrm{cm}$ ist die Menge $10\pi\,\mathrm{cm}$ die Länge des Umfanges und die Menge $25\pi\,\mathrm{cm}^2$ die Fläche. Wenn die Daten in verschiedenen Einheiten sind, wird die Umwandlung vor der Berechnung durchgeführt: ein Rechteck von $50\,\mathrm{cm}$ mal $2\,\mathrm{m}$ hat $0{,}5 \cdot 2 = 1\,\mathrm{m}^2$ Fläche.
:::

:::esempio{titolo="Verdoppelung der Abmessungen"}
Wenn sich alle Längen einer Figur verdoppeln, werden die Flächen $2^2 = 4$ mal so groß wie die Anfangsflächen und die Volumen $2^3 = 8$ mal so groß wie die Anfangsflächen. Zum Beispiel verdoppelt die Verdoppelung des Radius den Bereich einer Scheibe und multipliziert das Volumen einer Kugel um $8$.
:::
