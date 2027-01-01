---
titolo: "Dynamik starrer Körper"
sommario: "Wie beschreibt man die Drehung eines starren Körpers? Wir untersuchen die Rolle von Drehmoment, Trägheitsmoment und Drehimpuls sowie die Bedingungen für schlupffreies Rollen und Gleichgewicht."
---

## Starrer Körper und Winkelgrößen

:::definizione{#corpo-rigido titolo="Starrer Körper"}
Ein **starrer Körper** ist ein System von Massenpunkten, deren gegenseitige Abstände während der Bewegung konstant bleiben. Dieses Modell eignet sich, wenn die Verformungen des wirklichen Körpers vernachlässigbar sind. Die Masse kann auf einzelne Punkte konzentriert oder mit der Dichte $\rho$ verteilt sein. Im zweiten Fall besitzt ein Volumenelement $dV$ die Masse $dm = \rho\,dV$ und an die Stelle der Summen über die Massenpunkte treten Integrale.

Die Bewegung ist eine **Verschiebung**, wenn jedes Segment, das zwei Punkte des Körpers verbindet, parallel zu sich bleibt, und dann alle Punkte die gleiche Geschwindigkeit haben. Es ist eine **Rotation um eine feste Achse**, wenn die Punkte einer Linie in Ruhe bleiben und jeder andere Punkt einen Kreis beschreibt, der auf der Achse zentriert ist. Die allgemeinste Bewegung zersetzt sich in eine Verschiebung des Massenschwerpunkts und eine Rotation um eine Achse durch das Massenschwerpunkt.
:::

:::definizione{#grandezze-angolari titolo="Position, Geschwindigkeit und Winkelbeschleunigung"}
Betrachten Sie einen starren Körper, der um eine feste Achse rotiert, gewählt als die $z$ Achse. Die Konfiguration des Körpers wird durch die **winkelige Position** $\theta$ bestimmt, der Winkel in Radianten, die eine im Körper fixierte Halblinie und senkrecht zur Achse mit einer festen Halblinie bildet. Die Winkelgeschwindigkeit und die Winkelbeschleunigung sind
$$
\omega = \frac{d\theta}{dt} ,
\qquad
\alpha = \frac{d\omega}{dt} = \frac{d^2\theta}{dt^2} ,
$$
und sie werden in $\mathrm{rad/s}$ und $\mathrm{rad/s^2}$ gemessen. Sie sind für *alle* Punkte des Körpers gleich, so dass die Rotation durch eine einzelne Winkelpositionsfunktion $\theta(t)$ beschrieben wird. Wir nehmen $\omega > 0$ für die gegen den Uhrzeigersinn gerichtete Rotation, die von der positiven Seite der $z$ Achse gesehen wird, und der **Winkelvektor** ist $\vec{\omega} = \omega\,\hat{k}$.

Wenn $\alpha$ konstant ist, halten die Gesetze der gleichmäßig beschleunigten rektilinearen Bewegung, für die wir uns auf das Thema Kinematik in einer Dimension beziehen, mit $\theta$ statt $x$:
$$
\omega = \omega_0 + \alpha t ,
\qquad
\theta = \theta_0 + \omega_0 t + \frac{1}{2}\alpha t^2 ,
\qquad
\omega^2 = \omega_0^2 + 2\alpha\,(\theta - \theta_0) .
$$
Eine Schleife, die mit $\alpha = 4{,}0\,\mathrm{rad/s^2}$ nach $5{,}0\,\mathrm{s}$ drehte $\omega = 20\,\mathrm{rad/s}$ und beschreibt den Winkel $\theta - \theta_0 = 50\,\mathrm{rad}$, d.h. $\dfrac{50}{2\pi} \approx 8{,}0$ Umdrehungen.
:::

:::teorema{#velocita-dei-punti titolo="Geschwindigkeit und Beschleunigung der Körperpunkte"}
$P$ sei ein Punkt des Körpers im Abstand $r$ von der Drehachse. Dann $P$ beschreibt einen Kreis von Radius $r$ und
$$
v = \omega r ,
\qquad
a_t = \alpha r ,
\qquad
a_c = \omega^2 r = \frac{v^2}{r} ,
$$
wobei $a_t$ die tangentiale Beschleunigung und $a_c$ die Zentripetalbeschleunigung ist, die in Richtung der Achse gerichtet ist. Die Formeln folgen aus denen der kreisförmigen Bewegung, behandelt in dem Thema auf Bewegung in der Ebene, weil der Bogen durch $P$ gereist ist $s = r\theta$. In Vektorform, mit dem Ursprung auf der Achse, $\vec{v} = \vec{\omega} \times \vec{r}$. Eine $0{,}20\,\mathrm{m}$-Scheibe, die bei $30\,\mathrm{rad/s}$ dreht, hat an der Kante $v = 6{,}0\,\mathrm{m/s}$ und $a_c = 180\,\mathrm{m/s^2}$.
:::

## Drehmoment und Drehimpuls

:::richiamo{titolo="Kreuzprodukt"}
Für zwei Vektoren $\vec{a}$ und $\vec{b}$, die den Winkel $\varphi$ bilden, ist das Kreuzprodukt $\vec{a} \times \vec{b}$ orthogonal zu beiden, hat den Betrag $ab\sin\varphi$ und die Richtung, die durch die rechte Regel gegeben wird; außerdem $\vec{b} \times \vec{a} = -\,\vec{a} \times \vec{b}$, und das Produkt von zwei parallelen Vektoren ist Null. Wir beziehen uns auf das Thema Vektoren in der Ebene und im Raum in Linear Algebra.
:::

:::definizione{#momento-di-una-forza titolo="Drehmoment einer Kraft"}
$\vec{F}$ sei eine Kraft, die an der Stelle $P$ angewandt werde und $O$ sei ein fester Punkt, der als *Referenzpunkt* bezeichnet wird. Der **Torque der Kraft** ist etwa $O$
$$
\vec{\tau}_O = \vec{r} \times \vec{F} ,
\qquad
\vec{r} = \overrightarrow{OP} .
$$
Die Stärke ist $\tau_O = rF\sin\varphi = F b$, wobei $\varphi$ der Winkel zwischen $\vec{r}$ und $\vec{F}$ und $b = r\sin\varphi$ ist der **-Lever-Arm**, das ist der Abstand von $O$ von der Handlungslinie der Kraft. Das Drehmoment wird in $\mathrm{N\cdot m}$ gemessen. Bei gleicher Stärke wächst der Moment mit dem Arm, und er ist null, wenn die Handlungsgeraden durch $O$ geht. Ein $0{,}25\,\mathrm{m}$ langer Schlüssel, der am Ende mit $40\,\mathrm{N}$ senkrecht zum Griff geschoben wird, erzeugt einen Moment von $10\,\mathrm{N\cdot m}$; mit der Kraft bei $30^\circ$ vom Griff ist der Moment $5{,}0\,\mathrm{N\cdot m}$.

Für einen um eine Achse $z$ kreisenden Körper zählt der **Axialmotor** $\tau_z = \hat{k} \cdot \vec{\tau}_O$, mit $O$ auf der Achse; er hängt nicht von der Position von $O$ auf der Achse ab, da er durch das Verschieben des Pols entlang der Achse $\vec{r}$ einen parallelen Vektor auf $\hat{k}$ umsetzt. Für eine Kraft in einer Ebene senkrecht zur Achse $\tau_z = \pm F b$ mit dem positiven Zeichen, wenn die Kraft dazu neigt, den Körper gegen den Uhrzeigersinn zu drehen.

::grafico{assi=0 uguale=1 linee="0.92,1.839 1.08,1.759 1.161,1.92" vettori="0,0,3,1,r;3,1,4.6,0.2,F" segmenti="0,0,1,2;1,2,3,1;3,1,4.5,1.5" punti="0,0,pieno,O;3,1,pieno,P" etichette="0.25,1.15,b;3.62,0.95,φ" xmin=-0.6 xmax=5.2 ymin=-0.6 ymax=2.6 titolo="Der Arm $b$ ist der Abstand von Pol $O$ von der Aktionsgeraden von $\vec{F}$, dann $b = r\sin\varphi$ und $\tau_O = F b$"}

:::

:::definizione{#momento-angolare titolo="Drehimpuls"}
Der **Drehimpuls** um den Bezugspunkt $O$ eines Teilchens der Masse $m$, Position $\vec{r}$ und Geschwindigkeit $\vec{v}$ ist
$$
\vec{L}_O = \vec{r} \times m\vec{v} = \vec{r} \times \vec{p} ,
$$
und es wird in $\mathrm{kg\cdot m^2/s}$ gemessen; der Drehimpuls eines Teilchensystems ist die Summe der Drehimpulse der einzelnen Teilchen. Für ein Teilchen in gleichmäßiger Kreisbewegung des Radius $r$, um das Zentrum, ist $\vec{r}$ senkrecht zu $\vec{v}$, also $L_O = m v r = m r^2 \omega$ und $\vec{L}_O$ ist entlang der Achse des Kreises gerichtet.
:::

::::teorema{#momento-angolare-asse-fisso titolo="Drehimpuls eines steifen Körpers in Drehung"}
Ein starrer Körper, aus Teilchen der Masse $m_i$, soll mit Winkelgeschwindigkeit $\omega$ um die feste Achse $z$ rotieren und $R_i$ den Abstand des $i$-ten Teilchens von der Achse sein. Dann ist die Komponente entlang der Achse des Drehimpulses, berechnet um einen Bezugspunkt auf der Achse,
$$
L_z = \Big( \sum_i m_i R_i^2 \Big)\,\omega .
$$
Der Koeffizient von $\omega$ hängt nur davon ab, wie die Masse um die Achse verteilt ist und ist das Trägheitsmoment des Körpers um die Achse. Zwei Massen von $0{,}50\,\mathrm{kg}$ an den Enden einer $0{,}60\,\mathrm{m}$ langen leichten Stange, die bei $4{,}0\,\mathrm{rad/s}$ um die senkrechte Achse durch den Mittelpunkt rotieren, haben $L_z = 2 \cdot 0{,}50 \cdot 0{,}30^2 \cdot 4{,}0 = 0{,}36\,\mathrm{kg\cdot m^2/s}$.

:::dimostrazione
Wir wählen den Referenzpunkt $O$ auf der Achse und schreiben die Position des $i$-ten Teilchens als $\vec{r}_i = \vec{R}_i + z_i\,\hat{k}$, mit $\vec{R}_i$ senkrecht zur Achse und der Stärke $R_i$. Das Teilchen beschreibt einen Kreis von Radius $R_i$, so dass seine Geschwindigkeit $\vec{v}_i$ senkrecht zu $\hat{k}$ und $\vec{R}_i$ ist und den Betrag $|\omega| R_i$ hat. Dann gilt
$$
\hat{k} \cdot (\vec{r}_i \times m_i\vec{v}_i) = \hat{k} \cdot (\vec{R}_i \times m_i\vec{v}_i) + z_i\,\hat{k} \cdot (\hat{k} \times m_i\vec{v}_i) .
$$
Der zweite Begriff ist Null, weil $\hat{k} \times m_i\vec{v}_i$ orthogonal bis $\hat{k}$ ist. Der Vektor $\vec{R}_i \times m_i\vec{v}_i$ ist parallel zu $\hat{k}$, da $\vec{R}_i$ und $\vec{v}_i$ senkrecht zur Achse sind und den Betrag $m_i R_i \cdot |\omega| R_i$ haben, da $\vec{R}_i$ und $\vec{v}_i$ orthogonal sind; seine Richtung ist die von $\hat{k}$ für $\omega > 0$ und die gegenüberliegende für $\omega < 0$. Der Beitrag des $i$-ten Teilchens zu $L_z$ beträgt $m_i R_i^2\,\omega$, und die Summe aller Teilchen, die wir erhalten, ergibt sich aus dem Anspruch.
:::
::::

::::teorema{#momento-della-forza-peso titolo="Moment der Gewichtskraft"}
In einem einheitlichen Gravitationsfeld entspricht das resultierende Drehmoment, etwa einem Bezugspunkt $O$, der Gewichte der einzelnen Teilchen eines Massekörpers $M$ dem Drehmoment des Gesamtgewichts $M\vec{g}$, das in der Mitte der Masse $C$ aufgebracht wird:
$$
\sum_i \vec{r}_i \times m_i\vec{g} = \vec{r}_C \times M\vec{g} .
$$
Aus diesem Grund wird der Schwerpunkt auch **Zentrum der Schwerkraft** genannt, und bei der Berechnung der Drehmomente wird das Gewicht als eine einzige Kraft behandelt, die bei $C$ angewendet wird; in einer einheitlichen Stange $C$ ist der Mittelpunkt.

:::dimostrazione
Der Vektor $\vec{g}$ ist für alle Teilchen gleich, so dass er rechts herausfaktoriert wird: $\sum_i \vec{r}_i \times m_i\vec{g} = \big( \sum_i m_i\vec{r}_i \big) \times \vec{g}$. Durch Definition des Massenschwerpunkts $\sum_i m_i\vec{r}_i = M\vec{r}_C$ und damit das Drehmoment $\vec{r}_C \times M\vec{g}$.
:::
::::

## Trägheitsmoment

:::definizione{#momento-di-inerzia titolo="Trägheitsmoment"}
Die **Moment der Trägheit** eines Partikelsystems um eine Achse ist
$$
I = \sum_i m_i R_i^2 ,
$$
wobei $R_i$ der Abstand von der Achse des Massenteilchens $m_i$ ist; bei einem Körper mit kontinuierlich verteilter Masse wird die Summe zum integralen $I = \displaystyle\int R^2\,dm$ über den ganzen Körper. Es wird im $\mathrm{kg\cdot m^2}$ gemessen. In Rotationen spielt sie die Rolle, die Masse in Verschiebungen spielt, weil sie im Drehimpuls $L_z = I\omega$ in der Bewegungsgleichung $\tau_z = I\alpha$ und in der kinetischen Energie $\dfrac{1}{2} I\omega^2$ erscheint. Sie hängt von der Achse ab und wächst je weiter die Masse von der Achse entfernt ist. Es ist **additiv**: das Trägheitsmoment eines zusammengesetzten Körpers ist die Summe der Teile seiner Teile um die gleiche Achse.
:::

:::richiamo{titolo="Begriffsbestimmung für ’Integral’"}
Für eine kontinuierliche Funktion $f$ auf $[a, b]$ ist der integrale $\displaystyle\int_a^b f(x)\,dx$ die Grenze der Summen $\sum_k f(x_k)\,\Delta x_k$, da die Breite der Intervalle $\Delta x_k$ auf Null neigt, und wenn $F$ eine Stammfunktion von $f$ ist, dann $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$. Siehe auch das Argument zur vollständigen Berechnung der Analyse 1.
:::

::::teorema{#momenti-di-inerzia-notevoli titolo="Trägheitsmomente homogener Körper"}
Die folgenden Trägheitsmomente der gleichmäßigen Körper der Masse $M$ halten.

- Dünne Stange der Länge $L$, senkrechte Achse durch die Mitte: $I = \dfrac{1}{12} M L^2$; senkrechte Achse durch ein Ende: $I = \dfrac{1}{3} M L^2$.
- Dünner Ring oder dünnwandiger Hohlzylinder mit Radius $R$, Symmetrieachse: $I = M R^2$.
- Scheiben- oder Festzylinder mit Radius $R$, Symmetrieachse: $I = \dfrac{1}{2} M R^2$.
- Festkugel mit Radius $R$, Achse durch die Mitte: $I = \dfrac{2}{5} M R^2$.

Eine $2{,}0\,\mathrm{kg}$-Scheibe und ein $0{,}10\,\mathrm{m}$-Radius haben $I = \dfrac{1}{2} \cdot 2{,}0 \cdot 0{,}10^2 = 0{,}010\,\mathrm{kg\cdot m^2}$-Ringe, während ein Ring mit derselben Masse und demselben Radius doppelt so viel Trägheit hat, weil seine ganze Masse in der maximalen Entfernung zur Achse liegt.

:::dimostrazione
Für die Stange nehmen wir die $x$ Achse entlang der Stange, mit dem Ursprung in der Mitte. Das Segment der Länge $dx$ hat die Masse $dm = \dfrac{M}{L}\,dx$ und ist im Abstand $|x|$ von der Achse, daher
$$
I = \int_{-\frac{L}{2}}^{\frac{L}{2}} x^2\,\frac{M}{L}\,dx = \frac{M}{L}\left[ \frac{x^3}{3} \right]_{-\frac{L}{2}}^{\frac{L}{2}} = \frac{M}{L} \cdot \frac{L^3}{12} = \frac{1}{12} M L^2 .
$$
Mit dem Ursprung an einem Ende erstreckt sich das Integral von $0$ bis $L$ und entspricht $\dfrac{M}{L} \cdot \dfrac{L^3}{3} = \dfrac{1}{3} M L^2$. Im Ring sind alle Punkte im Abstand $R$ von der Achse, also $I = \displaystyle\int R^2\,dm = R^2 \int dm = M R^2$. Die Scheibe wird in konzentrische Ringe mit Radius $r$ und $dr$ Dicke zerlegt, der Fläche $2\pi r\,dr$ und der Masse $dm = \dfrac{M}{\pi R^2}\,2\pi r\,dr$; durch das Ergebnis für den Ring trägt jeder $r^2\,dm$ bei, daher
$$
I = \int_0^R r^2 \cdot \frac{2M}{R^2}\,r\,dr = \frac{2M}{R^2} \cdot \frac{R^4}{4} = \frac{1}{2} M R^2 .
$$
Der feste Zylinder ist ein Stapel koaxialer Scheiben und hat daher das gleiche Trägheitsmoment. Die Kugel wird senkrecht zur Achse in Scheiben zerlegt: Die Scheibe in Höhe $z$ hat einen Radius von $\sqrt{R^2 - z^2}$ und Masse $dm = \rho\,\pi(R^2 - z^2)\,dz$, mit $\rho = \dfrac{3M}{4\pi R^3}$, und durch das Ergebnis für die Scheibe trägt sie $\dfrac{1}{2}(R^2 - z^2)\,dm$ bei. Also gilt
$$
I = \frac{\rho\pi}{2} \int_{-R}^{R} (R^2 - z^2)^2\,dz = \frac{\rho\pi}{2} \cdot \frac{16}{15} R^5 = \frac{2}{5} M R^2 .
$$
:::
::::

::::teorema{#teorema-di-steiner titolo="Steinerscher Satz"}
$I_C$ sei das Trägheitsmoment eines Massenkörpers $M$ um eine Achse durch das Zentrum der Masse $C$, und $I$ sei das Trägheitsmoment um eine Achse parallel zur ersten, im Abstand $d$ von ihr. Dann gilt
$$
I = I_C + M d^2 .
$$
Das Theorem reduziert die Berechnung von jeder Achse auf die eine über die parallele Achse durch das Zentrum der Masse und zeigt, dass letztere das minimale Trägheitsmoment zwischen den Achsen mit der gleichen Richtung hat. Für einen Stab, mit $d = \dfrac{L}{2}$, wir erholen $I = \dfrac{1}{12} M L^2 + \dfrac{1}{4} M L^2 = \dfrac{1}{3} M L^2$; für eine Scheibe, um die senkrechte Achse durch einen Punkt der Felge, $I = \dfrac{1}{2} M R^2 + M R^2 = \dfrac{3}{2} M R^2$.

::grafico{assi=0 uguale=1 poligoni="0,-0.15 6,-0.15 6,0.15 0,0.15" segmenti="0,-1,0,2.2;3,-1,3,2.2;0,1.5,3,1.5" punti="0,0,pieno,O;3,0,pieno,C" etichette="1.4,1.7,d;-0.6,-0.85,asse per O;3.1,-0.85,asse per C" xmin=-1.2 xmax=7 ymin=-1.2 ymax=2.5 titolo="Für ein Stab von $L$ Länge ist die Achse für den äußersten $O$ $d = \dfrac{L}{2}$ von der parallelen Achse für die Schwerpunkt $C$"}

:::dimostrazione
Wir wählen den Ursprung bei $C$, die $z$ Achse entlang der Achse durch $C$ und die $x$ Achse, so dass die zweite Achse durch den Punkt $(d, 0, 0)$ geht. Das Teilchen der Masse $m_i$ und der Koordinaten $(x_i, y_i, z_i)$ liegt im Abstand $\sqrt{x_i^2 + y_i^2}$ von der ersten Achse und $\sqrt{(x_i - d)^2 + y_i^2}$ von der zweiten. Also gilt
$$
\begin{aligned}
I &= \sum_i m_i \big[ (x_i - d)^2 + y_i^2 \big] \\[6pt]
&= \sum_i m_i (x_i^2 + y_i^2) - 2d \sum_i m_i x_i + d^2 \sum_i m_i .
\end{aligned}
$$
Der erste Term ist $I_C$ und der letzte $M d^2$. Der mittlere Begriff ist Null, weil $\sum_i m_i x_i = M x_C$ und das Zentrum der Masse ist am Ursprung, das heißt $x_C = 0$. Daher gilt $I = I_C + M d^2$.
:::
::::

## Drehimpulssatz und Drehbewegung

:::richiamo{titolo="Schwerpunktsatz"}
Das Zentrum der Masse eines Systems von Teilchen der Gesamtmasse $M$ bewegt sich wie ein Teilchen der Masse $M$, das nur der resultierenden äußeren Kräfte unterliegt: $M\vec{a}_C = \vec{R}^{(e)}$. Wir beziehen uns auf das Thema Systeme von Teilchen, Impuls und Kollisionen.
:::

::::teorema{#seconda-equazione-cardinale titolo="Drehimpulssatz"}
Betrachten Sie ein System von Teilchen in einem Trägheits-Rahmen, mit inneren Kräften, die die Teilchen paarweise entlang der Linie austauschen, die sie verbindet, und lassen Sie $O$ ein fester Bezugspunkt sein. Dann gilt
$$
\frac{d\vec{L}_O}{dt} = \vec{\tau}_O^{(e)} ,
$$
wobei $\vec{L}_O$ der Drehimpuls des Systems ist und $\vec{\tau}_O^{(e)}$ nur das resultierende Drehmoment der äußeren Kräfte ist. Die gleiche Gleichung gilt für den Bezugspunkt im Mittelpunkt der Masse, auch wenn sich letztere bewegt; die Überprüfung entfällt. Für einen starren Körper bestimmen die linearen und eckigen Impulsbalancen zusammen die Bewegung.

:::dimostrazione
$\vec{r}_i$ sei die Position des $i$-ten Teilchens gegenüber $O$; da $O$ fest ist, $\dfrac{d\vec{r}_i}{dt} = \vec{v}_i$. Differenzierung $\vec{L}_O = \sum_i \vec{r}_i \times m_i\vec{v}_i$ mit der Produktregel, die wir erhalten
$$
\frac{d\vec{L}_O}{dt} = \sum_i \vec{v}_i \times m_i\vec{v}_i + \sum_i \vec{r}_i \times m_i\vec{a}_i .
$$
Der erste Term ist Null, weil jeder Term das Kreuzprodukt von zwei parallelen Vektoren ist. Durch Newtons zweites Gesetz $m_i\vec{a}_i = \vec{F}_i^{(e)} + \sum_{j \neq i} \vec{F}_{ij}$, wo $\vec{F}_{ij}$ die Kraft ist, die von Teilchen $j$ auf Teilchen $i$ ausgeübt wird. Die inneren Kräfte erscheinen in Paaren und durch Newtons drittes Gesetz $\vec{F}_{ji} = -\vec{F}_{ij}$, daher
$$
\vec{r}_i \times \vec{F}_{ij} + \vec{r}_j \times \vec{F}_{ji} = (\vec{r}_i - \vec{r}_j) \times \vec{F}_{ij} = \vec{0} ,
$$
da $\vec{F}_{ij}$ parallel zu $\vec{r}_i - \vec{r}_j$ liegt. Deshalb bleibt es $\dfrac{d\vec{L}_O}{dt} = \sum_i \vec{r}_i \times \vec{F}_i^{(e)} = \vec{\tau}_O^{(e)}$.
:::
::::

::::teorema{#equazione-rotazione-asse-fisso titolo="Die Drehzahl der Drehbewegung um eine feste Achse"}
Ein starrer Körper soll sich um eine reibungslose Festachse $z$ drehen und $I$ sein Trägheitsmoment um die Achse sein. Dann gilt
$$
\tau_z = I\alpha ,
$$
wobei $\tau_z$ das axiale Drehmoment der äußeren Kräfte ist, die nicht die von der Achse ausgeübten Reaktionskräfte sind. Es ist das Rotationsanalog von Newtons zweitem Gesetz $F = ma$. Für eine Schleifscheibe mit $I = 0{,}20\,\mathrm{kg\cdot m^2}$ ergibt ein Drehmoment von $1{,}0\,\mathrm{N\cdot m}$ $\alpha = 5{,}0\,\mathrm{rad/s^2}$.

:::dimostrazione
Wir nehmen einen Referenzpunkt $O$ auf der Achse und projizieren den **angularen Impulsausgleich** auf den Einheitsvektor $\hat{k}$, der konstant ist; wir erhalten $\dfrac{dL_z}{dt} = \tau_z^{(e)}$. Vom Ausdruck für den Drehimpuls eines rotierenden starren Körpers haben wir $L_z = I\omega$, und $I$ ist konstant, weil sich die Abstände der Punkte von der Achse nicht ändern, also $\dfrac{dL_z}{dt} = I\,\dfrac{d\omega}{dt} = I\alpha$. Eine Reibungsfreie Achse übt Kräfte aus, die an den Punkten der Achse angebracht sind; für diese $\vec{r} = z\,\hat{k}$ und $\hat{k} \cdot (z\,\hat{k} \times \vec{F}) = 0$, weil $\hat{k} \times \vec{F}$ bei $\hat{k}$ orthogonal ist. Die von der Achse ausgeübten Reaktionskräfte haben daher ein Null-axial-Drehmoment und $\tau_z^{(e)}$ reduziert sich auf das Drehmoment der anderen Kräfte.
:::
::::

:::esempio{titolo="Block an einer Kreisscheibe gehängt"}
Eine homogene Scheibenmasse $M = 3{,}0\,\mathrm{kg}$ und Radius $R = 0{,}10\,\mathrm{m}$ dreht sich ohne Reibung um ihre eigene Achse, horizontal. Eine unausdehnbare Schnur von vernachlässigbarer Masse, um den Rand gewickelt, stützt einen Block von Masse $m = 0{,}50\,\mathrm{kg}$. Die Saite rutscht nicht auf die Scheibe, so dass die Beschleunigung des Blocks gleich der tangentialen Beschleunigung der Felge ist, $a = \alpha R$. Newtons zweites Gesetz für den Block, die Gleichung der Rotationsbewegung für die Scheibe und die Bedingung auf der Saite bilden das System
$$
\begin{cases}
m g - T = m a \\[4pt]
T R = \dfrac{1}{2} M R^2\,\alpha \\[4pt]
a = \alpha R
\end{cases}
$$
Von den letzten beiden Gleichungen $T = \dfrac{1}{2} M a$, und die Substitution in die erste
$$
a = \frac{m g}{m + \dfrac{1}{2} M} = \frac{0{,}50 \cdot 9{,}81}{0{,}50 + 1{,}5}\,\mathrm{m/s^2} = 2{,}45\,\mathrm{m/s^2} ,
\qquad
T = \frac{1}{2} M a = 3{,}68\,\mathrm{N} .
$$
Die Spannung ist kleiner als das Gewicht $m g = 4{,}91\,\mathrm{N}$, also $a < g$.

::grafico{assi=0 uguale=1 poligoni="1,0 0.985,0.174 0.94,0.342 0.866,0.5 0.766,0.643 0.643,0.766 0.5,0.866 0.342,0.94 0.174,0.985 0,1 -0.174,0.985 -0.342,0.94 -0.5,0.866 -0.643,0.766 -0.766,0.643 -0.866,0.5 -0.94,0.342 -0.985,0.174 -1,0 -0.985,-0.174 -0.94,-0.342 -0.866,-0.5 -0.766,-0.643 -0.643,-0.766 -0.5,-0.866 -0.342,-0.94 -0.174,-0.985 0,-1 0.174,-0.985 0.342,-0.94 0.5,-0.866 0.643,-0.766 0.766,-0.643 0.866,-0.5 0.94,-0.342 0.985,-0.174;0.65,-3.1 1.35,-3.1 1.35,-2.3 0.65,-2.3" linee="1,0 1,-2.3;-1.4,1.4 1.4,1.4;0,0 0,1.4" vettori="1,0,1,-0.9,T;1,-2.3,1,-1.4,T;1,-2.7,1,-3.9,mg" punti="0,0,pieno" etichette="-0.35,-0.45,M;1.5,-2.85,m" xmin=-2.8 xmax=3.2 ymin=-4.1 ymax=1.6 titolo="Der Faden übt Spannung $\vec{T}$ nach unten auf dem Rand der Scheibe und nach oben auf dem Block aus"}

:::

:::osservazione{#pendolo-fisico titolo="Physikalisches Pendel"}
Ein **körperlicher Pendel** ist ein starrer Körper, der in einer vertikalen Ebene um eine feste,  Reibungsfreie horizontale Achse schwingt, die nicht durch die Massemitte verläuft. $d$ sei der Abstand des Schwerpunkts $C$ zur Achse, $I_O$ das Trägheitsmoment um die Achse und $\theta$ der Winkel zwischen $OC$ und der Vertikalen. Das Gewicht, bei $C$ angewendet, hat Hebelarm $d\sin\theta$ und neigt dazu, den Körper zurück in Richtung $\theta = 0$, so dass die Gleichung der Rotationsbewegung gibt
$$
I_O\,\frac{d^2\theta}{dt^2} = -M g d\sin\theta .
$$
Bei kleinen Schwingungen $\sin\theta \approx \theta$ und die Gleichung wird die der harmonischen Bewegung mit Kreisfrequenz $\omega_0 = \sqrt{\dfrac{M g d}{I_O}}$, für die wir uns auf das Thema über Schwingungen und harmonische Bewegung beziehen. Für einen Stab der Länge $L = 1{,}0\,\mathrm{m}$, der von einem Ende, $d = \dfrac{L}{2}$ und $I_O = \dfrac{1}{3} M L^2$, suspendiert wird, so ist die Periode der kleinen Schwingungen $T_0 = 2\pi\sqrt{\dfrac{2L}{3g}} = 1{,}64\,\mathrm{s}$.

::grafico{assi=0 uguale=1 poligoni="0.104,0.06 2.104,-3.404 1.896,-3.524 -0.104,-0.06" linee="-0.6,0 0.6,0" segmenti="0,0,0,-3.8;0,-1.732,1,-1.732" vettori="1,-1.732,1,-3.332,Mg" punti="0,0,pieno,O;1,-1.732,pieno,C" etichette="0.12,-1.05,θ;0.85,-0.6,d" xmin=-1.6 xmax=3.2 ymin=-4 ymax=0.6 titolo="Das Gewicht in $C$ hat Arm $d\sin\theta$ im Vergleich zu Stift $O$ und Moment $-M g d\sin\theta$"}

:::

## Energie bei Drehbewegungen

::::teorema{#energia-cinetica-di-rotazione titolo="Rotationsenergie"}
Die kinetische Energie eines starren Körpers, der mit Winkelgeschwindigkeit $\omega$ um eine feste Achse rotiert, um die es Trägheitsmoment $I$ hat, ist
$$
K = \frac{1}{2} I\omega^2 .
$$
Ein $I = 4{,}0\,\mathrm{kg\cdot m^2}$-Flügel, der bei $100\,\mathrm{rad/s}$ dreht, hat eine kinetische Energie $K = 2{,}0 \cdot 10^4\,\mathrm{J}$.

:::dimostrazione
Das Teilchen der Masse $m_i$ im Abstand $R_i$ von der Achse hat also Geschwindigkeit $v_i = |\omega| R_i$,
$$
K = \sum_i \frac{1}{2} m_i v_i^2 = \frac{1}{2} \Big( \sum_i m_i R_i^2 \Big)\,\omega^2 = \frac{1}{2} I\omega^2 .
$$
:::
::::

::::teorema{#lavoro-e-potenza-rotazione titolo="Arbeit und Leistung in Drehungen"}
Ein starrer Körper soll um eine feste Achse drehen und $\tau_z$ das axiale Drehmoment einer Kraft sein, die auf den Körper aufgebracht wird. Wenn der Körper um den Winkel $d\theta$ dreht, bewirkt die Kraft die Arbeit $dW = \tau_z\,d\theta$, die mit $W$ bezeichnet wird, um sie vom Drehimpuls $L$ zu unterscheiden, und ihre Kraft ist
$$
P = \tau_z\,\omega .
$$
In einer Rotation von $\theta_1$ bis $\theta_2$ beträgt die Arbeit $W = \displaystyle\int_{\theta_1}^{\theta_2} \tau_z\,d\theta$, was für ein konstantes Drehmoment $\tau_z\,(\theta_2 - \theta_1)$ entspricht. Ist die Achse reibungslos, so entspricht die Arbeit aller angewandten Kräfte der Veränderung der rotationskinetischen Energie,
$$
W = \frac{1}{2} I\omega_2^2 - \frac{1}{2} I\omega_1^2 ,
$$
Das ist der Arbeitssatz, der im Thema Arbeit und Energie behandelt wird. Ein Motor, der $12\,\mathrm{N\cdot m}$ auf einen bei $100\,\mathrm{rad/s}$ drehenden Baum aufsetzt, hat eine Leistung von $1{,}2\,\mathrm{kW}$.

:::dimostrazione
Der Wendepunkt der Kraft, im Abstand $R$ von der Achse, bewegt den Bogen $ds = R\,d\theta$ entlang der Tangente zu seinem Kreis. Die radialen und axialen Komponenten der Kraft sind senkrecht zur Verschiebung und arbeiten nicht, also $dW = F_t\,R\,d\theta$, wo $F_t$ die tangentielle Komponente ist, positiv in die Richtung, in die $\theta$ steigt. Die gleichen beiden Komponenten haben Null-axiales Drehmoment, daher $\tau_z = F_t R$ und $dW = \tau_z\,d\theta$; dividiert durch $dt$ erhalten wir $P = \tau_z\,\dfrac{d\theta}{dt} = \tau_z\,\omega$. Für die letzte Gleichheit summieren wir über alle Kräfte und verwenden die Gleichung der Rotationsbewegung $\tau_z = I\,\dfrac{d\omega}{dt}$:
$$
\tau_z\,d\theta = I\,\frac{d\omega}{dt}\,\omega\,dt = I\omega\,d\omega ,
$$
und Integration von $\omega_1$ bis $\omega_2$ erhalten wir $W = \dfrac{1}{2} I\omega_2^2 - \dfrac{1}{2} I\omega_1^2$.
:::
::::

:::richiamo{titolo="Satz von König"}
Die kinetische Energie eines Teilchensystems der Gesamtmasse $M$ ist die Summe der kinetischen Energie des Massenschwerpunkts und der kinetischen Energie $K'$ der Bewegung im Verhältnis zum Massenschwerpunkt: $K = \dfrac{1}{2} M v_C^2 + K'$. Wir beziehen uns auf das Thema Systeme von Teilchen, Impuls und Kollisionen.
:::

::::teorema{#energia-cinetica-corpo-rigido titolo="Kinetische Energie eines starren Körpers"}
Ein starrer Körper der Masse $M$, dessen Zentrum der Masse $C$ die Geschwindigkeit $v_C$ hat, soll mit der Winkelgeschwindigkeit $\omega$ um eine Achse durch $C$ der festen Richtung drehen, um die es Trägheitsmoment $I_C$ hat. Dann gilt
$$
K = \frac{1}{2} M v_C^2 + \frac{1}{2} I_C\,\omega^2 .
$$
Die Formel gilt auch, wenn kein Punkt des Körpers bleibt in Ruhe, wie beim Rollen.

:::dimostrazione
In dem Rahmen, der mit der Mitte der Masse übersetzt, wird die Achse durch $C$ fixiert und der Körper dreht sich um sie mit Winkelgeschwindigkeit $\omega$. Mit dem Ausdruck für die Rotationsenergie finden wir daher, dass die kinetische Energie der Bewegung relativ zum Zentrum der Masse $K' = \dfrac{1}{2} I_C\,\omega^2$ ist, und **Königs Satz** gibt den Anspruch.
:::
::::

::::teorema{#energia-potenziale-corpo-rigido titolo="Gravitationspotential eines starren Körpers"}
In einem gleichmäßigen Gravitationsfeld, mit der $z$ Achse vertikal und nach oben zeigend, ist die potentielle Energie eines Körpers von Masse $M$
$$
U = M g z_C ,
$$
wobei $z_C$ die Höhe des Massenschwerpunkts ist. Ein Stab von $2{,}0\,\mathrm{kg}$, die die Massemitte von $0{,}50\,\mathrm{m}$ erhöht seine potenzielle Energie um $2{,}0 \cdot 9{,}81 \cdot 0{,}50\,\mathrm{J} = 9{,}81\,\mathrm{J}$.

:::dimostrazione
Die potentiellen Energien der einzelnen Teilchen zusammenzufassen, erhalten wir $U = \sum_i m_i g z_i = g\sum_i m_i z_i = M g z_C$, weil wir durch Definition des Massenschwerpunkts $\sum_i m_i z_i = M z_C$ erhalten.
:::
::::

:::osservazione{#conservazione-energia-corpo-rigido titolo="Erhaltung der mechanischen Energie"}
Wenn die Kräfte, die arbeiten, konservativ sind und die Zwänge ideal sind, wird die mechanische Energie $K + U$ eines starren Körpers konserviert. Eine feste, drehfreie Achse und der reine Rollkontakt sind ideale Einschränkungen, da ihre Reaktionen an festen Stellen angewendet werden und somit keine Arbeit verrichten. Die Erhaltung der Energie gibt dann die Winkelgeschwindigkeit als Funktion der Position, ohne die Beschleunigungen zu berechnen.
:::

:::esempio{titolo="Stange, die um ein Extrem kreist"}
Eine homogene Stange mit einer Länge von $L = 1{,}2\,\mathrm{m}$, die ohne Reibung an einem Extrem kreist, wird horizontal still gelassen. Wenn es durch die Vertikale geht, ist das Zentrum der Masse um $\dfrac{L}{2}$ herabgestiegen, so dass die Erhaltung der Energie gibt
$$
M g\,\frac{L}{2} = \frac{1}{2} \cdot \frac{1}{3} M L^2\,\omega^2
\quad\Longrightarrow\quad
\omega = \sqrt{\frac{3g}{L}} = 4{,}95\,\mathrm{rad/s} .
$$
Das freie Ende hat die Geschwindigkeit $v = \omega L = \sqrt{3gL} = 5{,}94\,\mathrm{m/s}$, größer als die Geschwindigkeit $\sqrt{2gL} = 4{,}85\,\mathrm{m/s}$ eines Steins, der frei von derselben Höhe fällt.
:::

## Drehimpulserhaltung

::::teorema{#conservazione-momento-angolare titolo="Drehimpulserhaltung"}
Wenn das resultierende Drehmoment der äußeren Kräfte um einen festen Bezugspunkt $O$ Null ist, ist der Drehimpuls $\vec{L}_O$ des Systems konstant. Wenn nur der Teil des Drehmoments entlang einer festen Achse $z$ Null ist, bleibt $L_z$ erhalten; für ein System, das um die Achse dreht und ändert seine eigene Trägheitsmoment, durch Bewegung von Massen, haben wir
$$
I_1\,\omega_1 = I_2\,\omega_2 .
$$
Kräfte mit Null-Axialmoment sind beispielsweise das Gewicht, wenn es parallel zur Achse ist und die Reaktionskräfte, die von einer reibungslosen Achse ausgeübt werden. Aus $I_1\,\omega_1 = I_2\,\omega_2$ folgt, dass ein System, das sein eigenes Trägheitsmoment reduziert, schneller rotiert.

:::dimostrazione
Durch die **Drehimpulsbilanz** $\dfrac{d\vec{L}_O}{dt} = \vec{\tau}_O^{(e)}$. Wenn $\vec{\tau}_O^{(e)} = \vec{0}$ in jedem Augenblick, ist die Ableitung von $\vec{L}_O$ Null, und daher $\vec{L}_O$ ist konstant. Wenn es nichts ist, dann wird $\tau_z^{(e)}$, wenn man auf die konstante Richtung $\hat{k}$ projiziert, dann $\dfrac{dL_z}{dt} = 0$, also $L_z$ ist konstant. Für ein System, das sich in jedem Augenblick starr um die Achse dreht, $L_z = I\omega$, wie für den Drehimpuls eines rotierenden starren Körpers, und ab $L_z$ Konstante folgt es diesem $I_1\omega_1 = I_2\omega_2$.
:::
::::

:::esempio{titolo="Schlittschuhmacherin, die ihre Arme schließt"}
Eine Schlittschuhmaschine dreht sich mit $\omega_1 = 2{,}0\,\mathrm{rad/s}$ und Trägheitsmoment $I_1 = 3{,}0\,\mathrm{kg\cdot m^2}$ in Bezug auf die vertikale Achse auf sich selbst; die Arme schließend bringt sie zu $I_2 = 1{,}2\,\mathrm{kg\cdot m^2}$. Die Reibung der Schlittschuhe ist vernachlässigbar, und das Gewicht und die Reaktionskraft des Eises sind parallel zur Achse, so dass ihr axiales Drehmoment Null und $L_z$ erhalten bleibt:
$$
\omega_2 = \frac{I_1}{I_2}\,\omega_1 = \frac{3{,}0}{1{,}2} \cdot 2{,}0\,\mathrm{rad/s} = 5{,}0\,\mathrm{rad/s} .
$$
Die kinetische Energie reicht von $\dfrac{1}{2} I_1\omega_1^2 = 6{,}0\,\mathrm{J}$ bis $\dfrac{1}{2} I_2\omega_2^2 = 15\,\mathrm{J}$. Die Zunahme von $9{,}0\,\mathrm{J}$ ist die Arbeit der Armmuskulatur, die interne Kräfte ausübt; ihr Gesamtdrehmoment beträgt Null, so dass sie $L_z$ unverändert lassen, während ihre Arbeit die kinetische Energie verändert.
:::

:::osservazione{#urti-con-asse-fisso titolo="Geschrei mit einem Körper gebunden an eine Achse"}
Wenn eine Kugel einen starren, geflochtenen Körper anprallt, übt die Achse eine impulsive Reaktion aus, d.h. eine sehr intensive Kraft für eine sehr kurze Zeit, die die Menge des Bewegungsapparats verändert; die Menge des Bewegungs, so dass *nicht* erhalten bleibt. Die Reaktionskraft wird jedoch auf die Achse aufgebracht und hat ein Null-axiales Drehmoment, während das Gewicht ein endliches Drehmoment hat und in der kurzen Zeit der Kollision eine vernachlässigbare Veränderung bewirkt. Daher wird der Drehimpuls um die Achse konserviert. Für ein Geschosse der Masse $m$ und der Geschwindigkeit $v_0$ senkrecht zur Achse, mit einer Wirklinie im Abstand $d$ von der Achse, die sich in einem Körper im Ruhezustand mit Trägheitsmoment $I_O$ einbettet,
$$
m v_0 d = \left( I_O + m d^2 \right) \omega .
$$
Der Stoß ist unelastisch, so dass kinetische Energie während des Zusammenstoßes nicht konserviert wird; die anschließende Bewegung wird mit der Erhaltung der mechanischen Energie untersucht.
:::

## Rollen ohne Gleiten

:::definizione{#rotolamento-puro titolo="Rollen ohne Gleiten"}
Ein runder Körper mit Radius $R$ (Rad, Zylinder, Kugel), der sich auf einer festen Oberfläche bewegt, ist in **Roll** oder rollt ohne zu kriechen, wenn der Punkt des Körpers in Kontakt mit der Oberfläche Geschwindigkeit nichts in jedem Moment hat. Die Geschwindigkeit eines Punktes ist die Summe der Geschwindigkeit $\vec{v}_C$ des Zentrums und der Geschwindigkeit $\vec{\omega} \times \vec{r}\,'$ der Rotation um das Zentrum; am Kontaktpunkt haben die beiden Geschwindigkeiten entgegengesetzte Richtungen, so dass die Bedingung äquivalent zu
$$
v_C = \omega R ,
\qquad
a_C = \alpha R ,
$$
die zweite Gleichheit durch Unterscheidung der ersten. Der höchste Punkt hat die Geschwindigkeit $2 v_C$, und in jedem Augenblick dreht sich der Körper um den Kontaktpunkt $P$, wobei die Geschwindigkeit jedes Punktes proportional zu seinem Abstand von $P$ ist. In einer Umdrehung rückt das Zentrum bis $2\pi R$ vor.

::grafico{assi=0 uguale=1 poligoni="4,1 3.985,1.174 3.94,1.342 3.866,1.5 3.766,1.643 3.643,1.766 3.5,1.866 3.342,1.94 3.174,1.985 3,2 2.826,1.985 2.658,1.94 2.5,1.866 2.357,1.766 2.234,1.643 2.134,1.5 2.06,1.342 2.015,1.174 2,1 2.015,0.826 2.06,0.658 2.134,0.5 2.234,0.357 2.357,0.234 2.5,0.134 2.658,0.06 2.826,0.015 3,0 3.174,0.015 3.342,0.06 3.5,0.134 3.643,0.234 3.766,0.357 3.866,0.5 3.94,0.658 3.985,0.826" linee="-0.3,0 6,0" vettori="3,1,4.2,1,v;3,2,5.4,2,2v;2,1,3.2,2.2" segmenti="3,0,3,2;3,0,5.4,2;3,0,2,1" punti="3,0,pieno,P;3,1,pieno,C" xmin=-0.5 xmax=6 ymin=-0.6 ymax=2.8 titolo="Beim reinen Rollen ist der Kontaktpunkt $P$ still, das Zentrum hat $v_C = \omega R$ Geschwindigkeit und der höchste Punkt $2 v_C$"}

:::

::::teorema{#energia-cinetica-rotolamento titolo="Kinetische Energie im reinen Rollen"}
Lassen Sie einen Körper von Masse $M$ und Radius $R$, mit Trägheitsmoment $I_C$ um die Achse durch die Mitte, rollen ohne zu rutschen mit Geschwindigkeit der Mitte $v_C$. Dann gilt
$$
K = \frac{1}{2}\left( M + \frac{I_C}{R^2} \right) v_C^2 .
$$
Für einen Festzylinder $K = \dfrac{3}{4} M v_C^2$, für eine Festkugel $K = \dfrac{7}{10} M v_C^2$, für einen Ring $K = M v_C^2$, so dass für gleiche Masse und Geschwindigkeit der Körper mit der Masse weiter von der Achse hat mehr Energie.

:::dimostrazione
Aus dem Ausdruck für die **kinetische Energie eines starren Körpers** haben wir $K = \dfrac{1}{2} M v_C^2 + \dfrac{1}{2} I_C\,\omega^2$, und im Rollen ohne zu rutschen $\omega = \dfrac{v_C}{R}$; Ersatz erhalten wir den Anspruch. Das gleiche Ergebnis ergibt sich, indem man die Bewegung als Rotation um den Kontaktpunkt $P$ betrachtet, wobei das Trägheitsmoment $I_P = I_C + M R^2$ durch das **parallel-Achsen-Theorem**:
$$
K = \frac{1}{2} I_P\,\omega^2 = \frac{1}{2}\left( I_C + M R^2 \right) \frac{v_C^2}{R^2} .
$$
:::
::::

::::teorema{#rotolamento-piano-inclinato titolo="Drehen auf einer geneigten Ebene"}
Ein Körper mit einer Masse von $M$ und Radius $R$, mit Trägheitsmoment $I_C = k M R^2$ im Vergleich zur Achse für die Mitte, rollt ohne zu kriechen entlang einer geneigten Ebene eines Winkels $\beta$, mit $\beta$, weil in diesem Thema $\alpha$ die Beschleunigung Winkel ist. Dann sind die Beschleunigung der Mitte und die Haftreibungskraft
$$
a_C = \frac{g\sin\beta}{1 + k} ,
\qquad
f = \frac{k}{1 + k}\,M g\sin\beta ,
$$
und Rollen ohne Rutschen ist nur möglich, wenn der Koeffizient der Haftreibung $\mu_s \geq \dfrac{k}{1 + k}\tan\beta$ erfüllt. Der Koeffizient $k$ entspricht $\dfrac{2}{5}$ für die Vollkugel, $\dfrac{1}{2}$ für den Festkörperzylinder und $1$ für den Ring, so dass die Beschleunigungen $\dfrac{5}{7} g\sin\beta$, $\dfrac{2}{3} g\sin\beta$ und $\dfrac{1}{2} g\sin\beta$ betragen. Sie sind kleiner als die Beschleunigung $g\sin\beta$ eines drehungsfreien Blocks und hängen weder von der Masse noch vom Radius ab, daher kommt die Kugel auf derselben Ebene vor dem Zylinder und dem Zylinder vor dem Ring an.

::grafico{assi=0 uguale=1 poligoni="0,0 5.196,0 0,3;3.5,2.711 3.485,2.885 3.44,3.053 3.366,3.211 3.266,3.354 3.143,3.477 3,3.577 2.842,3.651 2.674,3.696 2.5,3.711 2.326,3.696 2.158,3.651 2,3.577 1.857,3.477 1.734,3.354 1.634,3.211 1.56,3.053 1.515,2.885 1.5,2.711 1.515,2.537 1.56,2.369 1.634,2.211 1.734,2.068 1.857,1.945 2,1.845 2.158,1.771 2.326,1.726 2.5,1.711 2.674,1.726 2.842,1.771 3,1.845 3.143,1.945 3.266,2.068 3.366,2.211 3.44,2.369 3.485,2.537" vettori="2.5,2.711,2.5,0.711,Mg;2,1.845,2.425,2.581,N;2,1.845,1.567,2.095,f" punti="2.5,2.711,pieno,C" riferimento="4.2,3.2,-30,1.0,x,y" etichette="4.25,0.12,β" xmin=-0.5 xmax=5.8 ymin=-0.5 ymax=4.3 titolo="Auf dem rollenden Körper wirken das Gewicht in $C$, die normale Reaktion $\vec{N}$ und die Haftreibung $\vec{f}$ an der Berührungsstelle"}

:::dimostrazione
Wir orientieren die $x$ Achse entlang der Ebene, nach unten. Der Körper wird durch das Gewicht $M\vec{g}$, das bei $C$ aufgetragen wird, und an der Kontaktstelle durch die Normalkraft $\vec{N}$ und die Haftreibung $\vec{f}$, die angenommen wird, dass sie die Ebene aufzeigen, beeinflusst. Die lineare Impulsbalance entlang der Ebene, die Drehimpulsbilanz um die Mitte der Masse, mit der Drehrichtung, die mit dem Abstieg übereinstimmt, und der Rollzustand bilden das System
$$
\begin{cases}
M g\sin\beta - f = M a_C \\[4pt]
f R = k M R^2\,\alpha \\[4pt]
a_C = \alpha R
\end{cases}
$$
Das Gewicht und die Normalkraft erscheinen in der zweiten Gleichung nicht, da das Gewicht bei $C$ angewendet wird und die Handlungslinie der Normalkraft durch $C$ verläuft. Von der zweiten und dritten Gleichung $f = k M a_C$, und substituierend in die erste $M g\sin\beta = (1 + k) M a_C$, von denen $a_C$ und $f$ folgen; seit $f > 0$, die angenommene Richtung ist die richtige. Die Beschleunigung ist senkrecht zur Ebene Null, also $N = M g\cos\beta$. Statische Reibung erfüllt $f \leq \mu_s N$, das heißt $\dfrac{k}{1 + k}\,M g\sin\beta \leq \mu_s M g\cos\beta$, was der Bedingung auf $\mu_s$ entspricht.
:::
::::

:::osservazione{#attrito-nel-rotolamento titolo="Reibung und Energie im Rollen"}
Beim reinen Rollen ist die Reibkraft statisch und wirkt auf den Berührungspunkt, der Geschwindigkeit nichts hat; seine Leistung $\vec{f} \cdot \vec{v}_P$ ist also nichts, und die Reibung *nicht* erfüllt Arbeit. Deshalb wird mechanische Energie konserviert, und für einen Körper, der von der Ruhe beginnt und durch einen Höhenunterschied $h$ absteigt
$$
M g h = \frac{1}{2}\left( M + \frac{I_C}{R^2} \right) v_C^2
\quad\Longrightarrow\quad
v_C = \sqrt{\frac{2 g h}{1 + k}} .
$$
Es ist dennoch eine Reibung notwendig, weil sein Drehmoment um die Mitte die Winkelgeschwindigkeit erhöht; auf der glatten Ebene würde der Körper von der Ruhe ausgehend ohne Drehen rutschen, mit $v_C = \sqrt{2 g h}$.
:::

## Statisches Gleichgewicht eines starren Körpers

::::teorema{#condizioni-di-equilibrio titolo="Steife Körperbalance Bedingungen"}
Ein ursprünglich steifer Körper bleibt ruhig, wenn und nur wenn das Ergebnis der äußeren Kräfte und ihr resultierender Moment im Vergleich zu einem Pol $O$ null sind:
$$
\begin{cases}
\vec{R}^{(e)} = \vec{0} \\[4pt]
\vec{\tau}_O^{(e)} = \vec{0}
\end{cases}
$$
Bei allen Kräften in einer $xy$-Ebene reduziert das System auf drei skalare Gleichungen, $R_x = 0$, $R_y = 0$ und $\tau_z = 0$, die höchstens drei Unbekannte, z.B. die Zwangskräfte, bestimmen. Die zweite Bedingung verhindert, dass sich der Körper dreht; z.B. haben zwei entgegengesetzte Kräfte auf unterschiedlichen Handlungslinien Nullresultanten, sie bilden aber ein **Paar** mit einem Drehmoment von nicht Null.

:::dimostrazione
Wenn der Körper in Ruhe bleibt, sind der Impuls und der Drehimpuls in jedem Augenblick Null, und ebenso ihre Ableitungen; durch die linearen und Drehimpuls-Balancen $\vec{R}^{(e)} = M\vec{a}_C = \vec{0}$ und $\vec{\tau}_O^{(e)} = \dfrac{d\vec{L}_O}{dt} = \vec{0}$. Umgekehrt sollen die beiden Bedingungen erfüllt sein. Durch das lineare Impulsgleichgewicht bleibt das Zentrum der Masse, zunächst in Ruhe, in Ruhe. Das Drehmoment um das Zentrum der Masse beträgt $\vec{\tau}_C^{(e)} = \vec{\tau}_O^{(e)} + \overrightarrow{CO} \times \vec{R}^{(e)} = \vec{0}$, also bleibt durch die Drehimpuls-Gleichung um das Zentrum der Masse der Drehimpuls, zunächst Null, Null. Für einen starren Körper ist der Drehimpuls um die Mitte der Masse nur Null, wenn der Körper nicht rotiert, daher bleibt der Körper in Ruhe.
:::
::::

:::osservazione{#scelta-del-polo titolo="Polauswahl"}
Wenn das Ergebnis der Kräfte Null ist, ist das resultierende Drehmoment bei jedem Bezugspunkt gleich. Tatsächlich geht die Bezugnahme auf die Referenznummer $O$ auf die Referenznummer $O'$ über,
$$
\vec{\tau}_{O'} = \sum_i \big( \overrightarrow{O'O} + \overrightarrow{OP_i} \big) \times \vec{F}_i = \overrightarrow{O'O} \times \vec{R} + \vec{\tau}_O ,
$$
und der erste Term ist Null, wenn $\vec{R} = \vec{0}$. In Statikübungen wird daher der Bezugspunkt gewählt, wo eine unbekannte Kraft angewendet wird, weil das Drehmoment dieser Kraft gleich Null ist und die Drehmomentgleichung eine unbekannte weniger enthält.
:::

:::definizione{#leva titolo="Hebel"}
Eine **Hebel** ist ein starrer Körper, gewöhnlich eine Stange, frei, um einen festen Punkt zu drehen, der als Drehpunkt bezeichnet wird, auf dem eine $\vec{F}_1$ starke Kraft und eine $\vec{F}_2$ Antriebskraft mit $b_1$ und $b_2$ Armen im Vergleich zum Drehpunkt wirken. Die Vernachlässigung des Gewichtes des Hebels, die Balance der Drehmomente um das Fulcrum gibt die **Gesetz des Hebels**
$$
F_2\,b_2 = F_1\,b_1 ,
$$
während die vom Fulcrum ausgeübte Reaktionskraft das Ergebnis ausgleicht. Um einen Felsblock zu heben, der mit $600\,\mathrm{N}$ auf einen Brecher drückt, mit einem Lastarm von $0{,}30\,\mathrm{m}$ und einem Kraftarm von $0{,}90\,\mathrm{m}$, genügt eine Kraft von $200\,\mathrm{N}$.

::grafico{assi=0 uguale=1 poligoni="-1.2,1.5 3.2,1.5 3.2,1.7 -1.2,1.7;-0.45,0 0.45,0 0,1.5" linee="-1,0 1,0" vettori="-1,3.4,-1,1.72,F₁;3,2.28,3,1.72,F₂" segmenti="-1,1.5,-1,1.1;3,1.5,3,1.1;-1,1.1,0,1.1;0,1.1,3,1.1" etichette="-0.65,0.75,b₁;1.4,0.75,b₂" xmin=-1.8 xmax=3.8 ymin=-0.4 ymax=3.6 titolo="Hebel mit Schwerpunkt zwischen den beiden Kräften: Mit $b_2 = 3 b_1$ ist die Antriebskraft ein Drittel der Kraft, die widerstandsfähig ist"}

:::

:::esempio{titolo="An einer Wand angebrachte Leiter"}
Eine homogene Skala der Masse $m$ und der Länge $\ell$ wird an einer glatten vertikalen Wand angebracht und bildet den Winkel $\theta$ mit dem Boden, der Haftreibung $\mu_s$ hat. Die Leiter wird durch das Gewicht, das in der Mitte, die Normalkraft $N$ und die Reibung $f$ des Bodens am Fuß $A$, und die Reaktionskraft $N_p$ durch die Wand ausgeübt, horizontal, weil die Wand glatt ist, auf die einwirkenden eingegriffen. Mit der $x$ Achse horizontal, der $y$ Achse vertikal und Drehmomente berechnet etwa $A$, die Gleichgewichtsbedingungen sind
$$
\begin{cases}
N_p - f = 0 \\[4pt]
N - m g = 0 \\[4pt]
m g\,\dfrac{\ell}{2}\cos\theta - N_p\,\ell\sin\theta = 0
\end{cases}
$$
$N = m g$ und $f = N_p = \dfrac{m g}{2\tan\theta}$. Die Leiter bleibt bei $f \leq \mu_s N$, d.h. $\tan\theta \geq \dfrac{1}{2\mu_s}$, also je kleiner der Winkel $\theta$, desto mehr Reibung ist erforderlich. Für $\theta = 60^\circ$ brauchen wir $\mu_s \geq 0{,}29$.

::grafico{assi=0 uguale=1 poligoni="2.5,0 2.673,0.1 0.173,4.43 0,4.33" linee="0,5 0,0 5,0" vettori="1.25,2.165,1.25,0.165,mg;2.5,0,2.5,2,N;2.5,0,1.923,0,f;0,4.33,0.577,4.33,Nₚ" punti="2.5,0,pieno,A;1.25,2.165,pieno" etichette="1.85,0.32,θ" xmin=-0.6 xmax=5.2 ymin=-0.6 ymax=5 titolo="Kräfte auf der Skala an einer glatten Wand: das Gewicht im Mittelpunkt, $\vec{N}$ und $\vec{f}$ im Fuß $A$, $\vec{N}_p$ horizontal an der Spitze"}

:::
