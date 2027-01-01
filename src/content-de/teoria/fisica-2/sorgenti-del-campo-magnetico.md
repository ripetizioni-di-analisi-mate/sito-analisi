---
titolo: "Quellen des Magnetfelds"
sommario: "Magnetfelder elektrischer Ströme, Biot-Savart-Gesetz für Leiter, Schleifen und Kreisbögen, Kraft zwischen parallelen Drähten und Definition des Ampere. Ampèresches Gesetz für Draht, Koaxialkabel, lange Spule und Ringspule, magnetischer Fluss und Einführung in magnetische Werkstoffe."
---

## Biot-Savart-Gesetz

In diesem Kapitel sind die Ströme stationär. Außer bei der Behandlung magnetischer Materialien befinden sich die Leiter im Vakuum. Wir betrachten dünne Drähte, deren Querschnittsabmessungen gegenüber den betrachteten Abständen vernachlässigbar sind.

:::richiamo{titolo="Kreuzprodukt"}
Das Kreuzprodukt $\vec{a} \times \vec{b}$ ist der Vektor der Helligkeit $a\,b\sin\varphi$, wobei $\varphi \in [0, \pi]$ der Winkel zwischen den beiden Vektoren ist, senkrecht sowohl zu $\vec{a}$ als auch zu $\vec{b}$ und orientiert sich an der rechten Regel; insbesondere $\hat{\imath} \times \hat{\jmath} = \hat{k}$, $\hat{\jmath} \times \hat{k} = \hat{\imath}$, $\hat{k} \times \hat{\imath} = \hat{\jmath}$. Siehe das Thema Vektoren in Linear Algebra.
:::

:::teorema{#legge-di-biot-savart titolo="Biot-Savart-Gesetz"}
Betrachten Sie einen dünnen Stromkreis, der den konstanten Strom $I$ trägt. Ein unendliches Segment des Drahtes, dargestellt durch den Vektor $d\vec{l}$ Tangente zum Draht und in Richtung des Stroms ausgerichtet, erzeugt am Punkt $P$ das Magnetfeld
$$
d\vec{B} = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec{l} \times \hat{r}}{r^2} ,
$$
wobei $\vec{r}$ der Vektor ist, der vom Segment auf den Punkt $P$ geht, $r$ seine Größe und $\hat{r}$ seinen Einheitsvektor. Das Feld der gesamten Schaltung ist die Summe aller Beiträge:
$$
\vec{B}(P) = \frac{\mu_0 I}{4\pi} \oint \frac{d\vec{l} \times \hat{r}}{r^2} .
$$
Die Konstante $\mu_0 = 4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ ist die **magnetische Durchlässigkeit des Vakuums**. Das Biot-Savart-Gesetz ist ein experimentelles Gesetz, das 1820 aus Messungen des Feldes, das durch Drähte verschiedener Formen erzeugt wird, gewonnen wird, und es gibt das Magnetfeld der Ströme, wie Coulombs Gesetz das elektrische Feld der Ladungen gibt.

Die Größe des Beitrags ist $dB = \dfrac{\mu_0}{4\pi}\,\dfrac{I\,dl\,\sin\varphi}{r^2}$, mit $\varphi$ der Winkel zwischen $d\vec{l}$ und $\vec{r}$, und es ist Null an den Punkten ausgerichtet auf das Segment. So erzeugt beispielsweise ein Segment $1{,}0\,\mathrm{mm}$ lang eines Drahtes, der $10\,\mathrm{A}$ trägt, bei einem Punkt $5{,}0\,\mathrm{cm}$ weg in Richtung senkrecht zum Draht, den Beitrag $dB = 10^{-7} \cdot \dfrac{10 \cdot 1{,}0 \cdot 10^{-3}}{(5{,}0 \cdot 10^{-2})^2}\,\mathrm{T} = 4{,}0 \cdot 10^{-7}\,\mathrm{T}$.

::grafico{assi=0 uguale=1 linee="4.200,3.000 4.192,3.038 4.170,3.070 4.138,3.092 4.100,3.100 4.062,3.092 4.030,3.070 4.008,3.038 4.000,3.000 4.008,2.962 4.030,2.930 4.062,2.908 4.100,2.900 4.138,2.908 4.170,2.930 4.192,2.962 4.200,3.000;4.030,2.930 4.170,3.070;4.030,3.070 4.170,2.930;0,-0.6 0,4.6" vettori="0,1.4,0,2.3;0,1.85,3.4,3.6,r" punti="3.4,3.6,pieno,P" etichette="-0.85,1.75,I dl;0.25,2.55,φ;4.35,2.85,dB" xmin=-1 xmax=5.2 ymin=-0.8 ymax=4.6 titolo="Das Drahtstück $d\vec{l}$ liefert in $P$ den Beitrag $d\vec{B}$ senkrecht zu $d\vec{l}$ und $\vec{r}$, hier in die Blattebene hinein"}

:::

:::osservazione{#regola-mano-destra titolo="Richtung und Richtung des Lagers"}
Der Beitrag $d\vec{B}$ ist senkrecht zur Ebene mit $d\vec{l}$ und $\vec{r}$, und seine Richtung ist mit der **rechten Regel** gefunden: mit dem Daumen in Richtung des Stromes zeigen die gelockten Finger die Richtung an, in der das Feld um den Draht zirkuliert. In den Abbildungen bezeichnet das Symbol $\odot$ einen Vektor aus der Seite und das Symbol $\otimes$ einen Vektor in die Seite.

Ein stationärer Strom fließt in einen geschlossenen Stromkreis, also hat er nur das gesamte Ganzkörpersystem messbar bedeutet; der Beitrag eines Teils, zum Beispiel eines geraden Abschnitts, muss mit dem Beitrag des Rests des Stromkreises addiert werden oder übersehen werden, wenn der Rest weit entfernt ist.
:::

## Magnetfeld eines geraden Leiters

::::teorema{#campo-segmento-rettilineo titolo="Feld eines geraden Abschnitts"}
Betrachten Sie ein gerades Segment einer Schaltung, die der Strom $I$ und einen Punkt $P$ in Abstand $d$ von der Linie des Segments. $H$ sei der Fuß des von $P$ auf die Linie gezogenen Senkrechten, und $s$ sei die Koordinaten entlang der Linie mit Ursprung bei $H$, in Richtung des Stromes ausgerichtet; das Segment gehe von $s_1$ auf $s_2$, mit $s_1 < s_2$. Der Beitrag des Segments zum Feld bei $P$ ist senkrecht zur Ebene, die den Draht und $P$ enthält, und hat eine Magnitude
$$
B = \frac{\mu_0 I}{4\pi d} \left( \frac{s_2}{\sqrt{s_2^2 + d^2}} - \frac{s_1}{\sqrt{s_1^2 + d^2}} \right) = \frac{\mu_0 I}{4\pi d}\,(\sin\theta_2 - \sin\theta_1) ,
$$
wobei $\theta_1$ und $\theta_2$ die Winkel zwischen $PH$ und den Linien sind, die $P$ zu den Endpunkten verbinden, positiv auf der Seite, auf der der Strom fließt und negativ auf der gegenüberliegenden Seite.

Die Formel wird für Schaltungen aus geraden Segmenten, wie eine quadratische oder rechteckige Leiterschleife: das Feld an einem Punkt ist die Vektorsumme der Beiträge der Seiten. Für ein Segment $30\,\mathrm{cm}$ lang tragen $5{,}0\,\mathrm{A}$, an einem Punkt bei $d = 10\,\mathrm{cm}$ von seinem Mittelpunkt haben wir $s_2 = -s_1 = 0{,}15\,\mathrm{m}$, also $B = \dfrac{10^{-7} \cdot 5{,}0}{0{,}10} \cdot 2 \cdot \dfrac{0{,}15}{\sqrt{0{,}15^2 + 0{,}10^2}}\,\mathrm{T} \approx 8{,}3 \cdot 10^{-6}\,\mathrm{T}$.

::grafico{assi=0 uguale=1 linee="0.853,2.200 0.845,2.239 0.823,2.273 0.789,2.295 0.750,2.303 0.711,2.295 0.677,2.273 0.655,2.239 0.647,2.200 0.655,2.161 0.677,2.127 0.711,2.105 0.750,2.097 0.789,2.105 0.823,2.127 0.845,2.161 0.853,2.200;-1.5,0 3.5,0" vettori="1.1,0,2.3,0,I" segmenti="0,2.2,-1.5,0;0,2.2,3.5,0;0,2.2,0,0" punti="0.750,2.200,pieno;0,2.2,pieno,P;0,0,pieno,H;-1.5,0,pieno;3.5,0,pieno" etichette="-0.62,1.3,θ₁;0.32,1.45,θ₂;-0.38,0.75,d;-1.75,-0.5,s₁;3.35,-0.5,s₂;0.95,2.05,B" xmin=-2.2 xmax=4.2 ymin=-0.9 ymax=2.8 titolo="Gerader Leiter von $s_1$ nach $s_2$ und Punkt $P$ im Abstand $d$. Bei Strom nach rechts tritt das Feld in $P$ aus der Blattebene aus"}

:::dimostrazione
Wir wählen die $x$ Achse entlang des Drahtes, mit Ursprung bei $H$ und wie der Strom ausgerichtet, und die $y$ Achse in Richtung $P$, so dass $P = (0, d)$. Das unendliche Segment an Position $s$ ist $d\vec{l} = ds\,\hat{\imath}$ und der Vektor, der vom Segment auf $P$ geht, ist $\vec{r} = -s\,\hat{\imath} + d\,\hat{\jmath}$, von der Magnitude $\sqrt{s^2 + d^2}$. Da $\hat{\imath} \times \hat{\imath} = \vec{0}$ und $\hat{\imath} \times \hat{\jmath} = \hat{k}$,
$$
d\vec{l} \times \vec{r} = d\,ds\,\hat{k} ,
\qquad
d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l} \times \vec{r}}{r^3} = \frac{\mu_0 I}{4\pi}\,\frac{d\,ds}{(s^2 + d^2)^{\frac{3}{2}}}\,\hat{k} .
$$
Alle Beiträge weisen daher in die gleiche Richtung wie $\hat{k}$, und ihre Größenordnungen summieren sich. Mit der Substitution $s = d\tan u$ haben wir $ds = \dfrac{d}{\cos^2 u}\,du$ und $(s^2 + d^2)^{\frac{3}{2}} = \dfrac{d^3}{\cos^3 u}$, daher
$$
\int \frac{d\,ds}{(s^2 + d^2)^{\frac{3}{2}}} = \frac{1}{d} \int \cos u\,du = \frac{\sin u}{d} = \frac{s}{d\sqrt{s^2 + d^2}} + c .
$$
Die Bewertung der Stammfunktion zwischen $s_1$ und $s_2$ erhalten wir den Anspruch; schließlich $\dfrac{s_i}{\sqrt{s_i^2 + d^2}} = \sin\theta_i$, weil $s_i$ das Bein gegenüber $\theta_i$ im rechten Dreieck mit Bein $PH = d$ ist.
:::
::::

