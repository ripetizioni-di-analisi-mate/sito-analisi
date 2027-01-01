---
titolo: "Lagerung und Gleichgewicht ebener Tragwerke"
sommario: "Von der Lagerung zum Freikörperbild, Berechnung der Lagerreaktionen von Balken und Rahmen und Unterscheidung zwischen beweglichen, statisch bestimmten und statisch unbestimmten Tragwerken."
---

## Vom Bauwerk zum ebenen Modell

:::definizione{#corpo-rigido titolo="Starrer Körper und Freiheitsgrade"}
Zur Berechnung der Auflagerreaktionen eines statisch bestimmten Tragwerks kann man die Ausgangsgeometrie durch starre Körper beschreiben. Bei einem **starren Körper** bleibt der Abstand zwischen je zwei Punkten konstant. In der Ebene wird seine Lage durch die beiden Koordinaten eines Punkts $O$ und den Neigungswinkel einer körperfesten Strecke durch $O$ beschrieben. Diese drei Größen entsprechen den Freiheitsgraden des Körpers. Jede Bindung stellt eine zusätzliche Bedingung an die zulässigen Lagen.

Ein Planmodell gilt, wenn Geometrie und zu prüfende Maßnahmen im gleichen Plan repräsentiert sind. Die $x$ Achse zeigt rechts, die $y$ Achse nach oben und die $z$ Achse nach außen. Eine geneigte Kraft wird durch ihre Komponenten $F_x$ und $F_y$ dargestellt. Ein Paar ist positiv, wenn es dazu neigt, den Körper gegen den Uhrzeigersinn zu drehen. Die Entfernungen werden in Metern, Kräfte in Kilonewton und Momente in Kilonewton-Metern gemessen.
:::

:::definizione{#momento-forza-piana titolo="Moment einer Kraft um einen Bezugspunkt"}
Die **Moment** einer Kraft um Punkt $O$ misst ihren Wendeeffekt um diesen Punkt. $P$ sei der Anwendungsort, $(x_P,y_P)$ und $(x_O,y_O)$ seien die Koordinaten der beiden Punkte. Die $z$ Komponente des cross product ist
$$
M_O(F)=(x_P-x_O)F_y-(y_P-y_O)F_x.
$$
Eine vertikale Kraft nach unten rechts von $O$ hat einen negativen Moment, weil ihr Beitrag ist stündlich. Bei einer horizontalen Kraft, die oberhalb oder unterhalb des Bezugspunkts ausgeübt wird, entspricht der Hebelarm der Höhendifferenz. Die Formel hält immer noch, wenn $P$ sich entlang der Wirkungslinie bewegt, weil die zusätzliche Verschiebung parallel zur Kraft ist und nichts zum Kreuzprodukt beiträgt.

::struttura{nodi="O,0,0;P,4,2" tratteggi="0,0 4,0 4,2" forze="P,1.4,-0.7,F" quote="0 0,4 0,4 m;4 0,4 2,2 m,0.65" titolo="Koordinaten des Angriffspunkts bezüglich des Bezugspunkts O"}
:::

:::esempio{titolo="Oberhalb des Bezugspunkts angreifende Kraft"}
In Punkt $P=(4,2)$ mit Koordinaten in Metern, wirkt eine Kraft mit $F_x=6\,\mathrm{kN}$ und $F_y=-3\,\mathrm{kN}$. Die Vertikalkomponente trägt $4\cdot(-3)=-12\,\mathrm{kN\,m}$ zum Moment über den Ursprung bei. Die Horizontalkomponente trägt $-2\cdot6=-12\,\mathrm{kN\,m}$ bei. Der Gesamtmoment beträgt daher $-24\,\mathrm{kN\,m}$, im Uhrzeigersinn. Wenn Momente etwa $P$ genommen werden, haben beide Komponenten Null-Moment-Arm, und der Moment verschwindet.
:::

:::esempio{titolo="Versetzung einer Kraft und äquivalentes Kräftepaar"}
Eine Kraft von $10\,\mathrm{kN}$ nach unten wirkt bei $3\,\mathrm{m}$ rechts von $O$. Das System hat einen Abwärtsresultat von $10\,\mathrm{kN}$ und einen Moment von etwa $O$ gleich $-30\,\mathrm{kN\,m}$. Wenn die Kraft bei $O$ angewendet wird, bleibt das Ergebnis unverändert, aber das Moment der Kraft verschwindet ungefähr $O$. Die Gleichwertigkeit erfordert daher ein zusätzliches Paar im Uhrzeigersinn von $30\,\mathrm{kN\,m}$.

Diese Übertragung ist nützlich, wenn eine Last über eine Projektierkonsole wirkt. Die Klammergeometrie bestimmt den Hebelarm relativ zur Balkenachse. Auf dem Freikörperdiagramm des Balkens kann die Kraft zusammen mit dem entsprechenden Paar auf die Achse gelegt werden. Die übertragene Kraft und das Paar reproduzieren zusammen die ursprüngliche Belastung. Das Ergebnis kann über einen beliebigen Punkt außer $O$ überprüft werden, da die beiden Systeme sowohl den gleichen Ergebnis- als auch den gleichen Moment haben, etwa $O$.
:::

:::esempio{titolo="Rollenlager einer Brücke"}
Die Rollen ermöglichen Verschiebungen in die Walzrichtung. Der Pin erlaubt eine relative Rotation. Im Planplan eines idealen Loslagers ist die normale Reaktion auf das Fahren. Das Foto zeigt die physische Grundlage für diese Idealisierung.

<figure class="grafico foto-tecnica"><img src="/immagini/scienza-delle-costruzioni/appoggio-rulli.webp" alt="Appoggio metallico con rulli paralleli sotto un perno di rotazione" width="1280" height="960" loading="lazy" decoding="async"><figcaption>Appoggio a rulli di un ponte. Foto ridimensionata di <a href="https://commons.wikimedia.org/wiki/File:BridgeBearing.jpg">Douglas W. Jones</a>, <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a>.</figcaption></figure>
:::

## Äußere Bindungen und Freikörperbild

:::definizione{#vincoli-piani titolo="Loslager, Festlager und Einspannung"}
Eine **ideale Auflager** übt eine Reaktion aus, die mit der Bewegung, die sie zurückhält, verbunden ist. Das Loslager auf einer glatten Ebene blockiert die Übertragung entlang der normalen Ebene. Seine Reaktion führt daher einen einzigen unbekannten Skalar ein. Auf einer horizontalen Ebene ist die Reaktion vertikal. Auf einer geneigten Ebene sind seine horizontalen und vertikalen Komponenten Projektionen derselben Kraft, so dass es immer noch nur einen unbekannten.

Ein äußerer Gelenk befestigt seinen Punkt in beide Richtungen und lässt die Drehung des Körpers um diesen Punkt frei. Für ein Gelenk bei $A$, die Komponenten $H_A$ und $V_A$ einführen. Der Incastro legt die beiden Koordinaten des Punktes und die Ausrichtung des verbundenen Abschnitts fest. Es liefert daher zusätzlich zu den beiden Kraftkomponenten ein Reaktionspaar $M_A$.
:::

:::esempio{titolo="Vom gelagerten System zum Freikörperbild"}
Der Balken in der Figur hat eine Pin-Halterung links und ein Loslager auf einer horizontalen Fläche rechts. Im **Freikörper-Diagramm** werden die Stützen durch ihre Reaktionen ersetzt. Die unbekannten Kraftkomponenten werden entlang der Koordinatenachsen gezogen. Das in der Berechnung erhaltene Zeichen gibt an, ob die tatsächliche Richtung mit der Durchbiegung übereinstimmt.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" vincoli="A,cerniera;B,carrello" forze="2 0,0,-1.1,P" quote="A,2 0,2 m;2 0,B,4 m" titolo="Gelagerter Balken mit Einzelkraft"}

::struttura{nodi="A,0,0;B,6,0" aste="A-B" forze="2 0,0,-1.1,P" reazioni="A,0,1,V_A;A,0.9,0,H_A;B,0,1,V_B" titolo="Freikörperbild mit drei unbekannten Lagerreaktionen"}

Wenn Sie das gesamte System untersuchen, werden die von außen durchgeführten Aktionen in das Diagramm aufgenommen. Wenn ein Teil isoliert ist, enthält sein Diagramm auch die Kräfte und Momente, die von den anderen Teilen durch ihre Verbindungen übertragen werden. Die Wahl des freien Körpers bestimmt daher, welche Kräfte in die Gleichungen eintreten.
:::

:::osservazione{titolo="Normale eines geneigten Loslagers"}
$\boldsymbol{n}=(n_x,n_y)$ die gewählte Einheit normal zur Gleitebene sein. Die Walzenreaktion bei $B$ ist $R_B\boldsymbol{n}$. Wenn $\boldsymbol{n}=\left(-\dfrac{3}{5},\dfrac{4}{5}\right)$, seine beiden Komponenten sind $-\dfrac{3}{5} R_B$ und $\dfrac{4}{5} R_B$. Das Vorzeichen $R_B$ bestimmt den Sinn entlang des Normalen. Ersetzen Sie die beiden Projektionen vor dem Schreiben der Gleichungen, so dass die Anzahl der Unbekannten entspricht der Anzahl der Beschränkungen.
:::

## Gleichgewichtsbedingungen und Wahl des Bezugspunkts

::::teorema{#equilibrio-piano titolo="Gleichgewichtsbedingungen in der Ebene"}
Ein starrer Körper flach ist im statischen Gleichgewicht, wenn das Ergebnis der angewendeten Kräfte ist nichts und der resultierende Moment im Vergleich zu einem Pol $O$ ist null. Der resultierende Moment umfasst die Momente der Kräfte und jedes direkt angewandte Paar. Die Bedingungen sind
$$
\begin{cases}
\sum F_x=0,\\[4pt]
\sum F_y=0,\\[4pt]
\sum M_O=0.
\end{cases}
$$

:::dimostrazione
Ausdruck einer virtuellen starren Körperverdrängung in zwei unabhängigen Verschiebungen und einer unabhängigen unendlichen Rotation. Wenn $\delta u_O$ und $\delta v_O$ Verschiebungen des Bezugspunkts sind und $\delta\varphi$ die Rotation gegen den Uhrzeigersinn ist, ist die Verschiebung des Wendepunktes einer Kraft
$$
\delta x_P=\delta u_O-(y_P-y_O)\delta\varphi,\qquad
\delta y_P=\delta v_O+(x_P-x_O)\delta\varphi.
$$
Die Arbeit der Truppe ist $F_x\delta x_P+F_y\delta y_P$. Einschließlich der Arbeit von Paaren
$$
\delta L=\left(\sum F_x\right)\delta u_O+
\left(\sum F_y\right)\delta v_O+
\left(\sum M_O\right)\delta\varphi.
$$
Nachdem die Bindung durch Reaktionen ersetzt wurde, ist der freie Körper im Gleichgewicht, wenn dieser Job für alle virtuellen Festbewegungszüge abbricht. Die drei Variationen sind unabhängig, so dass die Arbeit ist null für jede Wahl, wenn und nur, wenn alle drei Koeffizienten sind null.
:::
::::

:::esempio{titolo="Kraft außerhalb der Feldmitte"}
Der Balken der Länge $6\,\mathrm{m}$ im Freikörperdiagramm trägt $P=18\,\mathrm{kN}$ im Abstand $2\,\mathrm{m}$ von $A$. Momente etwa $A$ zu nehmen, gibt beiden Pin-Reaktionen null Hebelarm. Das bleibt $6V_B-2\cdot18=0$, also $V_B=6\,\mathrm{kN}$. Das vertikale Gleichgewicht gibt $V_A=18-6=12\,\mathrm{kN}$. Die angewandte Kraft ist vertikal und die Walze liegt auf einer horizontalen Ebene, also $H_A=0$.

Die Kraft ist näher an $A$ als an $B$. Sein Hebelarm ist daher um $B$ größer und gibt bei $A$ eine größere Reaktion. Momente zu nehmen, die etwa $B$ geben die Balance $-6\cdot12+4\cdot18=0$, in Kilonewton-Metern.
:::

:::osservazione{titolo="Kraft, Kräftepaar und Wechsel des Bezugspunkts"}
Der Moment eines Paares ist unabhängig vom Bezugspunkt, weil die beiden Kräfte, die es bilden, Null Ergebnis haben. Für ein System mit resultierendem $\boldsymbol R$, das den Bezugspunkt von $O$ auf $B$ ändert, ergibt sich ein
$$
M_B=M_O-(x_B-x_O)R_y+(y_B-y_O)R_x.
$$
Wenn also $\boldsymbol R=\boldsymbol 0$, die Momente über die beiden Punkte übereinstimmen. Die Wahl eines geeigneten Punktes kann die Berechnung von Reaktionen vereinfachen. Momente über einen zweiten Punkt zu nehmen, überprüft auch den Moment Arme und Zeichen, die in der ursprünglichen Berechnung verwendet werden.
:::

## Streckenlasten und äquivalente Resultierende

::::teorema{#risultante-carichi titolo="Resultierende und Angriffspunkt"}
$q(x)\geq0$ die Intensität einer vertikalen Belastung in Kilonewton pro Meter bezeichnen. Im Intervall von $a$ bis $b$ wird angenommen, dass $q$ integrierbar ist und dass sein Ergebnis positive Größenordnung hat. Die Belastung entspricht in Bezug auf den Ursprung einer Abwärtskraft von $Q$, die bei der Koordinaten $x_Q$ wirkt, wobei
$$
Q=\int_a^b q(x)\,\mathrm{d}x,\qquad
x_Q=\frac{\int_a^b xq(x)\,\mathrm{d}x}{Q}.
$$

:::dimostrazione
Sie gelten als Ergebnis der Kräfte und Zeit in Bezug auf den Ursprung. Ein Längenabschnitt $\mathrm{d}x$ erzeugt eine vertikale elementare Kraft von $q(x)\,\mathrm{d}x$ und eine Zeit $-xq(x)\,\mathrm{d}x$. Die Integration ist die Summe aller Beiträge, also ist der gesamte Moment $-\int_a^b xq(x)\,\mathrm{d}x$. Die konzentrierte Kraft der Intensität $Q$ hat jetzt $-Qx_Q$. Die gleiche Zeit wird durch die Formel erreicht, und die Poländerung garantiert die Gleichwertigkeit mit den anderen Punkten.
:::
::::

:::esempio{titolo="Rechteck und Dreieck im selben Abschnitt"}
Die Lastintensität steigt linear von $2\,\mathrm{kN/m}$ auf $8\,\mathrm{kN/m}$ über eine Länge von $6\,\mathrm{m}$. Maßnahme $x$ vom Beginn des geladenen Intervalls. Das Diagramm ist die Summe eines Rechtecks der Höhe $2\,\mathrm{kN/m}$ und eines Dreiecks der Höhe $6\,\mathrm{kN/m}$. Der erste trägt $12\,\mathrm{kN}$ bei $3\,\mathrm{m}$ bei. Die zweite trägt $18\,\mathrm{kN}$ bei $4\,\mathrm{m}$ bei.

::struttura{nodi="A,0,0;B,6,0" aste="A-B" carichi="A,B,0.35,1.4,q" quote="A,B,6 m" titolo="Von 2 auf 8 kN/m ansteigende Trapezlast"}

Das Ergebnis ist $30\,\mathrm{kN}$. Sein Moment über den Ursprung muss die Summe der beiden Momente, so
$$
x_Q=\frac{12\cdot3+18\cdot4}{30}\,\mathrm{m}
=\frac{18}{5}\,\mathrm{m}=3{,}6\,\mathrm{m}.
$$
Der Anwendungsort liegt rechts vom Mittelpunkt, weil die Last rechts intensiver ist. Dieses Ergebnis kann für das Gesamtgleichgewicht verwendet werden. Um innere Kräfte und Momente in einem Abschnitt zu finden, schließen Sie nur die Belastung auf den isolierten Teil ein.
:::

:::osservazione{titolo="Anstiegsrichtung und Hebelarm der Dreieckslast"}
Für eine Last, die von Null auf $q_{\max}$ über eine Länge $\ell$ steigt, messen Sie $x$ vom Nullintensitätsende. Es gilt $q(x)=\dfrac{q_{\max}}{\ell}x$. Das Ergebnis ist $\dfrac{q_{\max}\ell}{2}$, während der erste Moment der Last ist
$$
\int_0^\ell xq(x)\,\mathrm{d}x
=\frac{q_{\max}}{\ell}\int_0^\ell x^2\,\mathrm{d}x
=\frac{q_{\max}\ell^2}{3}.
$$
Das Moment durch den resultierenden zu dividieren gibt $x_Q=\dfrac{2\ell}{3}$. Wenn die Last stattdessen von $q_{\max}$ auf Null abnimmt, gibt die Reflexion über den Mittelpunkt ihr Diagramm an. Das Ergebnis ist unverändert, und sein Anwendungsort wird $x_Q=\dfrac{\ell}{3}$.

Wenn die dreieckige Last bei einer ungleich Nullkoordinate $a$ beginnt, fügen Sie die vom Beginn der Last gemessene Entfernung auf $a$ hinzu. So hat beispielsweise eine dreieckige Last über $3\,\mathrm{m}$ und ab $x=2\,\mathrm{m}$ ihre Folge bei $x_Q=2+2=4\,\mathrm{m}$. Sein Hebelarm über den Ursprung ist daher $4\,\mathrm{m}$. Die Unterscheidung der absoluten Koordinaten aus der vom Beginn der Last gemessenen Entfernung beeinflusst unmittelbar die Reaktion, die aus dem Momentengleichgewicht gewonnen wird.
:::

## Klassifikation der Lagerungen

:::definizione{#classificazione-vincoli titolo="Statische Bestimmtheit, statische Unbestimmtheit und Verschieblichkeit"}
Eine Struktur ist **statisch bestimmte**, wenn die Bindungen jede unendliche starre Bewegung verhindern und das Gleichgewicht alle Reaktionen bestimmt. Es ist **statisch unbestimmte**, wenn starre Moves verhindert werden und das Gleichgewicht einige unbestimmte Reaktionen hinterlässt. Es ist **label**, wenn es mindestens eine unbegrenzte starre Bewegung erlaubt, die mit den Bindungen kompatibel ist. Eine labile Struktur kann auch redundante Bindungen haben. Daher gibt der Vergleich der Anzahl der Bindungen mit der Anzahl der Freiheitsgrade eine erste Information, zu der die Kontrolle der firmengebundenen Richtungen hinzukommt.
:::

::::teorema{#rango-vincoli titolo="Rang der Bindungsbedingungen"}
Für einen planaren starren Körper, lassen $K$ die Matrix sein, die drei unendliche starre Körper Bewegungen zu ihren zurückhaltenden Komponenten kartographiert. Wenn es $m$ skalare Bindungen gibt und der Rang $K$ $r$ ist, hat der Raum der kompatiblen Bewegungen die Dimension $3-r$. Der Raum der Kombinationen von Reaktionen, die sich selbst ausgleichen, hat die Größe $m-r$.

:::dimostrazione
Kompatibel Bewegungen erfüllen $K\boldsymbol d=\boldsymbol 0$, wo $\boldsymbol d$ enthält die beiden Verschiebungen und die Rotation. Die Größe des Nullraums ist die Anzahl der Spalten minus den Rang. Die virtuelle Arbeit der Reaktionen ist das Ergebnis ihrer Werte mit $K\boldsymbol d$. Die entsprechenden generalisierten Kräfte werden somit aus der Transmission $K^{\mathsf T}$ gewonnen. Da eine Matrix und ihre Transposition den gleichen Rang haben, hat der Nullraum der Transposition die Dimension $m-r$.
:::
::::

:::esempio{titolo="Drei Loslager und eine freie Verschiebung"}
Drei Walzen auf horizontalen Flächen befinden sich bei den Koordinaten $0$, $2$ und $5\,\mathrm{m}$. Die unendliche vertikale Verschiebung eines Punktes mit der Koordinaten $x$ ist $\delta v_O+x\delta\varphi$. Die drei Bindungen erfordern, dass dieser Wert bei jedes Auflagers verschwindet. Die ersten beiden erzwingen $\delta v_O=0$ und $\delta\varphi=0$. Der dritte wiederholt eine bereits erfüllte Bedingung. Die Verschiebung $\delta u_O$ bleibt frei, der Rang ist also zwei und das Tragwerk ist instabil.

::struttura{nodi="A,0,0;C,2,0;B,5,0" aste="A-C;C-B" vincoli="A,carrello;C,carrello;B,carrello" frecce="1,0.9,3,0.9,u" titolo="Mit drei Loslagern verträgliche Horizontalverschiebung"}

Wenn ein Stift die erste Rolle ersetzt, wird die horizontale Bewegung zurückgehalten. Mit drei vertikalen Bindungen bleibt eine vertikale Reaktion redundant. Wird die mittlere Walze ebenfalls entfernt, bleiben drei unabhängige Bindungen bestehen und die Struktur wird statisch bestimmt.
:::

:::esempio{titolo="Sich schneidende Reaktionskräfte und freie Drehung"}
Drei Rollen können unterschiedliche Ausrichtungen haben, dennoch lassen sie die Struktur instabil. In der Abbildung passieren die Normalen zu den drei Führungen alle durch $O$. Während einer unendlichen Rotation um $O$ ist die Geschwindigkeit jedes Stützpunktes senkrecht zum Radius, der ihn zu $O$ verbindet. Da dieser Radius parallel zur Leitzahl normal ist, verschwindet jede normale Geschwindigkeitskomponente. Die Rotation erfüllt somit alle Bindungen.

::struttura{nodi="A,-3,0;B,0,-2;C,2,2;O,0,0" aste="A-B;B-C" vincoli="A,carrello,180;B,carrello,270;C,carrello,45" tratteggi="-3,0 0,0;0,-2 0,0;2,2 0,0" titolo="Die Wirkungslinien der drei Lagerkräfte gehen durch O"}

Das Freikörper-Diagramm gibt die gleiche Schlussfolgerung. Alle Reaktionen haben ein Nullmoment um $O$, so dass sie ein angewendetes Paar nicht mit einem ungleich Nullmoment ausgleichen können. Die kinematische Prüfung identifiziert die zulässige Bewegung, während die statische Prüfung eine Last identifiziert, die nicht ausgewogen werden kann. Drehen einer Führung, so dass seine normale verpasst $O$ gibt dieser Reaktion einen nicht Null-Moment-Arm. Die anderen beiden Führungen halten zwei unabhängige Bewegungskomponenten zurück, so dass die neu ausgerichtete Führung die verbleibende Rotation zurückhalten kann.
:::

## Innengelenke und Einhängeträger

:::definizione{#cerniera-interna titolo="Wechselkräfte am Gelenk"}
Ein **inneres Gelenk** erfordert, dass die angeschlossenen Körper die gleiche Verschiebung an ihrer Verbindung haben und sie sich relativ zueinander drehen können. Sie kann daher eine Kraft mit zwei Komponenten übertragen. Ein ideales Gelenk überträgt Nullmomente zwischen den Körpern. Wenn ein konzentriertes Paar auf einen der Körper am Anschlusspunkt angewendet wird, tritt es als externes Handeln in die Bilanz dieses Körpers ein. Das Freikörperdiagramm eines Körpers zeigt die Kraftkomponenten, die von dem anderen ausgeübt werden. Auf dem zweiten Diagramm erscheinen die gleichen Komponenten mit entgegengesetzten Vorzeichen.

Ein inneres Gelenk verbindet zwei Teile der Struktur, während eine Stifthalterung die Struktur mit ihrer Umgebung verbindet. Die übertragene Kraft bricht im Gleichgewicht ab. Wenn die Gesamtgleichungen allein eine Reaktion unbestimmt lassen, bietet die Isolierung eines jeden Teils eine Momentengleichung über das Gelenk, in dem beide übertragenen Komponenten Null Hebelarm haben.
:::

:::esempio{titolo="Auflagerreaktionen eines Gerberträgers"}
Sowohl $AC$ ein Stück $3\,\mathrm{m}$ in $A$ eingeklemmt. Das Segment $CB$, der Länge $4\,\mathrm{m}$, ist bei $C$ aufklappbar und ruht bei $B$ auf eines Loslagers auf einer horizontalen Oberfläche. Eine Kraft nach unten von $20\,\mathrm{kN}$ wirkt bei $1\,\mathrm{m}$ von $C$.

::struttura{nodi="A,0,0;C,3,0;B,7,0" aste="A-C;C-B" vincoli="A,incastro,180;B,carrello" cerniere="C" forze="4 0,0,-1.15,P" quote="A,C,3 m;C,4 0,1 m;4 0,B,3 m" titolo="Gerberträger mit Kraft auf dem Einhängeträger"}

Für Segment $CB$ wählen Sie die unbekannten vertikalen Kräfte $Y_C$ und $V_B$, beide positiv nach oben. Momente zu nehmen, die etwa $C$ ergeben $4V_B-20\cdot1=0$, also $V_B=5\,\mathrm{kN}$. Vertikales Gleichgewicht ergibt $Y_C=15\,\mathrm{kN}$. Segment $AC$ hat daher eine Abwärtskraft von $15\,\mathrm{kN}$. Die Einspannung bietet eine Aufwärtskraft von $15\,\mathrm{kN}$ und ein Kräftepaar gegen den Uhrzeigersinn von $45\,\mathrm{kN\,m}$. Da die Last vertikal ist, sind die horizontalen Reaktionen gleich Null.

::struttura{nodi="C,0,0;B,4,0" aste="C-B" forze="1 0,0,-1.2,P" reazioni="C,0,0.9,Y_C;B,0,0.9,V_B" quote="C,1 0,1 m;1 0,B,3 m" titolo="Freikörperbild des Einhängeträgers CB"}

Die Kräfte bei $C$ brechen im Gleichgewicht ab. Momente zu nehmen, die etwa $A$ ergeben $45+5\cdot7-20\cdot4=0$. Diese Berechnung überprüft den Hebelarm der Last, den festen Endmoment und die Reaktion bei $B$ zusammen.
:::

:::osservazione{titolo="Abzählkriterium für zwei verbundene Körper"}
Zwei planare starre Körper, die getrennt genommen werden, haben sechs Freiheitsgrade. Im gezeigten Gerber-Balken bietet der feste Träger drei Rückhalteeinrichtungen, das Innenscharnier zwei und das Loslager eins. Dies gibt sechs Bindungen, aber statische Determinanz erfordert sie unabhängig zu sein. Um die Unabhängigkeit zu überprüfen, zunächst Körper $AC$. Die Einspannung verhindert alle seine starren Körperbewegungen. Das Gelenk fixiert daher den Punkt $C$ des Korpus $CB$. Körper $CB$ konnte noch etwa $C$ drehen. Da $B$ eine positive horizontale Entfernung von $C$ ist, würde diese Rotation eine vertikale Verschiebung bei $B$ verursachen. Das Loslager verhindert diese Verschiebung, so dass die Rotation Null ist.

Wenn das Loslager in $B$ horizontal normal ist, würde die unendliche Drehung von $CB$ noch eine vertikale Geschwindigkeit in $B$ erzeugen, die mit der neuen Verbindung kompatibel ist. Die Bedingungen würden gleich bleiben. Es würde die Unabhängigkeit verändern, also würde das Muster eine lässige Bewegung haben. Die Position des Gelenks und die Richtung der Reaktion müssen daher zusammen betrachtet werden.
:::

## Negative Auflagerreaktionen und einseitige Auflager

:::osservazione{#controllo-reazioni titolo="Interpretation und Prüfung der Auflagerreaktionen"}
Um die Reaktionen zu überprüfen, kehren Sie zum Freikörperdiagramm zurück und überprüfen Sie die Einheiten, Komponenten und Momente separat. Eine negative Vorzeichenreaktion ist gegen die im Entwurf gewählte gerichtet. Für eine bilaterale Auflager entspricht dies dem Modell. Für eine einseitige Kontaktunterstützung muss die Reaktion in eine Richtung handeln, die das Auflager bieten kann. Sein Zeichen bestimmt daher, ob der angenommene Kontakt aufrechterhalten werden kann.

Auf einem überhängenden Balken kann die Kraft einen längeren Hebelarm haben als die letzte Stütze. Das Gleichgewicht kann dann die entgegengesetzte Stütze erfordern, um den Balken nach unten zu ziehen. Dies unterscheidet ein einfaches Lager von einer Verbindung, die die Struktur nach unten halten kann.
:::

:::esempio{titolo="Überhang und Kontaktverlust"}
Der gezeigte Balken hat ein Gelenk bei $A$ und ein Loslager bei $B$. Die Entfernungen betragen $AB=4\,\mathrm{m}$ und $BD=2\,\mathrm{m}$. Am Ende $D$ wirkt eine Kraft $P=10\,\mathrm{kN}$ nach unten.

::struttura{nodi="A,0,0;B,4,0;D,6,0" aste="A-B;B-D" vincoli="A,cerniera;B,carrello" forze="D,0,-1.1,P" quote="A,B,4 m;B,D,2 m" titolo="Kraft am Ende des Kragarms BD"}

Momente zu nehmen, etwa $A$ gibt $4V_B-6\cdot10$, also $V_B=15\,\mathrm{kN}$. Das vertikale Gleichgewicht gibt $V_A=-5\,\mathrm{kN}$. Momente etwa $B$ als Check zu nehmen, ergibt $(-4)(-5)+2(-10)=0$. Das Gelenk bei $A$ muss daher eine Abwärtskraft ausüben. Eine bilaterale Verbindung kann diese Verbindung ausüben. Wenn $A$ einfach durch Kontakt von unten unterstützt würde, würde das berechnete Zeichen eine Kraft erfordern, die das Auflager nicht ausüben konnte. Das Problem müsste dann mit einer anderen Kontaktkonfiguration neu formuliert werden.
:::

## Horizontalkräfte in Rahmen

:::esempio{titolo="Vertikaler Hebelarm einer Horizontalkraft"}
Der gezeigte starre Portalrahmen hat eine Höhe $3\,\mathrm{m}$ und eine Breite $6\,\mathrm{m}$. Eine Kraft $P=12\,\mathrm{kN}$ wirkt nach rechts auf $3\,\mathrm{m}$. Es gibt ein Gelenk bei $A$ und ein Loslager auf einer horizontalen Ebene bei $B$. Die angewandte Kraft ist horizontal, aber ihre Wirkungslinie liegt über den Stützen. Es erzeugt daher einen im Uhrzeigersinn um $A$.

::struttura{nodi="A,0,0;C,0,3;D,6,3;B,6,0" aste="A-C;C-D;D-B" vincoli="A,cerniera;B,carrello" forze="C,1.1,0,P" quote="A,C,3 m;C,D,6 m,-0.65" titolo="Horizontalkraft am Kopf des Portalrahmens"}

Die Moment- und Kräftegleichgewichtsbedingungen geben
$$
\begin{cases}
6V_B-3\cdot12=0,\\[4pt]
V_A+V_B=0,\\[4pt]
H_A+12=0.
\end{cases}
$$
Daraus folgt, dass $V_B=6\,\mathrm{kN}$, $V_A=-6\,\mathrm{kN}$ und $H_A=-12\,\mathrm{kN}$. Die beiden vertikalen Reaktionen haben gleiche Größenordnungen und entgegengesetzte Richtungen, die das Paar bilden, das das Moment der horizontalen Kraft ausgleicht. Das Bauteil $H_A$ gleicht die angewandte Kraft in horizontaler Richtung aus.

Sobald die Reaktionen bekannt sind, schneiden Sie den Rahmen an einem Teil des Querbalkens und isolieren einen Teil des Rahmens. Die externen Reaktionen auf diesen freien Körper sind dann bekannt. Die Bewegung vom Gleichgewicht des gesamten Tragwerks zum Gleichgewicht eines Teils gibt die Normalkraft, die Querkraft und das Biegemoment.
:::
