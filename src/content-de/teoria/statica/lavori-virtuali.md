---
titolo: "Prinzip der virtuellen Arbeit"
sommario: "Gleichgewicht starrer Körper über die Arbeit der Lasten bei kinematisch zulässigen Verschiebungen. Berechnung von Lagerreaktionen, Biegemoment, Querkraft und Normalkraft im Schnitt sowie der Gleichgewichtslasten eines Mechanismus."
---

## Virtuelle Verschiebungen

Die Gleichgewichtsbedingungen für Kräfte und Momente enthalten meist alle Auflagerreaktionen zugleich. Das Prinzip der virtuellen Arbeit formuliert dieselbe Bedingung über die Arbeit der Lasten bei gedachten Verschiebungen des Tragwerks. Wählt man die Verschiebung geschickt, bleibt nur eine Unbekannte übrig.

:::richiamo{titolo="Unendliche Verschiebungen eines starren Körpers flach"}
Annahmen: ein starrer Körper in der Ebene, der einer unendlichen Verschiebung unterliegt, die durch die Verschiebung $(u_O, v_O)$ eines Punktes $O$ und die Rotation $\varphi$, positive gegen den Uhrzeigersinn, bestimmt wird.

Ergebnis: die Verschiebung von Punkt $P = (x, y)$ ist
$$
u = u_O - \varphi\,(y - y_O) ,
\qquad
v = v_O + \varphi\,(x - x_O) ;
$$
und wenn $\varphi \neq 0$ gibt es einen einzigartigen stationären Punkt, das Drehzentrum $C = (x_C, y_C)$, mit $u = -\varphi\,(y - y_C)$ und $v = \varphi\,(x - x_C)$. Siehe das Kapitel über die planare Starrkörperkinematik.
:::

