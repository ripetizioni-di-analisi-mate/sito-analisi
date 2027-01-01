---
titolo: "Fachwerke, Knotenpunktverfahren und Ritterschnitt"
sommario: "Wie man statisch bestimmte Fachwerke erkennt und die Stabkräfte mit dem Knotenpunktverfahren und dem Ritterschen Schnittverfahren berechnet."
---

## Das Fachwerkmodell

Fachwerke sind leichte Tragwerke aus schlanken, zu Dreiecken verbundenen Stäben. Beispiele sind Dachbinder, Brücken, Gittermasten und Krane. Mit dem folgenden Modell lässt sich ihre Berechnung auf das Gleichgewicht einzelner Knoten zurückführen.

:::definizione{#travatura-reticolare titolo="Rasterbalken"}
Eine **Retertravation** ist ein System von Stäbe, die an den Extremen an so genannten Punkten **Noden** miteinander verbunden sind und die folgenden Annahmen erfüllen:

- Die Stangen sind gerade und ihr Gewicht ist vernachlässigbar oder bereits auf Knoten verteilt.
- Die Fugen sind ideale Reibungslose Pins, so dass jedes Glied an seinen Enden frei rotieren kann.
- Externe Belastungen und Lagerreaktionen wirken nur an Gelenken.

Die Zahl der Knoten wird mit $n$ angegeben, die Anzahl des Stabsen mit $a$ und die Zahl der einfachen äußeren Bindungen mit $v$ (ein Außenverschluss zählt $2$, ein Loslager oder ein Pendel zählt $1$). Die königlichen Balken haben geschweißte oder geschweißte Knoten; das Gelenkmodell gibt jedoch eine gute Schätzung der Anstrengungen, wenn die Stäbe schlank sind und die Lasten in die Knoten gelangen, und auf ihr beruht das Stabprojekt.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;F-C;H-C" reticolare=1 vincoli="A,cerniera;E,carrello" forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;D,E,3 m,1.3;12 0,12 4,4 m,0.8" titolo="Fachwerk mit $n = 8$ Knoten, $a = 13$ Stäben und $v = 3$ einwertigen äußeren Bindungen, belastet an den Obergurtknoten"}

:::

