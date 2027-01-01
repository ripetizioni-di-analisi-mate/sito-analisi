---
titolo: "Bezugssysteme und Galilei’sches Relativitätsprinzip"
sommario: "Relative Orte, Geschwindigkeiten und Beschleunigungen. Verfolgungen, Navigation bei Strömung und Kräftebilanz in einer beschleunigten Kabine."
---

## Relativer Ort

:::definizione{#posizioni-relative titolo="Zwei Beobachter derselben Bewegung"}
Ein **Bezugssystem** besteht aus einem als Ursprung gewählten Punkt, einer oder mehreren gerichteten Achsen und einer Uhr, die den Zeitpunkt jedes Ereignisses angibt. Auf jeder Achse sind eine positive Richtung und eine Maßeinheit festgelegt. Die **Koordinate** eines Punkts gibt seine auf der Achse abgelesene Position an. Sie ist in positiver Richtung vom Ursprung aus positiv, auf der anderen Seite negativ. Wer eine Bewegung in einem bestimmten Bezugssystem beschreibt, heißt Beobachter.

Die gleiche Bewegung kann aus zwei verschiedenen Bezugssystem beschrieben werden. Der Bahnhof wird als Bezugssystem $S$ und der Zug als Bezugssystem $S'$ gewählt (die Grundausstattung $'$, die "prime" lesen, markiert die im Zug gemessenen Mengen). Von innen des Wagens wird die Position eines Punkts $P$ von der Tür gemessen, die als Ursprungs $O'$ gewählt wird. Von der Station aus wird der gleiche Punkt von einem festen Marker $O$ gemessen. Ein sitzender Passagier zwei Meter von $O'$ hat eine konstante Koordinaten in $S'$. Während der Zug vorwärts geht, steigt die Fahrgastkoordinate in $S$ zusammen mit der Türkoordinate.

Die Achsen werden parallel gewählt und in die gleiche Richtung zeigend (*konkordant* Achsen). Sie heißen:
- $X(t)$ ist die Koordinaten von $O'$ in $S$ zum Moment $t$;
- $x'(t)$ ist die Koordinaten von $P$ in $S'$;
- $x$ ist die Koordinaten von $P$ in $S$.

Um von $O$ bis $P$ zu erhalten, kann man von $O$ bis $O'$, dann von $O'$ bis $P$ gehen. Wenn sich die beiden Messungen daher auf denselben Augenblick beziehen, fügen die Längen der beiden Segmente mit ihren Vorzeichen hinzu:
$$
x=X(t)+x', \qquad x'=x-X(t).
$$
Die zweite Gleichung folgt aus der ersten durch Subtraktion $X(t)$ von beiden Seiten. Für $X=15\,\mathrm m$ und $x'=2\,\mathrm m$ ergibt sich ein Ergebnis von $x=15+2=17\,\mathrm m$. Ein Punkt mit $x'=-2\,\mathrm m$ liegt stattdessen zwei Meter hinter der Tür, an der Koordinaten $x=15-2=13\,\mathrm m$. Das Vorzeichen $x'$ zeigt daher, auf welcher Seite des bewegten Ursprungs der Punkt liegt.

Im Positions-Zeit-Diagramm sind die beiden Geraden die Tür und der Beifahrer. Im gleichen Augenblick $t=3\,\mathrm s$ ist die Tür bei $15\,\mathrm m$ und der Beifahrer bei $17\,\mathrm m$, so dass das vertikale Segment zwischen den beiden Geraden $x'=2\,\mathrm m$ misst.
:::

::grafico{f="5*x;5*x+2" xmin=0 xmax=4 ymin=0 ymax=23 nomi="t (s),x (m)" punti="3,15,pieno;3,17,pieno" segmenti="3,15,3,17" etichette="2.78,14.25,O′;3.11,18.15,P" legenda="\text{bewegter Ursprung};\text{Fahrgast}" titolo="Der senkrechte Abstand der Geraden zum selben Zeitpunkt ergibt die Ortskoordinate des Fahrgasts im Wagen"}

