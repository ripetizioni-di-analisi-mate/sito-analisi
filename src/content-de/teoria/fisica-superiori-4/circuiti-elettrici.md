---
titolo: "Stromkreise und Kirchhoff’sche Regeln"
sommario: "Schaltpläne lesen, Strom- und Spannungsrichtungen festlegen und Änderungen nach dem Umschalten einer RC-Schaltung erkennen."
---

## Knoten, Zweige und ideale Bauteile

:::definizione{#nodi-rami titolo="Einen Schaltplan lesen"}
Ein **Knoten** umfasst alle Punkte, die durch ideale Leitungen ohne dazwischengeschaltete Bauteile verbunden sind. Da an einer idealen Leitung keine Spannung abfällt, haben alle Punkte eines Knotens dasselbe Potenzial. Ein **Zweig** verbindet zwei Knoten und kann mehrere Bauteile enthalten. Eine **Masche** ist ein geschlossener Weg entlang der Zweige.

Um zwei Widerstände parallel zu identifizieren, folgen Sie den Drähten von beiden Enden. Wenn jedes Terminal des ersten Widerstandes einen Knoten mit dem entsprechenden Terminal des zweiten teilt, haben die beiden Widerstände den gleichen potenziellen Unterschied über sie. Um Serienwiderstände zu identifizieren, untersuchen Sie die Verbindung zwischen ihnen. Wenn sich nur diese beiden Widerstände an diesem Punkt treffen, tritt der gesamte Strom, der den ersten verlässt, in den zweiten ein.
:::

:::osservazione
Eine ideale Quelle hält einen potentiellen Unterschied $\mathcal E$ über seine Terminals, genannt **Elektromotorkraft**. Er wird in Volt gemessen und stellt die pro Stückladung gelieferte Energie dar. Die längere Platte des Batteriesymbols markiert seine positive Klemme. Wenn die Batterie allein einen resistiven Stromkreis versorgt, fließt der konventionelle Strom von seinem positiven Terminal zu seinem negativen Terminal durch den externen Stromkreis.

Für einen Zweig, in dem die Richtung unsicher ist, wählen Sie einen Referenzpfeil, bevor Sie die Gleichungen schreiben. Ein Wert wie $I=-0{,}40\,\mathrm A$ stellt einen Modulstrom $0{,}40\,\mathrm A$ dar, der in der entgegengesetzten Richtung zu diesem Pfeil verläuft.
:::

:::attenzione
Zwei Widerstände mit einem gemeinsamen Punkt sind nicht in Reihe, wenn ein dritter Zweig an diesem Punkt verbunden ist. Wenn $3\,\mathrm A$ im ersten Widerstand fließt und $2\,\mathrm A$ durch den dritten Zweig geht, trägt der zweite Widerstand $3\,\mathrm A-2\,\mathrm A=1\,\mathrm A$. Die beiden Ströme sind unterschiedlich, so dass die Serienregel nicht gilt.
:::

## Widerstände in Reihe

:::richiamo{titolo="Ohmsches Gesetz"}
Wenn ein Widerstand $R$ den Strom $I$ trägt, ist der potentielle Unterschied über ihn $\Delta V=IR$. Siehe das Thema über aktuelle und Ohms Gesetze.
:::

::::teorema{#serie titolo="Gleicher Strom und Addition der Spannungen"}
Widerstände in Reihe tragen den gleichen Strom, weil kein Strom die Zwischenverbindungen durch andere Zweige verlässt. Der **gleichwertige Widerstand** ist der Widerstand eines einzelnen Widerstandes, der den gleichen Strom wie die gesamte Serie bei gleicher Spannung zeichnen würde.
$$
R_{\mathrm{eq}}=R_1+R_2+\cdots.
$$

:::dimostrazione
Für zwei Widerstände ist die Spannung über die Serie hinweg die Summe der beiden Tropfen. Da der Strom üblich ist, gibt Ohm's Gesetz
$$
\begin{aligned}
\Delta V &= \Delta V_1+\Delta V_2 \\[6pt]
&= IR_1+IR_2 \\[6pt]
&= I(R_1+R_2).
\end{aligned}
$$
Für einen einzelnen Widerstand ist dieselbe Beziehung $\Delta V=IR_{\mathrm{eq}}$. Der Koeffizient von $I$ ist daher $R_1+R_2$.
:::
::::

:::esempio{titolo="Spannungsabfälle entlang einer Reihenschaltung"}
Im Diagramm hält die Batterie $12\,\mathrm V$ über die Serie hinweg. Da $R_{\mathrm{eq}}=4\,\Omega+8\,\Omega=12\,\Omega$ tragen beide Widerstände
$$
I=\frac{12\,\mathrm V}{12\,\Omega}=1\,\mathrm A.
$$
Der Tropfen über den ersten Widerstand ist $1\,\mathrm A\cdot4\,\Omega=4\,\mathrm V$. Auf der anderen Seite ist es $1\,\mathrm A\cdot8\,\Omega=8\,\mathrm V$. Ausgehend von dem negativen Terminal bei $0\,\mathrm V$ steigt das Potential auf $12\,\mathrm V$ über die Batterie, fällt auf $8\,\mathrm V$ zwischen den Widerständen und kehrt auf $0\,\mathrm V$ zurück.

::schema{riferimento=0 linee="0,1.48 0,3 1.4,3;2.8,3 4.2,3;5.6,3 7,3 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;1.4,2.72 2.8,2.72 2.8,3.28 1.4,3.28 1.4,2.72;4.2,2.72 5.6,2.72 5.6,3.28 4.2,3.28 4.2,2.72" frecce="0.8,3.85,2.2,3.85,I" etichette="0.9,1.32,12 V;2.1,2.25,4 Ω;4.9,2.25,8 Ω" titolo="In der Masche fließt der Strom durch beide Widerstände"}
:::

:::esempio{titolo="Von jedem Widerstand aufgenommene Leistung"}
In der $4\,\Omega$ und $8\,\Omega$ Serie Kombination mit $1\,\mathrm A$, die Leistung durch einen Widerstand verteilt ist $P=I^2R$. Die erste absorbiert $(1\,\mathrm A)^2\cdot4\,\Omega=4\,\mathrm W$ und die zweite $(1\,\mathrm A)^2\cdot8\,\Omega=8\,\mathrm W$. Da der Strom gleich ist, ist die Leistung proportional zum Widerstand. Die Summe $12\,\mathrm W$ entspricht der von der Batterie gelieferten Leistung, $12\,\mathrm V\cdot1\,\mathrm A$.
:::

:::teorema{#partitore titolo="Spannungsteiler"}
Zwei Reihenwiderstände, die über eine Spannung $\Delta V_{\mathrm{tot}}$ verbunden sind, tragen $I=\dfrac{\Delta V_{\mathrm{tot}}}{R_1+R_2}$. Die Substitution in $\Delta V_1=IR_1$ gibt
$$
\Delta V_1=\Delta V_{\mathrm{tot}}\frac{R_1}{R_1+R_2}.
$$
Der Bruch der Spannung über $R_1$ entspricht seinem Bruchteil des Gesamtwiderstandes. Für $R_1=2\,\mathrm{k\Omega}$, $R_2=3\,\mathrm{k\Omega}$ und $\Delta V_{\mathrm{tot}}=10\,\mathrm V$ beträgt die Zahl $\Delta V_1=10\,\mathrm V\cdot\dfrac{2}{5}=4\,\mathrm V$.
:::

:::attenzione
Eine Last, die über $R_1$ verbunden ist, ändert den Trenner. Wenn die Last $2\,\mathrm{k\Omega}$ beträgt, ist die Parallele $1\,\mathrm{k\Omega}$ und die Spannung auf diese Gruppe $10\,\mathrm V\cdot\dfrac{1}{1+3}=2{,}5\,\mathrm V$. Die Spannung über die Last wird daher mit dem Ersatzwiderstand der Parallelkombination ermittelt.
:::

## Parallel geschaltete Widerstände

::::teorema{#parallelo titolo="Gleiche Spannung und Addition der Ströme"}
Jeder Zweig einer parallelen Kombination beginnt am gleichen Knoten und endet am gleichen Knoten. Da jeder Knoten ein einziges Potential hat, haben die Widerstände die gleiche Spannung $\Delta V$ über sie. Am Knoten, an dem sich der Strom teilt, ist der Gesamtstrom die Summe der Zweigströme.
$$
\frac{1}{R_{\mathrm{eq}}}=\frac{1}{R_1}+\frac{1}{R_2}+\cdots.
$$

:::dimostrazione
Für zwei Zweige, Ohms Gesetz gibt
$$
I_{\mathrm{tot}}=\frac{\Delta V}{R_1}+\frac{\Delta V}{R_2}
=\Delta V\left(\frac{1}{R_1}+\frac{1}{R_2}\right).
$$
Der einzelne Ersatzwiderstand trägt den gleichen Strom für einen gegebenen $\Delta V$. Der Koeffizient von $\Delta V$ ist daher $\dfrac{1}{R_{\mathrm{eq}}}$. Für zwei Widerstände kann dies auch als $R_{\mathrm{eq}}=\dfrac{R_1R_2}{R_1+R_2}$ geschrieben werden.
:::
::::

:::esempio{titolo="Wie sich der Strom aufteilt"}
In der parallelen Kombination von $R_1=6\,\Omega$ und $R_2=3\,\Omega$ hält der Akku $V_A-V_B=12\,\mathrm V$ über beide Äste hinweg. Der $6\,\Omega$ Ast trägt $2\,\mathrm A$, also der Ast mit der Hälfte des Widerstands trägt das Doppelte des Stroms, $4\,\mathrm A$. Insgesamt liefert der Akku $6\,\mathrm A$, was $R_{\mathrm{eq}}=\dfrac{12\,\mathrm V}{6\,\mathrm A}=2\,\Omega$ ergibt.

::schema{riferimento=0 linee="0,1.48 0,3 6,3 6,2.12;6,0.88 6,0 0,0 0,1.16;3,3 3,2.12;3,0.88 3,0;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;2.73,0.88 3.27,0.88 3.27,2.12 2.73,2.12 2.73,0.88;5.73,0.88 6.27,0.88 6.27,2.12 5.73,2.12 5.73,0.88" punti="3,3,A,pieno;3,0,B,pieno" frecce="3.92,2.16,3.92,0.83,I_1;6.95,2.16,6.95,0.83,I_2" etichette="0.9,1.32,12 V;2.13,1.51,6 Ω;5.06,1.51,3 Ω" titolo="Die beiden Widerstände sind an dieselben Knoten A und B angeschlossen"}
:::

:::osservazione
Der Ersatzwiderstand einer parallelen Kombination positiver Widerstände ist kleiner als der kleinste Astwiderstand. Ein Zweig hinzuzufügen erhöht den Gesamtstrom bei einer festen Spannung. In einer Serie-Parallel-Schaltung kann ein Ersatzwiderstand verwendet werden, um den mitgelieferten Strom zu finden, und dann wird das Originaldiagramm wieder verwendet. Wenn sich die $2\,\Omega$ parallele Kombination beispielsweise in Reihe mit einem $4\,\Omega$-Widerstand über $18\,\mathrm V$ befindet, ist der Serienstrom $3\,\mathrm A$. Die Spannung über die parallele Kombination beträgt $3\,\mathrm A\cdot2\,\Omega=6\,\mathrm V$, so dass die $6\,\Omega$ und $3\,\Omega$ Äste $1\,\mathrm A$ bzw. $2\,\mathrm A$ tragen.
:::

::::teorema{#partitore-corrente titolo="Stromteiler"}
Zwei Widerstände $R_1$ und $R_2$ parallel, tragen insgesamt die aktuellen $I_{\mathrm{tot}}$, die Ströme
$$
I_1=I_{\mathrm{tot}}\frac{R_2}{R_1+R_2},
\qquad
I_2=I_{\mathrm{tot}}\frac{R_1}{R_1+R_2}.
$$
Der Zweig mit dem kleineren Widerstand trägt den größeren Strom. Die Formeln teilen einen bekannten Strom, ohne die Spannung der Parallelkombination zu berechnen.

:::dimostrazione
Die beiden Äste haben die gleiche Spannung $\Delta V$ und $\Delta V=I_{\mathrm{tot}}R_{\mathrm{eq}}$ mit $R_{\mathrm{eq}}=\dfrac{R_1R_2}{R_1+R_2}$. Ohm's Gesetz auf die erste Zweig gibt
$$
\begin{aligned}
I_1 &= \frac{\Delta V}{R_1} \\[6pt]
&= \frac{I_{\mathrm{tot}}}{R_1}\cdot\frac{R_1R_2}{R_1+R_2} \\[6pt]
&= I_{\mathrm{tot}}\frac{R_2}{R_1+R_2}.
\end{aligned}
$$
Der Austausch $R_1$ und $R_2$ gibt der Strom $I_2$.
:::
::::

:::esempio{titolo="Auf zwei Zweige verteilter Strom"}
Ein Strom von $6\,\mathrm A$ kommt an einen Knoten und teilt sich zwischen $R_1=6\,\Omega$ und $R_2=3\,\Omega$. Es ist $I_1=6\,\mathrm A\cdot\dfrac{3}{9}=2\,\mathrm A$ und $I_2=6\,\mathrm A\cdot\dfrac{6}{9}=4\,\mathrm A$. Die Spannung über die parallele Kombination beträgt $6\,\mathrm A\cdot2\,\Omega=12\,\mathrm V$, und $\dfrac{12\,\mathrm V}{6\,\Omega}=2\,\mathrm A$ bestätigt den ersten Strom.
:::

:::attenzione
Nach der Summe $\dfrac{1}{R_1}+\dfrac{1}{R_2}$ muss das Ergebnis noch umgekehrt werden, um den Ersatzwiderstand zu erhalten. Für $6\,\Omega$ und $3\,\Omega$ haben wir $\dfrac{1}{6}+\dfrac{1}{3}=\dfrac{1}{2}\,\Omega^{-1}$, also $R_{\mathrm{eq}}=2\,\Omega$. Der Wert $0{,}5$, der ohne Umkehrung erzielt wurde, wäre eine Leitung in combins und nicht eine Festigkeit.
:::

## Kirchhoffsche Regeln

:::teorema{#kirchhoff titolo="Ladungs- und Energieerhaltung"}
Das **Knotengesetz** drückt die Aufbewahrung der Ladung aus. An einem Knoten im Schaltungsmodell, wo sich die Ladung nicht ansammelt, entspricht die Summe der Ströme, die eintreffen, der Summe der Ströme, die gehen. Wenn $2\,\mathrm A$ und $3\,\mathrm A$ einreisen und ein Zweig $1\,\mathrm A$ ausführt, führt der andere Zweig $2\,\mathrm A+3\,\mathrm A-1\,\mathrm A=4\,\mathrm A$ aus.

Das **Maschengesetz** sagt, dass die algebraische Summe der Potentialschwankungen auf einem geschlossenen Pfad Null ist, wenn der konzentrierte Kreislauf keinen variablen magnetischen Strom ankettet. Beim Überqueren eines Widerstandes in Bezugsrichtung $I$ schreiben Sie $-RI$. In die entgegengesetzte Richtung, schreiben Sie $+RI$. Die Überquerung einer idealen Quelle von seinem negativen Terminal zu seinem positiven Terminal trägt $+\mathcal E$. Die umgekehrte Traversale trägt $-\mathcal E$ bei.
:::

:::esempio{titolo="Zwei gegeneinander geschaltete Spannungsquellen"}
Nehmen Sie das Traversal von dem Negativ zu dem positiven Terminal von der $4\,\mathrm V$ Quelle als positiv. Bei gegensätzlichen Quellen von $4\,\mathrm V$ und $12\,\mathrm V$ mit einem Gesamtwiderstand von $4\,\Omega$ ist die Schleifengleichung
$$
4\,\mathrm V-12\,\mathrm V-(4\,\Omega)I=0
\quad\Longrightarrow\quad
I=-2\,\mathrm A.
$$
Das Vorzeichen zeigt, dass der Strom in die Richtung fließt, die von der $12\,\mathrm V$ Quelle angetrieben wird. Nach dem tatsächlichen Strom um die Schleife, die größere Quelle liefert $12\,\mathrm J$ pro Coulomb. Die kleinere Quelle absorbiert $4\,\mathrm J$, und der Widerstand löst die restlichen $8\,\mathrm J$ ab.
:::

:::esempio{titolo="Drei Zweige mit zwei Spannungsquellen"}
Drei Zweige verbinden Knoten $A$ und $B$. Der erste enthält einen idealen $12\,\mathrm V$ Akku in Reihe mit $R_1=6\,\Omega$. Die zweite enthält einen $6\,\mathrm V$ Akku mit $R_2=3\,\Omega$. Die dritte enthält nur $R_3=6\,\Omega$. Beide Batterien haben ihre positiven Klemmen auf der $A$ Seite.

Indem mit $V$ die Differenz $V_A-V_B$ und wählen Sie alle direkten Ströme aus $A$ Orientierung $B$, das Gesetz von Ohm auf jeden Zweig angewendet gibt
$$
\begin{aligned}
I_1 &= \frac{V-12\,\mathrm V}{6\,\Omega}, \qquad
I_2 = \frac{V-6\,\mathrm V}{3\,\Omega},\\[6pt]
I_3 &= \frac{V}{6\,\Omega}.
\end{aligned}
$$
Da alle Pfeile aus $A$ herauskamen, ist der Haushalt $I_1+I_2+I_3=0$. Die Multiplikation der Gleichung mit $6\,\Omega$ ergibt $4V-24\,\mathrm V=0$, also $V=6\,\mathrm V$. Der erste Zweig bringt $1\,\mathrm A$ von $B$ zu $A$, der zweite hat $I_2=0$, weil $V$ mit der Spannung seines Stapels zusammenfällt, und der dritte Port $1\,\mathrm A$ von $A$ zu $B$.

::schema{riferimento=0 linee="0,2.63 0,3.1;0,4.15 0,4.7 7,4.7 7,2.9;7,1.8 7,0 0,0 0,2.34;-0.4,2.63 0.4,2.63;-0.24,2.34 0.24,2.34;-0.26,3.1 0.26,3.1 0.26,4.15 -0.26,4.15 -0.26,3.1;3.5,4.7 3.5,4.15;3.5,3.1 3.5,2.63;3.5,2.34 3.5,0;3.1,2.63 3.9,2.63;3.26,2.34 3.74,2.34;3.24,3.1 3.76,3.1 3.76,4.15 3.24,4.15 3.24,3.1;6.74,1.8 7.26,1.8 7.26,2.9 6.74,2.9 6.74,1.8" punti="3.5,4.7,A,pieno;3.5,0,B,pieno" frecce="0.95,1.73,0.95,0.53,I_1;4.45,1.73,4.45,0.53,I_2;7.95,1.73,7.95,0.53,I_3" etichette="0.89,2.47,12 V;0.9,3.63,6 Ω;4.35,2.47,6 V;4.39,3.63,3 Ω;7.88,2.43,6 Ω" titolo="Alle Bezugspfeile zeigen vom Knoten A zum Knoten B"}
:::

:::osservazione
In der Schaltung mit drei Zweigen gibt es zwei Knoten, $A$ und $B$. Das aktuelle Gesetz geschrieben bei $A$ und das eine geschrieben bei $B$ enthalten die gleichen Informationen, weil jeder aktuelle verlassen $A$ tritt $B$. In einer Schaltung mit $n$ Knoten sind $n-1$ Knotengleichungen daher unabhängig. Die Unbekannten sind die drei Astströme, so dass eine Knotengleichung und zwei Schleifengleichungen benötigt werden. Die Einführung der Spannung $V=V_A-V_B$, Ohm's Gesetz geschrieben für jeden Zweig drückt den Strom in einer Funktion von $V$ und nur die Knotengleichung bei $A$ bleibt zu schreiben.
:::

## Reale Spannungsquelle

:::teorema{#generatore-reale titolo="Innenwiderstand und Klemmenspannung"}
Eine echte Quelle kann als ideale elektromotorische Kraft $\mathcal E$ in Reihe mit einem Innenwiderstand $r$ modelliert werden. Wenn es einen externen Widerstand $R$ antreibt, fließt derselbe Strom durch $R$ und $r$. Man erhält
$$
I=\frac{\mathcal E}{R+r},
\qquad V_{\mathrm{morsetti}}=\mathcal E-rI=IR.
$$
Bei offener Schaltung liest ein idealer Voltmeter $\mathcal E$, da der Strom gleich Null ist. Wenn eine Last den Stromkreis schließt, reduziert der interne Tropfen $rI$ die außen verfügbare Spannung. In diesem Modell hätte ein externer Kurzschluss $R=0$ und Strom $\dfrac{\mathcal E}{r}$, so dass alle Energie im Innenwiderstand abgeführt würde.
:::

:::esempio{titolo="Batterie mit Innenwiderstand unter Last"}
Ein Akku mit $\mathcal E=12\,\mathrm V$ und $r=1\,\Omega$ macht einen Widerstand $R=5\,\Omega$. Die aktuelle ist $I=\dfrac{12\,\mathrm V}{6\,\Omega}=2\,\mathrm A$. Die Klemmspannung beträgt $V_{\mathrm{morsetti}}=12\,\mathrm V-(1\,\Omega)(2\,\mathrm A)=10\,\mathrm V$, was mit $IR=(2\,\mathrm A)(5\,\Omega)$ zusammenfällt. In einem externen Kurzschluss wäre der Strom $\dfrac{12\,\mathrm V}{1\,\Omega}=12\,\mathrm A$, sechsmal größer.

::schema{riferimento=0 linee="0,1.48 0,3 1.4,3;2.8,3 4.2,3;5.6,3 7,3 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;1.4,2.72 2.8,2.72 2.8,3.28 1.4,3.28 1.4,2.72;4.2,2.72 5.6,2.72 5.6,3.28 4.2,3.28 4.2,2.72" frecce="0.8,3.85,2.2,3.85,I" etichette="0.9,1.32,12 V;1.55,2.25,r = 1 Ω;4.35,2.25,R = 5 Ω" titolo="Der Innenwiderstand $r$ ist mit der Spannungsquelle und dem Lastwiderstand $R$ in Reihe geschaltet"}
:::

:::esempio{titolo="Parameter aus zwei Messungen"}
Die Klemmspannung ist $11\,\mathrm V$, wenn die Quelle $1\,\mathrm A$ und $9\,\mathrm V$ liefert, wenn sie $3\,\mathrm A$ liefert. Die Spannung sinkt um $2\,\mathrm V$ für eine Erhöhung von $2\,\mathrm A$, so
$$
r=\frac{11\,\mathrm V-9\,\mathrm V}{3\,\mathrm A-1\,\mathrm A}=1\,\Omega.
$$
Bei $1\,\mathrm A$ ist der innere Tropfen $1\,\mathrm V$, also die elektrische Kraft $11\,\mathrm V+1\,\mathrm V=12\,\mathrm V$. Auf dem Graphen ist es der Spannungs-Achsen-Abfang.

::grafico{f="12-x" xmin=0 xmax=5 ymin=0 ymax=14 nomi="I,V" punti="0,12,pieno;1,11,pieno;3,9,pieno" titolo="Klemmenspannung in Volt und Stromstärke in Ampere. Aus den Messwerten ergeben sich Leerlaufspannung und Innenwiderstand."}
:::

## Leistungsbilanz

:::teorema{#potenze titolo="Abgegebene Leistung und Verlustleistung"}
Für eine echte Quelle, die eine resistive Last erzeugt, ist die Schleifengleichung $\mathcal E=I(R+r)$. Multiplikation um $I$ macht einen Energiehaushalt pro Ladungseinheit zu einem Energiehaushalt pro Zeiteinheit.
$$
\mathcal E I=I^2R+I^2r.
$$
Wenn ein Stapel von $12\,\mathrm V$ mit $r=1\,\Omega$ stromaufwärts $R=5\,\Omega$, der Strom ist gültig $2\,\mathrm A$. Der Stapel liefert $24\,\mathrm W$, von denen $20\,\mathrm W$ zur Ladung und $4\,\mathrm W$ werden intern abgeführt. Der Nutzanteil beträgt $\dfrac{20}{24}\simeq83{,}3\%$.
:::

::::teorema{#massima-potenza titolo="Maximale auf die Last übertragene Leistung"}
Eine Quelle mit elektromotorischer Kraft $\mathcal E$ und Innenwiderstand $r$ macht eine Last $R>0$. Die in der Last abgeführte Leistung ist
$$
P=\frac{\mathcal E^2R}{(R+r)^2}
$$
und erreicht die maximale $P_{\max}=\dfrac{\mathcal E^2}{4r}$ für $R=r$. In diesem Fall wird die gelieferte Leistung gleichmäßig zwischen der Last und dem Innenwiderstand aufgeteilt.

:::dimostrazione
Aus der aktuellen $I=\dfrac{\mathcal E}{R+r}$ folgt die $P=I^2R=\dfrac{\mathcal E^2R}{(R+r)^2}$. Die Identität $(R+r)^2-4Rr=(R-r)^2$ hält, und die rechte Seite ist nicht negativ. Daher $(R+r)^2\ge4Rr$, und seit $R>0$ haben wir
$$
P=\frac{\mathcal E^2R}{(R+r)^2}\le\frac{\mathcal E^2R}{4Rr}=\frac{\mathcal E^2}{4r}.
$$
Die Gleichstellung gilt nur für $(R-r)^2=0$, d. h. für $R=r$. In diesem Fall sind die Kräfte $I^2R$ und $I^2r$ gleich.
:::
::::

:::esempio{titolo="Leistung in der Last bei veränderlichem R"}
Für $\mathcal E=12\,\mathrm V$ und $r=1\,\Omega$ beträgt die Leistung in der Last $P=\dfrac{144\,R}{(R+1)^2}$ Watt, mit $R$ Ohm. Für $R=1\,\Omega$ erhalten wir $\dfrac{144}{4}\,\mathrm W=36\,\mathrm W$, das heißt, die maximale $\dfrac{\mathcal E^2}{4r}$. Für $R=5\,\Omega$ erhalten wir $\dfrac{720}{36}\,\mathrm W=20\,\mathrm W$, wie am Beispiel der $12\,\mathrm V$ Batterie. Bei maximal $\dfrac{R}{R+r}$ ist der Wirkungsgrad $50\%$, so dass die Hälfte der gelieferten $72\,\mathrm W$ intern abgeführt wird.

::grafico{f="144*x/(1+x)^2" xmin=0 xmax=10 ymin=0 ymax=40 nomi="R,P" punti="1,36,pieno;5,20,pieno" titolo="Leistung am Lastwiderstand in Watt als Funktion von $R$ in Ohm für $\mathcal E=12\,\mathrm V$ und $r=1\,\Omega$"}
:::

:::osservazione
Für einen aufgeladenen Stapel kommt der Strom durch die positive Klemme. Mit $I$ als Modul des aktuellen, die Spannung an den Klemmen ist $\mathcal E+rI$. In der Bilanz der Mächte absorbiert der ideale Teil des Stapels $\mathcal E I$ und der innere Widerstand zerstreut noch $I^2r$, die in beiden Versen positiv ist.
:::

## Aufladen eines Kondensators über einen Widerstand

:::richiamo{titolo="Ableitung einer Exponentialfunktion"}
Für eine Konstante $a$ hat die Funktion $e^{-at}$ die Ableitung $-a\,e^{-at}$ in Bezug auf $t$. Strom ist die Ableitung der Ladung in Bezug auf die Zeit, $I=\dfrac{dq}{dt}$.
:::

::::teorema{#carica-rc titolo="RC-Ladevorgang"}
Ein anfangs unaufgeladener Kondensator der Kapazität $C$ wird in Reihe mit einem Widerstand $R$ und einer idealen Quelle $\mathcal E$ verbunden. Die Spannung $V_C$ über die Platten entspricht $\dfrac{q}{C}$, wobei $q$ die Ladung auf der Platte ist, die an die positive Seite des Stromkreises angeschlossen ist. Die Schleife Gleichung ist $\mathcal E=RI+V_C$. Gleich nach dem Schließen der Schaltung sind $V_C=0$ und die volle Quellspannung über den Widerstand. Mit $q$ steigt, $V_C$ steigt und die Spannung über den Widerstand verfügbar fällt.

Im Idealmodell, mit $t$ gemessen ab dem Moment, an dem der Schaltkreis schließt,
$$
\begin{aligned}
\tau &= RC,\\[6pt]
V_C(t) &= \mathcal E(1-e^{-\frac{t}{\tau}}),\\[6pt]
q(t) &= CV_C(t),\\[6pt]
I(t) &= \frac{\mathcal E}{R}e^{-\frac{t}{\tau}}.
\end{aligned}
$$
Die **Zeitkonstante** $\tau$ wird in Sekunden gemessen, weil $\Omega\cdot\mathrm F=\mathrm s$ Das Verhältnis $\dfrac{t}{\tau}$ ist dimensionslos.

:::dimostrazione
Wir überprüfen durch Substitution, dass die gegebene Funktion die Schleifengleichung und die Ausgangsbedingung erfüllt. Da $q=CV_C$ ist der Strom $I=\dfrac{dq}{dt}=C\dfrac{dV_C}{dt}$, so dass die Gleichung $\mathcal E=RI+V_C$ wird
$$
\mathcal E=RC\frac{dV_C}{dt}+V_C=\tau\frac{dV_C}{dt}+V_C.
$$
Für $V_C(t)=\mathcal E(1-e^{-\frac{t}{\tau}})$ ist die Ableitung $\dfrac{dV_C}{dt}=\dfrac{\mathcal E}{\tau}e^{-\frac{t}{\tau}}$, und wir erhalten
$$
\begin{aligned}
\tau\frac{dV_C}{dt}+V_C &= \mathcal E e^{-\frac{t}{\tau}}+\mathcal E-\mathcal E e^{-\frac{t}{\tau}} \\[6pt]
&= \mathcal E.
\end{aligned}
$$
Die Schleifengleichung ist daher in jedem Augenblick zufrieden. Für $t=0$ haben wir $V_C(0)=\mathcal E(1-1)=0$, wie es der unaufgeladene Kondensator verlangt. Der Strom folgt aus $I=C\dfrac{dV_C}{dt}=\dfrac{C\mathcal E}{\tau}e^{-\frac{t}{\tau}}=\dfrac{\mathcal E}{R}e^{-\frac{t}{\tau}}$.
:::
::::

:::esempio{titolo="Ladung und Strom nach einer Zeitkonstante"}
Mit $R=10\,\mathrm{k\Omega}$, $C=100\,\mathrm{\mu F}$ und $\mathcal E=12\,\mathrm V$ ergibt das Produkt in SI-Einheiten $\tau=(10^4\,\Omega)(10^{-4}\,\mathrm F)=1\,\mathrm s$. In der Sekunde $t=\tau$ ist die Spannung des Kondensators $12\,\mathrm V(1-e^{-1})\simeq7{,}59\,\mathrm V$. Auf dem Widerstandswidersitzer bleiben $12\,\mathrm V-7{,}59\,\mathrm V=4{,}41\,\mathrm V$, also $I\simeq0{,}441\,\mathrm{mA}$. Der Kondensator erreichte etwa $63{,}2\%$ der Endspannung und der Strom fiel auf $36{,}8\%$ des Ausgangswertes.

::schema{riferimento=0 linee="0,1.48 0,3 2.2,3;4.2,3 7,3 7,1.64;7,1.34 7,0 0,0 0,1.16;-0.44,1.48 0.44,1.48;-0.27,1.16 0.27,1.16;2.2,2.72 4.2,2.72 4.2,3.28 2.2,3.28 2.2,2.72;6.55,1.64 7.45,1.64;6.55,1.34 7.45,1.34" frecce="3.8,3.9,5.6,3.9,I" etichette="1.0,1.32,12 V;2.9,2.2,10 kΩ;5.65,1.48,100 µF" titolo="Der Kondensator ist mit dem Widerstand und der Batterie in Reihe geschaltet"}

::grafico{f="1-exp(-x);exp(-x)" xmin=0 xmax=5 ymin=0 ymax=1.2 nomi="t/τ," legenda="\dfrac{V_C}{\mathcal E};\dfrac{I}{I_0}" punti="1,0.63212,pieno;1,0.36788,pieno" titolo="Die normierte Kondensatorspannung steigt und die normierte Stromstärke sinkt"}
:::

:::osservazione
Bei $t=0$ ist der Strom $\dfrac{\mathcal E}{R}$ und die Kondensatorspannung wächst mit der Geschwindigkeit $\dfrac{dV_C}{dt}=\dfrac{I}{C}=\dfrac{\mathcal E}{RC}=\dfrac{\mathcal E}{\tau}$. Wenn das Wachstum mit dieser Geschwindigkeit anhielte, würde die Spannung $\mathcal E$ nach der Zeit $\tau$ erreichen. Aus diesem Grund ist $\tau$ der Augenblick, in dem die Tangente am Ursprung den Endwert erfüllt. A $t=\tau$ erreichte die Spannung $63{,}2\%$ von $\mathcal E$ und $t=5\tau$ von $99{,}3\%$, da $1-e^{-5}\simeq0{,}993$.

::grafico{f="1-exp(-x);x" xmin=0 xmax=4 ymin=0 ymax=1.2 nomi="t/τ," legenda="\dfrac{V_C}{\mathcal E};\text{Tangente}" punti="1,1,vuoto" titolo="Die Tangente im Ursprung erreicht $\mathcal E$ für $t=\tau$"}
:::

## Entladung und Stetigkeit der Spannung

:::teorema{#scarica-rc titolo="RC-Entladevorgang"}
Ein Kondensator bei einer Ausgangsspannung $V_0>0$ wird von seiner Batterie getrennt und über einen Widerstand $R$ angeschlossen. Der Strom durch den Widerstand fließt von der zunächst positiven Platte zur negativen Platte. Da die Quelle entfernt wurde, hat die Spannung über den Widerstand eine Stärke $V_C$.
$$
V_C(t)=V_0e^{-\frac{t}{\tau}},
\qquad q(t)=CV_C(t),
\qquad I_{\mathrm{mod}}(t)=\frac{V_C(t)}{R}.
$$
Nach $\tau$ bleibt $36{,}8\%$ der Ausgangsspannung. Um die Halbwertszeit zu finden, Set $e^{-\frac{t}{\tau}}=\dfrac{1}{2}$. Der Logarithmus gibt $t=\tau\ln 2$.
:::

:::esempio{titolo="Spannung und Restenergie"}
Die gespeicherte Energie ist $U(t)=\dfrac{1}{2}CV_C(t)^2$. Die Ersetzung des Entlastungsgesetzes
$$
\frac{U(t)}{U(0)}=e^{-\frac{2t}{\tau}}.
$$
Im Moment, wenn die Spannung halbiert ist, bleibt ein Viertel der Energie. Die anderen drei Viertel wurden vom Widerstand im Idealmodell abgeführt.

::grafico{f="exp(-x);exp(-2*x)" xmin=0 xmax=3 ymin=0 ymax=1.2 nomi="t/τ," legenda="\dfrac{V_C}{V_0};\dfrac{U}{U_0}" punti="0.693147,0.5,pieno;0.693147,0.25,pieno" titolo="Beim Entladen nimmt die verbleibende Energie schneller ab als die Spannung"}
:::

:::esempio{titolo="Zeit bis zum Spannungsabfall auf 1%"}
Mit $R=10\,\mathrm{k\Omega}$ und $C=100\,\mathrm{\mu F}$ hat man $\tau=1\,\mathrm s$. Die Spannung fällt auf $1\%$ des Ausgangswertes, wenn $e^{-\frac{t}{\tau}}=\dfrac{1}{100}$, d.h. $t=\tau\ln100\simeq4{,}61\,\mathrm s$. Für $t=5\tau$ ist die Spannung $e^{-5}\simeq0{,}67\%$ von $V_0$, so dass ein $12\,\mathrm V$-Kondensator noch über $0{,}08\,\mathrm V$.
:::

:::attenzione
Nach einer Zeitkonstante wird der Kondensator nicht entladen. Mit $V_0=12\,\mathrm V$ und $\tau=1\,\mathrm s$ ist die Spannung sofort $t=\tau$ wert $12\,\mathrm V\cdot e^{-1}\simeq4{,}41\,\mathrm V$. Das Exponential verschwindet nur für $t\to\infty$, so dass in jeder endlichen Zeit eine Ladung immer bleibt.
:::

:::osservazione
Wenn ein Schalter die Position ändert, ist der Ausgangspunkt die Kondensatorspannung kurz vor dem Schalten. Eine momentane Änderung in $V_C$ würde eine sofortige Änderung in der Ladung $q=CV_C$ erfordern, was mit einem endlichen Strom unmöglich ist. Der Strom kann sich sofort ändern, da er durch die Widerstandsverbindung nach dem Umschalten bestimmt wird.
:::
