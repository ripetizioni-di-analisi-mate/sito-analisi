---
titolo: "Kinematik der Strömungen, Durchfluss und Kontinuitätsgleichung"
sommario: "Geschwindigkeitsfeld, Stromlinien und Stromröhren, Durchfluss und mittlere Geschwindigkeit, Kontinuitätsgleichung für Stromröhren und Knoten, Korrekturbeiwerte, Reynolds-Zahl und lokale Form der Kontinuitätsgleichung."
---

## Das Geschwindigkeitsfeld

In der Hydrostatik ruht die Flüssigkeit, und der Druck hängt nur von der Höhenlage ab. In einem strömenden Fluid ändert sich die Geschwindigkeit von Ort zu Ort und im Allgemeinen auch mit der Zeit. Die Kinematik beschreibt diese Änderung, ohne die Kräfte zu betrachten, die sie hervorrufen.

:::definizione{#campo-di-velocita titolo="Geschwindigkeitsfeld"}
Betrachten wir eine Flüssigkeit, die sich durch eine Region des Raums bewegt. Das **Velocity-Feld** weist jedem Punkt $P = (x, y, z)$ in der Region und jedem Moment $t$ die Geschwindigkeit des flüssigen Teilchens zu, das diesen Punkt in diesem Moment besetzt:
$$
\vec{v}(x, y, z, t) = v_x\,\hat{i} + v_y\,\hat{j} + v_z\,\hat{k} .
$$
Diese Beschreibung wird **euleriana** genannt, weil sie die Punkte des Raumes festsetzt und die Flüssigkeit beobachtet, die sie durchdringt; die Beschreibung *lagran* folgt im Laufe der Zeit jedem einzelnen Teilchen. In hydraulischen Systemen wird die erste verwendet, da die gemessenen und geplanten Größen (Durchfluss, Druck, Belastung) auf feste Abschnitte einer Leitung oder eines Kanals bezogen sind. Bei einer geraden, durch eine konstante Strömung hindurchgeführten Leitung ändert sich die Geschwindigkeit an einem bestimmten Punkt nicht im Laufe der Zeit und hängt nur von der Entfernung dieses Punkts zur Achse ab.
:::

:::definizione{#traiettoria-e-linea-di-corrente titolo="Bahnlinie und Stromlinie"}
Die **pathline** eines Teilchens ist die Kurve, die es im Laufe der Zeit zurückführt, gegeben durch die Lösung des Ausgangswertproblems
$$
\frac{d\vec{x}}{dt} = \vec{v}(\vec{x}, t), \qquad \vec{x}(t_0) = \vec{x}_0 .
$$
Die **streamline** zur Zeit $t$ ist dagegen eine Kurve, die überall in diesem Augenblick zur Geschwindigkeit tangiert. Für den ebenen Durchfluss ist der Tangentienzustand
$$
\frac{dx}{v_x} = \frac{dy}{v_y} ,
$$
$\dfrac{dy}{dx} = \dfrac{v_y}{v_x}$, das ist eine Differenzgleichung der ersten Ordnung in Funktion $y(x)$, mit $t$ fest als Parameter gehalten. Die Flugbahn betrifft ein Teilchen und einen Zeitbereich; die Stromlinie betrifft einen Moment und das gesamte Feld. Die Stromlinien werden sichtbar, indem sie in die Flüssigkeit schwimmende Teilchen sät und sie mit einer kurzen Expositionszeit fotografieren, da jedes Teilchen einen direkten Bindestrich wie seine Geschwindigkeit hinterlässt. Das Farbfilet, das an einem festen Punkt eingesteckt wird, zeichnet die gleiche Kurve nur, wenn die Strömung dauerhaft ist.
:::

:::esempio{titolo="Stromlinien eines vorgegebenen Felds"}
Sowohl $\vec{v} = (k\,x,\,-k\,y)$ mit $k = 0{,}5\,\mathrm{s^{-1}}$, mit Bewegungs-Schritt, mit Koordinaten in Metern. Die Stromlinien erfüllen
$$
\frac{dy}{dx} = \frac{-k\,y}{k\,x} = -\frac{y}{x} ,
$$
die mit trennbaren Variablen, also $\dfrac{dy}{y} = -\dfrac{dx}{x}$ und, ergänzt, $\ln|y| = -\ln|x| + c$. Die Stromlinien sind daher die Überblasen $x\,y = \mathrm{costante}$. In Punkt $(2;\,1)$ hat die Geschwindigkeit Komponenten $1{,}00\,\mathrm{m/s}$ und $-0{,}50\,\mathrm{m/s}$, dann Modul $1{,}12\,\mathrm{m/s}$, und die Stromlinie, die durch diesen Punkt geht, ist $x\,y = 2$.
:::

## Stationäre, instationäre und gleichförmige Strömung

Die beiden folgenden Klassifikationen trennen die Fälle, in denen die Größen von der Zeit, in der sie von der Position entlang der Strömung abhängen, abhängen und sie in allen nachfolgenden Argumenten verwendet werden.

:::definizione{#moto-permanente titolo="Stationäre und instationäre Strömung"}
Der Durchfluss ist **stabil** oder stationär, wenn Geschwindigkeit und Druck an jedem festen Punkt unabhängig von der Zeit sind:
$$
\frac{\partial \vec{v}}{\partial t} = \vec{0} .
$$
Es heißt **Vario** im anderen Fall. In stationären Strömung ändert ein Teilchen Geschwindigkeit beim Verschieben, weil die Geschwindigkeit vom Punkt abhängt, aber was in einem festen Abschnitt gemessen wird, bleibt das gleiche in jedem Moment. Die Strömung in einem von einem Tank in konstanter Höhe angetriebenen Leitung ist dauerhaft; die Entleerung eines Behälters, das Manövrieren einer Regale und der Durchgang einer Welle der Fülle sind verschiedene Moti. Fast alle Berechnungen der Leitungen und Kanäle werden ständig durchgeführt, so dass diese Voraussetzung in jedem Problem erklärt werden muss.
:::

:::osservazione{#traiettorie-nel-permanente titolo="Bahnlinien und Stromlinien bei stationärer Strömung"}
Wenn die Strömung dauerhaft ist, hängt das Feld $\vec{v}$ nicht von $t$ ab, dann sind die Stromlinien zu jeder Zeit gleich. Ein Teilchen, das an einem Punkt einer Stromlinie beginnt, hat an diesem Punkt die Geschwindigkeit, die die Linie tangential hält und während sie vorangeht, also ist seine Flugbahn mit der Stromlinie identisch. In der Bewegung sind die beiden Kurvenfamilien im Allgemeinen unterschiedlich, da die Stromlinie verändert Form, während das Teilchen bewegt.
:::

:::definizione{#moto-uniforme titolo="Gleichförmige und ungleichförmige Strömung"}
Die Strömung wird auf der Stromseite in eine Richtung $s$ eingestellt und dann **uniform**, wenn sich die Geschwindigkeit nicht bei $s$ ändert:
$$
\frac{\partial \vec{v}}{\partial s} = \vec{0} ,
$$
Das heißt, wenn alle Querschnitte die gleiche Form, Fläche und Geschwindigkeitsverteilung haben. Ansonsten ist der Fluss **nichtuniform**. In einem konstanten Durchmesser zylindrischen Rohr weit vom Eingang und Kurven, stationäre Strömung ist auch gleichmäßig und die Stromlinien sind gerade und parallel zur Achse. In einem Kanal mit konstantem Querschnitt und Neigung hat ein gleichmäßiger Fluss eine konstante Tiefe entlang des Kanals, wie im Kapitel über den offenen Kanalfluss beschrieben.
:::

## Stromröhren und eindimensionale Strömungen

:::definizione{#tubo-di-flusso titolo="Stromröhre"}
Es ist eine $\ell$ geschlossene Kurve in der Flüssigkeit, nicht tangential zu den Stromlinien. Die gesamte Stromlinie, die durch die Punkte von $\ell$ verläuft, bildet eine Fläche, die als **seitliche Fläche** bezeichnet wird, und die von ihr umschlossene Flüssigkeit wird als **Durchflußrohr** bezeichnet. An jedem Punkt der Seitenoberfläche ist die Geschwindigkeit tangential zur Oberfläche, so dass seine normale Komponente ist nichts und durch diese Oberfläche nicht fließen. Das Durchflußrohr verhält sich daher wie ein Rohr mit wasserdichten Wänden, und alle Flüssigkeit, die aus einem Abschnitt des Rohres kommt, kommt aus dem anderen. Diese Eigenschaft ist die Voraussetzung, auf der die Kontinuitätsgleichung beruht; eine Druckleitung mit dem Schlauch, der als Seitenoberfläche dient, ist ein Volumenstromrohr.

::schema{acqua="0,0.5 2,0.7 4,1.1 6,1.5 6,3.1 4,2.9 2,2.6 0,2.4" tratteggi="0,0.5 0,2.4;6,1.5 6,3.1" linee="0,1.1 2,1.3 4,1.7 6,2.1;0,1.8 2,2.0 4,2.3 6,2.6" frecce="0.2,1.2,1.4,1.3,v_1;5.0,2.4,6.3,2.5,v_2" etichette="-0.7,1.45,A_1;6.8,1.25,A_2" riferimento=0 titolo="Stromröhre zwischen den Querschnitten mit Flächen $A_1$ und $A_2$. Durch die von Stromlinien gebildete Mantelfläche fließt kein Fluid"}
:::

:::definizione{#corrente-lineare titolo="Eindimensionale Strömung und Querschnitt"}
Ein Strom wird als **linear** (oder allmählich geändert) bezeichnet, wenn die Stromlinien parallel gerade sind, oder als Kurven mit großem Krümmungsradius und wenig voneinander abweichen. Es wird **querer Querschnitt** genannt, eine normale flache Oberfläche an den Stromlinien; in einer Kreisleitung ist der Kreis mit dem Durchmesser $D$ in einem Kanal der nasse Abschnitt. In einem linearen Strom ist die normale Beschleunigung an den Stromlinien vernachlässigbar, so dass der Druck im Querschnitt mit der Höhe nach Stevins Gesetz variiert, wie in einer ruhigen Flüssigkeit. Diese Eigenschaft macht die piezometrische Höhe $h = z + \dfrac{p}{\gamma}$ konstant über den gesamten Abschnitt und ermöglicht es Ihnen, Bernoullis Theorem für den Strom zu schreiben, wie im Thema Bernoullis Theorem zu sehen ist. In Abschnitten, in denen die Stromlinien stark gebogen sind, wie in einem Ellenbogen oder unmittelbar hinter einem Licht, ist der Strom nicht linear und der Druck im Abschnitt folgt nicht dem Stevin-Gesetz.

::schema{nodi="A,0,0,-;B,7,0,-" condotte="A-B,1.0" tratteggi="3.5,-0.5 3.5,0.5" frecce="1.0,0,2.2,0,v" etichette="3.5,0.82,A" riferimento=0 titolo="Geradlinige Strömung im zylindrischen Rohr. Der Querschnitt mit Fläche $A$ steht senkrecht zu den Stromlinien"}
:::

## Durchfluss und mittlere Geschwindigkeit

:::richiamo{titolo="Fluss eines Vektorfelds durch eine Fläche"}
$A$ eine glatte Oberfläche sein lassen, die durch die Einheit normal $\hat{n}$ ausgerichtet ist, und $\vec{v}$ ein Vektorfeld kontinuierlich auf $A$ sein lassen. Der Fluss von $\vec{v}$ bis $A$ ist
$$
\Phi = \int_A \vec{v} \cdot \hat{n}\,dA .
$$
Siehe das Kapitel Mathematische Analyse 2 über Oberflächen, Fluss und die Gauß und Stokes Theoreme.
:::

:::definizione{#portata titolo="Volumenstrom"}
Sowohl $A$ eine Oberfläche durch eine Flüssigkeit und $\hat{n}$ normale Richtung bei $A$ in Richtung der Strömung. Es wird **Durchfluss** (volumetrische) das Volumen der Flüssigkeit genannt, die $A$ in der Zeiteinheit durchquert, d. h. der Geschwindigkeitsstrom durch $A$:
$$
Q = \int_A \vec{v} \cdot \hat{n}\,dA ,
$$
In $\mathrm{m^3/s}$; bei kleinen Durchsätzen wird der Liter pro Sekunde mit $1\,\mathrm{L/s} = 10^{-3}\,\mathrm{m^3/s}$ verwendet. Ist $A$ ein Querschnitt eines linearen Stroms, so ist die Geschwindigkeit an jedem Punkt normal, dann $\vec{v} \cdot \hat{n} = v$ und
$$
Q = \int_A v\,dA .
$$
Das Produkt $v\,dA$ ist das Volumen, das das Element $dA$ in einer Sekunde durchquert, denn in einer Sekunde gehen die Partikel von $dA$ über den Weg $v$ und beschreiben einen Basiszylinder $dA$ und $v$ Höhe. Die Durchflussmenge ist die Projektgröße jedes hydraulischen Werks, da sie die Abmessungen der Leitungen und Kanäle bestimmt.
:::

:::definizione{#portata-massica titolo="Massenstrom"}
Der **Massenstrom** ist die Flüssigkeitsmasse, die die Oberfläche $A$ pro Zeiteinheit durchquert:
$$
Q_m = \int_A \rho\,\vec{v} \cdot \hat{n}\,dA ,
$$
gemessen in $\mathrm{kg/s}$. Wenn die Dichte in allen Punkten des Abschnitts gleich ist, ergibt sie $Q_m = \rho\,Q$ für Wasser mit $\rho = 1000\,\mathrm{kg/m^3}$ ein Volumenstrom von $45\,\mathrm{L/s}$ entspricht einem Massendurchfluss von $45\,\mathrm{kg/s}$. Der Massenstrom dient in den Massenbilanzen der komprimierbaren Flüssigkeiten und in der Berechnung der Kräfte, die ein Strom an den Wänden ausübt, die im Argument der globalen Gleichung behandelt werden.
:::

:::definizione{#velocita-media titolo="Mittlere Geschwindigkeit"}
Bei einem Abschnitt des Gebiets $A$ ist die **mittlere Geschwindigkeit** das Verhältnis
$$
v = \frac{Q}{A} = \frac{1}{A}\int_A v\,dA .
$$
Es ist die gleichmäßige Geschwindigkeit, die über den gesamten Abschnitt verteilt würde den gleichen Umfang geben. Bei der Berechnung der Leitungen und Kanäle zeigt das Symbol $v$ immer diese mittlere Geschwindigkeit an, und die Geschwindigkeit an einem einzelnen Punkt wird mit $u$ angegeben, wenn beide zusammen erscheinen. Aus $Q = A\,v$ ergibt sich die bekannte Geschwindigkeit entweder der Durchfluss oder der Bereich, der für die Entsorgung eines zugewiesenen Durchflusses mit einer gegebenen Geschwindigkeit benötigt wird: $Q = 120\,\mathrm{L/s}$ und $1{,}50\,\mathrm{m/s}$ dient $A = 0{,}0800\,\mathrm{m^2}$, d.h. einen Durchmesser von mindestens $0{,}319\,\mathrm{m}$.
:::

:::attenzione
Der Bericht $Q = A\,v$ gilt für einen normalen Abschnitt an den Stromlinien. Durch einen schrägen Abschnitt geht der gleiche Durchfluss durch, da die Flüssigkeit, die aus dem normalen Abschnitt kommt, aus dem schrägen Bereich herauskommt, während das Produkt aus dem schrägen Bereich für die Geschwindigkeit größer ist als der Durchfluss. In einer Leitung mit einem Durchmesser von $200\,\mathrm{mm}$ mit einer mittleren Geschwindigkeit von $1{,}43\,\mathrm{m/s}$ ist der Volumenstrom $0{,}0450\,\mathrm{m^3/s}$; ein geneigter Abschnitt von $30^\circ$ auf der normalen Fläche $\dfrac{0{,}0314}{\cos 30^\circ} = 0{,}0363\,\mathrm{m^2}$ und das Produkt für die Geschwindigkeit gibt $0{,}0519\,\mathrm{m^3/s}$. Der Strom durch diesen Abschnitt bleibt $0{,}0450\,\mathrm{m^3/s}$, da die Geschwindigkeit mit ihrer normalen Form den Winkel von $30^\circ$ bildet und das skalierende Produkt den Faktor $\cos 30^\circ$ einführt.

::schema{nodi="A,0,0,-;B,7,0,-" condotte="A-B,1.0" tratteggi="2.6,-0.5 2.6,0.5;5.18,-0.5 4.6,0.5" frecce="1.0,0,2.0,0,v" etichette="2.6,0.82,A;5.0,0.82,A′" riferimento=0 titolo="Durch den Normalschnitt mit Fläche $A$ und den Schrägschnitt mit Fläche $A'$ fließt derselbe Volumenstrom"}
:::

## Die Kontinuitätsgleichung

::::teorema{#equazione-di-continuita titolo="Kontinuitätsgleichung für eine Stromröhre"}
Sowohl eine unmissverständliche Flüssigkeit in einem ständigen Bewegungstrieb in einem Durchflussrohr, und $A_1$ und $A_2$ Bereiche von zwei Querschnitten, mit mittleren Geschwindigkeiten $v_1$ und $v_2$. Dann ist der Umfang in den beiden Abschnitten gleich:
$$
Q = A_1 v_1 = A_2 v_2 .
$$
Die durchschnittlichen Geschwindigkeiten sind daher umgekehrt proportional zu den Bereichen: wo der Abschnitt die Geschwindigkeit verengt, wo er sich vergrößert. Für eine Kreisleitung mit $A = \dfrac{\pi D^2}{4}$ ergibt sich
$$
\frac{v_2}{v_1} = \frac{A_1}{A_2} = \left(\frac{D_1}{D_2}\right)^{\!2} ,
$$
Dann vervierfacht eine Halbierung des Durchmessers die durchschnittliche Geschwindigkeit. In einer Leitung mit einem Durchmesser von $300\,\mathrm{mm}$ bei mittlerer Geschwindigkeit von $0{,}700\,\mathrm{m/s}$ beträgt der Volumenstrom $0{,}0495\,\mathrm{m^3/s}$ und im Durchmesser von $150\,\mathrm{mm}$ wird die mittlere Geschwindigkeit $2{,}80\,\mathrm{m/s}$.

:::dimostrazione
Die Idee ist, das Volumen, das eindringt und das, das aus der Region zwischen den beiden Abschnitten in einem Zeitraum von $dt$ herauskommt, zu zählen und die Tatsache zu verwenden, dass das Volumen der Region nicht verändert.

Als Kontrollvolumen wird die Region $V$ verwendet, die von der Seitenoberfläche des Rohres und den beiden Abschnitten eingeschlossen ist. Im Bereich von $dt$ kreuzt es den Abschnitt $1$ über das Volumen $A_1 v_1\,dt$, da die Partikel, die sich auf diesem Abschnitt befinden, um $v_1\,dt$; ähnlich wie in Abschnitt $2$ geht das Volumen $A_2 v_2\,dt$ aus. Durch die Seitenoberfläche geht keine Flüssigkeit durch, da die Geschwindigkeit an jedem Punkt an der Oberfläche tangent ist.

Die Flüssigkeit ist nicht verständlich, so dass ihre Dichte konstant ist und die Masse in $V$ proportional zum Volumen der Flüssigkeit in $V$, das ist das Volumen von $V$ selbst, konstant im Laufe der Zeit. Die Strömung ist dauerhaft, so dass die Masse in $V$ nicht von einem Moment zum anderen verändert. Danach wird das Volumen in ein und dasselbe Intervall eingelassen $dt$ Sie sind gleich:
$$
A_1 v_1\,dt = A_2 v_2\,dt ,
$$
Durch $dt$ zu teilen gibt $A_1 v_1 = A_2 v_2$. Die beiden Querschnitte waren beliebig, so dass die Durchflussrate an jedem Abschnitt der Streamtube gleich ist.
:::
::::

:::esempio{titolo="Rohrleitung mit einer Verengung"}
Eine Leitung führt $Q = 80\,\mathrm{L/s}$ mit einem Durchmesser von $300\,\mathrm{mm}$ und endet mit einem Mundstück, aus dem Wasser mit einer Geschwindigkeit von $8{,}00\,\mathrm{m/s}$ herauskommt. Die mittlere Geschwindigkeit im Rohr ist
$$
v_1 = \frac{Q}{A_1} = \frac{0{,}0800}{0{,}0707}\,\mathrm{m/s} = 1{,}13\,\mathrm{m/s} ,
$$
während die Fläche des Auslassabschnitts $A_2 = \dfrac{Q}{v_2} = \dfrac{0{,}0800}{8{,}00} = 0{,}0100\,\mathrm{m^2}$ beträgt, d. h. ein Durchmesser von $0{,}113\,\mathrm{m}$. Die Durchflussrate beträgt $80\,\mathrm{L/s}$ an beiden Abschnitten, während die mittlere Geschwindigkeit siebenfach steigt.

::schema{nodi="A,0,0,-;B,3,0,-;C,3.8,0,-;D,7,0,-" condotte="A-B,1.2,D_1;C-D,0.6,D_2" linee="3,0.6 3.8,0.3;3,-0.6 3.8,-0.3" frecce="1.7,0,2.9,0,v_1;4.9,0,6.1,0,v_2" tratteggi="0.6,-0.65 0.6,0.65;6.6,-0.35 6.6,0.35" etichette="0.6,0.92,1;6.6,0.62,2" riferimento=0 titolo="An der Verengung ist der Durchfluss in den Querschnitten $1$ und $2$ gleich. Daher gilt $A_1 v_1 = A_2 v_2$"}
:::

::::teorema{#continuita-piu-rami titolo="Kontinuität an einem Knoten"}
Sowohl ein Knoten, in den mehrere Strömungsrohre fließen, die durch eine nicht verständliche Flüssigkeit in ständiger Bewegung verlaufen, als auch die Ansammlung von Flüssigkeit im Knoten. Die Summe der Eingänge gleicht dann der Summe der Ausgänge:
$$
\sum_i Q_{i,\,\mathrm{entranti}} = \sum_j Q_{j,\,\mathrm{uscenti}} .
$$
Die Annahme von Zuflüssen als positiv und Abflüsse als negativ ergibt $\sum_k Q_k = 0$. Diese Kreuzungsgleichung und die Gleichungen für Höhenverluste um Schleifen sind die beiden Gleichungssätze, die zur Lösung von Rohrnetzen verwendet werden, wie im Kapitel über Rohrsysteme diskutiert. Wenn eine Kreuzung $120\,\mathrm{L/s}$ empfängt und $70\,\mathrm{L/s}$ in einen Zweig sendet, trägt der andere Zweig $50\,\mathrm{L/s}$.

::schema{nomi=0 nodi="N,0,0;A,-3.2,0;B,3,1.7;C,3,-1.7" condotte="A-N,0.7,D_1;N-B,0.5,D_2;N-C,0.45,D_3" frecce="-2.8,0,-1.6,0,Q_1;2.0,1.13,2.9,1.64,Q_2;2.0,-1.13,2.9,-1.64,Q_3" riferimento=0 titolo="Knoten mit einem Zufluss und zwei Abflüssen gemäß $Q_1 = Q_2 + Q_3$"}

:::dimostrazione
Als Kontrollvolumen wird eine Region $V$ verwendet, die den Knoten enthält und jeden Zweig in einen Querschnitt schneidet. In einem Bereich $dt$ tritt in $V$ Volumen $\sum_i A_i v_i\,dt$ aus den Eingangsabschnitten ein und kommt aus dem Ausgangsbereich $\sum_j A_j v_j\,dt$, während durch Wände nicht flüssig durchgeht. Die Flüssigkeit ist nicht verständlich und die Bewegung ist dauerhaft, so dass sich das Volumen der Flüssigkeit in $V$ nicht im Laufe der Zeit ändert, und deshalb sind die beiden Volumen gleich. Durch die Aufteilung durch $dt$ und die Erinnerung daran, dass $Q = A\,v$ die gleiche Menge der Durchgänge erreicht.
:::
::::

:::osservazione{#continuita-comprimibile titolo="Strömungen kompressibler Fluide"}
Wenn sich die Dichte von einem Abschnitt zum anderen ändert, ersetzt die Massenbilanz die Volumenbilanz und die Größe, die an einem ständigen Strömungsrohr gespeichert wird, ist der Massenstrom:
$$
Q_m = \rho_1 A_1 v_1 = \rho_2 A_2 v_2 .
$$
Die Volumenleistung $Q = A\,v$ ändert sich von Abschnitt zu Abschnitt, da das gleiche Kilogramm Flüssigkeit verschiedene Volumen nimmt, wo die Dichte unterschiedlich ist. In einem Luftkanal, der von $300\,\mathrm{mm}$ zu $250\,\mathrm{mm}$ mit einem Durchmesser von $\rho_1 = 1{,}20\,\mathrm{kg/m^3}$, $v_1 = 12{,}0\,\mathrm{m/s}$ und $\rho_2 = 1{,}60\,\mathrm{kg/m^3}$, der Massenstrom ist $1{,}02\,\mathrm{kg/s}$ und die Geschwindigkeit im zweiten Abschnitt ist $13{,}0\,\mathrm{m/s}$. Die Dichte des Wassers wird als konstant betrachtet, so dass die volumetrische Form verwendet wird; die Massenform dient für Gase und Flüssigkeiten mit starken Temperaturschwankungen.
:::

## Geschwindigkeitsverteilung und Korrekturbeiwerte

Die mittlere Geschwindigkeit fasst den Abschnitt in einer Zahl zusammen. In den Ausdrucken der Energie und des Impulses erscheinen der Würfel und das Quadrat der Punktgeschwindigkeit, deren Mittelwerte auf dem Abschnitt den Würfel und das Quadrat der mittleren Geschwindigkeit überschreiten.

:::osservazione{#distribuzione-della-velocita titolo="Geschwindigkeitsverteilung im Querschnitt"}
Für die Viskosität, die Flüssigkeit an den Wänden fest, so dass die Geschwindigkeit ist nichts auf der Kontur und maximale auf der Achse einer Leitung oder in der Nähe der freien Oberfläche eines Kanals. In der Radbewegung, in einem Kreisgang, ist die Verteilung mit dem größten auf der Achse parabolica. In turbulenten Bewegung macht das Quervermischen die Verteilung viel flacher, mit einer schnellen Veränderung in einer dünnen Schicht nahe der Wand und fast einheitlichen Werten im Mittelteil; eine Form, die häufig verwendet wird, um sie zu symbolisieren ist $u = u_{\max}\left(1 - \dfrac{r}{r_0}\right)^{\frac{1}{n}}$, wobei $r_0$ der Kanalstrahl und $n$ ist zwischen $6$ und $10$. Die beiden Verteilungen werden im Labor mit Pitot-Rohre oder Anemometer gemessen; ihre Form wird theoretisch nur im Fall von Laminaren im Argument über Höhenverluste ermittelt.

::grafico{f="1-x^2;(1-abs(x))^(1/7)" xmin=-1 xmax=1 ymin=0 ymax=1.2 nomi="r/r₀,u/uₘₐₓ" titolo="Geschwindigkeitsprofile im Kreisrohr bei laminarer Strömung (parabolisch, durchgezogen) und turbulenter Strömung (abgeflacht, gestrichelt)"}
:::

:::definizione{#coefficienti-di-ragguaglio titolo="Korrekturbeiwerte"}
$u$ sei die lokale Geschwindigkeit an einem Punkt in einem Querschnitt des Gebiets $A$ und $v = \dfrac{Q}{A}$ sei die mittlere Geschwindigkeit. Die beiden **Korrekturfaktoren** sind die Zahlen
$$
\alpha = \frac{1}{A\,v^3}\int_A u^3\,dA ,
\qquad
\beta = \frac{1}{A\,v^2}\int_A u^2\,dA .
$$
Der erste erscheint in der kinetischen Höhe des Stroms, der $\alpha\,\dfrac{v^2}{2g}$ wert ist, und korrigiert die kinetische Energie, die mit der mittleren Geschwindigkeit berechnet wird; der zweite erscheint im Bewegungsfluss durch den Abschnitt, der $\beta\,\rho\,Q\,v$ wert ist. Beide sind $1$ wert, wenn die Geschwindigkeit gleichmäßig auf dem Abschnitt ist und sind über $1$ in jedem anderen Fall, für die Ungleichung zwischen dem Durchschnitt einer Leistung und der Leistung des Mittels. Die gleiche Ungleichung, die auf die Durchschnittswerte von $2$ und $3$ angewendet wird, gibt $\alpha > \beta > 1$ in jedem Abschnitt mit ungleicher Geschwindigkeit. Sie dienen dazu, Bernoullis Theorem und die globale Gleichung für einen realen Strom zu schreiben, bei dem die Geschwindigkeit nicht gleichmäßig ist.
:::

:::esempio{titolo="Parabolische Verteilung bei laminarer Strömung"}
Bei der Laminarströmung in einem Kreisrohr mit Radius $r_0$ beträgt die Geschwindigkeit im Abstand $r$ von der Achse $u = u_{\max}\left(1 - \dfrac{r^2}{r_0^2}\right)$. Mit dem ringförmigen Flächenelement $dA = 2\pi r\,dr$ wird die Durchflussrate
$$
Q = \int_0^{r_0} u_{\max}\left(1 - \frac{r^2}{r_0^2}\right) 2\pi r\,dr = 2\pi u_{\max}\left[\frac{r^2}{2} - \frac{r^4}{4 r_0^2}\right]_0^{r_0} = \frac{\pi r_0^2 u_{\max}}{2} ,
$$
Die mittlere Geschwindigkeit ist $v = \dfrac{Q}{\pi r_0^2} = \dfrac{u_{\max}}{2}$. Die gleichen Integrale geben
$$
\alpha = 2 , \qquad \beta = \frac{4}{3} ,
$$
Diese Werte gelten für alle Laminarflüsse in Rundrohren, da sie weder von $r_0$ noch von $u_{\max}$ abhängen.
:::

:::osservazione{#valori-dei-coefficienti titolo="Beiwerte für reale Strömungen"}
Die Messungen in den turbulenten Strömungleitungen geben $\alpha$ zwischen $1{,}03$ und $1{,}10$ und $\beta$ zwischen $1{,}02$ und $1{,}05$, weil die abgeflachte Verteilung nahe der gleichmäßigen Verteilung liegt; bei den Kanälen mit wenig regulärer Verteilung erreicht $\alpha$ $1{,}3$. Bei Druckleitungen wird daher $\alpha = \beta = 1$ angenommen, und in der gesamten Materie ist dies das Übereinkommen, sofern im Text nichts anderes angegeben ist. Die Laminatbewegung mit $\alpha = 2$ ist der einzige Fall, in dem die Annäherung einen großen Fehler einführt; man trifft ihn in Ölen und Leitungen mit kleinem Durchmesser.
:::

## Laminare und turbulente Strömung

:::osservazione{#esperienza-di-reynolds titolo="Reynolds-Versuch"}
Nach der Erfahrung von Reynolds versorgt ein Tank auf konstanter Ebene ein horizontales Glasrohr, in das eine Nadel ein farbiges Flüssigkeitsfilet einfügt; ein Abflussventil reguliert den Volumenstrom. A kleine Durchflüsse das Gewinde bleibt gerade und dünn über die gesamte Länge des Rohres, d.h. die Partikel bewegen sich auf parallelen Bahnen zur Achse und die Schichten der Flüssigkeit fließen, ohne sich zu vermischen: die Strömung wird gesagt **Laminat**. Durch die Erhöhung der Durchflussrate beginnt das Gewinde über einen bestimmten Wert zu schwingen und zerfällt dann schnell über den gesamten Abschnitt, da bei der mittleren Geschwindigkeit sich chaotische Schwankungen in drei Richtungen überschneiden: die Strömung wird **Turbolento** genannt. Der Wechsel von einer Drehzahl zur anderen erfolgt auf dem gleichen Wert wie eine adimensionale Kombination von Geschwindigkeit, Durchmesser und Viskosität, unabhängig von der verwendeten Flüssigkeit und dem verwendeten Schlauch.

::schema{acqua="0,0.6 3,0.6 3,3.4 0,3.4" solidi="-0.25,0.35 0,0.35 0,3.6 -0.25,3.6;-0.25,0.35 3.25,0.35 3.25,0.6 -0.25,0.6;3,1.75 3.25,1.75 3.25,3.6 3,3.6;3,0.6 3.25,0.6 3.25,1.25 3,1.25" pelo="0,3,3.4" nodi="A,3,1.5,-;B,9,1.5,-" condotte="A-B,0.5" linee="1.2,4.1 1.2,1.56 9,1.56" frecce="6.3,1.36,7.6,1.36,v" etichette="1.2,4.45,colorante;6.2,2.3,filetto colorato" riferimento=0 titolo="Beim Reynolds-Versuch bleibt der Farbfaden in laminarer Strömung über die ganze Rohrlänge gerade"}
:::

:::definizione{#numero-di-reynolds titolo="Reynolds-Zahl"}
Sowohl eine Kreisleitung mit einem Durchmesser von $D$, die mit einer mittleren Geschwindigkeit von $v$ durch eine Flüssigkeit der kinematischen Viskosität $\nu$ gefahren wird. Es wird **Zahl von Reynolds** das adimensionale Verhältnis genannt
$$
Re = \frac{v\,D}{\nu} .
$$
Es misst das Gewicht der Trägheitskräfte gegenüber den zähen: kleine Werte zeigen einen Strom an, der von der Viskosität gesteuert wird, große Werte ein Strom, in dem Trägheit herrscht. Da $v = \dfrac{4Q}{\pi D^2}$, die Anzahl von Reynolds wird auch direkt aus dem Umfang berechnet:
$$
Re = \frac{4\,Q}{\pi\,D\,\nu} .
$$
Für das Wasser bei $20\,^\circ\mathrm{C}$ mit $\nu = 10^{-6}\,\mathrm{m^2/s}$ ist eine $200\,\mathrm{mm}$-Durchmesserleitung mit $45\,\mathrm{L/s}$-Durchmessern mit einer mittleren Geschwindigkeit von $1{,}43\,\mathrm{m/s}$ und $Re = 2{,}86 \cdot 10^5$.
:::

:::osservazione{#valori-critici titolo="Kritische Werte der Reynolds-Zahl"}
Die Messungen in Kreisrohren ergeben folgende Bereiche:

- $Re < 2000$: stabiler laminarer Fluss.
- $2000 < Re < 4000$: Übergangsfluss, in dem sich das Regime ändern kann und empfindlich auf Einlassstörungen und Vibrationen reagiert.
- $Re > 4000$: turbulenter Fluss.

Der Wert $2000$ ist die untere Grenze, über die eine Störung verstärkt wird; mit sehr glatten Rohren und genauen Eingängen wurde die Laminatbewegung bis $Re$ der Größenordnung von $10^4$ gehalten, so dass der kritische Wert von den Bedingungen der Erfahrung abhängt und die drei Bereiche als praktische Referenz verwendet werden. Die Wasserleitungen der Wasserleitungen haben $Re$ zwischen $10^5$ und $10^6$, also arbeiten sie in turbulenten Drehzahlen; das Radiergummi trifft sich in Ölen, Filtern und porösen Mitteln. Die Formel für die Berechnung der Höhenverluste hängt von der Regelung ab, wie im Argument über die Höhenverluste zu sehen ist.
:::

:::osservazione{#diametro-equivalente titolo="Nicht kreisförmige Querschnitte"}
Für einen nicht kreisförmigen Abschnitt mit einer Fläche von $A$ und einer nassen Kontur von $C$ ist der hydraulische Radius $R = \dfrac{A}{C}$ definiert, der für eine volle Kreisleitung $\dfrac{D}{4}$ gilt. In den nicht kreisförmigen Abschnitten wird daher der **Durchmesser** $D_e = 4R$ als Referenzlänge verwendet, und die Anzahl der Reynolds wird zu einem
$$
Re = \frac{v\,D_e}{\nu} = \frac{4\,v\,R}{\nu} .
$$
Ein rechteckiges Rohr der Seiten $0{,}600\,\mathrm{m}$ und $0{,}400\,\mathrm{m}$ hat $A = 0{,}240\,\mathrm{m^2}$, $C = 2{,}00\,\mathrm{m}$, $R = 0{,}120\,\mathrm{m}$ und $D_e = 0{,}480\,\mathrm{m}$; $200\,\mathrm{L/s}$ Wasserweg hat durchschnittliche Geschwindigkeit $0{,}833\,\mathrm{m/s}$ und $Re = 4{,}00 \cdot 10^5$. Der Austausch des Durchmessers durch $4R$ ist ein praktisches Kriterium, das durch die Messungen für kompakte Abschnitte überprüft wird; für sehr lange Abschnitte gibt es weniger präzise Ergebnisse.
:::

## Lokale Form der Kontinuitätsgleichung

Die Gleichung $A_1 v_1 = A_2 v_2$ bezieht sich auf zwei Abschnitte eines Strömungsstroms. Die gleiche Erhaltung des Volumens kann als Bedingung auf dem Geschwindigkeitsfeld an jedem Punkt angegeben werden.

:::richiamo{titolo="Gauß’scher Integralsatz"}
Sowohl $V$ eine reguläre Domäne von $\mathbb{R}^3$ mit der Grenze $\partial V$ von der normalen Außen $\hat{n}$ ausgerichtet und $\vec{v}$ ein Vektorfeld der Klasse $C^1$ von $V$. Dann gilt
$$
\int_{\partial V} \vec{v} \cdot \hat{n}\,dA = \int_V \operatorname{div}\vec{v}\;dV ,
\qquad
\operatorname{div}\vec{v} = \frac{\partial v_x}{\partial x} + \frac{\partial v_y}{\partial y} + \frac{\partial v_z}{\partial z} .
$$
Siehe das Kapitel Mathematische Analyse 2 über Oberflächen, Fluss und die Gauß und Stokes Theoreme.
:::

::::teorema{#continuita-locale titolo="Lokale Form der Kontinuitätsgleichung"}
$\vec{v}$ sei das Geschwindigkeitsfeld einer inkompressiblen Flüssigkeit der Klasse $C^1$ in einer Region $\Omega$. An jedem Punkt von $\Omega$,
$$
\operatorname{div}\vec{v} = \frac{\partial v_x}{\partial x} + \frac{\partial v_y}{\partial y} + \frac{\partial v_z}{\partial z} = 0 .
$$
Dieser Zustand hält auch in unbeständigem Fluss, weil das Volumen eines Pakets von inkompressiblen Flüssigkeit konstant bleibt in jedem Augenblick. Es bestimmt, ob ein bestimmtes Geschwindigkeitsfeld einen unkompressiblen Fluss darstellen kann und verwendet werden kann, um eine Geschwindigkeitskomponente zu finden, wenn die anderen bekannt sind.

:::dimostrazione
Wir stellen die Volumenbilanz für ein beliebiges Kontrollvolumen auf und leiten daraus eine Bedingung ab, die an jedem einzelnen Punkt gilt.

Seien Sie $V \subseteq \Omega$ eine reguläre Domain, jede im Raum fixiert. Die Flüssigkeit ist nicht zu verstehen, so dass das Volumen, das in $V$ durch seine Grenze in einem Zeitintervall eindringt, das Volumen, das aus ihr herauskommt, gleich ist, und daher ist der Nettostrom der Geschwindigkeit, die aus der Grenze herauskommt, null:
$$
\int_{\partial V} \vec{v} \cdot \hat{n}\,dA = 0 .
$$
Für das Theorie der Abweichung ist das Oberflächenintegral $\displaystyle\int_V \operatorname{div}\vec{v}\;dV$ gleich, das sich somit für jede reguläre Domäne $V$ in $\Omega$ als null erweist. Jetzt $P$ ein Punkt von $\Omega$ und angenommen $\operatorname{div}\vec{v}(P) > 0$. Die Funktion $\operatorname{div}\vec{v}$ ist kontinuierlich, weil $\vec{v}$ Klasse $C^1$ ist, so dass es einen $B$ Ball von Zentrum $P$, auf dem $\operatorname{div}\vec{v} > 0$; auf diesem Ball wäre das Integral positiv, gegen das, was sich gezeigt hat. Dieselbe Argumentation schließt $\operatorname{div}\vec{v}(P) < 0$ aus, daher $\operatorname{div}\vec{v}(P) = 0$ in jedem Punkt.
:::
::::

:::esempio{titolo="Überprüfung an einem vorgegebenen Feld"}
Sowohl $\vec{v} = (2k\,x\,y,\;-k\,y^2)$ mit $k = 0{,}100\,\mathrm{m^{-1}s^{-1}}$. Es ist bekannt, dass
$$
\operatorname{div}\vec{v} = \frac{\partial}{\partial x}(2k\,x\,y) + \frac{\partial}{\partial y}(-k\,y^2) = 2k\,y - 2k\,y = 0 ,
$$
so ist das Feld mit unkompressiblem Fluss kompatibel. Die Stromlinien folgen aus
$$
\frac{dy}{dx} = \frac{-k\,y^2}{2k\,x\,y} = -\frac{y}{2x} ,
$$
Gleichung mit trennbaren Variablen, deren Lösung $y = \dfrac{c}{\sqrt{x}}$ beträgt, d. h. die Kurvenfamilie $x\,y^2 = \mathrm{costante}$. Da das Feld von $t$ unabhängig ist, ist der Fluss stabil und seine Bahnlinien fallen mit seinen Stromlinien zusammen.
:::
