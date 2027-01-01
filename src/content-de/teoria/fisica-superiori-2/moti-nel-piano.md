---
titolo: "Bewegungen in der Ebene und Kreisbewegung"
sommario: "Orts- und Geschwindigkeitskomponenten, waagerechter Wurf, Frequenz, Winkelgeschwindigkeit und Zentripetalbeschleunigung."
---

## Vektoren und Komponenten

:::definizione{#componenti titolo="Zwei Richtungen beschreiben"}
Um eine Bewegung in einer Ebene zu beschreiben, etwa auf einem Fußboden, einem Blatt Papier oder einer Wand, wählen wir zwei **aufeinander senkrechte Achsen**. Das sind zwei gerichtete Geraden, die sich im rechten Winkel schneiden. Die $x$-Achse ist normalerweise waagerecht, die $y$-Achse senkrecht. Die Position eines Körpers wird durch das Zahlenpaar $(x,y)$ angegeben. Die beiden Zahlen heißen **Koordinaten**, die erste heißt Abszisse, die zweite Ordinate. Senkrecht zueinander stehende Achsen mit demselben Maßstab bilden ein **orthonormales kartesisches Koordinatensystem**. Ein Meter auf der $x$-Achse ist darin genauso lang wie ein Meter auf der $y$-Achse.

**Versetzung** ist der Vektor, der von der Ausgangsposition bis zur Endposition reicht. Ein Vektor ist eine Menge, die durch einen Pfeil dargestellt wird, mit einer Größe (die Länge des Pfeils), einer Wirkungslinie (die Linie, auf der er liegt) und einer Richtung (die Seite, auf die er zeigt). Verdrängung wird geschrieben $\Delta\vec r$. Der Pfeil über dem Buchstaben zeigt einen Vektor an, und der griechische Buchstabe $\Delta$ (lesen Sie "delta") zeigt eine Änderung an, d.h. Endwert minus Anfangswert. Die **Komponenten** der Verschiebung sind die Änderungen in den beiden Koordinaten $\Delta x=x_f-x_i$ und $\Delta y=y_f-y_i$, wobei die Subskripte $f$ und $i$ die End- und Ausgangspositionen angeben. Eine Komponente ist negativ, wenn sich das Objekt gegenüber der Richtung der Achse bewegt, so dass die beiden Komponenten unterschiedliche Zeichen aufweisen können.

Die beiden Komponenten sind die **-Beine**(die Seiten, die den rechten Winkel bilden) eines rechten Dreiecks, und die Verschiebung ist seine **-Hypotenuse** (die Seite gegenüber dem rechten Winkel). Die **Magnitude** der Verschiebung, d.h. ihre Länge, findet sich daher mit dem Satz von Pythagoras, der besagt, dass das Quadrat der Hypotenuse der Summe der Quadrate der Beine entspricht. Die vertikalen Balken zeigen die Größe an.
$$
\lvert \Delta\vec r\rvert=\sqrt{(\Delta x)^2+(\Delta y)^2}.
$$
Wenn Sie $4\,\mathrm{m}$ Ost und dann $3\,\mathrm{m}$ Nord gehen, mit der $x$ Achse nach Osten und der $y$ Achse nach Norden, sind die Komponenten $\Delta x=4\,\mathrm m$ und $\Delta y=3\,\mathrm m$. Die Größe der Verschiebung ist $\sqrt{4^2+3^2}\,\mathrm m=\sqrt{16+9}\,\mathrm m=\sqrt{25}\,\mathrm m=5\,\mathrm{m}$. Die **zurückgelegte Strecke**, d.h. die Länge der Strecke, ist stattdessen $4+3=7\,\mathrm{m}$. In der Figur liegen die beiden Beine des Spaziergangs entlang der Achsen, und die Diagonale $\Delta\vec r$ verbindet die beiden Endpunkte direkt. Die Länge der Route hängt vom **Pfad** ab, d.h. von der Linie, die dem Objekt folgt, während die Verschiebung nur vom Ausgangspunkt und dem Endpunkt abhängt.

Die Achsen teilen die Ebene in vier Regionen, die **Quadranten**. Die Zeichen der Komponenten zeigen den Quadranten an, in den der Pfeil zeigt. $\Delta x<0$ und $\Delta y>0$ zeigen zum Beispiel den oberen linken Quadranten an. In der Größenordnung erscheinen die Komponenten quadratisch, und das Quadrat einer negativen Zahl ist positiv, wie in $(-3)^2=9$. Daher ist die Größe immer positiv oder Null.

::grafico{vettori="0,0,4,0,Δx;4,0,4,3,Δy;0,0,4,3" etichette="1.8,1.68,Δr" xmin=-1 xmax=6 ymin=-1 ymax=5 uguale=1 nomi="x (m),y (m)" titolo="Die beiden Teilstrecken entlang der Achsen sind zusammen 7 m lang. Die Diagonale ist 5 m lang."}
:::

:::esempio{titolo="Die Orientierung am Komponentenpaar ablesen"}
Die Geschwindigkeit ist auch ein Vektor, mit Komponente $v_x$ entlang der $x$ Achse und $v_y$ entlang der $y$ Achse. Die Größe des Objekts wird **Geschwindigkeit** genannt und zeigt an, wie viele Meter pro Sekunde das Objekt bedeckt, unabhängig von der Richtung.

Ein Fahrrad hat Komponenten $v_x=-4\,\mathrm{m/s}$ und $v_y=3\,\mathrm{m/s}$. Wenn $x$ nach Osten und $y$ nach Norden zunimmt, zeigt die negative Komponente Bewegung nach Westen und die positive Bewegung nach Norden an, so dass das Fahrrad nach Nordwesten geht. Seine Geschwindigkeit ist
$$
\sqrt{(-4)^2+3^2}\,\mathrm{m/s}=\sqrt{16+9}\,\mathrm{m/s}=5\,\mathrm{m/s}.
$$
Mit $v_x=+4\,\mathrm{m/s}$ würde das Fahrrad nach Nordosten fahren, und die Geschwindigkeit wäre immer noch $5\,\mathrm{m/s}$ weil $(+4)^2=(-4)^2=16$. Die Größe allein gibt daher die Länge des Pfeils an, und die Richtung des Vektors kommt von den Zeichen der Komponenten.
:::

:::esempio{titolo="Von den Orten zur mittleren Geschwindigkeit"}
Ein Punkt geht von $A=(-2;1)\,\mathrm m$ auf $B=(4;-2)\,\mathrm m$ in $3\,\mathrm s$. In Koordinatenpaaren wird ein Semikolon verwendet, da in der italienischen Konvention das Komma der Dezimaltrenner ist. Die Koordinaten von $A$ werden von denen von $B$ in derselben Reihenfolge abgezogen.
$$
\Delta\vec r=\bigl(4-(-2);\,-2-1\bigr)\,\mathrm m=(6;-3)\,\mathrm m.
$$
Die **mittlere Geschwindigkeit** ist die Verschiebung geteilt durch die Dauer der Bewegung. Jedes Bauteil wird durch $3\,\mathrm s$ geteilt und die mittlere Geschwindigkeit $(2;-1)\,\mathrm{m/s}$, mit Betrag $\sqrt{2^2+(-1)^2}\,\mathrm{m/s}=\sqrt5\,\mathrm{m/s}\approx2{,}24\,\mathrm{m/s}$, erreicht. Die gleiche Durchschnittsgeschwindigkeit ergibt sich aus der Fahrt von sechs Metern rechts und dann drei Meter unten (die gestrichelte Route in der Abbildung), vorausgesetzt, die Gesamtdauer beträgt drei Sekunden, da die Verschiebung und die Dauer gleich sind.

Im ersten Fall, wenn die Fahrt das direkte Segment von $A$ bis $B$ ist, beträgt die zurückgelegte Strecke $\sqrt{6^2+3^2}\,\mathrm m=\sqrt{45}\,\mathrm m\approx6{,}71\,\mathrm m$. In der zweiten ist es $6+3=9\,\mathrm m$. Die **durchschnittliche Geschwindigkeit** ist die zurückgelegte Strecke, die durch die Dauer geteilt wird, so dass für die zweibeinige Strecke $\dfrac{9}{3}\,\mathrm{m/s}=3\,\mathrm{m/s}$ ist. Der durchschnittliche Geschwindigkeitsvektor hängt nur von den Ausgangs- und Endpositionen ab. Die Durchschnittsgeschwindigkeit hängt auch von der Länge der tatsächlich zurückgelegten Strecke ab.

::grafico{segmenti="-2,1,4,1;4,1,4,-2" vettori="-2,1,4,-2" punti="-2,1,pieno;4,-2,pieno" etichette="-2.45,1.42,A;4.16,-1.8,B;0.7,0.03,Δr" xmin=-3 xmax=5.2 ymin=-3 ymax=2 uguale=1 nomi="x (m),y (m)" titolo="Der gestrichelte Weg und der direkte Weg verbinden dieselben Punkte A und B."}
:::

## Überlagerung von Bewegungen

:::teorema{#composizione titolo="Die Achsen getrennt untersuchen"}
Bewegung in einer Ebene wird als zwei Geradenbewegungen untersucht, die zusammen stattfinden, eine entlang der $x$ Achse und eine entlang der $y$ Achse. Die **-Positionsgleichungen** $x(t)$ und $y(t)$ (vgl. "$x$ von $t$" und "$y$ von $t$) geben die beiden Koordinaten als Funktionen der Zeit $t$. Die Verschiebung entlang der $x$ Achse kommt nur aus den Daten entlang $x$ und die Verschiebung entlang $y$ nur aus den Daten entlang $y$. Die beiden Koordinaten werden dann auf **gleich gleich nah** bewertet, da sie zusammen nur eine Körperposition beschreiben.

Wenn die Geschwindigkeitskomponenten konstant sind, ist die Verschiebung entlang jeder Achse die Geschwindigkeitskomponente, die die Dauer malt, wie in einer einheitlichen Geradenbewegung, d. h. Bewegung entlang einer geraden Linie bei konstanter Geschwindigkeit. Zum Beispiel mit $v_x=3\,\mathrm{m/s}$ und $v_y=-2\,\mathrm{m/s}$, nach $4\,\mathrm{s}$
$$
\Delta x=3\cdot4\,\mathrm m=+12\,\mathrm m,\qquad \Delta y=(-2)\cdot4\,\mathrm m=-8\,\mathrm m.
$$
Die beiden Größen werden dann im Verschiebungsvektor $(12;-8)\,\mathrm m$ kombiniert.
:::

:::esempio{titolo="Gleiche Zeitdauer, unterschiedliche Maßstäbe"}
Ein Objekt hat Positionsgleichungen $x=2+3t$ und $y=6-t^2$ in SI-Einheiten. SI steht für das Internationale Einheitensystem, so dass die Koordinaten in Metern und die Zeit in Sekunden sind. Nach $2\,\mathrm{s}$ sind die Koordinaten $x=2+3\cdot2=8$ und $y=6-2^2=2$, also liegt das Objekt bei $(8,2)$ in Metern.

Die Grafik von $x$ in Abhängigkeit von der Zeit ist eine steigende Linie mit **slope** $3\,\mathrm{m/s}$. Die Steigung ist die Zunahme der Menge auf der vertikalen Achse für jede Einheit auf der horizontalen Achse, so dass hier $x$ wächst um $3\,\mathrm m$ jede Sekunde. Der Graph von $y$ in Abhängigkeit von der Zeit ist ein Parabel, weil $y$ $t^2$ enthält. In der Abbildung teilen sich die beiden Kurven die gleiche Zeitachse. Punkt $A$ auf der Geraden und Punkt $B$ auf der Parabel werden bei $t=2\,\mathrm s$ gelesen und geben dem Paar $(8,2)$. Die Fläche in der $xy$ Ebene, die durch unterschiedliche Zeit erhalten wird, ist ein separater Graph. Es zeigt die durch das Objekt hindurchgeführten Punkte im Raum, wobei beide Achsen in Metern gemessen werden.

::grafico{f="2+3*x;6-x^2" punti="2,8,pieno,A;2,2,pieno,B" xmin=0 xmax=3 ymin=-4 ymax=12 nomi="t (s),componenti (m)" legenda="x(t);y(t)" titolo="A und B sind Komponenten, die bei 2 s auf derselben Zeitachse abgelesen werden."}
:::

:::esempio{titolo="Zwei Bahnen kreuzen sich"}
Zwei Sensoren verfolgen die Punkte $A$ und $B$ im gleichen Referenzrahmen mit einer gemeinsamen Uhr und $t\geq0$. Ihre Positionen sind $A(t)=(t;2t)$ und $B(t)=(4-t;3)$, mit Koordinaten in Metern und Zeiten in Sekunden. Für $A$ ist die vertikale Koordinate immer doppelt so horizontal, so dass ihr Weg auf der Geraden $y=2x$ liegt. Für $B$ ist die vertikale Koordinate immer $3$, also liegt ihr Weg auf der horizontalen Gerade $y=3$. Auf der ersten Gerade ist der Punkt mit $y=3$ $x=1{,}5$, also gehen beide Strecken von $P=(1{,}5;3)\,\mathrm m$.

Um die Ankunftszeit bei $P$ zu finden, kehren Sie zu den beiden Positionsgleichungen zurück. Die Ziffer $A$ hat $1{,}5\,\mathrm m$ auf $t=1{,}5\,\mathrm s$ geschraubt. Die Ziffer $B$ ist gleich, wenn $4-t=1{,}5$, d. h. $t=2{,}5\,\mathrm s$. Die Überquerung der Wege zeigt daher nur einen Ort an, durch den beide Punkte, möglicherweise zu verschiedenen Zeiten, hindurchgehen. Die beiden Punkte **treffen sich** wenn sie sich im gleichen Moment an derselben Stelle befinden, d.h. wenn ein Wert von $t$ beide Bedingungen zusammen erfüllt
$$
\begin{cases}
x_A(t)=x_B(t),\\
y_A(t)=y_B(t).
\end{cases}
$$
Hier sind die horizontalen Koordinaten gleich, wenn $t=4-t$, d.h. $2t=4$ und $t=2\,\mathrm s$. Die bestellten sind gleich, wenn $2t=3$, das heißt $t=1{,}5\,\mathrm s$. Die zwei Mal unterscheiden, so dass kein Augenblick erfüllt beide Bedingungen und die Punkte nicht erfüllen. Mit dem Gesetz $B(t)=(3-t;3)$ wären die Abszissese gleich, wenn $t=3-t$, d.h. $t=1{,}5\,\mathrm s$, derselbe Moment wie die Ordinierten. In diesem Fall würden die beiden Punkte auf $P$ tagen. Die Flugbahn von $B$ bleibt die Gerade $y=3$, also ändert sie die Ausgangsposition von $B$ nur die Durchfahrtszeit um $P$.

::grafico{vettori="0,0,2.4,4.8;4,3,0.3,3" punti="0,0,pieno;4,3,pieno;1.5,3,pieno" etichette="0.27,0.87,A;3.64,3.34,B;1.66,2.73,P" xmin=-0.6 xmax=4.6 ymin=-0.6 ymax=5.5 uguale=1 nomi="x (m),y (m)" titolo="P liegt auf beiden Bahnen. A passiert den Punkt nach 1,5 s und B nach 2,5 s."}
:::

## Waagerechter Wurf

:::teorema{#lancio titolo="Von einer Tischkante aus"}
Eine Kugel hinterlässt eine Kante der Höhe $h$ mit einer horizontalen Anfangsgeschwindigkeit von $u_0>0$ (lesen Sie "u nought"). Die $x$ Achse wird in Startrichtung und die $y$ Achse nach oben mit Höhe Null auf Bodenebene gewählt. Die **Tasso** ist die Höhe des Balls über dem Boden. Die einzige Kraft auf der Kugel ist das Gewicht, das senkrecht ist. Beschleunigung ist die Änderung der Geschwindigkeit in jeder Sekunde. Die horizontale Beschleunigung ist also null und die vertikale Beschleunigung ist die Schwerkraft $g$, etwa $9{,}81\,\mathrm{m/s^2}$, nach unten gerichtet. Da die $y$ Achsenpunkte nach oben gerichtet sind, beträgt die Vertikalkomponente der Beschleunigung $-g$.

Entlang $x$ ist die Bewegung daher gleichförmig, mit konstanter Geschwindigkeit $u_0$. Entlang $y$ wird die Bewegung gleichmäßig beschleunigt, d.h. die Geschwindigkeit ändert sich jede Sekunde um die gleiche Menge und beginnt mit Null vertikaler Geschwindigkeit, weil der Start horizontal ist. Die Positions- und Geschwindigkeitsgleichungen sind
$$
x(t)=u_0t,\quad y(t)=h-\frac12gt^2,\qquad
v_x(t)=u_0,\quad v_y(t)=-gt.
$$
Ein Stoß mit dem Boden tritt auf, wenn $y=0$. Die Gleichung $h-\dfrac12gt^2=0$ wird jeweils einen Schritt nach dem anderen gelöst.
$$
\frac12gt^2=h,\qquad t^2=\frac{2h}{g},\qquad t=\sqrt{\frac{2h}{g}}.
$$
Von den beiden Lösungen wird die positive Wurzel genommen, da die Zeit vom Start an gezählt wird. Dies ist die Flugzeit $t_f=\sqrt{\dfrac{2h}{g}}$. Die **Range** ist die horizontale Verschiebung bis zum Aufprall und entspricht $R=u_0t_f$. Horizontale Geschwindigkeit beeinflusst den Bereich, während die Flugzeit nur von $h$ und $g$ abhängt. Die Erhöhung der Größe von $u_0$ lässt den Ball gleichzeitig in der Luft und trägt ihn horizontal jede Sekunde weiter.
:::

:::osservazione{#traiettoria titolo="Die Parabel im Raum"}
Die Form des Pfades wird durch die Entfernung der Zeit von den Positionsgleichungen gefunden. Die horizontale Gleichung ergibt $t=\dfrac{x}{u_0}$, die in die vertikale Gleichung ersetzt wird.
$$
y=h-\frac12g\left(\frac{x}{u_0}\right)^2=h-\frac{g}{2u_0^2}x^2.
$$
Die horizontale Koordinaten sind nun in Metern angeordnet, und die Kurve ist eine Parabel. Die Kurve endet beim Aufprall, da nach dem Zusammenstoß die Fluggleichungen nicht mehr gelten. Wenn eine Kugel fallen gelassen wird und eine andere horizontal aus der gleichen Höhe im gleichen Moment gestartet wird, beginnen beide mit Null vertikale Geschwindigkeit. Sie haben also dieselbe Koordinaten $y(t)$, während beide im Flug sind. Die zweite bewegt sich auch horizontal. Wenn ihre Landeflächen in der gleichen Höhe sind, erreichen sie die beiden Kugeln im gleichen Moment.
:::

:::esempio{titolo="Auftreffpunkt und Richtung der Geschwindigkeit"}
Der Ball wird ab $h=5\,\mathrm{m}$ bei $3\,\mathrm{m/s}$ mit $g=10\,\mathrm{m/s^2}$ gestartet. Die Flugzeit beträgt $t_f=\sqrt{\dfrac{2\cdot5}{10}}\,\mathrm s=\sqrt1\,\mathrm s=1\,\mathrm{s}$ und die horizontale Koordinate beim Aufprall $x=3\cdot1\,\mathrm m=3\,\mathrm{m}$. In diesem Moment $v_x=3\,\mathrm{m/s}$ und $v_y=-10\cdot1\,\mathrm{m/s}=-10\,\mathrm{m/s}$, so dass der Ball nach rechts und unten bewegt. Die Geschwindigkeit bei Aufprall ist
$$
\sqrt{3^2+(-10)^2}\,\mathrm{m/s}=\sqrt{9+100}\,\mathrm{m/s}=\sqrt{109}\,\mathrm{m/s}\approx10{,}4\,\mathrm{m/s}.
$$
Die Berechnung verwendet beide Komponenten, da eine einzelne Komponente nicht ausreicht, um die Größe zu bestimmen. In der Abbildung geht der Weg vom Startpunkt $L$, in Höhe $5\,\mathrm m$, zum Aufschlagpunkt $I$, $3\,\mathrm m$ von der Vertikalen durch den Startpunkt.

::grafico{curve="t,5-(5/9)*t^2,0,3" punti="0,5,pieno,L;3,0,pieno" etichette="3.04,0.57,I" xmin=0 xmax=3.5 ymin=0 ymax=6 nomi="x (m),y (m)" titolo="Von L bis I ist die Bahn eine Parabel. Die Wurfweite beträgt 3 m."}
:::

:::esempio{titolo="Den Wurf aus den Messwerten rekonstruieren"}
Ein horizontal gestarteter Ball hat $x=4\,\mathrm m$ und die Höhe $y=15\,\mathrm m$ nach $1\,\mathrm s$. Seine initiale horizontale Koordinate ist Null, der Luftwiderstand ist vernachlässigbar und $g=10\,\mathrm{m/s^2}$. Das Gesetz $x=u_0t$ gibt $u_0=\dfrac{4\,\mathrm m}{1\,\mathrm s}=4\,\mathrm{m/s}$. In dieser Sekunde ist der Ball um $\dfrac{1}{2} gt^2=\dfrac12\cdot10\cdot1^2\,\mathrm m=5\,\mathrm m$ gefallen, so dass er von $15+5=20\,\mathrm m$ gestartet wurde. Die Flugzeit ist $\sqrt{\dfrac{2\cdot20}{10}}\,\mathrm s=\sqrt4\,\mathrm s=2\,\mathrm s$. Die Tabelle vergleicht die Koordinaten und die vertikale Geschwindigkeitskomponente dreimal.

| t (s) | x (m) | y (m) | $v_y$ (m/s) |
| ---: | ---: | ---: | ---: |
| 0 | 0 | 20 | 0 |
| 1 | 4 | 15 | -10 |
| 2 | 8 | 0 | -20 |

Die horizontale Position steigt immer um vier Meter in einer Sekunde. Die Höhe sinkt in der ersten Sekunde um fünf Meter und in der zweiten um fünfzehn. Der Geschwindigkeitsgraph erklärt den Unterschied. In einem Geschwindigkeits-Zeit-Diagramm entspricht die Fläche zwischen Kurve und Zeitachse der Verschiebung, und sie wird mit einem Minuszeichen gezählt, wenn die Geschwindigkeit negativ ist. Die $v_x$ Kurve gibt zwei gleiche Rechtecke, jedes von Fläche $4\cdot1=4\,\mathrm m$. Die Bereiche zwischen der $v_y$-Kurve und der Zeitachse sind stattdessen negativ und haben in den beiden Intervallen unterschiedliche Größen. Der Zwei-Sekunden-Flug entspricht einer Reichweite von $4\cdot2=8\,\mathrm m$. Nach $2\,\mathrm s$ ist der Ball auf dem Boden, so dass die Fluggleichungen nur bis zu diesem Augenblick gelten.

Die Bereiche für die Vertikalkomponente können mit den mittleren Geschwindigkeiten in jeder Sekunde überprüft werden. In gleichmäßig beschleunigter Bewegung ist die mittlere Geschwindigkeit über ein Intervall der Mittelwert der Werte am Anfang und am Ende. In der ersten Sekunde ist der Durchschnitt $\dfrac{0-10}{2}\,\mathrm{m/s}=-5\,\mathrm{m/s}$. Im zweiten ist es $\dfrac{-10-20}{2}\,\mathrm{m/s}=-15\,\mathrm{m/s}$ wert. Die Multiplikation um die eine Sekunde Dauer erholt sich in der Höhe von $5\,\mathrm m$ und $15\,\mathrm m$.

::grafico{curve="t,4,0,2;t,-10*t,0,2" punti="0,0,pieno;1,-10,pieno;2,-20,pieno" segmenti="1,0,1,-10;2,0,2,-20" xmin=0 xmax=2.12 ymin=-24 ymax=8 nomi="t (s),v (m/s)" legenda="v_x;v_y" titolo="Die waagerechte Komponente bleibt bei 4 m/s. Die senkrechte nimmt jede Sekunde um 10 m/s ab."}
:::

## Periodendauer und Frequenz

:::definizione{#periodo titolo="Umdrehungen zählen"}
Ein Körper ist in **gleichmäßig kreisförmiger Bewegung**, wenn er einen Umfang mit konstanter Geschwindigkeit durchläuft, wie ein Punkt am Rand eines Rades, das immer auf die gleiche Weise dreht. Die Dauer der **Zeit** $T$ ist die Dauer einer Drehung. Die **Frequenz** $f$ ist die Anzahl der in einer Sekunde abgeschlossenen Umdrehungen. Wenn die Bewegung konstante Frequenz hat und $N$ Umdrehungen in einem Zeitintervall $\Delta t$ beobachtet werden, dann
$$
f=\frac{N}{\Delta t},\qquad T=\frac{\Delta t}{N},\qquad fT=1.
$$
Die letzte Gleichheit folgt aus den ersten beiden, weil $\dfrac{N}{\Delta t}\cdot\dfrac{\Delta t}{N}=1$. Daher ist $T=\dfrac1f$, das heißt, die Periode die gegenseitige Frequenz. Die Frequenz wird in Hertz (Hz) mit $\mathrm{Hz}=\mathrm{s^{-1}}$ gemessen. Das Symbol $\mathrm{s^{-1}}$ bedeutet $\dfrac{1}{\mathrm s}$, also ist $1\,\mathrm{Hz}$ eine Umdrehung pro Sekunde. Wenn das Rad $24$ Umdrehungen in $6\,\mathrm{s}$, dann $f=\dfrac{24}{6}\,\mathrm{Hz}=4\,\mathrm{Hz}$ und $T=\dfrac{6}{24}\,\mathrm{s}=0{,}25\,\mathrm{s}$ macht. Ein Wert in Umdrehungen pro Minute wird durch $60$ geteilt, da eine Minute $60$ Sekunden enthält. $120$ Umdrehungen pro Minute entsprechen beispielsweise $\dfrac{120}{60}\,\mathrm{Hz}=2\,\mathrm{Hz}$. Wenn die Frequenz steigt, nimmt die Periode ab, weil eine Umdrehung weniger Zeit braucht.
:::

:::esempio{titolo="Nach einer Periode hat die horizontale Koordinate wieder denselben Wert"}
Ein Punkt auf dem Rand einer Scheibe mit einem Radius von $2\,\mathrm m$ beginnt in der rechten Position und dreht sich gleichmäßig gegen den Uhrzeigersinn (gegenüber den Händen einer Uhr), wobei jede $4\,\mathrm{s}$ Umdrehungen abgeschlossen werden. Das Zentrum der Scheibe ist der Ursprung der Achsen. Die horizontale Koordinaten $x$ des Punktes ist seine **Projektion** auf die $x$ Achse, d.h. der Punkt der Achse direkt unterhalb oder darüber.

Nach einem Viertel einer Periode, das heißt nach $1\,\mathrm s$, hat der Punkt eine Viertelwende gemacht und befindet sich an der Spitze der Scheibe, auf der positiven vertikalen Achse. Die horizontale Koordinate, zunächst $2\,\mathrm{m}$, ist somit bei $1\,\mathrm{s}$ gleich Null. A $2\,\mathrm{s}$ der Punkt hat eine halbe Runde und ist in der Position links, mit $x=-2\,\mathrm{m}$. A $4\,\mathrm{s}$ beendete die Runde und $x$ kehrte zum ursprünglichen Wert zurück. In der Grafik sind die Punkte $A$, $B$, $C$ und $D$ die Werte $0$, $1$, $2$ und $4\,\mathrm s$.

::grafico{f="2*cos(PI*x/2)" punti="0,2,pieno,A;1,0,pieno,B;2,-2,pieno,C;4,2,pieno,D" xmin=0 xmax=4.3 ymin=-2.6 ymax=2.6 nomi="t (s),x (m)" titolo="Die waagerechte Projektion wiederholt sich nach 4 s."}
:::

:::esempio{titolo="Zwei Durchgänge durch dieselbe senkrechte Linie"}
Auf der Scheibe im vorhergehenden Diagramm, bei $1\,\mathrm s$ ist der Punkt bei $(0;2)\,\mathrm m$. A $3\,\mathrm s$, nach drei Vierteln Fahrt, ist es $(0;-2)\,\mathrm m$. Ein Sensor, der die horizontale Projektion liest, gibt in beiden Fällen Null. In der ersten Passage jedoch nimmt die Projektion ab, weil sich der Punkt nach links bewegt, während er in der zweiten sich erhöht. Die beiden Messwerte haben die gleiche horizontale Koordinaten und entsprechen zwei verschiedenen Positionen auf dem Kreis, die in der Abbildung dargestellt sind.

Die Periode ist die Zeit, nach der der Punkt mit der gleichen Bewegungsrichtung an dieselbe Position zurückkehrt. Um ihn zu messen, kann man den Punkt, der durch die gleiche Position in der Rotation geht, verfolgen oder zwei aufeinanderfolgende Maxima seiner horizontalen Projektion wählen, hier bei $0\,\mathrm s$ und bei $4\,\mathrm s$. Für einen Sensor, der nur die Zeiten aufzeichnet, in denen die Projektion Null ist, werden zwei Kreuzungen gewählt, in denen sich die Projektion in die gleiche Richtung ändert, sowohl abnehmend als auch beide ansteigend. In diesem Beispiel trennen zwei Sekunden aufeinanderfolgende Nullen, das heißt eine halbe Periode, während die Periode vier ist. Die Richtung der Kreuzung unterscheidet daher die beiden Hälften der Umdrehung.

::grafico{curve="2*cos(t),2*sin(t),0,6.2831853" punti="2,0,pieno;0,2,pieno;0,-2,pieno" etichette="1.31,0.36,0 s;0.23,2.2,1 s;0.23,-2.3,3 s" xmin=-2.65 xmax=2.92 ymin=-2.7 ymax=2.7 uguale=1 nomi="x (m),y (m)" titolo="Zu den Zeitpunkten 1 s und 3 s ist die Abszisse jeweils x = 0. Die Ordinaten sind entgegengesetzt."}
:::

## Tangential- und Winkelgeschwindigkeit

:::teorema{#circolare titolo="Die Länge eines Umlaufs"}
Die Länge einer Rundung im Radius von $r$ ist die Länge des Umfanges, $2\pi r$, wobei $\pi$ (es heißt "griechisch") ungefähr $3{,}14$ gilt. Winkel werden hier in **radians** (Symbol $\mathrm{rad}$) gemessen. Ein Zentralwinkel von $1\,\mathrm{rad}$ entspricht einem Bogen, der so lang wie der Radius ist. Bei einem Bogen von $s$ Länge beträgt der Winkel in Radianten $\dfrac{s}{r}$. Für eine komplette Drehung ist der Bogen $2\pi r$ und der Winkel $\dfrac{2\pi r}{r}=2\pi$ Radiante, das heißt $360^\circ$.

Die **Winkelgeschwindigkeit** $\omega$ (griechisch, heißt "omega") ist der Winkel, der in einer Sekunde vom Radius gefegt und in $\mathrm{rad/s}$ gemessen wird. In einer gleichmäßigen Kreisbewegung fegt der Radius $2\pi$ Radiante in einer Periode, so dass die Größe der Winkelgeschwindigkeit $\omega=\dfrac{2\pi}{T}$ beträgt. Da $\dfrac1T=f$, auch $\omega=2\pi f$. Die **Tangentialgeschwindigkeit** ist die Punktgeschwindigkeit entlang des Umfangs. Seine Größe ist die Länge einer Umdrehung, geteilt durch die Dauer einer Umdrehung, und seit $\dfrac{2\pi}{T}=\omega$,
$$
v=\frac{2\pi r}{T}=\omega r.
$$
Die Geschwindigkeit zeigt sich in Richtung der Rotation entlang der Tangente zum Kreis. Der **Tangent** an einem Punkt ist die Linie, die den Kreis nur an diesem Punkt berührt und senkrecht zum Radius ist. Zwei Punkte auf der gleichen Scheibe fixiert fegen den gleichen Winkel in der gleichen Zeit, so dass sie die gleichen $\omega$. Der Punkt weiter vom Zentrum hat eine größere Geschwindigkeit, weil sein Bogen für den gleichen Winkel länger ist.
:::

:::esempio{titolo="Punkte in verschiedenen Abständen vom Mittelpunkt"}
Eine Scheibe dreht sich bei $f=2\,\mathrm{Hz}$. Zwei Zeichen sind in Entfernungen $0{,}20\,\mathrm{m}$ und $0{,}40\,\mathrm{m}$ vom Zentrum. Beide haben $\omega=2\pi\cdot2\,\mathrm{rad/s}=4\pi\,\mathrm{rad/s}$. Ihre Geschwindigkeiten sind
$$
v_A=4\pi\cdot0{,}20\,\mathrm{m/s}=0{,}8\pi\,\mathrm{m/s},\qquad v_B=4\pi\cdot0{,}40\,\mathrm{m/s}=1{,}6\pi\,\mathrm{m/s},
$$
Das heißt, $2{,}51\,\mathrm{m/s}$ und $5{,}03\,\mathrm{m/s}$. Das Verhältnis der Geschwindigkeit entspricht dem der Strahlen, weil $\dfrac{1{,}6\pi}{0{,}8\pi}=2$ und $\dfrac{0{,}40}{0{,}20}=2$. Bei fester Frequenz ist die Geschwindigkeit also direkt proportional zum Radius, d.h. sie verdoppelt sich, wenn sich der Radius verdoppelt, und ihr Graph in Abhängigkeit von $r$ ist eine Gerade durch den Ursprung, wie in der Abbildung.

::grafico{f="4*PI*x" punti="0.2,2.513274,pieno;0.4,5.026548,pieno" segmenti="0.2,0,0.2,2.513274;0.4,0,0.4,5.026548" etichette="0.185,-0.48,0,2;0.385,-0.48,0,4;0.2,2.99,A;0.4,5.51,B" xmin=0 xmax=0.5 ymin=0 ymax=7 nomi="r (m),v (m/s)" titolo="Von A nach B verdoppelt sich der Betrag der Tangentialgeschwindigkeit."}
:::

:::osservazione{titolo="Drehsinn und Bogenlänge"}
Ein Drehwinkel ist $\Delta\theta$ geschrieben ($\theta$ ist der griechische Buchstabe "theta"). Wenn gegen den Uhrzeigersinn positiv gewählt wird, entspricht eine im Uhrzeigersinn gedrehte Viertelkurve $\Delta\theta=-\dfrac{\pi}{2}\,\mathrm{rad}$, da ein Viertel $2\pi$ $\dfrac{\pi}{2}$ ist. Auf einem Rad mit Radius von $0{,}60\,\mathrm m$ geht der Punkt durch einen langen Bogen von $0{,}60\cdot\dfrac{\pi}{2}\,\mathrm m=0{,}30\pi\,\mathrm m\approx0{,}94\,\mathrm m$. Die Größe des Winkels wird für diese Länge verwendet. Das Zeichen zeichnet die Drehrichtung auf.

Bei gleichmäßiger Drehung, wenn der Viertelrunde $0{,}50\,\mathrm s$ dauert, ist die Winkelgeschwindigkeit, d.h. das Winkelgeschwindigkeitsmodul, $\dfrac{\pi}{2}\cdot\dfrac{1}{0{,}50}\,\mathrm{rad/s}=\pi\,\mathrm{rad/s}$ wert. Die signierte Winkelgeschwindigkeit ist $-\pi\,\mathrm{rad/s}$ in der gewählten Konvention, da die Rotation im Uhrzeigersinn ist. Eine komplette Fahrt dauert vier Viertel, also ist die Zeit $4\cdot0{,}50\,\mathrm s=2\,\mathrm s$ wert. Die Drehrichtung ändert in derselben Periode das Vorzeichen der Winkelgeschwindigkeit, während der Punkt dieselbe Bogenlänge mit derselben Tangentialgeschwindigkeit abdeckt.
:::

## Zentripetalbeschleunigung

:::teorema{#centripeta titolo="Die Richtung der Geschwindigkeit ändert sich"}
Die **Beschleunigung** die Änderung des Geschwindigkeits-Vektors, geteilt durch die Zeit, in der es stattfindet. Der Geschwindigkeitsvektor ändert sich, wenn sich seine Größe ändert, und auch, wenn sich nur seine Richtung ändert. In gleichmäßiger Kreisbewegung bleibt die Geschwindigkeit konstant, während sich zwischen zwei Punkten auf dem Kreis die Geschwindigkeitsrichtung ändert, da sie immer Tangente ist. Um die Änderung zu finden, werden die beiden Geschwindigkeitsvektoren mit demselben Anfangspunkt gezeichnet, und die Änderung ist der Pfeil von der Spitze der ersten bis zur Spitze der zweiten. Wenn die beiden Punkte sehr nahe sind, zeigt dieser Pfeil fast in Richtung der Mitte des Kreises. Für die Beschleunigung ist in einem Augenblick genau **radial**, d.h. entlang des Radius und nach innen in Richtung Zentrum. Aus diesem Grund wird sie **zentripetale Beschleunigung** (Zeugnung auf die Mitte) genannt und $a_c$ geschrieben. Ihr Formular ist
$$
a_c=\frac{v^2}{r}=\omega^2r.
$$
Die Formel wird wie folgt erhalten. In einem kleinen Intervall $\Delta t$ dreht sich der Radius um einen Winkel $\Delta\theta$. Die beiden Geschwindigkeiten sind senkrecht zu den beiden Radien, so dass sie auch den Winkel $\Delta\theta$ miteinander bilden. Die beiden Geschwindigkeitsvektoren, beide der Länge $v$, sind Seiten eines Dreiecks mit einem gemeinsamen Anfangspunkt, und die dritte Seite ist die Änderung der Geschwindigkeit. Wenn der Winkel klein ist, ist die dritte Seite fast gleich dem Radiusbogen $v$ und Winkel $\lvert\Delta\theta\rvert$, so dass der Betrag der Geschwindigkeitsänderung etwa $v\lvert\Delta\theta\rvert$ beträgt. Die Division durch $\Delta t$ ergibt ungefähr $v\omega$, weil $\dfrac{\lvert\Delta\theta\rvert}{\Delta t}=\omega$. Unter kleineren und kleineren Intervallen wird die Annäherung exakt, und $a_c=v\omega$. Da $\omega=\dfrac{v}{r}$, es ist $v\omega=\dfrac{v^2}{r}$. Da $v=\omega r$ hat man auch $v\omega=\omega^2r$.

Die gleiche Beziehung drückt zwei unterschiedliche Abhängigkeiten aus, je nachdem, welche Menge fixiert bleibt. Bei festem $v$ gibt ein größerer Radius eine kleinere Beschleunigung, weil $r$ im Nenner von $\dfrac{v^2}{r}$ liegt. Bei festem $\omega$ gibt ein größerer Radius eine größere Beschleunigung, weil $r$ $\omega^2$ multipliziert.
:::

:::esempio{titolo="Geschwindigkeit und Beschleunigung am selben Punkt"}
Ein Punkt bewegt sich um einen Radiuskreis von $2\,\mathrm{m}$ bei Geschwindigkeit $4\,\mathrm{m/s}$. Bei Punkt $P$ rechts vom Zentrum $O$, wenn gegen den Uhrzeigersinn geht, ist die Geschwindigkeit tangent und zeigt auf. Die Beschleunigung zeigt nach links, also nach links, mit der Magnitude $\dfrac{4^2}{2}\,\mathrm{m/s^2}=\dfrac{16}{2}\,\mathrm{m/s^2}=8\,\mathrm{m/s^2}$. Die beiden Pfeile in der Figur sind senkrecht, weil die Tangente senkrecht zum Radius ist. Ihre Richtungen wiederholen jede Umdrehung.

::grafico{curve="2*cos(t),2*sin(t),0,6.2831853" vettori="2,0,2,1.6,v;2,0,0.85,0,a" punti="0,0,pieno;2,0,pieno,P" xmin=-2.8 xmax=3 ymin=-2.8 ymax=2.8 uguale=1 nomi="x (m),y (m)" titolo="Rechts vom Mittelpunkt verläuft die Geschwindigkeit tangential und die Beschleunigung zeigt nach O."}
:::

:::attenzione
Eine konstante Geschwindigkeit in kreisförmiger Bewegung kann eine Nullbeschleunigung nahelegen. Wenn der Geschwindigkeitsvektor konstant wäre, wäre auch seine Richtung konstant und die Bewegung wäre gerade. In der Kreisbewegung ist die Geschwindigkeit tangent und ändert sich von Punkt zu Punkt, so dass die Beschleunigung nicht Null ist. Zum Beispiel, $2\,\mathrm{m}$ von der Mitte und $4\,\mathrm{m/s}$ ist es $8\,\mathrm{m/s^2}$.
:::

:::esempio{titolo="Den Radius unter zwei Bedingungen vergleichen"}
Betrachten wir den Punkt bei $r=2\,\mathrm m$ Reisen bei $v=4\,\mathrm{m/s}$. Die Winkelgeschwindigkeit beträgt $\omega=\dfrac{v}{r}=\dfrac{4}{2}\,\mathrm{rad/s}=2\,\mathrm{rad/s}$ und die Zentripetalbeschleunigung $8\,\mathrm{m/s^2}$. Auf einem zweiten Kreis von Radius $4\,\mathrm m$ ist eine Option, um die ursprüngliche Geschwindigkeit zu halten. Die Beschleunigung ist dann $\dfrac{4^2}{4}\,\mathrm{m/s^2}=\dfrac{16}{4}\,\mathrm{m/s^2}=4\,\mathrm{m/s^2}$. Der Weg beugt sich weniger stark für die gleiche Anzahl von Metern pro Sekunde zurückgelegt.

Wenn stattdessen $\omega=2\,\mathrm{rad/s}$ im Radius $4\,\mathrm m$ gehalten wird, deckt der Punkt den doppelten Bogen im gleichen Intervall ab. Es wird $v=\omega r=2\cdot4\,\mathrm{m/s}=8\,\mathrm{m/s}$ und $a_c=\omega^2r=4\cdot4\,\mathrm{m/s^2}=16\,\mathrm{m/s^2}$. In der Grafik durchlaufen die Kurve $a_c=\dfrac{16}{r}$ (Geschwindigkeit bei $4\,\mathrm{m/s}$) und die Gerade $a_c=4r$ (Winkelgeschwindigkeit bei $2\,\mathrm{rad/s}$) denselben Ausgangspunkt, $r=2\,\mathrm m$ und $a_c=8\,\mathrm{m/s^2}$, weisen aber unterschiedliche Trends auf. Um zu entscheiden, ob $a_c$ bei einer Änderung des Radius steigt oder abnimmt, muss man wissen, welche von $v$ und $\omega$ fixiert bleibt.

::grafico{f="16/x;4*x" punti="2,8,pieno;4,4,pieno;4,16,pieno" segmenti="4,4,4,16" xmin=1 xmax=5 ymin=0 ymax=21 nomi="r (m),a_c (m/s²)" legenda="\text{Fester Geschwindigkeitsbetrag};\text{Feste Winkelgeschwindigkeit}" titolo="Bei 4 m Radius ergeben sich 4 m/s² für festen Geschwindigkeitsbetrag und 16 m/s² für feste Winkelgeschwindigkeit."}
:::

:::osservazione{titolo="Mittlere Beschleunigung zwischen zwei Phasen"}
Die **mittlere Beschleunigung** die Änderung des Geschwindigkeitsträgers geteilt durch die Zeit, die vergangen ist. Wenn ein Punkt nach rechts vom Zentrum beginnt und gegen den Uhrzeigersinn dreht, ist er nach einer halben Umdrehung links vom Zentrum und seine Geschwindigkeit zeigt nach unten. Wenn die Anfangsgeschwindigkeit $(0;4)\,\mathrm{m/s}$ ist, dann ist die Endgeschwindigkeit $(0;-4)\,\mathrm{m/s}$. Die Änderung ist $(0;-4-4)\,\mathrm{m/s}=(0;-8)\,\mathrm{m/s}$, und sie wird durch die Dauer der Halbrevolution geteilt. Nach einer vollen Umdrehung kehrt die Geschwindigkeit auf ihren ursprünglichen Wert zurück und die Änderung ist $(0;0)$. Die mittlere Beschleunigung über diese Umdrehung liegt somit bei Null, während die momentane Beschleunigung immer noch in Richtung Zentrum zeigt.
:::
