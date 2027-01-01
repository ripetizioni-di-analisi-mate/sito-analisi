---
titolo: "Analytische Geometrie im Raum"
sommario: "Punkte, Vektoren, Ebenen, Geraden und Kugelflächen im Raum durch Koordinaten beschreiben, Abstände, Winkel und Vektorprodukte berechnen und die gegenseitige Lage von Geraden und Ebenen bestimmen."
---

## Kartesische Koordinaten im Raum

:::definizione{#coordinate-spazio titolo="Kartesisches Koordinatensystem im Raum"}
Ein **kartesisches Koordinatensystem** im Raum besteht aus drei gerichteten Geraden, den Achsen $x$, $y$ und $z$. Sie schneiden sich in einem Punkt $O$, dem Ursprung, und stehen paarweise senkrecht aufeinander. Auf allen drei Achsen verwendet man dieselbe Längeneinheit. Die Achsen werden so ausgerichtet, dass beim Blick auf die von $x$ und $y$ aufgespannte Ebene von der positiven $z$-Halbachse aus die Drehung der positiven $x$-Halbachse um einen rechten Winkel auf die positive $y$-Halbachse gegen den Uhrzeigersinn verläuft.

Für einen Punkt $P$ des Raumes werden die drei Ebenen, die durch $P$ gehen und senkrecht zu den Achsen. Diese Ebenen schneiden die Achsen an drei Stellen, und ihre Koordinaten auf den Achsen sind die **Koordinaten** von $P$, die $P(x_P, y_P, z_P)$ geschrieben werden. Die Nummern $x_P$, $y_P$ und $z_P$ heißen snackig, sortiert und **quot** von $P$.

Um zum Beispiel den Punkt $P(2, 3, 4)$ zu erreichen, beginnen Sie am Ursprung, bewegen Sie $2$ Einheiten in Richtung der $x$-Achse, dann $3$ Einheiten in Richtung der $y$-Achse und steigen schließlich $4$ Einheiten in Richtung der $z$-Achse. Der Punkt $H(2, 3, 0)$ liegt unter $P$ in der Ebene der $x$- und $y$-Achsen und wird als Projektion von $P$ auf diese Ebene bezeichnet.

::grafico{assi=0 uguale=1 linee="0,0 -2,-2;-1.68,-1.89 -2,-2 -1.89,-1.68;0,0 5,0;4.70,0.15 5,0 4.70,-0.15;0,0 0,5;-0.15,4.70 0,5 0.15,4.70" segmenti="-1,-1,2,-1;3,0,2,-1;2,-1,2,3;3,0,3,4;3,4,2,3;0,4,3,4" punti="2,3,pieno,P;2,-1,pieno,H" etichette="-2.35,-1.75,x;5.1,-0.45,y;0.25,4.9,z;-1.45,-0.75,2;3.05,-0.5,3;-0.45,3.85,4" xmin=-2.6 xmax=5.6 ymin=-2.4 ymax=5.4 titolo="Der Punkt $P(2, 3, 4)$ und seine Projektion $H(2, 3, 0)$ auf die Ebene der Achsen $x$ und $y$. Die gestrichelten Strecken sind Kanten des Quaders mit den gegenüberliegenden Ecken im Ursprung und in $P$"}

:::

:::osservazione{#piani-coordinati titolo="Koordinierungspläne und Schwerpunktbereiche"}
Die drei Stockwerke mit zwei Achsen werden als **koordinierte Planen** bezeichnet. Der Achsplan $x$ und $y$ wird durch Punkte mit Null-Quote gebildet, so dass es Gleichung $z = 0$; auf die gleiche Weise die Ebene der Achsen $x$ und $z$ hat Gleichung $y = 0$ und der Plan der Achsen $y$ und $z$ hat Gleichung $x = 0$. Ein Punkt auf der Achse $x$ hat keine Ordnung und keine Höhe, d.h. $(a, 0, 0)$; die Punkte der Achsen $y$ und $z$ haben $(0, b, 0)$ und $(0, 0, c)$ koordiniert. Zum Beispiel steht $A(0, -3, 5)$ in Plan $x = 0$ und $B(0, 0, -2)$ auf Achse $z$.
:::

:::teorema{#distanza-due-punti titolo="Abstand zwischen zwei Punkten"}
Der Abstand zwischen den Punkten $A(x_A, y_A, z_A)$ und $B(x_B, y_B, z_B)$ ist
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2} .
$$
Die Formel folgt, indem Sie das Pythagorean Theorem zweimal. $K(x_B, y_B, z_A)$ sei der Punkt in der gleichen Höhe wie $A$ auf der vertikalen Geraden durch $B$. Das Segment $AK$ ist horizontal, so dass die Distanzformel in der Ebene $\overline{AK}^2 = (x_B - x_A)^2 + (y_B - y_A)^2$ ergibt. Das Segment $KB$ ist vertikal und hat eine Länge von $|z_B - z_A|$, so dass Dreieck $AKB$ einen rechten Winkel bei $K$ und $\overline{AB}^2 = \overline{AK}^2 + \overline{KB}^2$ hat.

Für $A(1, 2, -1)$ und $B(3, -1, 5)$ sind die Unterschiede zwischen den entsprechenden Koordinaten $2$, $-3$ und $6$, also
$$
\overline{AB} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7 .
$$
Der Abstand von einem Punkt $P(x, y, z)$ vom Ursprung ist $\overline{OP} = \sqrt{x^2 + y^2 + z^2}$; für Punkt $P(2, 3, 4)$ wird $\sqrt{29}$ erreicht, was die Länge der Diagonale des Parallelpipedo mit entgegengesetzten Spitzen in der Herkunft und in $P$ ist.
:::

:::teorema{#punto-medio titolo="Durchschnittlicher Punkt eines Segments"}
Die Koordinaten des Mittelpunkts $M$ des Segments mit den Endpunkten $A(x_A, y_A, z_A)$ und $B(x_B, y_B, z_B)$ sind die Durchschnittswerte der entsprechenden Endpunktkoordinaten:
$$
M\left( \frac{x_A + x_B}{2}, \frac{y_A + y_B}{2}, \frac{z_A + z_B}{2} \right) .
$$
Für $A(1, 2, -1)$ und $B(3, -1, 5)$ erhalten wir $M\left( 2, \dfrac{1}{2}, 2 \right)$. Die Formel dient auch umgekehrt. Wenn $M(2, 0, 1)$ der Mittelwert von $AB$ und $A(5, -1, 3)$, dann $x_B = 2 \cdot 2 - 5 = -1$, $y_B = 0 + 1 = 1$ und $z_B = 2 \cdot 1 - 3 = -1$ ist, das heißt $B(-1, 1, -1)$; Punkt $B$ wird als symmetrisch von $A$ gegenüber $M$ bezeichnet.
:::

:::osservazione{#baricentro titolo="Schwerpunkt eines Dreiecks"}
Der **-Zentrio** des Dreiecks mit den Eckpunkten $A$, $B$ und $C$ ist der Punkt, an dem seine drei Medianwerte zusammentreffen. Seine Koordinaten sind die Durchschnittswerte der entsprechenden Koordinaten der drei Eckpunkte:
$$
G\left( \frac{x_A + x_B + x_C}{3}, \frac{y_A + y_B + y_C}{3}, \frac{z_A + z_B + z_C}{3} \right) .
$$
Für $A(1, 0, 2)$, $B(3, 4, -1)$ und $C(-1, 2, 5)$ beträgt die Zahl $G(1, 2, 2)$.
:::

## Vektoren im Raum

:::definizione{#vettori-spazio titolo="Vektoren und ihre Komponenten"}
Ein **Vektor** wird durch eine Richtung, einen Vers und ein Betrag, d. h. eine Länge, identifiziert. Es zeigt sich mit $\vec{v}$ und stellt sich mit einem Pfeil dar; zwei parallele Pfeile mit derselben Richtung und Länge stellen den gleichen Vektor dar. $\vec{i}$, $\vec{j}$ und $\vec{k}$ sind die Träger des Betrags $1$, die wie die Halbachsen $x$, $y$ und $z$ geleitet werden. Jeder Vektor kann auf genau eine Weise geschrieben werden, wie
$$
\vec{v} = a\,\vec{i} + b\,\vec{j} + c\,\vec{k} ,
$$
und die Nummern $a$, $b$ und $c$ sind die **Bestandteile** von $\vec{v}$; es wird $\vec{v} = (a, b, c)$ geschrieben. Der Vektor von der Stelle aus $A$ Punkt $B$ hat für Komponenten die Unterschiede der Koordinaten:
$$
\overrightarrow{AB} = (x_B - x_A,\ y_B - y_A,\ z_B - z_A) .
$$
Die **Magnitude** von $\vec{v} = (a, b, c)$ ist die Länge des Pfeils, also nach der Entfernungsformel $|\vec{v}| = \sqrt{a^2 + b^2 + c^2}$. Für $A(1, 0, 2)$ und $B(3, 4, 6)$ haben wir $\overrightarrow{AB} = (2, 4, 4)$ und $\left| \overrightarrow{AB} \right| = \sqrt{4 + 16 + 16} = 6$, was der Abstand zwischen $A$ und $B$ ist.
:::

:::definizione{#operazioni-vettori titolo="Summe der Vektoren und Produkt für eine Zahl"}
Die **Summe** von zwei Vektoren wird mit der Parallelogrammregel wie im Plan erreicht und in Komponenten wird die Komponente pro Komponente berechnet. Das **Produkt** einer reellen Zahl $k$ mit einem Vektor multipliziert mit $k$ alle Komponenten:
$$
(a, b, c) + (a', b', c') = (a + a',\ b + b',\ c + c') ,
\qquad
k\,(a, b, c) = (ka,\ kb,\ kc) .
$$
Der Vektor $k\,\vec{v}$ ist parallel zu $\vec{v}$, zeigt die gleiche Weise, wenn $k > 0$ und die entgegengesetzte Weise, wenn $k < 0$, und hat den Betrag $|k|\,|\vec{v}|$. Für $\vec{u} = (1, -2, 3)$ und $\vec{v} = (2, 0, -1)$ hat man $\vec{u} + \vec{v} = (3, -2, 2)$ und $3\vec{u} - 2\vec{v} = (3 - 4,\ -6 - 0,\ 9 + 2) = (-1, -6, 11)$.

Ein Vektor mit Betrag $1$ heißt **Einheitsvektor**. Die Verteilung eines Nicht-Null-Vektors durch seine Größe gibt den Einheitsvektor, der in die gleiche Richtung wie der ursprüngliche Vektor zeigt. $\vec{v} = (2, -1, 2)$ hat beispielsweise den Betrag $3$, der entsprechende Einheitsvektor ist $\left( \dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3} \right)$.
:::

## Skalarprodukt und Kreuzprodukt

:::definizione{#prodotto-scalare titolo="Skalarprodukt"}
$\vec{u}$ und $\vec{v}$ sind nicht Null-Vektoren, und $\theta$ mit $0 \leq \theta \leq \pi$, der Winkel zwischen ihnen sein, gemessen mit den beiden Pfeilen, die an der gleichen Stelle beginnen. Das **dot Produkt** von $\vec{u}$ und $\vec{v}$ ist die Zahl
$$
\vec{u} \cdot \vec{v} = |\vec{u}|\,|\vec{v}| \cos \theta ;
$$
Wenn ein Vektor Null ist, ist das Skalarprodukt $0$. In Bezug auf die Komponenten $\vec{u} = (a, b, c)$ und $\vec{v} = (a', b', c')$ haben wir
$$
\vec{u} \cdot \vec{v} = a a' + b b' + c c' .
$$
Die Formel in den Komponenten ergibt sich aus dem Kosino-Theorem, das auf das Dreieck mit zwei Seiten, $\vec{u}$ und $\vec{v}$, angewendet wird. Für $\vec{u} = (1, 2, 2)$ und $\vec{v} = (3, 0, 4)$ hat man $\vec{u} \cdot \vec{v} = 3 + 0 + 8 = 11$. Das Produkt, das einen Vektor selbst klettert, ist das Quadrat des Betrags, weil $\cos 0 = 1$; tatsächlich $\vec{u} \cdot \vec{u} = 1 + 4 + 4 = 9 = |\vec{u}|^2$.
:::

:::teorema{#angolo-vettori titolo="Winkel zwischen zwei Vektoren"}
Wenn $\vec{u}$ und $\vec{v}$ ungleich Null sind, erfüllt der Winkel $\theta$ zwischen ihnen
$$
\cos \theta = \frac{\vec{u} \cdot \vec{v}}{|\vec{u}|\,|\vec{v}|} .
$$
Die Formel wird durch Division der Warendefinition durch $|\vec{u}|\,|\vec{v}|$ errechnet und ermöglicht die Berechnung von Winkeln, die nur die Komponenten kennen. Für $\vec{u} = (1, 0, 1)$ und $\vec{v} = (1, 1, 0)$ hat man
$$
\cos \theta = \frac{1 + 0 + 0}{\sqrt{2} \cdot \sqrt{2}} = \frac{1}{2} ,
$$
$\theta = \dfrac{\pi}{3}$. Da der Nenner positiv ist, ist der Winkel akut, rechts oder obtuse abhängig davon, ob das Skalarprodukt positiv, null oder negativ ist.
:::

:::definizione{#prodotto-vettoriale titolo="Kreuzprodukt"}
$\vec{u}$ und $\vec{v}$ sollen zwei nichtparallele Vektoren und $\theta$ der Winkel zwischen ihnen sein. Das **Kreuzprodukt** $\vec{u} \times \vec{v}$ ist der Vektor mit

- Größe $|\vec{u}|\,|\vec{v}| \sin \theta$,
- eine senkrechte Richtung zu $\vec{u}$ und $\vec{v}$,
- Orientierung durch die rechte Regel gegeben: wenn der Daumen entlang $\vec{u}$ und der Zeigefinger entlang $\vec{v}$ zeigt, zeigt der Mittelfinger entlang $\vec{u} \times \vec{v}$.

Wenn $\vec{u}$ und $\vec{v}$ parallel sind, oder wenn entweder Null ist, ist das Kreuzprodukt der Null-Vektor. In Bezug auf die Komponenten $\vec{u} = (a, b, c)$ und $\vec{v} = (a', b', c')$ haben wir
$$
\vec{u} \times \vec{v} = \big( b c' - c b',\ \ c a' - a c',\ \ a b' - b a' \big) ,
$$
die mit der Erweiterung der Determinanten übereinstimmt
$$
\vec{u} \times \vec{v} =
\begin{vmatrix}
\vec{i} & \vec{j} & \vec{k} \\
a & b & c \\
a' & b' & c'
\end{vmatrix} .
$$
Das Kreuzprodukt gibt einen Vektor senkrecht zu zwei gegebenen Vektoren und damit einen Normalenvektor zu einer Ebene, die sie enthält. Die Magnitude $|\vec{u} \times \vec{v}|$ ist die Fläche des Parallelogramms mit Seiten $\vec{u}$ und $\vec{v}$, da seine Basis eine Länge von $|\vec{u}|$ hat und seine Höhe $|\vec{v}| \sin \theta$ ist. Für $\vec{u} = (0, 2, 0)$ und $\vec{v} = (0, 1, 2)$ erhält man
$$
\vec{u} \times \vec{v} = \big( 2 \cdot 2 - 0 \cdot 1,\ \ 0 \cdot 0 - 0 \cdot 2,\ \ 0 \cdot 1 - 2 \cdot 0 \big) = (4, 0, 0) .
$$
Das Ergebnis zeigt entlang der $x$-Achse, die senkrecht zur Ebene der $y$- und $z$-Achsen mit $\vec{u}$ und $\vec{v}$ ist, und das Parallelogramm hat Fläche $4$.

::grafico{assi=0 uguale=1 poligoni="0,0 2,0 3,2 1,2" linee="0,0 -2.6,-2.6;-2.28,-2.49 -2.6,-2.6 -2.49,-2.28;0,0 4.4,0;4.10,0.15 4.4,0 4.10,-0.15;0,0 0,3.4;-0.15,3.10 0,3.4 0.15,3.10" vettori="0,0,-2,-2;0,0,2,0,u;0,0,1,2,v" etichette="-2.95,-2.6,x;4.5,-0.4,y;0.2,3.35,z;-1.05,-1.65,u × v" xmin=-3.2 xmax=5 ymin=-3 ymax=3.8 titolo="Das Kreuzprodukt von $\vec{u} = (0, 2, 0)$ und $\vec{v} = (0, 1, 2)$ ist $(4, 0, 0)$ und steht senkrecht auf der Ebene beider Vektoren. Sein Betrag $4$ ist der Flächeninhalt des farbigen Parallelogramms"}

:::

:::teorema{#area-triangolo titolo="Flächeninhalt eines Dreiecks"}
Die Fläche des Dreiecks mit den Eckpunkten $A$, $B$ und $C$ ist die Hälfte der Fläche des Parallelogramms, das von den Seiten $AB$ und $AC$ gebildet wird, also
$$
\text{Flächeninhalt}(ABC) = \frac{1}{2} \left| \overrightarrow{AB} \times \overrightarrow{AC} \right| .
$$
Für $A(1, 0, 0)$, $B(0, 1, 0)$ und $C(0, 0, 1)$ haben wir $\overrightarrow{AB} = (-1, 1, 0)$ und $\overrightarrow{AC} = (-1, 0, 1)$, also
$$
\overrightarrow{AB} \times \overrightarrow{AC} = \big( 1 \cdot 1 - 0 \cdot 0,\ \ 0 \cdot (-1) - (-1) \cdot 1,\ \ (-1) \cdot 0 - 1 \cdot (-1) \big) = (1, 1, 1) .
$$
Die Größe ist $\sqrt{3}$, also ist die Fläche $\dfrac{\sqrt{3}}{2}$. Es gibt eine andere Möglichkeit, das Ergebnis zu überprüfen: Das Dreieck ist gleichseitig mit Seitenlänge $\sqrt{2}$, also ist sein Bereich $\dfrac{\sqrt{3}}{4} \cdot 2 = \dfrac{\sqrt{3}}{2}$.
:::

:::teorema{#parallelismo-perpendicolarita titolo="Parallelität und Rechtlinearität der Vektoren"}
$\vec{u} = (a, b, c)$ und $\vec{v} = (a', b', c')$ sollen zwei ungleich Null-Vektoren sein.

- $\vec{u}$ und $\vec{v}$ sind **parallel** wenn und nur wenn es eine Zahl gibt $k$ so dass $\vec{v} = k\,\vec{u}$, d.h. wenn die Komponenten verhältnismäßig sind; dies geschieht, wenn und nur wenn $\vec{u} \times \vec{v} = \vec{0}$.
- $\vec{u}$ und $\vec{v}$ sind **senkrecht** wenn und nur wenn $\vec{u} \cdot \vec{v} = a a' + b b' + c c' = 0$.

Die zweite Bedingung folgt der Definition des Skalarprodukts, weil $\cos \theta = 0$, wenn und nur wenn $\theta = \dfrac{\pi}{2}$. $(2, -1, 3)$ und $(-4, 2, -6)$ sind zum Beispiel parallel, weil die zweite durch Multiplikation des ersten mit $-2$ erreicht wird, während $(1, 2, 2)$ und $(2, -2, 1)$ senkrecht sind, weil $2 - 4 + 2 = 0$. Drei Punkte $A$, $B$ und $C$ sind kollinear, wenn und nur wenn $\overrightarrow{AB}$ und $\overrightarrow{AC}$ parallel sind.
:::

## Ebenengleichung

:::teorema{#equazione-piano titolo="Ebenengleichung"}
Ein nicht-null-Vektor wird als **normal** auf einer Ebene bezeichnet, wenn er senkrecht zur Ebene ist. Die Ebene durch $P_0(x_0, y_0, z_0)$ mit Normalvektor $\vec{n} = (a, b, c)$ hat Gleichung
$$
a\,(x - x_0) + b\,(y - y_0) + c\,(z - z_0) = 0 .
$$
Ein Punkt $P(x, y, z)$ liegt in der Ebene, wenn und nur wenn der Vektor $\overrightarrow{P_0 P}$ senkrecht zu $\vec{n}$ ist, d.h. wenn es nur wenn $\vec{n} \cdot \overrightarrow{P_0 P} = 0$ ist und dieses Produkt die linke Seite der Gleichung ist. Die Produkte drehen und $d = -a x_0 - b y_0 - c z_0$ setzen, ergibt sich die **kartesische Gleichung** der Ebene
$$
ax + by + cz + d = 0 ,
$$
bei denen die Koeffizienten $a$, $b$ und $c$ nicht alle Null sind. Umgekehrt stellt jede Gleichung dieser Form eine Ebene dar, und der Vektor der Koeffizienten $(a, b, c)$ ist für sie normal.

Zum Beispiel hat die Ebene durch $P_0(1, -2, 3)$ mit normalem Vektor $\vec{n} = (2, 1, -1)$ die Gleichung $2\,(x - 1) + (y + 2) - (z - 3) = 0$ oder $2x + y - z + 3 = 0$. Die Koordinaten von $P_0$ erfüllen die Gleichung, weil $2 - 2 - 3 + 3 = 0$.
:::

:::osservazione{#piani-particolari titolo="Besondere Pläne"}
Einige Nullkoeffizienten entsprechen den Sonderstellungen der Ebene $ax + by + cz + d = 0$.

- Wenn $d = 0$, der Plan geht über den Ursprung; zB $x - 2y + z = 0$.
- Wenn $a = 0$ der Normalenvektor $(0, b, c)$ senkrecht zur Achse $x$ ist, dann ist die Ebene parallel zur Achse $x$, z. B. $y + z - 2 = 0$. Ebenso gibt $b = 0$ eine Ebene parallel zur Achse $y$ und $c = 0$ eine Ebene parallel zur Achse $z$.
- Wenn $a = b = 0$ die Gleichung auf $z = k$ reduziert und die Ebene parallel zur Ebene $z = 0$ verläuft, ist z. B. $z = 3$ die horizontale Ebene, die aus den Punkten mit $3$ Höhe besteht. Ebenso sind $x = k$ und $y = k$ parallel zu den koordinierten Plänen $x = 0$ und $y = 0$ Pläne.
:::

:::teorema{#piano-tre-punti titolo="Ebene durch drei Punkte"}
Genau eine Ebene durchläuft drei nicht-kollineare Punkte $A$, $B$ und $C$. Die Vektoren $\overrightarrow{AB}$ und $\overrightarrow{AC}$ liegen in der Ebene und sind nicht parallel, so dass ihr Kreuzprodukt ein Normalenvektor zur Ebene ist:
$$
\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC} .
$$
Alternativ ersetzen sie die Koordinaten der drei Punkte in Gleichung $ax + by + cz + d = 0$ und lösen das System in den Unbekannten $a$, $b$, $c$ und $d$, die unendliche Lösungen haben, die alle proportional zueinander sind.
:::

:::esempio{titolo="Plan zur Schnittung der Achsen in drei Punkte"}
Bestimmen Sie das Ebene durch $A(2, 0, 0)$, $B(0, 4, 0)$ und $C(0, 0, 3)$. Es ist $\overrightarrow{AB} = (-2, 4, 0)$ und $\overrightarrow{AC} = (-2, 0, 3)$, also
$$
\overrightarrow{AB} \times \overrightarrow{AC} = \big( 4 \cdot 3 - 0 \cdot 0,\ \ 0 \cdot (-2) - (-2) \cdot 3,\ \ (-2) \cdot 0 - 4 \cdot (-2) \big) = (12, 6, 8) .
$$
Ein weiterer möglicher Normalenvektor ist $(6, 3, 4)$, der parallel zum vorherigen ist. Der Plan geht durch $A$, also hat er Gleichung $6\,(x - 2) + 3y + 4z = 0$, das heißt $6x + 3y + 4z - 12 = 0$. Durch Division durch $12$ erhalten Sie
$$
\frac{x}{2} + \frac{y}{4} + \frac{z}{3} = 1 ,
$$
wobei die Nenner die Koordinaten der Punkte sind, an denen die Ebene die Achsen trifft.

::grafico{assi=0 uguale=1 poligoni="-1,-1 4,0 0,3" linee="0,0 -2,-2;-1.68,-1.89 -2,-2 -1.89,-1.68;0,0 5,0;4.70,0.15 5,0 4.70,-0.15;0,0 0,4;-0.15,3.70 0,4 0.15,3.70" segmenti="-1,-1,4,0;4,0,0,3;0,3,-1,-1" punti="-1,-1,pieno;4,0,pieno,B;0,3,pieno,C" etichette="-1.5,-0.95,A;-2.35,-1.75,x;5.1,-0.45,y;0.25,3.9,z" xmin=-2.6 xmax=5.6 ymin=-2.4 ymax=4.4 titolo="Das farbige Dreieck ist der Teil der Ebene $6x + 3y + 4z - 12 = 0$ zwischen den drei positiven Halbachsen mit den Eckpunkten $A(2, 0, 0)$, $B(0, 4, 0)$ und $C(0, 0, 3)$"}

:::

## Parallele und senkrechte Ebenen

:::teorema{#piani-paralleli-perpendicolari titolo="Parallele und senkrechte Ebenen"}
$\pi : ax + by + cz + d = 0$ und $\pi' : a'x + b'y + c'z + d' = 0$ sollen zwei Ebenen mit Normalenvektoren $\vec{n} = (a, b, c)$ und $\vec{n}' = (a', b', c')$ sein.

- Die Ebenen sind **parallel**, wenn und nur wenn ihre Normalenvektoren parallel sind, das heißt, wenn es einen Skalar $k$ so dass $(a', b', c') = k\,(a, b, c)$. Wenn $d' = k\,d$ auch hält, fallen die beiden Ebenen zusammen.
- Die Ebenen sind **perpendicular** wenn und nur wenn ihre Normalenvektoren senkrecht sind, das heißt, wenn $a a' + b b' + c c' = 0$.

Zwei nicht parallele Ebenen schneiden sich entlang einer Geraden. Die Ebenen $2x - y + z - 1 = 0$ und $4x - 2y + 2z + 5 = 0$ sind zum Beispiel parallel und deutlich, weil $(4, -2, 2) = 2\,(2, -1, 1)$, aber $5 \neq 2 \cdot (-1)$. Die Ebenen $x + y + z = 0$ und $x - 2y + z - 3 = 0$ sind senkrecht, weil $1 - 2 + 1 = 0$.
:::

:::esempio{titolo="Ebene parallel zu einer gegebenen Ebene und Ebene senkrecht zu zwei Ebenen"}
Die Ebene durch $P(1, 2, -1)$ parallel zu $3x - y + 2z + 7 = 0$ hat den gleichen Normalenvektor $(3, -1, 2)$, also ist ihre Gleichung $3\,(x - 1) - (y - 2) + 2\,(z + 1) = 0$, oder
$$
3x - y + 2z + 1 = 0 .
$$
Die Ebene durch den Ursprung senkrecht zu den Ebenen $x + y = 0$ und $y - z = 0$ hat einen Normalenvektor senkrecht zu $(1, 1, 0)$ und $(0, 1, -1)$. Wir können daher das Kreuzprodukt nutzen
$$
(1, 1, 0) \times (0, 1, -1) = \big( 1 \cdot (-1) - 0 \cdot 1,\ \ 0 \cdot 0 - 1 \cdot (-1),\ \ 1 \cdot 1 - 1 \cdot 0 \big) = (-1, 1, 1) ,
$$
und die gewünschte Ebene ist $-x + y + z = 0$.
:::

## Geradengleichungen

:::definizione{#retta-parametriche titolo="Parametergleichungen der Geraden"}
$r$ ist die Gerade durch $P_0(x_0, y_0, z_0)$ parallel zum nicht-Null-Vektor $\vec{v} = (l, m, n)$, der als **-Richtungsvektor** von $r$ bezeichnet wird. Ein Punkt $P$ ist auf $r$, wenn und nur wenn $\overrightarrow{P_0 P}$ parallel zu $\vec{v}$ ist, d.h. wenn $\overrightarrow{P_0 P} = t\,\vec{v}$ für eine reelle Zahl $t$. Diese Gleichheitskomponente nach Bauteil zu schreiben, gibt die **parametrischen Gleichungen** von $r$:
$$
\begin{cases}
x = x_0 + l\,t \\
y = y_0 + m\,t \\
z = z_0 + n\,t
\end{cases}
\qquad t \in \mathbb{R} .
$$
Die Komponenten $l$, $m$ und $n$ werden auch die **Richtungsnummern** der Geraden genannt. Für jeden Wert des Parameters $t$ ist ein Punkt der Gerade. Für die Gerade bis $P_0(1, -1, 2)$ mit $\vec{v} = (2, 1, -3)$ ergibt der Wert $t = 1$ den Punkt $(3, 0, -1)$ und der Wert $t = -1$ den Punkt $(-1, -2, 5)$. Der Punkt $Q(5, 1, 0)$ *nicht* steht auf der Geraden, weil die erste Gleichung $5 = 1 + 2t$ gibt $t = 2$, während die zweite $1 = -1 + t$ gibt $t = 2$ und die dritte $0 = 2 - 3t$ gibt $t = \dfrac{2}{3}$.
:::

:::teorema{#retta-due-punti titolo="Gerade durch zwei Punkte"}
Genau eine Gerade durchläuft zwei verschiedene Punkte $A$ und $B$ und $\overrightarrow{AB}$ ist ein Richtungsvektor dieser Linie. Seine parametrischen Gleichungen sind
$$
x = x_A + (x_B - x_A)\,t ,
\qquad
y = y_A + (y_B - y_A)\,t ,
\qquad
z = z_A + (z_B - z_A)\,t .
$$
Für $t = 0$ erhalten wir $A$, für $t = 1$ erhalten wir $B$, und für $t = \dfrac{1}{2}$ erhalten wir den Mittelpunkt von $AB$. Für $A(2, 1, 0)$ und $B(4, 0, 3)$ haben wir $\overrightarrow{AB} = (2, -1, 3)$, und die Gerade hat Gleichungen $x = 2 + 2t$, $y = 1 - t$, $z = 3t$.
:::

:::definizione{#retta-cartesiane titolo="Kartesische Geradengleichungen"}
Eine Gerade ist der Schnitt zweier nicht paralleler Ebenen, so dass man sie mit dem System ihrer Gleichungen beschreiben kann:
$$
\begin{cases}
ax + by + cz + d = 0 \\
a'x + b'y + c'z + d' = 0
\end{cases}
$$
Das nennt man **kartesische Gleichungen** Die Kurve ist graduell. Um die kartesischen Gleichungen aus den parametrischen Gleichungen zu erhalten, den Parameter $t$ ausschalten. Wenn die Komponenten von $\vec{v}$ sind alle verschieden von $0$, Lösung jeder Gleichung für $t$ gibt
$$
\frac{x - x_0}{l} = \frac{y - y_0}{m} = \frac{z - z_0}{n} ,
$$
die zwei Ebenengleichungen entspricht. Für die Gerade $x = 1 + 2t$, $y = -1 + t$, $z = 2 - 3t$ ergibt sich $\dfrac{x - 1}{2} = y + 1 = \dfrac{z - 2}{-3}$. Die erste Gleichheit ergibt $x - 1 = 2y + 2$ oder $x - 2y - 3 = 0$, und die zweite ergibt $-3y - 3 = z - 2$ oder $3y + z + 1 = 0$. Die kartesischen Gleichungen der Geraden sind daher
$$
\begin{cases}
x - 2y - 3 = 0 \\
3y + z + 1 = 0
\end{cases}
$$
:::

:::teorema{#direzione-retta-cartesiane titolo="Vector Richtung einer geraden Datum als Schnittpunkt von zwei Ebenen"}
Wenn die Gerade $r$ der Schnittpunkt der Ebenen mit den Normalenvektoren $\vec{n}$ und $\vec{n}'$ ist, dann ist ein Richtungsvektor von $r$
$$
\vec{v} = \vec{n} \times \vec{n}' .
$$
$r$ liegt in beiden Ebenen, also ist seine Richtung senkrecht zu beiden Normalen, und das Kreuzprodukt ist senkrecht zu beiden. Um die parametrischen Gleichungen aus den kartesischen Gleichungen zu erhalten, berechnen Sie $\vec{v}$ und finden einen Punkt auf der Linie, indem Sie einen Wert einer der Koordinaten zuweisen.
:::

:::esempio{titolo="Von kartesischen bis parametrischen Gleichungen"}
Betrachten wir die Zeile
$$
r :
\begin{cases}
x + y - z - 1 = 0 \\
2x - y + z - 2 = 0
\end{cases}
$$
Die Normalenvektoren sind $(1, 1, -1)$ und $(2, -1, 1)$, also
$$
\vec{n} \times \vec{n}' = \big( 1 \cdot 1 - (-1) \cdot (-1),\ \ (-1) \cdot 2 - 1 \cdot 1,\ \ 1 \cdot (-1) - 1 \cdot 2 \big) = (0, -3, -3) ,
$$
und als Vektor-Richtung kann $\vec{v} = (0, 1, 1)$ verwendet werden. Um einen Punkt zu finden, stellt sich $z = 0$. Das System wird $x + y = 1$, $2x - y = 2$, und die Addition der beiden Gleichungen ergibt $3x = 3$, dann $x = 1$ und $y = 0$. Die Gerade geht also durch $(1, 0, 0)$ und hat Parametergleichungen $x = 1$, $y = t$, $z = t$. Die Substitution der Plangleichungen ergibt sich $1 + t - t - 1 = 0$ und $2 - t + t - 2 = 0$ für alle $t$, und das bestätigt das Ergebnis.
:::

## Lagebeziehungen von Geraden und Ebenen

:::definizione{#posizione-due-rette titolo="Lagebeziehung zweier Geraden"}
Zwei Geraden im Raum können

- **Intersecting** wenn sie genau einen Punkt gemeinsam haben.
- **parallel**, wenn sie parallele Richtungsvektoren haben, in diesem Fall sind sie entweder unterschiedlich oder zufällig,
- **Stämme**, wenn sie nicht gemeinsam sind und nicht parallel sind.

Zwei kleine oder parallele Unfälle stehen auf einer Ebene, während zwei kleine Schambeine in keinem Plan stehen. Um die Position zu bestimmen, vergleichen Sie zuerst die Vektoren Richtung. Sind sie nicht parallel, so sind die Parametergleichungen der beiden Geraden mit zwei verschiedenen Parametern $t$ und $s$ zu vergleichen. Wenn das System eine Lösung hat, sind die Rechte Unfälle, sonst sind sie Scham. Zwei Geraden sagen, **perpendikular** wenn sie Unfälle und ihre Vektoren Richtung sind senkrecht.
:::

:::esempio{titolo="Gerade Unfälle und Schamlosigkeiten"}
$r$ ist die Gerade $x = 1 + t$, $y = 2t$, $z = -t$ mit $\vec{v} = (1, 2, -1)$, $s$ die Gerade $x = 3 - s$, $y = 2s$, $z = 1 - 2s$ mit $\vec{w} = (-1, 2, -2)$. Die Richtungsvektoren sind nicht proportional, so dass die Geraden nicht parallel sind. Die Berechnung der entsprechenden Koordinaten gibt das System an
$$
\begin{cases}
1 + t = 3 - s \\
2t = 2s \\
-t = 1 - 2s
\end{cases}
$$
Die zweite Gleichung ergibt $t = s$, und die erste wird $1 + t = 3 - t$, also $t = s = 1$. Die dritte Gleichung gilt, weil $-1 = 1 - 2$. Die beiden Geraden also **intersect** an der für $t = 1$ erhaltenen Stelle, nämlich $(2, 2, -1)$.

Sowohl jetzt als auch jetzt $s'$ die Gerade $x = s$, $y = 1$, $z = s$, mit Richtungsvektor $(1, 0, 1)$, die nicht parallel zu $\vec{v}$ ist. Das System $1 + t = s$, $2t = 1$, $-t = s$ gibt $t = \dfrac{1}{2}$ aus der zweiten Gleichung; dann gibt das erste $s = \dfrac{3}{2}$ und das dritte gibt $s = -\dfrac{1}{2}$. Das System hat keine Lösung, also $r$ und $s'$ sind **Schambeine**.
:::

:::teorema{#posizione-retta-piano titolo="Gegenseitige Stellung einer Geraden und eines Plans"}
$r$ sei eine Gerade mit Richtungsvektor $\vec{v}$ und $\pi$ sei eine Ebene mit Normalvektor $\vec{n}$.

- Wenn $\vec{v} \cdot \vec{n} \neq 0$, die Gerade und Ebene **intersect** in einem einzigen Punkt.
- Wenn $\vec{v} \cdot \vec{n} = 0$, ist die Gerade **parallela** auf der Ebene. In diesem Fall, wenn ein Punkt von $r$ in $\pi$ ist die Gerade im Plan enthalten, sonst hat er keine Punkte mit dem Plan gemeinsam.

In der Praxis werden die Parametergleichungen von $r$ in der Gleichung von $\pi$ ersetzt und eine Gleichung von erster Grad in $t$ erreicht. Wenn die Gleichung eine Lösung hat, gibt sie den Schnittpunkt; wenn dies nicht möglich ist, ist die Gerade parallel zur Ebene und trifft sie nicht; wenn sie eine Identität ist, ist die Gerade in der Ebene enthalten.

Für die Gerade $r : x = 1 + t$, $y = 2 - t$, $z = 3t$ und $x + y + z - 6 = 0$ wird $1 + t + 2 - t + 3t - 6 = 0$, d. h. $3t - 3 = 0$, und $t = 1$ und der Schnittpunkt $(2, 1, 3)$ erreicht. Mit dem Plan $x + y - 4 = 0$ wird $1 + t + 2 - t - 4 = 0$, das heißt $-1 = 0$, erreicht, das ist unmöglich; die Gerade ist also parallel zum Plan und trifft ihn nicht. Mit dem Plan $x + y - 3 = 0$ wird $0 = 0$ erreicht, und die Gerade ist in der Ebene enthalten.
:::

:::teorema{#retta-perpendicolare-piano titolo="Senkrechte Gerade zu einer Ebene"}
Eine Gerade ist **perpendikular** auf einem Boden, wenn und nur, wenn ihr Richtungsvektor parallel zum Normalenvektor des Plans ist. Daher hat die Gerade durch einen Punkt $P_0$ senkrecht zur Ebene $ax + by + cz + d = 0$ Gleichungen
$$
x = x_0 + a\,t ,
\qquad
y = y_0 + b\,t ,
\qquad
z = z_0 + c\,t .
$$
Der Punkt, an dem diese Linie die Ebene trifft, wird die **orthogonale Projektion** von $P_0$ auf die Ebene genannt. So wird beispielsweise die Gerade durch $P_0(1, 0, 2)$ senkrecht zur Ebene $x - y + 2z = 0$ durch $x = 1 + t$, $y = -t$, $z = 2 + 2t$ dargestellt. Die Ebene durch $P_0$ senkrecht zu einer Geraden mit Richtungsvektor $\vec{v}$ ist die Ebene durch $P_0$ mit Normalvektor $\vec{v}$.
:::

## Abstände

:::teorema{#distanza-punto-piano titolo="Abstand eines Punktes von einer Ebene"}
Die Entfernung von Punkt $P_0(x_0, y_0, z_0)$ von der Ebene $\pi : ax + by + cz + d = 0$ ist die Länge des Segments $P_0 H$, wobei $H$ die Orthogonalprojektion von $P_0$ zu $\pi$ ist und gilt
$$
d(P_0, \pi) = \frac{|a x_0 + b y_0 + c z_0 + d|}{\sqrt{a^2 + b^2 + c^2}} .
$$
Die Formel ist ähnlich wie die des Abstandes eines Punktes von einer Geraden in der kartesischen Ebene, und es wird durch Berechnung der Koordinaten von $H$ durch das Verfahren der orthogonalen Projektion, die mit allgemeinen Koordinaten durchgeführt wird, erreicht. Für $P_0(2, 0, 4)$ und $\pi : 2x - y + 2z - 3 = 0$ hat man
$$
d(P_0, \pi) = \frac{|4 - 0 + 8 - 3|}{\sqrt{4 + 1 + 4}} = \frac{9}{3} = 3 .
$$
Der Zähler ist Null, wenn und nur, wenn $P_0$ in der Ebene liegt.

::grafico{assi=0 uguale=1 poligoni="-2.5,-1.5 2.5,-1.5 4.5,0.5 -0.5,0.5" segmenti="1,2.5,1,-0.5" vettori="2.6,-0.9,2.6,0.9,n" punti="1,2.5,pieno,P₀;1,-0.5,pieno,H" etichette="3.7,-1.2,π;0.55,1,d" xmin=-3 xmax=5 ymin=-2 ymax=3.2 titolo="Der Abstand von $P_0$ zur Ebene $\pi$ ist die Länge der Strecke $P_0 H$ in Richtung des Normalenvektors $\vec{n}$"}

:::

:::esempio{titolo="Orthogonale Projektion eines Punktes auf einer Ebene"}
Bestimmen Sie die Projektion von $P_0(2, 0, 4)$ auf die Ebene $\pi : 2x - y + 2z - 3 = 0$. Die Gerade durch $P_0$ senkrecht zu $\pi$ hat Richtungsvektor $\vec{n} = (2, -1, 2)$, so dass seine Gleichungen $x = 2 + 2t$, $y = -t$, $z = 4 + 2t$ sind. Substitution in die Gleichung der Ebene
$$
2\,(2 + 2t) + t + 2\,(4 + 2t) - 3 = 0
\qquad
\Longrightarrow
\qquad
9 + 9t = 0
\qquad
\Longrightarrow
\qquad
t = -1 ,
$$
$H(0, 1, 2)$. Die Entfernung ist $\overline{P_0 H} = \sqrt{4 + 1 + 4} = 3$, wie die Formel gibt. Die symmetrische Höhe von $P_0$ gegenüber der Ebene ist der Punkt, für den $H$ der Mittelwert ist, und wird mit $t = -2$, d.h. $P_0'(-2, 2, 0)$ erreicht.
:::

:::osservazione{#distanza-piani-paralleli titolo="Abstand zwischen zwei parallelen Ebenen"}
Der Abstand zwischen zwei parallelen Ebenen ist der Abstand von jedem Punkt auf der ersten Ebene zur zweiten Ebene. Wenn die beiden Gleichungen die gleichen Koeffizienten für die Variablen haben, $ax + by + cz + d = 0$ und $ax + by + cz + d' = 0$, ist der Abstand
$$
\frac{|d - d'|}{\sqrt{a^2 + b^2 + c^2}} .
$$
Für die Ebenen $2x - y + 2z - 3 = 0$ und $2x - y + 2z + 6 = 0$ beträgt die Entfernung $\dfrac{|-3 - 6|}{3} = 3$. Das gleiche Ergebnis ergibt sich durch die Verwendung des Punkts $(0, -3, 0)$ in der ersten Ebene, dessen Abstand von der zweiten $\dfrac{|0 + 3 + 0 + 6|}{3} = 3$ beträgt.
:::

:::teorema{#distanza-punto-retta titolo="Abstand eines Punktes von einer Geraden"}
Der Abstand von der Geraden $P$ zur Geraden $r$ ist die Länge des Segments $PH$, wobei $H$ der Punkt auf $r$ ist, für den $PH$ senkrecht zu $r$ ist. Finden $H$ durch Schnitt $r$ mit der Ebene durch $P$ senkrecht zu $r$. Wenn $A$ ein Punkt auf $r$ ist und $\vec{v}$ ein Richtungsvektor der Geraden ist, dann
$$
d(P, r) = \frac{\left| \overrightarrow{AP} \times \vec{v} \right|}{|\vec{v}|} ,
$$
Der Zähler ist der Bereich des Parallelogramms mit den Seiten $\overrightarrow{AP}$ und $\vec{v}$, der Nenner ist seine Basis, und der Abstand ist seine Höhe.

::grafico{assi=0 uguale=1 linee="-1,0 6.2,0" vettori="0,0,1.6,0,v" segmenti="3,2,3,0;0,0,3,2" punti="0,0,pieno,A;3,2,pieno,P;3,0,pieno,H" etichette="6.3,0.15,r;3.15,0.9,d" xmin=-1.5 xmax=7 ymin=-0.8 ymax=2.8 titolo="In der Ebene durch den Punkt $P$ und die Gerade $r$ ist der Abstand $d$ die Höhe des Parallelogramms mit Seiten $\overrightarrow{AP}$ und $\vec{v}$ zur Grundseite $\vec{v}$"}

Betrachten wir zum Beispiel die Gerade $r : x = 1 + t$, $y = 2t$, $z = -1 + 2t$ und den Punkt $P(4, 0, 2)$. Die Ebene durch $P$ senkrecht zu $r$ hat einen Normalenvektor $\vec{v} = (1, 2, 2)$, also ist ihre Gleichung $(x - 4) + 2y + 2\,(z - 2) = 0$ oder $x + 2y + 2z - 8 = 0$. Die Substitution der Gleichungen von $r$ ergibt
$$
1 + t + 4t - 2 + 4t - 8 = 0
\qquad
\Longrightarrow
\qquad
9t - 9 = 0
\qquad
\Longrightarrow
\qquad
t = 1 ,
$$
$H(2, 2, 1)$ und $d(P, r) = \overline{PH} = \sqrt{4 + 4 + 1} = 3$. Mit der zweiten Formel, Platz $A(1, 0, -1)$, hat man $\overrightarrow{AP} = (3, 0, 3)$ und $\overrightarrow{AP} \times \vec{v} = (-6, -3, 6)$, die Betrag $9$, geteilt durch $|\vec{v}| = 3$, $3$.
:::

## Kugeloberfläche und Tangentialebene

:::definizione{#superficie-sferica titolo="Kugeloberfläche"}
Die **sphäre** mit Mittelpunkt $C(\alpha, \beta, \gamma)$ und Radius $R > 0$ ist die Anzahl der Punkte im Raum in Abstand $R$ von $C$. Nach der Entfernungsformel liegt ein Punkt $P(x, y, z)$ darauf, wenn und nur wenn
$$
(x - \alpha)^2 + (y - \beta)^2 + (z - \gamma)^2 = R^2 .
$$
Die Erweiterung der Quadrate gibt eine Gleichung der Form
$$
x^2 + y^2 + z^2 + ax + by + cz + d = 0 ,
\qquad
\text{mit } a = -2\alpha , \quad b = -2\beta , \quad c = -2\gamma , \quad d = \alpha^2 + \beta^2 + \gamma^2 - R^2 .
$$
Zum Beispiel hat die Kugel mit Mittelpunkt $C(1, -2, 3)$ und Radius $4$ Gleichung $(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 16$, oder $x^2 + y^2 + z^2 - 2x + 4y - 6z - 2 = 0$, weil $1 + 4 + 9 - 16 = -2$. Die Punkte innerhalb der Kugel sind diejenigen, deren Abstand von $C$ weniger als $R$ ist.
:::

:::teorema{#equazione-sfera titolo="Mitte und Radius der Gleichung"}
Die Gleichung $x^2 + y^2 + z^2 + ax + by + cz + d = 0$ stellt eine Kugel dar, wenn und nur wenn
$$
\frac{a^2}{4} + \frac{b^2}{4} + \frac{c^2}{4} - d > 0 .
$$
In diesem Fall sind die Mitte und der Radius
$$
C\left( -\frac{a}{2}, -\frac{b}{2}, -\frac{c}{2} \right) ,
\qquad
R = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} + \frac{c^2}{4} - d} .
$$
Die Formeln folgen, indem sie die Gleichung mit der in der Definition vergleichen. Für $x^2 + y^2 + z^2 - 4x + 2y + 6z + 5 = 0$ ist es $C(2, -1, -3)$ und $R^2 = 4 + 1 + 9 - 5 = 9$, also $R = 3$.
:::

:::attenzione
Eine Gleichung zweiter Grades in $x$, $y$ und $z$ stellt nicht immer eine Kugeloberfläche dar. Damit sie eine Kugel darstellt, müssen die Koeffizienten $x^2$, $y^2$ und $z^2$ gleich sein, es dürfen keine Terme wie $xy$ vorhanden sein und die Bedingung im Radius muss auch bestehen. $x^2 + y^2 + z^2 + 2x + 5 = 0$ stellt zum Beispiel keine Punkte dar, weil sie als $(x + 1)^2 + y^2 + z^2 = -4$ geschrieben werden kann und die linke Seite niemals negativ ist.
:::

:::teorema{#posizione-piano-sfera titolo="Lage einer Ebene gegenüber einer Kugelfläche"}
$C$ sei das Zentrum und $R$ der Radius einer Kugel, und $\delta$ sei der Abstand von $C$ zu einer Ebene $\pi$.

- Wenn $\delta > R$, die Ebene ist **exterior** auf die Kugel und hat keine Punkte gemeinsam mit ihr.
- Wenn $\delta = R$, die Ebene ist **Tangent** zur Kugel und hat genau einen Punkt mit ihr gemeinsam.
- Wenn $\delta < R$, die Ebene ist eine **secant Ebene** und schneidet die Kugel in einem Kreis zentriert auf der Projektion $H$ von $C$ auf die Ebene, mit Radius $r = \sqrt{R^2 - \delta^2}$.

Der Radius $r$ folgt aus dem Pythagoreensatz im rechtwinkligen Dreieck mit den Eckpunkten $C$, $H$ und einem Punkt $Q$ auf dem Kreis, weil $\overline{CQ} = R$ und $\overline{CH} = \delta$. Für die Kugel mit Mitte $C(1, 2, -1)$ und Radius $5$ und die Ebene $z = 3$ haben wir $\delta = 3 - (-1) = 4 < 5$. Die Ebene ist daher eine sekante Ebene und schneidet die Kugel im Kreis mit Mitte $H(1, 2, 3)$ und Radius $r = \sqrt{25 - 16} = 3$.

::grafico{f="3+0*x" curve="1+5*cos(t),-1+5*sin(t),0,6.29" segmenti="1,-1,1,3;1,-1,4,3" punti="1,-1,pieno,C;1,3,pieno,H;4,3,pieno,Q" nomi="x,z" xmin=-6 xmax=8 ymin=-8 ymax=6 uguale=1 legenda="z = 3;(x - 1)^2 + (z + 1)^2 = 25" titolo="Schnitt mit der Ebene $y = 2$ durch die Kugelfläche mit Mittelpunkt $C(1, 2, -1)$ und Radius $5$ und die Ebene $z = 3$. Im Dreieck $CHQ$ gilt $\overline{CH} = 4$ und $\overline{CQ} = 5$, also $\overline{HQ} = 3$"}

:::

:::teorema{#piano-tangente-sfera titolo="Ebene, die einer Kugeloberfläche tangential ist"}
Die Tangentialebene zu einer Kugel mit Mitte $C$ an einem Punkt $T$ auf der Kugel ist die Ebene durch $T$ senkrecht zum Radius $CT$, d.h. die Ebene durch $T$ mit normalem Vektor $\overrightarrow{CT}$. Tatsächlich beträgt der Abstand von $C$ zu dieser Ebene $\overline{CT} = R$.

Für die Kugel $(x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 9$ liegt der Punkt $T(3, -1, 5)$ auf der Kugel, weil $4 + 1 + 4 = 9$. Wir haben $\overrightarrow{CT} = (2, 1, 2)$, also ist die Tangente bei $T$
$$
2\,(x - 3) + (y + 1) + 2\,(z - 5) = 0 ,
\qquad
\text{also}
\qquad
2x + y + 2z - 15 = 0 .
$$
Die Entfernung bietet eine Überprüfung, weil $d(C, \pi) = \dfrac{|2 - 2 + 6 - 15|}{3} = 3 = R$.

::grafico{assi=0 uguale=1 f="4.243-x" curve="3*cos(t),3*sin(t),0,6.29" vettori="0,0,2.121,2.121" punti="0,0,pieno,C;2.121,2.121,pieno,T" etichette="4.1,0.55,π;0.75,1.3,R" xmin=-3.6 xmax=5 ymin=-3.6 ymax=4 legenda="0" titolo="Schnitt mit einer Ebene durch den Mittelpunkt $C$ und den Berührpunkt $T$. Die Tangentialebene erscheint als Gerade, die auf dem Radius $CT$ im Punkt $T$ senkrecht steht"}

:::
