---
titolo: "Schwerpunkte und Trägheitstensor"
sommario: "Schwerpunkt und Trägheitstensor eines mechanischen Systems, Satz von Huygens-Steiner, Hauptachsen und Trägheitsmomente typischer homogener Körper."
---

## Massensysteme und Dichte

:::definizione{#sistema-materiale titolo="Massensystem und Dichte"}
Ein **materielles System** ist eine Menge von Punkten mit Masse. Man unterscheidet zwei Modelle.

Eine **diskretes System** Es besteht aus $N$ Punkte $P_1, \dots, P_N$ mit den Massen $m_1, \dots, m_N$; die Gesamtmasse beträgt
$$
M = \sum_{i=1}^{N} m_i .
$$
Ein **Kontinuierliches System**nimmt eine Fläche von $\mathcal{C}$ Flächen oder einer Kurve ein, und seine Masse wird mit einer**Dichte** verteilt: die lineare Dichte $\lambda$ für eine Stange oder einen Faden, die Oberflächendichte $\sigma$ für eine Laminierung, die Volumendichte $\rho$ für einen dreidimensionalen Körper. Das Massenelement wird dann $dm = \lambda\,ds$, $dm = \sigma\,dA$ oder $dm = \rho\,dV$ geschrieben und die Gesamtmasse ist
$$
M = \int_{\mathcal{C}} dm .
$$
Das System ist **homogen**, wenn die Dichte konstant ist, und in diesem Fall wird die Dichte aus der Masse und aus dem Maß der Region bezogen: für eine Platte der Fläche $A$ hat man $\sigma = \dfrac{M}{A}$.

Jede für diskrete Systeme geschriebene Summe wird zum entsprechenden Integral, indem $m_i$ durch $dm$ und das Summationssymbol durch das Integralsymbol ersetzt werden, daher wird in dem, was sich nach jeder Menge ergibt, in beiden Formen definiert.
:::

## Schwerpunkt

:::definizione{#centro-di-massa titolo="Schwerpunkt"}
Das **Schwerpunkt**, auch **Schwerpunkt** genannt, ist der Punkt $G$, definiert durch
$$
G - O = \frac{1}{M} \sum_{i=1}^{N} m_i\,(P_i - O)
\qquad \text{oder} \qquad
G - O = \frac{1}{M} \int_{\mathcal{C}} (P - O)\,dm ,
$$
wobei $O$ ein als Ursprungsort gewählter Punkt ist. Die Position von $G$ hängt nicht von $O$ ab: wenn ein anderer Punkt $O'$ gewählt wird, ergibt sich aus der Relation $P_i - O' = (P_i - O) + (O - O')$, dass
$$
\frac{1}{M} \sum_i m_i\,(P_i - O') = (G - O) + (O - O') = G - O' ,
$$
Daher findet die Definition dieselbe Nummer $G$. Im Rahmen $(O; x, y, z)$ sind die Koordinaten von $G$
$$
x_G = \frac{1}{M} \sum_i m_i\,x_i ,
\qquad
y_G = \frac{1}{M} \sum_i m_i\,y_i ,
\qquad
z_G = \frac{1}{M} \sum_i m_i\,z_i .
$$
Der Schwerpunkt ist der Punkt, an dem die Masse bei der Untersuchung der translationalen Bewegung des Systems konzentriert sein soll, weil die erste Grundgleichung der Dynamik das Ergebnis der äußeren Kräfte auf seine Beschleunigung bezieht. Drei Massenpunkte $m$, $m$ und $2m$, die bei $(0, 0)$, $(4\ell, 0)$ und $(2\ell, 3\ell)$ platziert sind, haben Gesamtmasse $4m$ und Schwerpunkt
$$
x_G = \frac{m \cdot 0 + m \cdot 4\ell + 2m \cdot 2\ell}{4m} = 2\ell ,
\qquad
y_G = \frac{2m \cdot 3\ell}{4m} = \frac{3}{2}\,\ell .
$$

::struttura{punti="0,0,P_1;4,0,P_2;2,3,P_3;2,1.5,G,baricentro" etichette="-0.55,0.35,m;4.3,0.35,m;1.65,3.4,2m" tratteggi="0,0 4,0;4,0 2,3;2,3 0,0" frecce="-1,0,5.2,0,x;0,-0.8,0,4,y" riferimento=0 titolo="Drei Massenpunkte mit Massen $m$, $m$ und $2m$ und ihrem Schwerpunkt $G = \left(2\ell,\ \dfrac{3}{2}\ell\right)$"}

:::

::::teorema{#additivita titolo="Schwerpunkt eines zusammengesetzten Systems"}
Das System soll in zwei Teile geteilt werden, von den Massen $M_1$ und $M_2$ und von den Schwerpunkte $G_1$ und $G_2$. Dann erfüllt der Schwerpunkt des Ganzen
$$
G - O = \frac{M_1\,(G_1 - O) + M_2\,(G_2 - O)}{M_1 + M_2} ,
$$
Das heißt, es wird durch die Behandlung der beiden Teile als zwei Massenpunkte an ihren jeweiligen Schwerpunkte platziert erhalten. Insbesondere $G$ gehört zum Segment $G_1 G_2$ und teilt es in Teile umgekehrt proportional zu den Massen. Die Eigenschaft erstreckt sich auf eine beliebige endliche Anzahl von Teilen, daher wird der Schwerpunkt einer Stangenhalterung, einer Verbundplatte oder eines Körpers mit einem Loch berechnet, ohne dass es integriert wird, sobald die Massenzentren der Elementarteile bekannt sind. Zwei homogene Stäbe, die im rechten Winkel geschweißt werden, die ersten von $O$ bis $A = (2\ell, 0)$ von $2m$ und die zweiten von $A$ bis $B = (2\ell, \ell)$ von $m$, haben Teilzentren der Masse $G_1 = (\ell, 0)$ und $G_2 = \left(2\ell, \dfrac{\ell}{2}\right)$, daher
$$
x_G = \frac{2m \cdot \ell + m \cdot 2\ell}{3m} = \frac{4}{3}\,\ell ,
\qquad
y_G = \frac{m \cdot \dfrac{\ell}{2}}{3m} = \frac{\ell}{6} .
$$

::struttura{nodi="O,0,0;A,2,0;B,2,1" aste="O-A;A-B" punti="1,0,G_1;2,0.5,G_2;1.333,0.167,G,baricentro" tratteggi="1,0 2,0.5" quote="O,A,2ℓ,-0.6;A,B,ℓ,0.75" riferimento=0 titolo="Der Schwerpunkt des Winkels liegt auf der Strecke $G_1 G_2$, näher bei $G_1$, weil der Stab $OA$ schwerer ist"}

:::dimostrazione
$\mathcal{C}_1$ und $\mathcal{C}_2$ sollen die beiden Teile sein. Da die Teile disjoint sind, teilt sich die Summe über das gesamte System in die Summe über den ersten Teil und die Summe über den zweiten:
$$
\begin{aligned}
(M_1 + M_2)\,(G - O) &= \sum_{P_i \in \mathcal{C}_1} m_i\,(P_i - O) + \sum_{P_i \in \mathcal{C}_2} m_i\,(P_i - O) \\[6pt]
&= M_1\,(G_1 - O) + M_2\,(G_2 - O) ,
\end{aligned}
$$
wobei die Definition des Mittelpunkts der Masse in der letzten Stufe auf jedes Teil angewendet wird. Die Formel ist durch $M_1 + M_2$ zu teilen. Die Wahl $O = G_1$ erhält man $G - G_1 = \dfrac{M_2}{M_1 + M_2}\,(G_2 - G_1)$, also liegt $G$ auf dem Segment $G_1 G_2$ und sein Abstand von $G_1$ ist zur Länge des Segments, da $M_2$ zur Gesamtmasse ist.
:::
::::

::::teorema{#simmetria-materiale titolo="Symmetrie der Massenverteilung und Schwerpunkt"}
Eine Ebene $\pi$ ist eine **materielle Symmetrieebene** des Systems, wenn die Reflexion im Vergleich zu $\pi$ das System selbst durch die Erhaltung der Massen aussendet, d. h. wenn an jedem Massenpunkt $m$ der Spiegelpunkt mit der gleichen Masse übereinstimmt und im kontinuierlichen Fall die Dichte in den Reflexionspunkten gleich ist. Wenn $\pi$ eine Ebene der Materialsymmetrie ist, dann $G \in \pi$. Wenn das System also zwei Ebenen der materiellen Symmetrie zugibt, liegt $G$ auf ihrer Schnittlinie, und wenn es drei Ebenen zugibt, die nicht zu ein und demselben Bleistift gehören, ist $G$ ihr gemeinsamer Punkt. Symmetrie ist das schnellste Werkzeug für die Lokalisierung der Massemitte der Standardkörper: das Massezentrum einer homogenen rechteckigen Platte ist das Zentrum des Rechtecks, das einer homogenen Scheibe oder Kugel das geometrische Zentrum.

:::dimostrazione
Wählen Sie den Rahmen mit dem Ursprung $O$ auf $\pi$ und mit der Ebene $\pi$, die mit der Ebene $Oxy$ zusammenfällt, so dass die Reflexion das Vorzeichen der dritten Koordinaten verändert. Die Punkte der Systemgruppe in reflektierte Paare $(x_i, y_i, z_i)$ und $(x_i, y_i, -z_i)$ gleicher Masse, während die Punkte, die zu $\pi$ gehören können, $z_i = 0$ haben. In der Summe $\sum_i m_i z_i$ sind die beiden Terme jedes Paares entgegengesetzt und die Terme der Punkte von $\pi$ verschwinden, also $\sum_i m_i z_i = 0$ und damit $z_G = 0$, d.h. $G \in \pi$.
:::
::::

## Schwerpunkte von Stäben, dünnen Platten, Bögen und Rotationskörpern

Symmetrien genügen für die regelmäßigeren Körper; für das Dreieck, die Halbscheibe, den Kreissektor und die Festkörper der Revolution wird der Schwerpunkt durch Integration berechnet.

:::richiamo{titolo="Doppel- und Dreifachintegrale"}
Für eine kontinuierliche Funktion $f$ auf einer messbaren Fläche $D$ der Ebene wird das Doppelintegrale $\displaystyle\int_D f\,dA$ durch Streifen mit den Reduktionsformeln und in Polarkoordinaten mit $dA = r\,dr\,d\vartheta$ berechnet. Für eine Region $E$ des Raumes wird das Dreifach-Integral durch Scheiben oder in zylindrischen und kugelförmigen Koordinaten mit $dV = r\,dr\,d\vartheta\,dz$ und $dV = r^2 \sin\vartheta\,dr\,d\vartheta\,d\varphi$ berechnet. Siehe die Themen zu mehreren Integralen in Mathematische Analyse 2.
:::

::::teorema{#baricentri-lamine titolo="Schwerpunkte wichtiger Platten und Bögen"}
Für homogene Körper gelten folgende Ergebnisse.

- Stab der Länge $\ell$: der Schwerpunkt ist der Mittelpunkt.
- Dreieckige Platte: Die Mitte der Masse ist der Schnittpunkt der Medianen, der in einem Abstand von jeder Seite gleich einem Drittel der entsprechenden Höhe ist. Für das Dreieck mit den Eckpunkten $(0,0)$, $(b, 0)$ und $(0, h)$ erhält man $G = \left(\dfrac{b}{3},\ \dfrac{h}{3}\right)$.
- Kreiskreissektor mit Radius $R$ und Halbwinkel $\alpha$ mit dem Bisektor auf der $x$ Achse und dem Eckpunkt am Ursprung: $x_G = \dfrac{2R\sin\alpha}{3\alpha}$. Für $\alpha = \dfrac{\pi}{2}$ erhält man die Halbplatte, mit $x_G = \dfrac{4R}{3\pi}$.
- Kreisbogen mit Radius $R$ und Halbwinkel $\alpha$, in derselben Position: $x_G = \dfrac{R\sin\alpha}{\alpha}$. Für die Halbumfang $x_G = \dfrac{2R}{\pi}$.

Diese vier Ergebnisse sind die Bausteine, mit denen zusammengesetzte Platten und Rahmen von Stäben in den Übungen durch zusätzliche Handhabung behandelt werden.

::struttura{poligoni="0,0 3,0 0,4.5" punti="1,1.5,G,baricentro" linee="0,3 1,3" tratteggi="0,1.5 3.6,1.5" etichette="1.3,3.15,b(y);3.75,1.75,y_G" quote="0 0,3 0,b,0.75;0 4.5,0 0,h,0.9" frecce="-0.8,0,4.4,0,x;0,-0.8,0,5.4,y" riferimento=0 titolo="Der Streifen auf Höhe $y$ hat die Breite $b(y) = b\left(1 - \dfrac{y}{h}\right)$. Der Schwerpunkt des Dreiecks liegt daher im Abstand $\dfrac{h}{3}$ von der Grundseite"}

:::dimostrazione
Für die Stange ergibt die Materialsymmetrie in Bezug auf die Ebene orthogonal zu der Stange in ihrem Mittelpunkt das Ergebnis auf einmal.

Für das Dreieck mit den Eckpunkten $(0,0)$, $(b,0)$ und $(0,h)$ integriert man sich durch horizontale Streifen. Der Streifen in der Höhe $y$ hat Breite $b(y) = b\left(1 - \dfrac{y}{h}\right)$ und Fläche $b(y)\,dy$, und seine Massemitte hat die Koordinaten $y$, daher mit $A = \dfrac{bh}{2}$ und konstanter Dichte $\sigma$,
$$
y_G = \frac{1}{A} \int_0^h y\,b\left(1 - \frac{y}{h}\right) dy = \frac{2}{bh} \cdot b\left(\frac{h^2}{2} - \frac{h^2}{3}\right) = \frac{h}{3} .
$$
Wechseln der Rollen der Achsen erhält man $x_G = \dfrac{b}{3}$. Da die beiden Distanzen von den Beinen ein Drittel der jeweiligen Höhe sind, ist $G$ der Punkt, an dem die Medianwerte aufeinandertreffen, und diese Beschreibung hängt nicht von dem gewählten Rahmen ab.

Für den Kreissektor werden Polarkoordinaten verwendet. Die Fläche ist $A = \alpha R^2$ und
$$
x_G = \frac{1}{\alpha R^2} \int_{-\alpha}^{\alpha} \int_0^R r\cos\vartheta \cdot r\,dr\,d\vartheta = \frac{1}{\alpha R^2} \cdot \frac{R^3}{3} \cdot 2\sin\alpha = \frac{2R\sin\alpha}{3\alpha} .
$$
Die Ordinate verschwindet, weil der Bisektor eine Achse der Materialsymmetrie ist.

Für den Kreisbogen ist die Länge $L = 2\alpha R$ und das Linienelement $ds = R\,d\vartheta$, daher
$$
x_G = \frac{1}{2\alpha R} \int_{-\alpha}^{\alpha} R\cos\vartheta \cdot R\,d\vartheta = \frac{R\sin\alpha}{\alpha} .
$$
:::
::::

::::teorema{#baricentri-solidi titolo="Schwerpunkte von Rotationskörpern"}
Für homogene Festkörper der Revolution liegt der Schwerpunkt auf der Achse der Revolution, denn jede Ebene, die die Achse enthält, ist eine Ebene der materiellen Symmetrie. In Bezug auf die Basis und mit der Achse der Umdrehung als die $z$ Achse, die folgenden Werte halten.

- Solider rechter Kreiskegel der Höhe $h$: $z_G = \dfrac{h}{4}$ vom Sockel, auf dem Segment, das die Mitte der Basis zum Eckpunkt verbindet.
- Feste Halbkugel mit Radius $R$: $z_G = \dfrac{3R}{8}$ vom Zentrum des Basiskreises.
- Halbkugelfläche des Radius $R$: $z_G = \dfrac{R}{2}$.

:::dimostrazione
Für den Kegel mit der Basis in der Ebene $z = 0$ und dem Scheitel bei $z = h$ ist die Scheibe in Höhe $z$ eine Scheibe mit einem Radius $R\left(1 - \dfrac{z}{h}\right)$, also mit $V = \dfrac{\pi R^2 h}{3}$,
$$
z_G = \frac{3}{\pi R^2 h} \int_0^h \pi R^2 \left(1 - \frac{z}{h}\right)^2 z\,dz = \frac{3}{h} \cdot \frac{h^2}{12} = \frac{h}{4} .
$$
Für die feste Halbkugel $z \ge 0$ werden sphärische Koordinaten mit $V = \dfrac{2\pi R^3}{3}$ verwendet:
$$
z_G = \frac{3}{2\pi R^3} \int_0^{2\pi} \int_0^{\frac{\pi}{2}} \int_0^R r\cos\vartheta \cdot r^2 \sin\vartheta\,dr\,d\vartheta\,d\varphi = \frac{3}{2\pi R^3} \cdot 2\pi \cdot \frac{R^4}{4} \cdot \frac{1}{2} = \frac{3R}{8} .
$$
Für die halbkugelige Oberfläche ist das Flächenelement $dA = R^2 \sin\vartheta\,d\vartheta\,d\varphi$ und die Gesamtfläche $2\pi R^2$, daher ergibt eine analoge Berechnung $z_G = \dfrac{R}{2}$.
:::
::::

## Trägheitsmomente, Trägheitsradius und Deviationsmomente

Der Schwerpunkt erschöpft die Beschreibung des Systems, solange die Bewegung translational ist. Sobald das Radsystem auch *wie* die Masse um die Drehachse verteilt ist und die Größe, die es misst, das Trägheitsmoment ist.

:::definizione{#momento-di-inerzia titolo="Axiales Trägheitsmoment und Trägheitsradius"}
$a$ sei eine Linie im Raum und $d_i$ sei der Abstand von $P_i$ von $a$. Die **Trägheitsmoment** des Systems um die Achse $a$ ist
$$
I_a = \sum_{i=1}^{N} m_i\,d_i^2
\qquad \text{oder} \qquad
I_a = \int_{\mathcal{C}} d^2\,dm ,
$$
und es wird im $\mathrm{kg\,m^2}$ gemessen. Der **radius der Gyration** ist etwa $a$ die Länge $\rho_a$, definiert durch
$$
I_a = M\,\rho_a^2 ,
\qquad\text{also}\qquad
\rho_a = \sqrt{\frac{I_a}{M}} ,
$$
und es stellt den Abstand von der Achse dar, in der die ganze Masse platziert werden soll, um das gleiche Trägheitsmoment zu haben. Es wird mit dem Subskript der Achse geschrieben, um sie von der Volumendichte zu unterscheiden.

Das Trägheitsmoment erscheint in der kinetischen Energie und im Drehimpuls eines rotierenden Körpers, daher reagieren zwei Körper gleicher Masse, aber unterschiedlich verteilter Masse unterschiedlich auf dasselbe aufgebrachte Drehmoment. Ein homogener Ring mit einer Masse von $m$ und Radius $R$ hat alle Punkte im Abstand von $R$ von der Orthogonalachse bis zur Mittenebene, also $I = mR^2$ und $\rho = R$; eine homogene Scheibe mit gleicher Masse und Radius hat $I = \dfrac{1}{2}\,mR^2$, da ein Teil der Masse näher an der Achse liegt.

::struttura{poligoni="1.2,0.4 4.4,0.2 5.2,2.6 3.4,4.2 1.5,3.4" punti="3.4,2.1,P,pieno;3.4,0,H" frecce="0,0,6,0,a" tratteggi="3.4,2.1 3.4,0" etichette="3.6,1.05,d" riferimento=0 titolo="Zum Trägheitsmoment um die Achse $a$ trägt jedes Massenelement gewichtet mit dem Quadrat seines Abstands $d$ von $a$ bei. Der Abstand wird entlang der Senkrechten $PH$ gemessen"}

:::

:::definizione{#prodotti-di-inerzia titolo="Deviationsmomente und Trägheitsmoment bezüglich eines Punkts"}
Im Rahmen $(O; x, y, z)$ sind die drei **axialen Trägheitsmomente** um die Koordinatenachsen
$$
I_{xx} = \int (y^2 + z^2)\,dm ,
\qquad
I_{yy} = \int (x^2 + z^2)\,dm ,
\qquad
I_{zz} = \int (x^2 + y^2)\,dm ,
$$
Da der Abstand eines Punktes von der $x$ Achse $\sqrt{y^2 + z^2}$ und ähnlich für die beiden anderen Achsen beträgt. Die drei **Deviationsmomente** sind
$$
I_{xy} = \int xy\,dm ,
\qquad
I_{xz} = \int xz\,dm ,
\qquad
I_{yz} = \int yz\,dm .
$$
Dies ist das Übereinkommen, das im gesamten Thema angenommen wurde, und damit erscheinen die Deviationsmomente im Tensor mit einem Minuszeichen. Die Deviationsmomente können positiv, negativ oder null sein, im Gegensatz zu den axialen Momenten, die immer positiv für ein System sind, das nicht vollständig in der Achse enthalten ist.

Die **Trägheitsmoment um den Punkt** $O$, auch als das polare Trägheitsmoment bezeichnet, ist
$$
I_O = \int |P - O|^2\,dm = \int (x^2 + y^2 + z^2)\,dm ,
$$
und die drei Ausdrücke der axialen Momente hinzu, die man erhält $I_{xx} + I_{yy} + I_{zz} = 2\,I_O$. Die Gleichheit dient als schnelle Überprüfung der Berechnungen, da sie drei getrennt berechnete Mengen miteinander verknüpft.
:::

## Der Trägheitstensor

:::definizione{#tensore-di-inerzia titolo="Trägheitstensor"}
Der **inertia Tensor** relativ zum Pol $O$ ist der lineare Operator $\mathbb{I}_O$, dessen Matrix in der Basis $\hat{\imath}$, $\hat{\jmath}$, $\hat{k}$ ist
$$
\mathbb{I}_O =
\begin{pmatrix}
I_{xx} & -I_{xy} & -I_{xz} \\
-I_{xy} & I_{yy} & -I_{yz} \\
-I_{xz} & -I_{yz} & I_{zz}
\end{pmatrix}
=
\begin{pmatrix}
\displaystyle\int (y^2 + z^2)\,dm & -\displaystyle\int xy\,dm & -\displaystyle\int xz\,dm \\[8pt]
-\displaystyle\int xy\,dm & \displaystyle\int (x^2 + z^2)\,dm & -\displaystyle\int yz\,dm \\[8pt]
-\displaystyle\int xz\,dm & -\displaystyle\int yz\,dm & \displaystyle\int (x^2 + y^2)\,dm
\end{pmatrix} .
$$
Die Matrix ist symmetrisch und hängt vom Pol $O$ und vom gewählten Rahmen ab; ihre Diagonale sammelt die Trägheitsmomente um die drei Koordinatenachsen und die Off-Diagonal-Positionen sammeln die Deviationsmomente mit verändertem Zeichen.

Der Trägheits-Zensor fasst sich in neun Zahlen zusammen, von denen sechs unabhängig sind, alle Informationen über die Verteilung der Masse, die die Dynamik des starren Körpers braucht: der Drehimpuls eines starren Körpers mit einem festen Punkt bei $O$ ist $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ und seine kinetische Energie ist $T = \dfrac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_O\,\vec{\omega}$, wie in den Themen über die Dynamik der Systeme und des starren Körpers zu sehen ist. Für das System mit drei Massenpunkten $m$, die $(\ell, \ell, 0)$, $(0, \ell, \ell)$ und $(\ell, 0, \ell)$ aufgesetzt werden, erhält man
$$
\mathbb{I}_O = m\ell^2
\begin{pmatrix}
4 & -1 & -1 \\
-1 & 4 & -1 \\
-1 & -1 & 4
\end{pmatrix} .
$$
:::

::::teorema{#momento-rispetto-a-un-asse titolo="Trägheitsmoment bezüglich einer Achse durch den Bezugspunkt"}
$a$ sei die Linie durch $O$ mit Einheitsvektor $\vec{u} = u_x\,\hat{\imath} + u_y\,\hat{\jmath} + u_z\,\hat{k}$. Dann gilt
$$
I_a = \vec{u} \cdot \mathbb{I}_O\,\vec{u}
= I_{xx}u_x^2 + I_{yy}u_y^2 + I_{zz}u_z^2 - 2\,I_{xy}u_xu_y - 2\,I_{xz}u_xu_z - 2\,I_{yz}u_yu_z .
$$
Sobald der Tensor relativ zu einem Pol bekannt ist, wird das Trägheitsmoment um jede Achse durch diesen Pol durch eine Multiplikation erhalten, ohne dass es sich um ein Integral handelt. Die quadratische Form $\vec{u} \mapsto \vec{u} \cdot \mathbb{I}_O\,\vec{u}$ ist eindeutig positiv, außer in dem Fall, in dem die ganze Masse auf einer Linie durch $O$ liegt, weil sie den Wert $I_a \ge 0$ nimmt und nur verschwindet, wenn alle Punkte Nullabstand von der Achse des Einheitsvektors $\vec{u}$ haben.

:::dimostrazione
Der Abstand eines Punktes $P$ von der Linie durch $O$ mit Einheitsvektor $\vec{u}$ ist die Größe der Komponente $P - O$ orthogonal bis $\vec{u}$, daher Einstellung $\vec{r} = P - O$,
$$
d^2 = |\vec{r}|^2 - (\vec{r} \cdot \vec{u})^2 .
$$
Da $|\vec{u}| = 1$ kann man $|\vec{r}|^2 = |\vec{r}|^2 (u_x^2 + u_y^2 + u_z^2)$ schreiben und die zweite Summe erweitern, auch erhält man
$$
\begin{aligned}
d^2 &= (x^2 + y^2 + z^2)(u_x^2 + u_y^2 + u_z^2) - (x u_x + y u_y + z u_z)^2 \\[6pt]
&= (y^2 + z^2)u_x^2 + (x^2 + z^2)u_y^2 + (x^2 + y^2)u_z^2 - 2xy\,u_xu_y - 2xz\,u_xu_z - 2yz\,u_yu_z .
\end{aligned}
$$
Die Vervielfachung um $dm$ und die Integration über $\mathcal{C}$, die sechs Integrale, die erscheinen, sind durch die Definition $I_{xx}$, $I_{yy}$, $I_{zz}$, $I_{xy}$, $I_{xz}$ und $I_{yz}$, also erhält man den Ausdruck der Aussage, die genau das Produkt $\vec{u} \cdot \mathbb{I}_O\,\vec{u}$ ist, das in Komponenten geschrieben ist.
:::
::::

:::osservazione{#sistemi-piani titolo="Ebene Systeme"}
Liegt die ganze Masse in der Ebene $Oxy$, dann $z = 0$ für jeden Punkt, also $I_{xz} = I_{yz} = 0$ und
$$
I_{zz} = I_{xx} + I_{yy} .
$$
Der Tensor ist also Blockdiagonale: Die $z$ Achse ist automatisch eine Hauptachse und das Problem reduziert sich auf die $2 \times 2$ Matrix der Momente und des Deviationsmoments in der Ebene. Dies ist die Situation fast jeder Prüfung Übung, in der das System besteht aus coplanaren Stäben, Platten und Scheiben. Das Verhältnis $I_{zz} = I_{xx} + I_{yy}$ wird auch als Prüfer verwendet: für eine homogene rechteckige Platte der Seiten $a$ und $b$ und der Masse $m$, von den Werten $I_{xx} = \dfrac{mb^2}{12}$ und $I_{yy} = \dfrac{ma^2}{12}$ über die zentralen Achsen parallel zu den Seiten folgt dieser $I_{zz} = \dfrac{m(a^2 + b^2)}{12}$.
:::

:::esempio{titolo="Trägheitstensor einer rechteckigen Platte bezüglich eines Eckpunkts"}
Die homogene Platte der Masse $m$ soll das Rechteck $[0, a] \times [0, b]$ der Ebene $Oxy$ mit Dichte $\sigma = \dfrac{m}{ab}$ sein. Dann gilt
$$
I_{xx} = \sigma \int_0^a \int_0^b y^2\,dy\,dx = \frac{m}{ab} \cdot a \cdot \frac{b^3}{3} = \frac{mb^2}{3} ,
\qquad
I_{yy} = \frac{ma^2}{3} ,
$$
$$
I_{xy} = \sigma \int_0^a \int_0^b xy\,dy\,dx = \frac{m}{ab} \cdot \frac{a^2}{2} \cdot \frac{b^2}{2} = \frac{mab}{4} ,
$$
also seit $I_{zz} = I_{xx} + I_{yy}$,
$$
\mathbb{I}_O = \frac{m}{12}
\begin{pmatrix}
4b^2 & -3ab & 0 \\
-3ab & 4a^2 & 0 \\
0 & 0 & 4(a^2 + b^2)
\end{pmatrix} .
$$
Das Deviationsmoment ist positiv, weil die Platte im ersten Quadranten liegt, wo $xy > 0$.
:::

## Der Satz von Huygens-Steiner

::::teorema{#huygens-steiner titolo="Satz von Huygens-Steiner"}
$a$ eine Linie und $a_G$ die Linie parallel zu $a$ durch die Mitte der Masse $G$, und $d$ den Abstand zwischen den beiden Linien sein lassen. Dann gilt
$$
I_a = I_{a_G} + M\,d^2 .
$$
Unter allen Linien einer bestimmten Richtung gibt die eine durch den Schwerpunkt daher das kleinste Trägheitsmoment an, und das Trägheitsmoment um eine beliebige Linie wird von der einen über die zentrale Linie durch Hinzufügung des Transportbegriffs $Md^2$ gewonnen. Das Theorem ist das Werkzeug, mit dem man von den tabellarischen Werten, immer auf die zentralen Achsen bezogen, auf die Achsen, die im Problem erscheinen, vorbeigeht: ein homogener Stab der Masse $m$ und der Länge $\ell$ hat $I_{a_G} = \dfrac{m\ell^2}{12}$ über die Achse orthogonal zu ihm durch den Mittelpunkt, daher um die parallele Achse durch ein Ende, das im Abstand $d = \dfrac{\ell}{2}$ ist, man bekommt
$$
I = \frac{m\ell^2}{12} + m\,\frac{\ell^2}{4} = \frac{m\ell^2}{3} .
$$

::struttura{poligoni="1.3,0.5 4.6,0.3 5.4,2.8 3.5,4.3 1.6,3.5" punti="3.3,2.2,G,baricentro" frecce="0,0,6.2,0,a" tratteggi="0,2.2 6.2,2.2;3.3,2.2 3.3,0" etichette="6.1,2.6,a_G;3.5,1.05,d" riferimento=0 titolo="Die Geraden $a$ und $a_G$ sind parallel und haben den Abstand $d$. Daher gilt $I_a = I_{a_G} + M d^2$"}

:::dimostrazione
Wählen Sie den Rahmen mit dem Ursprung bei $G$, mit der $z$ Achse parallel zu den beiden Linien und mit der $x$ Achse von $G$ Richtung der Linie $a$ gerichtet, so dass $a$ ist die Linie der Gleichungen $x = d$, $y = 0$. Der Abstand von Punkt $P = (x, y, z)$ zur Linie $a$ entspricht
$$
d_a^2 = (x - d)^2 + y^2 = (x^2 + y^2) - 2dx + d^2 ,
$$
während sein Abstand von der $z$ Achse, d.h. von $a_G$, $d_{a_G}^2 = x^2 + y^2$ erfüllt. Multiplikation um $dm$ und Integration erhält man
$$
I_a = I_{a_G} - 2d \int x\,dm + M d^2 .
$$
Der Ursprung ist der Schwerpunkt, daher $\displaystyle\int x\,dm = M x_G = 0$ und der mittlere Begriff verschwindet. Daraus folgt, dass $I_a = I_{a_G} + M d^2$.
:::
::::

:::teorema{#steiner-prodotti titolo="Verschiebungssatz für Deviationsmomente"}
$(G; x, y, z)$ und $(O; x, y, z)$ sollen zwei Rahmen mit parallelen Achsen und mit dem Ursprung jeweils in der Mitte der Masse und an einem Punkt $O$ sein, und $x_G$, $y_G$, $z_G$ die Koordinaten von $G$ im Rahmen mit Pol $O$ sein. Dann gilt
$$
I_{xy}^{(O)} = I_{xy}^{(G)} + M\,x_G\,y_G ,
$$
und ähnlich für $I_{xz}$ und $I_{yz}$. Die Formel folgt aus der Erweiterung $x^{(O)} = x^{(G)} + x_G$ und aus dem Verschwinden der Integrale $\displaystyle\int x^{(G)}\,dm$ und $\displaystyle\int y^{(G)}\,dm$, um denselben Schritt wie im vorherigen Beweis. Zusammen mit dem Huygens-Steiner-Theorem ermöglicht es, den gesamten Trägheits-Zähler vom Schwerpunkt zu jedem anderen Pol zu transportieren. Für die rechteckige Platte $[0,a] \times [0,b]$ wird der bereits berechnete Wert so überprüft: von den zentralen Achsen, wo $I_{xy}^{(G)} = 0$ durch Symmetrie, folgt dieser $I_{xy}^{(O)} = m \cdot \dfrac{a}{2} \cdot \dfrac{b}{2} = \dfrac{mab}{4}$.
:::

:::attenzione
Das Huygens-Steiner-Theorem vergleicht eine Linie mit der parallelen Linie durch das **Schwerpunkt** und nicht zwei willkürliche parallele Linien. Bei einem homogenen Stab der Masse $m$ und der Länge $\ell$ beträgt das Trägheitsmoment um die Achse orthogonal zu ihr durch ein Ende $\dfrac{m\ell^2}{3}$; die parallele Achse durch das andere Ende ist im Abstand $\ell$ vom ersten, aber das Hinzufügen von $m\ell^2$ würde $\dfrac{4m\ell^2}{3}$ ergeben, während der wahre Wert wiederum $\dfrac{m\ell^2}{3}$ durch Symmetrie ist. Der Transport erfolgt daher in zwei Schritten, zuerst von der gegebenen Achse zur zentralen und dann von der zentralen zur angestrebten Achse.
:::

## Hauptachsen und Hauptträgheitsmomente

:::definizione{#assi-principali titolo="Hauptachsen und Hauptträgheitsmomente"}
Eine Gerade für $O$ von $\vec{u}$ ist ein **Hauptbremsachse** über Polo $O$ wenn $\vec{u}$ ist der Zensor-Autoveter, d.h. wenn
$$
\mathbb{I}_O\,\vec{u} = I\,\vec{u}
$$
für einige Zahl $I$, die ein **Hauptträgheitsmoment** genannt wird und mit $I_a = \vec{u} \cdot \mathbb{I}_O\,\vec{u}$ zusammenfällt. Ein orthogonales Dreifach der Hauptachsen im Verhältnis zu $O$ wird als **Prinzipalrahmen der Trägheit**bezeichnet; wenn $O = G$ von einem**Zentralrahmen der Trägheit** spricht. Im Hauptrahmen $\xi$, $\eta$, $\zeta$ verschwinden die Deviationsmomente und die Matrix ist diagonal,
$$
\mathbb{I}_O =
\begin{pmatrix}
A & 0 & 0 \\
0 & B & 0 \\
0 & 0 & C
\end{pmatrix} ,
$$
mit $A$, $B$, $C$ die wichtigsten Momente. In einem Hauptrahmen hat das Drehimpuls $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ Komponenten $A\omega_\xi$, $B\omega_\eta$, $C\omega_\zeta$ und die Rotationsenergie wird zu einer Summe von drei Termen, daher sind in diesem Rahmen Eulers Gleichungen der starren Körperdynamik geschrieben.
:::

:::richiamo{titolo="Spektralsatz"}
Eine symmetrische reale Matrix $n \times n$ erlaubt $n$ echte Selbstwerte, die mit der Vielfalt gezählt werden, und es gibt eine orthonormale Basis von $\mathbb{R}^n$, die aus seinen Autotransportern besteht; Autotransporter, die sich auf verschiedene Selbstwerte beziehen, sind orthogonal. Siehe das Thema Diagonalisierung in Linear Algebra.
:::

::::teorema{#esistenza-terna-principale titolo="Existenz eines Hauptachsensystems"}
Für jeden Pol $O$ gibt es ein orthogonales Dreifach der Hauptträgheitsachsen im Verhältnis zu $O$ und die drei Hauptmomente sind real und nicht negativ. Folglich kann für jedes Materialsystem und für jeden Pol ein Rahmen gewählt werden, in dem der Tensor diagonal ist, und in ihm verringert sich das Trägheitsmoment um die Achse mit Einheitsvektor $\vec{u} = (u_\xi, u_\eta, u_\zeta)$ auf
$$
I_a = A\,u_\xi^2 + B\,u_\eta^2 + C\,u_\zeta^2 .
$$

:::dimostrazione
Die Matrix von $\mathbb{I}_O$ ist real und symmetrisch, seit $I_{xy} = I_{yx}$ und ähnlich für die anderen Deviationsmomente. Durch das Spektraltheorem gibt es dann eine orthonormale Basis $\vec{e}_1$, $\vec{e}_2$, $\vec{e}_3$ Eigenvektoren, und die drei Linien durch $O$ in diesen Richtungen sind Hauptachsen per Definition. Jeder Eigenwert entspricht $I_j = \vec{e}_j \cdot \mathbb{I}_O\,\vec{e}_j$, das ist das Trägheitsmoment um die entsprechende Achse, daher ist er real und nicht negativ.
:::
::::

::::teorema{#assi-principali-per-simmetria titolo="Hauptachsen aus der Symmetrie der Massenverteilung"}
$\pi$ sei eine Ebene der materiellen Symmetrie des Systems und $O \in \pi$. Dann ist die Linie durch $O$ orthogonal zu $\pi$ eine Hauptträgheitsachse im Verhältnis zu $O$. Wenn das System insbesondere eine Werkstoffsymmetrieachse zugibt, ist diese Linie für jeden seiner Punkte von wesentlicher Bedeutung, und für ein in $Oxy$ enthaltenes System der Ebene ist jede Linie der Ebene, die eine Werkstoffsymmetrieachse ist, von wesentlicher Bedeutung für jeden ihrer Punkte.

Das Theorem spart die gesamte Berechnung der Eigenvektoren: Für die homogene rechteckige Platte sind die zentralen Achsen parallel zu den Seiten principal, weil die beiden Ebenen orthogonal zu der Platte, die sie enthalten, Ebenen der Materialsymmetrie sind, und für eine homogene Scheibe ist jeder Durchmesser im Wesentlichen in Bezug auf die Mitte.

::struttura{poligoni="-2.4,-1.6 2.4,-1.6 2.4,1.6 -2.4,1.6" punti="1.2,0.8,P;-1.2,0.8,P′" tratteggi="-1.2,0.8 1.2,0.8" frecce="-3.2,0,3.4,0,x;0,-2.3,0,2.5,y" riferimento=0 titolo="Jedem Punkt $P = (x, y)$ entspricht ein Spiegelpunkt $P' = (-x, y)$ gleicher Masse. Daher gilt $I_{xy} = 0$ und die Achsen $x$ und $y$ sind Hauptachsen"}

:::dimostrazione
Wählen Sie den Rahmen mit dem Ursprung bei $O$ und $\pi$ mit der Ebene $Oxy$, so dass die $z$ Achse orthogonal bis $\pi$ und die Reflexion in Bezug auf $\pi$ Karten $(x, y, z)$ bis $(x, y, -z)$ ist. Durch die Voraussetzung der materiellen Symmetrie sind die Punkte in reflektierte Paare gleicher Masse und die Terme $xz$ und $yz$ der beiden Massen jedes Paares entgegengesetzt, während sie für die Punkte mit $z = 0$ verschwinden. Folgende
$$
I_{xz} = \int xz\,dm = 0 ,
\qquad
I_{yz} = \int yz\,dm = 0 ,
$$
Die dritte Spalte der Matrix ist $(0, 0, I_{zz})$ und damit $\mathbb{I}_O\,\hat{k} = I_{zz}\,\hat{k}$. Der Einheitsvektor $\hat{k}$ ist dann ein Eigenvektor und die Linie durch $O$ orthogonal bis $\pi$ ist eine Hauptachse.
:::
::::

:::osservazione{#ellissoide-di-inerzia titolo="Trägheitsellipsoid"}
Der Ort der Punkte $P$, so dass, Einstellung $\vec{r} = P - O$, man hat $\vec{r} \cdot \mathbb{I}_O\,\vec{r} = 1$ ist ein Quadric genannt **ellipsoid der Trägheit** im Verhältnis zum Pol $O$. Da die quadratische Form für ein System, das nicht in einer Linie durch $O$ enthalten ist, positiv ist, ist der Quadrischer ein Ellipsoid, und aus dem Theorem auf die Existenz des Hauptrahmens folgt, dass seine Achsen der Symmetrie die Hauptträgheitsachsen sind, mit Semiaxen $\dfrac{1}{\sqrt{A}}$, $\dfrac{1}{\sqrt{B}}$, $\dfrac{1}{\sqrt{C}}$. Der Abstand des Zentrums $O$ vom Punkt des Ellipsoids in Richtung $\vec{u}$ entspricht $\dfrac{1}{\sqrt{I_a}}$, daher stellt das Ellipsoid die Verteilung der Trägheitsmomente etwa $O$ dar: es wird in Richtung des großen Trägheitsmoments abgeflacht und in denen des kleinen Trägheitsmoments verlängert.
:::

## Massenträgheitsmomente wichtiger homogener Körper

::::teorema{#momenti-notevoli titolo="Trägheitsmomente homogener Körper"}
Für homogene Körper der Masse $m$ gelten die folgenden Werte, die auf die zentralen Achsen bezogen sind, es sei denn, eine andere Achse ist angegeben.

- Stange der Länge $\ell$, Achse orthogonal zur Stange: $I = \dfrac{m\ell^2}{12}$; um die orthogonale Achse durch ein Ende, $I = \dfrac{m\ell^2}{3}$.
- Ring, also ein Materialumfang, von Radius $R$: $I = mR^2$ um die Achse orthogonal zur Ebene durch die Mitte, $I = \dfrac{mR^2}{2}$ um den Durchmesser.
- Kreisel $R$: $I = \dfrac{mR^2}{2}$ um die Achse orthogonal zur Ebene durch die Mitte, $I = \dfrac{mR^2}{4}$ um einen Durchmesser.
- Rechteckige Platte der Seiten $a$ und $b$: $I = \dfrac{mb^2}{12}$ um die Achse parallel zur Seite $a$, $I = \dfrac{m(a^2 + b^2)}{12}$ um die Achse orthogonal zur Platte.
- Festkugel mit Radius $R$: $I = \dfrac{2mR^2}{5}$ um einen Durchmesser. Kugeloberfläche des Radius $R$: $I = \dfrac{2mR^2}{3}$.
- Festzylinder mit Radius $R$ und Höhe $h$: $I = \dfrac{mR^2}{2}$ um die eigene Achse, $I = \dfrac{m(3R^2 + h^2)}{12}$ um die zentrale Achse orthogonal zu dieser.

Diese Werte, zusammen mit dem Huygens-Steiner-Theorem und mit zusätzlichen Eigenschaften, decken alle Systeme der Übungen.

::struttura{poligoni="8.8,-0.12 11.2,-0.12 11.2,1.68 8.8,1.68" cerchi="3.4,0.8,1.2;6.6,0.8,1.2;6.6,0.8,0.95,foro;14.2,0.8,1.1" linee="-0.6,0.8 1.6,0.8" punti="0.5,0.8,G,baricentro;3.4,0.8,G,baricentro;6.6,0.8,G,baricentro;10,0.78,G,baricentro;14.2,0.8,G,baricentro" frecce="0.5,-0.9,0.5,2.5,z;3.4,-0.9,3.4,2.5,z;6.6,-0.9,6.6,2.5,z;10,-0.9,10,2.5,z;14.2,-0.9,14.2,2.5,z" etichette="0.3,-2.2,asta;3.2,-2.2,disco;6.4,-2.2,anello;9.8,-2.2,lamina;14.1,-2.2,sfera" quote="-0.6 0.8,1.6 0.8,ℓ,0.75;3.4 0.8,4.6 0.8,R,1.65;8.8 -0.12,11.2 -0.12,a,0.6;11.2 -0.12,11.2 1.68,b,0.6" riferimento=0 titolo="Typische Körper mit Schwerpunktachse $z$ senkrecht zur Blattebene bei Stab, Scheibe, Ring und Platte und mit einer Durchmesserachse bei der Kugel"}

:::dimostrazione
Für die Stange mit der Dichte $\lambda = \dfrac{m}{\ell}$, die auf der $x$ Achse zwischen $-\dfrac{\ell}{2}$ und $\dfrac{\ell}{2}$ platziert ist, ist das Moment um die $z$ Achse durch den Mittelpunkt
$$
I = \int_{-\frac{\ell}{2}}^{\frac{\ell}{2}} \frac{m}{\ell}\,x^2\,dx = \frac{m}{\ell} \cdot \frac{\ell^3}{12} = \frac{m\ell^2}{12} ,
$$
und der Wert für die Achse durch ein Ende folgt aus dem Huygens-Steiner-Theorem mit $d = \dfrac{\ell}{2}$.

Für die Scheibe der Dichte $\sigma = \dfrac{m}{\pi R^2}$ in polaren Koordinaten,
$$
I_{zz} = \int_0^{2\pi} \int_0^R \sigma\,r^2 \cdot r\,dr\,d\vartheta = \frac{m}{\pi R^2} \cdot 2\pi \cdot \frac{R^4}{4} = \frac{mR^2}{2} .
$$
Die Scheibe ist ein ebenes System mit zwei orthogonalen Durchmessern, die Achsen der Materialsymmetrie sind, daher $I_{xx} = I_{yy}$; seit $I_{zz} = I_{xx} + I_{yy}$ entspricht jeder Moment ungefähr einem Durchmesser $\dfrac{mR^2}{4}$. Für den Ring sind alle Punkte im Abstand $R$ von der $z$ Achse, also $I_{zz} = mR^2$ und durch dasselbe Argument der Moment um einen Durchmesser gleich $\dfrac{mR^2}{2}$.

Für die Festkörper-Dichtessphäre $\rho = \dfrac{3m}{4\pi R^3}$, in kugelförmigen Koordinaten, beträgt der Abstand von der $z$-Achse $r\sin\vartheta$, also
$$
I_{zz} = \int_0^{2\pi} \int_0^{\pi} \int_0^R \rho\,(r\sin\vartheta)^2\,r^2 \sin\vartheta\,dr\,d\vartheta\,d\varphi = \frac{3m}{4\pi R^3} \cdot 2\pi \cdot \frac{R^5}{5} \cdot \frac{4}{3} = \frac{2mR^2}{5} .
$$
Die Werte für die rechteckige Platte, für den Zylinder und für die kugelförmige Oberfläche werden mit analogen Integralen ermittelt.
:::
::::

## Zusammengesetzte Körper und Körper mit Aussparungen

:::osservazione{#corpi-con-fori titolo="Zusammengesetzte Körper und Körper mit Aussparungen"}
Das Trägheitsmoment ist additiv, weil es eine Summe oder ein Integral ist, das auf das System ausgedehnt wird: das Trägheitsmoment eines Systems, das aus mehreren Teilen, etwa ein und derselben Achse, gebildet wird, ist die Summe der Trägheitsmomente der Teile um diese Achse. Das gleiche gilt für die Deviationsmomente und somit für den Tensor, sofern alle Teile auf den gleichen Pol und auf den gleichen Rahmen bezogen werden.

Ein homogener Körper mit einem Loch ist als Unterschied von zwei voll Körper: der voll besetzte Körper die gesamte äußere Region, und der Körper, der das Loch besetzt, beide mit der Dichte des Körpers gegeben. Die Massen der beiden fiktiven Körper werden aus der Dichte gewonnen, und nicht aus der Masse $m$ des Körpers mit dem Loch, daher ist der erste Schritt immer die Berechnung von $\sigma$ oder $\rho$. Für eine homogene Scheibe mit Radius $R$ und Masse $m$ mit einem kreisförmigen Loch von Radius $\dfrac{R}{2}$ zentriert in der Entfernung $\dfrac{R}{2}$ vom Zentrum $O$ erhält man
$$
\sigma = \frac{m}{\pi R^2 - \pi \dfrac{R^2}{4}} = \frac{4m}{3\pi R^2} ,
\qquad
m_1 = \sigma\,\pi R^2 = \frac{4m}{3} ,
\qquad
m_2 = \sigma\,\pi \frac{R^2}{4} = \frac{m}{3} ,
$$
und das Trägheitsmoment um die Achse orthogonal zur Ebene durch $O$ gleich
$$
I_O = \frac{1}{2}\,m_1 R^2 - \left( \frac{1}{2}\,m_2 \frac{R^2}{4} + m_2 \frac{R^2}{4} \right) = \frac{2mR^2}{3} - \frac{mR^2}{8} = \frac{13\,mR^2}{24} ,
$$
wo der Moment der fehlenden Scheibe von ihrem Zentrum nach $O$ mit dem Huygens-Steiner-Theorem transportiert wurde.

::struttura{cerchi="0,0,2.2;1.1,0,1.1,foro" punti="0,0,O;1.1,0,C_2;-0.367,0,G,baricentro" quote="0 0,1.1 0,d,-1.4;0 0,2.2 0,R,-2.2" riferimento=0 titolo="Die Bohrung der Scheibe hat den Radius $\dfrac{R}{2}$ und den Mittelpunkt $C_2$ im Abstand $d = \dfrac{R}{2}$ von $O$. Der Schwerpunkt $G$ verschiebt sich zur gegenüberliegenden Seite"}

:::
