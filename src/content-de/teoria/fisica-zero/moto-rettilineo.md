---
titolo: "Ort, Verschiebung und gleichförmige geradlinige Bewegung"
sommario: "Geradlinige Bewegung mit Orts- und Zeitangaben, Geschwindigkeiten, Bewegungsgesetzen und Graphen beschreiben und Begegnungsaufgaben lösen."
---

## Das Bezugssystem

:::definizione{#riferimento titolo="Bezugssystem"}
Um die Bewegung eines Körpers zu beschreiben, muss man angeben, von welchem Bezugssystem aus man seine Position beobachtet. Ein sitzender Fahrgast ruht relativ zum Sitz des Busses. Relativ zur Straße bewegt er sich mit dem Bus.

Ein **Bezugssystem** enthält die zur Bestimmung der Positionen und zur Zeitmessung erforderlichen Entscheidungen. Für die Bewegung entlang einer geraden Linie wählen wir einen Punkt als Ursprung, eine positive Richtung entlang der Achse und eine Längeneinheit. Wir wählen auch einen Augenblick, um $t=0$ zu markieren und messen Zeit mit einer Uhr.

Auf einer geraden Straße kann beispielsweise eine Bushaltestelle als Ursprung dienen, die Richtung zum Platz als positive Richtung, und sobald eine Person als Ausgangszeit aufbricht. Alle Positionen und Zeiten im Problem beziehen sich auf diese Entscheidungen.
:::

:::definizione{#posizione-e-traiettoria titolo="Ort und Bahnkurve"}
Die **Position** $x$ zeigt an, wo das Objekt relativ zum Ursprung ist. Wenn die positive Richtung nach rechts ist, gibt $x=5\,\mathrm{m}$ einen Punkt $5\,\mathrm{m}$ rechts vom Ursprung an, und $x=-3\,\mathrm{m}$ einen Punkt $3\,\mathrm{m}$ nach links.

Die **Trajektorie** ist die Menge der Punkte, die das Objekt während der Bewegung einnimmt. Die Bewegung ist **rektilinear**, wenn die Bahn entlang einer geraden Linie liegt. Um einen Wagen zu studieren, der sich auf einer Strecke bewegt, können wir einem Punkt auf dem Wagen folgen, wobei wir die Abmessungen des Wagens im Vergleich zu den entsprechenden Entfernungen vernachlässigen.

Die Position hängt von der Wahl des Ursprungs ab. Der Ursprung ändert die Koordinaten, während die Entfernungen zwischen den gleichen Punkten gleich bleiben.

::grafico{vettori="-5,0,7,0,x" punti="-3,0,pieno,A;0,0,pieno,O;5,0,pieno,B" etichette="-3,-0.8,−3 m;0,-0.8,0;5,-0.8,5 m" assi=0 uguale=1 xmin=-6 xmax=8 ymin=-2 ymax=2 titolo="Die Position von $A$ ist $-3\,\mathrm{m}$ und die von $B$ ist $5\,\mathrm{m}$, jeweils relativ zum Ursprung $O$."}
:::

## Verschiebung und zurückgelegte Strecke

:::definizione{#spostamento titolo="Verschiebung entlang einer Geraden"}
Um herauszufinden, wie viel sich die Position geändert hat, vergleichen wir die endgültige Position $x_f$ mit der Ausgangsposition $x_i$. Die **Verlagerung** entlang der Achse ist der Unterschied
$$
\Delta x=x_f-x_i.
$$
Das Symbol $\Delta x$, das "delta x" bedeutet die Änderung in der Position. Wenn $x_i=2\,\mathrm{m}$ und $x_f=9\,\mathrm{m}$, ist der Hubraum $7\,\mathrm{m}$. Wenn sich das Objekt von $9\,\mathrm{m}$ auf $2\,\mathrm{m}$ bewegt, beträgt die Verschiebung $-7\,\mathrm{m}$.

Das Vorzeichen gibt die Richtung der Gesamtverschiebung an. Seine Größe ist $|\Delta x|$, der Abstand zwischen der Ausgangs- und Endposition. Diese beiden Endpunkte reichen aus, um Verschiebungen zu berechnen, auch wenn das Objekt die Richtung entlang des Weges verändert hat.
:::

:::definizione{#distanza-percorsa titolo="Zurückgelegte Strecke"}
Die **zurückgelegte Entfernung** $s$ ist die Gesamtlänge des Weges. Wir finden es, indem wir die Längen der einzelnen Beine hinzufügen und jede Länge als positiv zählen. Wenn das Objekt sich entlang der Geraden bewegt, ohne die Richtung zu ändern, dann $s=|\Delta x|$.

Eine Person beginnt bei $x=0$, erreicht $x=6\,\mathrm{m}$ und kehrt auf $x=2\,\mathrm{m}$ zurück. Das erste Bein ist $6\,\mathrm{m}$ lang und das zweite $4\,\mathrm{m}$ lang, so
$$
s=6\,\mathrm{m}+4\,\mathrm{m}=10\,\mathrm{m},
\qquad
\Delta x=2\,\mathrm{m}-0\,\mathrm{m}=2\,\mathrm{m}.
$$
Die Person ist $10\,\mathrm{m}$ gereist und ist $2\,\mathrm{m}$ vor dem Ausgangspunkt. Wenn die Person zum Ausgangspunkt zurückkehrt, wäre die Verschiebung gleich Null und die zurückgelegte Distanz wäre positiv.
:::

## Zeitintervalle

:::definizione{#intervallo-di-tempo titolo="Zeitpunkt und Zeitdauer"}
Ein **Instant** ist eine Anzeige auf der für das Problem gewählten Uhr. Ein **Zeitintervall** oder Dauer ist die Differenz zwischen zwei aufeinander folgenden Momenten:
$$
\Delta t=t_f-t_i.
$$
Wenn ein Objekt bei $t_i=4\,\mathrm{s}$ anfängt sich zu bewegen und bei $t_f=11\,\mathrm{s}$ anhält, bewegt es sich für $7\,\mathrm{s}$. Die letzte Uhr ist $11\,\mathrm{s}$, während die Zeit, die in Bewegung ist $7\,\mathrm{s}$.

Die Zeitintervalle, die zur Berechnung der Geschwindigkeit verwendet werden, sind positiv. Einheitenkonversionen verwenden die Beziehungen $1\,\mathrm{min}=60\,\mathrm{s}$ und $1\,\mathrm{h}=3600\,\mathrm{s}$. Ein Intervall von $2\,\mathrm{min}$ und $30\,\mathrm{s}$ entspricht somit $150\,\mathrm{s}$. Es beträgt $2{,}5\,\mathrm{min}$, da die $30\,\mathrm{s}$ Minuten entsprechen.
:::

## Mittlere Geschwindigkeit und mittleres Tempo

:::definizione{#velocita-media titolo="Mittlere Geschwindigkeit"}
Die **durchschnittliche Geschwindigkeit** entlang einer Achse vergleicht die Verschiebung mit der Zeit, die genommen wird. Es wird definiert durch
$$
v_m=\frac{\Delta x}{\Delta t},
\qquad \Delta t>0.
$$
Die Einheit im Internationalen Einheitensystem ist der Meter pro Sekunde, $\mathrm{m/s}$. $12\,\mathrm{m}$ in $4\,\mathrm{s}$ ergibt $v_m=3\,\mathrm{m/s}$. Eine Verschiebung von $-12\,\mathrm{m}$ in der gleichen Zeit ergibt $v_m=-3\,\mathrm{m/s}$.

Das Vorzeichen der mittleren Geschwindigkeit ist die Gesamtbewegung, weil die Dauer positiv ist. Die mittlere Geschwindigkeit beschreibt den gesamten untersuchten Bereich; sie gibt nicht an, wie der Körper in jedem Teil des Bereichs bewegt wurde.
:::

:::definizione{#rapidita-media titolo="Mittleres Tempo"}
Die **mittlere Geschwindigkeit**, auch als mittlere Skalierungsgeschwindigkeit bezeichnet, ist das Verhältnis zwischen der zurückgelegten Strecke und der Gesamtdauer:
$$
u_m=\frac{s}{\Delta t}.
$$
Hier unterscheidet das Symbol $u_m$ es von der signierten Durchschnittsgeschwindigkeit. Die Durchschnittsgeschwindigkeit ist nicht negativ. Für eine Rundreise von $20\,\mathrm{m}$ in $10\,\mathrm{s}$ erhalten wir $u_m=2\,\mathrm{m/s}$. Wenn der letzte Punkt mit dem Anfangspunkt übereinstimmt, ist die mittlere Geschwindigkeit Null.

Wenn eine Reise auch Stops beinhaltet, beinhaltet die Gesamtzeit die Zeit, die in Ruhe verbracht wird. Wenn ein Objekt $30\,\mathrm{m}$ in $20\,\mathrm{s}$ reist und dann für $10\,\mathrm{s}$ anhält, ist seine Durchschnittsgeschwindigkeit über den vollen $30\,\mathrm{s}$ $1\,\mathrm{m/s}$.
:::

:::attenzione{titolo="Mittelwert der Geschwindigkeiten"}
Die Durchschnittsgeschwindigkeit unterscheidet sich im Allgemeinen vom arithmetischen Mittel der Geschwindigkeiten auf den einzelnen Beinen. Ein Objekt reist $12\,\mathrm{m}$ bei $2\,\mathrm{m/s}$ und ein weiteres $12\,\mathrm{m}$ bei $4\,\mathrm{m/s}$. Die beiden Beine nehmen $6\,\mathrm{s}$ bzw. $3\,\mathrm{s}$, also
$$
u_m=\frac{24\,\mathrm{m}}{9\,\mathrm{s}}
=\frac{8}{3}\,\mathrm{m/s}
\approx2{,}67\,\mathrm{m/s}.
$$
Das arithmetische Mittel wäre $3\,\mathrm{m/s}$. Das Objekt verbringt mehr Zeit auf dem langsameren Bein, so dass die beiden Beine unterschiedliche Beträge zur Gesamtzeit beitragen.
:::

## Umrechnung von Geschwindigkeitseinheiten

:::teorema{#conversione-velocita titolo="Meter pro Sekunde und Kilometer pro Stunde"}
Da ein Kilometer $1000$ Meter und eine Stunde $3600$ Sekunden enthält, ergibt sich, dass
$$
1\,\mathrm{km/h}
=\frac{1000\,\mathrm{m}}{3600\,\mathrm{s}}
=\frac{1}{3{,}6}\,\mathrm{m/s}.
$$
Daher teilt sich der numerische Wert in $\mathrm{km/h}$ durch $3{,}6$, um den Wert in $\mathrm{m/s}$ zu erhalten. Im umgekehrten Durchgang multipliziert sich mit $3{,}6$.

Zum Beispiel $36\,\mathrm{km/h}=10\,\mathrm{m/s}$ und $5\,\mathrm{m/s}=18\,\mathrm{km/h}$. Die Multiplikation einer Geschwindigkeit in Metern pro Sekunde um ein Zeitintervall in Sekunden gibt eine Verschiebung in Metern. Die Vervielfachung einer Geschwindigkeit in Kilometer pro Stunde um ein Zeitintervall in Stunden gibt eine Verschiebung in Kilometer.
:::

## Die gleichförmige geradlinige Bewegung

:::definizione{#moto-uniforme titolo="Gleichförmige geradlinige Bewegung"}
Ein Objekt erfährt **eine gleichförmige Bewegung in einer geraden Linie**, wenn es sich entlang einer geraden Linie mit konstanter Geschwindigkeit bewegt. In gleichen Zeitintervallen wird es in gleicher Richtung verschoben.

Zum Beispiel hat ein Wagen, der um $2\,\mathrm{m}$ pro Sekunde vorrückt, konstante Geschwindigkeit $v=2\,\mathrm{m/s}$. Wenn sie sich in der negativen Richtung entlang der Achse bewegt und $2\,\mathrm{m}$ jede Sekunde bedeckt, beträgt ihre Geschwindigkeit $v=-2\,\mathrm{m/s}$. Die vorzeichenbehaftete Geschwindigkeit bleibt während des gesamten Intervalls konstant, über das das Modell gilt.

Dieses Modell kann die tatsächliche Bewegung beschreiben, wenn die Geschwindigkeitsänderungen über das Zinsintervall vernachlässigbar sind. Starten und Stoppen erfordern eine andere Beschreibung.
:::

::::teorema{#legge-oraria titolo="Ort-Zeit-Gesetz der gleichförmigen Bewegung"}
Wenn sich zum Moment $t_0$ ein Objekt an der Position $x_0$ befindet und von dann an eine konstante Geschwindigkeit $v$, seine Position zum Moment $t$ ist
$$
x=x_0+v(t-t_0).
$$
Die Gleichung, die die Position als Funktion der Zeit gibt, wird **positionsgleichung** genannt. $t_0=0$ gibt $x=x_0+vt$ an.

Ein Körper, der von $x_0=3\,\mathrm{m}$ mit $v=2\,\mathrm{m/s}$ beginnt, ist bei $x=11\,\mathrm{m}$ nach $4\,\mathrm{s}$. Das Produkt $vt$ gibt die Verschiebung von $8\,\mathrm{m}$; Hinzufügen der Ausgangsposition, die Sie die Endposition erhalten.

:::dimostrazione
Wir können die Verschiebung aus der Definition der Durchschnittsgeschwindigkeit ableiten. Da die Geschwindigkeit in gleichmäßiger Bewegung konstant ist, entspricht die Durchschnittsgeschwindigkeit über jedes Intervall $v$. Für $t>t_0$ hat man daher
$$
v=\frac{x-x_0}{t-t_0}.
$$
Durch Multiplikation mit $t-t_0$ erhalten Sie $x-x_0=v(t-t_0)$. Das Hinzufügen von $x_0$ zu beiden Seiten gibt die Positionsgleichung an.
:::
::::

:::osservazione{#tempo-di-arrivo titolo="Ankunftszeit"}
Um die Zeit zu finden, die benötigt wird, um eine bestimmte Position mit einer konstanten, nicht Null-Geschwindigkeit zu erreichen, verwenden wir
$$
t-t_0=\frac{x-x_0}{v}.
$$
Ein Objekt, das bei $x_0=10\,\mathrm{m}$ beginnt und sich mit $v=-2\,\mathrm{m/s}$ bewegt, erreicht den Ursprung nach $5\,\mathrm{s}$, weil seine Verschiebung $-10\,\mathrm{m}$ ist und das Verhältnis von zwei negativen Zahlen positiv ist. Das Ergebnis muss innerhalb des Intervalls fallen, für das die Positionsgleichung die Bewegung beschreibt.
:::

## Ort-Zeit-Diagramme

:::definizione{#grafico-orario titolo="Ort-Zeit-Diagramm"}
Auf einem **-Positions-Zeit-Diagramm** ist die Zeit auf der horizontalen Achse und die Position auf der vertikalen Achse. Jeder Punkt zeigt die Position, die in einem bestimmten Moment belegt ist. Die Gerade $x=x_0+vt$ stellt eine gleichförmige Bewegung dar.

Eine steigende Linie entspricht einer positiven Geschwindigkeit und einer fallenden Linie einer negativen Geschwindigkeit. Eine horizontale Linie zeigt eine konstante Position an, so dass das Objekt in Ruhe ist. Die Höhe des Graphen bei $t=0$ ergibt $x_0$.

Um die Geschwindigkeit von zwei Punkten zu finden, teilen Sie die Änderung in der Position durch die Änderung in der Zeit. Für eine Gerade durch $(0\,\mathrm{s},3\,\mathrm{m})$ und $(4\,\mathrm{s},11\,\mathrm{m})$ ergibt dies $v=2\,\mathrm{m/s}$. Die Grafik zeigt, wie sich die Position im Laufe der Zeit ändert, während eine Zeichnung der Flugbahn die Punkte zeigt, durch die das Objekt im Raum durchläuft.

::grafico{f="3+2*x" punti="0,3;4,11" segmenti="0,3,4,3;4,3,4,11" xmin=0 xmax=6 ymin=0 ymax=16 nomi="t,x" legenda=0 titolo="Zeit-Ort-Gesetz $x=3+2t$ mit $t$ in Sekunden und $x$ in Metern. In $4\,\mathrm{s}$ nimmt die Ortskoordinate um $8\,\mathrm{m}$ zu."}

::grafico{f="10-2*x;4" xmin=0 xmax=5 ymin=0 ymax=12 nomi="t,x" legenda="x_A=10-2t;x_B=4" titolo="Zeit in Sekunden und Ort in Metern. Körper $A$ bewegt sich in negativer Richtung und $B$ bleibt an der Stelle $4\,\mathrm{m}$."}
:::

## Begegnungen und verzögerter Start

:::teorema{#incontro titolo="Bedingung für eine Begegnung"}
Zwei Körper entlang der gleichen Gerade treffen sich, wenn sie die **dieselbe Position im selben Moment**. Ihre Positionsgleichungen müssen den gleichen Ursprung und die gleiche Uhr verwenden. Wir finden daher die Zeit, zu der sie sich treffen, indem wir
$$
x_A(t)=x_B(t).
$$
Wenn $A$ bei $0$ mit Geschwindigkeit $2\,\mathrm{m/s}$ und $B$ bei $12\,\mathrm{m}$ mit Geschwindigkeit $-1\,\mathrm{m/s}$ beginnt, haben wir $2t=12-t$. $3t=12$, und die Objekte treffen sich nach $4\,\mathrm{s}$ an Position $8\,\mathrm{m}$. Die Gleichungen gelten für $t\geq0$, also ist die Zeit, die wir gefunden haben, gültig.

::grafico{f="2*x;12-x" punti="4,8,pieno,I" xmin=0 xmax=6 ymin=0 ymax=14 nomi="t,x" legenda="x_A=2t;x_B=12-t" titolo="Zeit in Sekunden und Ort in Metern. Der Schnittpunkt der Geraden zeigt die Begegnung bei $t=4\,\mathrm{s}$ und $x=8\,\mathrm{m}$."}
:::

:::osservazione{#partenza-ritardata titolo="Verzögerter Start"}
Wenn ein Körper sofort $t_0$ beginnt, ist seine Bewegungszeit $t-t_0$. Objekt $A$ beginnt bei der Herkunft bei $t=0$ mit $v_A=1\,\mathrm{m/s}$. Objekt $B$ beginnt bei gleicher Herkunft bei $t=3\,\mathrm{s}$ mit $v_B=2\,\mathrm{m/s}$. Nach $B$ Starts sind die Positionsgleichungen
$$
x_A=t,
\qquad x_B=2(t-3),
\qquad t\geq3\,\mathrm{s},
$$
mit Positionen in Metern und $t$ in Sekunden. Die Gleichung $t=2(t-3)$ ergibt $t=6\,\mathrm{s}$ und $x=6\,\mathrm{m}$. Das zweite Objekt ist für $3\,\mathrm{s}$ gereist, das erste für $6\,\mathrm{s}$.

Die Prüfung $6\geq3$ bestätigt, dass die Objekte bei der Anwendung beider Gleichungen aufeinandertreffen. Dass sie sich zunächst am gleichen Punkt befinden, bevor das zweite Objekt beginnt, ist ein separates Ereignis von dem Treffen, das wir nach dem Beginn suchen.
:::