:::esempio{#origine-e-orologio titolo="Anfangs getrennte Koordinatenursprünge"}
Die **positionsgleichung** eines Körpers ist die Formel, die seine Koordinaten als Funktion der Zeit gibt. Wenn der mobile Ursprung bewegt sich $x$ mit konstanter Geschwindigkeit $u$, sein Zeitgesetz ist
$$
X(t)=X_0+ut,
$$
wobei $X_0$ die Position von $O'$ im Moment ist, der als Null gewählt wird ($X_0$ ist das **Intercept** der Geraden auf dem Positions-Zeit-Diagramm, d.h. sein Wert bei $t=0$). In der klassischen Physik, der Physik von Galileo und Newton, laufen die Uhren der beiden Frames mit der gleichen Geschwindigkeit; wenn sie im gleichen Moment beginnen, zeigen sie die gleiche Zeit, $t'=t$. Entlang der Achsen, auf denen sich der bewegte Ursprung nicht bewegt, stimmen die Koordinaten in den beiden Bezugssystemen überein, wenn die beiden Ursprünge den gleichen Anfangswert auf diesen Achsen haben.

Wenn die beiden Uhren zunächst unterschiedliche Lesarten zeigen, mit einem Unterschied $\tau$ (ein griechischer Buchstabe liest "tau"), dann $t'=t+\tau$. Die Dauer $\Delta t$ eines Intervalls ist für beide Uhren gleich, da der Unterschied $\tau$ absagt, wenn zwei Messwerte subtrahiert werden. Eine Positionsgleichung nimmt das Ablesen der Uhr, die verwendet wird, um ihre Abfang-und Geschwindigkeit zu geben. Mit $t'=t+2\,\mathrm s$ und einer Gleichung, die mit der Stationszeit $t$ geschrieben wurde, entspricht beispielsweise die Messung $t'=7\,\mathrm s$ $t=7-2=5\,\mathrm s$, und $5\,\mathrm s$ ist der zu ersetzende Wert.

Die Tür beginnt um $X_0=9\,\mathrm m$ und fährt um $u=3\,\mathrm{m/s}$. Ein fester Marker liegt bei $30\,\mathrm m$. Nach $4\,\mathrm s$ ist die Tür bei $9+3\cdot4=21\,\mathrm m$, so dass der Passagier Messungen für die Markierung
$$
x'=30-21=9\,\mathrm m.
$$
Der Marker durchläuft den Ursprung $O'$, wenn die Tür ihre Koordinaten erreicht, das heißt, wenn $30=9+3t$. Aus $3t=30-9=21$ folgt $t=7\,\mathrm s$. Vor diesem Augenblick liegt der Marker vor der Tür. Nach dem Durchgang ist seine relative Koordinate negativ, obwohl seine Stationskoordinate immer noch $30\,\mathrm m$ ist. Auf dem Diagramm ist der Durchgang der Punkt $I$, wo die Gerade der Tür die horizontale Linie des Markers trifft.
:::

::grafico{f="9+3*x;30" xmin=0 xmax=9 ymin=0 ymax=39 nomi="t (s),x (m)" punti="7,30,pieno,I" legenda="\text{Tür};\text{Signal}" titolo="Stimmen die Koordinaten überein, passiert das Signal die Tür"}

:::esempio{#dati-due-riferimenti titolo="Zwei gleichzeitig gemessene Orte"}
Eine am Boden befestigte Kamera misst die Position $X$ der Tür und die Position $x$ eines Servicewagens. Die beiden Bewegungen sind gleichförmig, das heißt bei konstanter Geschwindigkeit. Jede Zeile verwendet zwei Koordinaten aus demselben Kamerarahmen, um die relative Koordinaten $x'=x-X$ zu finden.

| $t$ (s) | $X$ (m) | $x$ (m) | $x'$ (m) |
| ---: | ---: | ---: | ---: |
| 0 | 8 | 14 | 6 |
| 2 | 12 | 12 | 0 |
| 4 | 16 | 10 | −6 |

Die Tür bewegt sich $4\,\mathrm m$ pro $2\,\mathrm s$ vorwärts und der Wagen $2\,\mathrm m$ rückwärts. Die relative Koordinate verringert sich somit im gleichen Intervall um $4+2=6\,\mathrm m$. Die Geschwindigkeit des Wagens im Zug ist daher
$$
v'=\frac{-6\,\mathrm m}{2\,\mathrm s}=-3\,\mathrm{m/s}.
$$
In der Zeile $t=2\,\mathrm s$ stimmen die beiden Bodenkoordinaten überein ($12\,\mathrm m$) und $x'=0$, so dass der Wagen in diesem Moment die Tür passiert.
:::

## Addition von Geschwindigkeiten

:::teorema{#velocita-relative titolo="Galileisches Gesetz der Geschwindigkeitsaddition"}
Ein Bezugssystem **übersetzt**, wenn er sich ohne Drehen bewegt, d.h. seine Achsen bleiben parallel zu sich. Wenn $S'$ bei konstanter Geschwindigkeit $\vec u$ relativ zu $S$ übersetzt und die Achsen parallel sind und auf dieselbe Weise zeigen, ist die Geschwindigkeit $P$ in $S$ die Summe ihrer Geschwindigkeit $\vec v'$ in $S'$ und die Geschwindigkeit $\vec u$ von $S'$:
$$
\vec v=\vec v'+\vec u.
$$
Der Pfeil über dem Buchstaben markiert einen **Vector**, d.h. eine Größe (Größe), eine Richtung und einen Sinn.

Das Verhältnis gilt auch für die **durchschnittliche Geschwindigkeit**, die die Verschiebung ist, die durch die Zeit geteilt wird. Starten Sie von den Koordinaten in zwei Sekunden $t_1$ und $t_2$:
$$
x_1=X_1+x'_1,\qquad x_2=X_2+x'_2.
$$
Die Subtraktion der ersten Gleichung von der zweiten ergibt $\Delta x=\Delta X+\Delta x'$, wobei $\Delta$ (lesen Sie "delta") die Differenz zwischen dem endgültigen und dem ursprünglichen Wert bezeichnet. Da die Verschiebung einheitlich ist, $\Delta X=u\Delta t$. Alles durch $\Delta t$ zu teilen gibt
$$
\frac{\Delta x}{\Delta t}=u+\frac{\Delta x'}{\Delta t},
$$
Das heißt, die Durchschnittsgeschwindigkeit in $S$ entspricht $u$ plus die Durchschnittsgeschwindigkeit in $S'$. Für die momentane Geschwindigkeit nehmen Sie ein schrittweise kürzeres Intervall um die Messzeit ein. Die gleiche Argumentation gilt für die anderen Komponenten (die **Komponente** eines Vektors entlang einer Achse ist seine Projektion auf diese Achse mit Zeichen).

Wenn der Ursprung mit der festgelegten Achse beschleunigt, bleibt die vorherige Berechnung: Die mittlere Geschwindigkeit des Ursprungs über das gleiche Intervall zur relativen Durchschnittsgeschwindigkeit hinzufügen. Die momentane Beziehung verwendet die Geschwindigkeit $\vec u(t)$ des Ursprungs in dem Moment, in dem $\vec v'(t)$ gemessen wird. Die Geschwindigkeitszugabe hält daher auch bei beschleunigtem Ursprung dieselbe Form; eine Korrektur ist nur für Beschleunigungen erforderlich.

Dies ist eine **Vektorsumme**. In einem Problem auf einer geraden Linie wird ein für alle Mal eine positive Richtung gewählt und die signierten Komponenten hinzugefügt. Ein Passagier geht bei $1{,}5\,\mathrm{m/s}$ auf den Kopf eines Zuges, der $12\,\mathrm{m/s}$ vorführt. Mit positivem Zugweg misst der Bahnhof $12+1{,}5=13{,}5\,\mathrm{m/s}$. Wenn der Passagier zum Anfangspunkt geht, hat er $v'=-1{,}5\,\mathrm{m/s}$, dann $v=12-1{,}5=10{,}5\,\mathrm{m/s}$. Beide Bodengeschwindigkeiten sind positiv, so dass in beiden Fällen der Bodenbeobachter sieht, wie sich der Passagier in Richtung des Zuges bewegt. Die Steigung einer geraden Position-Zeit ist die Verschiebung, die durch die Zeit, d.h. die Geschwindigkeit, geteilt wird; daher haben die drei Geraden in der Grafik Steigungen $12$, $13{,}5$ und $10{,}5$.

Die Geschwindigkeiten in Stundenkilometern werden in Metern pro Sekunde durch $3{,}6$ geteilt, weil
$$
1\,\mathrm{km/h}=\frac{1000\,\mathrm m}{3600\,\mathrm s}=\frac{1}{3{,}6}\,\mathrm{m/s};
$$
$54\,\mathrm{km/h}=\dfrac{54}{3{,}6}\,\mathrm{m/s}=15\,\mathrm{m/s}$. Die Geschwindigkeiten werden addiert, nachdem alle in derselben Einheit ausgedrückt wurden.
:::

::grafico{f="12*x;13.5*x;10.5*x" xmin=0 xmax=4 ymin=0 ymax=57 nomi="t (s),x (m)" legenda="\text{Zug};\text{zur Zugspitze};\text{zum Zugende}" titolo="Die Steigungen zeigen die drei vom Bahnhof aus gemessenen Geschwindigkeiten"}

:::osservazione{#catena-riferimenti titolo="Indizes und inverse Transformation"}
In der Notation $\vec v_{P/S}$, lesen Sie "Geschwindigkeit von $P$ im Vergleich zu $S$", das Subskript vor dem Slash identifiziert den Körper und das nach dem Slash identifiziert den Bezugssystem. Mit dieser Notation wird das Geschwindigkeitsgesetz zu einer Kette, in der der Zwischenrahmen $S'$ einmal nach dem Schrägstrich und einmal vor ihm erscheint:
$$
\vec v_{P/S}=\vec v_{P/S'}+\vec v_{S'/S}.
$$
Um die Relation umzukehren, d.h. die Geschwindigkeit im Wagen zu finden, subtrahieren Sie die Geschwindigkeit des Wagens: $\vec v_{P/S'}=\vec v_{P/S}-\vec v_{S'/S}$. Wenn der Boden $10{,}5\,\mathrm{m/s}$ misst und der Zug $12\,\mathrm{m/s}$ fährt, beträgt die Relativgeschwindigkeit $10{,}5-12=-1{,}5\,\mathrm{m/s}$. Sobald die positive Richtung fest ist, zeigt das Minuszeichen, dass der Passagier nach hinten geht. Wenn die Reihenfolge der beiden Frames getauscht wird, ändert sich das Geschwindigkeitszeichen, das heißt, $\vec v_{S/S'}=-\vec v_{S'/S}$. Wenn der Zug beispielsweise $+12\,\mathrm{m/s}$ im Verhältnis zum Bahnhof bewegt, bewegt sich der Bahnhof bei $-12\,\mathrm{m/s}$ im Verhältnis zum Zug.

Die Kette wird länger, wenn es mehr als zwei Bezugssysteme gibt. Ein Rover misst die Geschwindigkeit einer Drohne als $(1,2)\,\mathrm{m/s}$; die beiden Zahlen in Klammern sind die Komponenten entlang $x$ und entlang $y$. Der Rover ist auf einem beweglichen Deck und reist relativ zum Deck bei $(2,-1)\,\mathrm{m/s}$. Das Deck übersetzt sich relativ zum Boden bei $(-1,1)\,\mathrm{m/s}$. Bei parallelen Achsen, die auf dieselbe Weise zeigen, werden die Komponenten achsenweise addiert:
$$
\vec v_{\text{Drohne/Boden}}=(1+2-1,\;2-1+1)\,\mathrm{m/s}=(2,2)\,\mathrm{m/s}.
$$

Die galileische Ergänzung verwendet in beiden Bezugssystemen die gleiche Zeit. Diese Annahme hält eine ausgezeichnete Annäherung für Züge, Boote und Laborobjekte, deren Geschwindigkeiten weit unter der Lichtgeschwindigkeit liegen ($3\cdot10^8\,\mathrm{m/s}$).
:::

## Begegnungen und Verfolgungen

:::teorema{#incontri titolo="Annäherungsgeschwindigkeit"}
Zwei Körper $A$ und $B$ bewegen sich auf derselben Achse. Die beiden Organe treffen zusammen, wenn sie im gleichen Moment dieselbe Koordinierung haben:
$$
x_A(t)=x_B(t).
$$
Für eine gleichmäßige Bewegung, mit $A$ beginnend am Ursprung und $B$ beginnend mit $d$ vor $A$, sind die Positionsgleichungen $x_A=v_At$ und $x_B=d+v_Bt$. Die **signierte Trennung** ist die Differenz der Koordinaten:
$$
x_B(t)-x_A(t)=d+(v_B-v_A)t.
$$
Wenn $d>0$ und $v_A>v_B$, die Trennung sinkt um $v_A-v_B$ jede Sekunde; der Unterschied $v_A-v_B$ wird die **Closing Geschwindigkeit** genannt. Die Einstellung der Trennung gleich Null ergibt $(v_A-v_B)t=d$, also
$$
t=\frac{d}{v_A-v_B}.
$$
Das Ergebnis ist eine Zeit, da eine Distanz durch eine Geschwindigkeit geteilt wird. Mit $d=60\,\mathrm m$, $v_A=8\,\mathrm{m/s}$ und $v_B=5\,\mathrm{m/s}$ sinkt die Trennung um jeweils $8-5=3\,\mathrm m$ Sekunden. Daher braucht es $\dfrac{60}{3}=20\,\mathrm s$. Die Substitution in die beiden Positionsgleichungen ergibt $x_A=8\cdot20=160\,\mathrm m$ und $x_B=60+5\cdot20=160\,\mathrm m$; auf dem Graphen ist dies der Punkt $I$, wo die beiden Geraden kreuzen.

Die gleiche Formel betrifft andere Fälle.
- Auf der Achse, die von $A$ nach $B$ zeigt, wenn sich die Körper zueinander bewegen, dann $v_A>0$ und $v_B<0$. In diesem Fall $v_A-v_B=\lvert v_A\rvert+\lvert v_B\rvert$, wo $\lvert v\rvert$ der Betrag ist, das heißt die Zahl ohne sein Zeichen. Zum Beispiel bei $4\,\mathrm{m/s}$ und $3\,\mathrm{m/s}$ in entgegengesetzte Richtungen sinkt die Trennung um $7\,\mathrm m$ jede Sekunde.
- Wenn $v_A=v_B$ und die anfängliche Trennung positiv ist, bleibt die Trennung konstant und die Begegnung nicht stattfinden.
- Wenn die Lösung der Gleichung $t<0$ hat, liegt die Schnittstelle der Geraden vor dem gewählten Anfangsmoment, so dass die Sitzung nicht im untersuchten Intervall stattfindet. Jede Positionsgleichung beschreibt die tatsächliche Bewegung nur in dem Zeitintervall, in dem die Geschwindigkeiten die gegebenen sind, so dass die Lösung mit diesem Intervall verglichen wird.
:::

::grafico{f="8*x;60+5*x" xmin=0 xmax=24 ymin=0 ymax=200 nomi="t (s),x (m)" punti="20,160,pieno,I" legenda="\text{A};\text{B}" titolo="Die Geraden schneiden sich bei 20 s und 160 m"}

:::esempio{#partenze-differite titolo="Modell bei verzögertem Start"}
Body $B$ beginnt mit der Zeit $t=0$ von $8\,\mathrm m$ und reist bei $2\,\mathrm{m/s}$. $A$ verlässt den Ursprung nur bei $t=3\,\mathrm s$, dann reist bei $4\,\mathrm{m/s}$. Zur Zeit $t$ Körper $A$ bewegt sich seit $t-3$ Sekunden, so dass seine Positionsgleichung $x_A=4(t-3)$ ist, gültig für $t\geq3\,\mathrm s$. Bei Koordinaten in Metern und Zeit in Sekunden sind die beiden Gleichungen gleich gesetzt:
$$
\begin{aligned}
4(t-3)&=8+2t\\[4pt]
4t-12&=8+2t\\[4pt]
2t&=20\\[4pt]
t&=10\,\mathrm s.
\end{aligned}
$$
Das Ergebnis ist größer als $3\,\mathrm s$, so dass es in dem Intervall, in dem die Gleichung von $A$ gültig ist, fällt. Body $A$ hat sich für $10-3=7\,\mathrm s$ bewegt, und die gemeinsame Koordinaten sind $x_B=8+2\cdot10=28\,\mathrm m$.

Die Berechnung kann mit dem Takt zurückgesetzt werden, wenn $A$ beginnt. In diesem Moment ist $B$ schon bei $8+2\cdot3=14\,\mathrm m$. Die Trennung sinkt um $4-2=2\,\mathrm m$ jede Sekunde und erreicht nach $\dfrac{14}{2}=7\,\mathrm s$ von der neuen Zeitherkunft, d.h. bei $3+7=10\,\mathrm s$ auf der Originaluhr, Null. Die beiden Berechnungen geben den gleichen Augenblick, weil in jedem von ihnen die beiden Positionsgleichungen den gleichen Anfangsmoment verwenden.
:::

::grafico{f="4*(x-3);8+2*x" xmin=3 xmax=12 ymin=0 ymax=38 nomi="t (s),x (m)" punti="10,28,pieno,I" legenda="\text{A};\text{B}" titolo="Die Geraden sind ab dem Zeitpunkt dargestellt, an dem sich beide Körper bewegen"}

## Einen Fluss überqueren

:::osservazione{#moto-fiume titolo="Vektorsumme und Abdrift"}
Ein Boot, das einen Fluss überquert, hat zwei natürliche Bezugssystem: das Wasser, das fließt, und das Ufer, das in Ruhe ist. **A Tal** ist die Richtung, in die der Strom fließt,**aufwärts** die entgegengesetzte Richtung. Die $x$ Achsenpunkte flussabwärts und die $y$ Achsen von einer Bank zur anderen. Die Geschwindigkeiten sind:
- die Geschwindigkeit des Wassers im Verhältnis zur Bank, $(u,0)$, weil der Strom parallel zu den Banken ist;
- die Geschwindigkeit des Bootes im Verhältnis zum Wasser, mit Komponenten $(v'_x,v'_y)$;
- die Geschwindigkeit des Bootes relativ zur Bank, die durch das Geschwindigkeitsgesetz $(u+v'_x,\;v'_y)$ ist.

Die Querkomponente $v'_y$ bestimmt die Zeit, die für die Überquerung der Breite $d$ des Flusses benötigt wird, $t=\dfrac{d}{v'_y}$, da die Strömung sie nicht verändert. Die Komponente entlang der Bank, multipliziert mit der gleichen Zeit, gibt die stromabwärts (oder vorgelagerte) Verschiebung zwischen Abfahrt und Landung; diese Verschiebung wird als die **drift**.

Wenn das Boot senkrecht zu den Ufern zeigt, $(v'_x,v'_y)=(0,v_b)$, wo $v_b$ die Geschwindigkeit des Bootes relativ zum Wasser ist. Mit $d=40\,\mathrm m$, $v_b=4\,\mathrm{m/s}$ und $u=3\,\mathrm{m/s}$ ist die Zeit
$$
t=\frac{d}{v_b}=\frac{40}{4}\,\mathrm s=10\,\mathrm s.
$$
Der Landepunkt ist bis $ut=3\cdot10=30\,\mathrm m$ flussabwärts vom Startpunkt. Die Komponenten der Bodengeschwindigkeit sind $3\,\mathrm{m/s}$ und $4\,\mathrm{m/s}$ und bilden die Beine eines rechten Dreiecks, wie im Diagramm: der Pfeil $u$ ist horizontal, der Pfeil $v'$ ist vertikal und die Bodengeschwindigkeit $v$ ist die Hypotenuse. Durch Pythagoras' Satz ist die **Magnitude** (die Länge des Vektors)
$$
v=\sqrt{3^2+4^2}\,\mathrm{m/s}=\sqrt{25}\,\mathrm{m/s}=5\,\mathrm{m/s}.
$$
Als Kontrolle ist die Strecke entlang des geraden Pfades $\sqrt{30^2+40^2}=50\,\mathrm m$ bedeckt; die Teilung durch $10\,\mathrm s$ gibt $5\,\mathrm{m/s}$ wieder.
:::

::grafico{vettori="0,0,3,0,u;3,0,3,4,v′;0,0,3,4" etichette="1.24,2.2,v" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 nomi="vₓ (m/s),vᵧ (m/s)" titolo="Die Strömung ändert nur die uferparallele Komponente"}

:::esempio{#rotta-attraversamento titolo="Genau gegenüber ankommen"}
Um direkt gegenüber dem Ausgangspunkt zu landen, muss die Drift gleich Null sein, also muss die Komponente der Bodengeschwindigkeit entlang der Bank gleich Null sein: $u+v'_x=0$. Daraus folgt, dass $v'_x=-u$, das heißt, das Boot zeigt teilweise stromaufwärts. Der Motor hält eine **Geschwindigkeit** $v_b$ relativ zum Wasser (Geschwindigkeit ist den Betrag der Geschwindigkeit, ohne Richtung). Da $v_b$ die Hypotenuse des Dreiecks mit den Beinen $\lvert v'_x\rvert=u$ und $v'_y$ ist, durch Pythagoras' Theorem ist die Komponente für die Kreuzung verfügbar
$$
v'_y=\sqrt{v_b^2-u^2}.
$$
Die Quadratwurzel ist nur positiv, wenn $v_b>u$, so dass diese Route nur mit einem Boot schneller als die Strömung möglich ist. Im Grenzfall $v_b=u$ wird die ganze Geschwindigkeit des Bootes verwendet, um dem Strom entgegenzutreten und die Querkomponente wird Null, so dass das Boot im Verhältnis zur Bank in Ruhe bleibt.

Mit $v_b=5\,\mathrm{m/s}$ und $u=3\,\mathrm{m/s}$ man erhält $v'_y=\sqrt{25-9}=\sqrt{16}=4\,\mathrm{m/s}$, und ein großer Fluss $40\,\mathrm m$ durchqueren $\dfrac{40}{4}=10\,\mathrm s$. Im Diagramm zeigt der Pfeil $v'$ nach links und nach oben, und die Summe $v$ ist vertikal. Wenn stattdessen das gleiche Boot senkrecht zu den Banken zeigt, hat es $v'_y=5\,\mathrm{m/s}$ und kreuzt in $\dfrac{40}{5}=8\,\mathrm s$, mit Drift $3\cdot8=24\,\mathrm m$. Die stromüberschreitende Komponente übersteigt nie $v_b$, so dass die senkrechte Route die kürzeste Überquerungszeit gibt, während die vorgelagerte Route die Landung direkt gegenüber gibt; die Wahl hängt davon ab, welche der beiden Bedingungen das Problem behebt.
:::

::grafico{vettori="0,0,3,0,u;3,0,0,4,v′;0,0,0,4,v" xmin=-2 xmax=5 ymin=-1 ymax=5 uguale=1 nomi="vₓ (m/s),vᵧ (m/s)" titolo="Durch Ausrichten gegen die Strömung verschwindet die uferparallele Komponente der Geschwindigkeit über Grund"}

## Inertialsysteme

:::definizione{#inerziali titolo="Invarianz der Beschleunigung"}
Ein Körper ist **isoliert** wenn keine Kräfte darauf wirken, oder wenn die Kräfte Gleichgewicht. Ein **inertialer Bezugssystem** ist ein Bezugssystem, in dem ein isolierter Körper seine Geschwindigkeit (Magnitude, Richtung und Sinn) aufrechterhält, einschließlich des Falles der Ruhe; es ist der Bezugssystem, in dem Newtons erstes Gesetz hält. Ein Bezugssystem, der bei konstanter Geschwindigkeit relativ zu einem Inertialsystem übersetzt, ist selbst Trägheits.

Der Grund dafür ist, dass die **Beschleunigung**, d.h. die Änderung der Geschwindigkeit, die durch die Zeit geteilt wird, in beiden Frames gleich ist. Wenn $\vec v=\vec v'+\vec u$ und $\vec u$ konstant sind, schreibt man die Relation am Anfang und am Ende eines Intervalls und subtrahiert
$$
\Delta\vec v=\Delta\vec v'+\Delta\vec u=\Delta\vec v',
$$
weil $\Delta\vec u=\vec 0$. Die gleiche Zeit zu teilen, ergibt die gleiche mittlere Beschleunigung. Bei kurzen Intervallen ergibt sich $\vec a=\vec a'$ für die momentane Beschleunigung. Eine Menge, die in allen Frames den gleichen Wert hat, wird **invariant** genannt; Beschleunigung ist daher invariant für Frames in einheitlicher Verschiebung.

Da die Geschwindigkeit ein Vektor ist, ist die Beschleunigung nicht Null, auch wenn sich nur die Richtung der Geschwindigkeit ändert. So hat beispielsweise ein Ursprung, der sich mit konstanter Geschwindigkeit um einen Kreis dreht, eine Beschleunigung, die auf das Zentrum gerichtet ist, so dass ein Bezugssystem mit seinem Ursprung sich beschleunigt, auch wenn seine Achsen parallel zu denen des Bodens bleiben.

Die Form der Bahnkurve kann sich hingegen auch mit der gleichen Beschleunigung ändern. Ein Ball wird aus der Ruhe entlassen, relativ zu einem Zug, der mit konstanter Geschwindigkeit $u$ fährt. Vernachlässigung des Luftwiderstands:
- der Wagen misst die horizontale Geschwindigkeit Null und beobachtet einen vertikalen Sturz;
- der Boden misst eine konstante Horizontalkomponente $u$ und fällt gleich entlang der Senkrechten, so dass er einen parabolischen Bogen beobachtet.

Der Ball hält die horizontale Geschwindigkeit, die er hatte, bei der Freigabe, gleich der des Zuges, so bleibt er über dem gleichen Punkt des Wagens, bis er auf den Boden trifft. Beide Beobachter messen vertikale Beschleunigung $g$ nach unten ($g=9{,}8\,\mathrm{m/s^2}$ ist die Erdbeschleunigung). In der Abbildung beginnt der Ball von $4{,}9\,\mathrm m$ Höhe: mit $\dfrac12gt^2=4{,}9\,\mathrm m$ dauert der Fall $1\,\mathrm s$, und in der Sekunde, in der der Ball auf den Boden steigt um $6\,\mathrm m$ zusammen mit dem Waggon.
:::

::grafico{f="4.9-4.9*x^2/36" xmin=0 xmax=7.3 ymin=0 ymax=6 nomi="x (m),y (m)" punti="0,4.9,pieno,P;6,0,pieno,I" titolo="Vom Boden aus beschreibt eine aus 4,9 m Höhe im mit 6 m/s fahrenden Wagen losgelassene Kugel einen Parabelbogen bei g = 9,8 m/s²"}

:::osservazione{#principio-relativita titolo="Gesetze im selben Labor"}
Das **Prinzip der galileischen Relativitätstheorie** besagt, dass die Gesetze der Mechanik in jedem Trägheitsgefüge dieselbe Form haben. Newtons zweites Gesetz besagt, dass für einen Körper mit konstanter Masse $m$ die Summe der Kräfte $m\vec a$ beträgt; da die Beschleunigung in beiden Beschreibungen gleich ist, ist dieses Gesetz auch in beiden Bezugssystemen gleich. Eine Messung, die vollständig in einem geschlossenen Wagen mit konstanter Geschwindigkeit durchgeführt wird, wie z. B. die Fallzeit eines Objekts zwischen zwei am Wagen befestigten Markierungen, ergibt für dieselbe Höhe dasselbe Ergebnis wie auf dem Bahnhofsboden. Eine Messung, die die Außenwelt nutzt, beispielsweise die Zeit zwischen zwei Stationsmarkierungen, gibt stattdessen die Geschwindigkeit des Zuges relativ zum Bahnhof an.

Dieselbe Argumentation trennt Mengen, die sich von einem Bezugssystem in einen anderen von invarianten ändern. Die Geschwindigkeiten der einzelnen Körper ändern sich. Der Unterschied $\vec v_A-\vec v_B$ bleibt gleich, da zu jeder Geschwindigkeit die gleiche $\vec u$ hinzukommt:
$$
(\vec v_A+\vec u)-(\vec v_B+\vec u)=\vec v_A-\vec v_B.
$$
Aus diesem Grund berechnen zwei Trägheitsbeobachter die gleiche Schließgeschwindigkeit und die gleiche verstrichene Zeit vor dem Treffen.
:::

## Beschleunigte Bezugssysteme

:::osservazione{#apparenti titolo="Scheinkraft bei einer Translation"}
Betrachten Sie einen Wagen, der sich relativ zum Boden beschleunigt, während er seine Achsen parallel hält. Der bewegliche Ursprung hat Beschleunigung $\vec A$ und der Körper hat Bodenbeschleunigung $\vec a$. Nach dem Geschwindigkeitsgesetz $\vec v=\vec v'+\vec u$, mit $\vec u$ jetzt variabel, werden die Werte am Anfang und am Ende eines Intervalls subtrahiert und das Ergebnis wird durch die Zeit geteilt; dies ergibt $\vec a=\vec a'+\vec A$, d.h.,
$$
\vec a'=\vec a-\vec A.
$$
Im Grundrahmen, der Trägheits-, $\sum\vec F=m\vec a$ hält, wo $\sum\vec F$ (das Symbol $\sum$, "Sigma", bezeichnet eine Summe) ist die **resultante** der realen Kräfte, das heißt die Vektorsumme der Kräfte, die von anderen Körpern ausgeübt werden. $\vec a=\vec a'+\vec A$ gibt $\sum\vec F=m\vec a'+m\vec A$ an, also
$$
m\vec a'=\sum\vec F-m\vec A.
$$
In der für den Wagen geschriebenen Bilanz wird der Begriff $-m\vec A$ als **scheinliche Kraft** bezeichnet. Es wird nicht von einem Körper ausgeübt und wird den realen Kräften hinzugefügt, um die Beschleunigung der Achsen zu erklären. Sie hat die Richtung von $\vec A$ und den entgegengesetzten Sinn; die Zeichen ihrer Komponenten folgen, indem sie $-\vec A$ auf die gewählten Achsen projizieren. Die Kräfte werden in **newtons** (Symbol $\mathrm N$) gemessen: $1\,\mathrm N$ ist die Kraft, die $1\,\mathrm{kg}$ eine Beschleunigung von $1\,\mathrm{m/s^2}$ gibt.

Wenn die Kabine nach rechts auf $1{,}5\,\mathrm{m/s^2}$ beschleunigt und die Masse $2{,}0\,\mathrm{kg}$ beträgt, mit positivem Recht ist der sichtbare Begriff
$$
-mA=-2{,}0\cdot1{,}5\,\mathrm N=-3{,}0\,\mathrm N.
$$
Ein Körper, der sich horizontal bewegen kann (keine wirkliche horizontale Kraft) hat $a=0$ in der Bodenreferenz, also $a'=0-1{,}5=-1{,}5\,\mathrm{m/s^2}$, und in der Kabine zurück. In der Abbildung geht die Kabine mit dem Gesetz $\dfrac12\cdot1{,}5\,t^2=0{,}75\,t^2$ zum Boden vor, während das Objekt, das am Boden festsitzt, in der Kabine das entgegengesetzte Gesetz hat, $-0{,}75\,t^2$. Eine Person, die im Verhältnis zur Kutsche in Ruhe bleibt, hat $a'=0$. Eine echte horizontale Kraft nach rechts wirkt auf sie, zum Beispiel durch den Boden ausgeübt, mit Magnitude $mA$. In der Wagenwaage werden die reale Kraft $+mA$ und der scheinbare Begriff $-mA$ abgesagt.

Die gleiche Balance hält vertikal, zum Beispiel in einem Aufzug. Bei positiver Höhe wird eine Person, die sich im Verhältnis zum Aufzug befindet, durch das Gewicht $-mg$ und die Kraft $N$ der Skala (die **Normalkraft**, senkrecht zur Platte der Skala); seit $a'=0$,
$$
0=N-mg-mA,\qquad N=m(g+A).
$$
$m=40\,\mathrm{kg}$, $g$ auf $10\,\mathrm{m/s^2}$ abgerundet und der Hub beschleunigt sich nach unten, $A=-2\,\mathrm{m/s^2}$, die Skala liest $N=40\cdot(10-2)=320\,\mathrm N$, weniger als das Gewicht von $400\,\mathrm N$.

Die hier abgeleitete Formel gilt für Achsen in reiner Verschiebung. Drehachsen erfordern zusätzliche Terme in der Balance, die hier nicht untersucht werden.

Ein Labortest verwendet einen Puck, der auf einer horizontalen Oberfläche mit vernachlässigbarer Reibung freigesetzt wird. Der Puck beginnt über einer Markierung auf dem Wagenboden, mit der gleichen Geschwindigkeit wie der Wagen. Wenn der Wagen konstante Geschwindigkeit hält, bleibt der Puck über der Marke. Wenn die Kabine nach rechts um $0{,}80\,\mathrm{m/s^2}$ beschleunigt, hat die Scheibe in der Kabine $a'=-0{,}80\,\mathrm{m/s^2}$ und die relative Anfangsgeschwindigkeit nichts, also ist ihre Position im Vergleich zur Kerbe $x'=-\dfrac12 At^2$. Nach $2{,}0\,\mathrm s$:
$$
x'=-\frac12\cdot0{,}80\cdot2{,}0^2\,\mathrm m=-1{,}6\,\mathrm m,
$$
Das heißt, die Platte befindet sich $1{,}6\,\mathrm m$ links von der Kerbe.
:::

::grafico{f="0.75*x^2;-0.75*x^2" xmin=0 xmax=4.22 ymin=-15 ymax=15 nomi="t (s),posizione (m)" legenda="\text{Kabinenursprung relativ zum Boden};\text{Gegenstand in der Kabine}" titolo="Ein freier, relativ zum Boden ruhender Gegenstand bewegt sich im Bezugssystem der mit 1,5 m/s² beschleunigten Kabine rückwärts"}

:::esempio{#cabina-frenata titolo="Richtung während eines Bremsvorgangs"}
Ein Wagen bewegt sich nach rechts, verlangsamt sich aber mit Beschleunigung $A=-2\,\mathrm{m/s^2}$; die Beschleunigung ist negativ, weil die Geschwindigkeit, die positiv ist, sinkt. Mit Recht positiv, der scheinbare Begriff auf einem $3\,\mathrm{kg}$ Beutel ist
$$
-mA=-3\cdot(-2)\,\mathrm N=+6\,\mathrm N,
$$
Das heißt, $6\,\mathrm N$ nach rechts. Der Boden ist glatt und der Beutel hat zunächst die gleiche Geschwindigkeit wie das Fahrzeug, so dass über den Boden keine horizontale Kraft verlangsamt und der Beutel mit konstanter Geschwindigkeit weitergeht. Im Wagen hat der Beutel $a'=0-(-2)=+2\,\mathrm{m/s^2}$; er beginnt bei der Ruhe und nach $1\,\mathrm s$ hat er eine Relativgeschwindigkeit von $+2\,\mathrm{m/s}$. Seine Bewegung im Wagen hat das Gefühl der Relativbeschleunigung, die hier nach vorne zeigt.

Der Sinn der Fahrgeschwindigkeit und der Sinn seiner Beschleunigung sind daher zwei getrennte Informationen. Auf dem Geschwindigkeits-Zeit-Diagramm wird letzteres durch das Vorzeichen der Steigung angegeben. Im Diagramm beginnt die Kutsche bei $8\,\mathrm{m/s}$ und sinkt jede Sekunde um $2\,\mathrm{m/s}$, während die Sackleine bei $8\,\mathrm{m/s}$ bleibt. Eine abnimmtde positive Geschwindigkeit gibt eine negative Steigung und eine positive scheinbare Kraft.
:::

::grafico{f="8-2*x;8" xmin=0 xmax=3 ymin=0 ymax=10 nomi="t (s),v (m/s)" legenda="\text{Kabine};\text{Tasche}" titolo="Die Anfangsgeschwindigkeit von 8 m/s ist ein Beispielwert. Beim Bremsen behält die Tasche diese waagerechte Geschwindigkeit relativ zum Boden bei."}

## Vergleich zweier Beschreibungen

:::esempio{#confronto-due-descrizioni titolo="Während des Bremsens den bewegten Ursprung erreichen"}
Betrachten Sie einen bewegten Ursprung mit Positionsgleichung $X(t)=2+3t$ und ein Teilchen mit Boden-Bezugssystemgleichung $x(t)=6+2t-\dfrac{1}{2}t^2$, mit Koordinaten in Metern und Zeit in Sekunden. Die Achsen sind parallel und die Uhren zeigen die gleiche Zeit. Die Gleichung des Teilchens ist die der gleichmäßig beschleunigten Bewegung, $x=x_0+v_0t+\dfrac12at^2$, mit $x_0=6\,\mathrm m$, $v_0=2\,\mathrm{m/s}$ und $a=-1\,\mathrm{m/s^2}$.

Das Teilchen ist zunächst $6-2=4\,\mathrm m$ vor dem Ursprung. Die Ausgangsgeschwindigkeit des Bodens ist positiv, $2\,\mathrm{m/s}$, während die Ausgangsgeschwindigkeit des Bodens $2-3=-1\,\mathrm{m/s}$ beträgt. Daher beginnt sich das Teilchen über den Boden vorwärts zu bewegen, während es sich im Wagen von Anfang an rückwärts bewegt.

Um die Sitzung zu finden, setzen Sie entweder $x(t)$ gleich $X(t)$ oder setzen Sie die relative Koordinaten auf Null. Das ist es
$$
x'(t)=x(t)-X(t)=6+2t-\dfrac{1}{2}t^2-2-3t=4-t-\dfrac{1}{2}t^2.
$$
Einstellung $x'=0$ und Multiplikation mit $-2$ ergibt die quadratische Gleichung
$$
t^2+2t-8=0,\qquad t=\frac{-2\pm\sqrt{4+32}}{2}=\frac{-2\pm6}{2},
$$
mit Wurzeln $2$ und $-4$ in Sekunden. Der Bewegungsabschnitt beginnt um $t=0$, so dass das Treffen nach $2\,\mathrm s$ stattfindet. Die Substitution in die Gleichung des bewegten Ursprungs gibt die gemeinsame Koordinaten $2+3\cdot2=8\,\mathrm m$.

Die Bodengeschwindigkeit des Teilchens beträgt $v=2-t$, also bei der Begegnung $2-2=0\,\mathrm{m/s}$; die Relativgeschwindigkeit $v'=v-3=-3\,\mathrm{m/s}$. Zwei Körper können also in einem Augenblick die gleiche Position und unterschiedliche Geschwindigkeiten haben, wie die Tür, die einen stationären Marker passiert. In beiden Positionsgleichungen bleibt der Koeffizient $t^2$ $-\dfrac{1}{2}$, also ist die Beschleunigung in beiden Bezugssystemen $-1\,\mathrm{m/s^2}$. Die Änderung des Bezugssystems hat nur den Abfang (von $6$ auf $4$) und den Koeffizienten des Terms in $t$ (von $2$ auf $-1$) verändert. Auf dem Diagramm, an der Stelle $I$ die Positionen übereinstimmen und die Steigungen der beiden Kurven unterscheiden sich.
:::

::grafico{f="2+3*x;6+2*x-0.5*x^2" xmin=0 xmax=4 ymin=0 ymax=15 nomi="t (s),x (m)" punti="2,8,pieno,I" legenda="\text{bewegter Ursprung};\text{Teilchen}" titolo="Bei der Begegnung stimmen die Orte überein und die Steigungen sind verschieden"}
