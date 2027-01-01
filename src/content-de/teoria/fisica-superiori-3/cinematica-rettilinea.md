---
titolo: "Kinematik geradliniger Bewegungen"
sommario: "Ort, Geschwindigkeit und Beschleunigung. Diagramme, Ort-Zeit-Gesetze, Bremsvorgänge und abschnittsweise beschriebene Bewegungen."
---

## Ort und Verschiebung

:::definizione{#posizione titolo="Koordinate und Zeitintervall"}
Wir betrachten den bewegten Körper als **Massenpunkt**. Das bedeutet, dass wir seine Form und seine Abmessungen vernachlässigen. Der Punkt bewegt sich auf einer Geraden. Um die Bewegung zu beschreiben, legen wir drei Dinge fest.

- Die **Ursprung** ist der Punkt der Gerade, von dem die Entfernungen gemessen werden.
- Die **positive Richtung** ist die Richtung der Fahrt, in der die Koordinaten zunehmen. Die Gerade mit ihrer Herkunft und positiven Richtung wird die $x$-Achse genannt.
- Die Uhr gibt die Zeit $t$, gemessen in Sekunden.

Ursprung, Richtung und Uhr bilden zusammen den **Bezugssystem**. Die **Position** $x(t)$, vgl. "$x$ von $t$", ist die Koordinaten des Teilchens zum Moment $t$. Die Koordinaten sind positiv, wenn das Teilchen in Bezug auf den Ursprung auf der Seite der positiven Richtung liegt, und negativ, wenn es auf der gegenüberliegenden Seite liegt. Wenn der Ursprung entlang der Achse bewegt wird, ohne seine Richtung umzukehren, ändern sich alle Koordinaten um den gleichen Betrag. Der Unterschied zwischen zwei Koordinaten bleibt jedoch gleich.

Das Symbol $\Delta$ ist der griechische Großbuchstaben delta und bezeichnet die Differenz zwischen einem Endwert und einem Anfangsbuchstaben. Die Subskripte $i$ und $f$ stehen für "Erste" und "Ende". Zwischen den Zeiten $t_i$ und $t_f$, mit $t_f>t_i$, sind zwei Mengen definiert.

- Die **Bewegung** ist $\Delta x=x(t_f)-x(t_i)$, d.h. die Endkoordinierung abzüglich der ursprünglichen.
- Die verstrichene Zeit ist $\Delta t=t_f-t_i$.

Das Vorzeichen $\Delta x$ sagt, auf welcher Seite der Ausgangsposition das Teilchen endet. Wenn $\Delta x>0$, endet das Teilchen auf der Seite der positiven Richtung. Wenn $\Delta x<0$, es endet auf der gegenüberliegenden Seite. Die **-Distanz zurückgelegt** ist stattdessen die Summe der tatsächlichen Längen der zurückgelegten Segmente, die jeweils mit einem positiven Zeichen aufgenommen werden.

Ein Teilchen bewegt sich von $x=2\,\mathrm m$ auf $x=9\,\mathrm m$ und kehrt dann auf $x=5\,\mathrm m$ zurück. Seine Gesamtverschiebung beträgt $\Delta x=5\,\mathrm m-2\,\mathrm m=3\,\mathrm m$. Die nach außen gerichtete Beinlänge misst $9-2=7\,\mathrm m$ und die Rücklaufstrecke $9-5=4\,\mathrm m$, so dass die zurückgelegte Strecke $7+4=11\,\mathrm m$ beträgt. Auf dem Positions-Zeit-Diagramm, mit der Zeit auf der horizontalen Achse und der Position auf der vertikalen, steigt das Teilchen von $2\,\mathrm m$ auf $9\,\mathrm m$ in der ersten $2\,\mathrm s$ und dann fällt auf $5\,\mathrm m$ zum Moment $4\,\mathrm s$.

Wenn die Achse umgekehrt ist, ändert sich die Verschiebung Zeichen, und das gleiche geschieht mit Geschwindigkeit und Beschleunigung. Entfernung und Dauer hängen nicht von dieser Wahl ab. Daher wird in einer Berechnung die Richtung am Anfang fixiert und bis zum Auslegen des Ergebnisses gehalten.
:::

::grafico{curve="t,2+3.5*t,0,2;t,13-2*t,2,4" punti="0,2,pieno;2,9,pieno;4,5,pieno" xmin=-0.2 xmax=4.4 ymin=0 ymax=10 nomi="t (s),x (m)" titolo="Bei 2 s kehrt sich die Bewegungsrichtung um. Der zurückgelegte Weg beträgt 11 m und die gesamte Ortsänderung 3 m"}

:::esempio{titolo="Dieselbe Bewegung bei zwei verschiedenen Ursprüngen"}
Sensor A zeichnet einen Wagen von $x=3\,\mathrm m$ auf $x=11\,\mathrm m$ in $4\,\mathrm s$. Sensor B hat seinen Ursprung an der Stelle, dass A Labels $5\,\mathrm m$ und verwendet die gleiche positive Richtung. Die B, mit dem Spitzenwert angegeben $x'$, so ist es, dass A n $5\,\mathrm m$. In der Referenz von B bewegt sich der Wagen von $x'=3-5=-2\,\mathrm m$ bis $x'=11-5=6\,\mathrm m$. Die Koordinaten der beiden Endpunkte ändern sich jeweils um $-5\,\mathrm m$. Die Subtraktion der ersten Koordinaten vom letzten gibt jedoch für beide Sensoren die gleiche Verschiebung.
$$
\Delta x=11\,\mathrm m-3\,\mathrm m=8\,\mathrm m,\qquad
\Delta x'=6\,\mathrm m-(-2\,\mathrm m)=8\,\mathrm m.
$$
Die mittlere Geschwindigkeit, d.h. die Verschiebung geteilt durch verstrichene Zeit, ist daher $\dfrac{8\,\mathrm m}{4\,\mathrm s}=2\,\mathrm{m/s}$ für beide. Wenn B seine Achse in die entgegengesetzte Richtung zeigt, wird jede Koordinatenrichtung $x'=5\,\mathrm m-x$ und die Koordinaten $x'_i=2\,\mathrm m$ und $x'_f=-6\,\mathrm m$. Die mittlere Geschwindigkeit wird $\dfrac{-6-2}{4}\,\mathrm{m/s}=-2\,\mathrm{m/s}$ und beschreibt das gleiche Bewegung mit der Zeichenkonvention des Sensors B. Auf dem Graphen sind die drei Geraden die Bewegung von A ($x_A$), von B mit der gleichen Richtung ($x_B^{(+)}$) und von B mit der entgegengesetzten Richtung ($x_B^{(-)}$).

::grafico{curve="t,3+2*t,0,4;t,-2+2*t,0,4;t,2-2*t,0,4" legenda="x_A;x_B^{(+)};x_B^{(-)}" punti="0,3,pieno;0,-2,pieno;0,2,pieno;4,11,pieno;4,6,pieno;4,-6,pieno" xmin=0 xmax=4.55 ymin=-8 ymax=12 nomi="t (s),x (m)" titolo="Die drei Geraden beschreiben dieselbe Bewegung. Beim Umkehren der Achse wechselt die Steigung das Vorzeichen."}
:::

## Mittlere und momentane Geschwindigkeit

:::definizione{#velocita titolo="Ortsänderung"}
Die **mittlere Geschwindigkeit** zwischen zwei Augenblicken ist die Verschiebung geteilt durch die Zeit, die vergangen ist.
$$
v_m=\frac{\Delta x}{\Delta t}
$$
Es wird in Metern pro Sekunde gemessen, $\mathrm{m/s}$. Auf einem Positions-Zeit-Diagramm ist die mittlere Geschwindigkeit die Steigung des Segments, das die beiden aufgezeichneten Punkte verbindet. Die **Slope** eines Segments ist das Verhältnis der Änderung der vertikalen Koordinaten zur Änderung der horizontalen, hier $\dfrac{\Delta x}{\Delta t}$. Die Gerade durch zwei Punkte eines Graphen wird als **secant** bezeichnet.

Die **mittlere Geschwindigkeit** ist die zurückgelegte Strecke geteilt durch die Zeit, so ist es nie negativ. Bei einer Reise aus und zurück beträgt die Durchschnittsgeschwindigkeit Null, weil die Verschiebung Null ist, während die Durchschnittsgeschwindigkeit positiv ist. In der Bewegung von $2\,\mathrm m$ zu $9\,\mathrm m$ und Rückkehr zu $5\,\mathrm m$, dauerte $4\,\mathrm s$, die durchschnittliche Geschwindigkeit ist $\dfrac{3}{4}\,\mathrm{m/s}=0{,}75\,\mathrm{m/s}$ und die durchschnittliche Geschwindigkeit ist $\dfrac{11}{4}\,\mathrm{m/s}=2{,}75\,\mathrm{m/s}$.

Die **Instant Speed** $v$ ist die Geschwindigkeit in einem Augenblick, wie sie durch den Geschwindigkeitsmesser angezeigt wird. Es wird durch die Berechnung der durchschnittlichen Geschwindigkeit über kürzere und kürzere Intervalle um den Moment der Interesse, sofern diese Werte nähern sich einer einzigen Zahl. Die momentane Geschwindigkeit ist positiv, wenn sich das Teilchen in die positive Richtung bewegt und negativ in die entgegengesetzte Richtung. Der Wert ohne Zeichen wird als **Magnitude** der Geschwindigkeit oder **Geschwindigkeit** bezeichnet.

Die Geschwindigkeit ist die Steigung des **Tangenten** zum Graphen von $x(t)$, d. h. der Geraden durch den Punkt des Graphen mit der gleichen Steilheit wie der Graphen. Wenn der Graph eine Ecke hat, das heißt, ein Punkt, an dem er einen Winkel bildet, kann sich die Steigung des Stücks nach links und die des Stücks nach rechts unterscheiden. Ein **Modell** ist eine vereinfachte Beschreibung der Bewegung. Ein scharfkantiges Modell beschreibt die Positionen vor und nach einem schnellen Manöver, gibt aber keine einzige Geschwindigkeit bei der idealisierten Schaltzeit.

Betrachten wir $x(t)=2t^2$, mit $x$ in Metern und $t$ in Sekunden. Um die Steigung bei $t=1\,\mathrm s$ zu finden, berechnen Sie die mittlere Geschwindigkeit zwischen Zeit $1$ und Zeit $1+h$, wobei $h$ eine kurze Dauer ist.
$$
\frac{x(1+h)-x(1)}{h}
=\frac{2(1+h)^2-2}{h}
=\frac{2+4h+2h^2-2}{h}
=\frac{4h+2h^2}{h}=4+2h.
$$
Im letzten Schritt wird der Ausdruck durch $h$ geteilt, und die Teilung ist möglich, weil $h$ klein, aber nicht Null ist. Wenn $h$ näher an Null kommt, nähert sich das Verhältnis $4+2h$ $4$, also ist die momentane Geschwindigkeit bei $1\,\mathrm s$ $4\,\mathrm{m/s}$. Die Grafik zeigt die Parabel $x=2t^2$ und ihre Tangente an der Stelle mit Koordinaten $1\,\mathrm s$ und $2\,\mathrm m$.
:::

::grafico{f="2*x^2;4*x-2" punti="1,2,pieno" xmin=0 xmax=2 ymin=0 ymax=8.5 nomi="t (s),x (m)" titolo="Die Tangente im Punkt mit t gleich 1 s hat die Steigung 4 m/s"}

:::esempio{titolo="Die Geschwindigkeit aus Stichproben abschätzen"}
Ein Sensor, der Position nur zu bestimmten Zeiten aufzeichnet, führt **Probenahme** durch. Der Sensor erfasst Positionen von $4\,\mathrm m$, $9\,\mathrm m$ und $16\,\mathrm m$ bei mal $2\,\mathrm s$, $3\,\mathrm s$ und $4\,\mathrm s$.

- Die Steigung für das Intervall vor $3\,\mathrm s$ beträgt $\dfrac{9-4}{3-2}\,\mathrm{m/s}=5\,\mathrm{m/s}$.
- Die Steigung für das nächste Intervall ist $\dfrac{16-9}{4-3}\,\mathrm{m/s}=7\,\mathrm{m/s}$.
- Die beiden äußeren Punkte geben die Schätzung auf die Zeit $3\,\mathrm s$, die $\dfrac{16-4}{4-2}\,\mathrm{m/s}=6\,\mathrm{m/s}$ ist, zentriert an.

Im Konstantenbeschleunigungsmodell ändert sich die Geschwindigkeit linear, d.h. um gleiche Mengen in gleichen Zeiten. Die mittlere Geschwindigkeit über das Intervall entspricht somit der Geschwindigkeit zur Mitte der Zeit. Auf dem Diagramm zeigt sich, dass die Sekante durch die Punkte $2\,\mathrm s$ und $4\,\mathrm s$ parallel zur Tangente bei $3\,\mathrm s$ ist. Bei willkürlicher Bewegung ergibt die Probenahme allein nur durchschnittliche Geschwindigkeiten. Ein Stop oder eine Umkehrung zwischen zwei Messwerten könnte aus den Daten fehlen. Um zu beurteilen, wie zuverlässig die Schätzung der momentanen Geschwindigkeit ist, sind genauere Abstände oder ein Modell der Bewegung erforderlich.

Ein weiteres Bild, bei $t=3{,}5\,\mathrm s$, gibt Position $12{,}4\,\mathrm m$ mit **Unsicherheit** $0{,}2\,\mathrm m$. Die Unsicherheit zeigt, dass die wahre Position zwischen $12{,}4-0{,}2=12{,}2\,\mathrm m$ und $12{,}4+0{,}2=12{,}6\,\mathrm m$ liegt.

- Das Modell $x=t^2$ umfasst $3{,}5^2=12{,}25\,\mathrm m$.
- Die **Interpolation** ist gerade, d. h. das Segment, das die Daten mit $3\,\mathrm s$ und $4\,\mathrm s$ verbindet, sieht die Mitte des Bereichs $\dfrac{9+16}{2}\,\mathrm m=12{,}5\,\mathrm m$ vor.

Beide Vorhersagen liegen innerhalb des gemeldeten Intervalls, so dass beide **kompatibel** mit der Messung sind. Der zusätzliche Bezugssystem macht die Messwerte in der Zeit besser abgesteckt, aber seine Präzision lässt beide Modelle in diesem kurzen Intervall noch kompatibel.

Wenn jede Messwert an den Extremen bei $2\,\mathrm s$ und $4\,\mathrm s$ einen Fehler in der Position von maximal $0{,}2\,\mathrm m$ aufweist, kann die geschätzte Verschiebung höchstens $0{,}2+0{,}2=0{,}4\,\mathrm m$ fehlschlagen. Der größte Effekt tritt auf, wenn eine Messung hoch und die andere niedrig ist. Von $2\,\mathrm s$ kann der Fehler bei der mittleren Geschwindigkeit $\dfrac{0{,}4}{2}\,\mathrm{m/s}=0{,}2\,\mathrm{m/s}$ erreichen. Ein Null-Offset-Fehler, d.h. ein verschobener Nullpunkt des Instruments, der jedem Messwert den gleichen Betrag hinzufügt, löscht den Unterschied ab. Die berechnete Unsicherheit betrifft die Messung der Durchschnittsgeschwindigkeit. Die Identifizierung mit der momentanen Geschwindigkeit bei $3\,\mathrm s$ erfordert auch das Modell.

::grafico{f="x^2" curve="t,6*t-8,2,4;t,6*t-9,2.3,3.88" legenda="\text{Bewegung};\text{Sekante};\text{Tangente}" punti="2,4,pieno;3,9,pieno;4,16,pieno" segmenti="3,3,3,9" xmin=1.8 xmax=4.3 ymin=2 ymax=18.5 nomi="t (s),x (m)" titolo="Die Sekante durch die Endpunkte ist parallel zur Tangente in der Mitte des Zeitintervalls."}
:::

## Gleichförmige Bewegung

:::teorema{#uniforme titolo="Ort-Zeit-Gesetz bei konstanter Geschwindigkeit"}
Eine Bewegung ist **uniform**, wenn die Geschwindigkeit konstant ist. Bei konstanter Geschwindigkeit erzeugen gleiche Zeitintervalle gleiche Verschiebungen. Wenn $x_0$ die Position zur Zeit $t_0$ ist, bewegt sich das Teilchen in der Zeit $t-t_0$ um $v(t-t_0)$, also
$$
x(t)=x_0+v(t-t_0).
$$
Diese Formel wird als **equation der Bewegung** bezeichnet, weil sie die Position in jedem Augenblick gibt. Zum Beispiel hat man mit $x_0=9\,\mathrm m$ bei $t_0=3\,\mathrm s$ und $v=2\,\mathrm{m/s}$, zum Moment $8\,\mathrm s$ $x=9+2\cdot(8-3)=19\,\mathrm m$.

Auf dem Graphen $x$ gegen $t$ ist die Bewegungsgleichung eine Gerade mit Steigung $v$. Bei negativer Geschwindigkeit neigt sich die Gerade nach unten, da die Koordinaten abnimmt. Eine Linie parallel zur Zeitachse hat Nullneigung und stellt Ruhe dar. Das **Intercept** auf der vertikalen Achse ist der Wert $x$ bei $t=0$ und entspricht $x_0$ nur, wenn $t_0=0$. Im vorherigen Beispiel $x(t)=9+2(t-3)=3+2t$ ist der Abfang $3\,\mathrm m$ und unterscheidet sich von $x_0=9\,\mathrm m$.

Zwei Teilchen treffen zusammen, wenn sie gleichzeitig die gleiche Position haben. Um das Treffen zu lokalisieren, werden beide Bewegungsgleichungen im gleichen Bezugssystem und mit derselben Uhr geschrieben. Die Koordinaten werden dann gleich gesetzt. Die Gleichungen $x_A(t)=4+3t$ und $x_B(t)=22-t$ sind in **SI-Einheiten**, d.h. in den Einheiten des Internationalen Systems, geschrieben: $x$ in Metern und $t$ in Sekunden.
$$
4+3t=22-t\ \Longrightarrow\ 4t=18\ \Longrightarrow\ t=\frac{18}{4}\,\mathrm s=4{,}5\,\mathrm s.
$$
Wenn man diesen Moment in beiden Gleichungen ersetzt, erhält man $x_A=4+3\cdot4{,}5=17{,}5\,\mathrm m$ und $x_B=22-4{,}5=17{,}5\,\mathrm m$. Diese Überprüfung vermeidet das Verwirren eines Treffens mit zwei geht durch die gleiche Position zu verschiedenen Zeiten. Die gleiche Zeit kann aus dem Abstand zwischen den beiden Teilchen gefunden werden. Am Anfang ist es $22-4=18\,\mathrm m$ und, da sich die Teilchen aufeinander zubewegen, verringert es jede Sekunde um $3+1=4\,\mathrm m$, die Summe der beiden Geschwindigkeiten. Auf dem Diagramm ist die Begegnung der Punkt, an dem sich die beiden Geraden kreuzen.
:::

::grafico{f="4+3*x;22-x" punti="4.5,17.5,pieno" xmin=0 xmax=6 ymin=0 ymax=26 nomi="t (s),x (m)" titolo="Der Schnittpunkt zeigt denselben Ort zum selben Zeitpunkt"}

:::osservazione{#moto-a-tratti titolo="Aufeinanderfolgende Abschnitte"}
Wenn Bewegung mehrere Stufen hat, hat jede Stufe ihre eigene Dauer und erste Daten. Die zweite Stufe beginnt mit der in der ersten Position erreichten Position. Ein Teilchen beginnt bei $x=0$.

- Für drei Sekunden bei $4\,\mathrm{m/s}$ bewegt es sich um $4\cdot3=12\,\mathrm m$.
- In den nächsten zwei Sekunden bei Geschwindigkeit $-2\,\mathrm{m/s}$ beträgt die Verschiebung $(-2)\cdot2=-4\,\mathrm m$.

Die Gesamtverschiebung beträgt $12-4=8\,\mathrm m$ in $5\,\mathrm s$, also ist die mittlere Geschwindigkeit $\dfrac{8}{5}\,\mathrm{m/s}=1{,}6\,\mathrm{m/s}$. Das arithmetische Mittel der beiden Geschwindigkeiten ist stattdessen $\dfrac{4+(-2)}{2}\,\mathrm{m/s}=1\,\mathrm{m/s}$, weil es ihnen gleiches Gewicht gibt, obwohl sie unterschiedliche Zeitmengen dauern.

Wenn die Gleichung einer Stufe die Zeit verwendet, die vom Stufenwechsel gemessen wird, beginnt die zweite Stufe mit $t-t_1$, wobei $t_1$ die Schaltzeit ist. In der Bewegung gerade beschrieben $t_1=3\,\mathrm s$ und der zweite Abschnitt hat das Gesetz $x=12-2(t-3)$, das $t=5\,\mathrm s$ gibt $8\,\mathrm m$. Die Gleichung einer einzelnen Stufe wird als **Zweige** bezeichnet. Eine aus einem Zweig erhaltene Lösung stellt nur dann ein Ereignis dar, wenn die berechnete Zeit im Intervall dieses Zweigs liegt.
:::

:::esempio{titolo="Unterschiedliche Zeiten auf gleich langen Strecken"}
Ein Radfahrer deckt $600\,\mathrm m$ bei $6\,\mathrm{m/s}$, dann weitere $600\,\mathrm m$ in die gleiche Richtung bei $3\,\mathrm{m/s}$. Das erste Segment nimmt $\dfrac{600}{6}\,\mathrm s=100\,\mathrm s$ und das zweite $\dfrac{600}{3}\,\mathrm s=200\,\mathrm s$. Sie bedeckt $1200\,\mathrm m$ in $300\,\mathrm s$ in allen, also ihre durchschnittliche Geschwindigkeit ist $\dfrac{1200}{300}\,\mathrm{m/s}=4\,\mathrm{m/s}$. Das arithmetische Mittel der beiden Geschwindigkeiten wäre $\dfrac{6+3}{2}\,\mathrm{m/s}=4{,}5\,\mathrm{m/s}$ und würde gleichen Streckenabschnitten entsprechen. Über gleiche Distanzen benötigt das langsamere Segment mehr Zeit und wiegt im Durchschnitt mehr. Wenn die Radfahrerin das zweite Segment in die entgegengesetzte Richtung deckte, kehrte sie nach $300\,\mathrm s$ zum Start zurück. Ihre Durchschnittsgeschwindigkeit blieb $4\,\mathrm{m/s}$, während ihre Durchschnittsgeschwindigkeit Null war.
:::

:::esempio{titolo="Eine Begegnung während eines Halts"}
Der Wagen A beginnt bei $2\,\mathrm m$ und fährt bei $4\,\mathrm{m/s}$ bis $3\,\mathrm s$, wenn er $2+4\cdot3=14\,\mathrm m$ erreicht. Es bleibt bis $6\,\mathrm s$ und kehrt dann bei $-2\,\mathrm{m/s}$ zurück. Trolley B folgt $x_B(t)=26-3t$ in SI-Einheiten. Die Gleichungen von A bilden drei Zweige.

- Hinteres Bein, für $0\leq t\leq3$: $x_A=2+4t$.
- Stoppen Sie, für $3\leq t\leq6$: $x_A=14$.
- Rücklauf für $t\geq6$: $x_A=14-2(t-6)=26-2t$.

$x_B$ wird gleich jedem Zweig gesetzt und das Intervall wird überprüft.

- Abreise: $2+4t=26-3t$ gibt $7t=24$, d.h. $t=\dfrac{24}{7}\,\mathrm s\simeq3{,}4\,\mathrm s$. Der Moment überschreitet die Dauer des ersten Abschnitts von A, so dass die beiden Wagen nicht in diesem Abschnitt treffen.
- Stop: $14=26-3t$ gibt $3t=12$, das heißt $t=4\,\mathrm s$, was innerhalb des Stops liegt.
- Rücklauf: $26-2t=26-3t$ gibt $t=0$, was außerhalb des Asts fällt.

Die einzige Begegnung ist vier Sekunden, während A bei $14\,\mathrm m$ stehen bleiben. Die Prüfung jedes Intervalls schließt auch eine scheinbare zweite Begegnung aus, die durch Verlängerung der Rücklaufleitung erzielt wird. Auf dem Graphen hat die Gleichung A das horizontale Stück des Stops, und der Punkt I ist die Begegnung.

::grafico{f="2+4*x-2*((x-3)+abs(x-3))-((x-6)+abs(x-6));26-3*x" legenda="x_A;x_B" punti="3,14,pieno;4,14,pieno;6,14,pieno" segmenti="4,0,4,14" etichette="4.12,14.97,I" xmin=0 xmax=8.4 ymin=0 ymax=26.9 nomi="t (s),x (m)" titolo="A hält nach 3 s an und fährt nach 6 s wieder los. Der Schnittpunkt I liegt bei 4 s während der Pause."}
:::

## Beschleunigung

:::definizione{#accelerazione titolo="Geschwindigkeitsänderung"}
Die **durchschnittliche Beschleunigung** über ein Intervall ist die durch die verstrichene Zeit geteilte Geschwindigkeitsänderung.
$$
a_m=\frac{v_f-v_i}{t_f-t_i}
$$
Die Einheit ist $\mathrm{m/s^2}$, gelesen "Meter pro Sekunde Quadrat". Eine Beschleunigung von $2\,\mathrm{m/s^2}$ bedeutet, dass sich die Geschwindigkeit um $2\,\mathrm{m/s}$ jede Sekunde ändert. Die **instantane Beschleunigung** $a$ ist die Steigung der Tangente auf dem Geschwindigkeits-Zeit-Graph, die Zeit auf der horizontalen Achse und Geschwindigkeit auf der vertikalen hat. Von $v_i=4\,\mathrm{m/s}$ auf $v_f=-2\,\mathrm{m/s}$ in $3\,\mathrm s$ gehen, gibt
$$
a_m=\frac{-2-4}{3}\,\mathrm{m/s^2}=\frac{-6}{3}\,\mathrm{m/s^2}=-2\,\mathrm{m/s^2}.
$$
Wenn die Geschwindigkeit kontinuierlich ist, d.h. ohne Sprünge, geht sie innerhalb des Intervalls durch Null, weil sie von einem positiven Wert zu einem negativen geht. Der endgültige Wert sagt jedoch nicht, zu welchem Moment er Null überschreitet.

Das Vorzeichen der Beschleunigung sagt, wie sich die vorzeichenbehaftete Geschwindigkeit, d.h. die Geschwindigkeit mit ihrem Zeichen, ändert.

- Wenn $v$ und $a$ dasselbe Vorzeichen haben, steigt die Größe von $v$.
- Wenn ihre Zeichen entgegengesetzt sind, nimmt die Größe ab und der Körper verlangsamt sich. Eine Beschleunigung, die der Geschwindigkeit entgegengesetzt ist, wird als **Verlangsamung** bezeichnet. Bei Bremsproblemen ist seine Größe $d$ geschrieben, und bei der Achse entlang der Bewegung ist die Beschleunigung $a=-d$.

Mit $v<0$ und $a<0$ beschleunigt sich das Teilchen in die negative Richtung. Die Geschwindigkeit kann beispielsweise von $-3\,\mathrm{m/s}$ auf $-9\,\mathrm{m/s}$ gehen. Ein Moment mit $v=0$ kann eine Umkehrung mit einer Beschleunigung von nicht Null markieren. Auf dem Graphen von $v=4-2t$ ist die Geschwindigkeit bei $2\,\mathrm s$ Null, während die Beschleunigung immer $-2\,\mathrm{m/s^2}$ beträgt.
:::

::grafico{f="4-2*x" punti="2,0,pieno;3,-2,pieno" xmin=0 xmax=3.3 ymin=-3 ymax=5 nomi="t (s),v (m/s)" titolo="Bis 2 s nimmt der Geschwindigkeitsbetrag ab. Danach nimmt er bei negativer Bewegungsrichtung zu"}

:::esempio{titolo="Konstante Beschleunigung aus drei Ortsangaben"}
Ein Wagen hat $x(0)=0\,\mathrm m$. Zwei nach $1\,\mathrm s$ und $2\,\mathrm s$ aufgenommene Fotografien geben die Positionen $7\,\mathrm m$ und $20\,\mathrm m$.

- Die zwei Ein-Sekunden-Verschiebungen sind $7-0=7\,\mathrm m$ und $20-7=13\,\mathrm m$, die durchschnittlichen Geschwindigkeiten sind $7\,\mathrm{m/s}$ und $13\,\mathrm{m/s}$.
- Wenn die Beschleunigung konstant ist, sind dies die Geschwindigkeiten in den mittleren Momenten $0{,}5\,\mathrm s$ und $1{,}5\,\mathrm s$.
- Die Geschwindigkeit steigt um $13-7=6\,\mathrm{m/s}$ in $1\,\mathrm s$, also $a=6\,\mathrm{m/s^2}$.
- Wenn man von einer halben Sekunde bis zu $t=0$ zurückkehrt, spart man $6\cdot0{,}5=3\,\mathrm{m/s}$ und ist $v_0=7-3=4\,\mathrm{m/s}$.

Mit diesen Daten ist die im Abschnitt über gleichmäßig beschleunigte Bewegung abgeleitete Bewegungsgleichung $x(t)=4t+3t^2$ in SI-Einheiten. Es reproduziert beide Fotografien, weil $x(1)=4+3=7\,\mathrm m$ und $x(2)=8+12=20\,\mathrm m$. Ein viertes Foto würde es ermöglichen, das Modell über einen anderen Zeitraum zu testen.

Das vierte Foto bei $t=3\,\mathrm s$ soll $38{,}7\,\mathrm m$ mit $0{,}1\,\mathrm m$ Unsicherheit geben. Für diese Überprüfung werden die vorherigen, als exakt behandelten Werte als Referenz für das Modell genommen.

| $t$ (s) | $x$ gemessen (m) | $x$ voraussichtlich (m) |
| ---: | ---: | ---: |
| 0 | 0 | 0 |
| 1 | 7 | 7 |
| 2 | 20 | 20 |
| 3 | $38{,}7\pm0{,}1$ | 39 |

Das Modell prognostiziert $4\cdot3+3\cdot3^2=12+27=39\,\mathrm m$ für die neue Messung. Der **Scarto**, d.h. die Differenz zwischen dem erwarteten und dem gemessenen Wert, beträgt $39-38{,}7=0{,}3\,\mathrm m$. Es übersteigt die angegebene Unsicherheit, so dass $39\,\mathrm m$ fällt aus dem Bereich von $38{,}6\,\mathrm m$ bis $38{,}8\,\mathrm m$. Wenn die Zeiten korrekt sind, ist das vierte Bild mit der **Extrapolation** unvereinbar, d.h. mit dem Modell außerhalb des Bereichs der Daten, aus denen es abgeleitet wurde. Die Überprüfung der Uhren und das Hinzufügen weiterer Messwerte trennt einen Timingfehler von einer Beschleunigungsänderung. Das Diagramm vergrößert den Bereich nahe $3\,\mathrm s$ mit dem Lesen von $38{,}7\,\mathrm m$, seine Unsicherheitsleiste und den erwarteten Wert von $39\,\mathrm m$, der durch den leeren Kreis angezeigt wird.

::grafico{f="4*x+3*x^2" legenda="x=4t+3t^2" punti="3,38.7,pieno;3,39,vuoto" linee="3,38.6 3,38.8;2.994,38.6 3.006,38.6;2.994,38.8 3.006,38.8" etichette="3.012,38.72,38,7 m;2.964,39.09,39 m" xmin=2.93 xmax=3.07 ymin=37.5 ymax=40.6 nomi="t (s),x (m)" titolo="Nahe 3 s verläuft die Modellkurve oberhalb des Fehlerbalkens des vierten Messwerts."}
:::

## Gesetze der gleichmäßig beschleunigten Bewegung

:::teorema{#uniformemente-accelerato titolo="Ort und Geschwindigkeit bei konstanter Beschleunigung"}
Eine Bewegung mit konstanter Beschleunigung wird **gleichmäßig beschleunigt** genannt. Mit $t$ gemessen vom Beginn der Stufe, und mit $x_0$ und $v_0$ die Position und Geschwindigkeit bei Zeit $t=0$,
$$
v=v_0+at,\qquad x=x_0+v_0t+\tfrac12at^2,\qquad
v^2=v_0^2+2a(x-x_0).
$$
Der erste Bericht übersetzt die Geschwindigkeitserhöhung, die in $t$ Sekunden $at$ beträgt.

Für die zweite, die Geschwindigkeit ändert sich linear, so dass sein Mittelwert $\dfrac{v_0+v}{2}$. Die Verschiebung ist die mittlere Geschwindigkeit multipliziert mit $t$. $v=v_0+at$ erhält man
$$
x-x_0=\frac{v_0+v}{2}\,t=\frac{v_0+v_0+at}{2}\,t=v_0t+\tfrac12at^2.
$$
Für die dritte, beide Seiten der ersten Beziehung, geschrieben als $v-v_0=at$, werden mit dem Faktor $v+v_0$ multipliziert. Die linke Seite wird $v^2-v_0^2$, weil das Produkt einer Summe und ein Unterschied der Unterschied der Quadrate ist. Auf der rechten Seite erscheint das Produkt $(v+v_0)t$, das durch die zweite Relation $2(x-x_0)$ entspricht.
$$
v^2-v_0^2=a\,(v+v_0)\,t=2a(x-x_0).
$$
Diese Beziehung enthält keine Zeit und wird die zeitfreie Beziehung genannt.

Die letzte Gleichung enthält $v^2$. Eine Quadratwurzel gibt die Größe, aber nicht das Zeichen. $v^2=25\,\mathrm{m^2/s^2}$ hält zum Beispiel sowohl für $v=5\,\mathrm{m/s}$ als auch für $v=-5\,\mathrm{m/s}$. Ein nach oben geworfenes Objekt geht auf dem Weg nach oben und auf dem Weg nach unten in gleicher Höhe vorüber. Um die beiden Ereignisse zu unterscheiden, ist die Zeit oder weitere Informationen über die Richtung erforderlich.

Für die Bremsung von $v_0=20\,\mathrm{m/s}$ bis $v=0$ bei Beschleunigung $-5\,\mathrm{m/s^2}$ halten die folgenden zwei Berechnungen.

- Ab der ersten Relation $0=20-5t$ beträgt die Bremszeit $t=4\,\mathrm s$.
- Aus dem zeitfreien Verhältnis $0=20^2+2\cdot(-5)\cdot(x-x_0)$ ist der Bremsweg $x-x_0=\dfrac{400}{10}\,\mathrm m=40\,\mathrm m$.

Die **Reaktionszeit** ist die Zeit zwischen dem Moment, in dem der Fahrer das Hindernis sieht und dem Bremsen beginnt. Hält es eine Sekunde, deckt das Fahrzeug es mit konstanter Geschwindigkeit ab und fügt weitere $20\cdot1=20\,\mathrm m$ hinzu. Nach dem Anhalten wird das Bremsmodell durch eine Ruhephase ersetzt, mit $v=0$, wenn das Fahrzeug stillsteht. Auf dem Geschwindigkeits-Zeit-Diagramm entspricht das Rechteck der Reaktionszeit und dem Dreieck zur Bremsung.
:::

::grafico{curve="t,20,0,1;t,25-5*t,1,5" area="20;0;0;1|25-5*x;0;1;5" segmenti="1,0,1,20;5,0,6,0" punti="1,20,pieno;5,0,pieno" xmin=0 xmax=6.2 ymin=-0.5 ymax=24 nomi="t (s),v (m/s)" titolo="Vor dem Bremsen liegt das Rechteck der Reaktionszeit. Das Dreieck stellt die Bremsphase dar"}

:::esempio{titolo="Zwei Durchgänge auf derselben Höhe"}
Ein Ball startet aufwärts vom Boden bei $15\,\mathrm{m/s}$. Das Symbol $g$ zeigt das Erdbeschleunigungsmodul, das in der Nähe des Bodens etwa $9{,}81\,\mathrm{m/s^2}$ beträgt; hier wird $g=10\,\mathrm{m/s^2}$ verwendet. Die Beschleunigung ist $a=-10\,\mathrm{m/s^2}$, also die Höhe in Metern $x(t)=15t-5t^2$, wenn die Zeit in Sekunden ausgedrückt wird. Um herauszufinden, wenn es $10\,\mathrm m$ erreicht, wird die Gleichung gelöst, geteilt durch $-5$ im zweiten Schritt.
$$
15t-5t^2=10,\qquad t^2-3t+2=0,\qquad (t-1)(t-2)=0.
$$
Die beiden Pässe treten bei $t=1\,\mathrm s$ und $t=2\,\mathrm s$ auf. Die Geschwindigkeitsgleichung $v(t)=15-10t$ ergibt $5\,\mathrm{m/s}$ nach oben und $-5\,\mathrm{m/s}$ in der gewählten Richtung. In gleicher Höhe stimmen die Größen überein, während die Steigung der Kurve das Zeichen ändert, positiv bei P und negativ bei Q. Die Höchsthöhe von A ist erreicht, wenn $v=0$, d. h. $t=1{,}5\,\mathrm s$, und $15\cdot1{,}5-5\cdot1{,}5^2=11{,}25\,\mathrm m$. Der Moment $1{,}5\,\mathrm s$ ist zwischen den beiden Passagen halb so groß, weil die Parabel symmetrisch zum Moment der Höchsthöhe ist. Wenn der Ball auf seinem ersten Pass gefangen wird, endet das Flugmodell dort und die zweite Wurzel beschreibt nur den Weg, den er ohne gefangen zu werden verfolgt hätte.

::grafico{curve="t,15*t-5*t^2,0,3" punti="1,10,pieno;2,10,pieno;1.5,11.25,pieno" segmenti="1,0,1,10;2,0,2,10;1,10,2,10" etichette="0.81,10.53,P;2.16,10.05,Q;1.52,11.8,A" xmin=0 xmax=3.32 ymin=0 ymax=12.8 nomi="t (s),x (m)" titolo="P und Q liegen auf gleicher Höhe. Die Tangente steigt in P und fällt in Q."}
:::

## Diagramme lesen und den freien Fall untersuchen

:::osservazione{#grafici-caduta titolo="Steigungen und Flächen"}
Auf einem Geschwindigkeits-Zeit-Diagramm ergibt der **-signierte Bereich** zwischen der Kurve und der Zeitachse die Verschiebung. Fläche oberhalb der Achse, wo $v>0$ positiv ist, und Fläche unterhalb davon, wo $v<0$ negativ ist. Der Grund ist klar in einer Stufe mit konstanter Geschwindigkeit, wo die Verschiebung $v\,\Delta t$ ist der Bereich des Rechtecks mit Basis $\Delta t$ und Höhe $v$. Um die zurückgelegte Strecke zu finden, werden die Größen der Flächen addiert.

Wenn $v$ linear von $4$ auf $-2\,\mathrm{m/s}$ in $3\,\mathrm s$ fällt, verliert er jede Sekunde $2\,\mathrm{m/s}$ und kreuzt somit Null bei $2\,\mathrm s$.

- Das positive Dreieck hat Fläche $\tfrac12\cdot2\cdot4=4\,\mathrm m$.
- Das negative Dreieck hat eine Fläche von $\tfrac12\cdot1\cdot(-2)=-1\,\mathrm m$.

Der Abstand der Verdrängung ist $4-1=3\,\mathrm m$ und die Entfernung ist $4+1=5\,\mathrm m$.

In Erdnähe erfährt ein Körper beim **freien Fall** ohne Luftwiderstand eine nach unten gerichtete Beschleunigung vom Betrag $g$. Das entspricht etwa $9{,}81\,\mathrm{m/s^2}$. In Rechnungen rundet man diesen Wert manchmal auf $10\,\mathrm{m/s^2}$ auf. Zeigt die $y$-Achse nach oben, gilt $a=-g$. Für ein Objekt, das in der Höhe $h$ aus der Ruhe entlassen wird, nehmen Sie $y(0)=h$ und $v_0=0$, also $y(t)=h-\tfrac12gt^2$. Am Boden ist die Höhe Null.
$$
0=h-\tfrac12gt^2\ \Longrightarrow\ t^2=\frac{2h}{g}\ \Longrightarrow\ t=\sqrt{\frac{2h}{g}}
$$
Die positive Wurzel wird gewählt, da die Zeit seit der Freisetzung positiv ist. Mit $h=20\,\mathrm m$ und $g=10\,\mathrm{m/s^2}$ erhalten wir $t=\sqrt{4}\,\mathrm s=2\,\mathrm s$. Dieses Modell gilt bis zum Kontakt mit dem Boden.

Zwei Objekte, die aus der gleichen Höhe mit den gleichen Ausgangsbedingungen freigesetzt werden, landen zusammen im Modell, weil die Gleichung $y=h-\tfrac12gt^2$ die Masse nicht enthält. Wird man eine Sekunde später freigegeben, hat die erste bereits eine Geschwindigkeit von $g\cdot1\,\mathrm s$, etwa $10\,\mathrm{m/s}$ und ist bereits um $5\,\mathrm m$ gefallen. Von da an haben beide die gleiche Beschleunigung, so dass der Unterschied ihrer Geschwindigkeiten, d.h. die **Relativgeschwindigkeit**, konstant bleibt und der Abstand zwischen ihnen immer größer wird. Allein der Vergleich der Beschleunigung zeigt nicht, dass ihre Trennung konstant bleibt.
:::

:::esempio{titolo="Fläche mit Vorzeichen bei Umkehr der Geschwindigkeit"}
Auf einer Strecke ändert sich die Geschwindigkeit linear von $6\,\mathrm{m/s}$ auf $-2\,\mathrm{m/s}$ in $4\,\mathrm s$. Die Änderung ist $-8\,\mathrm{m/s}$ in $4\,\mathrm s$, so dass die Geschwindigkeit verliert $2\,\mathrm{m/s}$ jede Sekunde und erreicht Null nach drei Sekunden.

- Das Dreieck über der Achse hat die Basis $3\,\mathrm s$ und die Höhe $6\,\mathrm{m/s}$, was eine Verschiebung von $\tfrac12\cdot3\cdot6=9\,\mathrm m$ ergibt.
- Das Dreieck unterhalb der Achse hat die Basis $1\,\mathrm s$ und die Höhe der Magnitude $2\,\mathrm{m/s}$, was eine Verschiebung von $-\tfrac12\cdot1\cdot2=-1\,\mathrm m$ ergibt.

Die Gesamtverlegung beträgt $9-1=8\,\mathrm m$ und die zurückgelegte Distanz $9+1=10\,\mathrm m$. Es wird immer noch $8\,\mathrm m$ erreicht, indem man den Mittelwert der Anfangs- und Endgeschwindigkeiten $\dfrac{6+(-2)}{2}\,\mathrm{m/s}=2\,\mathrm{m/s}$, mit der Dauer von $4\,\mathrm s$, multipliziert, da der Verlauf linear ist. Um die Entfernung zu finden, wird die Berechnung aufgeteilt, wo die Geschwindigkeit Null erreicht.

Der Bereich gibt die endgültige Position an, wenn die erste Koordinaten bekannt sind. Wenn der Punkt bei $x(0)=2\,\mathrm m$ beginnt, endet er bei $2+8=10\,\mathrm m$. Bei der Umkehrung ist seine Koordinaten $2+9=11\,\mathrm m$, da nur das positive Dreieck bis zu dieser Zeit angesammelt wurde. Die Position erreicht somit bei $t=3\,\mathrm s$ ein Maximum, obwohl die Beschleunigung konstant bleibt.

::grafico{curve="t,6-2*t,0,4" area="6-2*x;0;0;3|0;6-2*x;3;4" punti="0,6,pieno;3,0,pieno;4,-2,pieno" segmenti="4,0,4,-2" etichette="0.91,1.25,+9 m;3.42,-0.38,−1 m" xmin=0 xmax=4.23 ymin=-3 ymax=7 nomi="t (s),v (m/s)" titolo="Die beiden Dreiecke tragen 9 m und −1 m zur Ortsänderung bei."}
:::
