---
titolo: "Kreislinie, Kreisfläche und Vielecke"
sommario: "Sehnen, Winkel, Tangenten, regelmäßige Vielecke, Kreisbögen und Flächen mit Beweisen und Umkehraufgaben."
---

## Kreislinie und Kreisfläche

:::definizione{#definizione titolo="Die Rolle des Abstands vom Mittelpunkt"}

Wir legen einen Punkt $O$ als **Mittelpunkt** und eine Länge $r>0$ als **Radius** fest. Die **Kreislinie** besteht aus allen Punkten $P$, die vom Mittelpunkt genau den Abstand $r$ haben, für die also $OP=r$ gilt. Die **Kreisscheibe** ist der von der Kreislinie eingeschlossene Teil der Ebene einschließlich des Randes. Sie besteht also aus allen Punkten, für die $OP\le r$ gilt.

In Bezug auf den Kreis ist ein Punkt $P$ in einer dieser drei Positionen.

- Es ist **inside** wenn $OP<r$.
- Sie liegt **auf dem Kreis**, wenn $OP=r$.
- Es ist **außerhalb**, wenn $OP>r$.

Mit $r=6$ cm ist zum Beispiel ein Punkt $5$ cm von der Mitte entfernt, ein Punkt $6$ cm entfernt liegt auf dem Kreis, und ein Punkt $7$ cm entfernt ist draußen. Der Punkt $6$ cm entfernt gehört sowohl zum Kreis als auch zur Scheibe. In diesem Kapitel berechnen wir die Länge des Kreises, seinen Umfang und den Bereich der Scheibe.

Die Strecken, die das Zentrum zu einem Punkt auf dem Kreis verbinden, werden auch Radien genannt; sie alle messen $r$. Ein **cord** ist eine Strecke, das zwei verschiedene Punkte des Umfanges verbindet. Eine Sehne, das durch die Mitte geht, ist ein **Durchmesser** und misst $2r$, denn das Zentrum liegt zwischen seinen beiden Extremen und jede Hälfte ist ein Radius. Die Endpunkte eines Sehnes spalten den Kreis in zwei **arcs**, das heißt zwei Teile des Kreises. Wenn die beiden Teile unterschiedlich sind, wird der kürzere der kleinere Bogen genannt und der längere der große Bogen. Ein Durchmesser teilt den Umfang in zwei gleiche Bogen, die genannt werden **Halbzirkulation**.

In der Abbildung $AB$ ist ein Durchmesser und $OP$ ist ein Radius. Punkt $Q$ ist innen und Punkt $S$ ist draußen.

::grafico{assi=0 uguale=1 xmin=-4.1 xmax=4.5 ymin=-3.75 ymax=3.75 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 3,0;0,0 0,-3" punti="0,0;-3,0;3,0;0,-3;1,1.2;3.55,1.4" etichette="-0.28,0.36,O;-3.32,-0.25,A;3.34,-0.26,B;0,-3.43,P;1.25,1.5,Q;3.76,1.7,S" titolo="$P$ liegt auf dem Kreis, $Q$ innerhalb und $S$ außerhalb"}

:::

## Sehnen und Abstände

::::teorema{#corde titolo="Das Lot vom Mittelpunkt"}

Von der Mitte $O$ ziehen Sie die senkrechte zur Geraden durch eine Sehne $AB$, das heißt, die Linie, die sie im rechten Winkel trifft. Der Punkt $H$, wo er auf diese Linie trifft, wird als **Fuß**der Senkrechten bezeichnet, und die Länge $d=OH$ ist die**Distanz** der Sehne von der Mitte.

Der Fuß $H$ ist der **Mittelpunkt** der Sehne, also $AH=HB$. Wenn $0\le d<r$, die Sehne hat Länge

$$
AB=2\sqrt{r^2-d^2}.
$$

In der Abbildung $r=5$, $d=3$, und die Hälfte Sehne $AH$ misst $\sqrt{5^2-3^2}=\sqrt{16}=4$, so $AB=8$.

:::dimostrazione

Der Beweis verwendet das **Pythagorastheorem**. In einem rechtwinkligen Dreieck wird die Seite gegenüber dem rechten Winkel als Hypotenuse bezeichnet und die anderen beiden Seiten als Katheten. Das Quadrat der Hypotenuse entspricht der Summe der Quadrate der Katheten.

Wenn die Sehne durch $O$ geht, ist der Fuß $H=O$ und die Sehne hat einen Durchmesser, also $AB=2r$. Die Formel gibt den gleichen Wert, weil $d=0$ $2\sqrt{r^2}=2r$ ergibt.

In den anderen Fällen haben Dreiecke $OHA$ und $OHB$ einen rechten Winkel bei $H$. Ihre Hypotenusen sind die Radien $OA$ und $OB$. Bei dem Satz des Pythagoras

$$
\begin{aligned}
AH^2&=OA^2-OH^2=r^2-d^2,\\[6pt]
BH^2&=OB^2-OH^2=r^2-d^2.
\end{aligned}
$$

Die beiden rechten Seiten sind gleich, also $AH=BH=\sqrt{r^2-d^2}$. Punkt $H$ liegt auf Gerade $AB$ im gleichen Abstand von $A$ und von $B$, daher ist es der Mittelpunkt der Sehne. Dann $AB=2AH=2\sqrt{r^2-d^2}$.

Das ist auch umgekehrt. $H$ sei der Mittelpunkt eines Sehnes, der nicht durch $O$ hindurchgeht. Die Dreiecke $OHA$ und $OHB$ haben $OA=OB$ (radii), $AH=HB$ ($H$ ist der Mittelpunkt) und die Seite $OH$ gemeinsam. Zwei Dreiecke, deren drei Seiten jeweils kongruent sind, d.h. gleich lang sind, kongruent, d.h. sie können überlagert werden (Seiten-Seiten-Kriterium). Die Winkel $\widehat{OHA}$ und $\widehat{OHB}$ sind also gleich. Zusammen bilden diese beiden Winkel einen geraden Winkel, der $180^\circ$ misst, daher sind jeweils $90^\circ$ und $OH$ senkrecht zum Sehne.

:::

::grafico{assi=0 uguale=1 xmin=-5.7 xmax=5.7 ymin=-5.5 ymax=5.7 curve="5*cos(t),5*sin(t),0.000000000000,6.283185307180" linee="-4,3 4,3;0,0 0,3;0,0 4,3;0,2.7 0.3,2.7 0.3,3" punti="0,0;-4,3;4,3;0,3" etichette="-0.42,-0.32,O;-4.24,3.42,A;4.25,3.42,B;0,3.43,H;2.16,1.35,5;-0.38,1.44,3;2.05,3.4,4" titolo="Radius, Abstand $OH$ und halbe Sehne bilden ein rechtwinkliges Dreieck"}

::::

:::esempio{titolo="Die Formel auch rückwärts lesen"}

Die Formel verbindet drei Längen: Radius, Abstand von der Mitte und Sehne. Zwei von ihnen zu kennen gibt das dritte.

Im gleichen Kreis ist der Radius $r$ fixiert. Zwei Sehnen gleicher Länge haben daher den gleichen Abstand zur Mitte. Wenn der Abstand $d$ steigt, sinkt die Zahl $r^2-d^2$ unter der Quadratwurzel, so dass die Sehne kürzer ist. Der längste Sehne ist der Durchmesser, der $d=0$ hat. Bei $d=r$ berührt die Gerade den Kreis nur an einem Punkt, so dass die beiden Endpunkte der Sehne zusammenfallen und es keine Sehne mehr gibt.

Ein $16$ cm langes Seil befindet sich in einem Radius von $10$ cm. Wir suchen nach seiner Entfernung vom Zentrum. Das rechtwinklige Dreieck hat den Radius als Hypotenuse und die Hälfte der Sehne als Bein:

$$
\begin{aligned}
AH&=\frac{16}{2}=8\,\mathrm{cm},\\[6pt]
d&=\sqrt{10^2-8^2}=\sqrt{100-64}=\sqrt{36}=6\,\mathrm{cm}.
\end{aligned}
$$

:::

:::attenzione

Die Kathete des rechtwinkligen Dreiecks ist halb so groß wie der Sehne. Mit dem gesamten $16$ cm Sehne würde $10^2-16^2=100-256=-156$ geben, eine negative Zahl unter der Quadratwurzel, die keine Länge überhaupt gibt.

:::

## Winkel über einem Kreisbogen

::::teorema{#angoli titolo="Mittelpunkts- und Umfangswinkel"}

Ein **Eck in der Mitte** hat den Eckpunkt in der Mitte $O$ und die Seiten entlang zwei Strahlen. Der Teil der Scheibe zwischen den beiden Radien wird als **Kreisabschnitt** bezeichnet, und seine gekrümmte Grenze ist ein Bogen. Definitionsgemäß ist das Maß des Bogens das Maß des entsprechenden Zentralwinkels. Der Bogen kann auch größer als ein Halbkreis sein. In diesem Fall ist der Zentralwinkel größer $180^\circ$ und wird **reflex** genannt.

Ein **eingeschriebener Winkel** hat seinen Scheitel $C$ auf dem Kreis, und seine beiden Seiten treffen den Kreis wieder an zwei verschiedenen Punkten $A$ und $B$. Der Winkel soll **Intercept** den Bogen zwischen $A$ und $B$, der nicht $C$ enthält (oder von diesem Bogen subtendiert werden soll).

Der eingeschriebene Winkel $\widehat{ACB}$ misst den halben Zentralwinkel auf demselben Bogen:

$$
\widehat{ACB}=\frac{\widehat{AOB}}{2}.
$$

Ein Bogen von $100^\circ$ gibt beispielsweise einen eingeschriebenen Winkel von $\dfrac{100^\circ}{2}=50^\circ$ an. Umgekehrt, ein eingeschriebener Winkel von $20^\circ$ fängt einen Bogen von $2\cdot20^\circ=40^\circ$. Die beiden Endpunkte eines Sehnes bestimmen zwei Bogen unterschiedlicher Maßen, so dass derselbe Sehne zwei verschiedene eingeschriebene Winkel ergeben kann.

:::dimostrazione

Zeichnen Sie den Durchmesser ab $C$ und nennen Sie seinen anderen Endpunkt $D$. Es gibt drei Fälle, abhängig von der Position des Durchmessers $CD$ relativ zum Winkel.

*Erstes Gehäuse: Eine Seite des Winkels liegt auf dem Durchmesser* (erste Abbildung). Rufen Sie $A$ den Endpunkt der anderen Seite auf. Dreieck $OCA$ ist Isoskelen, das heißt, es hat zwei gleiche Seiten, weil $OC$ und $OA$ Radien sind. In einem Isoskelendreieck sind die Grundwinkel gleich, also $\widehat{CAO}=\widehat{OCA}=\widehat{ACD}$. Der Winkel $\widehat{AOD}$ ist ein **Außenwinkel** des Dreiecks, d. h. der Winkel, der auf einer Seite und der Verlängerung der benachbarten Seite gebildet wird. Der äußere Winkel des Dreiecks entspricht der Summe der zwei nicht-angrenzenden inneren Winkel, daher

$$
\widehat{AOD}=\widehat{OCA}+\widehat{CAO}=2\,\widehat{ACD}.
$$

Der Zentralwinkel ist somit doppelt so groß wie der eingeschriebene Winkel.

*Zweites Gehäuse: Der Durchmesser liegt im Winkel* (zweite Abbildung). Durchmesser $CD$ teilt $\widehat{ACB}$ in die beiden Winkel $\widehat{ACD}$ und $\widehat{DCB}$ und teilt den abgefangenen Bogen an Punkt $D$ auch in zwei Bögen auf. Im ersten Fall misst jeder der beiden Bögen den doppelten Winkel. Hinzu kommt, dass der gesamte Bogen zweimal $\widehat{ACD}+\widehat{DCB}=\widehat{ACB}$ misst.

*Drittes Gehäuse: Der Durchmesser liegt außerhalb des Winkels* (dritte Abbildung). Winkel $\widehat{ACB}$ ist der Unterschied zwischen $\widehat{ACD}$ und $\widehat{BCD}$, je größer minus der kleinere. Der abgefangene Bogen ist auch der Unterschied zwischen den beiden Bögen, die nicht $C$ enthalten, weil einer im anderen liegt. Im ersten Fall ist jeder Bogen doppelt so groß wie sein Winkel, so dass die Differenz der Bögen auch doppelt so groß ist wie die Differenz der Winkel.

:::

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-3.6 ymax=3.65 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 3,0;-3,0 1.5,2.598076 0,0" punti="-3,0;0,0;3,0;1.5,2.598076" etichette="-3.35,-0.28,C;0,-0.39,O;3.32,-0.28,D;1.67,2.89,A" titolo="Liegt ein Schenkel auf dem Durchmesser, nutzt man den Außenwinkel in $O$"}

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-3.8 ymax=3.6 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 1.5,2.598076; -3,0 0,-3;0,0 1.5,2.598076;0,0 0,-3" segmenti="-3,0,3,0" punti="-3,0;0,0;3,0;1.5,2.598076;0,-3" etichette="-3.36,-0.22,C;0.29,-0.28,O;3.35,-0.24,D;1.71,2.91,A;0,-3.39,B" titolo="Der Durchmesser liegt im Winkel und teilt den zugehörigen Bogen in zwei Teile"}

::grafico{assi=0 uguale=1 xmin=-3.8 xmax=3.8 ymin=-3.6 ymax=3.6 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-3,0 1.5,2.598076;-3,0 -1.5,2.598076;1.5,2.598076 0,0 -1.5,2.598076" segmenti="-3,0,3,0" punti="-3,0;0,0;3,0;1.5,2.598076;-1.5,2.598076" etichette="-3.34,-0.27,C;0,-0.4,O;3.3,-0.25,D;1.63,2.93,A;-1.65,2.93,B" titolo="Der Durchmesser liegt außerhalb des Winkels. Man zieht zwei Winkelmaße voneinander ab"}

::::

:::esempio{titolo="Dieselbe Sehne von verschiedenen Seiten aus"}

Chord $AB$ teilt den Kreis in einen kleinen Bogen von $90^\circ$ und einen großen Bogen von $360^\circ-90^\circ=270^\circ$. In der Abbildung $C$ liegt der große Kreisbogen und $D$ der Nebenbogen. Jeder Winkel fängt den Bogen ab, der seinen Scheitelpunkt nicht enthält:

$$
\begin{aligned}
\widehat{ACB}&=\frac{90^\circ}{2}=45^\circ,\\[6pt]
\widehat{ADB}&=\frac{270^\circ}{2}=135^\circ.
\end{aligned}
$$

Die beiden Maße addieren sich zu $180^\circ$, weil die beiden Bögen zusammen den ganzen Kreis bilden. Wenn sich der Scheitelpunkt entlang desselben Bogens bewegt, bleibt der abgefangene Bogen gleich, so bleibt der eingeschriebene Winkel gleich.

::grafico{assi=0 uguale=1 xmin=-4.7 xmax=4.7 ymin=-4.45 ymax=4.82 curve="4*cos(t),4*sin(t),0.000000000000,6.283185307180" linee="4,0 0,4;-4,0 0,4;-4,0 4,0;4,0 2.828427,2.828427 0,4" punti="4,0;0,4;-4,0;2.828427,2.828427" etichette="4.31,-0.28,A;0,4.46,B;-4.32,-0.29,C;3.12,3.12,D" titolo="Von $C$ und $D$ aus sieht man unterschiedliche Bögen zur Sehne $AB$"}

:::

## Durchmesser und Sehnenvierecke

:::teorema{#semicirconferenza titolo="Der Umfangswinkel über dem Durchmesser ist ein rechter Winkel"}

Wenn $AB$ einen Durchmesser hat und $C$ einen anderen Punkt auf dem Kreis ist, ist Winkel $\widehat{ACB}$ ein **rechter Winkel**. Tatsächlich schneidet der Winkel einen Halbkreis ab, der $180^\circ$ misst, also misst er $\dfrac{180^\circ}{2}=90^\circ$.

Das umgekehrte Theorem ist auch wert. $A$, $B$, $C$ sind drei Punkte auf dem Kreis mit $\widehat{ACB}=90^\circ$. Der Bogen, der keine $C$ Maße enthält $2\cdot90^\circ=180^\circ$. Dann liegen Radien $OA$ und $OB$ auf derselben Linie, auf gegenüberliegenden Seiten $O$, also $AB$ ist ein Durchmesser.

In beide Richtungen müssen alle drei Punkte auf dem Kreis liegen. Der Kreis durch die drei Eckpunkte eines rechtwinkligen Dreiecks hat zum Beispiel den Durchmesser der Hypotenuse. Bei Katheten von $9$ cm und $12$ cm misst die Hypotenuse $\sqrt{9^2+12^2}=\sqrt{225}=15$ cm, der Radius also $\dfrac{15}{2}$ cm.

:::

::::teorema{#inscritti titolo="Gegenüberliegende Winkel eines Sehnenvierecks"}

Ein Polygon ist **in einem Umfang geschrieben**, wenn alle seine Eckpunkte auf dem Umfang stehen. Ein Viereck ist **konvex**, wenn jeder Winkel kleiner als $180^\circ$ ist. Zwei Winkel sind **zusätzlich**, wenn ihre Summe $180^\circ$ ist.

Wenn ein konvexes Viereck $ABCD$ in einen Kreis eingeschrieben ist, sind seine gegenüberliegenden Winkel zusätzlich:

$$
\begin{aligned}
\widehat{A}+\widehat{C}&=180^\circ,\\[6pt]
\widehat{B}+\widehat{D}&=180^\circ.
\end{aligned}
$$

Wenn beispielsweise ein Winkel $110^\circ$ misst, misst der entgegengesetzte Winkel $180^\circ-110^\circ=70^\circ$.

:::dimostrazione

Winkel $\widehat{ABC}$ und $\widehat{ADC}$ sind eingeschriebene Winkel, die die beiden Bögen mit den Endpunkten $A$ und $C$ abfangen. Der Winkel bei $B$ fängt den Bogen durch $D$ ab, der Winkel bei $D$ den Bogen durch $B$. Zusammen bilden die beiden Bögen den Kreis, so dass ihre Maße zu $360^\circ$ hinzukommen. Jeder Winkel ist halb so groß wie sein Bogen, daher ist die Summe der beiden Winkel $\dfrac{360^\circ}{2}=180^\circ$. Bei Sehne $BD$ an Stelle von $AC$ gilt die gleiche Argumentation für die Winkel bei $A$ und $C$.

:::

::grafico{assi=0 uguale=1 xmin=-4.65 xmax=4.65 ymin=-4.7 ymax=4.7 curve="4*cos(t),4*sin(t),0.000000000000,6.283185307180" linee="4.000000,0.000000 2.000000,3.464102 -3.064178,2.571150 -1.368081,-3.758770 4.000000,0.000000" segmenti="4.000000,0.000000,-3.064178,2.571150" punti="4.000000,0.000000;2.000000,3.464102;-3.064178,2.571150;-1.368081,-3.758770" etichette="4.29,-0.25,A;2.32,3.71,B;-3.37,2.81,C;-1.52,-4.13,D" titolo="Die Winkel in $B$ und $D$ gehören zu den beiden Bögen der Sehne $AC$"}

::::

:::esempio{titolo="Überprüfen, ob die Angaben zu einem Sehnenviereck passen"}

In einem Viereck $\widehat{ABC}=112^\circ$ und $\widehat{ADC}=71^\circ$. Die beiden Winkel sind gegenüberliegend und ihre Summe ist $112^\circ+71^\circ=183^\circ$, was nicht $180^\circ$ ist. Die Eigenschaft der gegensätzlichen Winkel gilt für *je* eingeschriebenes Viereck, so dass die vier Eckpunkte nicht alle auf einem Kreis liegen können.

In einem Rechteck sind die vier Winkel rechte Winkel und gegenüberliegende Winkel hinzufügen zu $90^\circ+90^\circ=180^\circ$. Das Zentrum des Kreises durch die vier Eckpunkte kann auch gefunden werden. Die beiden Diagonalen eines Rechtecks haben die gleiche Länge und sind an ihrem gemeinsamen Punkt $M$ gleich lang. $M$ ist daher eine halbe Diagonale von jedem Scheitel entfernt, und es ist das erforderliche Zentrum.

:::

## Tangenten und Berührungspunkt

::::teorema{#tangenti titolo="Abstand der Geraden und Rechtwinkligkeit"}

Eine Gerade ist **Tangens** zum Umfang, wenn es mit ihm *genau ein* gemeinsame Stelle, die sogenannte Kontakt- oder Tangentitätsstelle. $H$ sei der Fuß des Senkrechten vom Zentrum zur Geraden. Die Anzahl der gemeinsamen Punkte hängt von der Entfernung $OH$ der Geraden vom Zentrum ab.

- Wenn $OH<r$, die Gerade trifft den Kreis an zwei Punkten (eine **secant** Linie).
- Wenn $OH=r$, die Gerade hat nur einen gemeinsamen Punkt, $H$, und ist Tangente.
- Wenn $OH>r$, die Gerade hat keine gemeinsamen Punkte (eine **exterior** Linie).

Für die Tangente ist der Kontaktpunkt $T$ der Fuß $H$, also ist der Radius $OT$ **senkrecht** zur Tangente.

Mit $r=4$ cm haben die Geraden in den Entfernungen $2$ cm, $4$ cm und $6$ cm vom Zentrum $2$, $1$ und $0$ Punkte mit dem Kreis.

:::dimostrazione

$Q$ sei ein Punkt auf der Geraden. Triangle $OHQ$ hat einen rechten Winkel bei $H$, also durch das Pythagorean Theorem $OQ^2=OH^2+HQ^2$. Punkt $Q$ liegt auf dem Kreis, wenn $OQ=r$, d. h. wenn

$$
HQ^2=r^2-OH^2.
$$

- Wenn $OH<r$, die rechte Seite positiv ist und es zwei Punkte $Q$, eine auf jeder Seite von $H$, in Abstand $\sqrt{r^2-OH^2}$ gibt.
- Wenn $OH=r$, die rechte Seite ist Null, also $HQ=0$ und der einzige Punkt ist $Q=H$.
- Wenn $OH>r$, die rechte Seite negativ ist. Ein Quadrat ist nie negativ, also gibt es keinen gemeinsamen Punkt.

Das Argument gilt auch für eine Gerade durch die Mitte, die $OH=0$ hat.

:::

::grafico{assi=0 uguale=1 xmin=-4.5 xmax=4.5 ymin=-3.6 ymax=5.03 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="-4.1,1 4.1,1;-4.1,3 4.1,3;-4.1,4.22 4.1,4.22;0,2.76 0.24,2.76 0.24,3" segmenti="0,0,0,4.22" punti="0,0;-2.828427,1;2.828427,1;0,3" etichette="-0.34,-0.36,O;-3.88,1.32,s;-3.88,3.35,t;-3.88,4.55,e;0,3.37,T" titolo="$s$ hat zwei Schnittpunkte, $t$ ist Tangente und $e$ liegt außerhalb"}

::::

:::esempio{titolo="Die beiden Tangenten durch denselben Punkt"}

Die Anzahl der Tangenten durch einen Punkt $P$ hängt von der Position von $P$ ab.

- Zwei Tangenten passieren einen Außenpunkt $P$.
- Nur ein Tangentendurchläuft einen Punkt auf dem Kreis, der senkrecht zum Radius an diesem Punkt ist.
- Kein Tangenten passiert einen inneren Punkt.

Bei einer Außenstelle $P$ sind die Berührungspunkte $S$ und $T$ die Schnittpunkte des gegebenen Kreises, wobei der Kreis $OP$ als Durchmesser hat. An jedem gemeinsamen Punkt ist der Winkel am Durchmesser $OP$ ein rechter Winkel, so dass der Radius senkrecht zur Geraden ist, die sie zu $P$ verbindet. Die beiden Punkte sind symmetrisch gegenüber Zeile $OP$.

Dreiecke $OSP$ und $OTP$ haben rechte Winkel bei $S$ und $T$. Sie haben die gleiche Hypotenuse $OP$ und Katheten $OS$ und $OT$ gleich dem Radius. Durch den Pythagoreensatz sind die beiden **Tangentensegmente** gleich:

$$
PS=PT=\sqrt{OP^2-r^2}.
$$

Mit $OP=5$ und $r=3$ misst jedes Tangentesegment $\sqrt{25-9}=\sqrt{16}=4$. Der Abstand $OP$ geht vom Zentrum zum Außenpunkt und ist die Hypotenuse, weil sie gegenüber dem rechten Winkel liegt.

Das Tangente Strecke gibt auch den Radius an. Wenn $PT=12$ cm und $OP=13$ cm, dann

$$
OT^2=OP^2-PT^2=13^2-12^2=169-144=25,
$$

$r=5$ cm. Die beiden senkrechten Geraden sind $OT$ und $PT$, die sich am Berührungspunkt $T$ treffen. Die Gerade $OP$ durchquert die Mitte und unterscheidet sich von beiden Tangenten.

::grafico{assi=0 uguale=1 xmin=-3.6 xmax=5.8 ymin=-3.5 ymax=3.65 curve="3*cos(t),3*sin(t),0.000000000000,6.283185307180" linee="0,0 1.8,2.4 5,0 1.8,-2.4 0,0" segmenti="0,0,5,0" punti="0,0;5,0;1.8,2.4;1.8,-2.4" etichette="-0.34,-0.33,O;5.3,-0.32,P;1.96,2.73,T;1.93,-2.83,S" titolo="Die beiden Berührungspunkte liegen spiegelbildlich zur Geraden $OP$"}

:::

## Regelmäßige Vielecke und Inkreisradius

::::teorema{#poligoni titolo="Winkel, Radien und Flächeninhalt eines regelmäßigen Vielecks"}

Ein Polygon ist **regulär** wenn es*alle*Kongruente und *alle* kongruente innere Ecken hat. Beide Bedingungen sind gemeinsam erforderlich. Ein Steinbutt mit einem Winkel von $75^\circ$ hat die gleichen vier Seiten, aber seine Ecken messen $75^\circ$ und $105^\circ$, so ist es nicht regulär. Hier betrachten wir konvexe reguläre Polygone mit $n\ge3$ Seiten.

Jedes reguläre Polygon hat ein Zentrum $O$ mit diesen Eigenschaften.

- Die Eckpunkte liegen auf einem Kreis mit Mitte $O$, dem **Kreis**. Sein Radius $R$ ist die Strecke vom Zentrum bis zum Scheitel.
- Die Seiten sind tangent zu einem Kreis mit der Mitte $O$, der **incircle**.
- Das **apothem** $a$ ist das senkrechte Strecke von der Mitte zur Seite, das heißt der Abstand des Zentrums von einer Seite. Seine Länge entspricht dem Radius des Inkreises.

Die Winkel und die Fläche werden aus der Anzahl der Seiten $n$, dem **Perimeter** $p$ (die Summe der Seiten) und dem Apothem berechnet:

$$
\begin{aligned}
\text{Mittelpunktswinkel zwischen zwei benachbarten Ecken}&=\frac{360^\circ}{n},\\[6pt]
\text{Innenwinkel}&=180^\circ-\frac{360^\circ}{n},\\[6pt]
\text{Fläche}&=\frac{p\,a}{2}.
\end{aligned}
$$

Der **Außenwinkel** bei einem Winkel ist der Winkel, der, dem Innenwinkel hinzugefügt, $180^\circ$ ergibt. In einem regulären Polygon entspricht es $180^\circ$ minus dem Innenwinkel, also $\dfrac{360^\circ}{n}$. Die $n$ Außenwinkel sind somit um $n\cdot\dfrac{360^\circ}{n}=360^\circ$ erhöht. Tatsächlich, um die Grenze zu gehen, an jedem Scheitel dreht man sich um den äußeren Winkel und am Ende hat man eine volle Drehung gemacht. Zum Beispiel ist der Außenwinkel mit einem Innenwinkel von $156^\circ$ $180^\circ-156^\circ=24^\circ$ und es gibt $\dfrac{360^\circ}{24^\circ}=15$ Seiten.

Die Summe der Innenwinkel eines konvexen Polygons mit $n$ Seiten beträgt $(n-2)\cdot180^\circ$, weil die Diagonalen von einem Knoten es in $n-2$ Dreiecke aufteilten. Für $n=9$ ergibt dies $7\cdot180^\circ=1260^\circ$, und jeder Winkel des regulären Polygons misst $\dfrac{1260^\circ}{9}=140^\circ$.

:::dimostrazione

Eine **Drehung** der Mitte $O$ ist die Bewegung, die jeden Punkt der Ebene um $O$ in einem Winkel dreht. Eine Rotation ändert die Entfernungen nicht.

Betrachten wir die Bewegung, die eine Seite des Polygons auf die nächste Seite nimmt, mit der gleichen Richtung der Reise. Alle Seiten haben die gleiche Länge und die Drehung an jedem Knoten ist die gleiche. Die gleiche Bewegung nimmt also jede Seite auf die nächste Seite und das Polygon auf sich. Diese Bewegung ändert die Richtung der Seiten, also ist es eine Rotation, etwa ein Zentrum namens $O$.

Das Zentrum $O$ bleibt in der Rotation fixiert, die jeden Scheitelpunkt zum nächsten führt. $O$ hat also den gleichen Abstand von allen Eckpunkten und den gleichen Abstand von allen Seiten. Aus diesem Grund liegen die Eckpunkte auf einem Kreis mit Mitte $O$ und die Seiten sind tangent zu einem anderen Kreis mit Mitte $O$.

Wenn $O$ zu den Eckpunkten verbunden wird, ergeben sich $n$ gleich große gleichrangige Dreiecke. Ihre Winkel bei $O$ teilen den vollen Winkel, der $360^\circ$ misst, in $n$ gleiche Teile, so dass jeder $\dfrac{360^\circ}{n}$ misst. Jedes Dreieck hat zwei gleiche Grundwinkel, die zu $180^\circ-\dfrac{360^\circ}{n}$ hinzufügen. An jedem Scheitel des Polygons treffen zwei Grundwinkel aufeinander, einer aus jedem der beiden benachbarten Dreiecke. Ihre Summe entspricht der Summe der beiden Grundwinkel eines einzelnen Dreiecks, daher misst der Innenwinkel $180^\circ-\dfrac{360^\circ}{n}$.

Jedes Dreieck hat eine Seite $\ell$ als Basis und das Apothem $a$ als Höhe, so dass seine Fläche $\dfrac{\ell\,a}{2}$ ist. Die $n$ Bereiche werden hinzugefügt, die Basen addieren sich zum Perimeter, so dass die Fläche des Polygons $\dfrac{p\,a}{2}$ beträgt.

:::

::grafico{assi=0 uguale=1 xmin=-4.6 xmax=4.65 ymin=-4.55 ymax=4.65 curve="4*cos(t),4*sin(t),0.000000000000,6.283185307180;3.464101615*cos(t),3.464101615*sin(t),0.000000000000,6.283185307180" linee="4.000000,0.000000 2.000000,3.464102 -2.000000,3.464102 -4.000000,0.000000 -2.000000,-3.464102 2.000000,-3.464102 4.000000,0.000000;0,0 4,0;0,0 2,3.464102;0,0 3,1.732051" punti="0,0;4,0;2,3.464102;3,1.732051" etichette="-0.27,-0.35,O;4.32,-0.24,A;2.17,3.79,B;3.22,1.98,H;1.76,-0.31,R;1.33,1.03,a" titolo="$OA$ ist ein Umkreisradius und $OH$ der Abstand des Mittelpunkts von einer Seite"}

::::

:::esempio{titolo="Sechseck und Achteck"}

In einem regulären Sechseck ist der Zentralwinkel $\dfrac{360^\circ}{6}=60^\circ$. Jedes zentrale Isoskelen-Dreieck hat daher Grundwinkel, die zu $180^\circ-60^\circ=120^\circ$ addieren, d.h., $60^\circ$ jeder. Das Dreieck hat drei Winkel $60^\circ$ und ist gleichseitig, daher entspricht die Seite des Sechsecks dem Radius des Kreisumkreises.

Mit der Seite $8$ cm ist der Umfang $6\cdot8=48$ cm. Das Apothem ist eine Kathete des rechtwinkligen Dreiecks, das den Radius $8$ cm als Hypotenuse und eine halbe Seite, $4$ cm, wie die andere Kathete hat:

$$
a=\sqrt{8^2-4^2}=\sqrt{48}=4\sqrt3\,\mathrm{cm}.
$$

In einem regulären Achteck misst der Zentralwinkel $\dfrac{360^\circ}{8}=45^\circ$ und der Innenwinkel $180^\circ-45^\circ=135^\circ$. Der Außenwinkel ist $180^\circ-135^\circ=45^\circ$. Der Außenwinkel und der Zentralwinkel haben das gleiche Maß, aber sie sind unterschiedliche Winkel, weil der Zentralwinkel seinen Scheitelpunkt bei $O$ hat und der Außenwinkel seinen Scheitelpunkt bei einem Scheitelpunkt des Polygons.

:::

## Ein- und umbeschriebene Vielecke

:::osservazione{#circoscritti titolo="Eckpunkte auf der Kreislinie und tangentiale Seiten"}

Ein Polygon ist **in einem Umfang geschrieben**, wenn alle seine Eckpunkte auf dem Umfang stehen. Es ist **umschrieben** an einem Umfang, wenn alle seine Seiten tangential zum Umfang sind, der dann innerhalb des Polygons liegt. In einem regulären Polygon durchläuft der Kreis die Eckpunkte und der Kreis berührt die Seiten, so dass es sich um zwei verschiedene Kreise mit demselben Zentrum handelt. Auch ein Viereck mit verschiedenen Längen kann auf einen Umfang begrenzt werden.

In einem umschriebenen Viereck $ABCD$ sind die Summen der gegenüberliegenden Seiten gleich:

$$
AB+CD=BC+DA.
$$

Der Grund sind die Tangentensegmente. Von jedem Scheitelpunkt beginnen zwei gleich Tangente Strecken, die die Berührungspunkte der beiden Seiten erreichen, die diesen Scheitelpunkt verlassen. Rufen Sie $u$, $v$, $w$, $z$ ihre Längen ab $A$, $B$, $C$, $D$ an. Jede Seite besteht aus einem Strecke aus jedem ihrer beiden Endpunkte:

$$
\begin{aligned}
AB+CD&=(u+v)+(w+z)=u+v+w+z,\\[6pt]
BC+DA&=(v+w)+(z+u)=u+v+w+z.
\end{aligned}
$$

Zum Beispiel, wenn $AB=8$, $BC=6$, und $CD=5$, dann $DA=AB+CD-BC=8+5-6=7$.

::grafico{assi=0 uguale=1 xmin=-3.08 xmax=2.8 ymin=-2.66 ymax=3.72 curve="2*cos(t),2*sin(t),0.000000000000,6.283185307180" linee="2,-2 2,1.400415 -2.571150,3.064178 -1.678199,-2 2,-2" punti="2,-2;2,1.400415;-2.571150,3.064178;-1.678199,-2;2,0;0.684040,1.879385;-1.969616,-0.347296;0,-2" etichette="2.15,-2.36,A;2.31,1.58,B;-2.78,3.4,C;-1.8,-2.35,D" titolo="Der Berührungspunkt teilt jede Seite in zwei von den Eckpunkten ausgehende Strecken"}

:::

## Kreisumfang und Bogenlänge

:::teorema{#lunghezze titolo="Anteil einer vollen Umdrehung"}

Die Zahl $\pi$ (siehe "Griechische Pien") ist das Verhältnis zwischen der Länge eines Umfangs und seinem Durchmesser und ist etwa $3{,}14$ wert. Der Umfang ist daher

$$
C=2\pi r=\pi d,
$$

wobei $d=2r$ der Durchmesser ist. Mit $r=3$ cm bekommen wir zum Beispiel $C=6\pi$ cm. In exakten Ergebnissen wird $\pi$ so gehalten, wie es ist. Ein Rad, das ohne Rutschen rollt, rollt zu jeder Runde um die gleiche Länge wie sein Umfang.

Ein Bogen mit Zentralwinkel $\alpha$ ist der Bruch $\dfrac{\alpha}{360^\circ}$ des gesamten Kreises. Für $0<\alpha<360^\circ$ ist seine Länge

$$
\ell=\dfrac{\alpha}{360^\circ}\,2\pi r.
$$

Auf demselben Kreis haben gleich große Bogen gleiche Längen, weil eine Rotation um das Zentrum einen auf den anderen nimmt. Ein gegebener Bruch einer vollen Drehung entspricht also dem gleichen Bruch der Gesamtlänge. Mit $\alpha=60^\circ$ und $r=6$ cm ist der Bogen $\dfrac{60^\circ}{360^\circ}=\dfrac16$ des Kreises:

$$
\ell=\frac16\cdot2\pi\cdot6=2\pi\,\mathrm{cm}.
$$

Wenn ein eingeschriebener Winkel angegeben wird, wird sein Maß zuerst verdoppelt, um das Maß des Bogens zu finden.

Die Beziehung wird auch verwendet, um den Winkel zu finden. Ein Bogen von $5\pi$ cm liegt auf einem Kreis von Radius $10$ cm, dessen Länge $2\pi\cdot10=20\pi$ cm ist. Das Verhältnis zwischen den beiden Längen, gemessen in derselben Einheit, ist

$$
\frac{5\pi}{20\pi}=\frac14,
$$

so ist der Zentralwinkel $\dfrac14\cdot360^\circ=90^\circ$.

:::

## Flächeninhalte von Kreisen, Sektoren und Kreisringen

:::teorema{#aree titolo="Flächeninhalt und Rand des Kreissektors"}

Der Bereich der Scheibe mit Radius $r$ ist $\pi r^2$. Mit $r=3$ cm ist die Fläche zum Beispiel $9\pi$ cm$^2$. Die Fläche hängt vom Quadrat des Radius ab, wenn der Radius also verdoppelt wird, wird die Fläche $2^2=4$ mal so groß, während der Umfang verdoppelt.

Ein runder Bereich mit Winkel in der Mitte $\alpha$ ist der $\dfrac{\alpha}{360^\circ}$ Bruch des Kreises. Seine Grenze besteht aus dem Bogen $\ell$ und den beiden Radien. Für $0<\alpha<360^\circ$ sind sein Flächeninhalt und sein Umfang

$$
\begin{aligned}
A_{\mathrm{s}}&=\dfrac{\alpha}{360^\circ}\,\pi r^2,\\[6pt]
P_{\mathrm{s}}&=\ell+2r .
\end{aligned}
$$

Die Abbildung zeigt eine Viertelscheibe mit $r=4$ cm, das heißt $\alpha=90^\circ$ und $\dfrac14$ Bruch. Wir berechnen den Bogen, den Umfang, der Bogen $AB$ und die beiden Radien und den Bereich umfasst:

$$
\begin{aligned}
\ell&=\frac14\cdot2\pi\cdot4=2\pi\,\mathrm{cm},\\[6pt]
P_{\mathrm{s}}&=(2\pi+8)\,\mathrm{cm},\\[6pt]
A_{\mathrm{s}}&=\frac14\cdot\pi\cdot4^2=4\pi\,\mathrm{cm^2}.
\end{aligned}
$$

Die Bogen- und Flächenformeln enthalten den gleichen Bruch $\dfrac{\alpha}{360^\circ}$. Aus der Bogenformel $\dfrac{\alpha}{360^\circ}=\dfrac{\ell}{2\pi r}$ und, in die Fläche Formel substituierend,

$$
A_{\mathrm{s}}=\frac{\ell}{2\pi r}\cdot\pi r^2=\frac{r\ell}{2}.
$$

Mit einem Bogen von $9$ cm und einem Radius von $6$ cm ist die Fläche $\dfrac{6\cdot9}{2}=27$ cm$^2$, ohne den Winkel zu berechnen.

::grafico{assi=0 uguale=1 xmin=-0.8 xmax=4.65 ymin=-0.74 ymax=4.65 curve="4*cos(t),4*sin(t),0.000000000000,1.570796326795" poligoni="0,0 4.000000,0.000000 3.984779,0.348623 3.939231,0.694593 3.863703,1.035276 3.758770,1.368081 3.625231,1.690473 3.464102,2.000000 3.276608,2.294306 3.064178,2.571150 2.828427,2.828427 2.571150,3.064178 2.294306,3.276608 2.000000,3.464102 1.690473,3.625231 1.368081,3.758770 1.035276,3.863703 0.694593,3.939231 0.348623,3.984779 0.000000,4.000000" linee="4,0 0,0 0,4" punti="0,0;4,0;0,4" etichette="-0.19,-0.37,O;4.16,-0.37,A;-0.18,4.32,B;2,-0.37,4;-0.3,2,4" titolo="Der Rand des Kreissektors besteht aus zwei Radien und dem Bogen $AB$"}

:::

:::esempio{titolo="Ein Kreisring und ein Ausschnitt daraus"}

Zwei Kreise sind **konzentrisch**, wenn sie das gleiche Zentrum haben. Die **Krone** ist der Teil der Ebene zwischen zwei konzentrischen Zirkeln von $R>r$ Strahlen. Sein Bereich ist der Unterschied zwischen den Bereichen der beiden Platten:

$$
\pi R^2-\pi r^2=\pi(R^2-r^2).
$$

Ein Teil der Krone zwischen zwei Strahlen wird berechnet, indem man den gleichen Kreisteil auf die beiden Kreise anwendet. Mit $R=8$ cm, $r=5$ cm und $\alpha=120^\circ$ ist der Anteil $\dfrac{120^\circ}{360^\circ}=\dfrac13$ und die Fläche ist

$$
\frac13\,\pi\,(64-25)=\frac13\cdot39\pi=13\pi\,\mathrm{cm^2}.
$$

Die Grenze dieses Teils besteht aus zwei Bögen, einem auf jedem Kreis, und zwei Strecken der Länge $R-r$ jeweils.

:::