::::teorema{#campo-filo-rettilineo titolo="Bereich eines endlosen geraden Drahtes"}
Ein unendlicher gerader Draht, der den Strom $I$ trägt, erzeugt im Abstand $d$ vom Draht ein Feld der Größenordnung
$$
B = \frac{\mu_0 I}{2\pi d} .
$$
Die Feldlinien sind Kreise zentriert auf dem Draht, in Ebenen senkrecht zum Draht, in der Richtung durchquert durch die rechte Hand Regel gegeben. Ein **halbunendlicher** Draht, der in Fuß $H$ des $P$-Richtungslinie-Hintergrundes endet, erzeugt in $P$ ein Feld vom Betrag $\dfrac{\mu_0 I}{4\pi d}$, die Hälfte des vorherigen.

Der unendliche Draht ist das Modell eines langen geraden Drahtes, an Punkten, deren Abstand vom Draht ist klein im Vergleich zu dem Abstand von den Enden und vom Rest des Stromkreises. Ein $10\,\mathrm{A}$-Wegdraht erzeugt bei $2{,}0\,\mathrm{cm}$ das Feld $B = \dfrac{4\pi \cdot 10^{-7} \cdot 10}{2\pi \cdot 0{,}020}\,\mathrm{T} = 1{,}0 \cdot 10^{-4}\,\mathrm{T}$, das dieselbe Größenordnung hat wie das Magnetfeld auf der Erde, das einige Male $10^{-5}\,\mathrm{T}$ wert ist.

::grafico{punti="0.000,0.000,pieno" assi=0 uguale=1 unicolore=1 linee="0.116,0.000 0.107,0.044 0.082,0.082 0.044,0.107 0.000,0.116 -0.044,0.107 -0.082,0.082 -0.107,0.044 -0.116,0.000 -0.107,-0.044 -0.082,-0.082 -0.044,-0.107 -0.000,-0.116 0.044,-0.107 0.082,-0.082 0.107,-0.044 0.116,-0.000;1.00,0.00 0.98,0.17 0.94,0.34 0.87,0.50 0.77,0.64 0.64,0.77 0.50,0.87 0.34,0.94 0.17,0.98 0.00,1.00 -0.17,0.98 -0.34,0.94 -0.50,0.87 -0.64,0.77 -0.77,0.64 -0.87,0.50 -0.94,0.34 -0.98,0.17 -1.00,0.00 -0.98,-0.17 -0.94,-0.34 -0.87,-0.50 -0.77,-0.64 -0.64,-0.77 -0.50,-0.87 -0.34,-0.94 -0.17,-0.98 -0.00,-1.00 0.17,-0.98 0.34,-0.94 0.50,-0.87 0.64,-0.77 0.77,-0.64 0.87,-0.50 0.94,-0.34 0.98,-0.17 1.00,-0.00;2.00,0.00 1.97,0.35 1.88,0.68 1.73,1.00 1.53,1.29 1.29,1.53 1.00,1.73 0.68,1.88 0.35,1.97 0.00,2.00 -0.35,1.97 -0.68,1.88 -1.00,1.73 -1.29,1.53 -1.53,1.29 -1.73,1.00 -1.88,0.68 -1.97,0.35 -2.00,0.00 -1.97,-0.35 -1.88,-0.68 -1.73,-1.00 -1.53,-1.29 -1.29,-1.53 -1.00,-1.73 -0.68,-1.88 -0.35,-1.97 -0.00,-2.00 0.35,-1.97 0.68,-1.88 1.00,-1.73 1.29,-1.53 1.53,-1.29 1.73,-1.00 1.88,-0.68 1.97,-0.35 2.00,-0.00;3.00,0.00 2.95,0.52 2.82,1.03 2.60,1.50 2.30,1.93 1.93,2.30 1.50,2.60 1.03,2.82 0.52,2.95 0.00,3.00 -0.52,2.95 -1.03,2.82 -1.50,2.60 -1.93,2.30 -2.30,1.93 -2.60,1.50 -2.82,1.03 -2.95,0.52 -3.00,0.00 -2.95,-0.52 -2.82,-1.03 -2.60,-1.50 -2.30,-1.93 -1.93,-2.30 -1.50,-2.60 -1.03,-2.82 -0.52,-2.95 -0.00,-3.00 0.52,-2.95 1.03,-2.82 1.50,-2.60 1.93,-2.30 2.30,-1.93 2.60,-1.50 2.82,-1.03 2.95,-0.52 3.00,-0.00" vettori="2,0,2,1.15,B;0,3,-1.15,3;-1,0,-1,-0.75;0,-2,1.15,-2" segmenti="0,0,2,0" etichette="0.22,0.3,I;0.95,-0.42,d" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Feldlinien eines unendlichen Drahts mit Strom $I$ aus der Blattebene heraus. Sie bilden konzentrische Kreise gegen den Uhrzeigersinn mit $B = \dfrac{\mu_0 I}{2\pi d}$"}

:::dimostrazione
Wir wenden den Satz auf das Feld eines geraden Segments an. Für den unendlichen Draht $s_1 \to -\infty$ und $s_2 \to +\infty$, also $\sin\theta_1 \to -1$ und $\sin\theta_2 \to 1$, und
$$
B = \frac{\mu_0 I}{4\pi d}\,\bigl(1 - (-1)\bigr) = \frac{\mu_0 I}{2\pi d} .
$$
Für den semi-unendlichen Draht, der bei $H$ endet, haben wir $s_1 = 0$ und $s_2 \to +\infty$, oder $s_1 \to -\infty$ und $s_2 = 0$; in beiden Fällen ist der Unterschied der Sinuse $1$ und $B = \dfrac{\mu_0 I}{4\pi d}$.
:::
::::

## Magnetfeld einer Leiterschleife und eines Kreisbogens

::::teorema{#campo-spira-asse titolo="Feld eines Kreiss auf seiner Achse"}
Betrachten Sie eine kreisförmige Leiterschleife mit Radius $R$, die den Strom $I$ führt, und einen Punkt $P$ auf ihrer Achse im Abstand $z$ vom Zentrum. Das Feld bei $P$ ist entlang der Achse gerichtet und hat eine Größe von
$$
B = \frac{\mu_0 I R^2}{2\,(R^2 + z^2)^{\frac{3}{2}}} ,
$$
mit der Richtung, die die rechte Regel gibt: mit den Fingern in Richtung des Stromes gelockt, zeigt der Daumen die Richtung des Feldes an. In der Mitte der Schleife, d.h. für $z = 0$, ist das Feld gleich
$$
B = \frac{\mu_0 I}{2R} .
$$
Eine flache Spule von $N$ überlappenden Spirie produziert ein $N$-mal größeres Feld. Bei einer Schleife mit Radius $10\,\mathrm{cm}$, die $5{,}0\,\mathrm{A}$ trägt, beträgt das Feld in der Mitte $\dfrac{4\pi \cdot 10^{-7} \cdot 5{,}0}{2 \cdot 0{,}10}\,\mathrm{T} \approx 3{,}1 \cdot 10^{-5}\,\mathrm{T}$; an der Achse mit $z = R$ erhöht sich der Nenner um den Faktor $2^{\frac{3}{2}} \approx 2{,}83$, und das Feld sinkt auf etwa $1{,}1 \cdot 10^{-5}\,\mathrm{T}$.

::grafico{linee="0.129,2.300 0.119,2.349 0.091,2.391 0.049,2.419 0.000,2.429 -0.049,2.419 -0.091,2.391 -0.119,2.349 -0.129,2.300 -0.119,2.251 -0.091,2.209 -0.049,2.181 -0.000,2.171 0.049,2.181 0.091,2.209 0.119,2.251 0.129,2.300;0.129,-2.300 0.119,-2.251 0.091,-2.209 0.049,-2.181 0.000,-2.171 -0.049,-2.181 -0.091,-2.209 -0.119,-2.251 -0.129,-2.300 -0.119,-2.349 -0.091,-2.391 -0.049,-2.419 -0.000,-2.429 0.049,-2.419 0.091,-2.391 0.119,-2.349 0.129,-2.300;-0.091,-2.391 0.091,-2.209;-0.091,-2.209 0.091,-2.391" assi=0 uguale=1 curve="0.45*cos(t),2*sin(t),0,6.29" segmenti="-1.2,0,5.9,0;0,0,0,2" vettori="0,2,4,0,r;4,0,4.6,1.2,dB;4,0,5.2,0,B;4,0,4.6,-1.2,dB" punti="0.000,2.300,pieno;4,0,pieno,P;0,0,pieno" etichette="-0.45,1.0,R;1.9,-0.45,z;5.95,-0.4,asse" xmin=-1.4 xmax=6.6 ymin=-2.7 ymax=2.7 titolo="Leiterschleife in der Seitenansicht. Die Beiträge $d\vec{B}$ gegenüberliegender Stücke haben entgegengesetzte Komponenten senkrecht zur Achse. Nur die Achsenkomponente bleibt"}

:::dimostrazione
Wir nehmen die $z$ Achse entlang der Achse der Schleife. Jedes Segment $d\vec{l}$ der Schleife ist tangent auf den Kreis, daher senkrecht zum Vektor $\vec{r}$ gehend vom Segment zu $P$, den Betrag $r = \sqrt{R^2 + z^2}$ hat. Der Beitrag hat daher eine Größenordnung
$$
dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl}{R^2 + z^2}
$$
und senkrecht zu $\vec{r}$ in der Ebene, die die Achse und das Segment enthält, ist. Das diametral gegenüberliegende Segment gibt einen Beitrag von gleicher Größenordnung, wobei die gegenüberliegende Komponente senkrecht zur Achse verläuft; daher werden die Komponenten senkrecht zur Achse paarweise abgebrochen, und die Komponente entlang der Achse bleibt. Da $d\vec{B}$ senkrecht zu $\vec{r}$ ist, entspricht der Winkel zwischen $d\vec{B}$ und der Achse dem Winkel zwischen $\vec{r}$ und dem Radius der Schleife, deren Kosinus $\dfrac{R}{r}$ ist. Summen über den ganzen Kreis, Länge $2\pi R$,
$$
B = \oint \frac{\mu_0 I\,dl}{4\pi\,r^2}\,\frac{R}{r} = \frac{\mu_0 I R}{4\pi\,(R^2 + z^2)^{\frac{3}{2}}}\,2\pi R = \frac{\mu_0 I R^2}{2\,(R^2 + z^2)^{\frac{3}{2}}} .
$$
:::
::::

::::teorema{#campo-arco titolo="Feld in der Mitte eines Bogens des Umfangs"}
Ein Kreisbogen mit Radius $R$ und Amplitude $\varphi$, gemessen in Radianten, durch den Strom $I$ gezeichnet, erzeugt in der Mitte $C$ des Umfanges ein Feld senkrecht zur Ebene des Bogens, Modul
$$
B = \frac{\mu_0 I \varphi}{4\pi R} .
$$
Für $\varphi = 2\pi$ wiederherstellen wir das Feld in der Mitte der Schleife. Die radialen geraden Segmente, also die mit der Mitte ausgerichteten, tragen nicht zum Feld bei $C$ bei, denn für sie ist $d\vec{l}$ parallel zu $\vec{r}$ und das Kreuzprodukt ist Null. Der Satz gibt daher das Feld in der Mitte der Schaltungen aus Bögen und Radien: ein Kreis in Form eines Viertelkreises, von Radius $4{,}0\,\mathrm{cm}$ und tragen $6{,}0\,\mathrm{A}$, produziert in der Mitte das Feld des Bogens, $B = \dfrac{\mu_0 I}{8R} = \dfrac{4\pi \cdot 10^{-7} \cdot 6{,}0}{8 \cdot 0{,}040}\,\mathrm{T} \approx 2{,}4 \cdot 10^{-5}\,\mathrm{T}$.

:::dimostrazione
Für jedes Segment des Bogens wird der Vektor $\vec{r}$, der vom Segment auf $C$ geht, entlang des Radius gerichtet und hat den Betrag $R$, während $d\vec{l}$ Tangente ist; daher $|d\vec{l} \times \hat{r}| = dl$, und alle Beiträge sind senkrecht zur Ebene des Bogens mit der gleichen Richtung. Summe der Größen entlang des Bogens, Länge $R\varphi$,
$$
B = \frac{\mu_0 I}{4\pi R^2} \int_{\text{Bogen}} dl = \frac{\mu_0 I}{4\pi R^2}\,R\varphi = \frac{\mu_0 I \varphi}{4\pi R} .
$$
:::
::::

:::osservazione{#spira-dipolo-magnetico titolo="Atmet sie wie ein Magnetdipol"}
Weit weg von der Luft, das heißt für $z \gg R$, hat man $(R^2 + z^2)^{\frac{3}{2}} \approx z^3$, und das Feld auf der Achse wird
$$
B \approx \frac{\mu_0 I R^2}{2 z^3} = \frac{\mu_0\,\mu}{2\pi z^3} ,
$$
wobei $\mu = I\pi R^2$ die Größe des **magnetischen Moments** $\vec{\mu} = I A\,\hat{n}$ der Schleife ist, die im Thema auf dem Magnetfeld und der Lorentz-Kraft eingeführt wird. Der Ausdruck hat dieselbe Form wie das elektrische Feld auf der Achse eines Dipols, $E = \dfrac{p}{2\pi\varepsilon_0 z^3}$; daher wird eine kleine Schleife als **magnetischer Dipol** bezeichnet, und seine entfernten Feldlinien haben die gleiche Form wie die eines elektrischen Dipols und eines kleinen Magneten.
:::

## Kraft zwischen parallelen Leitern und Definition des Ampere

:::richiamo{titolo="Magnetkraft auf einem geraden Draht"}
Ein gerader Drahtabschnitt von $\ell$, der vom Strom $I$ getrieben und in ein homogenes Magnetfeld $\vec{B}$ eingetaucht ist, erleidet die Kraft $\vec{F} = I\,\vec{\ell} \times \vec{B}$, wo $\vec{\ell}$ der Betrag $\ell$ und die Richtung des Stroms hat. Siehe das Thema über das Magnetfeld und die Lorentz-Kraft.
:::

::::teorema{#forza-tra-fili-paralleli titolo="Kraft zwischen zwei parallelen Drähten"}
Betrachten Sie zwei unendlich parallele gerade Drähte, in Abstand $d$ im Vakuum, die Ströme $I_1$ und $I_2$. Auf jedem Segment der Länge $\ell$ jedes Drahtes wirkt eine Kraft senkrecht zu den Drähten, in der Ebene, die sie enthält, von der Größe
$$
F = \frac{\mu_0 I_1 I_2\,\ell}{2\pi d} .
$$
Die Kraft ist **attraktiv**, wenn die Ströme in die gleiche Richtung und **repulsiv** sind, wenn sie sich in entgegengesetzte Richtungen befinden. Die Kräfte auf den beiden Drähten sind im Einklang mit Newtons drittem Gesetz entgegengesetzt. Die Kraft pro Stücklänge $\dfrac{F}{\ell}$ hängt nicht von der Länge des Segments ab: zwei Drähte $1\,\mathrm{m}$ auseinander, beide tragen $1\,\mathrm{A}$, ziehen sich jeweils $2 \cdot 10^{-7}\,\mathrm{N}$ für jeden Meter Länge an.

::grafico{assi=0 uguale=1 linee="3.537,3.000 3.530,3.033 3.511,3.061 3.483,3.080 3.450,3.087 3.417,3.080 3.389,3.061 3.370,3.033 3.363,3.000 3.370,2.967 3.389,2.939 3.417,2.920 3.450,2.913 3.483,2.920 3.511,2.939 3.530,2.967 3.537,3.000;3.389,2.939 3.511,3.061;3.389,3.061 3.511,2.939;0,0 0,4;3,0 3,4" vettori="0,0.4,0,1.4,I₁;3,0.4,3,1.4,I₂;0,2.4,0.95,2.4,F;3,2.4,2.05,2.4,F" segmenti="0,3.6,3,3.6" punti="0,2.4,pieno;3,2.4,pieno" etichette="1.42,3.75,d;3.65,2.85,B₁" xmin=-1 xmax=4.4 ymin=-0.3 ymax=4.2 titolo="Parallele Drähte mit gleichgerichteten Strömen. Das Feld $\vec{B}_1$ des ersten zeigt beim zweiten in die Blattebene. Die Drähte ziehen einander an"}

:::dimostrazione
Wir platzieren Draht $1$ entlang der $z$ Achse, mit dem Strom $I_1$ in Richtung $+\hat{k}$, und Draht $2$ in der $xz$ Ebene in Abstand $d$, an der Stelle mit Abszisse $x = d$. Durch den Satz auf dem Feld eines unendlichen geraden Drahtes, an den Punkten des Drahtes $2$ hat das Feld des Drahtes $1$ die Stärke $B_1 = \dfrac{\mu_0 I_1}{2\pi d}$; seine Richtung, durch die rechte Regel, ist die von $+\hat{\jmath}$, und es ist die gleiche entlang des ganzen Drahtes $2$. Das Feld ist daher gleichförmig entlang des Drahtes $2$, und nach der Formel für die magnetische Kraft auf einem geraden Draht, wenn $I_2$ in der gleichen Richtung wie $I_1$ ist,
$$
\vec{F}_2 = I_2\,\ell\,\hat{k} \times B_1\,\hat{\jmath} = -\frac{\mu_0 I_1 I_2\,\ell}{2\pi d}\,\hat{\imath} .
$$
Die Kraft zeigt auf Draht $1$, das heißt, sie ist attraktiv. Wenn $I_2$ in die entgegengesetzte Richtung ist, kehrt $\vec{\ell}$ die Richtung um, und die Kraft kehrt damit um und wird abstoßend.
:::
::::

:::definizione{#definizione-ampere titolo="Definition des Ampere"}
Bis 2019 wurde das **ampere** durch die Kraft zwischen parallelen Drähten definiert: es ist der konstante Strom, der in zwei geraden parallelen Leitern von unendlicher Länge und vernachlässigbarem Querschnitt gehalten wird, der $1\,\mathrm{m}$ auseinander im Vakuum platziert ist, zwischen ihnen eine Kraft von $2 \cdot 10^{-7}\,\mathrm{N}$ pro Meter Länge erzeugt.

Da 2019 legt das Internationale System stattdessen den genauen Wert der Elementarladung fest, $e = 1{,}602176634 \cdot 10^{-19}\,\mathrm{C}$, und das Ampere entspricht dem Durchgang von $\dfrac{1}{1{,}602176634 \cdot 10^{-19}}$ Elementarladungen pro Sekunde. Seitdem ist $\mu_0$ eine gemessene Menge, die sich von $4\pi \cdot 10^{-7}\,\mathrm{T\cdot m/A}$ um weniger als einen Teil in einer Milliarde unterscheidet, und dieser Wert wird bei Berechnungen verwendet.
:::

## Ampèresches Gesetz

:::richiamo{titolo="Durchdringung eines Vektorfeldes"}
Die **Zirkulation** eines Vektorfeldes $\vec{F}$ entlang einer orientierten geschlossenen Kurve $\gamma$ ist die Linie integral $\displaystyle\oint_\gamma \vec{F} \cdot d\vec{l}$, wo $d\vec{l}$ die unendliche Verschiebung entlang der Kurve in der gewählten Richtung ist. Wenn $\vec{F}$ auf die Kurve Tangente ist und konstante Helligkeit $F$ hat, entspricht die Zirkulation $F$ mal der Länge der Kurve. Siehe das Thema Kurven und Linienintegrale in Mathematische Analyse 2.
:::

:::teorema{#legge-di-ampere titolo="Ampèresches Gesetz"}
Betrachten Sie ein System von konstanten Strömen im Vakuum und eine orientierte geschlossene Kurve $\gamma$. Die Durchblutung des Magnetfeldes entlang $\gamma$ ist
$$
\oint_\gamma \vec{B} \cdot d\vec{l} = \mu_0\, I_{\text{umschl}} ,
$$
$I_{\text{umschl}}$ ist der **eingeschlossene Strom**, der mit $\gamma$ verbunden ist, d.h. die algebraische Summe der Ströme, die eine Fläche überschreiten, die $\gamma$ als Grenze hat. Das Gesetz ist abgeleitet aus dem Biot-Savart-Gesetz für konstante Ströme; der allgemeine Beweis erfordert Vektorrechnung und wird weggelassen, während im Falle eines unendlichen geraden Drahtes das Gesetz durch direkte Berechnung der Zirkulation überprüft wird.

Die Zirkulation von $\vec{B}$ entlang einer Kurve, die einen Strom umkreist, ist ungleich Null, so dass das Magnetfeld **nicht konservativ** ist und kein Potential wie das elektrostatische Feld zugibt. In Verteilungen mit hoher Symmetrie gibt das Gesetz das Feld: Wenn $\vec{B}$ Tangente und konstante Größenordnung entlang einer Kurve ist, ist die Zirkulation $B$ mal die Länge der Kurve.
:::

:::osservazione{#corrente-concatenata titolo="Zeichen der verketteten Ströme"}
Die Richtung der Traversale von $\gamma$ fixiert die Ausrichtung der Oberfläche, die $\gamma$ als Grenze durch die rechte Regel hat: mit den Fingern in Richtung der Traversale gelockt, zeigt der Daumen die Richtung der Normalen. Die Ströme, die die Oberfläche in Richtung Normal überschreiten, werden als positiv, die in entgegengesetzter Richtung als negativ gezählt; die Ströme, die die Oberfläche nicht überqueren, tragen nicht dazu bei, auch wenn ihr Feld entlang $\gamma$ wirkt.

::grafico{punti="-1.200,0.400,pieno;4.400,1.600,pieno" linee="-1.055,0.400 -1.066,0.455 -1.098,0.502 -1.145,0.534 -1.200,0.545 -1.255,0.534 -1.302,0.502 -1.334,0.455 -1.345,0.400 -1.334,0.345 -1.302,0.298 -1.255,0.266 -1.200,0.255 -1.145,0.266 -1.098,0.298 -1.066,0.345 -1.055,0.400;1.145,-0.500 1.134,-0.445 1.102,-0.398 1.055,-0.366 1.000,-0.355 0.945,-0.366 0.898,-0.398 0.866,-0.445 0.855,-0.500 0.866,-0.555 0.898,-0.602 0.945,-0.634 1.000,-0.645 1.055,-0.634 1.102,-0.602 1.134,-0.555 1.145,-0.500;0.898,-0.602 1.102,-0.398;0.898,-0.398 1.102,-0.602;4.545,1.600 4.534,1.655 4.502,1.702 4.455,1.734 4.400,1.745 4.345,1.734 4.298,1.702 4.266,1.655 4.255,1.600 4.266,1.545 4.298,1.498 4.345,1.466 4.400,1.455 4.455,1.466 4.502,1.498 4.534,1.545 4.545,1.600" assi=0 uguale=1 curve="3*cos(t)+0.4*cos(2*t),2*sin(t)+0.3*sin(3*t),0,6.29" vettori="-0.1,1.7,-0.95,1.7" etichette="-0.95,0.55,I₁;1.25,-0.35,I₂;4.65,1.75,I₃;2.55,1.95,γ" xmin=-3.6 xmax=5.4 ymin=-2.5 ymax=2.5 titolo="Die Kurve $\gamma$ wird gegen den Uhrzeigersinn durchlaufen. Ihre Normale zeigt aus der Blattebene. Der umschlossene Strom beträgt $I_1 - I_2$, während $I_3$ nichts beiträgt"}

:::

:::esempio{titolo="Schaltung um einen geraden Draht"}
Betrachten wir einen unendlichen geraden Draht, der der Strom $I$ und eine willkürlich geschlossene Kurve $\gamma$ in einer Ebene senkrecht zum Draht trägt, beschrieben in Polarkoordinaten $(r, \phi)$ mit dem Ursprung auf dem Draht. Das Feld ist Tangente zu den Kreisen zentriert auf dem Draht und hat Magnitude $\dfrac{\mu_0 I}{2\pi r}$; die Verschiebung $d\vec{l}$ hat Komponente $r\,d\phi$ entlang dieser Richtung, daher
$$
\vec{B} \cdot d\vec{l} = \frac{\mu_0 I}{2\pi r}\,r\,d\phi = \frac{\mu_0 I}{2\pi}\,d\phi .
$$
Wenn $\gamma$ einmal um den Draht geht, steigt der Winkel $\phi$ um $2\pi$ und die Zirkulation entspricht $\mu_0 I$, unabhängig von der Form der Kurve. Wenn $\gamma$ nicht um den Draht geht, kehrt der Winkel $\phi$ zu seinem Anfangswert zurück, ohne den Dreh zu beenden, und die Zirkulation ist Null. In beiden Fällen ist Ampères Gesetz erfüllt.
:::

:::osservazione{#ampere-forma-locale titolo="Lokale Form und Gültigkeitsgrenzen"}
Anwendung des Stokes-Theorems auf die Zirkulation und das Schreiben des beiliegenden Stroms als Fluss der Stromdichte $\vec{J}$, Ampères Gesetz nimmt die lokale Form an
$$
\nabla \times \vec{B} = \mu_0 \vec{J} .
$$
Für Stokes' Satz siehe das Thema über Oberflächen, Flüsse und die Theoreme von Gauß und Stokes in Mathematische Analyse 2. Das Gesetz gilt für konstante Ströme; wenn die Ströme und die Felder in der Zeit variieren, muss es mit dem Verschiebungsstrom abgeschlossen werden, und wir beziehen uns auf das Thema auf Maxwells Gleichungen und elektromagnetische Wellen.
:::

## Anwendungen des Ampèreschen Gesetzes

::::teorema{#campo-filo-spesso titolo="Zylinderdrahtfeld"}
Ein unendlicher gerader Draht mit kreisförmigem Querschnitt von Radius $R$, der den Strom $I$ gleichmäßig über den Querschnitt verteilt, erzeugt im Abstand $r$ von der Achse einen Feldtangen zu den koaxialen Kreisen,
$$
B(r) =
\begin{cases}
\dfrac{\mu_0 I\, r}{2\pi R^2} & 0 \leq r \leq R \\[10pt]
\dfrac{\mu_0 I}{2\pi r} & r \geq R
\end{cases}
$$
Draußen erzeugt der Draht das gleiche Feld wie ein dünner Draht entlang der Achse; innen wächst das Feld mit $r$ linear, es ist Null auf der Achse und maximal an der Oberfläche. Ein Strahlfaden $1{,}0\,\mathrm{mm}$ Pfad von $20\,\mathrm{A}$ hat auf der Oberfläche das Feld $B = \dfrac{2 \cdot 10^{-7} \cdot 20}{1{,}0 \cdot 10^{-3}}\,\mathrm{T} = 4{,}0 \cdot 10^{-3}\,\mathrm{T}$.

::grafico{f="min(x,1/x)" segmenti="1,0,1,1" legenda="B(r)" nomi="r,B" xmin=0 xmax=4.3 ymin=0 ymax=1.3 titolo="Feld eines zylindrischen Leiters als Funktion des Achsabstands mit $r$ in Einheiten von $R$ und $B$ in Einheiten von $\dfrac{\mu_0 I}{2\pi R}$. Innen ergibt sich eine Gerade, außen eine Hyperbel"}

:::dimostrazione
Durch das Biot-Savart-Gesetz ist jeder Beitrag $d\vec{B}$ senkrecht zu $d\vec{l}$, der parallel zur Achse ist, also hat das Feld keine Komponente entlang der Achse. Die radiale Komponente ist nach Gauss' Gesetz für das Magnetfeld, angewendet auf einen koaxialen Zylinder, Null: Die Basen tragen nicht zum Fluss bei, weil das Feld keine axiale Komponente hat, während die radiale Komponente durch Symmetrie den gleichen Wert und das gleiche Zeichen auf der gesamten Seitenfläche hat und der äußere Fluss ungleich Null ist. Das Feld ist daher tangent zu den koaxialen Kreisen, und durch Rotationssymmetrie seine Größe hängt nur von $r$.

Wir wenden Ampères Gesetz auf den koaxialen Kreis von Radius $r$ an, der in die Richtung verläuft, die mit dem Strom gemäß der rechten Regel übereinstimmt; die Zirkulation entspricht $B(r)\,2\pi r$. Wenn $r \geq R$, der Kreis umschließt der gesamte Strom $I$, also $B\,2\pi r = \mu_0 I$. Wenn $r < R$, der Strom über den Querschnitt gleichmäßig ist, so ist der beiliegende Strom der Bruchteil $\dfrac{\pi r^2}{\pi R^2}$ des Gesamtstroms, und
$$
B\,2\pi r = \mu_0 I\,\frac{r^2}{R^2}
\quad\Longrightarrow\quad
B = \frac{\mu_0 I\, r}{2\pi R^2} .
$$
:::
::::

::::teorema{#campo-cavo-coassiale titolo="Feld eines Koaxialkabels"}
Ein unendliches Koaxialkabel besteht aus einem inneren zylindrischen Leiter mit Radius $a$ und einem äußeren Leiter in Form einer koaxialen zylindrischen Schale, mit Radien $b$ und $c$, wobei $a < b < c$. Die beiden Leiter tragen den gleichen Strom $I$ in entgegengesetzte Richtungen, gleichmäßig über die jeweiligen Querschnitte verteilt. Das Feld ist tangent zu den koaxialen Kreisen und seine Größe ist
$$
B(r) =
\begin{cases}
\dfrac{\mu_0 I\, r}{2\pi a^2} & 0 \leq r \leq a \\[10pt]
\dfrac{\mu_0 I}{2\pi r} & a \leq r \leq b \\[10pt]
\dfrac{\mu_0 I}{2\pi r}\,\dfrac{c^2 - r^2}{c^2 - b^2} & b \leq r \leq c \\[10pt]
0 & r \geq c
\end{cases}
$$
Außerhalb des Kabels ist das Feld gleich Null, weil sich die beiden Ströme gegenseitig kompensieren; deshalb trägt das Koaxialkabel Strom, ohne ein Magnetfeld nach außen zu erzeugen.

:::dimostrazione
Die Verteilung hat die gleiche Symmetrie wie der zylindrische Draht, so dass das Feld tangent zu den koaxialen Kreisen und hängt nur von $r$; nach Ampères Gesetz auf den Kreis von Radius $r$ haben wir $B\,2\pi r = \mu_0 I_{\text{umschl}}(r)$, und es bleibt, um den beiliegenden Strom zu berechnen, Zählen der Strom des inneren Leiters als positiv.

- Für $r \leq a$ umschließt der Kreis den Bruch $\dfrac{r^2}{a^2}$ des inneren Stromes, wie im zylindrischen Draht.
- Für $a \leq r \leq b$ umschließt es den gesamten inneren Strom, $I_{\text{umschl}} = I$.
- Für $b \leq r \leq c$ umschließt er den inneren Strom und den Teil des äußeren Stromes, der den Annulus zwischen $b$ und $r$ durchquert; da der äußere Strom gleichförmig ist, entspricht dieser Teil $I\,\dfrac{r^2 - b^2}{c^2 - b^2}$ und $I_{\text{umschl}} = I - I\,\dfrac{r^2 - b^2}{c^2 - b^2} = I\,\dfrac{c^2 - r^2}{c^2 - b^2}$.
- Für $r \geq c$ gilt $I_{\text{umschl}} = I - I = 0$.

Mit $2\pi r$ teilen wir die vier Ausdrücke.
:::
::::

## Zylinder- und Ringspule

::::teorema{#campo-solenoide titolo="Ein idealer Solenoidfeld"}
Ein **solenoid** ist ein mit Propeller gewickelter Draht auf einem Zylinder mit dichtem Spirie. Betrachten Sie ein ideales Magnet, das unendlich lang ist und mit so engen Kurven, dass es einem Strom entspricht, der über die Seitenfläche verteilt ist, mit $n$ Umdrehungen pro Einheitslänge, die die Stromstärke $I$ tragen. Im Inneren ist das Feld **uniform**, parallel zur Achse, von der Größe
$$
B = \mu_0\, n I ,
$$
und außerhalb ist es Null. Die Richtung wird mit der rechten Regel gefunden, wobei die Finger in die Richtung des Stromes in den Kurven gelockt werden. Das Modell beschreibt gut ein echtes Magnet, dessen Länge weit über seinem Radius liegt, weit von den Enden entfernt. Ein Solenoid mit $1000$ Spire pro Meter Weg von $2{,}0\,\mathrm{A}$ hat innerhalb $B = 4\pi \cdot 10^{-7} \cdot 1000 \cdot 2{,}0\,\mathrm{T} \approx 2{,}5 \cdot 10^{-3}\,\mathrm{T}$. Für ein Magnet von Länge $\ell$ mit $N$ Umdrehungen haben wir $n = \dfrac{N}{\ell}$.

::grafico{punti="0.250,1.000,pieno;0.750,1.000,pieno;1.250,1.000,pieno;1.750,1.000,pieno;2.250,1.000,pieno;2.750,1.000,pieno;3.250,1.000,pieno;3.750,1.000,pieno;4.250,1.000,pieno;4.750,1.000,pieno;5.250,1.000,pieno;5.750,1.000,pieno;6.250,1.000,pieno;6.750,1.000,pieno;7.250,1.000,pieno;7.750,1.000,pieno" linee="0.388,1.000 0.378,1.053 0.348,1.098 0.303,1.128 0.250,1.138 0.197,1.128 0.152,1.098 0.122,1.053 0.112,1.000 0.122,0.947 0.152,0.902 0.197,0.872 0.250,0.862 0.303,0.872 0.348,0.902 0.378,0.947 0.388,1.000;0.888,1.000 0.878,1.053 0.848,1.098 0.803,1.128 0.750,1.138 0.697,1.128 0.652,1.098 0.622,1.053 0.612,1.000 0.622,0.947 0.652,0.902 0.697,0.872 0.750,0.862 0.803,0.872 0.848,0.902 0.878,0.947 0.888,1.000;1.388,1.000 1.378,1.053 1.348,1.098 1.303,1.128 1.250,1.138 1.197,1.128 1.152,1.098 1.122,1.053 1.112,1.000 1.122,0.947 1.152,0.902 1.197,0.872 1.250,0.862 1.303,0.872 1.348,0.902 1.378,0.947 1.388,1.000;1.888,1.000 1.878,1.053 1.848,1.098 1.803,1.128 1.750,1.138 1.697,1.128 1.652,1.098 1.622,1.053 1.612,1.000 1.622,0.947 1.652,0.902 1.697,0.872 1.750,0.862 1.803,0.872 1.848,0.902 1.878,0.947 1.888,1.000;2.388,1.000 2.378,1.053 2.348,1.098 2.303,1.128 2.250,1.138 2.197,1.128 2.152,1.098 2.122,1.053 2.112,1.000 2.122,0.947 2.152,0.902 2.197,0.872 2.250,0.862 2.303,0.872 2.348,0.902 2.378,0.947 2.388,1.000;2.888,1.000 2.878,1.053 2.848,1.098 2.803,1.128 2.750,1.138 2.697,1.128 2.652,1.098 2.622,1.053 2.612,1.000 2.622,0.947 2.652,0.902 2.697,0.872 2.750,0.862 2.803,0.872 2.848,0.902 2.878,0.947 2.888,1.000;3.388,1.000 3.378,1.053 3.348,1.098 3.303,1.128 3.250,1.138 3.197,1.128 3.152,1.098 3.122,1.053 3.112,1.000 3.122,0.947 3.152,0.902 3.197,0.872 3.250,0.862 3.303,0.872 3.348,0.902 3.378,0.947 3.388,1.000;3.888,1.000 3.878,1.053 3.848,1.098 3.803,1.128 3.750,1.138 3.697,1.128 3.652,1.098 3.622,1.053 3.612,1.000 3.622,0.947 3.652,0.902 3.697,0.872 3.750,0.862 3.803,0.872 3.848,0.902 3.878,0.947 3.888,1.000;4.388,1.000 4.378,1.053 4.348,1.098 4.303,1.128 4.250,1.138 4.197,1.128 4.152,1.098 4.122,1.053 4.112,1.000 4.122,0.947 4.152,0.902 4.197,0.872 4.250,0.862 4.303,0.872 4.348,0.902 4.378,0.947 4.388,1.000;4.888,1.000 4.878,1.053 4.848,1.098 4.803,1.128 4.750,1.138 4.697,1.128 4.652,1.098 4.622,1.053 4.612,1.000 4.622,0.947 4.652,0.902 4.697,0.872 4.750,0.862 4.803,0.872 4.848,0.902 4.878,0.947 4.888,1.000;5.388,1.000 5.378,1.053 5.348,1.098 5.303,1.128 5.250,1.138 5.197,1.128 5.152,1.098 5.122,1.053 5.112,1.000 5.122,0.947 5.152,0.902 5.197,0.872 5.250,0.862 5.303,0.872 5.348,0.902 5.378,0.947 5.388,1.000;5.888,1.000 5.878,1.053 5.848,1.098 5.803,1.128 5.750,1.138 5.697,1.128 5.652,1.098 5.622,1.053 5.612,1.000 5.622,0.947 5.652,0.902 5.697,0.872 5.750,0.862 5.803,0.872 5.848,0.902 5.878,0.947 5.888,1.000;6.388,1.000 6.378,1.053 6.348,1.098 6.303,1.128 6.250,1.138 6.197,1.128 6.152,1.098 6.122,1.053 6.112,1.000 6.122,0.947 6.152,0.902 6.197,0.872 6.250,0.862 6.303,0.872 6.348,0.902 6.378,0.947 6.388,1.000;6.888,1.000 6.878,1.053 6.848,1.098 6.803,1.128 6.750,1.138 6.697,1.128 6.652,1.098 6.622,1.053 6.612,1.000 6.622,0.947 6.652,0.902 6.697,0.872 6.750,0.862 6.803,0.872 6.848,0.902 6.878,0.947 6.888,1.000;7.388,1.000 7.378,1.053 7.348,1.098 7.303,1.128 7.250,1.138 7.197,1.128 7.152,1.098 7.122,1.053 7.112,1.000 7.122,0.947 7.152,0.902 7.197,0.872 7.250,0.862 7.303,0.872 7.348,0.902 7.378,0.947 7.388,1.000;7.888,1.000 7.878,1.053 7.848,1.098 7.803,1.128 7.750,1.138 7.697,1.128 7.652,1.098 7.622,1.053 7.612,1.000 7.622,0.947 7.652,0.902 7.697,0.872 7.750,0.862 7.803,0.872 7.848,0.902 7.878,0.947 7.888,1.000;0.388,-1.000 0.378,-0.947 0.348,-0.902 0.303,-0.872 0.250,-0.862 0.197,-0.872 0.152,-0.902 0.122,-0.947 0.112,-1.000 0.122,-1.053 0.152,-1.098 0.197,-1.128 0.250,-1.138 0.303,-1.128 0.348,-1.098 0.378,-1.053 0.388,-1.000;0.152,-1.098 0.348,-0.902;0.152,-0.902 0.348,-1.098;0.888,-1.000 0.878,-0.947 0.848,-0.902 0.803,-0.872 0.750,-0.862 0.697,-0.872 0.652,-0.902 0.622,-0.947 0.612,-1.000 0.622,-1.053 0.652,-1.098 0.697,-1.128 0.750,-1.138 0.803,-1.128 0.848,-1.098 0.878,-1.053 0.888,-1.000;0.652,-1.098 0.848,-0.902;0.652,-0.902 0.848,-1.098;1.388,-1.000 1.378,-0.947 1.348,-0.902 1.303,-0.872 1.250,-0.862 1.197,-0.872 1.152,-0.902 1.122,-0.947 1.112,-1.000 1.122,-1.053 1.152,-1.098 1.197,-1.128 1.250,-1.138 1.303,-1.128 1.348,-1.098 1.378,-1.053 1.388,-1.000;1.152,-1.098 1.348,-0.902;1.152,-0.902 1.348,-1.098;1.888,-1.000 1.878,-0.947 1.848,-0.902 1.803,-0.872 1.750,-0.862 1.697,-0.872 1.652,-0.902 1.622,-0.947 1.612,-1.000 1.622,-1.053 1.652,-1.098 1.697,-1.128 1.750,-1.138 1.803,-1.128 1.848,-1.098 1.878,-1.053 1.888,-1.000;1.652,-1.098 1.848,-0.902;1.652,-0.902 1.848,-1.098;2.388,-1.000 2.378,-0.947 2.348,-0.902 2.303,-0.872 2.250,-0.862 2.197,-0.872 2.152,-0.902 2.122,-0.947 2.112,-1.000 2.122,-1.053 2.152,-1.098 2.197,-1.128 2.250,-1.138 2.303,-1.128 2.348,-1.098 2.378,-1.053 2.388,-1.000;2.152,-1.098 2.348,-0.902;2.152,-0.902 2.348,-1.098;2.888,-1.000 2.878,-0.947 2.848,-0.902 2.803,-0.872 2.750,-0.862 2.697,-0.872 2.652,-0.902 2.622,-0.947 2.612,-1.000 2.622,-1.053 2.652,-1.098 2.697,-1.128 2.750,-1.138 2.803,-1.128 2.848,-1.098 2.878,-1.053 2.888,-1.000;2.652,-1.098 2.848,-0.902;2.652,-0.902 2.848,-1.098;3.388,-1.000 3.378,-0.947 3.348,-0.902 3.303,-0.872 3.250,-0.862 3.197,-0.872 3.152,-0.902 3.122,-0.947 3.112,-1.000 3.122,-1.053 3.152,-1.098 3.197,-1.128 3.250,-1.138 3.303,-1.128 3.348,-1.098 3.378,-1.053 3.388,-1.000;3.152,-1.098 3.348,-0.902;3.152,-0.902 3.348,-1.098;3.888,-1.000 3.878,-0.947 3.848,-0.902 3.803,-0.872 3.750,-0.862 3.697,-0.872 3.652,-0.902 3.622,-0.947 3.612,-1.000 3.622,-1.053 3.652,-1.098 3.697,-1.128 3.750,-1.138 3.803,-1.128 3.848,-1.098 3.878,-1.053 3.888,-1.000;3.652,-1.098 3.848,-0.902;3.652,-0.902 3.848,-1.098;4.388,-1.000 4.378,-0.947 4.348,-0.902 4.303,-0.872 4.250,-0.862 4.197,-0.872 4.152,-0.902 4.122,-0.947 4.112,-1.000 4.122,-1.053 4.152,-1.098 4.197,-1.128 4.250,-1.138 4.303,-1.128 4.348,-1.098 4.378,-1.053 4.388,-1.000;4.152,-1.098 4.348,-0.902;4.152,-0.902 4.348,-1.098;4.888,-1.000 4.878,-0.947 4.848,-0.902 4.803,-0.872 4.750,-0.862 4.697,-0.872 4.652,-0.902 4.622,-0.947 4.612,-1.000 4.622,-1.053 4.652,-1.098 4.697,-1.128 4.750,-1.138 4.803,-1.128 4.848,-1.098 4.878,-1.053 4.888,-1.000;4.652,-1.098 4.848,-0.902;4.652,-0.902 4.848,-1.098;5.388,-1.000 5.378,-0.947 5.348,-0.902 5.303,-0.872 5.250,-0.862 5.197,-0.872 5.152,-0.902 5.122,-0.947 5.112,-1.000 5.122,-1.053 5.152,-1.098 5.197,-1.128 5.250,-1.138 5.303,-1.128 5.348,-1.098 5.378,-1.053 5.388,-1.000;5.152,-1.098 5.348,-0.902;5.152,-0.902 5.348,-1.098;5.888,-1.000 5.878,-0.947 5.848,-0.902 5.803,-0.872 5.750,-0.862 5.697,-0.872 5.652,-0.902 5.622,-0.947 5.612,-1.000 5.622,-1.053 5.652,-1.098 5.697,-1.128 5.750,-1.138 5.803,-1.128 5.848,-1.098 5.878,-1.053 5.888,-1.000;5.652,-1.098 5.848,-0.902;5.652,-0.902 5.848,-1.098;6.388,-1.000 6.378,-0.947 6.348,-0.902 6.303,-0.872 6.250,-0.862 6.197,-0.872 6.152,-0.902 6.122,-0.947 6.112,-1.000 6.122,-1.053 6.152,-1.098 6.197,-1.128 6.250,-1.138 6.303,-1.128 6.348,-1.098 6.378,-1.053 6.388,-1.000;6.152,-1.098 6.348,-0.902;6.152,-0.902 6.348,-1.098;6.888,-1.000 6.878,-0.947 6.848,-0.902 6.803,-0.872 6.750,-0.862 6.697,-0.872 6.652,-0.902 6.622,-0.947 6.612,-1.000 6.622,-1.053 6.652,-1.098 6.697,-1.128 6.750,-1.138 6.803,-1.128 6.848,-1.098 6.878,-1.053 6.888,-1.000;6.652,-1.098 6.848,-0.902;6.652,-0.902 6.848,-1.098;7.388,-1.000 7.378,-0.947 7.348,-0.902 7.303,-0.872 7.250,-0.862 7.197,-0.872 7.152,-0.902 7.122,-0.947 7.112,-1.000 7.122,-1.053 7.152,-1.098 7.197,-1.128 7.250,-1.138 7.303,-1.128 7.348,-1.098 7.378,-1.053 7.388,-1.000;7.152,-1.098 7.348,-0.902;7.152,-0.902 7.348,-1.098;7.888,-1.000 7.878,-0.947 7.848,-0.902 7.803,-0.872 7.750,-0.862 7.697,-0.872 7.652,-0.902 7.622,-0.947 7.612,-1.000 7.622,-1.053 7.652,-1.098 7.697,-1.128 7.750,-1.138 7.803,-1.128 7.848,-1.098 7.878,-1.053 7.888,-1.000;7.652,-1.098 7.848,-0.902;7.652,-0.902 7.848,-1.098" assi=0 uguale=1 etichette="2.75,0.12,a;5.08,0.12,b;5.08,2.3,c;2.75,2.3,d;3.9,0.5,h" segmenti="3,0.35,5,0.35;5,0.35,5,2.2;5,2.2,3,2.2;3,2.2,3,0.35" vettori="2.6,-0.45,5.4,-0.45,B" xmin=-0.3 xmax=8.3 ymin=-1.5 ymax=2.7 titolo="Schnitt durch eine lange Spule mit rechteckigem Integrationsweg $abcd$. Nur die innere Seite $ab$ trägt zur Zirkulation bei. Diese beträgt $B h = \mu_0 n h I$"}

:::dimostrazione
Durch die Symmetrie des unendlichen Magneten ist das Feld im Inneren parallel zur Achse und hängt nicht von der Position entlang der Achse ab. Betrachten Sie einen rechteckigen Pfad mit zwei Seiten parallel zur Achse, beide innen, in verschiedenen Abständen von der Achse: die Seiten senkrecht zur Achse tragen nicht zur Zirkulation bei, weil dort $\vec{B}$ senkrecht zu $d\vec{l}$ ist und der Pfad keinen Strom umschließt; nach Ampères Gesetz ist die Zirkulation Null, daher hat das Feld den gleichen Wert auf den beiden parallelen Seiten. Das Feld im Inneren ist daher einheitlich. Das gleiche Argument, mit zwei äußeren Seiten, zeigt, dass das Feld außen gleich ist, und da das Feld in einem großen Abstand vom Magneten auf Null neigt, ist das Feld außen **null**.

Schließlich wenden wir Ampères Gesetz auf das Rechteck $abcd$ in der Figur an, mit der Seite $ab$ der Länge $h$ innen und der Seite $cd$ außen. Die Seiten $bc$ und $da$ sind senkrecht zu $\vec{B}$ in ihrem inneren Teil und liegen dort, wo $\vec{B} = \vec{0}$ in ihrem äußeren Teil, und auf $cd$ ist das Feld Null; daher die Zirkulation gleich $B h$. Das Rechteck wird durch $n h$ Drehungen gekreuzt, jede mit $I$
$$
B h = \mu_0\, n h I
\quad\Longrightarrow\quad
B = \mu_0\, n I .
$$
:::
::::

::::teorema{#campo-toroide titolo="Toroidfeld"}
Ein **toroid** ist ein ringverschlossenes Solenoid: $N$ Spire, durch Strom $I$ geleitet, sind auf einen inneren Radiusring $a$ und einen äußeren Radius $b$ eingewickelt. Das Feld ist Null außerhalb des Rings, während innerhalb des Rings die Feldlinien mit dem Toroiden koaxiale Kreise sind und der Betrag der Feldstärke im Abstand $r$ von der Achse ist
$$
B = \frac{\mu_0 N I}{2\pi r} , \qquad a < r < b .
$$
Das Feld ist nicht einheitlich: es ist maximal an der inneren Kante und minimal an der äußeren Kante. Ein Toroid mit $N = 600$ Spire, $I = 2{,}0\,\mathrm{A}$, $a = 8{,}0\,\mathrm{cm}$ und $b = 12\,\mathrm{cm}$ hat $B = 3{,}0 \cdot 10^{-3}\,\mathrm{T}$ am inneren Rand und $2{,}0 \cdot 10^{-3}\,\mathrm{T}$ am äußeren Rand.

::grafico{punti="1.850,0.770,pieno;0.770,1.850,pieno;-0.770,1.850,pieno;-1.850,0.770,pieno;-1.850,-0.770,pieno;-0.770,-1.850,pieno;0.770,-1.850,pieno;1.850,-0.770,pieno" assi=0 uguale=1 linee="1.966,0.770 1.957,0.814 1.932,0.852 1.894,0.877 1.850,0.886 1.806,0.877 1.768,0.852 1.743,0.814 1.734,0.770 1.743,0.726 1.768,0.688 1.806,0.663 1.850,0.654 1.894,0.663 1.932,0.688 1.957,0.726 1.966,0.770;0.886,1.850 0.877,1.894 0.852,1.932 0.814,1.957 0.770,1.966 0.726,1.957 0.688,1.932 0.663,1.894 0.654,1.850 0.663,1.806 0.688,1.768 0.726,1.743 0.770,1.734 0.814,1.743 0.852,1.768 0.877,1.806 0.886,1.850;-0.654,1.850 -0.663,1.894 -0.688,1.932 -0.726,1.957 -0.770,1.966 -0.814,1.957 -0.852,1.932 -0.877,1.894 -0.886,1.850 -0.877,1.806 -0.852,1.768 -0.814,1.743 -0.770,1.734 -0.726,1.743 -0.688,1.768 -0.663,1.806 -0.654,1.850;-1.734,0.770 -1.743,0.814 -1.768,0.852 -1.806,0.877 -1.850,0.886 -1.894,0.877 -1.932,0.852 -1.957,0.814 -1.966,0.770 -1.957,0.726 -1.932,0.688 -1.894,0.663 -1.850,0.654 -1.806,0.663 -1.768,0.688 -1.743,0.726 -1.734,0.770;-1.734,-0.770 -1.743,-0.726 -1.768,-0.688 -1.806,-0.663 -1.850,-0.654 -1.894,-0.663 -1.932,-0.688 -1.957,-0.726 -1.966,-0.770 -1.957,-0.814 -1.932,-0.852 -1.894,-0.877 -1.850,-0.886 -1.806,-0.877 -1.768,-0.852 -1.743,-0.814 -1.734,-0.770;-0.654,-1.850 -0.663,-1.806 -0.688,-1.768 -0.726,-1.743 -0.770,-1.734 -0.814,-1.743 -0.852,-1.768 -0.877,-1.806 -0.886,-1.850 -0.877,-1.894 -0.852,-1.932 -0.814,-1.957 -0.770,-1.966 -0.726,-1.957 -0.688,-1.932 -0.663,-1.894 -0.654,-1.850;0.886,-1.850 0.877,-1.806 0.852,-1.768 0.814,-1.743 0.770,-1.734 0.726,-1.743 0.688,-1.768 0.663,-1.806 0.654,-1.850 0.663,-1.894 0.688,-1.932 0.726,-1.957 0.770,-1.966 0.814,-1.957 0.852,-1.932 0.877,-1.894 0.886,-1.850;1.966,-0.770 1.957,-0.726 1.932,-0.688 1.894,-0.663 1.850,-0.654 1.806,-0.663 1.768,-0.688 1.743,-0.726 1.734,-0.770 1.743,-0.814 1.768,-0.852 1.806,-0.877 1.850,-0.886 1.894,-0.877 1.932,-0.852 1.957,-0.814 1.966,-0.770;3.016,0.780 3.007,0.824 2.982,0.862 2.944,0.887 2.900,0.896 2.856,0.887 2.818,0.862 2.793,0.824 2.784,0.780 2.793,0.736 2.818,0.698 2.856,0.673 2.900,0.664 2.944,0.673 2.982,0.698 3.007,0.736 3.016,0.780;2.818,0.698 2.982,0.862;2.818,0.862 2.982,0.698;2.236,2.120 2.227,2.164 2.202,2.202 2.164,2.227 2.120,2.236 2.076,2.227 2.038,2.202 2.013,2.164 2.004,2.120 2.013,2.076 2.038,2.038 2.076,2.013 2.120,2.004 2.164,2.013 2.202,2.038 2.227,2.076 2.236,2.120;2.038,2.038 2.202,2.202;2.038,2.202 2.202,2.038;0.896,2.900 0.887,2.944 0.862,2.982 0.824,3.007 0.780,3.016 0.736,3.007 0.698,2.982 0.673,2.944 0.664,2.900 0.673,2.856 0.698,2.818 0.736,2.793 0.780,2.784 0.824,2.793 0.862,2.818 0.887,2.856 0.896,2.900;0.698,2.818 0.862,2.982;0.698,2.982 0.862,2.818;-0.664,2.900 -0.673,2.944 -0.698,2.982 -0.736,3.007 -0.780,3.016 -0.824,3.007 -0.862,2.982 -0.887,2.944 -0.896,2.900 -0.887,2.856 -0.862,2.818 -0.824,2.793 -0.780,2.784 -0.736,2.793 -0.698,2.818 -0.673,2.856 -0.664,2.900;-0.862,2.818 -0.698,2.982;-0.862,2.982 -0.698,2.818;-2.004,2.120 -2.013,2.164 -2.038,2.202 -2.076,2.227 -2.120,2.236 -2.164,2.227 -2.202,2.202 -2.227,2.164 -2.236,2.120 -2.227,2.076 -2.202,2.038 -2.164,2.013 -2.120,2.004 -2.076,2.013 -2.038,2.038 -2.013,2.076 -2.004,2.120;-2.202,2.038 -2.038,2.202;-2.202,2.202 -2.038,2.038;-2.784,0.780 -2.793,0.824 -2.818,0.862 -2.856,0.887 -2.900,0.896 -2.944,0.887 -2.982,0.862 -3.007,0.824 -3.016,0.780 -3.007,0.736 -2.982,0.698 -2.944,0.673 -2.900,0.664 -2.856,0.673 -2.818,0.698 -2.793,0.736 -2.784,0.780;-2.982,0.698 -2.818,0.862;-2.982,0.862 -2.818,0.698;-2.784,-0.780 -2.793,-0.736 -2.818,-0.698 -2.856,-0.673 -2.900,-0.664 -2.944,-0.673 -2.982,-0.698 -3.007,-0.736 -3.016,-0.780 -3.007,-0.824 -2.982,-0.862 -2.944,-0.887 -2.900,-0.896 -2.856,-0.887 -2.818,-0.862 -2.793,-0.824 -2.784,-0.780;-2.982,-0.862 -2.818,-0.698;-2.982,-0.698 -2.818,-0.862;-2.004,-2.120 -2.013,-2.076 -2.038,-2.038 -2.076,-2.013 -2.120,-2.004 -2.164,-2.013 -2.202,-2.038 -2.227,-2.076 -2.236,-2.120 -2.227,-2.164 -2.202,-2.202 -2.164,-2.227 -2.120,-2.236 -2.076,-2.227 -2.038,-2.202 -2.013,-2.164 -2.004,-2.120;-2.202,-2.202 -2.038,-2.038;-2.202,-2.038 -2.038,-2.202;-0.664,-2.900 -0.673,-2.856 -0.698,-2.818 -0.736,-2.793 -0.780,-2.784 -0.824,-2.793 -0.862,-2.818 -0.887,-2.856 -0.896,-2.900 -0.887,-2.944 -0.862,-2.982 -0.824,-3.007 -0.780,-3.016 -0.736,-3.007 -0.698,-2.982 -0.673,-2.944 -0.664,-2.900;-0.862,-2.982 -0.698,-2.818;-0.862,-2.818 -0.698,-2.982;0.896,-2.900 0.887,-2.856 0.862,-2.818 0.824,-2.793 0.780,-2.784 0.736,-2.793 0.698,-2.818 0.673,-2.856 0.664,-2.900 0.673,-2.944 0.698,-2.982 0.736,-3.007 0.780,-3.016 0.824,-3.007 0.862,-2.982 0.887,-2.944 0.896,-2.900;0.698,-2.982 0.862,-2.818;0.698,-2.818 0.862,-2.982;2.236,-2.120 2.227,-2.076 2.202,-2.038 2.164,-2.013 2.120,-2.004 2.076,-2.013 2.038,-2.038 2.013,-2.076 2.004,-2.120 2.013,-2.164 2.038,-2.202 2.076,-2.227 2.120,-2.236 2.164,-2.227 2.202,-2.202 2.227,-2.164 2.236,-2.120;2.038,-2.202 2.202,-2.038;2.038,-2.038 2.202,-2.202;3.016,-0.780 3.007,-0.736 2.982,-0.698 2.944,-0.673 2.900,-0.664 2.856,-0.673 2.818,-0.698 2.793,-0.736 2.784,-0.780 2.793,-0.824 2.818,-0.862 2.856,-0.887 2.900,-0.896 2.944,-0.887 2.982,-0.862 3.007,-0.824 3.016,-0.780;2.818,-0.862 2.982,-0.698;2.818,-0.698 2.982,-0.862;2.00,0.00 1.97,0.35 1.88,0.68 1.73,1.00 1.53,1.29 1.29,1.53 1.00,1.73 0.68,1.88 0.35,1.97 0.00,2.00 -0.35,1.97 -0.68,1.88 -1.00,1.73 -1.29,1.53 -1.53,1.29 -1.73,1.00 -1.88,0.68 -1.97,0.35 -2.00,0.00 -1.97,-0.35 -1.88,-0.68 -1.73,-1.00 -1.53,-1.29 -1.29,-1.53 -1.00,-1.73 -0.68,-1.88 -0.35,-1.97 -0.00,-2.00 0.35,-1.97 0.68,-1.88 1.00,-1.73 1.29,-1.53 1.53,-1.29 1.73,-1.00 1.88,-0.68 1.97,-0.35 2.00,-0.00;3.00,0.00 2.95,0.52 2.82,1.03 2.60,1.50 2.30,1.93 1.93,2.30 1.50,2.60 1.03,2.82 0.52,2.95 0.00,3.00 -0.52,2.95 -1.03,2.82 -1.50,2.60 -1.93,2.30 -2.30,1.93 -2.60,1.50 -2.82,1.03 -2.95,0.52 -3.00,0.00 -2.95,-0.52 -2.82,-1.03 -2.60,-1.50 -2.30,-1.93 -1.93,-2.30 -1.50,-2.60 -1.03,-2.82 -0.52,-2.95 -0.00,-3.00 0.52,-2.95 1.03,-2.82 1.50,-2.60 1.93,-2.30 2.30,-1.93 2.60,-1.50 2.82,-1.03 2.95,-0.52 3.00,-0.00" curve="2.5*cos(t),2.5*sin(t),0,6.29" vettori="-2.5,0,-2.5,-1.1,B" segmenti="0,0,1.77,1.77" etichette="0.75,1.15,r" xmin=-3.6 xmax=3.6 ymin=-3.5 ymax=3.5 titolo="Ringspule in der Draufsicht. Die Windungen treten am Innenrand aus der Blattebene und am Außenrand ein. Der Kreis mit Radius $r$ umschließt den Strom $N$-mal mit Stärke $I$"}

:::dimostrazione
Die Feldlinien sind koaxiale Kreise, und der Betrag der Feldstärke hängt nur vom Abstand $r$ von der Achse ab. Wir wenden Ampères Gesetz auf den koaxialen Kreis des Radius $r$ in der Äquatorebene des Ringes an, und die Zirkulation entspricht $B\,2\pi r$.

- Wenn $a < r < b$, der Kreis wird einmal durch jede der $N$ Kurven, wo sie entlang der inneren Kante, so $I_{\text{umschl}} = N I$ und $B = \dfrac{\mu_0 N I}{2\pi r}$.
- Wenn $r < a$, der Kreis wird nicht durch irgendeine Drehung, also $I_{\text{umschl}} = 0$ gekreuzt.
- Wenn $r > b$, jeder Dreh die Oberfläche zweimal durchquert, nach oben an der inneren Kante und nach unten an der äußeren Kante, so $I_{\text{umschl}} = N I - N I = 0$.
:::
::::

## Magnetischer Fluss und Gaußsches Gesetz

:::richiamo{titolo="Fluss eines Vektorfeldes"}
Der **flux** eines Vektorfeldes $\vec{F}$ durch eine orientierte Oberfläche $S$ mit Einheit Normalvektor $\hat{n}$ ist das Oberflächenintegrale $\displaystyle\iint_S \vec{F} \cdot \hat{n}\,dA$. Wenn $S$ eben ist, von Fläche $A$ und $\vec{F}$ gleich ist, entspricht der Fluss $F A\cos\theta$, mit $\theta$ der Winkel zwischen $\vec{F}$ und $\hat{n}$. Der Divergenzsatz wandelt den äußeren Fluss durch eine geschlossene Oberfläche in das Integral der Divergenz über das beiliegende Volumen um. Auf Oberflächen, Flüssen und Theoretikern von Gauss und Stokes von Analyse 2 wird auf das Thema verwiesen.
:::

:::definizione{#flusso-campo-magnetico titolo="Magnetfeldstrom"}
Der **Flux des Magnetfeldes** durch eine orientierte Oberfläche $S$ ist
$$
\Phi_B = \iint_S \vec{B} \cdot \hat{n}\,dA .
$$
Es wird in **webers**, $1\,\mathrm{Wb} = 1\,\mathrm{T\cdot m^2}$ gemessen. Für eine ebene Fläche von $A$ in einem homogenen Feld haben wir $\Phi_B = B A\cos\theta$, mit $\theta$ den Winkel zwischen $\vec{B}$ und dem Normalen: der Fluss ist maximal, wenn das Feld senkrecht zur Oberfläche ist und Null, wenn es parallel ist. Eine Leiterschleife des Radius $5{,}0\,\mathrm{cm}$, die senkrecht zu einem einheitlichen Bereich von $0{,}25\,\mathrm{T}$ verläuft, wird durch den Fluss $\Phi_B = 0{,}25 \cdot \pi \cdot 0{,}050^2\,\mathrm{Wb} \approx 2{,}0 \cdot 10^{-3}\,\mathrm{Wb}$ durchquert. Veränderungen im Fluss erzeugen induzierte Ströme, für die das Thema elektromagnetische Induktion zu sehen.
:::

:::teorema{#legge-gauss-magnetismo titolo="Gaußsches Gesetz für Magnetfeld"}
Der äußere Fluss des Magnetfeldes durch *jede* geschlossene Fläche $S$ ist Null:
$$
\oint_S \vec{B} \cdot \hat{n}\,dA = 0 .
$$
Es ist ein experimentelles Gesetz, eines der Postulate des Elektromagnetismus: Es drückt die Tatsache aus, dass isolierte magnetische Ladungen, die sogenannten magnetischen Monopole, nie beobachtet wurden.

Daraus folgt, dass die Magnetfeldlinien weder Anfang noch Ende haben, wie in den Feldern des Drahtes, der Schleife und des Magnets. Außerdem ist das Gesetz durch den Divergenzsatz der lokalen Form $\nabla \cdot \vec{B} = 0$ gleichgestellt, während die Divergenz für das elektrische Feld proportional zur Ladungsdichte ist.
:::

:::osservazione{#flusso-concatenato titolo="Durch eine geschlossene Linie verketteter Stream"}
$S_1$ und $S_2$ seien zwei Flächen, die dieselbe Grenze $\gamma$ haben, die konsistent mit der Traversalrichtung $\gamma$ ausgerichtet sind. Die beiden Flächen bilden zusammen eine geschlossene Oberfläche, auf der die äußere Normalen mit der von $S_1$ und der von $S_2$ oder umgekehrt übereinstimmt. Nach Gauß' Gesetz für das Magnetfeld ist der gesamte äußere Fluss Null, also
$$
\Phi_B(S_1) - \Phi_B(S_2) = 0 .
$$
Der Fluss hängt daher nur von der geschlossenen Kurve $\gamma$ ab, und wir sprechen von dem **verketteten Fluss** mit $\gamma$: Um ihn zu berechnen, wählt man die bequemste Oberfläche, normalerweise die planare. Bei einer Spule von $N$ identischen, durch dasselbe Feld gekreuzten Drehungen beträgt der linke Fluss $N$ mal den Fluss durch eine Drehung; in einem langen Magneten des Querschnitts $A$ mit $N$ Drehungen ist der linke Fluss $N \mu_0 n I A$.
:::

:::esempio{titolo="Magnetischer Fluss eines geraden Leiters durch eine rechteckige Leiterschleife"}
Ein unendlicher gerader Draht, der den Strom $I$ trägt, liegt in der Ebene einer rechteckigen Schleife mit zwei Seiten der Länge $\ell$ parallel zum Draht, in den Entfernungen $a$ und $b$ vom Draht, mit $a < b$. Das Feld des Drahtes ist senkrecht zur Ebene der Schleife, aber es ist nicht einheitlich, daher wird die Schleife in Streifen parallel zum Draht, der Breite $dr$ und der Fläche $\ell\,dr$, auf denen das Feld konstant ist, unterteilt:
$$
\Phi_B = \int_a^b \frac{\mu_0 I}{2\pi r}\,\ell\,dr = \frac{\mu_0 I \ell}{2\pi}\,\ln\frac{b}{a} .
$$
Mit $I = 10\,\mathrm{A}$, $\ell = 20\,\mathrm{cm}$, $a = 2{,}0\,\mathrm{cm}$ und $b = 8{,}0\,\mathrm{cm}$ erhalten wir $\Phi_B = 2 \cdot 10^{-7} \cdot 10 \cdot 0{,}20 \cdot \ln 4\,\mathrm{Wb} \approx 5{,}5 \cdot 10^{-7}\,\mathrm{Wb}$.

::grafico{assi=0 uguale=1 linee="1.590,1.500 1.583,1.534 1.564,1.564 1.534,1.583 1.500,1.590 1.466,1.583 1.436,1.564 1.417,1.534 1.410,1.500 1.417,1.466 1.436,1.436 1.466,1.417 1.500,1.410 1.534,1.417 1.564,1.436 1.583,1.466 1.590,1.500;1.436,1.436 1.564,1.564;1.436,1.564 1.564,1.436;3.390,1.500 3.383,1.534 3.364,1.564 3.334,1.583 3.300,1.590 3.266,1.583 3.236,1.564 3.217,1.534 3.210,1.500 3.217,1.466 3.236,1.436 3.266,1.417 3.300,1.410 3.334,1.417 3.364,1.436 3.383,1.466 3.390,1.500;3.236,1.436 3.364,1.564;3.236,1.564 3.364,1.436;1.590,2.700 1.583,2.734 1.564,2.764 1.534,2.783 1.500,2.790 1.466,2.783 1.436,2.764 1.417,2.734 1.410,2.700 1.417,2.666 1.436,2.636 1.466,2.617 1.500,2.610 1.534,2.617 1.564,2.636 1.583,2.666 1.590,2.700;1.436,2.636 1.564,2.764;1.436,2.764 1.564,2.636;3.390,2.700 3.383,2.734 3.364,2.764 3.334,2.783 3.300,2.790 3.266,2.783 3.236,2.764 3.217,2.734 3.210,2.700 3.217,2.666 3.236,2.636 3.266,2.617 3.300,2.610 3.334,2.617 3.364,2.636 3.383,2.666 3.390,2.700;3.236,2.636 3.364,2.764;3.236,2.764 3.364,2.636;0,-0.2 0,4.3;1,0.8 4,0.8 4,3.4 1,3.4 1,0.8" poligoni="2.2,0.8 2.5,0.8 2.5,3.4 2.2,3.4" vettori="0,1.6,0,2.6,I" segmenti="0,0.45,1,0.45;0,0.05,4,0.05" etichette="0.4,0.58,a;1.9,0.18,b;4.15,2.0,ℓ;2.1,3.62,dr" xmin=-0.6 xmax=5 ymin=-0.3 ymax=4.4 titolo="Rechteckschleife in der Drahtebene. Das Feld zeigt in die Blattebene und nimmt mit dem Abstand ab. Der Fluss durch den Streifen der Breite $dr$ beträgt $\dfrac{\mu_0 I}{2\pi r}\,\ell\,dr$"}

:::

## Magnetische Materialien

:::definizione{#permeabilita-relativa titolo="Magnetisierung und relative Durchlässigkeit"}
Die Atome eines Materials besitzen magnetische Momente, aufgrund der Orbitalbewegung und des Spins der Elektronen. In Anwesenheit eines äußeren Feldes richten sich diese Momente zumindest teilweise, und das Material erwirbt eine **Magnetisierung** $\vec{M}$, das ist ein magnetisches Moment pro Volumeneinheit, das in $\mathrm{A/m}$ gemessen wird. Ein gleichmäßig entlang der Achse magnetisierter Zylinder erzeugt das gleiche Feld wie ein Oberflächenstrom von $M$ Ampere pro Meter Länge, d. h. wie ein Solenoid mit $n I = M$.

Betrachten wir eine lange Spule, die mit einem homogenen Material gefüllt ist. Im Inneren addieren sich die Felder der Spulenwindungen und des Materials gemäß $B = \mu_0\,(n I + M)$. Bei **linearen** Materialien ist die Magnetisierung proportional zu $nI$. Es gilt $M = \chi_m\, n I$, wobei die dimensionslose Konstante $\chi_m$ die **magnetische Suszeptibilität** ist. Daraus folgt
$$
B = \mu_r\, \mu_0\, n I , \qquad \mu_r = 1 + \chi_m .
$$
Die Konstante $\mu_r$ ist die **relative magnetische Permeabilität** des Materials, analog zur relativen Permittivität $\varepsilon_r$. Zum Beispiel in einem leeren Magnet mit $500$ Umdrehungen pro Meter und $I = 0{,}40\,\mathrm{A}$ entspricht das Feld $2{,}5 \cdot 10^{-4}\,\mathrm{T}$; ein Eisenkern, der unter diesen Bedingungen $\mu_r \approx 2000$ erhöht es auf etwa $0{,}50\,\mathrm{T}$.
:::

:::osservazione{#classi-materiali-magnetici titolo="Diamagnete, Paramagnete und Ferromagnete"}
- Bei **Diamagneten** wie Kupfer, Wasser und Bismut ist die magnetische Suszeptibilität negativ und ihr Betrag sehr klein. Die Magnetisierung ist dem angelegten Feld entgegengerichtet. Das Material wird daher aus Bereichen hoher Feldstärke schwach abgestoßen.
- Bei **Paramagneten** wie Aluminium und Sauerstoff ist die magnetische Suszeptibilität klein und positiv. Wegen der Wärmebewegung richten sich die magnetischen Momente der Atome nur teilweise in Feldrichtung aus.
- In **ferromagneten**, wie Eisen, Nickel und Kobalt, sind die Atommomente in erweiterten Regionen, die magnetischen Domänen, und die relative Durchlässigkeit erreicht Werte von Hunderten bis Zehntausenden ausgerichtet. Die Beziehung zwischen $M$ und $nI$ ist *nicht* linear und hängt von der Materialgeschichte (Hysterese) ab, und eine Magnetisierung kann, wie bei Permanentmagneten, sogar bei Nullstrom bleiben.

Über einer charakteristischen Temperatur, der **Kure Temperatur**, wird ein Ferromagnet zum Paramagnet; für Eisen ist es etwa $770\,^\circ\mathrm{C}$. In Diamagneten und Paramagneten $\mu_r$ ist sehr nahe an $1$ und in Berechnungen $\mu_0$ wird in der Regel wie im Vakuum verwendet.
:::
