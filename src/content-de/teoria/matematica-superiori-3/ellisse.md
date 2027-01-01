---
titolo: "Ellipsen"
sommario: "Von der Summe der Abstände zu den Brennpunkten zur Ellipsengleichung. Beispiele zu Exzentrizität, Verschiebungen, Schnittpunkten und Tangenten."
---

## Summe der Abstände zu den Brennpunkten

:::definizione{#definizione titolo="Der geometrische Ort"}
Wir wählen zwei feste Punkte $F_1$ und $F_2$, die **Brennpunkte**. Ihr Abstand sei $2c$. Die Ellipse ist die Menge aller Punkte $P$, für die gilt
$$
PF_1+PF_2=2a,\qquad a>c\geq0 .
$$
Die Konstante $2a$ übersteigt $2c$, da die Summe der Entfernungen durch die Dreiecksungleichung mindestens $F_1F_2$ beträgt. Wenn $a=c>0$, ist der Ort nur die Strecke zwischen den Brennpunkten. Wenn $c=0$ und $a>0$ zusammenfallen und die Gleichheit $2PF_1=2a$ wird. Dies gibt einen Kreis von Radius $a$.
:::

:::esempio{titolo="Verschiedene Punkte mit derselben Summe"}
Sia $F_1(-4,0)$, $F_2(4,0)$ und $2a=10$. Für $P(0,3)$ sind die Entfernungen jeweils $\sqrt{4^2+3^2}=5$. Für $Q(5,0)$ sind es $9$ und $1$. Beide Punkte liegen daher auf derselben Ellipse, obwohl nur $P$ gleich weit von der Brennpunkte entfernt ist. Entlang der Kurve können sich die einzelnen Abstände ändern, während ihre Summe $10$ bleibt.

::grafico{curve="5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-4 ymax=4 uguale=1 punti="-4,0,pieno,F_1;4,0,pieno,F_2;0,3,pieno,P;5,0,pieno,Q" segmenti="0,3,-4,0;0,3,4,0" legenda="\dfrac{x^2}{25}+\dfrac{y^2}{9}=1" titolo="Für $P$ gilt $PF_1+PF_2=5+5$ und für $Q$ gilt $QF_1+QF_2=9+1$."}

:::

:::teorema{#distanze-focali titolo="Wie stark kann der Abstand zu einem Brennpunkt variieren?"}
$d_1$ und $d_2$ sollen die Entfernungen von einem Punkt auf der Ellipse zum Brennpunkte sein. Die Anwendung der Dreiecksungleichung in beiden Richtungen gibt $|d_1-d_2|\leq 2c$. Die Summe $d_1+d_2=2a$ ist ebenfalls bekannt. Hinzufügen der beiden Beziehungen zu erhalten $2d_1$ gibt
$$
-2c\leq d_1-d_2\leq 2c
\quad\Longrightarrow\quad a-c\leq d_1\leq a+c .
$$
Der gleiche Bereich gilt für $d_2$. Für einen festen Brennpunkt wird der kleinere Wert am Scheitelpunkt auf der gleichen Seite des Mittelpunkts erreicht. Der größere Wert wird am gegenüberliegenden Scheitelpunkt erreicht, mit dem Mittelpunkt zwischen dem Brennpunkt und dem Scheitelpunkt.
:::

:::esempio{titolo="Eine passende Summe kann unmögliche Abstände ergeben"}
Für $a=6$ und $c=4$ hat ein Abstandspaar $11$ und $1$ $12$, wie vorgeschrieben. Allerdings muss jeder Abstand zwischen $a-c=2$ und $a+c=10$ liegen. Wenn ein Punkt $1$ von einem Brennpunkte entfernt ist, kann seine Entfernung zum anderen $1+8=9$ nicht überschreiten. Das Paar $9$ und $3$ hat statt Summe $12$ und Differenz $6<8$. Man kann ein Dreieck von Seiten $3$, $8$ und $9$ bauen und die Strecke zwischen den Brennpunkten als Seite der Länge $8$ wählen und so einen Punkt der Ellipse erhalten.
:::

:::esempio{titolo="Drei Summenwerte bei denselben Brennpunkten"}
Fixieren Sie die Brennpunkte $F_1(-3,0)$ und $F_2(3,0)$. Die direkte Entfernung zwischen ihnen ist $6$. Wenn die erforderliche Summe $5$ beträgt, ist jeder Bruch von $F_1$ bis $F_2$, der durch $P$ geht, länger als $5$ und der Ort ist leer. Wenn die Summe $6$ ist, tritt der kürzeste Pfad auf, wenn $P$ auf der Strecke zwischen den Brennpunkten liegt. Für Summe $10$ haben wir $a=5$ und $c=3$. Der Punkt $(0,4)$ liegt im Ort, weil er $\sqrt{3^2+4^2}=5$ Einheiten von beiden Brennpunkten ist. Die Summe $10$ ermöglicht somit Positionen von der Brennachse.

::grafico{curve="5*cos(t),4*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-5 ymax=5 uguale=1 punti="-3,0,pieno,F_1;3,0,pieno,F_2;0,4,pieno,P" linee="-3,0 3,0" segmenti="-3,0,0,4;3,0,0,4" legenda="\dfrac{x^2}{25}+\dfrac{y^2}{16}=1" titolo="Die Strecke $F_1F_2$ entspricht der Summe $6$, die Ellipse für $P$ der Summe $10$."}

:::

## Normalform und Achsen

::::teorema{#assi titolo="Von den Brennpunkten zu den Halbachsen"}
$F_1(-c,0)$ und $F_2(c,0)$ seien die Brennpunkte, mit $a>c>0$. Einstellung $b=\sqrt{a^2-c^2}$, die Bedingung $PF_1+PF_2=2a$ entspricht
$$
\frac{x^2}{a^2}+\frac{y^2}{b^2}=1 .
$$
Der Mittelpunkt ist der Ursprung. Die Schnittpunkte mit der $x$-Achse sind $(\pm a,0)$ und die mit der $y$-Achse $(0,\pm b)$. Da $a>b$Die Strecken zwischen den beiden horizontalen Extremen und zwischen den vertikalen Extremen sind jeweils die Strecken zwischen den beiden Extremen**große Achse** und**Kleine Achse**, lang $2a$ und $2b$.

:::dimostrazione
$d_1$ und $d_2$ werden die Entfernungen $P(x,y)$ von $F_1$ und $F_2$ sein. Der Unterschied der Quadratabstände storniert $y^2$.
$$
\begin{aligned}
d_1^2-d_2^2&=(x+c)^2-(x-c)^2=4cx,\\
(d_1-d_2)(d_1+d_2)&=4cx.
\end{aligned}
$$
Wenn $d_1+d_2=2a$, dann $d_1-d_2=\dfrac{2cx}{a}$, dann $d_1=a+\dfrac{cx}{a}$. Squaring und mit der Entfernung Formel gibt
$$
\begin{aligned}
(x+c)^2+y^2&=\left(a+\frac{cx}{a}\right)^2,\\[4pt]
\left(1-\frac{c^2}{a^2}\right)x^2+y^2&=a^2-c^2,\\[4pt]
\frac{x^2}{a^2}+\frac{y^2}{a^2-c^2}&=1.
\end{aligned}
$$
Umgekehrt impliziert die letzte Gleichung $|x|\leq a$. Mit ihm in den Formeln für $d_1^2$ und $d_2^2$ ergibt $(a+\dfrac{cx}{a})^2$ und $(a-\dfrac{cx}{a})^2$. Beide Basen sind positiv, weil $\left|\dfrac{cx}{a}\right|\leq c<a$. Die Entfernungen betragen daher $a+\dfrac{cx}{a}$ und $a-\dfrac{cx}{a}$, deren Summe $2a$ beträgt. Die Zeichenkontrolle gewährleistet die Gleichwertigkeit mit dem Originalzustand.
:::
::::

:::esempio{titolo="Schnittpunkte, Achsenlängen und Symmetrien"}
Für $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$, Einstellung $y=0$ ergibt $x^2=25$, also $x=\pm5$. Die Einstellung $x=0$ ergibt $y=\pm3$. Die Hauptachse misst $10$ und die Nebenachse $6$. Da die Koordinaten quadriert sind, behält das Wechseln des Zeichens einer der beiden die Gleichung. Die Kurve ist also symmetrisch um jede Achse und, bei der Veränderung beider Zeichen, um die Mitte.
:::

::::teorema{#riscalamento titolo="Vom Einheitskreis zur Ellipse"}
Bei positiven Längen $p$ und $q$ führt die Transformation $(u,v)\mapsto(pu,qv)$ den Einheitskreis zur Ellipse mit horizontaler Halbachse $p$ und vertikaler Halbachse $q$. Es nimmt auch die offene Einheit Scheibe zu Punkten zufrieden $\dfrac{x^2}{p^2}+\dfrac{y^2}{q^2}<1$. Die gleiche Transformation beschreibt somit sowohl die Kurve als auch ihr Inneres.

:::dimostrazione
Die neuen Koordinaten sind $x=pu$ und $y=qv$. Da $p$ und $q$ positiv sind, können wir ein einzigartiges Paar $u=\dfrac{x}{p}$ und $v=\dfrac{y}{q}$ zurückgewinnen. Substitution in $u^2+v^2=1$ gibt
$$
\frac{x^2}{p^2}+\frac{y^2}{q^2}=1 .
$$
Die gleiche Berechnung mit $u^2+v^2<1$ gibt den Innenzustand an. Die Extremwerte $\pm1$ von $u$ und $v$ werden $\pm p$ bzw. $\pm q$. Diese Korrespondenz stellt die geometrische Bedeutung der beiden Nenner fest.
:::
::::

:::esempio{titolo="Relative und tatsächliche Koordinaten"}
Betrachten wir $u=\dfrac35$ und $v=\dfrac45$. Der Punkt $U$ ist auf dem Einheitskreis weil $\dfrac9{25}+\dfrac{16}{25}=1$. Die Skalierung horizontal durch $5$ und vertikal durch $3$ Karten es $P\left(3,\dfrac{12}{5}\right)$. Die horizontale Koordinaten sind drei Fünftel der Halbbreite und die vertikalen Koordinaten vier Fünftel der Halbhöhe. Diese beiden Verhältnisse überleben die Skalierung, während sich die Entfernungen in Eukliden verändern.

::grafico{curve="cos(t),sin(t),0,6.283185307;5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-4 ymax=4 uguale=1 punti="0.6,0.8,pieno,U;3,2.4,pieno,P" segmenti="0.6,0.8,0.6,0;3,2.4,3,0" legenda="u^2+v^2=1;\dfrac{x^2}{25}+\dfrac{y^2}{9}=1" titolo="Multipliziert man die beiden Koordinaten des Kreispunkts $U$ mit unterschiedlichen Faktoren, so erhält man $P$."}

:::

## Ausrichtung und Lage der Brennpunkte

:::teorema{#fuochi titolo="Der größere Nenner zeigt die Lage der Brennpunkte an"}
Für eine Ellipse in Standardform mit positiven und ungleichen Nennern ist die Halb-Hauptachse $a$ die Quadratwurzel des größeren Nenners. Die Halbminorachse $b$ ist die Quadratwurzel des anderen Nenners. Die Brennpunkte befinden sich auf der Hauptachse im Abstand $c=\sqrt{a^2-b^2}$ vom Mittelpunkt. Wenn der größere Nenner unter $x^2$ liegt, sind die Brennpunkte $(\pm c,0)$. Wenn es unter $y^2$ ist, gibt das Tauschen der Koordinaten die Brennpunkte $(0,\pm c)$. In beiden Fällen beträgt die Summe der Entfernungen zum Brennpunkte $2a$.
:::

:::esempio{titolo="Senkrechte Hauptachse"}
In der Ellipse $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$ ist die Hauptachse senkrecht, da $25>9$ und $25$ unter $y^2$ liegen. So $a=5$, $b=3$ und $c=\sqrt{25-9}=4$. Die wichtigsten Eckpunkte sind $(0,\pm5)$ und die Brennpunkte $(0,\pm4)$. Am Scheitel $(0,5)$ sind die Entfernungen zum Scheitel $1$ und $9$, also die Summe $10$.
:::

:::attenzione
Hier bezeichnet der Buchstabe $a$ die **halb-major-Achse**. In der Gleichung $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$ misst die horizontale Halbachse $3$, während $a=5$. Um die Achse zu identifizieren, die die Brennpunkte enthält, vergleichen Sie die beiden Nenner und sehen, welcher Quadrat-Term den größeren hat.
:::

:::esempio{titolo="Brennpunkte und Endpunkte der senkrechten Achse"}
In $\dfrac{x^2}{9}+\dfrac{y^2}{25}=1$ ist der Seitenpunkt $P(3,0)$ horizontal mit der Mitte ausgerichtet. Das Dreieck, das aus $P$, dem Mittelpunkt und $F_2(0,4)$ gebildet wird, hat Katheten $3$ und $4$. Seine Hypotenuse beträgt daher $5$. Der Abstand $PF_1$ entspricht ebenfalls $5$, weil $F_1(0,-4)$ die Spiegelung von $F_2$ über die $x$-Achse ist. Der Übergang von $P$ zum oberen Eckpunkt ändert die einzelnen Distanzen von $5$ und $5$ auf $9$ und $1$, während die Summe $10$ bleibt.

::grafico{curve="3*cos(t),5*sin(t),0,6.283185307" xmin=-5 xmax=5 ymin=-6 ymax=6 uguale=1 punti="0,4,pieno,F_2;0,-4,pieno,F_1;0,5,pieno,V;3,0,pieno,P" segmenti="0,4,3,0;0,-4,3,0" legenda="\dfrac{x^2}{9}+\dfrac{y^2}{25}=1" titolo="Die Abstände von $P$ zu den Brennpunkten sind gleich. Beim Scheitelpunkt $V$ betragen sie $9$ und $1$."}

:::

## Exzentrizität und Form

:::definizione{#eccentricita titolo="Exzentrizität"}
Die **Äkzentrizität** ist das Verhältnis $e=\dfrac{c}{a}$. Wir haben $0\leq e<1$, weil $0\leq c<a$. Da $c=ae$ und $b^2=a^2-c^2$ ergibt sich daraus, dass
$$
b=a\sqrt{1-e^2}.
$$
Bei einer festen Halbachse, erhöht sich $e$ verringert $b$ und die Kurve wird länger entlang der größeren Achse. Im Fall $e=0$ haben wir $b=a$ und die Brennpunkte stimmen überein.
:::

:::esempio{titolo="Zwei Ellipsen mit derselben Breite"}
Zwei horizontale Ellipsen mit $a=5$ haben Exzentrizitäten $\dfrac35$ bzw. $\dfrac45$. Im ersten Fall $c=3$, also $b=\sqrt{25-9}=4$. Im zweiten $c=4$, also $b=\sqrt{25-16}=3$. Beide haben eine Breite von $10$, aber ihre Höhen sind $8$ bzw. $6$. Die Ellipse mit der größeren Exzentrizität hat weiter von der Mitte entfernte Brennpunkte und ist in vertikaler Richtung kürzer.

::grafico{curve="5*cos(t),4*sin(t),0,6.283185307;5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-5 ymax=5 uguale=1 punti="-5,0;5,0;0,4;0,3" legenda="e=\dfrac{3}{5};e=\dfrac{4}{5}" titolo="Bei fester Breite entspricht die größere Exzentrizität der kürzeren senkrechten Halbachse."}

:::

:::esempio{titolo="Gleiche Exzentrizität bei unterschiedlichen Maßstäben"}
Eine horizontale Ellipse hat $a=5$ und $b=3$. Eine andere mit der gleichen Mitte hat $a=\dfrac52$ und $b=\dfrac32$ Halbachsen. Der erste Abstand zwischen Brennpunkt und Mittelpunkt ist $c=\sqrt{25-9}=4$. Es ist $2$ für die zweite Ellipse, weil beide Quadrathalbachsen ein Viertel ihrer vorherigen Werte sind. Das Brennverhältnis wird daher geteilt:
$$
e_1=\frac45,\qquad e_2=\frac{2}{\frac52}=\frac45 .
$$
Die Halbierung beider Koordinaten führt zur größeren Kurve zur kleineren. Das Verhältnis Höhe-Breite bleibt bei $\dfrac35$, während beide reellen Längen halbiert werden.

::grafico{curve="5*cos(t),3*sin(t),0,6.283185307;2.5*cos(t),1.5*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-4 ymax=4 uguale=1 punti="5,0;2.5,0;0,3;0,1.5" legenda="a=5,\ b=3;a=\dfrac52,\ b=\dfrac32" titolo="Eine gleichmäßige Streckung verändert die Halbachsen und erhält die Exzentrizität."}

:::

## Punktprobe, Koordinaten und Schnittpunkte

:::teorema{#punti titolo="Eine Koordinate bestimmen"}
Für die Ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ mit $a>b>0$, die Abszisse $x=t$ gesetzt, erfüllen die bestellten
$$
y=\pm b\sqrt{1-\frac{t^2}{a^2}},\qquad |t|\leq a .
$$
Wenn $|t|<a$, gibt es einen Punkt über der $x$-Achse und einen unter ihr. In Extremen $t=\pm a$ ist die Ordnung $0$ und der Punkt ist einzigartig. Außerhalb $[-a,a]$ ist der Radikand negativ. Die vollständige Ellipse umfasst daher für viele Axxxes zwei verschiedene Ordinationen. Die beiden Hälften sind separate Funktionsgraphen.
:::

:::esempio{titolo="Zwei y-Koordinaten und Punktprobe"}
Für $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$ und $x=3$ erhält man
$$
\begin{aligned}
\frac{y^2}{9}&=1-\frac{9}{25}=\frac{16}{25},\\[4pt]
y&=\pm\frac{12}{5}.
\end{aligned}
$$
Die Gerade $x=3$ ist also eine Sekante. In derselben Linie liegt $(3,0)$ innerhalb der Region, die von der Ellipse begrenzt wird, weil die Summe der beiden Terme $\dfrac{9}{25}<1$ beträgt. Für $(3,3)$ ist die Summe $\dfrac9{25}+1>1$, also ist der Punkt draußen. Vergleicht man mit $1$ arbeitet, weil die Koordinaten durch $a$ und $b$ die Ellipse zum Einheitskreis abbildet.
:::

:::esempio{titolo="Vom Bogenprofil zur nutzbaren Höhe"}
Ein Bogen mit lineare Hülle $8\,\mathrm m$ und maximaler Höhe $3\,\mathrm m$ folgt der oberen Hälfte einer Ellipse. Legen Sie den Ursprung in die Mitte der Basis und messen Sie Koordinaten in Metern. Die lineare Hülle ist der Abstand zwischen den Endpunkten der Basis, so dass die horizontale Halbachse $4\,\mathrm m$ misst. Die vertikale Halbachse misst $3\,\mathrm m$. Um die verfügbare Breite in Höhe $2\,\mathrm m$ zu finden, durchschneiden Sie die Kurve mit $y=2$.
$$
\begin{aligned}
\frac{x^2}{16}+\frac{4}{9}&=1,\\[4pt]
x^2&=\frac{80}{9},\\[4pt]
x&=\pm\frac{4\sqrt5}{3}.
\end{aligned}
$$
Die Schnitte liegen in der gleichen horizontalen Entfernung vom Mittelpunkt und haben entgegengesetzte Aszites. Die Breite in der angegebenen Höhe ist der Unterschied zwischen den Koordinaten, $\dfrac{8\sqrt5}{3}\,\mathrm m$. Dies ist weniger als die lineare Hülle am Sockel, da der Schnitt in einer positiven Höhe liegt.
:::

:::osservazione{titolo="Intervall nutzbarer Höhen in einem Querschnitt"}
Im Bogenbeispiel ist die Höhe $y=3\sqrt{1-\dfrac{x^2}{16}}$. Sein Radikand ist für $|x|\leq4$ nicht negativ. Die Schnittbreite in Höhe $t$ ist
$$
L(t)=8\sqrt{1-\frac{t^2}{9}}, \qquad 0\leq t\leq3 .
$$
An der Basis, $L(0)=8$, während an der Spitze $L(3)=0$. Zwischen diesen Werten verringert sich der Radikand durch die Erhöhung um $t$. Wenn ein Objekt der Breite $6$ auf der Basis zentriert ist, liegen seine horizontalen Endpunkte bei $\pm3$. Der Bogen an diesen Koordinaten hat die Höhe $3\sqrt{1-\dfrac9{16}}=\dfrac{3\sqrt7}{4}$, die maximale Höhe eines Rechtecks dieser Breite.

::grafico{f="3*sqrt(1-x^2/16);2" xmin=-5 xmax=5 ymin=-1 ymax=4 uguale=1 punti="-4,0;4,0;0,3;-2.981423970,2,pieno,A;2.981423970,2,pieno,B" segmenti="-2.981423970,0,-2.981423970,2;2.981423970,0,2.981423970,2" legenda="y=3\sqrt{1-\dfrac{x^2}{16}};y=2" titolo="Der Querschnitt $AB$ ist kürzer als die Grundseite, weil er auf der Höhe $2$ liegt."}

:::

## Verschobene Ellipsen

:::teorema{#traslata titolo="Vom Mittelpunkt aus gemessene Koordinaten"}
Für Mitte $C(h,k)$ und Halbachsen parallel zu den Koordinatenachsen messen Sie die Unterschiede $X=x-h$ und $Y=y-k$. Wenn die Hauptachse horizontal ist, wird die Standardgleichung in $X,Y$
$$
\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1,\qquad a>b>0 .
$$
Die Hauptscheitel sind $(h\pm a,k)$ und die Brennpunkte sind $(h\pm c,k)$. Wenn die Hauptachse senkrecht ist, erscheint $a^2$ unter $(y-k)^2$, die Hauptscheitel sind $(h,k\pm a)$ und die Brennpunkten $(h,k\pm c)$. Verschiebung ändert die Koordinaten und behält dabei die Achsenlängen und -richtungen.
:::

:::esempio{titolo="Von relativen Koordinaten zu Ebenenkoordinaten"}
Für $\dfrac{(x-2)^2}{25}+\dfrac{(y+1)^2}{9}=1$ ist den Mittelpunkt $(2,-1)$. Die Hauptachse ist horizontal und $c=\sqrt{25-9}=4$. Die Brennpunkte sind daher $(-2,-1)$ und $(6,-1)$ und die Hauptachsenendpunkte $(-3,-1)$ und $(7,-1)$. Das rechte Brennpunkte hat $6$ shirt, weniger als $7$, weil $c<a$. Die Endpunkte der Nebenachse werden durch Fixieren von $x=2$ und Einstellung $y=-1\pm3$ gefunden.

::grafico{curve="2+5*cos(t),-1+3*sin(t),0,6.283185307" xmin=-4 xmax=8 ymin=-5 ymax=3 uguale=1 punti="2,-1,pieno,C;-2,-1,pieno,F_1;6,-1,pieno,F_2;-3,-1;7,-1;2,2;2,-4" segmenti="-3,-1,7,-1;2,-4,2,2" legenda="\dfrac{(x-2)^2}{25}+\dfrac{(y+1)^2}{9}=1" titolo="Die Brennpunkte und die Hauptscheitel haben dieselbe Ordinate wie der Mittelpunkt $C$."}

:::

:::esempio{titolo="Quadratische Ergänzung bei verschiedenen Koeffizienten"}
Die Gleichung $9x^2+4y^2+18x-16y-11=0$ hat verschiedene quadratische Koeffizienten. Bestimmen Sie den Koeffizienten jeder Variable, bevor Sie ihr Quadrat ausfüllen.
$$
\begin{aligned}
9(x^2+2x)+4(y^2-4y)&=11,\\
9(x^2+2x+1)+4(y^2-4y+4)&=11+9+16,\\
9(x+1)^2+4(y-2)^2&=36 .
\end{aligned}
$$
Die rechten Zusätze müssen $9$ und $16$ sein, da $1$ und $4$ in den Ausdrücken mit $9$ bzw. $4$ multipliziert wurden. Durch die Teilung durch $36$ erhalten Sie $\dfrac{(x+1)^2}{4}+\dfrac{(y-2)^2}{9}=1$. Die Mitte ist $(-1,2)$ und die Hauptachse ist vertikal, mit den Eckpunkten $(-1,-1)$ und $(-1,5)$. Wenn das rechte Mitglied nach der Fertigstellung null gewesen wäre, wäre es das einzige Mittelpunkt geblieben. Mit negativem rechten Mitglied wäre es keinen realen Punkt gegeben haben, weil beide Terme auf der linken Seite sind nicht negativ.

::grafico{curve="-1+2*cos(t),2+3*sin(t),0,6.283185307" xmin=-5 xmax=4 ymin=-2 ymax=6 uguale=1 punti="-1,2,pieno,C;-1,-1,pieno,V_1;-1,5,pieno,V_2;-3,2;1,2" segmenti="-1,-1,-1,5;-3,2,1,2" legenda="\dfrac{(x+1)^2}{4}+\dfrac{(y-2)^2}{9}=1" titolo="Aus der Mittelpunktsform ergeben sich der Mittelpunkt $C$ und die beiden Endpunkte der senkrechten Hauptachse."}

:::

## Geometrische Angaben und Gleichungen

:::esempio{#ricostruzione titolo="Mittelpunkt, Scheitelpunkt und Brennpunkt"}
Eine Ellipse mit dem Ursprung hat Hauptwirbel $(5,0)$ und Brennpunkt $(3,0)$. Die erste Information gibt $a=5$, die zweite $c=3$. Da $0<c<a$ kann die Halb-Minor-Achse positiv sein. Wir bekommen $b^2=25-9=16$, und die Gleichung ist
$$
\frac{x^2}{25}+\frac{y^2}{16}=1 .
$$
Am Scheitel $(5,0)$ sind die Entfernungen bis $(3,0)$ und $(-3,0)$ $2$ und $8$, mit Summe $10$, wie die Definition es erfordert.
:::

:::esempio{titolo="Senkrecht angeordnete Brennpunkte und bekannte Summe"}
Angenommen, die Brennpunkte sind $(1,-1)$ und $(1,5)$ und die Summe der Entfernungen ist $10$. Ihr Mittelpunkt ist den Mittelpunkt $(1,2)$. Die Hälfte der Entfernung zwischen den Brennpunkten beträgt $3$, die Halb-Hauptachse $5$, also $b^2=25-9=16$. Da die Brennpunkte vertikal ausgerichtet sind, ist die Gleichung
$$
\frac{(x-1)^2}{16}+\frac{(y-2)^2}{25}=1 .
$$
Die Gleichung zu finden, benutzt zwei verschiedene Hälften. Der Wert $3$ ist die Hälfte des Abstandes zwischen den Brennpunkten, während $5$ die Hälfte der Summe der Entfernungen von einem Punkt auf der Ellipse zu den beiden Brennpunkte ist.
:::

:::osservazione
Um eine Ellipse aus einer Gleichung wie $4x^2+9y^2=36$ zu erkennen, machen Sie die rechte Seite $1$ durch Division durch $36$. Man erhält $\dfrac{x^2}{9}+\dfrac{y^2}{4}=1$. Der Koeffizient $4$ vor $x^2$ war der kleinere Koeffizient, während der Nenner $9$ unter $x^2$ der größere Nenner ist. Aus dem gleichen Grund kann die Verwendung der Gleichung vor der Normalisierung zum Tausch der Haupt- und Nebenachsen führen.
:::

:::esempio{titolo="Zwei Punkte außerhalb der Achsen"}
Eine Ellipse, die am Ursprung mit parallel zu den Koordinatenachsen verlaufenden Achsen zentriert ist, durchläuft $P(4,3)$ und $Q(2,4)$. Die Unbekannten sind die Nenner $A$ und $B$ der Terme $x^2$ und $y^2$. Um ein lineares System zu erhalten, setzen Sie $u=\dfrac1A$ und $v=\dfrac1B$. Beide Punkte auf der Ellipse zu liegen erfordert
$$
\begin{cases}
16u+9v=1,\\
4u+16v=1 .
\end{cases}
$$
Die Subtraktion der zweiten Gleichung von der ersten ergibt $12u=7v$. $u=\dfrac7{12}v$ in die zweite Gleichung zu ersetzen, ergibt
$$
\begin{aligned}
\left(\frac73+16\right)v&=1,\\[4pt]
v&=\frac3{55},\qquad u=\frac7{220}.
\end{aligned}
$$
Beide Werte sind positiv, so dass die beiden Halbachsenlängen real und positiv sind. Die Gleichung ist $\dfrac{7x^2}{220}+\dfrac{3y^2}{55}=1$. Da $u<v$ ist der Nenner $A=\dfrac1u$ größer als $B=\dfrac1v$ und die Hauptachse horizontal. Hätte das System eine der beiden negativen Unbekannten gegeben, hätten die beiden Punkte keine Ellipse dieser Art identifiziert.
:::

## Tangenten und Sekanten

::::teorema{#tangenti titolo="Tangente in einem Punkt der Ellipse"}
$a,b>0$ und $P_0(x_0,y_0)$ sollen $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ sein. Die Tangente bei $P_0$ ist
$$
\frac{xx_0}{a^2}+\frac{yy_0}{b^2}=1 .
$$
Für $P_0=(a,0)$ ergibt sich $x=a$, für $P_0=(0,b)$ $y=b$. Die gleiche Formel umfasst daher auch vertikale Tangenten.

:::dimostrazione
Wir setzen $u=\dfrac xa$ und $v=\dfrac yb$. Die Transformation ist invertibel, weil beide Halbachsen positiv sind und sie die Ellipse dem Kreis $u^2+v^2=1$ zuordnet. Der Punkt $P_0$ zeigt auf $\left(\dfrac{x_0}{a},\dfrac{y_0}{b}\right)$. Die Tangente zum Kreis an diesem Punkt hat Gleichung $\dfrac{x_0}{a}u+\dfrac{y_0}{b}v=1$. Die Ersatzrückgabe für $u$ und $v$ gibt die erforderliche Gleichung an. Die Transformation zeigt Geraden auf Geraden und bewahrt die Anzahl der Schnittpunkte. Die Gerade fand so trifft daher nur an der gegebenen Stelle auf die Ellipse.
:::
::::

:::esempio{titolo="Tangente außerhalb der Achsen"}
Bei $\dfrac{x^2}{25}+\dfrac{y^2}{9}=1$ und $P_0\left(3,\dfrac{12}{5}\right)$ ist zu prüfen, ob der Punkt mit $\dfrac9{25}+\dfrac{16}{25}=1$ auf der Kurve liegt. Die Anwendung der Gleichung der Tangente gibt
$$
\begin{aligned}
\frac{3x}{25}+\frac{4y}{15}&=1,\\
9x+20y&=75.
\end{aligned}
$$
Im Gegensatz zum Kreis ist die Tangente in diesem Fall nicht senkrecht zum Strecke zwischen der Mitte und $P_0$. Die Koeffizienten der Geraden sind proportional zu $\left(\dfrac{x_0}{a^2},\dfrac{y_0}{b^2}\right)$, deren Richtung sich im Allgemeinen von der von $(x_0,y_0)$ unterscheidet.

::grafico{f="(75-9*x)/20" curve="5*cos(t),3*sin(t),0,6.283185307" xmin=-6 xmax=7 ymin=-4 ymax=6 uguale=1 punti="3,2.4,pieno,P" legenda="9x+20y=75;\dfrac{x^2}{25}+\dfrac{y^2}{9}=1" titolo="Die Gerade mit der Gleichung $9x+20y=75$ ist Tangente im Punkt $P$."}

:::

:::osservazione
Um herauszufinden, wie eine bestimmte Gerade $y=mx+q$ der Ellipse entspricht, ersetzen Sie den gesamten Ausdruck $mx+q$ für $y$. Der Koeffizient von $x^2$ beträgt $\dfrac1{a^2}+\dfrac{m^2}{b^2}>0$. Die Diskriminante unterscheidet daher die Fälle von zwei Schnittpunkte, einer Kreuzung und keiner Kreuzung. Für eine vertikale Gerade $x=t$, vergleichen Sie $|t|$ mit der horizontalen Halbachse. Gleichheit gibt tangentiell.
:::

::::teorema{#tangenti-parallele titolo="Zwei Tangenten mit vorgegebener Steigung"}
Für die zentrierte Ellipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ mit $a,b>0$ haben die beiden Tangenten der Steigung $m$ Achsenabschnittpunkte
$$
q=\pm\sqrt{a^2m^2+b^2}.
$$
Wenn $|q|$ unter dieser Schwelle liegt, ist die Gerade sekant, und wenn $|q|$ über ihr ist, verfehlt die Gerade die Ellipse. Die Schwelle hängt von beiden Halbachsen ab, wenn $m\ne0$. Mit $m=0$ erholt sich das $y=\pm b$.

:::dimostrazione
Die Substitution $x=au$ und $y=bv$ zeigt die Ellipse auf den Einheitskreis und die Gerade $y=mx+q$ bis $-ma u+bv-q=0$. In der $u,v$ Ebene ist die Entfernung der Geraden vom Ursprung
$$
d=\frac{|q|}{\sqrt{a^2m^2+b^2}} .
$$
Der Radius hier ist $1$. Wenn $d<1$, die Gerade trifft den Kreis an zwei Punkten. Wenn $d=1$, berührt es den Kreis an einem Punkt. Wenn $d>1$, es fehlt der Kreis. Die Transformation ist invertibel und bewahrt die Anzahl der Schnittpunkte, so dass die drei Fälle auch für die ursprüngliche Kurve halten.
:::
::::

:::esempio{titolo="Die beiden Berührungspunkte aus der Neigung bestimmen"}
Für $\dfrac{x^2}{9}+\dfrac{y^2}{16}=1$ und $m=1$ erhalten wir $q=\pm\sqrt{9+16}=\pm5$. Die beiden Kontakte sind ohne Lösung zweier getrennter Systeme zu finden. $y=x+5$ in der Ellipsengleichung zu ersetzen, ergibt
$$
\begin{aligned}
16x^2+9(x+5)^2 &=144,\\
25x^2+90x+81&=0,\\
(5x+9)^2&=0.
\end{aligned}
$$
Der Kontakt mit $y=x+5$ ist daher $\left(-\dfrac95,\dfrac{16}{5}\right)$. In Bezug auf den Ursprung ist der Kontakt mit $y=x-5$ $\left(\dfrac95,-\dfrac{16}{5}\right)$. Die beiden Geraden sind parallel, ihre Kontaktpunkte auf den gegenüberliegenden Seiten der Mitte.

::grafico{f="x+5;x-5" curve="3*cos(t),4*sin(t),0,6.283185307" xmin=-6 xmax=6 ymin=-6 ymax=6 uguale=1 punti="-1.8,3.2,pieno,P;1.8,-3.2,pieno,Q;0,0,pieno,C" segmenti="-1.8,3.2,1.8,-3.2" legenda="y=x+5;y=x-5;\dfrac{x^2}{9}+\dfrac{y^2}{16}=1" titolo="Die Berührpunkte $P$ und $Q$ liegen symmetrisch zum Mittelpunkt."}

:::
