---
titolo: "Querschnittsgeometrie"
sommario: "Flächeninhalt, Schwerpunkt, Flächenträgheitsmomente und Widerstandsmomente von Voll- und Hohlquerschnitten."
---

## Flächeninhalt und statische Momente

:::definizione{#momenti-statici titolo="Statische Flächenmomente"}
Wir schneiden einen Balken mit einer Ebene senkrecht zur Längsachse $x$. Der vom Material eingenommene Teil dieser Ebene ist der **Querschnitt** $A$. In diesem Kapitel verwenden wir in der Querschnittsebene die Koordinaten $(z,y)$. In den Abbildungen zeigt $z$ nach rechts und $y$ nach oben. Das Flächenelement $dA$ ist ein infinitesimal kleiner Teil der Fläche. Werden die Koordinaten in Millimetern gemessen, so ist die Einheit des Flächenelements der Quadratmillimeter.

Um die gezeichneten Abstände aller Flächenelemente von einer Achse zu summieren, wird jeder Abstand nach dem Bereich seines Elements gewichtet. Die Integration über den Querschnitt gibt die **ersten Momente der Fläche**.

$$
A=\int_A dA,
\qquad
S_z=\int_A y\,dA,
\qquad
S_y=\int_A z\,dA.
$$

Im Moment benutzt etwa $z$ die vertikale Koordinaten $y$, da dies der unterzeichnete Abstand von der horizontalen Achse ist. Im Moment benutzt etwa $y$ die horizontale Koordinaten $z$. Die Flächen auf den gegenüberliegenden Seiten der Achse tragen mit den entgegengesetzten Vorzeichen bei. Ein Nullergebnis zeigt also, dass positive und negative Beiträge ausgeglichen werden. Erste Momente der Fläche werden im $\mathrm{mm^3}$ gemessen.
:::

:::esempio{titolo="Statisches Moment bezüglich einer Kante"}
Ein Rechteck hat Basis $40\,\mathrm{mm}$ und Höhe $60\,\mathrm{mm}$. Die $z$ Achse fällt mit der unteren Kante zusammen. Auf der Höhe $y$ hat ein horizontaler Streifen mit einer Dicke von $dy$ Fläche $40\,dy$. Also gilt

$$
S_z=\int_0^{60}40y\,dy
=40\,\frac{60^2}{2}\,\mathrm{mm^3}
=72\,000\,\mathrm{mm^3}.
$$

::struttura{riferimento=0 poligoni="0,0 40,0 40,60 0,60" linee="0,31 40,31;0,35 40,35" frecce="0,0,54,0,z;0,0,0,72,y" quote="0 60,40 60,40 mm,-8;40 0,40 60,60 mm,9" titolo="Waagerechter Streifen im Rechteck"}

Wenn der Ursprung um $30\,\mathrm{mm}$ nach oben bewegt, wird die Koordinaten des Streifens $y-30\,\mathrm{mm}$. Da die Fläche $2\,400\,\mathrm{mm^2}$ beträgt, ist der erste Moment um die neue Achse $72\,000-30\cdot2\,400=0$ in $\mathrm{mm^3}$. Der Querschnitt ist derselbe. Nur die Position der Bezugsachse hat sich geändert.
:::

:::esempio{titolo="Statisches Moment nur der oberen Teilfläche"}
Betrachten Sie ein Rechteck der Breite $20\,\mathrm{mm}$ und Höhe $100\,\mathrm{mm}$ zentriert auf den Ursprung. Der erste Moment des gesamten Querschnitts ist ungefähr $z$. Wenn die Integration auf $y\geq30\,\mathrm{mm}$ beschränkt ist, hat der Anteil eine Fläche von $20\cdot20=400\,\mathrm{mm^2}$ und eine mittlere Höhe von $40\,\mathrm{mm}$. Sein erster Moment ist daher $16\,000\,\mathrm{mm^3}$. Im Kapitel über das Saint-Venant-Problem wird in der Jourawski-Querkraftformel genau dieser statische Moment auf einer Seite eines Schnitts verwendet.

::struttura{riferimento=0 poligoni="-10,30 10,30 10,50 -10,50" linee="-10,-50 10,-50 10,50 -10,50 -10,-50" frecce="0,0,22,0,z;0,0,0,64,y" quote="-10 0,-10 30,30 mm,-8;10 -50,10 50,100 mm,22" titolo="Die farbige Teilfläche dient zur Berechnung des statischen Moments"}
:::

:::esempio{titolo="Flansche und Steg eines Walzprofils"}
Die Bahn trennt die beiden Flansche. Im idealisierten Abschnitt liegen die Flansche weit von der zentroidalen Achse parallel zu ihnen. Das Quadrat dieser Entfernung tritt in die Berechnung des zweiten Moments der Fläche um diese Achse ein.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/profilo-h.webp" alt="Estremità di un profilo d’acciaio a H con due ali e anima centrale" width="1211" height="1024" loading="lazy" decoding="async"><figcaption>Ali e anima di un profilo laminato. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:Balk6.jpg">Anders Lagerås</a>, <a href="https://creativecommons.org/licenses/by-sa/2.5/">CC BY-SA 2.5</a>.</figcaption></figure>
:::

## Schwerpunkt und Symmetrie

:::definizione{#coordinate-baricentro titolo="Schwerpunktkoordinaten"}
Der **zentroide** $G$ ist der Punkt, dessen Koordinaten die flächengewichteten Mittel der Koordinaten aller Punkte im Querschnitt sind. Für einen Teil der positiven Fläche,

$$
z_G=\frac{S_y}{A},
\qquad
y_G=\frac{S_z}{A}.
$$

Diese Definition beschreibt die geometrische Verteilung des Materials. Wenn der Körper eine gleichmäßige Dichte hat, fällt der Schwerpunkt seines Querschnitts mit dem Mittelpunkt der Masse der entsprechenden Lamina zusammen. Besteht der Abschnitt aus mehreren Materialien, können sich massen- und flächengewichtete Durchschnittswerte unterscheiden.

Der erste Moment um eine Achse parallel zu $z$ und durch $G$ ist Null, weil $\int_A(y-y_G)\,dA=S_z-Ay_G=0$. Dieselbe Argumentation gilt für die parallele Achse zu $y$. Diese Eigenschaft bietet eine Möglichkeit, die Schwerpunktkoordinaten mit den ersten Momenten der einzelnen Teile zu überprüfen.
:::

:::osservazione{#simmetria-sezioni titolo="Schwerpunkt auf einer Symmetrieachse"}
Wenn die Reflexion über eine Linie den Querschnitt unverändert lässt, hat jedes Flächenelement auf einer Seite ein identisches Gegenstück in derselben Entfernung auf der anderen Seite. Ihre ersten Momente über die Linie brechen paarweise ab. Der Schwerpunkt liegt daher auf der Symmetrielinie. Zwei verschiedene Schnittlinien der Symmetrie bestimmen beide Koordinaten von $G$.

In einem T-Querschnitt mit dem zentrierten Flansch ist die vertikale Achse eine Symmetrie-Richtung, die dann die horizontale Koordination bestimmt. Die vertikale Höhe hängt von den Bereichen Steg und Flansch und den jeweiligen Barizentriken ab. In einer konzentrischen Kreiskrone gehört das Zentrum zu jedem Durchmesser, so dass es der Schwerpunkt der Krone ist, auch wenn es im Vakuum liegt.

::struttura{riferimento=0 cerchi="0,0,30;0,0,17,foro" frecce="0,0,42,0,z;0,0,0,42,y" punti="0,0,G,baricentro" titolo="Der Schwerpunkt des Kreisrings fällt mit dem Mittelpunkt der Bohrung zusammen"}
:::

## Addition und Subtraktion von Flächen

::::teorema{#baricentro titolo="Schwerpunkt aus Teilflächen"}
$A$ sei ein Abschnitt aus elementaren Teilen, deren Bereiche und Schwerpunkte bekannt sind. Feste Teile können Grenzen teilen. Überlappen sie sich über eine Region mit positiver Fläche, so subtrahieren Sie den Schnittpunkt, der zweimal gezählt wurde. Wenn $A_i$ die signierte Fläche von Teil $i$ und $(z_i,y_i)$ sind seine Schwerpunkt-Koordinaten, dann

$$
A=\sum_i A_i,
\qquad
z_G=\frac{\sum_i A_i z_i}{\sum_i A_i},
\qquad
y_G=\frac{\sum_i A_i y_i}{\sum_i A_i}.
$$

Verwenden Sie einen negativen Bereich für ein Loch, das vollständig innerhalb der äußeren Grenze liegt. Die Koordinaten des Lochs behalten ihre eigenen Zeichen. Das Vorzeichen des Gebiets stellt die Entfernung der Region dar, während die Vorzeichen der Koordinaten ihre Position relativ zum Ursprung angeben.

:::dimostrazione
Berechnen Sie die Fläche und den ersten Moment separat. Fügen Sie die Integrale von $1$ über feste Teile und subtrahieren Sie diese über entfernte Teile. Die Integrale von $y$ werden aus demselben Grund hinzugefügt oder subtrahiert. Für jeden Teil entspricht der erste Moment seinem Bereich mal seiner mittleren Höhe. Also gilt $S_z=\sum_i A_i y_i$. Die Aufteilung durch das Netzgebiet $\sum_i A_i$ ergibt $y_G$. Die Integration von $z$ gibt den Ausdruck für $z_G$.
:::
::::

:::esempio{titolo="Steg und Flansch eines T-Querschnitts"}
Eine $20\,\mathrm{mm}$ breite und $80\,\mathrm{mm}$ hohe Steg stützt einen $100\,\mathrm{mm}$ breiten und $20\,\mathrm{mm}$ dicken Kreisflügel. Legen Sie den Ursprung an der Basis des Webs. Die Bereiche der Bahn und Flansch sind $1\,600$ bzw. $2\,000\,\mathrm{mm^2}$. Die Höhe der Schwerpunkte beträgt $40$ und $90\,\mathrm{mm}$. Also gilt

$$
y_G=\frac{1\,600\cdot40+2\,000\cdot90}{3\,600}\,\mathrm{mm}
=\frac{610}{9}\,\mathrm{mm}\simeq67{,}78\,\mathrm{mm}.
$$

Das Ergebnis liegt zwischen $40$ und $90\,\mathrm{mm}$ und ist näher am Schwerpunkt des Flansches, der die größere Fläche hat. Für $z_G=0$ Symmetrie.

::struttura{riferimento=0 poligoni="-10,0 10,0 10,80 50,80 50,100 -50,100 -50,80 -10,80" tratteggi="-10,80 10,80" punti="0,40,G_a,centro;0,90,G_b,centro;0,67.778,G,baricentro" frecce="0,0,64,0,z;0,0,0,113,y" quote="-50 100,50 100,100 mm,-23;10 0,10 80,80 mm,11" titolo="Schwerpunkte von Steg, Flansch und Gesamtquerschnitt"}
:::

:::esempio{titolo="Bohrung unterhalb des Mittelpunkts des Vollquerschnitts"}
Ein Rechteck $80\times60\,\mathrm{mm}$ hat ein quadratisches Loch Seite $20\,\mathrm{mm}$ mit Zentrum $(30,20)\,\mathrm{mm}$. Der Ursprung ist in der unteren linken Spitze. Der Schwerpunkt des festen Rechtecks ist in der Höhe $30\,\mathrm{mm}$, und sein Bereich ist $4\,800\,\mathrm{mm^2}$. Das Loch entfernt eine Fläche von $400\,\mathrm{mm^2}$ in Höhe $20\,\mathrm{mm}$. Das Ergebnis ist

$$
y_G=\frac{4\,800\cdot30-400\cdot20}{4\,800-400}\,\mathrm{mm}
=\frac{340}{11}\,\mathrm{mm}.
$$

Um die Richtung der Verschiebung zu ermitteln, verwenden Sie die Mitte des äußeren Rechtecks als Referenz. Im Vergleich zu diesem Punkt hatte der vom Loch entfernte Bereich eine negative Höhe. Die Subtraktion ihres negativen Beitrags gibt dem verbleibenden Gebiet einen ersten positiven Moment. Sein Schwerpunkt liegt daher über der Mitte des äußeren Rechtecks.

::struttura{riferimento=0 poligoni="0,0 80,0 80,60 0,60" fori="20,10 40,10 40,30 20,30" punti="30,20,C,centro;40.909,30.909,G,baricentro" frecce="0,0,95,0,z;0,0,0,71,y" quote="0 60,80 60,80 mm,-8;80 0,80 60,60 mm,9" titolo="Die ausgesparte Fläche liegt unterhalb des geometrischen Mittelpunkts der Außenkontur"}
:::

## Flächenträgheitsmomente

:::definizione{#momenti-inerzia titolo="Flächenträgheitsmoment bezüglich einer Achse"}
Das **Flächenträgheitsmoment** um eine Achse gewichtet jedes Flächenelement um das Quadrat seines Abstands von dieser Achse. Für die beiden Koordinatenachsen,

$$
I_z=\int_A y^2\,dA,
\qquad
I_y=\int_A z^2\,dA.
$$

Da die Distanz quadratisch ist, tragen die gleichen Teile auf den Gegenseiten bei. Der erste Moment um eine Schwerachse ist also Null, während der zweite Moment positiv ist. Die Einheit ist $\mathrm{mm^4}$, da jeder Beitrag ist ein Quadrat Abstand mal eine Fläche.

Bei gleicher Fläche erhöht das Verschieben von Material von der Achse den Beitrag zur Trägheit. In einem I-Querschnitt liegen beide Flansche einen gewissen Abstand von der horizontalen Schwerachse. Ihre Beiträge zu $I_z$ sind daher abhängig vom Abstand zwischen jedem Flanschzentroid und der Achse des gesamten Abschnitts. Dies erklärt auch, warum ein Rechteck durch $90^\circ$ seinen zweiten Moment um eine feste Achse wesentlich verändern kann.
:::

::::teorema{#inerzia-rettangolo titolo="Flächenträgheitsmomente eines Rechtecks um die Schwerpunktachsen"}
Für ein Rechteck mit Seiten $b$ parallel zu $z$ und Seiten $h$ parallel zu $y$ sind die zweiten Momente um die beiden Achsen durch seine Mitte

$$
I_z=\frac{bh^3}{12},
\qquad
I_y=\frac{hb^3}{12}.
$$

Die würfelförmige Dimension ist senkrecht zur Achse, über die das Moment berechnet wird. Wenn $h$ zweimal $b$ ist, dann $I_z$ viermal $I_y$.

:::dimostrazione
Das Rechteck in horizontale Streifen der Fläche $b\,dy$ zwischen den Höhen $-\dfrac h2$ und $\dfrac h2$ teilen. Da $y^2$ ist sogar, tragen beide Hälften gleich bei. Dann gilt

$$
I_z=2b\int_0^{h/2} y^2\,dy
=2b\,\frac{\left(\frac h2\right)^3}{3}
=\frac{bh^3}{12}.
$$

Vertikale Streifen der Fläche $h\,dz$ und eine halbe Breite von $\dfrac b2$ geben die zweite Formel.
:::
::::


:::esempio{titolo="Materialverteilung in einem I-Profil"}
Ein Profil mit I hat eine Gesamthöhe von $100\,\mathrm{mm}$. Die beiden Flansch sind $60\,\mathrm{mm}$ breit und $10\,\mathrm{mm}$ dick. Das Netz ist $12\,\mathrm{mm}$ dick und hat eine klare Tiefe von $80\,\mathrm{mm}$. Durch Doppelsymmetrie liegt $G$ am Schnittpunkt der horizontalen und vertikalen Mittellinien. Der Abschnitt kann aus einem Rechteck mit $60\times100\,\mathrm{mm}$ gebildet werden, indem zwei rechteckige Regionen mit der Breite $24\,\mathrm{mm}$ und der Höhe $80\,\mathrm{mm}$ subtrahiert werden. Da beide entfernten Regionen auf Höhe Null zentriert sind, reichen ihre zweiten Momente über ihre eigenen horizontalen Mittellinien für die Berechnung um die horizontale Achse aus.

$$
I_z=\frac{60\cdot100^3-2\cdot24\cdot80^3}{12}\,\mathrm{mm^4}
=2\,952\,000\,\mathrm{mm^4}.
$$

Für die vertikale Achse ist es einfacher, die zweiten Momente der drei festen Teile hinzuzufügen. Die Bahn und beide Flansche sind auf der gleichen vertikalen Mittellinie zentriert. Die beiden Flansche können daher als identische Rechtecke um ihre Schwerachsen behandelt werden, obwohl ihre Schwerpunkte in unterschiedlichen Höhen liegen. Man erhält

$$
I_y=\frac{80\cdot12^3+2\cdot10\cdot60^3}{12}\,\mathrm{mm^4}
=371\,520\,\mathrm{mm^4}.
$$

::struttura{riferimento=0 poligoni="-30,-50 30,-50 30,-40 6,-40 6,40 30,40 30,50 -30,50 -30,40 -6,40 -6,-40 -30,-40" frecce="0,0,46,0,z;0,0,0,64,y" quote="-30 50,30 50,60 mm,-23;30 -50,30 50,100 mm,28;-6 -40,-6 40,80 mm,-34" titolo="I-Profil mit gleichen Flanschen und mittigem Steg"}

Die Positionen der Flansche im Verhältnis zu jeder Achse erklären den Unterschied zwischen den beiden zweiten Momenten. Rund $z$ sind die Flansche weit vertikal entfernt und tragen neben dem Netz wesentlich dazu bei. Etwa $y$, die vertikale Dicke der Flansche erscheint als linearer Faktor, und die gesamte Bahn ist in der Nähe der Mittellinie konzentriert. Im Vergleich zum festen äußeren Rechteck wurde Material über die gesamte Tiefe des Netzes und über einen Großteil der Breite entfernt. Das Verhältnis der entfernten Fläche zum zweiten Moment hängt daher von der Wahl der Achse ab.

Bei der Subtraktionsmethode haben die beiden Hohlräume eine kombinierte Breite von $48\,\mathrm{mm}$. In der Zusatzmethode hat die Bahn Breite $12\,\mathrm{mm}$. Ihre Summe gibt die Außenbreite von $60\,\mathrm{mm}$, bestätigt, dass die drei Teile für die gesamte Breite an der horizontalen Mittellinie. Diese geometrische Prüfung verhindert, dass die Bahndicke im Begriff für die Leere verwendet wird.
:::

## Verschiebung zu einer parallelen Achse

::::teorema{#steiner titolo="Steinerscher Satz"}
Lassen $z_G$ die horizontale Achse durch den Schwerpunkt $G$ eines Abschnitts sein. Eine Achse $z$ parallel zu $z_G$ liegt eine Entfernung $d$ entfernt. Der Trägheitsmoment gegenüber $z$ ist gültig

$$
I_z=I_{z,G}+Ad^2,
$$

wo $I_{z,G}$ der zweite Moment ist, ungefähr $z_G$. Die gleiche Formel gilt für jedes andere Paar paralleler Achsen. In fester Richtung ist der Trägheitsmoment für die Achse, die durch den Schwerpunkt geht, minimal. Jede Parallelverschiebung fügt den positiven Beitrag $Ad^2$ hinzu.

:::dimostrazione
Messen Sie die Höhe $\eta$ jedes Elements von der Schwerachse. $d$ sei die signierte Verschiebung von $z$ zur Schwerachse. Die Höhe im Vergleich zu $z$ ist $y=\eta+d$. Erweiterung des Quadrats im Integral gibt

$$
\begin{aligned}
I_z
&=\int_A \eta^2\,dA+2d\int_A \eta\,dA+d^2\int_A dA\\[6pt]
&=I_{z,G}+Ad^2.
\end{aligned}
$$

Das Integral von $\eta$ ist der erste Moment um die Schwerachse und ist Null. Die Richtung der Verschiebung erscheint nur in diesem verschwindenden linearen Begriff. Das Quadrat der Entfernung bleibt also erhalten.
:::
::::

:::esempio{titolo="Flächenträgheitsmoment bezüglich einer Rechteckkante"}
Ein $30\,\mathrm{mm}$ und $40\,\mathrm{mm}$ großes Rechteck hat $1\,200\,\mathrm{mm^2}$ Fläche. Sein zweiter Moment um seine horizontale Schwerachse ist $160\,000\,\mathrm{mm^4}$. Die untere Kante ist ein Abstand $20\,\mathrm{mm}$ von dieser Achse. Daher gilt

$$
I_z=160\,000+1\,200\cdot20^2
=640\,000\,\mathrm{mm^4}.
$$

Die direkte Integration über das Rechteck ergibt $30\displaystyle\int_0^{40}y^2\,dy=640\,000$, in $\mathrm{mm^4}$. Die beiden Berechnungen verwenden die gleiche Geometrie mit unterschiedlichen Referenzen. Der erste überträgt den zweiten Moment der Schwerpunktbezogenphase auf eine parallele Achse. Die zweite misst alle Höhen von der unteren Kante.

::struttura{riferimento=0 poligoni="0,0 30,0 30,40 0,40" tratteggi="-7,20 41,20" etichette="46,20,z_G" frecce="0,0,49,0,z;0,0,0,52,y" quote="30 0,30 20,20 mm,10" titolo="Achse am unteren Rand und parallele Schwerpunktachse"}
:::

:::osservazione{titolo="Verschiebung der Teilmomente eines Hohlquerschnitts"}
Für einen zusammengesetzten Abschnitt müssen alle Beiträge auf eine gemeinsame Achse verweisen. Übertragen Sie jeden zweiten Moment der Schwerachse auf diese Achse, fügen Sie dann die Beiträge von festen Teilen hinzu und subtrahieren Sie diese von entfernten Teilen. Für ein exzentrisches Loch mit positivem Bereich $A_f$, dessen Schwerpunkt einen Abstand von $d_f$ von der gemeinsamen Achse hat, subtrahieren $I_{z,f,G}+A_f d_f^2$. Wenn das Loch auf der Achse zentriert ist, ist der Abstand $d_f$ gleich Null, so dass nur der Schwerpunkt-Begriff übrig bleibt. Diese Berechnung unterscheidet die Wirkung der Lochform von der ihrer Position.
:::

## Deviationsmoment

:::definizione{#prodotto-inerzia titolo="Deviationsmoment und Vorzeichen in den Quadranten"}
Die Berechnung von zweiten Momenten über geneigte Achsen erfordert auch Produkte der beiden Koordinaten. Das **Produkt der Trägheit** ist

$$
I_{yz}=\int_A yz\,dA.
$$

Nach dem hier verwendeten Übereinkommen ist das Produkt positiv, wenn die Quadranten, wo $y$ und $z$ das gleiche Vorzeichen haben, mehr beitragen. Es ist negativ, wenn die Quadranten, wo ihre Zeichen unterscheiden, mehr beitragen. Die Einheit ist $\mathrm{mm^4}$.

Ist der Querschnitt symmetrisch um die $y$ Achse, hat jeder Punkt $(z,y)$ ein Gegenstück $(-z,y)$ mit demselben Flächenelement. Die beiden Portionen tragen Produkte von entgegengesetzten Vorzeichen. Daher gilt $I_{yz}=0$. Das gleiche gilt für Symmetrie etwa $z$. In beiden Fällen wählen Sie die Schwerachsen entlang der Symmetrieachse und senkrecht zu ihr.
:::

::::teorema{#trasporto-prodotto titolo="Verschiebung des Deviationsmoments"}
Lassen $G=(z_G,y_G)$ der Schwerpunkt des Querschnitts im gegebenen Koordinatensystem sein. Wenn $I_{yz,G}$ das Produkt der Trägheit um parallele Achsen durch $G$ bezeichnet, dann

$$
I_{yz}=I_{yz,G}+Ay_Gz_G.
$$

Der Transfertermin hängt vom Quadranten mit $G$ ab. Für einen zusammengesetzten Abschnitt die Formel separat auf jedes Teil anwenden, wobei alle Schwerpunktkoordinaten im gleichen Rahmen gemessen werden.

:::dimostrazione
Schreiben Sie $y=\eta+y_G$ und $z=\zeta+z_G$, wo $\eta$ und $\zeta$ Schwerpunktbezogenkoordinaten sind. Ihr Produkt enthält vier Terme. Die Integration von $\eta\zeta$ ergibt $I_{yz,G}$. Die Terme $z_G\eta$ und $y_G\zeta$ haben Null-Integrale, weil die Mittel von $\eta$ und $\zeta$ über dem Abschnitt Null sind. Der konstante Begriff $y_Gz_G$ gibt $Ay_Gz_G$ an.
:::
::::

:::esempio{titolo="Vorzeichen des Deviationsmoments eines Winkelprofils"}
Ein Gleichbeinwinkel hat eine Außenbeinlänge von $60\,\mathrm{mm}$ und eine Dicke von $10\,\mathrm{mm}$. Teilen Sie es in ein horizontales Rechteck und den vertikalen Teil darüber. Im Verhältnis zu $G$ liegt der Schwerpunkt des ersten Rechtecks rechts und unten, der zweite links und oben. Jedes Rechteck hat ein Nullzentroidalprodukt der Trägheit. Beide Transferbedingungen sind daher negativ. Bei parallel zu den Beinen verlaufenden Schwerachsen ist das Deviationsmoment des Winkels negativ.

::struttura{riferimento=0 poligoni="0,0 60,0 60,10 10,10 10,60 0,60" tratteggi="0,10 10,10" punti="30,5,G_a,centro;5,35,G_b,centro;18.636,18.636,G,baricentro" frecce="18.636,18.636,74,18.636,z_G;18.636,18.636,18.636,71,y_G" titolo="Schwerpunkte beider Teile in Quadranten mit negativem Koordinatenprodukt"}
:::

## Achsendrehung und Hauptachsen

::::teorema{#rotazione-assi titolo="Flächenträgheitsmoment bezüglich einer gedrehten Achse"}
Betrachten wir ein Schwerpunkt-Koordinatensystem in der $(z,y)$-Ebene. Die $z^\prime$ Achse wird durch Drehen $z$ in Richtung $y$ durch einen Winkel $\theta$ erreicht. Die Koordinaten der Punkte im neuen System sind $y^\prime=y\cos\theta-z\sin\theta$ und $z^\prime=z\cos\theta+y\sin\theta$. Der Trägheitsmoment gegenüber $z^\prime$ ist gültig

$$
I_{z^\prime}
=I_z\cos^2\theta+I_y\sin^2\theta
-2I_{yz}\sin\theta\cos\theta.
$$

Die Formel gibt $I_z$ für $\theta=0$ und $I_y$ für $\theta=90^\circ$. Das Vorzeichen des Kreuzbegriffs hängt sowohl von der Drehrichtung als auch von der Zeichenkonvention für $I_{yz}$ ab.

:::dimostrazione
Die signierte Entfernung von $z^\prime$ ist die Koordinaten $y^\prime$. Die Terme $y^2$ und $z^2$ geben den Momenten $I_z$ und $I_y$ ihren Ausdruck und integrieren sie. Das Produkt $y\cos\theta$ und $-z\sin\theta$ gibt zweimal den Beitrag $-2I_{yz}\sin\theta\cos\theta$. Das gleiche Verfahren, die Integration $y^\prime z^\prime$,

$$
I_{y^\prime z^\prime}
=I_{yz}\cos(2\theta)
+\frac{I_z-I_y}{2}\sin(2\theta).
$$
:::
::::

:::esempio{titolo="Drehung in der Ebene eines Rechtecks"}
Für ein Rechteck von Breite $80\,\mathrm{mm}$ und Höhe $40\,\mathrm{mm}$ macht Symmetrie das Produkt der Trägheit Null. Da $I_y=4I_z$ gibt eine Rotation von $30^\circ$ von $z$ auf $y$ $I_{z^\prime}=\dfrac34 I_z+\dfrac14 I_y=\dfrac74 I_z$. Das Ergebnis ist näher an dem zweiten Moment um die horizontale Achse, weil die Quadrat cosin Gewichte, die Achse Beitrag von drei Vierteln.

::struttura{riferimento=0 poligoni="-40,-20 40,-20 40,20 -40,20" frecce="0,0,57,0,z;0,0,0,34,y;0,0,48,27.713,z′" quote="-40 -20,40 -20,80 mm,8;40 -20,40 20,40 mm,26" titolo="Rechteck mit einer um 30° gegen z geneigten Achse"}
:::

::::teorema{#assi-principali titolo="Hauptachsen und Hauptträgheitsmomente"}
Die **Prinzipialachsen** sind orthogonale Schwerachsen, für die das Produkt der Trägheit verschwindet. Die zweiten Momente um diese beiden Achsen sind die maximalen und minimalen über alle Schwerachsen. Ihre Werte sind

$$
I_{\max,\min}=\frac{I_y+I_z}{2}
\pm\sqrt{\left(\frac{I_y-I_z}{2}\right)^2+I_{yz}^2}.
$$

Um die Richtungen zu finden, lösen $I_{y^\prime z^\prime}=0$ und ersetzen den Winkel in den Ausdruck für $I_{z^\prime}$, um festzustellen, welchen Wert es gibt. Wenn $I_y=I_z$ und $I_{yz}=0$, jedes Paar orthogonale Schwerachsen ist der Haupt-.

:::dimostrazione
Die Rotationsformel in zwei Winkeln umschreiben. Der variable Teil ist eine Kombination aus Sinus und Kosinus von $2\theta$,

$$
I_{z^\prime}-\frac{I_y+I_z}{2}
=\frac{I_z-I_y}{2}\cos(2\theta)-I_{yz}\sin(2\theta).
$$

Das Maximum dieser Kombination ist die Quadratwurzel der Summe der Quadratkoeffizienten. Sein Minimum ist das Negativ dieses Wertes. Wenn die Quadratwurzel positiv ist, unterscheiden sich die beiden Richtungen durch $90^\circ$. Darüber hinaus beträgt die Ableitung in Bezug auf $\theta$ $-2I_{y^\prime z^\prime}$. Das Produkt der Trägheit verschwindet daher genau in die stationären Richtungen.
:::
::::

## Polares Flächenträgheitsmoment und Trägheitsradien

:::definizione{#momento-polare titolo="Polares Flächenträgheitsmoment"}
Der **polare Moment** $I_p$ über den Ursprung ist das Integral der Quadratdistanz vom Ursprung. Da dieser Quadratabstand $y^2+z^2$ beträgt,

$$
I_p=\int_A(y^2+z^2)\,dA=I_y+I_z.
$$

Diese Summe ist invariant, wenn die Achsen um den gleichen Ursprung drehen. Für einen konzentrischen Annulus mit Innenradius $r$ und Außenradius $R$, hat ein dünner Ring mit Radius $\rho$ und Dicke $d\rho$ eine Fläche $2\pi\rho\,d\rho$. Jeder Punkt auf dem Ring ist der gleiche Abstand $\rho$ vom Zentrum. Folgende

$$
I_p=2\pi\int_r^R\rho^3\,d\rho
=\frac{\pi}{2}(R^4-r^4).
$$

Da ein Annulus den gleichen zweiten Moment hat, etwa jeden Durchmesser, $I_y=I_z=\dfrac{I_p}{2}$. Bei kreisförmigen Abschnitten tritt das polare Moment in die Torsionsberechnung ein. Für andere Formen muss die Torsionskonstante aus dem Modell der Torsion Saint-Venant für diesen Querschnitt gewonnen werden.
:::

:::definizione{#raggio-inerzia titolo="Trägheitsradius bezüglich einer Achse"}
Der **radius der Gyration** $\rho_z$ ist der Abstand von der Achse, auf die sich das gesamte Gebiet $A$ konzentrieren konnte, um den gleichen zweiten Moment $I_z$ zu geben. Die Identität $A\rho_z^2=I_z$ ergibt

$$
\rho_z=\sqrt{\frac{I_z}{A}}.
$$

Das Ergebnis ist eine Länge. Die Fläche eines Abschnitts ist für beide Hauptachsen gleich, so dass das kleinere zweite Moment auch dem kleineren Kreisradius entspricht. Wenn die Endbedingungen in beiden Knickebenen gleich sind, ist dies die erste Richtung, die im Kapitel über Stabilität untersucht wird. Wenn sich die Rückhalteeinrichtungen unterscheiden, müssen auch die effektiven Knicklängen in den beiden Ebenen verglichen werden.
:::

## Widerstandsmomente an den Randfasern und Einheitenkontrolle

:::definizione{#modulo-resistente titolo="Elastisches Widerstandsmoment"}
$z_G$ sei eine horizontale Hauptachse. • $c_{\mathrm{sup}}$ und $c_{\mathrm{inf}}$ die positiven Entfernungen der oberen und unteren Beine von dieser Achse. Die beiden **elastischen Widerstandsmomente** sind

$$
W_{\mathrm{sup}}=\frac{I_z}{c_{\mathrm{sup}}},
\qquad
W_{\mathrm{inf}}=\frac{I_z}{c_{\mathrm{inf}}}.
$$

Ist der Abschnitt symmetrisch gegenüber $z_G$, so sind die Lenden gleich weit und die Module identisch. Für einen asymmetrischen Abschnitt hat die weiter Faser den kleineren Widerstandsmoment. Die Flexurformel, die im Kapitel über das Saint-Venant-Problem diskutiert wird, verwendet den Widerstandsmoment für die Faser, die in Betracht gezogen wird. Der Widerstandsmoment wird in $\mathrm{mm^3}$ gemessen, weil er ein zweites Moment in $\mathrm{mm^4}$ ist, geteilt durch eine Entfernung in $\mathrm{mm}$.
:::

:::esempio{titolo="Abstände der beiden Randfasern im T-Querschnitt"}
Für den Abschnitt T mit einer Gesamthöhe von $100\,\mathrm{mm}$ und einem Schwerpunkt in Höhe von $\dfrac{610}{9}\,\mathrm{mm}$, beträgt der Wert $c_{\mathrm{inf}}=\dfrac{610}{9}\,\mathrm{mm}$ und $c_{\mathrm{sup}}=\dfrac{290}{9}\,\mathrm{mm}$. Die gleichen $I_z$ erscheinen in beiden Verhältnissen. Also gilt $\dfrac{W_{\mathrm{sup}}}{W_{\mathrm{inf}}}=\dfrac{61}{29}$. Dieser Vergleich kann gemacht werden, sobald $G$ bekannt ist, bevor der zweite Moment berechnet wird.

::struttura{riferimento=0 poligoni="-10,0 10,0 10,80 50,80 50,100 -50,100 -50,80 -10,80" tratteggi="-54,67.778 54,67.778" punti="0,67.778,G,baricentro" frecce="0,0,68,0,z;0,0,0,114,y" quote="50 67.778,50 100,c_sup,13;50 0,50 67.778,c_inf,13" titolo="Unterschiedliche Abstände der Ränder von der Schwerpunktachse"}
:::

:::osservazione{#scala-sezioni titolo="Ähnlichkeit und Umrechnung von Einheiten"}
Wenn alle linearen Abmessungen eines Abschnitts mit $\lambda>0$ multipliziert werden, wird seine Fläche mit $\lambda^2$ multipliziert. Jeder erste Moment wird mit $\lambda^3$ multipliziert, weil eine Fläche mit einer einzigen Distanzkraft gewichtet wird. Jeder zweite Moment wird mit $\lambda^4$ multipliziert, weil die Entfernung quadratisch ist. Der Widerstandsmoment wird mit $\lambda^3$ multipliziert und der Kreisradius mit $\lambda$. Diese Skalierungsgesetze gelten, wenn entsprechende Achsen in den beiden Geometrien verglichen werden.

Die gleichen Befugnisse regeln die Einheitenumwandlungen. Da $1\,\mathrm{cm}=10\,\mathrm{mm}$, es ist $1\,\mathrm{cm^4}=10^4\,\mathrm{mm^4}$. Zum Beispiel sind $864\,\mathrm{cm^4}$ gleich $8{,}64\cdot10^6\,\mathrm{mm^4}$. Wenn eine Fläche oder Länge mit Abmessungen in Millimetern verwendet werden soll, konvertieren Sie sie vor dem Anwenden des parallelen Achsensatzes. Beide Terme in $I_{z,G}+Ad^2$ werden dann in den gleichen Einheiten ausgedrückt.
:::
