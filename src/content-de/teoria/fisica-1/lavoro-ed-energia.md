---
titolo: "Arbeit und Energie"
sommario: "Wie berechnet man die Arbeit konstanter und veränderlicher Kräfte und was misst die Leistung? Mit dem Arbeitssatz und der Erhaltung der mechanischen Energie bestimmen wir Geschwindigkeiten ohne Lösung der Bewegungsgleichungen. Potentialkurven beschreiben Bewegung und Gleichgewicht."
---

## Arbeit einer konstanten Kraft

In diesem Kapitel betrachten wir den Körper als Massenpunkt und wählen als Bezugssystem ein Inertialsystem.

:::richiamo{titolo="Skalarprodukt"}
Für zwei Vektoren $\vec{a}$ und $\vec{b}$, die den Winkel $\theta \in [0, \pi]$ einschließen, gilt $\vec{a} \cdot \vec{b} = a\,b\cos\theta = a_x b_x + a_y b_y + a_z b_z$. Siehe das Thema Vektoren in Lineare Algebra und das Thema physikalische Größen und Vektoren.
:::

:::definizione{#lavoro-forza-costante titolo="Arbeit einer konstanten Kraft"}
Ein Massenpunkt erfährt eine geradlinige Verschiebung $\vec{s}$. Dabei wirkt auf ihn eine konstante Kraft $\vec{F}$. Die von der Kraft verrichtete **Arbeit** ist die skalare Größe
$$
L = \vec{F} \cdot \vec{s} = F\, s \cos\theta ,
$$
wobei $\theta$ der Winkel zwischen $\vec{F}$ und $\vec{s}$ ist. Im Internationalen System wird die Arbeit in **joules**, $1\,\mathrm{J} = 1\,\mathrm{N \cdot m}$ gemessen. In den kartesischen Komponenten $L = F_x\,\Delta x + F_y\,\Delta y + F_z\,\Delta z$, wo $\Delta x$, $\Delta y$, $\Delta z$ die Komponenten der Verschiebung sind.

Die Arbeit hängt nur vom Bauteil $F\cos\theta$ der Kraft parallel zur Verschiebung ab, da die senkrechte Komponente mit $\vec{s}$ Nullpunktprodukt hat. Zum Beispiel erhält ein Wagen, der für $10\,\mathrm{m}$ auf einer horizontalen Ebene mit einer $50\,\mathrm{N}$-schränkten Kraft von $30^\circ$ gezogen wird, von der Kraft $L = 50 \cdot 10 \cdot \cos 30^\circ\,\mathrm{J} \approx 433\,\mathrm{J}$.

::grafico{assi=0 vettori="0,0,6,0,s;0,0,3.46,2,F" segmenti="3.46,0,3.46,2" etichette="0.75,0.18,θ;1.7,-0.4,F cos θ" xmin=-0.6 xmax=6.6 ymin=-0.9 ymax=2.6 uguale=1 titolo="Eine konstante $\vec{F}$ geneigte Kraft von $\theta$ auf der $\vec{s}$-Bewegung erfüllt die Arbeit $F s \cos\theta$, die nur von der Projektion von $\vec{F}$ auf die Richtung von $\vec{s}$ abhängt"}

:::

:::osservazione{#segno-del-lavoro titolo="Zeichen der Arbeit"}
Das Vorzeichen der Arbeit ist das Vorzeichen von $\cos\theta$.

- Wenn $0 \leq \theta < \dfrac{\pi}{2}$, die Arbeit positiv ist und die Kraft **driving** genannt wird, zum Beispiel, das Gewicht wirkt positiv auf einen Körper, der nach unten bewegt.
- Wenn $\theta = \dfrac{\pi}{2}$, die Arbeit ist Null; die Normalkraft einer Ebene, auf der der Körper gleitet und die Zentripetalkraft in gleichmäßiger kreisförmiger Bewegung sind senkrecht zur Verschiebung und tun *nicht* arbeiten.
- Wenn $\dfrac{\pi}{2} < \theta \leq \pi$, die Arbeit ist negativ und die Kraft wird **resistive**; kinetische Reibung, im Gegensatz zu der Verschiebung, hat $\theta = \pi$ und verrichtet die Arbeit $L = -f\,s$.

Daher kann eine Kraft auf einen sich bewegenden Körper wirken, ohne zu arbeiten, wenn sie senkrecht zur Verschiebung ist.
:::

:::teorema{#lavoro-della-risultante titolo="Arbeit des Ergebniss"}
Wenn die konstanten Kräfte $\vec{F}_1, \dots, \vec{F}_n$ auf das Punktteilchen wirken, mit resultierende Kraft $\vec{R} = \vec{F}_1 + \dots + \vec{F}_n$, ist die Gesamtarbeit während der Verschiebung $\vec{s}$
$$
L_{\text{ges}} = L_1 + \dots + L_n = \vec{R} \cdot \vec{s} .
$$
Die Gleichheit ergibt sich aus der Verteilungseigenschaft des Skalarprodukts über die Zufuhr. Die Gesamtarbeit kann also auf zwei gleichwertige Weise berechnet werden, indem die Arbeit der einzelnen Kräfte addiert wird oder die Arbeit der resultierenden Kraft berechnet wird; die erste ist bequemer, wenn auch der Beitrag jeder Kraft erforderlich ist. Die Gesamtarbeit ist die Quantität, die im Arbeitssatz erscheint.
:::

## Arbeit einer veränderlichen Kraft

:::richiamo{titolo="Begriffsbestimmung für ’Integral’"}
Für eine Funktion $f$ kontinuierlich auf $[a, b]$ ist das Integral $\displaystyle\int_a^b f(x)\,dx$ die Grenze der Summen $\sum_i f(x_i)\,\Delta x_i$, da die maximale Breite der Teilintervalle tendenziell Null ist, und es misst den signierten Bereich zwischen dem Graphen $f$ und der $x$-Achse. Siehe das Thema Integrale in Mathematische Analyse 1.
:::

:::definizione{#lavoro-forza-variabile titolo="Arbeit einer veränderlichen Kraft"}
Betrachten Sie ein Punktteilchen, das sich entlang der $x$-Achse von $x_A$ bis $x_B$ bewegt, wobei eine Kraft zu berücksichtigen ist, deren Komponente $F_x(x)$ von der Position abhängt. Das Intervall ist in Stücke der Breite $\Delta x_i$ so klein, dass auf jedem von ihnen die Kraft als konstant angesehen werden kann; die Arbeit am $i$-ten Stück ist etwa $F_x(x_i)\,\Delta x_i$, und die Summe dieser Beiträge neigt zum Integral, wenn die Stücke schrumpfen. Wir haben also
$$
L = \int_{x_A}^{x_B} F_x(x)\, dx .
$$
Die Arbeit ist die **unterzeichnete Fläche** unter dem Graphen $F_x$ in Funktion von $x$ und für eine konstante Kraft ergibt die Definition $L = F_x\,(x_B - x_A)$. Bei $F_x(x) = 4 + 2x$, wo $x$ in Metern und $F_x$ in Newton liegt, ist die Arbeit zwischen $x = 0$ und $x = 3\,\mathrm{m}$ $\left[ 4x + x^2 \right]_0^3 = 21\,\mathrm{J}$.

::grafico{f="4+2*x" area="4+2*x;0;0;3" segmenti="3,0,3,10" xmin=-0.6 xmax=4.2 ymin=-1 ymax=12 nomi="x,F" titolo="Die Arbeit von $F_x(x) = 4 + 2x$ zwischen $x = 0$ und $x = 3$ ist die Fläche des farbigen Trapez, $21\,\mathrm{J}$"}

:::

:::osservazione{#lavoro-lungo-una-curva titolo="Arbeiten auf einer gekrümmten Flugbahn"}
Wenn das Teilchen auf einem gekrümmten Pfad $\gamma$ von $A$ bis $B$ bewegt und die Kraft von der Position abhängt, ist die Arbeit
$$
L = \int_\gamma \vec{F} \cdot d\vec{r} ,
$$
wo $d\vec{r}$ die unendliche Verschiebung entlang des Pfades ist. Die Definition wiederholt die vorherige Begründung, indem die Beiträge $\vec{F} \cdot \Delta\vec{r}$ der kleinen Stücke, in die die Kurve unterteilt ist, hinzugefügt werden. Es ist eine Linie integral, für die das Thema auf Kurven und Linien in Mathematische Analyse 2 sehen. In Problemen der Teilchenmechanik ist der Pfad oft gerade oder die Kraft konservativ, und die Berechnung reduziert sich auf ein Integral in einer Variable oder auf einen Unterschied von potentiellen Energien.
:::

::::teorema{#lavoro-forza-elastica titolo="Arbeit der Federkraft"}
Betrachten Sie eine ideale Feder mit Federkonstante $k$, mit einem Ende fixiert und das andere an einem Körper entlang der $x$-Achse, mit dem Ursprung an der ungedehnten Position, mit Hooke's Gesetz die elastische Kraft $F_x = -kx$. Wenn die Verformung von $x_A$ bis $x_B$ geht, wirkt die elastische Kraft
$$
L = \frac{1}{2} k x_A^2 - \frac{1}{2} k x_B^2 .
$$
Die Arbeit ist negativ, wenn die Verformung im Betrag steigt, weil die Kraft der Verschiebung entgegensteht, und positiv, wenn die Feder in Richtung ihrer Ruhelänge zurückkehrt. Für eine Feder mit $k = 200\,\mathrm{N/m}$, die von einer Verlängerung von $0{,}10\,\mathrm{m}$ auf ihre Ruhelänge zurückgeht, haben wir $L = \dfrac{1}{2} \cdot 200 \cdot 0{,}10^2\,\mathrm{J} = 1{,}0\,\mathrm{J}$.

::grafico{f="-2*x" area="0;-2*x;0;2" segmenti="2,0,2,-4" xmin=-2.6 xmax=2.8 ymin=-5 ymax=5 nomi="x,F" etichette="0.9,-0.9,area" titolo="Die elastische Kraft $F_x = -kx$: Wenn die Feder von $0$ auf $x$ verlängert, ist die Arbeit der Bereich mit Zeichen des Dreiecks, $-\dfrac{1}{2} k x^2$"}

:::dimostrazione
Durch die Definition der Arbeit einer variablen Kraft,
$$
L = \int_{x_A}^{x_B} (-kx)\,dx = \left[ -\frac{1}{2} k x^2 \right]_{x_A}^{x_B} = \frac{1}{2} k x_A^2 - \frac{1}{2} k x_B^2 .
$$
Das Ergebnis hängt nur von den anfänglichen und endgültigen Verformungen ab.
:::
::::

## Potenz

:::definizione{#potenza titolo="Potenz"}
Wenn eine Kraft die Arbeit $L$ im Zeitintervall $\Delta t$ macht, ist die **durchschnittliche Leistung**$P_m = \dfrac{L}{\Delta t}$; die**instantane Leistung** ist die Ableitung der Arbeit in Bezug auf die Zeit,
$$
P = \frac{dL}{dt} .
$$
Das Gerät ist das Watt, $1\,\mathrm{W} = 1\,\mathrm{J/s}$. Die Leistung misst die Geschwindigkeit, mit der eine Kraft arbeitet; zwei Motoren, die die gleiche Last auf die gleiche Höhe heben, tun die gleiche Arbeit, und je mächtiger man weniger Zeit braucht. Aus der Definition folgt, dass die Multiplikation von Energie mit Zeit Energie gibt, und aus diesem Grund elektrische Energie wird auch in Kilowattstunden gemessen, $1\,\mathrm{kWh} = 1000\,\mathrm{W} \cdot 3600\,\mathrm{s} = 3{,}6 \cdot 10^6\,\mathrm{J}$.
:::

:::teorema{#potenza-e-velocita titolo="Leistung und Geschwindigkeit"}
Wenn eine Kraft $\vec{F}$ auf ein Punktteilchen mit Geschwindigkeit $\vec{v}$ wirkt, ist die momentane Kraft der Kraft
$$
P = \vec{F} \cdot \vec{v} = F\,v\cos\theta .
$$
Tatsächlich beträgt die Verschiebung im Intervall $dt$ $d\vec{r} = \vec{v}\,dt$, also ist die Arbeit $dL = \vec{F} \cdot \vec{v}\,dt$, und die Verteilung durch $dt$ gibt die Formel an. Bei einem Fahrzeug, das sich mit konstanter Geschwindigkeit bewegt, gleicht die Antriebskraft die Widerstandskräfte aus, so dass die vom Motor benötigte Leistung das Produkt der Widerstandskraft und der Geschwindigkeit ist. Ein Auto, das bei $25\,\mathrm{m/s}$ gegen eine starke Kraft von $600\,\mathrm{N}$ reist, benötigt $P = 600 \cdot 25\,\mathrm{W} = 15\,\mathrm{kW}$.
:::

:::definizione{#rendimento titolo="Leistung eines Motors"}
Ein Motor absorbiert die Leistung $P_{\text{zu}}$ (elektrisch oder chemisch) und liefert nur einen Teil $P_{\text{u}}$ als nützliche Arbeit, weil der Rest in Reibung und Wärme zerstreut. Der **Wirkungsgrad** ist das Verhältnis
$$
\eta = \frac{P_{\text{u}}}{P_{\text{zu}}} , \qquad 0 < \eta < 1 .
$$
Ein Motor mit $\eta = 0{,}80$, der $4{,}0\,\mathrm{kW}$ liefern muss, absorbiert $\dfrac{4{,}0}{0{,}80}\,\mathrm{kW} = 5{,}0\,\mathrm{kW}$. Der Wirkungsgrad der Wärmekraftmaschinen hat die gleiche Form; siehe das Thema auf dem zweiten Gesetz der Thermodynamik.
:::

## Kinetische Energie und Arbeitssatz

:::definizione{#energia-cinetica titolo="Kinetische Energie"}
Die **kinetische Energie** eines Punktteilchens der Masse $m$ mit Geschwindigkeit $\vec{v}$ ist
$$
K = \frac{1}{2} m v^2 .
$$
Es ist ein positiver oder Null-Skalar, der von der Größe der Geschwindigkeit und nicht von seiner Richtung abhängt, und es wird in Joule gemessen, seit $1\,\mathrm{kg \cdot m^2/s^2} = 1\,\mathrm{N \cdot m}$. Kinetische Energie ist proportional zum Quadrat der Geschwindigkeit, so dass die Verdoppelung der Geschwindigkeit vervierfacht. Ein Auto von $1000\,\mathrm{kg}$ bis $20\,\mathrm{m/s}$ hat $K = \dfrac{1}{2} \cdot 1000 \cdot 20^2\,\mathrm{J} = 2{,}0 \cdot 10^5\,\mathrm{J}$.
:::

::::teorema{#teorema-energia-cinetica titolo="Arbeitssatz"}
Betrachten Sie ein Punktteilchen der Masse $m$, das sich von $A$ auf $B$ in einem Trägheits-Referenzrahmen bewegt. Die Gesamtarbeit $L_{\text{ges}}$, die von allen auf sie wirkenden Kräften durchgeführt wird, entspricht der Veränderung ihrer kinetischen Energie:
$$
L_{\text{ges}} = K_B - K_A = \frac{1}{2} m v_B^2 - \frac{1}{2} m v_A^2 .
$$
Das Theorem verbindet Kräfte mit Geschwindigkeit, ohne Beschleunigung und Zeit zu durchlaufen, und es wird verwendet, wenn die Daten und die Unbekannten Geschwindigkeiten und Verschiebungen sind. Positive Gesamtarbeit erhöht die Geschwindigkeit, negative Gesamtarbeit verringert sie. Das Theorem hält auch mit variablen Kräften und gekrümmten Pfaden, wo Newtons zweites Gesetz zu einer Differentialgleichung führen würde.

:::dimostrazione
$\vec{R}$ sei die resultierende Kraft. Im Zeitintervall $dt$ wird das Teilchen der Verschiebung $d\vec{r} = \vec{v}\,dt$ unterzogen, und zwar durch **Newtons zweites Gesetz** $\vec{R} = m\,\dfrac{d\vec{v}}{dt}$. Also gilt
$$
\vec{R} \cdot d\vec{r} = m\,\frac{d\vec{v}}{dt} \cdot \vec{v}\,dt .
$$
Da $v^2 = \vec{v} \cdot \vec{v}$ gibt die Regel für die Unterscheidung eines Skalarprodukts $\dfrac{d}{dt}\left( v^2 \right) = 2\,\vec{v} \cdot \dfrac{d\vec{v}}{dt}$ an, daher
$$
m\,\frac{d\vec{v}}{dt} \cdot \vec{v} = \frac{d}{dt}\left( \frac{1}{2} m v^2 \right) .
$$
Die Integration zwischen dem Moment $t_A$, an dem das Teilchen bei $A$ ist, und dem Moment $t_B$, an dem es bei $B$ ist, erhalten wir
$$
L_{\text{ges}} = \int_{t_A}^{t_B} \frac{d}{dt}\left( \frac{1}{2} m v^2 \right) dt = \frac{1}{2} m v_B^2 - \frac{1}{2} m v_A^2 ,
$$
wobei die letzte Gleichheit aus der Newton-Leibniz-Formel folgt.
:::
::::

:::richiamo{titolo="Zweites Prinzip der Dynamik"}
In einem Trägheitsreferenzsystem erfüllt das Ergebnis $\vec{R}$ der Kräfte, die auf einen Massen-Materialpunkt $m$ einwirken, $\vec{R} = m\vec{a} = m\,\dfrac{d\vec{v}}{dt}$. Siehe das Thema über Newtons Gesetze und Kräfte.
:::

:::esempio{titolo="Bremsweg"}
Ein Auto, das mit Geschwindigkeit $v_0$ auf einer horizontalen Straße fährt, bremst die Räder, und der Gleitreibungskoeffizient zwischen Reifen und Asphalt beträgt $\mu_d$. Die Kräfte, die auf das Auto wirken, sind das Gewicht, die Normalkraft $N = mg$ und die Reibung $f = \mu_d\,m g$, gegenüber der Verschiebung. Das Gewicht und die Normalkraft sind senkrecht zur Verschiebung, so dass die Gesamtarbeit über den Bremsabstand $d$ ist die Reibung, $-\mu_d\,m g\,d$. Der **Arbeitssatz**, mit Null-Endgeschwindigkeit, gibt
$$
-\mu_d\, m g\, d = 0 - \frac{1}{2} m v_0^2
\quad\Longrightarrow\quad
d = \frac{v_0^2}{2 \mu_d\, g} .
$$
Die Masse stoppt, und der Bremsweg ist proportional zum Quadrat der Anfangsgeschwindigkeit. Mit $v_0 = 20\,\mathrm{m/s}$ und $\mu_d = 0{,}50$ erhalten wir $d = \dfrac{400}{2 \cdot 0{,}50 \cdot 9{,}81}\,\mathrm{m} \approx 41\,\mathrm{m}$.
:::

## Konservative Kräfte

:::definizione{#forza-conservativa titolo="Schutzkräfte"}
Eine Kraft, die nur von der Position abhängt, sagt man **Konservierungsmittel** wenn die Arbeit, die sie erledigt, wenn der materielle Punkt bewegt sich von $A$ zu $B$ hängt nur von den Positionen ab $A$ und $B$, und nicht von der Route, die Sie verfolgt haben. Gleichermaßen ist eine Kraft konservativ, wenn ihre Arbeit entlang *jedem* geschlossenen Pfad Null ist.

Die beiden Formulierungen sind gleichwertig, weil ein geschlossener Pfad durch $A$ und $B$ sich in einen Pfad $\gamma_1$ von $A$ bis $B$ und einen Pfad von $B$ bis $A$ aufspaltet; dieser letzte Pfad, der um $\gamma_2$ von $A$ nach $B$ durchquert, ändert jedes Verschiebungszeichen und die Arbeit damit, also ist die Arbeit entlang des geschlossenen Pfades $L_{\gamma_1} - L_{\gamma_2}$. Dieser Unterschied ist Null, wenn und nur wenn die Arbeit auf den beiden Pfaden von $A$ bis $B$ die gleiche ist. Das Gewicht und die elastische Kraft sind konservativ; kinetische Reibung ist es nicht.
:::

::::teorema{#lavoro-del-peso titolo="Arbeit der Gewichtskraft"}
Betrachten Sie ein Punktteilchen der Masse $m$ nahe der Erdoberfläche, wo das Gewicht $\vec{P} = -mg\,\hat{\jmath}$ konstant ist, wobei die $y$-Achse senkrecht ist und nach oben zeigt. Entlang *jeder* Weg von einer Position in Höhe $y_A$ zu einer Position in Höhe $y_B$ macht das Gewicht die Arbeit
$$
L_P = -mg\,(y_B - y_A) = mg\,(y_A - y_B) .
$$
Die Arbeit ist positiv, wenn der Körper nach unten bewegt und negativ, wenn er nach oben bewegt, und es hängt nur von der Differenz in der Höhe; daher ist das Gewicht eine **konservative Kraft**. Eine $20\,\mathrm{kg}$-Kasten, die von der Erde auf einem $1{,}5\,\mathrm{m}$ hohen Regal mit einer Leiter oder entlang einer Rampe getragen wird, wird von der Arbeit $-20 \cdot 9{,}81 \cdot 1{,}5\,\mathrm{J} \approx -294\,\mathrm{J}$ belastet.

::grafico{assi=0 curve="4*t,3-2*t,0,1;4*t,3-2*t+1.4*sin(pi*t),0,1" segmenti="0,3,4,3;4,3,4,1" punti="0,3,pieno,A;4,1,pieno,B" etichette="4.15,2.1,Δy;1.4,1.75,γ₁;1.6,3.85,γ₂" xmin=-0.6 xmax=5.2 ymin=0.4 ymax=4.5 uguale=1 titolo="Auf den Strecken $\gamma_1$ und $\gamma_2$ von $A$ bis $B$ macht das Gewicht die gleiche Arbeit $-mg\,\Delta y$, mit $\Delta y = y_B - y_A$"}

:::dimostrazione
Die unendliche Verschiebung entlang des Pfades ist $d\vec{r} = dx\,\hat{\imath} + dy\,\hat{\jmath} + dz\,\hat{k}$, also $\vec{P} \cdot d\vec{r} = -mg\,dy$. Nur die vertikalen Verschiebungen geben das Skalarprodukt ein, so dass wir die Beiträge entlang des Weges, den wir erhalten, hinzufügen
$$
L_P = \int_\gamma \vec{P} \cdot d\vec{r} = \int_{y_A}^{y_B} (-mg)\,dy = -mg\,(y_B - y_A) .
$$
:::
::::

:::osservazione{#forza-elastica-conservativa titolo="Haltbarkeit der elastischen Kraft"}
Durch den Satz auf die Arbeit der elastischen Kraft, die Arbeit $\dfrac{1}{2} k x_A^2 - \dfrac{1}{2} k x_B^2$ hängt nur von der anfänglichen und endgültigen Verformungen, so dass die elastische Kraft konservativ ist. Insbesondere, wenn die Feder zu ihrer Anfangsverformung zurückkehrt, ist die Gesamtarbeit gleich Null, auch wenn die Feder in der Zwischenzeit mehrmals gestreckt und verkürzt hat. Die Kraft der universellen Gravitation ist auch konservativ; siehe das Thema Gravitation.
:::

:::attenzione{#attrito-non-conservativo}
Dynamische Reibung *nicht* ist eine konservative Kraft. Ein Massengehäuse $m = 2{,}0\,\mathrm{kg}$ wird auf einen horizontalen Boden gezogen, mit $\mu_d = 0{,}30$, für $d = 5{,}0\,\mathrm{m}$ in einer Verse und für $5{,}0\,\mathrm{m}$ in die entgegengesetzte Richtung, bis zum Ausgangspunkt. Reibung hat die Magnitude $\mu_d\,mg$ und ist immer gegen die Verschiebung, so dass es negative Arbeit an beiden Beinen:
$$
L_{\text{Reib}} = -2\,\mu_d\, m g\, d = -2 \cdot 0{,}30 \cdot 2{,}0 \cdot 9{,}81 \cdot 5{,}0\,\mathrm{J} \approx -59\,\mathrm{J} .
$$
Der Pfad ist geschlossen und die Arbeit ist anders als Null. Außerdem ist die Reibungsarbeit proportional zur Länge des Pfades, so dass es von dem Pfad abhängt, der verfolgt wird.
:::

## Potentielle Energie

:::definizione{#energia-potenziale titolo="Potentielle Energie"}
$\vec{F}$ sei eine konservative Kraft und $O$ sei eine willkürlich gewählte Referenzposition. Die **potenzielle Energie** in Verbindung mit $\vec{F}$ in Position $A$ ist
$$
U(A) = L_{A \to O} ,
$$
Das heißt, die Arbeit, die die Kraft leistet, wenn das Teilchen von $A$ zur Referenzposition geht. Diese Definition ist eindeutig, weil die Arbeit einer konservativen Kraft nicht vom Pfad abhängt. Von $A$ bis $B$ bis $O$ haben wir $L_{A \to B} = L_{A \to O} + L_{O \to B} = U(A) - U(B)$, also für jedes Paar Positionen
$$
L_{A \to B} = U(A) - U(B) = -\Delta U .
$$
Die Änderung der Referenzposition fügt eine Konstante zu $U$ hinzu, die die Unterschiede nicht beeinflusst; aus diesem Grund haben nur **Änderungen** in der potentiellen Energie physische Bedeutung.
:::

:::teorema{#energia-potenziale-gravitazionale titolo="Potenzielle Gewichtsenergie"}
Nahe der Erdoberfläche, mit der $y$-Achse vertikal und nach oben und der Referenz in Höhe $y = 0$, die potentielle Energie, die mit dem Gewicht eines Körpers von Masse $m$ verbunden ist, ist
$$
U = m g y .
$$
Die Formel folgt aus der Arbeit des Gewichts, da von der Höhe $y$ bis zur Bezugshöhe das Gewicht die Arbeit $mg\,(y - 0) = mgy$ macht. Die Nullhöhe wird dort gewählt, wo es praktisch ist, zum Beispiel auf der Bodenebene oder am niedrigsten Punkt des Pfades, und $y$ ist negativ unterhalb dieser Ebene. Die Formel hält so lange, wie das Gewicht als konstant angesehen werden kann, das heißt, für Unterschiede in der Höhe klein im Vergleich zum Radius der Erde; für größere Entfernungen siehe das Thema Gravitation.
:::

:::teorema{#energia-potenziale-elastica titolo="Spannenergie"}
Für eine ideale Feder von konstant $k$, bei der Bezugsposition bei der Restlänge, ist die elastische Potentialenergie bei der Verformung $x$
$$
U = \frac{1}{2} k x^2 .
$$
Die Formel folgt aus der Arbeit der elastischen Kraft mit $x_A = x$ und $x_B = 0$. Die mögliche elastische Energie ist positiv für eine gestreckte Feder und eine Druckluftfeder und wächst mit dem Quadrat der Verformung; eine Feder mit $k = 800\,\mathrm{N/m}$ Tablette von $0{,}10\,\mathrm{m}$ hat $U = \dfrac{1}{2} \cdot 800 \cdot 0{,}10^2\,\mathrm{J} = 4{,}0\,\mathrm{J}$.
:::

::::teorema{#forza-da-energia-potenziale titolo="Kraft als Ableitung der potenziellen Energie"}
Betrachten Sie ein Punktteilchen, das sich entlang der $x$-Achse bewegt, unter einer konservativen Kraft mit kontinuierlicher Komponente $F_x(x)$ und lassen Sie $U(x)$ die dazugehörige potentielle Energie sein. Dann gilt
$$
F_x(x) = -\frac{dU}{dx} .
$$
Die Formel ermöglicht es, die Kraft aus der potentiellen Energie zu erhalten, und sie zeigt, dass die Kraft auf die Positionen zeigt, wo die potentielle Energie abnimmt. Für $U = mgy$ erhalten wir $F_y = -mg$, das heißt, das Gewicht, und für $U = \dfrac{1}{2} k x^2$ erhalten wir $F_x = -kx$, das heißt, Hookes Gesetz. Im Raum wird die Beziehung $\vec{F} = -\nabla U$; für konservative Felder siehe das Thema Vektorfelder in Mathematischer Analyse 2.

:::dimostrazione
$x_0$ sei die Referenzposition. Durch die Definition der potentiellen Energie und durch die Definition der Arbeit einer variablen Kraft,
$$
U(x) = L_{x \to x_0} = -\int_{x_0}^{x} F_x(s)\,ds .
$$
Da $F_x$ kontinuierlich ist, ist durch das **fundamentale Theorem der Kalkül** die Integralfunktion mit der Ableitung $F_x(x)$ differenzierbar, also $U'(x) = -F_x(x)$, das ist der Anspruch.
:::
::::

:::richiamo{titolo="Grundkonzept der vollständigen Berechnung"}
Wenn $f$ kontinuierlich auf einem Intervall $I$ und $x_0 \in I$ ist, ist die Funktion $G(x) = \displaystyle\int_{x_0}^{x} f(s)\,ds$ an jedem Punkt von $I$ und $G'(x) = f(x)$ differenzierbar. Siehe das Thema Integrale in Mathematische Analyse 1.
:::

## Erhaltung der mechanischen Energie

:::definizione{#energia-meccanica titolo="Mechanische Energie"}
Die **mechanische Energie** eines Punktteilchens ist die Summe der kinetischen Energie und der potentiellen Energien, die mit den darauf wirkenden konservativen Kräften verbunden sind:
$$
E = K + U .
$$
Wenn das Gewicht und eine elastische Kraft wirken, $U = mgy + \dfrac{1}{2} k x^2$. Der Wert von $E$ hängt von den für die potenziellen Energien gewählten Referenzpositionen ab, während seine Veränderungen nicht von ihnen abhängen.
:::

::::teorema{#conservazione-energia-meccanica titolo="Erhaltung der mechanischen Energie"}
Betrachten Sie ein Punktteilchen, das konservativen Kräften unterworfen ist, und möglicherweise anderen Kräften, die keine Arbeit verrichten, wie die Normalkraft einer festen glatten Oberfläche oder die Spannung einer unausdehnbaren Schnur mit einem festen Ende. Dann wird die mechanische Energie während der Bewegung, das heißt, für jedes Paar von Positionen $A$ und $B$, erhalten
$$
K_A + U_A = K_B + U_B .
$$
Das Theorem gibt die Geschwindigkeit als Funktion der Position, ohne die Form des Pfades oder die Dauer der Bewegung zu kennen. Ein Körper, der von einem festen Lauf entlang einer glatten Führung mit einem Höhenunterschied von $h$ aus rutscht, kommt mit $mgh = \dfrac{1}{2} m v^2$, das heißt mit $v = \sqrt{2gh}$, unabhängig vom Fahrprofil; für $h = 5{,}0\,\mathrm{m}$ wird er $v \approx 9{,}9\,\mathrm{m/s}$ erreicht.

::grafico{assi=0 linee="0.00,5.000 0.25,4.395 0.50,3.828 0.75,3.301 1.00,2.812 1.25,2.363 1.50,1.953 1.75,1.582 2.00,1.250 2.25,0.957 2.50,0.703 2.75,0.488 3.00,0.312 3.25,0.176 3.50,0.078 3.75,0.020 4.00,0.000 6.8,0;-0.4,-0.12 6.8,-0.12" segmenti="-0.25,0,-0.25,5" vettori="5,0,6.4,0,v" punti="0,5,pieno,A;5,0,pieno,B" etichette="-0.55,2.6,h" xmin=-0.9 xmax=7 ymin=-0.6 ymax=5.8 uguale=1 titolo="Entlang einer glatten Führung kommt der Körper, der von der Festhaltestelle in $A$ in $B$ mit $v = \sqrt{2gh}$ startet, unabhängig von der Form des Profils"}

:::dimostrazione
Die Kräfte, die keine Arbeit leisten, tragen nicht zur Gesamtarbeit bei, so dass $L_{\text{ges}}$ mit der Arbeit $L_c$ der konservativen Kräfte zusammenfällt. Durch die Definition der potentiellen Energie $L_c = U_A - U_B$ und durch das **Arbeitssatz** $L_{\text{ges}} = K_B - K_A$. Die beiden Ausdrücke, die wir erhalten, werden gestrichen
$$
K_B - K_A = U_A - U_B
\quad\Longrightarrow\quad
K_A + U_A = K_B + U_B .
$$
:::
::::

:::richiamo{titolo="Arbeitssatz"}
Für ein Punktteilchen, das sich in einem Trägheitsrahmen von $A$ bis $B$ bewegt, beträgt die Gesamtarbeit der darauf wirkenden Kräfte $L_{\text{ges}} = K_B - K_A$.
:::

:::esempio{titolo="Austausch von kinetischer Energie und Potenzial"}
Ein Körper der Masse $1{,}0\,\mathrm{kg}$ fällt von der Höhe $h_0 = 5{,}0\,\mathrm{m}$, mit der Reibung der vernachlässigbaren Luft. Die mechanische Energie ist $E = m g h_0 \approx 49\,\mathrm{J}$ und bleibt konstant. In der Höhe $h$ beträgt die potentielle Energie $U = mgh$ und die kinetische Energie $K = E - U = mg\,(h_0 - h)$; daher wird die potentielle Energie, wenn der Körper nach unten bewegt, in kinetische Energie umgewandelt. Am Boden $K = 49\,\mathrm{J}$, das heißt, $v = \sqrt{2 g h_0} \approx 9{,}9\,\mathrm{m/s}$.

::grafico{f="9.81*x+0*sqrt(x*(5-x));49.05-9.81*x+0*sqrt(x*(5-x));49.05+0*sqrt(x*(5-x))" segmenti="5,0,5,49.05" xmin=-0.5 xmax=6 ymin=-7 ymax=63 nomi="h,E" etichette="3.4,40,U = mgh;0.5,40,K;2.3,54,E = K + U" titolo="Energie in Abhängigkeit von der Quote $h$ im Fall von $h_0 = 5{,}0\,\mathrm{m}$: die Summe von $K$ und $U$ bleibt gleich $E \approx 49\,\mathrm{J}$"}

:::

:::esempio{titolo="Geschwindigkeit eines Pendels"}
Ein einfaches Pendel von $\ell$ Länge wird durch Festhalten mit dem geneigten Draht von $\theta_0$ auf der vertikalen. Die Spannung der Schnur ist immer senkrecht zur Geschwindigkeit, so dass sie nicht funktioniert, und die mechanische Energie wird konserviert. Von der Ausgangsposition bis zum niedrigsten Punkt geht der Körper um die Höhe $\ell\,(1 - \cos\theta_0)$ zurück, daher
$$
mg\,\ell\,(1 - \cos\theta_0) = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v = \sqrt{2 g \ell\,(1 - \cos\theta_0)} .
$$
Für $\ell = 1{,}0\,\mathrm{m}$ und $\theta_0 = 60^\circ$ erhalten wir $v = \sqrt{9{,}81}\,\mathrm{m/s} \approx 3{,}1\,\mathrm{m/s}$.
:::

:::esempio{titolo="Die Bremse schießt auf"}
Ein Block der Masse $0{,}50\,\mathrm{kg}$ wird auf einer Feder mit $k = 800\,\mathrm{N/m}$ Tablette von $0{,}10\,\mathrm{m}$ auf einer glatten horizontalen Ebene aufgelegt und frei gelassen. Das Gewicht und die Normalkraft funktionieren nicht, so dass die Summe der kinetischen Energie und der elastischen Potentialenergie erhalten bleibt. Am Anfang ist der Block in Ruhe, und wenn die Feder wieder in ihre Ruhelänge zurückgeht, ist die elastische Potentialenergie gleich Null; daher
$$
\frac{1}{2} k x^2 = \frac{1}{2} m v^2
\quad\Longrightarrow\quad
v = x\sqrt{\frac{k}{m}} = 0{,}10 \cdot \sqrt{\frac{800}{0{,}50}}\,\mathrm{m/s} = 4{,}0\,\mathrm{m/s} .
$$
:::

## Nicht konservative Kräfte und Reibungsarbeit

::::teorema{#lavoro-forze-non-conservative titolo="Arbeit von nicht konservativen Kräften"}
Betrachten Sie einen Punkt Teilchen, der konservativen Kräften unterworfen ist, mit totaler potentieller Energie $U$, und andere Kräfte, die zusammen die Arbeit $L_{\text{nk}}$ tun, wenn das Teilchen von $A$ bis $B$ geht. Dann gilt
$$
L_{\text{nk}} = E_B - E_A = (K_B + U_B) - (K_A + U_A) .
$$
Die Veränderung der mechanischen Energie entspricht also der Arbeit der nichtkonservativen Kräfte, und die Erhaltung der mechanischen Energie ist der Sonderfall $L_{\text{nk}} = 0$. Das Theorem wird verwendet, wenn die Reibungsarbeit direkt berechnet werden kann, z.B. wenn die Reibungskraft eine konstante Größe entlang einer bekannten Länge hat.

:::dimostrazione
Die Gesamtarbeit ist die Summe der Arbeit $L_c$ der konservativen Kräfte und der Arbeit $L_{\text{nk}}$ der anderen Kräfte. Durch die Definition der potentiellen Energie $L_c = U_A - U_B$ und durch das **Arbeitssatz** $L_c + L_{\text{nk}} = K_B - K_A$. $L_c$ erhalten wir $L_{\text{nk}} = (K_B - K_A) + (U_B - U_A)$, das ist der Anspruch.
:::
::::

:::osservazione{#energia-dissipata titolo="Energie durch Reibung verloren"}
Kinetische Reibung ist immer gegen die Geschwindigkeit des Körpers im Verhältnis zur Oberfläche, so dass sie negative Arbeit und die mechanische Energie **verringert**. Wenn der Körper über einen Abstand $d$ auf einer festen Oberfläche mit konstanter normaler Kraft $N$ gleitet, hat die Reibung eine Helligkeit $\mu_d N$ und
$$
L_{\text{Reib}} = -\mu_d\, N\, d .
$$
Die verlorene mechanische Energie, gleich $|L_{\text{Reib}}|$, wird **dissipated** genannt; sie erscheint wieder als eine Zunahme der inneren Energie der Körper in Kontakt, die sich erwärmen; siehe das Thema über der erste Hauptsatz der Thermodynamik. Die Normalkraft ist $mg$ auf einer horizontalen Ebene und $mg\cos\alpha$ auf einer unter dem Winkel $\alpha$ geneigten Ebene, wenn keine anderen Kräfte senkrecht zur Oberfläche vorhanden sind.
:::

:::esempio{titolo="Hinabsteigen auf einem schrägen steilen Boden"}
Ein Block, der am Gipfel einer geneigten Ebene von $\alpha = 30^\circ$ Länge $d = 4{,}0\,\mathrm{m}$ frei gelassen wird, fällt mit dynamischem Reibungskoeffizienten $\mu_d = 0{,}20$. Der Höhenabfall beträgt $h = d\sin\alpha = 2{,}0\,\mathrm{m}$, die Normalkraft $mg\cos\alpha$ und Reibung $-\mu_d\, mg\cos\alpha\, d$. Mit Nullhöhe an der Basis der Ebene, gibt der Satz auf der Arbeit der nicht konservativen Kräfte
$$
-\mu_d\, m g \cos\alpha\, d = \frac{1}{2} m v^2 - m g\, d \sin\alpha
\quad\Longrightarrow\quad
v = \sqrt{2 g d\,(\sin\alpha - \mu_d \cos\alpha)} ,
$$
und numerisch $v = \sqrt{2 \cdot 9{,}81 \cdot 4{,}0 \cdot (0{,}50 - 0{,}20 \cdot 0{,}866)}\,\mathrm{m/s} \approx 5{,}1\,\mathrm{m/s}$. Ohne Reibung wäre die Geschwindigkeit $\sqrt{2gh} \approx 6{,}3\,\mathrm{m/s}$.

::grafico{assi=0 poligoni="0,0 6.93,0 6.93,4;3.20,1.85 3.72,2.15 3.42,2.67 2.90,2.37" vettori="3.31,2.26,2.21,4.17,N;3.31,2.26,3.31,-0.34,P;3.31,2.26,4.09,2.71,f" punti="3.31,2.26,pieno" etichette="1.3,0.25,α" xmin=-0.6 xmax=7.6 ymin=-0.8 ymax=4.8 uguale=1 titolo="Block, der auf einer scabro-schränkten Ebene hinabgeht: die normale $\vec{N}$ erledigt keine Arbeit, das Gewicht $\vec{P}$ erfüllt positive Arbeit und die Reibung $\vec{f}$, nach oben gerichtet, negative Arbeit"}

:::

## Potentialkurven und Gleichgewicht

:::osservazione{#curve-energia-potenziale titolo="Lesen einer potenziellen Energiekurve"}
Betrachten Sie ein Punktteilchen, das sich entlang der $x$-Achse bewegt, das nur einer konservativen Kraft mit potentieller Energie $U(x)$ unterliegt. Durch die Erhaltung der mechanischen Energie $K = E - U(x)$ und seit $K \geq 0$ kann die Bewegung nur dort stattfinden, wo
$$
U(x) \leq E .
$$
Die Punkte, an denen $U(x) = E$ als **Drehpunkte** bezeichnet werden, da dort die Geschwindigkeit Null ist und, wenn die Kraft nicht Null ist, die Bewegungsrichtung umgekehrt. Wenn die zulässige Region, die die Ausgangsposition enthält, ein begrenzter Abstand ist, wird die Bewegung zwischen zwei Wendepunkten begrenzt und das Teilchen oszilliert hin und her; wenn die Region nicht begrenzt ist, kann sich das Teilchen auf unbestimmte Zeit fortbewegen. Im Graphen von $U$ ist der vertikale Abstand zwischen der horizontalen Linie in Höhe $E$ und der Kurve die kinetische Energie, so dass die Geschwindigkeit am größten ist, wo $U$ am kleinsten ist.
:::

:::definizione{#posizione-di-equilibrio titolo="Gleichgewichtslage"}
Eine Position $x_0$ ist **Balance**, wenn die Kraft in $x_0$ nichts ist, d.h. für die Verbindung zwischen Kraft und potentieller Energie, wenn $U'(x_0) = 0$. Ein materieller Punkt, der in einer ausgeglichenen Position festhält, bleibt dort unabsehbar. Das Gleichgewicht wird **stabil**genannt, wenn, wenn das Teilchen leicht verschoben wird, die Kraft dazu neigt, es wieder in Richtung $x_0$ zu bringen, und*unstabil*, wenn es dazu neigt, es wegzuschieben.
:::

:::teorema{#stabilita-equilibrio titolo="Kriterium der Gleichgewichtstabilität"}
$x_0$ eine Gleichgewichtsposition sein, mit $U$ doppelt differenzierbar und $U''$ kontinuierlich.

- Wenn $U''(x_0) > 0$, d.h. wenn $x_0$ ein lokaler Mindestpunkt von $U$ ist, ist das Gleichgewicht stabil.
- Wenn $U''(x_0) < 0$, das heißt, wenn $x_0$ ein lokaler Maximalpunkt von $U$ ist, ist das Gleichgewicht instabil.

Das Kriterium folgt aus dem Vorzeichen der Kraft bei $x_0$. Wenn $U''(x_0) > 0$, die Ableitung $U'$ bei $x_0$ ansteigt und bei $x_0$ verschwindet, so ist $U' > 0$ rechts von $x_0$ und $U' < 0$ links; daher ist $F_x = -U'$ rechts negativ und links positiv, d.h. gerichtet auf $x_0$. Der Fall $U''(x_0) < 0$ ist analog, die Zeichen ausgetauscht. Die Kraft ist ungefähr $F_x \approx -U''(x_0)\,(x - x_0)$, wie die einer Feder von konstant $U''(x_0)$ und das Teilchen führt kleine Schwingungen durch; siehe das Thema über Schwingungen und harmonische Bewegung.
:::

:::esempio{titolo="Gleichgewicht in kubischer potentieller Energie"}
$U(x) = 2x^3 - 6x$, mit $x$ in Metern und $U$ in Joule. Die Ableitung $U'(x) = 6x^2 - 6$ verschwindet bei $x = -1\,\mathrm{m}$ und bei $x = 1\,\mathrm{m}$ und $U''(x) = 12x$. Da $U''(1) = 12 > 0$ ist die Position $x = 1\,\mathrm{m}$ eine Position von **stabilem Gleichgewicht**, mit $U(1) = -4\,\mathrm{J}$; seit $U''(-1) = -12 < 0$ ist die Position $x = -1\,\mathrm{m}$ eine Position von instabilem Gleichgewicht, mit $U(-1) = 4\,\mathrm{J}$.

Ein Punkt mit mechanischer Energie $E = 2\,\mathrm{J}$, der sich in der Nähe des Minimums befindet, bleibt zwischen den Wendepunkten $x_1 \approx -0{,}35\,\mathrm{m}$ und $x_2 \approx 1{,}88\,\mathrm{m}$, Lösungen von $2x^3 - 6x = 2$. Mit $E > 4\,\mathrm{J}$ geht das Teilchen bei $x = -1\,\mathrm{m}$ über das Maximum und geht nach links weiter, wo $U$ ohne Bindung abnimmt.

::grafico{f="2*x^3-6*x;2" punti="1,-4,pieno;-1,4,pieno;-0.347,2,vuoto,x₁;1.879,2,vuoto,x₂" etichette="-2.5,2.6,E" xmin=-2.6 xmax=2.6 ymin=-6 ymax=7 nomi="x,U" titolo="Potential $U(x) = 2x^3 - 6x$: stabil Minimum in $x = 1$, maximal instabil in $x = -1$; mit $E = 2\,\mathrm{J}$ das Fahrrad in der Nähe des Minimums ist zwischen $x_1$ und $x_2$ eingegrenzt"}

:::
