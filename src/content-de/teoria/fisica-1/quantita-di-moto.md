---
titolo: "Systeme von Massenpunkten, Impuls und Stöße"
sommario: "Impuls, Kraftstoß und Schwerpunkt beschreiben Mehrkörpersysteme. Wir erklären, warum ohne äußere Kräfte der Gesamtimpuls erhalten bleibt, und untersuchen mit Impuls- und Energiesätzen Stöße, Explosionen und Raketenbewegungen."
---

## Impuls eines Massenpunkts

:::definizione{#quantita-di-moto titolo="Impuls"}
Ein Massenpunkt $P$ mit der Masse $m$ bewegt sich mit der Geschwindigkeit $\vec{v}$. Der **Impuls** von $P$ ist der Vektor
$$
\vec{p} = m\,\vec{v} .
$$
Es zeigt in dieselbe Richtung wie die Geschwindigkeit und wird in $\mathrm{kg\cdot m/s}$ gemessen, einer Einheit, die mit $\mathrm{N\cdot s}$ zusammenfällt. Zwei Körper mit der gleichen Geschwindigkeit haben einen Momenta proportional zu ihren Massen; zum Beispiel hat ein Auto von $1200\,\mathrm{kg}$ bei $15\,\mathrm{m/s}$ $p = 1{,}8 \cdot 10^4\,\mathrm{kg\cdot m/s}$, ein Tennisball von $0{,}058\,\mathrm{kg}$ bei $30\,\mathrm{m/s}$ $p \approx 1{,}7\,\mathrm{kg\cdot m/s}$. Momentum ist die Menge, die Körper austauschen, wenn sie interagieren, und in Kollisionsproblemen ist es die erste Menge, die aufschreibt.
:::

:::teorema{#secondo-principio-quantita-di-moto titolo="Zweites Prinzip der Dynamik in Bezug auf der Impuls"}
Newtons zweites Gesetz, das ein experimentelles Gesetz ist und für das wir uns auf das Thema Newtons Gesetze beziehen, kann in der Form geschrieben werden
$$
\vec{F} = \frac{d\vec{p}}{dt} ,
$$
wobei $\vec{F}$ das Ergebnis der Kräfte ist, die auf das Teilchen wirken. Wenn die Masse konstant ist, dann $\dfrac{d\vec{p}}{dt} = m\,\dfrac{d\vec{v}}{dt} = m\,\vec{a}$, so dass diese Form mit $\vec{F} = m\vec{a}$ zusammenfällt. Die Form mit $\vec{p}$ besagt, dass die Kraft die Geschwindigkeit misst, mit der sich der Impuls ändert, und von dieser Form folgt das Impuls-Momentum-Theorem und die Gleichung von variablen Massensystemen. Wenn zum Beispiel der Impuls eines Körpers um $6{,}0\,\mathrm{kg\cdot m/s}$ alle $2{,}0\,\mathrm{s}$ gleichmäßig ansteigt, hat die resultierende Kraft den Betrag $3{,}0\,\mathrm{N}$.
:::

## Kraftstoß und Impulssatz

:::definizione{#impulso titolo="Kraftimpuls"}
$\vec{F}(t)$ sei eine Kraft, die im Zeitintervall $[t_1, t_2]$ auf ein Teilchen einwirkt. Der **Impuls** der Kraft über das Intervall ist der Vektor
$$
\vec{J} = \int_{t_1}^{t_2} \vec{F}(t)\,dt ,
$$
Berechnung der Komponente nach Komponenten. Bei konstanter Kraft beträgt der Impuls $\vec{J} = \vec{F}\,\Delta t$, bei $\Delta t = t_2 - t_1$. Wenn die Kraft eine feste Richtung hat, ist die Größe des Impulses der Bereich unter dem Graphen von $F(t)$, und dies ermöglicht es, sie auch zu berechnen, wenn die Kraft nur an bestimmten Punkten oder aus einem Graphen bekannt ist.

::grafico{f="3*sin(pi*min(max(x,0),4)/4)" area="3*sin(pi*x/4);0;0;4" segmenti="0,1.91,4,1.91;4,0,4,1.91" etichette="4.15,1.85,Fₘ" xmin=-0.3 xmax=5.2 ymin=-0.4 ymax=3.6 nomi="t,F" titolo="Der Impuls der Kraft $F(t) = F_{\max} \sin \dfrac{\pi t}{\tau}$ mit $F_{\max} = 3\,\mathrm{kN}$ und $\tau = 4\,\mathrm{ms}$ ist die farbige Fläche $J = \dfrac{2 F_{\max} \tau}{\pi} \approx 7{,}6\,\mathrm{N\cdot s}$; das gestrichelte Rechteck der Basis $\tau$ und die Höhe $F_m \approx 1{,}9\,\mathrm{kN}$ hat die gleiche Fläche"}

:::

::::teorema{#teorema-dell-impulso titolo="Impulssatz"}
$\vec{F}(t)$ sei das Ergebnis der Kräfte, die im Intervall $[t_1, t_2]$ auf ein Teilchen wirken. Dann ist der Impuls des resultierenden gleich der Änderung des Impulses:
$$
\vec{J} = \vec{p}(t_2) - \vec{p}(t_1) = \Delta \vec{p} .
$$
Das Theorem bezieht sich auf eine Menge, die von der gesamten Geschichte der Kraft, dem Impuls, auf einen Unterschied zwischen zwei Augenblicken abhängt. Es wird verwendet, wenn die Kraft intensiv, kurz ist und nicht sofort gemessen werden kann, wie im Schlag eines Schlägers oder in einem Zusammenstoß mit einer Wand; in diesen Fällen wird der Impuls aus der Änderung der Geschwindigkeit, und aus dem Impuls die durchschnittliche Kraft.

:::dimostrazione
Durch Newtons zweites Gesetz in Bezug auf den Momentum, in jedem Augenblick $\vec{F}(t) = \dfrac{d\vec{p}}{dt}$. Die Integration beider Seiten zwischen $t_1$ und $t_2$, Komponente nach Komponenten, und Anwendung der **fundamentalen Satz der Kalkül** auf der rechten Seite, erhalten wir
$$
\int_{t_1}^{t_2} \vec{F}(t)\,dt = \int_{t_1}^{t_2} \frac{d\vec{p}}{dt}\,dt = \vec{p}(t_2) - \vec{p}(t_1) ,
$$
die Forderung.
:::
::::

:::richiamo{titolo="Grundkonzept der vollständigen Berechnung"}
Wenn $g$ ein kontinuierliches Ableitung auf $[a, b]$ hat, dann $\displaystyle\int_a^b g'(t)\,dt = g(b) - g(a)$. Wir beziehen uns auf das Thema Integrale in Mathematische Analyse 1.
:::

:::definizione{#forza-media titolo="Mittlere Kraft"}
Die **durchschnittliche Kraft** über das Intervall $[t_1, t_2]$ ist die konstante Kraft, die über das gleiche Intervall denselben Impuls erzeugt:
$$
\vec{F}_{m} = \frac{\vec{J}}{\Delta t} = \frac{\Delta \vec{p}}{\Delta t} .
$$
Im Graphen von $F(t)$ ist es die Höhe des Rechtecks mit Basis $\Delta t$ und dem gleichen Bereich. Bei der Änderung des Impulses, die durchschnittliche Kraft ist um so kleiner, je länger die Kontaktzeit ist; deshalb reduzieren ein Airbag oder ein Schaumstoff Teppich die Kraft auf dem Körper, die stoppt.
:::

:::esempio{titolo="Tennisball gegen eine Wand"}
Ein $m = 0{,}058\,\mathrm{kg}$-Massen-Tennisball kommt senkrecht zu einer Wand mit Betrag $30\,\mathrm{m/s}$-Geschwindigkeit und prallen rückwärts bei $25\,\mathrm{m/s}$; der Kontakt dauert $\Delta t = 4{,}0\,\mathrm{ms}$. Mit der $x$ Achse von der Wand nach außen, $v_1 = -30\,\mathrm{m/s}$ und $v_2 = 25\,\mathrm{m/s}$, daher
$$
J_x = m\,(v_2 - v_1) = 0{,}058 \cdot 55\,\mathrm{kg\cdot m/s} \approx 3{,}2\,\mathrm{N\cdot s},
\qquad
F_m = \frac{J_x}{\Delta t} \approx 8{,}0 \cdot 10^{2}\,\mathrm{N} .
$$
Die Geschwindigkeitsänderung ist die Summe der beiden Größen, da die Geschwindigkeit die Richtung umkehrt. Die durchschnittliche Kraft der Wand ist etwa $1400$ mal das Gewicht der Kugel, die $0{,}57\,\mathrm{N}$ ist.
:::

:::osservazione{#forze-impulsive titolo="Impulskräfte"}
Kräfte, die sehr intensiv sind und sehr kurze Zeit wirken, wie die Kontaktkräfte bei einer Kollision, werden **impulsiv** genannt. Während eines kleinen Intervalls von $\Delta t$ erzeugt eine Kraft von begrenzter Größe, wie Gewicht oder Reibung, einen Impuls von maximal $F_{\max}\,\Delta t$, der mit $\Delta t$ auf Null neigt; Impulskräfte erzeugen stattdessen einen endlichen Impuls. Daher können über das Intervall der Kollision alle nicht-impulsiven Kräfte vernachlässigt werden. Am Beispiel der Tenniskugel beträgt der Impuls des Gewichts während des Kontakts $0{,}57 \cdot 0{,}004\,\mathrm{N\cdot s} \approx 2 \cdot 10^{-3}\,\mathrm{N\cdot s}$, verglichen mit $3{,}2\,\mathrm{N\cdot s}$ für den Impuls der Wand.
:::

## Systeme von Massenpunkten und Schwerpunkt

:::definizione{#sistema-di-punti titolo="System der materiellen Punkte"}
Ein **Material-Punktsystem**ist ein Satz von $N$ Punkten $P_1, \dots, P_N$ mit Massen $m_1, \dots, m_N$, Positionen $\vec{r}_i$ und Geschwindigkeit $\vec{v}_i$; die**Gesamtmasse** ist $M = m_1 + \dots + m_N$. Die Kräfte, die auf das Teilchen $P_i$ wirken, werden in **innere Kräfte**, die von den anderen Teilchen des Systems ausgeübt werden, und **äußere Kräfte**, die von Körpern ausgeübt werden, die nicht Teil des Systems sind. Die **Menge der Gesamtbewegung** des Systems ist
$$
\vec{P} = \sum_{i=1}^{N} m_i\,\vec{v}_i .
$$
Die Aufteilung in interne und externe hängt von der Wahl des Systems ab; zum Beispiel ist bei zwei aufeinanderprallenden Wagen die Kraft eines auf dem anderen intern, wenn das System aus beiden besteht, extern, wenn das System ein einziger Wagen ist.
:::

:::definizione{#centro-di-massa titolo="Schwerpunkt"}
Das **Zentrum der Masse** eines Teilchensystems ist der Punkt mit der Position
$$
\vec{r}_{cm} = \frac{1}{M} \sum_{i=1}^{N} m_i\,\vec{r}_i ,
$$
das heißt, in Komponenten,
$$
x_{cm} = \frac{\sum_i m_i x_i}{M},
\qquad
y_{cm} = \frac{\sum_i m_i y_i}{M},
\qquad
z_{cm} = \frac{\sum_i m_i z_i}{M} .
$$
Jede Koordinateneinheit des Massenschwerpunkts ist der Mittelwert der Koordinaten der Teilchen, gewichtet durch die Massen; deshalb ist das Zentrum der Masse näher an den Teilchen größerer Masse. Für zwei Teilchen auf der $x$ Achse liegt das Massenschwerpunkt auf dem Segment, das sie verbindet und teilt das Segment in Teile, die umgekehrt proportional zu den Massen sind.

::grafico{punti="1,1,pieno,m₁ = 2 kg;5,1,pieno,m₂ = 1 kg;3,5,pieno,m₃ = 1 kg;2.5,2,vuoto,CM" segmenti="1,1,5,1;5,1,3,5;3,5,1,1" xmin=-0.6 xmax=6.4 ymin=-0.6 ymax=5.8 uguale=1 titolo="Die Schwerpunkt der Massen $m_1 = 2\,\mathrm{kg}$ in $(1, 1)$, $m_2 = 1\,\mathrm{kg}$ in $(5, 1)$, $m_3 = 1\,\mathrm{kg}$ in $(3, 5)$ hat $x_{cm} = \dfrac{2 + 5 + 3}{4} = 2{,}5\,\mathrm{m}$ und $y_{cm} = \dfrac{2 + 1 + 5}{4} = 2\,\mathrm{m}$ und ist der Masse am nächsten"}

:::

:::definizione{#centro-di-massa-corpi-continui titolo="Kernmasse eines kontinuierlichen Körpers"}
Für einen erweiterten Körper wird die Summe zu einem Integral. Der Körper ist in Massenelemente $dm$ unterteilt und wir setzen
$$
\vec{r}_{cm} = \frac{1}{M} \int \vec{r}\,dm .
$$
Für einen Stab, der auf der $x$ Achse zwischen $0$ und $L$ liegt, mit linearer Dichte $\lambda(x)$, haben wir $dm = \lambda(x)\,dx$, daher
$$
x_{cm} = \frac{\displaystyle\int_0^L x\,\lambda(x)\,dx}{\displaystyle\int_0^L \lambda(x)\,dx} .
$$
Für eine einheitliche Stange, mit konstantem $\lambda$, erhalten wir $x_{cm} = \dfrac{L}{2}$; für $\lambda(x) = kx$, mit $k > 0$, ist der Zähler $\dfrac{kL^3}{3}$ und der Nenner $\dfrac{kL^2}{2}$, also $x_{cm} = \dfrac{2L}{3}$, verschoben in Richtung des dichteren Endes. Wenn ein einheitlicher Körper ein Zentrum oder eine Symmetrieachse hat, liegt der Mittelpunkt der Masse darauf, da symmetrische Elemente gegenüberliegende Beiträge zu den Koordinaten geben, die vom Zentrum oder von der Achse gemessen werden; das Zentrum der Masse einer einheitlichen Kugel, Scheibe oder Rechteck ist daher das geometrische Zentrum.
:::

::::teorema{#centro-di-massa-corpi-composti titolo="Massenschwerpunkt eines zusammengesetzten Körpers"}
Lassen Sie ein System in zwei Teile der Massen $M_1$ und $M_2$ mit Zentren der Masse $\vec{r}_1$ und $\vec{r}_2$ unterteilt werden. Dann ist das Zentrum der Masse des Systems
$$
\vec{r}_{cm} = \frac{M_1\,\vec{r}_1 + M_2\,\vec{r}_2}{M_1 + M_2} ,
$$
Das heißt, es wird durch die Behandlung jedes Teils als Teilchen in seinem Zentrum der Masse. Die Regel gilt für beliebig viele Teile und ermöglicht die Berechnung des Massenschwerpunkts von L-förmigen Platten, von Körpern mit Löchern (das Fehlen des Teils als negative Masse abziehend) und von Systemen aus Stäben und Kugeln.

::grafico{area="1;0;0;4|4;1;0;1" punti="2,0.5,pieno,C₁;0.5,2.5,pieno,C₂;1.357,1.357,vuoto,CM" segmenti="2,0.5,0.5,2.5" xmin=-0.6 xmax=4.6 ymin=-0.6 ymax=4.6 uguale=1 titolo="Die homogene L-L-Platte besteht aus einem Rechteck $4 \times 1$ (Zentrum $C_1$) und einem Rechteck $1 \times 3$ (Zentrum $C_2$): Die Masse liegt auf dem Segment $C_1C_2$ und hat $x_{cm} = y_{cm} = \dfrac{4 \cdot 2 + 3 \cdot 0{,}5}{7} = \dfrac{19}{14}$ koordiniert"}

:::dimostrazione
$I_1$ und $I_2$ seien die Indizes der Teilchen der beiden Teile. Durch die Definition des Mittelpunktes der Masse jedes Teils, $\sum_{i \in I_1} m_i\,\vec{r}_i = M_1\,\vec{r}_1$ und $\sum_{i \in I_2} m_i\,\vec{r}_i = M_2\,\vec{r}_2$. Die Summe, die $\vec{r}_{cm}$ definiert, in die beiden Teile teilen, die wir erhalten
$$
\vec{r}_{cm} = \frac{1}{M_1 + M_2}\left( \sum_{i \in I_1} m_i\,\vec{r}_i + \sum_{i \in I_2} m_i\,\vec{r}_i \right) = \frac{M_1\,\vec{r}_1 + M_2\,\vec{r}_2}{M_1 + M_2} .
$$
Für einen kontinuierlichen Körper ist der Beweis derselbe, mit den Integralen über die beiden Teile anstelle der Summen.
:::
::::

## Schwerpunktbewegung

::::teorema{#quantita-di-moto-del-sistema titolo="Menge der Gesamtbewegung und Geschwindigkeit der Massemitte"}
Für ein System von Partikeln mit konstanter Gesamtmasse $M$, die Geschwindigkeit des Massenschwerpunkts ist $\vec{v}_{cm} = \dfrac{d\vec{r}_{cm}}{dt}$ und wir haben
$$
\vec{P} = M\,\vec{v}_{cm} .
$$
Der Gesamtimpuls des Systems ist daher der eines einzelnen Teilchens der Masse $M$, das sich mit dem Zentrum der Masse bewegt. Für zwei Wagen von $2{,}0\,\mathrm{kg}$ und $1{,}0\,\mathrm{kg}$ mit Geschwindigkeiten $3{,}0\,\mathrm{m/s}$ und $0$ haben wir $P = 6{,}0\,\mathrm{kg\cdot m/s}$, also $v_{cm} = 2{,}0\,\mathrm{m/s}$.

:::dimostrazione
Die Massen sind konstant, so unterscheidend in Bezug auf die Zeit die Definition $M\,\vec{r}_{cm} = \sum_i m_i\,\vec{r}_i$ erhalten wir $M\,\vec{v}_{cm} = \sum_i m_i\,\vec{v}_i = \vec{P}$.
:::
::::

::::teorema{#moto-del-centro-di-massa titolo="Schwerpunktsatz"}
Ein System von Partikeln soll konstante Gesamtmasse $M$ haben und $\vec{F}_{\mathrm{est}}$ nur die Folge der äußeren Kräfte sein lassen. Dann gilt
$$
\frac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}},
\qquad\text{also}\qquad
M\,\vec{a}_{cm} = \vec{F}_{\mathrm{est}} .
$$
Diese Gleichung ist die **lineare Impulsbilanz** für Partikelsysteme. Das Zentrum der Masse bewegt sich wie ein Teilchen der Masse $M$, das von den resultierenden äußeren Kräften, egal welche inneren Kräfte sind, auf wirkte. So folgt beispielsweise das Massenschwerpunkt eines im Flug explodierenden Geschosses dem Parabel, dem es ohne die Explosion gefolgt wäre, bis ein Fragment den Boden berührt, weil die Kräfte der Explosion innerlich sind und das Ergebnis der äußeren Kräfte das Gesamtgewicht $M\vec{g}$ bleibt.

:::dimostrazione
$\vec{F}_i$ sei das Resultat der äußeren Kräfte auf $P_i$ und $\vec{F}_{ij}$ sei die Kraft, die das Teilchen $P_j$ auf $P_i$ ausübt, mit $j \neq i$. Newtons zweites Gesetz, das auf Teilchen $P_i$ angewendet wird, gibt
$$
m_i\,\vec{a}_i = \vec{F}_i + \sum_{j \neq i} \vec{F}_{ij} .
$$
Summe über alle Indizes $i$ erhalten wir
$$
\sum_i m_i\,\vec{a}_i = \sum_i \vec{F}_i + \sum_i \sum_{j \neq i} \vec{F}_{ij} .
$$
In der Doppelsumme erscheinen die inneren Kräfte in Paaren $\vec{F}_{ij} + \vec{F}_{ji}$, und durch **Newtons drittes Gesetz** $\vec{F}_{ji} = -\vec{F}_{ij}$ hat jedes Paar Nullsumme und die doppelte Summe entspricht $\vec{0}$. Die linke Seite ist die Ableitung von $\sum_i m_i\,\vec{v}_i = \vec{P}$, und der erste Begriff auf der rechten Seite ist $\vec{F}_{\mathrm{est}}$. Deshalb $\dfrac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}}$, und seit $\vec{P} = M\,\vec{v}_{cm}$ mit $M$ Konstante, $M\,\vec{a}_{cm} = \vec{F}_{\mathrm{est}}$.
:::
::::

:::richiamo{titolo="Drittes Prinzip der Dynamik"}
Wenn Körper $A$ auf Körper $B$ ausübt, übt die Kraft $\vec{F}_{BA}$, dann $B$ auf $A$ die Kraft $\vec{F}_{AB} = -\vec{F}_{BA}$, mit der gleichen Handlungslinie. Wir beziehen uns auf das Thema Newtons Gesetze.
:::

:::esempio{titolo="Geschosse explodieren im Flug"}
Eine Kugel wird aus einem horizontalen Boden geworfen und, wenn man den Widerstand der Luft vernachlässigt, würde seine Flugbahn Erde erreichen $R$ vom Startpunkt entfernt. Am höchsten Punkt explodiert es in zwei Fragmente gleicher Masse: Das erste, unmittelbar nach der Explosion, hat Nullgeschwindigkeit und fällt vertikal, so dass es den Boden in der Entfernung $\dfrac{R}{2}$ berührt. Unmittelbar vor der Explosion ist der Impuls horizontal und wird konserviert, weil das Gewicht nicht impulsiv ist; da das erste Fragment in Ruhe ist, hat das zweite eine horizontale Geschwindigkeit. Die beiden Fragmente fallen daher von derselben Höhe mit Null-Anfangs-Vertikalgeschwindigkeit und berühren den Boden im gleichen Moment. Zu diesem Zeitpunkt ist das Zentrum der Masse, das der ursprünglichen Parabel folgt, in Entfernung $R$; da die Massen gleich sind, $R = \dfrac{1}{2}\left(\dfrac{R}{2} + x_2\right)$, also berührt das zweite Fragment den Boden bei $x_2 = \dfrac{3R}{2}$.

::grafico{curve="t,t-t^2/20,0,10;t,t-t^2/20,10,20;t,5-(t-10)^2/80,10,30" vettori="10,5,10,0.15" punti="10,5,pieno;10,0,vuoto,A;20,0,vuoto,CM;30,0,vuoto,B" xmin=-0.5 xmax=33 ymin=-0.6 ymax=7 titolo="Mit $R = 20\,\mathrm{m}$ fällt das Fragment $A$ vertikal und berührt Erde auf $10\,\mathrm{m}$, das Fragment $B$ erreicht Erde auf $30\,\mathrm{m}$ und das Massenschwerpunkt (gestrichene Krümmung) geht weiter bis $20\,\mathrm{m}$, mittlerer Punkt zwischen $A$ und $B$"}

:::

## Impulserhaltung

::::teorema{#conservazione-quantita-di-moto titolo="Impulserhaltung"}
Ein System von Teilchen soll so sein, dass das Ergebnis der äußeren Kräfte in jedem Augenblick eines Zeitintervalls gleich Null ist. Dann ist über dieses Intervall der Gesamtimpuls konstant:
$$
\vec{P} = \sum_i m_i\,\vec{v}_i = \text{konstant},
\qquad
\vec{v}_{cm} = \text{konstant} .
$$
Ein System, bei dem keine äußeren Kräfte wirken, wird als **isoliert** bezeichnet, und die Erhaltung gilt insbesondere für isolierte Systeme. Das Gesetz verlangt keine Kenntnis der inneren Kräfte, die bei Kollisionen und Explosionen kompliziert und unbekannt sind; es genügt, den gesamten Impuls vor und nach der Interaktion gleichzusetzen. Die inneren Kräfte können Energie ableiten, daher kann sich die gesamte kinetische Energie auch dann ändern, wenn $\vec{P}$ konserviert wird.

:::dimostrazione
Mit dem **-Massen-Theorem** $\dfrac{d\vec{P}}{dt} = \vec{F}_{\mathrm{est}} = \vec{0}$ in jedem Moment des Intervalls. Eine Vektorfunktion mit Null-Ableitung auf einem Bereich ist konstant, weil jede Komponente es ist; daher ist $\vec{P}$ konstant und für $\vec{P} = M\,\vec{v}_{cm}$ ist auch $\vec{v}_{cm}$ konstant.
:::
::::

:::osservazione{#conservazione-per-componenti titolo="Aufbewahrung eines einzigen Bestandteils"}
Wenn das Ergebnis der äußeren Kräfte Nullkomponente entlang einer festen Richtung hat, zum Beispiel $F_{\mathrm{est},x} = 0$, ergibt die lineare Impulsbalance entlang $x$ $\dfrac{dP_x}{dt} = 0$, also nur das Bauteil $P_x$ erhalten bleibt. Auf einer glatten horizontalen Ebene sind beispielsweise das Gewicht und die Normalkraft vertikal, so dass der horizontale Bestandteil des Impulses erhalten bleibt, während die vertikale verändert werden kann. Auch bei einem Zusammenstoß oder einer Explosion hält die Erhaltung ungefähre Form, da nicht-impulsive äußere Kräfte wie Gewicht über diesen Zeitraum einen vernachlässigbaren Impuls erzeugen; $\vec{P}$ also unmittelbar danach gleich $\vec{P}$ unmittelbar vorher.
:::

:::esempio{titolo="Rückstoß"}
Eine $M = 4{,}0\,\mathrm{kg}$-Massenwaffe, die sich frei bewegen kann, schießt horizontal eine $m = 10\,\mathrm{g}$-Massenkugel zu $v = 400\,\mathrm{m/s}$. Vor dem Schuss ist das System in Ruhe und die Kräfte der Gase sind intern, so dass die Horizontalkomponente des Impulses Null bleibt: $m\,v + M\,V = 0$, von denen
$$
V = -\frac{m}{M}\,v = -\frac{0{,}010}{4{,}0} \cdot 400\,\mathrm{m/s} = -1{,}0\,\mathrm{m/s} .
$$
Das Minuszeichen zeigt, dass das Gewehr **recoils** in der Richtung gegenüber der Kugel, mit einer Geschwindigkeit, die kleiner ist, desto größer seine Masse.
:::

:::esempio{titolo="Person auf einem Boot"}
Eine Person der Masse $m = 70\,\mathrm{kg}$ geht von einem Extrem zum anderen eines Bootes der Masse $M = 140\,\mathrm{kg}$ und Länge $L = 3{,}0\,\mathrm{m}$, zunächst still; die horizontale Widerstandsfähigkeit des Wassers wird vernachlässigt. Die äußeren Kräfte sind vertikal und das System beginnt mit der Ruhe, so dass das Zentrum der Masse horizontal in Ruhe bleibt. Wenn das Boot um $d$ in eine Richtung bewegt, bewegt sich die Person um $L - d$ relativ zum Wasser in die entgegengesetzte Richtung, und die Position des Massenschwerpunkts ändert sich nicht, wenn $m\,(L - d) - M\,d = 0$, das heißt
$$
d = \frac{m\,L}{m + M} = \frac{70 \cdot 3{,}0}{210}\,\mathrm{m} = 1{,}0\,\mathrm{m} .
$$
:::

## Eindimensionale Stöße

:::definizione{#urto titolo="Stoß"}
Ein **Stoß** ist eine Wechselwirkung zwischen zwei Körpern, die eine sehr kurze Zeit dauert, während der die Körper impulsive Kräfte austauschen; es wird angenommen, dass sich die Positionen im Aufschlagbereich nicht ändern. Sind die äußeren Kräfte nicht impulsiv, entspricht der Gesamtimpuls unmittelbar nach dem Zusammenstoß dem unmittelbar zuvor, durch die **Konservation des Impulses** in ungefährer Form. Zusammenstöße mit einer festen Beschränkung, wie eine Wand oder der Boden, dessen Reaktionskraft impulsiv ist, sind eine Ausnahme. Auf der Grundlage kinetischer Energie werden Kollisionen in drei Klassen unterteilt:

- **elastisch**, wenn die gesamte kinetische Energie erhalten bleibt;
- **inelastisch**, wenn die gesamte kinetische Energie abnimmt;
- **perfekt inelastisch**, wenn nach dem Zusammenstoß die beiden Körper zusammenbleiben und sich mit der gleichen Geschwindigkeit bewegen.

Die Kollision zwischen zwei Billardkugeln ist elastisch bis zu einer guten Annäherung; eine Kugel, die sich in einen Holzblock einbettet, gibt eine perfekt inelastische Kollision.
:::

::::teorema{#urto-completamente-anelastico titolo="Vollständig unelastischer Stoß"}
Zwei Körper der Masse $m_1$ und $m_2$ bewegen sich entlang einer Linie mit Geschwindigkeiten $v_1$ und $v_2$ (signierte Komponenten) und kollidieren, zusammenklebend, ohne impulsive äußere Kräfte. Dann ist die gemeinsame Geschwindigkeit nach dem Zusammenstoß und die Veränderung der kinetischen Energie
$$
V = \frac{m_1 v_1 + m_2 v_2}{m_1 + m_2},
\qquad
\Delta K = -\frac{1}{2}\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2 .
$$
Die Geschwindigkeit $V$ ist die Geschwindigkeit des Massenschwerpunkts, die der Zusammenstoß unverändert bleibt. Die kinetische Energie nimmt immer ab, außer in dem Fall $v_1 = v_2$, in dem es keinen Zusammenstoß gibt, und der Verlust hängt nur von der relativen Geschwindigkeit ab. Für $m_1 = 2{,}0\,\mathrm{kg}$ bei $3{,}0\,\mathrm{m/s}$ gegen $m_2 = 1{,}0\,\mathrm{kg}$ erhalten wir in Ruhe $V = 2{,}0\,\mathrm{m/s}$, und die kinetische Energie geht von $9{,}0\,\mathrm{J}$ bis $6{,}0\,\mathrm{J}$, mit $\Delta K = -3{,}0\,\mathrm{J}$.

:::dimostrazione
Die Erhaltung des Impulses gibt $m_1 v_1 + m_2 v_2 = (m_1 + m_2)\,V$, von dem die erste Formel folgt. Für die zweite wird $V$ in die Endenergie ersetzt:
$$
\begin{aligned}
\Delta K &= \frac{(m_1 v_1 + m_2 v_2)^2}{2\,(m_1 + m_2)} - \frac{1}{2}\,m_1 v_1^2 - \frac{1}{2}\,m_2 v_2^2 \\[6pt]
&= \frac{m_1^2 v_1^2 + 2 m_1 m_2 v_1 v_2 + m_2^2 v_2^2 - (m_1 + m_2)(m_1 v_1^2 + m_2 v_2^2)}{2\,(m_1 + m_2)} \\[6pt]
&= \frac{-m_1 m_2\,(v_1^2 - 2 v_1 v_2 + v_2^2)}{2\,(m_1 + m_2)} = -\frac{1}{2}\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2 .
\end{aligned}
$$
:::
::::

::::teorema{#pendolo-balistico titolo="Ballistisches Pendel"}
Eine $m$-Massenkugel und eine $v$-Schicht werden in einen $M$-Massenblock mit unausdauerbaren und vernachlässigbaren Drahtstücken gehängt, der in der Gleichgewicht Position stagniert; nach dem Aufprall steigt der Kugelblock bis zu einer Höhe von maximal $h$ in Bezug auf die Ausgangsposition. Dann, wenn man Luftwiderstand vernachlässigt,
$$
v = \frac{m + M}{m}\,\sqrt{2 g h} .
$$
Das ballistische Pendel misst große Geschwindigkeiten, wie die einer Kugel, durch eine Höhe von wenigen Zentimetern. Mit $m = 10\,\mathrm{g}$, $M = 2{,}0\,\mathrm{kg}$ und $h = 5{,}0\,\mathrm{cm}$ erhalten wir $v \approx 2{,}0 \cdot 10^{2}\,\mathrm{m/s}$; die nach dem Zusammenstoß verbleibende kinetische Energie ist der Bruchteil $\dfrac{m}{m + M} \approx 0{,}5\,\%$ der Kugel.

::grafico{curve="1+2.4*t,4.5-3.2*t,0,1;1+4*sin(t),4.5-4*cos(t),0,0.6435" vettori="-1.6,0.5,0.6,0.5,v" segmenti="1,4.5,1,0.5;1,0.5,3.4,0.5;3.4,0.5,3.4,1.3" punti="1,4.5,vuoto;1,0.5,pieno;3.4,1.3,pieno" etichette="3.55,0.8,h;1.15,0.05,M" xmin=-2 xmax=4.6 ymin=-0.4 ymax=5 uguale=1 titolo="Die Kugel klemmt in den Block (voll anelastisch), dann steigt das System entlang des gestrichelten Bogens bis zur Höhe $h$ (Erhaltung der mechanischen Energie)"}

:::dimostrazione
Die Bewegung ist in zwei Phasen unterteilt, die durch verschiedene Gesetze geregelt sind. Während der Kollision sind die Saiten vertikal, so dass die äußeren Kräfte, das sind die Gewichte und die Spannungen, haben keine Horizontalkomponente, und die Horizontalkomponente des Momentums wird erhalten: $m v = (m + M)\,V$. Da der Stoß **perfekt inelastisch**ist, wird in dieser Phase mechanische Energie*nicht* konserviert. Nach dem Zusammenstoß ist die Spannung senkrecht zur Geschwindigkeit und arbeitet nicht, und die einzige Kraft, die arbeitet, ist das Gewicht, das konservativ ist; deshalb mechanische Energie wird erhalten: $\dfrac{1}{2}\,(m + M)\,V^2 = (m + M)\,g h$, von denen $V = \sqrt{2 g h}$. Die erste Beziehung, die wir erhalten, wird ersetzt $v = \dfrac{m + M}{m}\,\sqrt{2 g h}$.
:::
::::

:::richiamo{titolo="Erhaltung der mechanischen Energie"}
Wenn die einzigen Kräfte, die arbeiten, konservativ sind, dann $K + U$ konstant während der Bewegung. Es geht um Arbeit und Energie.
:::

::::teorema{#urto-elastico titolo="elastischer Stoß in einer Größe"}
Zwei Körper der Masse $m_1$ und $m_2$ bewegen sich entlang einer Linie mit Geschwindigkeiten $v_1$ und $v_2$ und kollidieren elastisch, ohne impulsive äußere Kräfte. Dann sind die Geschwindigkeiten nach dem Zusammenstoß
$$
v_1' = \frac{(m_1 - m_2)\,v_1 + 2 m_2 v_2}{m_1 + m_2},
\qquad
v_2' = \frac{(m_2 - m_1)\,v_2 + 2 m_1 v_1}{m_1 + m_2} ,
$$
und das relative Geschwindigkeitswechselzeichen: $v_2' - v_1' = -(v_2 - v_1)$. Die Formeln geben die letzten Geschwindigkeiten direkt; die Beziehung zur relativen Geschwindigkeit bildet zusammen mit der Erhaltung des Impulses ein lineares System, das von Hand einfacher zu lösen ist. Für $m_1 = 1{,}0\,\mathrm{kg}$ bei $3{,}0\,\mathrm{m/s}$ gegen $m_2 = 2{,}0\,\mathrm{kg}$ erhalten wir in Ruhe $v_1' = -1{,}0\,\mathrm{m/s}$ und $v_2' = 2{,}0\,\mathrm{m/s}$.

::grafico{f="min(3*x,8-x);x+4;max(6,2*x+2)" punti="2,6,pieno" etichette="4.7,2.0,corpo 1;3.9,11.2,corpo 2;4.9,8.0,CM" xmin=-0.3 xmax=5.6 ymin=-0.6 ymax=14 nomi="t,x" titolo="Stundenliche Gesetze bei elastischen Aufprall zwischen $m_1 = 1\,\mathrm{kg}$ mit $v_1 = 3\,\mathrm{m/s}$ und $m_2 = 2\,\mathrm{kg}$ in $x = 6\,\mathrm{m}$; nach dem Aufprall $v_1' = -1\,\mathrm{m/s}$ und $v_2' = 2\,\mathrm{m/s}$, während die Masse Mitte (gestrichelt gerade) bewegt sich mit konstanter Geschwindigkeit $v_{cm} = 1\,\mathrm{m/s}$"}

:::dimostrazione
Die Erhaltung des Momentums und die Erhaltung der kinetischen Energie, nach der Gruppierung der Terme jedes Körpers, geschrieben
$$
\begin{cases}
m_1\,(v_1 - v_1') = m_2\,(v_2' - v_2) \\[6pt]
m_1\,(v_1 - v_1')(v_1 + v_1') = m_2\,(v_2' - v_2)(v_2' + v_2)
\end{cases}
$$
wobei die zweite Gleichung durch Multiplikation mit $2$ die Gleichung zur Erhaltung der kinetischen Energie, die $m_1 v_1^2 + m_2 v_2^2 = m_1 v_1'^2 + m_2 v_2'^2$ wird, und zur Berücksichtigung der Unterschiede der Quadrate erhalten wird. Die Lösung $v_1' = v_1$, $v_2' = v_2$ entspricht keinem Zusammenstoß und wird verworfen; daher ist $v_1' \neq v_1$, die linke Seite der ersten Gleichung ungleich Null und die zweite Gleichung kann durch die erste geteilt werden, was $v_1 + v_1' = v_2' + v_2$ ergibt, das ist $v_2' - v_1' = -(v_2 - v_1)$. Die Lösung für $v_2' = v_1 + v_1' - v_2$ und die Substitution in die erste Gleichung erhalten wir $(m_1 + m_2)\,v_1' = (m_1 - m_2)\,v_1 + 2 m_2 v_2$, die die Formel für $v_1'$ ist; dass für $v_2'$ folgt durch Austausch der Indizes.
:::
::::

:::osservazione{#casi-particolari-urto-elastico titolo="Besondere Fälle des elastischen Aufpralls"}
Mit dem zweiten Körper in Ruhe, $v_2 = 0$, die Formeln geben $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1$ und $v_2' = \dfrac{2 m_1}{m_1 + m_2}\,v_1$, und drei Situationen unterschieden werden können.

- Gleiche Massen: $v_1' = 0$ und $v_2' = v_1$, so dass die Körper tauschen Geschwindigkeiten, wie in den Kugeln von Newtons Wiege.
- Viel schwereres Ziel, $m_2 \gg m_1$: $v_1' \approx -v_1$ und $v_2' \approx 0$, so dass der leichte Körper mit fast unveränderter Geschwindigkeit, wie ein Ball gegen eine Wand, zurück springt.
- Viel schwereres Geschosse, $m_1 \gg m_2$: $v_1' \approx v_1$ und $v_2' \approx 2 v_1$, so dass der schwere Körper fast ungestört weitergeht und das leichte mit fast doppelter Geschwindigkeit abzieht.
:::

:::osservazione{#coefficiente-di-restituzione titolo="Stoßzahl"}
Für ein Stoß entlang einer Linie ist der **Restitutionskoeffizient** definiert als
$$
e = -\frac{v_2' - v_1'}{v_2 - v_1} ,
$$
das Verhältnis zwischen der relativen Geschwindigkeit der Trennung und der Geschwindigkeit der Annäherung. Es entspricht $e = 1$ in elastischen Kollisionen, durch das Verhältnis zur relativen Geschwindigkeit, und $e = 0$ in perfekt inelastischen Kollisionen, weil $v_1' = v_2'$; inelastische Kollisionen haben $0 < e < 1$. Für einen Ball, der den Boden in Ruhe trifft, haben wir $e = \dfrac{v'}{v}$, das Verhältnis zwischen den Geschwindigkeiten nach und vor dem Zusammenstoß; wenn der Ball aus einer Höhe $h$ fällt und bis zu $h'$ springt, gibt die Erhaltung der mechanischen Energie während des Fluges $e = \sqrt{\dfrac{h'}{h}}$.
:::

## Zweidimensionale Stöße

:::osservazione{#urti-nel-piano titolo="Schläge im Plan"}
Wenn die Geschwindigkeiten nicht auf der gleichen Linie liegen, ist die Erhaltung des Momentums eine Gleichheit zwischen Vektoren, und in der Ebene entspricht es zwei skalaren Gleichungen:
$$
\begin{cases}
m_1 v_{1x} + m_2 v_{2x} = m_1 v_{1x}' + m_2 v_{2x}' \\[6pt]
m_1 v_{1y} + m_2 v_{2y} = m_1 v_{1y}' + m_2 v_{2y}'
\end{cases}
$$
Bei einer vollkommen unelastischen Kollision sind die Unbekannten die beiden Komponenten der gemeinsamen Geschwindigkeit, so dass das System sie bestimmt. Bei einem elastischen Zusammenstoß gibt es vier Unbekannte, die Komponenten von $\vec{v}_1'$ und $\vec{v}_2'$, während es drei Gleichungen gibt, die beiden Komponenten des Impulses und die Erhaltung der kinetischen Energie; daher ist noch ein Stück Daten erforderlich, in der Regel die Richtung eines der beiden Körper nach dem Zusammenstoß, der von dem Punkt abhängt, an dem sich die Körper berühren.
:::

::::teorema{#urto-elastico-masse-uguali titolo="Weiche elastischen Stoß zwischen gleichen Massen"}
Ein $m$-Massenkörper mit $\vec{v}_1$-Geschwindigkeit stoßt elastisch auf einen Körper mit gleicher, fester Masse, ohne impulsive externe Kräfte. Wenn sich nach dem Zusammenstoß beide Körper bewegen, sind ihre Geschwindigkeiten senkrecht:
$$
\vec{v}_1' \cdot \vec{v}_2' = 0 .
$$
Die Geschwindigkeiten $\vec{v}_1'$ und $\vec{v}_2'$ sind daher die Beine eines rechten Dreiecks mit Hypotenuse $\vec{v}_1$. Wird der erste Körper durch einen Winkel $\theta$ abgelenkt, dann $v_1' = v_1 \cos\theta$ und $v_2' = v_1 \sin\theta$, und bewegt sich der zweite Körper mit einem Winkel $\dfrac{\pi}{2} - \theta$ auf der anderen Seite der Anfangsrichtung ab. Billardkugeln nach einem Blickschuss trennen sich im rechten Winkel zu einer guten Annäherung.

::grafico{vettori="0,0,4,0,v₁;0,0,1,1.732,v₁';0,0,3,-1.732,v₂'" segmenti="1,1.732,4,0" xmin=-0.6 xmax=4.8 ymin=-2.2 ymax=2.4 uguale=1 titolo="Mit $v_1 = 4\,\mathrm{m/s}$ und $\theta = 60^\circ$ Abweichung hat man $v_1' = 2\,\mathrm{m/s}$ und $v_2' = 2\sqrt{3}\,\mathrm{m/s}$ zu $30^\circ$ auf der anderen Seite; das gestrichelte Segment ist $\vec{v}_2'$ in der Spitze von $\vec{v}_1'$ angewendet, und $\vec{v}_1' + \vec{v}_2' = \vec{v}_1$"}

:::dimostrazione
Die Massen sind gleich, also teilen wir die Gleichungen für die Erhaltung des Impulses und der kinetischen Energie, die wir erhalten, durch $m$
$$
\begin{cases}
\vec{v}_1 = \vec{v}_1' + \vec{v}_2' \\[6pt]
v_1^2 = v_1'^2 + v_2'^2
\end{cases}
$$
Das Skalarprodukt der ersten Gleichung mit sich selbst haben wir $v_1^2 = v_1'^2 + v_2'^2 + 2\,\vec{v}_1' \cdot \vec{v}_2'$, und im Vergleich mit der zweiten Gleichung erhalten wir $\vec{v}_1' \cdot \vec{v}_2' = 0$. Da die beiden Vektoren ungleich Null sind, sind sie senkrecht.
:::
::::

## Satz von König

:::definizione{#sistema-del-centro-di-massa titolo="Massenzentrierungssystem"}
Der **Mittel-der-Masse-Rahmen** ist der Bezugsrahmen mit Ursprung in der Mitte der Masse und Achsen parallel zu denen eines Trägheitsrahmens; er bewegt sich in translationaler Bewegung mit Geschwindigkeit $\vec{v}_{cm}$. Durch die Galileischen Transformationen, für die wir uns auf das Thema Bewegung in der Ebene beziehen, ist die Geschwindigkeit von Teilchen $P_i$ in diesem Rahmen
$$
\vec{v}_i^{\,*} = \vec{v}_i - \vec{v}_{cm} .
$$
Im Mittel-von-Masse-Rahmen ist der Gesamtimpuls Null, seit $\sum_i m_i\,\vec{v}_i^{\,*} = \vec{P} - M\,\vec{v}_{cm} = \vec{0}$. Deshalb werden Kollisionen einfach im Mittel-der-Masse-Rahmen beschrieben; insbesondere in einer elastischen Kollision in einer Dimension kehrt jeder Körper seine Geschwindigkeit $\vec{v}_i^{\,*}$ um, ohne seine Größe zu verändern.
:::

::::teorema{#teorema-di-konig titolo="Königstheorie für kinetische Energie"}
Ein System von Teilchen soll die Gesamtmasse $M$ haben, wobei sich die Masse mit der Geschwindigkeit $\vec{v}_{cm}$ bewegt. Dann ist die kinetische Energie des Systems
$$
K = \frac{1}{2}\,M v_{cm}^2 + K^{*},
\qquad
K^{*} = \sum_i \frac{1}{2}\,m_i\,(v_i^{*})^2 ,
$$
wobei $K^{*}$ die kinetische Energie ist, die im Mittel-der-Masse-Rahmen berechnet wird. Die kinetische Energie teilt sich in einen Teil aufgrund der Gesamtbewegung, als ob alle Masse im Zentrum der Masse konzentriert wäre, und einen Teil aufgrund der Bewegung relativ zum Zentrum der Masse. Das Theorem wird auch für den starren Körper verwendet, wo $K^{*}$ die rotierende kinetische Energie ist, und wir beziehen uns auf das Thema der starren Körperdynamik.

:::dimostrazione
Wir ersetzen $\vec{v}_i = \vec{v}_{cm} + \vec{v}_i^{\,*}$ in $K = \sum_i \dfrac{1}{2}\,m_i\,\vec{v}_i \cdot \vec{v}_i$ und erweitern das Skalarprodukt:
$$
\begin{aligned}
K &= \sum_i \frac{1}{2}\,m_i\,\big( v_{cm}^2 + 2\,\vec{v}_{cm} \cdot \vec{v}_i^{\,*} + (v_i^{*})^2 \big) \\[6pt]
&= \frac{1}{2}\,M v_{cm}^2 + \vec{v}_{cm} \cdot \sum_i m_i\,\vec{v}_i^{\,*} + K^{*} .
\end{aligned}
$$
Die Summe $\sum_i m_i\,\vec{v}_i^{\,*}$ ist der Gesamtimpuls im Mittel-von-Mass-Rahmen, der Null ist, so dass der Mittelbegriff verschwindet und der Anspruch bleibt.
:::
::::

:::osservazione{#energia-disponibile-negli-urti titolo="Energie, die bei einem Aufprall zerbrechlich ist"}
Bei einer Kollision ohne impulsive Außenkräfte ändert sich $\vec{v}_{cm}$ nicht, so dass der Begriff $\dfrac{1}{2}\,M v_{cm}^2$ durch König's Satz vor und nach dem Stoß identisch ist, und die Kollision kann sich nur $K^{*}$ ändern. Bei der vollkommen unelastischen Kollision bleiben die Körper zusammen und ruhen im Verhältnis zur Massemitte, also $K^{*}$ nach dem Stoß ist Null; daher ist die zerstreute Energie die gesamte anfängliche $K^{*}$ und es ist der maximale mögliche Verlust. Für zwei Körper erhalten wir
$$
K^{*} = \frac{1}{2}\,\mu\,(v_1 - v_2)^2,
\qquad
\mu = \frac{m_1 m_2}{m_1 + m_2} ,
$$
$\mu$ wird die **reduzierte Masse** genannt; die Formel fällt mit dem Energieverlust der vollkommen inelastischen Kollision zusammen. Für $m_1 = 1{,}0\,\mathrm{kg}$ bei $3{,}0\,\mathrm{m/s}$ und $m_2 = 2{,}0\,\mathrm{kg}$ in Ruhe haben wir $K = 4{,}5\,\mathrm{J}$, $v_{cm} = 1{,}0\,\mathrm{m/s}$ und $\dfrac{1}{2}\,M v_{cm}^2 = 1{,}5\,\mathrm{J}$, also $K^{*} = 3{,}0\,\mathrm{J}$.
:::

## Systeme mit veränderlicher Masse und Raketenbewegung

::::teorema{#sistemi-a-massa-variabile titolo="Gleichung von Systemen mit variabler Masse"}
Ein $M(t)$ Masse Körper bewegt sich mit Geschwindigkeit $\vec{v}$ und in jedem Bereich $dt$ kauft oder verliert die Masse $|dM|$, die Geschwindigkeit $\vec{u}$ relativ zum Körper hat. $\vec{F}_{\mathrm{est}}$ sei das Ergebnis der äußeren Kräfte auf den Körper. Dann gilt
$$
M\,\frac{d\vec{v}}{dt} = \vec{F}_{\mathrm{est}} + \vec{u}\,\frac{dM}{dt} .
$$
Der Begriff $\vec{u}\,\dfrac{dM}{dt}$ hat die Dimensionen einer Kraft und wird **thrust** genannt. In einer Rakete lassen die Gase mit relativer Geschwindigkeit $u$ nach hinten, während $\dfrac{dM}{dt} < 0$, so dass der Schub nach vorne zeigt und hat den Betrag $u\,\left|\dfrac{dM}{dt}\right|$. Ein Waggon, der senkrecht Sand empfängt, hat $\dfrac{dM}{dt} > 0$ und $\vec{u} = -\vec{v}$, also braucht man eine externe Kraft $\vec{v}\,\dfrac{dM}{dt}$, um es bei konstanter Geschwindigkeit zu halten.

:::dimostrazione
Wir wenden das **Impuls-Momentum-Theorem** auf das System an, das durch den Körper und die Masse $|dM|$ gebildet wird, die im Intervall $dt$ ausgetauscht werden; die Kräfte zwischen dem Körper und dieser Masse sind intern. Wenn der Körper Masse gewinnt ($dM > 0$), dann ist $t$ der Momentum des Systems $M\vec{v} + dM\,(\vec{v} + \vec{u})$, zum Zeitpunkt $t + dt$ $(M + dM)(\vec{v} + d\vec{v})$. Die Vernachlässigung des Produktes $dM\,d\vec{v}$, das ein unendliches von höherer Ordnung ist, ist die Änderung
$$
(M + dM)(\vec{v} + d\vec{v}) - M\vec{v} - dM\,(\vec{v} + \vec{u}) = M\,d\vec{v} - \vec{u}\,dM ,
$$
und durch das Impuls-Momentum-Theorem ist es gleich $\vec{F}_{\mathrm{est}}\,dt$. Wenn der Körper Masse verliert ($dM < 0$), dann ist $t$ der Impuls $M\vec{v}$ und $t + dt$ $(M + dM)(\vec{v} + d\vec{v}) + (-dM)(\vec{v} + \vec{u})$, und die Veränderung hat den gleichen Ausdruck $M\,d\vec{v} - \vec{u}\,dM$. In beiden Fällen, dividieren durch $dt$, erhalten wir den Anspruch.
:::
::::

::::teorema{#equazione-del-razzo titolo="Rakete-Gleichung"}
Eine Rakete treibt Gas mit relativer Geschwindigkeit des Betrags $u$ in Richtung gegen die Bewegung, und ist nicht von äußeren Kräften. Wenn die Masse also vorbeikommt, dann $M_i$ zu $M_f$, die Geschwindigkeit wechselt von $v_i$ zu
$$
v_f = v_i + u \ln \frac{M_i}{M_f} .
$$
Die Geschwindigkeitssteigerung hängt nur von der Abgasgeschwindigkeit und dem Masseverhältnis ab, und das erforderliche Verhältnis wächst exponentiell mit der erforderlichen Geschwindigkeit, seit $\dfrac{M_i}{M_f} = \exp\left(\dfrac{v_f - v_i}{u}\right)$. Mit $u = 2{,}5\,\mathrm{km/s}$ und $\dfrac{M_i}{M_f} = 4$ erhalten wir $v_f - v_i = 2{,}5 \ln 4\,\mathrm{km/s} \approx 3{,}5\,\mathrm{km/s}$; um diesen Wert zu verdoppeln, muss das Masseverhältnis von $4$ auf $16$ gehen. In Anwesenheit von Gewicht, für einen vertikalen Start wird der Begriff $-g\,t$ hinzugefügt, wo $t$ ist die Brennzeit.

:::dimostrazione
Entlang der Bewegungsrichtung ergibt die **Gleichung von variablen Massensystemen** mit $\vec{F}_{\mathrm{est}} = \vec{0}$ und $u_x = -u$ $M\,\dfrac{dv}{dt} = -u\,\dfrac{dM}{dt}$. Teilung durch $M$ und Integration in der Zeit von der ursprünglichen bis zum letzten Moment erhalten wir
$$
v_f - v_i = -u \int_{M_i}^{M_f} \frac{dM}{M} = -u\,(\ln M_f - \ln M_i) = u \ln \frac{M_i}{M_f} .
$$
:::
::::

:::richiamo{titolo="Funktionsintegration und Variable ändern"}
Eine Stammfunktion von $\dfrac{1}{x}$ für $x > 0$ ist $\ln x$; außerdem haben wir mit der Änderung von der Variable $M = M(t)$ $\displaystyle\int_{t_1}^{t_2} \frac{1}{M(t)}\,\frac{dM}{dt}\,dt = \int_{M(t_1)}^{M(t_2)} \frac{dM}{M}$. Wir beziehen uns auf das Thema Integrale in Mathematische Analyse 1.
:::
