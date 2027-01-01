---
titolo: "Ebene Fachwerke"
sommario: "Modellannahmen für Fachwerke und Berechnung der Stabkräfte und Stabverformungen aus den Gleichgewichtsbedingungen an Knoten und Schnitten."
---

## Vom Tragwerk zu gelenkig verbundenen Stäben

:::definizione{#aste-due-forze titolo="Zweikraftstäbe"}
Ein **ideales ebenes Fachwerk** besteht aus geraden Stäben, die an den Knoten gelenkig miteinander verbunden sind. Die Achsen aller Stäbe, die an einem Knoten zusammentreffen, schneiden sich in einem Punkt. Dort greifen auch die Lasten und Auflagerreaktionen an. Das Eigengewicht der Stäbe wird vernachlässigt oder, als ausdrücklich im Modell angegebene Näherung, durch gleichwertige Knotenlasten ersetzt. Ein Gelenk lässt eine Relativdrehung der verbundenen Stäbe zu und überträgt daher Kräfte, aber keine Momente.

Isolieren Sie ein Stab $AB$ nur den Kräften an seinen Enden ausgesetzt. Das Moment der Kraft bei $A$ ist ungefähr $A$ Null. Das Gleichgewicht erfordert, dass die Kraft bei $B$ auch Nullmomente um diesen Punkt hat, so dass seine Wirkungslinie durch $A$ geht. Die beiden Kräfte handeln also entlang $AB$ und müssen für das translationale Gleichgewicht gleich und entgegengesetzt sein. Die so geladene Stange ist eine **Zweikraftstange**.

Ein idealer Schnitt in einem Zwischenabschnitt zeigt eine Normalspannung $N_{AB}$ in jedem Querschnitt, weil zwischen den beiden Enden keine anderen Kräfte eingesetzt werden. Die Querkraft und das Biegemoment sind Null. Das Vorzeichen $N_{AB}>0$ zeigt Spannung an. In diesem Fall zieht der Stab beide Gelenke nach innen in Richtung seiner Mitte. Mit $N_{AB}<0$ ist der Stab unter Druck und schiebt seine Gelenke nach außen.
:::

:::esempio{titolo="Dreiecksverbände einer Fahrbahnplatte"}
In einer Spannweite, die mit horizontalen, vertikalen und diagonalen Elementen modelliert ist, kann der **Obergurt** vom Untergurt unterschieden werden. Die aufrechten Glieder werden Vertikale genannt. Ein Querbalken kann den ihm zustehenden Teil der Aufladung an die Strom-Diagonale-Kreuzung übertragen. Das Modell erhält dann die Last an einem Gelenk, so dass jedes Stab in seiner Normalkraft analysiert werden kann. Der Abstand zwischen den Gurten ist die Tiefe des Fachwerks. Bei der Methode der Abschnitte stellt sie den Hebelarm zwischen zwei horizontalen Kräften dar.

::struttura{nodi="A,0,0;B,4,0;C,8,0;D,0,3;E,4,3;F,8,3" aste="A-B;B-C;A-D;B-E;C-F;D-E;E-F;D-B;E-C" vincoli="A,cerniera;C,carrello" reticolare=1 forze="B,0,-1.1,P_B;C,0,-1.1,P_C" quote="A,B,4 m;B,C,4 m;8.55 3,8.55 0,3 m,-0.55" titolo="Spannweite mit zwei Fachwerkfeldern und Kräften an den unteren Knoten"}
:::

:::attenzione{titolo="Kraft zwischen den Knoten"}
Eine vertikale Kraft, die in der Mitte eines horizontalen Stroms aufgebracht wird, wirkt direkt auf der Stab. Wenn das Gurtsegment als ein gelenkig gelagerte Balken behandelt wird, erzeugt eine zentrale Kraft von der Stärke $P$ ein mittleres Moment der Stärke $\dfrac{PL}{4}$, wobei $L$ die Spannweite ist. Das Modell allein mit axialen Kräften beschreibt nicht diese lokale Biegung. Es kann eine Netzhaut verwendet werden, um die Übertragung globaler Lasten zu untersuchen, sofern sie das Verhalten der Stäbe, die Querlasten zwischen Knoten erhalten, nicht widerspiegelt.
:::

:::esempio{titolo="Knoten und Gurte einer Eisenbahnbrücke"}
Das Foto der Brücke über den Gauley River zeigt die Gurte entlang der oberen und unteren Ränder des Seitentresses. Die Vertikalen und Diagonalen treffen an den Gelenken aufeinander. Für die Gesamtanalyse werden die Decklasten auf die Fugen übertragen und jedes Glied wird durch seine Achse dargestellt.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/ponte-reticolare.webp" alt="Fiancata metallica di un ponte con correnti, montanti e diagonali" width="1280" height="960" loading="lazy" decoding="async"><figcaption>Nodi e correnti di un ponte ferroviario. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:Railroad_Bridge-27527.jpg">Ken Thomas</a>, <a href="https://creativecommons.org/publicdomain/mark/1.0/">pubblico dominio</a>.</figcaption></figure>
:::

## Stabilität, Lagerung und Abzählkriterium

:::osservazione{#stabilita-reticolare titolo="Anzahl der Stäbe und Anordnung der Knoten"}
$j$ sind die Anzahl der Gelenke, $m$ die Anzahl der Glieder und $r$ die Anzahl der skalaren Reaktionskomponenten. Jedes Gelenk gibt zwei Gleichungen, weil gleichzeitige Kräfte in der Ebene haben zwei Komponenten. Jedes Glied führt eine unbekannte Normalkraft ein, so dass das Gleichgewichtssystem $2j$ Zeilen und $m+r$ Spalten hat.

Eine statisch bestimmte Netzhaut erfordert $m+r=2j$ und die volle Unabhängigkeit der Gleichungen. Die erste Überprüfung ist eine Zählung. Die zweite hängt von der tatsächlichen Geometrie ab. Wenn die Zählungen übereinstimmen, ist die Gleichgewichtsmatrix quadratisch und gibt eine einzigartige Lösung für jede Gelenkbelastung, vorausgesetzt, ihr Rang ist $2j$. Eine einzigartige Matrix erlaubt einen Vektor der inneren Kräfte und Reaktionen, die keine Last ausgleichen. Einige Gelenklasten liegen dann außerhalb des Bereichs der Matrix und können nicht durch die im Modell erlaubten Aktionen ausgeglichen werden.
:::

:::esempio{titolo="Felder mit und ohne Diagonale"}
Betrachten Sie ein Rechteck, das von pin-connected Elementen gebildet wird, mit einem Gelenk bei $A$ und eines Loslagers bei $B$ auf einer horizontalen Fläche, so dass seine Reaktion vertikal ist. Das untere Stab $AB$ bleibt stationär. Die beiden Vertikalen können ohne Längenwechsel zusammen drehen, während das obere Glied parallel zum unteren Teil übersetzt. Das Rechteck kann daher zu einem Parallelogramm werden. Für diese Struktur $j=4$, $m=4$, und $r=3$, also $m+r=7<8=2j$.

::struttura{nodi="A,0,0;B,4,0;C,4,3;D,0,3" aste="A-B;B-C;C-D;D-A" vincoli="A,cerniera;B,carrello" reticolare=1 tratteggi="0,0 0.9,2.862 4.9,2.862 4,0" titolo="Das Gelenkviereck kann sich zu einem Parallelogramm verformen"}

Durch die Diagonale zwischen $A$ und $C$ wird auch die Entfernung $AC$ fixiert. Die Dreiecke $ABC$ und $ACD$ haben nun vorgeschriebene Seitenlängen. Beide sind starr, sofern jeder drei verschiedene, nicht-kollineare Eckpunkte hat. Die dreieckige Platte hat somit $m=5$ und erfüllt $m+r=8$. Die drei Reaktionskomponenten halten die drei planaren starren Körperbewegungen zurück: Das Gelenk fixiert $A$ und die vertikale Reaktion bei $B$ hat einen Hebelarm $AB$ um $A$.

::struttura{nodi="A,0,0;B,4,0;C,4,3;D,0,3" aste="A-B;B-C;C-D;D-A;A-C" vincoli="A,cerniera;B,carrello" reticolare=1 titolo="Die gemeinsame Diagonale teilt das Feld in zwei Dreiecke"}
:::

:::esempio{titolo="Loslager mit unwirksamer Richtung"}
Die fünf Elemente der dreieckigen Platte halten, das Loslager aber auf $B$ gegen eine vertikale Führung legen. Seine Reaktion bei $B$ ist daher horizontal. Seine Wirkungslinie fällt mit $AB$ zusammen und geht bei $A$ durch den Stift. Alle Reaktionen haben Nullmoment ungefähr $A$. Eine horizontale Kraft, die auf den oberen Punkt aufgebracht wird, hat einen Arm, der der Höhe der Platte entspricht. Die Balance dieser Last erfordert ein entgegengesetztes äußeres Moment, das die angegebenen Reaktionen nicht liefern können. Die Zahl ist immer noch korrekt, aber die Matrix ist einzigartig. Kinematisch bewegt sich eine kleine Rotation um $A$ $B$ vertikal, was genau die Richtung ist, in der der Führer frei lässt.
:::

## Gleichgewicht und zulässige Verschiebungen

:::definizione{#compatibilita-reticolare titolo="Mit den Knotenverschiebungen verträgliche Verlängerung"}
$\mathbf u_A$ und $\mathbf u_B$ seien die Verschiebungen der beiden Gelenke des Stabs $AB$. Bei unendlichen Verschiebungen ist Dehnung die Projektion von $\mathbf u_B-\mathbf u_A$ auf den Einheitsvektor $\mathbf e_{AB}$ des uneformten Stabes. Somit gilt
$$
\delta L_{AB}=(\mathbf u_B-\mathbf u_A)\cdot \mathbf e_{AB}.
$$
Um diesen Ausdruck abzuleiten, schreiben Sie die Länge des verdrängten Segments als Norm von $L_{AB}\mathbf e_{AB}+\mathbf u_B-\mathbf u_A$. Der lineare Begriff in der Erweiterung dieser Norm ist die angegebene Projektion. Da nur der lineare Begriff beibehalten wird, beschreibt der Ausdruck unendliche Bewegung. Für eine endliche Verschiebung berechnen Sie den neuen Abstand zwischen den Fugen direkt.

Wenn jede Projektion verschwindet und die Gelenkverlagerungen die Stützen erfüllen, beschreibt ein nichtzero-Verlagerungsvektor einen unendlichen Mechanismus. So kann beispielsweise das Gelenk $B$ zwischen festen Gelenken $A$ und $C$ auf derselben horizontalen Linie liegen. Eine unendliche vertikale Verschiebung von $B$ hat eine Nullprojektion entlang eines der beiden Elemente. Die Längen ändern sich nur in zweiter Reihenfolge in der Verschiebung. Ein vertikaler Balken in $B$, der an einen Knoten angeschlossen ist, würde jedoch bereits bei der ersten Bestellung eine Änderung erhalten und würde diesen Mechanismus in einem unausstehlichen Stabsmodell verhindern.
:::

:::osservazione{titolo="Dieselben Richtungen im Gleichgewichtssystem"}
Die Gleichgewichtsmatrixsäule für $AB$ enthält $\mathbf e_{AB}$ in den Zeilen für $A$ und $-\mathbf e_{AB}$ in den Zeilen für $B$. Sein Skalarprodukt mit dem Vektor aller Gelenkverlagerungen ist daher $-\delta L_{AB}$. Für eine Lagerreaktion hat die Säule nur ein Paar von nicht Null-Komponenten, die vom Einheitsvektor in Reaktionsrichtung angegeben werden. Sein Skalarprodukt mit den Verschiebungen gibt die Verschiebung in die zurückhaltende Richtung. Wenn $Q$ die Gleichgewichtsmatrix ist, sammelt die Bedingung $Q^{\mathsf T}\mathbf u=\mathbf 0$ alle Kompatibilitätsbedingungen für nicht erweiterbare Stäbe und stationäre Stützen. Die Transposition verbindet somit die statischen und kinematischen Beschreibungen derselben Geometrie.

Wenn der Rang $Q$ $\rho$ ist, gibt es $m+r-\rho$ unabhängige Kombinationen von Stabkräften und Reaktionen, die ohne externe Lasten ausgeglichen werden können. Die Anzahl der unabhängigen unendlichen Mechanismen ist $2j-\rho$. Beides kann positiv sein. Für die dreieckige Platte mit ihrer Rolle gegen eine vertikale Führung können gleich- und gegenüberliegende horizontale Reaktionen durch eine Normalkraft im unteren Stab ausgeglichen werden, auch ohne aufgetragene Lasten. Die gleiche Geometrie gibt eine unendliche Rotation über den Pin zu. Es gibt also sowohl eine redundante interne Kraft als auch eine freie Bewegung, obwohl $m+r=2j$.
:::

## Auflagerreaktionen und Knotenpunktverfahren

::::teorema{#metodo-dei-nodi titolo="Knotenpunktverfahren"}
Betrachten Sie einen idealen Planenbruch im Gleichgewicht. Bei Gelenk $A$ soll $\mathbf F_A$ die Folge von Lasten und Reaktionen sein, die direkt bei $A$ aufgetragen werden. Für jedes Stab $AB$, lassen $L_{AB}$ seine Länge und $\mathbf e_{AB}$ der Einheitsvektor von $A$ bis $B$ sein. Die Stange auf Knoten $A$ ist $N_{AB}\mathbf e_{AB}$. Die Komponenten folgen aus den gemeinsamen Koordinaten,
$$
L_{AB}=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2},\qquad
\mathbf e_{AB}=\frac{(x_B-x_A,\ y_B-y_A)}{L_{AB}}.
$$
Am Gelenk $A$ sind die Gleichungen
$$
\begin{cases}
\displaystyle \sum_B N_{AB} e_{AB,x}+F_{A,x}=0,\\[6pt]
\displaystyle \sum_B N_{AB} e_{AB,y}+F_{A,y}=0.
\end{cases}
$$

:::dimostrazione
Isolieren Sie das Gelenk und ersetzen Sie jedes Glied durch die Kraft, die es entlang seiner Achse ausübt. Alle Wirkungslinien passieren das Gelenk, so dass jede Kraft Nullmomente hat. Die beiden Kräftegleichgewichtsbedingungen bleiben erhalten, indem die Summe der Kräfte auf die Achsen $x$ und $y$ projiziert wird. Bei Gelenk $B$ hat das gleiche Stab den entgegengesetzten Einheitsvektor, weil $\mathbf e_{BA}=-\mathbf e_{AB}$. Die Skalarkraft $N_{AB}$ hat jedoch an beiden Gelenken denselben Wert, da ihr Zeichen den Zustand des gesamten Gliedes beschreibt.
:::
::::

:::osservazione{titolo="Wahl der Berechnungsreihenfolge"}
Zuerst isolieren Sie die komplette Balkenrse, um die externen Reaktionen zu bestimmen. Die inneren Kräfte treten in gleichen, entgegengesetzten, kollinearen Paaren auf und künden daher sowohl in Kraft- als auch in Momentengleichgewicht. Mit einem Gelenk bei $A$ und einer vertikalen Lagerreaktion bei $B$ verlässt die Lagerreaktion in Momenten etwa $A$, da der einzige Unbekannte, vorausgesetzt, sein Hebelarm ist ungleich Null. Das Kräftegleichgewicht gibt dann die horizontalen und vertikalen Pin-Reaktionen.

Sobald die Reaktionen bekannt sind, suchen Sie nach einem Gelenk mit höchstens zwei unbekannten Stabkräften. Sind zwei Kräfte unbekannt, müssen ihre Stabsrichtungen unabhängig sein. Sind die Stäbe parallel, sind die beiden Spalten der Einheits-Vektor-Komponenten proportional und das Gelenkgleichgewicht ergibt sich bei den beiden Unbekannten höchstens eine unabhängige skalare Bedingung. Dann zieh zu einem benachbarten Gelenk, wo die neu festgelegte Stäbekraft bekannt ist. Einige Balkenrsen erfordern die Gleichgewichtsgleichungen mehrerer Gelenke, um gleichzeitig gelöst zu werden. Die lokale Zählung identifiziert eine kurze Lösungssequenz, wenn eine existiert; das komplette System kann noch gelöst werden, wenn es nicht.
:::

:::esempio{titolo="Oberer Knoten mit zwei Diagonalen"}
In einem Dreieckstress von Spannweite $6\,\mathrm m$ und Höhe $4\,\mathrm m$ hat das obere Gelenk $C$ eine horizontale Koordinaten $3\,\mathrm m$. Es gilt für $C$ einer vertikalen Belastung von $40\,\mathrm{kN}$. Da der Lastarm im Vergleich zu $A$ die Hälfte des Reaktionsarms in $B$ ist, sind beide vertikalen Reaktionen $20\,\mathrm{kN}$ wert. Die nach außen gerichteten Einheitsvektoren von $C$ sind $\left(-\dfrac35,-\dfrac45\right)$ in Richtung $A$ und $\left(\dfrac35,-\dfrac45\right)$ in Richtung $B$.

::struttura{nodi="A,0,0;B,6,0;C,3,4" aste="A-B;A-C;B-C" vincoli="A,cerniera;B,carrello" reticolare=1 forze="C,0,-1.25,40 kN" quote="A,3 0,3 m;3 0,B,3 m;6.5 4,6.5 0,4 m,-0.55" titolo="Angaben zum gleichschenkligen Dreieck mit Last an der Spitze"}

Horizontales Gleichgewicht erfordert $N_{AC}=N_{BC}$. Vertikales Gleichgewicht erfordert $-\dfrac45(N_{AC}+N_{BC})-40\,\mathrm{kN}=0$. Es folgt $N_{AC}=N_{BC}=-25\,\mathrm{kN}$. Am Gelenk $A$ übt die komprimierte Diagonale eine Kraft mit horizontaler Komponente $-15\,\mathrm{kN}$ aus. Da die horizontale Reaktion Null ist, benötigt das Gleichgewicht $N_{AB}=15\,\mathrm{kN}$. Der Untergurt zieht daher nach rechts die Gelenk $A$.

::struttura{nodi="C,0,0,-" reticolare=1 forze="C,0,-1.4,P" etichette="0.16,0.12,C" frecce="0,0,-1.8,-2.4,N_AC;0,0,1.8,-2.4,N_BC" titolo="Die Einheitsvektoren der beiden Stabkräfte zeigen im ersten Ansatz vom Knoten weg"}
:::

## Nullstäbe und Lastabtragung

::::teorema{#aste-scariche titolo="Erkennen von Nullstäben"}
Wenn ein unbelastetes Gelenk ohne Reaktion zwei nicht-kollineare Stäbe verbindet, haben beide eine Null-Normalkraft. Wenn drei Stäbe sich an einem Gelenk ohne äußere Kraft treffen und zwei kollinear sind, trägt das dritte Nullkraft, sofern es in eine andere Richtung zeigt.

:::dimostrazione
Im ersten Fall kann eine lineare Kombination von Vektoren in zwei unabhängigen Richtungen nur verschwinden, wenn beide Koeffizienten gleich Null sind. Im zweiten Fall wird auf eine Normalität der beiden kollinearen Elemente zurückgegriffen. Die Projektionen beider kollinearen Elemente verschwinden. Der Einheitsvektor des dritten Stabs hat eine Projektion von nicht Null, sein Koeffizient muss also Null sein. Die Identifizierung eines Nullkraft-Elements reduziert die Anzahl der Unbekannten an benachbarten Gelenken.
:::
::::

:::esempio{titolo="Pfosten eines Dachbinders"}
Die Abbildung zeigt horizontale Gurt-Elemente $AB$ und $BC$ und das vertikale Element $BD$. Bei der unbelasteten Unterfuge $B$ ergibt das vertikale Gleichgewicht $N_{BD}=0$, weil die beiden anderen Glieder horizontal sind. Wenn man stattdessen an den Knoten hängt $B$ eine Kraft der Intensität $P$ nach unten, die gleiche Gleichung wird $N_{BD}-P=0$. Das vertikale Stäbchen ist dann unter Zug und überträgt die Last auf das Gelenk $D$. Die Geometrie ist in beiden Modellen identisch; das Ergebnis ändert sich, weil sich der Ladevektor verändert.

::struttura{nodi="A,0,0;B,4,0;C,8,0;D,4,3" aste="A-B;B-C;A-D;B-D;C-D" vincoli="A,cerniera;C,carrello" reticolare=1 forze="D,0,-1.1,P_D" quote="A,B,4 m;B,C,4 m" titolo="Der Pfosten $BD$ ist nur für diesen Lastfall ein Nullstab"}

Der Stab, die unter einer bestimmten Last entladen wird, gehört immer noch zum geometrischen Schema. Für den Dachträger ermöglicht das Entfernen des vertikalen Stabes den beiden kollinearen Stäben $AB$ und $BC$ eine unendliche vertikale Verschiebung des Gelenks $B$. In einer Gleichgewichtsanalyse kann man $N_{BD}=0$ für den angegebenen Lastfall einstellen. In einer Stabilitätsanalyse zählt das vertikale Glied, weil es diese Bewegung verhindert.
:::

## Ritterschnitte und Wahl des Bezugspunkts

::::teorema{#metodo-delle-sezioni titolo="Rittersches Schnittverfahren"}
Wählen Sie einen Abschnitt, der mehrere Stäbe schneidet und den Tresen in zwei Teile trennt. Auf dem isolierten Teil übt jedes Schnittteil eine Normalkraft entlang seiner eigenen Wirkungslinie aus. Wenn sich die Wirkungslinien zweier unbekannter Kräfte bei $O$ kreuzen, werden in Momenten etwa $O$ beide Unbekannten beseitigt. Eine dritte Unwissenheit entsteht direkt, wenn seine Handlungsgeraden von Null zu $O$ abweicht. Wenn die beiden zu eliminierenden Linien parallel sind, projizieren Sie stattdessen die Kräfte senkrecht zu ihrer gemeinsamen Richtung.

:::dimostrazione
Fügen Sie die Gleichgewichtsgleichungen für alle Gelenke auf einer Seite des Schnitts hinzu. Die internen Kräfte des Teils räumen paarweise ab, weil sie gleich, gegenläufig und kollinear sind. Die restlichen Kräfte sind die äußeren Lasten und Reaktionen auf diesem Teil und die Kräfte in den Stäben, die den Schnitt überqueren. Da der Moment einer Kraft im Vergleich zu jedem Punkt seiner Handlungsgeraden null ist, beseitigt Pol $O$ die ersten beiden Unbekannten. Der Koeffizient des dritten Unbekannten ist sein signierter Hebelarm. Wenn zwei Linien parallel sind, wird die Projektion auf ihre gemeinsame Normalität beide Kräfte entfernen und die dritte erhalten, wenn ihre normale Komponente ungleich Null ist.
:::
::::

:::esempio{titolo="Drei geschnittene Stäbe im selben Feld"}
Der gezeigte Abschnitt schneidet den Untergurt $AB$, Diagonale $DB$ und den Obergurt $DE$. Die Wirkungslinien $AB$ und $DB$ gehen durch $B$. Moment-Gleichgewicht um $B$ gibt daher die Kraft in $DE$ direkt, mit Moment-Arm $3\,\mathrm m$. Da beide Gurte horizontal sind, gibt das vertikale Gleichgewicht die diagonale Kraft. Sobald seine Horizontalkomponente bekannt ist, gibt das horizontale Gleichgewicht auch die Untergurtkraft. Die Knotenpunktverfahren ist nur erforderlich, wenn Kräfte in zusätzlichen Stäben erforderlich sind.

::struttura{nodi="A,0,0;B,4,0;C,8,0;D,0,3;E,4,3;F,8,3" aste="A-B;B-C;A-D;B-E;C-F;D-E;E-F;D-B;E-C" vincoli="A,cerniera;C,carrello" reticolare=1 forze="E,0,-1.0,P_E;F,0,-1.0,P_F" tratteggi="2,-0.8 2,3.9" etichette="2.2,4,s" quote="A,B,4 m;B,C,4 m;8.55 3,8.55 0,3 m,-0.55" titolo="Schnitt durch zwei Gurte und eine Diagonale"}

Mit $P_E=12\,\mathrm{kN}$ und $P_F=18\,\mathrm{kN}$ hat man $V_A=6\,\mathrm{kN}$. Isolieren Sie den linken Teil und nehmen Sie die Kräfte in den abgeschnittenen Gliedern zeigen nach rechts entlang ihrer jeweiligen Wirkungslinien. Das Moment von $V_A$ um $B$ ist im Uhrzeigersinn und entspricht $-4V_A$ in den angezeigten Einheiten. Das Moment der horizontalen Kraft $N_{DE}$ ist $-3N_{DE}$. Daher $N_{DE}=-8\,\mathrm{kN}$. Die Vertikalkomponente der äußeren Diagonale ist $-\dfrac35 N_{DB}$, was $6-\dfrac35N_{DB}=0$ und $N_{DB}=10\,\mathrm{kN}$ ergibt. Die Horizontalkomponente der diagonalen Kraft ist $8\,\mathrm{kN}$ und gleicht die Kraft im Obergurt aus. Der Untergurt $AB$ trägt Nullkraft.

::struttura{nodi="A,0,0;D,0,3;B,4,0;U,2,0,-;V,2,1.5,-;W,2,3,-" aste="A-D;A-U;D-V;D-W" reazioni="A,0,0.85,V_A" frecce="2,0,3.05,0,N_AB;2,1.5,3.05,0.7125,N_DB;2,3,3.05,3,N_DE" tratteggi="2,-0.65 2,3.75;3.05,0.7125 4,0" punti="4,0,O,centro" titolo="Freigeschnittener linker Teil mit Schnittkräften und Bezugspunkt $O=B$"}
:::

## Kontrolle der berechneten Kräfte

:::osservazione{titolo="Überprüfung an einem anderen freigeschnittenen Körper"}
Die Ersetzung eines unbekannten wieder in die Gleichung verwendet, um es automatisch erfüllt diese Gleichung zu finden. Um das Zeichen oder die Richtung der Einheits-Vektor zu überprüfen, isolieren Sie einen anderen freien Körper. Für den dreieckigen Fachwerk, der nach dem Knotenpunktverfahren analysiert wurde, gab Gelenk $C$ die diagonalen Kräfte und das horizontale Gleichgewicht bei $A$ gab der Gurtkraft. Joint $B$ bietet eine direkte Kontrolle. Der Einheitsvektor der Diagonale $BC$ ist $\left(-\dfrac35,\dfrac45\right)$ von $B$ in Richtung $C$. Somit gilt
$$
\begin{cases}
-15-\dfrac35(-25)=0,\\[6pt]
20+\dfrac45(-25)=0,
\end{cases}
$$
wo Kräfte in $\mathrm{kN}$ ausgedrückt werden. Die erste Gleichung überprüft das horizontale Gleichgewicht des Gurts und der diagonalen Kräfte. Die zweite prüft die Richtung der vertikalen Komponente der Diagonale gegen die Walzenreaktion.

Bei einer Abschnittsberechnung wird bei einer ähnlichen Prüfung ein Ende des Schnittteils oder des Teils auf der gegenüberliegenden Seite des Schnitts verwendet. Auf der gegenüberliegenden Seite behalten die axialen Kräfte ihre berechneten Skalarzeichen, aber die Einheitsvektoren kehren Richtung zurück. Auch das Umkehren des Skalarzeichens würde den gleichen Kraftvektor auf beiden Hälften geben und Handlung und Reaktion verletzen. Die von seinem Einheitsvektor getrennte skalare Kraft zu halten, vermeidet diesen Fehler.
:::

:::esempio{titolo="Wann ein Symmetrievergleich hilfreich ist"}
Mit einem Gelenk links, einer vertikalen Lagerreaktion rechts und nur vertikalen Aufladungen ist die horizontale Reaktion gleich Null. Bei einem geometrisch symmetrischen Tresen unter symmetrischer vertikaler Belastung tragen die vertikalen Reaktionen und die entsprechenden Stäbe gleiche Kräfte, wenn die Lösung einzigartig ist. Dies gibt eine Überprüfung, weil die Reflexion des Kräftesystems eine andere Lösung erzeugt, die mit den gleichen Lagerreaktionen übereinstimmt. Für eine horizontale Last, die über den Stützen aufgebracht wird, tritt jedoch die Höhe der Last in die Momentenbalance ein. Auch wenn das geladene Gelenk bei Feldmitte liegt, unterscheiden sich die beiden vertikalen Reaktionen im Allgemeinen.
:::

## Spannungen und Längenänderungen

:::osservazione{#variazione-lunghezza titolo="Von der Normalkraft zur Dehnung"}
Ist die Normalkraft bekannt, kann die Änderung der Stablänge berechnet werden. $A$ sei sein Querschnittsbereich, $L$ seine ursprüngliche Länge und $E$ Elastizitätsmodul. Bei einem prismatischen Stab unter reiner Axialbelastung beträgt die durchschnittliche Normalspannung $\sigma=\dfrac NA$. Für kleine Stäbe in einem linear elastischen Material ist die Längsstämme $\varepsilon=\dfrac{\sigma}{E}$. Wenn diese Mengen entlang des Stabes konstant bleiben, ergibt die Integration der Dehnung über seine Länge $\varepsilon L$. Wir bekommen daher
$$
\Delta L=\frac{NL}{EA}.
$$
Das Produkt $EA$ ist die axiale Steifigkeit und hat die Maße der Kraft. Die Längenänderung ist in der Spannung positiv und unter Druck negativ. Die Formel gibt die Veränderung des Abstandes zwischen den beiden Gelenken an, die entlang der ursprünglichen Stabrichtung gemessen werden. Die vertikale Verschiebung eines Gelenks zu finden erfordert auch, dass die Änderung auf die Richtungen der anderen Stäbe und die Bewegungen durch die Stützen erlaubt.

::struttura{nodi="A,0,0,-;B,6,0,-" aste="A-B" frecce="0,0,-1.2,0,N;6,0,7.2,0,N" etichette="0,0.38,A;6,0.38,B" quote="A,B,L" titolo="Freigeschnittener Zugstab mit entgegengesetzten Kräften an den Enden"}
:::

:::esempio{titolo="Ein Zugstab und ein Druckstab"}
Wenn der Untergurt eines Dreieckstreusses $L=6\,\mathrm m$, $N=24\,\mathrm{kN}$ und $EA=36\,000\,\mathrm{kN}$ hat, ist seine Längenänderung
$$
\Delta L=\frac{24\cdot 6}{36\,000}\,\mathrm m
=0{,}004\,\mathrm m=4\,\mathrm{mm}.
$$
Mit $N=-15\,\mathrm{kN}$, $L=2\,\mathrm m$ und $EA=30\,000\,\mathrm{kN}$ ergibt sich stattdessen $\Delta L=-1\,\mathrm{mm}$. Der erste Wert stellt die Dehnung einer Zugband dar. Die zweite stellt die elastische Verkürzung einer Strebe dar. Für eine schlanke Strebe untersucht das Kapitel über elastische Stabilität die Belastung, bei der sich eine seitliche Verformung entwickeln kann. Die hier berechnete axiale Längenänderung bezieht sich auf die gerade Konfiguration.
:::
