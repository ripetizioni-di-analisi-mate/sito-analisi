---
titolo: "Bewegungen in der Ebene"
sommario: "Orts- und Geschwindigkeitskomponenten, Würfe im Vakuum, Bahnkurven und Beschleunigung bei Kreisbewegungen."
---

## Bewegung in zwei Dimensionen beschreiben

:::definizione{#componenti-moto titolo="Ort, Geschwindigkeit und Beschleunigung in der Ebene"}
Bei einem **Massenpunkt** interessiert uns nur seine Position, weil seine Abmessungen im Vergleich zu den zurückgelegten Strecken klein sind. In der Ebene legen wir zwei senkrecht aufeinander stehende Achsen fest. Die $x$-Achse verläuft waagerecht nach rechts, die $y$-Achse senkrecht nach oben. Die Lage des Punkts ist durch zwei **Koordinaten** gegeben, die Abszisse $x$ und die Ordinate $y$. Während der Bewegung hängen beide von derselben Zeit $t$ ab. Die Funktionen $x(t)$ und $y(t)$ heißen **Ort-Zeit-Gesetze**. Zu jedem Zeitpunkt $t$ gibt das Paar $(x(t),y(t))$ an, wo sich der Körper befindet. Für $x(t)=2t$ und $y(t)=t^2$ befindet sich der Körper beispielsweise zum Zeitpunkt $t=1\,\mathrm s$ im Punkt $(2\,;1)\,\mathrm m$.

Die **Trajektorie** ist die Kurve, die durch alle Punkte gebildet wird, die der Körper durchläuft. Es wird durch Beseitigung $t$ gewonnen. Dazu wird eine Positionsgleichung für $t$ gelöst und das Ergebnis in die andere ersetzt. Die Bahnkurve allein sagt weder, in welchem Moment der Körper jeden Punkt passiert noch welche Art und Weise er entlang der Kurve reist.

Die **Geschwindigkeit** ist ein Vektor, d. h. eine Größe mit einem Modul (die Länge des Pfeils), einer Richtung und einer Vers. Seine **Komponenten** $v_x$ und $v_y$ sagen, wie schnell $x$ und $y$ ändern. Das Symbol $\Delta$ (delta) bezeichnet die Änderung einer Menge: $\Delta x$ ist die letzte Abszisse minus die erste. Der Vektor, der von der Ausgangsposition zum Endwert geht, wird **verlagerung** genannt und hat Komponenten $\Delta x$ und $\Delta y$. Über einen Zeitraum von $\Delta t$ Berichte $\dfrac{\Delta x}{\Delta t}$ und $\dfrac{\Delta y}{\Delta t}$ sind die Bestandteile der **mittlere Geschwindigkeit**, d.h. der Bewegungsrichtung geteilt durch $\Delta t$. In kürzeren und kürzeren Intervallen werden dieselben Verhältnisse zu den momentanen **Slopes** der beiden Positionsgleichungen, d.h. den Komponenten $v_x$ und $v_y$ der Geschwindigkeit in diesem Moment. Die Geschwindigkeit ist **tangent** zur Bahn, d.h. sie liegt entlang der Linie, die die Kurve an diesem Punkt berührt und in Bewegungrichtung zeigt. Das hält an Punkten, an denen die Kurve keine Ecken hat und die Geschwindigkeit nicht Null ist.

Die beiden Komponenten sind senkrecht, so dass den Betrag der Geschwindigkeit mit Pythagoras' Theorem gefunden wird. Diese Größe wird **Geschwindigkeit** genannt:
$$
v=\sqrt{v_x^2+v_y^2}.
$$
Von $v_x=6\,\mathrm{m/s}$ und $v_y=-8\,\mathrm{m/s}$ finden wir $v=\sqrt{36+64}\,\mathrm{m/s}=\sqrt{100}\,\mathrm{m/s}=10\,\mathrm{m/s}$. Das Vorzeichen $v_x$ zeigt, dass der Pfeil nach rechts zeigt, und das Zeichen $v_y$, dass er nach unten zeigt. Die Zugabe von $6$ und $-8$ würde Beiträge entlang senkrechter Achsen mischen. Die **mittlere Geschwindigkeit** Auf einer Strecke ist die Länge der Strecke durch die Dauer geteilt. Es ist größer als die Größe der Durchschnittsgeschwindigkeit, wenn der Pfad kein gerades Segment ist, das immer in die gleiche Richtung gefahren wird.

Die **Beschleunigung** ist die Vektorvariation der Geschwindigkeit im Laufe der Zeit. Über ein Intervall $\Delta t$ wird die **durchschnittliche Beschleunigung** nach Bauteilen berechnet:
$$
\vec a_m=\left(\frac{\Delta v_x}{\Delta t}\,;\frac{\Delta v_y}{\Delta t}\right).
$$
Wenn in $0{,}5\,\mathrm s$ die Geschwindigkeit von $(4\,;0)\,\mathrm{m/s}$ auf $(4\,;-5)\,\mathrm{m/s}$, es $\Delta v_x=0$ und $\Delta v_y=-5\,\mathrm{m/s}$, dann $\vec a_m=(0\,;-10)\,\mathrm{m/s^2}$, vertikal und nach unten.

Eine Geschwindigkeit kann sich in der Größenordnung, in Richtung oder beides ändern. Der Teil der Beschleunigung, der parallel zur Geschwindigkeit, die **tangential-Komponente** genannt wird, ändert die Geschwindigkeit. Der Teil senkrecht zur Geschwindigkeit, genannt **normale Komponente**, ändert die Richtung. Bewegung bei konstanter Geschwindigkeit kann daher eine Beschleunigung von nicht Null haben, wie wenn ein Teilchen einem Kreis folgt. Bei einem Projektilstart ohne Luftwiderstand ist die Beschleunigung stattdessen vertikal, nach unten und konstant in Bodennähe.
:::

:::osservazione{titolo="Einen Winkel und eine Projektion ablesen"}
Der Winkel $\theta$ (Theta) einer Geschwindigkeit wird von der positiven $x$ Halbachse gemessen und als positiv gegen den Uhrzeigersinn genommen. Das Verhältnis $\dfrac{v_y}{v_x}$ ist die Tangente von $\theta$, so dass der Winkel mit der Funktion $\arctan$ (Arktangente) gefunden wird, die den Winkel mit einer gegebenen Tangente zurückgibt. Für die Geschwindigkeit $(6\,;-8)\,\mathrm{m/s}$ ist der Winkel
$$
\theta=\arctan\left(\frac{-8}{6}\right)=-\arctan\left(\frac{8}{6}\right)\simeq-53^\circ.
$$
Der negative Winkel wird im Uhrzeigersinn gemessen, so dass er mit den positiven horizontalen und negativen vertikalen Komponenten übereinstimmt.

Ein **Verser** ist ein Vektor des Betrags $1$, das nur eine Richtung und eine Verse anzeigt. Der Vektor $\hat e=\left(\dfrac35\,;\dfrac45\right)$ ist ein Einheitsvektor, weil $\dfrac{9}{25}+\dfrac{16}{25}=1$. Eine Kamera, die mit $\hat e$ ausgerichtet ist, liest die Komponente der Geschwindigkeit entlang dieser Richtung, d.h. die Projektion des Pfeils $\vec v$ auf die Gerade von $\hat e$. Jede Geschwindigkeitskomponente wird mit der passenden Komponente des Einheitsvektors multipliziert und die beiden Produkte werden hinzugefügt. Diese Operation wird als **dot Produkt** bezeichnet und mit einem Punkt geschrieben:
$$
\vec v\cdot\hat e=\left(6\cdot\frac35-8\cdot\frac45\right)\,\mathrm{m/s}=\left(\frac{18}{5}-\frac{32}{5}\right)\,\mathrm{m/s}=-2{,}8\,\mathrm{m/s}.
$$
Das Minuszeichen bedeutet, dass die Projektion sich gegenüber $\hat e$ bewegt.
:::

:::esempio{titolo="Dieselbe Bahn bei unterschiedlichem Tempo"}
Zwei idealisierte Trolleys folgen $A(t)=(2t\,;t^2)$ und $B(t)=(4t\,;4t^2)$ in SI-Einheiten (Internationales System: Längen in Metern, mal in Sekunden), für $t\geq0$. Für A, $x=2t$ ergibt $t=\dfrac{x}{2}$, und die Gleichung für $y$ wird $y=\left(\dfrac x2\right)^2=\dfrac{x^2}{4}$. Für B, $x=4t$ gibt $t=\dfrac{x}{4}$, und wir erhalten $y=4\left(\dfrac x4\right)^2=\dfrac{4x^2}{16}=\dfrac{x^2}{4}$. Beide Berechnungen geben daher $y=\dfrac{x^2}{4}$ für $x\geq0$ einen Parabel. Der Punkt $P=(2\,;1)\,\mathrm m$ liegt auf der Kurve. Ein erreicht es, wenn $2t=2$, das heißt, nach einer Sekunde, und B, wenn $4t=2$, das ist nach einer halben Sekunde.

Die Geschwindigkeitskomponenten sind die momentanen Steigungen von $x(t)$ und $y(t)$. Die Steigung von $2t$ beträgt $2$ pro Minute. Für $t^2$ wird das Verhältnis über ein kurzes Intervall $\delta$ berechnet:
$$
\frac{(t+\delta)^2-t^2}{\delta}=\frac{2t\delta+\delta^2}{\delta}=2t+\delta,
$$
$2t$ als $\delta$ wird kleiner und kleiner. Ebenso ist die Steigung $4t^2$ $8t$. In P sind die Geschwindigkeiten also $(2\,;2\cdot1)\,\mathrm{m/s}=(2\,;2)\,\mathrm{m/s}$ mal A und $(4\,;8\cdot0{,}5)\,\mathrm{m/s}=(4\,;4)\,\mathrm{m/s}$ mal B. Die beiden Pfeile haben die gleiche Tangente Richtung und B hat Doppelmodul. Da die Vertikalkomponente $2t$ für A und $8t$ für B wächst, sind die Beschleunigungen vertikal, mit den Magnituden $2$ bzw. $8\,\mathrm{m/s^2}$. Die gleiche Kurve kann daher mit unterschiedlichen Geschwindigkeiten und Beschleunigungen gefahren werden.

::grafico{curve="t,t^2/4,0,3.7" punti="2,1,pieno" vettori="2,1,3,2;2,1,2.5,1.5" segmenti="2,0,2,1;0,1,2,1" etichette="1.73,1.24,P;2.46,1.81,v A;3.03,2.12,v B" xmin=-0.2 xmax=4.05 ymin=-0.3 ymax=3.8 uguale=1 nomi="x (m),y (m)" titolo="Beide Wagen durchlaufen dieselbe Parabel. In P verhalten sich die Pfeillängen wie die Geschwindigkeitsbeträge."}
:::

## Der waagerechte Wurf

:::teorema{#lancio-orizzontale titolo="Unabhängige Bewegungen entlang der Achsen"}
Angenommen, der Luftwiderstand ist vernachlässigbar, der Boden ist horizontal und die Gravitationsbeschleunigung $g$ gleichförmig, d.h. an jedem Punkt gleich, vertikal und nach unten gerichtet. In der Nähe der Erdoberfläche $g\simeq9{,}8\,\mathrm{m/s^2}$, Wert, der in den Übungen oft auf $10\,\mathrm{m/s^2}$ gerundet wird. $x$ horizontal und $y$ nach oben nehmen. Die Schwerkraft wirkt nur entlang $y$, so dass das Bauteil $v_x$ konstant bleibt, während $v_y$ jede Sekunde um $g$ sinkt. Wenn der Körper bei $(0,h)$ mit horizontaler Geschwindigkeit $v_0>0$ beginnt, sind die Gleichungen
$$
x(t)=v_0t,\qquad y(t)=h-\tfrac12gt^2.
$$
Die erste ist die Gleichung der einheitlichen geraden Bewegung, die zweite die der gleichmäßig beschleunigten Bewegung mit Null-Anfangsgeschwindigkeit.

Vertikale Bewegung beginnt mit der Ruhe und bestimmt die Landezeit $t_f$. Am Boden $y=0$, so
$$
h=\tfrac12gt_f^2\quad\Longrightarrow\quad t_f^2=\frac{2h}{g}\quad\Longrightarrow\quad t_f=\sqrt{\frac{2h}{g}},
$$
wo die positive Wurzel genommen wird, weil die Flugzeit positiv ist. Horizontale Bewegung geht mit Nullbeschleunigung über die gleiche Zeit weiter. Der horizontale Abstand zwischen Startpunkt und Landepunkt wird **range** genannt und entspricht $R=v_0t_f=v_0\sqrt{\dfrac{2h}{g}}$. Der Bereich ist daher proportional zu $v_0$ und zur Quadratwurzel von $h$. Das Quadrupling $h$ vervielfacht die Zeit um $\sqrt4=2$ und verdoppelt bei festem $v_0$ auch die Distanz.

Mit $h=5\,\mathrm m$, $v_0=6\,\mathrm{m/s}$ und $g=10\,\mathrm{m/s^2}$ hat man $t_f=\sqrt{\dfrac{2\cdot5}{10}}\,\mathrm s=1\,\mathrm s$ und $R=(6\cdot1)\,\mathrm m=6\,\mathrm m$. Kurz vor dem Aufprall $v_x=6\,\mathrm{m/s}$ und $v_y=-gt_f=-10\,\mathrm{m/s}$ hat die Geschwindigkeit Komponenten $(6,-10)\,\mathrm{m/s}$. Sie zeigt diagonal, weil die Horizontalkomponente ihren Anfangswert behält, während die Vertikalkomponente in ihrer Größe wächst. Die Substitution von $t=\dfrac{x}{v_0}$ in die vertikale Gleichung gibt die Gleichung der Bahnkurve, eine Parabel:
$$
y=h-\frac12g\left(\frac{x}{v_0}\right)^2=h-\frac{g}{2v_0^2}x^2.
$$
Die Parabel beschreibt die Bewegung nur auf dem Abschnitt von $x=0$ bis $x=R$, da der Flug bei Bodenkontakt endet.
:::

::grafico{curve="6*t,5-5*t^2,0,1" punti="0,5,pieno;6,0,pieno" vettori="0,5,2,5,v_0" xmin=-0.6 xmax=7 ymin=-0.5 ymax=6.5 nomi="x (m),y (m)" titolo="Beim waagerechten Wurf entsteht bis zum Boden eine Parabel"}

:::esempio{titolo="Beschleunigung aus Einzelbildern abschätzen"}
Eine Kamera misst die Position eines horizontal gestarteten Balls. Jeder gelesene Anteil kann von dem echten Wert von etwa $0{,}02\,\mathrm m$ abweichen: Dies ist die **Unsicherheit** des Lesens. Die erste Messwert mit $x=0$ und $h=4{,}90\,\mathrm m$ ist als Referenz zu betrachten. Die Assyssinnen erhöhen sich um einen Meter pro fünfte Sekunde, also ist die horizontale Geschwindigkeit $\dfrac{1\,\mathrm m}{0{,}20\,\mathrm s}=5\,\mathrm{m/s}$. Die vorgesehenen Quoten werden mit $g=9{,}80\,\mathrm{m/s^2}$, d. h. $y=4{,}90-4{,}90\,t^2$ in SI-Einheiten, berechnet; z. B. $t=0{,}20\,\mathrm s$ beträgt $y=4{,}90-4{,}90\cdot0{,}04=4{,}704$.

| $t$ (s) | $x$ (m) | $y$ gelesen (m) | $y$ voraussichtlich (m) |
| ---: | ---: | ---: | ---: |
| 0,00 | 0,00 | 4,90 | 4,900 |
| 0,20 | 1,00 | 4,70 | 4,704 |
| 0,40 | 2,00 | 4,10 | 4,116 |

Der Tropfen $h-y$ entspricht $\tfrac12gt^2$. Der Graph des Tropfens gegen $t^2$ ist daher eine Gerade durch den Ursprung mit Steigung $\dfrac g2$. Der letzte Messwert gibt $h-y=(4{,}90-4{,}10)\,\mathrm m=0{,}80\,\mathrm m$ bis $t^2=0{,}16\,\mathrm{s^2}$, von denen
$$
\frac g2=\frac{0{,}80}{0{,}16}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2},\qquad g\simeq10\,\mathrm{m/s^2}.
$$
Mit $9{,}80\,\mathrm{m/s^2}$ ist der Unterschied zwischen der gelesenen und der erwarteten Quote maximal $(4{,}116-4{,}10)\,\mathrm m=0{,}016\,\mathrm m$ in Form, geringer als die Unsicherheit. Mit $10\,\mathrm{m/s^2}$ entsprechen die vorgesehenen Quoten $4{,}70$ und $4{,}10\,\mathrm m$ denen, die gelesen wurden. Beide Werte von $g$ stimmen daher mit diesen Werten überein. Sie auseinander zu sagen würde präzisere Höhenmessungen odas Bezugssystem erfordern weiter auseinander in der Zeit, noch vor dem Aufprall.

Die Schätzung kann auch mit nur den beiden späteren Bezugssystem vorgenommen werden. Subtrahieren der Gleichungen $y_1=h-\tfrac12gt_1^2$ und $y_2=h-\tfrac12gt_2^2$ beseitigt $h$ und Blätter $y_1-y_2=\tfrac12g\left(t_2^2-t_1^2\right)$. Dies ist nützlich, wenn die Kamera den Moment des Starts verpasst, aber die Zeit verstrichen, seit der Start bekannt ist. Der Unterschied zwischen den Quoten ist $(4{,}70-4{,}10)\,\mathrm m=0{,}60\,\mathrm m$ und der der Quadrate der Zeiten ist $(0{,}16-0{,}04)\,\mathrm{s^2}=0{,}12\,\mathrm{s^2}$. Das Verhältnis $\dfrac{0{,}60}{0{,}12}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$ ist halb $g$, also auch in diesem Fall $g\simeq10\,\mathrm{m/s^2}$.

::grafico{f="4.9*x" punti="0,0,pieno;0.04,0.2,pieno;0.16,0.8,pieno" segmenti="0.04,0,0.04,0.2;0.16,0,0.16,0.8" etichette="0.032,-0.069,0,04;0.152,-0.069,0,16;0.043,0.268,0,20;0.146,0.873,0,80" xmin=0 xmax=0.188 ymin=0 ymax=1 nomi="t² (s²),h − y (m)" legenda="g=9{,}80\,\mathrm{m/s^2}" titolo="Die gemessenen Fallstrecken als Funktion des Zeitquadrats liegen nahe der vorhergesagten Geraden."}
:::

## Der schräge Wurf

:::teorema{#lancio-obliquo titolo="Flugzeit, maximale Höhe und Wurfweite"}
$\theta$ sei der Winkel zwischen der Startgeschwindigkeit und der positiven $x$ Halbachse. Der Pfeil $\vec v_0$ ist die Hypotenuse eines rechten Dreiecks, dessen Beine die ersten Komponenten sind, so
$$
v_{0x}=v_0\cos\theta,\qquad v_{0y}=v_0\sin\theta,
$$
bei denen der Cosin $\cos\theta$ bzw. der Sinus $\sin\theta$ das Verhältnis der Seite neben dem Winkel $\theta$ zur Hypotenuse und das Verhältnis der gegenüberliegenden Seite zur Hypotenuse ist. Mit $v_0=10\,\mathrm{m/s}$ und einem Winkel von etwa $37^\circ$, so $\cos\theta=0{,}8$ und $\sin\theta=0{,}6$, sind die Komponenten $8\,\mathrm{m/s}$ und $6\,\mathrm{m/s}$. Ab $(0,h)$ ohne Luftwiderstand sind die Positionsgleichungen
$$
x=v_{0x}t,\qquad y=h+v_{0y}t-\tfrac12gt^2,
$$
und die Vertikalkomponente der Geschwindigkeit ist $v_y=v_{0y}-gt$. Wenn $v_{0y}>0$, der Körper steigt auf seinen höchsten Punkt, genannt **apex**, wo $v_y=0$. Dies geschieht im Moment $t_A=\dfrac{v_{0y}}{g}$. $t_A$ in die vertikale Gleichung zu ersetzen, gibt den Anstieg der Höhe
$$
H=v_{0y}\cdot\frac{v_{0y}}{g}-\frac12g\left(\frac{v_{0y}}{g}\right)^2=\frac{v_{0y}^2}{g}-\frac{v_{0y}^2}{2g}=\frac{v_{0y}^2}{2g}.
$$
Am Apex ist die Geschwindigkeit horizontal und entspricht $v_{0x}$, wenn $v_{0x}$ ungleich Null ist.

Wenn Start und Landung auf der gleichen Höhe sind, setzen wir $y(t)=h$, das heißt $v_{0y}t-\tfrac12gt^2=0$. Durch die Aufnahme von $t$ erhalten Sie $t\left(v_{0y}-\tfrac12gt\right)=0$. Die erste Lösung ist die Einführung, $t=0$. Die zweite ist die Flugzeit $t_f=\dfrac{2v_{0y}}{g}$, die doppelte Aufstiegszeit. Multiplikation durch $v_{0x}$ und mit der Doppelwinkelformel $\sin(2\theta)=2\sin\theta\cos\theta$ ergibt den Bereich
$$
R=\frac{2v_{0x}v_{0y}}g=\frac{2v_0^2\sin\theta\cos\theta}{g}=\frac{v_0^2\sin(2\theta)}g .
$$
Für $0<\theta<90^\circ$ und fest $v_0$ ist der Sinus höchstens $1$ und erreicht diesen Wert für $2\theta=90^\circ$. Das Sortiment ist daher für $\theta=45^\circ$ am größten. Zwei Winkel werden komplementär genannt, wenn sie bis zu $90^\circ$, wie $30^\circ$ und $60^\circ$ addieren. Ergänzende Winkel haben unter diesen Bedingungen den gleichen Bereich, da ihre Doppelpunkte bis zu $180^\circ$ und $\sin\alpha=\sin(180^\circ-\alpha)$ betragen. Ihre Flugzeiten und Spitzenhöhen unterscheiden sich, weil sie von der vertikalen Komponente abhängen.

Wenn die Landehöhe sich unterscheidet, wird die vertikale Gleichung mit der neuen Höhe gelöst. Für $x=8t$, $y=15+5t-5t^2$ in SI-Einheiten ergibt der Boden $y=0$ $5t^2-5t-15=0$, das heißt $t^2-t-3=0$. Die positive Lösung ist
$$
t=\frac{1+\sqrt{1+12}}{2}\,\mathrm s=\frac{1+\sqrt{13}}{2}\,\mathrm s\simeq2{,}30\,\mathrm s,
$$
und der I-Einschlagspunkt kreuzte $x\simeq(8\cdot2{,}30)\,\mathrm m\simeq18{,}4\,\mathrm m$. Die gleiche Höhe Formel würde $t_f=\dfrac{2\cdot5}{10}\,\mathrm s=1\,\mathrm s$ geben, die stattdessen die Rückkehr zur ursprünglichen Höhe von fünfzehn Metern markiert, an der Stelle P mit Abszisse $8\,\mathrm m$. In der Abbildung L ist der Startpunkt und A Der Gipfel erreicht $t=0{,}5\,\mathrm s$ unter Punkt $(4\,;16{,}25)\,\mathrm m$.
:::

::grafico{curve="8*t,15+5*t-5*t^2,0,2.302775638" punti="0,15,pieno,L;4,16.25,pieno,A;8,15,pieno,P;18.4222051,0,pieno" etichette="17.85,1.2,I" segmenti="0,15,8,15" xmin=-0.5 xmax=21 ymin=-0.5 ymax=18.5 nomi="x (m),y (m)" titolo="Die Ausgangshöhe wird vor dem Aufprall auf dem Boden wieder erreicht"}

:::esempio{titolo="Zwei Durchgänge auf derselben Höhe"}
Ein Ball startet bei Höhe $1{,}5\,\mathrm m$ mit horizontaler Geschwindigkeit $4\,\mathrm{m/s}$. Auf $5{,}25\,\mathrm m$ sind zwei Schritte nach $0{,}5\,\mathrm s$ und $1{,}5\,\mathrm s$ zu beobachten. Luftwiderstand wird vernachlässigt und $g=10\,\mathrm{m/s^2}$. Da $v_y$ linear abnimmt, sind die beiden Durchgänge durch die gleiche Höhe symmetrisch um den Apex. In der Tat, Gleichsetzung der Höhen $v_{0y}t_1-\tfrac12gt_1^2=v_{0y}t_2-\tfrac12gt_2^2$ gibt
$$
v_{0y}(t_2-t_1)=\frac12g\left(t_2^2-t_1^2\right)=\frac12g(t_2-t_1)(t_2+t_1),
$$
und teilen durch $t_2-t_1$
$$
v_{0y}=\frac{g(t_1+t_2)}{2}=\frac{10\cdot(0{,}5+1{,}5)}{2}\,\mathrm{m/s}=10\,\mathrm{m/s}.
$$
Der Gipfel ist $t=\dfrac{v_{0y}}{g}=1\,\mathrm s$, in der Mitte zwischen den beiden Schritten, also ist die maximale Höhe $(1{,}5+10\cdot1-5\cdot1^2)\,\mathrm m=6{,}5\,\mathrm m$. Bei der ersten Beobachtung $x=(4\cdot0{,}5)\,\mathrm m=2\,\mathrm m$ und der Ball steigt auf $v_y=(10-10\cdot0{,}5)\,\mathrm{m/s}=5\,\mathrm{m/s}$. Bei der zweiten $x=6\,\mathrm m$ und der Ball fällt bei $v_y=-5\,\mathrm{m/s}$. Zwei Messwerte in gleicher Höhe können daher verschiedenen Orten und Bewegungsrichtungen entsprechen.

::grafico{curve="4*t,1.5+10*t-5*t^2,0,2.140175425" punti="0,1.5,pieno;2,5.25,pieno;4,6.5,pieno;6,5.25,pieno" segmenti="2,5.25,6,5.25;2,0,2,5.25;6,0,6,5.25" etichette="0.14,1.23,L;1.76,5.61,P;4.02,6.95,A;6.1,5.56,Q" xmin=-0.2 xmax=9.2 ymin=-0.5 ymax=8 nomi="x (m),y (m)" titolo="P beim Aufstieg und Q beim Abstieg liegen auf gleicher Höhe. A ist der höchste Punkt."}
:::

:::osservazione{titolo="Beide Koordinaten eines Punkts prüfen"}
Bei der vorherigen Einführung geben beide beobachteten Momente $5{,}25\,\mathrm m$. Die Frage ist, ob der Ball durch eine Öffnung bei $x=5\,\mathrm m$ in dieser Höhe. Das horizontale Gesetz $x=4t$ gibt $t=\dfrac54\,\mathrm s=1{,}25\,\mathrm s$. In diesem Moment ist der Ball am
$$
y=\left(1{,}5+10\cdot1{,}25-5\cdot1{,}25^2\right)\,\mathrm m\simeq6{,}19\,\mathrm m,
$$
so geht es über die Öffnung. Ein bestimmter Punkt zu erreichen erfordert, dass beide Koordinaten im gleichen Moment übereinstimmen.
:::

:::esempio{titolo="Gleiche Wurfweite, unterschiedliche Scheitelpunkte"}
Zwei Geschosse starten und landen in Höhe Null. Ihre Ausgangskomponenten sind $(8\,;6)\,\mathrm{m/s}$ und $(6\,;8)\,\mathrm{m/s}$. Beide beginnen mit $\sqrt{64+36}\,\mathrm{m/s}=10\,\mathrm{m/s}$. Die Winkel ergänzen sich, weil das Tauschen der Komponenten den Sinus eines Winkels in den Kosinus des anderen verwandelt. Mit $g=10\,\mathrm{m/s^2}$ sind die Flugzeiten
$$
t_A=\frac{2\cdot6}{10}\,\mathrm s=1{,}2\,\mathrm s,\qquad t_B=\frac{2\cdot8}{10}\,\mathrm s=1{,}6\,\mathrm s.
$$
Die Strecke beträgt $(8\cdot1{,}2)\,\mathrm m=(6\cdot1{,}6)\,\mathrm m=9{,}6\,\mathrm m$ in beiden Fällen. Der schrägste Wurf Salz $\dfrac{8^2}{2\cdot10}\,\mathrm m=3{,}2\,\mathrm m$, während der erste Salz $\dfrac{6^2}{2\cdot10}\,\mathrm m=1{,}8\,\mathrm m$. Ob ein Projektil ein Hindernis frei macht, muss auch die Form der Bahnkurve prüfen. Der Höhepunkt erreicht man in der Mitte der Flugzeit, also in der Mitte der Strecke, $x=4{,}8\,\mathrm m$, jeder Körper befindet sich auf seiner Spitze. Ein Rand in Höhe von $2{,}5\,\mathrm m$ in dieser Position wird daher vom zweiten Körper und nicht vom ersten übertroffen.

::grafico{curve="8*t,6*t-5*t^2,0,1.2;6*t,8*t-5*t^2,0,1.6" punti="4.8,1.8,pieno;4.8,3.2,pieno;9.6,0,pieno" segmenti="4.8,0,4.8,3.2" etichette="4.98,1.98,A;4.98,3.38,B;9.65,0.27,I" xmin=0 xmax=10.55 ymin=-0.15 ymax=4 nomi="x (m),y (m)" legenda="A;B" titolo="Beide Bahnen enden in I. Die Scheitelpunkte haben dieselbe Abszisse und unterschiedliche Höhen."}
:::

## Winkel und Winkelgeschwindigkeit

:::definizione{#radianti titolo="Der Radiant"}
Auf einem Kreis von Radius $r$ schneidet ein Winkel mit seinem Scheitel in der Mitte einen Bogen von der Länge $s$ ab. Das Maß des Winkels in **radians** (Symbol $\mathrm{rad}$) ist das Verhältnis des Bogens zum Radius: $\theta=\dfrac{s}{r}$. Der Bogen wird mit einem Zeichen aufgenommen, positiv, wenn er gegen den Uhrzeigersinn gereist ist. Auf einem Radius von $4\,\mathrm m$, einem Bogen von $6\,\mathrm m$ entspricht $\dfrac64\,\mathrm{rad}=1{,}5\,\mathrm{rad}$. Eine ganze Rundung hat einen Bogen von $2\pi r$, dann misst sie $\dfrac{2\pi r}{r}=2\pi$ Radiante, mit $\pi\simeq3{,}14$. $360^\circ=2\pi\,\mathrm{rad}$ und $180^\circ=\pi\,\mathrm{rad}$; ein rechter Winkel ist $\dfrac\pi2\,\mathrm{rad}$.

Die **Winkelgeschwindigkeit** $\omega$ (Omega) ist die Änderung des Winkels geteilt durch die Zeit, $\omega=\dfrac{\Delta\theta}{\Delta t}$, und wird in $\mathrm{rad/s}$ gemessen. Mit dem Gegenuhrzeigersinn als positiv genommen, hat eine Drehung im Uhrzeigersinn negative $\omega$; seine Größe wird die Winkelgeschwindigkeit genannt. Die **Periode** $T$ ist die Zeit für eine komplette Runde. Die **Frequenz** $f$ ist die Anzahl der Umdrehungen pro Sekunde und wird in Hertz gemessen ($1\,\mathrm{Hz}$ = eine Umdrehung pro Sekunde); sie entspricht $f=\dfrac1T$. In einer gleichmäßigen Kreisbewegung, d.h. bei konstanter Geschwindigkeit, steigt der Winkel in einer Periode um $2\pi$, so dass die Winkelgeschwindigkeit
$$
\omega=\frac{2\pi}{T}=2\pi f.
$$
Führt ein Rotor dreißig Umdrehungen pro Minute aus, so beträgt die Frequenz $\dfrac{30}{60}\,\mathrm{Hz}=0{,}5\,\mathrm{Hz}$, dh eine halbe Runde pro Sekunde, und die Zeit ist $2\,\mathrm s$. Also gilt $\omega=2\pi\cdot0{,}5\,\mathrm{rad/s}=\pi\,\mathrm{rad/s}$.

Aus $s=r\theta$ ergibt sich, dass der Punkt in einem Intervall $\Delta t$ den Bogen $\Delta s=r\,\Delta\theta$ abdeckt. Die durch $\Delta t$ geteilte Geschwindigkeit gibt die **tangentiale Geschwindigkeit** an, das heißt die Geschwindigkeit entlang des Kreises:
$$
v_t=\frac{\Delta s}{\Delta t}=r\,\frac{\Delta\theta}{\Delta t}=r\omega,
$$
gültig bei Messung von $\theta$ in Radianten. Bei doppelter Radius und gleicher Winkelgeschwindigkeit deckt ein Punkt den doppelten Bogen in der gleichen Zeit ab. In einer **rigid** Scheibe, d.h. einer, die sich nicht verformt, drehen sich alle Punkte in der gleichen Zeit durch denselben Winkel und vervollständigen eine Drehung in der gleichen Periode. Die anderen Achsen haben jedoch eine größere tangentiale Geschwindigkeit, und ein Punkt auf der Achse, mit $r=0$, hat eine Null tangentiale Geschwindigkeit. Zwei Scheiben, die an ihren Kanten berühren und sich ohne Verrutschen drehen, haben die gleiche tangentiale Geschwindigkeit am Berührungspunkt, also $r_1\omega_1=r_2\omega_2$. Mit $r_1=0{,}30\,\mathrm m$, $\omega_1=4\,\mathrm{rad/s}$ und $r_2=0{,}10\,\mathrm m$ hat man $v_t=1{,}2\,\mathrm{m/s}$ und $\omega_2=\dfrac{1{,}2}{0{,}10}\,\mathrm{rad/s}=12\,\mathrm{rad/s}$. Der Winkel misst, wie weit sich der Körper dreht und multipliziert mit dem Radius gibt er den Abstand entlang des Kreises bedeckt.
:::

:::esempio{titolo="Eine Drehung aus zwei Fotos rekonstruieren"}
Zwei entfernte Fotos $0{,}20\,\mathrm s$ zeigen eine Kerbe, das heißt ein Zeichen am Rand der Platte, zuerst rechts von der Mitte (Punkt A) und dann direkt oben (Punkt B). Die Scheibe dreht sich gleichmäßig gegen den Uhrzeigersinn. Zwischen den Bildern bewegt sich die Marke mindestens eine Viertelwende, d.h. $\dfrac\pi2\,\mathrm{rad}$, und kann auch ganze Umdrehungen, jeweils $2\pi\,\mathrm{rad}$, vollenden. Die Winkelverlagerung beträgt daher $\Delta\theta=\dfrac{\pi}{2}+2k\pi$, wobei die ganze Zahl $k=0,1,2,\ldots$ die zusätzlichen ganzen Drehungen zählt.

Wenn die kontinuierliche Beobachtung bestätigt, dass weniger als eine Umdrehung zwischen den Bildern vergangen ist, dann $k=0$. Die Unterscheidung des Winkels durch die Zeit gibt
$$
\omega=\frac{\frac{\pi}{2}}{0{,}20}\,\mathrm{rad/s}=\frac{\pi}{2}\cdot\frac{1}{0{,}20}\,\mathrm{rad/s}=\frac{5\pi}{2}\,\mathrm{rad/s}.
$$
Mit $k=1$ erhöht sich der Winkel um $2\pi$ und die Winkelgeschwindigkeit um $\dfrac{2\pi}{0{,}20}\,\mathrm{rad/s}=10\pi\,\mathrm{rad/s}$. Diese größere Winkelgeschwindigkeit würde also nach einer weiteren Drehung die gleichen beiden Bilder erzeugen. Zählen von Zwischenstellen oder Fotografieren in kürzeren Abständen löst diese Zweideutigkeit.

Wenn stattdessen nur die beiden Positionen bekannt sind und eine volle Umdrehung ausgeschlossen ist, muss die Drehrichtung noch bestimmt werden. Eine Drehung im Uhrzeigersinn von drei Vierteln einer Drehung schließt die gleichen beiden Punkte ein. Mit positiven Winkeln gegen den Uhrzeigersinn hat man $\Delta\theta=-\dfrac{3\pi}{2}$ und damit $\omega=-\dfrac{3\pi}{2}\cdot\dfrac{1}{0{,}20}\,\mathrm{rad/s}=-\dfrac{15\pi}{2}\,\mathrm{rad/s}$. Beide Berechnungen beziehen sich auf dasselbe Intervall.

::grafico{curve="cos(t),sin(t),0,6.283185307;0.4*cos(t),0.4*sin(t),0,1.570796327" punti="1,0,pieno;0,1,pieno" segmenti="0,0,1,0;0,0,0,1" etichette="1.05,0.13,A;0.1,1.08,B;0.36,0.34,90°" xmin=-1.35 xmax=1.5 ymin=-1.35 ymax=1.48 uguale=1 nomi="x,y" titolo="Die beiden Fotos legen A und B fest. Der innere Bogen zeigt eine Vierteldrehung. Die Markierung kann weitere volle Umdrehungen durchlaufen haben."}
:::

## Zentripetalbeschleunigung

:::teorema{#centripeta titolo="Richtungsänderung der Geschwindigkeit"}
Auf einem Kreis ist die Geschwindigkeit tangential und somit senkrecht zum Radius. In gleichmäßiger Kreisbewegung haben die Geschwindigkeitspfeile alle die gleiche Länge $v$, aber zu verschiedenen Zeiten zeigen sie in verschiedene Richtungen. Wenn sich der Radius durch einen Winkel $\Delta\theta$ dreht, dreht sich die Geschwindigkeit durch denselben Winkel, weil er senkrecht zum Radius bleibt. Aus demselben Punkt gezogen bilden zwei nahe gelegene Geschwindigkeiten ein Isoskelendreieck mit zwei Seiten der Länge $v$ und Winkel $\Delta\theta$ zwischen ihnen. Die dritte Seite ist der Unterschied $\Delta\vec v$. Bei einem sehr kleinen Winkel, gemessen in Radianten, ist die dritte Seite fast gleich dem Bogen von Radius $v$ und Winkel $\Delta\theta$, also $|\Delta\vec v|\simeq v\,|\Delta\theta|$. Durch die Teilung durch $\Delta t$ erhalten Sie $v\,\dfrac{|\Delta\theta|}{\Delta t}=v\omega$. Mit $\omega=\dfrac vr$ oder $v=\omega r$ erhalten wir
$$
a_c=v\omega=\frac{v^2}r=\omega^2r .
$$
Mit dem Verringern des Intervalls wird der Unterschied $\Delta\vec v$ senkrecht zur Geschwindigkeit und zeigt in Richtung Zentrum. Aus diesem Grund wird die Beschleunigung **zentripetal** genannt, das heißt, in Richtung Zentrum gerichtet. Es ändert die Richtung der Geschwindigkeit, die an der neuen Position zum Kreis tangiert, und der Pfad biegt sich.

Die hilfreichste Form hängt von den Daten ab. Bei fester Lineargeschwindigkeit benötigt eine Kurve von halber Radius die doppelte Beschleunigung, denn $\dfrac{v^2}{\frac r2}=2\,\dfrac{v^2}{r}$. Bei fester Winkelgeschwindigkeit hat stattdessen ein Punkt auf einer Scheibe bei doppelter Radius die doppelte Beschleunigung, weil $\omega^2(2r)=2\,\omega^2r$. Der scheinbare Unterschied entsteht, weil sich der Betrag der Geschwindigkeit auch im zweiten Vergleich seit $v=\omega r$ verdoppelt.
:::

::grafico{curve="2*cos(t),2*sin(t),0,6.2832" vettori="2,0,2,1.4,v;2,0,0.9,0,a_c" xmin=-2.5 xmax=2.8 ymin=-2.5 ymax=2.5 uguale=1 nomi="x (m),y (m)" titolo="Im rechten Punkt zeigt die Beschleunigung zum Mittelpunkt"}

:::osservazione{titolo="Beschleunigung aus zwei Messwerten annähern"}
Ein Punkt bewegt sich um einen Radius von $3\,\mathrm m$ bei $6\,\mathrm{m/s}$. Nach einer Vierteldrehung gegen den Uhrzeigersinn, beginnend am rechten Punkt, ändert sich seine Geschwindigkeit von $\vec v_1=(0\,;6)\,\mathrm{m/s}$ auf $\vec v_2=(-6\,;0)\,\mathrm{m/s}$. Der Unterschied ist $\Delta\vec v=(-6-0\,;0-6)\,\mathrm{m/s}=(-6\,;-6)\,\mathrm{m/s}$, mit der Helligkeit $\sqrt{36+36}\,\mathrm{m/s}=6\sqrt2\,\mathrm{m/s}$. Die Winkelgeschwindigkeit beträgt $\omega=\dfrac63\,\mathrm{rad/s}=2\,\mathrm{rad/s}$, also dauert die Vierteldrehung $\dfrac{\pi}{2}\cdot\dfrac12\,\mathrm s=\dfrac{\pi}{4}\,\mathrm s$. Die mittlere Beschleunigung hat eine Größenordnung
$$
\left|\vec a_m\right|=6\sqrt2\cdot\frac{4}{\pi}\,\mathrm{m/s^2}=\frac{24\sqrt2}{\pi}\,\mathrm{m/s^2}\simeq10{,}8\,\mathrm{m/s^2},
$$
während die momentane Größe $a_c=\dfrac{6^2}{3}\,\mathrm{m/s^2}=12\,\mathrm{m/s^2}$ beträgt.

Bei weniger als einer vollen Umdrehung zwischen den Messwerten ist der Unterschied zwischen den beiden Geschwindigkeiten die Basis des Isoskelendreiecks mit Seiten $v$ und Winkel $|\Delta\theta|$. Ein **-Keil** ist ein Segment, das zwei Punkte eines Umfanges verbindet, und diese Basis ist die Seil des Radius $v$, beschrieben durch die Pfeilspitzen. Das Aufteilen des Dreiecks in zwei rechte Dreiecke zeigt, dass der Akkord Länge $2v\sin\left(\dfrac{|\Delta\theta|}{2}\right)$ hat. Da das Intervall $\dfrac{|\Delta\theta|}{\omega}$ proportional zum Winkel ist, ist das Verhältnis der Größen der mittleren und der momentanen Beschleunigungen
$$
\frac{|\vec a_m|}{a_c}
=\frac{2\sin\left(\dfrac{|\Delta\theta|}{2}\right)}{|\Delta\theta|}.
$$
Für eine Viertelrunde mit $|\Delta\theta|=\dfrac\pi2$, ist dieser Anteil ca. $0{,}900$. Auf einem Bogen von $10^\circ$ ist es etwa $0{,}999$. Mit dem Bogen, um den Akkord zu nähern, wird genauer, wenn die Trennung zwischen den Messungen sinkt.

::grafico{vettori="0,0,0,6;0,0,-6,0;0,6,-6,0" punti="0,6,pieno;-6,0,pieno" etichette="0.35,3.4,v₁;-4.55,-0.66,v₂;-3.88,3.2,Δv" xmin=-7 xmax=1.6 ymin=-1.15 ymax=7 uguale=1 nomi="vₓ (m/s),vᵧ (m/s)" titolo="Setzt man beide Geschwindigkeitsvektoren im Ursprung an, ist die Änderung der Vektor von der ersten zur zweiten Spitze."}
:::

## Ungleichförmige Kreisbewegung

:::osservazione{#tangenziale titolo="Zwei Komponenten der Beschleunigung"}
In nicht-einheitlicher Kreisbewegung ändert sich auch der Betrag der Geschwindigkeit. Die positive tangentielle Richtung wird entlang der Bewegung genommen. Die mittlere tangentielle Komponente ist $a_t=\dfrac{\Delta v}{\Delta t}$, wobei $\Delta v$ die Änderung der Geschwindigkeit entlang des Segments ist. Der momentane Wert wird über kürzere und kürzere Intervalle ermittelt und ist die Steigung des Geschwindigkeits-Zeit-Diagramms in diesem Moment. Ein negatives Zeichen bedeutet, dass der Körper langsamer wird. Die radiale Komponente bleibt $a_c=\dfrac{v^2}{r}$, gerichtet auf die Mitte.

Die beiden Richtungen sind senkrecht, so durch Pythagoras' Satz $a=\sqrt{a_c^2+a_t^2}$. Für $v=4\,\mathrm{m/s}$, $r=4\,\mathrm m$ und $a_t=3\,\mathrm{m/s^2}$ ist die radiale Beschleunigung $\dfrac{4^2}{4}\,\mathrm{m/s^2}=4\,\mathrm{m/s^2}$ und die Gesamtgröße $\sqrt{16+9}\,\mathrm{m/s^2}=5\,\mathrm{m/s^2}$. Wenn der Körper mit $a_t=-3\,\mathrm{m/s^2}$ verlangsamt, bleibt die Größe $5\,\mathrm{m/s^2}$, aber die Beschleunigung neigt sich im Verhältnis zur Bewegung rückwärts. Das Vorzeichen ist wichtig, wenn man die Richtung zieht.

Entlang eines festen Kreises, zum Zeitpunkt, wenn der Körper Nullgeschwindigkeit hat, ist die radiale Komponente $\dfrac{v^2}{r}$ Null. Eine tangentiale Beschleunigung kann noch vorhanden sein, wie für ein Rad, das mit steigender Winkelgeschwindigkeit beginnt. Bei einer Geschwindigkeit von nicht Null bleibt eine Zentripetale Komponente positiver Größenordnung, wenn die tangentiale Beschleunigung gleich Null ist.
:::

::grafico{curve="4*cos(t),4*sin(t),0,6.2832" vettori="4,0,0.8,0,a_c;4,0,4,2.4,a_t;4,0,0.8,2.4,a" segmenti="0.8,0,0.8,2.4;0.8,2.4,4,2.4" xmin=-5 xmax=5.4 ymin=-5 ymax=5 uguale=1 nomi="x (m),y (m)" titolo="Die Resultierende ist die Diagonale des von den Komponenten aufgespannten Parallelogramms"}

:::osservazione{titolo="Winkelbeschleunigung zwischen aufeinanderfolgenden Bildern"}
Die **Winkelbeschleunigung** $\alpha$ (alpha) ist die Änderung der Winkelgeschwindigkeit geteilt durch die Zeit, $\alpha=\dfrac{\Delta\omega}{\Delta t}$, und wird in $\mathrm{rad/s^2}$ gemessen. Da $v_t=r\omega$ ist die tangentielle Komponente der Beschleunigung $a_t=r\alpha$. Wenn $\alpha$ konstant ist, können die mittleren Winkelgeschwindigkeiten in zwei aufeinander folgenden Abständen von $0{,}20\,\mathrm s$ verglichen werden. Für Fortschritte von $0{,}30\,\mathrm{rad}$ und $0{,}70\,\mathrm{rad}$, die beiden Mittel sind $\dfrac{0{,}30}{0{,}20}\,\mathrm{rad/s}=1{,}5\,\mathrm{rad/s}$ und $\dfrac{0{,}70}{0{,}20}\,\mathrm{rad/s}=3{,}5\,\mathrm{rad/s}$. Da sich die Winkelgeschwindigkeit linear ändert, entspricht jeder Durchschnitt dem momentanen Wert auf halbem Wege durch sein eigenes Intervall. Die beiden Zentren sind $0{,}20\,\mathrm s$ weit entfernt
$$
\alpha=\frac{3{,}5-1{,}5}{0{,}20}\,\mathrm{rad/s^2}=10\,\mathrm{rad/s^2}.
$$
Bei Radius $0{,}40\,\mathrm m$ ist die Tangentialbeschleunigung $r\alpha=(0{,}40\cdot10)\,\mathrm{m/s^2}=4\,\mathrm{m/s^2}$ in Richtung der wachsenden Ecken. Gleichzeitig ändert sich die radiale Komponente $\omega^2r$, da sie vom Quadrat der momentanen Winkelgeschwindigkeit abhängt.
:::

:::esempio{titolo="Geschwindigkeitsbetrag und Bremsverhalten aus Sensordaten bestimmen"}
Ein Punkt am Rand einer Scheibe mit Radius $4\,\mathrm m$ passiert den rechten Punkt des Kreises, der sich nach oben bewegt. Ein Sensor rekonstruiert $\vec a=(-4\,;-3)\,\mathrm{m/s^2}$ mit $x$ nach rechts und $y$ nach oben. An diesem Punkt ist die Mitte links, also ist die Komponente entlang $x$ die radiale und gibt $a_c=4\,\mathrm{m/s^2}$. Die Tangente ist vertikal und die Bewegung ist nach oben, so dass die Komponente entlang $y$ die Tangentiale ist und $a_t=-3\,\mathrm{m/s^2}$ ergibt. Das negative Vorzeichen bedeutet, dass der Punkt langsamer wird. $a_c=\dfrac{v^2}{r}$ für $v$ zu lösen, ergibt $v=\sqrt{a_cr}=\sqrt{4\cdot4}\,\mathrm{m/s}=4\,\mathrm{m/s}$.

Wenn die tangentiale Verzögerung konstant bleibt, mit $t$ gemessen von diesem Durchgang, ist die Geschwindigkeit in SI-Einheiten $v(t)=4-3t$. Der Punkt stoppt, wenn $4-3t=0$, das heißt bei $t=\dfrac43\,\mathrm s$ ist. Die Zentripetalkomponente sinkt nach $a_c(t)=\dfrac{(4-3t)^2}{4}$ und erreicht am Anschlag Null. Die Größenordnung der Beschleunigung $\sqrt{a_c^2+3^2}$ nähert sich daher $3\,\mathrm{m/s^2}$ kurz vor dem Stoppen des Punktes. Das Verzögerungsmodell deckt das Intervall ab, in dem sich der Punkt in seiner ursprünglichen Richtung bewegt.

::grafico{curve="t,(4-3*t)^2/4,0,1.333333333;t,-3,0,1.333333333" punti="0,4,pieno;1.333333333,0,pieno;1.333333333,-3,pieno" segmenti="1.333333333,0,1.333333333,-3" etichette="1.28,0.57,4/3" xmin=0 xmax=1.58 ymin=-4 ymax=5 nomi="t (s),a (m/s²)" legenda="a_c;a_t" titolo="Beim Bremsen bleibt die Tangentialkomponente konstant und die Zentripetalkomponente sinkt auf null."}
:::
