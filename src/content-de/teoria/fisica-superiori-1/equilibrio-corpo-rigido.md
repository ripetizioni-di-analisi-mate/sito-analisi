---
titolo: "Gleichgewicht starrer Körper"
sommario: "Drehmomente, Hebel, Kräftepaare, Auflagerkräfte bei Balken, Schwerpunkte und Stabilität."
---

## Drehmoment einer Kraft

:::definizione{#momento titolo="Kraft und senkrechter Abstand"}
Ein **starrer Körper** ist ein Gegenstand, der sich nicht verformt. Der Abstand zwischen zwei beliebigen Punkten bleibt also immer gleich. Eine Tür und einen Schraubenschlüssel kann man als starre Körper betrachten. Der starre Körper ist ein *Modell*, also eine vereinfachte Beschreibung eines wirklichen Gegenstands, der sich unter Belastung ein wenig verformt.

Ein starrer Körper, der sich nicht nur bewegt, sondern auch dreht, um sein Gleichgewicht zu beschreiben, wird auch als Drehung betrachtet. Eine Tür dreht sich um die Gelenke, und der gleiche Schub öffnet sie leichter, wenn sie weit weg von den Gelenken in der Nähe des Griffes angebracht wird. Auch die Richtung des Pushs ist wichtig. Eine direkte Kraft durch die Tür zu den Gelenken hat keine Drehwirkung gegenüber ihnen.

Die **Moment** einer Kraft ist die Größe, die den Wendeeffekt der Kraft um einen gewählten Punkt misst, der als Referenzpunkt bezeichnet wird und mit $O$ bezeichnet wird. Drei Terme werden verwendet, um es zu berechnen.

- Die *Magnitude* $F$ ist der Betrag der Kraft. Es wird in Newton ($\mathrm N$), der Krafteinheit des Internationalen Systems (SI), dem System der Einheiten gemessen, die in der Physik verwendet werden.
- Die **Wirklinie** ist die Gerade, die durch den Punkt verläuft, an dem die Kraft angewendet wird und die Richtung der Kraft hat.
- Der **Hebelarm** $b$ ist der senkrechte Abstand von Punkt $O$ zur Wirkungslinie. *Perpendikular* bedeutet, dass es einen rechten Winkel, d.h. $90^\circ$, mit der Wirkungslinie bildet.

Der Betrag des Drehmoments in der Ebene ist $\lvert M_O\rvert=Fb$. Das Symbol $M_O$ wird "Moment um $O$" gelesen und die vertikalen Balken zeigen den Wert ohne sein Zeichen an. Da eine Kraft in Newton mit einem Abstand in Metern multipliziert wird (Symbol $\mathrm m$), ist die Einheit des Moments der Newtonmeter, Symbol $\mathrm{N\,m}$. Eine Stärke von $25\,\mathrm N$ mit Arm $0{,}3\,\mathrm m$ ist jetzt $25\,\mathrm N\cdot0{,}3\,\mathrm m=7{,}5\,\mathrm{N\,m}$.

Viele Probleme geben den Abstand $r$ von $O$ zum Punkt der Anwendung der Kraft und den Winkel $\theta$ (der griechische Buchstabe *theta*) zwischen dem Segment $r$ und der Kraft. Das Segment $r$, der Hebelarm $b$ und eine Dehnung der Wirkungslinie bilden ein rechtwinkliges Dreieck. In diesem Dreieck $r$ ist die Hypotenuse, das heißt, die Seite, die den rechten Winkel zeigt, und $b$ ist die Seite, die den Winkel $\theta$ zeigt. Der **Sinus** des Winkels, geschrieben $\sin\theta$, ist das Verhältnis zwischen dem Katheter gegenüber dem Winkel und dem Hypotenuse, also $\sin\theta=\dfrac br$. Dann $b=r\lvert\sin\theta\rvert$, mit den Balken, weil der Hebelarm eine Distanz ist. Die am häufigsten verwendeten Werte sind $\sin30^\circ=\dfrac12$, $\sin60^\circ=\dfrac{\sqrt3}{2}\approx0{,}87$ und $\sin90^\circ=1$.

Die Magnitude wird auch durch Multiplikation von $r$ mit dem Bestandteil der Kraft senkrecht zum Segment erreicht. Diese *perpendicular Komponente* entspricht $F_\perp=F\lvert\sin\theta\rvert$. Der andere Teil der Kraft zeigt entlang des Segments. Seine Wirkungslinie verläuft durch $O$, so dass er null Hebelarm und Null Moment hat.
:::

:::esempio{titolo="Ein schräg zur Druckkraft stehender Schraubenschlüssel"}
Auf einem $0{,}30\,\mathrm m$ langen Schlüssel wird eine Kraft von $40\,\mathrm N$ in Winkel $30^\circ$ im Vergleich zum Schlüssel ausgeübt. Der Bezugspunkt $O$ ist der Bolzen, an einem Ende des Spanners. Die Kraft wird am anderen Ende aufgebracht, also $r=0{,}30\,\mathrm m$.

Die effektive Komponente, das heißt, die eine senkrecht zum Spanner, ist $40\sin30^\circ\,\mathrm N=40\cdot\dfrac12\,\mathrm N=20\,\mathrm N$. Wenn man es mit $0{,}30\,\mathrm m$ multipliziert, bekommt man den Moment, der $6\,\mathrm{N\,m}$ wert ist.

Der Arm ist $b=0{,}30\,\mathrm m\cdot\dfrac12=0{,}15\,\mathrm m$. Mit der Länge als Arm wäre $40\,\mathrm N\cdot0{,}30\,\mathrm m=12\,\mathrm{N\,m}$, d. h. doppelt so lang wie das tatsächliche Ergebnis.
:::

::grafico{assi=0 uguale=1 linee="0,0 3,0;0,0 0.75,-1.3;0.75,-1.3 4.73,1" vettori="3,0,4.73,1,F" punti="0,0,pieno,O;3,0,pieno,A" etichette="1.6,0.35,r;0.2,-0.8,b" xmin=-1 xmax=5.4 ymin=-2 ymax=1.8 titolo="Der Hebelarm b steht senkrecht auf der Wirkungslinie. Die Strecke OA gibt den Abstand vom Bolzen zum Angriffspunkt an"}

:::esempio{titolo="Beide Kraftkomponenten verwenden"}
Der **pivot** ist der feste Punkt, um den sich ein Körper dreht. Hier ist der Drehpunkt bei $O$. Die Nummer $A$, in der die Kraft aufgebracht wird, ist bei $x=0{,}40\,\mathrm m$ nach rechts und bei $y=0{,}30\,\mathrm m$ nach oben gegenüber $O$.

Eine schräge Kraft wird in zwei Komponenten aufgeteilt, wie im Kapitel über Vektoren. Die Horizontalkomponente $F_x$ ist rechts positiv und die Vertikalkomponente $F_y$ nach oben positiv.

- Die Vertikalkomponente $F_y$ hat eine vertikale Wirkungslinie, im Abstand $x$ von $O$, so dass sie Hebelarm $x$ hat und neigt dazu, den Körper gegen den Uhrzeigersinn zu drehen, wenn $F_y>0$. Gegen den Uhrzeigersinn ist die Richtung der Zeiger der Uhr entgegengesetzt.
- Die Horizontalkomponente $F_x$ hat eine horizontale Wirkungslinie, im Abstand $y$ von $O$, also hat sie Hebelarm $y$ und neigt dazu, den Körper im Uhrzeigersinn zu drehen, d.h., wie die Hände einer Uhr, wenn $F_x>0$.

Gegen den Uhrzeigersinn positiv,
$$
M_O=xF_y-yF_x.
$$
Mit $F_x=40\,\mathrm N$ und $F_y=30\,\mathrm N$ die beiden Erzeugnisse $0{,}40\cdot30$ und $0{,}30\cdot40$ Beides gilt $12\,\mathrm{N\,m}$, so dass das Drehmoment ist null. Das Diagramm zeigt, dass hier die Wirkungslinie durch $O$ verläuft, so dass der Hebelarm gleich Null ist. Dies geschieht, weil die Kraft die gleiche Steigung wie das Segment $OA$ hat. Tatsächlich sind es $\dfrac{F_y}{F_x}=\dfrac{30}{40}=\dfrac34$ und $\dfrac yx=\dfrac{0{,}30}{0{,}40}=\dfrac34$.

Wenn man nur halbiert $F_y$, das wird $15\,\mathrm N$, dann ist das erste Produkt $0{,}40\,\mathrm m\cdot15\,\mathrm N=6\,\mathrm{N\,m}$ wert und das zweite ist $12\,\mathrm{N\,m}$. Das Drehmoment wird $6-12=-6\,\mathrm{N\,m}$, so dass die Tendenz im Uhrzeigersinn vorherrscht.

::grafico{assi=0 uguale=1 linee="0,0 .4,0 .4,.3;0,0 .75,.5625" vettori=".4,.3,.75,.5625,F" punti="0,0,pieno,O;.4,.3,pieno,A" etichette=".2,-.06,0,40 m;.49,.13,0,30 m" xmin=-.12 xmax=.93 ymin=-.14 ymax=.69 titolo="Die Resultierende verläuft entlang OA, wenn das Verhältnis der Komponenten mit dem der Koordinaten übereinstimmt"}
:::

## Vorzeichen der Drehmomente

:::osservazione{#segni titolo="Im und gegen den Uhrzeigersinn"}
Der Moment hat ein Zeichen, das zeigt, in welcher Richtung die Kraft den Körper zu drehen neigt. Wenn man den Plan auf einer Seite anschaut, kann man den Gegenuhr-Sensus als positiv nehmen. Das Uhrengefühl ist dann negativ. Um das Zeichen zuzuordnen, stellt man sich vor, welche Drehrichtung dazu neigen würde, die einzelne Kraft um den gewählten Punkt zu erzeugen, als ob die anderen Kräfte fehlen würden. Ein Druck nach unten auf der rechten Seite eines Drehpunkts senkt die rechte Seite, so neigt dazu, im Uhrzeigersinn zu drehen und hat einen negativen Moment. Auf der linken Seite senkt der gleiche Schub die linke Seite, neigt dazu, gegen den Uhrzeigersinn zu drehen und hat einen positiven Moment.

Ein **Trave** ist eine lange, gerade Stange. Für einen Strahl entlang der $x$ Achse mit Drehpunkt am Ursprung, d.h. bei $x=0$ und nur vertikalen Kräften, kommt das Zeichen aus der Berechnung, indem man $M_O=xF_y$ mit signierten Komponenten schreibt. Die Koordinaten $x$ des Anwendungspunktes sind rechts vom Drehpunkt und links negativ. Die Komponente $F_y$ ist nach oben und nach unten positiv.

Wenn eine Kraft von $12\,\mathrm N$ nach unten wirkt bei $x=-0{,}4\,\mathrm m$, dann $F_y=-12\,\mathrm N$ und das Produkt $(-0{,}4)(-12)$ ist $+4{,}8\,\mathrm{N\,m}$. Mit einer anderen Kraft nach unten $8\,\mathrm N$ zu $x=+0{,}3\,\mathrm m$ wird hinzugefügt $(+0{,}3)(-8)=-2{,}4\,\mathrm{N\,m}$. Der Gesamtzeitpunkt ist $+4{,}8-2{,}4=+2{,}4\,\mathrm{N\,m}$, positiv, also ist der Gegen-Zeit-Sensation vorherrscht.
:::

:::esempio{titolo="Dasselbe System bezogen auf zwei Punkte"}
Auf einen Stab wirken $10\,\mathrm N$ nach unten in $x=-1\,\mathrm m$ und $20\,\mathrm N$ nach oben in $x=2\,\mathrm m$.

$O$ bei $x=0$, die Beiträge sind $(-1)(-10)=10$ und $(2)(20)=40$, in Newtonmetern. Sie haben das gleiche Vorzeichen, weil beide Kräfte den Stab gegen den Uhrzeigersinn um $O$ drehen und das Gesamtmoment $50\,\mathrm{N\,m}$ beträgt.

Wenn der Bezugspunkt $O'$ bei $x=1\,\mathrm m$ beträgt, werden die Koordinaten der Anwendungspunkte im Verhältnis zu $O'$ $-1-1=-2$ und $2-1=1\,\mathrm m$. Die Beiträge werden $(-2)(-10)=20$ und $(1)(20)=20\,\mathrm{N\,m}$, mit insgesamt $40\,\mathrm{N\,m}$.

Die Verschiebung des Referenzpunktes $1\,\mathrm m$ nach rechts hat das Gesamtmoment um $50-40=10\,\mathrm{N\,m}$ reduziert. Der **resultierende** ist die Summe aller Kräfte. Hier ist der vertikale Ergebnis $-10\,\mathrm N+20\,\mathrm N=10\,\mathrm N$ nach oben. Der abgezogene Betrag entspricht dem Moment des Ergebniss in Bezug auf diesen Offset, d. h. $10\,\mathrm N\cdot1\,\mathrm m=10\,\mathrm{N\,m}$.

::grafico{assi=0 uguale=1 linee="-1.7,0 2.7,0" vettori="-1,0,-1,-.8,10 N;2,0,2,1.6,20 N" punti="0,0,pieno,O;1,0,pieno,O′" etichette="-1,-1.1,x = −1 m;2,-.35,x = 2 m" xmin=-2 xmax=3.2 ymin=-1.4 ymax=2 titolo="Beim Wechsel des Bezugspunkts von O zu O′ ändern sich beide Hebelarme und das Gesamtdrehmoment"}
:::

## Gleichgewicht starrer Körper

::::teorema{#equilibrio-rigido titolo="Die Summen der Kräfte und der Drehmomente müssen verschwinden"}
Ein Körper ist in **Gleichgewicht**, wenn er still steht. Ein feststehender Körper, der im Boden stark ist, bleibt im Gleichgewicht, wenn die resultierenden Kräfte und die Summe der Momente im Vergleich zu einem Punkt $O$ ungültig sind. Die erste Bedingung betrifft die Bewegung und die zweite Rotation. Die Bedingungen sind
$$
\sum F_x=0,\qquad \sum F_y=0,\qquad \sum M_O=0.
$$
Das Symbol $\sum$ ist der griechische Buchstabe *sigma* und es wird "Summe von" gelesen. Die Schrift $\sum F_x$ zeigt die Summe der horizontalen Komponenten aller Kräfte, $\sum F_y$ die Summe der vertikalen Komponenten und $\sum M_O$ die Summe der Momente im Vergleich zu $O$, jeweils mit ihrem Zeichen.

Die Wahl von $O$ ist kostenlos. Eine **Reaktion** ist die Kraft, die eine Stütze, wie eine Stütze oder ein Drehpunkt, auf dem Körper ausübt. Um die Berechnungen zu vereinfachen, wird oft ein Punkt auf der Wirkungslinie einer unbekannten Reaktion gewählt. Ungefähr diesen Punkt hat die Reaktion Null Hebelarm, also ist sie von der Momentengleichung abwesend.

:::dimostrazione
Es wird gezeigt, dass, wenn das Ergebnis Null ist, die Summe der Momente den gleichen Wert hat, ungefähr jeden Punkt.

Betrachten Sie einen Stab entlang der $x$ Achse mit vertikalen Kräften. Punkt $O$ ist der Ursprung und Punkt $O'$ liegt eine Entfernung $d$ rechts von $O$. Eine Kraft der Komponente $F_y$ am Koordinierungspunkt angewendet $x$ Ja, das ist Zeit $xF_y$ zu $O$. Im Vergleich zu $O'$ ist seine Koordinaten $x-d$, also ist der Moment
$$
(x-d)F_y=xF_y-dF_y.
$$
Die Verschiebung der Referenz von $O$ auf $O'$ subtrahiert daher $dF_y$ von jedem Moment. Die subtrahierten Beiträge geben $d\sum F_y$ hinzu, die über alle Kräfte kommen. Dieses Produkt ist das Moment des resultierenden berechneten mit der gleichen Verschiebung $d$. Also gilt
$$
\sum M_{O'}=\sum M_O-d\sum F_y.
$$
Wenn das Ergebnis Null ist, ist diese Änderung Null. So ist ein Null-Gesamtmoment etwa $O$ auch Null um $O'$.

Für die Führung Kräfte, die die Argumentation ist gleich. Anstelle von $d$ wird der Vektor $\overrightarrow{OO'}$, d. h. der Pfeil von $O$ bis $O'$, verwendet, und zu jedem Moment wird der Beitrag dieses Vektors und der einzelnen Kraft abgezogen.
:::
::::

:::attenzione
Zwei entgegengesetzte Kräfte mit unterschiedlichen Wirkungslinien haben einen Null-Ergebnis, aber einen nicht-Drehmoment null. Zum Beispiel führten zwei Kräfte von $10\,\mathrm N$ nach oben und eine nach unten, die bei $0{,}5\,\mathrm m$ aufeinander angewandt wurden, zu $10\,\mathrm N-10\,\mathrm N=0$. Im Vergleich zum Anwendungspunkt der ersten, hat der Moment $10\,\mathrm N\cdot0{,}5\,\mathrm m=5\,\mathrm{N\,m}$.

Eine einzelne Kraft, deren Linie durch den Drehpunkt geht, ist im Vergleich zum Drehpunkt null und ergibt nichts. Jeder Balancetest ist ein ganz unterschiedlicher Aspekt des Gleichgewichts.
:::

:::osservazione{titolo="Beide Gleichgewichtsbedingungen getrennt betrachten"}
Die Tabelle vergleicht das Ergebnis und das Gesamtmoment um $O$. Die beiden Fälle mit entgegengesetzten Kräften nehmen gleiche Größenordnungen an. In jedem Fall zählen alle **äußeren Kräfte**, d.h. die Kräfte, die auf den Körper von anderen Objekten ausgeübt werden, Reaktionen eingeschlossen.

| Kräftesystem | Ergebnis | Moment in $O$ |
| --- | --- | --- |
| Zwei Gegensätze auf derselben Gerade | Null | Null |
| Ein Durchlauf durch $O$ | Nichts | Null |
| Zwei Gegensätze auf unterschiedlichen Geraden | Null | Nicht nichtig |
| Ein anderer Arm als Null | Nichts | Nicht nichtig |

Eine Reaktion kann das Ergebnis einer Last ablösen und einen Moment hinterlassen, wenn die Wirkungslinien unterschiedlich sind, wie im dritten Fall der Tabelle.

Ein **Materialpunkt** ist ein Körper, der so klein ist, dass er als Punkt behandelt wird, so dass alle Kräfte an diesem Punkt angewendet werden und Rotation ausgeschlossen ist. Wenn alle Kräfte vertikal sind, reicht es, ihre Summe für ein Teilchen zu überprüfen. Das Gleichgewicht zwischen starrem Körper und Körper erfordert auch das Gesamtmoment Null.

Wenn das Diagramm eine horizontale Kraft zeigt und die anderen vertikal sind, hat $\sum F_x$ einen einzigen Term und ist nicht Null. Horizontale Balance erfordert dann eine andere Kraft mit einem gegenüberliegenden Bestandteil, in der Regel die Reaktion eines Pivots. Die Momentengleichung allein bestimmt nicht, dass Komponente, zum Beispiel wenn sie entlang des Strahls wirkt, weil sie dann Drehmoment null-Arm hat. Sein Wert ergibt sich aus $\sum F_x=0$.
:::

:::esempio{titolo="Gelenk und Seil mit Reaktionskräften entlang zweier Achsen"}
Ein **Gelenk** ist ein an der Wand befestigter Drehpunkt, der einen Punkt der Stange festhält und sie drehen lässt, so dass seine Reaktion im Allgemeinen eine horizontale und eine Vertikalkomponente hat. Die **Anspannung** ist die Kraft, entlang des Kabels, mit der ein Tautkabel das Objekt zieht, an das es gebunden ist.

Ein horizontaler Stab von vernachlässigbarem Gewicht ist $1{,}20\,\mathrm m$ lang und an der Wand in A gekreist. Eine Last von $96\,\mathrm N$ wirkt in der Mitte, d.h. $0{,}60\,\mathrm m$ von A. Ein Seil verbindet das freie Ende B mit einem höheren Punkt an der Wand, die in der Abbildung $0{,}90\,\mathrm m$ über A befindet.

Die Stange, die Wand und das Seil bilden ein Rechteckdreieck mit Kathetern $1{,}20\,\mathrm m$ und $0{,}90\,\mathrm m$. Durch Pythagoras' Satz ist das Kabel, die Hypotenuse,
$$
\sqrt{1{,}20^2+0{,}90^2}\,\mathrm m=\sqrt{2{,}25}\,\mathrm m=1{,}50\,\mathrm m.
$$
Die Spannung zeigt von B zur Wand und nach oben. Seine Komponenten sind bis $T$, da die kürzeren Seiten sind zur Hypotenuse. Da $\dfrac{1{,}20}{1{,}50}=\dfrac45$ und $\dfrac{0{,}90}{1{,}50}=\dfrac35$, wenn das Spannungsmodul $T$ beträgt, ist seine Horizontalkomponente $-\dfrac45T$ und die Vertikalkomponente $\dfrac35T$. Das Minuszeichen bedeutet links, zur Wand hin.

Momentan etwa A entfernt die Gelenkreaktion, weil sie A durchläuft. Die Horizontalkomponente der Spannung hat auch verschwindenden Hebelarm, weil sie entlang der Stange wirkt und durch A geht. Die gegen den Uhrzeigersinn gerichtete Vertikalkomponente der Spannung mit Arm $1{,}20\,\mathrm m$ und die Zeit der Last mit Arm $0{,}60\,\mathrm m$ bleibt bestehen. Im Gleichgewicht haben die beiden Momente die gleiche Größe.
$$
\dfrac35T\cdot1{,}20=96\cdot0{,}60
\qquad\Longrightarrow\qquad T=80\,\mathrm N.
$$
Das erste Stab ist $0{,}72\,T$ und das zweite Stab ist $57{,}6\,\mathrm{N\,m}$, also $T=\dfrac{57{,}6}{0{,}72}\,\mathrm N=80\,\mathrm N$.

Die Komponenten der Spannung sind $-\dfrac45\cdot80=-64\,\mathrm N$ und $+\dfrac35\cdot80=+48\,\mathrm N$. Die Gelenkreaktion löscht die Summen der horizontalen und vertikalen Kräfte ab, so dass die Waagen eine Reaktion von $64\,\mathrm N$ nach rechts und $96-48=48\,\mathrm N$ nach oben geben. Das Gelenk und Kabel tragen jeweils die Hälfte der Last vertikal. Die horizontalen Komponenten stornieren, d.h., sie werden auf Null erhöht, da das Kabel zur Wand zieht und das Gelenk davon wegstößt.

::grafico{assi=0 uguale=1 linee="0,-.21 0,1.03;0,0 1.2,0;0,.90 1.2,0" punti="0,0,pieno,A;1.2,0,pieno,B" vettori=".6,0,.6,-.42,96 N;1.2,0,.78,.315,T" etichette=".6,.12,0,60 m;1.13,-.13,1,20 m" xmin=-.24 xmax=1.43 ymin=-.5 ymax=1.12 titolo="Die senkrechte Komponente von T gleicht das Drehmoment der Last um das Gelenk A aus"}
:::

## Hebel

:::teorema{#leve titolo="Betragsgleiche entgegengesetzte Drehmomente"}
Eine **Hebel** ist eine starre Stange, die sich um ein Gelenk dreht, genannt **Fulcro**. Die Schaukel und die Schere sind Hebel. Der Hebel ist *ideal*, wenn sein Gewicht vernachlässigt wird und der Drehpunkt drehungslos ist.

In einem idealen Hebel mit einem reibungslosen Drehpunkt erzeugen zwei Kräfte, die sich in der Regel gegenläufig um den Drehpunkt ausbalancieren, wenn $F_1b_1=F_2b_2$, sofern alle anderen Momente verschwinden oder bereits ausgeglichen sind. Hier sind $b_1$ und $b_2$ die Hebelarme der beiden Kräfte um den Drehpunkt. Die beiden Momente haben dann gleiche Größenordnung und entgegengesetzte Richtungen, so dass sie auf Null summieren.

Die **Lastkraft** ist die zu überwindende, wie das Gewicht einer Last. Die **-Kraft** ist die zum Ausgleich angewendete. Das Verhältnis von Lastkraft zu Kraftkraft ist das umgekehrte Verhältnis ihrer Hebelarme. Wenn $F_1$ die Lastkraft und $F_2$ die Kraft der Kraft, die auf beiden Seiten von $F_1b_1=F_2b_2$ durch $F_2b_1$ geteilt wird, ergibt
$$
\frac{F_1}{F_2}=\frac{b_2}{b_1}.
$$
Dieses Verhältnis ist der **mechanische Vorteil** des Hebels. Wenn der Hebelarm der Kraft der Kraft doppelt so hoch ist wie die Kraft der Last, ist der mechanische Vorteil $2$ und die Kraft der Kraft ist die Hälfte der Kraft der Kraft.

Die Drehreaktion wird getrennt vom Kräftegleichgewicht gefunden.
:::

:::esempio{titolo="Gleichgewicht mit einem Drehpunkt, der beide Kräfte aufnimmt"}
Eine Kraft von $45\,\mathrm N$ wirkt nach unten bei $0{,}2\,\mathrm m$ links vom Mittelpunkt. A $0{,}6\,\mathrm m$ rechts gelten $15\,\mathrm N$ nach unten. Die erste Kraft neigt dazu, den Hebel gegen den Uhrzeigersinn und den zweiten im Uhrzeigersinn zu drehen. Da $45\cdot0{,}2=9$ und $15\cdot0{,}6=9$, sind ihre Momente $+9$ und $-9\,\mathrm{N\,m}$, mit null Summe. Die beiden Abwärtskräfte addieren sich zu $60\,\mathrm N$, so dass der Pivot $60\,\mathrm N$ nach oben liefert, um die vertikale Summe zu stornieren. Seine Wirkungslinie durchläuft den Drehpunkt, so dass er einen Drehmoment null-Arm hat und die gerade verwendete Momentengleichung nicht ändert.
:::

::grafico{assi=0 uguale=1 linee="-1.8,0 3.8,0;-0.32,-0.55 0,0 0.32,-0.55 -0.32,-0.55" vettori="-1,0,-1,-1.8,45 N;3,0,3,-0.6,15 N;0,0,0,2.4,60 N" etichette="-0.5,0.45,0,2 m;1.65,0.45,0,6 m" xmin=-2.5 xmax=4.4 ymin=-2.3 ymax=3 titolo="Hebel mit entgegengesetzten Drehmomenten und nach oben gerichteter Lagerkraft am Drehpunkt"}

:::esempio{titolo="Entgegengesetzte Kräfte auf derselben Seite des Drehpunkts"}
Eine Last von $60\,\mathrm N$ wirkt nach unten bei $0{,}30\,\mathrm m$ rechts vom Mittelpunkt. Eine Hand hebt die Stange auf $0{,}90\,\mathrm m$ vom Mittelpunkt, auf der gleichen Seite, mit einer Kraft $F$ nach oben. Beide Einsatzpunkte sind rechts vom Drehpunkt und die Kräfte wirken in entgegengesetzte Richtungen. Die Last senkt die rechte Seite und hat einen im Uhrzeigersinn, also einen negativen Moment. Die Hand hebt die rechte Seite, so dass ihre Kraft einen positiven Moment hat.
$$
0{,}90F-0{,}30\cdot60=0,\qquad F=20\,\mathrm N.
$$
Das Konto ist $0{,}90\,F=18\,\mathrm{N\,m}$, also $F=\dfrac{18}{0{,}90}\,\mathrm N=20\,\mathrm N$.

Durch die Kontrolle der vertikalen Kräfte hebt die Hand mit $20\,\mathrm N$, während die Last mit $60\,\mathrm N$ nach unten schiebt. Das Herzstück muss die restlichen $60\,\mathrm N-20\,\mathrm N=40\,\mathrm N$ nach oben liefern. Die Richtung der Druckmittel auf dieser Seite macht die Momente entgegengesetzt.

::grafico{assi=0 uguale=1 linee="-.26,0 1.05,0;-.06,-.1 0,0 .06,-.1 -.06,-.1" vettori=".3,0,.3,-.3,60 N;.9,0,.9,.1,20 N;0,0,0,.2,40 N" etichette=".3,.07,0,30 m;.85,-.09,0,90 m" xmin=-.35 xmax=1.2 ymin=-.39 ymax=.32 titolo="Last und Hand befinden sich auf derselben Seite des Drehpunkts. Ihre senkrechten Kräfte wirken in entgegengesetzte Richtungen."}
:::

## Kräftepaare

::::teorema{#coppie titolo="Verschwindende Resultierende bei einem Drehmoment ungleich null"}
Ein **Kolbenkräfte** besteht aus zwei parallelen Kräften mit einem gemeinsamen Betrag $F$, gegensätzlichen Versen und unterschiedlichen Wirkungslinien. Zwei Hände drehen ein Lenkrad, eine drückt nach oben und die andere drückt nach unten, üben ein Paar. Sein Resultat ist Null, weil die Kräfte gleich groß und entgegengesetzte Richtungen haben. Sein Moment hat den Betrag $F d$, wobei $d$ der senkrechte Abstand zwischen den Geraden ist.

:::dimostrazione
Um den Moment zu berechnen, wählen Sie einen Bezugspunkt auf der Wirkungslinie einer Kraft. Diese Kraft hat einen Drehmoment null-Arm, also ist ihr Moment Null. Der andere hat Hebelarm $d$, also hat das Gesamtmoment die Stärke $Fd$.

Durch den Beweis für das Gleichgewicht zwischen starren Körpern wird das Moment des resultierenden vom Gesamtmoment abgezogen, indem der Bezugspunkt geändert wird. Das Ergebnis des Paares ist daher unabhängig vom Bezugspunkt.
:::
::::

::grafico{assi=0 uguale=1 linee="-2,-2 -2,2;2,-2 2,2" vettori="-2,0,-2,1.6,F;2,0,2,-1.6,F" etichette="0,0.2,d" xmin=-3 xmax=3 ymin=-2.4 ymax=2.4 titolo="Entgegengesetzte senkrechte Kräfte im Abstand d. Beide drehen den Körper um den Mittelpunkt im Uhrzeigersinn"}

:::esempio{titolo="Kräftepaare mit unterschiedlichem Drehsinn addieren"}
Das erste Drehmoment besteht aus vertikalen Kräften des Betrags $35\,\mathrm N$, die $0{,}40\,\mathrm m$ entfernt sind. Die linke Kraft zeigt nach unten und die rechte nach oben, also ist der Moment gegen den Uhrzeigersinn und beträgt $+35\cdot0{,}40=+14\,\mathrm{N\,m}$. Ein zweites Paar Modulkräfte $20\,\mathrm N$ entfernt $0{,}30\,\mathrm m$ neigt dazu, im Uhrzeigersinn zu drehen. Sein Beitrag beträgt $-20\cdot0{,}30=-6\,\mathrm{N\,m}$. Jedes Paar hat null Ergebnis, so dass sie zusammen geben ein Null Ergebnis und einen Moment von $+14-6=+8\,\mathrm{N\,m}$. Ein drittes Stundenpaar von $8\,\mathrm{N\,m}$ würde den gesamten Moment absagen.

::grafico{assi=0 uguale=1 linee="0,0 .4,0;.7,0 1,0" vettori="0,0,0,-.28,35 N;.4,0,.4,.28,35 N;.7,0,.7,.16,20 N;1,0,1,-.16,20 N" etichette=".2,.07,0,40 m;.85,-.08,0,30 m" xmin=-.13 xmax=1.14 ymin=-.37 ymax=.36 titolo="Links wirkt ein Kräftepaar gegen den Uhrzeigersinn, rechts eines im Uhrzeigersinn. Die Drehmomente werden mit ihren Vorzeichen addiert."}
:::

## Balken auf zwei Stützen

:::osservazione{#travi titolo="Auflagerkräfte berechnen"}
Eine **Stütze** ist eine Stütze, auf der der Balken gelegt wird und die ihn mit einer vertikalen Reaktion nach oben schiebt. Die Reaktionen von zwei Stützen A und B sind mit $R_A$ und $R_B$ gekennzeichnet.

Bei einem horizontalen Träger der Länge $L$ zwischen zwei Stützen ergibt ein einziges Gewicht $P$ im Abstand $a$ von A eine Reaktion $R_B=\dfrac{Pa}{L}$ am anderen Stützen, wenn das Gewicht des Strahls vernachlässigbar ist. Die Formel folgt aus Momenten etwa A, die $R_A$ eliminieren, weil $R_A$ bei A wirkt und einen Drehmoment null-Arm hat. Das Gewicht $P$ hat Arm $a$ und ein Moment im Uhrzeigersinn, die Reaktion $R_B$ hat Arm $L$ und ein Moment im Uhrzeigersinn. Die Summe der Momente ist Null, also
$$
R_BL-Pa=0,\qquad R_B=\frac{Pa}{L}.
$$
Vertikale Balance $R_A+R_B-P=0$ gibt dann $R_A=P-R_B$.

Für $L=4\,\mathrm m$, $a=1\,\mathrm m$ und $P=100\,\mathrm N$ finden wir
$$
R_B=\frac{100\,\mathrm N\cdot1\,\mathrm m}{4\,\mathrm m}=25\,\mathrm N,\qquad
R_A=100\,\mathrm N-25\,\mathrm N=75\,\mathrm N.
$$
Wenn der Strahl sein eigenes Gewicht hat, wird er als vertikale Kraft in seinem **Schwerpunkt**, dem Punkt, an dem das Gewicht eines Körpers als wirkend betrachtet wird, hinzugefügt. Ein Balken ist **gleichförmig**, wenn es aus dem gleichen Material besteht und die gleiche Dicke in jedem Abschnitt hat. Sein Schwerpunkt liegt dann am Mittelpunkt. Mit einem homogenen Balkengewicht von $40\,\mathrm N$ werden zu jeder Reaktion $20\,\mathrm N$ hinzugefügt, da das Eigengewicht in der Mitte wirkt. Die Reaktionen werden zu $R_B=45\,\mathrm N$ und $R_A=95\,\mathrm N$.

Das gleiche Ergebnis wird mit Momenten um B, die $R_A\cdot4=100\cdot3+40\cdot2=380$ in Newtonmetern, also $R_A=95\,\mathrm N$, überprüft.
:::

:::esempio{titolo="Abheben von einem Auflager bei überhängender Last"}
Eine Last ist **a Überhang**, wenn sie auf einen Abschnitt des Balkens aufgebracht wird, der über eine Stütze hinausragt. Eine **einfache Unterstützung** schiebt nur nach oben, weil der Balken darauf gelegt ist, ohne befestigt zu werden.

Die Stützen A und B sind $3\,\mathrm m$ voneinander getrennt. Ein vernachlässigbares Balkengewicht streckt sich nach rechts um B. Eine Last von $90\,\mathrm N$ ist bei $4\,\mathrm m$ von A, also $1\,\mathrm m$ über B. Momente zu nehmen, die etwa A erfordern $3R_B=90\cdot4$, also $R_B=\dfrac{360}{3}\,\mathrm N=120\,\mathrm N$. Vertikale Balance würde $R_A=90-120=-30\,\mathrm N$ geben. A würde eine Abwärtskraft benötigen, die eine einfache Stütze nicht ausübt, so hebt der Strahl A ab und dreht sich um B.

Ein **Gegengewicht** ist ein zusätzliches Gewicht, um ein anderes auszugleichen. Mit einem Gegengewicht von $60\,\mathrm N$ zu $0{,}50\,\mathrm m$ von A wird in den Momenten im Vergleich zu A der Begriff $60\cdot0{,}50$ hinzugefügt und das Gesamtgewicht wird $90\,\mathrm N+60\,\mathrm N=150\,\mathrm N$. Das ist es wert
$$
R_B=\frac{90\cdot4+60\cdot0{,}50}{3}\,\mathrm N=130\,\mathrm N,\qquad
R_A=150\,\mathrm N-130\,\mathrm N=20\,\mathrm N.
$$
Beide Reaktionen zeigen nun nach oben, so dass die Stützen sie liefern können.

Eine unabhängige Kontrolle besteht darin, Momente in B zu machen, von denen $R_A$ ist $3\,\mathrm m$ links, die Last $1\,\mathrm m$ rechts und das Gegengewicht $2{,}50\,\mathrm m$ links. Sie erhalten die Summe $-20\cdot3-90\cdot1+60\cdot2{,}50=-60-90+150=0$ in newton Metern.

::grafico{assi=0 uguale=1 linee="-.25,0 4.32,0;-.16,-.28 0,0 .16,-.28 -.16,-.28;2.84,-.28 3,0 3.16,-.28 2.84,-.28" vettori=".5,0,.5,-.56,60 N;4,0,4,-.84,90 N" punti="0,0,pieno,A;3,0,pieno,B" etichette=".62,.24,0,50 m;2.75,.24,3 m;4.05,.24,4 m" xmin=-.55 xmax=4.7 ymin=-1.07 ymax=.55 titolo="Mit dem Gegengewicht von 60 N können beide Auflager die Last jenseits von B tragen"}
:::

## Schwerpunkt

:::definizione{#baricentro titolo="Lage der resultierenden Gewichtskraft"}
Jeder Teil eines Körpers hat sein eigenes Gewicht. Das **Schwerkraftzentrum** $G$ ist der Punkt, an dem das Gesamtgewicht angewendet wird, um den gleichen Moment wie alle Gewichte der Teile zu erhalten.

Das Gewicht einer Masse $m$ beträgt $P=mg$. Masse wird in Kilogramm gemessen, Symbol $\mathrm{kg}$. Buchstabe $g$ gibt das Gewicht jedes Kilogramms an und gilt auf der Erdoberfläche etwa $9{,}8\,\mathrm{N/kg}$. Das Gravitationsfeld ist *einheitlich*, wenn $g$ an jedem Punkt des Körpers gleich ist. Das **Zentrum der Masse** ist der Punkt, dessen Position das Mittel der Positionen der Massen ist, wobei jede Position im Verhältnis zu ihrer Masse zählt. In einem einheitlichen Feld fällt der Schwerpunkt mit dem Schwerpunkt zusammen.

Eine Masse von $1\,\mathrm{kg}$ ist in $x=0$ und einer von $3\,\mathrm{kg}$ in $x=4\,\mathrm m$ festgelegt. Die Koordinaten des Schwerpunkts werden durch Multiplikation jeder Masse mit ihrer Position, durch Zugabe der Produkte und durch Division der Gesamtmasse gefunden.
$$
x_G=\frac{1\,\mathrm{kg}\cdot0\,\mathrm m+3\,\mathrm{kg}\cdot4\,\mathrm m}{1\,\mathrm{kg}+3\,\mathrm{kg}}=\frac{12\,\mathrm{kg\,m}}{4\,\mathrm{kg}}=3\,\mathrm m.
$$
Der Schwerpunkt ist näher an der größeren Masse.

Mit Buchstaben sind die Massen $m_1,m_2,\dots$ nummeriert und ihre Positionen $x_1,x_2,\dots$ Das Symbol $m_i$ bezeichnet eine dieser Massen und $x_i$ ihre Position. Für Massen $m_i$, die entlang einer Geraden an Positionen $x_i$ befestigt sind, beträgt die Koordinaten des Schwerpunkts $x_G=\dfrac{\sum m_i x_i}{\sum m_i}$. Ein auf diese Weise berechneter Mittelwert wird als **gewogener Mittelwert** bezeichnet.

Die Formel folgt, indem das Gesamtgewicht bei $x_G$ den gleichen Moment wie die Summe der einzelnen Gewichte haben muss. Für zwei Massen, mit Momenten über den Ursprung,
$$
(m_1+m_2)\,g\,x_G=m_1g\,x_1+m_2g\,x_2.
$$
Der Faktor $g$ storniert, weil er jeden Term multipliziert. Die Formel ist durch $m_1+m_2$ zu teilen.

Der Mittelpunkt ist der Schwerpunkt einer gleichmäßigen Stange mit konstantem Querschnitt, d.h. mit der gleichen Dicke an jedem Punkt, durch Symmetrie. Auf jeder Strecke links vom Mittelpunkt entspricht ein gleich rechts. Das Hinzufügen einer Masse rechts vom ursprünglichen Schwerpunkt verschiebt das gewichtete Mittel nach rechts. Die neue Position liegt zwischen der alten Position und der der hinzugefügten Masse.
:::

:::esempio{titolo="Den Schwerpunkt in die Mitte zurückverlagern"}
Eine homogene Masse von $3\,\mathrm{kg}$ beträgt $x=0$ bis $x=2\,\mathrm m$. Sein Schwerpunkt liegt im Mittelpunkt, $1\,\mathrm m$. In der Berechnung zählt die Stange daher $3\,\mathrm{kg}$ bei $x=1\,\mathrm m$. Mit $1\,\mathrm{kg}$ am rechten Ende, bei $x=2\,\mathrm m$, ergibt sich
$$
x_G=\frac{3\cdot1+1\cdot2}{3+1}\,\mathrm m=1{,}25\,\mathrm m.
$$
Die Verschiebung beträgt $1{,}25\,\mathrm m-1\,\mathrm m=0{,}25\,\mathrm m=25\,\mathrm{cm}$ (Zentimeter) in Richtung der zugesetzten Masse.

Um den Schwerpunkt auf $x=1\,\mathrm m$ zurückzubringen, kann eine Masse bei $x=0$ hinzugefügt werden. Etwa um den Mittelpunkt, das Gewicht der Stange hat null Hebelarm und die beiden zusätzlichen Gewichte haben gleiche Arme von $1\,\mathrm m$ auf gegenüberliegenden Seiten. Ihre Momente sind entgegengesetzt und stornieren, wenn die beiden Gewichte gleich sind. Aus diesem Grund ist für die Bilanz noch ein weiterer $1\,\mathrm{kg}$ erforderlich. Das gleiche Ergebnis ergibt sich durch die Einstellung des gewichteten Mittelwertes in Höhe seines Anfangswertes. Tatsächlich gilt $\dfrac{1\cdot0+3\cdot1+1\cdot2}{1+3+1}\,\mathrm m=\dfrac55\,\mathrm m=1\,\mathrm m$.

Im Diagramm $P_a$ ist das Gewicht der Stange, die am Mittelpunkt $C$ aufgetragen wird, und $P_m$ ist das Gewicht der Masse, die bei $B$ hinzugefügt wird.

::grafico{assi=0 uguale=1 linee="-.12,0 2.12,0" vettori="1,0,1,-.45,P_a;2,0,2,-.15" punti="0,0,pieno,O;1,0,pieno,C;1.25,0,pieno,G;2,0,pieno,B" etichette=".94,.24,1 m;1.35,-.26,1,25 m;2,.22,2 m;2.07,-.19,P_m" xmin=-.25 xmax=2.43 ymin=-.6 ymax=.42 titolo="Vor dem Anbringen des Gegengewichts liegt G zwischen dem Stabmittelpunkt C und der Zusatzmasse in B"}
:::

## Stabilität und Kippen

:::teorema{#stabilita titolo="Die Senkrechte durch den Schwerpunkt"}
Die **Stützbasis** ist der Teil der Oberfläche, der von den Punkten begrenzt wird, an denen ein Körper sie berührt. Für eine Box ist es die untere Seite. Die *vertikale durch den Schwerpunkt* ist die vertikale Linie durch diesen Punkt, d.h. die Gerade der Wirkung des Gewichts.

Mit nur dem Gewicht und den Reaktionen einer horizontalen Stütze erfordert Gleichgewicht die vertikale durch den Schwerpunkt, um die Stütze zu erfüllen. Wenn es die Kante erreicht, ist das System an seiner **Schwelle**, der begrenzende Fall zwischen Gleichgewicht und Kippen. Wenn es über den Rand liegt, hat das Gewicht einen Moment, der dazu neigt, den Körper über den Rand zu kippen, das heißt, die Kante der Basis, um die sich der Körper dreht.

Ein horizontaler Schub $F$ in Höhe $h$ ist $Fh$ im Vergleich zur Kantenspitze, zu der der Körper neigen zu drehen. Der Arm ist $h$, weil der Schub horizontal ist und seine Gerade in Höhe $h$ über der Kante verläuft, die auf der Oberfläche liegt. Wenn das Gewicht $P$ ist und seine Wirkungslinie $b$ von diesem Rand entfernt ist, hat das Gewicht Moment $Pb$ in der entgegengesetzten Richtung, die den Körper auf seiner Basis hält. Die Schwelle beträgt $Fh=Pb$.

Reibung muss auch ausreichen, um vor dieser Schwelle zu verhindern, dass es gleitet. Die **Haftreibung** ist die Kraft, mit der die Ebene gegen die Strömung eines festen Körpers ist. Sein Maximalwert ist das Produkt des Koeffizienten der Haftreibung und der vertikalen Reaktion der Oberfläche, wie im Kapitel über Kräfte.
:::

:::esempio{titolo="Gleiten und Kippen vergleichen"}
Eine $200\,\mathrm N$-Packung ist horizontal. Die vertikale Schwerpunktlage ist $0{,}20\,\mathrm m$ von der Kippkante entfernt. Ein horizontaler Schub bei $0{,}80\,\mathrm m$ Höhe erreicht die Kreisverkehrsschwelle von $Fh=Pb$, bis
$$
F_{\mathrm{rib}}=\frac{200\cdot0{,}20}{0{,}80}\,\mathrm N=50\,\mathrm N.
$$
Das Subskript "Rib" verkürzt das italienische *ribaltamento*, Kippen.

Vor der Bewegung ist die vertikale Reaktion $200\,\mathrm N$, weil sie das Gewicht ausgleicht. Haftreibungskoeffizient $0{,}20$ Die maximale Reibung ist $0{,}20\cdot200\,\mathrm N=40\,\mathrm N$. Mit dem langsamen Schub steigt es bis $40\,\mathrm N$ vor $50\,\mathrm N$ an, so dass die Box beginnt zu rutschen. Mit Koeffizient $0{,}40$ steigt die Schiebeschwelle auf $0{,}40\cdot200\,\mathrm N=80\,\mathrm N$. Da $50\,\mathrm N$ weniger als $80\,\mathrm N$ ist, wird zuerst die Kippschwelle erreicht und die Box kippt um. Die Momentengleichung identifiziert die mögliche Rotation, während Reibung bestimmt, ob der Kasten lange genug ruht, um ihn zu erreichen.

Im Diagramm ist die Kurve $F=\dfrac{40}{h}$ der Kippschub, da die Höhe $h$ variiert, und die beiden horizontalen Geraden sind die Gleitschwellen.

::grafico{f="40/x;40;80" legenda="ribaltamento;attrito 0,20;attrito 0,40" punti=".8,50,pieno,R;.8,40,pieno,S;.8,80,pieno,T" xmin=.45 xmax=1.1 ymin=30 ymax=96 nomi="h (m),F (N)" titolo="Bei 0,80 m liegt die Kippgrenze zwischen den beiden Gleitgrenzen"}
:::

:::osservazione{titolo="Wenn die Auflagefläche geneigt wird"}
Eine schiefe Ebene ist eine Ebene, die einen Winkel $\theta$ mit der Horizontalen bildet. Die Seite *abwärts* ist die untere Seite. Für einen Kasten auf einer Steigung wird $h$ senkrecht zur Basis, von der Ebene zum Schwerpunkt und $b$ entlang der Ebene, von der senkrechten Projektion des Schwerpunkts zum Abwärtsrand gemessen. Die **senkrechte Projektion** des Schwerpunkts ist der Punkt des Bodens, der durch die Bewegung von ihm im rechten Winkel zur Ebene erreicht wird.

Das Gewicht bleibt vertikal, wenn also die Ebene um $\theta$ geneigt ist, trifft die Vertikale durch den Schwerpunkt auf die Basis weiter bergab als die Projektion. Der Schwerpunkt, seine Projektion und der Punkt, an dem die Vertikale auf die Basis trifft, bilden ein rechtwinkliges Dreieck. Eine der kürzeren Seiten ist $h$. Der Winkel im Schwerpunkt, zwischen dem senkrechten zur Ebene und der Vertikalen, entspricht $\theta$. Der **Tangent** eines Winkels, geschrieben $\tan\theta$, ist das Verhältnis der Seite, die den Winkel zur anderen kürzeren Seite zeigt. Die Seite, die $\theta$, d.h. der Abstand zwischen der Projektion und dem Punkt, an dem die Vertikale auf die Basis trifft, hat daher Länge $h\tan\theta$.

Der Körper ist an seiner Schwelle, wenn dieser Abstand $b$ beträgt, weil die Vertikale dann die Kante erreicht, so dass die Kippschwelle $h\tan\theta=b$ ist. Mit $h=0{,}30\,\mathrm m$ und $b=0{,}15\,\mathrm m$ die Schwelle erfordert
$$
\tan\theta=\frac{b}{h}=\frac{0{,}15}{0{,}30}=0{,}50,
$$
der einem Winkel von etwa $27^\circ$ entspricht.

Auf einer Steigung beginnt das Gleiten, wenn $\tan\theta$ den Koeffizienten der Haftreibung erreicht, weil $\tan\theta$ das Verhältnis des Gewichtsteils parallel zur Ebene zum senkrechten Teil ist. Eine Haftreibung mit einem Koeffizienten von weniger als $0{,}50$ würde den Schiebevorgang zuerst beginnen.
:::
