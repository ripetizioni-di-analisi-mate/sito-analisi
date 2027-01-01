---
titolo: "Vektoren und grundlegende Kräfte"
sommario: "Skalare und vektorielle Größen, Vektorsummen und -komponenten, Kraftmessung, Gewichtskraft und Federkraft."
---

## Skalare und vektorielle Größen

:::definizione{#scalari-e-vettori titolo="Skalare und Vektoren"}
Um die Masse eines Gegenstands anzugeben, genügen ein Zahlenwert und seine Einheit, zum Beispiel $2\,\mathrm{kg}$. Bei einer Verschiebung muss man zusätzlich angeben, entlang welcher Geraden und in welche Richtung sie erfolgt. Eine Bewegung um $3\,\mathrm{m}$ nach Osten führt zu einer anderen Position als eine Bewegung um $3\,\mathrm{m}$ nach Westen.

Eine Größe **skalieren** wird durch eine Zahl und ihre Maßeinheit beschrieben. Masse, Dauer und Temperatur sind Skalar. Eine **vettoriale Größe** wird durch einen Betrag, eine Richtung und eine Verse beschrieben und folgt den Regeln für die Summe der Vektoren. Verdrängung und Kraft sind Vektorgrößen.

Die Unterscheidung legt fest, welche Informationen zur Beschreibung einer Situation verwendet werden. Zu sagen, dass ein Seil eine Kraft von $10\,\mathrm{N}$ ausübt, gibt der Betrag der Kraft an; seine Beschreibung wird durch die Ausrichtung des Seils und durch die Seite, auf der er zieht, ergänzt.
:::

:::definizione{#modulo-direzione-verso titolo="Betrag, Richtung und Orientierung"}
Ein Pfeil stellt einen **Vektor** dar. Die Linie, entlang der der Pfeil liegt, gibt seine Richtung, und die Pfeilspitze zeigt seinen Sinn. Die **magnitude** ist der nichtnegative Wert der mit ihrer Einheit ausgedrückten Menge.

Das Symbol $\vec{A}$ bezeichnet den Vektor, und $A$ bezeichnet seine Größe. Ein horizontaler Pfeil nach rechts und ein nach links gerichteter Pfeil haben die gleiche Richtung und entgegengesetzte Richtungssinne. Ein vertikaler Pfeil hat eine andere Richtung.

Um den Vektor zu zeichnen, wählen wir eine Skala. Wenn $1\,\mathrm{cm}$ $2\,\mathrm{N}$ repräsentiert, dann wird eine Kraft von $6\,\mathrm{N}$ als Pfeil $3\,\mathrm{cm}$ lang gezeichnet. Die Länge auf der Seite stellt daher eine Kraft dar, und die Kraft selbst wird in Newton gemessen.

::grafico{vettori="0,1,3,1,A;3,-1,0,-1,B" assi=0 uguale=1 xmin=-1 xmax=5 ymin=-2 ymax=3 titolo="Zwei gleich lange waagerechte Vektoren mit entgegengesetzten Richtungen."}
:::

## Vektoren entlang einer Geraden

:::definizione{#componente-su-un-asse titolo="Komponente entlang einer Achse"}
Um mit parallelen Vektoren zu arbeiten, wählen wir eine Achse, das heißt eine Gerade mit Ursprung und einer positiven Richtung. Die **Komponente** $A_x$ ist die signierte Nummer, die den Vektor entlang dieser Achse beschreibt und dieselbe Einheit wie der Vektor hat.

Wenn die positive Richtung rechts ist, hat einen Betrag $5\,\mathrm{m}$ Vektor nach rechts $A_x=+5\,\mathrm{m}$. Ein Vektor mit dem Betrag $5\,\mathrm{m}$ nach links hat $A_x=-5\,\mathrm{m}$. Der Betrag beträgt $5\,\mathrm{m}$ in beiden Fällen; das Vorzeichen der Komponente ermöglicht es, die Verse zu unterscheiden.

Der **opposit-Vektor** von $\vec{A}$, der mit $-\vec{A}$ bezeichnet wird, hat die gleiche Betrag und Richtung und den entgegengesetzten Sinn. Wenn $A_x=-5\,\mathrm{m}$, die Komponente des entgegengesetzten Vektors $+5\,\mathrm{m}$ ist.
:::

:::teorema{#somma-collineare titolo="Summe kollinearer Vektoren"}
Zwei Vektoren sind **kollinear**, wenn beide parallel zur gleichen Linie sind. Wenn wir eine Achse parallel zu ihnen wählen, entspricht die Komponente ihrer Summe der Summe ihrer signierten Komponenten:
$$
R_x=A_x+B_x.
$$
Das Symbol $\vec{R}$ bezeichnet die Vektorsumme. Seine Größe ist $R=|R_x|$, wo der Betrag jedes negative Vorzeichen entfernt. Das Vorzeichen $R_x$ sagt uns, welche Richtung der Vektor zeigt.

Zwei Verschiebungen von $4\,\mathrm{m}$ und $3\,\mathrm{m}$, beide nach rechts, geben $R_x=4+3=7\,\mathrm{m}$. Wenn die zweite Verschiebung links ist, ergibt sich $R_x=4-3=1\,\mathrm{m}$. Im zweiten Fall liegt der letzte Punkt $1\,\mathrm{m}$ rechts vom Ausgangspunkt.
:::

:::attenzione{titolo="Betrag und Komponente"}
Die Größe eines Vektors ist nicht negativ. Für zwei Kräfte von $2\,\mathrm{N}$ nach rechts und $7\,\mathrm{N}$ nach links, wobei die positive Richtung der Achse nach rechts zu nehmen, gibt
$$
R_x=2\,\mathrm{N}-7\,\mathrm{N}=-5\,\mathrm{N}.
$$
Das Ergebnis hat also die Magnitude $5\,\mathrm{N}$ und Punkte übrig. Der Wert $-5\,\mathrm{N}$ ist seine Komponente, während seine Größe positiv ist.
:::

## Addition in der Ebene

:::definizione{#somma-punta-coda titolo="Spitze-an-Schaft-Regel"}
Zwei aufeinanderfolgende Verschiebungen können unterschiedliche Richtungen haben. Um die Gesamtverschiebung zu bestimmen, zeichnet man den zweiten Vektor so, dass er an der Spitze des ersten beginnt. Die **Vektorsumme** ist der Pfeil vom Anfangspunkt des ersten Vektors bis zur Spitze des zweiten.

Diese Konstruktion wird als die **tip-to-tail Regel** bezeichnet. Einen Vektor zu bewegen, um die Summe zu konstruieren, bewahrt seine Größe, Richtung und Richtungssinn. Die gleiche Regel kann verwendet werden, um drei oder mehr Vektoren hinzuzufügen, indem sie einen nach dem anderen platzieren.

Ein Pfad, der $3\,\mathrm{m}$ östlich und dann $4\,\mathrm{m}$ nördlich verläuft, endet nordöstlich des Ausgangspunktes. Die zurückgelegte Entfernung beträgt $7\,\mathrm{m}$, während die Länge des Pfeils von Anfang bis Ende $5\,\mathrm{m}$ beträgt. Die beiden Größen beschreiben verschiedene Aspekte des Weges.

::grafico{vettori="0,0,3,0,A;3,0,3,4,B;0,0,3,4,R" uguale=1 xmin=-1 xmax=5 ymin=-1 ymax=6 nomi="est,nord" titolo="Summe einer Verschiebung um $3\,\mathrm{m}$ nach Osten und einer um $4\,\mathrm{m}$ nach Norden. Jede Achseneinheit entspricht $1\,\mathrm{m}$."}
:::

::::teorema{#somma-perpendicolare titolo="Summe zueinander senkrechter Vektoren"}
Wenn zwei Vektoren senkrecht sind, d.h. sie bilden einen rechten Winkel, wird die Größe ihrer Summe durch
$$
R=\sqrt{A^2+B^2}.
$$
Die Hauptwurzel einer nichtnegativen Zahl ist die nichtnegative Zahl, die, wenn sie mit sich selbst multipliziert wird, die ursprüngliche Zahl gibt. Zum Beispiel $\sqrt{25}=5$, weil $5\cdot5=25$.

Diese Beziehung gibt die Größe der Summe aus nur den Größen der beiden senkrechten Vektoren. Für $A=6\,\mathrm{m}$ und $B=8\,\mathrm{m}$ erhalten wir $R=10\,\mathrm{m}$.

:::dimostrazione
Wenden Sie den Pythagoreensatz auf das Dreieck an, das mit der Tip-to-tail-Regel gebildet wird. Die beiden senkrechten Vektoren sind die Beine, und die Vektorsumme ist die Hypotenuse. Daher gilt
$$
R^2=A^2+B^2.
$$
Da die Größe nicht negativ ist, gibt die Quadratwurzel die angegebene Beziehung an.
:::
::::

## Die Komponenten eines Vektors

:::definizione{#componenti-nel-piano titolo="Kartesische Komponenten"}
Wählen Sie in der Ebene zwei senkrechte Achsen, $x$ und $y$. Der Pfeil, der einen Vektor darstellt, kann durch Hinzufügen eines Pfeiles parallel zur $x$-Achse und eines Pfeiles parallel zur $y$-Achse konstruiert werden. Ihre jeweiligen signierten Komponenten sind mit $A_x$ und $A_y$ gekennzeichnet.

Wenn $\vec{A}$ vom Ursprung zum Punkt mit Koordinaten $(3\,\mathrm{m},4\,\mathrm{m})$ verläuft, sind seine Komponenten $A_x=3\,\mathrm{m}$ und $A_y=4\,\mathrm{m}$. Durch das Pythagorean Theorem, seine Größe ist $5\,\mathrm{m}$. Wenn der Endpunkt eine negative horizontale Koordinaten hat, ist $A_x$ ebenfalls negativ.

Die Komponenten beschreiben, auf welche Weise der Vektor punktet, ohne dass eine Winkelmessung erforderlich ist. $A_x=-3\,\mathrm{m}$ und $A_y=4\,\mathrm{m}$ zeigen zum Beispiel einen Pfeil nach oben und nach links.

::grafico{vettori="0,0,-3,4,A;0,0,-3,0,Ax;0,0,0,4,Ay" segmenti="-3,0,-3,4;0,4,-3,4" uguale=1 xmin=-5 xmax=2 ymin=-1 ymax=6 titolo="Vektor mit den Komponenten $A_x=-3\,\mathrm{m}$ und $A_y=4\,\mathrm{m}$. Die Projektionen bestimmen beide Komponenten."}
:::

:::teorema{#somma-per-componenti titolo="Addition mithilfe der Komponenten"}
Um zwei Vektoren in der Ebene hinzuzufügen, fügen Sie ihre Komponenten getrennt entlang jeder Achse hinzu:
$$
R_x=A_x+B_x,
\qquad
R_y=A_y+B_y.
$$
Die Größenordnung der Summe ist daher
$$
R=\sqrt{R_x^2+R_y^2}.
$$
Die Komponentenpaare $(2,1)$ und $(1,3)$ in Metern geben $(3,4)$, so dass die Größe der Summe $5\,\mathrm{m}$ ist. Jede Zutat umfasst Komponenten entlang der gleichen Achse und derselben physikalischen Menge.
:::

## Kräfte und ihre Messung

:::definizione{#forza titolo="Kraft"}
Eine **Force** beschreibt eine Interaktion zwischen Körpern, die die Bewegung verändern oder sie verändern kann. Eine Hand übt eine Kraft auf die ausstreckende Feder aus; die Erde übt eine Kraft auf einem Objekt aus, auch ohne mit ihm in Berührung zu sein.

Kraft ist eine Vektorgröße. Die Einheit im Internationalen Einheitensystem ist die Newton, mit Symbol $\mathrm{N}$. Um eine Kraft zu beschreiben, geben Sie ihre Größe, Richtung, Sinn und den Körper an, auf den sie wirkt. Wenn die Größe des Körpers zählt, geben Sie auch den Punkt der Anwendung an. Ein Druck in der Nähe eines Türscharniers hat eine andere Wirkung auf die Drehung der Tür als der gleiche Druck am Griff.

Im **Punkt Teilchen** Modell werden die Abmessungen des Körpers für das Problem vernachlässigt, das untersucht wird. Die Kräfte auf dem Teilchen addieren sich als Vektoren, und ihre Summe wird **resultant** genannt. Zwei Kräfte, die an derselben Stelle wirken, eine von $8\,\mathrm{N}$ nach rechts und eine von $3\,\mathrm{N}$ nach links, haben eine Folge von $5\,\mathrm{N}$ nach rechts.
:::

:::definizione{#dinamometro titolo="Kraftmesser"}
Das **Dynamometer** ist ein Werkzeug zur Messung des Kraftbetrags. Eine Federwaage bezieht die Verformung einer Feder mit einer Skala in Newtons. Das Instrument wird durch Vergleich seiner Messwerte mit bekannten Kräften kalibriert.

Wenn $2\,\mathrm{N}$ und $3\,\mathrm{N}$ Es gibt fünf gleiche Intervalle, jeder Intervall entspricht $0{,}2\,\mathrm{N}$. Ein Index auf der zweiten Markierung nach $2\,\mathrm{N}$ bedeutet dann $2{,}4\,\mathrm{N}$. Die Messung ist immer noch eine Messung mit Unsicherheit, wie im Kapitel über Messungen diskutiert.

Die Skala hat einen Volumenstrom, d. h. einen messbaren Höchstwert. Ein Leistungsprüfstand mit $5\,\mathrm{N}$ Durchflussmengen liefert Messwerte innerhalb dieses Bereichs; eine höhere Kraft erfordert ein Instrument mit angemessener Durchflussmenge.
:::

## Masse und Gewichtskraft

:::definizione{#massa-e-peso titolo="Masse und Gewichtskraft"}
Die **Masse** $m$ ist eine Eigenschaft des Körpers und wird in Kilogramm gemessen. Die **Stärke des Gewichts** $\vec{P}$ ist die Gravitationskraft, die die Erde auf den Körper ausübt. In der Nähe der Erdoberfläche ist es entlang der senkrechten nach unten gerichtet.

Die Größe des Gewichts wird durch
$$
P=mg,
$$
wobei $g$ die lokale Beschleunigung aufgrund der Schwerkraft ist. In der Nähe der Erdoberfläche wird hier $g=9{,}81\,\mathrm{m/s^2}$ verwendet, was $9{,}81\,\mathrm{N/kg}$ entspricht. Die Bedeutung der Beschleunigung wird im Kapitel über Beschleunigung und freier Fall diskutiert.

Für eine Masse von $2\,\mathrm{kg}$ wird $P=19{,}62\,\mathrm{N}$ erreicht. Die Beziehung gibt auch die Masse aus einem bekannten Gewicht durch Division durch $g$. Für die gleiche Masse ergibt ein anderer Wert von $g$ an einem anderen Ort ein anderes Gewicht.
:::

:::esempio{titolo="Dieselbe Masse an zwei Orten"}
Ein Körper hat eine Masse von $5\,\mathrm{kg}$. An einem Ort mit $g=10\,\mathrm{N/kg}$ ist das Gewicht $50\,\mathrm{N}$; in einem anderen, mit $g=2\,\mathrm{N/kg}$, das Gewicht $10\,\mathrm{N}$. Die Masse bleibt $5\,\mathrm{kg}$. Ändert die Schwerkraft, die auf den Körper ausgeübt wird, weil sie den Wert von $g$ ändert.
:::

## Die Federkraft

:::definizione{#allungamento titolo="Dehnung einer Feder"}
Die **Passlänge** $\ell_0$ ist die Länge der Feder, wenn sie verformt ist. Wenn seine Länge auf $\ell$ ändert, ist seine Verlängerung
$$
\Delta\ell=\ell-\ell_0.
$$
Das Symbol $\Delta$, das als Delta gelesen wird, bezeichnet eine Veränderung. Eine lange Feder mit $12\,\mathrm{cm}$ Ruhe, die auf $15\,\mathrm{cm}$, hat eine Verlängerung $3\,\mathrm{cm}$, d.h. $0{,}03\,\mathrm{m}$. Endlänge und Verlängerung sind zwei verschiedene Messungen.
:::

:::teorema{#legge-di-hooke titolo="Hookesches Gesetz"}
Für eine Feder, die **Hookes Gesetz** befolgt, innerhalb des Bereichs, in dem die Verformung elastisch und proportional zur Kraft ist, ist die Größe der Federkraft
$$
F_e=k\,\Delta\ell
$$
bei einer Dehnung. Die **konstante elastische** $k$ ist positiv und wird in $\mathrm{N/m}$ gemessen. Die Federkraft neigt dazu, sie wieder in die Ruhezeit zu bringen; wird das Ende nach rechts verschoben, indem eine Feder nach links gestreckt wird, so ist die elastische Kraft am Ende nach links.

Das Gesetz basiert auf Experimenten und hält innerhalb des beschriebenen Bereichs. Für $k=100\,\mathrm{N/m}$ und $\Delta\ell=0{,}02\,\mathrm{m}$ Das Formular ist $2\,\mathrm{N}$. Durch Verdoppelung der Verlängerung auf $0{,}04\,\mathrm{m}$, bis das Gesetz gültig bleibt, wird die Kraft zu $4\,\mathrm{N}$.

::grafico{f="0.1*x" xmin=0 xmax=60 ymin=0 ymax=7 nomi="Δℓ,F" legenda=0 titolo="Feder mit $k=100\,\mathrm{N/m}$. Die Dehnung ist in Millimetern und die Kraft in Newton angegeben. Dabei entsprechen $20\,\mathrm{mm}$ dem Wert $2\,\mathrm{N}$."}
:::

:::osservazione{#formule-inverse-hooke titolo="Federkonstante und Dehnung"}
Das gleiche Gesetz kann verwendet werden, um eine andere Menge als Kraft zu finden. Auf beiden Seiten durch $k$ teilen
$$
\Delta\ell=\frac{F_e}{k}.
$$
Wenn eine positive Verlängerung bekannt ist, teilt sie durch sie
$$
k=\frac{F_e}{\Delta\ell}.
$$
Eine elastische Kraft des Betrags $3\,\mathrm{N}$, die mit einer Dehnung von $0{,}015\,\mathrm{m}$ verbunden ist, entspricht $k=200\,\mathrm{N/m}$. Für die gleiche Verlängerung übt eine Feder mit einer größeren Federkonstante eine größere Kraft aus. Dieser Vergleich gilt, wenn beide Federn innerhalb des Bereichs liegen, in dem das Gesetz gilt.
:::
