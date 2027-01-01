---
titolo: "Ebene Figuren, Umfang, Flächeninhalt und Satz des Pythagoras"
sommario: "Punkte, Geraden, Winkel, Dreiecke und Vierecke, Herleitung von Umfangs- und Flächenformeln, Satz des Pythagoras, Kreislinie und Kreisfläche, Maßeinheiten und Volumina geläufiger Körper."
---

## Punkte, Geraden und Winkel

:::definizione{#elementi-geometria titolo="Punkt, Gerade, Halbgerade und Strecke"}
Der **Punkt** und die **Gerade** sind die Grundelemente der Geometrie. Ein Punkt gibt eine Position an. Man bezeichnet ihn mit einem Großbuchstaben, etwa $A$. Eine Gerade ist eine gerade Linie ohne Anfang und ohne Ende. Man bezeichnet sie mit einem Kleinbuchstaben, etwa $r$. Durch zwei verschiedene Punkte verläuft genau eine Gerade.

- Ein Punkt $O$ teilt eine Gerade in zwei Teile. Jeder Teil, zusammen mit $O$, wird als Strahl mit Endpunkt $O$ bezeichnet. In einfachen Worten ist ein Strahl eine Gerade, die an einem Punkt beginnt und sich für immer in eine Richtung erstreckt.
- Der Teil einer Geraden zwischen zwei Punkten $A$ und $B$ wird Strecke $AB$ genannt, und $A$ und $B$ sind ihre Endpunkte. Eine Strecke hat eine Länge, die mit einem Lineal gemessen werden kann.

Zum Beispiel ist die lange Seite eines Blattes A4 ein $29{,}7$ cm langes Strecke. Die Seiten der Ebenen sind Strecken, und ihre Längen werden zur Berechnung von Umfang und Flächen verwendet.
:::

:::definizione{#angolo titolo="Winkel und Gradmaß"}
Zwei Strahlen mit demselben Endpunkt teilen die Ebene in zwei Regionen, von denen jede ein **Winkel** genannt wird. Die beiden Strahlen sind die Seiten des Winkels, und ihr gemeinsamer Endpunkt ist der **vertex**. Einfach ausgedrückt, sagt uns ein Winkel, wie weit man einen Strahl um den Scheitelpunkt dreht, um ihn auf den anderen zu bringen.

Winkel werden in Grad mit einem Protraktor gemessen. Eine komplette Drehung um den Scheitelpunkt wird als Vollwinkel bezeichnet und misst $360^\circ$, also ist ein Grad ein Dreihundert-Schweigste einer Drehung. Die Winkel werden oft durch griechische Buchstaben wie $\alpha$ (alpha), $\beta$ (beta) und $\gamma$ (gamma) bezeichnet. Zum Beispiel macht die Minute Hand einer Uhr eine volle Runde in $60$ Minuten, so dass in einer Minute dreht es sich um $\dfrac{360^\circ}{60} = 6^\circ$.
:::

:::definizione{#tipi-di-angoli titolo="Rechte, gestreckte, spitze und stumpfe Winkel"}
Winkel werden nach ihrem Maß klassifiziert.

- Der Winkel **piatto** misst $180^\circ$, das heißt eine halbe Drehung, und seine Seiten bilden eine Gerade.
- Der Winkel **gerade** misst $90^\circ$, d. h. die Hälfte eines flachen Winkels. Ein kleines Quadrat markiert einen rechten Winkel in einem Diagramm.
- Ein Winkel ist akut, wenn er weniger als $90^\circ$ misst, und stumpf, wenn er mehr als $90^\circ$ und weniger als $180^\circ$ misst.

Ein Winkel von $35^\circ$ ist z.B. akut und ein Winkel von $120^\circ$ ist schräg. Um $3$ Uhr bilden die Zeiger der Uhr einen rechten Winkel.
:::

:::definizione{#angoli-complementari-supplementari titolo="Komplementär- und Supplementärwinkel"}
Zwei Winkel sind **komplementär**, wenn ihre Maße bis zu einem rechten Winkel oder $90^\circ$ ergeben. Zwei Winkel sind **zusätzlich**, wenn ihre Maße bis zu einem geraden Winkel addieren, oder $180^\circ$. Die Ergänzung eines Winkels $\alpha$ misst daher $90^\circ - \alpha$ und seine Ergänzungsmaße $180^\circ - \alpha$.

Diese Definitionen erlauben es uns, einen Winkel zu berechnen, wenn der andere bekannt ist. Zum Beispiel ist das Gegenereignis zu $30^\circ$ $90^\circ - 30^\circ = 60^\circ$, und das Gegenereignis zu $30^\circ$ $180^\circ - 30^\circ = 150^\circ$.
:::

::::teorema{#angoli-opposti-al-vertice titolo="Scheitelwinkel"}
Zwei Geraden, die sich an einem Punkt kreuzen, bilden vier Winkel. Zwei dieser Winkel werden als **Scheitelwinkel** bezeichnet, wenn die Seiten des einen die Seiten der anderen verlängern. Vertikale Winkel sind gleich.

Wenn beispielsweise einer der vier Winkel $50^\circ$ misst, dann misst sein gegenüberliegender Winkel auch $50^\circ$. Die beiden anderen Winkel messen jeweils $180^\circ - 50^\circ = 130^\circ$, weil jeder einen geraden Winkel mit dem $50^\circ$ Winkel bildet.

::grafico{assi=0 uguale=1 linee="-3,0 3,0;-1.93,-2.30 1.93,2.30;0.60,0.00 0.60,0.07 0.59,0.13 0.57,0.19 0.54,0.25 0.51,0.31 0.48,0.37 0.43,0.41 0.39,0.46;-0.60,0.00 -0.60,-0.07 -0.59,-0.13 -0.57,-0.19 -0.54,-0.25 -0.51,-0.31 -0.48,-0.37 -0.43,-0.41 -0.39,-0.46;0.55,0.65 0.47,0.71 0.39,0.75 0.31,0.79 0.22,0.82 0.13,0.84 0.04,0.85 -0.05,0.85 -0.14,0.84 -0.23,0.82 -0.32,0.79 -0.40,0.75 -0.48,0.70 -0.55,0.65 -0.62,0.58 -0.68,0.51 -0.73,0.44 -0.77,0.36 -0.81,0.27 -0.83,0.18 -0.85,0.09 -0.85,0.00;-0.55,-0.65 -0.47,-0.71 -0.39,-0.75 -0.31,-0.79 -0.22,-0.82 -0.13,-0.84 -0.04,-0.85 0.05,-0.85 0.14,-0.84 0.23,-0.82 0.32,-0.79 0.40,-0.75 0.48,-0.70 0.55,-0.65 0.62,-0.58 0.68,-0.51 0.73,-0.44 0.77,-0.36 0.81,-0.27 0.83,-0.18 0.85,-0.09 0.85,-0.00" punti="0,0,pieno" etichette="0.85,0.3,α;-0.75,1.05,β;-1.2,-0.6,α′;0.45,-1.3,β′" xmin=-3.2 xmax=3.2 ymin=-2.5 ymax=2.5 titolo="Zwei sich schneidende Geraden bilden zwei Paare von Scheitelwinkeln. Für $\alpha = 50^\circ$ gilt $\alpha' = 50^\circ$ und $\beta = \beta' = 130^\circ$"}

:::dimostrazione
In der Abbildung teilen sich die Winkel $\alpha$ und $\beta$ eine Seite, und ihre anderen Seiten bilden eine Gerade. Zusammen bilden sie daher einen geraden Winkel, also $\beta = 180^\circ - \alpha$. $\beta$ und $\alpha'$ bilden ebenfalls einen geraden Winkel, also $\alpha' = 180^\circ - \beta$. $\beta = 180^\circ - \alpha$ erhält man
$$
\alpha' = 180^\circ - (180^\circ - \alpha) = \alpha .
$$
Mit den Zahlen im Beispiel, $\beta = 180^\circ - 50^\circ = 130^\circ$ und damit $\alpha' = 180^\circ - 130^\circ = 50^\circ$.
:::
::::

:::definizione{#rette-parallele-perpendicolari titolo="Parallele und senkrechte Geraden"}
Zwei Geraden in einem Flugzeug werden **parallel** genannt, wenn sie keine Punkte gemeinsam haben, wie die beiden Schienen einer Eisenbahnstrecke, oder wenn sie zusammenfallen. Zwei Geraden werden **senkrecht** genannt, wenn sie sich zu vier rechten Winkeln kreuzen. Wir schreiben $r \parallel s$ für zwei parallele Geraden und $r \perp s$ für zwei senkrechte Geraden.

Parallele und senkrechte Geraden helfen, Figuren zu beschreiben. Die gegenüberliegenden Seiten eines Rechtecks liegen zum Beispiel auf parallelen Geraden, und die angrenzenden Seiten liegen auf senkrechten Geraden.
:::

:::teorema{#angoli-alterni-interni titolo="Innere Wechselwinkel"}
Zwei parallele Geraden $r$ und $s$, die durch eine dritte Gerade $t$ gekreuzt werden, die als **transversal** bezeichnet wird, bilden acht Winkel. Zwei Winkel werden als alternative Innenwinkel bezeichnet, wenn sie zwischen den parallelen Geraden und auf den gegenüberliegenden Seiten des Querfeldes liegen. Wechselseitige Innenwinkel sind gleich.

Wir akzeptieren diese Eigenschaft ohne Beweis und verwenden sie, um die Summe der Winkel eines Dreiecks zu finden. Wenn das Querfeld $r$ zum Beispiel bei einem Winkel von $55^\circ$ trifft, misst der alternative Innenwinkel, den es mit $s$ bildet, ebenfalls $55^\circ$.
:::

## Vielecke und Dreiecke

:::definizione{#poligono-perimetro titolo="Vieleck und Umfang"}
Ein **Polygon** ist eine ebene Abbildung, die durch aufeinander folgende Strecken begrenzt wird, die sich nicht kreuzen, wobei das letzte Strecke an der Stelle endet, an der das erste Strecke beginnt. Die Strecken sind die Seiten des Polygons und ihre Extreme sind die Spitzen. Ein Polygon mit drei Seiten ist ein Dreieck, mit vier Seiten ein Viereck, mit fünf einem Pentagon und sechs einem Sechseck.

Das **perimeter** eines Polygons ist die Summe der Längen seiner Seiten und wird mit $2p$ angegeben. Einfach ausgedrückt, ist der Umfang die Länge des Rands der Abbildung und dient zum Beispiel dazu, zu berechnen, wie viel Netz benötigt wird, um ein Gelände einzuzäunen. Ein Dreieck mit Seiten $a = 5$ cm, $b = 7$ cm und $c = 9$ cm hat Umfang
$$
2p = 5 + 7 + 9 = 21\ \text{cm} .
$$
Die Hälfte des Perimeters wird als Semiperimeter bezeichnet und mit $p$ bezeichnet. In diesem Beispiel $p = 10{,}5$ cm.
:::

::::teorema{#somma-angoli-triangolo titolo="Innenwinkelsumme im Dreieck"}
In jedem Dreieck ergeben sich die drei Innenwinkel bis zu $180^\circ$. Wenn zwei Winkel bekannt sind, wird der dritte durch Subtraktion ihrer Summe aus $180^\circ$ erhalten. Zum Beispiel in einem Dreieck mit Winkeln von $50^\circ$ und $60^\circ$, misst der dritte Winkel
$$
180^\circ - (50^\circ + 60^\circ) = 180^\circ - 110^\circ = 70^\circ .
$$

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 2,3.5" linee="0.60,0.00 0.60,0.06 0.59,0.13 0.57,0.19 0.55,0.25 0.52,0.30 0.48,0.35 0.44,0.40 0.40,0.45 0.35,0.49 0.30,0.52;5.55,0.40 5.50,0.34 5.47,0.28 5.44,0.21 5.42,0.14 5.40,0.07 5.40,0.00;1.50,3.50 1.50,3.45 1.51,3.40 1.52,3.34 1.54,3.30 1.57,3.25 1.60,3.21 1.63,3.16 1.67,3.13 1.71,3.09 1.75,3.07;1.63,2.85 1.70,2.81 1.77,2.79 1.85,2.77 1.93,2.75 2.01,2.75 2.09,2.75 2.16,2.77 2.24,2.79 2.31,2.82 2.38,2.86 2.45,2.90 2.51,2.95 2.56,3.01;2.38,3.17 2.41,3.22 2.44,3.27 2.47,3.32 2.49,3.38 2.50,3.44 2.50,3.50" segmenti="-1.2,3.5,6.5,3.5" etichette="0.75,0.12,α;5.15,0.12,β;1.1,3.05,α;2.55,3.1,β;1.9,2.4,γ;-0.45,-0.45,A;6.1,-0.45,B;1.9,3.75,C" xmin=-1.5 xmax=7 ymin=-0.8 ymax=4.1 titolo="Die gestrichelte Gerade verläuft durch $C$ parallel zu $AB$. Ihre Winkel mit $CA$ und $CB$ sind Wechselwinkel zu $\alpha$ und $\beta$. Daher gilt bei $C$ die Beziehung $\alpha + \gamma + \beta = 180^\circ$"}

:::dimostrazione
Sowohl $ABC$ ein Dreieck mit Ecken $\alpha$ in $A$, $\beta$ in $B$ und $\gamma$ in $C$. Es ist für den Scheitelpunkt $C$ die gerade parallel zur Seite $AB$. Die Seite $AC$ ist ein Querstrich dieser beiden parallelen, so dass der Winkel, der die neue Gerade mit $CA$ bildet, $\alpha$ ist innerer Altern und ist daher gleich $\alpha$. Ebenso ist der Winkel, den die neue Gerade mit $CB$ bildet, quer $\beta$ und ist gleich $\beta$. In $C$ sind die drei Ecken $\alpha$, $\gamma$ und $\beta$ nebeneinander und bilden zusammen einen flachen Winkel. Daraus folgt, dass $\alpha + \beta + \gamma = 180^\circ$.
:::
::::

:::definizione{#classificazione-triangoli titolo="Einteilung der Dreiecke"}
Dreiecke werden auf zwei Arten klassifiziert.

- Im Vergleich zu den Seiten ist ein Dreieck **gleich**, wenn es die drei gleichen Seiten hat, **Isoskele**, wenn es mindestens zwei gleiche Seiten hat, **Skalen**, wenn es die drei verschiedenen Seiten hat.
- Im Vergleich zu den Winkeln ist ein Dreieck **akut**, wenn es drei akute Winkel hat, **Rekt**, wenn es einen rechten Winkel hat, **ottusEck**, wenn es einen stumpfen Winkel hat.

Ein Dreieck mit Winkeln von $30^\circ$, $60^\circ$ und $90^\circ$ ist zum Beispiel ein rechtwinkliges Dreieck, und ein Dreieck mit Winkeln von $20^\circ$, $40^\circ$ und $120^\circ$ ist eklatant. Ein Dreieck hat höchstens einen rechten oder einen stumpfen Winkel, da sich zwei Winkel von mindestens $90^\circ$ bereits auf mindestens $180^\circ$ addieren würden, so dass $0^\circ$ oder weniger für den dritten Winkel übrig bleiben.
:::

:::definizione{#triangoli-isosceli-rettangoli titolo="Seiten und Winkel gleichschenkliger und rechtwinkliger Dreiecke"}
In einem Isoskelen-Dreieck wird die Seite, deren Länge sich von den beiden anderen unterscheidet, als **base** bezeichnet, und die beiden gleichen Seiten werden die Katheten genannt. Die beiden Winkel neben der Basis, genannt Basiswinkel, sind gleich. In einem gleichseitigen Dreieck sind auch alle drei Winkel gleich, so dass jeder Maße $\dfrac{180^\circ}{3} = 60^\circ$. Zum Beispiel, in einem Isoskelen-Dreieck, dessen Winkel gegenüber der Basis $40^\circ$ ist, addieren sich die beiden Grundwinkel zu $180^\circ - 40^\circ = 140^\circ$ und jeder misst $\dfrac{140^\circ}{2} = 70^\circ$.

In einem rechtwinkligen Dreieck werden die beiden Seiten, die den rechten Winkel bilden, die **Katheten** genannt, und die Seite gegenüber dem rechten Winkel wird **Hypotenuse** genannt. Die beiden Akutwinkel addieren sich zu $180^\circ - 90^\circ = 90^\circ$, so dass sie sich ergänzen. Wenn beispielsweise ein akuter Winkel $30^\circ$ misst, dann misst der andere $90^\circ - 30^\circ = 60^\circ$.
:::

:::definizione{#altezza-triangolo titolo="Höhe eines Dreiecks"}
Die **Höhe** eines Dreiecks zu einer bestimmten Seite ist die Strecke vom gegenüberliegenden Scheitelpunkt zur Geraden, die diese Seite enthält, und trifft es im rechten Winkel. Wenn das Dreieck auf dieser Seite als Basis steht, misst die Höhe, wie hoch das Dreieck ist. Jedes Dreieck hat drei Höhen, eine für jede Seite.

In einem rechtwinkligen Dreieck ist die Höhe zu einer Kathete die andere Kathete. In einem Isoskelendreieck trifft die Höhe zur Basis auf den Mittelpunkt der Basis und teilt das Dreieck in zwei kongruente rechtwinklige Dreiecke. Die Höhe wird verwendet, um die Fläche des Dreiecks zu berechnen.
:::

## Vierecke

:::definizione{#quadrilateri titolo="Vierecke"}
Ein **quadrilatero** ist ein Polygon mit vier Seiten. Eine Strecke, das zwei nicht konsekutive Eckpunkte verbindet, wird als **diagonal** bezeichnet, und jedes Viereck hat zwei Diagonalen. Die folgenden sind häufige Quadrilateralen.

- Ein Trapez hat zwei parallele Seiten, die längere und die kürzere Basis genannt.
- Ein Parallelogramm hat parallele gegenüberliegende Seiten, und seine gegenüberliegenden Seiten sind auch in der Länge gleich.
- Ein Rechteck ist ein Parallelogramm mit vier rechten Winkeln.
- Ein Rhombus ist ein Parallelogramm mit vier gleichen Seiten. Seine Diagonalen sind senkrecht und bisezieren sich gegenseitig.
- Ein Quadrat hat vier gleiche Seiten und vier rechte Winkel, also ist es sowohl ein Rechteck als auch ein Rhombus.

Der Abstand zwischen den beiden Basen eines Trapez- oder Gegenseiten eines Parallelogramms wird als seine Höhe bezeichnet.

::grafico{assi=0 uguale=1 poligoni="0,3.2 2,3.2 2,5.2 0,5.2;3,3.2 6.5,3.2 6.5,5.2 3,5.2;7.5,3.2 10.5,3.2 11.3,5.2 8.3,5.2;2,1 3.3,2 4.6,1 3.3,0;5.5,0 9.5,0 8.8,2 6.3,2" linee="0.25,3.2 0.25,3.45 0,3.45;3.25,3.2 3.25,3.45 3,3.45" segmenti="2,1,4.6,1;3.3,0,3.3,2" etichette="0.05,2.6,quadrato;3.6,2.6,rettangolo;7.7,2.6,parallelogramma;2.75,-0.6,rombo;6.6,-0.6,trapezio" xmin=-0.4 xmax=11.8 ymin=-1.1 ymax=5.6 titolo="Die gebräuchlichsten Vierecke. In der Raute sind die zueinander senkrechten Diagonalen gestrichelt"}

:::

:::osservazione{#somma-angoli-quadrilatero titolo="Winkelsumme im Viereck"}
Eine Diagonale teilt ein Viereck in zwei Dreiecke, und die Ecken der beiden Dreiecke bilden zusammen die Ecken des Vierecks. Jedes Dreieck hat Winkel mit Summe $180^\circ$, so dass die Summe der inneren Ecken eines Vierecks $2 \cdot 180^\circ = 360^\circ$ beträgt. Wenn zum Beispiel ein Viereck drei Ecken von $80^\circ$, $95^\circ$ und $110^\circ$ hat, ist ihre Summe $285^\circ$ und der vierte Winkel $360^\circ - 285^\circ = 75^\circ$.
:::

## Umfänge und Flächeninhalte

:::definizione{#area titolo="Flächeninhalt einer Figur"}
Der **Bereich** einer Ebene misst den Teil der Ebene, den die Figur einnimmt und der mit $A$ bezeichnet wird. Es wird anhand der Anzahl der Quadrate für die Einheit gemessen, die für die Abbildung benötigt werden. Ein Quadrat mit Seitenlänge $1$ cm hat eine Fläche von einem Quadratzentimeter, geschrieben als $1\ \text{cm}^2$, und ein Quadrat mit Seitenlänge $1$ m hat eine Fläche $1\ \text{m}^2$.

Einfach ausgedrückt, misst der Umfang den Rand einer Figur und der Bereich den Raum, der von der Kante umschlossen ist. Um zum Beispiel zu wissen, wie viele Fliesen zum Bedecken eines Bodens verwendet werden, wird der Bodenbereich berechnet, und um zu wissen, wie viel Knüppel der Boden benötigt wird, wird der Umfang berechnet.
:::

:::teorema{#area-rettangolo titolo="Umfang und Fläche von Rechteck und Quadrat"}
Ein Rechteck mit Basis $b$ und Höhe $h$ hat Umfang und Fläche
$$
2p = 2 \cdot (b + h) , \qquad A = b \cdot h .
$$
Ein Quadrat von Seite $l$ ist ein Rechteck, dessen Basis und Höhe gleich $l$ sind
$$
2p = 4 \cdot l , \qquad A = l \cdot l = l^2 .
$$
Die Fläche Formel folgt durch Zählen von Quadraten. Ein Rechteck mit Basis $4$ cm und Höhe $3$ cm kann in $3$ Reihen unterteilt werden, die jeweils $4$ Quadrate mit Seitenlänge $1$ cm enthalten. Es enthält daher $3 \cdot 4 = 12$ Quadrate und seine Fläche ist $12\ \text{cm}^2$. Sein Umfang beträgt $2 \cdot (4 + 3) = 14$ cm, da er zwei Seiten von $4$ cm und zwei von $3$ cm hat. Ein Quadrat mit Seitenlänge $5$ cm hat einen Umfang von $4 \cdot 5 = 20$ cm und eine Fläche von $5^2 = 25\ \text{cm}^2$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" segmenti="1,0,1,3;2,0,2,3;3,0,3,3;0,1,4,1;0,2,4,2" etichette="1.55,-0.5,4 cm;4.15,1.4,3 cm" xmin=-0.5 xmax=5.4 ymin=-0.9 ymax=3.4 titolo="Ein Rechteck mit Grundseite $4$ cm und Höhe $3$ cm enthält $3$ Reihen mit je $4$ Quadraten der Seitenlänge $1$ cm. Sein Flächeninhalt beträgt daher $3 \cdot 4 = 12\ \text{cm}^2$"}

:::

::::teorema{#area-parallelogramma-triangolo titolo="Flächeninhalt von Parallelogramm und Dreieck"}
Ein Parallelogramm mit Basis $b$ und Höhe $h$ hat eine Fläche von $A = b \cdot h$. Ein Dreieck mit Basis $b$ und entsprechender Höhe $h$ hat Fläche
$$
A = \frac{b \cdot h}{2} .
$$
Zum Beispiel hat ein Parallelogramm mit einer Basis von $6$ cm und einer Höhe von $4$ cm eine Fläche von $6 \cdot 4 = 24\ \text{cm}^2$, und ein Dreieck mit derselben Basis und einer Höhe von $\dfrac{24}{2} = 12\ \text{cm}^2$. Die Höhe erscheint im Bereich des Parallelogramms; die schräge Seite dient nur für den Umfang.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 6.5,3 1.5,3;8.5,0 13.5,0 10,3" segmenti="1.5,0,1.5,3;5,0,6.5,0;6.5,0,6.5,3;13.5,0,15,3;15,3,10,3;10,0,10,3" linee="1.5,0.25 1.75,0.25 1.75,0;10,0.25 10.25,0.25 10.25,0" etichette="2.4,-0.5,b;0.95,1.4,h;10.15,1.4,h;10.9,-0.5,b" xmin=-0.6 xmax=15.6 ymin=-0.9 ymax=3.6 titolo="Links verschiebt man das entlang der Höhe $h$ vom Parallelogramm abgeschnittene Dreieck nach rechts (gestrichelt). So entsteht ein Rechteck mit Grundseite $b$ und Höhe $h$. Rechts bilden das Dreieck und eine umgedrehte Kopie (gestrichelt) ein Parallelogramm mit Grundseite $b$ und Höhe $h$"}

:::dimostrazione
Schneiden Sie das Parallelogramm entlang der Höhe von einem Endpunkt der Oberseite, um ein rechtwinkliges Dreieck und ein Trapez zu erhalten. Bewegen Sie das Dreieck an das andere Ende, gegen die gegenüberliegende Seite. Die resultierende Figur ist ein Rechteck mit der gleichen Basis $b$ und der gleichen Höhe $h$. Das Schneiden und Verschieben des Stücks ändert nicht die Menge der Oberfläche bedeckt, so dass das Parallelogramm die gleiche Fläche wie das Rechteck, nämlich $b \cdot h$.

Für das Dreieck nehmen Sie eine Kopie, drehen Sie sie durch eine halbe Drehung und platzieren Sie sie an das ursprüngliche Dreieck entlang einer der Seiten außer der Basis. Das ergibt ein Parallelogramm mit Basis $b$ und Höhe $h$, bestehend aus zwei kongruenten Dreiecken. Das ursprüngliche Dreieck ist also die Hälfte des Parallelogramms, also ist sein Bereich $\dfrac{b \cdot h}{2}$.
:::
::::

:::teorema{#area-rombo-trapezio titolo="Flächeninhalt von Raute und Trapez"}
Ein Rhombus mit Diagonalen $D$ und $d$ und ein Trapez mit längerer Basis $B$, kürzerer Basis $b$ und Höhe $h$ haben Flächen
$$
A_{\text{Raute}} = \frac{D \cdot d}{2} , \qquad A_{\text{Trapez}} = \frac{(B + b) \cdot h}{2} .
$$
Diese Formeln folgen auch aus dem Flächeninhalt eines Rechtecks. Ein Rhombus nimmt die Hälfte des Rechtecks ein, dessen Seitenlängen die Längen seiner Diagonalen sind, da die Diagonalen das Rechteck in vier kleinere Rechtecke teilen, die jeweils durch eine Seite des Rhombus halbiert werden. Ein Trapez und eine durch eine halbe Drehung gedrehte Kopie bilden ein Parallelogramm mit Basis $B + b$ und Höhe $h$, so dass der Bereich des Trapez halb $(B + b) \cdot h$ ist.

Zum Beispiel hat ein Rautenbus mit Diagonalen von $8$ cm und $6$ cm eine Fläche von $\dfrac{8 \cdot 6}{2} = 24\ \text{cm}^2$. Ein Trapez mit Basen von $10$ cm und $6$ cm und einer Höhe von $4$ cm hat eine Fläche $\dfrac{(10 + 6) \cdot 4}{2} = \dfrac{64}{2} = 32\ \text{cm}^2$.

::grafico{assi=0 uguale=1 poligoni="0,1.5 2,3 4,1.5 2,0;5.5,0 9.5,0 8.5,3 6.5,3" linee="0,0 4,0 4,3 0,3 0,0" segmenti="0,1.5,4,1.5;2,0,2,3;9.5,0,11.5,0;11.5,0,12.5,3;12.5,3,8.5,3;6.5,0,6.5,3" etichette="2.9,1.7,D;2.15,2.4,d;7.3,-0.5,B;7.3,3.25,b;6.65,1.4,h;10.2,-0.5,b;10.2,3.25,B" xmin=-0.5 xmax=13 ymin=-0.9 ymax=3.7 titolo="Links nimmt die Raute die Hälfte des Rechtecks mit den Seiten $D$ und $d$ ein. Rechts bilden das Trapez und eine umgedrehte Kopie (gestrichelt) ein Parallelogramm mit Grundseite $B + b$ und Höhe $h$"}

:::

:::attenzione
Zwei Figuren mit dem gleichen Umfang können unterschiedliche Flächeninhalte haben. Ein Rechteck mit Seitenlängen von $8$ cm und $2$ cm und ein Quadrat mit Seitenlängen von $5$ cm haben beide einen Umfang von $20$ cm. Das Rechteck hat jedoch eine Fläche von $8 \cdot 2 = 16\ \text{cm}^2$, während das Quadrat eine Fläche von $5 \cdot 5 = 25\ \text{cm}^2$ hat. Somit bestimmt der Umfang allein nicht den Bereich einer Figur.
:::

## Satz des Pythagoras

:::richiamo{titolo="Quadratwurzel"}
Für eine Zahl $a \geq 0$ ist die Quadratwurzel $\sqrt{a}$ die nichtnegative Zahl, deren Quadrat $a$ ist.
:::

::::teorema{#teorema-di-pitagora titolo="Satz des Pythagoras"}
In einem rechtwinkligen Dreieck mit Katheten $a$ und $b$ und Hypotenuse $c$,
$$
a^2 + b^2 = c^2 .
$$
In Worten entspricht die Fläche des Quadrats auf der Hypotenuse der Summe der Flächen der Quadrate auf den beiden Katheten. Wenn die Katheten bekannt sind, gibt der Satz die Länge der Hypotenuse durch eine quadratische Wurzel:
$$
c = \sqrt{a^2 + b^2} .
$$
Zum Beispiel, mit Katheten von $a = 3$ cm und $b = 4$ cm, haben wir $c^2 = 9 + 16 = 25$, also $c = \sqrt{25} = 5$ cm.

::grafico{assi=0 uguale=1 poligoni="3,0 7,3 4,7 0,4;9,0 12,0 12,3 9,3;12,3 16,3 16,7 12,7" linee="0,0 7,0 7,7 0,7 0,0;3,0 7,3 4,7 0,4 3,0;9,0 16,0 16,7 9,7 9,0;12,0 12,7;9,3 16,3;12,0 16,3;9,7 12,3" etichette="1.3,-0.6,a;4.9,-0.6,b;7.25,1.3,a;7.25,4.9,b;1.25,1.45,c;2.85,3.6,c²;10.3,1.35,a²;13.7,4.85,b²;10.3,-0.6,a;13.9,-0.6,b" xmin=-0.6 xmax=16.8 ymin=-1.1 ymax=7.6 titolo="Zwei Quadrate der Seitenlänge $a + b$. Links lassen vier rechtwinklige Dreiecke ein Quadrat mit dem Flächeninhalt $c^2$ frei. Rechts lassen dieselben Dreiecke Quadrate mit den Flächeninhalten $a^2$ und $b^2$ frei. Für $a = 3$ und $b = 4$ gilt $9 + 16 = 25 = 5^2$"}

:::dimostrazione
Konstruieren Sie zwei kongruente Quadrate, jedes mit Seitenlänge $a + b$, und arrangieren Sie vier Kopien des rechtwinkligen Dreiecks in jedem wie in der Abbildung gezeigt.

- Im ersten Quadrat besetzen die vier Dreiecke die Ecken und lassen ein Quadrat mit Seitenlänge $c$ in der Mitte aufgedeckt. Die ungedeckte Region hat daher Fläche $c^2$.
- Im zweiten Quadrat werden die vier Dreiecke paarweise zu zwei Rechtecken mit Seiten $a$ und $b$ angeordnet. Die unbedeckte Region besteht aus einem Quadrat der Seite $a$ und einem Quadrat der Seite $b$, so dass seine Fläche $a^2 + b^2$ ist.

Die beiden großen Quadrate haben die gleiche Fläche, und die vier Dreiecke decken die gleiche Fläche in jedem. Die ungedeckten Regionen haben also auch gleiche Gebiete, also $c^2 = a^2 + b^2$. Für $a = 3$ und $b = 4$ haben die großen Quadrate Seitenlänge $7$ und Fläche $49$. Die Fläche der vier Dreiecke ist $4 \cdot \dfrac{3 \cdot 4}{2} = 24$, also ist die unbedeckte Fläche $49 - 24 = 25$, was $5^2$ und $9 + 16$ entspricht.
:::
::::

:::esempio{titolo="Berechnung einer Kathete"}
Die Gleichung $a^2 + b^2 = c^2$ gibt die Länge einer Kathete an, wenn die Hypotenuse und die andere Kathete bekannt sind. $b^2$ von beiden Seiten zu subtrahieren, ergibt $a^2 = c^2 - b^2$, also
$$
a = \sqrt{c^2 - b^2} .
$$
Zum Beispiel in einem rechtwinkligen Dreieck mit Hypotenuse $c = 13$ cm und einer Kathete $b = 12$ cm, ist die andere Kathete
$$
a = \sqrt{13^2 - 12^2} = \sqrt{169 - 144} = \sqrt{25} = 5\ \text{cm} .
$$
:::

:::attenzione
Im Allgemeinen unterscheidet sich $\sqrt{a^2 + b^2}$ von $a + b$, so dass die Hypotenuse-Länge von der Summe der Kathetenlängen unterscheidet. Bei Katheten von $6$ cm und $8$ cm beträgt die Summe der Kathetenlängen $14$ cm, während die Hypotenuse $\sqrt{36 + 64} = \sqrt{100} = 10$ cm beträgt.
:::

:::definizione{#terne-pitagoriche titolo="Pythagoreische Tripel"}
Eine **terna pythagorica** ist eine Gruppe von drei natürlichen Zahlen $a$, $b$, $c$ so, dass $a^2 + b^2 = c^2$. In einfachen Worten sind sie die Seitenlängen eines rechtwinkligen Dreiecks, dessen drei Seiten alle ganze Längen haben. Die häufigsten Dreifach-Werte sind
$$
(3, 4, 5) , \qquad (5, 12, 13) , \qquad (8, 15, 17) .
$$
$(5, 12, 13)$ ist zum Beispiel ein Pythagorean Triple, weil $5^2 + 12^2 = 25 + 144 = 169$ und $13^2 = 169$. Alle drei Zahlen in einem Dreifachen mit derselben natürlichen Zahl nicht Null zu multiplizieren, ergibt ein weiteres Dreifach, da alle drei Quadrate mit derselben Zahl multipliziert werden. Zum Beispiel, Multiplikation mit $2$ macht die dreifache $(3, 4, 5)$ in $(6, 8, 10)$, und tatsächlich $36 + 64 = 100$. Diese Dreifach-Verteilungen erlauben es uns, die Hypotenuse oder eine Kathete zu erkennen, ohne eine Quadratwurzel zu berechnen.
:::

:::osservazione{#diagonale-altezza titolo="Rechteckdiagonale und Höhe eines gleichschenkligen Dreiecks"}
Das Pythagorean Theorem gilt, wenn eine Figur ein rechtwinkliges Dreieck enthält.

- Eine Diagonale teilt ein Rechteck mit Basis $b$ und Höhe $h$ in zwei rechtwinklige Dreiecke mit Katheten $b$ und $h$. Die Diagonale hat daher Länge $d = \sqrt{b^2 + h^2}$. Ein Rechteck mit Seiten von $12$ cm und $5$ cm hat eine Diagonale von $\sqrt{144 + 25} = \sqrt{169} = 13$ cm.
- Die Höhe zur Basis teilt ein Isoskelen-Dreieck in zwei rechtwinklige Dreiecke. Die Hypotenuse ist eine der gleichen Seiten, die Katheten die Höhe und die Hälfte der Basis. Ein Isoskelendreieck mit einer Basis von $10$ cm und gleichen Seiten von $13$ cm hat daher eine Höhe von $\sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12$ cm und eine Fläche von $\dfrac{10 \cdot 12}{2} = 60\ \text{cm}^2$.
:::

## Kreislinie und Kreisfläche

:::definizione{#circonferenza-cerchio titolo="Kreislinie und Kreisfläche"}
$O$ sei ein Punkt in der Ebene und $r$ eine Länge. Der **Kreis** mit Zentrum $O$ und Radius $r$ ist die Kurve, die aus allen Punkten in der Ebene in Abstand $r$ von $O$ besteht. Der **Kreis** ist der Teil der Ebene, der vom Umfang eingeschlossen ist, einschließlich Rand. In einfachen Worten ist der Kreis der Grenzwert und die Scheibe die gefüllte Figur. Zum Beispiel ist der Rand einer Münze ein Kreis, und sein Gesicht ist eine Scheibe.

Eine Strecke, das zwei Punkte auf einem Kreis verbindet und durch seine Mitte hindurchgeht, wird als Durchmesser bezeichnet. Seine Länge ist doppelt so groß wie der Radius, $d = 2r$, so dass ein Kreis mit Radius $3$ cm hat Durchmesser $6$ cm.
:::

:::definizione{#pi-greco titolo="Die Zahl π und der Kreisumfang"}
Wenn wir die Länge eines Kreises messen, zum Beispiel mit einem Stück String, und durch seinen Durchmesser teilen, erhalten wir immer die gleiche Zahl, unabhängig vom Kreis. Diese Zahl wird durch den griechischen Buchstaben $\pi$ (griechische Pi) bezeichnet und ist etwa $3{,}14$ wert. Seine Dezimalerweiterung geht für immer ohne periodische Wiederholung, so $\pi$ ist eine irrationale Zahl, wie $\sqrt{2}$ im Kapitel über Kräfte und Wurzeln.

Der Umfang $C$ eines Kreises ist daher $\pi$ mal sein Durchmesser:
$$
C = \pi \cdot d = 2\pi r .
$$
Zum Beispiel ist ein Umfang mit Radius $5$ cm $2 \cdot \pi \cdot 5 = 10\pi$ cm lang, d. h. etwa $10 \cdot 3{,}14 = 31{,}4$ cm. Ein Rad mit einem Durchmesser von $70$ cm in einer kompletten Fahrt geht ca. $3{,}14 \cdot 70 = 219{,}8$ cm.
:::

::::teorema{#area-cerchio titolo="Flächeninhalt des Kreises"}
Eine Scheibe mit Radius $r$ hat Fläche
$$
A = \pi \cdot r^2 .
$$
Zum Beispiel hat eine Scheibe mit Radius $10$ cm eine Fläche von $\pi \cdot 10^2 = 100\pi\ \text{cm}^2$ oder etwa $314\ \text{cm}^2$. Ein Kreis mit Durchmesser $6$ cm hat einen Radius von $3$ cm, also ist seine Fläche $9\pi\ \text{cm}^2$, also etwa $28{,}26\ \text{cm}^2$ cm.

::grafico{assi=0 uguale=1 poligoni="-3.60,0.95 -1.60,0.95 -1.61,1.15 -1.64,1.34 -1.69,1.53 -1.75,1.72 -1.84,1.89 -1.94,2.06 -2.05,2.22 -2.19,2.36;-3.60,0.95 -3.60,2.95 -3.80,2.94 -3.99,2.91 -4.18,2.86 -4.37,2.80 -4.54,2.71 -4.71,2.61 -4.87,2.50 -5.01,2.36;-3.60,0.95 -5.60,0.95 -5.59,0.75 -5.56,0.56 -5.51,0.37 -5.45,0.18 -5.36,0.01 -5.26,-0.16 -5.15,-0.32 -5.01,-0.46;-3.60,0.95 -3.60,-1.05 -3.40,-1.04 -3.21,-1.01 -3.02,-0.96 -2.83,-0.90 -2.66,-0.81 -2.49,-0.71 -2.33,-0.60 -2.19,-0.46;1.20,1.85 0.43,0.00 0.62,-0.07 0.81,-0.11 1.00,-0.14 1.20,-0.15 1.40,-0.14 1.59,-0.11 1.78,-0.07 1.97,0.00;2.73,1.85 1.97,0.00 2.15,-0.07 2.34,-0.11 2.53,-0.14 2.73,-0.15 2.93,-0.14 3.12,-0.11 3.31,-0.07 3.50,0.00;4.26,1.85 3.50,0.00 3.68,-0.07 3.87,-0.11 4.07,-0.14 4.26,-0.15 4.46,-0.14 4.65,-0.11 4.84,-0.07 5.03,0.00;5.79,1.85 5.03,0.00 5.21,-0.07 5.40,-0.11 5.60,-0.14 5.79,-0.15 5.99,-0.14 6.18,-0.11 6.37,-0.07 6.56,0.00" linee="-1.60,0.95 -1.61,1.12 -1.63,1.30 -1.67,1.47 -1.72,1.63 -1.79,1.80 -1.87,1.95 -1.96,2.10 -2.07,2.24 -2.19,2.36 -2.31,2.48 -2.45,2.59 -2.60,2.68 -2.75,2.76 -2.92,2.83 -3.08,2.88 -3.25,2.92 -3.43,2.94 -3.60,2.95 -3.77,2.94 -3.95,2.92 -4.12,2.88 -4.28,2.83 -4.45,2.76 -4.60,2.68 -4.75,2.59 -4.89,2.48 -5.01,2.36 -5.13,2.24 -5.24,2.10 -5.33,1.95 -5.41,1.80 -5.48,1.63 -5.53,1.47 -5.57,1.30 -5.59,1.12 -5.60,0.95 -5.59,0.78 -5.57,0.60 -5.53,0.43 -5.48,0.27 -5.41,0.10 -5.33,-0.05 -5.24,-0.20 -5.13,-0.34 -5.01,-0.46 -4.89,-0.58 -4.75,-0.69 -4.60,-0.78 -4.45,-0.86 -4.28,-0.93 -4.12,-0.98 -3.95,-1.02 -3.77,-1.04 -3.60,-1.05 -3.43,-1.04 -3.25,-1.02 -3.08,-0.98 -2.92,-0.93 -2.75,-0.86 -2.60,-0.78 -2.45,-0.69 -2.31,-0.58 -2.19,-0.46 -2.07,-0.34 -1.96,-0.20 -1.87,-0.05 -1.79,0.10 -1.72,0.27 -1.67,0.43 -1.63,0.60 -1.61,0.78 -1.60,0.95;-3.60,0.95 -1.60,0.95;-3.60,0.95 -2.19,2.36;-3.60,0.95 -3.60,2.95;-3.60,0.95 -5.01,2.36;-3.60,0.95 -5.60,0.95;-3.60,0.95 -5.01,-0.46;-3.60,0.95 -3.60,-1.05;-3.60,0.95 -2.19,-0.46;1.20,1.85 0.43,0.00 0.62,-0.07 0.81,-0.11 1.00,-0.14 1.20,-0.15 1.40,-0.14 1.59,-0.11 1.78,-0.07 1.97,0.00 1.20,1.85;1.97,0 2.73,1.85 2.55,1.91 2.36,1.96 2.16,1.99 1.97,2.00 1.77,1.99 1.58,1.96 1.38,1.91 1.20,1.85 1.97,0;2.73,1.85 1.97,0.00 2.15,-0.07 2.34,-0.11 2.53,-0.14 2.73,-0.15 2.93,-0.14 3.12,-0.11 3.31,-0.07 3.50,0.00 2.73,1.85;3.50,0 4.26,1.85 4.08,1.91 3.89,1.96 3.69,1.99 3.50,2.00 3.30,1.99 3.11,1.96 2.92,1.91 2.73,1.85 3.50,0;4.26,1.85 3.50,0.00 3.68,-0.07 3.87,-0.11 4.07,-0.14 4.26,-0.15 4.46,-0.14 4.65,-0.11 4.84,-0.07 5.03,0.00 4.26,1.85;5.03,0 5.79,1.85 5.61,1.91 5.42,1.96 5.22,1.99 5.03,2.00 4.83,1.99 4.64,1.96 4.45,1.91 4.26,1.85 5.03,0;5.79,1.85 5.03,0.00 5.21,-0.07 5.40,-0.11 5.60,-0.14 5.79,-0.15 5.99,-0.14 6.18,-0.11 6.37,-0.07 6.56,0.00 5.79,1.85;6.56,0 7.32,1.85 7.14,1.91 6.95,1.96 6.75,1.99 6.56,2.00 6.36,1.99 6.17,1.96 5.98,1.91 5.79,1.85 6.56,0" punti="-3.6,0.95,pieno,O" etichette="-2.75,0.55,r;3.35,-0.75,π · r;-0.2,0.85,r" xmin=-6 xmax=7.8 ymin=-1.4 ymax=3.4 titolo="Die $8$ Kreissektoren mit abwechselnd nach oben und unten gerichteten Spitzen ergeben annähernd ein Parallelogramm mit der Höhe $r$ und einer Grundseite von etwa dem halben Umfang, also $\pi r$"}

:::dimostrazione
Teilen Sie die Scheibe in $8$ gleiche Sektoren und arrangieren Sie sie Seite an Seite mit den Spitzen abwechselnd nach oben und unten. Die resultierende Figur ähnelt einem Parallelogramm. Seine Höhe beträgt etwa den Radius $r$, da jeder Sektor $r$ von Spitze zu Bogen misst. Die Hälfte der Bögen bildet ihre Basis, so dass die Basis etwa die Hälfte des Umfangs misst, oder $\dfrac{2\pi r}{2} = \pi r$. Wenn die Sektoren enger werden, ähnelt die Figur einem Rechteck mit Basis $\pi r$ und Höhe $r$, so dass der Flächeninhalt der Scheibe $\pi r \cdot r = \pi r^2$ ist.
:::
::::

## Maßeinheiten

:::definizione{#unita-lunghezza titolo="Längeneinheiten"}
Die Längeneinheit ist das **meter**, das durch m bezeichnet wird. Die häufigsten Vielfache und Unterteilungen sind Kilometer (km), Dezimeter (dm), Zentimeter (cm) und Millimeter (mm):
$$
1\ \text{km} = 1000\ \text{m} , \qquad 1\ \text{m} = 10\ \text{dm} = 100\ \text{cm} = 1000\ \text{mm} .
$$
In der Skala km, hm (Meter), dam (Dekameter), m, dm, cm, mm jede Einheit ist $10$ mal größer als die nächste. Um zu einer kleineren Einheit zu gelangen, multipliziert sich mit $10$ pro Schritt, und um zu einer größeren Einheit zu wechseln, teilt sich $10$ pro Schritt. Zum Beispiel $3{,}5\ \text{m} = 350\ \text{cm}$, weil es von der Meter bis zum Zentimeter zwei Schritte und $3{,}5 \cdot 100 = 350$. Ebenso $2400\ \text{m} = 2{,}4\ \text{km}$, denn es gibt drei Schritte und $\dfrac{2400}{1000} = 2{,}4$ Kilometer. Bei der Berechnung eines Bereichs oder Bereichs sind alle Längen in derselben Einheit anzugeben.
:::

:::teorema{#unita-area titolo="Flächeneinheiten"}
Die Fläche wird in quadratischen Einheiten wie $\text{m}^2$, $\text{dm}^2$ und $\text{cm}^2$ gemessen. In der Reihenfolge der Flächeneinheiten ist jede Einheit $100$ mal so groß wie die nächste, also multiplizieren oder teilen Sie sich in jedem Schritt durch $100$.

Um zu sehen, warum, betrachten Sie ein Quadrat mit Seitenlänge $1$ dm. Seine Seite ist $10$ cm groß, so dass das Quadrat $10$ Reihen von $10$ Quadraten mit Seitenlänge $1$ cm oder $10 \cdot 10 = 100$ kleine Quadrate enthält. Daraus folgt, dass
$$
1\ \text{dm}^2 = 100\ \text{cm}^2 , \qquad 1\ \text{m}^2 = 100 \cdot 100\ \text{cm}^2 = 10\,000\ \text{cm}^2 .
$$
Zum Beispiel $2{,}5\ \text{m}^2 = 2{,}5 \cdot 10\,000\ \text{cm}^2 = 25\,000\ \text{cm}^2$, und $600\ \text{cm}^2 = \dfrac{600}{100}\ \text{dm}^2 = 6\ \text{dm}^2$. Für die Böden wird auch die Hektarfläche (ha) verwendet, die die Fläche eines Quadrats mit der Seite $100$ m, d.h. $100 \cdot 100 = 10\,000\ \text{m}^2$ ist.
:::

:::attenzione
Ein Quadratmeter ist anders als $100$ Quadratzentimeter. Ein Quadrat mit Seite $1$ m hat Seite $100$ cm, so dass seine Fläche $100 \cdot 100 = 10\,000\ \text{cm}^2$. Der Faktor $100$ gilt für die Längen zwischen Meter und Zentimeter, und für die Bereiche wird es $100 \cdot 100$.
:::

## Körper und Volumina

:::definizione{#volume-parallelepipedo titolo="Volumen von Würfel und Parallelepiped"}
Der **Volumen** eines soliden misst den Raum, den er belegt. Es wird an der Anzahl der Stückwürfel gemessen, die sie füllen. Ein Würfel mit Kantenlänge $1$ cm hat ein Volumen von einem Kubikzentimeter, geschrieben als $1\ \text{cm}^3$.

Ein rechteckiger **prisma** ist ein solider mit sechs rechteckigen Gesichtern, wie eine Schuhkiste. Die Längen der drei Kanten, die an einem Scheitelpunkt aufeinandertreffen, sind die Abmessungen $a$, $b$ und $c$. Ein Würfel ist ein rechteckiges Prisma mit jeder Kante der Länge $l$. Ihre Bände sind
$$
V_{\text{Quader}} = a \cdot b \cdot c , \qquad V_{\text{Würfel}} = l \cdot l \cdot l = l^3 .
$$
Die Formel folgt durch Zählen von Würfeln. Ein rechteckiges Prisma mit den Maßen $4$ cm, $3$ cm und $2$ cm hat $4 \cdot 3 = 12$ Würfel auf seiner Basis und enthält $2$ identische Schichten, so dass sein Volumen $12 \cdot 2 = 24\ \text{cm}^3$ ist. Ein Würfel mit Kantenlänge $5$ cm hat Volumen $5 \cdot 5 \cdot 5 = 125\ \text{cm}^3$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 5.35,1.05 5.35,3.05 1.35,3.05 0,2" linee="0,0 4,0 4,2 0,2 0,0;0,2 1.35,3.05 5.35,3.05 4,2;4,0 5.35,1.05 5.35,3.05" segmenti="1,0,1,2;2,0,2,2;3,0,3,2;0,1,4,1;1,2,2.35,3.05;2,2,3.35,3.05;3,2,4.35,3.05;0.45,2.35,4.45,2.35;0.90,2.70,4.90,2.70;4.45,0.35,4.45,2.35;4.90,0.70,4.90,2.70;4,1,5.35,2.05" etichette="1.55,-0.5,4 cm;5.05,0.25,3 cm;-1.05,0.9,2 cm" xmin=-1.3 xmax=6.2 ymin=-0.9 ymax=3.4 titolo="Ein Quader mit Kantenlängen von $4$ cm, $3$ cm und $2$ cm besteht aus $2$ Schichten mit je $4 \cdot 3 = 12$ Würfeln der Kantenlänge $1$ cm. Sein Volumen beträgt $24\ \text{cm}^3$"}

:::

:::teorema{#volume-cilindro titolo="Zylindervolumen"}
Ein **Zylinder** ist ein festes, zwei kreisförmig parallele Basen, wie eine Dose. Wenn der Radius der Basis $r$ und seine Höhe $h$ ist, ist sein Volumen die Grundfläche mal die Höhe:
$$
V = \pi \cdot r^2 \cdot h .
$$
Das ist dieselbe Formel wie bei einem rechteckigen Prisma, wo $a \cdot b$ die Grundfläche ist und $c$ die Höhe ist, da in beiden Festkörpern jeder Querschnitt parallel zur Basis kongruent ist. Zum Beispiel hat ein Zylinder mit Radius $3$ cm und Höhe $10$ cm Volumen $\pi \cdot 3^2 \cdot 10 = 90\pi\ \text{cm}^3$, d.h. etwa $282{,}6\ \text{cm}^3$.
:::

:::osservazione{#volumi-e-litri titolo="Volumeneinheiten und Liter"}
In der Reihenfolge der Volumeneinheiten ist jede Einheit $1000$ mal so groß wie die nächste, da ein Würfel mit Kantenlänge $1$ dm $10 \cdot 10 \cdot 10 = 1000$ Würfel mit Kantenlänge $1$ cm enthält. Also $1\ \text{dm}^3 = 1000\ \text{cm}^3$ und $1\ \text{m}^3 = 1000\ \text{dm}^3$. Das Fassungsvermögen eines Behälters wird in Litern gemessen, und ein Liter ist das Volumen eines Kubikdezimeters:
$$
1\ \text{Liter} = 1\ \text{dm}^3 = 1000\ \text{cm}^3 , \qquad 1\ \text{m}^3 = 1000\ \text{Liter} .
$$
Zum Beispiel hat ein parallel pipeterförmiges Becken mit den Abmessungen $2$ m, $1$ m und $0{,}5$ m ein Volumen von $2 \cdot 1 \cdot 0{,}5 = 1\ \text{m}^3$ und enthält somit $1000$ Liter Wasser.
:::
