---
titolo: "Dynamik des starren Körpers und Eulersche Gleichungen"
sommario: "Aufstellen und Integrieren der Bewegungsgleichungen eines starren Körpers mit fester Achse, bei ebener Bewegung und mit festem Punkt. Physikalisches Pendel, Eulersche Gleichungen, permanente Drehungen und reguläre Präzession eines Kreisels."
---

## Impuls- und Drehimpulssatz für einen starren Körper

:::richiamo{titolo="Impuls- und Drehimpulssatz"}
Auf ein System von Massenpunkten wirken äußere Kräfte mit der Resultierenden $\vec{R}^{(e)}$ und dem resultierenden Moment $\vec{M}_O^{(e)}$ bezüglich eines festen Bezugspunkts $O$. Dann gilt
$$
\frac{d\vec{Q}}{dt} = \vec{R}^{(e)} ,
\qquad
\frac{d\vec{K}_O}{dt} = \vec{M}_O^{(e)} ,
$$
wobei $\vec{Q} = M\,\vec{v}_G$ der lineare Impuls und $\vec{K}_O$ der Drehimpuls ist. Die zweite Gleichung gilt in derselben Form mit dem Pol im Mittelpunkt der Masse $G$, auch wenn $G$ sich bewegt. Siehe das Thema über die Dynamik von Systemen.
:::

