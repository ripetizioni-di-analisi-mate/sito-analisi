---
titolo: "Analytische Geometrie und Grundlagen der Trigonometrie"
sommario: "Abstände und Mittelpunkte in der kartesischen Ebene berechnen, Gleichungen von Geraden, Kreisen und Parabeln aufstellen und vergleichen und Sinus, Kosinus und Tangens am Einheitskreis und im rechtwinkligen Dreieck anwenden."
---

## Die kartesische Ebene

:::definizione{#piano-cartesiano titolo="Kartesische Ebene und Koordinaten"}
Eine **kartesische Koordinatenebene** besitzt zwei gerichtete, zueinander senkrechte Achsen, die waagerechte Achse $x$ und die senkrechte Achse $y$. Sie schneiden sich im Ursprung $O$ und haben denselben Maßstab. Jedem Punkt $P$ der Ebene entspricht ein geordnetes Zahlenpaar $(x;y)$, seine **Koordinaten**. Die Abszisse $x$ gibt die Lage der Projektion von $P$ auf die Achse $x$ an, die Ordinate $y$ die der Projektion auf die Achse $y$. Die Achsen teilen die Ebene in vier Quadranten, die rechts oben beginnend gegen den Uhrzeigersinn nummeriert werden. Der Punkt $(-3;2)$ liegt im zweiten Quadranten, denn seine Abszisse ist negativ und seine Ordinate positiv. Alle Punkte auf der Achse $x$ haben die Ordinate $0$, alle Punkte auf der Achse $y$ die Abszisse $0$.
:::

:::teorema{#distanza-due-punti titolo="Abstand zwischen zwei Punkten"}
Der Abstand zwischen den Punkten $A(x_A;y_A)$ und $B(x_B;y_B)$ ist
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} .
$$
Die Formel kommt aus dem Theorem von Pythagora: Die Strecke $AB$ ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Katheten parallel zu den Achsen, die $|x_B - x_A|$ und $|y_B - y_A|$ lang sind. Für $A(1;1)$ und $B(4;5)$ Katheten messen $3$ und $4$, also
$$
\overline{AB} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5 .
$$
Die Reihenfolge der beiden Punkte spielt keine Rolle, weil die Unterschiede quadriert sind.

::grafico{punti="1,1,pieno,A;4,5,pieno,B" linee="1,1 4,5" segmenti="1,1,4,1;4,1,4,5" etichette="2.5,0.55,3;4.35,3,4" xmin=-1 xmax=6 ymin=-1 ymax=6 uguale=1 titolo="Der Abstand zwischen $A(1;1)$ und $B(4;5)$ ist die Hypotenusenlänge eines rechtwinkligen Dreiecks mit den Katheten $3$ und $4$. Er beträgt daher $5$"}

:::

:::teorema{#punto-medio titolo="Mittelpunkt einer Strecke"}
Die Koordinaten des Mittelpunkts $M$ der Strecke mit den Endpunkten $A(x_A;y_A)$ und $B(x_B;y_B)$ sind die Durchschnittswerte der entsprechenden Endpunktkoordinaten:
$$
M\left( \frac{x_A + x_B}{2} ; \frac{y_A + y_B}{2} \right) .
$$
Der Punkt auf halber Strecke zwischen zwei Zahlen auf der Geraden ist ihr Durchschnitt, und der gleiche ist separat auf den beiden Achsen. Für $A(-2;3)$ und $B(6;-1)$ erhalten wir $M\left( \dfrac{-2 + 6}{2} ; \dfrac{3 - 1}{2} \right) = (2;1)$. Die Formel dient auch umgekehrt: Note $A$ und $M$, das andere Extrem ist $B(2x_M - x_A;\, 2y_M - y_A)$.
:::

## Die Gerade

:::definizione{#retta-esplicita titolo="Explizite Geradengleichung"}
Jede Zeile, die nicht parallel zur $y$-Achse ist, hat eine Gleichung der Form
$$
y = mx + q ,
$$
**explizite Gleichung**. Die Zahl $q$ ist die **Angegebene Ursprungsbezeichnung**, d. h. die Reihenfolge der Stelle, an der die Gerade die Achse $y$ schneidet, da $x = 0$ $y = q$ beträgt. Die Linie $y = 2x - 1$ schneidet die Achse $y$ in Punkt $(0;-1)$ ab. Die Geraden parallel zu den Achsen haben einfachere Gleichungen: $y = k$ ist die horizontale Gerade, die aus den Punkten $k$ und $x = k$ besteht, ist die vertikale Gerade, die aus den Punkten $k$ besteht.
:::

:::definizione{#coefficiente-angolare titolo="Steigung"}
Die Zahl $m$ der expliziten Gleichung ist der **Winkel-Koeffizient** und misst die Steigung der Gerade: $y$, wenn $x$ um $1$ erhöht wird. Ich nahm zwei verschiedene Punkte $(x_1;y_1)$ und $(x_2;y_2)$ der Geraden, mit $x_1 \neq x_2$,
$$
m = \frac{y_2 - y_1}{x_2 - x_1} .
$$
Die Linie $y = 2x - 1$ enthält die Punkte $(1;1)$ und $(3;5)$, und in der Tat $m = \dfrac{5 - 1}{3 - 1} = 2$.

- Wenn $m > 0$, steigt die Linie von links nach rechts.
- Wenn $m < 0$, die Linie fällt von links nach rechts.
- Wenn $m = 0$, ist die Linie horizontal.

::grafico{f="2*x-1" punti="1,1,pieno;3,5,pieno" segmenti="1,1,3,1;3,1,3,5" etichette="2,0.5,Δx = 2;3.9,3,Δy = 4" xmin=-2 xmax=5 ymin=-3 ymax=7 titolo="Auf der Geraden $y = 2x - 1$ wächst bei einer Zunahme von $x$ um $2$ die Koordinate $y$ um $4$. Die Steigung beträgt $m = \dfrac{4}{2} = 2$"}

:::

:::definizione{#retta-implicita titolo="Implizite Geradengleichung"}
Jede Zeile hat eine Gleichung der Form
$$
ax + by + c = 0 ,
$$
mit $a$ und $b$ nicht beide Null, genannt **allgemeine Form**. Diese Form umfasst vertikale Geraden, die bei $b = 0$ auftreten. Wenn $b \neq 0$, Lösen für $y$ gibt slope-intercept Form, so ist die Steigung $m = -\dfrac{a}{b}$. Die Zeile $3x - 6y + 12 = 0$ kann als $y = \dfrac{1}{2}x + 2$ und in der Tat $-\dfrac{a}{b} = -\dfrac{3}{-6} = \dfrac{1}{2}$ geschrieben werden.
:::

:::teorema{#retta-per-due-punti titolo="Gerade durch zwei Punkte"}
Zwei verschiedene Punkte gehen nur eine Gerade durch. Wenn $A(x_A;y_A)$ und $B(x_B;y_B)$ unterschiedliche horizontale Koordinaten haben, berechnen Sie zuerst die Steigung $m = \dfrac{y_B - y_A}{x_B - x_A}$ und schreiben dann die Gleichung der Linie durch $A$ mit dieser Steigung:
$$
y - y_A = m\,(x - x_A) .
$$
Die Gleichung $y - y_A = m(x - x_A)$ beschreibt die Steigungslinie $m$ bis $A$, da sie eine Gleichung ersten Grades ist und die Koordinaten von $A$ sie erfüllen. Für $A(2;1)$ und $B(4;7)$, haben wir $m = \dfrac{7 - 1}{4 - 2} = 3$, also $y - 1 = 3(x - 2)$, oder $y = 3x - 5$. Zur Kontrolle, Ersatz $x = 4$ gibt $y = 7$, die vertikale Koordinaten von $B$.
:::

:::osservazione{#appartenenza-retta titolo="Zugehörigkeit eines Punkts zu einer Geraden"}
Ein Punkt gehört zu einer Gerade, wenn und nur, wenn seine Koordinaten die Gleichung der Geraden erfüllen. Punkt $P(2;1)$ gehört zu Zeile $3x - y - 5 = 0$, da $3 \cdot 2 - 1 - 5 = 0$ nicht zu Ziffer $Q(1;1)$ gehört, weil $3 \cdot 1 - 1 - 5 = -3 \neq 0$. In den Quizen erlaubt diese Steuerung, Gleichungen, die nicht durch einen bekannten Punkt gehen, in wenigen Sekunden zu verwerfen.
:::

## Parallele und senkrechte Geraden und Schnittpunkte

:::teorema{#rette-parallele-perpendicolari titolo="Parallele und senkrechte Geraden"}
$y = m_1 x + q_1$ und $y = m_2 x + q_2$ sollen zwei nichtvertikale Geraden sein.

- Die Linien sind **parallel** wenn und nur wenn $m_1 = m_2$.
- Die Linien sind **senkrecht**, wenn und nur wenn $m_1 \cdot m_2 = -1$, oder äquivalent, $m_2 = -\dfrac{1}{m_1}$.

Zwei parallele Geraden haben die gleiche Steigung. Für die Rechtschaffenheit, indem das Dreieck, das $1$ und $m_1$ quer kathetiert hat, in einen rechten Winkel gedreht wird, wird der horizontale Kathete $-m_1$ und der vertikale $1$, so dass die Steigung $-\dfrac{1}{m_1}$ wird. Die Geraden $y = 2x + 1$ und $y = 2x - 3$ sind parallel, während die Gerade $y = -\dfrac{1}{2}x + 1$ senkrecht zu beiden ist, weil $2 \cdot \left( -\dfrac{1}{2} \right) = -1$.

::grafico{f="2*x+1;2*x-3;-0.5*x+1" legenda="y = 2x + 1;y = 2x - 3;y = -\dfrac{1}{2}x + 1" xmin=-4 xmax=5 ymin=-4 ymax=5 uguale=1 titolo="Die Geraden $y = 2x + 1$ und $y = 2x - 3$ sind parallel. Die Gerade $y = -\dfrac{1}{2}x + 1$ steht senkrecht auf beiden"}

:::

:::esempio{titolo="Parallele und Senkrechte durch einen Punkt"}
Die Linie parallel zu $y = 3x + 2$ bis $P(1;-1)$ hat Steigung $3$, also ist ihre Gleichung $y + 1 = 3(x - 1)$, oder $y = 3x - 4$. Die Linie senkrecht zu $y = 3x + 2$ durch den gleichen Punkt hat Steigung $-\dfrac{1}{3}$, so dass seine Gleichung ist
$$
y + 1 = -\frac{1}{3}(x - 1)
\iff
y = -\frac{1}{3}x - \frac{2}{3} .
$$
:::

:::teorema{#intersezione-rette titolo="Schnitt zweier Geraden"}
Die Koordinaten des zwei geraden Punktes entsprechen beiden Gleichungen, so dass das System der beiden Gleichungen gelöst wird. Für die geraden $y = 2x + 1$ und $x + y = 7$:
$$
\begin{cases}
y = 2x + 1 \\
x + y = 7
\end{cases}
\iff
\begin{cases}
y = 2x + 1 \\
x + 2x + 1 = 7
\end{cases}
\iff
\begin{cases}
x = 2 \\
y = 5
\end{cases}
$$
Die Geraden schneiden sich also im Punkt $(2;5)$. Sind die beiden Geraden parallel und verschieden, so hat das Gleichungssystem keine Lösung. Fallen sie zusammen, hat es unendlich viele Lösungen. Wie man Gleichungssysteme löst, ist im Kapitel über Gleichungen, Ungleichungen und Gleichungssysteme beschrieben.
:::

:::esempio{titolo="Gewinnschwelle bei gleichen Erlösen und Kosten"}
Ein Unternehmen verkauft ein Produkt für $15$ Euro pro Stück und hat feste Kosten von $200$ Euro plus $10$ Euro pro Stück. Mit $q$ Stück ist der Ertrag $R = 15q$ und die Kosten $C = 10q + 200$: sie sind zwei gerade in der Ebene mit $q$ in der Abszisse und die Euro in Ordnung. Der **Spezifische Punkt** ist ihre Schnittlinie, also $15q = 10q + 200$ und $q = 40$ mit einem Ertrag von $600$ Euro. Für $q > 40$ liegt die Einnahmen- und Ausgabensteuer höher als die Kosten, also ist das Unternehmen im Gewinn.

::grafico{f="15*x+0*sqrt(x);10*x+200+0*sqrt(x)" punti="40,600,pieno" segmenti="40,0,40,600" nomi="q,€" legenda="R = 15q;C = 10q + 200" xmin=-10 xmax=90 ymin=-100 ymax=900 titolo="Erlös- und Kostengerade schneiden sich im Gewinnschwellenpunkt $(40;600)$"}

:::

## Die Kreislinie

:::definizione{#equazione-circonferenza titolo="Kreisgleichung"}
Der **Kreis** mit Zentrum $C(\alpha;\beta)$ und Radius $r > 0$ ist die Punktemenge in der Ebene in der Entfernung $r$ von $C$. Bei der Entfernungsformel liegt ein Punkt $(x;y)$ auf dem Kreis, wenn und nur wenn
$$
(x - \alpha)^2 + (y - \beta)^2 = r^2 .
$$
Die Quadrate erweitern gibt die Form
$$
x^2 + y^2 + ax + by + c = 0 ,
\qquad
a = -2\alpha, \quad b = -2\beta, \quad c = \alpha^2 + \beta^2 - r^2 .
$$
Der Kreis mit Zentrum $(2;1)$ und Radius $3$ hat die Gleichung $(x - 2)^2 + (y - 1)^2 = 9$, oder $x^2 + y^2 - 4x - 2y - 4 = 0$. Der Kreis zentriert am Ursprung mit Radius $r$ hat Gleichung $x^2 + y^2 = r^2$.
:::

:::teorema{#centro-raggio titolo="Mittelpunkt und Radius aus der Gleichung"}
In Anbetracht der Gleichung $x^2 + y^2 + ax + by + c = 0$ sind die Mitte und der Radius
$$
C\left( -\frac{a}{2} ; -\frac{b}{2} \right),
\qquad
r = \sqrt{\frac{a^2}{4} + \frac{b^2}{4} - c} ,
$$
vorausgesetzt, der Ausdruck unter der Quadratwurzel ist positiv. Diese Formeln folgen durch die Lösung der Beziehungen zwischen $a$, $b$, $c$ und $\alpha$, $\beta$, $r$ in umgekehrter. Für $x^2 + y^2 - 4x - 2y - 4 = 0$ haben wir $a = -4$ und $b = -2$, also ist das Zentrum $(2;1)$ und der Radius $\sqrt{4 + 1 + 4} = 3$. Da der konstante Term $-4$ ist, fügen wir *add* $4$ unter der Quadratwurzel hinzu.

::grafico{curve="2+3*cos(t),1+3*sin(t),0,6.29" punti="2,1,pieno,C" segmenti="2,1,5,1" etichette="3.5,1.35,r = 3" legenda="0" xmin=-3 xmax=7 ymin=-3 ymax=5 uguale=1 titolo="Der Kreis $x^2 + y^2 - 4x - 2y - 4 = 0$ hat den Mittelpunkt $C(2;1)$ und den Radius $3$"}

:::

:::attenzione
Eine Gleichung der Form $x^2 + y^2 + ax + by + c = 0$ stellt nur einen Kreis dar, wenn $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$. Die Gleichung $x^2 + y^2 - 2x + 4y + 10 = 0$ gibt $1 + 4 - 10 = -5 < 0$, also ist sie nicht von einem Punkt des Plans erfüllt. Die Koeffizienten von $x^2$ und $y^2$ müssen gleich sein: Die Gleichung $x^2 + 2y^2 = 4$ stellt keinen Umfang dar.
:::

:::osservazione{#appartenenza-circonferenza titolo="Lage eines Punkts relativ zum Kreis"}
Ein Punkt $P$ gehört zum Umfang, wenn seine Koordinaten der Gleichung entsprechen. Wenn sie nicht erfüllt werden, wird der Abstand von $P$ zur Mitte mit dem Radius verglichen: der Punkt ist **innen**wenn der Abstand kleiner als $r$,**außen** ist, wenn er größer ist. Mit der Gleichung in Form $x^2 + y^2 + ax + by + c = 0$ müssen die Koordinaten im ersten Mitglied ersetzt werden, das für die inneren und die äußeren Punkte negativ ist. Für $x^2 + y^2 - 4x - 2y - 4 = 0$ gibt Punkt $(5;1)$ $25 + 1 - 20 - 2 - 4 = 0$ und gehört zum Umfang; Punkt $(4;3)$ gibt $16 + 9 - 16 - 6 - 4 = -1 < 0$ und ist innen.
:::

:::teorema{#retta-circonferenza titolo="Lage einer Geraden relativ zum Kreis"}
Sowohl $d$ die Entfernung der Mitte von der Geraden und $r$ der Radius.

- Wenn $d < r$, die Linie ist ein **secant** und trifft den Kreis an zwei Punkten.
- Wenn $d = r$, die Linie ist ein **Tangent** und hat genau einen Punkt im gleichen mit dem Kreis.
- Wenn $d > r$, die Linie ist **außerhalb des Kreises** und hat keine Punkte gemeinsam mit ihm.

Der Abstand von der Geraden $(x_0;y_0)$ zur Geraden $ax + by + c = 0$ beträgt $d = \dfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$. Für den Umfang $x^2 + y^2 = 25$ und die Gerade $3x + 4y - 25 = 0$ ist $d = \dfrac{|-25|}{\sqrt{9 + 16}} = 5 = r$, also ist die Gerade tangential. Alternativ ersetzt man die $y$ der Geraden in der Größengleichung: Die Gleichung zweiten Grades, die man erhält, hat zwei Lösungen, eine oder keine Sekunde, ob die Gerade sezierend, tangential oder außen ist.

::grafico{curve="2*cos(t),2*sin(t),0,6.29" f="1+0*x;2+0*x;3+0*x" legenda="y = 1;y = 2;y = 3" punti="0,0,pieno,O" xmin=-4 xmax=4 ymin=-3 ymax=4 uguale=1 titolo="Für den Kreis $x^2 + y^2 = 4$ ist die Gerade $y = 1$ eine Sekante, die Gerade $y = 2$ eine Tangente und die Gerade $y = 3$ eine Passante"}

:::

:::esempio{titolo="Schnittpunkte einer Geraden mit einem Kreis"}
Um die gemeinsamen Punkte des Kreises $x^2 + y^2 = 4$ und der Linie $y = x + 2$ zu finden, ersetzen Sie $y$ in die erste Gleichung:
$$
x^2 + (x + 2)^2 = 4
\iff
2x^2 + 4x = 0
\iff
2x\,(x + 2) = 0 .
$$
Die Lösungen sind $x = 0$ und $x = -2$, also ist die Linie eine Sekante und die gemeinsamen Punkte sind $(0;2)$ und $(-2;0)$.
:::

## Die Parabel

:::definizione{#parabola titolo="Parabel mit senkrechter Achse"}
Der Graph von $y = ax^2 + bx + c$, mit $a \neq 0$, ist eine **Parabel**, deren Achse parallel zur $y$-Achse ist. Das Zeichen $a$ bestimmt seine **Konkavität**.

- Wenn $a > 0$, die Parabel nach oben öffnet und sein Scheitel ist sein tiefster Punkt.
- Wenn $a < 0$, die Parabel nach unten öffnet und sein Wirbel ist sein höchster Punkt.

Je größer $|a|$ ist, desto schmaler ist die Parabel. Der bekannte Begriff $c$ ist die Reihenfolge des Punktes, an dem die Parabel die Achse $y$ schneidet, weil $x = 0$ $y = c$ ist.
:::

:::teorema{#vertice-parabola titolo="Scheitelpunkt und Achse der Parabel"}
Die Parabel $y = ax^2 + bx + c$ hat die Linie $x = -\dfrac{b}{2a}$, und der Höhepunkt ist der Punkt der Achse, die auf der Parabel steht:
$$
V\left( -\frac{b}{2a} ; -\frac{\Delta}{4a} \right),
\qquad
\Delta = b^2 - 4ac .
$$
Wenn die Parabel die $x$-Achse an zwei Punkten überquert, liegt ihre Symmetrieachse halb zwischen ihnen, und der Durchschnitt der Lösungen von $ax^2 + bx + c = 0$ beträgt $\dfrac{x_1 + x_2}{2} = -\dfrac{b}{2a}$. Wir können auch die vertikale Koordinaten des Scheitelpunkts finden, indem wir seine horizontale Koordinaten in die Gleichung ersetzen. Für $y = x^2 - 4x + 3$ ist die Achse $x = 2$ und der Scheitelpunkt $(2;-1)$, weil $4 - 8 + 3 = -1$.
:::

:::teorema{#intersezioni-parabola titolo="Achsenschnittpunkte der Parabel"}
Die Parabel $y = ax^2 + bx + c$ kreuzt die $y$-Achse bei $(0;c)$. An Punkten, an denen sie die $x$-Achse trifft, beträgt die vertikale Koordinaten $0$, die horizontalen Koordinaten also die Lösungen von $ax^2 + bx + c = 0$.

- Wenn $\Delta > 0$, die Parabel die $x$-Achse an zwei Punkten überquert.
- Wenn $\Delta = 0$, die Parabel ist Tangente auf die $x$-Achse an seinem Scheitel.
- Wenn $\Delta < 0$, die Parabel nie die $x$-Achse trifft.

Für $y = x^2 - 4x + 3$ ist es $\Delta = 16 - 12 = 4 > 0$, und die Lösungen von $x^2 - 4x + 3 = 0$ sind $1$ und $3$; daher geht die Parabel durch $(1;0)$, $(3;0)$ und $(0;3)$. Diese Grafik ist auch das Werkzeug, um das Zeichen des Trinoms in den Ungleichungen zweiter Grades zu untersuchen, die im Kapitel über Gleichungen, Ungleichungen und Systeme behandelt werden.

::grafico{f="x^2-4*x+3" punti="2,-1,pieno,V;1,0,pieno;3,0,pieno;0,3,pieno" segmenti="2,-2,2,6" legenda="y = x^2 - 4x + 3" xmin=-2 xmax=6 ymin=-2 ymax=6 uguale=1 titolo="Parabel $y = x^2 - 4x + 3$ mit Scheitelpunkt $V(2;-1)$, Achse $x = 2$ und Schnittpunkten $(1;0)$, $(3;0)$ und $(0;3)$"}

:::

:::esempio{titolo="Schnittpunkte einer Parabel mit einer Geraden"}
Um die gemeinsamen Punkte der Parabola $y = x^2 - 4x + 3$ und der Linie $y = x - 1$ zu finden, setzen Sie die beiden Ausdrücke für $y$ gleich:
$$
x^2 - 4x + 3 = x - 1
\iff
x^2 - 5x + 4 = 0
\iff
x = 1 \;\vee\; x = 4 .
$$
Die bestellten Zahlen werden auf der Geraden berechnet, die einfacher ist: die Punkte sind $(1;0)$ und $(4;3)$. Wenn die Lösungsgleichung $\Delta = 0$ hätte, wäre die Gerade tangential zur Parabel; mit $\Delta < 0$ gäbe es keine gemeinsamen Punkte.
:::

## Winkel und Einheitskreis

:::definizione{#radianti titolo="Winkel im Grad- und Bogenmaß"}
Ein Winkel wird in **Grad**, mit einem Winkel von $360^\circ$ oder in **Radianter** gemessen. Ein Radiant ist der Winkel in der Mitte eines Umfangs, der einen Bogen so lang wie der Radius unterwirft; der Winkel um $2\pi$ Radianti misst, weil der Umfang $2\pi r$ lang ist. Also $180^\circ$ entsprechen $\pi$ Radianten und
$$
x_{\text{rad}} = x^\circ \cdot \frac{\pi}{180} ,
\qquad
x^\circ = x_{\text{rad}} \cdot \frac{180}{\pi} .
$$
Zum Beispiel $60^\circ = \dfrac{60\,\pi}{180} = \dfrac{\pi}{3}$ und $\dfrac{3\pi}{4} = \dfrac{3 \cdot 180^\circ}{4} = 135^\circ$. Die häufigsten Winkel sind $30^\circ = \dfrac{\pi}{6}$, $45^\circ = \dfrac{\pi}{4}$ und $90^\circ = \dfrac{\pi}{2}$.
:::

:::definizione{#seno-coseno titolo="Sinus, Kosinus und Tangens"}
Die **Trigonometrische Umgebung** ist der Umfang der Mitte der Herkunft und Radius $1$. Ein Winkel $x$ wird von der positiven Halbachse der $x$ im Uhrzeigersinn aus gezeichnet; die zweite Seite trifft den Umfang an einem Punkt $P$.

- Der **Kosinus** von $x$, geschrieben $\cos x$, ist die horizontale Koordinaten von $P$.
- Der **Bus** von $x$, $\sin x$, ist die Ordnung von $P$.
- Die **tangent** von $x$ ist $\tan x = \dfrac{\sin x}{\cos x}$, definiert als $\cos x \neq 0$, d.h. für $x \neq 90^\circ + k \cdot 180^\circ$ mit $k$ Ganzen.

Da $P$ auf einem Radius von $1$, Sinus und Kosinus liegt, liegen immer zwischen $-1$ und $1$. Der Tangens ist die Steigung der Geraden $OP$, weil sie die vertikale Koordinaten von $P$ durch ihre horizontale Koordinaten geteilt ist. So ergibt die Linie $y = x$, deren Neigung $m = 1$ beträgt, mit der $x$-Achse $45^\circ$ und $\tan 45^\circ = 1$ einen Winkel.

::grafico{curve="cos(t),sin(t),0,6.29" punti="0.866,0.5,pieno,P" vettori="0,0,0.866,0.5" segmenti="0.866,0,0.866,0.5" etichette="0.43,-0.15,cos x;1.12,0.25,sin x;0.3,0.06,x" legenda="0" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 titolo="Auf dem Einheitskreis hat der Punkt $P$ zum Winkel $x = 30^\circ$ die Abszisse $\cos x = \dfrac{\sqrt{3}}{2}$ und die Ordinate $\sin x = \dfrac{1}{2}$"}

:::

:::osservazione{#segni-quadranti titolo="Vorzeichen in den vier Quadranten"}
Das Zeichen Sinus und Kosinus ist das Zeichen der Koordinaten von $P$, also hängt es vom Zifferblatt ab, in das die zweite Ecke fällt; das Zeichen der Tangente ist das Zeichen des Quotienten.

- Im ersten Quadranten sind $0^\circ < x < 90^\circ$ Sinus, Kosinus und Tangens positiv.
- Im zweiten Quadranten, $90^\circ < x < 180^\circ$, ist Sinus positiv, während Kosinus und Tangens negativ sind.
- Im dritten Quadranten sind $180^\circ < x < 270^\circ$ Sinus und Kosinus negativ, während Tangente positiv ist.
- Im vierten Quadranten ist $270^\circ < x < 360^\circ$ Kosinus positiv, während Sinus und Tangente negativ sind.

Der Winkel von $150^\circ$ liegt im zweiten Quadranten und sein Punkt $P$ ist symmetrisch zur Achse $y$ des Schwerpunkts $30^\circ$, also $\sin 150^\circ = \dfrac{1}{2}$ und $\cos 150^\circ = -\dfrac{\sqrt{3}}{2}$.
:::

## Besondere Funktionswerte und Grundidentität

:::teorema{#valori-notevoli titolo="Besondere Werte"}
Für die häufigsten Winkel haben Sinus, Kosinus und Tangens die folgenden Werte:
$$
\begin{array}{c|ccccc}
x & 0^\circ & 30^\circ & 45^\circ & 60^\circ & 90^\circ \\[2pt]
\hline
 & 0 & \frac{\pi}{6} & \frac{\pi}{4} & \frac{\pi}{3} & \frac{\pi}{2} \\[4pt]
\sin x & 0 & \frac{1}{2} & \frac{\sqrt{2}}{2} & \frac{\sqrt{3}}{2} & 1 \\[4pt]
\cos x & 1 & \frac{\sqrt{3}}{2} & \frac{\sqrt{2}}{2} & \frac{1}{2} & 0 \\[4pt]
\tan x & 0 & \frac{\sqrt{3}}{3} & 1 & \sqrt{3} & \text{nicht definiert}
\end{array}
$$
Die Werte für $30^\circ$ und $60^\circ$ kommen aus dem gleichseitigen Dreieck der Seite $1$ in der Mitte von der Höhe geschnitten, die Katheten $\dfrac{1}{2}$ und $\dfrac{\sqrt{3}}{2}$; die $45^\circ$ vom Quadrat der Seite $1$ von der Diagonale geschnitten. Der Sinus wächst von $0$ zu $1$ und der Kosinus wiederholt die gleichen Werte in umgekehrter Reihenfolge, weil $\cos x = \sin(90^\circ - x)$.
:::

::::teorema{#relazione-fondamentale titolo="Grundbeziehung"}
Für jeden Winkel $x$ haben wir
$$
\sin^2 x + \cos^2 x = 1 .
$$
Der Bericht ermöglicht es, der Kosinus zu gewinnen, indem man den Sinus kennt, und umgekehrt, wenn nicht das Zeichen, das man mit dem Zifferblatt wählt. Wenn $\sin x = \dfrac{4}{5}$ und $x$ Das ist im ersten Quadranten $\cos^2 x = 1 - \dfrac{16}{25} = \dfrac{9}{25}$ und $\cos x = \dfrac{3}{5}$; wenn Sie stattdessen $x$ Er ist im zweiten Quadranten. $\cos x = -\dfrac{3}{5}$.

:::dimostrazione
Der Punkt $P(\cos x;\sin x)$ liegt auf dem Einheitskreis, dessen Gleichung $x^2 + y^2 = 1$ ist. Die Ersetzung der Koordinaten von $P$ ergibt $\cos^2 x + \sin^2 x = 1$.
:::
::::

## Das rechtwinklige Dreieck

:::teorema{#triangolo-rettangolo titolo="Berechnungen im rechtwinkligen Dreieck"}
In einem rechtwinkligen Dreieck mit Hypotenuse $i$, lassen $\alpha$ einer der akuten Winkel sein. Dann gilt

- die Kathete gegenüber $\alpha$ ist $i \cdot \sin\alpha$,
- Die Kathete neben $\alpha$ ist $i \cdot \cos\alpha$,
- Die Gegenkathete entspricht dem benachbarten Bein, multipliziert mit $\tan\alpha$.

Die Berichte folgen dem trigonometrischen Umfang: Vergrößerung eines Faktors $i$ das Dreieck, bestehend aus $O$, von $P$ und der Projektion von $P$ auf der Achse $x$, die Hypotenuse geht von $1$ zu $i$ und Katheten von $\cos\alpha$ und $\sin\alpha$ zu $i\cos\alpha$ und $i\sin\alpha$. **Ein rechtwinkliges Dreieck zu lösen** bedeutet, dass es seitlich und an zwei Stellen, von denen mindestens eines eine Seite ist, zu finden ist. Mit hypotenusa $8$ und einem Winkel von $60^\circ$ ist der andere Kathete $8 \cdot \dfrac{\sqrt{3}}{2} = 4\sqrt{3}$ und der angrenzende $8 \cdot \dfrac{1}{2} = 4$; der andere spitze Winkel misst $90^\circ - 60^\circ = 30^\circ$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,6.93" etichette="2,-0.5,4;4.9,3.46,4√3;1.3,3.9,8;0.75,0.35,60°" xmin=-1 xmax=6 ymin=-1 ymax=7.5 titolo="Rechtwinkliges Dreieck mit Hypotenuse $8$ und einem Winkel von $60^\circ$. Die Ankathete misst $8 \cos 60^\circ = 4$, die Gegenkathete $8 \sin 60^\circ = 4\sqrt{3}$"}

:::

:::esempio{titolo="Steigung einer Rampe"}
Eine $5$ m lange Rampe übersteigt einen Höhenunterschied von $3$ m. Der Winkel $\alpha$, der mit dem Boden geformt wird, hat $\sin\alpha = \dfrac{3}{5}$, und für der Satz von Pythagoras ist seine Projektion auf dem Boden $\sqrt{25 - 9} = 4$ m lang. Also $\cos\alpha = \dfrac{4}{5}$ und $\tan\alpha = \dfrac{3}{4}$. Tangente ist die Steigung der Rampe: Der Höhenunterschied beträgt $0{,}75$ m pro Meter horizontal, d. h. eine Steigung von $75\%$.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#metodi-rapidi titolo="Antwortmöglichkeiten schnell prüfen"}
Viele analytische Geometrie Fragen können durch die Überprüfung der Antwort Entscheidungen ohne Wiederholung der gesamten Berechnung gelöst werden.

- **Ersetzen Sie einen Punkt.** Wenn eine Linie, Kreis oder Parabel durch einen bestimmten Punkt gehen muss, ausschließen Sie jede Gleichung, die die Koordinaten des Punktes nicht erfüllen. Für die Strecke bis $(1;3)$ und $(3;7)$ ist $y = 2x + 3$ ausgeschlossen, weil sie bei $x = 1$ $5$ ergibt.
- **Lesen Sie die Zeichen**: eine Linie, die $m > 0$; eine Parabel mit dem oberen Gipfel hat $a < 0$; die Mitte des Umfanges hat Zeichenkoordinaten, die den Koeffizienten $a$ und $b$ der Gleichung entgegengesetzt sind.
- **Die Pythagorik-Terre erinnern**: die Unterschiede in den Koordinaten $3$ und $4$ Distanz $5$, $6$ und $8$ Schaden $10$, $5$ und $12$ Schaden $13$.
- **Verwenden Sie die Wertegrenzen**: Sinus und Kosinus liegen zwischen $-1$ und $1$, so dass ein Wert wie $\dfrac{4}{3}$ sofort verworfen wird; das Zeichen wird mit dem Zifferblatt gewählt.
- **Die Wurzeln skalieren**: $\sqrt{2} \approx 1{,}41$ und $\sqrt{3} \approx 1{,}73$, so dass ein Kathete $5\sqrt{3}$ ungefähr $8{,}7$ wert ist und kleiner als die Hypotenuse bleiben muss.

Falsche Antworten ergeben sich oft aus dem Wechsel eines Zeichens (in der Mitte eines Kreises oder durch Verwendung von $\dfrac{1}{m}$ statt $-\dfrac{1}{m}$ für eine senkrechte Linie), dem Weglassen einer Quadratwurzel (Konfusierung des Radius und seines Quadrats), oder dem Wechseln von Sinus und Kosinus.
:::
