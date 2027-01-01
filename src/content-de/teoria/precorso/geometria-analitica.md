---
titolo: "Analytische Geometrie und Kegelschnitte"
sommario: "Punkte und Geraden in der kartesischen Ebene, Parabeln, Kreise, Ellipsen und Hyperbeln. So erkennst du einen Kegelschnitt an seiner Gleichung und zeichnest ihn."
---

## Die kartesische Ebene

:::definizione{#distanza-e-punto-medio titolo="Abstand zweier Punkte und Mittelpunkt der Verbindungsstrecke"}
Im **kartesische Ebene** zwei gerade senkrecht, die Achse $x$ Horizontal und Achse $y$ senkrecht, schneiden sich im**Ursprung** $O$. Jeder Punkt $P$ wird durch ein Paar von $(x, y)$ Zahlen gekennzeichnet: Die **Abszisse**$x$ steht auf der horizontalen Achse und die**Ordnete** $y$ auf der vertikalen Achse. Die Achsen teilen die Ebene in vier **Quadranten** auf, die gegen den Uhrzeigersinn nummeriert sind, beginnend mit dem Punkt, an dem $x > 0$ und $y > 0$.

Daten $A(x_1, y_1)$ und $B(x_2, y_2)$, der Abstand zwischen den beiden Punkten und dem mittleren Punkt $M$ des Segments $AB$ sind
$$
\overline{AB} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2},
\qquad
M\left( \frac{x_1 + x_2}{2},\; \frac{y_1 + y_2}{2} \right) .
$$
Der Abstand ist das **Theorem von Pythagoras**, das auf das Rechteckdreieck der Katheter $|x_2 - x_1|$ und $|y_2 - y_1|$ angewandt wird; der mittlere Punkt hat für die Koordinaten der Koordinaten. Diese beiden Formeln dienen im ganzen Kapitel: Umfang, Ellipse und Hyperbolen sind definiert ** über Entfernungen.
:::

:::esempio
$A(1, 2)$ und $B(4, 6)$: Die Entfernung beträgt $\overline{AB} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$ und der mittlere Punkt $M\left(\dfrac{5}{2}, 4\right)$.

::grafico{f="4/3*x+2/3+0*sqrt(x-1)+0*sqrt(4-x)" uguale=1 xmin=-1.5 xmax=7 ymin=-1 ymax=7 punti="1,2,pieno,A;4,6,pieno,B;2.5,4,pieno,M" legenda=0 segmenti="1,2,4,2;4,2,4,6" etichette="2.4,1.5,3;4.2,3.9,4;1.4,4,5" titolo="Abstand zwischen $A(1, 2)$ und $B(4, 6)$. Die Katheten haben die Längen $3$ und $4$, die Hypotenuse $AB$ hat die Länge $5$. Der Punkt $M$ ist der Mittelpunkt der Hypotenuse"}
:::

:::attenzione
Der Abstand ist im Allgemeinen *nicht* die Summe der Beträge der Koordinatendifferenzen. Für $A(1, 2)$ und $B(4, 6)$ ergibt sich $|4 - 1| + |6 - 2| = 7$, der Abstand ist jedoch $\overline{AB} = 5$. Der Wert $7$ ist die Summe der Kathetenlängen des rechtwinkligen Dreiecks mit der Hypotenuse $AB$. Die Hypotenuse ist kürzer als die Summe der beiden Katheten.
:::

:::esempio{titolo="Endpunkt einer Strecke bei gegebenem Mittelpunkt"}
Das Segment $AB$ hat extreme $A(-1, 4)$ und durchschnittliche Punkt $M(2, 1)$. Aus den Formeln in den Punkten $\dfrac{-1 + x_B}{2} = 2$ und $\dfrac{4 + y_B}{2} = 1$, dann $x_B = 4 + 1 = 5$ und $y_B = 2 - 4 = -2$. Das andere Extrem ist $B(5, -2)$, das ist das **symmetrisch** von $A$ gegenüber $M$ mit $x_B = 2x_M - x_A$ und $y_B = 2y_M - y_A$ Koordinaten.
:::

## Die Gerade

