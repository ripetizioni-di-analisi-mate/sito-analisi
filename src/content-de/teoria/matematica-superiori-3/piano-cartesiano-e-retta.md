---
titolo: "Kartesisches Koordinatensystem und Geraden"
sommario: "Von Punktkoordinaten zu Geradengleichungen, Schnittpunkten und Lotabständen."
---

## Lage und Abstand zweier Punkte

:::definizione{#coordinate titolo="Abszisse, Ordnung und Reisen"}
Die Lage des Punkts $P(x,y)$ ist durch die **Abszisse** $x$ auf der waagerechten Achse und die **Ordinate** $y$ auf der senkrechten Achse bestimmt. Um von $A(x_1,y_1)$ nach $B(x_2,y_2)$ zu gelangen, verschiebt man sich um $\Delta x=x_2-x_1$ und $\Delta y=y_2-y_1$. Gilt $\Delta x<0$, geht es nach links. Gilt $\Delta y<0$, geht es nach unten. Verschiebungen können negativ sein, Streckenlängen sind dagegen immer nichtnegativ.
:::

::::teorema{#distanza titolo="Abstand zwischen zwei Punkten"}
In einer kartesischen Ebene mit senkrechten Achsen und der gleichen Skala auf beiden Achsen ist der Abstand zwischen $A(x_1,y_1)$ und $B(x_2,y_2)$
$$
AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.
$$

:::dimostrazione
$C(x_2,y_1)$ einführen, so dass $AC$ horizontal und $CB$ vertikal ist. Wenn beide Verschiebungen ungleich Null sind, sind die Längen der Katheten $|\Delta x|$ und $|\Delta y|$. Durch das Pythagorean Theorem, $AB^2=|\Delta x|^2+|\Delta y|^2$, die die Formel gibt. Wenn eine Verschiebung Null ist, gibt der gleiche Ausdruck den Betrag des anderen an. Wenn beide Null sind, stimmen die beiden Punkte überein und der Abstand ist Null.
:::
::::

:::esempio{titolo="Ein negativer Unterschied in einer Entfernung"}
$A(-2,3)$ und $B(1,-1)$ sind $1-(-2)=3$ und $-1-3=-4$. Die erste Etappe ist $3$ Einheiten lang und die zweite ist $4$ Einheiten lang. Man erhält $AB=\sqrt{3^2+(-4)^2}=5$.

::grafico{segmenti="-2,3,1,3;1,3,1,-1" linee="-2,3 1,-1" punti="-2,3,pieno,A;1,-1,pieno,B;1,3,pieno,C" etichette="-0.8,3.4,3;1.2,0.9,4" xmin=-4 xmax=4 ymin=-3 ymax=5 uguale=1 titolo="Die Verschiebungen betragen $3$ und $-4$, die Kathetenlängen $3$ und $4$."}

:::

:::esempio{titolo="Entfernung vom Mittelpunkt als Bedingung für Koordinaten"}
Bestimmen Sie die Punkte $P(x,1)$ in Entfernung $5$ von $A(2,4)$. Die zweite Koordinaten von $P$ sind fixiert, so dass die vertikale Verschiebung von $A$ bis $P$ $1-4=-3$ ist. Das Pythagoreische Theorem gibt
$$
AP^2=(x-2)^2+9.
$$
Da $AP$ eine Länge ist, entspricht die Bedingung $AP=5$ $AP^2=25$. Das ergibt $(x-2)^2=16$. Der Unterschied $x-2$ kann $4$ oder $-4$ gleich sein, was $x=6$ oder $x=-2$ ergibt. Beide Lösungen liegen auf derselben horizontalen Geraden, vier Einheiten rechts und links der horizontalen Koordinaten von $A$.

Wenn die erforderliche Entfernung $3$ beträgt, wäre der einzige Punkt $(2,1)$, direkt unter $A$. Ein Abstand von weniger als $3$ wäre unmöglich, weil dem Quadrat der vertikalen Verschiebung immer ein nicht-negatives Quadrat hinzugefügt wird. Geometrisch trifft die Gerade an zwei Punkten auf den Radiuskreis $5$, während sie den Radiuskreis $3$ an nur einem Punkt berührt.

::grafico{f="1" curve="2+5*cos(t),4+5*sin(t),0,6.28318530718" legenda="y=1;(x-2)^2+(y-4)^2=25" xmin=-4 xmax=8 ymin=-2 ymax=10 uguale=1 punti="2,4,pieno,A;-2,1,pieno,P_1;6,1,pieno,P_2" segmenti="2,4,-2,1;2,4,6,1" titolo="Beide Schnittpunkte haben den Abstand $5$ von $A$."}

:::

## Mittelpunkte und Punktspiegelung

::::teorema{#medio titolo="Halbe Verschiebung"}
Der **Mittepunkt** $M$ von $AB$ hat Koordinaten
$$
M\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right).
$$

:::dimostrazione
Die Verschiebung von $A$ auf $B$ entlang der Strecke deckt den gleichen Anteil der horizontalen und vertikalen Verschiebungen ab. Bei $M$ wurde die Hälfte der Versetzungen abgedeckt, so dass
$$
\begin{aligned}
x_M&=x_1+\frac{x_2-x_1}{2}=\frac{x_1+x_2}{2},\\[4pt]
y_M&=y_1+\frac{y_2-y_1}{2}=\frac{y_1+y_2}{2}.
\end{aligned}
$$
Die Verschiebungen von $A$ bis $M$ und von $M$ bis $B$ sind dann in beiden Koordinaten gleich.
:::
::::

:::esempio{titolo="Das Extrem aus der Mitte der Strecke wieder aufbauen"}
Für $A(-2,1)$ und $B(4,5)$, die Durchschnitte geben $M(1,3)$. Wenn man $A(-2,1)$ und $M(1,3)$ kennt, fügt der Wechsel von $A$ auf $M$ $3$ der Abszisse und $2$ der Ordinate hinzu. Wiederholt man die Verschiebung, ergibt man $B(4,5)$. Algebrisch lösen sich $x_B=2x_M-x_A$ und $y_B=2y_M-y_A$. Die Punkte $A$ und $B$ sind die symmetrische des anderen im Vergleich zur Mitte $M$.
:::

:::esempio{titolo="Durchschnittlicher Punkt einer Strecke und Mitte eines Rechtecks"}
Ein Rechteck mit parallelen Seiten zu den Achsen hat gegensätzliche Eckpunkte $A(-2,-1)$ und $C(4,3)$. Die anderen Eckpunkte sind $B(4,-1)$ und $D(-2,3)$, da jede horizontale Seite die vertikalen Koordinaten erhält und jede vertikale Seite die horizontalen Koordinaten erhält. Die Diagonale $AC$ hat einen Mittelpunkt
$$
M\left(\frac{-2+4}{2},\frac{-1+3}{2}\right)=(1,1).
$$
Der Mittelpunkt von $BD$ hat die gleichen Koordinaten, weil die Durchschnittswerte die gleichen Addends in einer anderen Reihenfolge verwenden. $M$ liegt also auf beiden Diagonalen und ist ihr Schnittpunkt.

Der Mittelpunkt bestimmt, welche Verticespaare gegenüberliegen. So wiederholt das Spiegeln von $A$ bis $M$ die Verschiebung $(3,2)$ von $A$ bis $M$ und führt zu $C$. Die Reflektierung nur der horizontalen Koordinaten über $x=1$ würde stattdessen zu $B$ führen, wodurch die vertikalen Koordinaten unverändert blieben. Dies zeigt den Unterschied zwischen Punktsymmetrie und Spiegelung an eine Gerade.

::grafico{linee="-2,-1 4,-1 4,3 -2,3 -2,-1" segmenti="-2,-1,4,3;4,-1,-2,3" punti="-2,-1,pieno,A;4,-1,pieno,B;4,3,pieno,C;-2,3,pieno,D;1,1,pieno,M" xmin=-4 xmax=6 ymin=-3 ymax=5 uguale=1 titolo="Die Diagonalen haben denselben Mittelpunkt $M$."}

:::

## Geradengleichungen

:::definizione{#equazione titolo="Implizite Form, Steigung und Achsenabschnitt"}
Die Gleichung **implizit** einer Gerade ist $ax+by+c=0$, wobei mindestens einer zwischen $a$ und $b$ nicht von Null liegt. Ein Punkt gehört zur Gerade, wenn seine Koordinaten die Gleichung erfüllen. Wenn $b\neq0$, Lösung für $y$ gibt die **Slope-Intercept-Form**
$$
y=mx+q,\qquad m=-\frac{a}{b},\qquad q=-\frac{c}{b}.
$$
Der Koeffizient $m$ ist der *slope*. Bei einer horizontalen Verschiebung von $1$ ändert sich die vertikalen Koordinatenverstellung um $m$. Die Zahl $q$ ist die vertikalen Koordinaten des Punktes, dessen horizontale Koordinaten $0$ sind. Wenn $b=0$, dann $a\neq 0$ und die Gerade ist vertikal mit Gleichung $x=-\dfrac{c}{a}$.
:::

:::esempio{titolo="Den Steigung aus der Gleichung lesen"}
Für die Gerade $2x+4y-8=0$ ergibt sich
$$
4y=-2x+8\qquad\Longrightarrow\qquad y=-\frac{1}{2}x+2.
$$
Die Gerade verläuft durch $(0,2)$, und jede Erhöhung von $2$ in der horizontalen Koordinaten verringert die vertikalen Koordinaten um $1$. Ein weiterer Punkt ist $(2,1)$. Das $x$-Intercept ist $(4,0)$, weil die Einstellung $y=0$ $2x-8=0$ ergibt.

::grafico{f="-0.5*x+2" legenda="y=-\frac{1}{2}x+2" segmenti="0,2,2,2;2,2,2,1" punti="0,2;2,1;4,0" xmin=-2 xmax=6 ymin=-3 ymax=5 uguale=1 titolo="Bei einer waagerechten Verschiebung um $2$ fällt die Gerade um $1$."}

:::

:::osservazione{titolo="Gleichungen"}
Die Multiplikation der gesamten Gleichung durch eine nicht Nullzahl bewahrt die Lösungsmenge. $2x+4y-8=0$ und $x+2y-4=0$ beschreiben zum Beispiel dieselbe Zeile. Die Gleichung $4x-8=0$ beschreibt die vertikale Gerade $x=2$. Jeder Wert von $y$ erfüllt die Gleichung, wenn $x=2$, so dass diese Linie hat unendlich viele vertikale Koordinaten für die gleiche horizontale Koordinaten.
:::

:::esempio{titolo="Intercepts und implizite Form"}
Die Gerade $3x+2y=6$ trifft die horizontale Achse an einem Punkt mit $y=0$. Die Substitution ergibt $x=2$, also ist ihr horizontaler Abschnitt $(2,0)$. Für die vertikale Achse, Menge $x=0$ und erhalten $(0,3)$. Die Form des Hang-Intercepts
$$
y=-\frac32x+3
$$
bestätigt, dass der y-Achsenabschnitt $3$ beträgt. Die Steigung ist negativ, weil die Bewegung von $(0,3)$ auf $(2,0)$ bedeutet, dass zwei Einheiten nach rechts und drei Einheiten nach unten gehen. In die entgegengesetzte Richtung gehen wir drei Einheiten hoch und zwei nach links, so dass der Quotient $\dfrac3{-2}$ gleich bleibt.

Für vertikale und horizontale Geraden lesen Sie die Abschnitte direkt aus der Gleichung. Die Vertikale $x=2$ trifft die Achse $x$ in $(2,0)$ und bleibt parallel zur Achse $y$. Die horizontale Gerade $y=3$ trifft auf die $y$-Achse bei $(0,3)$ und bleibt parallel zur $x$-Achse. Wenn die Gerade selbst eine Achse ist, ist ihr Schnittpunkt mit dieser Achse die gesamte Linie.

::grafico{f="-1.5*x+3;3" curve="2,t,-2,5" legenda="3x+2y=6;y=3;x=2" punti="0,3,pieno,B;2,0,pieno,A" xmin=-2 xmax=5 ymin=-2 ymax=5 uguale=1 titolo="Die schräg verlaufende Gerade schneidet beide Achsen."}

:::

## Gerade durch zwei Punkte

::::teorema{#due-punti titolo="Von der Bewegung zum Steigung"}
Für die einzelnen Punkte $A(x_1,y_1)$ und $B(x_2,y_2)$ mit $x_1\neq x_2$ wird die Verbindung der Geraden durch
$$
m=\frac{y_2-y_1}{x_2-x_1},\qquad y-y_1=m(x-x_1).
$$
Wenn $x_1=x_2$, die Gerade ist $x=x_1$.

:::dimostrazione
Wenn die Gerade in hang-intercept Form ist, erfüllen die Punkte $y_1=mx_1+q$ und $y_2=mx_2+q$. Subtrahieren der Gleichungen beseitigt $q$ und gibt $y_2-y_1=m(x_2-x_1)$. Der Unterschied $x_2-x_1$ ist ungleich Null, also ist die Teilung erlaubt. Um die zweite Formel zu erhalten, wird $y=mx+q$ geschrieben und die Gleichheit $y_1=mx_1+q$ entzogen. Sind die horizontalen Koordinaten gleich und die vertikalen Koordinaten unterschiedlich, so muss dieselbe horizontale Koordinaten zwei verschiedene vertikale Koordinaten haben, so dass die Gerade vertikal ist.
:::
::::

:::esempio{titolo="Eine Steigung, die sich vereinfacht"}
für $A(-1,4)$ und $B(2,-2)$,
$$
\begin{aligned}
m&=\frac{-2-4}{2-(-1)}=\frac{-6}{3}=-2,\\[4pt]
y-4&=-2(x+1),\\[4pt]
y&=-2x+2.
\end{aligned}
$$
Bei $x=-1$ ist die Ausgabe $4$ und bei $x=2$ ist es $-2$, die das Ergebnis überprüft. Die Reihenfolge der beiden Punkte kann im Verhältnis umgekehrt werden, sofern sie in beiden Unterschieden umgekehrt wird. Sowohl der Zähler als auch der Nenner ändern dann das Zeichen, so dass das Verhältnis gleich bleibt.
:::

:::esempio{titolo="Drei Punkte auf der gleichen Gerade"}
Die ersten beiden Punkte $A(-2,1)$ und $B(2,3)$ haben unterschiedliche horizontale Koordinaten, so dass sie die Steigungslinie $\dfrac{3-1}{2-(-2)}=\dfrac12$ bestimmen. Die Punkt-Abschlag-Form bis $A$ ist
$$
y-1=\frac12(x+2).
$$
Um zu entscheiden, ob $C(6,5)$ mit $A$ und $B$ kollinear ist, setzen Sie $x=6$. Das ergibt $y-1=4$ und damit $y=5$, was mit der vertikalen Koordinaten von $C$ übereinstimmt. Der Punkt $(6,4)$ hingegen hat die gleiche horizontale Koordinaten wie $C$, liegt aber eine Einheit unterhalb der Geraden.

Die gleiche Prüfung kann mit Verschiebungen ausgedrückt werden. Von $A$ auf $B$ beträgt die Änderung $(4,2)$, und von $B$ auf $C$ ist sie wieder $(4,2)$. Die drei Punkte sind kollinear, $B$ der Mittelpunkt von $AC$. Wenn die ersten beiden Punkte eine horizontale Koordinaten teilen, wäre die Bedingung dafür, dass der dritte auch die gleiche horizontale Koordinaten hat. Die Gerade ist in diesem Fall vertikal, und das Verdrängungsverhältnis ist nicht definiert.

::grafico{f="0.5*x+2" legenda="y=\dfrac12x+2" xmin=-4 xmax=8 ymin=-1 ymax=7 punti="-2,1,pieno,A;2,3,pieno,B;6,5,pieno,C;6,4,vuoto" titolo="Der Punkt $C(6,5)$ liegt auf der Geraden und $(6,4)$ darunter."}

:::

## Parallelität und Identität von Geraden

:::teorema{#parallele titolo="Gerade in derselben Richtung"}
Zwei nichtvertikale Geraden haben dieselbe Richtung, wenn die Winkelkennzahlen übereinstimmen. Mit verschiedenen Achsenabschnitt sind **parallel getrennt**, während mit demselben Achsenabschnitt identisch sind. Wenn man nämlich die in den beiden Geraden mit dem gleichen Wert von $x$ bestellten Bestellungen abzieht, ist der Unterschied die Konstante $q_2-q_1$. Zwei unterschiedliche vertikale Geraden sind parallel, weil ihre Axt fest und verschieden ist.
:::

:::esempio{titolo="Parallele in impliziter Form"}
Um die Gerade parallel zu $2x-y+3=0$ bis $P(2,-1)$ zu konstruieren, halten Sie das Teil $2x-y$, das die Richtung bestimmt. Suche eine Zeile des Formblatts $2x-y+c=0$. Es erfordert, dass $P$ enthält, ergibt $2\cdot2-(-1)+c=0$, also $c=-5$ und die Gerade ist $2x-y-5=0$. Beide Geraden haben Steigung $2$. Ihre Achsenabschnittpunkte sind $3$ bzw. $-5$, also sind sie deutlich.
:::

:::osservazione{titolo="Die Richtung ohne Isolierung überprüfen y"}
Für die Geraden $a_1x+b_1y+c_1=0$ und $a_2x+b_2y+c_2=0$ entspricht die gleiche Richtung $a_1b_2-a_2b_1=0$. Wenn beide Koeffizienten von $y$ ungleich Null sind, folgt die Gleichheit durch Vergleich von $-\dfrac{a_1}{b_1}$ und $-\dfrac{a_2}{b_2}$. Ist eine Gerade vertikal, so muss die andere ebenfalls vertikal sein. Um zu sehen, ob sie zusammenfallen, nehmen Sie einen Punkt auf einer Geraden und überprüfen, ob es auf der anderen liegt.
:::

:::esempio{titolo="Vertikale Trennung und Abstand zwischen zwei Geraden"}
Die Geraden $r:y=2x+1$ und $s:y=2x+6$ haben die gleiche Steigung und verschiedene Abschnitte. Bei einer festen horizontalen Koordinaten ist die Ausgangsdifferenz immer $(2x+6)-(2x+1)=5$. So sind $(0,1)$ und $(0,6)$ etwa fünf Einheiten auseinander entlang der vertikalen Achse. Die Strecke, das sie verbindet, misst daher die Trennung an derselben horizontalen Koordinaten.

Der Abstand zwischen den Geraden ist jedoch die Länge einer Strecke senkrecht zu beiden. Um es zu finden, nehmen $(0,1)$ auf $r$ und verwenden $2x-y+6=0$ als die Gleichung von $s$. Man erhält
$$
d=\frac{|2\cdot0-1+6|}{\sqrt{2^2+(-1)^2}}
=\frac5{\sqrt5}=\sqrt5 .
$$
Das ist weniger als $5$, da das vertikale Strecke die beiden schrägen Geraden im rechten Winkel nicht erfüllt. Vertikale Trennung und senkrechter Abstand stimmen überein, wenn die Geraden horizontal sind.

::grafico{f="2*x+1;2*x+6" xmin=-4 xmax=3 ymin=-3 ymax=8 uguale=1 punti="0,1,pieno,P;0,6,pieno,Q;-2,2,pieno,H" segmenti="0,1,0,6;0,1,-2,2" titolo="Die Strecke $PQ$ verläuft senkrecht zur waagerechten Achse, $PH$ steht senkrecht auf den Geraden."}

:::

## Senkrechte Gerade

::::teorema{#perpendicolari titolo="Richtungen, die einen rechten Winkel bilden"}
Zwei nichtvertikale Geraden sind **senkrecht** wenn und nur wenn $m_1m_2=-1$. Eine vertikale Gerade ist senkrecht zu einer Horizontalen. In Standardform ist ein Kriterium, das diese Fälle einschließt,
$$
a_1a_2+b_1b_2=0.
$$

:::dimostrazione
Für eine Steigungslinie $m$ hat eine Verschiebung entlang sie Komponenten $(1,m)$. Eine Drehung eines rechten Winkels verwandelt ihn in $(-m,1)$. Wenn $m\neq0$, diese neue Richtung hat Steigung $\dfrac{1}{-m}=-\dfrac{1}{m}$. Wenn $m=0$, die horizontale Komponente der neuen Verschiebung ist Null, so ist seine Richtung vertikal. Bei einer Geraden in Standardform erhält die Verdrängung $(b,-a)$ den Wert $ax+by$, da $ab+b(-a)=0$. Das Skalarprodukt der Verschiebungen der beiden Geraden ist $b_1b_2+(-a_1)(-a_2)=a_1a_2+b_1b_2$. Es entspricht Null genau dann, wenn die Richtungen im rechten Winkel aufeinander treffen.
:::
::::

:::esempio{titolo="Die Gerade zu einer schrägen Geraden"}
Die Gerade $y=2x+1$ ist $2$, dann ist die Senkrechte $-\dfrac{1}{2}$. Die senkrechte bis $P(2,3)$ erfüllt $y-3=-\dfrac{1}{2}(x-2)$. Erweiterung ergibt $y=-\dfrac{1}{2}x+4$. Die Steigungen vermehren sich auf $-1$, die Potenz bei $x=2$ beträgt $3$, so dass beide geforderten Bedingungen erfüllt sind.
:::

:::esempio{#asse-segmento titolo="Achse eines schrägen Segments"}
Die **Mittelsenkrechte einer Strecke** ist die gerade Gerade senkrecht zum Strecke und durch den Mittelpunkt hindurch. $A(-1,1)$ und $B(3,3)$. Der Mittelpunkt ist $M(1,2)$, und die Strecke hat Steigung $\dfrac{3-1}{3-(-1)}=\dfrac12$. Der rechtwinklige Winkelhalbierende hat Neigung $-2$, also ist seine Gleichung
$$
y-2=-2(x-1)\qquad\Longleftrightarrow\qquad y=-2x+4.
$$
Der Punkt $P(2,0)$ gehört zum rechtwinkligen Teilsektor. Die Entfernungsformel ergibt $PA=\sqrt{3^2+(-1)^2}=\sqrt{10}$ und $PB=\sqrt{(-1)^2+(-3)^2}=\sqrt{10}$. Der Mittelpunkt $M$ ist ebenfalls gleich weit von $A$ und $B$ entfernt. Für jeden Punkt auf dem senkrechten Winkelhalbierende außer $M$ folgt die Gleichheit aus den beiden rechtwinkligen Dreiecken, die wie $PMA$ und $PMB$ konstruiert sind, mit gleichen Längen $MA$ und $MB$ und geteilter Bein $PM$.
:::

:::esempio{titolo="Die Höhe eines Dreiecks auf einer Seite"}
$A(0,0)$, $B(4,2)$ und $C(2,4)$ seien die Eckpunkte eines Dreiecks. Die Seite $AB$ liegt auf der Geraden $y=\dfrac12x$. Die Höhe bis $AB$ beginnt bei $C$ und hat Steigung $-2$, also ist ihre Gleichung $y-4=-2(x-2)$, oder $y=-2x+8$. Sein Fuß $H$ liegt auf beiden Geraden, geben
$$
\begin{aligned}
\frac12x&=-2x+8,\\[4pt]
\frac52x&=8,\\[4pt]
x_H&=\frac{16}{5},\qquad y_H=\frac85.
\end{aligned}
$$
Die horizontale Koordinaten des Fußes liegen zwischen $A$ und $B$, so dass hier der Fuß auf der eigentlichen Seite liegt. Die Basis misst $AB=2\sqrt5$. Der Abstand von $C$ bis $x-2y=0$ beträgt $\dfrac{|2-8|}{\sqrt5}=\dfrac6{\sqrt5}$. Daher ist die Fläche $\dfrac12\cdot2\sqrt5\cdot\dfrac6{\sqrt5}=6$. Die gleiche Fläche Formel verwendet Abstand zur Geraden, die die Seite enthält, auch wenn der Fuß auf seine Verlängerung fällt.

::grafico{f="0.5*x" legenda="y=\dfrac12x" linee="0,0 4,2 2,4 0,0" segmenti="2,4,3.2,1.6" punti="0,0,pieno,A;4,2,pieno,B;2,4,pieno,C;3.2,1.6,pieno,H" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 titolo="Die Höhe von $C$ trifft die Seite $AB$ im Fußpunkt $H$."}

:::

## Schnittpunkte als Lösungen eines Gleichungssystems

:::teorema{#intersezioni titolo="Gemeinsame Punkte in zwei Geraden"}
Ein Punkt ist in zwei Geraden üblich, wenn seine Koordinaten beide Gleichungen erfüllen. Das System hat eine Lösung, wenn die Geraden unterschiedliche Richtungen haben. Es hat keine Lösung, wenn sie voneinander getrennt und parallel sind. Es hat unendlich viele Lösungen, wenn sie zusammenfallen, weil jeder Punkt, der zu einer Geraden gehört, auch zur anderen gehört.
:::

:::esempio{titolo="Zwischenschnitt zweier expliziter Geraden"}
Für $y=2x+1$ und $y=-x+4$ stimmen die Ausdrücke für die vertikalen Koordinaten am Schnittpunkt überein. Man berechnet
$$
\begin{aligned}
2x+1&=-x+4\\[4pt]
3x&=3\\[4pt]
x&=1,\qquad y=2\cdot1+1=3 .
\end{aligned}
$$
Der Punkt ist $P(1,3)$. Es erfüllt auch die andere Gleichung, weil $-1+4=3$.

::grafico{f="2*x+1;-x+4" xmin=-2 xmax=4 ymin=-3 ymax=8 punti="1,3,pieno,P" titolo="Bei $x=1$ haben beide Geraden dieselbe Ordinate $3$."}

:::

:::esempio{titolo="Ein unmögliches System erkennen"}
Für $2x-y=1$ und $4x-2y=3$ ist die linke Seite der ersten Gleichung die linke Seite der zweiten. Deshalb würde ein Punkt, der den ersten erfüllt, $4x-2y=2$ geben und nicht $3$ geben. Die Geraden sind deutlich und parallel. Wenn die rechte Seite der zweiten Gleichung $2$ wäre, wären die Gleichungen äquivalent und die Geraden würden zusammenfallen.
:::

:::esempio{titolo="Eine Kreuzung zum Vergleich von zwei Tarifen"}
Zwei Tarife verursachen Kosten in Euro $C_1(n)=3n+2$ und $C_2(n)=2n+6$ für eine nicht negative Ganzzahl von $n$ Besuchen. Vergleichen Sie zunächst die Zeilen, die die beiden Graphen erweitern, indem Sie $3n+2=2n+6$ einstellen. Das ergibt $n=4$ und einen gemeinsamen Preis von $14$ Euro. Da $4$ erlaubt ist, stimmen die Kosten an der Kreuzung zu.

Bei der Bestimmung des niedrigeren Tarifs ist die Differenz $C_1(n)-C_2(n)=n-4$ zu berücksichtigen. Für $0\leq n<4$ kostet der erste weniger, für $n>4$ hingegen weniger. Auf dem Graphen beginnt die erste Gerade niedriger, weil ihre feste Ladung $2$ ist, verglichen mit $6$ für die zweite. Der größere Hang nimmt ihn über die andere Linie nach dem Schnittpunkt. Hätte die Gleichung ein Ergebnis ohne Integer gegeben, würden sich die Geraden noch kreuzen, aber keine reelle Anzahl von Besuchen würde dieselbe Ladung geben.

::grafico{f="3*x+2;2*x+6" legenda="C_1(n)=3n+2;C_2(n)=2n+6" nomi="n,C" xmin=-1 xmax=8 ymin=-2 ymax=28 punti="0,2;0,6;4,14,pieno,P" segmenti="4,0,4,14;0,14,4,14" titolo="Bei vier Eintritten kosten beide Tarife gleich viel."}

:::

## Abstand eines Punktes von einer Geraden

::::teorema{#punto-retta titolo="Das senkrechte Segment"}
Der Abstand von $P(x_0,y_0)$ zur Geraden $ax+by+c=0$, mit $(a,b)\neq(0,0)$, ist die Länge der Strecke von $P$ bis zum **Fuß des Senkrechten** $H$. Es gilt
$$
d=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$

:::dimostrazione
Die Verschiebung $(a,b)$ ist senkrecht zur Geraden, da ihr Skalarprodukt mit einer Richtung $(b,-a)$ Null ist. $H=(x_0-ta,y_0-tb)$ für einige Nummer $t$. $H$ liegt auf der Linie,
$$
\begin{aligned}
a(x_0-ta)+b(y_0-tb)+c&=0\\[4pt]
t&=\frac{ax_0+by_0+c}{a^2+b^2}.
\end{aligned}
$$
Die Länge $PH$ beträgt $|t|\sqrt{a^2+b^2}$, was die Formel ergibt. Wenn $P$ auf der Geraden liegt, dann $H=P$ und der Abstand ist Null. Andernfalls ist für jeden Punkt $Q$ auf der Geraden andere als $H$, $PHQ$ ein rechtwinkliges Dreieck und $PQ^2=PH^2+HQ^2$, also $PQ>PH$.
:::
::::

:::esempio{titolo="Abstand vom Ursprung und Fuß der senkrechten Seite"}
$P(0,0)$ und die Gerade $3x+4y-10=0$. Der Formelnzähler beträgt $|-10|=10$, der Nenner ist $\sqrt{9+16}=5$. Die Entfernung ist $2$. Um zu finden $H$ Verwendung $t=-\dfrac{10}{25}=-\dfrac{2}{5}$. Man erhält $H\left(\dfrac{6}{5},\dfrac{8}{5}\right)$. Der Punkt gehört zur Gerade, weil $3\cdot\dfrac{6}{5}+4\cdot\dfrac{8}{5}=10$. Die Strecke $PH$ hat die Richtung $(3,4)$, senkrecht zur Richtung $(4,-3)$ der Gerade.

::grafico{f="(10-3*x)/4" legenda="3x+4y-10=0" segmenti="0,0,1.2,1.6" punti="0,0,pieno,P;1.2,1.6,pieno,H" xmin=-2 xmax=5 ymin=-2 ymax=5 uguale=1 titolo="Die kürzeste Strecke zwischen $P$ und der Geraden hat die Länge $2$."}

:::

:::osservazione{titolo="Die Entfernung hängt von der Geraden und dem Punkt ab"}
Wenn $a$, $b$ und $c$ mit $\lambda\neq0$ multipliziert werden, werden der Zähler und Nenner der Formel mit $|\lambda|$ multipliziert. Die Entfernung bleibt also gleich. Dies ermöglicht die Verwendung einer gleichwertigen Gleichung und hilft zu erkennen, ob eine Gerade mit einem Kreis tangent, indem sie ihre Entfernung vom Mittelpunkt mit dem Radius vergleicht.
:::

:::esempio{#distanza-parallele titolo="Abstand zwischen zwei parallelen Geraden"}
Für die Geraden $3x+4y=8$ und $3x+4y=18$ kann die Punkt-zu-Geraden-Abstandsformel auf die zweite Gerade mit jedem Punkt $P(x_0,y_0)$ auf der ersten angewendet werden. Da $3x_0+4y_0=8$ kann der Zähler berechnet werden, ohne beide Koordinaten zu finden.
$$
d=\frac{|3x_0+4y_0-18|}{\sqrt{3^2+4^2}}
=\frac{|8-18|}{5}=2.
$$
Die Entfernung ist für jeden Punkt auf der ersten Geraden gleich, weil $3x_0+4y_0$ auf dieser Linie konstant ist. Wenn die Koeffizienten $x$ und $y$ in den beiden Gleichungen proportional sind, schreiben Sie zuerst die Gleichungen mit demselben Koeffizientenpaar um.
:::

:::esempio{titolo="Die Punkte in der gleichen Entfernung von den Achsen"}
Der Abstand von $P(x,y)$ zur vertikalen Achse $x=0$ beträgt $|x|$, und der Abstand zur horizontalen Achse $y=0$ $|y|$. Um die gleichen Punkte zu beschreiben, lösen Sie $|x|=|y|$. Beide Seiten sind nicht negativ, also gibt das Quadrieren eine äquivalente Gleichung.
$$
\begin{aligned}
x^2&=y^2,\\[4pt]
(x-y)(x+y)&=0.
\end{aligned}
$$
Mindestens ein Faktor muss gleich Null sein, was die Geraden $y=x$ und $y=-x$ ergibt. $P(-2,2)$ ist zum Beispiel zwei Einheiten aus jeder Achse und liegt auf der zweiten Geraden. Der Punkt $Q(2,2)$ hat die gleichen Distanzen und liegt auf der ersten. Wenn man nur $x=y$ betrachtet, würden alle Punkte mit entgegengesetzten nicht Nullkoordinaten weggelassen. Die beiden Geraden teilen den Ursprung, der in der Entfernung Null von beiden Achsen liegt.

::grafico{f="x;-x" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="-2,2,pieno,P;2,2,pieno,Q" segmenti="-2,0,-2,2;-2,2,0,2" titolo="Die beiden Winkelhalbierenden bestehen aus allen Punkten mit gleichem Abstand zu beiden Achsen."}

:::

:::esempio{titolo="Wie man zwei Parallelen in fester Entfernung findet"}
Finde jede Linie parallel zu $3x+4y=0$, die im Abstand $2$ davon ist. Jede parallele Zeile kann $3x+4y=c$ geschrieben werden, weil die beiden variablen Koeffizienten ihre Richtung fixieren und $c$ ihre Position ändert. Der Ursprung liegt auf der ursprünglichen Linie. Es in die Distanzformel zu ersetzen, ergibt
$$
\frac{|c|}{\sqrt{3^2+4^2}}=2
\qquad\Longleftrightarrow\qquad |c|=10.
$$
Die beiden Lösungen sind $c=10$ und $c=-10$. Ihre gegenüberliegenden Zeichen geben zwei Geraden auf den gegenüberliegenden Seiten des Originals. Um den Unterschied zwischen diesen Bedingungen zu erkennen, schauen Sie sich an, wo die parallelen Geraden die $y$-Achse erfüllen. Die Abschnitte sind $\dfrac52$ und $-\dfrac52$, mehr als $2$ in der Größenordnung. Dies ist mit dem erforderlichen Abstand kompatibel, da diese beiden Strecken entlang der vertikalen Achse verlaufen, während der Abstand senkrecht zu den Geraden gemessen wird.

::grafico{f="-0.75*x;2.5-0.75*x;-2.5-0.75*x" legenda="3x+4y=0;3x+4y=10;3x+4y=-10" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 punti="0,0,pieno,O;1.2,1.6,pieno,H_1;-1.2,-1.6,pieno,H_2" segmenti="-1.2,-1.6,1.2,1.6" titolo="Die Parallelen liegen auf entgegengesetzten Seiten der mittleren Geraden und haben jeweils den Abstand $2$ von ihr."}

:::
