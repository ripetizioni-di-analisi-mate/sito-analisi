---
titolo: "Kräfte, Gewichtskraft, Elastizität und Reibung"
sommario: "Gewichtskraft und Masse, Hookesches Gesetz, Kontaktkräfte, Haft- und Gleitreibung."
---

## Wechselwirkungen und ihre Darstellung

:::definizione{#forza titolo="Kraft als Vektorgröße"}
Eine **Kraft** ist ein Druck oder Zug, den ein Körper auf einen anderen ausübt. Wenn du eine Tür aufdrückst, übt deine Hand eine Kraft auf die Tür aus. Die Erde zieht einen fallengelassenen Stein nach unten und übt damit eine Kraft auf ihn aus. Jede Kraft entsteht durch eine **Wechselwirkung**, also dadurch, dass zwei Körper aufeinander einwirken.

- Die Handkraft an der Tür ist eine **Kontaktkraft**, da sie nur existiert, wenn die Hand die Tür berührt.
- Die Kraft der Erde auf dem Stein ist eine **Kraft in einem Abstand**, weil die Erde den Stein zieht, ohne ihn zu berühren. Der Stein empfängt ihn sogar in einem Vakuum, wo es keine Luft gibt. Selbst ein Magnet zieht eine Schleife an, ohne sie zu berühren.

Kraft ist eine **Vektormenge**, das heißt eine Menge, die durch drei Informationsstücke beschrieben wird. Es wird daher als Pfeil gezeichnet.

- Die **Magnitude** ist der Wert der Kraft, die durch eine Zahl mit ihrer Einheit gegeben wird. In einer Skalenzeichnung ist es die Länge des Pfeils. Wenn $1\,\mathrm{cm}$ auf der Zeichnung $4\,\mathrm N$ steht, ist eine Kraft von $12\,\mathrm N$ ein Pfeil $3\,\mathrm{cm}$ lang.
- Die **Richtung** ist die Linie, entlang der der Pfeil gezeichnet wird, zum Beispiel horizontal oder vertikal. Diese Zeile wird als Wirkungslinie bezeichnet.
- Der **sense** wird durch die Pfeilspitze angezeigt. Auf einer waagrechten Linie befinden sich zwei Sinne, rechts und links.

Von jeder Kraft wird auch gesagt, welcher Körper sie empfängt. Das Design eines einzigen Körpers mit Pfeilen der zu empfangenden Kräfte wird **Kraftdiagramm** genannt. Die Kraft der Hand an der Tür liegt im Portdiagramm. Die Kraft der Tür auf der Hand liegt im Handdiagramm. Im Kapitel über das Gleichgewicht eines starren Körpers wird die Position der Handlungsgerade im Vergleich zum Drehpunkt verwendet, der der Punkt ist, um den der Körper sich dreht, wie das Gelenk einer Tür.

Die **newton** mit Symbol $\mathrm N$ ist die Krafteinheit im Internationalen System (SI), der Satz von Einheiten, die in den Wissenschaften verwendet werden, zu denen auch der Meter und das Kilogramm gehören.

Die **Frühskale** ist das Instrument, das Kräfte misst. Sie enthält eine Feder, und jede Verlängerung der Feder entspricht einem Wert in den auf der Skala markierten Newtons. Die Korrespondenz hält sich im Messbereich des Instruments, d.h. zwischen Null und dem letzten Wert auf der Skala.

Wenn alle Kräfte auf derselben Linie liegen, wird auf dieser Linie ein positiver Sinn gewählt. Die Gerade mit dem gewählten Sinne wird eine Achse genannt und wird durch einen Buchstaben, zum Beispiel $x$, bezeichnet. Die **Komponente** einer Kraft entlang der Achse ist ihre Größe mit dem Zeichen $+$, wenn die Kraft im positiven Richtungssinn zeigt, und mit dem Zeichen $-$, wenn sie in entgegengesetzter Richtung zeigt. Die **resultante** ist die einzige Kraft, die allen Kräften entspricht, die auf den Körper wirken. Sein Bestandteil ist die Summe der Komponenten der einzelnen Kräfte und ist geschrieben $R_x$.
:::

:::esempio{titolo="Zwei Zugkräfte am selben Ring"}
Zwei horizontale Schnüre ziehen einen Ring. Die erste zieht mit $8\,\mathrm N$ nach rechts und die zweite mit $5\,\mathrm N$ nach links. Nehmen Sie positive $x$ nach rechts. Die erste Kraft weist im positiven Richtungssinn auf und hat Komponente $+8\,\mathrm N$. Die zweite Punkte in entgegengesetzter Richtung und hat Komponente $-5\,\mathrm N$. Die Komponente des resultierenden ist ihre Summe.
$$
R_x=8\,\mathrm N-5\,\mathrm N=3\,\mathrm N.
$$
Das positive Vorzeichen zeigt, dass das Ergebnis nach rechts zeigt. Die Summe der Magnituden, $8\,\mathrm N+5\,\mathrm N=13\,\mathrm N$, ergibt sich aus zwei Pulls im gleichen Sinne. In einer Skalenzeichnung hat der Pfeil rechts die Länge $8$ und der Pfeil links die Länge $5$ in den gleichen Zeicheneinheiten.
:::

::grafico{assi=0 uguale=1 vettori="0,0,8,0,8 N;0,0,-5,0,5 N" punti="0,0,pieno,O" xmin=-7 xmax=10 ymin=-1.5 ymax=1.5 titolo="Entgegengesetzte Zugkräfte am Ring O mit Pfeillängen proportional zu ihren Beträgen"}

:::esempio{titolo="Zwei zueinander senkrechte Kräfte"}
Ein Schlitten erhält eine horizontale Kraft des Bauteils $F_x=6\,\mathrm N$ und eine vertikale Kraft des Bauteils $F_y=-8\,\mathrm N$. Die beiden Pfeile sind senkrecht, das heißt, sie bilden einen rechten Winkel. Sie sind die beiden kürzeren Seiten eines rechtwinkligen Dreiecks und das Ergebnis ist seine Hypotenuse. Durch Pythagoras' Satz ist die Größe des resultierenden
$$
R=\sqrt{(6\,\mathrm N)^2+(-8\,\mathrm N)^2}=\sqrt{36+64}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$
:::

:::esempio{titolo="Zwei Wagen und die Systemgrenze"}
Zwei Wagen $A$ und $B$ sind durch eine straffe Schnur verbunden. Die Masse der Schnur ist vernachlässigbar, d.h. eine Masse, die so klein ist, dass ihr Gewicht nicht gezählt wird. Ein Schlepper übt auf $A$ eine Kraft von $14\,\mathrm N$ nach rechts aus. Der Boden übt Widerstandskraft von $2\,\mathrm N$ auf $A$ und $3\,\mathrm N$ auf $B$ aus, beide nach links. Die Schnur zieht $A$ nach links und $B$ nach rechts mit einer Kraft von der gleichen Stärke $T$, die die Spannung genannt wird. Der Abschleppsinn wird als positiv betrachtet. Cart $A$ erhält $+14\,\mathrm N$ vom Zug, $-2\,\mathrm N$ vom Boden und $-T$ vom Saiten, während Cart $B$ $+T$ vom Saiten und $-3\,\mathrm N$ vom Boden erhält. Die Kraftdiagramme der beiden Karren geben daher

$$
R_{A,x}=(14-2)\,\mathrm N-T,\qquad
R_{B,x}=T-3\,\mathrm N.
$$

Das **System** ist die Gruppe der für die Untersuchung ausgewählten Einrichtungen. Wenn das System beide Wagen umfasst, sind die String-Kräfte **innere Kräfte**, weil sie zwischen Teilen des Systems ausgetauscht werden. Die Abschleppung und die Widerstandskräfte des Bodens sind **äußere Kräfte**, weil sie von Körpern stammen, die nicht Teil des Systems sind. Wenn die beiden Ergebniskräfte hinzugefügt werden, werden die Terme $-T$ und $+T$ aufgehoben und die Ergebniszahl der äußeren Kräfte bleibt, $(14-2-3)\,\mathrm N=9\,\mathrm N$ nach rechts. Allein der Ergebnisträger auf einem Wagen benötigt den Wert der Spannung. Wenn ein Sensor $T=6\,\mathrm N$ liest, sind die Ergebnisse $R_{A,x}=12\,\mathrm N-6\,\mathrm N=6\,\mathrm N$ und $R_{B,x}=6\,\mathrm N-3\,\mathrm N=3\,\mathrm N$. Die beiden Zugpfeile wirken auf verschiedene Körper, so dass sie nur zusammengefasst werden, wenn die Systemgrenze beide Körper enthält.
:::

## Gewichtskraft und Masse

:::definizione{#peso titolo="Das lokale Gravitationsfeld"}
Die **Masse** $m$ ist die Menge der Materie in einem Körper. Es wird in Kilogramm gemessen, mit Symbol $\mathrm{kg}$ und bleibt an jedem Ort gleich. Das **Gewicht** ist die Gravitationskraft, mit der der Planet den Körper an dem Ort, an dem er ist, zieht. Das Gewicht wird in Newton gemessen. Er ist vertikal nach unten gerichtet.

Das **Gravitationsfeld** $g$ eines Ortes ist das Gewicht eines Kilogramms an diesem Ort. Es wird in $\mathrm{N/kg}$, gelesen "Neutonen pro Kilogramm" gemessen. In der Nähe der Erdoberfläche ist es etwa $9{,}81\,\mathrm{N/kg}$ wert. Der Wert ist *lokal*, das heißt, er bezieht sich auf einen Ort. In einer Region, die im Vergleich zum Planeten klein ist, ist $g$ ungefähr *einheitlich*, das heißt, sie hat an jedem Punkt den gleichen Wert.

Wiegt ein Kilogramm $g$ Newtons, so wiegt $m$ Kilogramm $m$ mal so viel. Die Größe des Gewichts ist daher das Produkt der Masse und des Feldes.
$$
P=mg.
$$
Für einen Körper von $2\,\mathrm{kg}$ Masse, mit $g=10\,\mathrm{N/kg}$, ergibt sich $P=2\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=20\,\mathrm N$. Da $\mathrm{kg}\cdot\mathrm{N/kg}=\mathrm N$ ist das Produkt eine Kraft. Die gleiche Formel gibt die Masse, $m=\dfrac{P}{g}$, und das Feld, $g=\dfrac{P}{m}$. Ein Körper wiegt $60\,\mathrm N$, wo $g=10\,\mathrm{N/kg}$ Masse $\dfrac{60\,\mathrm N}{10\,\mathrm{N/kg}}=6\,\mathrm{kg}$ hat.

Der Wert $10\,\mathrm{N/kg}$ ist eine Annäherung von $9{,}81\,\mathrm{N/kg}$, die in vielen Übungen verwendet wird. Berechnungen verwenden den im Text angegebenen oder gemessenen Wert.
:::

:::esempio{titolo="Dieselbe Masse an zwei Orten"}
Eine Probe, das heißt ein Objekt, das für eine Messung verwendet wird, hat eine Masse von $3\,\mathrm{kg}$. Auf der Erde wiegt $g=10\,\mathrm{N/kg}$, sie wiegt $3\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=30\,\mathrm N$. Wo $g=4\,\mathrm{N/kg}$ wiegt $3\,\mathrm{kg}\cdot4\,\mathrm{N/kg}=12\,\mathrm N$. Die Masse ist an den beiden Stellen gleich, so dass das Verhältnis der Gewichte dem Verhältnis der Feldwerte entspricht.
$$
\frac{12\,\mathrm N}{30\,\mathrm N}=\frac{2}{5},\qquad
\frac{4\,\mathrm{N/kg}}{10\,\mathrm{N/kg}}=\frac{2}{5}.
$$
Eine zweigeschossige Waage vergleicht die Gewichte von zwei Körpern an einem Ort. Im Verhältnis der beiden Gewichte erscheint das Feld $g$ sowohl im Zähler als auch im Nenner und löscht ab, so dass das Gleichgewicht die Massen vergleicht und an jedem Ort das gleiche Ergebnis ergibt. Ein neutronischer Messstand zeigt die Kraft, die ihn ausdehnt.
:::

::grafico{f="10*x;4*x" nomi="m (kg),P (N)" punti="3,30,pieno,A;3,12,pieno,B" xmin=0 xmax=5 ymin=0 ymax=55 titolo="Gewichtskraft als Funktion der Masse an zwei Orten. Bei 3 kg liest man in A 30 N und in B 12 N ab"}

:::esempio{titolo="Die Feldstärke bei verschobenem Nullpunkt abschätzen"}
Der Federkraftmesser in diesem Beispiel, ohne Last, liest einen Wert $b$, der sich von Null unterscheidet, der Nullversatz genannt wird und zu jeder Messung hinzugefügt wird. Die Lesart $P_\mathrm{lett}$ ist daher die Summe des Gewichts $gm$ und des Offsets.
$$
P_\mathrm{lett}=gm+b.
$$
Mit Massen von $0{,}50\,\mathrm{kg}$ und $1{,}50\,\mathrm{kg}$, die jeweils einzeln aufgehängt werden, werden $7\,\mathrm N$ bzw. $17\,\mathrm N$ gelesen. Der Offset ist in beiden Versuchen gleich, also ist die Zunahme der Ablese allein das Gewicht der hinzugefügten Masse. Das Feld wird durch die Teilung der Änderung des Lesens durch die hinzugefügte Masse gewonnen.

$$
g=\frac{17-7}{1{,}50-0{,}50}\,\mathrm{N/kg}=\frac{10}{1{,}00}\,\mathrm{N/kg}=10\,\mathrm{N/kg}.
$$

Bei der ersten Prüfung ist das Gewicht $0{,}50\,\mathrm{kg}\cdot10\,\mathrm{N/kg}=5\,\mathrm N$. Der Offset ist der Unterschied zwischen Lesen und Gewicht, also $b=7\,\mathrm N-5\,\mathrm N=2\,\mathrm N$.

In der Grafik ist die Lesart eine Gerade. Die **Slope** einer Geraden ist die Erhöhung der Menge auf der vertikalen Achse für jede zusätzliche Einheit auf der horizontalen Achse. Hier ist die Steigung $10\,\mathrm{N/kg}$ und misst das Feld. Das **Intercept** ist der Wert, der bei $m=0$ gelesen wird. Hier ist es $2\,\mathrm N$ und misst das Instrument Offset. Die Aufteilung der ersten Messwert auf die Masse ergibt $\dfrac{7\,\mathrm N}{0{,}50\,\mathrm{kg}}=14\,\mathrm{N/kg}$, ein Wert, der sowohl das Feld als auch die Abweichung enthält.

::grafico{f="10*x+2;10*x" nomi="m (kg),P (N)" punti="0,2,pieno;0.5,7,pieno,A;1.5,17,pieno,B" legenda="\text{Anzeigewert};\text{Gewichtskraft}" xmin=0 xmax=2 ymin=0 ymax=24 titolo="Die Abweichung von 2 N verschiebt die Gerade nach oben und lässt ihre Steigung unverändert."}
:::

## Federn und hookesches Gesetz

::::teorema{#hooke titolo="Kraft proportional zur Verformung"}
Das **Hooke-Gesetz** gibt die Kraft, die eine gezogene oder komprimierte Feder auf das ausübt, was sie verformt. Es sind drei Mengen erforderlich.

- Die **entlastete Länge** $L_0$ ist die Länge der Feder, wenn keine Kraft sie zieht oder komprimiert. Es wird auch die natürliche Länge oder die Länge in Ruhe genannt.
- $L$ ist die Länge der Feder unter Last, das heißt, eine Kraft verformt sie.
- Die **Verformung** ist der Unterschied $x=L-L_0$. Es ist positiv, wenn die Feder verlängert und negativ ist, wenn sie komprimiert wird.

Die Feder, die als vorgespannt betrachtet wird, hat keine Vorspannung, d.h. sie übt keine Kraft bei ihrer entladenen Länge aus.

Ein Ende der Feder ist fixiert und das andere frei zu bewegen. Die Achse ist in dem Sinne ausgerichtet, in dem das bewegte Ende sich bewegt, wenn sich die Feder ausdehnt. Der **lineare elastische Bereich** ist das Verformungsintervall, in dem die Kraft direkt proportional zur Verformung ist, d.h. sie verdoppelt sich, wenn sich die Verformung verdoppelt. In diesem Bereich hat die elastische Kraft am beweglichen Ende die Komponente $F_{e,x}$ und die Magnitude $F_e$, die durch
$$
F_{e,x}=-kx,\qquad F_e=k\lvert x\rvert,
$$
mit $k>0$ in $\mathrm{N/m}$. Das Subskript $e$ steht für elastisches. Das Symbol $\lvert x\rvert$ ist der Betrag von $x$, d.h. die Zahl $x$ ohne sein Zeichen. Die Konstante $k$ wird als **Federkonstante** oder **Stiffness** bezeichnet und gibt die Anzahl der Newtons an, die benötigt werden, um die Feder um einen Meter zu verformen.

Das Minuszeichen zeigt, dass die Kraft den Sinn gegenüber der Verformung hat. Wenn $x>0$, die Feder zieht sich in Richtung seiner natürlichen Länge. Wenn $x<0$, drückt es auf seine natürliche Länge. Aus diesem Grund wird die elastische Kraft auch als Wiederherstellungskraft bezeichnet.

Die Größe gibt die Verformung, $\lvert x\rvert=\dfrac{F_e}{k}$, und die Konstante, $k=\dfrac{F_e}{\lvert x\rvert}$. Eine Feder mit $k=200\,\mathrm{N/m}$ gezogen mit $10\,\mathrm N$ verlängert sich um $\dfrac{10\,\mathrm N}{200\,\mathrm{N/m}}=0{,}05\,\mathrm m$.

Die Beziehung ist ein empirisches Modell, das heißt ein Gesetz, das aus Messungen gewonnen wird. Sein Gültigkeitsbereich ist für das Frühjahr festgelegt, das untersucht wird. Über die **elastische Grenze** hinaus bleibt die Feder, sobald er freigegeben ist, länger als zuvor und das Gesetz beschreibt ihn nicht mehr. Eine ideale Feder ist eine Feder von vernachlässigbarer Masse, die genau dem Gesetz folgt.

:::dimostrazione
Messungen im linearen Bereich zeigen, dass der Betrag der Kraft direkt proportional zur Größe der Verformung ist. Das Verhältnis der beiden Größen ist daher eine positive Konstante $k$ und $F_e=k\lvert x\rvert$.

Positiv $x$ wurde zur Erweiterung gewählt. Wenn $x>0$, die Feder das Ende nach hinten zieht, so zeigt die Kraft im negativen Richtungssinn und seine Komponente ist $-k\lvert x\rvert=-kx$. Wenn $x<0$, die Feder drückt das Ende nach vorne, so die Kraft zeigt im positiven Richtungssinn und seine Komponente ist $+k\lvert x\rvert$. Da $x<0$ $\lvert x\rvert=-x$ wert ist, ist auch hier $-kx$.
:::
::::

:::esempio{titolo="Dehnung, Stauchung und Skala"}
Betrachten Sie eine Feder mit $L_0=12\,\mathrm{cm}$ und $k=100\,\mathrm{N/m}$. Die Konstante wird in Newton pro Meter ausgedrückt, so dass die Verformung in Metern vor dem Produkt mit $k$ ausgedrückt wird, wissend, dass $1\,\mathrm{cm}=0{,}01\,\mathrm m$.

Der Federbereich ist auf $15\,\mathrm{cm}$ gestreckt und hat eine Verformung von $x=15\,\mathrm{cm}-12\,\mathrm{cm}=3\,\mathrm{cm}=0{,}03\,\mathrm m$. Die Komponente der Kraft ist
$$
F_{e,x}=-100\,\mathrm{N/m}\cdot0{,}03\,\mathrm m=-3\,\mathrm N.
$$
Die Feder zieht im negativen Richtungssinn.

Durchfluss bei $10\,\mathrm{cm}$, ist komprimiert und hat Verformung $x=10\,\mathrm{cm}-12\,\mathrm{cm}=-2\,\mathrm{cm}=-0{,}02\,\mathrm m$. Die Komponente der Kraft ist
$$
F_{e,x}=-100\,\mathrm{N/m}\cdot(-0{,}02\,\mathrm m)=+2\,\mathrm N.
$$
Die Feder drückt im positiven Richtungssinn.

Im Graphen ist die Verformung in Zentimetern. Eine Konstante von $100\,\mathrm{N/m}$ entspricht $1\,\mathrm N$ pro Zentimeter, denn ein Meter enthält $100$ Zentimeter.
:::

::grafico{f="-x" nomi="x (cm),Fₑ (N)" punti="-2,2,pieno,C;3,-3,pieno,A" xmin=-4 xmax=5 ymin=-5 ymax=5 titolo="Federkraftkomponente für k gleich 100 N/m. C steht für die Stauchung und A für die Dehnung"}

:::osservazione{titolo="Zwei gespannte Federn an beiden Seiten eines Rings"}
Ein Ring wird nach links durch eine Feder von Steifigkeit $k_\mathrm s$ gezogen und nach rechts durch eine Steifigkeit $k_\mathrm d$. Die Fußsohlen $\mathrm s$ und $\mathrm d$ Sie sind links und rechts. Beide Federn sind verlängert. An der Gleichgewichtsposition ist der Ring in Ruhe und die beiden Seilspannungen haben die gleiche Stärke $T_0$.

Der Ring wird durch $u$ nach rechts verschoben. Die linke Feder erstreckt sich um weitere $u$, so dass ihre Spannung um $k_\mathrm s u$ steigt. Die rechte Feder verkürzt sich um $u$, so dass ihre Spannung um $k_\mathrm d u$ abnimmt.

Für $T_0=6\,\mathrm N$, $k_\mathrm s=100\,\mathrm{N/m}$, $k_\mathrm d=300\,\mathrm{N/m}$ und $u=0{,}01\,\mathrm m$ sind die Module der beiden Abschnitte:
$$
T_\mathrm s=6\,\mathrm N+100\,\mathrm{N/m}\cdot0{,}01\,\mathrm m=7\,\mathrm N,\qquad
T_\mathrm d=6\,\mathrm N-300\,\mathrm{N/m}\cdot0{,}01\,\mathrm m=3\,\mathrm N.
$$
Mit dem positiven Sinn nach rechts ist die Komponente der Gesamtkraft $3\,\mathrm N-7\,\mathrm N=-4\,\mathrm N$. Der $4\,\mathrm N$ resultierende Punkt zeigt nach links, also in Richtung Startposition.

In Buchstaben, wenn beide Federn gestreckt bleiben und in ihren linearen Bereichen, ergibt die gleiche Berechnung

$$
F_x=(T_0-k_\mathrm d u)-(T_0+k_\mathrm s u)
=-(k_\mathrm s+k_\mathrm d)u.
$$

Die beiden Steifigkeiten fügen hinzu, wie bei zwei Federn nebeneinander zwischen den gleichen Stützen (Federn parallel), die sich um die gleiche Menge $x$ ausdehnen und im gleichen Sinne ziehen.

::grafico{curve="t,6+t,0,2;t,6-3*t,0,2" nomi="u (cm),T (N)" punti="0,6,pieno;1,7,pieno,A;1,3,pieno,B" legenda="T_\mathrm s;T_\mathrm d" xmin=0 xmax=2.35 ymin=0 ymax=9 titolo="Beim Verschieben des Rings nimmt die linke Zugkraft zu und die rechte ab. A und B zeigen die Beträge nach 1 cm."}
:::

## Federn vergleichen und kalibrieren

:::osservazione{#taratura titolo="Steigung im Kraft-Dehnungs-Diagramm"}
**Kalibrierung** Eine Feder bedeutet, dass ihre konstante $k$ aus Messungen und ihre unbelastete Länge auch bei Bedarf erhalten. Die Wertepaare, die Ausdehnung und die Kraft werden auf einem Graphen gemessen und abgebildet, wobei die Verlängerung $x$ auf der horizontalen Achse und die Stärke $F$ der Kraft auf der vertikalen Achse zu sehen sind.

Für $x\geq 0$ und innerhalb des linearen Bereichs ist der Graph eine Gerade durch den Ursprung, weil $F=kx$ und die Kraft bei $x=0$ Null ist. Das Verhältnis $\dfrac{F}{x}$ der vertikalen und horizontalen Koordinaten hat den gleichen Wert $k$ an jedem Punkt mit $x\ne0$.

Zwei Punkte geben **die Steigung** der Linie,
$$
k=\frac{\Delta F}{\Delta x}.
$$
Der griechische Buchstabe $\Delta$, "delta" bedeutet einen Unterschied zwischen zwei Werten derselben Menge. Eine Kraft, die von $4\,\mathrm N$ bis $10\,\mathrm N$ reicht, hat zum Beispiel $\Delta F=10\,\mathrm N-4\,\mathrm N=6\,\mathrm N$.

Die **Lösung** eines Instruments ist der kleinste Unterschied, den es unterscheidet. Ein kleiner Lesefehler wirkt sich weniger auf die Steigung aus, wenn die beiden Punkte voneinander abweichen, d. h. wenn die gemessenen Abweichungen größer sind als die Auflösung.

Wenn die horizontale Achse die Länge $L$ anstelle der Verlängerung zeigt, liest das Gesetz $F=k(L-L_0)$ für $L\geq L_0$. Die Steigung ist noch $k$. Die Gerade entspricht der horizontalen Achse am Punkt $L=L_0$, da die Kraft bei der entladenen Länge gleich Null ist.

Die Konstante $k$ misst Steifigkeit. Die steifste Feder verformt sich weniger.

Wenn die Ausdehnung auf dem Graphen in Zentimetern liegt, ist die Steigung in $\mathrm{N/cm}$. Da $1\,\mathrm{cm}=0{,}01\,\mathrm m$, eine Steigung von $2\,\mathrm{N/cm}$ ist $\dfrac{2\,\mathrm N}{0{,}01\,\mathrm m}=200\,\mathrm{N/m}$.
:::

:::esempio{titolo="Kalibrierung ohne direkte Messung der Ruhelänge"}
Eine Feder hat eine Länge von $14\,\mathrm{cm}$, wenn die Traktion $4\,\mathrm N$, und $17\,\mathrm{cm}$ bis $10\,\mathrm N$. Beide Messwerte liegen im linearen Bereich.

Die Kraft steigt um $10\,\mathrm N-4\,\mathrm N=6\,\mathrm N$, während die Länge um $17\,\mathrm{cm}-14\,\mathrm{cm}=3\,\mathrm{cm}=0{,}03\,\mathrm m$ erhöht wird. Die Konstante ist die Steigung.
$$
k=\frac{6\,\mathrm N}{0{,}03\,\mathrm m}=200\,\mathrm{N/m}.
$$
Unter $4\,\mathrm N$ ist die Verformung
$$
x=\frac{4\,\mathrm N}{200\,\mathrm{N/m}}=0{,}02\,\mathrm m=2\,\mathrm{cm}.
$$
Die natürliche Länge ist daher $14\,\mathrm{cm}-2\,\mathrm{cm}=12\,\mathrm{cm}$.

Die zweite Messwert überprüft den Wert. A $17\,\mathrm{cm}$ ist $17\,\mathrm{cm}-12\,\mathrm{cm}=5\,\mathrm{cm}=0{,}05\,\mathrm m$, also $0{,}05\,\mathrm m\cdot200\,\mathrm{N/m}=10\,\mathrm N$, das ist der gemessene Zug.
:::

::grafico{f="2*(x-12)" nomi="L (cm),F (N)" punti="12,0,pieno,O;14,4,pieno,A;17,10,pieno,B" xmin=12 xmax=18 ymin=0 ymax=13 titolo="Kalibrierung anhand der Messpunkte A und B. Die unbelastete Länge liest man am Schnittpunkt O mit der waagerechten Achse ab"}

:::attenzione
Die Konstante, die von zwei Punkten gefunden wird, ist die Steigung der Sekante, das heißt, der Geraden durch diese beiden Punkte. Um das Modell auf andere Lasten auszudehnen, werden weitere Messungen mit derselben Linie innerhalb der Auflösung des Instruments überprüft.

A $2\,\mathrm{cm}$ und $4\,\mathrm{cm}$ werden $6\,\mathrm N$ bzw. $12\,\mathrm N$-Zeilen gemessen. Die Steigung ist $\dfrac{12\,\mathrm N-6\,\mathrm N}{4\,\mathrm{cm}-2\,\mathrm{cm}}=3\,\mathrm{N/cm}$. Dieses Modell sieht bei $6\,\mathrm{cm}$ eine Zugkraft von $3\,\mathrm{N/cm}\cdot6\,\mathrm{cm}=18\,\mathrm N$ vor. Das Instrument, das eine Auflösung von $0{,}1\,\mathrm N$ hat, liest $15\,\mathrm N$. Eine Lektüre ist mit einer Vorhersage vereinbar, wenn der Unterschied den Fehler des Instruments nicht übersteigt. Hier ist der Unterschied $3\,\mathrm N$, dreißigmal so hoch, dass die Messwert mit der Vorhersage unvereinbar ist. A $6\,\mathrm{cm}$ die Feder ist aus der linearen Strecke.

Wenn die Feder am Ende der Prüfung wieder ihre natürliche Länge zurückgewinnt, ist die gemessene Verformung reversibel. Die Wiedereinziehung der natürlichen Länge allein stellt keine Verhältnismäßigkeit dar.

::grafico{f="3*x" nomi="x (cm),F (N)" punti="2,6,pieno;4,12,pieno;6,15,pieno,M;6,18,vuoto,R" legenda="\text{lineares Modell}" xmin=0 xmax=7 ymin=0 ymax=23 titolo="M ist der Messwert bei 6 cm. R ist die Vorhersage durch Verlängerung der Geraden durch die ersten beiden Messpunkte."}
:::

## Normalkraft und Seilkraft

:::definizione{#contatto titolo="Zwangskräfte"}
Ein **Schritt** ist ein Objekt, das einen Körper bestimmte Bewegungen verhindert. Ein Tisch verhindert, dass das Buch unten liegt. Ein gestrecktes Seil verhindert, dass der gebundene Körper sich von ihm entfernt.

Die **Normalkraft** ist der Bestandteil der Kontaktkraft senkrecht zur Oberfläche. Normal bedeutet senkrecht. Auf einem horizontalen Tisch ist er senkrecht und nach oben gerichtet. Auf der schiefen Ebene ist es senkrecht zur schiefen Ebene.

Bei einem nicht klebenden Kontakt, also einem ohne Kleber oder Magnete, drückt die Oberfläche den Körper nach außen und hält ihn nicht zurück. Die Normalkraft hat also die Stärke $N\geq0$, wobei das Symbol $\geq$ "größer oder gleich" steht.

Der kursive Buchstabe $N$ bezeichnet die Größenordnung der Normalkraft. Der aufrechte Buchstabe $\mathrm N$, geschrieben nach einer Zahl, ist das Symbol des Newtons. Beide erscheinen im Ausdruck $N=35\,\mathrm N$.

Eine **ideale Schnur** hat eine vernachlässigbare Masse und dehnt sich nicht aus. Wenn sie straff ist, übt sie eine Zugkraft entlang der Schnur aus, vom Körper aus in Richtung des Punktes, an dem die Schnur fixiert ist. Die Größe dieser Kraft wird **tension** genannt und als $T$ bezeichnet. Ein Seil, das nicht angespannt ist, hat keine Spannung.

Ein Körper, der fest steht, ist in **Gleichgewicht**, und das Ergebnis der Kräfte, die er erhält, ist nichts. Bei vertikalen Kräften wird der Aufwärtssinn als positiv genommen und die Summe der Komponenten gleich Null gesetzt. Es gibt drei Fälle, die für ein Gewicht $P=50\,\mathrm N$ in Ruhe auf einer horizontalen Tabelle berechnet werden.

- Das Objekt erhält nur sein Gewicht und die Normalkraft. Das Gleichgewicht gibt $N-P=0$, also $N=P=50\,\mathrm N$.
- Ein Seil zieht ihn mit einer Spannung von $T=20\,\mathrm N$ nach oben. Das Gleichgewicht gibt $N+T-P=0$, so dass die Normalkraft auf $N=P-T=30\,\mathrm N$ sinkt. Die Formel hält so lange, wie dieser Wert positiv ist.
- Ein vertikaler Schub nach unten des Betrags $S=10\,\mathrm N$ wird dem Gewicht hinzugefügt. Das Gleichgewicht gibt $N-P-S=0$, also $N=P+S=60\,\mathrm N$.

Die Gleichungen verwenden die Komponenten von *all* der vertikalen Kräfte auf dem ausgewählten Körper.
:::

:::esempio{titolo="Wenn das Seil einen Teil der Last trägt"}
Eine stillstehende Kiste wiegt $60\,\mathrm N$. Eine vertikale Schnur übt auf dem Gehäuse eine Spannung von $25\,\mathrm N$ nach oben aus. Die Kiste ist in Ruhe, so dass, mit nach oben als positiv, die Summe der Komponenten ist Null.
$$
N+25\,\mathrm N-60\,\mathrm N=0,
$$
$N=60\,\mathrm N-25\,\mathrm N=35\,\mathrm N$. Der Tisch trägt $35\,\mathrm N$ der Last und die Schnur $25\,\mathrm N$.

Bei einer Spannung von $60\,\mathrm N$ erreicht die Normalkraft Null, weil $60\,\mathrm N-60\,\mathrm N=0$. Bei einer größeren Spannung, zum Beispiel $70\,\mathrm N$, würde die gleiche Gleichung $N=-10\,\mathrm N$ ergeben. Ein Tisch ohne Beitritt übt keine normale negative, so dass die Kasse über die Schwelle von $60\,\mathrm N$ nicht stehen bleibt und sich erhebt.
:::

::grafico{linee="0,60 60,0" nomi="T (N),N (N)" punti="0,60,pieno;25,35,pieno,A;60,0,pieno,B" xmin=0 xmax=70 ymin=0 ymax=65 titolo="Normalkraft einer ruhenden Kiste mit einer Gewichtskraft von 60 N. In B trägt das Seil die gesamte Last. Hier endet der Gleichgewichtsbereich mit Auflage."}

:::esempio{titolo="Die Anzeige unter zwei Kisten"}
Eine Box mit einem Gewicht von $40\,\mathrm N$ ruht auf einer horizontalen Plattform. Die Plattform ist eine Skala, die zeigt, die Normalkraft es ausübt, $N_\mathrm{base}$. Eine zweite Box mit einem Gewicht von $18\,\mathrm N$ ist übereinander gesäumt und ein Seil zieht es mit $6\,\mathrm N$ senkrecht nach oben. Die normale zwischen den beiden Boxen ist mit $N_\mathrm{tra}$. Der positive Sinn ist nach oben.

Das Gleichgewicht der oberen Box ergibt $N_\mathrm{tra}+6\,\mathrm N-18\,\mathrm N=0$, so
$$
N_\mathrm{tra}=18\,\mathrm N-6\,\mathrm N=12\,\mathrm N.
$$
Für das System der beiden Boxen ist die Kontaktkraft zwischen ihnen intern. Die äußeren Kräfte sind die Normalkraft der Plattform, die Spannung und die beiden Gewichte. Das Gleichgewicht gibt $N_\mathrm{base}+6\,\mathrm N-40\,\mathrm N-18\,\mathrm N=0$. Die Abziehung der Spannung von der Summe der Gewichte gibt die Last auf der Plattform.

$$
N_\mathrm{base}=(40+18-6)\,\mathrm N=52\,\mathrm N.
$$

Das Ergebnis wird allein auf der unteren Box geprüft, die ihr eigenes Gewicht von $40\,\mathrm N$ und $12\,\mathrm N$ erhält, mit dem die obere Box darauf drückt. Die Summe $40\,\mathrm N+12\,\mathrm N=52\,\mathrm N$ ist die Plattformlesung.

Bei jeder Spannung $T$ ergeben die gleichen Berechnungen $N_\mathrm{tra}=18\,\mathrm N-T$ und $N_\mathrm{base}=58\,\mathrm N-T$, die die beiden Geraden im Graphen sind. Wird die Spannung auf $18\,\mathrm N$ erhöht, fällt die Kraft zwischen den Boxen auf Null. In diesem Moment unterstützt die Plattform nur die untere Box und liest $40\,\mathrm N$. Die Geraden gelten bis zu diesem Schwellenwert, über den sich die obere Box hebt.

::grafico{f="58-x;18-x" nomi="T (N),N (N)" punti="6,52,pieno,A;6,12,pieno,B;18,40,pieno;18,0,pieno" legenda="N_\mathrm{base};N_\mathrm{tra}" xmin=0 xmax=18 ymin=0 ymax=63 titolo="Die Normalkräfte nehmen mit zunehmender Zugkraft nach oben ab. Ihre Differenz ist die Gewichtskraft der unteren Kiste von 40 N."}
:::

## Haft- und Gleitreibung

:::definizione{#attrito titolo="Tatsächliche Reibungskraft und Haftreibungsgrenze"}
Die **strahlende Reibung** ist die Komponente der Kontaktkraft parallel zur Oberfläche. Hier rutschen bedeutet, die Oberfläche entlang zu reiben. Eine Oberfläche mit Reibung wird als rau und eine Oberfläche ohne Reibung als glatt bezeichnet.

Die Kontaktkraft hat daher zwei einander senkrechte Komponenten, die Normalkraft und die Reibung. Seine Größe wird mit Pythagoras' Theorem erreicht. Bei einer Normalkraft von $12\,\mathrm N$ und einer Reibung von $5\,\mathrm N$ ist die Größe $\sqrt{12^2+5^2}\,\mathrm N=\sqrt{169}\,\mathrm N=13\,\mathrm N$.

Die **Haftreibung** ist die Reibung, die wirkt, wenn die Oberflächen nicht aufeinander fließen. Das Gefühl der Haftreibung ist gegen die Tendenz zu rutschen, das heißt, zu dem Sinne, in dem der Körper rutschen würde, wenn Reibung fehlt.

Im Modell **Coulomb reibungs**, einer vereinfachten Beschreibung der Reibung, erfüllt die Stärke $f_s$ der Haftreibung
$$
0\leq f_s\leq\mu_s N.
$$
$N$ ist hier die Größe der Normalkraft und $\mu_s$ ist der **Haftreibungskoeffizient**. Der griechische Buchstabe $\mu$ wird als "mu" gelesen und das Unterskript $s$ steht für statisch. Der Koeffizient ist eine Zahl, die von den Materialien der beiden Oberflächen abhängt. Es hat keine Einheiten, weil es ein Verhältnis von zwei Kräften ist. Das Modell setzt keine Obergrenze für den Koeffizienten, der für einige Materialpaare größer als $1$ ist.

Das Produkt $\mu_sN$ ist die **statische Grenze**, das heißt die maximale Haftreibung. Die Verteilung der Grenze durch die Normalkraft gibt den Koeffizienten wieder.

Der tatsächliche Wert der Haftreibung wird aus dem Gleichgewicht der tangentiellen Komponenten, d. h. der parallel zur Oberfläche verlaufenden, gewonnen. Der Körper ist in Ruhe, also ist ihre Summe Null. Der tatsächliche Wert entspricht der Grenze $\mu_sN$ nur an der **-Schwellenschwelle**, was die Situation ist, in der der Körper gleich mit dem Gleiten beginnt. Wenn das Gleichgewicht eine Reibung über der Grenze erfordert, kann der Körper nicht in Ruhe bleiben und es gleitet.

Wenn die Oberflächen relativ zueinander gleiten, wirkt **Gleitreibung**. Das Modell gibt seine Größe,
$$
f_d=\mu_d N,
$$
wobei $\mu_d$ der Gleitreibungskoeffizient ist, der auch keine Einheiten hat. Für die häufigsten Paarung von Materialien $\mu_d$ ist kleiner als $\mu_s$. Die Normalkraft $N$ wird aus dem Gleichgewicht der vertikalen Kräfte gewonnen. Ein Gehäuse mit einem Gewicht von $100\,\mathrm N$ nach oben durch ein vertikales Seil mit $20\,\mathrm N$ gezogen hat $N=80\,\mathrm N$. Mit $\mu_d=0{,}5$ ist die Gleitreibung $0{,}5\cdot80\,\mathrm N=40\,\mathrm N$.

Im Coulomb-Modell hängen die statischen Grenzen und die Gleitreibung nur vom Koeffizienten und der Normalkraft ab, so dass sie bei einer Änderung der Flächebereichs gleich bleiben. Gleitreibung bleibt auch bei wechselnder Gleitgeschwindigkeit gleich.

Das Gefühl der Gleitreibung ist gegen die relative Gleitgeschwindigkeit, die die Geschwindigkeit des Körpers gemessen relativ zu der Oberfläche, die er auf gleitet. Ein Förderband bewegt sich nach rechts auf $3$ Meter pro Sekunde und ein Paket, das gerade auf dem Band ruht, bewegt sich vom Boden aus auf $1$ Meter pro Sekunde. Im Verhältnis zum Gürtel gleitet das Paket nach links, so dass die Reibung des Gurtes auf dem Paket nach rechts zeigt, im gleichen Sinne wie die Bewegung des Gurtes im Verhältnis zum Boden. Wichtig ist die Bewegung des Körpers *relativ zum Gürtel*.
:::

:::esempio{titolo="Haft- und Gleitreibung messen"}
Ein Block hat $N=40\,\mathrm N$, $\mu_s=0{,}4$ und $\mu_d=0{,}25$. Die statische Grenze ist
$$
\mu_sN=0{,}4\cdot40\,\mathrm N=16\,\mathrm N.
$$
Eine horizontale Zugkraft von $6\,\mathrm N$ erfordert für das Gleichgewicht eine Haftreibung von $6\,\mathrm N$ in entgegengesetzter Richtung. Dieser Wert liegt unter der Grenze, der Block bleibt also im Ruhezustand und die tatsächliche Reibung ist $6\,\mathrm N$.

Der Zug wird quasi statisch erhöht, das heißt, so langsam, dass der Block in jedem Augenblick im Gleichgewicht ist. Die Reibung hat immer die gleiche Größenordnung wie die Zugkraft, bis zu $16\,\mathrm N$ (Punkt $B$ im Diagramm).

Wenn der Block relativ zur Oberfläche gleitet, ergibt das Modell eine Gleitreibung von
$$
\mu_dN=0{,}25\cdot40\,\mathrm N=10\,\mathrm N.
$$
Der Wert von $10\,\mathrm N$ wird gemessen, während der Block gleitet. Der Wert von $16\,\mathrm N$ wird kurz vor dem Gleiten gemessen.
:::

::grafico{f="x" nomi="F (N),fₛ (N)" punti="6,6,pieno,A;16,16,pieno,B" xmin=0 xmax=16 ymin=0 ymax=18 titolo="Haftreibung des Blocks bei einer Normalkraft von 40 N. B markiert die Grenze von 16 N"}

:::esempio{titolo="Ein Intervall zulässiger Kräfte"}
Auf einem Block wirkt eine Feder, die mit $10\,\mathrm N$ nach links zieht. Ein horizontales Seil zieht nach rechts mit einstellbarer Kraft $F$. Die Haftreibungsgrenze am Kontakt ist $4\,\mathrm N$. Es sind die Werte von $F$ erforderlich, für die der Block in Ruhe bleibt.

Rechts wird positiv aufgenommen und $f_x$ bezeichnet den Bestandteil der Reibung. Die Summe der horizontalen Komponenten ist Null, d.h. $F-10\,\mathrm N+f_x=0$. Die für die Ruhe erforderliche Reibungskomponente ist daher $f_x=10\,\mathrm N-F$.

Die Größe der Reibung überschreitet nicht die Grenze, also $\lvert f_x\rvert\leq4\,\mathrm N$, d.h. $f_x$ liegt zwischen $-4\,\mathrm N$ und $+4\,\mathrm N$. Die beiden Bedingungen halten zusammen.

$$
\begin{cases}
10\,\mathrm N-F\leq4\,\mathrm N\\
10\,\mathrm N-F\geq-4\,\mathrm N
\end{cases}
$$

Die erste Bedingung gibt $F\geq6\,\mathrm N$ und die zweite $F\leq14\,\mathrm N$. Der Block bleibt in Ruhe für

$$
6\,\mathrm N\leq F\leq14\,\mathrm N.
$$

A $F=10\,\mathrm N$ Die Reibung ist also null. An der unteren Grenze, $F=6\,\mathrm N$, ist das Bauteil $f_x=+4\,\mathrm N$ und Reibungskräfte nach rechts, weil die Feder vorherrscht und der Block neigt dazu, nach links zu rutschen. An der oberen Grenze, $F=14\,\mathrm N$, ist das Bauteil $f_x=-4\,\mathrm N$ und Reibung Punkte nach links, weil das Seil herrscht und der Block neigt dazu, nach rechts zu rutschen. Reibung kehrt um, weil sie der Tendenz entgegensteht, zu rutschen.

::grafico{f="10-x" nomi="F (N),fₓ (N)" segmenti="6,-5,6,4;14,-4,14,5" punti="6,4,pieno,A;10,0,pieno;14,-4,pieno,B" xmin=4 xmax=16 ymin=-6 ymax=6 titolo="Die für den Ruhezustand erforderliche Reibungskraft. Nur der Abschnitt zwischen A und B ist zulässig."}
:::

## Ein Modell richtig anwenden

:::osservazione{#modelli titolo="Physikalische Annahmen und Kontrollen"}
Ein **Modell** ist eine vereinfachte Beschreibung eines Phänomens, das unter bestimmten Bedingungen, wie diese Annahmen, gilt. Um das Gesetz zu wählen, wird zuerst die Wechselwirkung hinter der Kraft identifiziert.

- Für Gewicht wird $P=mg$ mit dem Feld $g$ des Standorts verwendet.
- Für eine Feder wird $F_e=k\lvert x\rvert$ mit einer Verformung im linearen Bereich verwendet.
- Für einen Kontakt wird die Normalkraft aus dem Gleichgewicht gewonnen und ihr zulässiger Sinn überprüft, d.h., das Ergebnis ist $N\geq0$.
- Für Reibung wird entschieden, ob die Oberflächen relativ zueinander stehen bleiben oder rutschen.

Das gleiche Objekt hat sein Gewicht, seine Normalkraft und Reibung in einem Diagramm, weil es Kräfte von verschiedenen Körpern empfängt.

Kontrollgeräte helfen, ein falsches Modell oder eine falsche Konvertierung zu erkennen. In $F=kx$ muss das Ergebnis in Newtons sein, so dass $k$ und $x$ mit derselben Längeneinheit ausgedrückt werden müssen. Mit $k$ in $\mathrm{N/m}$ und $x$ in Metern geben die Einheiten $\mathrm{N/m}\cdot\mathrm m=\mathrm N$.

Das Zeichen zu überprüfen ist eine separate Operation. Eine elastische Kraft mit negativem Bestandteil ist physisch korrekt, wie die $-3\,\mathrm N$ Komponente der gestreckten Feder. Eine normale negative für eine einfache Unterstützung, wie $N=-10\,\mathrm N$, zeigt, dass das mit diesem Kontakt vermutete Gleichgewicht nicht zulässig ist.
:::

:::attenzione
Maximale und tatsächliche Haftreibung fallen nur an der Gleitschwelle zusammen. Mit $\mu_s N=16\,\mathrm N$ und einem horizontalen Zug von $6\,\mathrm N$, würde die Reibung von $16\,\mathrm N$ eine resultierende Kraft von $16\,\mathrm N-6\,\mathrm N=10\,\mathrm N$ gegenüber dem Zug hinterlassen, und der stationäre Block würde rückwärts zu bewegen beginnen. Das Gleichgewicht erfordert stattdessen $6\,\mathrm N$ Reibungen.
:::
