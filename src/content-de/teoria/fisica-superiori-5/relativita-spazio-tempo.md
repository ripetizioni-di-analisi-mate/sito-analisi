---
titolo: "Spezielle Relativitätstheorie: Raum und Zeit"
sommario: "Einsteins Postulate und ihre Folgen für Gleichzeitigkeit, Zeitdilatation, Längenkontraktion, Lorentz-Transformationen, relativistische Geschwindigkeitsaddition und invariantes Raumzeitintervall. Hinzu kommen Minkowski-Diagramme und das Zwillingsparadoxon."
---

## Galileisches Relativitätsprinzip

:::definizione{#sistema-inerziale titolo="Ereignis und Inertialsystemsystem"}
Ein **Ereignis** ist ein Vorgang an einem bestimmten Ort zu einem bestimmten Zeitpunkt, zum Beispiel das Knallen eines Knallkörpers oder das Auftreffen eines Lichtstrahls auf einen Spiegel. Um es zu beschreiben, braucht man die drei Raumkoordinaten $x$, $y$ und $z$ sowie die Zeit $t$. Ein Beobachter misst sie mit Maßstäben und Uhren, die relativ zu ihm ruhen. Die Gesamtheit dieser Maßstäbe und Uhren heißt **Bezugssystem**. Ein Bezugssystem heißt **Inertialsystem**, wenn in ihm das Trägheitsprinzip gilt. Ein Körper, auf den keine resultierende Kraft wirkt, bleibt dann in Ruhe oder bewegt sich geradlinig mit konstanter Geschwindigkeit.

Ein System, das sich von geraden, gleichmäßigen Bewegungsbewegungen zu einem Trägheitssystem bewegt, ist ebenfalls Trägheit. Zum Beispiel ist ein Bahnhofssteg und ein Zug, der mit konstanter Geschwindigkeit auf einem geraden Gleis fährt, mit einer guten Genauigkeit unauffällig; ein Zug, der *nicht* bremst, ist Trägheit, denn in ihm gleitet ein Objekt, das auf dem glatten Boden ruht, ohne dass ihn eine Kraft treibt.
:::

:::definizione{#trasformazioni-galileo titolo="Galilei-Transformationen"}
Betrachten Sie zwei Inertialsystem $S$ und $S'$ mit parallelen Achsen. Bezugssystem $S'$ bewegt sich relativ zu $S$ bei konstanter Geschwindigkeit $v$ in der positiven Richtung der $x$-Achse, und die Ursprünge $O$ und $O'$ fallen bei $t = t' = 0$ zusammen. Die beiden Bezugssysteme haben diese Ausrichtung im gesamten Kapitel. Verläuft die Zeit in beiden Bildern mit der gleichen Geschwindigkeit, so hat ein Ereignis in $S$ mit Koordinaten $(x, y, z, t)$ die folgenden Koordinaten in $S'$:
$$
\begin{cases}
x' = x - v t \\
y' = y \\
z' = z \\
t' = t
\end{cases}
$$
Diese Beziehungen werden als die **Galilean Transformationen** bezeichnet. Die erste besagt, dass mit der Zeit $t$, der Ursprung $O'$ hat sich durch $vt$ bewegt, so dass die Verschiebung des Ereignisses von $O'$ ist $x - vt$. Die letzte drückt die Annahme von **absolute Zeit** aus, wonach alle Beobachter die gleiche Zeit messen. Wenn beispielsweise ein Zug $S'$ $v = 20\,\mathrm{m/s}$ und ein Kehrer $t = 3{,}0\,\mathrm{s}$ in Punkt $x = 100\,\mathrm{m}$ des Bahnsteigs fährt, dann fährt der Zug $x' = 100\,\mathrm{m} - 20 \cdot 3{,}0\,\mathrm{m} = 40\,\mathrm{m}$.

::grafico{assi=0 uguale=1 unicolore=1 vettori="0,0,8.6,0;0,0,0,3.4;3,0.35,8.6,0.35;3,0.35,3,3.4;4.2,3.0,5.6,3.0" punti="6.5,2.2,pieno,P" segmenti="6.5,2.2,6.5,0;0,-0.45,3,-0.45;3,-0.85,6.5,-0.85" etichette="8.7,-0.25,x;-0.35,3.4,y;8.7,0.55,x′;3.15,3.4,y′;-0.35,-0.3,O;2.55,0.65,O′;1.25,-0.75,vt;4.5,-1.15,x′;4.75,3.3,v" xmin=-0.8 xmax=9.3 ymin=-1.5 ymax=3.8 titolo="Das System $S'$ bewegt sich relativ zu $S$ mit der Geschwindigkeit $v$ entlang der $x$-Achse. Zum Zeitpunkt $t$ hat der Ursprung $O'$ den Abstand $vt$ von $O$. Das Ereignis $P$ hat somit die Abszisse $x' = x - vt$"}

:::

:::osservazione{#composizione-galileiana titolo="Galileische Geschwindigkeitszusammensetzung"}
Ein Körper bewegt sich entlang der Achse $x$ und in einem Zeitintervall $\Delta t$ durch $S$ die Verschiebung $\Delta x$. Bei den Umwandlungen von Galileo $\Delta x' = \Delta x - v\,\Delta t$ und $\Delta t' = \Delta t$ sind die Geschwindigkeiten $u = \dfrac{\Delta x}{\Delta t}$ in $S$ und $u' = \dfrac{\Delta x'}{\Delta t'}$ in $S'$ also durch
$$
u = u' + v .
$$
Ein Passagier, der zu $u' = 1{,}5\,\mathrm{m/s}$ in Richtung des Kopfes von einem Zug zu $v = 20\,\mathrm{m/s}$ fährt, hat in Bezug auf den Kai die Geschwindigkeit $u = 21{,}5\,\mathrm{m/s}$. Auf Licht angewandt, würde dasselbe Gesetz verschiedene Lichtgeschwindigkeiten in den beiden Bezugssystemen voraussagen: ein Strahl, der aus dem Zug nach vorne emittiert wird, hätte Geschwindigkeit $c + v$ im Verhältnis zur Bahnsteig.
:::

:::teorema{#principio-relativita-galileiana titolo="Galileische Relativitätsprinzip"}
Die Gesetze der Mechanik haben die gleiche Form in allen Trägheits-Bezugssystem der Referenz. Galileo hat dieses Prinzip auf der Grundlage von Experimenten formuliert. Daraus folgt, dass kein mechanisches Experiment innerhalb eines Inertialsystems erkennen kann, ob das Bezugssystem in Ruhe ist oder sich in einer geraden Linie mit konstanter Geschwindigkeit bewegt. Zum Beispiel berührt ein Ball, der von $1{,}0\,\mathrm{m}$ Höhen in einem Zug fallen gelassen wird, der mit konstanter Geschwindigkeit fährt, den Boden nach $\sqrt{\dfrac{2 \cdot 1{,}0}{9{,}8}}\,\mathrm{s} \approx 0{,}45\,\mathrm{s}$, genau wie in einem Zug, der unter dem Startpunkt steht.
:::

## Lichtgeschwindigkeit und Einsteins Postulate

:::osservazione{#michelson-morley titolo="Michelson und Morleys Experiment"}
Im neunzehnten Jahrhundert nahm man an, dass sich Licht in einem Medium, dem sogenannten Äther, ausbreitet und dass $c$ Das ist nicht so schnell wie der Äther. Die Erde bewegt sich um die Sonne bei etwa $3 \cdot 10^{4}\,\mathrm{m/s}$, so dass die Galileische Geschwindigkeitszugabe voraussagte, dass Licht mit unterschiedlichen Geschwindigkeiten in unterschiedlichen Richtungen im Vergleich zur Erde reisen würde.

Im Jahre 1887 verglich Michelson und Morley die Zeit, die das Licht für zwei senkrechte Arme mit gleicher Länge benutzte, mit einem Interferometer. Ein Unterschied zwischen den beiden Zeiten würde die Interferenzen verschieben, wenn das Gerät gedreht wurde. Die erwartete Verschiebung wurde nicht innerhalb der Genauigkeit des Instruments beobachtet, und das Ergebnis wurde durch immer genauerere Folgeversuche bestätigt. Daraus wird geschlossen, dass die Lichtgeschwindigkeit in allen Richtungen für einen Beobachter auf der Erde gleich ist, gegen die Vorhersage der galileischen Zusammensetzung.
:::

:::teorema{#postulati-einstein titolo="Einstein-Postulate"}
In 1905 Einstein basierte **besondere Relativität** auf zwei Postulaten.

- **Relativitätsgrundsatz**: Alle Gesetze der Physik, der Mechanik und des Elektromagnetismus haben in allen Inertialsystemsystemen die gleiche Form.
- **Unterschiede der Lichtgeschwindigkeit**: Das Licht breitet sich in allen Trägheitssystemen unabhängig von der Bewegung der Quelle mit der gleichen Geschwindigkeit $c = 3{,}00 \cdot 10^{8}\,\mathrm{m/s}$ im Vakuum aus.

Es handelt sich um Postulate, die sich nicht beweisen lassen; ihre Folgen werden durch alle Versuche bestätigt. Das zweite Postulat ist mit der galileischen Zusammensetzung $u = u' + v$ unvereinbar, so dass die Umwandlungen von Galileo ersetzt werden müssen, und damit die absolute Zeit. Zum Beispiel, das Licht von den Scheinwerfern eines Zugs, der zu $20\,\mathrm{m/s}$ Geschwindigkeit $c$ ist in Bezug auf den Zug und in Bezug auf den Kai, und nicht $c + 20\,\mathrm{m/s}$.
:::

## Relativität der Gleichzeitigkeit

:::definizione{#eventi-simultanei titolo="Gleichzeitige Veranstaltungen und synchronisierte Uhren"}
Zwei Ereignisse, die an verschiedenen Stellen eines Trägheitssystems auftreten, sind **simultan** in diesem System, wenn die Uhren an beiden Stellen stehen und den gleichen Moment markieren. Die Uhren müssen **synchronisiert**, und um sie zu synchronisieren, verwenden Sie Licht, das für das zweite Postulat Geschwindigkeit hat $c$ in jede Richtung. Eine Lampe, die zwischen zwei Uhren liegt, gibt einen Blitz ab, und jede Uhr wird gestartet, wenn der Blitz ihn erreicht. Der Blitz erreicht die beiden Uhren gleichzeitig, weil er mit derselben Geschwindigkeit in derselben Entfernung verläuft. Zum Beispiel erhalten zwei $600\,\mathrm{m}$ entfernte Uhren den Blitz, der nach $\dfrac{300}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 1{,}00\,\mu\mathrm{s}$ vom Mittelpunkt aus ausgestrahlt wird.
:::

:::esempio{#treno-di-einstein titolo="Einsteins Waggon"}
Ein Waggon bewegt sich mit Geschwindigkeit $v = 0{,}60\,c$ relativ zum Bahnsteig, und eine Lampe in der Mitte des Waggons strahlt einen Blitz in Richtung der beiden Enden, dem hinteren Ende $A$ und dem vorderen Ende $B$. Im System $S'$ Die Lampe ist gleich weit von $A$ und $B$ und Licht hat Geschwindigkeit $c$ in beiden Richtungen, so dass der Blitz kommt in $A$ und $B$ Im selben Moment, also die beiden Ankunft sind **gleichzeitig** in $S'$.

Im System $S$ des Bahnsteigs hat das Licht immer noch Geschwindigkeit $c$ in beiden Richtungen, aber das hintere Ende $A$ bewegt sich auf das Licht zu, während das vordere Ende $B$ sich davon entfernt. Wenn der Wagen in $S$ $48\,\mathrm{m}$ lang ist, ist jedes Ende zunächst $24\,\mathrm{m}$ von der Lampe entfernt. Licht und hinteres Ende nähern sich mit relativer Geschwindigkeit $c + v$, gemessen von $S$, während das Licht den Kopf mit relativer Geschwindigkeit $c - v$ erreicht, also in $S$
$$
t_A = \frac{24\,\mathrm{m}}{c + v} = \frac{24}{1{,}60 \cdot 3{,}00 \cdot 10^{8}}\,\mathrm{s} = 5{,}0 \cdot 10^{-8}\,\mathrm{s} ,
\qquad
t_B = \frac{24\,\mathrm{m}}{c - v} = \frac{24}{0{,}40 \cdot 3{,}00 \cdot 10^{8}}\,\mathrm{s} = 2{,}0 \cdot 10^{-7}\,\mathrm{s} .
$$
Für den Kai kommt der Blitz zuerst in der Warteschlange und $1{,}5 \cdot 10^{-7}\,\mathrm{s}$ nach dem Kopf, so dass die zwei Ankünfte *nicht* in $S$ gleichzeitig sind.

::grafico{assi=0 uguale=1 poligoni="0,0 8,0 8,1.6 0,1.6" punti="4,0.8,pieno" vettori="3.6,0.8,0.4,0.8;4.4,0.8,7.6,0.8;5,2.3,7,2.3" linee="-1,-0.25 9.5,-0.25" etichette="-0.45,0.65,A;8.2,0.65,B;1.9,1.05,c;5.9,1.05,c;5.85,2.55,v" xmin=-1.2 xmax=9.7 ymin=-0.6 ymax=2.9 titolo="Im Bezugssystem des Wagens erreicht ein Lichtblitz aus der Mitte das hintere Ende $A$ und das vordere Ende $B$ gleichzeitig. Vom Bahnsteig aus bewegt sich der Wagen mit der Geschwindigkeit $v$. Das Licht erreicht zuerst $A$, weil sich dieses Ende dem Licht entgegenbewegt"}

:::

:::osservazione{#relativita-simultaneita titolo="Relativität der Gleichzeitigkeit"}
Zwei Ereignisse an verschiedenen Positionen, die gleichzeitig in einem Trägheits-Bezugssystem sind *nicht* gleichzeitig in einem anderen Trägheits-Bezugssystem, der sich relativ zum ersten entlang der Geraden bewegt, die ihre Positionen verbindet. Die Gleichzeitigkeit hängt also vom Bezugssystem ab. Die Zeitdifferenz kann mit den Lorentz-Transformationen berechnet werden und wird nur dann spürbar, wenn $v$ nahe $c$ liegt. So würden beispielsweise bei Einsteins Zugwagen mit $v = 20\,\mathrm{m/s}$ die Ankünfte in $S$ durch etwa $10^{-14}\,\mathrm{s}$ getrennt.
:::

## Zeitdilatation

:::definizione{#fattore-di-lorentz titolo="Lorentz-Faktor"}
Für einen Bezugssystem, der sich mit Geschwindigkeit $v$ weniger als $c$ bewegt, definieren Sie:
$$
\beta = \frac{v}{c} ,
\qquad
\gamma = \frac{1}{\sqrt{1 - \dfrac{v^2}{c^2}}} = \frac{1}{\sqrt{1 - \beta^2}} .
$$
Die Nummer $\gamma$ heißt **Lorentz Faktor**. Sie ist dimensionslos, entspricht $1$ für $v = 0$, ist immer größer als $1$ für $0 < v < c$ und steigt ohne gebunden zu werden, da $v$ sich $c$ nähert. Einige Werte sind
$$
\beta = 0{,}60 \;\Rightarrow\; \gamma = 1{,}25 ,
\qquad
\beta = 0{,}80 \;\Rightarrow\; \gamma \approx 1{,}67 ,
\qquad
\beta = 0{,}99 \;\Rightarrow\; \gamma \approx 7{,}09 .
$$
Zum Beispiel mit $\beta = 0{,}80$ ist es $1 - \beta^2 = 1 - 0{,}64 = 0{,}36$, dann $\gamma = \dfrac{1}{\sqrt{0{,}36}} = \dfrac{1}{0{,}60} \approx 1{,}67$.

::grafico{f="1/sqrt(1-x^2)" punti="0.6,1.25,pieno;0.8,1.667,pieno" asintoti="x=1" xmin=0 xmax=1.2 ymin=0 ymax=8 nomi="β,γ" legenda=0 titolo="Lorentz-Faktor $\gamma = \dfrac{1}{\sqrt{1 - \beta^2}}$ als Funktion von $\beta = \dfrac{v}{c}$. Er bleibt nahe $1$ bis $\beta \approx 0{,}3$ und strebt gegen $+\infty$ für $\beta \to 1$"}

:::

:::definizione{#tempo-proprio titolo="Eigenzeit"}
Es werden zwei Ereignisse in einem Trägheitssystem betrachtet, die in einem *an derselben Stelle* Zwei Schläge einer Uhr, die in diesem System stehen. Der Zeitabstand zwischen den beiden in diesem System gemessenen Ereignissen wird **genau** und wird mit $\Delta t_0$ angegeben. Die Zeit wird mit einer einzigen Uhr gemessen; in jedem anderen Trägheitssystem erfolgen die beiden Ereignisse an verschiedenen Stellen, und der Bereich wird mit zwei synchronisierten Uhren gemessen. Zum Beispiel ist die Dauer einer Stunde, die von der Uhr eines Astronauten, der in seinem Raumschiff steht, gekennzeichnet ist, eine Zeit für das Raumschiff.
:::

::::teorema{#dilatazione-tempi titolo="Zeitdilatation"}
Angenommen, zwei Ereignisse treten am gleichen Punkt in einem Trägheitsbild $S'$ auf und werden durch eine richtige Zeit $\Delta t_0$ getrennt. In einem Trägheits-Bezugssystem $S$, relativ zu dem $S'$ sich mit der Geschwindigkeit $v$ bewegt, ist das Zeitintervall zwischen den Ereignissen
$$
\Delta t = \gamma\, \Delta t_0 .
$$
Da $\gamma > 1$, der Bereich in $S$ gemessen ist länger als die eigene Zeit, so für den Beobachter von $S$ die Uhr in Bewegung geht langsamer. Wenn zum Beispiel ein Raumschiff $v = 0{,}80\,c$ zur Erde fährt, dauert eine Stunde, die von der Borduhr für die Sterne $\Delta t = 1{,}67 \cdot 60\,\mathrm{min} \approx 100\,\mathrm{min}$ markiert wird.

::grafico{assi=0 uguale=1 linee="-0.6,0 0.6,0;-0.6,3 0.6,3;2.4,0 3.6,0;4.4,3 5.6,3;6.4,0 7.6,0" vettori="0,0.05,0,2.95;3,0.05,4.97,2.95;5.03,2.95,7,0.05;3.4,-0.75,6.6,-0.75" segmenti="5,0,5,3" etichette="0.2,1.4,d;5.15,1.4,d;3.4,1.75,ℓ;6.2,1.75,ℓ;4.75,-1.2,vΔt" xmin=-1 xmax=8 ymin=-1.5 ymax=3.5 legenda=0 titolo="In $S'$ ruhende Lichtuhr (links) und dieselbe Lichtuhr aus Sicht von $S$, relativ dazu mit der Geschwindigkeit $v$ bewegt (rechts). In $S$ durchläuft das Licht beide schrägen Seiten der Länge $\ell = \dfrac{c\,\Delta t}{2}$"}

:::dimostrazione
Die Idee ist, den gleichen Bereich mit einer **Lichtuhr** zu messen, bestehend aus zwei parallelen Spiegeln im Abstand von $d$, die in $S'$ stehen und senkrecht zur Geschwindigkeit $v$ angeordnet sind, zwischen denen ein Lichtimpuls geht und zurückkehrt. Die beiden Ereignisse sind der Beginn des Impulses vom unteren Spiegel und seine Rückkehr zum gleichen Spiegel.

In $S'$ fährt der Puls eine Strecke $2d$ bei Geschwindigkeit $c$, also
$$
\Delta t_0 = \frac{2d}{c} .
$$
In $S$ bewegt sich die Uhr mit Geschwindigkeit $v$. Während der Impuls wieder kommt, steigt der untere Spiegel um $v\,\Delta t$, dann geht der Impuls auf die beiden schrägen Seiten der Abbildung, jeweils von der Länge $\ell$. Für das zweite Postulat hat auch in $S$ die Lichtgeschwindigkeit $c$, also $2\ell = c\,\Delta t$, also $\ell = \dfrac{c\,\Delta t}{2}$. Der Abstand $d$ zwischen den Spiegeln ist senkrecht zum Bewegung und ist der gleiche in den beiden Systemen. Jede Seite ist die Hypotenuse eines Rechteckdreiecks mit Katheten $d$ und $\dfrac{v\,\Delta t}{2}$; für das **Theorem von Pythagoras**
$$
\left( \frac{c\,\Delta t}{2} \right)^2 = d^2 + \left( \frac{v\,\Delta t}{2} \right)^2 .
$$
Beide Seiten um $4$ multiplizieren und $4d^2 = c^2 \Delta t_0^2$ ersetzen, was von $2d = c\,\Delta t_0$ folgt, um
$$
c^2 \Delta t^2 = c^2 \Delta t_0^2 + v^2 \Delta t^2 .
$$
Verschieben Sie den Begriff mit $\Delta t^2$ nach links und teilen Sie durch $c^2$ zu erhalten
$$
\Delta t^2 \left( 1 - \frac{v^2}{c^2} \right) = \Delta t_0^2 .
$$
Teilen Sie durch $1 - \dfrac{v^2}{c^2}$, was positiv ist, weil $v < c$ und nehmen Sie die Quadratwurzel. Da $\Delta t$ und $\Delta t_0$ positiv sind,
$$
\Delta t = \frac{\Delta t_0}{\sqrt{1 - \dfrac{v^2}{c^2}}} = \gamma\, \Delta t_0 .
$$
Für das Relativitätsprinzip muss jede $S'$ Uhr gleich lang halten, sonst würde der Vergleich zwischen zwei verschiedenen Uhren die Messung der Bewegung von $S'$ ermöglichen.
:::
::::

:::attenzione
Die Zeitdilatation ist reziprok. Eine Uhr in Ruhe in $S$ läuft auch langsamer für einen Beobachter in $S'$, denn in diesem Beobachterrahmen ist es die Uhr in $S$, die sich mit Geschwindigkeit $v$ bewegt. In jedem Fall wird die richtige Zeit in dem Bezugssystem gemessen, in dem die beiden Ereignisse an demselben Punkt auftreten. Für die von der Raumfahrzeuguhr aufgezeichnete Stunde beträgt die richtige Zeit $60\,\mathrm{min}$, gemessen an Bord, und $100\,\mathrm{min}$ ist das auf der Erde gemessene Intervall.
:::

## Längenkontraktion

:::definizione{#lunghezza-propria titolo="Eigenlänge"}
Die **-Prozentlänge** $L_0$ eines Objekts ist seine Länge, gemessen in dem Inertialsystem, in dem es sich in Ruhe befindet. In einem Bezugssystem, in dem sich das Objekt bewegt, wird seine Länge gemessen, indem die Positionen seiner beiden Enden *im gleichen Augenblick* in diesem Bezugssystem aufgezeichnet werden. Wegen der Relativitätstheorie der Gleichzeitigkeit ergibt sich aus dieser Messung ein anderes Ergebnis als $L_0$. Ein $L_0 = 100\,\mathrm{m}$-langes Raumschiff, gemessen von der Besatzung, ist beispielsweise nur $60\,\mathrm{m}$ für Erdbeobachtungen, wenn es sich mit $v = 0{,}80\,c$, wie das Theorienmaterial über die Längenverengung sagt, im Vergleich zu ihnen bewegt.
:::

::::teorema{#contrazione-lunghezze titolo="Längenkontraktion"}
Ein Objekt der richtigen Länge $L_0$ bewegt sich mit der Geschwindigkeit $v$ im Verhältnis zu einem Inertialsystem $S$ in Richtung seiner Länge. Seine Länge gemessen in $S$ ist
$$
L = \frac{L_0}{\gamma} = L_0 \sqrt{1 - \frac{v^2}{c^2}} .
$$
Da $\gamma > 1$ gilt, ist die in $S$ gemessene Länge kleiner als die Eigenlänge. Die Abmessungen senkrecht zur Bewegungsrichtung ändern sich *nicht*. Mit $L_0 = 100\,\mathrm{m}$ und $v = 0{,}80\,c$ ergibt sich $\sqrt{1 - 0{,}64} = 0{,}60$, also $L = 60\,\mathrm{m}$.

:::dimostrazione
Messen Sie in beiden Bezugssystemen, wie lange das Objekt dauert, um einen festen Punkt $P$ in $S$ zu passieren. Die Ereignisse sind die Vorderseite des Objekts vorbei $P$ und die hintere vorbei $P$.

In $S$ treten die beiden Ereignisse an der gleichen Stelle $P$ auf, so dass das Intervall zwischen ihnen eine richtige Zeit $\Delta t_0$ ist. Während dieses Intervalls, das Objekt, dessen Länge $L$ in $S$, vorrückt durch seine eigene Länge, so
$$
L = v\, \Delta t_0 .
$$
Im Objektsystem $S'$ bewegt sich der Punkt $P$ mit Geschwindigkeit $v$ in entgegengesetzter Richtung und geht vom vorderen zum hinteren Ende über die gesamte Länge $L_0$ hinaus; beide Ereignisse werden an verschiedenen Punkten von $S'$ durchgeführt und werden durch das Bereich $\Delta t$ getrennt
$$
L_0 = v\, \Delta t .
$$
Mit **Zeitdilatation**, $\Delta t = \gamma\, \Delta t_0$. Die Trennung einer Gleichung durch die andere gibt
$$
\frac{L}{L_0} = \frac{v\, \Delta t_0}{v\, \gamma\, \Delta t_0} = \frac{1}{\gamma} ,
$$
$L = \dfrac{L_0}{\gamma}$.
:::
::::

:::esempio{#muoni titolo="Die Myonen der kosmischen Strahlen"}
**Mouonen** sind instabile Partikel, die in den hohen Schichten der Atmosphäre durch Kosmische Strahlenstöße mit Luftmolekülen erzeugt werden. Ein stiller Tod verfällt mit **Durchschnittsleben** $\tau = 2{,}2\,\mu\mathrm{s}$, d. h., nach $t$ überlebt ein Versuchsgesetz den Bruch $e^{-\frac{t}{\tau}}$. Als Muonen in Höhe von $h = 6{,}0\,\mathrm{km}$ Höhen, die mit $v = 0{,}995\,c$ senkrecht absinken, so dass $\gamma \approx 10{,}0$.

- Im System der Erde dauert die Reise $\Delta t = \dfrac{h}{v} = \dfrac{6000}{0{,}995 \cdot 3{,}00 \cdot 10^{8}}\,\mathrm{s} \approx 20\,\mu\mathrm{s}$, etwa $9$ durchschnittliche Leben. Ohne die Ausdehnung der Zeit würde der Bruch auf den Boden kommen $e^{-9{,}1} \approx 1 \cdot 10^{-4}$ Einen von zehntausenden.
- Für die **Zeiterweiterung** dauert die Reise für die Muonen die Zeit $\Delta t_0 = \dfrac{\Delta t}{\gamma} \approx 2{,}0\,\mu\mathrm{s}$, weniger als eine durchschnittliche Lebensdauer, so dass der Bruch $e^{-\frac{2{,}0}{2{,}2}} \approx 0{,}40$ auf den Boden kommt.
- Im Muonsystem kommt die Erde mit Geschwindigkeit $v$ an sie heran, und die zu durchquerende Atmosphäre wird auf $\dfrac{h}{\gamma} \approx 600\,\mathrm{m}$, die in $\dfrac{600\,\mathrm{m}}{v} \approx 2{,}0\,\mu\mathrm{s}$ verläuft, gedrückt. Die **Vergleichung der Längen** ergibt somit dasselbe Ergebnis.

Auf dem Meeresspiegel wird tatsächlich ein viel größerer Muonstrom gemessen als ohne Relativität, und der Vergleich der Höhen- und Bodenzahlen ist eine experimentelle Prüfung der Zeiterweiterung.
:::

## Lorentz-Transformationen

:::teorema{#trasformazioni-lorentz titolo="Lorentz-Transformationen"}
Mit den Bezugssystem $S$ und $S'$, die wie für die Galileischen Transformationen angeordnet sind, hat ein Ereignis in $S$ mit Koordinaten $(x, y, z, t)$ die folgenden Koordinaten in $S'$:
$$
\begin{cases}
x' = \gamma \left( x - v t \right) \\[4pt]
y' = y \\[4pt]
z' = z \\[4pt]
t' = \gamma \left( t - \dfrac{v\, x}{c^2} \right)
\end{cases}
$$
Diese Berichte heißen **Transformationen von Lorentz**. Sie sind die einzigen linearen Transformationen, die mit Einsteins zwei Postulaten kompatibel sind, und sie werden hier ohne Demonstration gewonnen. Die umgekehrten Transformationen werden durch den Austausch der Koordinaten mit den Spitzen und ohne Höhen und durch die Änderung des Zeichens von $v$ erreicht, da $S$ sich im Vergleich zu $S'$ bei den Geschwindigkeiten $-v$ bewegt, z. B. $x = \gamma \left( x' + v t' \right)$.

Die Transformationen dienen dazu, die Koordinaten jedes Ereignisses von einem System in ein anderes zu überführen, und sie folgen der Verlängerung der Zeit, der Verkürzung der Längen und der Relativität der Simultanität. Mit $v = 0{,}60\,c$ und $\gamma = 1{,}25$ hat die Veranstaltung mit $x = 3000\,\mathrm{m}$ und $t = 10\,\mu\mathrm{s}$ in $S'$ die Koordinaten
$$
x' = 1{,}25 \left( 3000 - 1{,}80 \cdot 10^{8} \cdot 1{,}0 \cdot 10^{-5} \right) \mathrm{m} = 1{,}25 \cdot 1200\,\mathrm{m} = 1500\,\mathrm{m} ,
$$
$$
t' = 1{,}25 \left( 1{,}0 \cdot 10^{-5} - \frac{0{,}60 \cdot 3000}{3{,}00 \cdot 10^{8}} \right) \mathrm{s} = 1{,}25 \cdot 4{,}0 \cdot 10^{-6}\,\mathrm{s} = 5{,}0\,\mu\mathrm{s} .
$$
:::

:::osservazione{#lorentz-intervalli titolo="Transformationen für unterschiedliche Koordinaten"}
Da die Lorentz-Transformationen linear sind, gelten sie auch für die Koordinierung von Unterschieden zwischen zwei Ereignissen, was $\Delta x' = \gamma \left( \Delta x - v\, \Delta t \right)$ und $\Delta t' = \gamma \left( \Delta t - \dfrac{v\, \Delta x}{c^2} \right)$ ergibt. Diese Formeln reproduzieren die Relativität von Gleichzeitigkeit und Zeitdilatation.

- Wenn zwei Ereignisse **in $S$** sind, d.h. $\Delta t = 0$, und $\Delta x \neq 0$, in $S'$ sind sie durch $\Delta t' = -\gamma\, \dfrac{v\, \Delta x}{c^2} \neq 0$ getrennt, dann sind sie nicht gleichzeitig. Mit $v > 0$ und $\Delta x > 0$ es gilt $\Delta t' < 0$, dann in $S'$ vor dem Ereignis, das sich weiter entlang der Achse befindet $x$.
- Mit der umgekehrten Transformation $\Delta t = \gamma \left( \Delta t' + \dfrac{v\, \Delta x'}{c^2} \right)$, zwei Ereignisse, die in $S'$ an der gleichen Stelle stattfinden, $\Delta x' = 0$, werden in $S$ durch $\Delta t = \gamma\, \Delta t'$ getrennt, das ist die Verlängerung der Zeiten.

Für Einstein Waggon ist die eigene Länge $L_0 = \gamma \cdot 48\,\mathrm{m} = 60\,\mathrm{m}$, und die zwei Blitzeingänge, gleichzeitig in $S'$, werden in $S$ durch $\Delta t = \gamma\, \dfrac{v\, L_0}{c^2} = 1{,}25 \cdot \dfrac{0{,}60 \cdot 60}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 1{,}5 \cdot 10^{-7}\,\mathrm{s}$ getrennt, der gleiche Wert, der mit den relativen Geschwindigkeiten gefunden wird.
:::

:::osservazione{#limite-classico titolo="Klassischer Grenzfall"}
Wenn $v \ll c$, d. h. $v$, wesentlich weniger als $c$ beträgt, ist der Faktor $\gamma$ praktisch gleich $1$ und der Begriff $\dfrac{v\, x}{c^2}$ ist unerheblich, so dass Lorentzs Umwandlungen zu den Umwandlungen von Galileo $x' = x - vt$ und $t' = t$ führen. Die klassische Mechanik ist daher ein Grenzfall der begrenzten Relativität, der für kleine Geschwindigkeiten im Vergleich zu der des Lichts gilt. Für eine Ebene mit $v = 300\,\mathrm{m/s}$ ist es $\gamma - 1 \approx 5 \cdot 10^{-13}$, und für ein Ereignis mit $x = 3000\,\mathrm{m}$ ist der Begriff $\dfrac{v\, x}{c^2}$ $\dfrac{300 \cdot 3000}{9{,}00 \cdot 10^{16}}\,\mathrm{s} = 1{,}0 \cdot 10^{-11}\,\mathrm{s}$ wert. Kein gewöhnlicher Zeitmesser kann so kleine Korrekturen erkennen.
:::

## Relativistische Geschwindigkeitsaddition

:::teorema{#composizione-velocita titolo="Relativistische Geschwindigkeitsaddition"}
Ein Objekt bewegt sich mit der $x$-Achse bei der Geschwindigkeit $u'$ relativ zum Bezugssystem $S'$, der sich selbst mit der Geschwindigkeit $v$ relativ zu $S$ bewegt. Die Geschwindigkeit des Objekts im Verhältnis zu $S$ ist
$$
u = \frac{u' + v}{1 + \dfrac{u'\, v}{c^2}} .
$$
Um die Formel aus den inversen Lorentz-Transformationen abzuleiten, teilen Sie $\Delta x = \gamma \left( \Delta x' + v\, \Delta t' \right)$ durch $\Delta t = \gamma \left( \Delta t' + \dfrac{v\, \Delta x'}{c^2} \right)$ und teilen Sie dann den Zähler und Nenner durch $\Delta t'$. Die Geschwindigkeiten $u'$ und $v$ sind signiert und in Richtung der $x$-Achse positiv. Wenn $u' \ll c$ oder $v \ll c$, der Nenner ist fast $1$, und die Formel reduziert sich auf die Galileischen Zusatzgesetz $u = u' + v$.

Ein Raumschiff, das sich bei $v = 0{,}60\,c$ von der Erde entfernt, startet beispielsweise eine Sonde mit einer Geschwindigkeit von $u' = 0{,}80\,c$ im Vergleich zu sich. Die Geschwindigkeit der Sonde ist relativ zur Erde
$$
u = \frac{0{,}60\,c + 0{,}80\,c}{1 + 0{,}60 \cdot 0{,}80} = \frac{1{,}40\,c}{1{,}48} \approx 0{,}95\,c ,
$$
Während die galileische Zusammensetzung $1{,}40\,c$ eine höhere Geschwindigkeit als die des Lichts geben würde.

::grafico{f="(x+0.5)/(1+0.5*x);x+0.5" asintoti="y=1;y=-1" xmin=-1 xmax=1 ymin=-1 ymax=1.6 uguale=1 nomi="u′,u" legenda="u = \dfrac{u' + 0{,}5\,c}{1 + 0{,}5\,\frac{u'}{c}};u = u' + 0{,}5\,c" titolo="Geschwindigkeit $u$ relativ zu $S$ als Funktion der Geschwindigkeit $u'$ relativ zu $S'$, beide in Einheiten von $c$ für $v = 0{,}5\,c$. Die relativistische Summe bleibt zwischen $-c$ und $c$, die galileische übersteigt $c$"}

:::

:::osservazione{#velocita-luce-composta titolo="Die Lichtgeschwindigkeit, die mit einer anderen Geschwindigkeit zusammengesetzt ist"}
Wenn ein Lichtstrahl $S'$ mit $u' = c$ bewegt, ergibt die Formel der Geschwindigkeitszugabe
$$
u = \frac{c + v}{1 + \dfrac{c\, v}{c^2}} = \frac{c + v}{1 + \dfrac{v}{c}} = \frac{c + v}{\dfrac{c + v}{c}} = c ,
$$
$v$. Das Gesetz über die Zusammensetzung steht somit im Einklang mit dem zweiten Postulat, wonach das Licht in allen Trägheitssystemen Geschwindigkeiten von $c$ hat. Wenn $u'$ und $v$ weniger als $c$ in Form sind, ist auch $u$ weniger als $c$ in Form, und $c$ ist daher die Grenzgeschwindigkeit der materiellen Körper, wie im Argument über die Relativismusdynamik zu sehen ist. Zum Beispiel, zwei Geschwindigkeiten von $0{,}90\,c$ in der gleichen Richtung bestehen aus $\dfrac{1{,}80\,c}{1{,}81} \approx 0{,}994\,c$.
:::

## Invariantes Raumzeitintervall und Minkowski-Diagramme

:::teorema{#intervallo-invariante titolo="Invariantes Raumzeitintervall"}
In $S$ werden zwei Ereignisse durch ein Zeitintervall $\Delta t$ und eine Distanz $\Delta x$ entlang der $x$-Achse mit $\Delta y = \Delta z = 0$ getrennt. Menge
$$
(\Delta s)^2 = (c\, \Delta t)^2 - (\Delta x)^2
$$
wird das **Interval** zwischen den Ereignissen genannt und hat den gleichen Wert in allen Trägheits-Bezugssystem, d.h. $(c\, \Delta t')^2 - (\Delta x')^2 = (c\, \Delta t)^2 - (\Delta x)^2$. Diese Gleichheit kann durch die Ersetzung der Lorentz-Transformationen für die Koordinatendifferenzen überprüft werden. Wenn der Verdrängung auch Komponenten entlang $y$ und $z$, subtrahieren $(\Delta y)^2$ und $(\Delta z)^2$ sowie.

Das Intervall bietet eine Möglichkeit, Messungen verschiedener Beobachter zu vergleichen, ohne die Transformationen zu schreiben. Zum Beispiel haben zwei Ereignisse mit $\Delta x = 1200\,\mathrm{m}$ und $\Delta t = 5{,}0\,\mu\mathrm{s}$, das heißt $c\, \Delta t = 1500\,\mathrm{m}$, $(\Delta s)^2 = \left( 1500^2 - 1200^2 \right) \mathrm{m^2} = 8{,}1 \cdot 10^{5}\,\mathrm{m^2}$. In einem System $S'$ mit $v = 0{,}60\,c$ Veränderungen schaden $\Delta x' = 375\,\mathrm{m}$ und $c\, \Delta t' = 975\,\mathrm{m}$, und in der Tat $975^2 - 375^2 = 8{,}1 \cdot 10^{5}$.
:::

:::definizione{#tipi-di-intervallo titolo="Zeit, Raum und Licht"}
Das Vorzeichen des Intervalls unterscheidet drei Fälle.

- **Zeit**, $(\Delta s)^2 > 0$. Ein Objekt, das sich langsamer bewegt als Licht, kann bei beiden Ereignissen vorhanden sein. Es gibt einen Bezugssystem, in dem die beiden Ereignisse am gleichen Punkt auftreten, und ihre Zeittrennung in diesem Bezugssystem ist die richtige Zeit $\Delta t_0 = \dfrac{\Delta s}{c}$.
- **Lichttyp**, $(\Delta s)^2 = 0$. Ein Lichtsignal, das beim ersten Ereignis ausgesandt wird, kommt genau an Ort und Uhrzeit des zweiten.
- **Raumtyp**, $(\Delta s)^2 < 0$. Selbst Licht kann nicht von einem Ereignis zum anderen reisen. Es gibt einen Bezugssystem, in dem die Ereignisse gleichzeitig sind, und in diesem Bezugssystem ist ihre räumliche Trennung $\sqrt{(\Delta x)^2 - (c\, \Delta t)^2}$.

Die Art des Intervalls ist in allen Inertialsystem gleich, weil $(\Delta s)^2$ invariant ist. In diesem Fall ist die $\Delta x = 1200\,\mathrm{m}$ und $c\, \Delta t = 1500\,\mathrm{m}$ Die Zeitdauer beträgt $\Delta s = 900\,\mathrm{m}$, so gibt es ein System, in dem beide Ereignisse an der gleichen Stelle im Abstand von $\Delta t_0 = \dfrac{900}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 3{,}0\,\mu\mathrm{s}$.
:::

:::definizione{#diagramma-minkowski titolo="Minkowskis Diagramm und Universumslinie"}
Ein **Diagramm von Minkowski** stellt die Ereignisse eines Systems $S$ als Punkte einer Ebene dar, mit der horizontalen Koordinierung $x$ und der vertikalen Größe $ct$, die in derselben Einheit gemessen werden. Die Reihenfolge der Ereignisse, die die Geschichte eines Objekts bilden, bildet eine Gerade, die als **worldline** bezeichnet wird.

- Ein Objekt in Ruhe in $S$ hat eine vertikale Gerade als seine Weltlinie.
- Ein Körper mit konstanter Geschwindigkeit $v$ hat als Universumslinie eine Gerade mit $ct = \dfrac{c}{v}\, x + \text{konstant}$, die mit der Achse $ct$ einen Winkel $\alpha$ mit $\tan \alpha = \beta$ bildet.
- Ein Lichtstrahl hat eine gerade Weltlinie geneigt bei $45^\circ$, weil $\beta = 1$.

Die Achsen des Systems $S'$ sind ebenfalls in dem Diagramm dargestellt. Die Achse $ct'$ ist die Gerade des Universums des Ursprungs $O'$, d.h. die Gerade $ct = \dfrac{x}{\beta}$; die Achse $x'$ besteht aus den Ereignissen mit $t' = 0$, d.h. mit $t = \dfrac{v\, x}{c^2}$ und die Gerade $ct = \beta x$. Die beiden Achsen sind symmetrisch zur Universumslinie des Lichts. Zum Beispiel, mit $\beta = 0{,}5$ Achse $ct'$ Form mit Achse $ct$ einem Winkel von etwa $27^\circ$, weil $\tan \alpha = 0{,}5$. Die parallelen Geraden zur Achse $x'$ verbinden gleichzeitige Ereignisse in $S'$, die in $S$ zu verschiedenen Momenten stattfinden; so macht das Diagramm die Relativität der Simultanität sichtbar.

::grafico{f="2*x;0.5*x" segmenti="0,0,4,4" punti="2,4,pieno,A" xmin=0 xmax=5 ymin=0 ymax=5 uguale=1 nomi="x,ct" etichette="2.15,4.8,ct′;4.3,1.8,x′;3.5,3.85,luce" legenda="ct = 2x;ct = 0{,}5\,x" titolo="Minkowski-Diagramm des Systems $S$ mit den Achsen des Systems $S'$ für $\beta = 0{,}5$. Die gepunktete Linie unter $45^\circ$ ist die Weltlinie eines Lichtstrahls. Das Ereignis $A$ liegt auf der $ct'$-Achse"}

:::

:::definizione{#cono-di-luce titolo="Lichtkegel und Kausalität"}
Die beiden Geraden $ct = x$ und $ct = -x$ Passanten für ein Ereignis $O$ sind die Universumslinien der Lichtstrahlen, die durch $O$, und teilen das Diagramm in drei Regionen. Auch die Direktionen $y$ und $z$, diese Geraden bilden eine konische Oberfläche, **Lichtkegel** Ereignis $O$.

- Ereignisse, die $ct > |x|$ zufriedenstellende Ereignisse bilden die **Zukunft** von $O$. Sie sind durch ein zeitliches Intervall von $O$ getrennt und folgen $O$ in jedem Trägheitsbild.
- Ereignisse, die $ct < -|x|$ befriedigen, bilden die **Vergangenheit** von $O$ und gehen $O$ in jedem Inertialsystem voraus.
- Veranstaltungen, die $|ct| < |x|$ aus der Region **elsewhere** zusammenstellen. Sie sind durch ein raumartiges Intervall von $O$ getrennt, und ihre Zeitreihenfolge im Verhältnis zu $O$ hängt vom Bezugssystem ab.

Ein Ereignis kann nur dann Ursache eines anderen sein, wenn das zweite in der Zukunft des ersten oder seines Lichtkegels liegt, weil ein Signal nicht schneller als das Licht reisen kann. Deshalb ist die Reihenfolge zwischen Ursache und Wirkung für alle Beobachter gleich. Zum Beispiel ist das Ereignis $B$ mit $x = 3\,\mathrm{m}$ und $ct = 1\,\mathrm{m}$ im anderen Teil des Ursprungs, weil $1 < 3$; kein Signal von der Herkunft kann es erreichen.

::grafico{f="x;-x" area="4;abs(x);-4;4|-abs(x);-4;-4;4" punti="1,3,pieno,A;3,1,pieno,B;2,2,pieno,C" etichette="-1.1,3.5,futuro;-1.1,-3.5,passato;-3.9,0.4,altrove;2.3,-0.6,altrove" xmin=-4 xmax=4 ymin=-4 ymax=4 uguale=1 nomi="x,ct" legenda="ct = x;ct = -x" titolo="Lichtkegel des Ursprungs. Das Ereignis $A$ liegt in der Zukunft (zeitartig), $B$ im Anderswo (raumartig) und $C$ auf dem Kegel (lichtartig)"}

:::

## Zwillingsparadoxon

:::osservazione{#paradosso-gemelli titolo="Zwillingsparadoxon"}
Zwei Zwillinge sind gleich alt. Der erste bleibt auf der Erde; der zweite Teil auf einem Raumschiff zu einem Stern, der $4{,}0$ Lichtjahre entfernt ist, wo ein **Jahr Licht** die Entfernung ist, die das Licht in einem Jahr zurücklegt, $v = 0{,}80\,c$ bewegt und, sobald es angekommen ist, mit derselben Geschwindigkeit zurückkehrt. Zeit und Geschwindigkeit der Reise werden von der Erde gemessen, und die Erde gilt als Trägheitssystem.

- Für den Zwilling auf der Erde dauert die Reise $\Delta t = \dfrac{2 \cdot 4{,}0\,\text{Lichtjahre}}{0{,}80\,c} = 10$ Jahre.
- Der Reisende Zwilling ist bei der Abreise, bei der Boje und bei der Rückkehr anwesend, so dass seine Uhr die Zeit für jede Strecke misst; für die Verlängerung der Zeit ist die Gesamtdauer für ihn $\Delta t_0 = \dfrac{10\ \text{Jahre}}{\gamma} = 10 \cdot 0{,}60\ \text{Jahre} = 6{,}0$ Jahre.

Der reisende Zwilling ist daher nach seiner Rückkehr jünger als $4{,}0$ Jahre. Das **Paradox** ergibt sich aus dem umgekehrten Argument: Aus der Sicht des Reisenden ist es die Erde, die sich bewegt, so dass der Zwilling auf der Erde erwartet werden könnte, weniger zu altern.
:::

:::osservazione{#gemelli-spiegazione titolo="Erläuterung durch den Systemwechsel"}
Die Situation der Zwillinge ist nicht symmetrisch. Der Erd-Zwilling bleibt die ganze Zeit im gleichen Trägheitssystem. Der Reisende Zwilling benutzt zwei verschiedene Trägheitssysteme, das Hin- und das Rückwärts-System, und bei der Boa-Umdrehung wechselt das System, was eine Beschleunigung erfahren kann. Die Formel der Zeiterweiterung gilt für Messungen in einem Trägheitssystem, also ist die korrekte Berechnung die im Erdsystem gemachte Formel.

Das Minkowski Diagramm des Erdsystems zeigt mit $x$ und $ct$ in Lichtjahren, was passiert; der Wert von $ct$ in Lichtjahren ist gleich dem von $t$ in Jahren. Die geraden Geraden verbinden die Bojenrunde mit den Ereignissen auf der Erde, die der Reisende als gleichzeitig mit ihr betrachtet. Im System der Hinfahrt ist die Gerade $\beta$ geneigt und trifft die Achse $ct$ in $ct = 5{,}0 - 0{,}80 \cdot 4{,}0 = 1{,}8$ Lichtjahren, das heißt auf der Erde $t = 1{,}8$ Jahre; im System der Rückfahrt ist $-\beta$ Neigung und trifft ihn auf der Stelle $t = 5{,}0 + 3{,}2 = 8{,}2$ Jahre. Jede Strecke dauert für den Reisenden $3{,}0$ Jahre; während einer Strecke betrachtet er die Erduhr als verlangsamt, und er schätzt, dass er $\dfrac{3{,}0\ \text{Jahre}}{\gamma} = 1{,}8$ Jahre signalisiert; beim Systemwechsel hingegen werden die gleichzeitig auftretenden Erdereignisse auf der Boje von $1{,}8$ auf $8{,}2$ Jahre erhöht. Mit $1{,}8 + 6{,}4 + 1{,}8 = 10$ Jahren findet auch der Reisende die auf der Erde gemessene Zeit wieder.

::grafico{linee="0,0 4,5 0,10" segmenti="4,5,0,1.8;4,5,0,8.2" punti="4,5,pieno,G;0,1.8,pieno;0,8.2,pieno;0,10,pieno" etichette="0.2,1.4,1,8;0.2,7.7,8,2;2.35,2.2,andata;2.35,7.9,ritorno" xmin=-1 xmax=5 ymin=0 ymax=11 nomi="x,ct" legenda=0 titolo="Reise des Zwillings im Erdsystem mit $x$ und $ct$ in Lichtjahren. Wegen unterschiedlicher Maßstäbe erscheint ein Lichtjahr auf der $ct$-Achse kürzer als auf der $x$-Achse. Die Weltlinien des Lichts erscheinen daher nicht unter $45^\circ$. Die Weltlinie der Erde ist die $ct$-Achse. Vom Umkehrpunkt $G$ aus führen die gestrichelten Geraden zu den Erdereignissen, die für den Reisenden auf Hin- und Rückweg gleichzeitig mit $G$ sind"}

Der Effekt wurde mit Atomuhren, die in Ebenen geflogen wurden, und nach ihrer Rückkehr mit Uhren, die auf dem Boden geblieben sind, und mit instabilen Teilchen, die in geschlossenen Orbits in Beschleunigern folgen, verglichen.
:::
