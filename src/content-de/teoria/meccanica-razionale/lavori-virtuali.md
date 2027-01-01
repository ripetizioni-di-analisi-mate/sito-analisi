---
titolo: "Virtuelle Arbeit, Potenzial und Gleichgewicht"
sommario: "Arbeit einer Kraft, Potenzial konservativer Kräfte, verallgemeinerte Kräfte und Prinzip der virtuellen Arbeit zur Bestimmung von Gleichgewichtslagen und Zwangskräften eines gebundenen Systems."
---

## Arbeit einer Kraft

:::richiamo{titolo="Kurvenintegral eines Vektorfelds"}
Es seien $\vec{F}$ ein stetiges Vektorfeld und $\gamma$ eine reguläre Kurve mit den Endpunkten $P_1$ und $P_2$ und der Parametrisierung $P(u)$ mit $u \in [u_1, u_2]$. Das Kurvenintegral von $\vec{F}$ längs $\gamma$ ist
$$
\int_\gamma \vec{F} \cdot dP = \int_{u_1}^{u_2} \vec{F}\big(P(u)\big) \cdot \frac{dP}{du}\,du ,
$$
und sein Wert hängt nicht von der gewählten Parametrisierung ab, sofern die Fahrtrichtung gleich bleibt. Siehe das Thema auf Linie Integrale und Differentialformen in Mathematische Analyse 2.
:::

