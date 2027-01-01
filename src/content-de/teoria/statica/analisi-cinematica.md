---
titolo: "Lagerung, Verschieblichkeit und statische Bestimmtheit"
sommario: "Ebene Bindungen nach verhinderten Bewegungen und Reaktionen. Wie man anhand der Anzahl der Bindungen, der kinematischen Matrix und der Drehpole erkennt, ob ein Tragwerk beweglich, statisch bestimmt oder statisch unbestimmt ist."
---

## Äußere Bindungen

In der Kinematik ebener starrer Systeme ging es bisher nur darum, wie Bindungen den Drehpol beeinflussen. Hier ordnen wir die Bindungen nach ihrer Art, zählen sie und prüfen damit, ob sich ein Tragwerk bewegen kann.

:::definizione{#vincolo titolo="Einfache Bindung und Vielfältigkeit"}
Ein **Schritt** ist ein Gerät, das bestimmte Bewegungen eines starren Körpers verhindert. Eine *externe* Einschränkung schränkt die Verschiebung relativ zum Boden ein, während eine *interne* Einschränkung die Verschiebung relativ zu einem anderen Körper einschränkt. Ein **Einfacher Durchgang** verhindert nur eine einzelne Bewegungskomponente, d. h. die Verschiebung eines Punktes in eine zugewiesene Richtung oder die Drehung. Die **Mehrheit** einer Verpflichtung ist die Anzahl der einfachen Bindungen, die sie sich ausdrückt, d. h. die Zahl der unabhängigen Bedingungen, die sie für die Fahrten vorschreibt.

Wir gehen von Reibungslosen, bilateralen Zwängen und unendlichen Verschiebungen aus. Unter diesen Annahmen übt eine Beschränkung eine Reaktionskomponente für jede Verschiebungskomponente aus, die sie verhindert: eine Kraft in Richtung der zurückhaltenden Verschiebung oder einen Moment, wenn die Rotation zurückgehalten wird. Eine Bindung von $m$ führt somit $m$ unbekannte Reaktionen in die Gleichungen des Gleichgewichts ein.
:::

:::definizione{#vincoli-esterni titolo="Externe Bindungen des Plans"}
- **Karren** (oder Schiebestütze) in $A$: Der $A$-Punkt kann durch die Gleitebene fließt und der Körper kann um $A$ drehen, während die normale Verschiebung von $A$ zur Ebene verhindert wird. Die Vielfalt ist $1$. Die Reaktion $R_A$ ist zur Oberfläche normal und ihre Wirkungslinie verläuft durch $A$.
- **Pendolo** (oder Pendelstab) in $A$: starre Stange abgeladen, am Körper in $A$ und am Boden geflochten. Es verhindert, dass $A$ sich entlang der Verbindungsachse bewegt. Seine Vielfältigkeit ist $1$ und seine Reaktion wirkt entlang dieser Achse. Bei unendlichen Verschiebungen entspricht die Verbindung einem Loslager, deren Fahrtrichtung senkrecht zur Verbindung ist.
- **Scheiben** in $A$: verhindert die beiden Komponenten der $A$-Bewegung und lässt die Drehung frei. Die Vielfalt ist $2$. Die Reaktion durchläuft $A$ und kann in jede Richtung mit Komponenten $H_A$ und $V_A$ wirken.
- **Doppelpendel** (oder Zweipendel) in $A$: zwei parallele Bielle. Verhindert die Drehung und die Translation parallel zu den Bielle und lässt die Übertragung senkrecht zu den Bielle frei. Die Vielfalt ist $2$. Die Reaktion ist eine Kraft parallel zu den Bielle mit beliebiger Handlung gerade, d.h. eine Kraft parallel zu den Bielle angewendet in $A$ und einen Moment.
- **Fixed support** bei $A$: Alle Verschiebungen des Körpers sind zurückgehalten. Die Vielfältigkeit beträgt $3$, mit Reaktionskomponenten $H_A$ und $V_A$ und Moment $M_A$.

Das Trägersymbol identifiziert somit die unbekannten Reaktionen. Ein Balken mit einem Gelenk in $A$ und einem Loslager in $B$ auf einer horizontalen Ebene erhält vom Boden $H_A$, $V_A$ und die vertikale Reaktion $R_B$, drei unbekannt in allen.

::struttura{nodi="A,0,0,-;A2,1.4,0,-;B,2.6,0,-;B2,4,0,-;C,5.2,0,-;C2,6.6,0,-;D,7.8,0,-;D2,9.2,0,-;E,10.4,0,-;E2,11.8,0,-" aste="A-A2;B-B2;C-C2;D-D2;E-E2" vincoli="A,carrello;B,pendolo;C,cerniera;D,doppio-pendolo;E,incastro,180" etichette="0.7,-1.5,Loslager;3.3,-1.5,Pendelstab;5.9,-1.5,Gelenk;8.5,-1.5,Pendelstabpaar;11.1,-1.5,Einspannung" riferimento=0 titolo="Äußere Bindungen durch Loslager und Pendelstab (je $1$ Bindung), Festlager und Parallelführung (je $2$ Bindungen) sowie Einspannung ($3$ Bindungen)"}

:::

## Innere Bindungen

:::definizione{#vincoli-interni titolo="Innere Bindungen"}
Eine interne Beschränkung verbindet zwei Körper und verhindert einige ihrer *relativen* Verschiebungen.
- **Innenkreis** in $C$: Punkt $C$ hat die gleiche Verschiebung als Punkt des ersten Körpers und als Punkt der zweiten, während die relative Drehung frei bleibt. Die Vielfalt ist $2$. Bei $C$ übt jeder Körper auf den anderen eine gleiche und entgegengesetzte Kraft der beliebigen Richtung aus, mit Komponenten $X_C$ und $Y_C$.
- **Interne Zwei-Kraft-Verbindung**: eine unbelastete Stange, die an Punkt $P_1$ des ersten Körpers und Punkt $P_2$ des zweiten befestigt ist. Es verhindert, dass sich der Abstand zwischen $P_1$ und $P_2$ ändert, so dass die relative Verschiebung entlang der Verbindungsachse gleich Null ist. Die Vielfältigkeit beträgt $1$, und die übertragene Kraft wirkt entlang der Achse.
- **Doppel inneres Pendel**: zwei parallele Bielle zwischen den beiden Körpern. Verhindert relative Drehung und relative Verschiebung parallel zu den Bielle und lässt den relativen Verlauf senkrecht zu den Bille frei. Die Vielfalt ist $2$.
- **Innengehäuse**: Vermeidet jede relative Verschiebung, so dass die beiden Merkmale nur einen Körper bilden. Die Vielfalt ist $3$. Zwei an einem starren Gelenk geschweißte Stäbe, wie das Querträger- und die Stütze eines Rahmens, gehören zum gleichen Gehäuse.

::struttura{nodi="P,0,0,-;C,2,0,-;Q,4,0,-;P1,0,-1.6,-;R,2,-1.6,-;Q1,4,-1.6,-;P3,0,-3.2,-;S,2,-3.2,-;Q3,4,-3.2,-" aste="P-C;C-Q;P1-R;R-Q1;P3-S;S-Q3" cerniere="C" interni="R,pendolo,0;S,doppio-pendolo,0" etichette="2,0.55,Innengelenk;2,-1.05,innerer Pendelstab;2,-2.55,inneres Pendelstabpaar" riferimento=0 titolo="Verbindungen zweier Balkenteile durch ein inneres Gelenk ($2$ Bindungen), einen Pendelstab ($1$ Bindung) und eine Parallelführung mit waagerechten Stäben ($2$ Bindungen)"}

:::

::::teorema{#cerniera-tra-piu-corpi titolo="Mehrkörper-Gelenk"}
Ein inneres Gelenk verbinden $k$ Körper entspricht $k - 1$ einfachen Gelenken und hat daher eine Vielzahl $2(k - 1)$. Ein feststehender Gelenk, an den $k$ Körper angeschlossen sind, hat eine Vielzahl von $2k$ Körpern.

Typischerweise ist der Knoten eines Rahmens oder Balkens, in dem mehrere geschweißte Stangen aufeinandertreffen. Drei an einem gemeinsamen Gelenk zusammentreffende Stäbe geben $s = 2 \cdot (3 - 1) = 4$ skalare Bindungen, und zwei an denselben festen Pin angeschlossene Stäbe geben $s = 4$ an.

:::dimostrazione
Der gemeinsame Punkt $P$ hat eine Verschiebung als Punkt für jeden der $k$ Körper, und das Gelenk verlangt, dass diese Bewegungen alle gleich sind. Der erste Körper wird als Referenz ausgewählt und es wird verlangt, dass die Verschiebung von $P$ in jedem der anderen $k - 1$ Körper mit dem des ersten Körpers übereinstimmt; $k - 1$ gleiche Vektoren, d. h. $2(k - 1)$ Kletterbedingungen, werden erreicht. Die Bedingungen sind unabhängig, weil jedes Paar von Gleichmäßigkeiten die Parameter eines anderen Körpers enthält. Die Drehungen bleiben frei, so dass die Vielfalt $2(k - 1)$ ist. Wenn das Gelenk fest ist, muss die Verschiebung von $P$ in jedem der $k$ Körper null sein, so dass die Bedingungen sind $k$ Gleichmäßigkeiten zwischen Trägern, dh $2k$ Kletterbedingungen.
:::
::::

## Abzählen der Bindungen und Einteilung der Tragwerke

:::definizione{#gradi-di-liberta titolo="Grad der Freiheit und einfache Bindungen einer Struktur"}
Ein starrer Körper in der Ebene hat $3$ Grad Freiheit: die Verschiebung wird durch die beiden Komponenten $u_O$, $v_O$ der Verschiebung eines Punkts $O$, genannt Pol, und durch die Rotation $\varphi$ identifiziert. Eine Struktur aus $n$ starren Körpern hat somit $3n$ Grad Freiheit, bevor sie gebunden werden. Es wird mit $s$ die Anzahl der einfachen Bindungen der Struktur, dh die Summe der Vielzahl aller Zwänge, äußerlich und intern angegeben.

Um die Körper zu zählen, trennen sich die Teile der Struktur in den inneren Bindungen, die nicht in den Kasten fallen, während die Stäbe, die von starren Knoten kombiniert werden, zum gleichen Körper gehören. Das Portal mit zwei Säulen und einem starren Knotenträger, am linken Fuß festgebunden und mit einem rechten Fußwagen aufgelegt, ist ein einziger Körper mit $s = 3 + 1 = 4$.
:::

:::definizione{#grado-di-labilita titolo="Grad der Labilität und Grad der Überstatischen"}
Der **Labilitätsgrad** $l$ ist die Anzahl der unabhängigen Parameter, von denen die unendlichen Bewegungen abhängen, die mit den Bindungen kompatibel sind; wenn $l = 0$ die einzige kompatible Verschiebung die Null ist. **Grad der Hyperstatizität** $i$ ist die Anzahl der unabhängigen Systeme von Lagerreaktionen, die allein, ohne Belastung, ausgeglichen sind. Wenn $i > 0$ Balancegleichungen keine Reaktion bestimmen, kann eine Lösung mit einer beliebigen Zahl von Systemen multipliziert werden.

Mit anderen Worten, $l$ zählt die Bewegungen, die die Bindungen ermöglichen und $i$ zählt die einfachen Bindungen über. Ein Kragträger mit einem Loslager im Extrembereich hat $l = 0$, weil der Inkastro allein jede Bewegung verhindert und $i = 1$ hat, weil die Reaktion des Loslagers und die Reaktionen des Inkastros, die sie ausbalancieren, ein System bilden, das lastlos ausbalanciert ist.
:::

:::definizione{#classificazione-strutture titolo="Laubige, statisch bestimmte und statisch unbestimmte Strukturen"}
Eine Struktur ist
- **verschieblich** wenn $l > 0$: Die Bindungen erlauben mindestens eine Bewegung, und Gleichgewicht ist nur für bestimmte Lasten möglich;
- **statisch bestimmen** wenn $l = 0$ und $i = 0$: keine Bewegung möglich ist und die Gleichgewichtsgleichungen eine einzigartige Reihe von Reaktionen für jede Last geben;
- **statisch unbestimmt** wenn $l = 0$ und $i > 0$: keine Bewegung möglich ist, aber die Gleichgewichtsgleichungen allein bestimmen die Reaktionen nicht.

Eine verschiebliche Struktur kann auch $i > 0$ haben und ist dann sowohl verschieblich als auch statisch unbestimmt. Die Reaktionen statisch determinierender Strukturen werden im Kapitel statisches Gleichgewicht berechnet.
:::

## Kinematische Matrix, Verschieblichkeit und statische Unbestimmtheit

Jede skalare Einschränkung setzt eine lineare Gleichung auf die Verschiebungsparameter. Zusammengenommen bestimmen diese Gleichungen das kinematische Verhalten der Struktur.

:::definizione{#matrice-cinematica titolo="Kinematische Matrix"}
Für den Aufbau $j$ wählen Sie einen Bezugspunkt $O_j$ und nehmen seine Verschiebungskomponenten $u_j$ und $v_j$ und die Rotation $\varphi_j$ als Parameter. Von der Kinematik der planaren starren Körpersysteme ist die Verschiebung von Punkt $P$ des Körpers $j$
$$
u_P = u_j - \varphi_j\,(y_P - y_{O_j}) ,
\qquad
v_P = v_j + \varphi_j\,(x_P - x_{O_j}) .
$$
Ein Drehgestell oder Pendel in $P$ mit direkter Reaktion nach Vers $\hat n = (n_x, n_y)$ setzt $n_x u_P + n_y v_P = 0$. Eine Einschränkung, die die Rotation verhindert, verlangt $\varphi_j = 0$. Eine interne Beschränkung setzt die entsprechenden Bedingungen für die relative Verschiebung der beiden Körper auf. Dies ergibt $s$ homogene lineare Gleichungen in den $3n$ Parametern, geschrieben $A\,\mathbf{q} = \mathbf{0}$. Die Matrix $A$ mit $s$ Zeilen und $3n$ Spalten ist die **kinematische Matrix** der Struktur.

Bei einem Balken $AB$ der Spannweite $L$ mit einem Gelenk bei $A$, eines Loslagers bei $B$ auf einer horizontalen Fläche und einem Bezugspunkt bei $A$ sind die Bedingungen $u_A = 0$, $v_A = 0$ und $v_B = v_A + \varphi L = 0$. Also gilt
$$
A = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & L \end{pmatrix} ,
\qquad
\det A = L \neq 0 ,
$$
und das System hat nur die Nulllösung, so dass sich der Balken nicht bewegen kann.
:::

:::richiamo{titolo="homogene Rang- und Linearsysteme"}
$A$ sei eine Matrix mit $m$ Zeilen, $k$ Spalten und Rang $r$. Die Lösungen von $A\,\mathbf{q} = \mathbf{0}$ bilden einen Subraum der Dimension $k - r$, und die Transponierung $A^{T}$ hat den gleichen Rang $r$. Siehe das Kapitel über lineare Systeme und Rang in Linear Algebra.
:::

::::teorema{#relazione-labilita-iperstaticita titolo="Beziehung zwischen Freiheitsgrad, Bindungen, Labilität und Hyperstatizität"}
Betrachten Sie eine planare Struktur, die $n$ starre Körper mit $s$ Reibungslosen, bilateralen skalaren Bindungen umfasst, und lassen Sie $r$ der Rang seiner kinematischen Matrix $A$ sein. Dann gilt
$$
l = 3n - r ,
\qquad
i = s - r ,
$$
und somit
$$
3n - s = l - i .
$$
Insbesondere wird die Struktur statisch bestimmt, wenn und nur wenn $s = 3n$ und $\det A \neq 0$.

Der Bericht ermöglicht es, einen der beiden Grade zu ermitteln, wenn der andere bekannt ist. Ein Balken mit einer Steckdose in $A$ und einem Gelenk in $B$ hat $3n - s = 3 - 5 = -2$; der Einfassung allein verhindert jede Verschiebung, so $l = 0$ und folglich $i = 2$.

:::dimostrazione
Der Beweis nutzt die Tatsache, dass die Koeffizientenmatrix der Gleichgewichtsgleichungen die Umsetzung von $A$ ist.

Die mit den Bindungen kompatiblen Bewegungen sind die Lösungen von $A\,\mathbf{q} = \mathbf{0}$, die einen Teilraum der Größe $3n - r$ bilden, also $l = 3n - r$.

Betrachten wir die Reaktion $R$ eines Loslagers an der Stelle $P$ des Körpers $j$, die entlang $\hat n$ gerichtet ist. In den Gleichgewichtsgleichungen des Körpers $j$, nämlich horizontale Kraftbilanz, vertikale Kraftbilanz und Momentenbilanz um den Bezugspunkt $O_j$, hat die Reaktion Koeffizienten
$$
n_x ,
\qquad
n_y ,
\qquad
n_y\,(x_P - x_{O_j}) - n_x\,(y_P - y_{O_j}) ,
$$
wenn der dritte Koeffizient der unterzeichnete Hebelarm der Kraft um den Bezugspunkt ist. Die kinematische Bedingung für die gleiche Loslager ist
$$
n_x u_P + n_y v_P = n_x u_j + n_y v_j + \big[\, n_y\,(x_P - x_{O_j}) - n_x\,(y_P - y_{O_j}) \,\big]\,\varphi_j = 0 ,
$$
Die Zeile von $A$, die ihm entspricht, hat die gleichen Koeffizienten in den Spalten $u_j$, $v_j$, $\varphi_j$ und Null in den anderen Spalten. Das gleiche geschieht durch eine Bindung, die die Rotation verhindert, deren Reaktion nur in der Rotationsgleichung erscheint, und durch eine innere Bindung, deren Zeile gegensätzliche Koeffizienten auf den beiden Körpern hat, sowie durch die Reaktion, die auf den beiden Körpern in entgegengesetzten Versen wirkt. Daher wird empfohlen, $\mathbf{R}$ der Vektor der $s$ Nebenwirkungen und $\mathbf{f}$ der Beförderer, der die Ableitungen und die Momente der Lasten sammelt, $3n$ Balancegleichungen werden geschrieben
$$
A^{T}\,\mathbf{R} + \mathbf{f} = \mathbf{0} .
$$
Selbst-ausgeglichene Reaktionssysteme ohne aufgetragene Lasten sind die Lösungen von $A^{T}\mathbf{R} = \mathbf{0}$. Die Matrix $A^{T}$ hat $s$ Säulen und Rang $r$, so dass sein Lösungsraum die Dimensionen $s - r$ und $i = s - r$ hat. Die Subtraktion der beiden Gleichheiten ergibt $l - i = 3n - s$.

Wenn die Struktur statisch bestimmt ist, dann $l = i = 0$, so $r = 3n = s$ und $A$ ist quadratisch mit nicht Null determiniert. Umgekehrt, wenn $s = 3n$ und $\det A \neq 0$, dann $r = 3n$ und damit $l = i = 0$.
:::
::::

:::osservazione{#condizione-necessaria titolo="Zählen ist eine notwendige Bedingung"}
Da $l \ge 0$ und $i \ge 0$ impliziert das Verhältnis $3n - s = l - i$ $l \ge 3n - s$ und $i \ge s - 3n$. Es gibt drei Fälle.
- Wenn $s < 3n$, das Tragwerk ist verschieblich, mit $l \ge 3n - s$.
- Wenn $s > 3n$, die Struktur $i \ge s - 3n$ hat und entweder statisch unbestimmt oder sowohl verschieblich und statisch unbestimmt ist.
- Wenn $s = 3n$, ist es $l = i$, dann ist die Struktur statisch bestimmt, wenn $l = 0$ und labil und statisch unbestimmt, wenn $l > 0$.

Die Bedingung $s = 3n$ ist daher *notwendig* bei Isostatizität, aber nicht *hinreichend*. Um zu einem Schluss zu kommen, müssen wir $l = 0$ vom Rang der kinematischen Matrix oder von der Methode der Zentren überprüfen.
:::

:::attenzione
Die Zählung $s = 3n$ allein bestimmt nicht, dass eine Struktur statisch bestimmt ist. Ein Balken, der auf drei Loslager mit der horizontalen Gleitfläche gestützt wird, hat $n = 1$ und $s = 3 = 3n$, kann aber horizontal travel Bahnen ziehen, da keiner der drei Loslager horizontale Bewegungen verhindert. Also $l = 1$ und, aus dem Bericht, $i = 1$. Die drei vertikalen Reaktionen erscheinen in zwei nützlichen Gleichungen, vertikale Übertragung und Rotation, und eine horizontale Kraft auf den Balken kann nicht ausgeglichen werden.
:::

## Durch die Lagerung bestimmter Momentanpol

Die kinematische Matrix wächst mit steigender Körperzahl. Die Methode der Zentren erreicht die gleiche Schlussfolgerung durch geometrische Konstruktion, beginnend mit den für die Drehmitte durch jede Einschränkung erlaubten Standorten.

:::richiamo{titolo="Drehzentrum und Wirkung der Bindungen"}
Eine unendliche starre Verschiebung mit $\varphi \neq 0$ ist eine Drehung um einen einzigen Punkt $C$, die Drehung Mitte, und die Verschiebung eines Punkts $P$ ist senkrecht zu $CP$. Eine Übertragung ist eine Drehung um den unsachgemäßen Punkt der Richtung senkrecht zu den Bewegungen. Für einen Körper mit einer nicht-null-Bewegung:
- ein Pin bei $A$ erfordert, dass die Mitte $A$ beträgt;
- ein Loslager oder Zwei-Kraft-Verbindung bei $A$ erfordert, dass die Mitte auf der Wirkungslinie ihrer Reaktion liegt, möglicherweise an dem Punkt, der auf dieser Linie unendlich ist;
- eine Doppelpendellager erlaubt nur eine Verschiebung senkrecht zu den Pendelstäben, so dass das Zentrum der Punkt in Unendlichkeit in Richtung der Pendelstäbe ist;
- eine Einspannung erlaubt keine ungleich Nullverlagerung.

Siehe das Kapitel über die planare Starrkörperkinematik.
:::

::::teorema{#corpo-con-due-centri titolo="Körper mit zwei separaten Zentren"}
Wenn die Bindungen erfordern, dass das Drehzentrum eines starren Körpers zusammen mit zwei verschiedenen Punkten, entweder endlich oder in der Unendlichkeit, dann ist der Körper stationär.

Ein Balken mit einem Gelenk in $A$ und einem Loslager in $B$ auf einer horizontalen Ebene ist fest, weil sein Zentrum $A$ sein sollte und sollte auf der vertikalen für $B$ stehen, die nicht $A$ geht.

:::dimostrazione
Eine nicht-null-Bewegung hat nur ein Zentrum. Wenn $\varphi \neq 0$, ist die Mitte der einzigartige Punkt mit Nullverlagerung. Wenn $\varphi = 0$, der Körper verschiebt sich um $\vec{t} \neq \vec{0}$ und das Zentrum ist der einzigartige Punkt in der Unendlichkeit in Richtung senkrecht zu $\vec{t}$. Zwei unterschiedliche Zentren sind daher nur möglich, wenn die Verschiebung Null ist.
:::
::::

::::teorema{#tre-vincoli-semplici titolo="Körper mit drei einfachen Bindungen"}
Ein starrer Körper, der durch drei Loslager oder Pendel gebunden ist, mit den Reaktionen der Reaktionen $r_1$, $r_2$, $r_3$, ist statisch bestimmt, wenn und nur wenn die drei Geraden nicht durch einen Punkt, entweder direkt oder unbrauchbar, d.h. wenn sie nicht miteinander konkurrieren und nicht alle parallel sind.

Ein Gelenk entspricht zwei Pendeln unterschiedlicher Richtungen, die durch das Gelenk verlaufen, und ein doppeltes Pendel ist gleich zwei Pendeln parallel. Es folgen zwei häufige Fälle:
- ein Gehäuse mit einem Gelenk bei $A$ und eines Loslagers bei $B$ wird statisch bestimmt, wenn und nur, wenn die Reaktionslinie des Loslagers nicht durch $A$ verläuft;
- ein Körper mit einer Doppelpendellager und eines Loslagers wird statisch bestimmt, wenn und nur, wenn das Loslager Reaktion nicht parallel zu den Verbindungen ist.

:::dimostrazione
Wenn die drei Geraden durch einen Punkt $C$ gehen, bewegt die Drehung um $C$ jeden Punkt senkrecht zur Gerade, die ihn mit $C$ verbindet, d.h. entlang seiner Gleitebene; so ist es kompatibel mit den drei Bindungen und der Körper ist labil. Sind die drei Geraden parallel, so ist die Übertragung senkrecht zu ihnen mit den drei Bindungen kompatibel und der Körper ist noch labil.

Im Gegensatz dazu wird angenommen, dass die drei Geraden keinen gemeinsamen Punkt haben und dass der Körper eine nicht-nulle Verschiebung hat. Wegen der Wirkung von Loslager und Pendeln auf die Drehzentrum liegt das Zentrum auf $r_1$, $r_2$ und $r_3$, also ist es ein Punkt, der in den drei Geraden gegen die Voraussetzung häufig ist. Daher $l = 0$ und weil $s = 3 = 3n$ im Bericht $3n - s = l - i$ $i = 0$ gegeben wird.
:::
::::

## Ungünstig angeordnete Bindungen

:::definizione{#vincoli-mal-disposti titolo="Ungünstig angeordnete Bindungen"}
Die Bindungen einer Struktur sind **mal platziert**, wenn sie mit $s \ge 3n$, obwohl sie ausreichend zahlreich sind, eine nicht-null Verschiebung hinterlassen. Die kinematische Matrix hat dann den Rang $r < 3n$, mit $s = 3n$ hat man $\det A = 0$ und das Tragwerk ist labil und statisch unbestimmt, mit $l = i \ge 1$. Für einen einzelnen Körper folgen typische Fälle aus dem Körpertheorem mit drei einfachen Bindungen:
- drei Rollen oder zwei Kraftglieder mit parallelen Reaktionslinien;
- drei Rollen oder zwei Kraftverbindungen mit gleichzeitigen Reaktionslinien an einem Punkt;
- einem Gelenk und einem Loslager, deren Reaktionslinie durch den Stift verläuft;
- eine parallele Stütze und ein Loslager, deren Reaktion parallel zu den Verbindungen ist.

Für eine Mehrkörperstruktur ist ein typisches Beispiel ein Bogen mit drei kollinearen Gelenken.

::struttura{nodi="A,0,0;B,5,0" aste="A-B" vincoli="A,cerniera;B,carrello,0" tratteggi="0,0 5,0.9;-0.6,0 5.8,0" frecce="5,0,5,0.85,v_B" titolo="Festlager in $A$ und Loslager in $B$ mit horizontaler Lagerkraft durch $A$. Der Balken kann sich um $A$ drehen, weil sich $B$ vertikal entlang der Gleitfläche verschiebt"}

::struttura{nodi="A,0,0;D,4,0;B,8,0" aste="A-D;D-B" vincoli="A,pendolo,225;B,pendolo,315;D,carrello" tratteggi="0,0 4,4;8,0 4,4;4,0 4,4" punti="4,4,C,centro" titolo="Drei einwertige Lager mit Wirkungslinien durch $C$. Der Balken kann sich um $C$ drehen"}

:::

## Starrkörperketten und Polplanverfahren

:::richiamo{titolo="Polsätze für kinematische Ketten"}
Wenn zwei Körper $1$ und $2$ haben eine Verschiebung mit Drehungen nicht beide null, absolute Mitten $C_1$, $C_2$ und die entsprechende Mitte $C_{12}$ sind ausgerichtet, und mit den absoluten Zentren ist es wert $\varphi_1\,\overrightarrow{C_1 C_{12}} = \varphi_2\,\overrightarrow{C_2 C_{12}}$ (Erstes Theorem). Für drei Körper $1$, $2$, $3$ sind die entsprechenden Zentren $C_{12}$, $C_{23}$, $C_{13}$ ausgerichtet (zweite Theorem). Siehe das Kapitel über die planare Starrkörperkinematik.
:::

:::teorema{#centri-relativi titolo="Entsprechende Stelle, die durch eine interne Bindung auferlegt wird"}
$1$ und $2$ seien zwei Körper, die sich einer relativen Verschiebung von nicht Null unterziehen.
- Wenn sie durch ein inneres Gelenk bei $C$ verbunden sind, ist ihr relatives Zentrum $C_{12} = C$.
- Sind sie über eine interne Zwei-Kraft-Verbindung verbunden, liegt $C_{12}$ auf der Verbindungsachse.
- Wenn sie durch eine interne Doppelpendel verbunden sind, ist $C_{12}$ der Punkt an der Unendlichkeit in Richtung der Pendelstäbe, weil ihre relative Verschiebung eine Verschiebung ist, die senkrecht zu diesen Links steht.

Dies folgt durch die Anwendung der Bedingungen, die externe Unterstützungen auf ein Drehzentrum auf die relative Verschiebung der beiden Körper auferlegen.
:::

::::teorema{#metodo-dei-centri titolo="Zentrumsmethode"}
Es wird angenommen, dass eine Struktur mehrerer Körper eine Verschiebung hat und absolute Zentren aus äußeren Zwängen und relativen Zentren aus internen Zwängen gewonnen werden. Wenn diese Bedingungen zusammen mit den Theorien der kinematischen Ketten erfordern, dass jeder Körper zwei verschiedene Zentren hat, dann ist jeder Körper still und das Tragwerk ist nicht labil.

In der Praxis, Liste der möglichen Standorte des Zentrums für jeden Körper: spezifizierte Punkte, Linien oder Linien durch bekannte Zentren. Ein Körper, dessen Orte nicht gemeinsam sind, ist fest.

:::dimostrazione
Durch das Theorem auf einem Körper mit zwei verschiedenen Zentren, die Verschiebung jedes Körpers ist Null. Die einzige Verschiebung, die mit den Bindungen kompatibel ist, ist daher Null, also $l = 0$.
:::
::::

:::osservazione{#corpo-fermo-come-suolo titolo="Ein feststehender Körper verhält sich wie der Boden"}
Wenn ein Körper fest steht, wirken die inneren Bindungen, die ihn mit den anderen Körpern verbinden, auf diese als äußere Bindungen: ein innerer Gelenk mit einem festen Körper ist für den anderen Körper ein fester Gelenk, und ein inneres Doppelpendel wird zu einem äußeren Doppelpendel. Die Analyse geht dann weiter. Es wird ein Teil der Bodenstruktur in statisch bestimmter Weise identifiziert, der somit still steht, als Teil des Bodens betrachtet und mit den damit verbundenen Körpern fortgesetzt.

Wenn eine Reihe von Zentren, die mit allen Bindungen für eine Bewegung gefunden werden kann, ist die Struktur verschieblich, und die erste kinematische Kettensatz bezieht sich auf die Rotationen der Körper.
:::

:::esempio{titolo="Zweiköpfiger Gerberträger"}
Der Balken in der Abbildung besteht aus dem $AC$, in $A = (0, 0)$ eingeklemmten Kragträger und dem $CD$, verbunden mit dem Kragträger mit dem inneren Gelenk $C = (3, 0)$ und in $D = (7, 0)$ auf einem Loslager mit der horizontalen Schiebefläche. Es ist $n = 2$ und $s = 3 + 2 + 1 = 6 = 3n$. Der Kragträger ist fest, weil es feststeckt. Die Nummer $C$ ist daher still und das innere Gelenk ist für den Körper $CD$ ein fester Gelenk. Das Zentrum von $CD$ sollte daher $C$ sein und $D$ hoch stehen, was nicht $C$ reicht. Daher ist auch $CD$ still, $l = 0$ und, aus dem Bericht $3n - s = l - i$, $i = 0$, so dass der Balken ist **isostata**.

::struttura{nodi="A,0,0;C,3,0;D,7,0" aste="A-C;C-D" vincoli="A,incastro,180;D,carrello" cerniere="C" quote="A,C,3 m;C,D,4 m" titolo="Gerberträger mit eingespanntem Kragarm $AC$ und Einhängeträger $CD$"}

:::

## Dreigelenkbögen, Gerberträger und Portalrahmen

::::teorema{#arco-a-tre-cerniere titolo="Dreigelenkbogen"}
Zwei starre Körper $1$ und $2$ sollen bei $A$ und $B$ auf den Boden geheftet und mit einem inneren Gelenk bei $C$ verbunden werden. Das Tragwerk ist statisch bestimmt, wenn und nur wenn $A$, $B$ und $C$ nicht kollinear sind. Wenn sie kollinear sind, ist die Struktur sowohl verschieblich als auch statisch unbestimmt, mit $l = i = 1$.

Die Form der beiden Körper hat keinen Einfluss auf dieses Ergebnis, so dass der Satz gilt für Bögen, drei-gehörnte Portalrahmen und geneigte Balken.

::struttura{nodi="A,0,0;D,0,4;C,3,4;E,6,4;B,6,0" aste="A-D;D-C;C-E;E-B" vincoli="A,cerniera;B,cerniera" cerniere="C" tratteggi="0,0 3,4 6,0" quote="A,B,6 m,0.9;B,E,4 m" titolo="Beim Dreigelenkrahmen liegen $A$, $B$ und $C$ nicht auf einer Geraden. Der Rahmen ist daher statisch bestimmt"}

::struttura{nodi="A,0,0;C,4,0;B,8,0" aste="A-C;C-B" vincoli="A,cerniera;B,cerniera" cerniere="C" tratteggi="0,0 4,1.2 8,0" frecce="4,0,4,1.15,v_C" quote="A,C,4 m;C,B,4 m" titolo="Drei Gelenke auf einer Geraden. Bei $\varphi_2 = -\varphi_1$ verschieben sich die beiden Teile in die gestrichelte Lage. Der Balken ist daher beweglich"}


:::dimostrazione
Sie haben $n = 2$ und $s = 2 + 2 + 2 = 6 = 3n$, also stellen Sie einfach fest, ob $l = 0$. Nehmen Sie an, dass es eine nicht-null-Wechsel ist. Wenn der Körper $1$ fest steht, ist der Punkt $C$ still und der Körper $2$ hat zwei verschiedene Zentren, $B$ und $C$; dann ist auch der Körper $2$ still. Dasselbe geschieht, wenn man die beiden Körper vertauscht. Wenn beide Körper sich bewegen, sind die absoluten Zentren $C_1 = A$ und $C_2 = B$, das relative Zentrum ist $C_{12} = C$, und für das erste Theorem der kinematischen Ketten werden die drei Punkte ausgerichtet. Wenn also $A$, $B$ und $C$ nicht ausgerichtet sind, ist die einzige Verschiebung die Null und das Tragwerk ist statisch bestimmt.

Wenn $A$, $B$ und $C$ auf einer Gerade $r$ stehen, drehen sich die beiden Körper um $A$ und $B$ mit Drehungen $\varphi_1$ und $\varphi_2$. Als Punkt jedes Körpers bewegt sich $C$ senkrecht zu $r$. Empfohlen mit $a$ und $b$ die Assyssien mit einem Zeichen von $C$ lang $r$ gemessen von $A$ und $B$, die Verschiebung von $C$ gilt $\varphi_1 a$ als Körperpunkt $1$ und $\varphi_2 b$ als Körperpunkt $2$. Bei $\varphi_2 = \dfrac{a}{b}\,\varphi_1$ sind beide Bewegungen identisch, so dass eine nicht-null-Verschiebung stattfindet, die von dem einzigen Parameter $\varphi_1$ abhängt. Daher $l = 1$ und, aus dem Bericht $3n - s = l - i$, $i = 1$.
:::
::::

:::definizione{#trave-gerber titolo="Gerberträger"}
Ein **trave Gerber** ist ein gerader Balken auf mehreren Trägern, die mit inneren Gelenken statisch bestimmt hergestellt werden. Ein kontinuierlicher Balken mit einem Gelenk und $k - 1$ Karren, d.h. auf $k$ Stützen, ist ein Körper mit $s = k + 1$ und ist mit $i = k - 2$ statisch unbestimmt. Jedas innere Gelenk fügt einen einfachen Körper und zwei Bindungen hinzu, so erhöht er $3n - s$ von einem; um $3n - s = 0$ zu erreichen, dienen sie $k - 2$ inneren Gelenken.

Die Gelenkzahl gibt nur einen notwendigen Zustand. Die Gelenke müssen so angebracht werden, dass der Balken in Stufen analysiert werden kann, beginnend mit einem *tragenden Balken*, der statisch am Boden befestigt ist, und dann zu den *unterstützten Spannweiten*, die darauf ruhen. Zum Beispiel ist ein Balken auf vier Stützen mit einem festen Stift am linken Ende und beide inneren Gelenke in der ersten Spannweite verschieblich.
:::

:::osservazione{#maglia-chiusa titolo="Rahmen mit geschlossener Masche"}
Die Zählung setzt voraus, dass kein Körper geschlossene Ringe enthält. Ein mit allen starren Knoten geschlossener Maschenrahmen öffnet sich mit einem Schnitt in irgendeinem Abschnitt: Der Schnitt entfernt eine innere Klemme, d.h. drei einfache Bindungen, und hinterlässt einen offenen Körper. Die beiden Schnitte gehören zum gleichen starren Körper, so dass die drei Fesseln des Inkastros keine zusätzliche Verschiebung verhindern und erhöhen den Grad der Überstatischen. Ein vierseitiges Portal mit Gelenk und Loslager hat somit $l = 0$ und $i = 3$. Jeder in das Netz eingefügte innere Gelenk reduziert $i$ von einem, und mit drei nicht ausgerichteten Gelenken ist das Shirt intern statisch bestimmt, wie ein Dreieck von drei geflochtenen Stangen.

::struttura{nodi="A,0,0;B,5,0;C,5,3;D,0,3" aste="A-B;B-C;C-D;D-A" vincoli="A,cerniera;B,carrello" quote="A,B,5 m,0.9;B,C,3 m" titolo="Geschlossener Rahmen mit biegesteifen Knoten. Zu $n = 1$ und $s = 3$ äußeren Bindungen kommen $3$ Bindungen der die Masche schließenden Einspannung. Daher gelten $l = 0$ und $i = 3$"}

:::