:::teorema{#momento-angolare-rigido titolo="Drehimpuls und kinetische Energie eines starren Körpers"}
Lassen Sie einen starren Körper haben Masse $M$ und Winkelgeschwindigkeit $\vec{\omega}$. Wenn die Nummer $O$ des Körpers festgelegt ist, dann
$$
\vec{K}_O = \mathbb{I}_O\,\vec{\omega} ,
\qquad
T = \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_O\,\vec{\omega} ;
$$
im allgemeinen, mit dem Pol in der Mitte der Masse,
$$
\vec{K}_G = \mathbb{I}_G\,\vec{\omega} ,
\qquad
T = \frac{1}{2}\,M\,v_G^2 + \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_G\,\vec{\omega} .
$$
Beide Ausdrücke folgen der Grundformel der starren Kinematik und dem Satz von König, sehen daher die Themen der Kinematik des starren Körpers und der Dynamik der Systeme. Der Trägheitszähner trägt die Trägheitsmomente auf der Diagonale und die Deviationsmomente, mit verändertem Zeichen, von der Diagonale,
$$
\mathbb{I}_O =
\begin{pmatrix}
I_{xx} & -I_{xy} & -I_{xz} \\
-I_{xy} & I_{yy} & -I_{yz} \\
-I_{xz} & -I_{yz} & I_{zz}
\end{pmatrix} ,
\qquad
I_{xy} = \int xy\,dm .
$$
Wenn der körperfixierte Rahmen $\xi$, $\eta$, $\zeta$ bei $O$ Trägheitsprinzip ist, ist der Tensor diagonal, mit den Hauptmomenten $A$, $B$, $C$. Diese $p$, $q$, $r$ Komponenten von $\vec{\omega}$ auf der Niere, die beiden Formeln werden $\vec{K}_O = A\,p\,\hat{e}_\xi + B\,q\,\hat{e}_\eta + C\,r\,\hat{e}_\zeta$ und $T = \dfrac{1}{2}\big( A\,p^2 + B\,q^2 + C\,r^2 \big)$, und in dieser Form werden sie in der gesamten Thema verwendet.
:::

:::osservazione{#incognite-del-moto titolo="Gleichungen und Unbekannte bei einer Starrkörperbewegung"}
Ein freier starrer Körper hat sechs Grad Freiheit, und die beiden Grundgleichungen geben sechs Skalierungsgleichungen, so dass die Bewegung durch die aktiven Kräfte und die Ausgangsdaten bestimmt wird. Wenn der Körper eingeschränkt ist, sinken die Freiheitsgrade auf $n$ und die Bindungen, die unbekannt sind, erscheinen unter den äußeren Kräften. Bei der festen Achse ($n = 1$), der planaren Bewegung ($n \le 3$) und dem festen Punkt ($n = 3$) wählt man die Bestandteile der Grundgleichungen, die allein die Lagrange-Koordinaten enthalten, integriert die Bewegung und erhält erst danach die Reaktionen aus den restlichen Gleichungen.
:::

## Der starre Körper mit fester Achse

:::definizione{#asse-fisso titolo="Starrer Körper mit fester Achse"}
Ein starrer Körper hat eine **-Achse**, wenn zwei seiner getrennten Punkte $O$ und $A$ stehen bleiben; dann bleibt die gesamte Gerade $a$ für $O$ und $A$ stehen, die Körperpunkte beschreiben Mittenumkreisungen auf der Achse und das System hat einen Freiheitsgrad. Man nimmt die $z$ Achse, die mit $a$ übereinstimmt und bezeichnet mit $\vartheta$ den Drehwinkel, gemessen gegen den Uhrzeigersinn, um $\hat{k}$, so dass $\vec{\omega} = \dot{\vartheta}\,\hat{k}$. Das Trägheitsmoment in Bezug auf die Achse wird mit $I_a = I_{zz}$ bezeichnet und ist zeitlich konstant, da die Achse auch im Körper fixiert ist. Ein Schwungrad, eine Schlitzscheibe mit horizontaler Achse und eine Tür auf den Gelenken sind starre Körper mit fester Achse.
:::

::::teorema{#equazione-asse-fisso titolo="Bewegungsgleichung für die Drehung um eine feste Achse"}
Ein starrer Körper soll eine feste Achse $a$ haben, die durch ideale Zwänge gehalten werden soll, und $M_a^{(e)}$ soll das axiale Moment im Vergleich zu $a$ der angewendeten Kräfte allein sein. Dann gilt
$$
I_a\,\ddot{\vartheta} = M_a^{(e)} .
$$
Die Gleichung enthält die einzelne unbekannte $\vartheta$, daher bestimmt sie die Bewegung, ohne dass die Reaktionen der Achse bekannt sind; dieselbe Gleichung beschreibt ein Teilchen der Masse $I_a$, das sich auf einer Linie unter der Kraft $M_a^{(e)}$ bewegt. Für ein von einem konstanten Paar $-\mathcal{M}$ gebremstes Schwungrad erhält man $\ddot{\vartheta} = -\dfrac{\mathcal{M}}{I_a}$, wodurch die Winkelgeschwindigkeit linear in der Zeit abnimmt und das Schwungrad nach $\dfrac{I_a\,\omega_0}{\mathcal{M}}$ Sekunden stoppt.

::struttura{poligoni="0,0 1.9,-1.1 1.5,-3 -0.7,-2.7 -1.1,-1" nodi="O,0,0" vincoli="O,cerniera,90" punti="0.45,-1.85,G,baricentro" tratteggi="0,0 0,-3.3" forze="0.45 -1.85,0,-1,Mg" quote="O,0.45 -1.85,d,-0.4" etichette="0.33,-1.15,ϑ" coppie="-0.75 -0.35,1,ω" titolo="Ein starrer Körper mit fester Achse senkrecht zur Blattebene hat einen Freiheitsgrad, den Winkel $\vartheta$. Sein Schwerpunkt hat den Achsabstand $d$"}

:::dimostrazione
Eine projiziert die zweite Grundgleichung mit Pol bei $O$ auf die $z$ Achse. Die Winkelgeschwindigkeit beträgt $\vec{\omega} = \dot{\vartheta}\,\hat{k}$, die dritte Komponente von $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ ist $K_{Oz} = I_{zz}\,\dot{\vartheta} = I_a\,\dot{\vartheta}$. Das Trägheitsmoment $I_a$ ist konstant, daher
$$
\frac{dK_{Oz}}{dt} = I_a\,\ddot{\vartheta} .
$$
Das axiale Moment der äußeren Kräfte ist die Summe des Moments der angewandten Kräfte und des Moments der Reaktionen der Achse. Die Bindungen sind ideal, daher sind die Reaktionen orthogonal auf die virtuellen Verschiebungen; die einzige virtuelle Verschiebung ist die Rotation um $a$, daher verschwindet die virtuelle Arbeit der Reaktionen für alle $\delta\vartheta$ und ihr axiales Moment in Bezug auf $a$ ist Null. Es bleibt $I_a\,\ddot{\vartheta} = M_a^{(e)}$.
:::
::::

:::osservazione{#energia-asse-fisso titolo="Energie als erstes Integral"}
Die kinetische Energie eines starren Körpers mit fester Achse ist $T = \dfrac{1}{2}\,I_a\,\dot{\vartheta}^2$. Wenn die angewandten Kräfte konservativ sind, mit Potential $U(\vartheta)$ und potentieller Energie $V = -U$, dann ergibt die Bewegungsgleichung das erste Integral
$$
\frac{1}{2}\,I_a\,\dot{\vartheta}^2 + V(\vartheta) = E ,
$$
weil die Arbeit der Reaktionen einer idealen und festen Bindung Null ist. Allein mit dem Gewicht hat man $V = M g\,y_G$, und das erste Integral gibt die Winkelgeschwindigkeit als Funktion der Höhe des Schwerpunkts an, ohne die Differentialgleichung zu integrieren. Eine homogene Stange mit einer Masse von $m$ und einer Länge von $\ell$, die in einem Extrem kreist, von einer Haltestelle in horizontaler Stellung gelassen, hat $I_a = \dfrac{m\,\ell^2}{3}$ und senkt den Schwerpunkt von $\dfrac{\ell}{2}$, dann $\dfrac{1}{2}\cdot\dfrac{m\,\ell^2}{3}\,\omega^2 = \dfrac{m\,g\,\ell}{2}$ und die Winkelgeschwindigkeit in vertikaler Stellung ist $\omega = \sqrt{\dfrac{3g}{\ell}}$.
:::

## Lagerreaktionen an der Achse und Auswuchten

Die Reaktionen der Achse werden aus den verbleibenden Grundgleichungen, sobald die Bewegung bekannt ist, und im Allgemeinen sie hängen von der Winkelgeschwindigkeit.

::::teorema{#reazioni-asse titolo="Lagerreaktionen an einer festen Achse"}
Sowohl ein starrer Körper mit fester Achse $z$, gebunden an die Punkte $O$ und $A = O + h\,\hat{k}$ durch zwei ideale Bindungen der Reaktionen $\vec{\Phi}_O$ und $\vec{\Phi}_A$, und $\vec{R}^{(a)}$ und $\vec{M}_O^{(a)}$ die resultierende und der Moment der aktiven Kräfte. Nehmen Sie den körperfixierten Rahmen $\xi$, $\eta$, $\zeta = z$ mit Ursprung bei $O$. Die Querkomponenten der Reaktion bei $A$ werden dann aus
$$
\begin{cases}
-h\,\Phi_{A\eta} + M^{(a)}_{O\xi} = -I_{\xi\zeta}\,\ddot{\vartheta} + I_{\eta\zeta}\,\dot{\vartheta}^2 \\[6pt]
\phantom{-}h\,\Phi_{A\xi} + M^{(a)}_{O\eta} = -I_{\eta\zeta}\,\ddot{\vartheta} - I_{\xi\zeta}\,\dot{\vartheta}^2
\end{cases}
$$
und die Reaktion bei $O$ aus der ersten Grundgleichung $\vec{\Phi}_O + \vec{\Phi}_A + \vec{R}^{(a)} = M\,\vec{a}_G$, mit
$$
\vec{a}_G = \ddot{\vartheta}\,\hat{k} \wedge (G - O) - \dot{\vartheta}^2\,(G - O)_\perp ,
$$
wobei $(G - O)_\perp$ der Bestandteil von $G - O$ orthogonal zur Achse ist. Die Reaktionen sind also die Summe eines Teils, der nur von den angewandten Kräften und einem Teil proportional zu $\ddot{\vartheta}$ und $\dot{\vartheta}^2$ abhängt, der bei jeder Bewegung verschwindet, wenn und nur wenn $(G-O)_\perp = \vec{0}$ und $I_{\xi\zeta} = I_{\eta\zeta} = 0$.

::struttura{nodi="O,0,0;A,0,4;D,1.7,3.15,-;E,-1.7,0.85,-" aste="O-A;D-E" vincoli="O,cerniera;A,cerniera,90" punti="0,2,G,baricentro" tratteggi="0,2 0,3.7" reazioni="O,1.1,0,Φ_O;A,-1.1,0,Φ_A" etichette="0.38,2.9,α" quote="O,A,h,-0.95" titolo="An eine Welle zwischen den Lagern $O$ und $A$ angeschweißter Körper. Die Querreaktionen hängen über die Deviationsmomente von $\ddot{\vartheta}$ und $\dot{\vartheta}^2$ ab"}

:::dimostrazione
Man projiziert die Grundgleichungen auf den körperfixierten Rahmen. Aus der Grundformel der starren Kinematik, mit $O$ fixiert, hat man $\vec{v}_G = \vec{\omega} \wedge (G-O)$ und somit
$$
\vec{a}_G = \dot{\vec{\omega}} \wedge (G - O) + \vec{\omega} \wedge \big( \vec{\omega} \wedge (G-O) \big) = \ddot{\vartheta}\,\hat{k} \wedge (G-O) - \dot{\vartheta}^2\,(G-O)_\perp ,
$$
die die erste Grundgleichung in Form der Aussage gibt. Für die zweite beginnt man mit $\vec{K}_O = \mathbb{I}_O\,\vec{\omega}$ mit $\vec{\omega} = \dot{\vartheta}\,\hat{e}_\zeta$, das heißt
$$
\vec{K}_O = -I_{\xi\zeta}\,\dot{\vartheta}\,\hat{e}_\xi - I_{\eta\zeta}\,\dot{\vartheta}\,\hat{e}_\eta + I_a\,\dot{\vartheta}\,\hat{e}_\zeta ,
$$
wo die drei Produkte und Trägheitsmomente konstant sind, da der Rahmen im Körper fixiert ist. Die Ableitung eines Vektors im raumfesten Bezugssystem wird aus dem im körperfixierten Rahmen durch Zugabe von $\vec{\omega} \wedge \vec{K}_O$ gewonnen
$$
\frac{d\vec{K}_O}{dt} = \big( -I_{\xi\zeta}\,\ddot{\vartheta} + I_{\eta\zeta}\,\dot{\vartheta}^2 \big)\,\hat{e}_\xi + \big( -I_{\eta\zeta}\,\ddot{\vartheta} - I_{\xi\zeta}\,\dot{\vartheta}^2 \big)\,\hat{e}_\eta + I_a\,\ddot{\vartheta}\,\hat{e}_\zeta .
$$
Das Moment der äußeren Kräfte gegenüber $O$ ist $\vec{M}_O^{(a)} + (A - O) \wedge \vec{\Phi}_A$, weil die Reaktion bei $O$ Nullmoment gegenüber $O$ hat; seit $A - O = h\,\hat{e}_\zeta$ ist das Kreuzprodukt $h\,(-\Phi_{A\eta}\,\hat{e}_\xi + \Phi_{A\xi}\,\hat{e}_\eta)$. Die Komponenten entlang $\hat{e}_\xi$ und entlang $\hat{e}_\eta$ zu quadrieren, erhält man das System der Aussage, während die Komponente entlang $\hat{e}_\zeta$ die Bewegungsgleichung reproduziert.
:::
::::

:::definizione{#bilanciamento titolo="Statisches und dynamisches Auswuchten"}
Ein starrer Körper mit fester Achse ist **statisches Gleichgewicht** wenn sein Schwerpunkt auf der Drehachse liegt, so dass $\vec{a}_G = \vec{0}$ in jedem Bewegung. Es ist **dynamisch ausgeglichen**, wenn die Drehachse eine Hauptträgheitsachse an einem ihrer Punkte ist, d.h. $I_{\xi\zeta} = I_{\eta\zeta} = 0$. Wenn beide Bedingungen halten, stimmen die Reaktionen der Lager mit denen überein, die in der Statik berechnet werden, unabhängig von der Winkelgeschwindigkeit, und dies ist der Grund, warum Wellen, Räder und Rotoren vor der Rotation ausgeglichen werden. Ein Rad mit einem Massefehler von $m$ im Abstand von $e$ von der Achse balanciert sich statisch durch Zugabe einer $m'$ diametral entgegengesetzten Masse mit $m'e' = m\,e$, und bei der Winkelgeschwindigkeit von $\omega$ erzeugt der ungleichgewichtige Fehler Reaktionen, die im Verhältnis zu $m\,e\,\omega^2$ stehen, die mit dem Quadrat der Drehung wachsen.
:::

:::attenzione
Statisches Auswuchten bedeutet nicht dynamisches Auswuchten. Eine homogene Stange mit einer Masse von $m$ und einer Länge von $\ell$, die für ihren mittleren Punkt $G$ an einem vertikalen Baum geschweißt wurde, mit $G$ auf der Achse und der geneigten Stange von $\alpha$ auf der Achse, ist statisch ausgewogen, weil $\vec{a}_G = \vec{0}$. Das Deviationsmoment in Bezug auf den körperfesten Rahmen ist jedoch
$$
I_{\xi\zeta} = \int \xi\,\zeta\,dm = \frac{m}{\ell}\int_{-\ell/2}^{\ell/2} s^2 \sin\alpha \cos\alpha \,ds = \frac{m\,\ell^2}{24}\,\sin 2\alpha ,
$$
die sich von Null für $0 < \alpha < \dfrac{\pi}{2}$ unterscheidet. Bei $\dot{\vartheta} = \omega$ Konstanten üben die beiden Lager, im Abstand $h$, dann zwei entgegengesetzte Kräfte der Größenordnung aus
$$
\frac{m\,\ell^2\,\omega^2\,\sin 2\alpha}{24\,h} ,
$$
die mit der Welle rotieren und für $\alpha = \dfrac{\pi}{4}$ die größten sind.
:::

## Das physikalische Pendel

::::teorema{#pendolo-composto titolo="Physikalisches Pendel"}
Ein starrer Körper der Masse $M$ sei allein dem Gewicht unterworfen und werde durch ideale Bindungen einer festen horizontalen Achse $a$ unterworfen, die nicht durch die Mitte der Masse hindurchgeht, und $d$ sei der Abstand von $G$ von der Achse und $I_a$ das Trägheitsmoment in Bezug auf $a$. Die Gleichung der Bewegung ist, um $\vartheta$ den Winkel zu bezeichnen, den die Ebene mit der vertikalen Ebene bildet, die $a$ und $G$ enthält
$$
I_a\,\ddot{\vartheta} = -M\,g\,d\,\sin\vartheta ,
$$
die Gleichung eines einfachen Pendels der Länge ist
$$
\ell_r = \frac{I_a}{M\,d} .
$$
Die kleinen Schwingungen etwa $\vartheta = 0$ haben Kreisfrequenz und Periode
$$
\omega = \sqrt{\frac{M\,g\,d}{I_a}} ,
\qquad
\mathcal{T} = 2\pi\sqrt{\frac{I_a}{M\,g\,d}} .
$$
Das Theorem dient dazu, $g$ zu messen und verschiedene Körper zu vergleichen, da zwei Körper mit dem gleichen $\ell_r$ mit dem gleichen Zeitraum oszillieren, unabhängig von ihrer Form. Für einen homogenen Stab der Länge $\ell$, der an einem Ende aufgehängt ist, hat man $I_a = \dfrac{m\,\ell^2}{3}$ und $d = \dfrac{\ell}{2}$, also $\ell_r = \dfrac{2\ell}{3}$ und die Periode ist die eines einfachen Pendels zwei Drittel so lang wie die Stange.

:::dimostrazione
Das axiale Moment des Gewichts in Bezug auf $a$ wird als Moment des resultierenden $-M g\,\hat{\jmath}$ berechnet, das bei $G$ angewendet wird. Der Abstand von $G$ zur Achse beträgt $d$, der Hebelarm des Gewichts in Bezug auf die Achse ist die horizontale Projektion dieser Distanz, das heißt $d\,\sin\vartheta$; das Moment neigt dazu, den Körper wieder in Richtung $\vartheta = 0$ zu bringen, daher hat es das Zeichen gegenüber $\vartheta$ und entspricht $-M g\,d\,\sin\vartheta$. Die Bindung ist ideal, daher erhält man durch die Bewegungsgleichung um eine feste Achse $I_a\,\ddot{\vartheta} = -M g\,d \sin\vartheta$. Die Teilung durch $I_a$ und die Einführung $\ell_r = \dfrac{I_a}{M d}$ hat man $\ddot{\vartheta} = -\dfrac{g}{\ell_r}\,\sin\vartheta$, das ist die Gleichung des einfachen Pendels der Länge $\ell_r$. Bei kleinen $|\vartheta|$ ersetzt man $\sin\vartheta$ durch $\vartheta$ und erhält die Gleichung des harmonischen Oszillators $\ddot{\vartheta} + \dfrac{g}{\ell_r}\,\vartheta = 0$, der Kreisfrequenz $\sqrt{\dfrac{g}{\ell_r}} = \sqrt{\dfrac{M g d}{I_a}}$.
:::
::::

:::definizione{#lunghezza-ridotta titolo="Reduzierte Pendellänge und Schwingungsmittelpunkt"}
Die **verringerte Länge** eines zusammengesetzten Pendels beträgt $\ell_r = \dfrac{I_a}{M\,d}$, d. h. die Länge des einfachen Pendels, das in derselben Periode schwingt. Der Punkt $O^*$ des Balkens, der von der Achse ausgeht, durchläuft $G$ und liegt im Abstand $\ell_r$ von der Achse, wird als **Zentrum der Schwingung** bezeichnet. Beim Huygens-Steiner-Theorem hat man $I_a = I_G + M d^2$, also, der um $\rho$ den Kreisradius um das Schwerpunkt in Richtung der Achse bezeichnet,
$$
\ell_r = d + \frac{\rho^2}{d} > d ,
$$
also liegt das Zentrum der Schwingung immer jenseits des Schwerpunkts.

::struttura{poligoni="-0.95,-1.9 0.95,-1.9 0.95,-3.5 -0.95,-3.5" nodi="A,0,0;B,0,-1.9,-" aste="A-B" vincoli="A,cerniera,90" punti="0,-2.7,G,baricentro;0,-3.8,O*,centro" tratteggi="0,0 0,-4.2" quote="A,0 -2.7,d,0.75;A,0 -3.8,ℓ_r,-1.5" titolo="Beim physikalischen Pendel beträgt der Achsabstand des Schwerpunkts $d$ und der des Schwingungsmittelpunkts $O^*$ beträgt $\ell_r = d + \dfrac{\rho^2}{d}$"}

:::

:::osservazione{#reversibilita titolo="Umkehrbarkeit und kürzeste Periodendauer"}
Zwei Eigenschaften folgen dem Ausdruck $\ell_r = d + \dfrac{\rho^2}{d}$. Die Unterspannung des Körpers im Zentrum der Schwingung, d.h. unter $d' = \ell_r - d = \dfrac{\rho^2}{d}$, die neue reduzierte Länge ist
$$
\ell_r' = d' + \frac{\rho^2}{d'} = \frac{\rho^2}{d} + d = \ell_r ,
$$
Daher ändert sich die Periode nicht und die beiden Punkte tauschen ihre Rollen; Katers umkehrbares Pendel wird auf diesem Grundstück aufgebaut. $\ell_r$ ist außerdem für $d = \rho$ mit $\ell_r = 2\rho$ am kleinsten, daher ist die Periode bei allen Achsen parallel zu einer festen Richtung am kleinsten, wenn der Abstand von $G$ von der Achse dem Kreisradius um die Massemitte entspricht. Für einen homogenen Stab $\rho^2 = \dfrac{\ell^2}{12}$ ist der Zeitraum daher für $d = \dfrac{\ell}{2\sqrt{3}}$ klein und entspricht $2\pi\sqrt{\dfrac{\ell}{g\sqrt{3}}}$.

::grafico{f="x+1/x" xmin=0 xmax=4 ymin=0 ymax=5 punti="1,2,pieno" nomi="d,ℓr" titolo="Die reduzierte Pendellänge $\ell_r = d + \dfrac{\rho^2}{d}$, dargestellt für $\rho = 1$, erreicht ihr Minimum $2\rho$ bei $d = \rho$. Zwei Abstände $d$ und $d'$ mit $d\,d' = \rho^2$ ergeben dieselbe Schwingungsdauer"}

:::

## Ebene Starrkörperbewegung

:::teorema{#moto-rigido-piano titolo="Bewegungsgleichungen der ebenen Starrkörperbewegung"}
Ein starrer Körper soll sich in der Ebene $Oxy$ bewegen, d.h. mit $\vec{\omega} = \dot{\vartheta}\,\hat{k}$ und mit dem Mittelpunkt der Masse in der Ebene, und $I_G$ sei das Trägheitsmoment in Bezug auf die Achse durch $G$ senkrecht zur Ebene. Das System hat höchstens drei Freiheitsgrade, beschrieben durch $x_G$, $y_G$ und $\vartheta$, und die Grundgleichungen reduzieren sich auf die drei skalaren Gleichungen
$$
\begin{cases}
M\,\ddot{x}_G = R_x^{(e)} \\[4pt]
M\,\ddot{y}_G = R_y^{(e)} \\[4pt]
I_G\,\ddot{\vartheta} = M_{Gz}^{(e)}
\end{cases}
$$
Das System der drei Gleichungen genügt, um die Bewegung und die Reaktionen zu bestimmen. Man beseitigt die Reaktionen zwischen den drei Gleichungen und den Zwangsgleichungen, bis so viele Gleichungen bestehen bleiben, wie es Freiheitsgrade gibt, integriert die Bewegung und geht dann zurück zur Berechnung der Reaktionen. Für einen Stab, der an einem Ende auf einer glatten horizontalen Ebene ruht und von der Ruhe befreit wird, verschwinden die horizontalen Kräfte, daher $\ddot{x}_G = 0$ und der Schwerpunkt steigt entlang einer vertikalen Linie ab.
:::

:::osservazione{#polo-nel-contatto titolo="Drehimpulssatz mit dem Berührungspunkt als Bezugspunkt"}
Für eine Scheibe, die ohne Abrutschen auf einer geraden Führung rollt, ist der Kontaktpunkt $C$ der Momentanpol, aber es ist kein fester Punkt, daher muss die zweite Grundgleichung mit Pol $C$ gerechtfertigt werden. Für einen beweglichen Pol $P$ hat man $\dfrac{d\vec{K}_P}{dt} = \vec{M}_P^{(e)} - M\,\vec{v}_P \wedge \vec{v}_G$. Unter der Annahme als $P$ der geometrische Kontaktpunkt, seine Geschwindigkeit ist parallel zur Führung und $\vec{v}_G$ ist parallel zur Führung, daher verschwindet das Kreuzprodukt; darüber hinaus $\vec{K}_C = I_C\,\dot{\vartheta}\,\hat{k}$ mit $I_C = I_G + M R^2$ Konstante, weil der Abstand von $G$ vom Kontakt gleich dem Radius bleibt. Für eine Scheibe auf einer geraden Führung erhält man daher $I_C\,\ddot{\vartheta} = M_{Cz}^{(e)}$, und die Wahl dieses Pols ist bequem, weil die Reaktion des Kontakts Nullmoment hat.
:::

::::teorema{#rotolamento-su-piano-inclinato titolo="Rollen ohne Gleiten auf einer schiefen Ebene"}
Lassen Sie einen Körper der Masse $m$ und Radius $R$, mit dem Mittelpunkt der Masse auf der Achse der Figur und Trägheitsmoment um die Mitte der Masse $I_G = \beta\,m\,R^2$, rollen, ohne auf einer Ebene zu rutschen, die um $\alpha$ zur Horizontalen geneigt ist. Dann sind die Beschleunigung des Schwerpunkts und die Reibungskraft
$$
a_G = \frac{g\,\sin\alpha}{1 + \beta} ,
\qquad
F_a = \frac{\beta}{1 + \beta}\,m\,g\,\sin\alpha ,
$$
und Reinwalzen möglich ist, mit einem Koeffizienten der Haftreibung $f_s$, so lange
$$
\tan\alpha \le \frac{1 + \beta}{\beta}\,f_s .
$$
Körper mit kleineren $\beta$ fallen schneller, unabhängig von Masse und Radius. Für die Kreisscheibe $\beta = \dfrac{1}{2}$ und $a_G = \dfrac{2}{3}\,g\sin\alpha$, für die Festkugel $\beta = \dfrac{2}{5}$ und $a_G = \dfrac{5}{7}\,g\sin\alpha$, für den dünnen Ring $\beta = 1$ und $a_G = \dfrac{1}{2}\,g\sin\alpha$.

::struttura{linee="0,0 6,3.46 6,0 0,0" cerchi="2.57,2.48,0.86" punti="2.57,2.48,G,baricentro;3,1.73,C,centro" forze="2.57 2.48,0,-1,mg" reazioni="3 1.73,-0.6,1.04,N;3 1.73,0.95,0.55,F_a" etichette="1.05,0.26,α" coppie="2.57 2.48,1,ω" titolo="Ohne Gleiten rollende Scheibe mit Gewichtskraft in $G$ sowie Normalkraft $N$ und Reibungskraft $F_a$ im Berührungspunkt $C$"}

:::dimostrazione
Man nimmt die Achse der Abszisse entlang der Ebene, nach unten ausgerichtet, bezeichnet durch $x$ die Abszisse von $G$ und durch $\vartheta$ den gegen den Uhrzeigersinn gemessenen Drehwinkel. Der Zustand des reinen Rollens bindet die Drehung an die Übertragung, $\dot{x} = R\,\dot{\vartheta}$, dann $a_G = \ddot{x} = R\,\ddot{\vartheta}$ und das System hat einen Freiheitsgrad. Die äußeren Kräfte sind das Gewicht, die normale Reaktion $N$ und die Reibungskraft $F_a$, die am Kontaktpunkt aufgebracht wird. Die Projektion der ersten Grundgleichung entlang der Ebene und die zweite Grundgleichung mit Pol bei $G$ geben
$$
\begin{cases}
m\,a_G = m\,g\,\sin\alpha - F_a \\[4pt]
\beta\,m\,R^2\,\dfrac{a_G}{R} = F_a\,R
\end{cases}
$$
Aus der zweiten Gleichung erhält man $F_a = \beta\,m\,a_G$; das Ersetzen in die erste erhält $m\,a_G\,(1+\beta) = m g \sin\alpha$, woher die beiden Ausdrücke der Aussage. Der Kontakt ist ein reines Rollen, solange die erforderliche Haftreibungskraft den maximalen Wert $f_s\,N = f_s\,m\,g\cos\alpha$, d. h. $\dfrac{\beta}{1+\beta}\,m g \sin\alpha \le f_s\,m g \cos\alpha$, nicht überschreitet, was die Bedingung für den Winkel ist.
:::
::::

:::osservazione{#attrito-volvente titolo="Rollreibung"}
Beim Rollen eines verformbaren Körpers erfolgt der Kontakt über einen kleinen Bereich und die Reaktionskraft der Ebene erweist sich als nach vorne verschoben in Bezug auf die geometrische Berührpunkt. Diese Situation wird durch die Aufnahme eines Widerstandspaares zur normalen Reaktion modelliert, dessen Moment höchstens $f_v\,N$ beträgt, mit $f_v$ einem **Koeffizienten der Walzreibung**, der die Abmessungen einer Länge hat und in Metern gemessen wird. Das Paar widersetzt sich der Rotation, daher für einen Körper, der auf einer horizontalen Ebene rollt, wird die Bewegungsgleichung etwa $G$ zu $I_G\,\ddot{\vartheta} = F_a\,R - f_v\,N$ und der Körper verlangsamt sich auch ohne Rutschen. Die Werte von $f_v$ sind klein, von der Größenordnung $10^{-4}\,\mathrm{m}$ für Stahl auf Stahl, und in den Problemen dieses Themas werden sie vernachlässigt, wenn nicht anders angegeben.
:::

## Eulersche Gleichungen für den starren Körper mit festem Punkt

:::richiamo{titolo="Ableitung eines Vektors in zwei Bezugssystemen"}
$\vec{w}(t)$ sei ein Vektor und $(\Omega; \xi, \eta, \zeta)$ sei ein bewegter Rahmen mit Winkelgeschwindigkeit $\vec{\omega}$ in Bezug auf den festen Rahmen. Dann gilt
$$
\left( \frac{d\vec{w}}{dt} \right)_{\!\text{fest}} = \left( \frac{d\vec{w}}{dt} \right)_{\!\text{bewegt}} + \vec{\omega} \wedge \vec{w} ,
$$
wobei die Ableitung im bewegten Bezugssystem berechnet wird, indem die Komponenten allein entlang $\hat{e}_\xi$, $\hat{e}_\eta$, $\hat{e}_\zeta$ unterschieden werden. Siehe das Thema auf der Kinematik des Punktes und auf relativen Bewegungen.
:::

::::teorema{#equazioni-di-eulero titolo="Eulersche Gleichungen"}
Ein starrer Körper soll den Punkt $O$ festsetzen, $\xi$, $\eta$, $\zeta$ ein körperfestes Rahmenprinzip der Trägheit bei $O$ sein, mit den Hauptmomenten $A$, $B$, $C$ und $p$, $q$, $r$ die Bestandteile von $\vec{\omega}$ in diesem Rahmen sein. Bezeichnend durch $M_\xi$, $M_\eta$, $M_\zeta$ die Komponenten des Moments der äußeren Kräfte in Bezug auf $O$, die **Eulergleichungen** halten
$$
\begin{cases}
A\,\dot{p} + (C - B)\,q\,r = M_\xi \\[4pt]
B\,\dot{q} + (A - C)\,r\,p = M_\eta \\[4pt]
C\,\dot{r} + (B - A)\,p\,q = M_\zeta
\end{cases}
$$
Das System enthält die drei Unbekannten $p$, $q$, $r$ und enthält nicht die Reaktion der Bindung bei $O$, die Nullmoment in Bezug auf $O$ hat, daher bestimmen die drei Gleichungen die Winkelgeschwindigkeit, und von ihr geht man zurück zu den Eulerwinkeln und zur Reaktion bei $O$. Die quadratischen Terme $(C-B)qr$ und die beiden anderen sind darauf zurückzuführen, dass sich der Bezugsrahmen dreht. Auf einer festen Achse, wo $p = q = 0$, sie verschwinden und nur $C\,\dot{r} = M_\zeta$ bleibt.

::struttura{nodi="O,0,0" poligoni="0.6,0.5 3.3,1.1 3.9,2.9 1.4,3.3" frecce="0,0,3.1,2.1,ζ;0,0,2.6,-0.75,ξ;0,0,0.3,2.9,η" punti="2.4,1.95,G,baricentro" reazioni="0 0,1.1,-1.05,Φ_O" vincoli="O,cerniera" riferimento=0 titolo="Starrer Körper mit festem Punkt $O$ und körperfesten Hauptträgheitsachsen $\xi$, $\eta$ und $\zeta$. Er hat drei Freiheitsgrade. Die Zwangskraft $\vec{\Phi}_O$ hat bezüglich $O$ kein Moment"}

:::dimostrazione
Man beginnt mit der zweiten Grundgleichung mit dem Pol an der festen Stelle $O$, das heißt $\dfrac{d\vec{K}_O}{dt} = \vec{M}_O^{(e)}$. Der Rahmen ist im Körper fixiert und der Trägheitsvortrieb bei $O$, also
$$
\vec{K}_O = A\,p\,\hat{e}_\xi + B\,q\,\hat{e}_\eta + C\,r\,\hat{e}_\zeta ,
$$
wobei $A$, $B$, $C$ konstant sind. Die Ableitung im körperfixierten Rahmen wird durch die Differentiation der Komponenten allein erhalten, also entspricht es $A\,\dot{p}\,\hat{e}_\xi + B\,\dot{q}\,\hat{e}_\eta + C\,\dot{r}\,\hat{e}_\zeta$, und durch die Ableitung eines Vektors in zwei Rahmen fügt man $\vec{\omega} \wedge \vec{K}_O$ hinzu. Das Kreuzprodukt hat Komponenten
$$
\vec{\omega} \wedge \vec{K}_O = (C - B)\,q\,r\,\hat{e}_\xi + (A - C)\,r\,p\,\hat{e}_\eta + (B - A)\,p\,q\,\hat{e}_\zeta ,
$$
wie man durch Berechnung der formalen Determinanten mit den Zeilen $(\hat{e}_\xi, \hat{e}_\eta, \hat{e}_\zeta)$, $(p, q, r)$ und $(Ap, Bq, Cr)$ erhält. Die Equating Komponente durch Komponente auf die Ableitung von $\vec{K}_O$ erhält man die drei Gleichungen. Die Reaktion der Bindung wird bei $O$ angewendet, daher ist ihr Moment in Bezug auf $O$ gleich Null und nur die angewandten Kräfte erscheinen in $\vec{M}_O^{(e)}$.
:::
::::

## Drehmomentfreie Bewegungen und stationäre Drehungen

:::teorema{#integrali-primi-poinsot titolo="Erste Integrale der Poinsotschen Bewegung"}
Es wird **moto auf Poinsot** oder Bewegung durch Trägheit genannt, die Bewegung eines starren Körpers mit einem festen Punkt, an dem der Moment der aktiven Kräfte im Vergleich zu $O$ ist null. In einer solchen Bewegung ist der Vektor $\vec{K}_O$ konstant und die kinetische Energie konstant, daher
$$
A\,p^2 + B\,q^2 + C\,r^2 = 2T ,
\qquad
A^2 p^2 + B^2 q^2 + C^2 r^2 = |\vec{K}_O|^2 .
$$
Die erste Gleichheit ergibt sich aus dem kinetischen Energiesatz, weil die Bindung bei $O$ ideal und fixiert ist und die angewandten Kräfte Nullmoment haben; die zweite folgt aus der zweiten Grundgleichung. Die beiden Beziehungen beschränken sich auf $|\vec{\omega}|$ auf einen Intervall. Nach der Fixierung von $T$ und $|\vec{K}_O|$ bewegt sich der Vektor $\vec{\omega}$ im körperfixierten Rahmen auf dem Schnittpunkt eines Ellipsoids und einer Kugel, so dass $|\vec{\omega}|$ zwischen einem Mindestwert und einem maximalen Wert oszilliert, der von den beiden ersten Integralen abgerechnet werden kann. Ein freier Satelliten und eine in die Luft geworfene Münze bewegen sich in der Poinsot, weil das Gewicht im Vergleich zum Schwerpunkt jetzt null ist.
:::

::::teorema{#rotazioni-permanenti titolo="Stationäre Drehungen und ihre Stabilität"}
Lassen Sie eine Poinsotbewegung eines Körpers mit verschiedenen Hauptmomenten $A$, $B$, $C$ gegeben werden. Die Bewegung ist eine **Dauerdrehung**, das ist $\vec{\omega}$ ist konstant in Größe, Richtung und Sinn, wenn und nur, wenn $\vec{\omega}$ ist entlang einer Hauptträgheitsachse bei $O$ gerichtet. Außerdem sind die permanenten Rotationen um die Achse des größten Trägheitsmoments und um die Achse des kleinsten Moments stabil, in dem Sinne, dass eine kleine anfängliche Störung von $\vec{\omega}$ klein bleibt; die Rotation um die Achse des Zwischenmoments ist instabil. Das Ergebnis erklärt, warum Satelliten stabilisiert werden, indem sie sich um die Achse des größten Trägheitsmoments drehen und warum ein Körper, der fast um die Zwischenachse gestartet wurde, nach einigen Drehungen seine Orientierung ändert.

::struttura{poligoni="-2,-1 2,-1 2,1 -2,1" nodi="G,0,0,-" frecce="0,0,2.9,0,ξ;0,0,0,1.9,η" punti="0,0,G,baricentro" etichette="0.42,-0.3,ζ uscente" quote="-2 -1,2 -1,2ℓ,0.75;2 -1,2 1,ℓ,0.75" titolo="Homogene rechteckige Platte mit Seitenlängen $2\ell$ und $\ell$. Die Hauptträgheitsmomente in $G$ sind $A = \dfrac{m\,\ell^2}{12}$, $B = \dfrac{m\,\ell^2}{3}$ und $C = \dfrac{5\,m\,\ell^2}{12}$, also ist $\eta$ die mittlere Achse"}

:::dimostrazione
Man setzt den Moment gleich Null in den Euler-Gleichungen. Wenn $\vec{\omega} = p_0\,\hat{e}_\xi$ mit $p_0$ Konstanten, dann $q = r = 0$ und die drei Gleichungen erfüllt sind, ist daher die Rotation um eine Hauptachse eine mögliche Bewegung. Umgekehrt, wenn $\vec{\omega}$ konstant ist dann $\dot{p} = \dot{q} = \dot{r} = 0$ und die Gleichungen $(C-B)qr = 0$, $(A-C)rp = 0$, $(B-A)pq = 0$; da $A$, $B$, $C$ sind unterschiedlich, die drei Produkte $qr$, $rp$, $pq$ verschwinden, so dass höchstens einer der drei Komponenten unterscheidet sich von Null und $\vec{\omega}$ ist entlang einer Hauptachse gerichtet.

Für die Stabilität untersucht man die Rotation um $\xi$, Einstellung $p = p_0 + \varepsilon$ mit $q$ und $r$ klein. Die erste Gleichung ergibt $\dot{\varepsilon} = 0$ und die anderen beiden werden
$$
\begin{cases}
B\,\dot{q} = (C - A)\,r\,p_0 \\[4pt]
C\,\dot{r} = (A - B)\,p_0\,q
\end{cases}
$$
Differentiation der ersten und Ersatz der zweiten erhält
$$
\ddot{q} = \frac{(C-A)(A-B)}{B\,C}\,p_0^2\,q .
$$
Wenn $A$ der größte oder der kleinste unter den drei Momenten ist, haben die beiden Faktoren $(C-A)$ und $(A-B)$ entgegengesetzte Zeichen, daher ist der Koeffizient negativ und $q$ oszilliert harmonisch mit Amplitude der Reihenfolge der ursprünglichen Datum; das gleiche gilt für $r$, daher ist die Rotation stabil. Wenn $A$ das Zwischenmoment ist, haben die beiden Faktoren dasselbe Zeichen, der Koeffizient ist positiv und die allgemeine Lösung enthält das wachsende exponentielle $e^{\lambda t}$ mit $\lambda = p_0\sqrt{\dfrac{(C-A)(A-B)}{BC}}$, daher ist die Rotation instabil.
:::
::::

:::attenzione
Die Instabilität der Rotation um die Zwischenachse betrifft die drehmomentfreie Bewegung, nicht die Geometrie der Massen allein. Für die rechteckige Lamina der Seiten $2\ell$ und $\ell$ hat man $A = \dfrac{m\,\ell^2}{12}$, $B = \dfrac{m\,\ell^2}{3}$, $C = \dfrac{5\,m\,\ell^2}{12}$, und die Eulergleichungen der drehmomentfreien Bewegung sind $\dot{p} = -q\,r$, $\dot{q} = r\,p$, $\dot{r} = -\dfrac{3}{5}\,p\,q$. Die Lamina mit $\vec{\omega}$ fast parallel zur Zwischenachse $\eta$ startet, die Störung wächst mit $\lambda = q_0\sqrt{\dfrac{3}{5}}$ und nach einigen Drehungen dreht sich die Lamina um eine völlig andere Richtung; mit $\vec{\omega}$ fast parallel zu $\xi$ oder zu $\zeta$ bleibt die Störung stattdessen klein.
:::

## Reguläre Präzessionen und Kreiselwirkung

:::definizione{#precessione-regolare titolo="Reguläre Präzession"}
Ein starrer Körper mit einem festen Punkt $O$ wird **Giroskop** genannt, wenn er kreisförmig strukturiert ist im Vergleich zu $O$, d.h. wenn zwei Hauptmomente in $O$ gleich sind, $A = B$; die Achse des dritten Hauptmoments $C$ wird als Figurachse bezeichnet. Die Bewegung des Gyroskops ist eine **regelmäßige Präzession**, wenn die Achse der Abbildung $\zeta$ einen konstanten Winkel $\vartheta$ mit einer festen Linie durch $O$ bildet, die sogenannte Präzessionsachse, und die Euler Winkel $\psi$ und $\varphi$ gleichmäßig variieren:
$$
\dot{\psi} = \Omega \ \text{konstant} ,
\qquad
\dot{\varphi} \ \text{konstant} ,
\qquad
\vartheta \ \text{konstant} .
$$
Die Winkelgeschwindigkeit zersetzt sich dann als $\vec{\omega} = \Omega\,\hat{k} + \dot{\varphi}\,\hat{e}_\zeta$, die Summe der Präzessionsgeschwindigkeit um die feste Achse und der Spingeschwindigkeit um die Figurenachse. Die Knospe, die sich schwingt, ohne zu schwingen, und die Erdachse, die einen Kegel in etwa sechsundzwanzigtausend Jahren beschreibt, bewegen sich von regelmäßiger Vorherrschaft.
:::

::::teorema{#condizione-precessione-regolare titolo="Bedingung für die reguläre Präzession des schweren Kreisels"}
Lassen Sie ein schweres Gyroskop der Masse $M$ haben Punkt $O$, Hauptmomente $A = B$ und $C$ bei $O$ und Schwerpunkt auf der Achse der Abbildung in Abstand $d$ von $O$. Eine regelmäßige Vorführung mit Nution $\vartheta \in (0, \pi)$, Geschwindigkeit $\Omega$ und Axial-Komponente $r = \dot{\varphi} + \Omega\cos\vartheta$ ist möglich, wenn und nur wenn
$$
C\,\Omega\,r - A\,\Omega^2 \cos\vartheta = M\,g\,d .
$$
Bei der horizontalen Figurenachse, d.h. $\vartheta = \dfrac{\pi}{2}$, reduziert sich der Zustand auf $C\,\Omega\,\dot{\varphi} = M g d$, also
$$
\Omega = \frac{M\,g\,d}{C\,\dot{\varphi}} .
$$
Die Präzessionsgeschwindigkeit ist umgekehrt proportional zur Spingeschwindigkeit, daher geht ein schneller Top langsam vor. Bei einer homogenen Scheibe von $m$ Masse und Radius $R$ hat man $C = \dfrac{m\,R^2}{2}$ und das Verhältnis wird $\Omega = \dfrac{2\,g\,d}{R^2\,\dot{\varphi}}$.

::struttura{nodi="O,0,0" frecce="0,0,0,3.4,asse di precessione;0,0,1.95,2.4,ζ" tratteggi="0,0 2.6,3.2" cerchi="1.5,1.85,0.62" punti="1.5,1.85,G,baricentro" forze="1.5 1.85,0,-1,Mg" coppie="0 2.75,1,Ω;1.95 2.4,1,φ̇" etichette="0.42,2.05,ϑ" riferimento=0 titolo="Bei regulärer Präzession bildet die Figurenachse $\zeta$ mit der Präzessionsachse den konstanten Winkel $\vartheta$ und dreht sich mit Winkelgeschwindigkeit $\Omega$ um sie"}

:::dimostrazione
Man schreibt die Komponenten von $\vec{\omega}$ in den körperfixierten Rahmen mit Hilfe der Euler-Winkel, das heißt $p = \dot{\psi}\sin\vartheta\sin\varphi + \dot{\vartheta}\cos\varphi$, $q = \dot{\psi}\sin\vartheta\cos\varphi - \dot{\vartheta}\sin\varphi$ und $r = \dot{\varphi} + \dot{\psi}\cos\vartheta$. In der regelmäßigen Präzession hat man $\dot{\vartheta} = 0$, $\dot{\psi} = \Omega$ und $\dot{\varphi}$ konstant, daher
$$
p = \Omega\sin\vartheta\sin\varphi ,
\qquad
q = \Omega\sin\vartheta\cos\varphi ,
\qquad
\dot{p} = \dot{\varphi}\,q ,
\qquad
\dot{q} = -\dot{\varphi}\,p .
$$
Der Moment des Gewichts im Vergleich zu $O$ ist $\vec{M}_O = d\,\hat{e}_\zeta \wedge (-M g\,\hat{k})$ wert. Ausdrucks $\hat{k} = \sin\vartheta\sin\varphi\,\hat{e}_\xi + \sin\vartheta\cos\varphi\,\hat{e}_\eta + \cos\vartheta\,\hat{e}_\zeta$ erhält man
$$
\vec{M}_O = M g d \sin\vartheta\cos\varphi\,\hat{e}_\xi - M g d \sin\vartheta\sin\varphi\,\hat{e}_\eta = \frac{M g d}{\Omega}\,\big( q\,\hat{e}_\xi - p\,\hat{e}_\eta \big) .
$$
Eine ersetzt in die erste Euler-Gleichung, mit $B = A$:
$$
A\,\dot{\varphi}\,q + (C - A)\,q\,r = \frac{M g d}{\Omega}\,q .
$$
Da $\vartheta \in (0,\pi)$ und $\Omega \neq 0$, die Bestandteile $p$ und $q$ Sie sind nicht beide identisch null, so dass Sie teilen können durch $q$ zu Zeiten, in denen $q \neq 0$ und man erhält $A\,\dot{\varphi} + (C-A)\,r = \dfrac{M g d}{\Omega}$. Multiplikation durch $\Omega$ und Ersatz $\dot{\varphi} = r - \Omega\cos\vartheta$ bekommt man
$$
A\,\Omega\,r - A\,\Omega^2\cos\vartheta + C\,\Omega\,r - A\,\Omega\,r = M g d ,
$$
Das ist die Beziehung der Aussage. Die zweite Euler-Gleichung gibt die gleiche Beziehung, während die dritte auf $C\,\dot{r} = 0$ reduziert, zufrieden, weil $r$ konstant ist. Umgekehrt, wenn die Beziehung hält, die drei Euler Gleichungen sind erfüllt durch die oben geschriebenen Funktionen, daher ist die regelmäßige Präzession eine mögliche Bewegung.
:::
::::

:::osservazione{#effetto-giroscopico titolo="Kreiselwirkung"}
Ein Gyroskop, das sich schnell um die Figurachse dreht, hat $\vec{K}_O \simeq C\,r\,\hat{e}_\zeta$, das heißt einen Drehimpuls, der fast parallel zur Achse verläuft. Mit der zweiten Grundgleichung lässt ein äußeres Moment $\vec{M}_O$ senkrecht zur Achse die Achse um die Richtung von $\hat{e}_\zeta \wedge \vec{M}_O$ mit Geschwindigkeit $\Omega = \dfrac{|\vec{M}_O|}{C\,r}$ drehen, je kleiner der Spin ist. Die Richtung, in der sich die Achse bewegt, ist die des angewendeten Moments, wie die Relation $\dfrac{d\hat{e}_\zeta}{dt} = \dfrac{\vec{M}_O}{C\,r}$ zeigt. Wenn eine Bindung die Präzession $\Omega$ auf eine figurenrechtwinklig zur Präzessionsachse aufsetzt, müssen die Stützen ein paar Momente ausüben
$$
|\vec{M}_O| = C\,r\,\Omega ,
$$
das gyroskopische Paar genannt, senkrecht zu den beiden Achsen gerichtet. Ein $C = 0{,}9\,\mathrm{kg\,m^2}$ axialer Dreher, der bei $100\,\mathrm{rad/s}$ dreht, auf zwei $0{,}5\,\mathrm{m}$ entfernte Lager montiert, gezwungen, $2\,\mathrm{rad/s}$ vorauszufahren, treibt ein Paar $180\,\mathrm{N\,m}$ auf die Lager, das heißt zwei gegensätzliche Kräfte von $360\,\mathrm{N}$.

::struttura{nodi="A,-1.9,0;B,1.9,0" aste="A-B" vincoli="A,cerniera;B,cerniera" cerchi="0,0,0.8" frecce="-2.9,0,3.1,0,ζ;0,-1.9,0,2.3,asse di precessione" reazioni="A,0,1.1,Φ_A;B,0,-1.1,Φ_B" coppie="2.45 0,1,r;0 1.85,1,Ω" quote="A,B,b,-1.6" riferimento=0 titolo="Kreiselmoment an zwei Lagern im Abstand $b$. Die Lagerkräfte haben den Betrag $\dfrac{C\,r\,\Omega}{b}$ und sind entgegengesetzt"}

:::