:::definizione{#lavoro-di-una-forza titolo="Arbeit einer Kraft"}
$\vec{F}$ sei eine Kraft, die an der Stelle $P$ angewandt werde, und $dP$ sei die unendliche Verschiebung seines Angriffspunktes. Die **Elementararbeit** der Kraft ist das skalare Produkt
$$
dL = \vec{F} \cdot dP .
$$
Die Elementararbeit ist positiv, wenn die Kraft und die Verschiebung einen akuten Winkel bilden, Null, wenn die beiden Vektoren orthogonal und negativ sind, wenn der Winkel schräg ist. Wenn der Wendepunkt entlang der Kurve $\gamma$ von der Position $P_1$ zur Position $P_2$, die **Arbeit** der Kraft entlang $\gamma$ bewegt wird, ist
$$
L = \int_\gamma \vec{F} \cdot dP ,
$$
gemessen in Joule, mit $1\,\mathrm{J} = 1\,\mathrm{N}\,\mathrm{m}$. Bei konstanter Kraft hängt das Integral nur von den Endpunkten ab, daher $L = \vec{F} \cdot (P_2 - P_1)$. Das Gewicht $-mg\,\hat{\jmath}$ eines Teilchens, das von der Höhe $y_1$ auf die Höhe $y_2$ übergeht, bewirkt also die Arbeit $mg\,(y_1 - y_2)$, positiv, wenn das Teilchen absteigt.

::struttura{linee="0,0 0.8,0.55 1.6,0.9 2.4,1.1 3.2,1.25 4,1.5" punti="2.4,1.1,P" forze="2.4 1.1,1,0.75,F" frecce="2.4,1.1,3.18,1.25,dP" etichette="0.05,-0.4,P_1;4.05,1.75,P_2" titolo="Die elementare Arbeit $dL = \vec{F} \cdot dP$ hängt vom Winkel zwischen der Kraft und der Verschiebung ihres Angriffspunkts ab"}

:::

:::definizione{#lavoro-di-un-sistema-di-forze titolo="Arbeit und Leistung eines Kräftesystems"}
Ein materielles System soll durch die Kräfte $\vec{F}_1, \dots, \vec{F}_n$, die bei den Punkten $P_1, \dots, P_n$ jeweils angewandt werden, auf die Kräfte reagiert werden. Die **Elementararbeit des Kräftesystems** ist die Summe der Elementararbeiten,
$$
dL = \sum_{i=1}^{n} \vec{F}_i \cdot dP_i ,
$$
und die **Leistung** des Kräftesystems ist
$$
\Pi = \sum_{i=1}^{n} \vec{F}_i \cdot \vec{v}_{P_i} ,
$$
so dass $dL = \Pi\,dt$ und die Leistung in Watt gemessen wird. Ein Momentpaar $\mathcal{M}\,\hat{k}$, das auf einen starren Körper mit einer Winkelgeschwindigkeit von $\dot{\vartheta}\,\hat{k}$ aufgebracht wird, hat eine Leistung von $\mathcal{M}\,\dot{\vartheta}$ und eine elementare Arbeit $\mathcal{M}\,d\vartheta$, weil sein Ergebnis nichts ist und sein Moment ist der gleiche wie in jedem Pol.
:::

## Konservative Kräfte und Potenzial

:::definizione{#forza-conservativa titolo="Konservative Kraft und Potenzial"}
$\vec{F}(P)$ sei eine Kraft, die nur von der Position ihres Angriffspunktes abhängt, definiert auf einer verbundenen Region $D$ des Raumes. Die Kraft ist **konservativ**, wenn es eine Funktion $U : D \to \mathbb{R}$ gibt, die **potential** genannt wird, so dass
$$
\vec{F} = \operatorname{grad} U .
$$
Während der analytischen Mechanik wird diese Konvention angenommen, mit dem Pluszeichen vor dem Gradienten, und die Funktion $V = -U$ wird die **potenzielle Energie** genannt, so dass $\vec{F} = -\operatorname{grad} V$; die mechanische Energie eines Systems ist $E = T + V$, wo $T$ die kinetische Energie ist. Das Potential wird bis zu einer additiven Konstante bestimmt, da sich zwei Funktionen mit gleichem Gefälle auf einer verbundenen Region durch eine Konstante unterscheiden. Die Konstante wird ohne Konsequenzen verworfen, da die Arbeit und die Gleichgewichtskonfigurationen nur von den Ableitungen von $U$ abhängen.
:::

::::teorema{#lavoro-di-una-forza-conservativa titolo="Arbeit einer konservativen Kraft"}
$\vec{F} = \operatorname{grad} U$ sei eine konservative Kraft auf die Region $D$ und $\gamma \subset D$ sei eine regelmäßige Kurve mit Endpunkten $P_1$ und $P_2$. Dann gilt
$$
L = U(P_2) - U(P_1) = V(P_1) - V(P_2) ,
$$
Die Arbeit hängt daher nur von der Ausgangsposition und der Endposition ab, nicht von der zurückgelegten Kurve; bei einer geschlossenen Kurve ist die Arbeit somit Null. Sobald das Potential bekannt ist, wird die Arbeit dann ohne Berechnung der Linie integral erhalten. Die elastische Kraft der Konstante $k$, die ein Teilchen zurück in Richtung des Ursprungs zieht, hat das Potential $U = -\dfrac{1}{2}\,k\,r^2$, wobei $r$ die Entfernung vom Ursprung ist; seine Arbeit von $r_1 = \ell$ bis $r_2 = 2\ell$ ist daher $-\dfrac{3}{2}\,k\,\ell^2$, welcher Weg auch immer befolgt wird.

:::dimostrazione
$P(u)$, mit $u \in [u_1, u_2]$, eine regelmäßige Parametrisierung von $\gamma$, mit $P(u_1) = P_1$ und $P(u_2) = P_2$. Die Composite-Funktion $u \mapsto U\big(P(u)\big)$ ist differenzierbar und durch die Kettenregel,
$$
\frac{d}{du}\,U\big(P(u)\big) = \operatorname{grad} U\big(P(u)\big) \cdot \frac{dP}{du} = \vec{F}\big(P(u)\big) \cdot \frac{dP}{du} .
$$
Der Integral der Arbeit ist somit die Ableitung von $U\big(P(u)\big)$, daher durch die grundlegende Theorem der Kalkül
$$
L = \int_{u_1}^{u_2} \frac{d}{du}\,U\big(P(u)\big)\,du = U(P_2) - U(P_1) .
$$
Der erhaltene Ausdruck enthält nur die Endpunkte, daher hängt die Arbeit nicht von der Kurve ab; wenn $P_2 = P_1$ der Unterschied Null ist.
:::
::::

:::osservazione{#potenziale-di-un-sistema titolo="Potenzial eines Kräftesystems"}
$\vec{F}_1, \dots, \vec{F}_n$ seien konservative Kräfte mit Potentialen $U_1, \dots, U_n$. Die elementare Arbeit des Kräftesystems ist die Summe der elementaren Werke, daher ist das gesamte Kräftesystem konservativ und sein Potential ist
$$
U = \sum_{i=1}^{n} U_i .
$$
Für ein System aus Stäben, Scheiben, Partikeln und Federn schreibt man daher einen Term für das Gewicht jedes Körpers und einen Term für jede Feder. Der zähflüssige Widerstand $-h\,\vec{v}$ ist nicht konservativ, da er nicht nur eine Funktion der Position ist.
:::

## Wichtige Potenziale

Die drei folgenden Potentiale decken fast alle Kräftesysteme der Übungen ab.

::::teorema{#potenziale-del-peso titolo="Potenzial der Gewichtskraft"}
Lassen Sie ein Materialsystem haben Gesamtmasse $M$ und Schwerpunkt $G$, unterliegen dem Gravitationsfeld $-g\,\hat{\jmath}$ mit $\hat{\jmath}$ senkrecht und nach oben zeigen. Das Gewicht des Systems ist konservativ und hat Potential
$$
U = -M g\,y_G ,
$$
wobei $y_G$ die Höhe des Schwerpunkts und die potentielle Energie $V = M g\,y_G$ ist. Um das Potential des Gewichts zu schreiben, genügt es daher, die Höhe des Schwerpunkts als Funktion der generalisierten Koordinaten zu haben. Eine homogene Stange mit einer Masse von $m$ und einer Länge von $\ell$, die in der ursprünglichen Richtung kreist und im Winkel $\vartheta$ gegenüber der absteigenden Vertikale geneigt ist, hat die Massemitte im Mittelpunkt, in der Höhe von $y_G = -\dfrac{\ell}{2}\cos\vartheta$, also $U = \dfrac{m g \ell}{2}\cos\vartheta$.

::struttura{nodi="O,0,0;A,1.6,-2.2" aste="O-A" vincoli="O,cerniera,90" punti="0.8,-1.1,G,baricentro" tratteggi="0,0 0,-2.6;-1.1,-1.1 0.8,-1.1" forze="0.8 -1.1,0,-0.9,mg" etichette="0.32,-1,ϑ;-1.45,-1.1,y_G" titolo="Das Potenzial der Gewichtskraft eines Stabs hängt nur von der Höhe $y_G$ des Schwerpunkts ab"}

:::dimostrazione
Das Gewicht des Punktes $P_i$ der Masse $m_i$ beträgt $-m_i g\,\hat{\jmath}$, und die Funktion $-m_i g\,y_i$ hat einen Gradienten $-m_i g\,\hat{\jmath}$, daher ist das Gewicht jedes einzelnen Punktes konservativ mit dem Potential $-m_i g\,y_i$. Durch die zusätzliche Wirkung der Potentiale eines Kräftesystems
$$
U = -g \sum_{i=1}^{N} m_i\,y_i .
$$
Die Definition des Mittelpunktes der Masse ergibt $M\,y_G = \sum_i m_i\,y_i$, wie im Thema Massegeometrie gesehen; die Substitution ergibt $U = -M g\,y_G$. Für ein kontinuierliches System ist die Summe ein integraler Bestandteil und das Argument ist dasselbe.
:::
::::

::::teorema{#potenziale-della-molla titolo="Potenzial einer Feder"}
Eine **ideale Feder** mit elastischer Konstante $k$ und natürlicher Länge $\ell_0$ mit ihren Enden an den Punkten $A$ und $B$ des Systems übt auf $A$ die Kraft aus
$$
\vec{F}_A = -k\,(\ell - \ell_0)\,\frac{A - B}{\ell} ,
\qquad
\ell = |A - B| ,
$$
und auf $B$ die entgegengesetzte Kraft. Das Kräftepaar ist konservativ mit Potential
$$
U = -\frac{1}{2}\,k\,(\ell - \ell_0)^2 ,
$$
Funktion des Abstands $\ell$ zwischen den Enden allein. In den Übungen berechnet man $\ell$ als Funktion der generalisierten Koordinaten und Ersatzstoffe. Mit $\ell_0 = 0$ wird das Potential $U = -\dfrac{1}{2}\,k\,\ell^2$ und derselbe Ausdruck gilt, wenn eines der beiden Enden ein fester Punkt ist, denn in diesem Fall arbeitet die Kraft, die am festen Punkt angewendet wird, Null.

::struttura{nodi="A,0,0;B,4,0" linee="0,0 0.5,0 0.75,0.35 1.25,-0.35 1.75,0.35 2.25,-0.35 2.75,0.35 3.25,-0.35 3.5,0 4,0" forze="A,0.95,0,F_A;B,-0.95,0,F_B" quote="A,B,ℓ,1" etichette="2,0.75,k" titolo="Feder mit Federkonstante $k$ zwischen den Punkten $A$ und $B$. Das Potenzial $U = -\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$ hängt nur vom Abstand $\ell$ ab"}

:::dimostrazione
Setze $\vec{w} = A - B$, so dass $\ell = |\vec{w}|$ und $\vec{F}_A = -k\,\dfrac{\ell - \ell_0}{\ell}\,\vec{w}$. Die elementare Arbeit des Kräftepaares ist
$$
dL = \vec{F}_A \cdot dA + \vec{F}_B \cdot dB = -k\,\frac{\ell - \ell_0}{\ell}\,\vec{w} \cdot (dA - dB) = -k\,\frac{\ell - \ell_0}{\ell}\,\vec{w} \cdot d\vec{w} ,
$$
seit $\vec{F}_B = -\vec{F}_A$ und $dA - dB = d\vec{w}$. Von der Gleichheit $\vec{w} \cdot \vec{w} = \ell^2$, differenziert, folgt $\vec{w} \cdot d\vec{w} = \ell\,d\ell$, also
$$
dL = -k\,(\ell - \ell_0)\,d\ell = d\!\left[ -\frac{1}{2}\,k\,(\ell - \ell_0)^2 \right] .
$$
Die Elementararbeit ist somit das Differential der Funktion $-\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$, das also das Potential des Paars elastischer Kräfte ist.
:::
::::

:::teorema{#potenziale-forza-centrale titolo="Potenzial einer Zentralkraft"}
$O$ sei ein fester Punkt, $r = |P - O|$ und $\hat{u} = \dfrac{P - O}{r}$. Eine Kraft der Form $\vec{F} = f(r)\,\hat{u}$, mit $f$ kontinuierlich, wird **zentral** genannt und ist mit einem Potential erhalten eine primitive $f$,
$$
U(r) = \int f(r)\,dr ,
$$
seit $\operatorname{grad} U(r) = U'(r)\,\operatorname{grad} r = f(r)\,\hat{u}$. Die elastische Kraft, die nach $O$ zurückzieht, hat $f(r) = -k\,r$, also $U = -\dfrac{1}{2}\,k\,r^2$; die Gravitationsanziehung einer Masse $M$, die bei $O$ liegt, hat $f(r) = -\dfrac{G\,m\,M}{r^2}$, also $U = \dfrac{G\,m\,M}{r}$. Diese Potentiale werden in der Dynamik eines Teilchens für eindimensionale konservative Bewegungen und für Keplerian-Bewegungen verwendet.
:::

:::esempio{titolo="Potenzial eines Stabs mit Feder"}
Eine homogene $OA$ Stange mit einer Masse von $m$ und einer Länge von $\ell$ ist in der ursprünglichen $O$ geflochten und bewegt sich in der vertikalen Ebene $Oxy$. Eine konstante Feder $k$ und eine Länge in Ruhe nichts verbindet die extreme $A$ zu $B = (0, \ell)$ Punkt. Der Winkel $\vartheta$ zwischen der Stange und der Senkrechten, gemessen gegen den Uhrzeigersinn, wird als die generalisierte Koordinaten genommen, so dass
$$
A - O = \ell\,(\sin\vartheta\,\hat{\imath} - \cos\vartheta\,\hat{\jmath}) ,
\qquad
y_G = -\frac{\ell}{2}\cos\vartheta .
$$
Die Länge der Feder wird aus dem Quadrat der Entfernung,
$$
\ell_{AB}^{\,2} = \ell^2\sin^2\vartheta + (-\ell\cos\vartheta - \ell)^2 = \ell^2\,(2 + 2\cos\vartheta) ,
$$
die Möglichkeit des Gewichts und der Feder,
$$
U(\vartheta) = \frac{m g \ell}{2}\cos\vartheta - \frac{1}{2}\,k\,\ell^2\,(2 + 2\cos\vartheta) = \left( \frac{m g \ell}{2} - k\,\ell^2 \right)\cos\vartheta - k\,\ell^2 .
$$
Der letzte Term ist konstant und kann verworfen werden. Das System taucht in den Gleichgewichtskonfigurationen und in der Berechnung der Reaktion des Gelenks wieder auf.

::struttura{nodi="O,0,0;A,1.3,-1.8;B,0,2.2" aste="O-A" vincoli="O,cerniera,90" punti="0.65,-0.9,G,baricentro" linee="0.00,2.20 0.12,1.82 0.40,1.69 0.11,1.14 0.66,0.88 0.37,0.33 0.93,0.07 0.64,-0.48 1.19,-0.74 0.90,-1.29 1.18,-1.42 1.30,-1.80" tratteggi="0,0 0,-2.2" forze="0.65 -2.35,0,-0.6,mg" etichette="0.3,-0.85,ϑ;1.25,0.8,k" titolo="In $O$ angelenkter Stab mit einer Feder zwischen $A$ und dem festen Punkt $B = (0, \ell)$"}

:::

## Virtuelle Verschiebungen und virtuelle Arbeit

:::richiamo{titolo="Virtuelle Verschiebungen"}
Lassen Sie ein System holonome Bindungen haben, mit $n$ Freiheitsgraden und generalisierten Koordinaten $q_1, \dots, q_n$, so dass die Position jedes seiner Punkte $P_i = P_i(q_1, \dots, q_n, t)$ ist. Die **virtuelle Verschiebung** des Punktes $P_i$, beginnend mit einer bestimmten Konfiguration, ist
$$
\delta P_i = \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h ,
$$
wenn die Zeit feststeht und die Variationen $\delta q_h$ willkürlich und unabhängig sind, wenn die Bindungen bilateraler Natur sind. Bei festen Bindungen fallen die virtuellen Verschiebungen mit den möglichen Verschiebungen zusammen, während die beiden Familien mit beweglichen Bindungen unterschiedlich sind. Siehe das Thema Bindungen und allgemeine Koordinaten.
:::

:::definizione{#lavoro-virtuale titolo="Virtuelle Arbeit"}
$\vec{F}_1, \dots, \vec{F}_N$ sei ein System der Kräfte, das an den Punkten $P_1, \dots, P_N$ eines eingeschränkten Systems angewandt werde. Die **virtuelle Arbeit** des Kräftesystems, bezogen auf eine feste virtuelle Verschiebung, ist
$$
\delta L = \sum_{i=1}^{N} \vec{F}_i \cdot \delta P_i .
$$
Die Kräfte werden in der Konfiguration ausgewertet, von der man startet, daher ist $\delta L$ eine lineare Funktion der Variationen $\delta q_h$. Man unterscheidet die **aktiven Kräfte**, die als Funktionen der Konfiguration bekannt sind, und die **beschränkten Reaktionen**, die unbekannt sind; ihre virtuellen Arbeit werden mit $\delta L^{(a)}$ und $\delta L^{(v)}$ bezeichnet.

::struttura{nodi="A,0,2.4;B,3.2,0" aste="A-B" vincoli="A,carrello,180;B,carrello" linee="0,-0.2 0,3.1;-0.3,0 4.1,0" tratteggi="0,1.9 3.6,0" punti="1.6,1.2,G,baricentro" frecce="0,2.4,0,1.9,δA;3.2,0,3.62,0,δB" titolo="Virtuelle Verschiebung eines Stabs mit Enden auf zwei Führungen. Die verschobene Lage ist gestrichelt"}

:::

:::definizione{#componenti-lagrangiane titolo="Verallgemeinerte Kräfte"}
Lassen Sie ein System holonome Bindungen mit generalisierten Koordinaten $q_1, \dots, q_n$ haben. Die virtuelle Verschiebung der Anwendungsorte in den Ausdruck der virtuellen Arbeit zu ersetzen, gibt
$$
\delta L = \sum_{i=1}^{N} \vec{F}_i \cdot \sum_{h=1}^{n} \frac{\partial P_i}{\partial q_h}\,\delta q_h = \sum_{h=1}^{n} Q_h\,\delta q_h ,
$$
wobei die Zahl
$$
Q_h = \sum_{i=1}^{N} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h}
$$
wird die **Lagrangesche Komponente des Kräftesystems** relativ zur Koordinaten $q_h$ genannt. Die virtuelle Arbeit wird also als Summe von $n$ Termen geschrieben, einer für jeden Freiheitsgrad, und die $Q_h$ sind die Größen, die in den Gleichgewichtsgleichungen und in den Lagrange-Gleichungen erscheinen. Wenn $q_h$ ein Winkel ist, hat die entsprechende $Q_h$ die Abmessungen eines Moments; wenn $q_h$ eine Länge ist, hat sie die Abmessungen einer Kraft.
:::

::::teorema{#componenti-lagrangiane-conservative titolo="Generalisierte Komponenten einer konservativen Belastung"}
Lassen Sie das aktive Kräftesystem konservativ sein, mit dem Potential $U$, und lassen Sie die Bindungen fixiert werden, so dass das Potential, ausgedrückt in den allgemeinen Koordinaten, die Funktion $U(q_1, \dots, q_n)$ ist. Dann gilt
$$
Q_h = \frac{\partial U}{\partial q_h} ,
\qquad h = 1, \dots, n .
$$
Die Lagrange-Komponenten werden daher durch die Differenzierung einer einzigen Funktion erhalten, und dies macht das Potential das schnellste Werkzeug für das Schreiben der Gleichgewichtsgleichungen eines konservativen Systems.

:::dimostrazione
$U$ sei das Potential des Kräftesystems in Abhängigkeit von den Positionen der Punkte, so dass $\vec{F}_i = \operatorname{grad}_{P_i} U$. Die Verbundfunktion $U\big(P_1(q), \dots, P_N(q)\big)$ wird gegenüber $q_h$ durch die Kettenregel differenziert,
$$
\frac{\partial U}{\partial q_h} = \sum_{i} \operatorname{grad}_{P_i} U \cdot \frac{\partial P_i}{\partial q_h} = \sum_{i} \vec{F}_i \cdot \frac{\partial P_i}{\partial q_h} = Q_h .
$$
:::
::::

::::teorema{#lavoro-virtuale-di-un-rigido titolo="Virtuelle Arbeit eines Kräftesystems an einem starren Körper"}
Lassen Sie einen starren Körper gegeben werden, lassen $\Omega$ einer seiner Punkte sein und $\delta\vec{\vartheta}$ die unendliche virtuelle Rotation sein. Die virtuellen Verschiebungen der Punkte des starren Körpers sind
$$
\delta P = \delta\Omega + \delta\vec{\vartheta} \wedge (P - \Omega) ,
$$
und die virtuelle Arbeit eines Systems von Kräften mit dem Ergebnis $\vec{R}$ und dem Ergebnis Moment $\vec{M}_\Omega$ ist
$$
\delta L = \vec{R} \cdot \delta\Omega + \vec{M}_\Omega \cdot \delta\vec{\vartheta} .
$$
Die virtuelle Arbeit an einem starren Körper hängt daher nur durch $\vec{R}$ und $\vec{M}_\Omega$ von den Kräften ab, so dass zwei gleichwertige Kräftesysteme dieselbe virtuelle Arbeit verrichten. In der Ebene, mit $\delta\vec{\vartheta} = \delta\vartheta\,\hat{k}$, wird der Ausdruck $\delta L = \vec{R} \cdot \delta\Omega + M_\Omega\,\delta\vartheta$: für einen Stab, der um das feste Gelenk $\Omega$ dreht, hat man $\delta\Omega = \vec{0}$ und $\delta L = M_\Omega\,\delta\vartheta$.

:::dimostrazione
Die Formel für die virtuellen Verschiebungen eines starren Körpers folgt aus der Grundformel der starren Körperkinematik, multipliziert mit dem Zeitintervall und mit der Zeit, die festgehalten wird; siehe das Thema über die Kinematik eines starren Körpers. Es in die virtuelle Arbeit zu ersetzen gibt
$$
\delta L = \sum_{i} \vec{F}_i \cdot \delta\Omega + \sum_{i} \vec{F}_i \cdot \big( \delta\vec{\vartheta} \wedge (P_i - \Omega) \big) .
$$
Die erste Summe ist $\vec{R} \cdot \delta\Omega$. In der zweiten verwendet man die Identität des skalaren Dreifachprodukts $\vec{a} \cdot (\vec{b} \wedge \vec{c}) = \vec{b} \cdot (\vec{c} \wedge \vec{a})$ mit $\vec{a} = \vec{F}_i$, $\vec{b} = \delta\vec{\vartheta}$ und $\vec{c} = P_i - \Omega$, woher
$$
\sum_{i} \vec{F}_i \cdot \big( \delta\vec{\vartheta} \wedge (P_i - \Omega) \big) = \delta\vec{\vartheta} \cdot \sum_{i} (P_i - \Omega) \wedge \vec{F}_i = \vec{M}_\Omega \cdot \delta\vec{\vartheta} .
$$
:::
::::

## Ideale Bindungen

:::definizione{#vincolo-ideale titolo="Ideale Bindung"}
Eine Bindung wird als **ideal** oder perfekt bezeichnet, wenn alle Reaktionen, die sie zeigen kann, alle Kräftesysteme sind, deren virtuelle Arbeit zufrieden stellt
$$
\delta L^{(v)} \geq 0
$$
für jede virtuelle Verschiebung des eingeschränkten Systems. Wenn die Bindung bilateral ist, ist jede virtuelle Verschiebung reversibel, d.h. $-\delta P_i$ ist wieder virtuell, daher halten $\delta L^{(v)} \geq 0$ und $-\delta L^{(v)} \geq 0$ zusammen, also $\delta L^{(v)} = 0$: Die Reaktionen einer idealen bilateralen Bindung machen null virtuelle Arbeit. Die Definition identifiziert die Reaktionen, ohne sie einzeln zu kennen, und dies ermöglicht es, sie aus den Gleichgewichtsgleichungen zu beseitigen.
:::

:::osservazione{#vincoli-ideali-esempi titolo="Welche Bindungen sind ideal?"}
Die glatte Stütze, die glatte Walze, das glatte Gelenk, die feste Stütze, die glatte Hülse, die unausziehbare Schnur und der Kontakt mit reinem Rollen sind ideal. Im glatten Gelenk wird die Reaktion an einem festen Punkt, dessen virtuelle Verschiebung Null ist, also die virtuelle Arbeit ist Null, in der glatten Unterstützung ist die Reaktion normal auf die Oberfläche und die virtuelle Verschiebung ist Tangente, daher die beiden Vektoren sind orthogonal; in der reinen Rollen die Reaktion wird an der Stelle des Kontakts, die Nullgeschwindigkeit und damit Null virtuelle Verschiebung hat. Die internen Reaktionen einer Starrheitsbedingung und deren eines glatten inneren Gelenks wirken insgesamt auch völlig virtuos, weil die beiden Kräfte, die die Körper austauschen, entgegengesetzt sind und auf Punkte wirken, die auf dieselbe Weise verschoben werden.
:::

:::attenzione
Gleitreibung macht die Bindung nicht ideal. Ein Punkt, der auf einem scabro-Plan ruht, erhält eine Reaktion mit einer Tangentialkomponente, die sich gegen die Verschiebung richtet, also $\delta L^{(v)} < 0$ für andere virtuelle Bewegungen als Null, und das Prinzip virtueller Arbeiten gilt nicht. Das Gleichgewicht eines mit Reibung ruhenden Körpers wird mit den Gleichgewichtsbedingungen der Statik und mit dem Coulomb-Morin-Gesetz untersucht, wie im Thema über Bindungen und generalisierte Koordinaten gesehen.
:::

## Das Prinzip der virtuellen Arbeit

::::teorema{#principio-dei-lavori-virtuali titolo="Prinzip der virtuellen Arbeit"}
Lassen Sie ein Materialsystem haben feste und ideale holonome Bindungen, vorbehaltlich der aktiven Kraft System $\vec{F}_1, \dots, \vec{F}_N$. Eine Konfiguration $C$ ist ein Gleichgewicht, wenn und nur wenn
$$
\delta L^{(a)} \leq 0
$$
für jede virtuelle Verschiebung ab $C$. Wenn alle Bindungen sind bilaterale die Bedingung wird
$$
\delta L^{(a)} = 0 ,
$$
und dies ist die Form, die in der großen Mehrheit der Probleme verwendet wird. Das Prinzip liefert die Gleichgewichtsgleichungen ohne die in ihnen auftretenden Bindungen, so dass es möglich ist, die Gleichgewichtskonfigurationen eines Systems mit vielen Bindungen zu finden, indem man eine einzige Skalargleichung für jeden Freiheitsgrad schreibt.

::struttura{poligoni="0,0 3.4,0 3.4,1.9 0,1.9" nodi="Ω,0.6,0.6" punti="2.4,1.2,P" forze="2.4 1.2,0.9,0.6,F_i" frecce="0.6,0.6,1.3,0.95,δΩ" coppie="1.75 0.55,1,δϑ" titolo="Bei der virtuellen Verschiebung eines starren Körpers bestimmen die Translation $\delta\Omega$ und die Drehung $\delta\vartheta$ die Verschiebung $\delta P$ jedes Punkts"}

:::dimostrazione
Die Aussage wird für einen eingeschränkten starren Körper, der Fall, in dem die Gleichgewichtsbedingungen der Statik notwendig und ausreichend für Gleichgewicht, wie im Thema über die Statik der Systeme gesehen, nachgewiesen. $\Omega$ sei ein Punkt des starren Körpers, und $\vec{R}^{(a)}$, $\vec{M}_\Omega^{(a)}$ sei das Ergebnis und das Ergebnis Moment der aktiven Kräfte, $\vec{R}^{(v)}$, $\vec{M}_\Omega^{(v)}$ die der Reaktionen.

Angenommen, $C$ ist eine Gleichgewichtskonfiguration. Dann sind die Grundgleichungen erfüllt,
$$
\begin{cases}
\vec{R}^{(a)} + \vec{R}^{(v)} = \vec{0} \\[4pt]
\vec{M}_\Omega^{(a)} + \vec{M}_\Omega^{(v)} = \vec{0}
\end{cases}
$$
Durch die virtuelle Arbeit eines Kräftesystems auf einem starren Körper, das skalare Produkt der ersten Gleichung mit $\delta\Omega$ und der zweiten mit $\delta\vec{\vartheta}$ und Hinzufügen, erhält man $\delta L^{(a)} + \delta L^{(v)} = 0$ für jede virtuelle Verschiebung. Die Bindungen sind ideal, daher $\delta L^{(v)} \geq 0$, also $\delta L^{(a)} = -\delta L^{(v)} \leq 0$.

Nehmen wir umgekehrt an, dass $\delta L^{(a)} \leq 0$ für jede virtuelle Verschiebung, und betrachten Sie das System der Kräfte mit resultierendem $-\vec{R}^{(a)}$ und Moment $-\vec{M}_\Omega^{(a)}$. Die virtuelle Arbeit ist
$$
-\vec{R}^{(a)} \cdot \delta\Omega - \vec{M}_\Omega^{(a)} \cdot \delta\vec{\vartheta} = -\delta L^{(a)} \geq 0 ,
$$
Es ist daher ein System von Reaktionen, die die ideale Bindung ausüben kann. Mit diesen Reaktionen sind die beiden Grundgleichungen zufrieden, und da sie für einen starren Körper für das Gleichgewicht ausreichen, ist die Konfiguration $C$ eine Gleichgewichtskonfiguration. Für ein System mehrerer verbundener starrer Körper wird das Argument auf jedem Körper wiederholt, wobei berücksichtigt wird, dass die virtuelle Arbeit der internen Reaktionen der idealen Verbindungsbeschränkungen Null ist.
:::
::::

:::osservazione{#plv-e-equazioni-cardinali titolo="Vergleich mit Impuls- und Drehimpulssatz"}
Die Gleichgewichtsbedingungen der Statik und das Prinzip der virtuellen Arbeit geben die gleichen Gleichgewichtskonfigurationen, aber sie erfordern verschiedene Berechnungen. Die Grundgleichungen enthalten auch die Bindungen, daher schreibt man für ein System von $c$ Körpern in der Ebene $3c$ Gleichungen und löst das System für die Reaktionen und die Koordinaten. Das Prinzip der virtuellen Arbeit beseitigt die Reaktionen und gibt $n$ Gleichungen, eine für jeden Freiheitsgrad. Für ein System mit einem Freiheitsgrad aus drei Stäben führt die erste Methode zu neun Gleichungen, die zweite zu einer einzigen.
:::

## Gleichgewichtslagen

::::teorema{#equilibrio-stazionarieta-del-potenziale titolo="Gleichgewicht und Stationarität des Potenzials"}
Lassen Sie ein System fest, ideal und bilaterale holonome Bindungen, mit $n$ Freiheitsgraden und generalisierten Koordinaten $q_1, \dots, q_n$ und lassen Sie das aktive Kräftesystem konservativ mit Potential $U(q_1, \dots, q_n)$ der Klasse $C^1$ sein. Eine Konfiguration ist ausgewogen, wenn und nur wenn sie ein stationärer Punkt des Potentials ist, d.h
$$
\begin{cases}
\dfrac{\partial U}{\partial q_1} = 0 \\[6pt]
\;\;\vdots \\[4pt]
\dfrac{\partial U}{\partial q_n} = 0
\end{cases}
$$
Die Gleichgewichtskonfigurationen eines konservativen Systems werden daher durch das Schreiben des Potentials und die Einstellung seiner partielle Ableitungen gleich Null gefunden, und sie sind auch die stationären Punkte der potentiellen Energie $V = -U$. Für $n = 1$ löst man die einzelne Gleichung $U'(q) = 0$.

:::dimostrazione
Die Bindungen sind ideal und bilateral, daher ist die Konfiguration nach dem Prinzip der virtuellen Arbeit eine Gleichgewichtskonfiguration, wenn und nur wenn $\delta L^{(a)} = 0$ für jede virtuelle Verschiebung. Das Kräftesystem ist konservativ und die Zwänge werden daher durch die lagrangischen Komponenten eines konservativen Kräftesystems festgelegt
$$
\delta L^{(a)} = \sum_{h=1}^{n} Q_h\,\delta q_h = \sum_{h=1}^{n} \frac{\partial U}{\partial q_h}\,\delta q_h .
$$
Die Bindungen sind bilateral, daher sind die Variationen $\delta q_1, \dots, \delta q_n$ willkürlich und unabhängig. Die Wahl $\delta q_h = 1$ und alle anderen Null gibt $\dfrac{\partial U}{\partial q_h} = 0$ für jeden $h$; umgekehrt, wenn alle partielle Ableitungen Null sind, ist die Summe Null für jede Wahl der Variationen.
:::
::::

:::esempio{titolo="Gleichgewichtslagen des Stabs mit Feder"}
Für den bei $O$ mit der Feder zwischen $A$ und $B = (0, \ell)$ klappbaren Stab ist das bisher berechnete Potential
$$
U(\vartheta) = \left( \frac{m g \ell}{2} - k\,\ell^2 \right)\cos\vartheta - k\,\ell^2 ,
$$
somit
$$
U'(\vartheta) = -\left( \frac{m g \ell}{2} - k\,\ell^2 \right)\sin\vartheta .
$$
Wenn $k \neq \dfrac{m g}{2 \ell}$ der Koeffizient von Null unterscheidet, ist die Gleichung $U'(\vartheta) = 0$ gleich $\sin\vartheta = 0$ und die Gleichgewichtskonfigurationen sind zwei, $\vartheta = 0$ mit der Stange vertikal und nach unten und $\vartheta = \pi$ mit der Stange vertikal und nach oben. Wenn stattdessen $k = \dfrac{m g}{2 \ell}$ das Potential konstant ist, ist daher **jede Konfiguration eine Gleichgewichtskonfiguration**: In diesem Fall gleicht das Moment der Feder in Bezug auf $O$ das Moment des Gewichts für jeden Wert von $\vartheta$ aus.

::grafico{f="0.6*cos(x)-1;-0.6*cos(x)-1;-1" xmin=-3.4 xmax=3.4 ymin=-1.9 ymax=-0.2 nomi="ϑ,U" legenda="k < \dfrac{mg}{2\ell};k > \dfrac{mg}{2\ell};k = \dfrac{mg}{2\ell}" titolo="Das Potenzial $U(\vartheta)$ in Einheiten von $k\,\ell^2$ hat die stationären Punkte $\vartheta = 0$ und $\vartheta = \pi$. Im Fall $k = \dfrac{mg}{2\ell}$ ist es konstant"}

:::

:::attenzione
Die Gleichung $U'(\vartheta) = 0$ identifiziert die Gleichgewichtskonfigurationen und sagt nichts über ihre Stabilität aus. Im Beispiel der Federstange, mit $k < \dfrac{m g}{2 \ell}$ die beiden Konfigurationen $\vartheta = 0$ und $\vartheta = \pi$ Beide sind ausgewogen, aber die erste ist stabil und die zweite instabil. Stabilität wird am Lagrange-Dirichlet-Theorem und an der hessischen Matrix der potentiellen Energie im Thema Gleichgewicht, Stabilität und kleine Schwingungen untersucht.
:::

## Bestimmung von Zwangskräften mit virtueller Arbeit

::::teorema{#reazione-vincolare-con-il-plv titolo="Berechnung einer Lagerreaktion"}
Ein System soll in der Konfiguration $C$ im Gleichgewicht sein, mit idealen und bilateralen Bindungen, und lassen Sie die Reaktion $\vec{\Phi}$ eines der Bindungen, die an der Stelle $P$ angewendet werden, unbekannt sein. Es wird diese Bindung aufgehoben und gilt für das System, in $P$, die Kraft $\vec{\Phi}$ als aktive Kraft. Das so erhaltene System hat mehr Freiheitsgrade, seine verbleibenden Bindungen sind immer noch ideal und bilateral, und die Konfiguration $C$ ist eine Gleichgewichtskonfiguration für sie als auch; das Prinzip der virtuellen Arbeit gibt daher
$$
\delta L^{(a)} + \vec{\Phi} \cdot \delta P = 0
$$
für jede virtuelle Verschiebung des freigegebenen Systems. Die Auswahl der virtuellen Verschiebungen, die die hinzugefügten Koordinaten ermöglichen, erhält man so viele skalare Gleichungen, wie es unbekannte Komponenten von $\vec{\Phi}$ gibt. Die Methode berechnet eine Reaktion nach der anderen, ohne die Grundgleichungen aller Körper des Systems zu schreiben.

:::dimostrazione
Um $S$ das ursprüngliche System und um $S'$ das ohne die zu prüfende Bindung zu notieren. In der Konfiguration $C$ befindet sich das System $S$ im Gleichgewicht, daher hat jeder seiner Punkte Null-Ergebnis der Kräfte, die darauf wirken. In $S'$ wirken dieselben Kräfte, weil die entfernte Reaktion als aktive Kraft $\vec{\Phi}$ zurückgesetzt wurde; daher ist auch in $C$ das System $S'$ im Gleichgewicht. Die verbleibenden Bindungen von $S'$ sind ideal und bilateral, daher gilt das Prinzip der virtuellen Arbeit für $S'$ und gibt das Verschwinden der virtuellen Arbeit aller seiner aktiven Kräfte, die die ursprünglichen sind zusammen mit $\vec{\Phi}$.
:::
::::

:::esempio{titolo="Gelenkreaktion am Stab mit Feder"}
Die Reaktion $\vec{\Phi}_O$ des Gelenks wird in der Gleichgewichtskonfiguration $\vartheta = 0$ des Stabes mit der Feder berechnet. Der Gelenk wird entfernt und gilt für $O$ Kraft $\vec{\Phi}_O$: Die freie Stab in der Ebene hat drei Freiheitsgrad, und es wird berücksichtigt, virtuelle Übertragungsbewegungen $\delta O = \delta x\,\hat{\imath} + \delta y\,\hat{\jmath}$, bei denen sich jeder Punkt des Stabs um $\delta O$. In der Konfiguration $\vartheta = 0$ hat man $A = (0, -\ell)$ und $B = (0, \ell)$, deshalb hat die Feder Länge $2\ell$ und übt auf $A$ die Kraft aus
$$
-k\,(A - B) = 2\,k\,\ell\,\hat{\jmath} ,
$$
nach oben gerichtet. Das Gewicht $-m g\,\hat{\jmath}$ wirkt bei $G$. Die virtuelle Arbeit der aktiven Kräfte und von $\vec{\Phi}_O$ für die Verschiebung ist
$$
\delta L = \Phi_{Ox}\,\delta x + \big( \Phi_{Oy} + 2\,k\,\ell - m g \big)\,\delta y = 0 ,
$$
und seit $\delta x$ und $\delta y$ sind willkürlich und unabhängig erhält man
$$
\Phi_{Ox} = 0 ,
\qquad
\Phi_{Oy} = m g - 2\,k\,\ell .
$$
Die Reaktion ist **vertikal**, nach oben gerichtet, wenn $k < \dfrac{m g}{2 \ell}$ und nach unten, wenn $k > \dfrac{m g}{2 \ell}$, weil im zweiten Fall die Feder den Stab mehr nach oben zieht als der Stab wiegt und das Gelenk ihn zurückhält. Die Gleichgewichtsbedingungen der Statik ergeben das gleiche Ergebnis: Die vertikale Verschiebung ist $\Phi_{Oy} - m g + 2\,k\,\ell = 0$, während die Rotation um $O$ identisch zufrieden ist, da das Gewicht und die elastische Kraft Wirkungslinien haben, die durch $O$ verlaufen.

::struttura{nodi="O,0,0;A,0,-4" aste="O-A" punti="0,-2,G,baricentro" forze="0 -2,0,-0.55,mg;A,0,0.8,2kℓ" reazioni="O,0,0.7,Φ_Oy" titolo="Freikörperbild des Stabs in der Lage $\vartheta = 0$ mit farblich abgesetzter Gelenkkraft"}

:::

## Gleichgewicht bei einseitigen Bindungen

:::definizione{#configurazioni-di-confine titolo="Reguläre Konfigurationen und Randkonfigurationen"}
Ein System soll einseitige Zwänge haben, ausgedrückt durch Ungleichungen $f_j(q) \geq 0$. Eine Konfiguration wird als **ordentlich** bezeichnet, wenn alle Ungleichungen in ihr im engeren Sinne erfüllt sind, und **Grenze**, wenn mindestens eine von ihnen mit Gleichheit zufrieden ist. In einer gewöhnlichen Konfiguration sind alle virtuellen Verschiebungen reversibel, da kleine Variationen der Koordinaten in beiden Richtungen die Ungleichungen bewahren; in einer Grenzkonfiguration sind die Verschiebungen, die die aktive Bindung verlassen, virtuell, während die entgegengesetzten nicht sind. Eine Stab auf einer Etage liegt in einer Grenzkonfiguration, und die Verschiebung, die sie hebt, ist virtuell und nicht umkehrbar.
:::

::::teorema{#equilibrio-vincoli-unilaterali titolo="Gleichgewicht bei einseitigen Bindungen"}
Lassen Sie ein System haben feste und ideale holonome Bindungen, mit einseitigen Bindungen sowie, und lassen Sie das aktive Kräftesystem konservativ mit Potential $U$. Eine Konfiguration ist ausgewogen, wenn und nur wenn
$$
\sum_{h=1}^{n} \frac{\partial U}{\partial q_h}\,\delta q_h \leq 0
$$
für jede virtuelle Verschiebung. In einer gewöhnlichen Konfiguration entspricht die Bedingung dem Verschwinden aller partielle Ableitungen von $U$; in einer Grenzkonfiguration bleibt die Ungleichung, und sie verschiebt sich in eine Bedingung auf die Daten des Problems. In den Übungen liefert die Ungleichung die **No-Detachment Bedingung** einer einseitigen Unterstützung, und der Wert der Daten, die es zu einer Gleichheit macht, identifiziert die Trennung.

:::dimostrazione
Nach dem Prinzip der virtuellen Arbeit ist die Konfiguration eine Gleichgewichtskonfiguration, wenn und nur wenn $\delta L^{(a)} \leq 0$ für jede virtuelle Verschiebung. Das Kräftesystem ist konservativ und die Bindungen sind festgelegt, daher $\delta L^{(a)} = \sum_h \dfrac{\partial U}{\partial q_h}\,\delta q_h$, woher die Bedingung der Aussage. In einer gewöhnlichen Konfiguration ist jede virtuelle Verschiebung reversibel, daher folgt aus der Ungleichung, die auf $\delta q$ und $-\delta q$ angewendet wird, die Gleichheit auf Null, und man fällt auf den bilateralen Fall zurück.
:::
::::

:::esempio{titolo="Abheben von einem Auflager"}
Eine homogene $AB$ Stange mit der Masse $m$ und der Länge $2\ell$ ist in $A$ gekreist und in $B$ auf einer horizontalen Ebene, die sie nur nach oben schieben kann, gestützt; auf der Stange wirkt ein Momentpaar $\mathcal{M}$ gegen den Uhrzeigersinn. Das System hat einen Freiheitsgrad, der Winkel $\vartheta$ der Rotation um $A$ und die virtuellen Verschiebungen ab der horizontalen Konfiguration sind jene mit $\delta\vartheta \geq 0$, weil die Unterstützung verhindert, dass $B$ absteigen. Der Schwerpunkt ist in der Entfernung $\ell$ von $A$, daher $\delta y_G = \ell\,\delta\vartheta$ und
$$
\delta L^{(a)} = -m g\,\ell\,\delta\vartheta + \mathcal{M}\,\delta\vartheta = (\mathcal{M} - m g \ell)\,\delta\vartheta .
$$
Die Bedingung $\delta L^{(a)} \leq 0$ für jeden $\delta\vartheta \geq 0$ entspricht
$$
\mathcal{M} \leq m g \ell ,
$$
und für $\mathcal{M} = m g \ell$ ist die Unterstützung am Punkt des Abschaltens, weil seine Reaktion verschwindet. Die Grundgleichungen geben die gleiche Schlussfolgerung: die Rotation um $A$ ist $2\ell\,\Phi_B - m g \ell + \mathcal{M} = 0$, also $\Phi_B = \dfrac{m g \ell - \mathcal{M}}{2\ell}$, und die Stützkraft ist nach oben gerichtet, wenn und nur wenn $\mathcal{M} \leq m g \ell$.

::struttura{nodi="A,0,0;B,3.4,0" aste="A-B" vincoli="A,cerniera" linee="2.85,-0.16 3.95,-0.16" punti="1.7,0,G,baricentro" forze="1.7 0,0,-0.9,mg" coppie="2.55 0.6,1,ℳ" frecce="3.4,0,3.4,0.65,δy_B" quote="A,1.7 0,ℓ,0.95;1.7 0,B,ℓ,0.95" titolo="In $A$ angelenkter und in $B$ aufliegender Stab. Die virtuelle Verschiebung hebt $B$ an. Aus der Bedingung $\delta L^{(a)} \leq 0$ folgt $\mathcal{M} \leq m g \ell$"}

:::