::::teorema{#aste-solo-sforzo-normale titolo="Stäbe unterliegen nur normalen Belastungen"}
Im Fall des Modells unterliegt jede Stab eines Balancebalkens zwei gleichen und entgegengesetzten Kräften, die auf Extreme angewandt werden und die entlang des Stabssachse gerichtet sind. Der Stab ist daher angespannt oder gepresst und in jedem Abschnitt nur die normale, konstante Belastung entlang des Stabs. Eine solche Stab heißt **biella**. Das Ergebnis reduziert den Druckzustand jedes Stabs auf eine einzige Zahl.

:::dimostrazione
Die Idee ist, dass ein Körper, der unter zwei Kräften ausbalanciert ist, sie auf derselben Linie hat. Der Stab $AB$ wird isoliert. Da es keine Last entlang des Stabs gibt und das Gewicht unerheblich ist, wirken auf des Stabs nur die Kräfte, die die Gelenke $A$ und $B$ Sie übertragen sie; denn die Gelenke sind  Reibungslos, sie senden keine Paare. Auf des Stabs wirken zwei Kräfte, $\vec{F}_A$ in $A$ und $\vec{F}_B$ in $B$. Das Gleichgewicht der Translation gibt $\vec{F}_B = -\vec{F}_A$. Das Gleichgewicht bei der Drehung um $A$ erfordert, dass der $\vec{F}_B$-Moment gegenüber $A$ null ist, so dass die Aktionsgeraden von $\vec{F}_B$ $A$ beträgt. Dann wirken beide Kräfte auf der Gerade $AB$, die für eine gerade Stab ihre Achse ist. Durch das Schneiden der Stange in irgendeinem Abschnitt erfordert das Gleichgewicht eines der beiden Stämme im Abschnitt eine Normalkraft von $|\vec{F}_A|$, und daher ist die normale Belastung in allen Abschnitten gleich.
:::
::::

:::definizione{#sforzo-nelle-aste titolo="Druck im Stab und Zeichenvereinbarung"}
Die **Städtekraft**$N_{AB}$ im Stab $AB$ ist seine konstante Normalkraft, positiv in**Anspannung**und negativ in**Kompression**. Bei der gemeinsamen $A$ übt der Stab die Kraft aus
$$
\vec{N}_{AB} \text{ angesetzt in } A = N_{AB}\,\hat{e}_{AB} ,
\qquad
\hat{e}_{AB} = \frac{\overrightarrow{AB}}{L_{AB}} ,
$$
wobei $\hat{e}_{AB}$ der Vers von $A$ zu $B$ und $L_{AB}$ die Länge des Stabs ist. Mit anderen Worten, eine angespannte Stab *Ziehen* seine Knoten zu sich und eine Tablette sie *schieben* Weit weg. Mit diesem Schreiben setzen sich die Knotengleichungen immer mit den unbekannten Zugbeanspruchungen, und das Ergebniszeichen sagt, ob die Stange gespannt oder komprimiert ist. Zum Beispiel bedeutet $N_{AB} = -20\,\mathrm{kN}$, dass der Stab $AB$ mit $20\,\mathrm{kN}$ komprimiert wird.

::struttura{nodi="A,0,0;B,4,0" aste="A-B" reticolare=1 forze="-1.3 0,-1.3,0,;5.3 0,1.3,0," etichette="-1.1,0.35,N_AB;4.6,0.35,N_AB" riferimento=0 titolo="Die Knoten ziehen an den Enden des Zugstabs mit nach außen gerichteten Kräften vom Betrag $N_{AB} > 0$. Der Stab zieht jeden Knoten mit einer gleich großen entgegengesetzten Kraft zu sich hin"}

:::

## Abzählen von Stäben und Bindungen

Bevor Sie die Stabkräfte finden, überprüfen Sie, ob das Fachwerk statisch bestimmt ist. Die Zahl ergibt sich daraus für ein System von starren Körpern.

:::richiamo{titolo="Die Begrenzungen für ein starres System"}
Ein flaches System von $c$ starren Körpern hat $3c$ Grad der Freiheit; wenn $s$ die Anzahl der einfachen Bindungen, $l$ Grad der Labilität und $i$ Grad der Überstabilisatorität, ist $3c - s = l - i$. Ein Gelenk, der $k$ Körper verbindet, entspricht $2(k - 1)$ einfachen Bindungen. Es wird auf die Bindungen und die kinematische Analyse verwiesen, wo die Zahl der Körper mit $n$ angegeben wird; hier $n$ zeigt die Zahl der Knoten an.
:::

::::teorema{#regola-2n titolo="Zustand 2n = a + v"}
Es wird ein Balken mit $n$ Knoten, $a$ Stangen und $v$ einfachen äußeren Bindungen gegeben, und es sind $l$ und $i$ seine Grade der Labilität und Hyperstatizität. Dann gilt
$$
2n - (a + v) = l - i .
$$
Daraus folgt, dass die Bedingung $2n = a + v$ ist *notwendig* damit der Balken statisch bestimmt ist ($l = i = 0$). Wenn $2n > a + v$ der Balken ist labil; wenn $2n < a + v$ ist statisch unbestimmt. Für die Pratt-Leuchte $12\,\mathrm{m}$, die von drei Kräften $P$, $2n = 16$ und $a + v = 13 + 3 = 16$ beladen ist, ist die Bedingung erfüllt.

:::dimostrazione
Es gilt als jede Stange als starren Körper, so dass die Körper sind $c = a$ und die Freiheitsgrade sind $3a$. Einfache Bande zählen. Im Knoten $j$ kommen $k_j$ Stangen, die durch ein inneres Gelenk verbunden sind, der $2(k_j - 1)$ einfache Bindungen entspricht, hinzu kommen die $v$ äußeren Bindungen. Jede Stab hat zwei Extreme, also $\sum_j k_j = 2a$ und
$$
s = \sum_{j = 1}^{n} 2(k_j - 1) + v = 4a - 2n + v .
$$
Die Ersetzung des Berichts $3c - s = l - i$ ergibt $3a - 4a + 2n - v = l - i$, das heißt $2n - (a + v) = l - i$. Wenn $2n > a + v$, dann $l - i > 0$ und dann $l \geq 1$; wenn $2n < a + v$, dann $i \geq 1$.
:::
::::

:::attenzione
Die Bedingung $2n = a + v$ reicht nicht aus. Im Balken in Abbildung $n = 6$, $a = 9$, $v = 3$, dann $2n = a + v = 12$. Der erste Kasten hat zwei Diagonalen und der zweite keine: Das Viereck $BCGE$ kann sich mit den Stangen um die Knoten drehen, und die Balken sind latibel ($l = 1$); im ersten Kasten ist eine Stange zusätzlich, und die Balken ist auch statisch unbestimmt ($i = 1$). Die Zählung muss stets von der Kontrolle der Versteigerungen und der Auflagen begleitet werden.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,0,3;E,3,3;G,6,3" aste="A-B;B-C;D-E;E-G;A-D;B-E;C-G;A-E;B-D" reticolare=1 vincoli="A,cerniera;C,carrello" quote="A,B,3 m,1.3;B,C,3 m,1.3" titolo="Es gilt $2n = a + v$, aber das Feld $BCGE$ bildet ein Gelenkviereck. Das Fachwerk ist zugleich beweglich und statisch unbestimmt"}

:::

:::definizione{#travatura-semplice titolo="Einfaches Fachwerk"}
Ein Balken wird **einfach** genannt, wenn man aus einem Dreieck von drei Stangen baut und einen Knoten zu einer Zeit hinzufügt, die mit den Knoten verbunden ist, die bereits mit zwei *nicht ausgerichteten* Stäben vorhanden sind. Das Dreieck hat $3$ Knoten und $3$ Stangen und jeder Schritt fügt einen Knoten und zwei Stangen hinzu, dann in einem einfachen Balken
$$
a = 2n - 3 .
$$
Die Balken vom Typ Pratt, Howe und Warren, einschließlich des Lichts $12\,\mathrm{m}$, das von drei Kräften $P$ beladen ist, sind einfach: Sie werden vom Dreieck in der Nähe einer Halterung und in Richtung der anderen gebaut.
:::

::::teorema{#travatura-semplice-isostatica titolo="Die Stabilität der einfachen Balken"}
Ein einfacher Balken ist wie ein starrer Körper. Es ist statisch bestimmt, wenn es $v = 3$ richtig angeordnete äußere skalare Beschränkungen hat, was bedeutet, dass die Reaktionslinien weder parallel noch gleichzeitig an einem Punkt sind. Die Bedingung $2n = a + v$ gilt dann, weil $a + v = 2n - 3 + 3$.

:::dimostrazione
Das Anfangsdreieck ist unveränderlich, da drei bestimmte Längen ein Dreieck identifizieren. Der bereits gebaute Teil wird als unveränderlich angenommen und ein Knoten $P$ wird hinzugefügt, der an zwei Knoten $Q_1$ und $Q_2$ von nicht ausgerichteten Stangen angeschlossen ist. Eine Verschiebung von $P$ gegenüber dem bereits gebauten Teil, der der Stab $PQ_1$ nicht verlängert, ist senkrecht zu $PQ_1$ und eine, die nicht $PQ_2$ verlängert, ist senkrecht zu $PQ_2$. Da die beiden Stäbe nicht ausgerichtet sind, sind die beiden senkrechten Richtungen unterschiedlich, und daher ist die einzige zulässige Verschiebung die Null. Durch Induktion ist die gesamte Balken ist unveränderlich, d.h. es ist ein starrer Körper mit drei Grad Freiheit, und drei einfache, gut angeordnete Bindungen machen es statisch bestimmt, wie für den starren Körper des Themas über die kinematische Analyse.
:::
::::

## Lagerreaktionen eines Fachwerks

Ein statisch bestimmter, einfaches Balken ist ein starrer Körper, daher werden die Reaktionen vor den Anstrengungen mit den Gleichgewichtsbedingungen des gesamten Balkens berechnet.

:::osservazione{#reazioni-travatura titolo="Gleichgewichtsbedingungen für das ganze Balken"}
Für eine intern starre und gebundene Balken mit drei einfachen Bindungen bestimmen die drei Gleichgewichtsbedingungen, die für die gesamte Balkenschrift geschrieben wurden, die drei Reaktionen, wie für einen Balken; bei der Auswahl der Gleichungen und der Pole wird auf das Thema der Gleichgewichtsbedingungen und der Lagerreaktionen verwiesen. Der Stabsbemühungen sind innere Kräfte und erscheinen nicht in diesen Gleichungen. Für die Pratt-Bruchbalken Licht $12\,\mathrm{m}$, mit $P = 20\,\mathrm{kN}$, Gelenk in $A$ und Loslager in $E$,
$$
\begin{cases}
H_A = 0 \\[4pt]
12\,V_E - 20 \cdot 3 - 20 \cdot 6 - 20 \cdot 9 = 0 \\[4pt]
V_A + V_E - 3 \cdot 20 = 0
\end{cases}
$$
sind die Gleichungen für das horizontale Kräftegleichgewicht, das Momentengleichgewicht um $A$ und das vertikale Kräftegleichgewicht. Die Ergebnisse sind $V_E = 30\,\mathrm{kN}$ und $V_A = 30\,\mathrm{kN}$, beide nach oben, wie Symmetrie vermuten lässt.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;F-C;H-C" reticolare=1 forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" reazioni="A,1.5,0,H_A;A,0,1.5,V_A;E,0,1.5,V_E" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;D,E,3 m,1.3" titolo="Im Freikörperbild des Fachwerks ersetzen die Lagerreaktionen $H_A$, $V_A$ und $V_E$ die Lager"}

:::

## Knotenpunktverfahren

Sobald die Reaktionen bekannt sind, ist jedes Gelenk ein Gleichgewichtspunkt unter den Kräften seiner verbundenen Glieder und alle dort angewandten Lasten oder Reaktionen.

::::teorema{#equilibrio-del-nodo titolo="Knotengleichgewicht"}
Sowohl $A$ als auch $(x_A, y_A)$, in dem die Stäbe $AB_1, \dots, AB_k$ miteinander verbinden und die Last und die Reaktionen der Folge $(F_x, F_y)$ aufgebracht werden. Dann erfüllen die Anstrengungen die beiden Gleichungen
$$
\begin{cases}
\displaystyle\sum_{j = 1}^{k} N_{AB_j}\,\frac{x_{B_j} - x_A}{L_{AB_j}} + F_x = 0 \\[12pt]
\displaystyle\sum_{j = 1}^{k} N_{AB_j}\,\frac{y_{B_j} - y_A}{L_{AB_j}} + F_y = 0
\end{cases}
$$
horizontale und vertikale Übertragung. Berichte $\dfrac{x_{B_j} - x_A}{L_{AB_j}}$ und $\dfrac{y_{B_j} - y_A}{L_{AB_j}}$ sind die kleinen Kosetts, die der Stab leiten, die von $A$ Richtung des Ungleichheitszeichens $B_j$; für eine Prognoseversteigerung $3\,\mathrm{m}$ und $4\,\mathrm{m}$ und Länge $5\,\mathrm{m}$ gültig $\pm\dfrac{3}{5}$ und $\pm\dfrac{4}{5}$.

:::dimostrazione
Isolieren Sie den Joint, indem Sie die Stäbe, die dort treffen. Die am Gelenk wirkenden Kräfte sind die Stabkräfte, die definitionsgemäß $N_{AB_j}\,\hat{e}_{AB_j}$ und die bei $A$ angewandten Lasten und Reaktionen entsprechen. Alle diese Kräfte passieren $A$, so dass ihre Momente etwa $A$ verschwinden und die Momentengleichung identisch bleibt. Die Auflösung der beiden verbleibenden Kräftegleichgewichtgleichungen entlang der Achsen ergibt das angegebene Ergebnis.
:::
::::

:::osservazione{#metodo-dei-nodi titolo="Knotenpunktverfahren"}
Die **Knotenmethode** besteht darin, das Gleichgewicht der Knoten eines nach dem anderen zu schreiben, indem man jedes Mal einen Knoten wählt, in dem die Unbekannten am meisten zwei sind und die Unbekannten nicht ausgerichtet werden; das System von zwei Knotengleichungen gibt dann die beiden Anstrengungen. Normalerweise beginnt man bei einem gebundenen Knoten, nachdem man die Reaktionen berechnet hat, oder bei einem freien Knoten, in dem nur zwei Stäbe miteinander verbunden sind. Die Gleichungen der Knoten sind $2n$, die Unbekannten sind $a + v$; in einem statisch bestimmten Balken, wenn die $v = 3$ Reaktionen bereits vom globalen Gleichgewicht bekannt sind, bleiben drei Gleichungen der Knoten unbenutzt und dienen als **Prüfung**. Die Methode ist sinnvoll, wenn Sie die Stabkräfte in allen Stäbe wollen.
:::

:::esempio{titolo="Dreiecksfachwerk"}
Der gezeigte Traverse hat ein Gelenk bei $A$, ein Loslager bei $B$ und eine Abwärtskraft $P = 24\,\mathrm{kN}$ bei $C$. Die Stäbe $AC$ und $BC$ haben eine Länge von $5\,\mathrm{m}$. Symmetrie, $H_A = 0$ und $V_A = V_B = 12\,\mathrm{kN}$. Bei der Verbindung $A$ hat der Stab $AB$ den Unit Vektor $(1, 0)$ und der Stab $AC$ den Unit Vektor $\left(\dfrac{4}{5}, \dfrac{3}{5}\right)$, also
$$
\begin{cases}
N_{AB} + \dfrac{4}{5}\,N_{AC} = 0 \\[8pt]
\dfrac{3}{5}\,N_{AC} + 12 = 0
\end{cases}
\qquad\Longrightarrow\qquad
N_{AC} = -20\,\mathrm{kN},
\quad
N_{AB} = 16\,\mathrm{kN} .
$$
Die Stange $AC$ ist **komprimiert**und der Strom $AB$ ist**text**; für die Symmetrie $N_{BC} = -20\,\mathrm{kN}$. Der Knoten $C$ wurde nicht benutzt und liefert die Überprüfung: in der Vertikalen $-\dfrac{3}{5}(-20) - \dfrac{3}{5}(-20) - 24 = 12 + 12 - 24 = 0$.

::struttura{nodi="A,0,0;B,8,0;C,4,3" aste="A-B;A-C;B-C" reticolare=1 vincoli="A,cerniera;B,carrello" forze="C,0,-1.6,P" quote="A,B,8 m,1;8 0,8 3,3 m,0.8" titolo="Dreiecksfachwerk mit Kraft $P$ an der Spitze $C$"}

:::

## Nullstäbe

In vielen Traversen tragen einige Stäbe unter einem bestimmten Belastungszustand Nullkraft. Die Identifikation vor der Berechnung reduziert die Anzahl der Unbekannten.

::::teorema{#aste-scariche titolo="Nullstäbe"}
Betrachten Sie ein Gelenk $K$ ohne aufgetragene Lasten oder externe Stützen.

- Wenn nur zwei nicht-kollineare Stäbe sich mit $K$ treffen, sind beide **Null-force Stäbe**, also $N = 0$.
- Wenn sich drei Stäbe bei $K$ treffen und zwei kollinear sind, trägt das dritte Nullkraft und die beiden kollinearen Stäbe die gleiche Normalkraft.
- Wenn sich nur zwei kollineare Stäbe bei $K$ treffen, tragen sie die gleiche Normalkraft.

Die gleichen Schlussfolgerungen gelten, wenn im Knoten eine externe oder reaktive Kraft auf einer des Stabsen gerichtet ist: Sie ist wie eine zusätzliche Stab in derselben Richtung. Zum Beispiel in der Pratt-Bruchplatte des Lichts $12\,\mathrm{m}$ Knoten $B$ und $D$ haben zwei horizontale Stangen und eine Steigung, ohne Last, daher die Steigungen $BF$ und $DH$ Das ist ein Abfluss.

:::dimostrazione
Im ersten Fall wird das Gleichgewicht des Knotens in die Richtung senkrecht zur ersten Stab geschrieben: Es erscheint nur die zweite Stab mit dem Koeffizienten $\sin\theta \neq 0$, wobei $\theta$ der Winkel zwischen den beiden Stangen ist, so dass seine Belastung null ist; ebenso ist die Belastung der ersten. Im zweiten Fall erscheint nur die dritte Stab, wenn das Gleichgewicht auf die senkrechte Seite der beiden gestreckten Stangen projiziert wird, mit einem nicht-nullen Koeffizienten, da es nicht mit den anderen beiden angepaßt ist, und daher wird es entladen; die Projektion entlang der beiden gestreiften Stäbe gibt dann $N_1 - N_2 = 0$. Der dritte Fall folgt der Projektion entlang der beiden Stäben.
:::
::::

::struttura{nodi="K,0,0;A,-2.4,0;B,1.6,2.2;L,6,0;C,3.6,0;D,8.4,0;E,6,2.4" aste="K-A;K-B;L-C;L-D;L-E" reticolare=1 nomi=0 punti="0,0,K;6,0,K" etichette="-1.7,0.35,N_1 = 0;1.5,0.6,N_2 = 0;4.3,0.35,N_1;7.4,0.35,N_2 = N_1;6.4,1.6,N_3 = 0" riferimento=0 titolo="Unbelastete Knoten. Links zwei nicht kollineare Stäbe, rechts drei Stäbe, davon zwei kollinear"}

:::osservazione{#aste-scariche-necessarie titolo="Rolle der Versteigerungen"}
Ein Stab für einen Lastzustand hat keinerlei Belastung für andere Lastbedingungen. Außerdem wird die Zahl $a + v$ durch das Entfernen einer Stange aus einem statisch bestimmten Balken auf $2n - 1$ gesenkt und bei der Bedingung $2n = a + v$ wird der Balken labil. Im Pratt-Lichtbalken $12\,\mathrm{m}$ ohne den $BF$-Anbau würde der Knoten $B$ nur durch zwei gestreifte Stangen verbunden und könnte sich vertikal bewegen.
:::

## Rittersches Schnittverfahren

Wenn nur wenige Stabkräfte benötigt werden, ist es praktisch, jede einzelne Gleichung zu finden, ohne die Gelenke in Folge zu lösen.

:::definizione{#sezione-di-ritter titolo="Ritter-Abschnitt und Ritter-Punkte"}
Eine **Ritter-Abschnitt** ist eine Linie, die die Balken in zwei Teile teilt, indem sie drei Stangen durchschneidet, deren Geraden nicht durch einen gleichen Punkt gehen und nicht alle parallel sind. Der **Ritter-Punkt** einer der drei Stangen ist der Schnittpunkt der anderen beiden Geraden; sind die anderen beiden parallel, ist der Ritter-Punkt ihr unsachgemäßer Punkt. Im Pratt-Bruch der Lichtrichtung $12\,\mathrm{m}$ schneidet der vertikale Schnitt zwischen $x = 3\,\mathrm{m}$ und $x = 6\,\mathrm{m}$ die Stangen $FG$, $FC$ und $BC$: Ritter-Punkt $BC$ ist $F$, der Punkt $FG$ ist $C$, der Punkt $FC$ ist der unsachgemäße Punkt der Horizontalen.
:::

::::teorema{#metodo-di-ritter titolo="Rittersches Schnittverfahren"}
Betrachten wir einen Ritterabschnitt und einen der beiden Teile, in die er das Fachwerk teilt. Die Kraft $N_k$ in einem der Schnittelemente ergibt sich aus einer einzigen Momentengleichung für diesen Teil um den Ritterpunkt $R_k$ des Stabs:
$$
M_{R_k}^{\text{ext}} + M_{R_k}(N_k) = 0 ,
$$
bei positiven Gegenmomenten gegen den Uhrzeigersinn ist $M_{R_k}^{\text{ext}}$ der Moment, in dem etwa $R_k$ aller auf das isolierte Teil wirkenden Lasten und Reaktionen auftreten, und $M_{R_k}(N_k)$ der Moment der Schnittteilkraft, der angenommenen Zugkraft und daher vom isolierten Teil in Richtung Schnitt gerichtet ist. Jede Gleichung enthält nur eine unbekannte Elementkraft, so dass ein Fehler in einer Kraft sich nicht auf die anderen ausbreitet.

:::dimostrazione
Die Idee ist, einen Pol zu wählen, für den die beiden anderen Unbekannten keinen Arm haben. Der isolierte Teil ist im Gleichgewicht, so erfüllt er die Gleichgewichtsbedingungen für jeden Pol. Die Kräfte, die auf sie wirken, sind die in ihren Knoten angewandten Lasten und Reaktionen und die drei Kräfte der geschnittenen Stäbe, die jeweils durch ihre Stab geleitet werden. Die Geraden der beiden anderen Stäbe als $k$ gehen für $R_k$, so dass ihre Momente im Vergleich zu $R_k$ null sind. In der Rotationsgleichung um $R_k$ bleibt also nur der unbekannte $N_k$, der einen nicht-nullen Arm hat, weil seine Gerade nicht durch $R_k$ geht.
:::
::::

:::osservazione{#ritter-aste-parallele titolo="Zwei parallel geschnittene Stangen"}
Sind zwei der drei geschnittenen Stäbe parallel, ist der Ritterpunkt der dritten nicht geeignet und die Rotationsgleichung wird durch die Translationsgleichung des Teils in die Richtung ersetzt *senkrecht* Die beiden parallelen Stäbe erscheinen nicht und bleiben nur noch die dritte. In den horizontalen Strömungsbalken ist dies die vertikale Translationsgleichung, die die Kraft in der Diagonale gibt.
:::

:::esempio{titolo="Anstrengungen im zweiten Bereich des Anfangsbalkens"}
Bei $P = 20\,\mathrm{kN}$ und $V_A = 30\,\mathrm{kN}$ ist der linke Teil des Schnittes zu berücksichtigen, der die Gelenke $A$, $B$ und $F$ enthält. Angenommen, die Schnittgliedkräfte sind $N_{FG}$ bei $F$ nach rechts gerichtet, $N_{FC}$ bei $F$ nach $C$ mit Einheitsvektor $\left(\dfrac{3}{5}, -\dfrac{4}{5}\right)$ und $N_{BC}$ bei $B$ nach rechts gerichtet. Gegen den gegen den Uhrzeigersinn als positive Momente,
$$
\begin{cases}
-30 \cdot 3 + 4\,N_{BC} = 0 \\[6pt]
-30 \cdot 6 + 20 \cdot 3 - 4\,N_{FG} = 0 \\[6pt]
30 - 20 - \dfrac{4}{5}\,N_{FC} = 0
\end{cases}
$$
sind die Gleichungen für das Momentengleichgewicht um $F$, das Momentengleichgewicht um $C$ bzw. das vertikale Kräftegleichgewicht. Es folgt eine $N_{BC} = 22{,}5\,\mathrm{kN}$ (Zertiierung), eine $N_{FG} = -30\,\mathrm{kN}$ (Druck) und eine $N_{FC} = 12{,}5\,\mathrm{kN}$ (Zertiierung).

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;F-C;H-C" reticolare=1 forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" reazioni="A,0,1.5,V_A;E,0,1.5,V_E" tratteggi="4.6,-0.9 4.6,5.4" etichette="4.75,5.3,s" punti="3,4,,centro;6,0,,centro" titolo="Schnitt $s$ mit den Ritterpunkten $F$ für Stab $BC$ und $C$ für Stab $FG$. Für die Diagonale $FC$ liegt der Ritterpunkt im Unendlichen"}

:::

## Parallelgurtige Fachwerke

In parallelen Chord-Traversen nehmen die Schnittgleichungen eine Form an, die sofort erkennt, welche Stäbe unter Zug sind und welche unter Druck sind.

::::teorema{#correnti-e-diagonali titolo="Kraft in Strömungen und Diagonalen"}
Als Balken mit horizontalen Strömungen im Abstand von $h$ gelten vertikale Belastungen und ein vertikaler Abschnitt, der den Oberstrom, den Unterstrom und eine geneigte Diagonale des Winkels $\alpha$ auf der Horizontalen schneidet. • $V_s$ die Summe der senkrechten äußeren Kräfte (Aufgaben und Reaktionen) links vom Abschnitt, nach oben positiv, und mit $M_R$ der Moment der gleichen Kräfte im Vergleich zu einem Punkt $R$, positiv genommen, wenn es *Stunden*. Dann gilt

- der Untergurt hat Kraft $N_{\text{unten}} = \dfrac{M_{R_s}}{h}$, wobei $R_s$ das obere Chord-Gelenk der geschnittenen Diagonale ist;
- der Obergurt hat Kraft $N_{\text{oben}} = -\dfrac{M_{R_i}}{h}$, wobei $R_i$ das untere Chordgelenk der geschnittenen Diagonale ist;
- Die Diagonale trägt Kraft $N_d = \dfrac{V_s}{\sin\alpha}$, wenn sie von links nach rechts abfällt, und $N_d = -\dfrac{V_s}{\sin\alpha}$, wenn sie nach oben abfällt.

Für einen Träger mit unterer Belastung $M_R > 0$, dann ist der untere Strom angespannt und der obere Druck. Die Zahl $M_R$ entspricht dem Biegemoment des Trägers, der mit derselben Leuchte und den gleichen Lasten im Abschnitt der Assisse $x_R$, der sich im Thema der Beanspruchungsmerkmale auskennt, unterstützt wird: Die Strömungen bringen den Moment wie ein Armkraftpaar $h$, die Diagonale bringt vertikale Kräfte. Die Zeitumkehr ist die der Zeichenkonvention dieses Themas, in dem der glättende Moment positiv ist, wenn die unteren Fasern neigen und im Uhrzeigersinn der Kräfte, die links von ihr wirken, gleich ist. Das Symbol $M_R$ bedeutet dann einen Biegemoment, der Reaktionszeit einer Klemme wird mit $M_A$ und dem Drehmoment mit $\mathcal{M}$ angezeigt.

:::dimostrazione
Es gilt die Ritter-Sektionsmethode auf der linken Seite. Für den unteren Strom ist der Punkt Ritter $R_s$, die in Höhe $h$ über dem Strom liegt. Die Zugkraft des unteren Stroms auf der linken Seite ist nach rechts horizontal und hat im Vergleich zu $R_s$ Stunde gegen $h\,N_{\text{unten}}$ Uhr; die äußeren Kräfte haben gegen $-M_{R_s}$ Uhr. Die Rotationsgleichung gibt $h\,N_{\text{unten}} - M_{R_s} = 0$. Für den oberen Strom ist der Punkt Ritter $R_i$ in Höhe $h$ unter dem Strom, die Zugkraft nach rechts hat $-h\,N_{\text{oben}}$ Uhr gegen den Uhrzeigersinn und die Gleichung ist $-h\,N_{\text{oben}} - M_{R_i} = 0$. Für die Diagonale sind die Ströme parallel und die vertikale Übertragung wird geschrieben. Die Zugkraft der Diagonale auf der linken Seite ist auf die rechte Seite entlang der Diagonale gerichtet; ihre Vertikalkomponente ist $-N_d \sin\alpha$, wenn die Diagonale fällt und $N_d \sin\alpha$, wenn sie steigt. Gleichung $V_s - N_d\sin\alpha = 0$, oder $V_s + N_d\sin\alpha = 0$, gibt die These.
:::
::::

:::esempio{titolo="Prüfung des Anfangsbalkens"}
Im vorhergehenden Beispiel im Abschnitt $h = 4\,\mathrm{m}$, $R_s = F$ und $R_i = C$. Die Kräfte nach links geben $M_{R_s} = 30 \cdot 3 = 90\,\mathrm{kN\,m}$, $M_{R_i} = 30 \cdot 6 - 20 \cdot 3 = 120\,\mathrm{kN\,m}$ und $V_s = 30 - 20 = 10\,\mathrm{kN}$. Diagonal $FC$ nach rechts und $\sin\alpha = \dfrac{4}{5}$ abwärts, so
$$
N_{BC} = \frac{90}{4} = 22{,}5\,\mathrm{kN},
\qquad
N_{FG} = -\frac{120}{4} = -30\,\mathrm{kN},
\qquad
N_{FC} = \frac{10}{\frac{4}{5}} = 12{,}5\,\mathrm{kN},
$$
in Übereinstimmung mit dem Beispiel mit der Methode Ritters.
:::

## Typische Fachwerkformen

Die am häufigsten verwendeten Muster unterscheiden sich durch die Anordnung der Diagonalen, und das Theorem über die Bemühungen in den Strömungen und Diagonalen sagt in jedem, welche Stangen sie ziehen.

:::definizione{#travature-tipo titolo="Balken, Pratt, Howe, Warren und Kragträger"}
Betrachten Sie die parallelen Querträger einfach an ihren Enden unterstützt und tragen symmetrische nach unten Lasten, so dass $V_s > 0$ auf der linken Hälfte und $V_s < 0$ auf der rechten Seite. Durch die Gurt- und diagonalen Kraftverhältnisse ist eine innere Diagonale, die *nach unten* in Richtung Mittenspanne neigt, und eine, die *nach oben* in Richtung Mittenspanne neigt, unter Druck.

- Im Balken **Pratt** steigen die inneren Diagonalen in die Feldmitte ab, so dass sie **texte** sind und die Stützen komprimiert oder entladen werden. Es ist das Muster des Lichtbalkens $12\,\mathrm{m}$, das in Beispielen verwendet wird, in dem die Endenstangen $AF$ und $EH$ geneigt und Tabletten sind.
- Im Balken **Howe** steigen die inneren Diagonalen in die Feldmitte, also sind sie **Kaufe**, und die Steigungen sind angespannt oder entleert.
- Im Balken **Warren** steigen und fallen die Diagonalen abwechselnd und fehlen normalerweise die Kletterer; von einer Stütze zur Mitterstellung werden die Diagonalen abwechselnd gepresst und gestreckt.
- Im Balken **a Kragträger** ist ein Extrem an eine Wand gebunden und das andere frei; unter den Belastungen nach unten ist der obere und untere Strom angespannt.

Die Pratt-Layout eignet sich gut für Stahl, weil ihre längeren Stäbe, die Diagonalen, Zugkraft tragen und daher nicht anfällig für das Knicken von Kompressionsstämmen sind.

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,12,0;F,3,4;G,6,4;H,9,4" aste="A-B;B-C;C-D;D-E;F-G;G-H;A-F;E-H;B-F;C-G;D-H;B-G;D-G" reticolare=1 vincoli="A,cerniera;E,carrello" forze="F,0,-1.5,P;G,0,-1.5,P;H,0,-1.5,P" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;D,E,3 m,1.3" titolo="Beim Howe-Fachwerk steigen die Diagonalen $BG$ und $DG$ zur Mitte hin an"}

::struttura{nodi="A,0,0;B,3,0;C,6,0;D,9,0;E,1.5,2;G,4.5,2;H,7.5,2" aste="A-B;B-C;C-D;E-G;G-H;A-E;E-B;B-G;G-C;C-H;H-D" reticolare=1 vincoli="A,cerniera;D,carrello" forze="E,0,-1.2,P;G,0,-1.2,P;H,0,-1.2,P" quote="A,B,3 m,1.3;B,C,3 m,1.3;C,D,3 m,1.3;9 0,9 2,2 m,0.8" titolo="Warren-Fachwerk mit abwechselnd geneigten Diagonalen ohne Vertikalstäbe"}

::struttura{nodi="A,0,0;B,0,3;C,4,3;D,4,0;E,8,0" aste="A-B;B-C;C-E;A-D;D-E;C-D;A-C" reticolare=1 vincoli="A,cerniera,180;B,carrello,180" forze="E,0,-1.6,P" quote="A,D,4 m,1;D,E,4 m,1;0 0,0 3,3 m,-1.4" titolo="Kragfachwerk mit Festlager $A$ und Loslager $B$ an der Wand"}

:::

:::osservazione{#montanti titolo="Belastung durch die Stängel"}
Die Belastung in einem Berg entsteht aus dem Gleichgewicht zur vertikalen Übertragung seines Endenknotens, in dem sie nicht diagonal miteinander konkurrieren. Im Pratt-Bruch, das auf den Oberstrom geladen wird, befindet sich der Stütze $CG$ im Knoten $G$, wo die gestreiften Stangen $FG$ und $GH$ und die Last $P$ miteinander verbinden, dann $N_{CG} = -P$; die Stütze $BF$ und $DH$ werden für das Theorem auf den Entladungsstangen entladen. Wenn die gleichen Belastungen auf den unteren Strom aufgebracht werden, trägt der Stützer $BF$ die Last des Knotens $B$ und ist mit $N_{BF} = P$ gespannt.
:::
