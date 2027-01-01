---
titolo: "Dynamik von Systemen, Bewegungsgleichungen und Energie"
sommario: "Impuls- und Drehimpulssatz für ein System von Massenpunkten, die Sätze von König für Drehimpuls und kinetische Energie, Arbeitssatz und die daraus folgenden ersten Integrale."
---

## Innere und äußere Kräfte

Ein mechanisches System besteht aus mehreren Massenpunkten. Je nachdem, welcher Körper die auf diese Punkte wirkenden Kräfte ausübt, unterscheidet man zwei Arten von Kräften.

:::definizione{#forze-interne-ed-esterne titolo="Innere und äußere Kräfte"}
$S$ sei ein System von $N$ Massenpunkten $P_1, \dots, P_N$ mit Massen $m_1, \dots, m_N$. Die Kraft $\vec{F}_i$, die bei der Nummer $P_i$ angewendet wird, teilt sich in die Summe
$$
\vec{F}_i = \vec{F}_i^{(e)} + \vec{F}_i^{(i)} ,
\qquad
\vec{F}_i^{(i)} = \sum_{j \neq i} \vec{F}_{ij} ,
$$
wobei $\vec{F}_{ij}$ die Kraft ist, die die Nummer $P_j$ des Systems auf $P_i$ ausübt. Die Kräfte $\vec{F}_i^{(i)}$ sind die **inneren Kräfte**, die von den Punkten des Systems auf einander ausgeübt werden; die Kraft $\vec{F}_i^{(e)}$ ist die **äußere Kraft**, die bei $P_i$ angewendet wird, die von Körpern ausgeübt wird, die nicht zu $S$ gehören.

Die Unterscheidung hängt vom jeweiligen System ab. Für zwei aufeinander klappbare Stäbe ist die Reaktion, die jeder Stäbe am inneren Gelenk auf den anderen ausübt, eine Kraft, die im System der beiden Stäbe intern ist, und eine äußere Kraft für den einzelnen Stab, der auf sich genommen wird. Welche Unbekannten in den Gleichungen erscheinen, die man schreibt, hängt von dieser Wahl ab.
:::

::::teorema{#risultante-delle-forze-interne titolo="Resultierende und resultierendes Moment der inneren Kräfte"}
Nehmen wir an, dass die inneren Kräfte das Handlungs- und Reaktionsprinzip in der starken Form erfüllen: Für jedes Paar von Indizes $i \neq j$ haben wir $\vec{F}_{ij} = -\,\vec{F}_{ji}$ und der Vektor $\vec{F}_{ij}$ ist parallel zu $P_i - P_j$. Dann verschwinden der resultierende und der resultierende Moment der inneren Kräfte:
$$
\vec{R}^{(i)} = \sum_{i=1}^{N} \vec{F}_i^{(i)} = \vec{0} ,
\qquad
\vec{M}_O^{(i)} = \sum_{i=1}^{N} (P_i - O) \wedge \vec{F}_i^{(i)} = \vec{0}
$$
für jeden Pol $O$. Das Theorem ist der Grund, warum die Grundgleichungen auch dann geschrieben werden können, wenn die inneren Kräfte unbekannt sind: Die Spannungen der Fäden, die Reaktionen der inneren Gelenke und die Handlungen, die einen starren Körper zusammenhalten, erscheinen nicht in ihnen.

::struttura{punti="0,0,P_i,pieno;4,1.5,P_j,pieno" tratteggi="-1.5,-0.56 5.5,2.06" forze="0 0,1.25,0.47,F_ij;4 1.5,-1.25,-0.47,F_ji" titolo="Die beiden inneren Kräfte eines Wechselwirkungspaars sind gleich groß, entgegengesetzt und wirken auf derselben Geraden. Ihre Summe und ihr Moment um jeden Bezugspunkt verschwinden"}

:::dimostrazione
Die inneren Kräfte summieren sich paarweise. Für jedes Paar $\{i, j\}$ ist die Summe der beiden Terme $\vec{F}_{ij} + \vec{F}_{ji} = \vec{0}$, daher die Summe, die auf alle Paare ausgedehnt wird, verschwindet und $\vec{R}^{(i)} = \vec{0}$.

Für die Momente werden die Terme wieder paarweise hinzugefügt:
$$
(P_i - O) \wedge \vec{F}_{ij} + (P_j - O) \wedge \vec{F}_{ji}
= \big( (P_i - O) - (P_j - O) \big) \wedge \vec{F}_{ij}
= (P_i - P_j) \wedge \vec{F}_{ij} .
$$
Der Vektor $\vec{F}_{ij}$ ist durch Voraussetzung parallel zu $P_i - P_j$, daher verschwindet das Kreuzprodukt. Jedes Paar gibt einen verschwindenden Beitrag, daher $\vec{M}_O^{(i)} = \vec{0}$.
:::
::::

## Impuls und Schwerpunktsbewegung

:::definizione{#quantita-di-moto titolo="Impuls eines Systems"}
Der **lineare Impuls** des Systems $S$ ist die Summe des linearen Momenta seiner Punkte:
$$
\vec{Q} = \sum_{i=1}^{N} m_i\,\vec{v}_i .
$$
Für ein kontinuierliches System der Masse $M$ wird die Summe zum integralen $\vec{Q} = \displaystyle\int_S \vec{v}\,dm$. Der lineare Impuls wird in $\mathrm{kg\,m/s}$ gemessen und es ist die Menge, auf der die erste Grundgleichung gelesen wird.
:::

::::teorema{#quantita-di-moto-e-centro-di-massa titolo="Impuls und Schwerpunktsgeschwindigkeit"}
$M = \sum_i m_i$ sei die Gesamtmasse und $G$ sei der Schwerpunkt des Systems. Dann gilt
$$
\vec{Q} = M\,\vec{v}_G .
$$
Die Bewegungsmenge eines Systems ist also mit der eines einzigen Massenmaterials von $M$ identisch, das sich wie $G$ bewegt. Für einen homogenen Stab von $m$ Masse und Länge $\ell$, der sich um einen seiner Endpunkte mit Winkelgeschwindigkeit $\dot{\vartheta}$ dreht, haben wir $v_G = \dfrac{\ell\,\dot{\vartheta}}{2}$, also $Q = \dfrac{m\,\ell\,\dot{\vartheta}}{2}$.

::struttura{punti="0,0,m,pieno;4,0,2m,pieno;1,3,m,pieno;2.25,0.75,G,baricentro" tratteggi="0,0 4,0;4,0 1,3;1,3 0,0" titolo="Schwerpunkt $G$ dreier Punkte mit Massen $m$, $2m$ und $m$. Der Gesamtimpuls beträgt $\vec{Q} = 4m\,\vec{v}_G$"}

:::dimostrazione
Der Schwerpunkt wird durch das Verhältnis $M\,(G - O) = \sum_i m_i\,(P_i - O)$, mit $O$ einem festen Punkt definiert. Die Massen sind konstant, daher ist die Zeitableitung der linken Seite $M\,\vec{v}_G$ und die der rechten Seite $\sum_i m_i\,\vec{v}_i = \vec{Q}$. Der Anspruch ergibt sich aus der Gleichheit der beiden Ableitungen.
:::
::::

::::teorema{#prima-equazione-cardinale titolo="Impulssatz"}
Für jedes System von Massenpunkten haben wir
$$
\dot{\vec{Q}} = \vec{R}^{(e)} ,
$$
wo $\vec{R}^{(e)}$ allein die Folge der äußeren Kräfte ist. In der Ebene gibt die Gleichung die beiden skalaren Gleichungen auf den $x$ und $y$ Komponenten an. Es wird verwendet, um die Reaktionen der äußeren Zwänge zu erhalten, wenn die Bewegung des Mittelpunktes der Masse bekannt ist, und um die Bewegung von $G$ zu erhalten, wenn die äußeren Kräfte bekannt sind.

:::dimostrazione
Man schreibt Newtons Gleichung für jeden Punkt, $m_i\,\vec{a}_i = \vec{F}_i^{(e)} + \vec{F}_i^{(i)}$, und Summen über $i$:
$$
\sum_i m_i\,\vec{a}_i = \vec{R}^{(e)} + \vec{R}^{(i)} .
$$
Die linke Seite ist die Ableitung von $\vec{Q} = \sum_i m_i \vec{v}_i$, da die Massen konstant sind. Durch den Satz auf dem Ergebnis der internen Kräfte haben wir $\vec{R}^{(i)} = \vec{0}$, also $\dot{\vec{Q}} = \vec{R}^{(e)}$.
:::
::::

:::teorema{#teorema-del-centro-di-massa titolo="Schwerpunktsatz"}
Der Schwerpunkt eines Systems bewegt sich als Massenpunkt der Masse $M$, auf dem das Ergebnis der äußeren Kräfte wirkt:
$$
M\,\vec{a}_G = \vec{R}^{(e)} .
$$
Das Ergebnis ergibt sich aus der ersten Grundgleichung und der Gleichheit $\vec{Q} = M \vec{v}_G$, die einmal in Bezug auf die Zeit differenziert wird. Ein Körper, der ins Vakuum geworfen wird, der sich in jeder Hinsicht dreht, hat die Masse, die eine Parabel beschreibt, denn die einzige äußere Kraft ist das Gewicht $-Mg\,\hat{\jmath}$ und damit $\vec{a}_G = -g\,\hat{\jmath}$.
:::

::::teorema{#conservazione-della-quantita-di-moto titolo="Impulserhaltung"}
Wenn $\vec{R}^{(e)} = \vec{0}$ während der Bewegung, dann $\vec{Q}$ konstant ist und der Schwerpunkt bewegt sich mit gleichmäßigen rektilinearen Bewegung. Wenn nur die Komponente $\vec{R}^{(e)}$ entlang einer festen Richtung $\vec{u}$ verschwindet, bleibt nur die Komponente $\vec{Q} \cdot \vec{u}$ konstant.

::struttura{poligoni="0,0 1.2,0 1.2,0.9 0,0.9;3.4,0 5.2,0 5.2,0.9 3.4,0.9" linee="-0.6,0 6,0;1.2,0.45 1.47,0.72 1.92,0.18 2.37,0.72 2.82,0.18 3.13,0.45 3.4,0.45" etichette="0.6,0.45,m;4.3,0.45,3m;2.3,1.15,k" titolo="Zwei Körper werden auf einer glatten horizontalen Ebene von einer Feder bewegt. Die horizontale Komponente von $\vec{R}^{(e)}$ verschwindet, daher bleibt $Q_x$ konstant"}

:::dimostrazione
Von der ersten Grundgleichung gibt $\vec{R}^{(e)} = \vec{0}$ $\dot{\vec{Q}} = \vec{0}$ an, daher ist $\vec{Q}$ konstant; von der Gleichheit $\vec{Q} = M \vec{v}_G$ folgt, dass $\vec{v}_G$ konstant ist. Im zweiten Fall projiziert man die erste Grundgleichung auf $\vec{u}$, das ist ein fester Einheitsvektor, und erhält $\dfrac{d}{dt}\big( \vec{Q} \cdot \vec{u} \big) = \vec{R}^{(e)} \cdot \vec{u} = 0$.
:::
::::

:::esempio{titolo="Zwei Körper und eine Feder auf einer glatten Ebene"}
Zwei Körper der Masse $m$ und $3m$ ruhen auf einer glatten horizontalen Ebene und drücken auf eine komprimierte Feder; das System beginnt mit der Ruhe. Die vertikalen äußeren Kräfte, Gewicht und Reaktionen der Ebene, balancieren sich gegenseitig, und in horizontaler Richtung wirken keine äußeren Kräfte, daher bleiben $Q_x$ Null. Wenn die Feder ihre Ruhelänge erreicht und die Körper sich trennen, erfüllen die beiden Geschwindigkeiten $v$ und $u$ $m v - 3 m u = 0$, also $u = \dfrac{v}{3}$ und der Körper der größeren Masse bewegt sich mit einer Geschwindigkeit dreimal kleiner.
:::

## Drehimpuls und Drehimpulssatz

:::definizione{#momento-angolare titolo="Drehimpuls bezüglich eines Punkts"}
Der **Drehimpuls** (oder Moment des Linearimpulses) des Systems $S$ um den Pol $O$ ist
$$
\vec{K}_O = \sum_{i=1}^{N} (P_i - O) \wedge m_i\,\vec{v}_i ,
$$
und für ein kontinuierliches System $\vec{K}_O = \displaystyle\int_S (P - O) \wedge \vec{v}\,dm$. Für ein planares System in der Ebene $Oxy$ ist der Vektor $\vec{K}_O$ parallel zu $\hat{k}$, und seine Komponente ist positiv, wenn das System um $O$ gegen den Uhrzeigersinn dreht. Der Drehimpuls wird im $\mathrm{kg\,m^2/s}$ gemessen.

::struttura{punti="0,0,,pieno;3,2,P_i,pieno" frecce="0,0,2.9,1.93;3,2,5.2,1.2" etichette="-0.3,-0.35,O;1.75,0.8,P_i − O;4.45,1.1,m_i v_i" titolo="Der Drehimpuls ist die Summe der Momente der Vektoren $m_i \vec{v}_i$ bezüglich des Punkts $O$"}
:::

::::teorema{#seconda-equazione-cardinale titolo="Drehimpulssatz"}
$O$ sei ein **fixed** Punkt im Rahmen, in dem die Bewegung untersucht wird. Dann gilt
$$
\dot{\vec{K}}_O = \vec{M}_O^{(e)} ,
$$
wo $\vec{M}_O^{(e)}$ allein das resultierende Moment der äußeren Kräfte ist, etwa $O$. Die Gleichung dient dazu, eine Beziehung zu schreiben, in der die Bindungen Reaktionen, deren Wirkungslinie durch $O$ geht nicht erscheinen. Die Wahl des Pols am festen Gelenk einer Stange erhält man eine Gleichung im Unbekannten der Bewegung allein.

:::dimostrazione
Man unterscheidet die Definition von $\vec{K}_O$ in Bezug auf die Zeit, wobei man daran erinnert, dass $O$ fixiert ist und somit $\dfrac{d}{dt}(P_i - O) = \vec{v}_i$:
$$
\dot{\vec{K}}_O = \sum_i \vec{v}_i \wedge m_i\,\vec{v}_i + \sum_i (P_i - O) \wedge m_i\,\vec{a}_i .
$$
Die erste Summand verschwindet, da jedes Kreuzprodukt seine zwei Faktoren parallel hat. Im zweiten ersetzt man $m_i \vec{a}_i = \vec{F}_i^{(e)} + \vec{F}_i^{(i)}$, erhält $\vec{M}_O^{(e)} + \vec{M}_O^{(i)}$; durch das Theorem auf dem resultierenden Moment der inneren Kräfte haben wir $\vec{M}_O^{(i)} = \vec{0}$, also $\dot{\vec{K}}_O = \vec{M}_O^{(e)}$.
:::
::::

::::teorema{#polo-mobile titolo="Drehimpulssatz bei bewegtem Bezugspunkt"}
$O$ sei ein Punkt, der sich mit Geschwindigkeit $\vec{v}_O$ bewegt. Dann gilt
$$
\dot{\vec{K}}_O + \vec{v}_O \wedge M\,\vec{v}_G = \vec{M}_O^{(e)} .
$$
Die Form mit dem Term $\dot{\vec{K}}_O$ allein wird daher in drei Fällen wiedergefunden: $\vec{v}_O = \vec{0}$, das ist ein fester Pol; $O \equiv G$, weil $\vec{v}_G \wedge \vec{v}_G = \vec{0}$; $\vec{v}_O$ parallel zu $\vec{v}_G$. Der Fall $O \equiv G$ ist der Fall, der verwendet wird, wenn das System keine festen Punkte hat, zum Beispiel für einen Rollkörper.

:::dimostrazione
In der Ableitung von $\vec{K}_O$ erscheint nun auch die Geschwindigkeit des Pols, weil $\dfrac{d}{dt}(P_i - O) = \vec{v}_i - \vec{v}_O$:
$$
\dot{\vec{K}}_O = \sum_i (\vec{v}_i - \vec{v}_O) \wedge m_i\,\vec{v}_i + \sum_i (P_i - O) \wedge m_i\,\vec{a}_i .
$$
Die Terme $\vec{v}_i \wedge m_i \vec{v}_i$ verschwinden, daher ist die erste Summe gleich
$$
-\,\vec{v}_O \wedge \sum_i m_i\,\vec{v}_i = -\,\vec{v}_O \wedge \vec{Q} = -\,\vec{v}_O \wedge M\,\vec{v}_G .
$$
Die zweite Summe entspricht $\vec{M}_O^{(e)}$, wie im Beweis mit einem festen Pfosten. Der erste Summand auf die linke Seite zu verschieben, erhält den Anspruch.
:::
::::

:::teorema{#conservazione-del-momento-angolare titolo="Drehimpulserhaltung"}
$O$ sei ein fester Pol. Wenn $\vec{M}_O^{(e)} = \vec{0}$ während der Bewegung, dann $\vec{K}_O$ konstant ist. Wenn nur die Komponente $\vec{M}_O^{(e)}$ entlang einer festen Achse des Einheitsvektors $\vec{u}$ bis $O$ verschwindet, bleibt nur die Komponente $\vec{K}_O \cdot \vec{u}$ konstant, genannt axialer Drehimpuls. Das Ergebnis ergibt sich aus der zweiten Grundgleichung, die auf $\vec{u}$ projiziert wird, wenn die Achse fixiert ist. Auf einer Plattform, die sich um eine glatte vertikale Achse dreht, sind das Gewicht und die Reaktion der Achse verschwindendes axiales Moment, daher werden $K_z$ auch bei Bewegung der Massen auf der Plattform erhalten.
:::

:::attenzione
Die beiden Grundgleichungen sind *notwendige* Bedingungen für die Bewegung eines beliebigen Systems, und im Allgemeinen sind sie nicht ausreichend, um es zu bestimmen. Zwei Massenpunkte, die durch eine Feder verbunden sind, frei in der Ebene und ohne äußere Kräfte, haben vier unbekannte Koordinaten, während die Grundgleichungen drei skalare Gleichungen geben, in denen der Abstand zwischen den beiden Punkten nicht erscheint; die Schwingung entlang der Linie, die sie verbindet, bleibt daher unbestimmt, und um sie zu erhalten, braucht man Newtons Gleichungen der einzelnen Punkte oder Lagrange-Gleichungen. Die Grundgleichungen reichen aus, um die Bewegung zu bestimmen, wenn das System ein einziger starrer Körper ist, denn dann hängen die Konfigurationen von drei Parametern in der Ebene und von sechs im Raum ab, so viele wie die skalaren Gleichungen.
:::

## Der Satz von König

König's Theorem bezieht sich die Drehimpuls und die kinetische Energie auf die Bewegung des Mittelpunktes der Masse, Trennen der Beitrag der Verschiebung von der der Bewegung gesehen von $G$.

::::teorema{#koenig-momento-angolare titolo="Satz von König für den Drehimpuls"}
$O$ sei ein fester Pol und $G$ sei der Schwerpunkt. Dann gilt
$$
\vec{K}_O = \vec{K}_G + (G - O) \wedge M\,\vec{v}_G ,
$$
$\vec{K}_G$ ist der Drehimpuls um $G$. Der Drehimpuls um einen beliebigen Pol wird daher aus dem etwa $G$ erhalten, indem man den Moment des gesamten linearen Momentums addiert, an den man bei $G$ denkt. Für einen homogenen Stab der Masse $m$ und der Länge $\ell$ am Endpunkt $A$ haben wir $K_G = \dfrac{1}{12}\,m\,\ell^2\,\dot{\vartheta}$ und der zweite Term entspricht $m\,\dfrac{\ell}{2} \cdot \dfrac{\ell\,\dot{\vartheta}}{2}$, also $K_A = \dfrac{1}{3}\,m\,\ell^2\,\dot{\vartheta}$.

::struttura{punti="0,0,O,pieno;3,2,G,baricentro;4.3,3,P_i,pieno" frecce="3,2,5,2,ξ;3,2,3,3.8,η" tratteggi="0,0 3,2;3,2 4.3,3" etichette="1.75,0.8,G − O" titolo="Das Schwerpunktsystem bewegt sich translatorisch mit $G$. Der Satz von König trennt die Bewegung von $G$ von der Relativbewegung bezüglich $G$"}

:::dimostrazione
Man schreibt $P_i - O = (P_i - G) + (G - O)$ und zersetzt die Geschwindigkeit als $\vec{v}_i = \vec{v}_G + \vec{v}_i'$, wobei $\vec{v}_i'$ die Geschwindigkeit von $P_i$ im Rahmen ist, der mit $G$ verschoben wird. Als Ersatz für die Definition erhält man vier Beträge:
$$
\vec{K}_O = \sum_i (P_i - G) \wedge m_i \vec{v}_i' + \Big( \sum_i m_i (P_i - G) \Big) \wedge \vec{v}_G + (G - O) \wedge \sum_i m_i \vec{v}_i' + (G - O) \wedge M \vec{v}_G .
$$
Durch die Definition des Mittelpunktes der Masse haben wir $\sum_i m_i\,(P_i - G) = \vec{0}$, also verschwindet die zweite Summe; man unterscheidet diese gleiche Identität, erhält $\sum_i m_i \vec{v}_i' = \vec{0}$, also verschwindet die dritte Summe. Die erste Summe ist das Drehimpuls um $G$ berechnet mit den Relativgeschwindigkeiten, und es fällt mit $\vec{K}_G$ zusammen, weil
$$
\sum_i (P_i - G) \wedge m_i\,\vec{v}_i = \sum_i (P_i - G) \wedge m_i\,\vec{v}_i' + \Big( \sum_i m_i (P_i - G) \Big) \wedge \vec{v}_G = \sum_i (P_i - G) \wedge m_i\,\vec{v}_i' .
$$
Es bleibt $\vec{K}_O = \vec{K}_G + (G - O) \wedge M \vec{v}_G$.
:::
::::

::::teorema{#koenig-energia-cinetica titolo="Satz von König für die kinetische Energie"}
Die kinetische Energie des Systems, $T = \dfrac{1}{2}\displaystyle\sum_i m_i\,v_i^2$, erfüllt
$$
T = \frac{1}{2}\,M\,v_G^2 + T' ,
$$
wobei $T'$ die kinetische Energie ist, die im Rahmen mit $G$ verschoben wird. Der erste Summand ist die kinetische Energie der Verschiebung der ganzen Masse, die zweite die der Bewegung gesehen von $G$. Das Theorem wird in jeder Übung verwendet, in der man $T$ eines Systems schreibt: man berechnet separat $v_G$ und die Bewegung im Verhältnis zu $G$, die für einen starren Körper eine Rotation ist.

:::dimostrazione
Ein ersetzt $\vec{v}_i = \vec{v}_G + \vec{v}_i'$ in die Definition der kinetischen Energie und erweitert das Quadrat der Größenordnung:
$$
T = \frac{1}{2} \sum_i m_i \,\big( v_G^2 + 2\,\vec{v}_G \cdot \vec{v}_i' + v_i'^2 \big)
= \frac{1}{2}\,M\,v_G^2 + \vec{v}_G \cdot \sum_i m_i \vec{v}_i' + \frac{1}{2} \sum_i m_i\,v_i'^2 .
$$
Der Zwischenbegriff verschwindet, seit $\sum_i m_i \vec{v}_i' = \vec{0}$, und der letzte ist $T'$.
:::
::::

## Kinetische Energie eines starren Körpers

:::richiamo{titolo="Trägheitstensor"}
Der Trägheits-Tensor relativ zum Pol $G$ ist die symmetrische Matrix $\mathbb{I}_G$ mit diagonalen Einträgen $I_{xx} = \displaystyle\int (y^2 + z^2)\,dm$ und analogen, und mit $-I_{xy}$, $-I_{xz}$, $-I_{yz}$ von der Diagonale, wo $I_{xy} = \displaystyle\int xy\,dm$ die Deviationsmomente sind. Das Trägheitsmoment um die Achse durch $G$ des Einheitsvektors $\vec{u}$ entspricht $I_u = \vec{u} \cdot \mathbb{I}_G\,\vec{u}$. Siehe das Thema zur Geometrie der Massen.
:::

::::teorema{#energia-cinetica-del-rigido titolo="Kinetische Energie eines starren Körpers"}
$C$ sei ein starrer Körper der Masse $m$, mit Schwerpunkt $G$ und Winkelgeschwindigkeit $\vec{\omega}$. Dann gilt
$$
T = \frac{1}{2}\,m\,v_G^2 + \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_G\,\vec{\omega} .
$$
In der planaren starren Bewegung, mit $\vec{\omega} = \dot{\vartheta}\,\hat{k}$ und $I_G$ wird das Trägheitsmoment um die Achse durch $G$ orthogonal zur Ebene, die Formel
$$
T = \frac{1}{2}\,m\,v_G^2 + \frac{1}{2}\,I_G\,\dot{\vartheta}^2 .
$$
Dies ist die Formel, mit der die kinetische Energie aller Systeme von Stäben und Scheiben der Übungen geschrieben wird, indem der Beitrag jedes starren Körpers summiert wird.

:::dimostrazione
Durch König's Satz haben wir $T = \dfrac{1}{2} m v_G^2 + T'$, wo $T'$ die kinetische Energie im Rahmen ist, die mit $G$ verschoben wird. In diesem Rahmen ist die Bewegung des starren Körpers eine Rotation um $G$, also $\vec{v}_i' = \vec{\omega} \wedge (P_i - G)$. Einstellung $\vec{r}_i = P_i - G$, man verwendet die Identität $|\vec{\omega} \wedge \vec{r}_i|^2 = \omega^2 r_i^2 - (\vec{\omega} \cdot \vec{r}_i)^2$ und erhält
$$
T' = \frac{1}{2} \sum_i m_i \big( \omega^2 r_i^2 - (\vec{\omega} \cdot \vec{r}_i)^2 \big) = \frac{1}{2}\,\vec{\omega} \cdot \mathbb{I}_G\,\vec{\omega} ,
$$
da der letzte Ausdruck die quadratische Form ist, die mit dem Trägheits-Tensor, schriftlich komponenteweise, verbunden ist. Im planaren Fall $\vec{\omega} = \dot{\vartheta} \hat{k}$ ist orthogonal zu allen Vektoren $\vec{r}_i$, also $\vec{\omega} \cdot \mathbb{I}_G \vec{\omega} = I_G\,\dot{\vartheta}^2$.
:::
::::

:::teorema{#energia-cinetica-atto-rotatorio titolo="Kinetische Energie bei momentaner Drehung"}
Wenn der starre Körper einen Punkt $A$ der Nullgeschwindigkeit hat, dann
$$
T = \frac{1}{2}\,I_a\,\dot{\vartheta}^2 ,
$$
wobei $I_a$ das Trägheitsmoment um die momentane Drehachse durch $A$ ist. Das Ergebnis ergibt sich aus dem vorhergehenden Satz und aus dem Huygens-Steiner Satz, da $v_G = \dot{\vartheta}\,|G - A|$ $T = \dfrac{1}{2}\big(I_G + m\,|G - A|^2\big)\dot{\vartheta}^2$ ergibt. Die Formel verkürzt die Berechnungen für einen an einem Endpunkt klappbaren Stab und für ein Scheibenrollen ohne Abrutschen, in dem der Kontaktpunkt Nullgeschwindigkeit hat.
:::

:::esempio{titolo="Ohne Gleiten rollende Scheibe"}
Eine homogene Platte mit einer Masse von $m$ und Radius $R$ rollt ohne zu kriechen auf einer horizontalen Führung. Der reine Rollbedingung gibt $v_G = R\,|\dot{\vartheta}|$, und das Trägheitsmoment der Scheibe um die Achse durch $G$ orthogonal zur Ebene entspricht $I_G = \dfrac{1}{2}\,m\,R^2$. Aus der Formel für die kinetische Energie eines starren Körpers ergibt sich, dass
$$
T = \frac{1}{2}\,m\,R^2\,\dot{\vartheta}^2 + \frac{1}{2} \cdot \frac{1}{2}\,m\,R^2\,\dot{\vartheta}^2 = \frac{3}{4}\,m\,R^2\,\dot{\vartheta}^2 .
$$
Der gleiche Wert ergibt sich aus dem rotatorischen Bewegungszustand um den Kontaktpunkt $C$, weil $I_C = \dfrac{1}{2}mR^2 + mR^2 = \dfrac{3}{2}mR^2$.

::struttura{cerchi="3,1.5,1.5" linee="0,0 7,0" punti="3,1.5,G,baricentro;3,0,C,centro" frecce="3,1.5,5.1,1.5,v_G" coppie="3 2.45,-1,ω" titolo="Beim Rollen ohne Gleiten ruht der Berührungspunkt $C$ der Scheibe momentan. Daher gilt $T = \dfrac{1}{2}\,I_C\,\dot{\vartheta}^2$"}
:::

## Arbeit, Leistung und Arbeitssatz

:::definizione{#lavoro-e-potenza titolo="Arbeit und Leistung eines Kräftesystems"}
Die **Leistung** des Systems der Kräfte, die an den Punkten $S$ angewendet werden, ist
$$
\Pi = \sum_{i=1}^{N} \vec{F}_i \cdot \vec{v}_i ,
$$
und das **work** zwischen den Momenten $t_1$ und $t_2$ ist $L = \displaystyle\int_{t_1}^{t_2} \Pi\,dt$. Die Leistung teilt sich in den Beitrag der äußeren Kräfte und der inneren Kräfte, $\Pi = \Pi^{(e)} + \Pi^{(i)}$. Die Arbeit wird in $\mathrm{J}$ und die Leistung in $\mathrm{W}$ gemessen.
:::

::::teorema{#teorema-dell-energia-cinetica titolo="Arbeitssatz"}
Für jedes System von Massenpunkten haben wir
$$
\dot{T} = \Pi^{(e)} + \Pi^{(i)} ,
$$
und in integrierter Form $T(t_2) - T(t_1) = L^{(e)} + L^{(i)}$: Die Veränderung der kinetischen Energie entspricht der Arbeit aller Kräfte, der äußeren und inneren. Das Theorem liefert eine skalare Gleichung, die nicht die Reaktionen der idealen Bindungen enthält, die Null-Leistung haben, und es wird verwendet, um die Geschwindigkeit eines Systems mit einem Grad Freiheit als Funktion der Konfiguration zu erhalten.

:::dimostrazione
Eine multipliziert Newtons Gleichung von jedem Punkt skalarly durch $\vec{v}_i$ und Summen:
$$
\sum_i m_i\,\vec{a}_i \cdot \vec{v}_i = \sum_i \vec{F}_i \cdot \vec{v}_i = \Pi^{(e)} + \Pi^{(i)} .
$$
Die linke Seite ist die Ableitung von $T$, seit $\dfrac{d}{dt}\Big( \dfrac{1}{2} m_i\,\vec{v}_i \cdot \vec{v}_i \Big) = m_i\,\vec{a}_i \cdot \vec{v}_i$. Die Integration zwischen $t_1$ und $t_2$ erhält man in der integrierten Form.
:::
::::

::::teorema{#lavoro-delle-forze-interne-di-un-rigido titolo="Arbeit der inneren Kräfte eines starren Körpers"}
Die inneren Kräfte eines starren Körpers haben in jedem Bewegungszustand Nullkraft, daher $\Pi^{(i)} = 0$ und der kinetische Energiesatz reduziert sich auf $\dot{T} = \Pi^{(e)}$. Das gleiche gilt für ein System von starren Körpern, die durch ideale Bindungen verbunden sind, weil die internen Reaktionen der idealen Bindungen auch Nullkraft haben. Aus diesem Grund enthält der kinetische Energiesatz in den Übungen über die Dynamik starrer Systeme nur die Arbeit der äußeren aktiven Kräfte, d.h. des Gewichts und der Federn.

:::dimostrazione
Die Beiträge werden paarweise zusammengefasst. Für das Paar $\{i, j\}$, mit $\vec{F}_{ji} = -\vec{F}_{ij}$,
$$
\vec{F}_{ij} \cdot \vec{v}_i + \vec{F}_{ji} \cdot \vec{v}_j = \vec{F}_{ij} \cdot (\vec{v}_i - \vec{v}_j) .
$$
Mit der Grundformel der starren Kinematik haben wir $\vec{v}_i - \vec{v}_j = \vec{\omega} \wedge (P_i - P_j)$, einen Vektor orthogonal bis $P_i - P_j$. Der Vektor $\vec{F}_{ij}$ ist parallel zu $P_i - P_j$, daher verschwindet das skalare Produkt. Jedes Paar gibt einen verschwindenden Beitrag, daher $\Pi^{(i)} = 0$.
:::
::::

:::osservazione{#rotolamento-senza-lavoro titolo="Beim reinen Rollen leisten die Zwangskräfte keine Arbeit"}
Beim Walzen ohne Abrutschen wird die Reaktionskraft der Ebene, einschließlich des normalen Bauteils und des Reibungsteils, am Kontaktpunkt $C$, der Nullgeschwindigkeit hat, aufgebracht. Die Leistung dieser Reaktion ist daher $\vec{\Phi} \cdot \vec{v}_C = 0$. Das Ergebnis rechtfertigt die Verwendung der Energieerhaltung für eine Scheibe oder eine Kugel, die auf einer geneigten Ebene rollt, wo Reibung vorhanden ist und keine Energie ableitet.
:::

## Erhaltung der mechanischen Energie

:::richiamo{titolo="Potenzial und potenzielle Energie"}
Ein Kräftesystem ist vorbeugend, wenn eine Funktion $U$ der Sonne koordiniert ist, das **Potential**, das $\vec{F} = \operatorname{grad} U$ für jede Kraft, die potenzielle Energie $V = -U$ und die Arbeit $L = U(2) - U(1) = V(1) - V(2)$ beträgt. Für das Gewicht eines Massekörpers $m$ haben wir $U = -m\,g\,y_G$ und für eine Feder von konstant $k$, Länge $\ell$ und Ruhelänge $\ell_0$ haben wir $U = -\dfrac{1}{2}\,k\,(\ell - \ell_0)^2$. Siehe das Thema virtuelle Arbeit, Potential und Gleichgewicht.
:::

::::teorema{#conservazione-dell-energia-meccanica titolo="Erhaltung der mechanischen Energie"}
Betrachten Sie ein System mit festen und idealen Bindungen, in dem alle Kräfte, die arbeiten, konservativ sind mit Potential $U$. Dann die **mechanische Energie**
$$
E = T + V = T - U
$$
ist während der Bewegung konstant. Die Gleichheit $T + V = E$ ist ein erstes Integral, das für ein System mit einem Freiheitsgrad die Geschwindigkeit als Funktion der Konfiguration ohne Integration der Bewegungsgleichung liefert und zusammen mit dem Anfangsdatum die zu erreichenden Positionen bestimmt.

:::dimostrazione
Durch das kinetische Energietheorem und durch die Voraussetzung auf die Bindungen haben wir $\dot{T} = \Pi$, wo $\Pi$ die Leistung der konservativen Kräfte allein ist. Das Potential hängt allein von den Koordinaten ab, daher ist seine Zeitableitung entlang der Bewegung
$$
\dot{U} = \sum_i \operatorname{grad}_i U \cdot \vec{v}_i = \sum_i \vec{F}_i \cdot \vec{v}_i = \Pi .
$$
$\dot{T} = \dot{U}$, das heißt $\dfrac{d}{dt}(T - U) = 0$, und $T - U$ ist also konstant.
:::
::::

:::esempio{titolo="Aus der Horizontalen fallender gelenkig gelagerter Stab"}
Eine homogene Stange $AB$ Masse $m$ und Länge $\ell$ wird in der äußersten $A$ in einer vertikalen Ebene mit glattem Gelenk geflochten und in der horizontalen Position still gelassen. Das Gelenk ist eine feste und ideale Bindung, daher wirkt seine Reaktion nicht und die einzige Kraft, die arbeitet, ist das Gewicht. Mit $\vartheta$ den Winkel, mit dem die Stange unter die Horizontale herabgestiegen ist, senkt sich der Schwerpunkt um $\dfrac{\ell}{2}\sin\vartheta$ und der Bewegungszustand ist rotatorisch um $A$, daher
$$
\frac{1}{2} \cdot \frac{1}{3}\,m\,\ell^2\,\dot{\vartheta}^2 = m\,g\,\frac{\ell}{2}\,\sin\vartheta ,
\qquad
\dot{\vartheta}^2 = \frac{3\,g\,\sin\vartheta}{\ell} .
$$
In der vertikalen Position, $\vartheta = \dfrac{\pi}{2}$, bekommen wir $\dot{\vartheta} = \sqrt{\dfrac{3g}{\ell}}$ und der Endpunkt $B$ hat Geschwindigkeit $\sqrt{3g\ell}$.

::struttura{nodi="A,0,0;B,2.6,-1.5" aste="A-B" vincoli="A,cerniera,90" tratteggi="0,0 3,0" punti="1.3,-0.75,G,baricentro" forze="1.3 -0.75,0,-0.9,mg" etichette="0.85,-0.22,ϑ" titolo="Der Stab schwenkt aus der gestrichelten waagerechten Lage nach unten. Die Gewichtskraft verrichtet Arbeit, die Gelenkkraft nicht"}
:::

## Stöße

Bei einem Aufprall haben die beteiligten Kräfte eine sehr große Intensität für ein sehr kurzes Zeitintervall, und es ist bequem, die Grundgleichungen in integrierter Form zu schreiben.

:::definizione{#impulso titolo="Kraftstoß und Stoßkräfte"}
Der **Impuls** einer Kraft $\vec{F}$ im Intervall $[t_1, t_2]$ ist
$$
\vec{J} = \int_{t_1}^{t_2} \vec{F}\,dt .
$$
Eine Kraft wird **impulsiv** genannt, wenn sie für eine sehr kurze Zeit $\tau$ mit einer Intensität wirkt, die den Impuls bei einer Neigung von $\tau$ bis Null beendet. Im Modell des momentanen Aufpralls ändern sich die Positionen der Punkte während des Aufpralls nicht, und die gewöhnlichen Kräfte, wie das Gewicht, geben einen vernachlässigbaren Impuls; die Geschwindigkeiten im Gegenteil, ändern sich um einen endlichen Betrag.
:::

:::teorema{#conservazione-negli-urti titolo="Impuls und Drehimpuls beim Stoß"}
Die Werte vor dem Aufprall werden mit $\vec{Q}^-$, $\vec{K}_O^-$ und die Werte danach mit $\vec{Q}^+$, $\vec{K}_O^+$ bezeichnet. Integration der beiden Grundgleichungen über die Dauer der Wirkung erhält man
$$
\begin{cases}
\vec{Q}^+ - \vec{Q}^- = \vec{J}^{(e)} \\[4pt]
\vec{K}_O^+ - \vec{K}_O^- = \vec{N}_O^{(e)}
\end{cases}
$$
wobei $\vec{J}^{(e)}$ der Impuls der impulsiven äußeren Kräfte und $\vec{N}_O^{(e)}$ sein Moment um den festen Pol $O$ ist. Wenn keine impulsiven äußeren Kräfte wirken, wird der lineare Impuls im Aufprall erhalten; wenn die einzige impulsive äußere Kraft die Reaktion eines festen Gelenks bei $A$ ist, wird der Drehimpuls bei $A$ erhalten, weil der Moment dieser Reaktion etwa $A$ verschwindet.
:::

:::teorema{#urti-elastici-e-anelastici titolo="Elastische und unelastische Stöße"}
Ein Aufprall soll **elastisch** sein, wenn die kinetischen Energien unmittelbar vor und unmittelbar nach dem Aufprall gleich sind, und **perfekt inelastisch**, wenn die beiden Körper nach dem Aufprall die gleiche Geschwindigkeit am Kontaktpunkt haben. Für zwei massengleiche, sich aneinander reihende Massenpunkte $m_1$ und $m_2$, wobei der zweite zunächst in Ruhe, die Erhaltung des linearen Impulses und der kinetischen Energie, die
$$
v_1^+ = \frac{m_1 - m_2}{m_1 + m_2}\,v_1^- ,
\qquad
v_2^+ = \frac{2\,m_1}{m_1 + m_2}\,v_1^- ,
$$
Während bei der vollkommen unelastischen Wirkung die gemeinsame Geschwindigkeit $\dfrac{m_1\,v_1^-}{m_1 + m_2}$ ist und die verlorene kinetische Energie $\dfrac{m_1\,m_2}{2\,(m_1 + m_2)}\,(v_1^-)^2$ beträgt.
:::

:::esempio{titolo="An einem gelenkig gelagerten Stab haften bleibender Massenpunkt"}
Ein Massenpunkt von $m$, der sich horizontal mit Geschwindigkeit $v_0$ bewegt, stoßt den äußersten $B$ einer homogenen $AB$ Masse $3m$ und Länge $\ell$, in $A$ gekreist und aufrecht gedrückt und bleibt dort befestigt. Die einzige impulsive äußere Kraft ist die Gelenkkraft, dessen Moment um $A$ verschwindet, daher wird $K_A$ konserviert. Vor dem Aufprall $K_A^- = m\,v_0\,\ell$; nach dem Aufprall dreht sich das System um $A$ mit Winkelgeschwindigkeit $\omega$ und Trägheitsmoment $I_A = \dfrac{1}{3}\,(3m)\,\ell^2 + m\,\ell^2 = 2\,m\,\ell^2$, also $K_A^+ = 2\,m\,\ell^2\,\omega$. Aus der Gleichheit folgt, dass $\omega = \dfrac{v_0}{2\,\ell}$.

::struttura{nodi="A,0,3;B,0,0" aste="A-B" vincoli="A,cerniera,90" punti="-1.8,0,P,pieno;0,1.5,G,baricentro" frecce="-1.8,0,-0.35,0" etichette="-1.05,0.3,v_0" titolo="Der Punkt $P$ bleibt am Ende $B$ haften. Beim Stoß bleibt der Drehimpuls bezüglich des Gelenks $A$ erhalten"}
:::
