---
titolo: "Gerberträger, Rahmen und Dreigelenkbögen"
sommario: "Lagerreaktionen und innere Verbindungskräfte in mehrteiligen Tragwerken, Gerberträgern, Portalrahmen und mehrteiligen Rahmen sowie Horizontalschub beim Dreigelenkbogen."
---

## Zusammengesetzte Tragwerke und Kräfte in inneren Gelenken

Für einen einzelnen starren Körper in der Ebene stehen drei Gleichgewichtsbedingungen zur Verfügung. Ein Tragwerk aus mehreren Körpern hat mehr Unbekannte. Die zusätzlichen Gleichungen erhält man aus dem Gleichgewicht der einzelnen Körper.

:::definizione{#struttura-composta titolo="Struktur"}
Eine **komponierte Struktur** ist eine Reihe von $n \geq 2$ starren Ebenen, die durch innere Bindungen (Gelenke, Pendel, Doppelpendel) und Boden durch äußere Zwänge miteinander verbunden sind. Die statisch bestimmten Strukturen, für die die Zahl $s$ einfache Bindungen $3n$ und die Bindungen gut sind, werden hier als statisch bestimmte Strukturen betrachtet; die kinematische Analyse, die sie sicherstellt, wird im Thema der kinematologischen Zwänge und Analysen behandelt.

Die Körper werden starr angenommen, die Bindungen Reibungslos und bilateral, und Selbstgewicht vernachlässigbar. Typische Beispiele sind der Gerber-Balken, der aus geraden, kollinearen Balkensegmenten besteht, die durch Gelenke, den dreistimmigen Portalrahmen und den dreistimmigen Bogen miteinander verbunden sind.
:::

:::definizione{#forze-nella-cerniera titolo="Kräfte, die in einem inneren Gelenk ausgetauscht werden"}
Ein inneres Gelenk $C$, das Körper $1$ an Körper $2$ verbindet, verhindert eine relative Verschiebung der beiden angeschlossenen Punkte und ermöglicht gleichzeitig eine relative Rotation. Die beiden Körper können daher eine Kraft in jede Richtung bei $C$ übertragen, aber kein Paar. $X_C$ und $Y_C$ bezeichnen die Bestandteile der Kraft, die Körper $1$ auf Körper $2$ ausübt, als positiv entlang der Koordinatenachsen. Mit dem **Prinzip der Wirkung und Reaktion** übt Körper $2$ eine gleich große und entgegengesetzte Kraft auf Körper $1$ an derselben Stelle aus, mit den Komponenten $-X_C$ und $-Y_C$.

Die beiden Unbekannten $X_C$ und $Y_C$ entsprechen den beiden skalaren Bindungen, die durch das Gelenk auferlegt werden. Ein Gelenk, der $k$ Körper verbindet, entspricht $k - 1$ einfachen Gelenken und führt $2(k - 1)$ Unbekannte ein.
:::

:::definizione{#diagramma-di-corpo-libero-dei-corpi titolo="Demontage in Körpern"}
**Die Struktur** zu zerlegen bedeutet, jeden isolierten Körper mit den Lasten zu zeichnen, die auf ihn wirken, die Reaktionen der äußeren Bindungen, die ihn berühren, und die Kräfte, die in den inneren Bindungen ausgetauscht werden, letztere gegensätzliche Konvergene auf den beiden verbundenen Körpern. Jeder so isolierte Körper ist ein freies Körperdiagramm, auf das die Gleichgewichtsbedingungen Anwendung finden.

::struttura{nodi="A,0,0;B,0,4;C,3,4,-;C2,6.2,4,-;D,9.2,4;E,9.2,0" aste="A-B;B-C;C2-D;D-E" vincoli="A,cerniera;E,cerniera" carichi="B,C,0.6,0.6,q;C2,D,0.6,0.6,q" reazioni="A,1.1,0,H_A;A,0,1.1,V_A;E,1.1,0,H_E;E,0,1.1,V_E;C,-0.9,0,X_C;C,0,-1.1,Y_C;C2,0.9,0,X_C;C2,0,1.1,Y_C" etichette="2.7,4.3,C;6.35,4.3,C" punti="3,4;6.2,4" titolo="Dreigelenkrahmen, zerlegt in die Körper $ABC$ und $CDE$. In $C$ wirken auf die beiden Körper entgegengesetzte Gelenkkräfte"}

:::

::::teorema{#equilibrio-dei-corpi titolo="Gleichgewicht einer zusammengesetzten Struktur"}
Eine Struktur aus $n$ starren Körpern ist im Gleichgewicht, wenn und nur wenn jeder Körper, der mit den Lasten, den äußeren Reaktionen und den in den inneren Bindungen ausgetauschten Kräften isoliert ist, die drei Gleichgewichtsbedingungen erfüllt. Dies gibt $3n$ skalare Gleichungen. Die drei Gleichgewichtsgleichungen für das gesamte Tragwerk folgen, indem sie die für die einzelnen Körper, so dass sie keine zusätzlichen unabhängigen Gleichungen.

Für eine statisch bestimmte Struktur ist die Anzahl der Unbekannten (externe Reaktionen und innere Kräfte) $s = 3n$, gleich der Anzahl der Gleichungen, und das System hat eine einzigartige Lösung. Ein dreischarnieriges Portal hat $n = 2$, vier äußere Reaktionen und zwei Kräfte in $C$, das heißt sechs unbekannte für sechs Gleichungen.

:::dimostrazione
Eine Struktur ist im Gleichgewicht, wenn jeder Körper in Ruhe bleibt. Jeder Körper, der mit allen Kräften, die ihn drängen, isoliert ist, ist ein starrer Körper, und für das Argument, dass die Gleichgewichtsbedingungen der Statische einen starren Körper bilden, ist ein Gleichgewicht, wenn und nur wenn das Ergebnis und der resultierende Moment der Kräfte, die auf ihm wirken, null sind. Der erste Teil des Berichts folgt.

Für den zweiten Teil werden die Gleichungen der Körper addiert. In jeder inneren Bindung werden die beiden Kräfte an der gleichen Stelle angewendet und sind dagegen, so dass ihre Summe ist nichts und die Summe ihrer Momente im Vergleich zu jedem Pol ist nichts. Die Summe der Durchlässigkeitsgleichungen der Körper ist daher die Translationsgleichung des gesamten Tragwerks, die nur externe Belastungen und Reaktionen enthält, und das gleiche gilt für die Rotationsgleichungen im Vergleich zu einem Pol.
:::
::::

:::attenzione
Die drei Gleichgewichtsbedingungen des gesamten Tragwerks reichen nicht aus, um mehr als drei externe Reaktionen zu berechnen. Im Drei-Gelenk-Portal sind die äußeren Reaktionen $H_A$, $V_A$, $H_E$, $V_E$, und jede globale Balancegleichung, auch geschrieben gegenüber einem vierten Pol, ist eine Kombination der anderen drei. Zum Beispiel ergibt sich bei der einzigen vertikalen Belastung $q$ auf dem Querweg die Gesamtgleichungen $V_A$ und $V_E$ und die Beziehung $H_A + H_E = 0$; der Wert $H_A$ wird nur aus einer Gleichung, die einen Teil der Struktur betrifft, abgeleitet.
:::

## Zusatzgleichung am Gelenk

Die Trennung jedes Körpers führt die Gelenkkräfte als Unbekannte ein. Wenn nur die externen Reaktionen benötigt werden, kann man eine Gleichung an jedem inneren Gelenk schreiben, die die inneren Kräfte eliminiert.

::::teorema{#equazione-ausiliaria titolo="Nullmoment-Nebengleichung im Gelenk"}
$C$ sei ein inneres Gelenk, das eine Struktur im Gleichgewicht in zwei Teile teilt, die nur bei $C$ miteinander verbunden sind. Die Momente, die auf beiden Teilen wirken, sind etwa $C$ aller äußeren Kräfte (angewandte Lasten und externe Lagerreaktionen), die dann auf Null summieren:
$$
\sum M_C^{\text{Teil}} = 0 .
$$
Für eine Struktur mit $k$ inneren Gelenken dieser Art bilden die drei globalen Gleichungen und die $k$ Hilfsgleichungen ein System in den äußeren Reaktionen. Im dreischarnierigen Portal sind vier externe Reaktionen, und die Hilfsgleichung in $C$ ist die vierte fehlende Gleichung.

:::dimostrazione
Die Idee ist, das Gleichgewicht bei der Drehung eines der beiden Teile zu schreiben, indem man das Gelenk als Pol auswählt. Der Teil betrachtet ist ein starrer Körper im Gleichgewicht, so dass der resultierende Moment im Vergleich zu $C$ aller Kräfte, die auf sie wirken ist null. Unter diesen Kräften ist, was die andere Seite in $C$; seine Handlungsgeraden geht durch den Pol, so dass seine Zeit im Vergleich zu $C$ ist null. Es bleiben die äußeren Kräfte, die auf die Seite angewandt werden, und die Summe ihrer Momente im Vergleich zu $C$ ist nichts.
:::
::::

:::esempio{titolo="Portal mit horizontaler Kraft"}
Ein Portal hat die äußeren Gelenke $A$ und $E$ in der gleichen Höhe, die hohen Riten $3\,\mathrm{m}$, die lange Kreuz $6\,\mathrm{m}$ und das innere Gelenk $C$ in der Mitte des Kreuzes. Bei Gelenk $B$ oben in der linken Spalte wirkt nach rechts eine horizontale Kraft $F = 12\,\mathrm{kN}$. Momente für das gesamte Tragwerk etwa $A$ nehmen und die Hilfsgleichung für Teil $CDE$ etwa $C$ schreiben, gibt
$$
\begin{cases}
6\,V_E - 3\,F = 0 \\[4pt]
3\,V_E + 3\,H_E = 0
\end{cases}
$$
$V_E = 6\,\mathrm{kN}$ und $H_E = -6\,\mathrm{kN}$. Horizontales und vertikales Kräftegleichgewicht für das gesamte Tragwerk geben dann $H_A = -F - H_E = -6\,\mathrm{kN}$ und $V_A = -V_E = -6\,\mathrm{kN}$. Beide Pins unterstützen den Druck nach links mit einer Kraft von $6\,\mathrm{kN}$ und teilen sich somit die Last $F$.
:::

## Gerberträger

:::definizione{#trave-gerber titolo="Gerberträger"}
Ein **trave Gerber** ist ein gerader Balken, der aus mehreren Abschnitten besteht, die durch innere Gelenke verbunden sind und an den Boden gebunden sind, so dass die Struktur statisch bestimmt ist. Mit $n$ Strecken sind $3n$ einfache Bindungen erforderlich: $n - 1$ innere Gelenke geben $2(n - 1)$, so dass die äußeren Gelenke $n + 2$ haben müssen, d.h. eine zusätzliche für jeden Gelenk als den einfachen Balken.

Im Vergleich zu einem kontinuierlichen Balken auf mehreren Trägern ist der Gerber Balken statisch bestimmt und seine Reaktionen werden mit den Gleichungen des Gleichgewichts allein berechnet.
:::

::struttura{nodi="A,0,0;C,4,0;B,8,0" aste="A-C;C-B" cerniere="C" vincoli="A,incastro,180;B,carrello" forze="6 0,0,-1.8,P" quote="A,C,4 m,0.8;C,6 0,2 m,0.8;6 0,B,2 m,0.8" titolo="Gerberträger mit Kragträger $AC$, eingespannt in $A$, und Balken $CB$ auf Lagern in $C$ und $B$ mit der Kraft $P = 20\,\mathrm{kN}$"}

:::definizione{#trave-portante-e-portata titolo="Tragbalken und Tragbalken"}
In einem Gerber Balken wird ein Stück **portant** genannt, wenn seine äußeren Bindungen allein ausreichen, um es statisch bestimmt zu machen, und **portiert**, wenn er sich über ein inneres Gelenk auf ein anderes Stück stützt. Im Balken der Abbildung ist der Kragträger $AC$ tragend, weil das Inkasso es vollständig bindet; der Balken $CB$ wird getragen, weil ohne das Gelenk $C$ nur den Loslager in $B$ haben würde.

Für den Träger hat das Gelenk $C$ die gleiche Wirkung wie ein Außenverschluss: der Abschnitt $CB$ wird als ein Träger in $C$ und $B$ gestützt.
:::

:::teorema{#ordine-di-calcolo titolo="Reihenfolge der Berechnung eines Gerberträger"}
Die Reaktionen eines Gerber Balkens werden anhand der gezogenen Merkmale berechnet, die keine anderen Züge stützen, und auf die tragenden Züge zurückgehen. Für jeden getragenen Abschnitt werden die Reaktionen seiner Bindungen, einschließlich der Kraft des Gelenks, berechnet; diese Kraft, die sich von der Richtung verändert, wird zu einer konzentrierten Last, die auf das äußerste Ende des Tragstücks aufgebracht wird. Die Regel folgt dem Theorem über das Gleichgewicht einer zusammengesetzten Struktur und dem Prinzip der Aktion und Reaktion.
:::

:::esempio{titolo="Berechnung des Gerber-Bodens der Abbildung"}
Das aufgehängte Segment $CB$ trägt $P = 20\,\mathrm{kN}$ Kraft bei mittlerer Spannweite, also $V_B = Y_C = 10\,\mathrm{kN}$, wo $Y_C$ die Kraft ist, die der Ausleger auf Balken $CB$ ausübt. Kragträger $AC$ trägt daher eine Abwärtskraft bei $C$ Magnituden $10\,\mathrm{kN}$, und sein Gleichgewicht gibt
$$
\begin{cases}
V_A - Y_C = 0 \\[4pt]
M_A - 4\,Y_C = 0
\end{cases}
\qquad\Longrightarrow\qquad
V_A = 10\,\mathrm{kN}, \quad M_A = 40\,\mathrm{kN\,m} .
$$
Der Reaktionsmoment an der Einspannung ist gegen den Uhrzeigersinn. Als Kontrolle ist der resultierende Moment etwa $B$ der Kräfte, die auf den gesamten Balken wirken, $M_A - 8\,V_A + 2\,P = 40 - 80 + 40 = 0$.

::struttura{nodi="A,0,0;C1,4,0,-;C2,5,1.6,-;B,9,1.6" aste="A-C1;C2-B" vincoli="A,incastro,180" forze="7 1.6,0,-1.8,P;C1,0,-1.1,Y_C" reazioni="C2,0,1.1,Y_C;B,0,1.1,V_B;A,0,1.1,V_A" coppie="A,1,M_A" etichette="3.9,0.35,C;4.75,1.95,C" punti="4,0;5,1.6" titolo="Zuerst berechnet man den oben gezeigten Einhängeträger $CB$. Die Kraft $Y_C$ wirkt in entgegengesetzter Richtung auf den Kragträger $AC$"}

:::

:::attenzione
Die Kraft, die der Träger mit dem Träger austauscht, ist nicht immer auf dem Träger nach unten gerichtet. Wenn der getragene Teil über seine Stütze hinaus sprunghaft ist, kann er dazu neigen, sich an das Gelenk zu heben. Zum Beispiel mit dem Gelenk $C$ in $x = 2\,\mathrm{m}$, dem Loslager $B$ in $x = 4\,\mathrm{m}$ und einer Kraft von $10\,\mathrm{kN}$ nach unten zum freien Extrem in $x = 5\,\mathrm{m}$, gibt das Gleichgewicht bei der Drehung des Streckens um $C$ $V_B = 15\,\mathrm{kN}$ und dann $Y_C = 10 - 15 = -5\,\mathrm{kN}$: das Gelenk hält den Balken nach unten, und auf dem Träger wirkt eine Kraft von $5\,\mathrm{kN}$ nach oben.
:::

## Innere Pendelstäbe und parallele Pendelstabpaare

Gelenke sind eine Möglichkeit, Körper zu verbinden. Im Allgemeinen überträgt eine interne Verbindung die Kraft- und Momentkomponenten, die mit den relativen Bewegungen, die sie zurückhält, verbunden sind.

:::definizione{#pendolo-interno titolo="Innerer Pendelstab"}
Ein **interner Link** ist ein gerades Glied, das an beiden Enden befestigt ist und zwei Körper verbindet. Es hält nur die Veränderung des Abstandes zwischen seinen Befestigungspunkten zurück, so dass es eine einzige skalare Beschränkung auf sich zieht und eine Kraft entlang seiner Achse überträgt. Das Unbekannte ist die Normalkraft $N$ im Glied, die als positiv unter Zug genommen wird. Ein Beispiel ist ein Bogen **Tie**, der die beiden Federungen verbindet und den Schub trägt.
:::

::::teorema{#asta-scarica-incernierata titolo="Stab kreisförmig an den beiden Enden"}
Betrachten Sie einen starren Körper, der mit dem Rest einer Struktur nur durch Gelenke $P$ und $Q$ verbunden ist und keine aufgetragenen Lasten trägt. Die Kräfte, die an den beiden Gelenken darauf ausgeübt werden, sind gleich und entgegengesetzt und wirken entlang der Linie $PQ$. Der Körper fungiert daher als zwei-Kraft-Stäbe, auch wenn seine Achse gebogen ist, und führt nur ein unbekannt.

:::dimostrazione
Nur die beiden Gelenkkräfte wirken auf den Körper. Moment Gleichgewicht um $P$ erfordert die Kraft bei $Q$ angewendet, um Null Moment um $P$, so dass seine Wirkungslinie durch $P$ geht und fällt mit Linie $PQ$. Das Kräftegleichgewicht erfordert dann, dass die Kraft bei $P$ gegenüber der bei $Q$ steht.
:::
::::

:::definizione{#doppio-pendolo-interno titolo="Inneres paralleles Pendelstabpaar"}
Eine **interne Doppelpendel** verbindet zwei Körper durch zwei parallele Links. Es hält relative Verschiebung parallel zu den Pendelstäben und relative Rotation, während relative Verschiebung senkrecht zu den Pendelstäben erlaubt. Es erlegt daher zwei skalare Bindungen und überträgt eine Kraft parallel zu den Verbindungen und ein Paar. Wenn die Verbindungen parallel zur Achse eines Balkens verlaufen, überträgt die Verbindung Normalkraft und Biegemoment, ohne Querkraft.

::struttura{nodi="A,0,0;C,4,0;B,7,0" aste="A-C;C-B" interni="C,doppio-pendolo,0" vincoli="A,incastro,180;B,carrello" carichi="A,B,0.6,0.6,q" quote="A,C,4 m,0.8;C,B,3 m,0.8" titolo="Innere Parallelführung in $C$ mit Stäben parallel zur Balkenachse. Zwischen beiden Abschnitten werden eine Horizontalkraft und ein Moment übertragen"}

:::

::::teorema{#equazione-ausiliaria-doppio-pendolo titolo="Hilfsgleichungen für Pendel und Doppelpendeln"}
Betrachten wir eine Struktur im Gleichgewicht, die durch eine einzige innere Verbindung in zwei Teile geteilt wird. Die folgenden Gleichungen gelten für die äußeren Kräfte (Lasten und Reaktionen), die auf beiden Seiten wirken.

- Wenn zwei parallele Verbindungen in Richtung $\vec{d}$ verlaufen, so werden die Komponenten der Kräfte in Richtung senkrecht zu $\vec{d}$ Summe auf Null.
- Wenn die Verbindung eine einzige Verbindung mit Achse $r$ ist, ist die Summe der Momente um einen beliebigen Punkt auf $r$ Null.

In dem gezeigten Balken übertragen die parallelen Verbindungen keine vertikale Kraft, so dass Rolle $B$ die gesamte Last auf Segment $CB$ trägt, was $V_B = q \cdot \overline{CB}$ ergibt.

:::dimostrazione
Im ersten Fall wird das Gleichgewicht an die Übertragung des Teils in die senkrechte Richtung zu den Bielles geschrieben. Die Kraft, die durch das Doppelpendel übertragen wird, ist parallel zu $\vec{d}$ und sein Drehmoment trägt nicht zu den Translationsgleichungen bei, so dass in der Gleichung nur die äußeren Kräfte verbleiben. Im zweiten Fall wird das Gleichgewicht bei der Drehung des Teils um einen Punkt von $r$; die Kraft der Zweiecke hat die Handlungsgeraden $r$, also ist ihr Moment in diesem Punkt null.
:::
::::

## Portalrahmen und mehrteilige Rahmen

:::definizione{#portale-a-tre-cerniere titolo="Dreigelenkrahmen"}
Ein **Portal mit drei Gelenken** besteht aus zwei L-förmigen Körpern, die jeweils aus einem Recht und einem Teil des Querwegs bestehen, die in den Basen $A$ und $E$ mit dem Boden verbunden sind und durch den inneren Gelenk $C$ auf dem Querweg miteinander verbunden sind. Es hat $n = 2$ und $s = 2 + 2 + 2 = 6$ und ist statisch bestimmt, wenn die drei Gelenke $A$, $C$, $E$ nicht ausgerichtet sind.

Die vier äußeren Reaktionen werden mit den drei globalen Gleichungen und der Hilfsgleichung in $C$; die Kräfte im Gelenk werden dann aus dem Gleichgewicht eines der beiden Körper gewonnen.
:::

:::osservazione{#imposte-alla-stessa-quota}
Wenn die äußeren Gelenke $A$ und $E$ in der gleichen Höhe liegen, haben die horizontalen Reaktionen $H_A$ und $H_E$ keinen Arm gegenüber $A$ und $E$. Die Rotationsgleichung um $A$ enthält daher nur $V_E$ und um $E$ nur $V_A$, und die vertikalen Reaktionen werden als für einen Träger berechnet, der in $A$ und $E$ unterstützt wird. Die für einen der beiden Teile geschriebene Zusatzgleichung in $C$ enthält dann nur eine horizontale Unkenntnis.

Wenn die äußeren Gelenke in unterschiedlichen Höhen liegen, enthält die Rotationsgleichung um $A$ auch $H_E$, wobei der Arm dem Höhenunterschied entspricht. Dann löst man das System, das aus dieser Gleichung und der Hilfsgleichung für den Teil besteht, der $E$ enthält, beide in den Unbekannten $H_E$ und $V_E$.
:::

:::definizione{#telaio-zoppo titolo="Unsymmetrischer Rahmen"}
Es heißt **Telailo lappo**, ein Portal, in dem eine der beiden Ritten an der Basis und an der Querstraße gekreist ist. Wenn diese Säule keine Last trägt, zeigt der Satz für ein an beiden Enden befestigtes unbelastetes Glied, dass es nur eine Normalkraft überträgt. Die Reaktionen werden dann mit den drei Gleichgewichtsbedingungen des L.

::struttura{nodi="A,0,0;B,0,4;C,5,4;D,5,0" aste="A-B;B-C;C-D" cerniere="C" vincoli="A,cerniera;D,cerniera" forze="B,1.3,0,F" reazioni="A,1.1,0,H_A;A,0,1.1,V_A;D,0,1.1,V_D" quote="A,B,4 m,0.8;B,C,5 m,-0.6" titolo="Unsymmetrischer Rahmen. Der Stiel $CD$ ist in $C$ und $D$ gelenkig gelagert und unbelastet, daher wirkt die Reaktion in $D$ vertikal"}

Mit $F = 10\,\mathrm{kN}$ in $B$ Drehung um $A$ des ganzen Rahmens gibt $5\,V_D - 4\,F = 0$, d.h $V_D = 8\,\mathrm{kN}$ nach oben; dann nach oben $V_A = -8\,\mathrm{kN}$, d.h $8\,\mathrm{kN}$ nach unten und $H_A = -10\,\mathrm{kN}$, d.h $10\,\mathrm{kN}$ Nach links.
:::

:::attenzione
Das extreme Recht ist nur dann als Pendel anzusehen, wenn es entleert ist. Mit einer auf das Recht aufgebrachten Last, z. B. Winddruck, sind die Kräfte in seinen beiden Gelenken nicht mehr an der Achse gerichtet: Das Recht $CD$ der Abbildung mit einer horizontalen Belastung von $3\,\mathrm{kN/m}$ überträgt in $C$ eine horizontale Kraft, und der Rahmen ist in zwei Körpern zu zerlegen.
:::

## Dreigelenkbogen und Horizontalschub

:::definizione{#arco-a-tre-cerniere titolo="Dreigelenkbogen"}
Ein **Drei-Gelenk-Bogen**besteht aus zwei gebogenen (oder geraden) Körpern, die in den**Einsätze**$A$ und $B$ mit dem inneren Gelenk $C$, genannt**Schlüssel**, verbunden sind. Der horizontale Abstand zwischen den Steuern ist der **Licht**$L$; der Anteil des Schlüssels an der Steuergerade ist der**Pfeil** $f$.

Mit vertikalen Belastungen reagieren Steuern auch mit horizontalen Kräften, die nach innen des Bogens gerichtet sind. Ihre gemeinsame Intensität $H$ wird **gestoßen** genannt. Der Schub ist für den Bogen im Vergleich zum Balken gekennzeichnet: Steuern müssen in der Lage sein, ihn zu tragen oder von einer Kette absorbiert zu werden.
:::

::struttura{nodi="A,0,0;C,6,4;B,12,0" aste="0 0-1 1.222;1 1.222-2 2.222;2 2.222-3 3;3 3-4 3.556;4 3.556-5 3.889;5 3.889-6 4;6 4-7 3.889;7 3.889-8 3.556;8 3.556-9 3;9 3-10 2.222;10 2.222-11 1.222;11 1.222-12 0" cerniere="C" vincoli="A,cerniera;B,cerniera" carichi="0 4.6,12 4.6,0.9,0.9,q" reazioni="A,1.6,0,H;A,0,1.6,V_A;B,-1.6,0,H;B,0,1.6,V_B" quote="A,B,L,0.8;6 0,C,f,-0.6" titolo="Parabolischer Dreigelenkbogen mit Gleichlast $q$ auf der horizontalen Projektion. Die Widerlager drücken mit dem Horizontalschub $H$ nach innen"}

::::teorema{#spinta-arco titolo="Reaktionen und Schub des Dreischarnier-Bogens"}
Betrachten Sie einen dreiflügeligen Bogen mit den Federungen $A$ und $B$ in derselben Höhe unter senkrechten Lasten allein. $V_A^0$ und $V_B^0$ sind die Reaktionen und $M_C^0$ das Biegemoment im Abschnitt mit der Koordinaten $x_C$ im **gleichwertigen einfach unterstützten Balken**, ein Balken von Spannweite $L$, der die gleichen vertikalen Lasten an den gleichen horizontalen Koordinaten trägt. Dann gilt
$$
V_A = V_A^0 ,
\qquad
V_B = V_B^0 ,
\qquad
H = \frac{M_C^0}{f} ,
$$
$H$ ist der Schub, wobei $H_A = H$ nach rechts und $H_B = -H$ nach links wirkt. Wenn die Last $q$ gleichmäßig über der horizontalen Projektion ist und die Krone bei Mitte Span ist, $M_C^0 = \dfrac{qL^2}{8}$, so
$$
H = \frac{qL^2}{8f} .
$$
So sind beispielsweise bei $q = 10\,\mathrm{kN/m}$, $L = 16\,\mathrm{m}$ und $f = 4\,\mathrm{m}$ die Ergebnisse $V_A = V_B = 80\,\mathrm{kN}$ und $H = \dfrac{10 \cdot 256}{32} = 80\,\mathrm{kN}$. Der Schub ist umgekehrt proportional zum Aufstieg, so dass ein flacher Bogen einen größeren Schub entwickelt als ein größerer.

:::dimostrazione
Die Idee ist, dass horizontale Reaktionen in den Gleichungen, die vertikale Reaktionen geben, nicht erscheinen und dass der Schub durch die Zusatzgleichung in $C$ erreicht wird. Das Gleichgewicht zur horizontalen Translation des Ganzen ergibt $H_A + H_B = 0$, weil die Lasten vertikal sind; es setzt $H_A = H$, $H_B = -H$. Die Steuern sind in der gleichen Höhe, so dass die horizontalen Reaktionen haben keine Arme gegenüber $A$ und $B$, und die Rotationsgleichungen um $A$ und $B$ entsprechen denen des gleichwertigen Trägers. Also $V_A = V_A^0$ und $V_B = V_B^0$.

Jetzt wird die Hilfsgleichung für Teil $AC$ um $C$ mit positiven Antihungern geschrieben. Die Reaktion $V_A$, die in $A$ im Abstand $x_C$ links von $C$ angewendet wird, ist jetzt $-V_A\,x_C$; die Reaktion $H$, die in $A$ in Höhe $f$ unter $C$ angewendet wird, hat jetzt $H f$. Die vertikalen Lasten des Teils $AC$ haben im gleichen Moment $C$, wie sie im gleichwertigen Balken sind, weil ihre Arme nur von den Axt-Hintergrunden abhängen; die Summe dieses Moments und $-V_A^0\,x_C$ ist das Gegenteil von dem Biegemoment $M_C^0$ des gleichwertigen Balkens, der definitionsgemäß das Moment ist, im Vergleich zu $C$ der Kräfte links von $C$ mit dem Vorzeichen der unteren Fasern angespannt. Die Hilfsgleichung ist also $H f - M_C^0 = 0$, von denen $H = \dfrac{M_C^0}{f}$. Für die einheitliche Last $V_A^0 = \dfrac{qL}{2}$ und
$$
M_C^0 = \frac{qL}{2} \cdot \frac{L}{2} - \frac{qL}{2} \cdot \frac{L}{4} = \frac{qL^2}{8} .
$$
:::
::::

:::osservazione{#meta-scarica}
Wenn eine der beiden Hälften des Bogens entladen wird, wird die Reaktion seiner Steuer auf der Linie, die die Steuer mit dem Schlüssel verbindet, durch das Theorem auf des Stabs an den beiden Extremen gekreist. Auf der anderen Hälfte wirken dann drei Kräfte: die Resultierende der Lasten, die Reaktion seiner Steuer und die Kraft, die in $C$ übertragen wird. Drei nicht parallele Kräfte haben die gleichen Wirkungslinien an einem Punkt, so dass die Reaktion der Laststeuer durch Punkt $K$ geht, wo die Linie $BC$ die Handlungsgeraden der Last trifft.

::struttura{nodi="A,0,0;C,6,4;B,12,0" aste="0 0-1 1.222;1 1.222-2 2.222;2 2.222-3 3;3 3-4 3.556;4 3.556-5 3.889;5 3.889-6 4;6 4-7 3.889;7 3.889-8 3.556;8 3.556-9 3;9 3-10 2.222;10 2.222-11 1.222;11 1.222-12 0" cerniere="C" vincoli="A,cerniera;B,cerniera" forze="3 3,0,-2,P" tratteggi="12,0 3,6;0,0 3,6;3,3 3,6" punti="3,6,K" quote="A,3 0,3 m,0.8;3 0,B,9 m,0.8" titolo="Die Hälfte $CB$ ist unbelastet. Die Reaktion in $B$ wirkt längs $BC$ und die Reaktion in $A$ verläuft durch $K$"}

Mit $L = 12\,\mathrm{m}$, $f = 4\,\mathrm{m}$ und $P = 12\,\mathrm{kN}$ bei $x = 3\,\mathrm{m}$ ergibt der äquivalente Balken $V_A = 9\,\mathrm{kN}$ und $V_B = 3\,\mathrm{kN}$. Die Gerade $BC$ Salz von $4\,\mathrm{m}$ alle $6\,\mathrm{m}$, dann $H = \dfrac{6}{4}\,V_B = 4{,}5\,\mathrm{kN}$, der gleiche Wert wie die Formel $H = \dfrac{M_C^0}{f} = \dfrac{3 \cdot 6}{4}\,\mathrm{kN}$. Die Gerade $AK$ ist $\dfrac{6}{3} = 2$ und $\dfrac{V_A}{H_A} = \dfrac{9}{4{,}5} = 2$.
:::

## Lasten an Gelenken

:::osservazione{#carico-nella-cerniera}
Eine Kraft, die gerade in einem inneren Gelenk angebracht wird, ist einem der angeschlossenen Körper zuzuschreiben: zum Beispiel dem am Ende des Tragstücks getragenen Teil oder dem Gelenk, der als ein Körper für sich behandelt wird. Die externen Reaktionen sind unabhängig von dieser Wahl, weil die Kraft in den globalen Gleichungen an der gleichen Stelle erscheint, die der Körper empfängt. Die Gelenkkräfte ändern sich, da die angewandte Kraft jetzt auf der einen Seite der Verbindung oder der anderen eingeschlossen ist.

Im Revier Gerber mit dem eingeklemmten Kragträger $AC$, dem Gelenk $C$ in $x = 2\,\mathrm{m}$, dem Loslager $B$ in $x = 6\,\mathrm{m}$ und der Kraft $P = 12\,\mathrm{kN}$ in $C$ wird in jedem Fall $V_B = 0$, $V_A = 12\,\mathrm{kN}$ und $M_A = 24\,\mathrm{kN\,m}$ erreicht. Wenn $P$ wird auf den Abschnitt angewendet $CB$ das Gelenk überträgt $Y_C = 12\,\mathrm{kN}$; wenn es auf dem Kragträger angewendet wird, hat es $Y_C = 0$.

Für ein konzentriertes Paar ist die Wahl Teil der Daten: Das Gelenk sendet keine Paare, so dass ein Paar "in $C$" auf einem der beiden Körper angewendet wird und der Text muss sagen, welcher.
:::

## Vorgehen und Überprüfung

:::osservazione{#procedura-strutture-composte}
Um eine statisch bestimmte Zusammensetzung zu analysieren, gehen Sie wie folgt vor.

- Die Einrichtungen und Bindungen ermitteln, prüfen, ob $s = 3n$ vorhanden ist, und überprüfen, ob die Beschränkungen ordnungsgemäß angeordnet sind.
- Das freie Körperdiagramm des gesamten Tragwerks wird mit positiven externen Reaktionen nach den Achsen gezeichnet und die verteilten Lasten durch ihre Ergebnis, die durch die einzelnen Abschnitte gezogen werden, ersetzt: ein Ergebnis, das sich auf einem Gelenk erstreckt, wird zwischen den beiden Körpern aufgeteilt.
- Die globalen Gleichungen und eine zusätzliche Gleichung für jede innere Bindung werden geschrieben, indem die Pole so ausgewählt werden, dass sie nur wenige Unbekannte für Gleichungen haben: Ein äußerer Gelenk als Pol beseitigt seine beiden Reaktionen.
- Trennen Sie die Struktur in Körper und bestimmen Sie die inneren Verbindungskräfte aus dem Gleichgewicht eines Körpers.
- Geben Sie die Richtung jeder Reaktion an.
:::

:::osservazione{#verifica-globale}
Nachdem alle unbekannten Werte berechnet wurden, muss eine nicht verwendete Balancegleichung Null ergeben. Normalerweise wird das Gleichgewicht bei der Drehung des gesamten Tragwerks um einen anderen als die bereits ausgewählten Pol oder das Gleichgewicht des anderen Körpers verwendet, das nicht zur Berechnung der Kräfte im Gelenk verwendet wird. Diese zweite Überprüfung kontrolliert auch die Verse der inneren Kräfte: Auf dem zweiten Körper sind die Kräfte in das Gelenk mit dem Zeichen zu setzen, das dem auf dem ersten verwendet wird.

Für den Portalrahmen mit horizontaler Kraft $F = 12\,\mathrm{kN}$ im Beispiel auf der Hilfsgleichung, nimmt man Momente für den gesamten Rahmen etwa $C$
$$
-3\,V_A + 3\,H_A + 3\,V_E + 3\,H_E + 0 \cdot F = 18 - 18 + 18 - 18 = 0 ,
$$
weil Kraft $F$ bei der Höhe von $C$ wirkt und daher einen Null-Moment-Arm von etwa $C$ hat.
:::
