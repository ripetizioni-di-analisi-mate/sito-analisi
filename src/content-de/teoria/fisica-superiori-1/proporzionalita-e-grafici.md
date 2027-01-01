---
titolo: "Proportionalität und Diagramme"
sommario: "Tabellen, Skalen und Diagramme lesen. Proportionale, antiproportionale, affine und quadratische Modelle."
---

In diesem Kapitel lernst du, Diagramme und Messwerttabellen zu lesen und die Formel zu erkennen, die zwei Größen miteinander verknüpft. Ein Beispiel ist $V=3t$ für das Wasservolumen $V$, das in der Zeit $t$ aus einem Wasserhahn fließt.

## Achsen und Skalen

:::definizione{#assi titolo="Koordinaten und Größen zuordnen"}
Eine **Größe** ist eine Eigenschaft, die man misst, wie Länge, Zeit oder Kraft. Das Ergebnis einer Messung ist eine Zahl gefolgt von einer **Maßeinheit**, z. B. $4\,\mathrm{cm}$ (Zentimeter) oder $10\,\mathrm N$. Das Symbol $\mathrm N$ wird *newton* gelesen und ist die Krafteinheit.

Ein Diagramm hat zwei **Achs-**, d.h. zwei gerade, eine horizontale und eine vertikale. Die Menge und ihre Einheit werden neben jeder Achse geschrieben. Ein Punkt in der Grafik stellt ein Paar von Messwerten zusammen dar und wird $(x;y)$ geschrieben. Die erste Zahl, $x$, ist die **horizontale Koordinate** und wird auf der horizontalen Achse gelesen. Die zweite Zahl, $y$, ist die **vertikale Koordinate** und wird auf der vertikalen Achse gelesen. In einem Diagramm mit einer Länge in Zentimetern auf der horizontalen Achse und einer Kraft in Newton auf der vertikalen Achse steht der Punkt $(4;15)$, dass eine Länge von $4\,\mathrm{cm}$ einer Kraft von $15\,\mathrm N$ entspricht. Der Ausdruck "graph von $y$ gegen $x$" oder "von $y$ in Funktion von $x$" besagt, dass $y$ auf der vertikalen und $x$ auf der horizontalen Achse liegt.

Der **Skala** einer Achse ist der Wert, der einem Rasterquadrat entspricht. Die beiden Skalen werden unabhängig voneinander gewählt. Aus diesem Grund stellt ein Spalt von zwei Quadraten $4\,\mathrm{cm}$ auf einer Achse dar, wo ein Quadrat $2\,\mathrm{cm}$ wert ist und $10\,\mathrm N$ auf einer Achse, wo ein Quadrat $5\,\mathrm N$ wert ist. Wenn eine Achse von $10\,\mathrm s$ bis $30\,\mathrm s$ (Sekunden) in fünf gleichen Quadraten verläuft, ist jedes Quadrat $\dfrac{30-10}{5}\,\mathrm s=4\,\mathrm s$ wert. Drei Quadrate nach dem Beginn der Achse ist die Lesart $10+3\cdot4=22\,\mathrm s$.

Zwei Punkte werden mit den Werten aus der Waage verglichen. Der Winkel, den eine Gerade auf Papier bildet, hängt von den beiden für die Zeichnung gewählten Skalen ab.
:::

:::esempio{#unita-pendenza titolo="Von den Kästchen zu den Messgrößen"}
Die **Neigung** einer Gerade auf einem Diagramm ist ein Verhältnis, das heißt das Ergebnis einer Teilung, zwischen zwei Unterschieden. Am Zähler (oben der Bruchlinie) ist die Größe auf der vertikalen Achse, am Nenner (unter) die Größe auf der horizontalen Achse zu erhöhen. Ein Unterschied zwischen zwei Werten ist mit dem griechischen Buchstaben $\Delta$ zu erkennen, der *delta* lautet. Das Schreiben $\Delta l$ zeigt den Unterschied zwischen zwei Längen und $\Delta F$ die Differenz zwischen zwei Kräften.

In einem Diagramm der Kraft $F$ gegen Länge $l$ stellt jedes Quadrat $2\,\mathrm{cm}$ horizontal und $5\,\mathrm N$ vertikal dar. Von Punkt $P$ bis Punkt $Q$ auf der Geraden ist die Bewegung zwei Quadrate rechts und drei Quadrate oben. Die Waagen geben
$$
\Delta l=2\cdot2\,\mathrm{cm}=4\,\mathrm{cm},\qquad \Delta F=3\cdot5\,\mathrm N=15\,\mathrm N.
$$
Die Steigung ist $\dfrac{\Delta F}{\Delta l}=\dfrac{15}{4}\,\mathrm{N/cm}=3{,}75\,\mathrm{N/cm}$. Die Einheit $\mathrm{N/cm}$ wird mit *Neutonen pro Zentimeter* gelesen.

Das Verhältnis der Rasterquadrate, $\dfrac32$, beschreibt nur die Neigung der Geraden auf Papier. Um die Steigung zu erhalten, werden die Quadrate mit Hilfe der Skalen in Newton und Zentimeter umgewandelt.

Der numerische Wert einer Steigung hängt von den verwendeten Einheiten ab. In einem Meter gibt es $100\,\mathrm{cm}$, so dass die gleiche Gerade ist Steigung $3{,}75\cdot100=375\,\mathrm{N/m}$ (Newton pro Meter).
:::

::grafico{f="15*x/4" xmin=0 xmax=6 ymin=0 ymax=24 punti="0,0,pieno,P;4,15,pieno,Q" segmenti="0,0,4,0;4,0,4,15" nomi="l (cm),F (N)" titolo="Das Verhältnis der Koordinatendifferenzen beträgt 15 N geteilt durch 4 cm"}

:::esempio{titolo="Zwei vertikale Skalen für dieselben Daten"}
Ein **Dynamometer** ist ein Instrument, das Kräfte misst. Es liest $18\,\mathrm N$ bei $1\,\mathrm s$ und $20\,\mathrm N$ bei $5\,\mathrm s$. Die **durchschnittliche Steigung** zwischen den beiden Messwerten ist die Differenz der Kräfte, die durch die Differenz der Zeit geteilt werden:
$$
\dfrac{20-18}{5-1}\,\mathrm{N/s}=\dfrac{2}{4}\,\mathrm{N/s}=0{,}50\,\mathrm{N/s}.
$$
Die gleichen beiden Punkte werden auf zwei Arten gezogen.

- Wenn die vertikale Achse bei $17\,\mathrm N$ beginnt, füllt das Segment, das die beiden Messwerte verbindet, einen Großteil der Zeichnung und der Aufstieg ist leicht zu bemerken.
- Wenn die vertikale Achse bei Null beginnt, ist die Zunahme von $2\,\mathrm N$ im Vergleich zu $20\,\mathrm N$ der Achse gering und das Segment sieht fast waagerecht aus.

Der Wert, bei dem die Skala beginnt, ändert das Aussehen der Figur. In beiden Zeichnungen bleibt die Veränderung der Kraft $20-18=2\,\mathrm N$ und die mittlere Steigung bleibt $0{,}50\,\mathrm{N/s}$, da sie mit den auf der Treppe gelesenen Werten berechnet wird.

Wenn die Achsen getauscht werden, mit der Kraft horizontal und Zeit vertikal, wird die Steigung $\dfrac{5-1}{20-18}\,\mathrm{s/N}=\dfrac42\,\mathrm{s/N}=2\,\mathrm{s/N}$. Die beiden Hänge haben unterschiedliche Bedeutungen. Die erste gibt die durchschnittliche Zunahme der Kraft, in Newton, in einer Sekunde. Die zweite gibt die durchschnittliche Anzahl von Sekunden für eine Erhöhung von einem Newton.
:::

::grafico{segmenti="1,18,5,20" punti="1,18,pieno,A;5,20,pieno,B" xmin=0 xmax=6 ymin=17 ymax=22 nomi="t (s),F (N)" titolo="Die Kraft steigt zwischen 1 s und 5 s um 2 N. Die senkrechte Skala beginnt bei 17 N."}

## Direkte Proportionalität

:::definizione{#diretta titolo="Konstantes Verhältnis"}
Ein Wasserhahn fließt $3$ Liter Wasser pro Minute. $1\,\mathrm{min}$ füllt er $3\,\mathrm L$, $2\,\mathrm{min}$ füllt er $6\,\mathrm L$ und $4\,\mathrm{min}$ füllt er $12\,\mathrm L$ ($\mathrm L$ ist das Symbol für den Liter, $\mathrm{min}$ für die Minute). Die Aufteilung jedes Bandes durch seine Zeit gibt immer die gleiche Zahl:
$$
\frac31=\frac62=\frac{12}{4}=3.
$$
Zwei Mengen $x$ und $y$ sind in **direkte Verhältnismäßigkeit**, wenn $y=kx$. Die Zahl $k$ ist ein **konstant**, das heißt, sie bleibt für alle Paare gleich und wird als **Koeffizient der Verhältnismäßigkeit** bezeichnet. Für $x\neq0$ ($x$ von Null verschieden) entspricht das Verhältnis $\dfrac yx$ $k$. Im Beispiel erfüllen das Volumen $V$ und die Zeit $t$ $V=3t$ mit $k=3\,\mathrm{L/min}$ (Liter pro Minute). Eine Formel, die ein Phänomen beschreibt, wie $V=3t$, wird auch **legge**oder**Modell** genannt.

- Die Einheiten von $k$ sind die Einheiten von $y$ geteilt durch die von $x$.
- Die **Domain** ist der Wertsatz von $x$, für den die Formel verwendet wird. Wenn Null zur Domain gehört, gibt die Formel für $x=0$ $y=k\cdot0=0$. Der Graph ist dann eine Gerade durch den Ursprung, das heißt durch den Punkt $(0;0)$.
- $x$ durch eine Zahl zu multiplizieren, multipliziert $y$ durch diese Zahl. Die **-Flussrate** ist das Volumen der in jeder Zeiteinheit gelieferten Flüssigkeit. Wenn Wasser mit einem konstanten Durchfluss gesammelt wird, doppelt so lange, wie seit dem Sammeln begonnen gibt doppelt so viel Volumen gesammelt. In der Abbildung ist dies der Schritt von $A=(1;3)$ bis $B=(2;6)$.
:::

::grafico{f="3*x" xmin=0 xmax=4 ymin=0 ymax=12 nomi="t (min),V (L)" punti="1,3,pieno,A;2,6,pieno,B" titolo="Bei einem Volumenstrom von 3 L/min verdoppelt sich bei doppelter Zeit das aufgefangene Volumen"}

:::esempio{#diretta-inversa titolo="Vom Volumen zur Zeit"}
Das gesammelte Volumen folgt dem Gesetz $V=3t$, mit $V$ in Litern und $t$ in Minuten. Sie suchen nach der Zeit, um $7{,}5\,\mathrm L$ zu sammeln. Die **Seiten** einer Gleichheit sind die beiden Ausdrücke links und rechts des gleichen Zeichens. Im Gesetz wird die Zeit mit $3$ multipliziert, so dass sie durch die Aufteilung beider Seiten durch $3$ gefunden wird:
$$
\begin{aligned}
7{,}5&=3t\\[6pt]
t&=\frac{7{,}5}{3}=2{,}5\,\mathrm{min}.
\end{aligned}
$$
Auf dem Diagramm beginnt man bei $7{,}5$ auf der vertikalen Achse, bewegt sich horizontal zur Gerade und liest die Abszisse des erreichten Punktes. Die Ersetzung von $2{,}5$ im Gesetz findet sich in dem gewünschten Volumen, weil $3\cdot2{,}5=7{,}5\,\mathrm L$.
:::

:::esempio{titolo="Das physikalische Gesetz bleibt beim Einheitenwechsel erhalten"}
Eine Pumpe gibt, dh liefert, $1{,}2\,\mathrm L$ alle $30\,\mathrm s$. Das gelieferte Volumen ist direkt proportional zur Zeit, und der Proportionalwert ist der Durchfluss der Pumpe.

- In Litern und Sekunden beträgt der Koeffizient $\dfrac{1{,}2}{30}\,\mathrm{L/s}=0{,}04\,\mathrm{L/s}$ (Liter pro Sekunde).
- In Milliliter und Minuten beträgt der Koeffizient $2400\,\mathrm{mL/min}$. Ein Liter enthält $1000\,\mathrm{mL}$ (Millilitriter), also $1{,}2\,\mathrm L=1200\,\mathrm{mL}$. Eine Minute besteht aus zwei Intervallen von $30\,\mathrm s$, so dass in einer Minute die Pumpe liefert $2\cdot1200=2400\,\mathrm{mL}$.

Die beiden Koeffizienten beschreiben die gleiche Pumpe, wie das gelieferte Volumen in $90\,\mathrm s$ zeigt.

- Mit dem ersten Koeffizienten wird $0{,}04\cdot90=3{,}6\,\mathrm L$ erreicht.
- Mit dem zweiten Koeffizienten wird die Zeit in Minuten, $90\,\mathrm s=1{,}5\,\mathrm{min}$, und man erhält $2400\cdot1{,}5=3600\,\mathrm{mL}$.

Da $3600\,\mathrm{mL}=3{,}6\,\mathrm L$ die beiden Ergebnisse auf das gleiche Volumen hinweisen. Der Koeffizient in Litern pro Sekunde wird mit einer Zeit in Sekunden multipliziert. In Kombination mit einer Zeit in Minuten würde es in den Einheiten ein Verhältnis von Minuten zu Sekunden noch zu konvertieren lassen.

Enthält das Behältnis bereits $2\,\mathrm L$ vor dem Beginn der Pumpe, bleibt das von der Pumpe hinzugefügte Volumen direkt proportional zur Zeit und beträgt $0{,}04\,t$. Das Gesamtvolumen beträgt $2+0{,}04\,t$ und ist $t=0$ gleich $2\,\mathrm L$, also nicht direkt proportional zur Zeit. In einem Experiment wird in der Frage angegeben, welche der beiden Bände gemessen wird.
:::

## Umgekehrte Proportionalität

:::definizione{#inversa titolo="Konstantes Produkt"}
Mit $12\,\mathrm{cm}^3$ (Kubikzentimeter) eines Materials wird eine gleichmäßige Schicht gebildet, d.h. an jeder Stelle gleich. Das Volumen der Schicht ist die Fläche $A$ seiner Basis multipliziert mit der Dicke $h$, also $A\cdot h=12\,\mathrm{cm}^3$.

- Mit einer Fläche von $2\,\mathrm{cm}^2$ (Quadratzentimeter) ist die Dicke $\dfrac{12}{2}=6\,\mathrm{cm}$.
- Mit einer Fläche von $4\,\mathrm{cm}^2$ ist die Dicke $\dfrac{12}{4}=3\,\mathrm{cm}$.

Die Fläche hat sich verdoppelt und die Dicke halbiert, während das Produkt $2\cdot6=4\cdot3=12$ geblieben ist.

Zwei positive Mengen $x$ und $y$ sind in **gegenteiliger Proportionalität**, wenn ihr Produkt konstant ist, d. h. $xy=c$ mit $c>0$ ($c$ größer als Null). Beide Seiten von $x$ zu trennen, gibt die explizite Regel, das heißt, mit $y$ allein auf der linken Seite, $y=\dfrac{c}{x}$, mit $x>0$. Der Wert $x=0$ wird ausgeschlossen, da die Teilung durch Null nicht definiert ist. Die erste Menge wird in der zweiten Hälfte geteilt, da das Produkt $c$ beträgt. Auf dem Diagramm geht die Kurve mit $x$ zunimmt. Das Verhältnis $\dfrac yx$ ändert sich von einem Punkt zum anderen. Im Beispiel ist $\dfrac62=3$ im ersten Punkt und $\dfrac34=0{,}75$ im zweiten.
:::

::grafico{f="12/x" xmin=1 xmax=7 ymin=0 ymax=13 nomi="A (cm²),h (cm)" punti="2,6,pieno,A;4,3,pieno,B" titolo="Bei doppelter Fläche halbiert sich die Dicke. An beiden Punkten beträgt das Volumen 12 cm³"}

:::attenzione{#calo-non-inverso titolo="Eine Abnahme allein"}
Eine Größe, die sinkt, während die andere steigt, ist deshalb nicht umgekehrt proportional zur anderen. Für das Gesetz $y=12-2x$ werden drei Paare und ihre Produkte berechnet.

- Für $x=2$, $y=12-2\cdot2=8$ und das Produkt ist $2\cdot8=16$.
- Für $x=4$, $y=12-2\cdot4=4$ und das Produkt ist $4\cdot4=16$.
- Für $x=3$, $y=12-2\cdot3=6$ und das Produkt ist $3\cdot6=18$.

Die drei Produkte sind nicht gleich, so dass das Gesetz $y=12-2x$ ist keine umgekehrte Verhältnismäßigkeit. Allein bei den beiden Punkten $x=2$ und $x=4$ gibt es dieselben Werte wie das inverse Gesetz $y=\dfrac{16}{x}$. Zwei Bemerkungen stimmen daher mit mehr als einem Modell überein. Um eine Verringerung der konstanten Steigung von der umgekehrten Verhältnismäßigkeit zu unterscheiden, werden die Werte auch an anderen Stellen verglichen, oder der Ausgangspunkt ist das physikalische Gesetz, das den Prozess regelt.
:::

:::esempio{titolo="Die prozentuale Änderung aus dem Kehrwert des Faktors bestimmen"}
Ein **%** ist ein Bruch mit $100$ Nenner. Zum Beispiel $25\%=\dfrac{25}{100}=0{,}25$.

Eine Strecke von $120\,\mathrm{km}$ (Kilometer) wird mit konstanter Geschwindigkeit durchgeführt. Die Geschwindigkeit $v$ in Stundenkilometern ($\mathrm{km/h}$), multipliziert mit der Zeit $t$ in Stunden ($\mathrm h$), gibt die Distanz an. Die Entfernung ist festgelegt, so $vt=120\,\mathrm{km}$ und die beiden Größen sind umgekehrt proportional.

- Bei einer Geschwindigkeit von $60\,\mathrm{km/h}$ ist die Zeit $\dfrac{120}{60}\,\mathrm h=2\,\mathrm h$.
- Durch die Erhöhung der Geschwindigkeit um $25\%$ wird auf $60+0{,}25\cdot60=75\,\mathrm{km/h}$ erhöht. Das neue Wetter ist $\dfrac{120}{75}\,\mathrm h=1{,}6\,\mathrm h$.

Da $\dfrac{1{,}6}{2}=0{,}80$, die neue Zeit ist $80\%$ des vorherigen, so dass die Zeit um $20\%$ verringert.

Der **reziproke** einer Fraktion wird durch Austausch von Zähler und Nenner ermittelt. Die Geschwindigkeit wurde mit $\dfrac{75}{60}=\dfrac54$ multipliziert. Das Produkt $vt$ bleibt gleich, so dass die Zeit mit dem Gegenstück $\dfrac45=0{,}80$ multipliziert wurde. Das Verhältnis der beiden Geschwindigkeiten gibt somit das Verhältnis der Zeiten direkt an.

Eine Verringerung um $25\%$ würde eine Zeit von $2-0{,}25\cdot2=1{,}5\,\mathrm h$ geben. A $75\,\mathrm{km/h}$ in $1{,}5\,\mathrm h$ werden $75\cdot1{,}5=112{,}5\,\mathrm{km}$ weniger als $120\,\mathrm{km}$ der Strecke gefahren. Die Prozentsätze der beiden Änderungen stimmen nur überein, wenn die Anfangs- und Endwerte übereinstimmen, und in diesem Fall sind beide $0\%$.

Auf einer Fahrt mit einem festen halbstündigen Stopp gibt die Geschwindigkeit multipliziert mit der Fahrzeit noch die Entfernung. Die Gesamtzeit umfasst auch die Pause und beträgt $\dfrac{120}{v}+0{,}5$, d. h. die Summe eines Wortes, das umgekehrt proportional zur Geschwindigkeit und einer Konstante ist. A $60\,\mathrm{km/h}$ ist die gesamte Zeit $2{,}5\,\mathrm h$ und $75\,\mathrm{km/h}$ $2{,}1\,\mathrm h$. In der Abbildung steht die Gesamtzeitkurve $0{,}5\,\mathrm h$ über der der Fahrzeit.
:::

::grafico{f="120/x;120/x+0.5" xmin=35 xmax=93 ymin=0 ymax=4 punti="60,2,pieno;75,1.6,pieno;60,2.5,pieno;75,2.1,pieno" legenda="\text{reine Fahrzeit};\text{mit Pause}" nomi="v (km/h),t (h)" titolo="Bei 75 km/h dauert die Fahrt 1,6 h. Eine feste Pause verlängert sie um 0,5 h."}

:::esempio{titolo="Eine Messung zur Unterscheidung zweier Modelle planen"}
Die **Unsicherheit** einer Messung ist so groß, dass sich der wahre Wert höchstens vom Messwert unterscheidet. Das Schreiben $5{,}5\pm0{,}4$ (das Symbol $\pm$ lautet *mehr oder weniger*) gibt den Bereich der Werte zwischen $5{,}5-0{,}4=5{,}1$ und $5{,}5+0{,}4=5{,}9$ an.

Die Gesetze $y=12-2x$ und $y=\dfrac{16}{x}$ fallen zusammen mit $x=2$, wo beide $8$ und $x=4$ gleich sind, wo beide $4$ gleich sind. Eine genauere Messung, die in einem dieser beiden Punkte wiederholt wird, würde immer noch den gleichen Wert wie die beiden Modelle ergeben. Um sie zu unterscheiden, wählen Sie $x=3$, wo das erste Gesetz $12-2\cdot3=6$ und das zweite $\dfrac{16}{3}\simeq5{,}33$ (das Symbol $\simeq$ lautet *ungefähr gleich*) vorsieht.

Die neue Messwert in $x=3$ ist $5{,}5\pm0{,}4$. Der Bereich reicht von $5{,}1$ bis $5{,}9$, enthält also den Wert $5{,}33$, der im umgekehrten Gesetz vorgesehen ist, und enthält nicht den Wert $6$, der im Gesetz $y=12-2x$ vorgesehen ist.

Wenn die Unsicherheit $0{,}6$ beträgt, würde der Bereich von $5{,}5-0{,}6=4{,}9$ bis $5{,}5+0{,}6=6{,}1$ reichen und beide Werte enthalten. Die Unterscheidung der beiden Gesetze erfordert daher eine horizontale Koordinierung, in der die Vorhersagen unterschiedlich sind und eine ausreichend präzise Messung. Das Abkommen betrifft die horizontale Koordinierung $x=3$. Alleine beweist es nicht, dass das inverse Gesetz für alle horizontalen Koordinaten gilt.
:::

## Affine Zusammenhänge

:::definizione{#affine titolo="Steigung und Anfangswert"}
Ein Behälter enthält bereits $4\,\mathrm L$ Wasser und erhält $2\,\mathrm L$ Wasser pro Minute. Nach $t$ Minuten ist das Volumen $V=2t+4$. Bei $t=0$ ist es $4\,\mathrm L$, nach einer Minute $6\,\mathrm L$, nach zwei Minuten $8\,\mathrm L$.

Ein **Feed Relation** ist ein Gesetz der Form $y=mx+q$, mit $m$ und $q$ Konstanten. Sein Graph ist eine Gerade.

- Der Koeffizient $m$ ist der **slope**, auch **gradient** genannt. Sie misst die Veränderung in $y$, wenn $x$ um eine Einheit zunimmt. Im Beispiel $m=2\,\mathrm{L/min}$.
- Die Zahl $q$ ist das **Intercept**, das heißt der Wert des Modells bei $x=0$. Auf dem Graphen ist es die vertikale Koordinaten des Punktes, an dem die Gerade auf die vertikale Achse trifft. Ist Null beobachtbar, stellt der Abfang den Anfangswert dar. Im Beispiel $q=4\,\mathrm L$.

Mit $q=0$ ist das Gesetz die direkte Verhältnismäßigkeit $y=mx$. Wenn $q$ von Null abweicht, ist das Verhältnis $\dfrac yx$ von $x$ abhängig. Im Beispiel ist es $\dfrac61=6$ nach einer Minute und $\dfrac82=4$ nach zwei Minuten. Zwei Punkte mit unterschiedlichen horizontalen Koordinaten reichen aus, um $m$ und $q$ im affinen Modell zu finden.

Wenn $y$ mit $x$ steigt, ist die Steigung negativ. Das Gesetz $y=12-2x$ hat $m=-2$ und $q=12$. Seine Gerade trifft die horizontale Achse an dem Punkt, an dem $y=0$. Von $0=12-2x$ folgt es, dass $2x=12$ und so $x=6$. Eine horizontale Gerade, wie $y=6$, hat Nullneigung.
:::

::::teorema{#due-punti titolo="Steigung und Achsenabschnitt bestimmen"}
Eine Gerade $y=mx+q$ geht durch $(x_1;y_1)$ und $(x_2;y_2)$ mit $x_1\neq x_2$. Die unten geschriebenen kleinen Zahlen, die Subskripte genannt werden, sagen den ersten Punkt vom zweiten. Dann ist es also wert
$$
m=\frac{y_2-y_1}{x_2-x_1},\qquad q=y_1-mx_1.
$$
Die Steigung ist die Differenz der vertikalen Koordinaten, geteilt durch die Differenz der horizontalen Koordinaten, in der gleichen Reihenfolge.

Für die Punkte $(0;4)$ und $(3;10)$ ergibt sich
$$
m=\frac{10-4}{3-0}=\frac63=2,\qquad q=4-2\cdot0=4,
$$
so ist die Gerade $y=2x+4$. Für die Punkte $(0;0)$ und $(3;6)$ ergibt sich $m=\dfrac{6-0}{3-0}=2$ und $q=0$, so dass die Gerade $y=2x$ ist. In der Abbildung stellen die beiden Geraden die Volumen von zwei Containern dar, die beide erhalten $2\,\mathrm{L/min}$. Container A startet leer und Container B beginnt mit $4\,\mathrm L$.

:::dimostrazione
Die beiden Punkte gehören zur Linie, so dass ihre Koordinaten das Gesetz erfüllen:
$$
y_1=mx_1+q,\qquad y_2=mx_2+q.
$$
Die erste Gleichheit wird von der zweiten Seite nebeneinander subtrahiert. Der Abfang storniert, weil $q-q=0$, verlassen
$$
y_2-y_1=mx_2-mx_1=m(x_2-x_1).
$$
Im letzten Schritt wurde der gemeinsame Faktor $m$ herausgenommen. Die Differenz der horizontalen Koordinaten $x_2-x_1$ ist ungleich Null, so dass beide Seiten durch $x_2-x_1$ geteilt werden und die Formel für $m$ folgt. $mx_1$ von beiden Seiten der ersten Gleichheit zu subtrahieren, ergibt $q=y_1-mx_1$.
:::
::::

::grafico{f="2*x;2*x+4" xmin=0 xmax=4 ymin=0 ymax=13 nomi="t (min),V (L)" legenda="\text{Gefäß A};\text{Gefäß B}" punti="0,0,pieno;0,4,pieno;3,6,pieno;3,10,pieno" titolo="Die Gefäße enthalten anfangs unterschiedliche Volumina und werden mit demselben Volumenstrom gefüllt"}

:::esempio{#confronti-modelli titolo="Schnittpunkt zweier Geraden"}
In einem weiteren Versuch haben zwei Behälter Volumen $V_A=2t+4$ und $V_B=4t$ mit Volumen in Litern und Zeit in Minuten.

Am Start A hat ein vier-Liter-Kopfstart. Jede Minute B sammelt $4-2=2$ Liter mehr als A, so dass der Kopfstart nach $\dfrac42=2\,\mathrm{min}$ verbraucht wird. Das gleiche Ergebnis ergibt sich aus der Forderung, dass die beiden Bände gleich sind:
$$
\begin{aligned}
2t+4&=4t\\[6pt]
4&=4t-2t=2t\\[6pt]
t&=2\,\mathrm{min}.
\end{aligned}
$$
Zu diesem Zeitpunkt enthalten beide Behälter $8\,\mathrm L$. Der **-Durchschnitt** von zwei Geraden ist der Punkt, der zu beiden gehört, und die Gleichheit $2t+4=4t$ drückt seine Bedingung aus. Auf der Grafik ist es der Punkt $P=(2;8)$. Der Unterschied zwischen den Steigungen, $4-2$, erscheint in der Berechnung, weil sich beide Volumen mit der Zeit ändern.
:::

::grafico{f="2*x+4;4*x" xmin=0 xmax=4 ymin=0 ymax=16 punti="2,8,pieno,P" nomi="t (min),V (L)" legenda="A;B" titolo="Die Geraden schneiden sich, wenn die Volumina zum selben Zeitpunkt gleich sind"}

:::esempio{titolo="Eine Gerade erreicht eine Kapazitätsgrenze"}
Die **Kapazität** eines Behälters ist das maximale Volumen, das es enthält. Ein Behältnis enthält $4\,\mathrm L$ und erhält $3\,\mathrm{L/min}$. Seine Kapazität ist $16\,\mathrm L$ und, sobald es voll ist, einströmende Flüssigkeit überläuft, das heißt, es verschüttet über den Rand. Vorher folgt das Volumen $V$ in Litern $V=4+3t$, mit $t$ in Minuten. Das Schiff ist voll, wenn
$$
\begin{aligned}
4+3t&=16\\[6pt]
3t&=16-4=12\\[6pt]
t&=\frac{12}{3}=4\,\mathrm{min}.
\end{aligned}
$$
Ab der vierten Minute bleibt das Volumen $16\,\mathrm L$. Nach $6\,\mathrm{min}$ hat die Pumpe $3\cdot6=18\,\mathrm L$ geliefert. Nur $16-4=12\,\mathrm L$ wurden den ersten vier im Schiff hinzugefügt. Die restlichen $18-12=6\,\mathrm L$ sind übergelaufen.

Das Volumen des Schiffes ist in zwei Segmenten dargestellt, die dasselbe Schiff unter unterschiedlichen Bedingungen beschreiben.

- Von $0$ auf $4\,\mathrm{min}$ steigt das Segment von $(0;4)$ auf $(4;16)$, mit Steigung $3\,\mathrm{L/min}$.
- Von $4$ bis $6\,\mathrm{min}$ ist das Segment horizontal, mit Steigung Null.

Die Ziffer $(4;16)$ gehört zu beiden Segmenten. Die Steigung wird vor und nach der Kapazität getrennt gelesen. Das von der Pumpe gelieferte Volumen, $3t$, steigt auch nach dem Stand im Behälter mit der gegebenen Geschwindigkeit an.
:::

::grafico{segmenti="0,4,4,16;4,16,6,16" punti="0,4,pieno;4,16,pieno;6,16,pieno" xmin=0 xmax=6.4 ymin=0 ymax=21 nomi="t (min),V (L)" titolo="Nach 4 min ist das maximale Füllvolumen erreicht. Die beiden Abschnitte haben unterschiedliche Steigungen."}

## Eine Tabelle lesen

:::osservazione{#tabelle titolo="Einen zu den Daten passenden Zusammenhang wählen"}
Eine Messtabelle enthält $(x;y)$ Paare. Die durchzuführende Prüfung hängt vom Modell ab.

- **Direktes Modell.** Das Verhältnis $\dfrac yx$ wird für die Paare mit ungleich Null $x$ berechnet. Das Modell wird überprüft, ob das Verhältnis immer gleich ist. Für $(1;7)$, $(2;14)$, $(3;21)$ sind die Verhältnisse alle gleich $7$, also $y=7x$.
- **Inverses Modell.** Das Produkt $xy$ wird berechnet. Das Modell wird überprüft, ob das Produkt immer gleich ist. Für $(2;12)$, $(3;8)$, $(6;4)$ die Produkte entsprechen alle $24$, also $y=\dfrac{24}{x}$.
- **Feed Model.** Sie wechseln von jedem Paar zum nächsten und teilen die Differenz der bestellten durch die Differenz der Assysse. Das Modell wird überprüft, ob diese Verhältnisse alle gleich sind. Für $(1;3)$, $(2;5)$, $(5;11)$ ergibt sich $\dfrac{5-3}{2-1}=2$ und $\dfrac{11-5}{5-2}=2$, so dass die Punkte auf einer Steigungslinie $2$ liegen.

Die horizontalen Koordinaten sind **gleicherweise zwischen** und der Differenz zwischen einer und der anderen, wie in $1$, $2$, $3$. In diesem Fall reichen für das affine Modell gleiche Unterschiede zwischen den aufeinander folgenden vertikalen Koordinaten aus.

Experimentelle Messungen haben eine Unsicherheit. Aus diesem Grund können Verhältnisse, die nicht genau übereinstimmen, dasselbe Gesetz darstellen. Der **Screen** ist der Unterschied zwischen einem Messwert und dem gesetzlich festgelegten Wert. Das Gesetz stimmt mit den Daten überein, wenn die Abweichungen kleiner sind als die Unsicherheiten der Messungen.
:::

:::esempio{#residui titolo="Eine Abweichung vom Modell"}
Das **residual** einer Messung ist der gemessene Wert minus der vom Modell vorhergesagte Wert.

Das von $V=2t+1$ bei $t=4\,\mathrm{min}$ vorhergesagte Volumen ist $2\cdot4+1=9\,\mathrm L$. Eine Messung von $8{,}8\,\mathrm L$ blieb $8{,}8-9=-0{,}2\,\mathrm L$. Der Rest ist negativ, weil die Messung niedriger ist als die Vorhersage.

Mit Unsicherheit $0{,}3\,\mathrm L$ ist das Lesen $8{,}8\pm0{,}3\,\mathrm L$ und seine Reichweite reicht von $8{,}5$ bis $9{,}1\,\mathrm L$. Der vorhergesagte Wert $9\,\mathrm L$ liegt im Intervall, so dass die Messung mit dem Modell übereinstimmt.

Kontrollieren eines einzelnen Punktes Tests, die allein Beobachtung. Der Vergleich der Reste aller Punkte des Diagramms zeigt, ob die Abweichungen einem Muster folgen.
:::

:::osservazione{#dominio titolo="Vorhersagen innerhalb und außerhalb des Datenbereichs"}
Die horizontalen Koordinaten der Messungen verlaufen von einem kleinsten Wert zu einem größten Wert.

- Eine **Interpolation** ist eine Vorhersage des Modells für eine horizontale Koordinaten zwischen den beobachteten.
- Eine **Extrapolation** ist eine Vorhersage für eine horizontale Koordinaten außerhalb dieses Intervalls. Es ist nur dann zuverlässig, wenn der Prozess auch außerhalb der Messungen nach demselben Gesetz erfolgt.

Ein kontinuierliches Füllmodell beschreibt beispielsweise das Volumen, solange der Behälter noch Platz hat. Mit $V=4+3t$ und $16\,\mathrm L$ Leistung erreicht die Gerade die Grenze bei $t=4\,\mathrm{min}$, so dass das Modell für $t$ zwischen $0$ und $4\,\mathrm{min}$ verwendet wird.
:::

:::esempio{titolo="Eine Tabelle unterscheidet Steigung und Verhältnis"}
Die Kraft $F$ wird an verschiedenen Positionen $x$ gemessen und die Zahlen der Tabelle gelten als korrekt. Die dritte Spalte gibt das Verhältnis von Kraft zu Position an.

| x (cm) | F (N) | F/x (N/cm) |
| ---: | ---: | ---: |
| 1 | 7 | 7 |
| 2 | 11 | 5,50 |
| 4 | 19 | 4,75 |
| 5 | 23 | 4,60 |

Die Positionen sind ungleichmäßig voneinander getrennt, da der Schritt von $2$ bis $4\,\mathrm{cm}$ doppelt so groß ist. Die Steigung wird daher durch die Aufteilung jeder Krafterhöhung durch die entsprechende Positionserhöhung überprüft.

- Von der ersten bis zur zweiten Ziffer: $\dfrac{11-7}{2-1}=\dfrac41=4\,\mathrm{N/cm}$.
- Vom zweiten zum dritten Punkt: $\dfrac{19-11}{4-2}=\dfrac82=4\,\mathrm{N/cm}$.
- Vom dritten auf den vierten Punkt: $\dfrac{23-19}{5-4}=\dfrac41=4\,\mathrm{N/cm}$.

Alle drei Verhältnisse der Zugänge sind $4\,\mathrm{N/cm}$, also sind die Punkte **kollinear**, das heißt, sie gehören zu einer geraden Steigungslinie $m=4\,\mathrm{N/cm}$. Ein Bericht, der eine Gerade grafisch darstellt, heißt **linear**. Die Werte in der dritten Spalte unterscheiden sich voneinander, so dass die Beziehung keine direkte Verhältnismäßigkeit ist.

Die erste Reihe gibt den Abfang $q=7-4\cdot1=3\,\mathrm N$. Das Modell ist $F=4x+3$. A $3\,\mathrm{cm}$ zwischen zwei beobachteten Abszessen, das Modell sieht $4\cdot3+3=15\,\mathrm N$ vor und diese Vorhersage ist eine Interpolation. Die Vorhersage von $4\cdot7+3=31\,\mathrm N$ bei $7\,\mathrm{cm}$ wäre eine Extrapolation und würde die Überprüfung erfordern, dass die Beziehung über die Beobachtungen hinaus linear bleibt.
:::

::grafico{f="4*x+3" punti="1,7,pieno;2,11,pieno;3,15,vuoto;4,19,pieno;5,23,pieno" xmin=0 xmax=6 ymin=0 ymax=27 nomi="x (cm),F (N)" titolo="Vier Punkte sind Messwerte. Der offene Punkt bei 3 cm stellt den interpolierten Wert von 15 N dar."}

:::esempio{titolo="Der Verlauf der Residuen zeigt, welcher Parameter zu überprüfen ist"}
Für das Modell $V=3t+2$ mit Volumen in Litern und Zeit in Minuten werden die Werte $6$, $14$ und $22\,\mathrm L$ bei $t=1$, $3$ und $5\,\mathrm{min}$ aufgenommen.

- A $t=1$ ist die Prognose $3\cdot1+2=5\,\mathrm L$ und der Rest ist $6-5=1\,\mathrm L$.
- A $t=3$ ist die Prognose $3\cdot3+2=11\,\mathrm L$ und der Rest ist $14-11=3\,\mathrm L$.
- A $t=5$ ist die Prognose $3\cdot5+2=17\,\mathrm L$ und der Rest ist $22-17=5\,\mathrm L$.

Die Reste $1$, $3$ und $5\,\mathrm L$ wachsen mit der Zeit. Das Hinzufügen oder Subtrahieren eines festen Betrags zu jeder Vorhersage würde die drei Reste um den gleichen Betrag ändern und würde daher die Differenz von $2\,\mathrm L$ zwischen einem Rest und dem nächsten unverändert lassen. Die Messwerte steigen alle zwei Minuten um $14-6=8$ Liter, das heißt um $\dfrac82=4\,\mathrm{L/min}$, während das Modell eine Steigung von $3\,\mathrm{L/min}$ aufweist.

Wird noch ein affines Modell angenommen, wird der Abfang auf zwei Liter gehalten und die Steigung von drei auf vier erhöht. Das Modell $V=4t+2$ gibt $6$, $14$ und $22\,\mathrm L$ und reproduziert alle drei Messwerte.

Dies unterscheidet sich von den gleichen Resten, in denen der Abfang überprüft wird. Identische Reste können aus einem **-Tar**, d.h. einem festen Betrag, der in jedes Messwerts enthalten ist, wie das Gewicht des leeren Behälters auf einem Gleichgewicht, resultieren. Bei realen Messungen wird die Größe der Reste mit der Genauigkeit der Messwerte verglichen, bevor das Modell geändert wird.
:::

## Quadratische Abhängigkeiten

:::osservazione{#quadratica titolo="Skalierungsfaktoren"}
Die Fläche eines Quadrats der Seite $x$ ist $x^2$, das heißt $x\cdot x$. Mit den Seiten von $1$, $2$, $3$ und $4\,\mathrm{cm}$ ist die Fläche $1$, $4$, $9$ und $16\,\mathrm{cm^2}$. Wenn sich die Seite von $2$ bis $4\,\mathrm{cm}$ verdoppelt, geht die Fläche von $4$ bis $16\,\mathrm{cm^2}$ und wird daher mit vier multipliziert. Die Zahl, mit der eine Menge multipliziert wird, wird als **skalierener Faktor** bezeichnet.

- $y=cx^2$ mit $c>0$, Verdopplung eines Wertes $x>0$ multipliziert $y$ durch vier, weil $c(2x)^2=4cx^2$. Dieser Fall wird durch das Verhältnis $\dfrac{y}{x^2}$ identifiziert, das konstant ist und $c$ entspricht. Der Graph von $y=cx^2$ ist eine Kurve, die als **parabola** bezeichnet wird.
- Für $y=\dfrac{c}{x^2}$, ein Gesetz namens **inverse-square**, teilt die gleiche Verdoppelung $y$ durch vier, weil $\dfrac{c}{(2x)^2}=\dfrac14\cdot\dfrac{c}{x^2}$. Dieser Fall wird durch das Produkt $yx^2$ identifiziert, das konstant ist und $c$ entspricht.

Die Fläche eines Quadrats ist ein Beispiel für den ersten Fall, mit $c=1$. Wenn die Seite von $x$ auf $x+1$ ansteigt, ist die Fläche größer als
$$
(x+1)^2-x^2=(x+1)(x+1)-x^2=x^2+2x+1-x^2=2x+1.
$$
Die Zunahme hängt von $x$ ab. In einer affinen Beziehung hingegen ergeben gleich große horizontale Erhöhungen immer die gleiche vertikale Zunahme.
:::

::grafico{f="x^2" xmin=0 xmax=4 ymin=0 ymax=16 nomi="l (cm),A (cm²)" punti="1,1,pieno;2,4,pieno;3,9,pieno" titolo="Gleiche Zunahmen der Seitenlänge bewirken unterschiedliche Flächenzuwächse"}

:::esempio{titolo="Ein Gesetz durch Transformation der Abszisse erkennen"}
Für das Gesetz $y=2x^2$ wird eine neue Menge $u=x^2$ definiert und $y$ gegen $u$ geplottiert.

Das Gesetz wird $y=2u$, was eine direkte Verhältnismäßigkeit ist. Der neue Graph ist eine Gerade durch den Ursprung und seine Steigung ist der Koeffizient $2$ des Gesetzes.

Die Einheiten der horizontalen Achse ändern sich. Wenn $x$ in Zentimetern ist, ist $u$ in Quadratzentimetern. Das transformierte Diagramm dient zur Überprüfung des Modells, sofern die Menge $u=x^2$ und seine Einheit auf den neuen Achsen geschrieben sind. Für ein Gesetz $y=\dfrac{c}{x^2}$ ist die Menge auf der horizontalen Achse $u=\dfrac{1}{x^2}$ zu verwenden, weil dann $y=cu$.
:::

:::esempio{titolo="Dieselbe Seitenlänge wirkt sich unterschiedlich auf Fläche und Umfang aus"}
Eine quadratische Fliese hat Seite $\ell$. Der Umfang ist $4\ell$ und die Fläche ist $\ell^2$.

- Mit $\ell=4\,\mathrm{cm}$ ist der Umfang $4\cdot4=16\,\mathrm{cm}$ und die Fläche $4^2=16\,\mathrm{cm^2}$.
- Wenn die Seite verdreifacht ist, $\ell=12\,\mathrm{cm}$. Der Umfang wird $4\cdot12=48\,\mathrm{cm}$ und das Gebiet $12^2=144\,\mathrm{cm^2}$.

Der Umfang wurde mit $3$ multipliziert und das Gebiet mit $\dfrac{144}{16}=9$, d.h. mit $3^2$. Der Koeffizient vier in der Perimeterregel zählt die Seiten. Der Exponent zwei (die kleine erhöhte Zahl) in der Flächenregel zeigt an, dass zwei Längen multipliziert werden, jede von ihnen verdreifacht.

Das Verhältnis von Fläche zu Umfang hat Einheit $\dfrac{\mathrm{cm^2}}{\mathrm{cm}}=\mathrm{cm}$, also ist es eine Länge. Es ist $\dfrac{16}{16}=1\,\mathrm{cm}$ für das kleine Quadrat und $\dfrac{144}{48}=3\,\mathrm{cm}$ für das große.

Jetzt wird eine Doppelfliesenplatte gesucht, die sich von der kleinen, also $32\,\mathrm{cm^2}$. Seine Seite muss $\ell^2=32\,\mathrm{cm^2}$ erfüllen. Die Quadratwurzel von $32$, geschrieben $\sqrt{32}$, ist die positive Zahl, deren Quadrat $32$ ist. Da $32=16\cdot2$ erreicht wird
$$
\ell=\sqrt{32}=\sqrt{16}\cdot\sqrt2=4\sqrt2\,\mathrm{cm}\simeq5{,}66\,\mathrm{cm}.
$$
Auf dem Flächendiagramm ist dies die horizontale Koordinaten des Punktes, an dem die Kurve bei $32\,\mathrm{cm^2}$ auf die horizontale Linie trifft. Eine acht Zentimeter lange Seite würde dagegen eine Fläche von $64\,\mathrm{cm^2}$ ergeben, die viermal so groß ist wie die Fläche von $16\,\mathrm{cm^2}$. Das Verhältnis der Flächen ist das Quadrat des Verhältnisses der Seiten. Um vom Verhältnis der Flächen zum Verhältnis der Seiten zu gehen, wird die positive Quadratwurzel genommen.
:::

::grafico{f="x^2;32" punti="4,16,pieno;5.65685425,32,pieno" segmenti="5.65685425,0,5.65685425,32" xmin=0 xmax=8 ymin=0 ymax=65 nomi="l (cm),A (cm²)" titolo="Um die Fläche von 16 cm² auf 32 cm² zu vergrößern, muss die Seitenlänge etwa 5,66 cm betragen."}

:::esempio{titolo="Steigungen auf gleich breiten Abschnitten"}
Im quadratischen Modell $A=\ell^2$ werden zwei Seitenerhöhungen jeweils um einen Zentimeter verglichen.

- Die Änderung der Seite von $1$ auf $2\,\mathrm{cm}$ erhöht die Fläche um $4-1=3\,\mathrm{cm^2}$.
- Die Änderung der Seite von $3$ auf $4\,\mathrm{cm}$ erhöht die Fläche um $16-9=7\,\mathrm{cm^2}$.

Die Verlängerung der Seite eines Quadrats um $1\,\mathrm{cm}$ fügt zwei Streifen so lang wie die Seite und $1\,\mathrm{cm}$ breit, plus ein kleines Quadrat von Seite $1\,\mathrm{cm}$ in der Ecke. Die zweite Zunahme ist größer, weil die beiden Streifen länger sind. Die durchschnittlichen Steigungen haben Einheiten von $\mathrm{cm^2/cm}$ und numerische Werte von drei und sieben.

Eine affine Beziehung würde gleiche Steigungen für die beiden Veränderungen geben. Im Diagramm der Fläche in der Funktion von $u=\ell^2$, die horizontalen Koordinaten der Seiten $1$, $2$, $3$ und $4\,\mathrm{cm}$ werden $1$, $4$, $9$ und $16\,\mathrm{cm^2}$. Nun sind die horizontalen Veränderungen $4-1=3$ und $16-9=7$ sowie, so dass die Steigungen $\dfrac33=1$ und $\dfrac77=1$. Das Gesetz ist linear geworden, weil $\ell^2$ $\ell$ auf der horizontalen Achse ersetzt hat.
:::