:::definizione{#retta titolo="Geradengleichung"}
Eine nicht vertikale Gerade hat **explizite Gleichung**
$$
y = mx + q ,
$$
wobei $m$ der **Steigung** ist, der die Steigung der Geraden misst, und $q$ die Anordnung des Schnittpunkts mit der Achse $y$. Eine vertikale Gerade hat Gleichung $x = c$. Jede Gerade, ob vertikal oder nicht, wird in **implizite Form** geschrieben
$$
ax + by + c = 0, \qquad (a, b) \neq (0, 0) ;
$$
für $b \neq 0$ werden beide Formen mit $m = -\dfrac{a}{b}$ und $q = -\dfrac{c}{b}$ ineinander übersetzt. In der expliziten Form jeder $x$ entspricht ein Wert von $y$, dann wird die Gerade durch Berechnung von zwei Punkten gezeichnet; zum Beispiel $y = 2x - 5$ geht durch $(0, -5)$ und $(1, -3)$. Die implizite Form enthält *auch* vertikale Geraden und erscheint in der Formel der Punkt-Richtung.
:::

:::definizione{#coefficiente-angolare titolo="Steigung, Geraden durch einen Punkt, Parallelität und Orthogonalität"}
Der **Winkel-Koeffizient** der Geraden für zwei Punkte $A(x_1, y_1)$ und $B(x_2, y_2)$ mit $x_1 \neq x_2$ ist
$$
m = \frac{y_2 - y_1}{x_2 - x_1} ,
$$
das Verhältnis zwischen der Veränderung von $y$ und der Änderung von $x$. Die Gerade der Steigung $m$ Durch den Punkt hindurch $P(x_0, y_0)$ ist
$$
y - y_0 = m\,(x - x_0) .
$$
Zwei nicht vertikale Geraden von Koeffizienten $m_1$ und $m_2$ sind **parallel** genau dann, wenn $m_1 = m_2$; **senkrecht zueinander** genau dann, wenn $m_1 \, m_2 = -1$, d.h $m_2 = -\dfrac{1}{m_1}$. Mit diesen drei Formeln wird die gerade Anforderung in fast allen Übungen geschrieben: Sie finden $m$ aus den Daten und Sie müssen den Schritt zum Punkt.
:::

:::esempio
Die Gerade für $P(1, 3)$ senkrecht zu $y = 2x - 5$ hat die Steigung $m = -\dfrac{1}{2}$, also ist es $y - 3 = -\dfrac{1}{2}(x - 1)$, also $y = -\dfrac{1}{2}x + \dfrac{7}{2}$.

::grafico{f="2*x-5;-0.5*x+3.5" uguale=1 xmin=-2.5 xmax=6 ymin=-4 ymax=4 punti="1,3,pieno,P" titolo="Die gestrichelte Gerade verläuft durch $P(1, 3)$ und steht senkrecht auf der Geraden $y = 2x - 5$"}
:::

::::teorema{#condizione-perpendicolarita titolo="Bedingung für Orthogonalität"}
Zwei nicht vertikale Geraden von Winkel-Koeffizienten $m_1$ und $m_2$ sind senkrecht, wenn und nur wenn $m_1 m_2 = -1$.

:::dimostrazione
Wir wenden den Satz des Pythagoras auf ein Dreieck an, dessen einer Eckpunkt im Schnittpunkt der Geraden liegt. Für $m_1 = m_2$ sind die Geraden parallel. Tatsächlich gilt dann $m_1 m_2 = m_1^2 \geq 0$, sodass die Bedingung $m_1 m_2 = -1$ nicht erfüllt ist. Für $m_1 \neq m_2$ schneiden sich die Geraden in einem Punkt. Eine Verschiebung dieses Punktes in den Ursprung verändert weder die Winkel noch die Steigungen. Wir dürfen daher annehmen, dass beide Geraden durch den Ursprung $O$ gehen und die Gleichungen $y = m_1 x$ und $y = m_2 x$ haben. Auf den Geraden liegen die Punkte $P_1(1, m_1)$ und $P_2(1, m_2)$. Der Winkel bei $O$ im Dreieck $OP_1P_2$ ist nach dem Satz des Pythagoras und seiner Umkehrung genau dann ein rechter Winkel, wenn $\overline{OP_1}^{\,2} + \overline{OP_2}^{\,2} = \overline{P_1P_2}^{\,2}$ gilt. Mit der Abstandsformel wird die Gleichung zu
$$
\begin{aligned}
(1 + m_1^2) + (1 + m_2^2) &= (m_1 - m_2)^2 \\[4pt]
2 + m_1^2 + m_2^2 &= m_1^2 - 2m_1 m_2 + m_2^2 \\[4pt]
m_1 m_2 &= -1 .
\end{aligned}
$$
Jeder Schritt kann in den beiden Versen verlaufen, so dass die Geraden senkrecht sind, wenn und nur wenn $m_1 m_2 = -1$.
:::

Die Bedingung ermöglicht die Berechnung der Steigung einer senkrechten Ebene. Zum Beispiel hat die Vertikale bei $y = \dfrac{2}{3}x$ Steigung $-\dfrac{3}{2}$, weil $\dfrac{2}{3} \cdot \left( -\dfrac{3}{2} \right) = -1$.
::::

:::attenzione
Die Formeln mit $m$ gelten nur für vertikale *nicht* Geraden. Für $A(2, 1)$ und $B(2, 5)$ das Verhältnis $\dfrac{5 - 1}{2 - 2}$ hat keinen Nenner, so ist die Gerade $AB$ hat keine Steigung; denn es ist die vertikale Gerade $x = 2$. Die $x = 2$ für $P(0, 3)$ ist die horizontale Gerade $y = 3$, mit der Steigung $0$, und die Bedingung $m_1 m_2 = -1$ Sie kann nicht angewendet werden, weil es keinen der beiden Koeffizienten gibt.
:::

:::esempio{titolo="Schnitt zweier Geraden"}
Der gemeinsame Punkt für die Rechte $y = 2x - 1$ und $x + y = 5$ hat Koordinaten, die beide Gleichungen erfüllen, also löst sich das System
$$
\begin{cases}
y = 2x - 1 \\
x + y = 5 .
\end{cases}
$$
Die erste Gleichung in der zweiten wird durch $x + 2x - 1 = 5$ ersetzt, d. h. $3x = 6$ und $x = 2$; dann $y = 2 \cdot 2 - 1 = 3$ und der Schnittpunkt ist $(2, 3)$. Das System hat nur eine Lösung, weil die Winkel-Koeffizienten $2$ und $-1$ Sie sind unterschiedlich; zwei parallele Linien geben ein System **unlösbar**.

::grafico{f="2*x-1;5-x" uguale=1 xmin=-2 xmax=6 ymin=-2 ymax=6 punti="2,3,pieno,P" legenda="y = 2x - 1;x + y = 5" titolo="Die Geraden $y = 2x - 1$ und $x + y = 5$ schneiden sich in $P(2, 3)$"}
:::

:::teorema{#distanza-punto-retta titolo="Abstand eines Punktes von einer Geraden"}
Der Abstand von Punkt $P(x_0, y_0)$ zur Gleichung $r$ Gerade $ax + by + c = 0$ ist
$$
d(P, r) = \frac{|a x_0 + b y_0 + c|}{\sqrt{a^2 + b^2}} .
$$
Die Linie ist vor der Anwendung der Formel in **implizite Form zu schreiben**. Die gerade und spitze Entfernung dient auch mit Kegeln, um beispielsweise zu verlangen, dass eine Gerade in einem Kreis tangential ist: **Dauer** entspricht der Gleichheit zwischen der Mitte und dem Radius.
:::

:::esempio
Entfernung von $P(2, 1)$ zur Linie $3x - 4y + 1 = 0$:
$$
d = \frac{|3 \cdot 2 - 4 \cdot 1 + 1|}{\sqrt{9 + 16}} = \frac{3}{5} .
$$

::grafico{f="(3*x+1)/4" uguale=1 xmin=-1 xmax=4 ymin=-1 ymax=3 punti="2,1,pieno,P;1.64,1.48,pieno,H" segmenti="2,1,1.64,1.48" titolo="Der Abstand von $P(2, 1)$ zur Geraden $3x - 4y + 1 = 0$ ist die Länge der Strecke $PH$, die senkrecht auf der Geraden steht"}
:::

## Die Parabel

:::definizione{#parabola titolo="Parabel y = ax² + bx + c"}
Die Grafik von $y = ax^2 + bx + c$ mit $a \neq 0$ ist eine **Parabel** mit vertikaler Symmetrieachse. Der **Vertike** hat Koordinaten
$$
V\left( -\frac{b}{2a},\; c - \frac{b^2}{4a} \right) ,
$$
und die Höhenordnung kann auch berechnet werden, indem die Abszisse $x_V = -\dfrac{b}{2a}$ in der Gleichung ersetzt wird; die Symmetrieachse ist die Gerade $x = x_V$. Die **Konkavität** hängt von der $a$-Markierung ab:

- wenn $a > 0$ die Konkavität nach oben gerichtet ist und der Scheitelpunkt der niedrigste Punkt ist;
- wenn $a < 0$ die Konkavität nach unten gerichtet ist und der Scheitelpunkt der höchste Punkt ist.

Die Schnitte mit der Achse $x$ sind die Lösungen von $ax^2 + bx + c = 0$: zwei Punkte, wenn $\Delta > 0$, ein Punkt, wenn $\Delta = 0$, keine, wenn $\Delta < 0$. Die Schnittlinie mit der Achse $y$ ist der Punkt $(0, c)$. Scheitelpunkt, Konkavität und Schnitte reichen aus, um die Parabel zu zeichnen.
:::

:::esempio
$y = x^2 - 2x - 3$: Die Abszisse des Scheitelpunkts ist $x_V = -\dfrac{-2}{2 \cdot 1} = 1$ und die Ordnung ist $y_V = 1^2 - 2 \cdot 1 - 3 = -4$, so dass der Scheitelpunkt $V(1, -4)$; die Konkavität ist nach oben, da $a = 1 > 0$, die Schnitte mit der Achse $x$ $(-1, 0)$ und $(3, 0)$ sind, die mit der Achse $y$ $(0, -3)$.

::grafico{f="x^2-2*x-3" xmin=-3 xmax=5 ymin=-5 ymax=6 punti="1,-4,pieno,V" titolo="$y = x^2 - 2x - 3$ mit dem Scheitelpunkt $V(1, -4)$"}
:::

::::teorema{#vertice-della-parabola titolo="Scheitelpunkt und Scheitelpunktform einer Parabel"}
Für $a \neq 0$ ist die Identität wert
$$
ax^2 + bx + c = a\left( x + \frac{b}{2a} \right)^2 + c - \frac{b^2}{4a} .
$$
Wenn also $a > 0$ Funktion $y = ax^2 + bx + c$ den Mindestwert $c - \dfrac{b^2}{4a}$ in nur $x = -\dfrac{b}{2a}$ hat und $a < 0$ an diesem Punkt den Höchstwert hat, ist das Diagramm symmetrisch zur Gerade $x = -\dfrac{b}{2a}$.

:::dimostrazione
Es sammelt $a$ in $x$ und vervollständigt das Quadrat:
$$
\begin{aligned}
ax^2 + bx + c &= a\left( x^2 + \frac{b}{a}x \right) + c \\[4pt]
&= a\left[ \left( x + \frac{b}{2a} \right)^2 - \frac{b^2}{4a^2} \right] + c \\[4pt]
&= a\left( x + \frac{b}{2a} \right)^2 + c - \frac{b^2}{4a} .
\end{aligned}
$$
Das Quadrat $\left( x + \dfrac{b}{2a} \right)^2$ ist größer oder gleich Null und ist nur für $x = -\dfrac{b}{2a}$ wert Null. Wenn $a > 0$ der erste addiert ist also größer oder gleich Null, so $y \geq c - \dfrac{b^2}{4a}$, mit Gleichheit nur in $x = -\dfrac{b}{2a}$; wenn $a < 0$ der erste addiert ist kleiner oder gleich Null und Ungleichung stürzt sich. Zwei Punkte in derselben Entfernung $h$ von $x_V = -\dfrac{b}{2a}$, d.h $x_V + h$ und $x_V - h$, geben sie das gleiche Quadrat $h^2$, so dass sie die gleiche Ordnung haben, und deshalb ist das Diagramm symmetrisch zur Gerade $x = x_V$.
:::

Mit $V(x_V, y_V)$ wird die Identität $y = a(x - x_V)^2 + y_V$ geschrieben und verwendet, wenn der Scheitelpunkt vergeben wird. Zum Beispiel ist die Parabel von der Spitze $V(2, -1)$ und mit $a = 3$ $y = 3(x - 2)^2 - 1 = 3x^2 - 12x + 11$.
::::

:::esempio{titolo="Parabel durch drei Punkte"}
Die Parabel $y = ax^2 + bx + c$, das durch $(0, 1)$, $(1, 0)$ und $(2, 3)$ verläuft, hat Koeffizienten, die die drei Bedingungen für den gemeinsamen Durchgang erfüllen:
$$
\begin{cases}
c = 1 \\
a + b + c = 0 \\
4a + 2b + c = 3 .
\end{cases}
$$
Die Ersetzung von $c = 1$ ergibt $a + b = -1$ und $4a + 2b = 2$, das heißt $2a + b = 1$; die erste von der zweiten ist $a = 2$, dann $b = -1 - 2 = -3$. Die Parabel ist $y = 2x^2 - 3x + 1$. Drei unebene Punkte mit unterschiedlichen Axt, bestimmen nur eine Parabel mit vertikaler Achse.
:::

:::osservazione{#parabola-asse-orizzontale titolo="Parabel mit waagerechter Achse"}
Die Gleichung $x = ay^2 + by + c$ mit $a \neq 0$ erhalten Sie aus dem vorherigen Austausch der Rollen von $x$ und $y$, dann stellt es eine Parabel mit Symmetrieachse **Horizontal**: Der Scheitelpunkt hat die $y_V = -\dfrac{b}{2a}$, die Achse ist die Gerade $y = y_V$, und die Konkavität ist nach rechts gerichtet, wenn $a > 0$ und nach links, wenn $a < 0$. Diese Kurve *nicht* ist das Diagramm einer Funktion $y = f(x)$, weil, $a > 0$, bei jeder größeren Abszisse als $x_V$ zwei Punkte der Kurve (für $a < 0$ Dies geschieht bei den kleineren Abszessen von $x_V$).

Für $x = y^2 - 2y$ ist es $y_V = 1$ und $x_V = 1 - 2 = -1$, dann $V(-1, 1)$; die Schnitte mit der Achse $y$ befinden sich, indem sie $x = 0$, d.h. $y^2 - 2y = 0$, und es sind $(0, 0)$ und $(0, 2)$.

::grafico{curve="t^2-2*t,t,-1.6,3.6" uguale=1 xmin=-2 xmax=5 ymin=-2 ymax=4 punti="-1,1,pieno,V;0,0;0,2" segmenti="-2,1,5,1" titolo="Parabel $x = y^2 - 2y$ mit Scheitelpunkt $V(-1, 1)$ und gestrichelter waagerechter Achse $y = 1$"}
:::

## Der Kreis

:::definizione{#circonferenza titolo="Kreis"}
Der Kreis mit Mittelpunkt $C(x_0, y_0)$ und des Radius $r > 0$ ist der **Ort der Punkte**im Abstand von $r$ von $C$, d.h. die Gesamtheit aller Punkte der Ebene, die $r$ von $C$ sind, wobei die Formel der Entfernung auf das Quadrat angehoben wird, wird die**kanonische Gleichung**
$$
(x - x_0)^2 + (y - y_0)^2 = r^2 .
$$
Die Quadrate entwickeln, erreicht man die **Allgemeine Form**
$$
x^2 + y^2 + ax + by + c = 0 ,
$$
$a = -2x_0$, $b = -2y_0$ und $c = x_0^2 + y_0^2 - r^2$. Von der allgemeinen Form geht es zurück in die Mitte und den Radius:
$$
C\left( -\frac{a}{2},\; -\frac{b}{2} \right),
\qquad
r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c} ,
$$
*vorausgesetzt,* die Menge unter der Wurzel positiv ist. Ein allgemeiner Umfang wird durch zwei Abschnitte erkannt: $x^2$ und $y^2$ haben den gleichen Koeffizienten und der Term $xy$ kommt nicht vor.
:::

:::definizione{#completamento-dei-quadrati titolo="Quadratische Ergänzung"}
Für jeden $a \in \mathbb{R}$ gilt
$$
x^2 + ax = \left( x + \frac{a}{2} \right)^2 - \frac{a^2}{4} .
$$
Die **Vervollständigung des Quadrats** schreibt eine Gleichung zweiten Grades in kanonische Form ohne Formeln, die man sich erinnern kann: Die Terme $x$ und $y$, werden jede Gruppe ergänzt und die Konstante rechts gebracht. Es ist das Verfahren, mit dem sie sich Mitte und Radius eines Umfanges finden und durch das eine beliebige Kegelform auf ihre kanonische Form reduziert wird.
:::

:::esempio
$x^2 + y^2 - 2x - 4y + 1 = 0$. Die Quadrate $x^2 - 2x = (x - 1)^2 - 1$ und $y^2 - 4y = (y - 2)^2 - 4$ fertigen, dann wird die Gleichung
$$
(x - 1)^2 + (y - 2)^2 = 4 :
$$
eine **Umkreisung** von Zentrum $C(1, 2)$ und Radius $r = 2$. Um es zu zeichnen, wird der Mittelpunkt markiert und die vier Punkte aus dem Abstand $2$ von ihm entlang der Richtungen der Achsen markiert: $(3, 2)$, $(-1, 2)$, $(1, 4)$ und $(1, 0)$.

::grafico{curve="1+2*cos(t),2+2*sin(t),0,6.29" uguale=1 xmin=-2 xmax=4.5 ymin=-1 ymax=5 punti="1,2,pieno,C;3,2;-1,2;1,4;1,0" segmenti="1,2,3,2" etichette="1.8,2.2,r = 2" titolo="$(x - 1)^2 + (y - 2)^2 = 4$ mit Mittelpunkt $C(1, 2)$, Radius $2$ und den vier Punkten in Richtung der Koordinatenachsen"}
:::

:::attenzione
*Nicht* jede Gleichung der Form $x^2 + y^2 + ax + by + c = 0$ stellt einen Kreis dar. In $x^2 + y^2 - 2x + 6 = 0$ gibt die Fertigstellung $(x - 1)^2 + y^2 = -5$, und eine Summe von Quadraten kann nicht negativ sein, so **kein Punkt** erfüllt die Gleichung.
:::

:::osservazione{#retta-e-circonferenza titolo="Lage einer Geraden zu einem Kreis"}
Sowohl $d$ die Entfernung der Mitte von der Geraden und $r$ der Radius. Die Gerade ist
- **Sekretar** wenn $d < r$, mit zwei gemeinsamen Punkten;
- **Tant** wenn $d = r$, mit einem gemeinsamen Punkt;
- **extern** wenn $d > r$, ohne gemeinsame Punkte.

Die gleichen drei Fälle werden durch den Unterschied der Gleichung zweiten Grades erkannt, der durch die Substitution der Gleichung der Geraden in der Gleichung des Kreises entsteht: $\Delta > 0$, $\Delta = 0$, $\Delta < 0$. Der Vergleich zwischen $d$ und $r$ Es gibt nur die Position, während der Austausch auch die Koordinaten der gemeinsamen Punkte liefert. Beispielsweise wird durch die Ersetzung von $y = x + 1$ in $x^2 + y^2 = 13$ $2x^2 + 2x - 12 = 0$, d. h. $x^2 + x - 6 = 0$, mit Lösungen $x = 2$ und $x = -3$, die Gerade in den Punkten $(2, 3)$ und $(-3, -2)$ seziert.
:::

:::esempio{titolo="Tangenten mit vorgegebener Richtung"}
Die Winkel-Koeffizient-Rinten $2$ Tangente im Kreis $x^2 + y^2 = 5$, Mitte $O(0, 0)$ und Radius $\sqrt{5}$ haben Gleichung $y = 2x + q$, d.h. $2x - y + q = 0$. Die Gerade ist tangential, wenn und nur wenn die Entfernung der Mitte von der Geraden gleich dem Radius ist, dann
$$
\frac{|q|}{\sqrt{2^2 + 1^2}} = \sqrt{5}
\quad\Longrightarrow\quad
|q| = 5 ,
$$
Die beiden Tangenten sind also $y = 2x + 5$ und $y = 2x - 5$. Die Ersetzung von $y = 2x + 5$ in der Umfänggleichung ergibt $5x^2 + 20x + 20 = 0$, d.h. $(x + 2)^2 = 0$, und der Tangenspunkt ist $(-2, 1)$; ebenso berührt die andere Tangens den Kreis in $(2, -1)$.

::grafico{curve="sqrt(5)*cos(t),sqrt(5)*sin(t),0,6.29" f="2*x+5;2*x-5" legenda="y = 2x + 5;y = 2x - 5;x^2 + y^2 = 5" uguale=1 xmin=-5 xmax=5 ymin=-4 ymax=4 punti="0,0,pieno,O;-2,1,pieno,T₁;2,-1,pieno,T₂" segmenti="0,0,-2,1;0,0,2,-1" titolo="Die Tangenten $y = 2x + 5$ und $y = 2x - 5$ an den Kreis $x^2 + y^2 = 5$. Die Radien $OT_1$ und $OT_2$ stehen senkrecht auf den jeweiligen Tangenten"}
:::

## Die Ellipse

:::definizione{#ellisse titolo="Ellipse in Normalform"}
Die Ellipse in kanonische Form, mit Mittelpunkt in der Herkunft und Symmetrie Bretter auf den kartesischen Achsen, hat Gleichung
$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \qquad a, b > 0 .
$$
Die Zahlen $a$ und $b$ Es ist **Halbachsen**: Ellipse schneidet die Achse ab $x$ in **Scheitelpunkte** $(\pm a, 0)$ und die Achse $y$ auf den Scheitelpunkten $(0, \pm b)$, und das ganze Diagramm liegt im Rechteck $-a \leq x \leq a$, $-b \leq y \leq b$. Die Ellipse ist der Ort der Punkte, an dem die Summe der Entfernungen von zwei festen Punkten, den **Finden**, konstant ist; diese Angabe wird angenommen. Die Brennpunkte stehen auf der Achse der Hauptachse:

- wenn $a > b$ Brennpunkte $(\pm c, 0)$ mit $c^2 = a^2 - b^2$;
- wenn $b > a$ Brennpunkte $(0, \pm c)$ mit $c^2 = b^2 - a^2$ sind.

Die Ellipse wird mit einer ovalen Kurve, die symmetrisch zu den beiden Achsen verläuft, gekennzeichnet.
:::

:::esempio
$\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$: Die Halbachsen sind $a = 3$ und $b = 2$, die Scheitelpunkte sind $(\pm 3, 0)$ und $(0, \pm 2)$. Da $a > b$, die Brennpunkte auf der Achse $x$ stehen, folgen $c^2 = 9 - 4 = 5$ $(\pm\sqrt{5}, 0)$.

::grafico{curve="3*cos(t),2*sin(t),0,6.29" uguale=1 xmin=-4 xmax=4 ymin=-3 ymax=3 punti="3,0;-3,0;0,2;0,-2;2.236,0,vuoto,F₁;-2.236,0,vuoto,F₂" titolo="Ellipse $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ mit Scheitelpunkten $(\pm 3, 0)$ und $(0, \pm 2)$ sowie Brennpunkten $F_1$ und $F_2$ bei $(\pm\sqrt{5}, 0)$"}
:::

:::attenzione
Die Halbachsen lassen sich erst ablesen, wenn die rechte Seite $1$ beträgt. Die Ellipse $4x^2 + 9y^2 = 36$ hat *nicht* die Halbachse der Länge $2$ in $x$-Richtung und der Länge $3$ in $y$-Richtung. Einsetzen von $(2, 0)$ liefert $4 \cdot 4 = 16 \neq 36$, also liegt dieser Punkt nicht auf der Ellipse. Division durch $36$ ergibt $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$. Die Halbachsen haben daher die Längen $3$ in $x$-Richtung und $2$ in $y$-Richtung. Tatsächlich liefert $(3, 0)$ die Gleichung $4 \cdot 9 = 36$.
:::

## Die Hyperbel

:::definizione{#iperbole titolo="Hyperbel in Normalform"}
Die Hyperbel in kanonischen Form mit den Brennpunkten auf der Achse $x$ hat Gleichung
$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1, \qquad a, b > 0 .
$$
Schnitte die Achse $x$ in den Scheitelpunkten $(\pm a, 0)$ und schneiden die Achse $y$ nicht: Das Diagramm besteht aus **zwei Zweigen**, einer rechts von $x = a$ und einer links von $x = -a$. Die Brennpunkte sind $(\pm c, 0)$ mit $c^2 = a^2 + b^2$, und die Hyperbel ist der Ort der Punkte, wo die **Differential** der Entfernungen von den Brennpunkten in absoluten Werten konstant ist; diese Aussage wird angenommen. Die beiden Zweige nähern sich unabsehbar den **Asymptoten**
$$
y = \frac{b}{a}\,x, \qquad y = -\frac{b}{a}\,x .
$$
Gleichung $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = -1$ stellt eine Hyperbel mit den Brennpunkten auf der Achse $y$, den Scheitelpunkten $(0, \pm b)$ und denselben Asymptoten dar. Um eine Hyperbel zu zeichnen, ziehen Sie das Rechteck der Seiten $x = \pm a$ und $y = \pm b$, verlängert seine Diagonalen, die Asymptoten, und zeichnen die Äste von den Scheitelpunkten, um sie zu den Asymptoten.
:::

:::esempio
$\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$: Die Scheitelpunkte sind $(\pm 2, 0)$, von $c^2 = 4 + 9 = 13$ sind $(\pm\sqrt{13}, 0)$ Brennpunkte, die Asymptoten sind $y = \pm\dfrac{3}{2}x$. Die Zweige gehen durch die Spitze und gehen vom Ursprung weg und nähern sich den Asymptoten.

::grafico{curve="2/cos(t),3*tan(t),0,6.2832" uguale=1 xmin=-6.5 xmax=6.5 ymin=-6 ymax=6 segmenti="-4,-6,4,6;-4,6,4,-6;2,-3,2,3;-2,-3,-2,3;-2,3,2,3;-2,-3,2,-3" punti="2,0;-2,0;3.606,0,vuoto,F₁;-3.606,0,vuoto,F₂" titolo="Hyperbel $\dfrac{x^2}{4} - \dfrac{y^2}{9} = 1$ mit Scheitelpunkten $(\pm 2, 0)$ und Brennpunkten $(\pm\sqrt{13}, 0)$. Die Äste nähern sich den Asymptoten $y = \pm\dfrac{3}{2}x$. Diese sind die Diagonalen des Rechtecks mit den Seiten auf $x = \pm 2$ und $y = \pm 3$"}
:::

:::osservazione{#iperbole-equilatera titolo="Gleichseitige Hyperbel mit den Asymptoten als Koordinatenachsen"}
Wenn $a = b$ Asymptoten $y = \pm x$ senkrecht sind und Hyperbel **equilatar** genannt wird. $45°$ Rad, so dass die Asymptoten die kartesischen Achsen werden, hat Gleichung
$$
xy = k, \qquad k \neq 0 ,
$$
$y = \dfrac{k}{x}$; diese Tatsache wird angenommen. Für $k > 0$ liegen die Zweige im ersten und dritten Quadranten, für $k < 0$ im zweiten und vierten. Die Spitzen stehen auf der Bise der Quadranten, die die Zweige enthalten: für $xy = 4$ sind es $(2, 2)$ und $(-2, -2)$, weil $x = y$ und $x^2 = 4$. Diese Gleichung enthält den Term $xy$, also nicht die Form $A x^2 + C y^2 + D x + E y + F = 0$, die zur Erkennung von Kegeln verwendet wird; die Funktion $y = \dfrac{k}{x}$ erscheint oft in Analyse 1 als Beispiel für eine Funktion mit vertikalem Asymptoto $x = 0$ und horizontalem Asymptoto $y = 0$.

::grafico{f="4/x" legenda="xy = 4" uguale=1 xmin=-6 xmax=6 ymin=-6 ymax=6 punti="2,2,pieno;-2,-2,pieno" segmenti="-6,-6,6,6" etichette="2.3,1.6,(2, 2);-4.6,-2.4,(−2, −2)" titolo="Bei der gleichseitigen Hyperbel $xy = 4$ sind die Koordinatenachsen die Asymptoten. Die Scheitelpunkte $(2, 2)$ und $(-2, -2)$ liegen auf der gestrichelten Winkelhalbierenden $y = x$"}
:::

## Kegelschnitte erkennen

:::teorema{#riconoscere-una-conica titolo="Einen Kegelschnitt an seiner Gleichung erkennen"}
Eine Gleichung zweiter Grades in $x$ und $y$ ohne den Term $xy$,
$$
A x^2 + C y^2 + D x + E y + F = 0 ,
$$
stellt eine Kegelsägen mit Achsen dar, die parallel zu den kartesianischen Achsen stehen. Der Typ wird durch die Koeffizienten $A$ und $C$ der quadratischen Terme wie folgt ersetzt:

- Eine *nur* zwischen $A$ und $C$ unterscheidet sich von Null, und die andere Variable erscheint in ersten Grades: Parabel;
- $A = C \neq 0$: Kreis;
- $A$ und $C$ Sie haben das gleiche Vorzeichen, aber unterschiedliche Werte: Ellipse;
- $A$ und $C$ Hyperbel.

Nach Abschluss der Quadrate kann die Gleichung zu einem **Fall der Degenerierung** führen, der nicht eine der vier Kurven ist.

- Eine Quadratsumme von Null wird mit einem einzigen Punkt erfüllt; zum Beispiel gilt $(x - 1)^2 + y^2 = 0$ nur in $(1, 0)$.
- Eine Quadratsumme, die einer negativen Zahl entspricht, wird von keinem Punkt erfüllt.
- Ein Unterschied von Quadraten gleich Null ist ein Paar gerader.

Daher wird der Typ, der durch die Koeffizienten gelesen wird, nach der Kürzung bestätigt.
:::

:::esempio{titolo="Entarteter Kegelschnitt in Form eines Geradenpaars"}
In $x^2 - 4y^2 - 2x + 1 = 0$ haben die Quadrat-Koeffizienten $1$ und $-4$ entgegengesetzte Vorzeichen, so dass Sie eine Hyperbel erwarten. Die Fertigstellung gibt $(x - 1)^2 - 4y^2 = 0$, mit der rechten Seite null, und der Unterschied der Quadrate zerfällt:
$$
(x - 1 - 2y)(x - 1 + 2y) = 0 .
$$
Ein Produkt ist ungültig, wenn und nur wenn mindestens ein Faktor null ist, so dass die Gleichung das Drehmoment von geraden $y = \dfrac{x - 1}{2}$ und $y = -\dfrac{x - 1}{2}$, die in $(1, 0)$ treffen. Es sind die Asymptotiten, die $(x - 1)^2 - 4y^2 = k$ mit $k \neq 0$ Hyperbeln haben.

::grafico{f="(x-1)/2;-(x-1)/2" uguale=1 xmin=-4 xmax=6 ymin=-3 ymax=3 punti="1,0,pieno" legenda="y = \dfrac{x - 1}{2};y = -\dfrac{x - 1}{2}" titolo="Die Gleichung $x^2 - 4y^2 - 2x + 1 = 0$ beschreibt die beiden Geraden $y = \pm\dfrac{x - 1}{2}$, die sich in $(1, 0)$ schneiden"}
:::

:::teorema{#ridurre-e-disegnare titolo="In die Normalform umformen und zeichnen"}
Zum Zeichnen der Gleichung $A x^2 + C y^2 + D x + E y + F = 0$:

1. Es wird $A$ in $x$ und $C$ in $y$ ausgedrückt;
2. das Quadrat in jeder Gruppe wird vervollständigt;
3. die Konstante nach rechts führt und sich durch sie teilt, wobei die **kanonische Form** in einen Punkt $(x_0, y_0)$ zentriert wird;
4. Sie markieren Mitte und Spitze, und für die Hyperbel die Asymptoti, die in der Mitte.

Die kanonische Form ist die der vorhergehenden Abschnitte mit $x - x_0$ und $y - y_0$ anstelle von $x$ und $y$: die konische ist die kanonische **translierte**, d.h. bewegte sich um $x_0$ in die Horizontale und um $y_0$ in die Vertikale.
:::

:::esempio
$9x^2 + 4y^2 - 18x - 16y - 11 = 0$. Die Quadrate sind $9$ und $4$, das gleiche Vorzeichen und unterschiedlich, so dass die Gleichung eine **ellisse** darstellt. Zusammenstellung und Ergänzung:
$$
\begin{aligned}
9(x^2 - 2x) + 4(y^2 - 4y) - 11 &= 0 \\[4pt]
9(x - 1)^2 - 9 + 4(y - 2)^2 - 16 - 11 &= 0 \\[4pt]
9(x - 1)^2 + 4(y - 2)^2 &= 36 ,
\end{aligned}
$$
und Division durch $36$:
$$
\frac{(x - 1)^2}{4} + \frac{(y - 2)^2}{9} = 1 .
$$
Es ist eine Ellipse des Mittelpunkts $(1, 2)$ und halbachsige $2$ Länge $x$ und $3$ Länge $y$: die Scheitelpunkte sind $(3, 2)$, $(-1, 2)$, $(1, 5)$ und $(1, -1)$. Da die Haupthalbachse **vertikal** ist, sind von $c^2 = 9 - 4 = 5$ bis $(1, 2 \pm \sqrt{5})$ Brennpunkte.

::grafico{curve="1+2*cos(t),2+3*sin(t),0,6.29" uguale=1 xmin=-2.6 xmax=4.6 ymin=-1.5 ymax=5.5 segmenti="1,-1.5,1,5.5;-2.6,2,4.6,2" punti="1,2,pieno,C;3,2;-1,2;1,5;1,-1;1,4.236,vuoto,F₁;1,-0.236,vuoto,F₂" titolo="Ellipse $\dfrac{(x - 1)^2}{4} + \dfrac{(y - 2)^2}{9} = 1$ mit Mittelpunkt $C(1, 2)$. Die Brennpunkte liegen auf der senkrechten Achse $x = 1$"}
:::
