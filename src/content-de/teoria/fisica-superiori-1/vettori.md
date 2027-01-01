---
titolo: "Vektoren"
sommario: "Komponenten, Summen, Differenzen und Beträge von Vektoren sowie die Kraft, die ein System von Kräften ins Gleichgewicht bringt. Wir nutzen geometrische Konstruktionen und überprüfen die Vorzeichen."
---

Zwei Verschiebungen um jeweils $4$ Meter, eine nach Osten und eine nach Westen, sind gleich lang, führen aber zu verschiedenen Punkten. In diesem Kapitel beschreiben wir solche Größen durch einen Pfeil oder ein Zahlenpaar. Mit diesen Zahlen berechnen wir Summen, Differenzen und Längen.

## Betrag, Richtung und Orientierung

:::definizione{#definizione titolo="Eine gerichtete Größe darstellen"}
Eine **Größe** ist eine Eigenschaft, die man misst, wie eine Länge oder eine Zeit. Das Ergebnis der Messung ist eine Zahl gefolgt von einer Maßeinheit. $4\,\mathrm m$ ist die Zahl $4$ und die Einheit der Meter, dessen Symbol $\mathrm m$ ist. Die **Versetzung** eines Objekts ist seine Positionsänderung, vom Ausgangspunkt zum Zielpunkt.

Ein **Vektor** ist eine Größe, die durch drei Informationen beschrieben wird, nämlich der Betrag, die Richtung und die Vers. Es wird als Pfeil gezeichnet: der Punkt, an dem der Pfeil beginnt, wird als *tail* bezeichnet, und das Ende mit der Pfeilspitze wird als *tip* bezeichnet. Ein Vektor wird mit einem Buchstaben bezeichnet, der durch einen Pfeil, z. B. $\vec u$, überragt wird und "U-Vektor" lautet.

- Die **Magnitude** ist die Länge des Pfeils. Es ist eine positive Zahl oder Null, gefolgt von der Maßeinheit.
- Die **Richtung** ist die Ausrichtung der Linie, auf der der Pfeil liegt, z.B. horizontal oder vertikal.
- Der **sense** ist eine der beiden Wege, die man entlang dieser Linie, zum Beispiel nach rechts oder nach links, führt.

Eine Verschiebung von $4\,\mathrm m$ nach Osten und einer von $4\,\mathrm m$ nach Westen haben das gleiche Modul, nämlich $4\,\mathrm m$, und die gleiche Richtung, weil beide liegen auf der Ost-West-Richtung. Sie haben entgegengesetzte Richtungssinne.

Eine Größe **skalieren** ist eine Größe, die durch eine ganze Zahl und ihre Einheit beschrieben wird. Die zurückgelegte Entfernung ist ein Skalar. Für die beiden Verschiebungen darüber ist es in beiden Fällen $4\,\mathrm m$, und dieser Wert enthält keine Informationen über den Sinn.
:::

:::osservazione{#traslazione titolo="Einen Pfeil parallel verschieben"}
Eine Verschiebung hängt nur von der Differenz zwischen der End- und der Ausgangsposition ab. Auf dem Papier spielt auch die Skala der Zeichnung eine Rolle, d.h. wie viele Meter jeder Platz repräsentiert.

Zwei Geraden sind *parallel*, wenn sie die gleiche Richtung haben. Zwei parallele Pfeile sind *concordi*, wenn sie die gleiche Richtung haben und *discordi*, wenn sie entgegengesetzte Verse haben. Zwei parallele Pfeile gleicher Länge mit demselben Sinn repräsentieren denselben Vektor, auch wenn sie an verschiedenen Stellen auf der Seite gezeichnet werden. In der Abbildung beginnen die beiden Pfeile $u$ bei $(0;0)$ und $(3;2)$, sind beide horizontal, zeigen nach rechts und sind $4\,\mathrm m$ lang, so dass sie der gleiche Vektor sind. Der dritte Pfeil hat die gleiche Länge und zeigt nach links, also ist er der entgegengesetzte Vektor $-\vec u$. Wegen dieser Eigenschaft wird in einer geometrischen Konstruktion ein Pfeil an dem Punkt neu gezeichnet, an dem er benötigt wird.

Eine **Kraft** ist ein Schub oder Zug, der auf einem Gegenstand ausgeübt wird. Seine Maßeinheit ist das Newton, dessen Symbol $\mathrm N$ ist. Der *Einsatzpunkt* einer Kraft ist der Punkt des Gegenstandes, in dem sie wirkt. Bei Problemen, bei denen der Anwendungsort zählt, handelt es sich um ein zusätzliches Stück Daten, das neben dem Pfeil aufbewahrt wird.

Der **Null-Vektor** hat den Betrag Null. Mit kartesischen Komponenten geschrieben, die die beiden signierten Zahlen sind, die verwendet werden, um einen Pfeil zu beschreiben, hat es beide Komponenten gleich Null. Sein Pfeil reduziert sich auf einen Punkt, so dass der Nullvektor weder Richtung noch Sinn hat.
:::

::grafico{uguale=1 xmin=-1 xmax=8 ymin=-1 ymax=5 vettori="0,0,4,0,u;3,2,7,2,u;4,4,0,4,−u" punti="0,0,pieno;3,2,pieno;4,4,pieno" nomi="x (m),y (m)" titolo="Zwei gleiche, gegeneinander verschobene Pfeile und ein entgegengesetzt gerichteter Pfeil"}

:::esempio{titolo="Geschlossener Weg und Verschiebung null"}
Auf einer Karte geht eine Person zu $A$ zu $B$ gehend für $6\,\mathrm m$ Richtung Osten. Dann erreicht er $C$, indem er $8\,\mathrm m$ Richtung Norden geht. Die zurückgelegte Strecke bis $C$ beträgt $6+8=14\,\mathrm m$.

Der Abstand von $A$ zu $C$ ist der Pfeil, der die beiden Punkte direkt verbindet. Die Richtungen nach Osten und Norden bilden einen rechten Winkel, d.h. einen Winkel von $90^\circ$, also $A$, $B$ und $C$ sind die Eckpunkte eines rechtwinkligen Dreiecks. Die beiden Seiten, die den rechten Winkel bilden, werden als *Beine* bezeichnet und messen $6\,\mathrm m$ und $8\,\mathrm m$. Die Seite gegenüber dem rechten Winkel wird als *hypotenuse* bezeichnet und ist das Segment $AC$. Durch Pythagoras' Satz ist das Quadrat der Hypotenuse die Summe der Quadrate der Beine:
$$
\begin{aligned}
AC^2&=6^2+8^2=36+64=100\,\mathrm{m^2},\\[6pt]
AC&=\sqrt{100}\,\mathrm m=10\,\mathrm m.
\end{aligned}
$$
Die Quadratwurzel von $100$ ist die positive Zahl, deren Quadrat $100$ ist, nämlich $10$. Der Vektor von $A$ bis $C$ hat also den Betrag $10\,\mathrm m$, während die zurückgelegte Strecke $14\,\mathrm m$ beträgt.

Die Person kehrt dann direkt von $C$ bis $A$ entlang der Diagonale, die $10\,\mathrm m$ lang ist, zurück. Insgesamt sind sie $14+10=24\,\mathrm m$ gelaufen. Der Endpunkt fällt mit dem Ausgangspunkt zusammen, so dass die Gesamtverschiebung der Nullvektor ist und die Größenordnung Null hat.

In der Abbildung die horizontalen Achsenpunkte nach Osten und die vertikalen Achsenpunkte nach Norden. Das Segment $AB$ stellt $6\,\mathrm m$ dar, so dass seine Länge auf Papier die Skala festsetzt: Wenn $AB$ $6$ Quadrate umfasst, ist jedes Quadrat $1\,\mathrm m$ wert. Die Größe eines Pfeiles wird nur dann mit einem Lineal gemessen, wenn eine Einheit die gleiche Länge auf Papier entlang beider Achsen hat. Sind die beiden Stufen unterschiedlich, z. B. ein Quadrat ist $1\,\mathrm m$ horizontal und $2\,\mathrm m$ vertikal, bleiben die Koordinaten der Punkte korrekt. In diesem Fall wird die Länge des gezogenen Pfeils nicht durch Multiplikation mit einer einzigen Zahl in Meter umgewandelt.
:::

::grafico{uguale=1 xmin=-1.4 xmax=8.2 ymin=-1.2 ymax=9.4 nomi="est (m),nord (m)" vettori="0,0,6,0,AB;6,0,6,8,BC;6,8,0,0" punti="0,0,pieno;6,0,pieno,B;6,8,pieno,C" etichette="0.38,-0.45,A;3.42,3.76,CA" titolo="Der geschlossene Weg hat drei Seiten von 6 m, 8 m und 10 m. Anfangs- und Endpunkt fallen zusammen."}

## Kartesische Komponenten

:::definizione{#componenti titolo="Projektionen mit Vorzeichen"}
Die **Cartesian Achsen** sind zwei nummerierte Geraden, die sich im rechten Winkel treffen. Die horizontale Achse wird $x$-Achse genannt, die vertikale die $y$-Achse, und der Punkt, an dem sie sich treffen, ist der *Ursprung*. Jeder Punkt der Ebene wird durch zwei Zahlen identifiziert, seine *Koordinaten*: die erste, die *horizontale Koordinate*, wird auf der $x$-Achse gelesen; die zweite, die *vertikale Koordinate*, wird auf der $y$-Achse gelesen. Der Punkt $(3;-2)$ n.n.b $3$ und ordentlich $-2$.

Die **Komponenten** eines Vektors $\vec u$ sind zwei signierte Zahlen. Das Bauteil $u_x$, das "u sub x" liest, ist die Verschiebung entlang der horizontalen Achse. Das Bauteil $u_y$ ist die Verschiebung entlang der vertikalen Achse. Der Vektor wird $\vec u=(u_x;u_y)$ geschrieben, gefolgt von der Maßeinheit.

Zeigt die positive $x$-Achse nach rechts und die positive $y$-Achse nach oben, so führt der Vektor $(3;-2)\,\mathrm m$ drei Meter nach rechts und zwei Meter nach unten. In der Abbildung beginnt er im Ursprung und endet im Punkt $B=(3;-2)$. Vom Punkt $B$ gehen zwei Strecken aus, die senkrecht auf den Koordinatenachsen stehen. Dieses Verfahren heißt *Projektion*. Die senkrechte Strecke trifft die $x$-Achse beim Wert $3$. Das ist $u_x$. Die waagerechte Strecke trifft die $y$-Achse beim Wert $-2$. Das ist $u_y$.

Wenn eine Komponente Null und die andere nicht Null ist, ist der Vektor parallel zur Achse der anderen Komponente. $(3;0)\,\mathrm m$ ist zum Beispiel horizontal.

Das Vorzeichen einer Komponente hängt vom für die Achse gewählten Sinn ab. Wenn die vertikale Achse nach unten positiv wäre, würde derselbe Vektor $(3;2)\,\mathrm m$ geschrieben. Die physische Verschiebung bleibt gleich, nämlich drei Meter rechts und zwei Meter unten.
:::

::grafico{uguale=1 xmin=-1 xmax=5 ymin=-3.6 ymax=2 vettori="0,0,3,-2,u" segmenti="3,0,3,-2;0,-2,3,-2" punti="3,-2,pieno,B" etichette="2.95,0.35,3;-0.55,-1.9,−2" nomi="x (m),y (m)" titolo="Die Komponenten von u liest man durch Projektion von B auf die Achsen ab"}

:::esempio{#punti-estremi titolo="Von zwei Punkten zur Verschiebung"}
Das Symbol $\overrightarrow{AB}$ liest man als „Vektor AB“. Es bezeichnet den Pfeil mit Anfangspunkt $A$ und Endpunkt $B$. Seine Komponenten erhält man, indem man von den Koordinaten des Endpunkts die entsprechenden Koordinaten des Anfangspunkts abzieht.

$A=(2;1)\,\mathrm m$ und $B=(5;3)\,\mathrm m$. Von $A$ auf $B$ steigt die horizontale Koordinate um $5-2=3\,\mathrm m$ und die vertikale um $3-1=2\,\mathrm m$. Daher gilt $\overrightarrow{AB}=(3;2)\,\mathrm m$.

Das Paar $(5;3)\,\mathrm m$ ist eine *Position*, weil es sagt, wo der Endpunkt ist. Das Paar $(3;2)\,\mathrm m$ ist eine *Veränderung in der Position*, weil es sagt, wie weit man sich bewegt hat.

Auf dem Rückweg, von $B$ bis $A$, werden der Ausgangspunkt und der Endpunkt ausgetauscht, so dass beide Komponenten das Zeichen ändern: $\overrightarrow{BA}=(2-5;1-3)\,\mathrm m=(-3;-2)\,\mathrm m$.
:::

::grafico{uguale=1 xmin=0 xmax=6 ymin=0 ymax=4 vettori="2,1,5,3" punti="2,1,pieno;5,3,pieno,B" etichette="1.70,1.29,A;3.50,2.28,AB" segmenti="2,1,5,1;5,1,5,3" nomi="x (m),y (m)" titolo="Von A nach B beträgt die Änderung waagerecht 3 m und senkrecht 2 m"}

:::esempio{titolo="Eine nach unten gerichtete vertikale Achse"}
In einer Sporthalle bewegt sich ein Ziel von Position $A=(2;5)\,\mathrm m$ auf Position $B=(7;3)\,\mathrm m$. Die zweite Koordination ist die *Tip*, d.h. die Höhe vom Boden nach oben gemessen. Die Abhebung der Startkoordinaten von den letzten gibt
$$
\overrightarrow{AB}=(7-2;3-5)\,\mathrm m=(5;-2)\,\mathrm m.
$$
Beide Höhen sind positiv. Die Vertikalkomponente der Verschiebung ist negativ, weil die Endhöhe, $3\,\mathrm m$, kleiner ist als die Ausgangshöhe, $5\,\mathrm m$.

Eine Kamera benutzt dieselben horizontalen Koordinaten und misst die vertikale Koordinaten nach unten, von einer Null auf $6\,\mathrm m$. Die Kamera-Leseleistung beträgt somit $6$ minus der Höhe. Für $A$ ist es $6-5=1\,\mathrm m$ und für $B$ ist es $6-3=3\,\mathrm m$. Die Vertikalkomponente nach Kamera ist $3-1=+2\,\mathrm m$.

Im Unterschied wird die Null der Skala eliminiert, weil $(6-3)-(6-5)=5-3=2$. Das Vorzeichen ist stattdessen dem früheren entgegengesetzt, weil eine Abnahme der nach oben gemessenen Höhe eine Zunahme der nach unten gemessenen Koordinaten ist. Der Betrag ist in beiden Beschreibungen identisch und beträgt $\sqrt{5^2+2^2}\,\mathrm m=\sqrt{29}\,\mathrm m$, d.h. ca. $5{,}4\,\mathrm m$. Der Tausch des Startpunkts und des Endpunktes ändert auch das Zeichen beider Komponenten für die Kamera. Das Vorzeichen einer Komponente hat daher nur eine Bedeutung zusammen mit dem Sinn der Achse, auf der sie gemessen wird.
:::

:::esempio{titolo="Von den abgelesenen Punktkoordinaten zu den Änderungen"}
Ein Wagen fährt nacheinander durch die Punkte $A$, $B$ und $C$. Die Tabelle zeigt die an zwei Maßstäben abgelesenen Positionen in Zentimetern (Einheitenzeichen $\mathrm{cm}$). Die *Änderung* einer Koordinate ist die Differenz aus Endwert und Anfangswert.

| Punkt | x (cm) | y (cm) |
| --- | ---: | ---: |
| A | 6 | 4 |
| B | 4 | 9 |
| C | 8 | 5 |

Die Vertikalkomponente des Abschnitts von A bis B wird allein aus der vertikalen Säule gewonnen und entspricht $9-4=5\,\mathrm{cm}$. Der Abstand zwischen A und B erfordert auch die horizontale Säule.

Von A bis B ist der Vektor $(4-6;9-4)=(-2;5)\,\mathrm{cm}$ und von B bis C $(8-4;5-9)=(4;-4)\,\mathrm{cm}$. Das horizontale Bauteil wechselt das Zeichen, weil die horizontale Koordinaten zuerst von $6$ auf $4$ sinken und dann von $4$ auf $8$ steigen.

Die Gesamtänderung von A auf C ergibt sich, indem die erste Zeile von der letzten, ohne die Zwischenlesung zu verwenden, abgezogen wird und $(8-6;5-4)=(2;1)\,\mathrm{cm}$ entspricht. Das Hinzufügen der beiden Verschiebungen gibt das gleiche Paar, weil $(-2+4;5-4)=(2;1)\,\mathrm{cm}$. Die Rückkehr von $C$ auf $A$ hat beide Zeichen geändert, so dass es $(-2;-1)\,\mathrm{cm}$ ist.
:::

## Summen, Differenzen und Multiplikation mit Skalaren

::::teorema{#operazioni titolo="Komponentenweise rechnen"}
Betrachten wir die Verschiebungen $\vec u=(3;1)\,\mathrm m$ und $\vec v=(-1;3)\,\mathrm m$, die eine nach der anderen ausgehend vom Ursprung durchgeführt wurden. Horizontal ist die Bewegung $3\,\mathrm m$ nach rechts und dann $1\,\mathrm m$ nach links, also $3+(-1)=2\,\mathrm m$ insgesamt. Vertikal ist die Bewegung $1+3=4\,\mathrm m$. Der Endpunkt ist $(2;4)$. Der Vektor, der vom Anfang bis zum Ende geht, ist der **sum**der beiden Vektoren und wird auch**resultant** genannt. In der Abbildung ist es der Pfeil $R$.

Die Regel gilt für jedes Vektorpaar $\vec u=(u_x;u_y)$ und $\vec v=(v_x;v_y)$, das in derselben Maßeinheit angegeben wird. Die Summe und die Differenz werden jeweils einer Komponente berechnet:
$$
\vec u+\vec v=(u_x+v_x;u_y+v_y),\qquad
\vec u-\vec v=(u_x-v_x;u_y-v_y).
$$

:::dimostrazione
Zeichne zunächst $\vec u$. Zeichne dann $\vec v$ so, dass der Pfeil an der Spitze von $\vec u$ beginnt. Dieses Verfahren heißt **Spitze-an-Anfang-Regel**. Die gesamte horizontale Verschiebung setzt sich aus der horizontalen Verschiebung des ersten und der des zweiten Pfeils zusammen. Sie beträgt also $u_x+v_x$. Für die vertikale Achse gilt dieselbe Überlegung. Hier beträgt die gesamte Verschiebung $u_y+v_y$.

Der *opposit*-Vektor von $\vec v$ ist $-\vec v$ geschrieben und hat die gleiche Größenordnung, dieselbe Richtung und den entgegengesetzten Sinn. Seine Komponenten sind $(-v_x;-v_y)$. $\vec v$ zu subtrahieren bedeutet, $-\vec v$ hinzuzufügen. Da das Gegenteil beide Komponenten mit dem Zeichen geändert hat, werden die Summen zu Unterschieden und das Ergebnis ist $(u_x-v_x;u_y-v_y)$.
:::
::::

::grafico{uguale=1 xmin=-1 xmax=5 ymin=-1 ymax=5 vettori="0,0,3,1,u;3,1,2,4,v;0,0,2,4,R" punti="3,1,pieno;2,4,pieno" nomi="x (m),y (m)" titolo="Die Summe von (3; 1) und (−1; 3) beginnt im Ursprung und endet bei (2; 4)"}

:::esempio{#differenza-punte titolo="Differenz von Vektoren mit gemeinsamem Anfangspunkt"}
Zeichne $\vec u=(3;2)\,\mathrm m$ und $\vec v=(1;4)\,\mathrm m$ mit gemeinsamem Anfangspunkt im Ursprung. Die Spitze von $\vec u$ liegt dann im Punkt $(3;2)$ und die Spitze von $\vec v$ im Punkt $(1;4)$. Die Verschiebung von der Spitze von $\vec v$ zur Spitze von $\vec u$ erhältst du, indem du vom Endpunkt den Anfangspunkt abziehst:
$$
(3-1;2-4)\,\mathrm m=(2;-2)\,\mathrm m.
$$
Die gleichen Subtraktionen definieren $\vec u-\vec v$, also ist dieser Pfeil der Unterschied $\vec u-\vec v$.

Der Sinn wird durch Hinzufügen des Unterschieds zu $\vec v$ überprüft. Das Ergebnis ist $(1+2;4-2)\,\mathrm m=(3;2)\,\mathrm m$, das ist $\vec u$, so dass der Pfeil $\vec u-\vec v$ endet an der Spitze von $\vec u$.
:::

::grafico{uguale=1 xmin=-1 xmax=5 ymin=-1 ymax=5 vettori="0,0,3,2,u;0,0,1,4,v;1,4,3,2,u−v" punti="3,2,pieno;1,4,pieno" nomi="x (m),y (m)" titolo="Bei gemeinsamem Anfangspunkt zeigt die Differenz u − v von der Spitze von v zur Spitze von u"}

:::osservazione{#scalare titolo="Mit einem Skalar multiplizieren"}
In diesem Zusammenhang ist ein *scalar* einfach eine Zahl, die mit $k$ bezeichnet wird. Multiplikation eines Vektors mit $k$: Multiplikation beider Komponenten mit $k$:
$$
k\vec u=(ku_x;ku_y).
$$
Für $\vec u=(3;-1)\,\mathrm m$ und $k=-2$ erhalten wir $-2\vec u=(-2\cdot3;-2\cdot(-1))\,\mathrm m=(-6;2)\,\mathrm m$.

Der *Betrag* einer Zahl ist die Zahl ohne Zeichen und wird zwischen zwei vertikalen Balken geschrieben: $\lvert-2\rvert=2$ und $\lvert2\rvert=2$. Die Magnitude $k\vec u$ ist die Magnitude $\vec u$ multipliziert mit $\lvert k\rvert$.

- Wenn $k>0$, der Vektor $k\vec u$ den gleichen Sinn wie $\vec u$ hat.
- Wenn $k<0$, der Vektor $k\vec u$ den entgegengesetzten Sinn zu $\vec u$ hat.
- Wenn $k=0$, ist das Ergebnis der Nullvektor.

Für $k\neq0$ ist der Vektor $k\vec u$ parallel zu $\vec u$. Zum Beispiel $(4;6)=2\cdot(2;3)$ ist parallel zu $(2;3)$. Der Vektor $(3;2)$ ist nicht parallel zu $(2;3)$, weil der Faktor, der $2$ bis $3$ nimmt, $\dfrac32$ ist und der, der $3$ bis $2$ nimmt, $\dfrac23$ ist.

Im Beispiel $k=-2$ ist negativ und $\lvert-2\rvert=2$. Das Produkt $-2\vec u$ hat daher beide Komponenten mit dem Zeichen verändert, den entgegengesetzten Sinn und die doppelte Größe, wie die Abbildung zeigt.

Der Skalar $k$ ist *dimensionslos*, das heißt, es ist eine Zahl ohne Maßeinheit. Aus diesem Grund halten die Komponenten von $k\vec u$ die Einheit von $\vec u$.
:::

::grafico{uguale=1 xmin=-7 xmax=4 ymin=-2.5 ymax=3.5 vettori="0,0,3,-1,u;0,0,-6,2,−2u" punti="3,-1,pieno;-6,2,pieno" nomi="x (m),y (m)" titolo="Der Faktor −2 kehrt die Richtung um und verdoppelt die Pfeillänge"}

:::esempio{titolo="Beide Summen und eine Differenz zeichnen"}
Nehmen Sie $\vec u=(4;1)\,\mathrm m$ und $\vec v=(-1;2)\,\mathrm m$. In der Spitzen-zu-Schwefel-Konstruktion geht die Anwendung von $\vec u$ zuerst und dann $\vec v$ durch den Punkt $(4;1)$ und endet bei
$$
(4-1;1+2)\,\mathrm m=(3;3)\,\mathrm m.
$$
$\vec v$ zuerst und dann $\vec u$ durchläuft den Punkt $(-1;2)$ und endet bei $(-1+4;2+1)\,\mathrm m=(3;3)\,\mathrm m$. Die Zwischenpunkte hängen von der Reihenfolge ab, der Endpunkt ist derselbe.

Die vier Pfeile der beiden Konstruktionen bilden ein *parallelogramm*, das heißt ein Viereck mit gegenüberliegenden Seiten parallel. Seine Diagonale, vom gemeinsamen Anfang bis zum Punkt $(3;3)$, ist die Summe $\vec u+\vec v$.

Die Verschiebung, die von der Spitze von $\vec v$ zur Spitze von $\vec u$ führt, ist stattdessen der Unterschied:
$$
\vec u-\vec v=(4-(-1);1-2)\,\mathrm m=(5;-1)\,\mathrm m.
$$
Die Diagonale für die Summe geht dagegen vom gemeinsamen Anfangspunkt aus. Sie ist also ein anderer Pfeil als der Differenzvektor.

Die Überprüfung der Differenz ist $\vec v+(\vec u-\vec v)=\vec u$. Die horizontale Koordinate ist $-1+5=4$ und die vertikale Koordinate $2-1=1$, die die Komponenten von $\vec u$ sind.

Wird ein Vektor in Zentimetern und der andere in Metern angegeben, so wird dieselbe Konstruktion durchgeführt, nachdem beide in derselben Einheit ausgedrückt wurden.
:::

::grafico{uguale=1 xmin=-2.2 xmax=5.4 ymin=-1 ymax=5.4 vettori="0,0,4,1,u;0,0,-1,2,v;4,1,3,3,v;-1,2,3,3,u;0,0,3,3" punti="4,1,pieno;-1,2,pieno;3,3,pieno" etichette="1.51,1.20,u+v" nomi="x (m),y (m)" titolo="Die Wege haben verschiedene Zwischenpunkte und dieselbe Resultierende (3; 3)."}

:::esempio{titolo="Einen Beitrag in derselben Einheit ausgleichen"}
Eine Verschiebung von $\vec u=(0{,}60;-0{,}20)\,\mathrm m$ folgt $\vec v=(-20;10)\,\mathrm{cm}$. Die beiden Paare haben unterschiedliche Einheiten, also vor dem Hinzufügen wird die zweite in Meter umgewandelt. Ein Meter enthält $100$ Zentimeter, so dass die Werte durch $100$ geteilt werden:
$$
-20\,\mathrm{cm}=-\frac{20}{100}\,\mathrm m=-0{,}20\,\mathrm m,\qquad
10\,\mathrm{cm}=\frac{10}{100}\,\mathrm m=0{,}10\,\mathrm m.
$$
Mit $\vec v=(-0{,}20;0{,}10)\,\mathrm m$ ist die Summe
$$
\vec u+\vec v=(0{,}60-0{,}20;-0{,}20+0{,}10)\,\mathrm m=(0{,}40;-0{,}10)\,\mathrm m.
$$
Das sind die Koordinaten des Endpunkts bezogen auf den ursprünglichen Anfangspunkt. Die horizontale Komponente bleibt positiv, weil die $20\,\mathrm{cm}$ nach links nur einen Teil der $60\,\mathrm{cm}$ nach rechts ausgleichen.

Ein dritter Pfeil, der die erreichte Assisse unverändert zurück in die ursprüngliche Höhe bringt, hat Komponenten $(0;0{,}10)\,\mathrm m$, weil $-0{,}10+0{,}10=0$. Ein dritter Pfeil, der genau zum Ausgangspunkt zurückführt, hat Komponenten $(-0{,}40;0{,}10)\,\mathrm m$, da er auch die horizontalen $0{,}40\,\mathrm m$ ablösen muss. Die beiden Anforderungen sind unterschiedlich, so dass die beiden Pfeile unterschiedlich sind, obwohl sie die gleiche Vertikalkomponente haben.
:::

## Beträge und Satz des Pythagoras

::::teorema{#modulo titolo="Senkrecht zueinander stehende Komponenten"}
Zwei Geraden sind *perpendikulär*, wenn sie sich im rechten Winkel treffen, wie die kartesischen Achsen. Die Größe von $\vec u$ ist geschrieben $\lVert\vec u\rVert$, die gelesen wird "Magnitude von u". In den Übungen wird es auch $\lvert\vec u\rvert$ oder allein mit dem Buchstaben geschrieben, zum Beispiel $R$ für die Größe $\vec R$.

In der Abbildung beginnt der Kraftpfeil $\vec u=(6;8)\,\mathrm N$ im Ursprung und endet in $P=(6;8)$. Er bildet mit seinen beiden Projektionen ein rechtwinkliges Dreieck. Der Pfeil ist die Hypotenuse, die Katheten haben die Längen $6\,\mathrm N$ und $8\,\mathrm N$. Nach dem Satz des Pythagoras gilt
$$
\lVert\vec u\rVert=\sqrt{6^2+8^2}\,\mathrm N=\sqrt{36+64}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$

Für jeden Vektor $\vec u=(u_x;u_y)$, der auf senkrechte Achsen verweist, ist die Größe
$$
\lVert\vec u\rVert=\sqrt{u_x^2+u_y^2}.
$$

:::dimostrazione
Zeichne $\vec u$ mit Anfangspunkt im Ursprung. Der Pfeil, seine Projektion auf die $x$-Achse und die senkrechte Strecke von der Pfeilspitze nach unten bilden ein rechtwinkliges Dreieck, weil die Achsen senkrecht aufeinander stehen. Die Katheten haben die Längen $\lvert u_x\rvert$ und $\lvert u_y\rvert$. Man verwendet den Betrag, weil eine Länge auch dann positiv ist, wenn die Komponente negativ ist. Der Pfeil ist die Hypotenuse.

Durch Pythagoras' Satz ist das Quadrat der Hypotenuse die Summe der Quadrate der Beine, also $\lVert\vec u\rVert^2=u_x^2+u_y^2$. Das Quadrat einer Zahl und das Quadrat seines Betrags stimmen überein, so dass die Komponenten direkt in der Formel erscheinen. Von den beiden Zahlen, die dieses Quadrat haben, wird die positive oder Nullwurzel genommen, weil die Größe eine Länge ist.

Wenn eine der beiden Komponenten Null ist, reduziert sich das Dreieck auf ein Segment. Die Formel gibt dann den Betrag der anderen Komponente an: für $(0;-3)$ ergibt sich $\sqrt{0+9}=3$.
:::
::::

::grafico{uguale=1 xmin=-1 xmax=9 ymin=-2 ymax=10 nomi="uₓ (N),uᵧ (N)" vettori="0,0,6,8" etichette="3.17,3.75,u" segmenti="6,0,6,8;0,8,6,8" punti="6,8,pieno,P" titolo="Katheten von 6 N und 8 N ergeben einen Betrag von 10 N"}

:::esempio{#componente-mancante titolo="Von der Länge zu einer Komponente"}
Ein Vektor hat den Betrag $5\,\mathrm m$ und Horizontalkomponente $3\,\mathrm m$. Aus dem Verhältnis $5^2=3^2+u_y^2$ wird das Quadrat der vertikalen Komponente durch Subtraktion von $3^2$ von beiden Seiten der Gleichheit gefunden:
$$
u_y^2=5^2-3^2=25-9=16\,\mathrm{m^2}.
$$
Die Quadratwurzel von $16$ ist $4$, so dass die Vertikalkomponente, ohne sein Zeichen genommen, $4\,\mathrm m$ ist. Dieser Wert ohne Zeichen ist seine **Größe**.

$+4$ und $-4$ haben Quadrat $16$, so dass die Daten durch $u_y=+4\,\mathrm m$ und $u_y=-4\,\mathrm m$ zufrieden sind. Wenn der Text der Übung besagt, dass der Pfeil nach unten zeigt, mit der $y$-Achse positiv nach oben ist die Komponente $u_y=-4\,\mathrm m$.

Eine Amplitude $6\,\mathrm m$ ist für einen Formular-Transporter unmöglich $5\,\mathrm m$, weil $6^2=36$ übertrifft $5^2=25$ und das Quadrat der anderen Komponente wäre negativ.
:::

:::esempio{titolo="Zwei mögliche Pfeile und eine Messung zu ihrer Unterscheidung"}
Ein Detektor gibt für $\vec u$ die Komponente $u_x=-5\,\mathrm m$ und Betrag $13\,\mathrm m$ an. Pythagoras' Satz gibt
$$
u_y^2=13^2-5^2=169-25=144\,\mathrm{m^2},
$$
und die Quadratwurzel von $144$ ist $12$. Die Tipps $(-5;12)$ und $(-5;-12)$ erfüllen beide die Daten.

In der Abbildung enthält der *Kreis* mit Mitte am Ursprung und Radius $13$ alle Punkte in der Entfernung $13$ vom Ursprung, d.h. alle möglichen Spitzen eines Pfeils von der Stärke $13\,\mathrm m$. Die vertikale Linie enthält alle Punkte mit horizontaler Koordinaten $-5$. Die beiden Spitzen sind die Punkte, wo die Gerade den Kreis trifft.

Zeigt ein zweites Foto, dass die Pfeilspitze höher liegt als der Anfangspunkt, so gilt $u_y=+12\,\mathrm m$. Diese Information legt einen der beiden Punkte fest, ohne den gemessenen Betrag zu verändern.

Mit einer Größenordnung von $5\,\mathrm m$ und derselben horizontalen Komponente wäre das Ergebnis $u_y^2=25-25=0$. Die beiden Möglichkeiten würden an der Stelle $(-5;0)$ übereinstimmen und der Pfeil wäre horizontal. Bei einer Größenordnung unter $5\,\mathrm m$ würde kein Punkt die Daten erfüllen, da der Betrag einer Komponente immer kleiner oder gleich der Größe ist. Dieser Vergleich zwischen Komponente und Größe wird vor der Berechnung der Wurzel vorgenommen.
:::

::grafico{uguale=1 xmin=-15 xmax=15 ymin=-15 ymax=15 nomi="x (m),y (m)" curve="13*cos(t),13*sin(t),0,6.283185307" vettori="0,0,-5,12,u₁;0,0,-5,-12,u₂" segmenti="-5,-13,-5,13" punti="-5,12,pieno;-5,-12,pieno" titolo="Beide Pfeile haben die waagerechte Komponente −5 m und den Betrag 13 m."}

## Vektoren auf derselben Geraden

:::teorema{#collineari titolo="Vorzeichenrichtige Summen und Grenzen der Resultierenden"}
Zwei Vektoren sind **kollinear**, wenn sie auf derselben Linie oder auf parallelen Geradenn liegen, d.h. wenn sie dieselbe Richtung haben. Um sie hinzuzufügen, genügt eine signierte Nummer für jede. Man wählt einen positiven Vers auf der Gerade, schreibt mit dem Zeichen $+$ die Komponente der Vektoren, die diese Verse haben, und mit dem Zeichen $-$ die der Vektoren von entgegengesetzter Richtung. Die Komponente des Ergebniss ist die Summe dieser Zahlen.

Eine Verschiebung von $8\,\mathrm m$ nach rechts folgt einem von $3\,\mathrm m$ nach links. Mit dem als Positivsinn gewählten Recht sind die Komponenten $+8\,\mathrm m$ und $-3\,\mathrm m$. Die Summe hat Komponente $8-3=5\,\mathrm m$. Das Ergebnis ist positiv, so dass das Ergebnis nach rechts zeigt und eine Magnitude $5\,\mathrm m$ hat.

Die Gesamtlänge des Weges beträgt $8+3=11\,\mathrm m$, da beide Abschnitte zurückgelegt werden, einschließlich des in entgegengesetzter Richtung.
:::

:::osservazione{#limiti-modulo titolo="Minimum und Maximum bei festen Beträgen"}
Zwei Kräfte haben die Größenordnungen $7\,\mathrm N$ und $4\,\mathrm N$ und alle Richtungen. Wenn sie mit dem gleichen Sinn ausgerichtet sind, hat das Ergebnis eine Helligkeit $7+4=11\,\mathrm N$. Wenn sie mit entgegengesetzten Sinnen ausgerichtet sind, hat das Ergebnis eine Helligkeit $7-4=3\,\mathrm N$. In allen anderen Positionen liegt die Größenordnung des Ergebniss zwischen $3\,\mathrm N$ und $11\,\mathrm N$.

Bei zwei Pfeilen der Größenordnungen $a$ und $b$ liegt die Größe des resultierenden Pfeils zwischen $\lvert a-b\rvert$ und $a+b$. Der Betrag wird benötigt, weil der Unterschied $a-b$ negativ ist, wenn $b$ $a$ übersteigt.

Das erkennt man, wenn man den zweiten Pfeil an der Spitze des ersten ansetzt. Die beiden Pfeile und der Summenvektor bilden die drei Seiten eines Dreiecks. In jedem Dreieck ist eine Seite höchstens so lang wie die beiden anderen zusammen, denn die Strecke ist der kürzeste Weg zwischen zwei Punkten.

- Das Ergebnis ist die Seite, die den Start und das Ende direkt verbindet, so dass es höchstens $a+b$ lang ist. Das ist die obere Grenze.
- Der Pfeil der Stärke $a$ ist in der Reihe höchstens so lang wie der resultierende plus der andere Pfeil, so dass der resultierende mindestens $a-b$ lang ist. Die gleiche Argumentation auf dem Pfeil der Stärke $b$ ergibt mindestens $b-a$. Das ist die untere Grenze.
:::

:::esempio{titolo="Zwei mögliche Messwerte ohne Kenntnis des Winkels überprüfen"}
Zwei Kräfte, die am gleichen Punkt angewendet werden, haben die Größen $10\,\mathrm N$ und $6\,\mathrm N$. Wenn sie den gleichen Sinn haben, hat das Ergebnis eine Stärke $10+6=16\,\mathrm N$. Wenn sie sich gegenüberstehen, ist die Größe $10-6=4\,\mathrm N$. Unabhängig vom Winkel zwischen den beiden Kräften liegt die Größe des resultierenden Wertes daher zwischen $4\,\mathrm N$ und $16\,\mathrm N$.

Eine Messung von $17\,\mathrm N$ ist mit diesen Daten unmöglich, da sie die Summe der Module übersteigt. Eine Messung von $3\,\mathrm N$ ist ebenfalls unmöglich, da sie weniger als $4\,\mathrm N$ beträgt. Ein Pfeil der Stärke $6$, der in entgegengesetzter Richtung auf einen der Stärke $10$ zeigt, löscht höchstens $6$ davon ab, und $4$ bleiben.

Wenn die Kräfte senkrecht sind, wird die Größe mit dem Satz von Pythagoras berechnet:
$$
\sqrt{10^2+6^2}\,\mathrm N=\sqrt{136}\,\mathrm N=\sqrt{4\cdot34}\,\mathrm N=2\sqrt{34}\,\mathrm N,
$$
$11{,}7\,\mathrm N$. Das Konverse gilt auch: wenn eine Anzeige $R^2=10^2+6^2$ ergibt, sind die beiden Kräfte senkrecht. Dies ist das Konversum des Satzes von Pythagoras, durch das ein Dreieck mit $c^2=a^2+b^2$ einen rechten Winkel zwischen den Seiten $a$ und $b$ hat.

Die Achsen teilen die Ebene in vier Regionen, die *Quadranten* genannt werden. Die erste enthält die Punkte mit beiden Koordinaten positiv und die anderen werden gegen den Uhrzeigersinn gezählt. Um festzustellen, in welchen Quadranten der resultierende Punkt zeigt, sind die Richtungen und Sinne der beiden Kräfte erforderlich. Die Größe allein zeigt nicht an, welche der beiden Komponenten größer ist. Für Vektoren auf derselben Linie enthält das jedem Pfeil zugewiesene Zeichen dagegen alle Informationen über den Sinn.
:::

## Der ausgleichende Vektor

:::definizione{#equilibrante titolo="Eine Resultierende ausgleichen"}
Ein Punkt ist in *Balance*, wenn die Summe der auf ihn angewendeten Kräfte der Nulltransporter ist. Der **Equilibrant** eines resultierenden $\vec R$ ist der Vektor, der, zu $\vec R$ hinzugefügt, den Nullvektor gibt. Es ist daher der entgegengesetzte Vektor $-\vec R$.

Die Summe ist Null, wenn sie Null entlang jeder Achse ist, so dass jede Komponente des Gleichgewichts das Gegenteil der entsprechenden Komponente von $\vec R$ ist. Wenn $\vec R=(-4;2)\,\mathrm N$, der Gleichwertigkeitsgleichwert $\vec E=(4;-2)\,\mathrm N$ beträgt. Tatsächlich
$$
\vec R+\vec E=(-4+4;2-2)\,\mathrm N=(0;0)\,\mathrm N.
$$
Die beiden Pfeile haben die gleiche Größe und entgegengesetzte Richtungssinne, wie die Abbildung zeigt.

Diese Überprüfung betrifft nur die Summe der Vektoren. Für einen *erweiterten Körper*, d.h. einen Gegenstand, dessen Größe zählt, wie z.B. ein Stab oder eine Tür, ist das Studium des Gleichgewichts auch die Anwendungsorte der Kräfte.
:::

::grafico{uguale=1 xmin=-5.4 xmax=5.4 ymin=-3.6 ymax=3.6 vettori="0,0,-4,2,R;0,0,4,-2,E" nomi="x (N),y (N)" titolo="R und E haben auf beiden Achsen entgegengesetzte Komponenten"}

:::esempio{titolo="Mehr als zwei Beiträge"}
Die Kräfte $\vec a=(5;-2)\,\mathrm N$ und $\vec b=(-3;4)\,\mathrm N$ sind gegeben. Zuerst wird das Ergebnis berechnet:
$$
\vec R=\vec a+\vec b=(5-3;-2+4)\,\mathrm N=(2;2)\,\mathrm N.
$$
Die Kraft, die sie absagt, ist der Gleichwertigkeitsgleichwert $\vec c=-\vec R=(-2;-2)\,\mathrm N$.

Die Prüfung erfolgt durch Hinzufügen der drei Kräfte, jeweils eine Achse. Die horizontale Summe ist $5-3-2=0$ und die vertikale Summe $-2+4-2=0$. Die beiden Kontrollen sind getrennt, da die Summen entlang der beiden Achsen unabhängig sind. Bei $\vec c=(-2;0)\,\mathrm N$ beispielsweise wäre die horizontale Summe gleich Null und die vertikale Summe gleich $-2+4=2\,\mathrm N$.
:::

:::esempio{titolo="Zwei Bindungen entlang verschiedener Achsen"}
Ein Ring wird von einer Kraft $\vec R=(8;-6)\,\mathrm N$ gezogen. Zwei Schnüre sind an den gleichen Ring gebunden. Ein Seil übt nur durch Ziehen Kraft aus, in seine eigene Richtung. Die erste Schnur zieht nach links und die zweite nach oben. Diese Einschränkung der Richtung und des Sinnes ist die *Beschränktheit* jeder Schnur.

Die *Anspannung* einer Schnur ist der Betrag der Kraft, mit der sie zieht. Die Spannungen sind mit $T_1$ und $T_2$ gekennzeichnet und sind positive Zahlen oder Null, in den Symbolen $T_1\geq0$ und $T_2\geq0$. Die erste Schnur übt die Kraft $(-T_1;0)$ aus und die zweite die Kraft $(0;T_2)$. Der Ring ist im Gleichgewicht, wenn die Summe der drei Kräfte Null entlang beider Achsen ist. Mit den in Newton ausgedrückten Kräften halten die beiden Bedingungen zusammen:
$$
\begin{cases}
8-T_1=0\\
-6+T_2=0
\end{cases}
$$
Die erste gibt $T_1=8\,\mathrm N$ und die zweite gibt $T_2=6\,\mathrm N$. Zusammen üben die beiden Schnüre die Kraft $(-8;6)\,\mathrm N$ aus, die der Gleichwertigkeit von $\vec R$ ist. Ihr Formular ist
$$
\sqrt{(-8)^2+6^2}\,\mathrm N=\sqrt{64+36}\,\mathrm N=\sqrt{100}\,\mathrm N=10\,\mathrm N.
$$
Der gleiche Effekt wird mit einer einzigen Schnur unter einer Spannung von $10\,\mathrm N$ in Richtung und Richtung des Gleichgewichts, die in der Abbildung ist der Pfeil $E$ erhalten.

Wenn beide Kabel nur horizontal gezogen würden, bliebe die Vertikalkomponente $-6\,\mathrm N$ für jeden Wert der Spannungen unüberwindbar. Die Prüfung der Komponenten, die jedes Kabel liefert, erfolgt daher vor der Berechnung. Wenn die Berechnung eine negative Spannung für eine Schnur ergibt, die nur im zugewiesenen Sinne zieht, halten diese Seile kein Gleichgewicht aufrecht.
:::

::grafico{uguale=1 xmin=-11 xmax=10.3 ymin=-8.4 ymax=8.2 nomi="Fₓ (N),Fᵧ (N)" vettori="0,0,8,-6,R;0,0,-8,0,T₁;0,0,0,6,T₂;0,0,-8,6,E" segmenti="-8,0,-8,6;-8,6,0,6" titolo="Die beiden Seile liefern −8 N in x-Richtung und 6 N in y-Richtung. Die Diagonale E ist die Ausgleichskraft."}