:::definizione{#spostamento-virtuale titolo="Virtuelles Verschieben"}
Es wird eine Struktur aus starren Körpern gegeben. Eine **Virtuelle Bewegung** ist eine Reihe von unzähligen, starren Bewegungen, einer für jeden Körper, die alle Bindungen respektiert. Es wird mit dem Symbol $\delta$: $\delta u$ und $\delta v$ angezeigt sind die horizontalen und vertikalen Komponenten der Verschiebung eines Punktes, $\delta\varphi$ die Drehung eines Körpers. Die Einhaltung der Bindungen bedeutet, dass die Verschiebung **kompatibel ist**: Der Punkt eines festen Gelenks bleibt still, der Punkt eines Prüfschlittens bewegt sich parallel zur Gleitebene, eine Klemme löscht die Verschiebung und Drehung seines Punktes, und in einem inneren Gelenk hat der Punkt die gleiche Verschiebung als Punkt der beiden Körper, die verbindet.

Die Verschiebung wird mit den festen Lasten zu ihrem Wert vorgefunden und dient nur dem Schreiben eines Gleichgewichtszustandes. Eine statisch bestimmte Struktur erlaubt nur eine virtuelle Verschiebung. Wenn man eine einfache Bindung an eine statisch bestimmte Struktur entfernt, erhält man einen Mechanismus mit einem Grad an Freiheit, und seine virtuellen Bewegungen sind alle mehrere von einem.
:::

:::esempio{titolo="Balken mit zwei Karren"}
Der Balken in der Abbildung hat in $A = (0, 0)$ ein Loslager, der auf einer horizontalen Ebene fließt und in $B = (6, 0)$ ein Loslager, der auf einer geneigten Ebene von $45^\circ$ fließt. Es hat drei Grade Freiheit und zwei einfache Bindungen, also einen Grad der Freiheit. Die Verschiebung von $A$ ist horizontal, so dass das Zentrum $C$ auf der Vertikalen für $A$ liegt; die Verschiebung von $B$ parallel zur geneigten Ebene, daher $C$ auch normal zur $B$-Pläne. Die beiden Geraden treffen sich in $C = (0, 6)$, und jede virtuelle Verschiebung ist eine Drehung $\delta\varphi$ um diesen Punkt: $\delta u_A = 6\,\delta\varphi$, $\delta v_A = 0$ und $B$ bewegt sich um $(6\,\delta\varphi, 6\,\delta\varphi)$ parallel zur Ebene.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,carrello;B,carrello,315" tratteggi="0,0 0,6 6,0;0.72,0 6.72,0.72" punti="0,6,C,centro" titolo="Die Normalen der Gleitflächen beider Loslager schneiden sich im Drehpol $C$. Gestrichelt ist die verschobene Lage mit überhöhter Verschiebung dargestellt"}

:::

:::attenzione
Virtuelle Bewegungen sind unendlich: Ein Punkt, der sich um die Mitte dreht, bewegt sich auf dem senkrechten Radius, und die Verschiebung wird auf dieser Gerade und nicht auf dem Umfangbereich berechnet. Für den Balken $AB$ das Rad von $\delta\varphi$ um $A = (0, 0)$, Punkt $B = (6, 0)$ ha $\delta u_B = 0$ und $\delta v_B = 6\,\delta\varphi$. Eine Endumdrehung von $10^\circ$ würde $B$ auch horizontal verschieben, von $6\,(1 - \cos 10^\circ) \approx 0{,}09\,\mathrm{m}$, aber dieser Begriff ist in der Ecke zweitrangig und in der virtuellen Arbeit nicht erscheinen.
:::

## Virtuelle Arbeit von Kräften und Momenten

Während einer virtuellen Verschiebung arbeitet jede Last, berechnet in der gleichen Weise wie die Arbeit einer konstanten Kraft über eine kleine Verschiebung.

:::definizione{#lavoro-virtuale titolo="Virtuelle Arbeit"}
Die **virtuelle Arbeit** einer Kraft $\vec{F} = (F_x, F_y)$, die bei $P$ während der virtuellen Verschiebung $(\delta u_P, \delta v_P)$ von $P$ angewendet wird, ist
$$
\delta L = F_x\,\delta u_P + F_y\,\delta v_P .
$$
Die virtuelle Arbeit eines Paares $\mathcal{M}$ auf einem durch $\delta\varphi$ rotierenden Körper ist $\delta L = \mathcal{M}\,\delta\varphi$, mit $\mathcal{M}$ und $\delta\varphi$ positiven gegen den Uhrzeigersinn. Die Arbeit ist positiv, wenn die Kraft und die Verschiebung ihres Punktes in die gleiche Richtung wirken. Eine Kraft von $10\,\mathrm{kN}$ nach unten, $F_y = -10\,\mathrm{kN}$, angewendet an einem Punkt mit $\delta v = -3\,\mathrm{m} \cdot \delta\varphi$, erledigt Arbeit $\delta L = (-10) \cdot (-3\,\delta\varphi) = 30\,\mathrm{kN\,m} \cdot \delta\varphi$, weil der Punkt in Richtung der Kraft fällt, wenn $\delta\varphi > 0$.
:::

::::teorema{#lavoro-corpo-rigido titolo="Virtuelle Arbeit an einem starren Körper"}
Auf einen starren Körper wird ein Kraft- und Drehmomentsystem mit $(R_x, R_y)$ und einem resultierenden Moment $M_O$ im Vergleich zu $O$ aufgebracht. Während der starren Verschiebung $(\delta u_O, \delta v_O, \delta\varphi)$, seine gesamte virtuelle Arbeit ist
$$
\delta L = R_x\,\delta u_O + R_y\,\delta v_O + M_O\,\delta\varphi .
$$
Insbesondere, wenn der Körper dreht sich um Mitte $C$, dann $\delta L = M_C\,\delta\varphi$: die Arbeit aller Lasten gleicht ihr Moment über die Mitte mal die Rotation. Dies ist die Form, die bei Berechnungen verwendet wird. Für einen Balken, der sich um $A$ dreht, ist eine Kraft von $12\,\mathrm{kN}$ nach unten bei $8\,\mathrm{m}$ von $A$ $M_A = -96\,\mathrm{kN\,m}$ und erledigt die Arbeit $-96\,\mathrm{kN\,m} \cdot \delta\varphi$.

:::dimostrazione
Summe der Arbeit der Kräfte $\vec{F}_i$, die bei $(x_i, y_i)$ und bei den Paaren $\mathcal{M}_k$ angewendet werden, mit den Formeln zur Verschiebung des starren Körpers:
$$
\begin{aligned}
\delta L &= \sum_i \big[ F_{x,i}\,\big(\delta u_O - \delta\varphi\,(y_i - y_O)\big) + F_{y,i}\,\big(\delta v_O + \delta\varphi\,(x_i - x_O)\big) \big] + \sum_k \mathcal{M}_k\,\delta\varphi \\[6pt]
&= \Big( \sum_i F_{x,i} \Big) \delta u_O + \Big( \sum_i F_{y,i} \Big) \delta v_O + \Big[ \sum_i \big( (x_i - x_O)\,F_{y,i} - (y_i - y_O)\,F_{x,i} \big) + \sum_k \mathcal{M}_k \Big] \delta\varphi .
\end{aligned}
$$
Die ersten beiden Koeffizienten sind die Bestandteile des resultierenden Koeffizienten. Der dritte ist der resultierende Moment um $O$, weil $(x_i - x_O)\,F_{y,i} - (y_i - y_O)\,F_{x,i}$ der Moment von $\vec{F}_i$ um $O$ ist, positiv gegen den Uhrzeigersinn. Wenn $O = C$ das Drehzentrum ist, dann $\delta u_C = \delta v_C = 0$ und $\delta L = M_C\,\delta\varphi$.
:::
::::

:::osservazione{#lavoro-carico-distribuito titolo="Arbeiten einer verteilten Last"}
Eine vertikale Belastung $q(x)$, positive nach unten, auf einem einzigen Körperabschnitt angebracht, erledigt die Arbeit
$$
\delta L = -\int q(x)\,\delta v(x)\,dx .
$$
Auf dem Körper $\delta v(x) = \delta\varphi\,(x - x_C)$ ist eine Funktion erster Klasse, so dass das Integral $-Q\,\delta v(x_Q)$ wert ist, wo $Q$ die Resultierende der Last ist und $x_Q$ die Abszissese des Schwerpunkts seines Diagramms: Die Last ersetzt sich durch das Ergebnis, wie in den Kardinalsgleichungen. Dies folgt vom Theorem auf virtuelle Arbeit an einem starren Körper. Eine Last, die sich auf zwei Körper erstreckt, teilt sich in die beiden Teile, eines pro Körper, weil die beiden Körper unterschiedliche Bewegungen haben. Für $q = 4\,\mathrm{kN/m}$ auf einem langen Abschnitt $6\,\mathrm{m}$, der sich um ein Extrem dreht, $Q = 24\,\mathrm{kN}$ bis $3\,\mathrm{m}$ vom Zentrum und $\delta L = -24 \cdot 3\,\delta\varphi = -72\,\mathrm{kN\,m} \cdot \delta\varphi$.
:::

## Prinzip der virtuellen Arbeit am starren Körper

Wir beweisen zuerst das Prinzip für einen freien Körper und dann für einen eingeschränkten Körper, wo die Reaktionen fallen.

::::teorema{#plv-corpo-libero titolo="Prinzip der virtuellen Arbeit für freien starren Körper"}
Betrachten wir einen planaren starren Körper unter einem System von Kräften und Paaren. Das System erfüllt die Gleichungen des statischen Gleichgewichts, wenn und nur, wenn seine virtuelle Arbeit für jede unendliche starre Körperverschiebung $(\delta u_O, \delta v_O, \delta\varphi)$ gleich Null ist.

Die drei Gleichgewichtsbedingungen und die drei Arbeitsbedingungen sind also zwei Arten, dasselbe zu sagen. Die Verschiebung $\delta u_O = 1$, $\delta v_O = 0$, $\delta\varphi = 0$, eine horizontale Translation, reproduziert die horizontale Translationsgleichung; eine Drehung um $A$ ergibt die Rotationsgleichung um $A$.

:::dimostrazione
Durch das Theorem über virtuelle Arbeit an einem starren Körper $\delta L = R_x\,\delta u_O + R_y\,\delta v_O + M_O\,\delta\varphi$. Wenn die Kardinalsgleichungen gelten, dann $R_x = R_y = M_O = 0$ und dann $\delta L = 0$ für jede Verschiebung. Wenn dagegen $\delta L = 0$ für jede Bewegung gewählt wird, wird $(\delta u_O, \delta v_O, \delta\varphi) = (1, 0, 0)$ gewählt und $R_x = 0$ erreicht; mit $(0, 1, 0)$ erhält man $R_y = 0$ und mit $(0, 0, 1)$ erhält man $M_O = 0$. Die drei Bedingungen sind die Kardinalsgleichungen.
:::
::::

:::definizione{#vincoli-lisci titolo="Glatte und bilaterale Bindungen"}
Eine einfache Einschränkung verhindert die Verschiebung eines Absatzes $P$ in eine Richtung $\vec{n}$, oder sie verhindert die Rotation. Es ist **bilateral**, wenn es Bewegung in beiden Sinnen entlang $\vec{n}$ und **friktionslos** beschränkt, wenn seine Reaktion entlang $\vec{n}$ wirkt, ohne Bestandteil in die Richtung, in der der Punkt sich frei bewegen kann. Das Loslager ist glatt, wenn es keine Reibung auf der Gleitfläche gibt, und dann ist die Reaktion normal auf der Ebene. Alle Bindungen in diesem Kapitel sind reibungslos und bilateral.
:::

::::teorema{#lavoro-reazioni titolo="Arbeiten der Reaktionen glatter Bindungen"}
Angenommen, die Bindungen sind reibungsfrei und beidseitig. Ihre Reaktionen funktionieren dann für jede kompatible virtuelle Verschiebung.

Aus diesem Grund erscheinen die Reaktionen nicht im Prinzip virtueller Arbeiten, und eine Arbeitsgleichung enthält nur die Reaktionen der sich selbst entfernten Bindungen.

:::dimostrazione
Betrachten wir eine skalare Beschränkung, die verhindert, dass sich Punkt $P$ in Richtung $\vec{n}$ bewegt. Die Reaktion ist $r\,\vec{n}$, weil die Beschränkung reibungslos ist und jede kompatible Verschiebung $\vec{n} \cdot \delta\vec{s}_P = 0$ erfüllt, weil die Beschränkung bilateral ist. Die Arbeit der Reaktion ist daher $r\,\vec{n} \cdot \delta\vec{s}_P = 0$. Eine Einschränkung, die die Rotation verhindert, führt ein $m$ Reaktiv-Paar und setzt $\delta\varphi = 0$ ein, so dass seine Arbeit $m\,\delta\varphi$ ist null.
:::
::::

:::richiamo{titolo="Zeilen einer Matrix und eines Kerns"}
Annahmen: $C$ ist eine Matrix mit $m$ Zeilen und $k$ Spalten, und $\vec{f}$ ist ein Vektor in $\mathbb{R}^k$.

Ergebnis: $\vec{f}$ ist eine lineare Kombination der Reihen von $C$, wenn und nur wenn $\vec{f} \cdot \vec{q} = 0$ für jeden $\vec{q}$ befriedigenden $C\vec{q} = \vec{0}$. Mit anderen Worten, der Zeilenraum ist die orthogonale Ergänzung des Nullraums. Siehe die Linear Algebra Kapitel über lineare Systeme und Rang, und über innere Produkte und Orthogonalität.
:::

::::teorema{#plv-corpo-vincolato titolo="Prinzip der virtuellen Arbeit für den festen Körper gebunden"}
Betrachten wir einen planaren starren Körper mit reibungsfreien bilateralen Bindungen unter bestimmten Kräften und Paaren. Es ist im Gleichgewicht, d.h. es gibt Reaktionen, die zusammen mit den Lasten die Gleichgewichtsgleichungen erfüllen, wenn und nur, wenn die virtuelle Arbeit der angegebenen Lasten für jede kompatible virtuelle Verschiebung verschwindet:
$$
\delta L = 0 .
$$
Die Bedingung bezieht sich nicht auf die Reaktionen. Für einen statisch bestimmten Körper ist die einzige kompatible Verschiebung Null, so dass die Bedingung immer hält, im Einklang mit der Existenz von Lagerreaktionen für jede Last. Das Prinzip wird zu einer Berechnungsmethode, wenn eine Beschränkung freigesetzt und der resultierende Mechanismus untersucht wird.

:::dimostrazione
Sie sammeln die drei Komponenten der Verschiebung in den Vektor $\vec{q} = (\delta u_O, \delta v_O, \delta\varphi)$ und die resultierende und das Moment der Lasten in den Vektor $\vec{f} = (R_x, R_y, M_O)$, so dass $\delta L = \vec{f} \cdot \vec{q}$ für das Theorem auf virtueller Arbeit an einem starren Körper. Die einfache Verbindung $j$ verhindert die Verschiebung des Absatzes $P_j$ in Richtung $\vec{n}_j$. Die Verschiebung $\vec{n}_j \cdot \delta\vec{s}_{P_j}$ ist eine lineare Funktion von $\vec{q}$, die $\vec{a}_j \cdot \vec{q}$ schreibt; die Vektoren $\vec{a}_j$ sind die Zeilen der Matrix $C$ der Bindungen, und die Verschiebung ist kompatibel, wenn und nur wenn $C\vec{q} = \vec{0}$.

Die Reaktion $r_j\,\vec{n}_j$ arbeitet $r_j\,\vec{a}_j \cdot \vec{q}$ für jeden $\vec{q}$. Durch den Satz auf virtuelle Arbeit an einem starren Körper entspricht dies auch dem Skalarprodukt von $\vec{q}$ mit dem Vektor, der aus der resultierenden Kraft und dem Moment der Reaktion besteht. Da die Produkte für jeden $\vec{q}$ stimmen, ergibt der Vektor $r_j\,\vec{a}_j$. Die Gleichgewichtsgleichungen für die Lasten und Reaktionen sind daher
$$
\vec{f} + \sum_j r_j\,\vec{a}_j = \vec{0} ,
$$
und haben eine Lösung, wenn und nur, wenn $\vec{f}$ eine lineare Kombination der Zeilen von $C$ ist. Durch das Zeilen-Raum-Ergebnis gilt dies, wenn und nur wenn $\vec{f} \cdot \vec{q} = 0$ für jede $\vec{q}$ $C\vec{q} = \vec{0}$ zufriedenstellend oder äquivalent, wenn und nur wenn $\delta L = 0$ für jede kompatible virtuelle Verschiebung.
:::
::::

## Starrkörpersysteme und Mechanismen

Die in Prüfungen begegneten Strukturen bestehen aus mehreren Körpern, die durch innere Gelenke verbunden sind. Das Prinzip gilt auch für diese Systeme, und die an den Gelenken übertragenen Kräfte fallen aus.

::::teorema{#plv-sistemi titolo="Prinzip der virtuellen Arbeit für starre Körpersysteme"}
Betrachten wir ein planares System von $n$ starren Körpern mit reibungslosen bilateralen äußeren und inneren Bindungen, die von bestimmten Kräften und Paaren ausgeübt wurden. Das System ist im Gleichgewicht, d.h. es existieren äußere Reaktionen und innere Zwänge, die die Gleichgewichtsgleichungen jedes Körpers erfüllen, wenn und nur wenn
$$
\delta L = 0
$$
für jede virtuelle Verschiebung, die mit allen Bindungen kompatibel ist, wobei $\delta L$ allein die virtuelle Arbeit der angegebenen Lasten ist.

:::dimostrazione
Es wird der Beweis für den Körper mit dem Träger $\vec{q}$ von $\mathbb{R}^{3n}$ gebunden, die die drei Komponenten der Bewegung jedes Körpers und mit dem Träger $\vec{f}$ der resultierenden und Momente der Lasten jedes Körpers sammelt. Jede einfache, äußere oder innere Bindung setzt eine lineare Bedingung $\vec{a}_j \cdot \vec{q} = 0$ voraus. Im inneren Gelenk $K$ zwischen den Körpern $1$ und $2$, zum Beispiel, ist der Zustand auf der horizontalen Komponente $\delta u_K^{(2)} - \delta u_K^{(1)} = 0$, und die ausgetauschte Kraft ist $X_K$ auf dem Körper $2$ und $-X_K$ auf dem Körper $1$; seine Arbeit $X_K\,(\delta u_K^{(2)} - \delta u_K^{(1)})$ ist genau $X_K\,\vec{a}_j \cdot \vec{q}$. Wie beim einzelnen Körper werden die Gleichgewichtsbedingungen aller Körper $\vec{f} + \sum_j r_j\,\vec{a}_j = \vec{0}$ geschrieben, und der Rückruf auf die Zeilen einer Matrix gibt die These.
:::
::::

:::osservazione{#forze-interne-cerniera titolo="Kraft in den inneren Gelenken"}
Der Beweis zeigt, dass die Handlung und Reaktion in einem inneren Gelenk keine Gesamtarbeit leistet, weil der Gelenkpunkt auf den beiden Körpern dieselbe Verschiebung hat. Deshalb wird das Prinzip für das gesamte Tragwerk geschrieben, ohne sie zu zerlegen: Die Kräfte $X_K$, $Y_K$ dienen nur, wenn sie sich selbst suchen, und dann entfernen sie sich vom Gelenk, wie sie die äußeren Reaktionen entfernen.
:::

:::definizione{#meccanismo titolo="Bewegungsmechanismus und -diagramm"}
Ein **Mechanismus** ist eine labile Struktur mit einem Grad an Freiheit. Seine virtuellen Bewegungen hängen von einem einzigen Parameter ab, in der Regel die Drehung $\delta\varphi_1$ eines Körpers, und sie werden mit den absoluten Drehzentren $C_1$, $C_2$,... und deren $C_{12}$, $C_{23}$ beschrieben. Die Drehungen der Körper binden sich durch die relativen Zentren: Punkt $C_{12}$ hat die gleiche Verschiebung als Punkt der beiden Körper, also für die Körper auf einer horizontalen Gerade
$$
\delta\varphi_1\,(x_{C_{12}} - x_{C_1}) = \delta\varphi_2\,(x_{C_{12}} - x_{C_2}) .
$$
Auf dem Körper $k$ ist die vertikale Verschiebung $\delta v = \delta\varphi_k\,(x - x_{C_k})$ und die horizontale $\delta u = -\delta\varphi_k\,(y - y_{C_k})$. Das **vertikale Verschiebungsdiagramm** ist daher stückweise linear, mit einem Segment pro Körper und Nullverschiebung auf der Vertikalen durch das Zentrum dieses Körpers. Das Diagramm gibt die Verschiebungen an den Stellen der Anwendung der vertikalen Lasten und damit ihre Arbeit an. Die geometrischen Konstruktionen für die Mittenfindung werden in den Kapiteln über die planare starre Körperkinematik und kinematische Analyse diskutiert.
:::

:::esempio{titolo="Zentren eines dreischarnierigen Portals ohne Reaktion"}
Das Portal in der Abbildung hat die festen Gelenke $A = (0, 0)$ und $B = (8, 0)$ und den inneren Gelenk $C = (4, 4)$. Wenn in $B$ die horizontale Verschiebung frei gelassen wird, anstelle des Gelenks gibt es ein Loslager und die Struktur wird ein Mechanismus. Das Zentrum $C_1$ des linken Körpers ist $A$ und das relative Zentrum ist das Gelenk $C$; das Zentrum $C_2$ steht auf der Vertikalen für $B$ und, für das erste Theorem der kinematischen Ketten, auf der Gerade $AC$, der Gleichung $y = x$, dann $C_2 = (8, 8)$. Die Nummer $C$ bewegt sich um $(-4\,\delta\varphi_1, 4\,\delta\varphi_1)$ als Punkt des Körpers $1$ und $(4\,\delta\varphi_2, -4\,\delta\varphi_2)$ als Punkt des Körpers $2$, also $\delta\varphi_2 = -\delta\varphi_1$; dann $\delta u_B = -\delta\varphi_2\,(0 - 8) = -8\,\delta\varphi_1$. Die Arbeit einer horizontalen Reaktion in $B$ ist $H_B\,\delta u_B$.

::struttura{nodi="A,0,0;D,0,4;C,4,4;E,8,4;B,8,0" aste="A-D;D-C;C-E;E-B" cerniere="C" vincoli="A,cerniera;B,carrello" tratteggi="0,0 8,8;8,0 8,8" punti="8,8,C_2,centro" titolo="Der Drehpol $C_2$ des Körpers $CEB$ ist der Schnittpunkt der Vertikalen durch $B$ mit der Verbindungsgeraden von $C_1 = A$ und $C_{12} = C$"}

:::

## Berechnung einer Lagerreaktion

In einer statisch bestimmten Struktur kann jede Reaktion aus einer Gleichung gefunden werden, indem die Einschränkung, die sie ausübt, freigesetzt wird.

:::definizione{#spostamento-coniugato titolo="Verheiratetes Verschieben"}
$X$ sei eine skalare Reaktion oder eine innere Kraft oder ein Moment in einem Abschnitt. Die Übertragungsbeschränkung $X$ wird freigegeben und $X$ als Belastung auf die Punkte oder Körper, auf die sie ursprünglich wirkte, angewendet. **Konjugierte Bewegung** $\delta_X$ ist die kinematische Größe, die die virtuelle Arbeit von $X$ $X\,\delta_X$ wert ist. Für die Lagerreaktionen:

- Die Reaktion $R_B$ eines Prüfschlittens oder Pendels: Die Kraftübertragung wird aufgehoben, und $\delta_X$ ist die Verschiebung von $B$ in Richtung positiv um $R_B$ bei einer vertikalen Reaktion $\delta_X = \delta v_B$.
- Teil $V_A$ eines Gelenks: Das Gelenk wird durch einen senkrecht laufenden Loslager ersetzt, und $\delta_X = \delta v_A$; für $H_A$ wird ein horizontal laufender und $\delta_X = \delta u_A$;
- $M_A$-Zeit einer Klemme: ersetzt die Inkastra durch ein Gelenk und $\delta_X = \delta\varphi_1$, Drehung des eingeklemmten Körpers;
- Komponente $V_A$ oder $H_A$ einer Klemme: die Einfassung durch ein Doppelpendel ersetzt, das die Übertragung in die Richtung des Bauteils freilässt, und $\delta_X$ ist die Verschiebung von $A$ In diese Richtung.
:::

::::teorema{#calcolo-reazione titolo="Reaktion mit dem Prinzip virtueller Arbeiten verbinden"}
Betrachten Sie eine statisch bestimmen starre Körperstruktur mit reibungslosen bilateralen Beschränkungen, und lassen Sie $X$ eine skalare Stütze Reaktion sein. Die Rückhalteeinrichtung, die $X$ überträgt, muss loslassen und eine virtuelle Verschiebung des resultierenden Mechanismus von nicht Null wählen. Dann gilt
$$
X\,\delta_X + \delta L = 0 ,
\qquad\text{also}\qquad
X = -\frac{\delta L}{\delta_X} ,
$$
wobei $\delta L$ die Arbeit der angegebenen Lasten ist. Der Wert von $X$ ist unabhängig von der gewählten Verschiebung, da $\delta L$ und $\delta_X$ proportional zum gleichen Parameter sind.

:::dimostrazione
Die private Struktur der Bindung, die den Belastungen und der Kraft $X$ unterliegt, die als Last behandelt wird, ist im Gleichgewicht mit den Reaktionen der verbleibenden Bindungen, weil diese und $X$ die Reaktionen der ursprünglichen Struktur sind. Für das Prinzip der virtuellen Arbeit für starre Körpersysteme ist die Arbeit von Lasten und von $X$ für jede Verschiebung, die mit den verbleibenden Bindungen kompatibel ist, nämlich $X\,\delta_X + \delta L = 0$. Die konjugierte Bewegung ist nicht nichtig: Wenn sie es wäre, würde die Verschiebung des Mechanismus auch die entfernte Bindung respektieren, und die ursprüngliche Struktur wäre labil. Also kann man durch $\delta_X$ teilen.
:::
::::

:::esempio{titolo="Auflagerreaktionen eines Balkens mit Überhang"}
Der gezeigte Balken hat ein Gelenk bei $A = (0, 0)$, ein Loslager bei $B = (6, 0)$ und einen Überhang $BC$ der Länge $2\,\mathrm{m}$, mit $q = 4\,\mathrm{kN/m}$ auf $AB$ und eine Abwärtslast $F = 12\,\mathrm{kN}$ bei $C$.

::struttura{nodi="A,0,0;B,6,0;C,8,0" aste="A-C" vincoli="A,cerniera;B,carrello" carichi="A,B,0.6,0.6,q" forze="C,0,-1.8,F" quote="A,B,6 m,1;B,C,2 m,1" titolo="Balken mit Kragarm, $q = 4\,\mathrm{kN/m}$ auf $AB$ und $F = 12\,\mathrm{kN}$ in $C$"}

Für $R_B$ wird das Loslager entfernt: Der Balken dreht sich um $A$ von $\delta\varphi$, mit $\delta v_B = 6\,\delta\varphi$ und $\delta v_C = 8\,\delta\varphi$. Die verteilte Last führte zu $24\,\mathrm{kN}$ bis $3\,\mathrm{m}$ von $A$. Dann gilt
$$
R_B \cdot 6\,\delta\varphi - 24 \cdot 3\,\delta\varphi - 12 \cdot 8\,\delta\varphi = 0 ,
\qquad
R_B = \frac{72 + 96}{6} = 28\,\mathrm{kN} .
$$
Für $V_A$ wird das Gelenk durch einen senkrecht schwenkbaren Loslager ersetzt: Der Balken dreht sich um $B$, mit $\delta v_A = -6\,\delta\varphi$, $\delta v_C = 2\,\delta\varphi$ und der Schwerpunkt der Last in $x = 3$ mit $\delta v = -3\,\delta\varphi$. Dann $-6\,V_A\,\delta\varphi + 24 \cdot 3\,\delta\varphi - 12 \cdot 2\,\delta\varphi = 0$, von denen $V_A = 8\,\mathrm{kN}$, nach oben. Die beiden Reaktionen addieren $36\,\mathrm{kN}$, das entspricht der Gesamtlast $24 + 12$, wie es die vertikale Übertragung erfordert.

::struttura{nodi="A,0,0;B,6,0;C,8,0" aste="A-C" vincoli="A,cerniera" reazioni="B,0,1.8,R_B" carichi="A,B,0.6,0.6,q" forze="C,0,-1.8,F" tratteggi="0,0 8,-1.6" titolo="Nach Entfernen des Loslagers dreht sich der Balken um $A$. Es gelten $\delta v_B = 6\,\delta\varphi$ und $\delta v_C = 8\,\delta\varphi$ (Lage für $\delta\varphi < 0$ gestrichelt)"}

:::

## Schnittgrößen in einem Querschnitt

Das gleiche Verfahren gibt das Biegemoment, die Querkraft oder die Normalkraft in einem Abschnitt $S$. Anstatt eine äußere Zurückhaltung zu entfernen, muss die Komponente der Lichtstrahlkontinuität freigegeben werden, die die gewünschte innere Kraft oder den gewünschten Moment überträgt.

:::definizione{#sconnessioni titolo="Einfache Entflechtungen"}
Eine **Sense** in Abschnitt $S$ eines Balkens ersetzt die Kontinuität durch eine doppelte innere Bindung, die zwei der drei internen Aktien überträgt und die relative Konjugatbewegung zum dritten freilässt:

- der **Gelenk** in $S$ sendet $N$ und $T$ und lässt die relative Drehung frei; dient für $M$;
- das **doppelte Pendel** mit den Beilen parallel zur Achse des Balkens überträgt $N$ und $M$ und lässt den relativen Verlauf senkrecht zur Achse frei; dient für $T$;
- Das **Doppel-Axial-Halbleiter** mit den zur Achse senkrechten Beilen überträgt $T$ und $M$ und lässt den relativen Verlauf entlang der Achse frei; es dient für $N$.

Die unbekannte Aktion als Paar gleicher und entgegengesetzter Lasten auf die beiden Flächen von $S$ anwenden, wobei die im Kapitel über innere Kräfte und Momente definierten positiven Richtungen verwendet werden: $N > 0$ ist unter Zug positiv, $T > 0$ wenn es dazu neigt, das Element im Uhrzeigersinn zu drehen, und $M > 0$ wenn es die unteren Fasern unter Zug setzt. Die Indizes $s$ und $d$ bezeichnen die Segmente links und rechts von $S$.
:::

::::teorema{#momento-flettente-plv titolo="Biegemoment mit dem Prinzip virtueller Arbeiten"}
$S$ sei ein Abschnitt eines statisch bestimmten Balkens. Ein Gelenk bei $S$ einlegen und eine virtuelle Verschiebung des Mechanismus mit den Drehungen $\delta\varphi_s$ und $\delta\varphi_d$ der beiden Segmente berücksichtigen. Dann gilt
$$
M\,\Delta\varphi + \delta L = 0 ,
\qquad
\Delta\varphi = \delta\varphi_s - \delta\varphi_d .
$$
Wenn $\Delta\varphi < 0$ der rechte Abschnitt gegen den Uhrzeigersinn im Vergleich zum linken Abschnitt dreht, bilden die beiden Teile im Gelenk einen nach unten gerichteten Kuspide; diese Verformung entspricht den ausgestreckten unteren Fasern. Der Moment in $S$ wird dann als $M = -\dfrac{\delta L}{\Delta\varphi}$ erhalten.

:::dimostrazione
Der positive Moment wirkt auf den linken Abschnitt gegen den Uhrzeigersinn und auf den rechten Teil gegen den Uhrzeigersinn, also ist seine Arbeit $M\,\delta\varphi_s - M\,\delta\varphi_d = M\,\Delta\varphi$. Das Gelenkbalken, der den Lasten und zwei Paaren $M$ unterliegt, steht im Gleichgewicht mit den Reaktionen des ursprünglichen Balkens; für das Prinzip der virtuellen Arbeit für starre Körpersysteme ist die Gesamtarbeit null.
:::
::::

:::esempio{titolo="Moment in der Mitte des Balkens mit Überhang"}
Für den Balken mit Überschlag des Beispiels auf den Reaktionen wird $M$ in $S = (3, 0)$ gesucht. Mit dem Gelenk in $S$ dreht sich der Abschnitt $AS$ um $A$ von $\delta\varphi_s$ und der Abschnitt $SC$ um $B$ von $\delta\varphi_d$. Die Nummer $S$ hat die gleiche Verschiebung auf die beiden Abschnitte, $3\,\delta\varphi_s = (3 - 6)\,\delta\varphi_d$, also $\delta\varphi_d = -\delta\varphi_s$ und $\Delta\varphi = 2\,\delta\varphi_s$. Die Last auf $AS$ ergab $12\,\mathrm{kN}$ in $x = 1{,}5$, mit $\delta v = 1{,}5\,\delta\varphi_s$, die auf $SB$ ergibt $12\,\mathrm{kN}$ in $x = 4{,}5$, mit $\delta v = -\delta\varphi_s\,(4{,}5 - 6) = 1{,}5\,\delta\varphi_s$, in $C$ hat man $\delta v_C = -2\,\delta\varphi_s$. Dann gilt
$$
\delta L = -12 \cdot 1{,}5\,\delta\varphi_s - 12 \cdot 1{,}5\,\delta\varphi_s + 12 \cdot 2\,\delta\varphi_s = -12\,\delta\varphi_s ,
\qquad
M = -\frac{-12\,\delta\varphi_s}{2\,\delta\varphi_s} = 6\,\mathrm{kN\,m} ,
$$
und die unteren Fasern sind unter Zug. Mit dem Gleichgewicht des Abschnitts $AS$ ist $M = V_A \cdot 3 - 12 \cdot 1{,}5 = 24 - 18 = 6\,\mathrm{kN\,m}$ wieder zu finden.

::struttura{nodi="A,0,0;S,3,0;B,6,0;C,8,0" aste="A-C" cerniere="S" vincoli="A,cerniera;B,carrello" coppie="2 0,1,M;4 0,-1,M" tratteggi="0,0 3,-0.9 6,0 8,0.6" titolo="Beim Gelenk in $S$ dreht sich der Abschnitt $AS$ um $A$ und der Abschnitt $SC$ um $B$ mit $\delta\varphi_d = -\delta\varphi_s$ (Verschiebung für $\delta\varphi_s < 0$ gestrichelt)"}

:::

::::teorema{#taglio-plv titolo="Schnitt mit dem Prinzip virtueller Arbeiten"}
Sowohl ein statisch bestimmter horizontaler Balken als auch ein Abschnitt von $S$. Ein Doppelpendel wird in $S$ mit den parallel zur Achse verlaufenden Beilen eingefügt; die beiden Abschnitte drehen sich um den gleichen Winkel und weichen senkrecht voneinander ab. Dann gilt
$$
T\,\Delta v + \delta L = 0 ,
\qquad
\Delta v = \delta v_d - \delta v_s ,
$$
$\delta v_s$ bzw. $\delta v_d$ sind die vertikalen Verschiebungen von $S$ auf den linken bzw. rechten Segmenten.

:::dimostrazione
Der positive Schnitt wirkt auf das Gesicht des linken Strichs nach unten und auf das Gesicht des rechten Schnittes nach oben, so dass seine Arbeit $-T\,\delta v_s + T\,\delta v_d = T\,\Delta v$. Das Doppelpendel verhindert die relative Rotation und die axiale Strömung, so dass die beiden anderen internen, durch die Bindung übertragenen Handlungen keine Arbeit leisten. Das Prinzip der virtuellen Arbeit für starre Körpersysteme gibt These.
:::
::::

:::esempio{titolo="Schnitt in den Balken mit Überhang"}
Im gleichen Balken wird nach $T$ in $S = (3, 0)$ gesucht. Der Abschnitt $AS$ dreht sich um $A$ und der Abschnitt $SC$ um $B$ im selben Winkel $\delta\varphi$. Dann $\delta v_s = 3\,\delta\varphi$ und $\delta v_d = (3 - 6)\,\delta\varphi = -3\,\delta\varphi$, also $\Delta v = -6\,\delta\varphi$. Die Last auf $AS$ hat $\delta v = 1{,}5\,\delta\varphi$ im Schwerpunkt, die auf $SB$ $\delta v = -1{,}5\,\delta\varphi$ und $\delta v_C = 2\,\delta\varphi$:
$$
\delta L = -12 \cdot 1{,}5\,\delta\varphi + 12 \cdot 1{,}5\,\delta\varphi - 12 \cdot 2\,\delta\varphi = -24\,\delta\varphi ,
\qquad
T = -\frac{-24\,\delta\varphi}{-6\,\delta\varphi} = -4\,\mathrm{kN} .
$$
Mit dem Gleichgewicht des Abschnitts $AS$ ist $T = V_A - 4 \cdot 3 = 8 - 12 = -4\,\mathrm{kN}$ wieder zu finden.

::struttura{nodi="A,0,0;S,3,0;B,6,0;C,8,0" aste="A-C" interni="S,doppio-pendolo,0" vincoli="A,cerniera;B,carrello" forze="2.75 0,0,-1.2,T;3.25 0,0,1.2,T" tratteggi="0,0 3,0.9;3,-0.9 6,0 8,0.6" titolo="Die Parallelführung in $S$ hält beide Abschnitte parallel. Sie verschieben sich gegeneinander um $\Delta v = -6\,\delta\varphi$ (Verschiebung für $\delta\varphi > 0$ gestrichelt)"}

:::

::::teorema{#sforzo-normale-plv titolo="Normaler Druck mit dem Prinzip virtueller Arbeiten"}
$S$ sei ein Abschnitt eines statisch bestimmten Balkens. In $S$ wird ein doppeltes axiales Pendel eingefügt; beide Strecken verlaufen entlang der Achse. Dann gilt
$$
N\,\Delta w + \delta L = 0 ,
\qquad
\Delta w = \delta w_s - \delta w_d ,
$$
$\delta w_s$ und $\delta w_d$ sind die axialen Verschiebungen von $S$ auf den beiden Segmenten, positiv von links nach rechts. $N = \dfrac{\delta L}{\delta w_d - \delta w_s}$, wobei $\delta w_d - \delta w_s$ die Verlängerung des Balkens bei $S$ bezeichnet.

:::dimostrazione
Die normale Zugkraft zieht den linken Abschnitt nach rechts und den rechten Abschnitt nach links, so dass seine Arbeit $N\,\delta w_s - N\,\delta w_d = N\,\Delta w$ ist. Das Axial-Doppelpendel verhindert die relative Drehung und den senkrechten Verlauf zur Achse, also $T$ und $M$ Sie arbeiten nicht, und das Prinzip der virtuellen Arbeit gibt die These.
:::
::::

:::esempio{titolo="Normaler Druck für horizontale Kraft"}
Der Balken in der Abbildung hat ein Gelenk in $A = (0, 0)$ und ein Loslager in $B = (6, 0)$; in $x = 3$ wirkt die vertikale Kraft $F = 10\,\mathrm{kN}$ und in $B$ die horizontale Kraft $H = 5\,\mathrm{kN}$ nach links. Für $N$ in $S = (2, 0)$ Ein doppeltes Axialpendel wird eingefügt. Das Axial-Doppelpendel setzt die beiden Strecken zur gleichen Drehung und zur gleichen vertikalen Verschiebung in $S$, so dass $SB$ sich wie $AS$ und eine horizontale Übertragung bewegt. Eine Rotation $\delta\varphi$ von $AS$ um $A$ würde geben, $B$ vertikale Verschiebung $6\,\delta\varphi$, dass das Loslager verhindert; daher $\delta\varphi = 0$, der Abschnitt $AS$ stillstehen und $SB$ in horizontaler $\delta w_d$. Dann $\Delta w = -\delta w_d$, die Kraft $F$ nicht Arbeit und $H$ erledigt die Arbeit $-5\,\delta w_d$. Das Prinzip der virtuellen Arbeit gibt
$$
N \cdot (-\delta w_d) - 5\,\delta w_d = 0 ,
\qquad
N = -5\,\mathrm{kN} ,
$$
eine Druckkraft anzeigen. Horizontale Kraftbalance für den gesamten Balken gibt $H_A = 5\,\mathrm{kN}$ nach rechts, und Segment $AS$ ist im Gleichgewicht mit $H_A + N = 0$.

::struttura{nodi="A,0,0;S,2,0;B,6,0" aste="A-B" interni="S,doppio-pendolo,90" vincoli="A,cerniera;B,carrello" forze="B,-1.2,0,H;3 0,0,-1.2,F" frecce="3.8,0.5,5,0.5,δw_d" titolo="Bei axial verschieblicher Führung in $S$ verschiebt sich der Abschnitt $SB$ horizontal und nur die Kraft $H$ verrichtet Arbeit"}

:::

:::osservazione{#coppia-nella-sezione titolo="Paar in Abschnitt angewendet"}
Wenn in Abschnitt $S$ ein konzentriertes Paar $\mathcal{M}$ wirkt, springen die glitzernden Momente um $\mathcal{M}$ und unterscheiden sich von dem sofort nach links. Mit dem Gelenk in $S$ teilt sich das Paar auf den rechten Abschnitt für den linken und den linken Teil für den rechten Teil, und seine Arbeit ist $\mathcal{M}\,\delta\varphi_d$ oder $\mathcal{M}\,\delta\varphi_s$. Das gleiche geschieht bei einer Kraft, die sich auf den Abschnitt konzentriert, in dem Sie nach dem Schneiden suchen.

Mit einer Einheitsverstellung von $\Delta\varphi = 1$ oder $\Delta v = 1$ wird das vertikale Bewegungsdiagramm des Mechanismus zur Einflusslinie der gewünschten Größe: es ist das Denkmal von Müller-Breslau, das im Thema auf den Einflusslinien behandelt wird.
:::

## Gleichgewicht verschieblicher Tragwerke

Eine verschiebliche Struktur gibt virtuelle Verschiebungen von nicht Null zu, noch bevor eine Zurückhaltung freigesetzt wird. Das Prinzip bestimmt dann, welche Lasten Gleichgewicht ermöglichen.

::::teorema{#equilibrio-labili titolo="Gleichgewicht einer labilen Struktur"}
Sowohl eine starre Körperstruktur mit glatten und bilateralen Bindungen, die mit einem Labilitätsgrad von $l$ labil ist, als auch $\delta\vec{q}_1, \dots, \delta\vec{q}_l$ lineare unabhängige virtuelle Bewegungen. Das Tragwerk ist unter den zugewiesenen Lasten im Gleichgewicht, wenn und nur wenn die Arbeit der Lasten für jeden von ihnen null ist:
$$
\delta L(\delta\vec{q}_1) = 0 , \quad \dots , \quad \delta L(\delta\vec{q}_l) = 0 .
$$
Für einen Mechanismus, $l = 1$, und die Bedingung ist eine einzige Gleichung, die die Lasten. Eine Belastung, die sie erfüllt, wird als **Ausgeglichene Last** des Mechanismus bezeichnet.

:::dimostrazione
Jede kompatible Verschiebung ist lineare Kombination $\sum_k c_k\,\delta\vec{q}_k$ und die Arbeit ist linear in der Verschiebung, also $\delta L = \sum_k c_k\,\delta L(\delta\vec{q}_k)$. Die Arbeit ist für jede kompatible Verschiebung null, wenn und nur, wenn sie für jeden der $\delta\vec{q}_k$ ist, und das Prinzip der virtuellen Arbeit für starre Körpersysteme gibt die These.
:::
::::

:::esempio{titolo="Macht einen Balken mit einem Gelenk aus"}
Der Balken in der Abbildung hat einen festen Gelenk in $A = (0, 0)$, ein inneres Gelenk in $B = (4, 0)$ und ein Loslager in $C = (6, 0)$; der Sprung kommt in $D = (8, 0)$. Es sind $n = 2$ Körper und $s = 5$ einfache Bindungen, und die Zentren $C_1 = A$, $C_{12} = B$ und $C_2 = C$ sind ausgerichtet, so dass das Tragwerk ist ein Mechanismus. In $x = 2$ wirkt $F_1 = 10\,\mathrm{kN}$ nach unten; Sie suchen die vertikale Kraft $F_2$ in $D$, die das Gleichgewicht gibt. Die Verschiebung von $B$ auf die beiden Körper gibt $4\,\delta\varphi_1 = (4 - 6)\,\delta\varphi_2$, dann $\delta\varphi_2 = -2\,\delta\varphi_1$, $\delta v(2) = 2\,\delta\varphi_1$ und $\delta v_D = (8 - 6)\,\delta\varphi_2 = -4\,\delta\varphi_1$. Mit $F_2$ positivem nach unten
$$
-10 \cdot 2\,\delta\varphi_1 - F_2 \cdot (-4\,\delta\varphi_1) = 0 ,
\qquad
F_2 = 5\,\mathrm{kN} ,
$$
Nach unten. Mit diesem Wert dreht sich der Körper $BD$ im Gleichgewicht um $C$: die Kraft von $5\,\mathrm{kN}$, die er in $B$ vom Körper $AB$ erhält, hat Arm $2\,\mathrm{m}$ im Vergleich zu $C$, wie $F_2$.

::struttura{nodi="A,0,0;B,4,0;C,6,0;D,8,0" aste="A-D" cerniere="B" vincoli="A,cerniera;C,carrello" forze="2 0,0,-1.6,F_1;D,0,-1.6,F_2" tratteggi="0,0 4,1.2 6,0 8,-1.2" quote="A,B,4 m,1;B,C,2 m,1;C,D,2 m,1" titolo="Mechanismus mit $C_1 = A$ und $C_2 = C$. Für $\delta\varphi_1 > 0$ hebt sich das Gelenk $B$ und der Kragarm senkt sich"}

:::

:::attenzione
Drei Gelenke bilden einen Mechanismus für endlose Fahrten, und eine Last, die Arbeit für diese Verschiebung leistet, ist nicht ausgewogen. Im Balken mit festen Gelenken $A = (0, 0)$ und $B = (8, 0)$ und den inneren Gelenk $C = (4, 0)$, der Mechanismus hat $\delta v_C = 4\,\delta\varphi_1$. Eine Kraft $P$ nach unten in $C$ erledigt Arbeit $-4P\,\delta\varphi_1$, anders als Null für $\delta\varphi_1 \neq 0$; so ist die Struktur nicht ausgeglichen. Das statische Konto führt zu derselben Schlussfolgerung: Mit $P$ auf den Körper $AC$, die Drehung von $AC$ um $A$ erfordert in $C$ eine vertikale Kraft $Y_C = P$ vom Körper $CB$, während die Drehung von $CB$ um $B$ $Y_C = 0$ erfordert.
:::
