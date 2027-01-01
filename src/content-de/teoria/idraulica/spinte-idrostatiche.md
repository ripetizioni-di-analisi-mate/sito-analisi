---
titolo: "Druckkräfte auf ebene und gekrümmte Flächen und Auftrieb"
sommario: "Druckresultierende auf ebene Flächen, Druckmittelpunkt und Druckdiagramm, ebene und gelenkig gelagerte Schütze, Kraftkomponenten auf gekrümmte Flächen, Gleichgewicht von Ufer- und Staumauern, archimedisches Prinzip und Schwimmstabilität."
---

## Druckkraft auf eine ebene Fläche

Eine ruhende Flüssigkeit übt auf jede begrenzende Wand Druck aus. Da der Druck mit der Tiefe zunimmt, ist er an den einzelnen Punkten der Wand unterschiedlich groß. Die resultierende Druckkraft berechnet man daher durch Integration.

:::richiamo{#stevin titolo="Gesetz von Stevin"}
Betrachten Sie eine unkompressible Flüssigkeit mit spezifischem Gewicht $\gamma$ in Ruhe unter Schwerkraft. In einer Tiefe von $h$ unter der hydrostatischen Energielinie ist der
$$
p = \gamma\,h .
$$
Siehe das Kapitel über die Eigenschaften von Flüssigkeiten und die Statik von Flüssigkeiten. Die folgenden Belastungen sind relativ, und die hydrostatische Belastungsebene fällt mit der freien Oberfläche zusammen, da sie nur den atmosphärischen Druck auf sie ausübt.
:::

:::definizione{#spinta titolo="Druckkraft auf eine Fläche"}
$A$ eine Oberfläche in Kontakt mit einer Flüssigkeit in Ruhe, und $\hat{n}$ die Einheit normal zu $A$ zeigen in die Flüssigkeit sein. Der Druck auf jedes Element $dA$ erzeugt eine elementare Kraft $-p\,\hat{n}\,dA$ normal zur Oberfläche und richtet sich auf die Wand. Die **hydrostatische Kraft** ist das Ergebnis dieser Elementarkräfte,
$$
\vec{S} = -\int_A p\,\hat{n}\,dA ,
$$
und die Applikationsstelle wird **Schwerpunkt** genannt. Für eine flache Oberfläche sind alle Elementarkräfte parallel, so dass der Schub die Richtung der Normalebene und Modul $S = \displaystyle\int_A p\,dA$ hat. Auf einer gebogenen Oberfläche ändern sich die normalen Werte von Punkt zu Punkt, so dass die Komponenten separat berechnet werden.
:::

::::teorema{#spinta-superficie-piana titolo="Druckkraft auf eine ebene Fläche"}
Sowohl $A$ eine flache Oberfläche, jede Form, in Kontakt mit einer schweren Flüssigkeit in der Ruhe des spezifischen Gewichts $\gamma$, und $h_G$ die Tiefe des Schwerpunkts $G$ von $A$ unter der Ebene der hydrostatischen Lasten. Dann ist das Schubmodul wert
$$
S = \gamma\,h_G\,A ,
$$
Das ist das Druckprodukt im Schwerpunkt für die Fläche; die Richtung ist die der normalen Ebene und die Vers ist die, die an der Wand drückt.

Die Formel ist unabhängig von der Neigung der Oberfläche, also eine vertikale Schütztafel, eine Neigung und eine horizontale behandelt werden, weil man nur die Tiefe des Schwerpunkts kennen. Eine rechteckige, $2\,\mathrm{m}$ breite und $3\,\mathrm{m}$ hohe Schütztafel mit der Oberkante auf der freien Oberfläche hat $h_G = 1{,}5\,\mathrm{m}$ und $A = 6\,\mathrm{m}^2$, also $S = 9{,}81 \cdot 1{,}5 \cdot 6 = 88{,}3\,\mathrm{kN}$.

:::dimostrazione
Der Druck variiert linear mit der Tiefe, so dass sein Integral über die Oberfläche auf das erste Moment von $A$ reduziert.

Es sei $\alpha$ der Winkel, den die Fläche mit der Horizontalen bildet und die Achse auf der Ebene nimmt $y$ direkt nach der Steigungslinie, wobei die Linie auf der Geraden liegt, in der die Ebene der hydrostatischen Ladungen aufeinander trifft. Ein Punkt des Plans, der $y$ skiste, befindet sich dann in der Tiefe $h = y\,\sin\alpha$, also ist der Druck nach Stevins Gesetz an diesem Punkt $p = \gamma\,y\,\sin\alpha$ wert. Die Ersetzung in der Schubdefinition wird erreicht
$$
S = \int_A \gamma\,y\,\sin\alpha\,dA = \gamma\,\sin\alpha\int_A y\,dA .
$$
Die verbleibende Gesamtlänge beträgt $A$ gegenüber der Achse, für die $y = 0$ gilt, und nach Definition des Schwerpunkts $y_G\,A$. $S = \gamma\,\sin\alpha\,y_G\,A$ und $y_G \sin\alpha = h_G$ ergibt $S = \gamma\,h_G\,A$.
:::
::::

::schema{nodi="A,1.5,0.5,-;B,3.5,2.5,-" aste="A-B" acqua="0,0 6,0 6,4 0,4" solidi="-0.4,-0.7 6.4,-0.7 6.4,0 -0.4,0" pelo="0,6,4,p.i.c." pressioni="A,B,1.4,0.6,p" punti="2.5,1.5,,baricentro" tratteggi="1.5,0.5 2.75,0.5" quote="2.5 1.5,2.5 4,h_G,1.4" etichette="2.05,0.72,α;2.9,1.12,G" riferimento=0 titolo="Bei einer um $\alpha$ gegen die Horizontale geneigten ebenen Fläche hängt die Druckkraft von der Schwerpunkttiefe $h_G$ und dem Flächeninhalt ab"}

:::osservazione{#fondo-orizzontale titolo="Horizontale Fläche und hydrostatisches Paradoxon"}
Auf einer horizontalen Fläche in der Tiefe $h$ ist der Druck an jedem Punkt gleich, also $S = \gamma\,h\,A$ und die Schubmitte fällt mit dem Schwerpunkt zusammen. Die Druckkraft auf den Boden hängt von der Tiefe und der Fläche des Bodens ab und nicht vom Volumen der Flüssigkeit. Zwei Behälter mit demselben Boden und derselben Ebene erhalten denselben Druckkraft auf dem Boden, selbst wenn einer verdorrt ist und der andere zylinderförmig. Dieses Ergebnis wird als **hydrostatisches Paradox** bezeichnet und erklärt sich dadurch, dass man beobachtet, dass die geneigten Wände eine vertikale Komponente der Flüssigkeit erhalten, die die Gewichtsdifferenz aushebt.
:::

## Der Druckmittelpunkt

Die Druckkraft ist in Betrag und Richtung bekannt, aber um das Gleichgewicht einer Schütztafel zu schreiben, dient auch die Action-Richtung, die durch die Schub-Center geht.

:::richiamo{#momento-dinerzia titolo="Flächenträgheitsmoment einer ebenen Figur"}
$A$ eine ebene Figur mit Zentrioid $G$ und zweite Moment der Fläche $I_G$ um eine Zentrioidachse parallel zu einer Achse $t$ eine Entfernung $d$ entfernt sein. Das parallel-Achsen-Theorem gibt
$$
I_t = I_G + d^2 A .
$$
Für das Grundquadrat $b$ und die Höhe $\ell$, mit der parallel zur Basis liegenden barizentrischen Achse $I_G = \dfrac{b\,\ell^3}{12}$; für den Kreis mit Durchmesser $D$, $I_G = \dfrac{\pi D^4}{64}$; für das Grunddreieck $b$ und die Höhe $\ell$, $I_G = \dfrac{b\,\ell^3}{36}$. Es wird auf das Thema der Geometrie der Massen der Statische verwiesen.
:::

::::teorema{#centro-di-spinta titolo="Druckmittelpunkt einer ebenen Fläche"}
Es sei $A$ einer flachen Oberfläche, die mit einer schweren, ruhigen Flüssigkeit in Berührung kommt, geneigt von $\alpha$ auf der Horizontalen und messe die Assysse $y$ auf der Oberfläche ab der Gerade, auf der sie auf die Ebene der hydrostatischen Lasten trifft. Die Schwerpunktachse wird $y_G$ shirt und $I_G$ silberner Moment von $A$ zur senkrechten Barizentrierung bei $y$. Dann hat die Schub-Center abgefahren
$$
y_C = y_G + \frac{I_G}{y_G\,A} .
$$

Da $I_G$, $y_G$ und $A$ positiv sind, ergibt sich $y_C > y_G$: Die Druckkraft liegt immer tiefer unter dem Schwerpunkt, und der Begriff $\dfrac{I_G}{y_G A}$ misst, als er ist. Für eine runde Schloss mit einem Durchmesser von $D$ ist es $\dfrac{I_G}{y_G A} = \dfrac{D^2}{16\,y_G}$, dann hat eine Schloss mit einem Durchmesser von $0{,}80\,\mathrm{m}$ mit der Mitte bei $2{,}5\,\mathrm{m}$ Tiefe an einer vertikalen Wand die Mitte des Schubs $16\,\mathrm{mm}$ unter der Mitte.

:::dimostrazione
Die Idee ist, zu verlangen, dass der Moment des Schubs in Bezug auf die Gerade $y = 0$ bei den elementaren Druckkräften gleich ist, und im Ganzen zu erkennen, dass der Moment der Trägheit der Figur erscheint.

Mit den für die Kraft auf einer ebenen Fläche definierten Koordinaten ist der Druck bei der Koordinaten $y$ $p = \gamma\,y\,\sin\alpha$. Der Moment der Elementarkräfte um $y = 0$ ist daher
$$
M = \int_A y\,p\,dA = \gamma\,\sin\alpha \int_A y^2\,dA = \gamma\,\sin\alpha\,I_t ,
$$
wobei $I_t$ die Trägheit von $A$ gegenüber der geraden ist. Der Moment des Schubs in der Schubmitte ist $S\,y_C = \gamma\,\sin\alpha\,y_G\,A\,y_C$ und die beiden Momente sind gleich, also
$$
y_C = \frac{I_t}{y_G\,A} .
$$
Das parallel-Achsen-Theorem gibt $I_t = I_G + y_G^2 A$, so
$$
y_C = \frac{I_G + y_G^2 A}{y_G A} = y_G + \frac{I_G}{y_G A} .
$$
:::
::::

:::attenzione
Außer auf einer horizontalen Oberfläche sind der Druckpunkt und der Bereich Zentrioid deutlich. Für eine vertikale vertikale Schütztafel $3\,\mathrm{m}$ hoch mit der Oberkante auf der freien Oberfläche liegt der Schwerpunkt bei $1{,}50\,\mathrm{m}$ Tiefe, während die Schubmitte bei $2{,}00\,\mathrm{m}$ liegt. Mit dem Zentrioid als Moment Arm über eine obere Kante Gelenk würde den Moment um ein Viertel zu unterschätzen.
:::

:::osservazione{#momento-rispetto-al-baricentro titolo="Moment der Druckkräfte bezüglich des Schwerpunkts"}
Das Moment der elementaren Druckkräfte um die Zentrioidachse von $A$ senkrecht zu $y$ ist
$$
M_G = S\,(y_C - y_G) = \gamma\,\sin\alpha\,y_G\,A\cdot\frac{I_G}{y_G A} = \gamma\,\sin\alpha\,I_G ,
$$
Es hängt also nur von der Neigung und Form der Oberfläche ab und nicht von der Tiefe, in der sie sich befindet. Ein runder Schütz entlang seines horizontalen Durchmessers erfordert daher den gleichen Moment der Dichtheit in jeder Tiefe; bei einem Durchmesser von $D = 1\,\mathrm{m}$ an der vertikalen Wand ist der Moment $\gamma\,I_G = 9{,}81 \cdot \dfrac{\pi}{64} = 0{,}482\,\mathrm{kN\,m}$ wert.
:::

:::osservazione{#asse-di-simmetria titolo="Seitliche Lage des Druckmittelpunkts"}
Die zweite Koordinierung des Druckmittelpunkts ist gleich, und sie beträgt $x_C = x_G + \dfrac{I_{xy}}{y_G A}$, wo $I_{xy}$ der Zentrifugalmoment ist, verglichen mit den Barizentriken. Wenn die Oberfläche eine Symmetrieachse von $y$ erlaubt, ist der Zentrifugalmoment null, also liegt die Schubmitte auf dieser Achse. Rechteckige Seiten mit horizontalen und vertikalen Seiten, Kreise und Ellipse mit horizontalen und vertikalen Achsen fallen in diesem Fall, und für sie einfach berechnen $y_C$.
:::

## Das Druckdiagramm

Für eine Fläche von konstanter Breite gibt ein Druckdiagramm die Kraft direkt an, ohne einen zweiten Moment der Fläche zu berechnen.

:::definizione{#diagramma-delle-pressioni titolo="Druckdiagramm"}
Es wird **Dreieck** genannt, das Diagramm, das an jedem Punkt der Spur der Oberfläche den Wert $p = \gamma h$ zeigt, der senkrecht zur Oberfläche gemessen wird. Nach Stevins Gesetz ist das Diagramm linear, also ist es ein Dreieck, wenn die Oberfläche zur freien Oberfläche gelangt und ein Trapez, wenn es weiter unten beginnt. Bei einer Fläche von konstanter Breite $b$ gilt der Schub
$$
S = b \cdot (\text{Diagrammfläche}) ,
$$
und seine Handlungsgeraden geht durch den Schwerpunkt des Diagramms. Die Berechnung des Druckmittelpunkts reduziert sich somit auf der Suche nach einem Schwerpunkt, und für das Trapez sollte das Diagramm in ein Rechteck und ein Dreieck zerlegt werden.
:::

:::esempio{titolo="Vollständig unter dem Wasserspiegel liegendes vertikales Schütz"}
Eine rechteckige, $b = 1{,}50\,\mathrm{m}$ breite Schütztafel schließt eine Öffnung zwischen den Tiefen $1{,}20\,\mathrm{m}$ und $3{,}20\,\mathrm{m}$.

::schema{nodi="A,0,0;B,0,2" aste="A-B" acqua="0,0 5,0 5,3.2 0,3.2" solidi="-0.5,-0.6 5.4,-0.6 5.4,0 -0.5,0;-0.5,0 0,0 0,3.6 -0.5,3.6" pelo="0,5,3.2,p.i.c." pressioni="B,A,0.6,1.6,γ·h" quote="0 0,0 2,2.00 m,-1.3" riferimento=0 titolo="Trapezförmiges Druckdiagramm an einem Schütz der Höhe $2\,\mathrm{m}$"}

Extremdruck ist $p_1 = 9{,}81 \cdot 1{,}20 = 11{,}77\,\mathrm{kPa}$ und $p_2 = 9{,}81 \cdot 3{,}20 = 31{,}39\,\mathrm{kPa}$ wert, also ist der Trapezbereich $\dfrac{11{,}77 + 31{,}39}{2}\cdot 2{,}00 = 43{,}16\,\mathrm{kN/m}$ und die Druckkraft $S = 1{,}50 \cdot 43{,}16 = 64{,}7\,\mathrm{kN}$. Der gleiche Schub wird mit der allgemeinen Formel erreicht, da $h_G = 2{,}20\,\mathrm{m}$ und $A = 3{,}00\,\mathrm{m}^2$ $S = 9{,}81 \cdot 2{,}20 \cdot 3{,}00 = 64{,}7\,\mathrm{kN}$ geben. Die Schubmitte liegt bei $y_C = 2{,}20 + \dfrac{1{,}00}{2{,}20 \cdot 3{,}00} = 2{,}35\,\mathrm{m}$ Tiefe, d. h. bei $0{,}849\,\mathrm{m}$ über dem unteren Rand.
:::

:::osservazione{#paratoia-rettangolare titolo="Rechteckiges Schütz mit Oberkante am Wasserspiegel"}
Wenn der obere Rand einer rechteckigen, $b$ breiten und $h$ hohen Schlosser auf der freien Oberfläche liegt, ist das Diagramm ein Grunddreieck $\gamma h$ und $h$ Höhe, dann
$$
S = \gamma\,\frac{b\,h^2}{2} ,
$$
und der Druckpunkt liegt am Zentrioid des Dreiecks, in der Tiefe $\dfrac{2h}{3}$ und in einem Abstand von $\dfrac{h}{3}$ vom unteren Rand. Diese Konfiguration tritt in den meisten Kanal-Gate-Diagrammen auf, so dass seine Kraft und die Mitte-des-Drucks-Lage zusammenhalten.

::schema{nodi="A,0,0;B,0,3" aste="A-B" acqua="0,0 5,0 5,3 0,3" solidi="-0.5,-0.6 5.4,-0.6 5.4,0 -0.5,0" pelo="0,5,3,p.i.c." pressioni="B,A,0,1.6,γ·h" punti="0,1,C,pieno" forze="0 1,-1.5,0,S" quote="0 0,0 3,h,-1.6" riferimento=0 titolo="Beim dreieckigen Druckdiagramm beträgt die Druckkraft $\gamma\,\dfrac{b\,h^2}{2}$ und verläuft durch den Punkt $C$ im Abstand $\dfrac{h}{3}$ von der Sohle"}
:::

## Ebene Schütze

Die Schlosser werden berechnet, indem sie das Gleichgewicht an der Drehung um den Gelenk schreiben, so dass sowohl das Schubmodul als auch die Position des Druckmittelpunkts benötigt werden.

:::osservazione{#paratoia-incernierata titolo="Moment an einem gelenkig gelagerten Schütz"}
Ein Schloss entlang einer Kante wird durch eine von außen aufgetragene Kraft oder einen Moment verschlossen. Momentengleichgewicht um die Gelenkachse gibt
$$
M = S\,d ,
$$
wobei $d$ der Abstand vom Gelenk zum Druckzentrum ist, der entlang des Tors gemessen wird. Wenn die Haltekraft $F$ an der gegenüberliegenden Kante wirkt, beträgt der Abstand $\ell$ vom Gelenk $F = \dfrac{S\,d}{\ell}$. Für eine rechteckige, $2\,\mathrm{m}$ breite und $3\,\mathrm{m}$ hohe Schütztafel mit der Oberkante auf der freien Oberfläche und das Gelenk auf dieser Kante ergibt sich $S = 88{,}3\,\mathrm{kN}$, $d = 2{,}00\,\mathrm{m}$ und damit $F = 58{,}9\,\mathrm{kN}$.

::schema{nodi="A,0,0;B,0,3" aste="A-B" cerniere="B" acqua="0,0 5,0 5,3 0,3" solidi="-0.6,-0.6 5.4,-0.6 5.4,0 -0.6,0" pelo="0,5,3,p.i.c." pressioni="B,A,0,1.5,γ·h" punti="0,1,C,pieno" forze="0 1,-1.4,0,S" reazioni="0 0,1.4,0,F" riferimento=0 titolo="Am oberen Rand $B$ gelenkig gelagertes und am unteren Rand durch die Kraft $F$ gehaltenes Schütz"}
:::

:::osservazione{#spinta-netta titolo="Schütz mit Flüssigkeit auf beiden Seiten"}
Für ein Tor, das Wasser auf verschiedenen Ebenen trennt, berechnen Sie die beiden hydrostatischen Kräfte getrennt, jede im Verhältnis zu ihrer eigenen hydrostatischen Energielinie, dann kombinieren Sie sie. Die Nettokraft ist die Differenz in der Größe,
$$
S = S_1 - S_2 ,
$$
Die Höhe der Höhenlage ist von der Bergseite zur Talseite zu lenken; ihre Handlungsgeraden ergibt sich aus dem Gleichgewicht der Momente gegenüber einem gewählten Punkt, z.B. dem Fonds, mit dem Bericht $S\,z = S_1 z_1 - S_2 z_2$. Der Unterschied zwischen den Druckdiagrammen ist immer noch ein lineares Diagramm, das man dann durch Berechnung der Fläche kontrollieren kann.

::schema{nodi="A,0,0;B,0,2.5;D,0,1.5,-" aste="A-B" acqua="-2.6,0 0,0 0,4 -2.6,4;0,0 2.6,0 2.6,1.5 0,1.5" solidi="-3,-0.7 3,-0.7 3,0 -3,0" pelo="-2.6,-1.2,4,monte;1.2,2.6,1.5,valle" pressioni="A,B,1.5,0.56,γ·h_1;D,A,0,0.56,γ·h_2" quote="0 0,0 2.5,2.50 m,-2.3" riferimento=0 titolo="Bei Wasser auf beiden Seiten des Schützes wirken die Kräfte aus beiden Druckdiagrammen in entgegengesetzte Richtungen"}
:::

## Druckkräfte auf gekrümmte Flächen

Auf einer gebogenen Oberfläche sind die elementaren Kräfte nicht parallel, so dass der Schub für Komponenten aufgebaut wird, und jede von ihnen wird auf eine bereits bekannte Berechnung zurückgesetzt.

:::definizione{#volume-di-pressione titolo="Druckvolumen"}
Es wird **Druckvolumen** einer Oberfläche bezeichnet, das Volumen zwischen der Oberfläche selbst, der Ebene der hydrostatischen Lasten und den vertikalen Leitungen für ihre Konturen. Wenn die Flüssigkeit über der Oberfläche liegt, wird das Volumen durch Flüssigkeit besetzt und es wird real gesagt; wenn die Flüssigkeit unten ist, ist das Volumen das, was die Flüssigkeit besetzen würde, und es wird virtueller gesagt. Die Unterscheidung dient der Bestimmung der Richtung der vertikalen Komponente des Schubs, die im ersten Fall nach unten und im zweiten Fall nach oben gerichtet ist.
:::

::::teorema{#spinta-superficie-curva titolo="Komponenten der Druckkraft auf eine gekrümmte Fläche"}
$A$ eine gekrümmte Oberfläche in Kontakt mit einer Flüssigkeit mit spezifischem Gewicht $\gamma$ in Ruhe unter Schwerkraft sein. Die horizontale Kraftkomponente in Richtung $x$ ist
$$
S_x = \gamma\,h_G\,A_x ,
$$
wobei $A_x$ die Projektion von $A$ auf die senkrechte Vertikalebene bei $x$ und $h_G$ die Tiefe des Schwerpunkts dieser Projektion ist; die vertikale Komponente ist gültig
$$
S_z = \gamma\,V_p ,
$$
wobei $V_p$ das Druckvolumen ist und seine Handlungsgerade durch den Schwerpunkt von $V_p$ verläuft.

Die Berechnung einer gebogenen Fläche reduziert sich dann auf einen Druckkraft auf ebene Oberfläche und ein Volumen, und der Betrag des Ergebnis ist $S = \sqrt{S_x^2 + S_z^2}$. Für die viereckige Verbindung des Radius $R$ zwischen einer vertikalen Wand und dem Boden, mit Wasser in der Tiefe $H$, ist die vertikale Projektion ein Rechteck hoch $R$ und das Druckvolumen pro Breite Einheit $R(H - R) + \dfrac{\pi R^2}{4}$.

:::dimostrazione
Die Idee ist, das Gleichgewicht auf ein Volumen von Flüssigkeit zu verwenden, die so gewählt wird, dass die gebogene Oberfläche eine seiner Gesichter ist, weil auf allen anderen Seiten die Drucke bekannt sind.

Bei der horizontalen Komponente ist das Volumen der Flüssigkeit zwischen der Kurvenoberfläche $A$ und ihrer Projektion $A_x$, die seitlich durch zylinderförmige Flächen mit den parallelen Erzeugungen auf $x$ begrenzt ist, zu berücksichtigen. Dieses Volumen ist in Ruhe, so dass die Summe der äußeren Kräfte, die auf sie wirken, ist nichts. Entlang $x$ wirken sie den Schub, den die gebogene Oberfläche auf die Flüssigkeit ausübt, der Komponente $-S_x$, und den Druckkraft auf die flache Seite $A_x$, die für das Theorem auf der Schubfläche auf einer flachen Oberfläche $\gamma h_G A_x$; die Seitenoberflächen haben normales senkrecht zu $x$ und das Gewicht ist vertikal, so dass keiner von beiden hilft. Das Gleichgewicht gibt somit $S_x = \gamma h_G A_x$.

Betrachten Sie für die vertikale Komponente das überliegende Flüssigkeitsvolumen $V_p$, das unterhalb von der gekrümmten Oberfläche, oberhalb von der hydrostatischen Energielinie und seitlich von der vertikalen zylindrischen Oberfläche durch die Grenze von $A$ begrenzt wird. Auch dieses Volumen ist in Ruhe. Die vertikalen Kräfte sind das Abwärtsgewicht $\gamma V_p$, die Nulldruckkraft auf der oberen Seite, wo der Relativdruck verschwindet, und die Reaktion der gekrümmten Oberfläche, gleich und gegen die vertikale Druckkraft auf sie. Die vertikalen Seiten tragen keine vertikalen Komponenten bei. Die Flüssigkeit übt daher auf der gekrümmten Oberfläche eine Abwärtskraftkomponente $S_z = \gamma V_p$ aus. Wenn die Flüssigkeit auf der anderen Seite der Oberfläche liegt, gibt die Anwendung des gleichen Arguments auf das imaginäre Volumen über ihm eine Kraft von gleicher Größe nach oben gerichtet.
:::
::::

::schema{nodi="P0,0,1.5,-;P1,0.051,1.112,-;P2,0.201,0.75,-;P3,0.439,0.439,-;P4,0.75,0.201,-;P5,1.112,0.051,-;P6,1.5,0,-" aste="P0-P1;P1-P2;P2-P3;P3-P4;P4-P5;P5-P6" acqua="0,4 0,1.5 0.051,1.112 0.201,0.75 0.439,0.439 0.75,0.201 1.112,0.051 1.5,0 5.5,0 5.5,4" solidi="-0.8,-0.7 5.5,-0.7 5.5,0 1.5,0 1.112,0.051 0.75,0.201 0.439,0.439 0.201,0.75 0.051,1.112 0,1.5 0,4.4 -0.8,4.4" pelo="0,5.5,4,p.i.c." tratteggi="0,4 1.5,4 1.5,0" forze="0.25 0.9,-1.3,0,S_x;0.9 0.25,0,-1.3,S_z" etichette="0.62,2.6,V_p" titolo="Zylindrischer Übergang zwischen Wand und Sohle. Die Horizontalkomponente ergibt sich aus der vertikalen Projektion, die Vertikalkomponente aus dem Druckkörper $V_p$"}

:::osservazione{#superficie-cilindrica titolo="Zylinderflächen und Segmentschütze"}
Ist die Oberfläche ein Kreiszylinderbereich, so ist jede elementare Druckkraft senkrecht zur Oberfläche, dann geht die Handlungsgerade durch die Zylinderachse. Alle elementaren Kräfte sind dann in der Achse konkurriert, so dass auch das Ergebnis durch die Achse geht und ihr Moment in Bezug auf sie ist null. Auf dieser Eigenschaft basieren die **Sektorparatories**, die sich um einen Stift auf der Zylinderachse drehen. In ihnen ist der Moment des Stoßes gegenüber dem Stift auf jeder Wasserebene null, daher erfordert das Manövrieren nur, Gewicht und Reibung zu überwinden.

::schema{nodi="Q0,0,3,-;Q1,0.102,2.224,-;Q2,0.402,1.5,-;Q3,0.879,0.879,-;Q4,1.5,0.402,-;Q5,2.224,0.102,-;Q6,3,0,-" aste="Q0-Q1;Q1-Q2;Q2-Q3;Q3-Q4;Q4-Q5;Q5-Q6" acqua="-3,0 3,0 2.224,0.102 1.5,0.402 0.879,0.879 0.402,1.5 0.102,2.224 0,3 -3,3" solidi="-3.4,-0.7 4.6,-0.7 4.6,0 -3.4,0" pelo="-3,-0.3,3,p.i.c." punti="3,3,O,centro" tratteggi="0.879,0.879 3,3" forze="3 3,1.2,1.885,S" titolo="Beim Segmentschütz mit Radius $R$ verläuft die Druckkraft durch den Drehzapfen $O$. Ihr Moment um den Zapfen verschwindet"}
:::

## Gleichgewicht von Ufermauern und Talsperren

Die oben berechneten hydrostatischen Kräfte wirken zusammen mit dem Gewicht der Stützstruktur in ihren Gleichgewichtsgleichungen.

:::definizione{#verifica-ribaltamento titolo="Kippsicherheitsnachweis"}
Analysieren Sie eine Einheitslänge der Struktur und nehmen Momente über die nachgeschaltete Zehe des Sockels, die Kante, über die Umsturz auftreten würde. Der **Faktor der Sicherheit gegen Umstürzen** ist das Verhältnis
$$
F_r = \frac{M_{\text{stabilisierend}}}{M_{\text{kippend}}} ,
$$
wo der Zähler die Momente des eigenen Gewichts und der vertikalen Komponenten der nach unten gerichteten Drucke hat, und der Moment des horizontalen Bauteils des Schubs und des Untertriebes im Nenner. In der Praxis wird $F_r \geq 1{,}5$ benötigt. Eine Hochebenenwand $4{,}00\,\mathrm{m}$ hoch mit $2{,}20\,\mathrm{m}$ Betonbasis $24\,\mathrm{kN/m^3}$ hoch $3{,}50\,\mathrm{m}$, mit $M_{\text{stabilisierend}} = 232\,\mathrm{kN\,m/m}$ und $M_{\text{kippend}} = 70{,}1\,\mathrm{kN\,m/m}$, dann $F_r = 3{,}31$.
:::

:::definizione{#verifica-scorrimento titolo="Gleitsicherheitsnachweis"}
Der **Sicherheitsfaktor gegen Gleiten** ist das Verhältnis der maximalen Reibungskraft, die am Fuß zur horizontalen Kraft vorhanden ist, die die Struktur schiebet,
$$
F_s = \frac{f\,N}{S_x} ,
$$
$f$ ist der Reibungskoeffizient zwischen Boden und Boden. $N$ ist die vertikale Kraft, die tatsächlich auf die Grundlage übertragen wird, gleich dem Gewicht der Struktur und abwärts hydrostatischen Komponenten minus Auftrieb. In der Praxis wird $F_s \geq 1{,}3$ benötigt. Uplift hat einen deutlichen Effekt auf $N$, so dass das Schieben häufig die Gestaltung der Basis regelt.
:::

:::osservazione{#sottospinta titolo="Sohlwasserdruck"}
Das Wasser, das unter der Gründung filtriert, übt auf der Grundlage eines direkten Drucks nach oben, genannt **Untertrieb**, aus. In Abwesenheit von Entwässerung wird ein Diagramm genommen, das unter der Bergfell $\gamma h$ wert ist und unter der Talkante abbricht, so dass das Ergebnis pro Längeneinheit $U = \dfrac{\gamma\,h\,B}{2}$, angewendet $\dfrac{B}{3}$ von der Ferse, wo $B$ ist die Breite der Basis. Der Untertrieb reduziert sowohl $N$ als auch den stabilisierenden Moment, was beide Prüfungen verschlechtert; die in der Nähe der Ferse befindlichen Dränen senken das Diagramm und verringern $U$.

::schema{nodi="T,0,0;K,1.5,5,-;P,3.5,0" aste="T-K;K-P;T-P" acqua="-3,0 0,0 1.2,4 -3,4" solidi="-3.4,-0.9 6,-0.9 6,0 -3.4,0" pelo="-3,-0.3,4,p.i.c." pressioni="T,P,1.1,0,U,-1" forze="0.4 1.3333,1.5,0,S_x;0.4 1.3333,0,-1.2;1.6667 1.6667,0,-1.8" etichette="-0.05,2.8,S_z;1.33,2.95,W" quote="T,P,B = 3.50 m,1.5" riferimento=0 titolo="Gewichtsmauer mit geneigter Wasserseite unter Wasserdruck, Eigengewicht $W$ und Sohlwasserdruckkraft $U$"}
:::

:::osservazione{#terzo-medio titolo="Lage der Resultierenden an der Sohle"}
Das Ergebnis aller Kräfte schneidet die Verlegefläche an einem Punkt ab, dessen Assisse $x_R$ von der Bergfell gemessen wird, aus dem Gleichgewicht zur Drehung um die Ferse selbst. Art $e$ der Abstand zwischen diesem Punkt und der Halbkugel der Basis, der Druck auf den Boden übertragen bleibt auf der gesamten Basis, wenn
$$
e \leq \frac{B}{6} ,
$$
d. h. wenn das Ergebnis innerhalb des mittleren Drittels der Basis fällt. Die Kontrolle wird den beiden vorangegangenen Überprüfungen unterzogen, da eine Folge außerhalb des mittleren Drittels zu Ferse-Transaktionen führt, die durch den Kontakt zwischen Stiftung und Boden nicht übertragen werden können.
:::

## Archimedisches Prinzip und Schwimmen

Ein Körper, der vollständig von der Flüssigkeit umgeben ist, erhält Druck auf seine gesamte Oberfläche, und ihr Ergebnis wird nach der gleichen Methode wie das Druckvolumen berechnet.

::::teorema{#principio-di-archimede titolo="Archimedisches Prinzip"}
Betrachten Sie einen Körper von Volumen $V$ in einer Flüssigkeit von spezifischem Gewicht $\gamma$ in Ruhe unter Schwerkraft untertauchen. Die resultierende Druckkraft, die die Flüssigkeit auf den Körper ausübt, ist vertikal, wirkt nach oben und hat eine Größe
$$
S = \gamma\,V ,
$$
Das heißt, es ist gleich dem Gewicht der bewegten Flüssigkeit; seine Handlungsgerade geht durch den Schwerpunkt des eingetauchten Volumens.

Das Prinzip erlaubt es, einen Körper im Wasser zu wiegen, um sein Volumen zu messen, und den Schuss eines Kabels zu berechnen, das einen eingetauchten Körper hält. Ein Block von Volumen $0{,}015\,\mathrm{m}^3$ und Dichte $7850\,\mathrm{kg/m^3}$ wiegt $1155\,\mathrm{N}$ in der Luft und erhält einen Schub von $147\,\mathrm{N}$, dann in Wasser die Waage $1008\,\mathrm{N}$.

:::dimostrazione
Trennen Sie die Körperoberfläche in obere und untere Teile, dann wenden Sie den Satz für hydrostatische Kraftkomponenten auf einer gebogenen Oberfläche auf jedem Teil.

Die horizontalen Komponenten werden entfernt, weil die Projektion der Körperoberfläche auf eine vertikale Ebene für den Teil, der sich gegen $x$ und gegen $x$ abhebt, der gleiche ist und die beiden Druckformen gleich sind und sich gegeneinander verstellen.

Die horizontale Ebene, die den oberen Teil $A_1$ von der unteren Seite $A_2$ der Körperoberfläche trennt, d. h. die scheinbare Kontur, die von oben gesehen wird. Die Flüssigkeit liegt über $A_1$, so dass die vertikale Komponente auf $A_1$ nach unten gerichtet ist und $\gamma V_1$ beträgt, mit $V_1$ Volumen zwischen $A_1$ und der hydrostatischen Belastungsebene. Die Flüssigkeit liegt unter $A_2$, so dass die vertikale Komponente auf $A_2$ nach oben gerichtet ist und $\gamma V_2$ beträgt, mit $V_2$ Volumen zwischen $A_2$ und der gleichen Ebene. Das Volumen $V_2$ enthält $V_1$ und der Unterschied ist das Volumen $V$ des Körpers, so dass das Ergebnis nach oben gerichtet ist und gilt
$$
S = \gamma V_2 - \gamma V_1 = \gamma V .
$$
Um die Handlungsgeraden zu bestimmen, wird festgestellt, dass der Druck auf der Kontur durch den Körper unverändert bleibt, indem er das gleiche Volumen an Flüssigkeit ersetzt; die Flüssigkeit ist ruhig unter ihrem eigenen Gewicht und dem eigenen Schub, sodass die beiden Kräfte dieselbe Handlungsgeraden haben, die durch den Schwerpunkt von $V$ verläuft.
:::
::::

:::definizione{#carena titolo="Verdrängungskörper und Auftriebsmittelpunkt"}
Es wird **carena** genannt der Teil des Volumens eines Schwimmers unter der Wasseroberfläche und **Center des Kastanienbaums** $C$ der Schwerpunkt des Kastanienbaums. Die Wassertiefe ist die Ebene der freien Fläche, und ihre Schnitte mit dem Schwimmer sind die Wassertiefe. Für das Prinzip von Archimedes wird der Schub in $C$ angewendet und ist nach oben gerichtet, während das Gewicht im Schwerpunkt $G$ des Schwimmers angewendet wird, der im Allgemeinen ein anderer Punkt ist, da es auch von der entstehenden Seite und der Verteilung der Ladung an Bord abhängt.
:::

::::teorema{#galleggiamento titolo="Schwimmbedingung"}
Betrachten Sie einen Körper des Gewichts $P$ schwebend in der Ruhe in einer Flüssigkeit des spezifischen Gewichts $\gamma$. Das verdrängte Band $V_c$ erfüllt
$$
\gamma\,V_c = P ,
$$
und der Auftriebspunkt $C$ liegt auf der gleichen vertikalen Linie wie der Schwerpunkt $G$.

Die erste Bedingung bestimmt den Entwurf. Für einen rechteckigen Schnitt Ponton $8{,}00\,\mathrm{m}$ lang und breit $3{,}00\,\mathrm{m}$ Gewicht $120\,\mathrm{kN}$ hat $V_c = \dfrac{120}{9{,}81} = 12{,}23\,\mathrm{m}^3$, so dass das Tauchen $\dfrac{12{,}23}{8 \cdot 3} = 0{,}510\,\mathrm{m}$ wert ist.

:::dimostrazione
Der Schwimmer ist ruhig, also sind das Ergebnis und der resultierende Moment der äußeren Kräfte null. Die äußeren Kräfte sind das Gewicht $P$, vertikal und nach unten gerichtet, in $G$ angewendet, und der Schub, vertikal und nach oben gerichtet, Modul $\gamma V_c$ für das Prinzip von Archimedes, in $C$ angewendet. Das Abbrechen des Resultats gibt $\gamma V_c = P$. Die beiden Kräfte sind dann gleich und entgegengesetzt, so dass ihr resultierender Moment ist null, wenn und nur wenn sie die gleiche Handlungsgerade haben, die vertikal ist und sowohl $G$ als auch $C$ enthält.
:::
::::

:::osservazione{#immersione titolo="Tiefgang eines prismatischen Körpers"}
Für einen prismatischen Körper der Grundfläche $A_f$ und Höhe $a$, mit einer Dichte von $\rho_c$, gibt der Zustand der Wasserung $\rho_c\,g\,A_f\,a = \rho\,g\,A_f\,d$, dann ist das Tauchen gültig
$$
d = \frac{\rho_c}{\rho}\,a .
$$
Der untergetauchte Anteil entspricht dem Dichteverhältnis, und der Körper schwebt nur, wenn $\rho_c < \rho$. Ein Block aus Holz mit einer Dichte von $650\,\mathrm{kg/m^3}$ und einer Höhe von $0{,}50\,\mathrm{m}$ taucht um $0{,}325\,\mathrm{m}$.

::schema{acqua="-3.2,0 3.2,0 3.2,2 -3.2,2" solidi="-3.6,-0.7 3.6,-0.7 3.6,0 -3.6,0" pelo="-3.2,-1.3,2,p.i.c." poligoni="-1.1,1.3 1.1,1.3 1.1,2.7 -1.1,2.7" punti="0,2.05,G,baricentro;0,1.65,C,centro" forze="0 2.05,0,-1.2,P" reazioni="0 1.65,0,1.1,S" quote="-1.1 1.3,-1.1 2,d,-0.8" riferimento=0 titolo="Bei einem ruhenden Schwimmkörper liegen die Gewichtskraft $P$ mit Angriffspunkt $G$ und die Auftriebskraft $S$ im Auftriebsmittelpunkt $C$ auf derselben Vertikalen"}
:::

## Stabilität eines Schwimmkörpers

Das Gleichgewicht des Schwimmers besteht in jeder Höhe, wo der Schwerpunkt liegt, also wird seine Stabilität getrennt untersucht und untersucht, was nach einer kleinen Rotation geschieht.

:::definizione{#metacentro titolo="Metazentrum und metazentrischer Radius"}
Betrachten Sie einen Schwimmer im Gleichgewicht und drehen Sie ihn in einem kleinen Winkel um eine Achse in der Wasseroberfläche. Die Karre ändert ihre Form und ihr Schwerpunkt bewegt sich in einen neuen Punkt $C'$. Es wird **Metacentro**$M$ genannt, der Punkt, an dem die $C'$-Vertikalleitung die Symmetrieachse des Schwimmers trifft, und**metazentrischer Abstand**
$$
r = \overline{CM} = \frac{I}{V_c} ,
$$
wobei $I$ der Moment der Trägheit der Wasserbewegung gegenüber der Drehachse und $V_c$ das Volumen des Wassers ist. Die Position des Metazentrums hängt daher von der Form der Wasserbewegung ab, da eine breite Figur einen großen Moment der Trägheit hat und das Metazentrum nach oben bringt.
:::

:::osservazione{#stabilita-galleggiante titolo="Stabilitätsbedingung"}
Nach der Rotation teilen sich Gewicht und Auftrieb nicht mehr eine Handlungslinie und bilden daher ein Paar. Wenn das Metazentrum über dem Schwerpunkt liegt, so dass
$$
\overline{CM} > \overline{CG} ,
$$
Das Drehmoment ist gegen die Druckdrehung gerichtet und bringt den Schwimmer in die Ausgangsstellung zurück, so dass das Gleichgewicht **stabil ist**; wenn das Metazentrum unter dem Schwerpunkt steht, erhöht das Drehmoment die Drehung und das Gleichgewicht ist *instabil*. Die Entfernung $\overline{GM}$ wird metazentrische Höhe genannt und misst, wie stabil das Gleichgewicht ist. Die Drehung ist um die Achse zu untersuchen, für die $I$ minimal ist, d. h. die Längsachse eines rechteckigen Pontons, denn sie gibt den kleinsten metazentrischen Radius.

::schema{acqua="-2.4,0 2.4,0 2.4,2 -2.4,2" solidi="-2.8,-0.7 2.8,-0.7 2.8,0 -2.8,0" pelo="1.5,2.4,2,p.i.c." poligoni="-1.2,1.2 1.2,1.2 1.2,2.9 -1.2,2.9" tratteggi="0,1.2 0,3.7;-1.4,1.7 1.4,2.3" punti="0,1.6,C,centro;0,2.3,G,baricentro;0,3.2,M,pieno" quote="0 1.6,0 3.2,r,-1.6" etichette="1.6,2.35,θ" riferimento=0 titolo="Das Metazentrum $M$ liegt über dem Schwerpunkt $G$. Das Kräftepaar aus Gewicht und Auftrieb richtet den Schwimmkörper wieder auf"}
:::

:::esempio{titolo="Stabilität eines rechteckigen Pontons"}
Ein $8{,}00\,\mathrm{m}$ langer und $3{,}00\,\mathrm{m}$ breiter Ponton taucht um $0{,}80\,\mathrm{m}$ und hat den Schwerpunkt auf $0{,}95\,\mathrm{m}$ über dem Kiel. Das Volumen des Klettbandes beträgt $V_c = 8 \cdot 3 \cdot 0{,}80 = 19{,}2\,\mathrm{m}^3$ und der Moment der Trägheit der Wasserbewegung gegenüber der Längsachse ist $I = \dfrac{8 \cdot 3^3}{12} = 18{,}0\,\mathrm{m}^4$, also $r = \dfrac{18{,}0}{19{,}2} = 0{,}938\,\mathrm{m}$. Das Zentrum liegt in der Mitte des Tauchens, das heißt bei $0{,}40\,\mathrm{m}$ über dem Kiel, also liegt das Metazentrum bei $0{,}40 + 0{,}938 = 1{,}338\,\mathrm{m}$. Da $1{,}338\,\mathrm{m} > 0{,}95\,\mathrm{m}$, der Schwimmer ist **stabil**, mit metazentrischer Höhe $\overline{GM} = 0{,}388\,\mathrm{m}$.
:::
