---
titolo: "Elektrische Ladung und Stromkreise"
sommario: "Elektrische Ladung, Bedeutung von Strom und Spannung, Ohmsches Gesetz, Reihen- und Parallelschaltung und Berechnung von Leistung und Energie in Stromkreisen."
---

## Die elektrische Ladung

:::definizione{#carica-elettrica titolo="Elektrische Ladung"}
Die **elektrische Ladung** ist eine Eigenschaft der Teilchen, aus denen Materie besteht. Ihr Formelzeichen ist $q$, ihre Einheit das Coulomb mit dem Einheitenzeichen $\mathrm{C}$. Ladungen können positiv oder negativ sein. Unter den hier betrachteten elektrostatischen Bedingungen stoßen sich gleichnamig geladene Körper ab und ziehen sich ungleichnamig geladene Körper an.

Elektronen haben eine negative Ladung, Protonen eine positive Ladung. Ein Körper ist **elektrisch neutral**, wenn seine Ladungen bis zu Null addieren. Es kann also viele geladene Partikel enthalten und hat immer noch Null-Gesamtladung. Zum Beispiel ergibt sich eine positive Ladung von $3\,\mathrm{\mu C}$ und eine negative Ladung von $-3\,\mathrm{\mu C}$ bis zu Null. Das Präfix Mikro bedeutet ein Millionstel, also $1\,\mathrm{\mu C}=10^{-6}\,\mathrm{C}$.

Ein ursprünglich neutraler Körper, der Elektronen kauft, erwirbt negative Nettoladung; ein ursprünglich neutraler Körper, der Elektronen verliert, erwirbt positive Nettoladung. Das Vorzeichen beschreibt den Ladetyp, während der Betrag die Menge der Ladung anzeigt.
:::

:::teorema{#conservazione-carica titolo="Ladungserhaltung"}
Die gesamte elektrische Ladung eines Systems, das Ladung mit seiner Umgebung nicht austauschen kann, bleibt konstant. Es ist ein experimentelles Gesetz. Die Ladung kann von einem Körper zum anderen wechseln, während die Summe der Ladungen im System gleich bleibt.

Zwei zunächst neutrale Körper haben Null-Gesamtladung. Wenn die erste Stelle nach einer Übertragung eine Ladung $+2\,\mathrm{\mu C}$ hat und die zweite die einzige andere Stelle ist, muss die zweite die Ladung $-2\,\mathrm{\mu C}$ haben, da
$$
+2\,\mathrm{\mu C}-2\,\mathrm{\mu C}=0.
$$
Das Gesetz erlaubt uns, eine endgültige Ladung zu berechnen, auch ohne die Details der Übertragung zu kennen.
:::

## Leiter und Stromkreise

:::definizione{#circuito-elettrico titolo="Elektrischer Stromkreis"}
Ein **Conduktor** enthält Ladungen, die sich durch das Material bewegen können; in den Metallen handelt es sich um Elektronen. Ein **Isolierer** behindert diese Bewegung über große Entfernungen. Kupfer ist ein Leiter, während die Kunststoffbeschichtung eines Drahtes die Isolierungsfunktion erfüllt.

Ein **elektrischer Kreis** ist eine Kombination von Komponenten, die über Leiter miteinander verbunden sind. Ein Generator kann wie ein Stapel Energie auf die Ladungen übertragen; ein Benutzer wie ein Widerstandsgeber erhält elektrische Energie. Ein **Resistore** ist ein Bauteil, das für einen bestimmten elektrischen Widerstand gebaut wurde, Größe, die durch das Gesetz von Ohm definiert wird.

In einem einfachen Gleichstromkreis muss der Leitpfad geschlossen werden, damit ein Gleichstrom fließt. Ein offener Schalter bricht den Pfad und ein geschlossener Schalter vervollständigt ihn. Zum Beispiel macht das Öffnen des einzigen Schalters im Modell mit Batterie und Widerstand den Gleichstrom im gesamten Stromkreis zu Null.

In den Übungen haben Drähte und geschlossene Schalter einen vernachlässigbaren Widerstand, und die Quelle ist ideal und hält die angegebene Spannung über seine Terminals. Bei diesen Annahmen müssen nur die angegebenen Widerstände in die Berechnungen einbezogen werden.

::grafico{assi=0 uguale=1 linee="0,0 0,1.3;0,1.7 0,3 2,3;3,3 5,3 5,0 0,0;-0.4,1.7 0.4,1.7;-0.2,1.3 0.2,1.3;2,2.7 3,2.7 3,3.3 2,3.3 2,2.7" vettori="3.5,3.65,4.5,3.65" etichette="-0.8,1.7,+;-0.8,1.2,−;0.35,1.45,V;2.3,3.8,R;4,4.05,I" xmin=-1.3 xmax=5.8 ymin=-0.6 ymax=4.5 titolo="Eine ideale Spannungsquelle und ein Widerstand bilden einen geschlossenen Stromkreis. Der Pfeil zeigt die technische Stromrichtung im äußeren Stromkreis"}
:::

:::osservazione{titolo="Stationärer Zustand"}
Eine Schaltung befindet sich in einem **stabilen Zustand**, wenn die zu berücksichtigenden Ströme und Spannungen im Laufe der Zeit konstant bleiben. Das Modell schließt die kurzen Änderungen aus, die unmittelbar nach dem Schließen eines Schalters auftreten. So beschreibt das Modell beispielsweise in einem Stromkreis mit einer idealen konstanten Spannungsquelle und einem Widerstand des konstanten Widerstands den Zustand, der nach dem Schließen des Schalters ermittelt wird. Diese Annahme lässt uns Ströme und Spannungen mit einem einzigen Wert für jede Menge vergleichen.
:::

## Der Strom in einem Stromkreis

:::definizione{#corrente-elettrica titolo="Stromstärke"}
**Strom** beschreibt einen gerichteten Ladungsfluss. Betrachten Sie zum Messen einen Querschnitt des Leiters und bestimmen Sie, wie viel Ladung während eines Zeitintervalls durch den Leiter fließt.

Wenn die Nettolast $\Delta q$ den Abschnitt in der gewählten Richtung im Bereich $\Delta t>0$ überschreitet, ist der mittlere Strom
$$
I=\frac{\Delta q}{\Delta t}.
$$
Der Strom wird in Ampere gemessen, mit dem Symbol $\mathrm{A}$ und $1\,\mathrm{A}=1\,\mathrm{C/s}$. In den Übungen werden wir konstante Ströme berücksichtigen und $q$ für die positive Ladung verwenden, die in die konventionelle Richtung geht. In diesem Fall $q=I\Delta t$.

Die **konventionelle Richtung** des Stroms ist die Richtung, in die sich positive Ladungen bewegen. In Metalldrähten bewegen sich Elektronen in die entgegengesetzte Richtung. Im externen Stromkreis einer Batterie, die einen Widerstand versorgt, fließt konventioneller Strom vom positiven zum Minuspol.
:::

:::esempio{titolo="Durch einen Draht fließende Ladung"}
$4\,\mathrm{s}$ durchläuft eine Ladung von $12\,\mathrm{C}$ einen Querschnitt eines Drahtes. Der durchschnittliche Strom ist
$$
I=\frac{12\,\mathrm{C}}{4\,\mathrm{s}}=3\,\mathrm{A}.
$$
Wenn der Strom konstant ist, passiert $3\,\mathrm{C}$ jede Sekunde den Querschnitt. Der Graph der Ladung, die als Funktion der Zeit passiert ist, ist dann eine Gerade durch den Ursprung.

::grafico{f="3*x" xmin=0 xmax=6 ymin=0 ymax=20 nomi="t,q" legenda=0 punti="4,12,pieno" titolo="Bei konstantem Strom von $3\,\mathrm{A}$ nimmt die Ladung $q$ in Coulomb jede Sekunde um $3\,\mathrm{C}$ zu"}
:::

:::osservazione{titolo="Ladung und Energie im Stromkreis"}
Im steady-state entspricht die Ladung, die während eines Zeitintervalls in eine Last eingeht, der Menge, die sie während desselben Intervalls zurücklässt. Die Gesamtladung des Verbrauchers bleibt also konstant. Die übertragene elektrische Energie kann sich in andere Formen, wie die innere Energie eines Widerstandes, verwandeln. In einem Abschnitt ohne Zweige hat der Strom daher auf beiden Seiten der Komponente den gleichen Wert, obwohl die Komponente Energie erhalten hat.
:::

## Die Spannung zwischen zwei Punkten

:::definizione{#tensione-elettrica titolo="Potenzialdifferenz"}
Die **Spannung** oder die potentielle Differenz zwischen zwei Punkten gibt die Energie an, die pro Ladung übertragen werden kann, wenn sich die Ladung zwischen diesen Punkten bewegt. In diesem Kapitel bezeichnet $V$ den positiven Spannungsabfall über eine Last in Richtung des Stroms durch sie.

Wenn das elektrische Feld Energie $W$ als positive Ladung $q$ auf die Last überträgt, dann
$$
V=\frac{W}{q},
\qquad
W=qV.
$$
Die Einheit ist die Volt, mit dem Symbol $\mathrm{V}$ und $1\,\mathrm{V}=1\,\mathrm{J/C}$. So entspricht beispielsweise eine Spannung von $6\,\mathrm{V}$ $6\,\mathrm{J}$ pro Coulomb. Eine Ladung von $2\,\mathrm{C}$, die den Verbraucher durchfließt, überträgt $12\,\mathrm{J}$.

Die Spannung bezieht sich auf *zwei Punkte*. Ein idealer Stapel kann eine Spannung an seinen Klemmen halten, auch wenn der Stromkreis geöffnet ist; in diesem Fall fehlt ein geschlossener Pfad und der Dauerstrom ist nichts. Spannung und Strom messen somit zwei verschiedene Aspekte des Stromkreises.
:::

## Widerstand und ohmsches Gesetz

:::definizione{#resistenza titolo="Elektrischer Widerstand"}
Der **elektrische Widerstand** $R$ einer Komponente unter den betrachteten Bedingungen und bei einem nicht-nullen Strom ist das Verhältnis der Spannung über sie zum Strom durch sie:
$$
R=\frac{V}{I}.
$$
Der Widerstand wird in Ohm gemessen, mit dem Symbol $\Omega$ und $1\,\Omega=1\,\mathrm{V/A}$. Ein Bauteil mit einer gemessenen Spannung von $6\,\mathrm{V}$ über sie und einem Strom von $2\,\mathrm{A}$ durch sie hat einen Widerstand von $3\,\Omega$ unter diesen Bedingungen.
:::

:::teorema{#legge-ohm titolo="Ohmsches Gesetz"}
Bei einem **ohmigen Leiter**, der bei konstanter Temperatur über den betrachteten Betriebsbereich gehalten wird, sind Spannung und Strom direkt proportional:
$$
V=RI.
$$
Der Widerstand $R$ bleibt konstant, wenn sich die Spannung ändert. Das Gesetz basiert auf Experimenten und gibt den aktuellen als $I=\dfrac{V}{R}$, wenn $R>0$.

Für einen Widerstand von $4\,\Omega$ erzeugt eine Spannung von $4\,\mathrm{V}$ einen Strom von $1\,\mathrm{A}$ und eine Spannung von $8\,\mathrm{V}$ einen Strom von $2\,\mathrm{A}$. Die Verdoppelung der Spannung verdoppelt somit den Strom. Der Graph von $V$ in Funktion von $I$ ist eine Gerade durch den Ursprung.

::grafico{f="4*x" xmin=0 xmax=3 ymin=0 ymax=12 nomi="I,V" legenda=0 punti="1,4,pieno;2,8,pieno" titolo="Bei einem ohmschen Widerstand von $4\,\Omega$ ist die Spannung $V$ in Volt proportional zur Stromstärke $I$ in Ampere"}
:::

:::attenzione
Diese Verhältnismäßigkeit gilt nur für einige Komponenten. Wenn zum Beispiel ein Bauteil $1\,\mathrm{A}$ bei $2\,\mathrm{V}$ und $1{,}5\,\mathrm{A}$ bei $4\,\mathrm{V}$ absorbiert, sind die Verhältnisse $2\,\Omega$ und etwa $2{,}67\,\Omega$. Da sie sich unterscheiden, beschreiben die Daten keinen konstanten Widerstand.
:::

:::osservazione{titolo="Das Diagramm zum ohmschen Gesetz lesen"}
Auf einem Graphen mit Strom auf der horizontalen Achse und Spannung auf der vertikalen Achse stellt jeder Punkt ein Paar von Messungen auf dem Bauteil dar. Für einen nicht Nullstrom gibt die Aufteilung der vertikalen Koordinaten durch die horizontale Koordinaten den Widerstand. Bei gleichem Strom benötigt ein Widerstand mit größerem Widerstand eine höhere Spannung, so dass seine Gerade im Verhältnis zur horizontalen Achse steiler ist. Dieser Vergleich nimmt die gleichen Achsen und Skalen an.
:::

## Widerstände in Reihe

::::teorema{#resistori-serie titolo="Reihenschaltung"}
Zwei Widerstände sind **in Serie**, wenn sie den gleichen Strom tragen und es keine Zweige zwischen ihnen gibt. Die Gesamtspannung ist die Summe der Spannungen über die beiden Widerstände. Der **gleichwertige Widerstand** ist der Widerstand eines einzelnen Widerstandes, der den gleichen Gesamtstrom zeichnen würde, wenn er über die gleichen Terminals verbunden wäre.

Für zwei Widerstände in Reihe,
$$
R_{\mathrm{eq}}=R_1+R_2.
$$
Der Bericht erstreckt sich auf mehrere Widerstandskämpfer, indem er alle Widerstände zusammenfasst. Zum Beispiel, $2\,\Omega$ und $4\,\Omega$ in Serie gleich $6\,\Omega$. Mit einem idealen $12\,\mathrm{V}$ Generator ist der Strom $2\,\mathrm{A}$; die Spannungen sind $4\,\mathrm{V}$ und $8\,\mathrm{V}$ und ihre Summe ist $12\,\mathrm{V}$.

:::dimostrazione
Der Strom $I$ ist bei beiden Widerständen gleich. Ohm's Gesetz auf jede und Hinzufügen der Spannungen gibt
$$
V=R_1I+R_2I=(R_1+R_2)I.
$$
Vergleicht man diese Beziehung mit $V=R_{\mathrm{eq}}I$, ergibt sich die Summe der Widerstände.
:::
::::

:::esempio{titolo="Schaltbild zweier Widerstände in Reihe"}
Im Diagramm enthält der Pfad zwischen den Klemmen $A$ und $B$ zwei Widerstände und hat keine Äste. Im steady state durchläuft die gleiche Ladungsmenge jeden Widerstand in einem gegebenen Sekundenintervall, so dass die Ströme gleich sind.

::grafico{assi=0 uguale=1 linee="0,0 1,0;2,0 3,0;4,0 5,0;1,-0.3 2,-0.3 2,0.3 1,0.3 1,-0.3;3,-0.3 4,-0.3 4,0.3 3,0.3 3,-0.3" punti="0,0,pieno,A;5,0,pieno,B" vettori="0.3,0.8,1.1,0.8;3.8,0.8,4.6,0.8" etichette="1.3,-0.9,R₁;3.3,-0.9,R₂;0.6,1.15,I;4.1,1.15,I" xmin=-0.6 xmax=5.6 ymin=-1.4 ymax=1.6 titolo="Zwei Widerstände in Reihe zwischen den Klemmen $A$ und $B$. Durch beide fließt derselbe Strom"}
:::

## Parallel geschaltete Widerstände

::::teorema{#resistori-parallelo titolo="Parallelschaltung"}
Zwei Widerstände sind **parallel**, wenn ihre Enden mit den gleichen Punkten verbinden. Sie haben also dieselbe Spannung über sie. Der Gesamtstrom spaltet sich nach $I=I_1+I_2$ zwischen den Zweigen, weil sich im steady state die Ladung nicht an der Kreuzung, einem Knoten, ansammelt.

Für positive Widerstände,
$$
\frac{1}{R_{\mathrm{eq}}}=\frac{1}{R_1}+\frac{1}{R_2},
\qquad
R_{\mathrm{eq}}=\frac{R_1R_2}{R_1+R_2}.
$$
Die letzte Formel gilt für zwei Widerstände. $6\,\Omega$ und $3\,\Omega$ sind zum Beispiel parallel $2\,\Omega$ gleichzusetzen. Mit $6\,\mathrm{V}$ über die Kombination, die Zweigströme sind $1\,\mathrm{A}$ und $2\,\mathrm{A}$, und die Gesamtstrom ist $3\,\mathrm{A}$.

:::dimostrazione
Wenden Sie Ohms Gesetz auf jeden Zweig an und fügen Sie dann die Ströme hinzu:
$$
I=\frac{V}{R_1}+\frac{V}{R_2}
=V\left(\frac{1}{R_1}+\frac{1}{R_2}\right).
$$
Da der Ersatzwiderstand $I=\dfrac{V}{R_{\mathrm{eq}}}$ erfüllt, erhalten wir die Beziehung zwischen den Gegensätzen. Die Fraktionen über einen gemeinsamen Nenner zu setzen, gibt den zweiten Ausdruck.
:::
::::

:::osservazione
Der Ersatzwiderstand der Parallelkombination ist geringer als jeder einzelne Widerstand. Dies liegt daran, dass das Hinzufügen eines Zweigs dem Strom einen weiteren Pfad gibt, so dass der Gesamtstrom bei derselben Spannung steigt. Diese Schlußfolgerung gilt für die ideale Quelle und konstante Widerstände, die im Modell verwendet werden.

::grafico{assi=0 uguale=1 linee="0,0 1,0 1,1.5 2,1.5;3,1.5 4,1.5 4,0 5,0;1,0 1,-1.5 2,-1.5;3,-1.5 4,-1.5 4,0;2,1.2 3,1.2 3,1.8 2,1.8 2,1.2;2,-1.8 3,-1.8 3,-1.2 2,-1.2 2,-1.8" punti="0,0,pieno,A;5,0,pieno,B;1,0,pieno;4,0,pieno" vettori="1.4,2.2,2.2,2.2;1.4,-2.2,2.2,-2.2" etichette="2.25,0.75,R₁;2.25,-0.85,R₂;1.5,2.65,I₁;1.5,-2.7,I₂" xmin=-0.5 xmax=5.5 ymin=-3.1 ymax=3.1 titolo="Zwei parallele Widerstände. Jeder Zweig verbindet dieselben Klemmen $A$ und $B$. An beiden liegt daher dieselbe Spannung an"}
:::

:::osservazione{titolo="Schaltungsarten erkennen"}
Die Art der Verbindung hängt von den Punkten ab, an denen die Bauteile verbunden sind. Die Größe und Form des Designs können sich ändern, so dass der Stromkreis unverändert bleibt. In idealen Drähten ist die Spannung zwischen zwei Punkten des gleichen Abschnitts nichts, also haben diese Punkte das gleiche Potential. Zum Beispiel haben die beiden Zweige des gemalten Parallelen die Kleidungsstücke, die mit $A$ und $B$ verbunden sind: Jeder Zweig hat die Spannung zwischen $A$ und $B$, unabhängig von der Länge der idealen vertretenen Drähte.
:::

## Elektrische Leistung und Energie

::::teorema{#potenza-elettrica titolo="Aufgenommene Leistung"}
**Stromleistung** $P_e$ ist die Energie, die in der Zeiteinheit empfangen wird. Für konstante Spannung und Strom, unter Verwendung der bereits für die Last eingeführten Zeichenkonvention,
$$
P_e=VI.
$$
Es wird in Watt mit dem Symbol $\mathrm{W}$ gemessen. Für einen Ohmico-Resistor kann man auch $P_e=RI^2$ oder $P_e=\dfrac{V^2}{R}$ schreiben. Im Widerstandswiderstand verwandelt sich die elektrische Energie in innere Energie; dieses Phänomen wird als "Energie" bezeichnet **Joule-Effekt**.

Ein $12\,\mathrm{V}$- und $0{,}50\,\mathrm{A}$-Pfad-Nutzer absorbiert $6\,\mathrm{W}$. Sie erhält daher jede Sekunde $6\,\mathrm{J}$.

:::dimostrazione
Während eines Zeitintervalls $\Delta t$ durchläuft eine Ladung $q=I\Delta t$ die Last. Die übertragene Energie ist $W=qV=VI\Delta t$. Durch die Teilung durch $\Delta t$ erhalten Sie $P_e=VI$.
:::
::::

:::definizione{#energia-elettrica titolo="Energie und Kilowattstunde"}
Bei konstanter Leistung ist die Energie, die während eines Zeitintervalls empfangen wird,
$$
E=P_e\Delta t.
$$
Wenn die Leistung in Watt und Zeit in Sekunden ist, ist Energie in Joule. Für Benutzer von $6\,\mathrm{W}$, $10\,\mathrm{s}$ hat es $E=60\,\mathrm{J}$.

Die **Kilowattstunde** mit dem Symbol $\mathrm{kWh}$ ist die Energie, die einer Leistung von einem Kilowatt entspricht, die eine Stunde lang gehalten wird. Da $1\,\mathrm{kW}=1000\,\mathrm{W}$ und $1\,\mathrm{h}=3600\,\mathrm{s}$,
$$
1\,\mathrm{kWh}=3\,600\,000\,\mathrm{J}.
$$
Zum Beispiel absorbiert eine $24\,\mathrm{W}$-Behälter für $2\,\mathrm{h}$ $48\,\mathrm{Wh}=0{,}048\,\mathrm{kWh}$. Watt drückt eine Leistung aus; Wattora und Kilowattor sind Energie, da sie auch die Betriebszeit einschließen.
:::
