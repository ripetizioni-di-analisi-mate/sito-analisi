---
titolo: "Geometrie für den TOLC-S"
sommario: "Ebene Figuren und Körper, Abstände, Ähnlichkeit und analytische Geometrie mit Beispielen und Abbildungen."
---

## Winkel, Dreiecke und Abstände

:::definizione{#angoli titolo="Winkel und parallele Geraden"}
Ein **Winkel** ist der Teil der Ebene zwischen zwei Halbgeraden mit gemeinsamem Anfangspunkt, dem Scheitelpunkt. Eine Halbgerade beginnt in einem Punkt und verläuft von dort aus geradlinig in eine Richtung. Winkel misst man in Grad (Zeichen $^\circ$). Eine volle Drehung entspricht $360^\circ$, ein gestreckter Winkel $180^\circ$ und ein rechter Winkel $90^\circ$. Ein spitzer Winkel ist kleiner als $90^\circ$. Ein stumpfer Winkel liegt zwischen $90^\circ$ und $180^\circ$.

Zwei Winkel sind **komplementär**wenn ihre Summe $90^\circ$ und**zusätzlich** ist, wenn sie $180^\circ$ beträgt. Das Gegenereignis zu $38^\circ$ ist $52^\circ$ und seine Ergänzung ist $180^\circ-38^\circ=142^\circ$.

Zwei kreuzende Linien bilden vier Winkel. Zwei von ihnen mit einer gemeinsamen Seite werden benachbart genannt; zusammen bilden sie einen geraden Winkel, so dass sie ergänzend sind. Zwei senkrecht gegenüberliegende Winkel, die einander gegenüberstehen, sind gleich, weil sie Ergänzungen desselben Winkels sind. Wenn die vier Winkel rechtwinklig sind, sind die beiden Linien senkrecht.

Zwei **parallele** Linien sind Linien derselben Ebene ohne gemeinsame Punkte. Eine Linie, die beide kreuzt, genannt transversal, bildet mit ihnen acht Winkel.

- Die Winkel **entsprechen** haben die gleiche Position in den beiden Schnitten, zum Beispiel beide über der parallelen und rechts vom Querabschnitt und sind gleich.
- Die inneren Winkel **altern** liegen zwischen den beiden parallelen, gegenüberliegenden Seiten des Querbereichs und sind gleich.

Wenn die Querlinie einen Winkel von $38^\circ$ mit einer parallelen Geraden bildet, misst der entsprechende Winkel auf der anderen $38^\circ$ und der angrenzende Winkel $142^\circ$. Auf diese Weise wird das Maß eines Winkels von einem Teil einer Figur in einen anderen übertragen, und es wird aus den Daten und aus diesen Beziehungen gewonnen, selbst wenn das Aussehen der Zeichnung einen anderen Wert nahelegt.
:::

::::teorema{#triangoli titolo="Winkelsumme und Dreiecksungleichung"}
In einem Dreieck, der Figur, deren Eckpunkte drei Punkte nicht auf einer Linie sind, ist die Summe der drei inneren Winkel $180^\circ$. Wenn zwei Winkel $50^\circ$ und $60^\circ$ messen, misst der dritte $180^\circ-50^\circ-60^\circ=70^\circ$.

Außerdem ist jede Seite kürzer als die Summe der beiden anderen (**Dreiecksungleichheit**). Wenn zwei Seiten $a$ und $b$ messen, erfüllt die dritte Seite $c$
$$
|a-b|<c<a+b,
$$
wobei $|a-b|$ der Betrag der Differenz ist, die längere Seite minus die kürzere. Bei Seiten $4$ und $7$ ist die dritte Seite größer als $7-4=3$ und kleiner als $7+4=11$. Drei Strecken der Längen $4$, $7$ und $12$ bilden kein Dreieck, weil $12>11$.

:::dimostrazione
Für die Winkelsumme wird die Linie parallel zur gegenüberliegenden Seite durch einen Knoten gezogen. Mit den beiden Seiten, die diesen Wirbel verlassen, bildet er zwei Winkel, die den anderen beiden Winkeln des Dreiecks gleich sind, weil sie alternative Innenwinkel sind. Zusammen mit dem Winkel des Dreiecks am Wirbel bilden sie einen geraden Winkel, so dass die Summe $180^\circ$ ist.

Für die Ungleichung ist eine Strecke der kürzeste Weg zwischen zwei Punkten, so dass der Pfad zwischen zwei Eckpunkten durch das dritte länger ist als die Seite, die sie verbindet, d.h. $c<a+b$. $a<b+c$ und $b<a+c$, also $c>a-b$ und $c>b-a$, die zusammen $c>|a-b|$ entsprechen.
:::
::::

::::teorema{#pitagora titolo="Satz des Pythagoras"}
Ein Dreieck **Reckeck** hat einen rechten Winkel. Die beiden Seiten, die es bilden, sind die **Beine**; die Seite gegenüber dem rechten Winkel ist die **Hypotenuse**, die die längste Seite ist. Wenn $a,b$ die Beine sind und $c$ die Hypotenuse ist, dann
$$
c^2=a^2+b^2.
$$
Das Theorem gibt eine Seite, wenn die anderen beiden bekannt sind, und somit einen schrägen Abstand von zwei senkrechten Verschiebungen. Mit Beinen $6$ und $8$, $c^2=36+64=100$, also $c=10$.

Das Konverse gilt auch: Wenn das Quadrat der längsten Seite der Summe der Quadrate der beiden anderen gleicht, ist das Dreieck rechts-eckig. Dies ist der Fall für Seiten $5$, $12$ und $13$, weil $25+144=169$.

:::dimostrazione
Auf jeder Seite des Quadrats der Seite $a+b$ ist der Punkt, der es in einen Teil der Länge $a$ und einen Teil der Länge $b$ teilt, immer in die gleiche Richtung markiert. Die Verbindung der vier Punkte teilt das Quadrat in vier gleich rechtwinklige Dreiecke, mit Beinen $a$ und $b$ und einem inneren Quadrat von Seite $c$. Vergleich der Gebiete
$$
(a+b)^2=4\cdot\frac{ab}{2}+c^2.
$$
Die linke Seite ist $a^2+2ab+b^2$ und die rechte Seite $2ab+c^2$. $2ab$ von beiden Blättern $a^2+b^2=c^2$ subtrahiert.
:::
::::

:::esempio{titolo="Eine Höhe im gleichschenkligen Dreieck"}
Ein Isoskelendreieck hat zwei gleiche Seiten; die dritte Seite ist die Basis. Die **Höhe** zu einer Seite ist das senkrechte Segment, das von der gegenüberliegenden Scheitelpunkt zu dieser Seite gezeichnet wird. In einem Inselchendreieck teilt sich die Höhe zur Basis in die Hälfte.

In der Abbildung hat Dreieck $ABC$ gleiche Seiten von $13\,\mathrm{cm}$ und Basis $AB$ von $10\,\mathrm{cm}$. Die Höhe $CH$ teilt die Basis in zwei Strecken von $5\,\mathrm{cm}$. Dreieck $AHC$ ist bei $H$ rechtwinklig und hat Hypotenuse $AC$, also
$$
CH=\sqrt{13^2-5^2}=\sqrt{144}=12\,\mathrm{cm}.
$$
Die Fläche eines Dreiecks ist das halbe Produkt einer Basis und der entsprechenden Höhe, so dass die Fläche von $ABC$ $\dfrac{10\cdot12}{2}=60\,\mathrm{cm^2}$ ist. Die Seite von $13\,\mathrm{cm}$ ist schräg zur Basis, so dass die Höhe des Produkts ist $CH=12\,\mathrm{cm}$ verwendet.

::struttura{nodi="A,-5,0;B,5,0;C,0,12;H,0,0" linee="-5,0 5,0 0,12 -5,0;0,0 0,12;0,0.7 0.7,0.7 0.7,0" quote="A,H,5 cm;H,B,5 cm;A,C,13 cm,-0.8" titolo="Die Höhe CH teilt das gleichschenklige Dreieck in zwei rechtwinklige Dreiecke"}
:::

:::osservazione{titolo="Einteilung nach Seitenlängen"}
Ein Dreieck ist akut, wenn es drei akute Winkel hat und obtuse, wenn es einen stumpfen Winkel hat. $a,b,c$ seien die Seiten eines Dreiecks, mit $c$ die längste. Der größte Winkel ist der gegenüberliegende $c$.

- Wenn $c^2=a^2+b^2$, das Dreieck ist rechts-gewinkelt.
- Wenn $c^2<a^2+b^2$, ist das Dreieck akut. Mit Seiten $4$, $5$ und $6$, $36<16+25$.
- Wenn $c^2>a^2+b^2$, das Dreieck ist obtuse. Mit Seiten $3$, $5$ und $7$, $49>9+25$.

Das Kriterium folgt aus der Kosinusregel $c^2=a^2+b^2-2ab\cos\gamma$, wobei $\gamma$ (Gamma) der Winkel gegenüber $c$ ist; die Regel ist im Kapitel Trigonometrie angegeben. Der Kosinus eines Schrägwinkels ist negativ, also in diesem Fall $c^2>a^2+b^2$; der Kosinus eines akuten Winkels ist positiv, also $c^2<a^2+b^2$. Das Kriterium gilt für Längen, die der Dreiecksungleichheit genügen, wie $3$, $5$ und $7$, für die $7<3+5$.
:::

## Ähnlichkeit und Maßstabsverhältnisse

:::definizione{#similitudine titolo="Ähnliche Figuren"}
Zwei Figuren sind **ähnlich**, wenn sie dieselbe Form haben: eine ist eine Erweiterung oder eine Reduktion der anderen. Die entsprechenden Winkel sind gleich und jede Länge der zweiten Zahl ist die entsprechende Länge der ersten multipliziert mit der gleichen Zahl $k>0$, der **skalenfaktor** genannt wird.

Die Dreiecke mit den Seiten $3,4,5$ und $6,8,10$ sind ähnlich mit $k=2$, weil $\dfrac63=\dfrac84=\dfrac{10}{5}=2$. Die Verhältnisse sind alle in der gleichen Reihenfolge und zwischen den entsprechenden Seiten, die gleichen Winkeln gegenüber geschrieben. Zwei Dreiecke mit zwei gleichen Winkelpaaren sind ähnlich; tatsächlich ist auch der dritte Winkel gleich, denn in beiden ist die Summe $180^\circ$.

- Seiten, Höhen und Perimeter werden mit $k$ multipliziert. Der Umfang ist die Summe der Seiten und im Beispiel von $12$ bis $24$.
- Die Flächen werden mit $k^2$ multipliziert, da eine Fläche das Produkt von zwei Längen ist. Die beiden Dreiecke des Beispiels sind rechtwinklig und haben die Bereiche $\dfrac{3\cdot4}{2}=6$ und $\dfrac{6\cdot8}{2}=24=6\cdot2^2$.
- Die Volumen von zwei ähnlichen Feststoffen werden mit $k^3$ multipliziert. Ein Würfel der Seite $2$ hat Volumen $8$, einer der Seite $6$ hat Volumen $216=8\cdot3^3$.
:::

:::esempio{titolo="Von Flächen zu Längen"}
Zwei Quadrate haben die Bereiche $18\,\mathrm{cm^2}$ und $50\,\mathrm{cm^2}$. Das Verhältnis der Flächen ist $k^2=\dfrac{18}{50}$, also das Verhältnis der Seite des ersten zur Seite des zweiten ist
$$
k=\sqrt{\frac{18}{50}}=\sqrt{\frac{9}{25}}=\frac35.
$$
Das gleiche Verhältnis gilt für die Umläufe, die Längen sind. Die Nummer $\dfrac{9}{25}$ ist das Verhältnis der Flächen; die Verwendung für die Seiten würde den Skalierungsfaktor zweimal anwenden.

In der Zeichnung im Maßstab $1:200$ ist jede reale Länge $200$ mal die Länge in der Zeichnung. Ein Strecke von $3\,\mathrm{cm}$ stellt $3\cdot200=600\,\mathrm{cm}=6\,\mathrm{m}$ dar.
:::

:::osservazione
Ein senkrechter Pol und ein vertikaler Baum, auf horizontaler Erde, empfangen die Strahlen der Sonne aus derselben Richtung. Die rechten Dreiecke, die von jedem von ihnen mit seinem Schatten gebildet werden, haben daher die gleichen Winkel und sind ähnlich. Wenn der Pfahl $2\,\mathrm{m}$ hoch ist und einen Schatten von $3\,\mathrm{m}$ wirft und der Schatten des Baumes $12\,\mathrm{m}$ misst, erfüllt die Höhe $h$ des Baumes
$$
\frac{h}{12}=\frac23,\qquad h=12\cdot\frac23=8\,\mathrm{m}.
$$
:::

## Vielecke, Flächen und Zerlegungen

:::definizione{#aree titolo="Flächeninhalt und zugehörige Höhe"}
**Area** misst die Ausdehnung eines Flugzeugbereichs und wird in quadratischen Einheiten, wie zum Beispiel $\mathrm{cm^2}$, ausgedrückt. In den Formeln $b$ ist eine Seite als Basis gewählt und die **Höhe** $h$ ist der senkrechte Abstand zwischen der Linie der Basis und der gegenüberliegenden Seite oder, in einem Dreieck, der gegenüberliegende Scheitel.

| Abbildung | Gebiet | Beispiel |
|---|---|---|
| Richtig | $bh$ | $b=5$, $h=3$: $15$ |
| Parallelogramm mit parallelen gegenüberliegenden Seiten | $bh$ | $b=5$, $h=3$: $15$ |
| Dreieck | $\dfrac{bh}{2}$ | $b=5$, $h=3$: $7{,}5$ |
| Trapez mit zwei Seiten parallel $B$ und $b$ Diese | $\dfrac{(B+b)h}{2}$ | $B=7$, $b=3$, $h=4$: $20$ |
| Steinbutt, mit vier gleichen Seiten und Diagonalen, senkrecht $d_1$, $d_2$ | $\dfrac{d_1d_2}{2}$ | $d_1=6$, $d_2=8$: $24$ |

Ein Dreieck von einer Seite zur anderen zu bewegen, verwandelt ein Parallelogramm in ein Rechteck mit derselben Basis und derselben Höhe. Zwei Kopien eines Dreiecks bilden ein Parallelogramm, so dass der Bereich des Dreiecks die Hälfte davon ist; ebenso zwei Kopien eines Trapezoids bilden ein Parallelogramm mit Basis $B+b$. Die Diagonalen eines Rhombus, die Strecken verbinden sich gegenüber Eckpunkten, teilen sie in vier gleich rechtwinklige Dreiecke, mit Beinen $\dfrac{d_1}{2}$ und $\dfrac{d_2}{2}$; jeder hat Fläche $\dfrac{d_1d_2}{8}$ und die vier zusammen $\dfrac{d_1d_2}{2}$.

Vor der Multiplikation werden die Längen in derselben Einheit ausgedrückt.
:::

:::esempio{titolo="Flächeninhalt nach Entfernen eines Teils"}
Aus einem Rechteck von $10\,\mathrm{cm}$ x $6\,\mathrm{cm}$ wird an einer Ecke ein Rechteck von $4\,\mathrm{cm}$ x $2\,\mathrm{cm}$ entfernt. In der Abbildung hat die verbleibende Region Vertiken von $A$ bis $F$ und die Seiten $DC$ und $ED$ sind die Kante, die vom entfernten Teil links. Die verbleibende Fläche ist der Unterschied zwischen den beiden Bereichen:
$$
A=10\cdot6-4\cdot2=60-8=52\,\mathrm{cm^2}.
$$
Der Umfang ist die Summe der sechs Seiten. Die beiden Seiten ohne Messung in der Abbildung sind $BC=6-2=4\,\mathrm{cm}$ und $EF=10-4=6\,\mathrm{cm}$, so dass der Umfang $10+4+4+2+6+6=32\,\mathrm{cm}$. Die Fläche ist zurückgegangen, während der Umfang der des gesamten Rechtecks ist, $2\cdot(10+6)=32\,\mathrm{cm}$, weil die beiden entfernten Grenzabschnitte durch $DC$ und $ED$ ersetzt werden, die die gleichen Längen haben.

::struttura{poligoni="0,0 10,0 10,4 6,4 6,6 0,6" nodi="A,0,0;B,10,0;C,10,4;D,6,4;E,6,6;F,0,6" quote="A,B,10 cm;F,A,6 cm;D,C,4 cm;E,D,2 cm" titolo="Der verbleibende Bereich hat einen Flächeninhalt von 52 Quadratzentimetern"}
:::

:::teorema{#poligoni titolo="Winkel und Diagonalen eines Vielecks"}
Ein **Polygon** ist eine geschlossene flache Abbildung, die durch Strecken, sogenannte Seiten, begrenzt wird. Es ist konvex, wenn alle seine inneren Winkel kleiner als $180^\circ$ und regelmäßig sind, wenn alle seine Seiten gleich und alle seine Winkel gleich sind. Eine **diagonale** ist eine Strecke, das zwei nicht aufeinander folgende Eckpunkte verbindet.

Die Diagonalen, die aus einem einzelnen Scheitelpunkt gezogen werden, teilen ein konvexes Polygon mit $n\ge3$ Seiten in $n-2$ Dreiecke; das Symbol $\ge$ lautet "größer oder gleich". Die Summe der Innenwinkel ist daher $(n-2)\cdot180^\circ$. Für ein Sechseck mit $n=6$ ist die Summe $4\cdot180^\circ=720^\circ$.

In einem regelmäßigen Polygon misst jeder Innenwinkel $\dfrac{(n-2)\cdot180^\circ}{n}$ und jeder Außenwinkel, der seine Ergänzung ist, misst $\dfrac{360^\circ}{n}$. In einem regelmäßigen Sechseck messen sie $\dfrac{720^\circ}{6}=120^\circ$ und $\dfrac{360^\circ}{6}=60^\circ$.

Von jedem Scheitelpunkt gibt es $n-3$ Diagonalen, da der Scheitelpunkt selbst und seine beiden Nachbarn ausgeschlossen sind. Im Produkt $n(n-3)$ wird jede Diagonale zweimal gezählt, einmal für jeden Endpunkt, so dass die Anzahl der Diagonalen $\dfrac{n(n-3)}{2}$ beträgt. Ein Sechseck hat $\dfrac{6\cdot3}{2}=9$.
:::

## Kreise, Bögen und Sehnen

:::definizione{#cerchio titolo="Kreislinie und Kreisfläche"}
Die **Umgebung** ist die Linie, die aus den Punkten besteht, die den gleichen Abstand von $r>0$ haben, der sogenannte Radius, der als Punkt $O$ bezeichnet wird. Die **Disk** beinhaltet auch die Innenpunkte. Ein Durchmesser ist eine Strecke, das zwei Punkte des Kreises durch das Zentrum verbindet und $2r$ misst. Die Länge des Umfangs beträgt $2\pi r$ und die Fläche des Kreises ist $\pi r^2$, wobei $\pi$ (griechische Pi) ca. $3{,}14$. Mit $r=5\,\mathrm{cm}$ ist der Umfang $10\pi\approx31{,}4\,\mathrm{cm}$ und die Fläche $25\pi\approx78{,}5\,\mathrm{cm^2}$; das Symbol $\approx$ ist "etwa gleich". Der Radius erscheint bei der ersten Leistung in der Länge, die in $\mathrm{cm}$ gemessen und in der Fläche Quadratiert wird, die in $\mathrm{cm^2}$ gemessen wird.

Ein **cord** ist eine Strecke, das zwei Punkte des Umfanges verbindet. Die Senkrechten von der Mitte zu einem Akkord teilen es in der Hälfte. Wenn der Akkord in der Entfernung $d<r$ von der Mitte ist, bilden die Entfernung $d$, die Hälfte des Akkords und ein Radius ein rechtes Dreieck mit Hypotenuse $r$, also die Hälfte des Akkords $\sqrt{r^2-d^2}$.

Eine gerade **tangent** hat mit dem Umfang nur einen Punkt, den Berührungspunkt, und an diesem Punkt ist senkrecht zum Radius. Wenn $T$ der Berührungspunkt einer Tangente ist, die aus einem Punkt $P$ gezogen wird, ist Dreieck $OTP$ daher bei $T$ rechts-eckig.
:::

:::definizione{#settori titolo="Kreisbogen und Kreissektor"}
Ein Zentralwinkel hat seinen Scheitelpunkt in der Mitte der Scheibe. Die Seiten banden einen **arc**, einen Kreisabschnitt und einen **kreisförmigen Sektor**, den Teil der Scheibe zwischen den beiden Radien und dem Bogen. Ein Sektor mit Zentralwinkel $\alpha$ in Grad ist der Bruch $\dfrac{\alpha}{360^\circ}$ der Scheibe. Die Länge $\ell$ des Bogens und die Fläche $A$ des Sektors sind daher
$$
\ell=\frac{\alpha}{360^\circ}2\pi r,
\qquad A=\frac{\alpha}{360^\circ}\pi r^2.
$$
Mit $r=6\,\mathrm{cm}$ und $\alpha=60^\circ$ ist der Anteil $\dfrac16$. Der Bogen misst $\dfrac16\cdot12\pi=2\pi\approx6{,}28\,\mathrm{cm}$ und die Fläche des Sektors ist $\dfrac16\cdot36\pi=6\pi\approx18{,}85\,\mathrm{cm^2}$. Die Umgebung des Sektors umfasst den Bogen und die beiden Strahlen, also ist der Umfang $\ell+2r=2\pi+12\approx18{,}28\,\mathrm{cm}$.

Ein eingeschriebener Winkel hat seinen Scheitelpunkt am Kreis und seine Seiten durchqueren die beiden Endpunkte eines Bogens. Es misst die Hälfte des Zentralwinkels, der denselben Bogen unterwirft, der, dessen Seiten durch dieselben Endpunkte verlaufen: ein Zentralwinkel von $80^\circ$ entspricht einem eingeschriebenen Winkel von $40^\circ$. Wenn der Bogen ein Halbkreis ist, ist der Zentralwinkel ein gerader Winkel und der eingeschriebene Winkel ein rechter Winkel.
:::

:::esempio{titolo="Sehne und Abstand vom Mittelpunkt"}
Ein Akkord $AB$ eines Kreises mit Zentrum $O$ und Radius $5\,\mathrm{cm}$ ist in der Entfernung $3\,\mathrm{cm}$ vom Zentrum. In der Abbildung $OM$ ist das senkrechte von der Mitte zum Akkord, so dass es $3\,\mathrm{cm}$ misst und $M$ ist der Mittelpunkt von $AB$. Dreieck $OMA$ ist bei $M$ rechtwinklig und hat Hypotenuse $OA=5\,\mathrm{cm}$, also
$$
MA=\sqrt{5^2-3^2}=\sqrt{16}=4\,\mathrm{cm}.
$$
Der volle Akkord misst $AB=2\cdot4=8\,\mathrm{cm}$.

::struttura{cerchi="0,0,5" nodi="O,0,0;M,3,0;A,3,4;B,3,-4" linee="0,0 3,4;3,-4 3,4;0,0 3,0" quote="O,M,3 cm,0.5;O,A,5 cm,-0.8" titolo="Radius OA und Abstand OM bestimmen die halbe Länge der Sehne AB"}
:::

## Körper und Maßeinheiten

:::definizione{#volumi titolo="Prismen, Pyramiden und Rotationskörper"}
**Volume** misst den Raum, der von einem Festkörper belegt wird und wird in kubischen Einheiten, wie zum Beispiel $\mathrm{cm^3}$, ausgedrückt. Ein Prisma hat zwei gleiche und parallele Basen, die Polygone sind; die rechteckige Box ist das Prisma mit allen Gesichtern rechteckig. Ein Zylinder hat zwei Scheiben als Basen. Eine Pyramide hat ein Polygon als Basis und ein Kegel hat eine Scheibe als Basis; beide Ende in einem Wirbel. Die Höhe $h$ ist der senkrechte Abstand zwischen den beiden Basen oder zwischen dem Scheitel und der Ebene der Basis, und $A_b$ ist die Fläche der Basis.

| Fest | Volumen | Beispiel |
|---|---|---|
| Prisma | $A_bh$ | Box $3$, $4$, $12$: $3\cdot4\cdot12=144$ |
| Zylinder | $\pi r^2h$ | $r=3$, $h=10$: $90\pi\approx282{,}7$ |
| Pyramide | $\dfrac{A_bh}{3}$ | Quadratbasis der Seite $6$, $h=10$: $\dfrac{36\cdot10}{3}=120$ |
| Kegel | $\dfrac{\pi r^2h}{3}$ | $r=3$, $h=10$: $30\pi\approx94{,}2$ |
| Radius $r$ | $\dfrac43\pi r^3$ | $r=3$: $36\pi\approx113{,}1$ |

Der Zylinder, der Kegel und die Kugel sind Festkörper der Revolution, die durch Drehen einer ebenen Figur um eine Linie erhalten.

Der Faktor $\dfrac13$ betrifft nur die Volumen von Pyramiden und Kegeln. Die Oberfläche eines Festkörpers ist die Summe der Flächen der Teile, die ihn banden.

- Die Kugel hat eine Fläche von $4\pi r^2$.
- Die seitliche Oberfläche eines Zylinders, flach auf einer Ebene gelegt, ist ein Rechteck mit Seiten $2\pi r$ und $h$. Mit den beiden Basen ist die Gesamtfläche $2\pi rh+2\pi r^2$, die für $r=3$ und $h=10$ $60\pi+18\pi=78\pi\approx245{,}0$ wert ist. Ein oben geöffneter Zylinder hat nur einen Sockel.
- In einem rechten Kegel, mit dem Scheitel über der Mitte der Basis, ist die **slant Höhe** $s$ der Abstand vom Scheitel zum Kreis der Basis. Höhe, Radius und schräge Höhe bilden ein rechtes Dreieck, also $s=\sqrt{r^2+h^2}$, und die seitliche Fläche ist $\pi rs$. Mit $r=3$ und $h=4$ es gilt $s=5$ und die Seitenfläche ist $15\pi\approx47{,}1$.
:::

:::esempio{titolo="Raumdiagonale eines Kartons"}
Eine rechteckige Box hat Kanten (die Seiten seiner Gesichter) von $3$, $4$ und $12\,\mathrm{cm}$. Die Raumdiagonale verbindet zwei Eckpunkte, die nicht auf dem gleichen Gesicht liegen. Die Diagonale der Basis, ein Rechteck mit Seiten $3\,\mathrm{cm}$ und $4\,\mathrm{cm}$, misst $\sqrt{3^2+4^2}=5\,\mathrm{cm}$. Es ist senkrecht zur vertikalen Kante von $12\,\mathrm{cm}$, so dass die Raumdiagonale die Hypotenuse eines rechten Dreiecks ist und misst
$$
d=\sqrt{5^2+12^2}=\sqrt{169}=13\,\mathrm{cm}.
$$
Das Pythagorean Theorem wird zweimal aufgetragen und bei Kanten $a,b,c$ ergeben die beiden Stufen zusammen $d=\sqrt{a^2+b^2+c^2}$. In einem Würfel der Kante $a$ misst die Diagonale der Stirnfläche $\sqrt{a^2+a^2}=a\sqrt2$ und die Raumdiagonale $\sqrt{3a^2}=a\sqrt3$.
:::

:::osservazione{#unita-geometriche titolo="Umrechnung von Flächen- und Volumeneinheiten"}
Da $1\,\mathrm{m}=100\,\mathrm{cm}$ enthält ein Quadrat von Seite $1\,\mathrm{m}$ $100$ Reihen von $100$ Quadraten von Seite $1\,\mathrm{cm}$. Daher $1\,\mathrm{m^2}=100^2\,\mathrm{cm^2}=10000\,\mathrm{cm^2}$. Genauso wie $1\,\mathrm{m^3}=100^3\,\mathrm{cm^3}=1000000\,\mathrm{cm^3}$.

Das Fassungsvermögen eines Behälters wird in Litern gemessen, mit Symbol $\mathrm{L}$. Ein Liter ist das Volumen eines Würfels mit einer Kante von einem Dezimeter ($10\,\mathrm{cm}$), also $1\,\mathrm{L}=1\,\mathrm{dm^3}=1000\,\mathrm{cm^3}$.

Ein Behälter in Form einer rechteckigen Box hat eine interne Basis von $40\,\mathrm{cm}$ x $30\,\mathrm{cm}$ und enthält $6\,\mathrm{L}=6000\,\mathrm{cm^3}$ Wasser. Das Wasser nimmt eine rechteckige Box mit der gleichen Basis und Höhe $h$, also $40\cdot30\cdot h=6000$ und $h=\dfrac{6000}{1200}=5\,\mathrm{cm}$. Die Überprüfung gibt $1200\cdot5=6000\,\mathrm{cm^3}$. Der Wert ist die Höhe des Wassers; die Höhe des Tanks ist eine andere Menge, größer oder gleich $5\,\mathrm{cm}$.
:::

## Koordinaten, Mittelpunkte und geometrische Orte

:::definizione{#coordinate titolo="Abstand und Mittelpunkt"}
In der **Cartesischen Ebene** sind zwei orientierte senkrechte Linien fixiert, die horizontale $x$-Achse und die vertikale $y$-Achse, die sich am Ursprung treffen. Ein Punkt $P(x,y)$ hat zwei Koordinaten: die **abscissa**$x$ ist die horizontale Verschiebung vom Ursprung, positiv nach rechts; die**ordinate** $y$ ist die vertikale Verschiebung, positiv nach oben. Der Punkt $(3,-2)$ wird vom Ursprung aus erreicht, indem $3$ Einheiten nach rechts und $2$ nach unten bewegt werden.

Bei $A(x_1,y_1)$ und $B(x_2,y_2)$ sind die Unterschiede $x_2-x_1$ und $y_2-y_1$ die horizontalen und vertikalen Verschiebungen von $A$ bis $B$, die Beine eines rechten Dreiecks mit Hypotenuse $AB$. Bei dem Satz des Pythagoras
$$
AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.
$$
$A(1,2)$ und $B(4,6)$ sind $3$ und $4$, also $AB=\sqrt{9+16}=5$.

Der **-Mittelpunkt** eines Segments ist sein Punkt, der von den Endpunkten gleich weit entfernt ist, d. h. in gleicher Entfernung von beiden und seine Koordinaten die Durchschnittswerte ihrer Koordinaten sind:
$$
M=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right).
$$
Der Mittelpunkt von $(-2,5)$ und $(6,-1)$ ist $\left(\dfrac{-2+6}{2},\dfrac{5-1}{2}\right)=(2,2)$.

Der Abstand von $(x,y)$ zur Achse $x$ beträgt $|y|$ und der Abstand von der Achse $y$ $|x|$. Der Betrag ist die Zahl ohne Zeichen, und eine Entfernung ist positiv oder Null.
:::

:::definizione{#luoghi titolo="Geometrische Orte"}
Ein **Geometrischer Ort** ist die Gesamtheit aller Punkte mit einer gleichen Eigenschaft. Der Kreis ist zum Beispiel der Ort der Punkte in der Entfernung $r$ vom Zentrum.

Der **-Perpendicular-Bisektor** eines Segments $AB$ ist die Linie senkrecht zum Strecke in seiner Mitte, und es ist der Ort der Punkte äquidistant von $A$ und $B$. In Koordinaten wird der Zustand $PA=PB$ geschrieben $PA^2=PB^2$, der keine Wurzeln enthält. Mit $A(0,0)$, $B(4,2)$ und $P(x,y)$ hat man $x^2+y^2=(x-4)^2+(y-2)^2$. Wenn die Quadrate erweitert werden, werden die Begriffe $x^2$ und $y^2$ abgesagt und $0=-8x-4y+20$ bleibt: die Linie $2x+y=5$, die durch den Mittelpunkt $(2,1)$ geht.

In einem Dreieck treffen sich die Linien der folgenden vier Dreifachen an einem Punkt.

| Gerade | Was ich bin | Treffpunkt |
|---|---|---|
| Achsen der Seiten | senkrecht zu den Seiten an den mittleren Punkten | **Circulocentro**, gleich weit von den drei Eckpunkten |
| Bisektile | teilen jeden inneren Winkel in zwei gleiche Winkel | **Incenter**, gleich weit von drei Seiten |
| Median | Sie verbinden jeden Gipfel mit dem Mittelpunkt der anderen Seite | **Baricentro** |
| Höhen | senkrecht von jedem Gipfel zur Linie der gegenüberliegenden Seite | **orthozentrum** |

Der Zentrioid teilt sich in zwei Teile, der Teil in Richtung des Wirbels ist doppelt so groß (Verhältnis $2:1$): auf einem Median $9\,\mathrm{cm}$ lang ist er $6\,\mathrm{cm}$ vom Wirbel und $3\,\mathrm{cm}$ vom Mittelpunkt der Seite. Das Orthozentrum ist innerhalb von scharfen Dreiecken, ist der Winkel des rechten Winkels in rechten Dreiecken und ist außerhalb von obtuse Dreiecke. Die vier Punkte sind durch verschiedene Eigenschaften definiert und nehmen unterschiedliche Positionen ein; sie fallen nur in einem gleichseitigen Dreieck zusammen, das drei gleiche Seiten hat.
:::

:::osservazione{titolo="Koordinaten und Transformationen"}
Eine **Umwandlung** der Ebene verbindet mit jedem Punkt $(x,y)$ einen anderen Punkt und beschreibt, wie die Koordinaten geändert werden. Die folgenden drei werden auf $P(3,1)$ angewendet.

- Die **Translation** bewegt alle Punkte eines Vektors $(u,v)$, d. h. $u$ Einheiten horizontal und $v$ vertikal, also $(x,y)$ wird $(x+u,y+v)$. Mit dem Vektor $(2,-4)$ wird der Punkt $P$ $(5,-3)$.
- Die **Symmetrie** im Vergleich zu einer Geraden führt jeden Punkt auf der anderen Seite der Geraden in derselben Entfernung entlang der senkrechten Seite. In der $x$-Achse wird das Zeichen $y$ und $P$ $(3,-1)$; in der $y$-Achse wird das Zeichen $x$ und $P$ $(-3,1)$; in der Linie $y=x$ werden die Koordinaten ausgetauscht und $P$ $(1,3)$.
- Die **homotetia** Mitte $C$ und $k>0$ Verhältnis lässt $C$ stehen und multipliziert mit $k$ Abstand von $C$ von jedem anderen Punkt in derselben Richtung. Wenn das Zentrum der Ursprung ist, $(x,y)$ wird $(kx,ky)$ und, mit $k=2$, $P$ wird $(6,2)$.

Verschiebungen und Reflexionen bewahren Distanzen. Eine Dilation verwandelt jede Figur in eine ähnliche Figur, mit Skalierungsfaktor $k$.

Wenn das Zentrum $C$ nicht der Ursprung ist, wird die Verschiebung von $C$ nach $P$ mit $k$ multipliziert und ab $C$ angewendet. $C(1,2)$ und $k=2$ ist $(3-1,1-2)=(2,-1)$, das Doppel ist $(4,-2)$, also $P$ auf $(1+4,2-2)=(5,0)$. Das Zentrum bleibt fixiert und die Entfernung von $P$ von $C$ Doppel, von $\sqrt5$ bis $2\sqrt5$. Die Vervielfachung der Koordinaten von $P$ direkt durch $2$ ergibt $(6,2)$, was das Ergebnis der am Ursprung zentrierten Dilation ist.
:::

## Geraden und Schnittpunkte

:::definizione{#rette titolo="Steigung und Geradengleichung"}
Eine nichtvertikale Gerade wird durch die Punkte $(x,y)$ gebildet, die eine Gleichung $y=mx+q$ erfüllen. Die **Slope** $m$, auch Gradient genannt, ist die Änderung in $y$, wenn $x$ um eine Einheit zunimmt: wenn $m>0$ die Linie von links nach rechts steigt, wenn $m<0$ fällt. Die Zahl $q$ ist die Koordinaten des Punktes, an dem die Linie die $y$-Achse trifft, weil $x=0$ $y=q$ ergibt. In den Linien $y=2x+1$, $m=2$ und $q=1$.

Bei zwei Punkten der Linie mit verschiedenen Abszisse ist $m$ das Verhältnis der vertikalen Verschiebung zur horizontalen:
$$
m=\frac{y_2-y_1}{x_2-x_1}.
$$
Die Linie durch $(x_0,y_0)$ mit Steigung $m$ hat Gleichung $y-y_0=m(x-x_0)$. Für die Ziffern $(1,3)$ und $(3,7)$, $m=\dfrac{7-3}{3-1}=2$. Die Linie hat die Gleichung $y-3=2(x-1)$ oder $y=2x+1$.

Eine horizontale Linie hat Gleichung $y=k$ und Steigung Null. Eine vertikale Gerade hat Gleichung $x=k$: ihre Punkte haben die gleiche Abszisse, also in dem Verhältnis, das $m$ definiert, ist der Nenner Null und die Steigung nicht definiert.
:::

:::teorema{#parallelismo titolo="Parallelität, Orthogonalität und Abstand"}
Zwei verschiedene nicht-vertikale Geraden, mit Steigungen $m_1$ und $m_2$, sind parallel, wenn $m_1=m_2$ und senkrecht, wenn $m_1m_2=-1$. Die Linien $y=2x+1$ und $y=-\dfrac12x+4$ sind senkrecht, weil $2\cdot\left(-\dfrac12\right)=-1$. Eine vertikale Gerade $x=k$ und eine horizontale Linie $y=h$ sind immer senkrecht; dieser Fall wird von den Gleichungen erkannt, da eine vertikale Gerade keine Steigung hat.

Der Schnittpunkt von zwei Linien erfüllt beide Gleichungen, so dass es durch die Lösung des Systems gefunden wird, das sie bilden.

- Wenn das System genau eine Lösung hat, treffen sich die Linien an einem Punkt.
- Wenn das System keine Lösung hat, sind die Linien parallel und deutlich. Für die parallelen Geraden $y=2x+1$ und $y=2x-3$ reduziert sich die Gleichheit $2x+1=2x-3$ auf $1=-3$, was falsch ist.
- Wenn die beiden Gleichungen die gleichen Lösungen haben, stimmen die Linien überein. Dies ist der Fall für $y=2x+1$ und $2y=4x+2$.

Jede Zeile, einschließlich einer vertikalen, kann in Form $ax+by+c=0$ geschrieben werden, mit $a$ und $b$ nicht beide Null. Der Abstand von einem Punkt $P(x_0,y_0)$ von der Linie ist die Länge des senkrechten Segments, das von $P$ zur Linie gezogen wird, und es ist
$$
d=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}.
$$
Der Betrag entfernt das Zeichen, das von der Seite der Linie abhängt, auf der der Punkt liegt. Für $P(1,2)$ und die Linie $3x+4y+4=0$,
$$
d=\frac{|3\cdot1+4\cdot2+4|}{\sqrt{3^2+4^2}}=\frac{15}{5}=3.
$$
Wenn der Zähler Null ist, erfüllt $P$ die Gleichung, so dass er zur Linie gehört und der Abstand Null ist.
:::

:::esempio{titolo="Schnittpunkt als gemeinsame Bedingung"}
Am gemeinsamen Punkt der Zeilen $y=2x+1$ und $y=-x+7$ sind die beiden Ausdrücke für $y$ gleich, also $2x+1=-x+7$. Die Verschiebung der Begriffe mit $x$ auf die linke Seite und die Zahlen nach rechts ergibt $3x=6$, also $x=2$. Die erste Gleichung gibt $y=2\cdot2+1=5$ und die zweite gibt den gleichen Wert, $y=-2+7=5$.

In der Grafik ist die steigende Linie $y=2x+1$, die fallende Linie $y=-x+7$ und der markierte Punkt ist ihr Schnitt $(2,5)$.

::grafico{f="2*x+1; -x+7" xmin=-1 xmax=5 ymin=-1 ymax=9 punti="2,5,pieno" titolo="Die beiden Geraden haben den Punkt (2; 5) gemeinsam"}
:::

## Der Kreis in der kartesischen Ebene

:::definizione{#circonferenza-cartesiana titolo="Mittelpunkt und Radius aus der Gleichung"}
Ein Punkt $P(x,y)$ gehört zum Kreis mit Zentrum $(a,b)$ und Radius $r>0$, wenn seine Entfernung vom Zentrum $r$ ist. Die Gleichung zur Entfernungsformel wird durch die Quadratur ersetzt
$$
(x-a)^2+(y-b)^2=r^2.
$$
Der Kreis mit Zentrum $(2,-3)$ und Radius $5$ hat Gleichung $(x-2)^2+(y+3)^2=25$, wo $y+3$ von $y-(-3)$ kommt.

Die linke Seite ist das Quadrat der Entfernung vom Zentrum, und es mit $r^2$ zu vergleichen, stellt die Position eines Punktes.

- Der Punkt $(5,1)$ gibt $3^2+4^2=25$ an, also liegt er auf dem Kreis.
- Der Ursprung gibt $4+9=13<25$, also ist er innen.
- Der Punkt $(8,0)$ gibt $36+9=45>25$ an, also ist sie draußen.

Die Erweiterung der Quadrate macht die Gleichung zu $x^2+y^2-4x+6y-12=0$, und in dieser Form können die Mitte und der Radius nicht direkt gelesen werden. Sie werden durch **Vervollständigung der Quadrate** wiedergefunden.

1. Die Begriffe sind gruppiert und die Zahl wird nach rechts verschoben: $(x^2-4x)+(y^2+6y)=12$.
2. Der Ausdruck $x^2-4x$ wird zum Quadrat, indem $4$ hinzugefügt wird, das Quadrat der Hälfte des Koeffizienten von $x$: $x^2-4x+4=(x-2)^2$.
3. Genauso wie $y^2+6y+9=(y+3)^2$.
4. Die Zahlen $4$ und $9$ werden beidseitig hinzugefügt: $(x-2)^2+(y+3)^2=12+4+9=25$.

Das Zentrum ist $(2,-3)$ und der Radius $\sqrt{25}=5$. Eine Summe von Quadraten ist positiv oder Null. Wenn also die rechte Seite negativ ist, erfüllt kein Punkt die Gleichung; wenn sie Null ist, erfüllt nur die Mitte sie.
:::

:::osservazione{#intersezioni-circonferenza titolo="Lagebeziehungen zwischen Geraden und Kreisen"}
Eine Linie in der Entfernung $d$ von der Mitte eines Radiuskreises $r$ ist ein **secant** wenn $d<r$, mit zwei gemeinsamen Punkten, eine Tangente wenn $d=r$, mit nur einem gemeinsamen Punkt und eine äußere Linie wenn $d>r$, ohne gemeinsame Punkte.

Die Ersetzung der Gleichung der Linie in die des Kreises ergibt eine quadratische Gleichung, die in den drei Fällen zwei, eine oder keine Lösungen hat. Für den Kreis $x^2+y^2=25$, mit Zentrum, Ursprung und Radius $5$, ist die Linie $y=3$ in der Entfernung $3$ vom Zentrum und eine Sekante. Die Substitution ergibt $x^2+9=25$, das heißt $x^2=16$, und die gemeinsamen Punkte sind $(4,3)$ und $(-4,3)$.

Für zwei verschiedene Kreise, mit Radien $r_1$ und $r_2$ und Zentren in der Entfernung $d$, $d$ wird mit der Summe und mit der Differenz der Radien verglichen. In den Beispielen sind die Radien $5$ und $3$.

| Bedingung | Position und gemeinsame Punkte | Beispiel |
|---|---|---|
| $d>r_1+r_2$ | Außen, kein Punkt | $d=10$ |
| $d=r_1+r_2$ | Tangente außen, ein Punkt | $d=8$ |
| $\lvert r_1-r_2\rvert<d<r_1+r_2$ | secanti, zwei Punkte | $d=6$ |
| $d=\lvert r_1-r_2\rvert$ | Bestechung innen, ein Punkt | $d=2$ |
| $d<\lvert r_1-r_2\rvert$ | eins zur anderen, kein Punkt | $d=1$ |

Zwei Kreise mit dem gleichen Zentrum und dem gleichen Radius stimmen überein und haben unendlich viele gemeinsame Punkte. Dieser Fall unterscheidet sich von der inneren Tangenz, obwohl auch hier $d=\lvert r_1-r_2\rvert=0$.
:::

## Transformationen und Bereiche der Ebene

:::definizione{#trasformazioni titolo="Verschiebungen, Spiegelungen und Drehungen"}
Eine **isometrie** ist eine Transformation, die Distanzen und somit auch Winkel und Bereiche bewahrt. Verschiebungen, Spiegelungen und Drehungen sind Isometrien. Eine **Drehung** dreht alle Punkte im gleichen Winkel um einen festen Punkt, die Mitte; die Gegenuhr ist gegen die Uhr Zeiger.

| Verarbeitung | $(x,y)$ wird | $(3,2)$ wird |
|---|---|---|
| Transport von Vektoren $(u,v)$ | $(x+u,y+v)$ | $(4,-2)$ mit Vektor $(1,-4)$ |
| Symmetrie gegenüber der Achse $x$ | $(x,-y)$ | $(3,-2)$ |
| Symmetrie gegenüber der Achse $y$ | $(-x,y)$ | $(-3,2)$ |
| Symmetrie gegenüber der Geraden $y=x$ | $(y,x)$ | $(2,3)$ |
| Drehung von $90^\circ$ Uhr gegen den Ursprung | $(-y,x)$ | $(-2,3)$ |
| Drehung von $180^\circ$ um den Ursprung | $(-x,-y)$ | $(-3,-2)$ |

Verschiebungen und Rotationen bewahren auch die Orientierung, die Richtung, in der die Eckpunkte einer Figur aufeinander folgen; eine Reflexion kehrt sie um.

Wenn die Drehmitte $C(a,b)$ ist, wird die Verschiebung von $C$ auf den Punkt gedreht und ab $C$ aufgetragen. In der Rotation von $180^\circ$ wird der Verdrängungspunkt $(x-a,y-b)$ $(a-x,b-y)$, also geht der Punkt auf $(2a-x,2b-y)$. Mit $C(1,1)$ geht der Punkt $(3,2)$ auf $(2-3,2-2)=(-1,0)$.

Die Dilatation mit Zentrum sendet den Ursprung und Faktor $k>0$ $(x,y)$ bis $(kx,ky)$. Es bewahrt Winkel, vervielfacht Entfernungen um $k$ und Flächen um $k^2$, so dass es nur für $k=1$ eine Isometrie ist. Ein Kreis von Radius $r$ wird zu einem Kreis von Radius $kr$: mit $k=3$ wird der mit Zentrum $(1,0)$ und Radius $2$ der mit Zentrum $(3,0)$ und Radius $6$. In einer Isometrie bleibt der Radius gleich.
:::

:::esempio{titolo="Reihenfolge der Transformationen"}
In Absatz $P(2,1)$ gelten die Übertragung von Vektor $(3,0)$ und die Symmetrie gegenüber der Achse $y$. Wenn die Verschiebung zuerst durchgeführt wird, $P$ geht zu $Q(5,1)$ und die Reflexion dann sendet $Q$ zu $R(-5,1)$. In der Abbildung ist der Pfeil von $P$ bis $Q$ die Verschiebung und der Pfeil von $Q$ bis $R$ die Reflexion; $Q$ und $R$ sind in der gleichen Entfernung von der $y$-Achse.

Wird zuerst gespiegelt, so geht $P$ in $(-2,1)$ über und wird anschließend nach $(-2+3,1)=(1,1)$ verschoben. Der letzte Punkt ist $(-5,1)$ im ersten Fall und $(1,1)$ im zweiten, so dass das Ergebnis von der Reihenfolge der beiden Transformationen abhängt.

::struttura{punti="2,1,P;5,1,Q;-5,1,R" frecce="0,0,6,0,x;0,0,0,3,y;2,1,5,1;5,1,-5,1" riferimento=0 titolo="P wird nach Q verschoben und anschließend auf R gespiegelt"}
:::

:::definizione{#regioni titolo="Gleichzeitige Bedingungen in der Ebene"}
Eine Linie teilt die Ebene in zwei **Halbebenen**. Eine lineare Ungleichung in $x$ und $y$, eine Bedingung geschrieben mit $<$, $>$, $\le$ oder $\ge$, wird durch die Punkte von einem der beiden erfüllt. Mit $\le$ ("weniger als oder gleich") und $\ge$ gehören die Linienpunkte zur Region, mit $<$ und $>$ sind sie ausgeschlossen. Die Bedingung $x\ge2$ beschreibt die vertikale Gerade $x=2$ und die Punkte nach rechts; $y<3$ beschreibt die Punkte unterhalb der horizontalen Geraden $y=3$, ohne die Gerade.

Ein System erfordert die Bedingungen, um zusammenzuhalten, so beschreibt es die Schnittmenge der Regionen, ihren gemeinsamen Teil. Feststellung, ob ein Punkt zur Region des Systems gehört
$$
\begin{cases}
x\ge2\\
y<3
\end{cases}
$$
Die Koordinaten werden in beide Bedingungen ersetzt.

- Der Punkt $(4,1)$ gehört zu der Region, weil $4\ge2$ und $1<3$.
- Der Punkt $(4,3)$ liegt außerhalb der Region, weil $3<3$ falsch ist.

Eine dem System hinzugefügte Gleichung beschränkt die Region auf die Punkte der entsprechenden Kurve. Mit $y=1$ bleiben die Punkte der Linie $y=1$, die $x\ge2$ haben.
:::
