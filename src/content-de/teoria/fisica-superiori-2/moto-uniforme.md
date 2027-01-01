---
titolo: "Gleichförmige geradlinige Bewegung und Diagramme"
sommario: "Ort, Geschwindigkeit und Begegnungszeit bei geradlinigen Bewegungen bestimmen und Bewegungsgesetze aus Diagrammen ablesen."
---

## Ort und Verschiebung

:::definizione{#posizione titolo="Den Ort eines Körpers beschreiben"}
Um eine Bewegung auf einer geraden Straße zu beschreiben, musst du drei Dinge festlegen:
- eine **Ursprung**, d. h. ein Punkt auf der Straße, von dem aus die Entfernungen gemessen werden;
- eine **positive Richtung**, d. h. eine der beiden Fahrtrichtungen, mit einem Pfeil markiert;
- eine Längeneinheit, meist der Meter ($\mathrm m$).

Die Straße mit diesen drei Optionen wird als **Achse**bezeichnet, und die drei Optionen bilden zusammen den**Referenzrahmen**. Die **Position**$x$ eines Objekts ist seine**Koordinate** auf dieser Achse: eine signierte Zahl, die gibt, wie viele Meter das Objekt vom Ursprung und auf welcher Seite ist. $x=5\,\mathrm m$ ist zum Beispiel ein Punkt $5$ Meter vom Ursprung in die positive Richtung. Eine negative Koordinaten, wie $x=-3\,\mathrm m$, stellen das Objekt auf die Seite des Ursprungs gegenüber der positiven Richtung.

Die **positionsfunktion** weist jeder **time** $t$ eine Position zu, d.h. jeder Taktanzeige, gemessen in Sekunden ($\mathrm s$). Die Position zu einem einzigen Moment zeigt nicht, in welche Richtung sich das Objekt bewegt. Die Bewegungsrichtung wird durch einen Vergleich der Positionen bei zwei oder mehr Malen oder von der Geschwindigkeit, wenn sie bekannt ist, gefunden. Ein Objekt bei $-4\,\mathrm m$ kann sich beispielsweise in Richtung $-1\,\mathrm m$ oder in Richtung $-7\,\mathrm m$ bewegen.
:::

:::definizione{#distanza titolo="Verschiebung und zurückgelegte Strecke"}
Über einen Zeitabschnitt ist die **Verlagerung**
$$
\Delta x=x_f-x_i,
$$
$x_i$ ist die Ausgangsposition und $x_f$ die Endposition (die Subskripte $i$ und $f$ stehen für "Erste" und "Ende"). Das Symbol $\Delta$ ist der griechische Großbuchstaben delta; vor eine Menge gesetzt, bezeichnet es die Differenz zwischen dem Endwert und dem Anfangswert. Die Verschiebung ist positiv, wenn die letzte Koordinate größer als die erste Koordinate ist und negativ, wenn sie kleiner ist.

Die Verschiebung hängt auf zwei Arten vom Bezugsrahmen ab.
- Wenn der Ursprung entlang der Achse verschoben wird, ändern sich beide Koordinaten um den gleichen Betrag, so dass ihre Differenz unverändert bleibt.
- Wenn die Richtung der Achse umgekehrt ist, ändert jede Koordinatenzeichen, so dass die Verschiebung auch Zeichen ändert.

Die **zurückgelegte Strecke** ist die Länge des Weges, d.h. wie viele Meter das Objekt tatsächlich bedeckt hat; es ist immer positiv oder null. Wenn das Objekt in die gleiche Richtung durchfährt, ist die Entfernung $|\Delta x|$. Die vertikalen Balken bezeichnen den **Betrag**(oder**magnitude**), d.h. die Zahl, die ohne sein Zeichen genommen wurde: $|-12|=12$. Wenn das Objekt zurückdreht, wird der Pfad in in einzelne Richtung zurückgelegte Beine unterteilt, und der Abstand ist die Summe der Längen der Beine. Bei der Verschiebung zählen dagegen die Beine in entgegengesetzte Richtungen mit entgegengesetzten Zeichen.
:::

:::esempio{titolo="Eine Lieferung mit Rückfahrt"}
Ein Kurier beginnt bei $x_i=-2\,\mathrm{m}$, erreicht $x=6\,\mathrm{m}$ und kehrt auf $x_f=1\,\mathrm{m}$ zurück. Die erste Etappe umfasst $6-(-2)=8\,\mathrm{m}$ und die zweite $6-1=5\,\mathrm{m}$. Die Gesamtverlagerung ist
$$
\Delta x=x_f-x_i=1-(-2)=3\,\mathrm{m},
$$
während die zurückgelegte Strecke $8+5=13\,\mathrm{m}$ beträgt. Die Verschiebung wird auch durch die Zugabe der Beiträge der beiden Beine mit ihren Vorzeichen: die nach außen Bein zählt $+8\,\mathrm m$, die Rücklauf Bein $1-6=-5\,\mathrm{m}$ und $8+(-5)=3\,\mathrm m$. Von $-2\,\mathrm{m}$ bis $1\,\mathrm{m}$ geht der Kurier auch über den Ursprung. Die Endposition ist ein Meter vom Ursprung entfernt, während die zurückgelegte Distanz von der gesamten Beinfolge abhängt.

Der Graph hat Zeit auf der horizontalen Achse und die Position auf der vertikalen Achse, mit zwei Sekunden für jedes Bein: Die Gerade steigt von P nach Q und fällt von Q nach R.

::grafico{f="(-2+4*x)*(x<=2)+(11-2.5*x)*(x>2)" xmin=0 xmax=4 ymin=-3 ymax=7 punti="0,-2,pieno;2,6,pieno,Q;4,1,pieno,R" etichette="0.15,-2.25,P" nomi="t (s),x (m)" titolo="Im ersten Abschnitt steigt die Ortskoordinate von −2 m auf 6 m, im zweiten fällt sie auf 1 m."}
:::

:::esempio{titolo="Negative Ortskoordinaten bei gemeinsamem Ursprung"}
Auf einer Strecke fährt ein Wagen von $-18\,\mathrm m$ bis $-6\,\mathrm m$ ohne Rückwärtsrichtung. Die Verschiebung ist der Unterschied zwischen der letzten und der ersten Lesung:
$$
\Delta x=-6-(-18)=-6+18=12\,\mathrm m.
$$
Die Verschiebung ist positiv, so dass der Wagen in die positive Richtung bewegt, obwohl er auf der negativen Seite des Ursprungs bleibt.

Nun wird der Ursprung $4\,\mathrm m$ in die positive Richtung verschoben, ohne die Richtung der Achse zu ändern. Jeder Punkt ist $4\,\mathrm m$ weiter zurück in Bezug auf den neuen Ursprung, so dass $4\,\mathrm m$ von jeder Lesung abgezogen wird: die beiden Lesungen werden $-18-4=-22\,\mathrm m$ und $-6-4=-10\,\mathrm m$. Ihr Unterschied ist $-10-(-22)=12\,\mathrm m$, weil die gleiche Korrektur von beiden abgezogen wurde. Die Verschiebung hängt daher von der Bewegung des Wagens und nicht davon ab, wo der Ursprung platziert wird.
:::

## Mittlere Geschwindigkeit und Maßeinheiten

:::definizione{#velocita titolo="Ortsänderung mit der Zeit"}
**Durchschnittliche Geschwindigkeit** ist die Verschiebung geteilt durch die Zeit genommen. Zwischen zwei mal $t_i<t_f$ ist es
$$
v_m=\frac{x_f-x_i}{t_f-t_i}=\frac{\Delta x}{\Delta t},
$$
wobei $\Delta t=t_f-t_i$ die Dauer des Intervalls ist und das Subskript $m$ für "Mittel" steht. Wenn ein Objekt $20\,\mathrm m$ bis $8\,\mathrm m$ in $4\,\mathrm s$ geht, dann
$$
v_m=\frac{8-20}{4}\,\mathrm{m/s}=\frac{-12}{4}\,\mathrm{m/s}=-3\,\mathrm{m/s}.
$$
Die Dauer ist positiv, so dass $v_m$ dasselbe Vorzeichen wie die Verschiebung hat. Eine negative Durchschnittsgeschwindigkeit bedeutet daher, dass die Endposition kleiner ist als die Ausgangsposition. Die mittlere Geschwindigkeit betrifft das gesamte Intervall und sagt nicht, wie sich das Objekt innerhalb des Intervalls bewegte.

Die Geschwindigkeit **ist die Geschwindigkeit, die ohne Zeichen genommen wird, d.h. der Betrag**; es zeigt an, wie viele Meter jede Sekunde in jeder Richtung verkehrt. **Durchschnittliche Geschwindigkeit** ist die Gesamtstrecke, die durch die gesamte vergangene Zeit dividiert wird. Die zurückgelegte Strecke beträgt immer mindestens $|\Delta x|$, so dass die Durchschnittsgeschwindigkeit auch mindestens $|v_m|$ beträgt. Bei einer Fahrt zurück zum Ausgangspunkt ist die Verschiebung Null, also die mittlere Geschwindigkeit Null; die Durchschnittsgeschwindigkeit ist jedoch positiv, wenn eine positive Strecke zurückgelegt wird.
:::

:::esempio{titolo="Quotienten bei gleicher Gesamtzeit"}
Eine Person geht $60\,\mathrm{m}$ in $20\,\mathrm{s}$, hält für $10\,\mathrm{s}$ und kehrt in $30\,\mathrm{s}$ zurück. Die Gesamtdauer ist $20+10+30=60\,\mathrm{s}$. Die Person kehrt zum Ausgangspunkt zurück, so dass die Gesamtverlagerung Null und $v_m=0$ ist. Die zurückgelegte Strecke ist $60+60=120\,\mathrm{m}$ und die Durchschnittsgeschwindigkeit ist
$$
\frac{120\,\mathrm m}{60\,\mathrm s}=2\,\mathrm{m/s}.
$$
Der Stop ist Teil des gewünschten Intervalls, so dass seine $10\,\mathrm s$ zählen in Richtung der Dauer. Ohne sie würde eine andere Frage über die Zeiträume der Bewegung allein beantworten.

Im Graphen steigt die Position auf A an, bleibt während des Stopps bei $60\,\mathrm m$ zwischen A und B und kehrt bei C auf Null zurück.

::grafico{linee="0,0 20,60 30,60 60,0" xmin=0 xmax=64 ymin=-7 ymax=67 punti="0,0,pieno;20,60,pieno,A;30,60,pieno,B;60,0,pieno" etichette="59,7,C" nomi="t (s),x (m)" titolo="Die gesamte Ortsänderung ist null. Der waagerechte Abschnitt zwischen A und B zeigt die Pause."}
:::

:::osservazione{#conversione titolo="Zwischen Metern pro Sekunde und Kilometern pro Stunde umrechnen"}
Das **Internationale System** der Einheiten (abgekürzt **SI**) ist die Einheitsmenge, die in der Physik verwendet wird: der Meter für Längen und der zweite für Zeiten. Die SI-Geschwindigkeitseinheit ist somit der Meter pro Sekunde ($\mathrm{m/s}$). Auf Straßen wird stattdessen der Kilometer pro Stunde ($\mathrm{km/h}$) verwendet, d.h. die in einer Stunde zurückgelegten Kilometer. Um die Länge im Zähler und die Zeit im Nenner zu konvertieren, werden geändert:
$$
54\,\frac{\mathrm{km}}{\mathrm{h}}
=\frac{54\cdot1000\,\mathrm{m}}{3600\,\mathrm{s}}
=15\,\mathrm{m/s}.
$$
Ein Kilometer beträgt $1000\,\mathrm{m}$ und eine Stunde beträgt $3600\,\mathrm{s}$, also ist es, von Stundenkilometern auf Meter pro Sekunde zu wechseln, gleich $\dfrac{1000}{3600}$, d. h. den numerischen Wert durch $\dfrac{3600}{1000}=3{,}6$ zu teilen. Die Umkehrung von Metern pro Sekunde auf Stundenkilometer wird mit $3{,}6$ multipliziert, z.B. $12\,\mathrm{m/s}=12\cdot3{,}6\,\mathrm{km/h}=43{,}2\,\mathrm{km/h}$. Die Zahl in Stundenkilometern steigt, da der Stundenkilometer eine kleinere Einheit ist: $1\,\mathrm{km/h}$ entspricht $\dfrac{1}{3{,}6}\,\mathrm{m/s}$.

Die beiden Werte beschreiben die gleiche Geschwindigkeit. Dies wird durch Berechnung der zurückgelegten Distanz in der gleichen Zeit überprüft. A $54\,\mathrm{km/h}$ in einer Minute, das ist $\dfrac{1}{60}$ Stunde, Sie gehen $\dfrac{54}{60}\,\mathrm{km}=0{,}9\,\mathrm{km}$. A $15\,\mathrm{m/s}$ in $60\,\mathrm{s}$ werden $15\cdot60=900\,\mathrm{m}$, d.h. die gleiche Entfernung durchquert.
:::

:::osservazione{titolo="Messwerte, die mit einem Geschwindigkeitsintervall vereinbar sind"}
Eine **fotocellula** ist ein Sensor, der den Durchgang eines Objekts an einem Punkt aufzeichnet. Zwei Photogates geben Positionen von $8\,\mathrm m$ und $18\,\mathrm m$ getrennt durch $2\,\mathrm s$. Jede Position kann sich von ihrem wahren Wert um höchstens $1\,\mathrm m$ unterscheiden, während die Dauer als exakt betrachtet wird. Die erste wahre Position liegt also zwischen $7$ und $9\,\mathrm m$ und die zweite zwischen $17$ und $19\,\mathrm m$.
- Die kleinste Verschiebung wird mit der zweiten Position so klein wie möglich und der ersten so groß wie möglich erreicht: $17-9=8\,\mathrm m$.
- Die größte Verschiebung wird umgekehrt erreicht: $19-7=12\,\mathrm m$.

Die Verteilung über die gleiche Dauer wie $2\,\mathrm s$, die mittlere Geschwindigkeit liegt zwischen $\dfrac{8}{2}=4\,\mathrm{m/s}$ und $\dfrac{12}{2}=6\,\mathrm{m/s}$. Der zentrale Wert $\dfrac{18-8}{2}=5\,\mathrm{m/s}$ zeigt nicht an, wie stark die Geschwindigkeit variieren kann.

Diese Berechnung gilt, weil die beiden Messwerte unabhängig sind, so dass sie gleichzeitig an den angegebenen Endpunkten liegen können. Wenn stattdessen beide durch denselben Fixfehler falsch lagen, zum Beispiel weil das Messband mit seinem Nullverschiebten verlegt wurde (ein Nullfehler), würde dieser Fehler in der Differenz stornieren. Um das Geschwindigkeitsintervall zu erstellen, unterscheidet sich die Unsicherheit jedes einzelnen Messwertes von einem Fehler, der durch beide Messungen geteilt wird.

Im Graphen sind die beiden vertikalen Balken die Intervalle $[7,9]$ und $[17,19]$; die drei Geraden durch sie haben Steigungen $4$, $5$ und $6\,\mathrm{m/s}$.

::grafico{f="4*x+9;5*x+8;6*x+7" xmin=0 xmax=2.4 ymin=4 ymax=22 linee="0,7 0,9;2,17 2,19" punti="0,8,pieno;2,18,pieno" etichette="0.12,11,[7, 9];1.75,21,[17, 19]" nomi="t (s),x (m)" titolo="Die Unsicherheitsbereiche der beiden Messungen lassen mittlere Steigungen von 4 bis 6 m/s zu."}
:::

## Das Gesetz der gleichförmigen Bewegung

::::teorema{#uniforme titolo="Ort bei konstanter Geschwindigkeit"}
Die gerade **Moto-Einheit** ist das Fahrrad entlang einer Gerade mit konstanter Geschwindigkeit. Die Geschwindigkeit $v$ wird mit ihrem Zeichen genommen, d.h. als **Komponente** entlang der Achse: es ist positiv, wenn sich das Objekt in die positive Richtung bewegt und negativ in die entgegengesetzte Richtung. Wenn der Körper die Position $x_0$ im Anfangsstadium $t_0$ einnimmt (Pedice $0$ zeigt die Anfangswerte an), dann gilt in dem gesamten Bereich, in dem die Geschwindigkeit konstant bleibt,
$$
x(t)=x_0+v(t-t_0).
$$
In dieser Gleichung:
- $t-t_0$ ist die seit der ersten Zeit vergangene Zeit;
- $v(t-t_0)$ ist die Verschiebung, die in dieser Zeit erfolgt;
- Die Erweiterung der Verschiebung auf $x_0$ gibt die Koordinaten zum Moment $t$.

Zum Beispiel, ein Wagen, der von $3\,\mathrm m$ zu $3\,\mathrm{m/s}$ nach $2\,\mathrm s$ ist in $3+3\cdot2=9\,\mathrm m$. Das Objekt macht gleiche Verschiebungen in Intervallen gleicher Dauer; werden stattdessen verschiedene Verschiebungen in zwei gleichen Intervallen gemessen, ist die Bewegung nicht einheitlich. Wenn $t_0=0$, wird die Gleichung $x(t)=x_0+vt$.

Die gleiche Gleichung gibt die Dauer einer Reise an. Die Verdrängung ist $\Delta x=v\,\Delta t$; die Aufteilung der Gleichheit auf beiden Seiten durch $v$ ergibt $\Delta t=\dfrac{\Delta x}{v}$; bei einer Fahrt von $d$ Länge, die mit Geschwindigkeit $u$ zurückgelegt wird, beträgt die Dauer $\dfrac{d}{u}$. Ein Radfahrer, der $180\,\mathrm m$ bei $6\,\mathrm{m/s}$ deckt, braucht $\dfrac{180}{6}\,\mathrm s=30\,\mathrm s$.

:::dimostrazione
Im Intervall von $t_0$ bis $t$ ist die Geschwindigkeit konstant, so dass sie die durchschnittliche Geschwindigkeit über dieses Intervall gleicht. Für $t>t_0$ ergibt sich die Definition der mittleren Geschwindigkeit
$$
v=\frac{x(t)-x_0}{t-t_0}.
$$
Beide Seiten, d.h. die beiden Ausdrücke links und rechts des gleichen Vorzeichens, werden mit $t-t_0$ multipliziert, was $v(t-t_0)=x(t)-x_0$ ergibt. Dann $x_0$ wird zu beiden Seiten hinzugefügt, was $x(t)=x_0+v(t-t_0)$ ergibt. Bei $t=t_0$ ergibt die Gleichung $x(t_0)=x_0+v\cdot0=x_0$, wie durch die Ausgangsbedingung erforderlich.
:::
::::

:::esempio{titolo="Ein Körper passiert den Ursprung"}
Ein Wagen beginnt bei $x_0=6\,\mathrm{m}$ mit $v=-2\,\mathrm{m/s}$ bei $t_0=0$. Seine Position in Metern, mit $t$ in Sekunden, ist
$$
x(t)=6-2t.
$$
Der Wagen überquert den Ursprung, wenn seine Position Null ist. Die Einstellung $6-2t=0$ gibt $2t=6$, also $t=3\,\mathrm{s}$. Nach $5\,\mathrm{s}$ ist der Wagen bei $6-2\cdot5=-4\,\mathrm{m}$. Die Nullüberquerung betrifft die Position, während die Geschwindigkeit in diesem Moment immer noch $-2\,\mathrm{m/s}$ ist.

Im Graphen beginnt die Gerade bei A, erreicht Position Null bei Z und endet bei B.

::grafico{f="6-2*x" xmin=0 xmax=6 ymin=-8 ymax=8 punti="0,6,pieno,A;3,0,pieno,Z;5,-4,pieno,B" nomi="t (s),x (m)" titolo="Die Gerade kreuzt in Z die Nulllage und verläuft mit unveränderter Steigung weiter."}
:::

:::esempio{titolo="Eine Uhr zeigt bereits fünf Sekunden an"}
Ein Lichttor erkennt das Objekt bei $x_0=4\,\mathrm{m}$, wenn die Uhr $t_0=5\,\mathrm{s}$ liest. Die Geschwindigkeit ist $3\,\mathrm{m/s}$. Bei $t=9\,\mathrm{s}$, $9-5=4$ Sekunden sind seit der Erkennung vergangen, so
$$
x(9)=4+3\cdot(9-5)=4+3\cdot4=16,
$$
in Metern. Die Summe $4+3\cdot9=31$ würde auch die $5\,\mathrm s$ vor $t_0$ zählen, während $4\,\mathrm{m}$ genau die Position ist, die bei $5\,\mathrm{s}$ erfasst wird. Eine schnelle Prüfung ist, $t=t_0$ in der Gleichung zu ersetzen: das Ergebnis muss $x_0$ sein.
:::

## Das Ort-Zeit-Diagramm

:::osservazione{#grafico-posizione titolo="Die Steigung entspricht der Geschwindigkeit"}
Der **-Positions-Zeit-Diagramm** hat Zeit auf der horizontalen Achse (die Zeitachse) und Position auf der vertikalen Achse. Jeder Punkt des Graphen hat als seine horizontale Koordinaten eine Zeit und als seine vertikale Koordinaten die Position zu dieser Zeit. Einheitliche Bewegung wird durch eine Gerade über den untersuchten Zeitraum dargestellt, weil sich die Position in gleicher Zeit um den gleichen Betrag ändert.

Die **Steigung** der Gerade ist die vertikale Änderung, geteilt durch die horizontale Veränderung zwischen zwei ihrer einzelnen Punkte, jeweils mit ihrer Einheit. Zwischen $(t_1,x_1)$ und $(t_2,x_2)$ ist es
$$
\frac{x_2-x_1}{t_2-t_1},
$$
Das heißt, eine Verschiebung, geteilt durch eine Dauer, gemessen in Metern pro Sekunde; daher ist die Steigung die Geschwindigkeit.
- Eine steigende Linie zeigt positive Geschwindigkeit an.
- Eine fallende Linie zeigt negative Geschwindigkeit an.
- Eine horizontale Linie zeigt Ruhe an, d.h. das Objekt ist stationär.

Die Höhe eines Punktes auf dem Graphen gibt die in Metern gemessene Position an; die Steigung gibt die Geschwindigkeit an, gemessen in Metern pro Sekunde. Das **Intercept** ist die vertikale Koordinaten des Punktes, an dem die Gerade auf die vertikale Achse trifft, d. h. die Position zum Moment $t=0$.

Der Winkel, bei dem die Gerade auf dem Schirm erscheint, reicht nicht aus, um die Geschwindigkeit zu lesen, da die Änderung der Skala der beiden Achsen den scheinbaren Winkel verändert. Die Gerade durch $(0\,\mathrm s,0\,\mathrm m)$ und $(1\,\mathrm s,2\,\mathrm m)$ hat eine Steigung von $2\,\mathrm{m/s}$, ob ein Meter ein oder zwei Rasterquadrate aufnimmt; in der zweiten Zeichnung sieht die Gerade steiler aus. Außerdem zeigt eine abfallende Gerade nur dann eine gleichmäßige Bewegung an, wenn sich die Position auf der vertikalen Achse befindet: auf einem Geschwindigkeits-Zeit-Graph zeigt dieselbe Linie eine sich ändernde Geschwindigkeit an.
:::

:::esempio{titolo="Die Steigung zwischen zwei Messpunkten ablesen"}
Zwei Punkte auf dem Diagramm sind $A=(2\,\mathrm{s},7\,\mathrm{m})$ und $B=(6\,\mathrm{s},15\,\mathrm{m})$. Zwischen den beiden Messwerten ist die Verschiebung $15-7=8\,\mathrm{m}$ und die Dauer $6-2=4\,\mathrm{s}$, also
$$
v=\frac{8\,\mathrm m}{4\,\mathrm s}=2\,\mathrm{m/s}.
$$
Wenn die Gleichlaufgleichung bereits bei $t=0$ liegt, wird die Position bei $t=0$ durch die Rückkehr von $2\,\mathrm s$ aus A: $x(0)=7-2\cdot2=3$ in Metern gefunden. Dieser Wert ist der Abfang der Linie. Wenn die Beobachtung bei $t=2\,\mathrm{s}$ beginnt, ist der für $t=0$ erhaltene Wert eine **Extrapolation**, d.h. eine Schätzung außerhalb des beobachteten Intervalls, und es ist die Annahme erforderlich, dass die Bewegung auch vorher gleich war.

::grafico{f="2*x+3" xmin=0 xmax=7 ymin=0 ymax=19 punti="2,7,pieno,A;6,15,pieno,B" nomi="t (s),x (m)" titolo="Zwischen A und B ergibt das Verhältnis von 8 m zu 4 s eine Geschwindigkeit von 2 m/s."}
:::

:::attenzione
Ein Positions-Zeit-Diagramm zeigt nicht die Form der Straße. Eine fallende Linie kann ein Fahrzeug auf einer ebenen Straße beschreiben, die in Richtung abnehmender Koordinaten fährt. Ebenso beschreiben zwei parallele Positions-Zeitlinien in unterschiedlichen Höhen zwei Objekte, die sich entlang der Straße mit der gleichen Geschwindigkeit in unterschiedlichen Positionen bewegen.
:::

:::esempio{titolo="Die Geschwindigkeit anhand dreier Messungen überprüfen"}
Ein Sensor zeichnet $x=1\,\mathrm m$ bei $t=1\,\mathrm s$, $x=7\,\mathrm m$ bei $t=3\,\mathrm s$ und $x=10\,\mathrm m$ bei $t=5\,\mathrm s$ auf. Die durchschnittlichen Geschwindigkeiten in den beiden Intervallen sind
$$
\frac{7-1}{3-1}\,\mathrm{m/s}=3\,\mathrm{m/s},\qquad
\frac{10-7}{5-3}\,\mathrm{m/s}=1{,}5\,\mathrm{m/s}.
$$
Im Diagramm sind die drei Punkte A, B und C. Die Steigungen der Segmente AB und BC unterscheiden sich, so dass eine einzelne Gerade nicht durch alle drei Punkte gehen kann und die Bewegung nicht einheitlich ist. Das Segment, das die ersten und letzten Punkte verbindet, wird als **chord** AC bezeichnet; seine Steigung ist
$$
\frac{10-1}{5-1}\,\mathrm{m/s}=\frac{9}{4}\,\mathrm{m/s}=2{,}25\,\mathrm{m/s},
$$
Das heißt, die durchschnittliche Geschwindigkeit über die gesamte Beobachtung. Die Steigung eines Akkords gibt die mittlere Geschwindigkeit zwischen zwei Messungen an, selbst wenn die **instantane Geschwindigkeit**, d.h. die Geschwindigkeit in jedem einzelnen Augenblick, zwischen diesen Punkten unbekannt ist.

::grafico{linee="1,1 3,7 5,10" segmenti="1,1,5,10" punti="1,1,pieno;3,7,pieno,B;5,10,pieno,C" etichette="0.8,1.75,A" xmin=0 xmax=6 ymin=0 ymax=12 nomi="t (s),x (m)" titolo="B liegt über der Sehne AC. Die Steigungen von AB und BC sind verschieden."}
:::

## Begegnungen und Verfolgungen

:::teorema{#incontri titolo="Derselbe Ort zur selben Zeit"}
Zwei Objekte treffen aufeinander, wenn sie dieselbe Position gleichzeitig einnehmen. Daher müssen beide Positionsgleichungen mit dem gleichen Bezugsrahmen und der gleichen Uhr geschrieben werden. Wenn beide von $t=0$, mit Ausgangspositionen $x_{A0}$, $x_{B0}$ und Geschwindigkeiten $v_A$, $v_B$, die Sitzungszeit löst die Gleichung
$$
x_{A0}+v_A t=x_{B0}+v_B t.
$$
Die Terme mit $t$ werden nach links und die anderen nach rechts, $(v_A-v_B)\,t=x_{B0}-x_{A0}$ verschoben. Für $v_A\ne v_B$ ergibt sich durch $v_A-v_B$
$$
t=\frac{x_{B0}-x_{A0}}{v_A-v_B}.
$$
Der Zähler ist der **-Entferner**, d. h. der Unterschied zwischen den beiden Positionen; der Nenner $v_A-v_B$ ist die **-Related-Geschwindigkeit**, d. h. die Menge, deren Ablösung jede Sekunde abnimmt. Für zwei Objekte, die sich zueinander bewegen, werden die Geschwindigkeiten hinzugefügt; für zwei Objekte, die sich in die gleiche Richtung bewegen, werden sie subtrahiert. Zwei Objekte $140\,\mathrm m$ auseinander nähern sich einander bei $4$ und $3\,\mathrm{m/s}$ treffen sich nach $\dfrac{140}{4+3}\,\mathrm s=20\,\mathrm s$.

Wenn ein Körper sofort $t_B$ von Position $x_{B0}$ beginnt, ist sein Gesetz $x_B=x_{B0}+v_B(t-t_B)$ mal $t\geq t_B$. Bei $t=t_B$ ergibt dies $x_B=x_{B0}$, also ist $x_{B0}$ die Koordinaten von B, wenn sie beginnt; wenn B vor dem Start in Ruhe ist, dann ist das auch seine Position bis zu $t_B$.

Jede Positionsgleichung gilt nur über einen Zeitabschnitt, seine **Domain**. Das Ergebnis der Gleichung muss in der Zeitspanne liegen, in der beide Gleichungen gelten. Ein negativer Wert beschreibt eine Sitzung vor $t=0$ nur, wenn die Bewegung auf diese Zeit verlängert werden kann. Zwei Objekte mit der gleichen Geschwindigkeit halten den gleichen Abstand, so dass sie nicht aufeinandertreffen, wenn sie von verschiedenen Punkten beginnen. Wenn sie mit der gleichen Geschwindigkeit an derselben Position beginnen, stimmen ihre Gleichungen während der Bewegung überein und die Objekte bleiben zusammen.
:::

:::esempio{titolo="Zwei Körper nähern sich einander"}
$A$ beginnt mit $1\,\mathrm{m}$ mit der Geschwindigkeit $2\,\mathrm{m/s}$; $B$ beginnt mit $7\,\mathrm{m}$ mit der Geschwindigkeit $-1\,\mathrm{m/s}$. Am Anfang ist die Lücke $7-1=6\,\mathrm{m}$ und sie sinkt um $2+1=3\,\mathrm{m}$ jede Sekunde. Die beiden Gleichungen sind gleich:
$$
1+2t=7-t,\qquad 2t+t=7-1,\qquad 3t=6,\qquad t=2\,\mathrm{s}.
$$
Der Treffpunkt, aus der Gleichung für $A$, ist $x=1+2\cdot2=5\,\mathrm{m}$. Die Gleichung für $B$ gibt $7-2=5\,\mathrm m$ an, den gleichen Wert.

::grafico{f="2*x+1;-x+7" xmin=0 xmax=4 ymin=0 ymax=10 punti="2,5,pieno,I" nomi="t (s),x (m)" legenda="A;B" titolo="Die Geraden schneiden sich in I. Nach 2 s befinden sich beide Körper am selben Ort."}
:::

:::esempio{titolo="Verfolgung mit verzögertem Start"}
$A$ Blätter $x=0$ bei $3\,\mathrm{m/s}$ bei $t=0$. $B$ Blätter gleichen Punkt bei $5\,\mathrm{m/s}$ bei $t=4\,\mathrm{s}$. Wenn $B$ beginnt, hat $A$ bereits $3\cdot4=12\,\mathrm{m}$ abgedeckt, was seine Führung ist. Danach wird der Vorteil um $5-3=2\,\mathrm{m}$ pro Sekunde verringert, so dass er nach $\dfrac{12}{2}=6\,\mathrm{s}$ ab dem Start von $B$ storniert wird. Auf der gemeinsamen Uhr ist die Sitzung um $t=4+6=10\,\mathrm{s}$ Uhr. Die Positionsgleichungen geben $x_A=3\cdot10=30\,\mathrm{m}$ und $x_B=5\cdot(10-4)=30\,\mathrm{m}$.

::grafico{f="3*x;5*max(0,x-4)" xmin=0 xmax=12 ymin=0 ymax=41 punti="4,0,pieno,B;10,30,pieno,I" nomi="t (s),x (m)" legenda="A;B" titolo="B bleibt bis 4 s im Ursprung. I zeigt die Begegnung nach dem Start von B."}
:::

:::esempio{titolo="Zwei Körper am selben Ort zu verschiedenen Zeiten"}
A $t=0$ zwei Wagen beginnen bei den Koordinaten $0$ und $10\,\mathrm m$ mit einer Geschwindigkeit von $2$ bzw. $3\,\mathrm{m/s}$ in positivem Richtung. Die erste geht $x=20\,\mathrm m$ nach $\dfrac{20}{2}=10\,\mathrm s$, die zweite nach $\dfrac{20-10}{3}=\dfrac{10}{3}\,\mathrm s$. Beide passieren diesen Punkt, aber zu verschiedenen Zeiten, so dass sie sich dort nicht treffen. Die Gleichungen der Positionsgleichungen ergeben $2t=10+3t$, also $t=-10\,\mathrm s$. Dieses Mal kommt vor dem Start, also gehört es nur zu den Erweiterungen der Geraden und nicht zu einem echten Treffen. Nach dem Start ist die Trennung in Metern $(10+3t)-2t=10+t$, so dass sie während des gesamten beobachteten Intervalls wächst.
:::

:::esempio{titolo="Der relevante Abschnitt bei einer Verfolgung"}
Auf einer Strecke passiert der Trolley $A$ den Ursprung bei $t=0$ und hält $3\,\mathrm{m/s}$. Trolley $B$ wartet auf der Ruhe am Ursprung, verlässt bei $t=2\,\mathrm{s}$ bei $5\,\mathrm{m/s}$ und hält auf einer Plattform bei $t=4\,\mathrm{s}$. Die beiden Gleichungen $x_A=3t$ und $x_B=5(t-2)$ mit Positionen in Metern, geben $3t=5t-10$, also $t=5\,\mathrm{s}$. Dieser Wert verwendet die Gleichung für $B$ über die Zeit, wenn $B$ stoppt, so dass es nicht beschreibt ein Treffen. A $t=4\,\mathrm{s}$, in der Tat, $B$ liegt bei $5\cdot(4-2)=10\,\mathrm{m}$ und $A$ ist bereits $3\cdot4=12\,\mathrm{m}$.

Die Intervalle werden dann einzeln überprüft.
- Von $2$ bis $4\,\mathrm{s}$ geht der Abstand $x_A-x_B$ von $6-0=6\,\mathrm m$ bis $12-10=2\,\mathrm{m}$ und sinkt immer um den gleichen Betrag jede Sekunde, so bleibt er während dieses Intervalls positiv.
- Nach $4\,\mathrm{s}$ wird $x_A$ mit der festen Koordinaten $10\,\mathrm{m}$ von $B$ verglichen. Die Gleichung $3t=10$ gibt $t=\dfrac{10}{3}\,\mathrm{s}$ an, die vor dem Stop beginnt, also nicht zu diesem Intervall gehört.

Die beiden Wagen teilen sich den Ursprung im ersten Moment und treffen sich nicht nach $B$ Blättern. Die Domain-Checks werden für jedes Intervall wiederholt, da sich sowohl die Steigung als auch die entsprechenden Gleichungen von einem Intervall zum nächsten ändern.

::grafico{f="3*x;5*min(max(0,x-2),2)" xmin=0 xmax=6 ymin=0 ymax=20 punti="2,0,pieno;4,10,pieno;4,12,pieno" segmenti="4,10,4,12" legenda="A;B" nomi="t (s),x (m)" titolo="Als B nach 4 s an der Haltestelle ist, hat A bereits 2 m Vorsprung. Die ab dem Start von B gültigen Graphen schneiden sich nicht."}
:::

## Abschnittsweise Bewegungen

:::osservazione{#tratti titolo="Ein Intervall für jede Geschwindigkeit"}
Eine Bewegung ist **in Stufen**, wenn die Geschwindigkeit für eine gewisse Zeit konstant bleibt, dann ändert sich und bleibt über ein anderes Intervall konstant. In jeder Stufe ist die Verschiebung die Geschwindigkeit multipliziert mit der Dauer der Stufe; die Gesamtverschiebung ist die Summe der Verschiebungen mit ihren Vorzeichen. Die Position am Ende einer Stufe ist die Ausgangsposition der nächsten, so dass auf dem Positions-Zeit-Diagramm die geraden Segmente ohne Sprünge verbinden und eine **gebrochene Linie** bilden.

Auf einem **Velocity-Time Graph** Zeit ist auf der horizontalen Achse und Geschwindigkeit auf der vertikalen Achse; jede Stufe mit konstanter Geschwindigkeit ist ein horizontales Segment. Die Verschiebung einer Stufe entspricht dem **-Zeichen-Bereich** des Rechtecks zwischen dem Segment und der Zeitachse. Seine Basis misst die Zeit und seine Höhe misst die Geschwindigkeit, so dass das Produkt die Einheit $\mathrm{m/s}\cdot\mathrm s=\mathrm m$ hat, d.h. eine Länge. Ein Rechteck unterhalb der Zeitachse entspricht einer negativen Geschwindigkeit und gibt eine negative Verschiebung an. Um die zurückgelegte Strecke zu finden, werden die Flächen stattdessen ohne ihre Zeichen, d.h. ihre Größenordnungen, hinzugefügt.
:::

:::esempio{titolo="Zwei Rechtecke oberhalb und unterhalb der Achse"}
Ein Fahrzeug hält $v_1=4\,\mathrm{m/s}$ für $3\,\mathrm{s}$ und dann $v_2=-2\,\mathrm{m/s}$ für $4\,\mathrm{s}$. Die beiden Beiträge sind
$$
\Delta x_1=4\cdot3=12\,\mathrm{m},\qquad \Delta x_2=(-2)\cdot4=-8\,\mathrm{m},
$$
so ist die Gesamtverschiebung $\Delta x=12+(-8)=4\,\mathrm{m}$. Die zurückgelegte Strecke ist $12+8=20\,\mathrm{m}$. Die Gesamtgeschwindigkeit beträgt $3+4=7\,\mathrm{s}$, die Durchschnittsgeschwindigkeit $\dfrac{4}{7}\,\mathrm{m/s}$ und die Durchschnittsgeschwindigkeit $\dfrac{20}{7}\,\mathrm{m/s}$. Die mittlere Geschwindigkeit ist positiv, wie die Gesamtverlagerung.

::grafico{linee="0,4 3,4;3,-2 7,-2" segmenti="3,0,3,4;3,0,3,-2;7,0,7,-2" etichette="1,2.15,+12 m;4.6,-1.23,−8 m" xmin=0 xmax=7 ymin=-3 ymax=5 nomi="t (s),v (m/s)" titolo="Die Fläche des ersten Rechtecks entspricht +12 m. Das zweite Rechteck trägt −8 m bei."}
:::

:::osservazione{#media-tratti titolo="Mittelwert bei gleichen Wegen oder Zeiten"}
Für Bewegung in zwei Stufen ist der Durchschnitt immer die Gesamtverschiebung (oder Entfernung) geteilt durch die Gesamtdauer. Zwei Sonderfälle haben eine eigene Formel.

**Die gleichen Strecken Dauer.** Es wird mit $\tau$ (griechisch tau) die gemeinsame Dauer und mit $v_1$, $v_2$ die Geschwindigkeiten mit Zeichen angegeben. Die Gesamtverschiebung beträgt $v_1\tau+v_2\tau$ und die Gesamtdauer ist $2\tau$, also
$$
v_m=\frac{v_1\tau+v_2\tau}{2\tau}=\frac{(v_1+v_2)\,\tau}{2\tau}=\frac{v_1+v_2}{2}.
$$
In diesem Fall ist die mittlere Geschwindigkeit das arithmetische Mittel der beiden Geschwindigkeiten: für $6\,\mathrm{m/s}$ und $-2\,\mathrm{m/s}$ beträgt sie $\dfrac{6+(-2)}{2}=2\,\mathrm{m/s}$.

**Die gleichen Streckenlängen.** Die Länge wird mit $d$ angegeben, die Geschwindigkeit ist $u_1$, $u_2$ und beide sind positiv. Da die Dauer der Strecke durch Geschwindigkeit geteilt ist, beträgt die Dauer der Stufen $\dfrac{d}{u_1}$ und $\dfrac{d}{u_2}$. Die Durchschnittsgeschwindigkeit ist die Gesamtdistanz $2d$, geteilt durch die Summe der Dauern:
$$
\frac{2d}{\frac{d}{u_1}+\frac{d}{u_2}}
=\frac{2u_1u_2}{u_1+u_2}.
$$
Der zweite Schritt wird durch das Schreiben des Nenners als $\dfrac{d\,u_2+d\,u_1}{u_1u_2}$ und die Aufhebung $d$ erhalten. Für zwei $100\,\mathrm{m}$ Etappen mit $2$ und $4\,\mathrm{m/s}$, die erste dauert $\dfrac{100}{2}=50\,\mathrm{s}$ und die zweite $\dfrac{100}{4}=25\,\mathrm{s}$. Die durchschnittliche Geschwindigkeit ist
$$
\frac{200\,\mathrm m}{75\,\mathrm s}=\frac{8}{3}\,\mathrm{m/s}\approx2{,}67\,\mathrm{m/s},
$$
und die Formel gibt den gleichen Wert an, $\dfrac{2\cdot2\cdot4}{2+4}=\dfrac{16}{6}=\dfrac{8}{3}$. Das Ergebnis liegt näher bei $2\,\mathrm{m/s}$ als bei $4\,\mathrm{m/s}$, denn bei $2\,\mathrm{m/s}$ werden $50$ Sekunden von $75$, d.h. zwei Drittel der Zeit, verbracht. Über gleiche Distanzen ist die Durchschnittsgeschwindigkeit daher kleiner als das arithmetische Mittel $\dfrac{2+4}{2}=3\,\mathrm{m/s}$.

Wenn die Durchschnittsgeschwindigkeit $u_m$ und eine der beiden Geschwindigkeiten bekannt ist, findet sich die andere aus den **Reziproken** (die Kehrzahl einer Zahl $a$ ist $\dfrac{1}{a}$). Die Gleichheit zwischen den Zeiten wird durch $d$ geteilt, $\dfrac{2d}{u_m}=\dfrac{d}{u_1}+\dfrac{d}{u_2}$, und man erhält $\dfrac{2}{u_m}=\dfrac{1}{u_1}+\dfrac{1}{u_2}$. $\dfrac{1}{u_1}$ von beiden Seiten abziehen, gibt
$$
\frac{1}{u_2}=\frac{2}{u_m}-\frac{1}{u_1}.
$$
Mit $u_1=8\,\mathrm{m/s}$ und $u_m=6\,\mathrm{m/s}$ ergibt $\dfrac{1}{u_2}=\dfrac{2}{6}-\dfrac{1}{8}=\dfrac{8}{24}-\dfrac{3}{24}=\dfrac{5}{24}\,\mathrm{s/m}$, also $u_2=\dfrac{24}{5}\,\mathrm{m/s}=4{,}8\,\mathrm{m/s}$.
:::

:::esempio{titolo="Ampelwartezeit in der mittleren Geschwindigkeit berücksichtigen"}
Ein Radfahrer fährt $40\,\mathrm s$ bei $5\,\mathrm{m/s}$, hält für $10\,\mathrm s$, dann fährt er in die gleiche Richtung für $20\,\mathrm s$ bei $2\,\mathrm{m/s}$. Die Verschiebungen der drei Stufen sind $5\cdot40=200\,\mathrm m$, $0\,\mathrm m$ und $2\cdot20=40\,\mathrm m$, also ist die Gesamtverschiebung $200+0+40=240\,\mathrm m$. Die Dauer der gesamten Beobachtung beträgt $40+10+20=70\,\mathrm s$ und die durchschnittliche Geschwindigkeit beträgt
$$
v_m=\frac{240}{70}\,\mathrm{m/s}=\frac{24}{7}\,\mathrm{m/s}.
$$
Der Stop zählt zur Dauer, weil er in das gewünschte Intervall fällt. Alleine die $60\,\mathrm s$ der bewegten Zeit zu trennen, würde $\dfrac{240}{60}=4\,\mathrm{m/s}$ geben, was der Durchschnitt über die bewegte Zeit ist und eine andere Frage beantwortet.

Die Tabelle gibt die Position zu jeder Zeit, wenn die Bewegung ändert. Von $40$ bis $50\,\mathrm s$ haben zwei aufeinander folgende Reihen die gleiche Position, $200\,\mathrm m$: Während des Stopps wächst die Dauer um zehn Sekunden, während die Änderung der Koordinaten Null ist. Auf dem Graphen ist der Stop das horizontale Segment zwischen zwei aufsteigenden Abschnitten, und die endgültige Position $240\,\mathrm m$ ergibt sich aus der Hinzufügung der beiden aufsteigenden Abschnitte.

| Instant (s) | Lage (m) |
| ---: | ---: |
| 0 | 0 |
| 40 | 200 |
| 50 | 200 |
| 70 | 240 |

::grafico{linee="0,0 40,200 50,200 70,240" xmin=0 xmax=74 ymin=0 ymax=260 punti="0,0,pieno;40,200,pieno;50,200,pieno;70,240,pieno" etichette="41,206,200 m" nomi="t (s),x (m)" titolo="Von 40 bis 50 s bleibt der Ort gleich. Der letzte Abschnitt hat eine Steigung von 2 m/s."}
:::
