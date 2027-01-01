---
titolo: "Druck in ruhenden Fluiden"
sommario: "Druck, hydrostatisches Grundgesetz, hydraulische Presse, kommunizierende Gefäße und Manometer."
---

## Definition des Drucks

:::definizione{#pressione titolo="Normalkraft pro Flächeneinheit"}
Eine **Kraft** kann schieben oder ziehen. Ihr **Betrag** gibt an, wie stark sie ist. Er wird in Newton gemessen, mit dem Einheitenzeichen $\mathrm N$. Eine Kraft wirkt **normal** zu einer Fläche, wenn sie senkrecht auf ihr steht, also mit ihr einen rechten Winkel bildet. Das Symbol $F_\perp$ liest man als „F senkrecht“. Es bezeichnet den Betrag einer Normalkraft.

Wenn Sand mit der Handfläche gedrückt wird und dann mit derselben Kraft, mit einem einzigen Finger, sinkt der Finger tiefer, weil die gleiche Kraft auf einen kleineren Bereich wirkt. **Druck** ist die Größe, die diesen Effekt misst, d.h. die Normalkraft, die auf jede Einheit wirkt. Wenn eine normale Kraft von der Stärke $F_\perp$ gleichmäßig über eine Fläche von $A$ verteilt ist, d.h. dass gleiche Teile der Oberfläche gleiche Teile der Kraft empfangen, ist der Druck

$$
p=\frac{F_\perp}{A}.
$$

Die Fläche wird in Quadratmetern gemessen ($\mathrm m^2$), so dass der Druck in Newton pro Quadratmeter gemessen wird. Diese Einheit wird **pascal**, Symbol $\mathrm{Pa}$ und $1\,\mathrm{Pa}=1\,\mathrm{N/m^2}$ genannt.

Eine gegenüber der Oberfläche geneigte Kraft zerfällt in zwei Teile, die sogenannte Komponenten, ein senkrechtes und ein parallel zur Oberfläche. Nur die senkrechte Komponente trägt zum Druck bei.

Die Verteilung der gleichen Kraft über das Doppelte der Fläche gibt die Hälfte des Drucks, weil der Nenner von $\dfrac{F_\perp}{A}$ verdoppelt. Die Gesamtkraft, die auf einer Oberfläche drückt, wird **load** genannt. Die Last kennen und den Druck kennen sind daher zwei verschiedene Informationen.

Ein **Fluid** ist eine Substanz, die die Form des Behälters wie eine Flüssigkeit oder ein Gas fließt und nimmt. In einer Flüssigkeit in Ruhe ist der Druck an einem Punkt eine **scalar**-Menge, d.h. es wird durch eine einzelne Zahl mit ihrer Einheit ohne Richtung beschrieben. Die Kraft, die die Flüssigkeit auf ein kleines Stück Wand ausübt, ist dagegen senkrecht zur Wand. Die Richtung dieser Kraft hängt daher davon ab, wie die Wand ausgerichtet ist.

Für eine flache Wand bei gleichmäßigem Druck, d.h. bei gleichem Wert an jedem Punkt, beträgt die Größe der Gesamtkraft $pA$. Wenn sich der Druck von einem Punkt der Wand zum anderen ändert, ist $\dfrac{F_\perp}{A}$ der **durchschnittliche Druck**, das heißt der gleichmäßige Druck, der die gleiche Gesamtkraft geben würde.
:::

:::esempio{titolo="Dieselbe Kraft auf zwei Flächen"}
Eine Kraft von $60\,\mathrm N$ ist auf $0{,}02\,\mathrm m^2$ verteilt. Der Druck ist

$$
p_1=\frac{60\,\mathrm N}{0{,}02\,\mathrm m^2}=3000\,\mathrm{Pa}.
$$

Die gleiche Ladung verteilt auf $0{,}04\,\mathrm m^2$ produziert

$$
p_2=\frac{60\,\mathrm N}{0{,}04\,\mathrm m^2}=1500\,\mathrm{Pa}.
$$

Die Kraft bleibt sechzig Newtons. Um sie aus jedem Druck zu finden, multipliziert sie sich mit dem Bereich, also $3000\cdot0{,}02=1500\cdot0{,}04=60$ in SI-Einheiten. Die Abkürzung SI steht für das Internationale System der Einheiten, das den Meter, das Kilogramm ($\mathrm{kg}$), das Newton und den Pascal umfasst.
:::

:::esempio{#pressione-media titolo="Eine Fläche mit zwei Drücken"}
Das Kilopascal, Symbol $\mathrm{kPa}$, entspricht $1000\,\mathrm{Pa}$. Auf einer Platte befinden sich zwei angrenzende Bereiche, nämlich eine neben der anderen. Die Fläche der ersten ist $0{,}030\,\mathrm m^2$ und der Druck $2{,}0\,\mathrm{kPa}$. Die Fläche der zweiten ist $0{,}020\,\mathrm m^2$ und der Druck ist $5{,}0\,\mathrm{kPa}$. Die Kräfte wirken von derselben Seite.

Auf jeder Region ist die Kraft der Druck, in Paskalen, mal die Fläche der Region.

$$
\begin{aligned}
F_1&=2000\,\mathrm{Pa}\cdot0{,}030\,\mathrm m^2=60\,\mathrm N\\[6pt]
F_2&=5000\,\mathrm{Pa}\cdot0{,}020\,\mathrm m^2=100\,\mathrm N
\end{aligned}
$$

Die Gesamtkraft beträgt $60\,\mathrm N+100\,\mathrm N=160\,\mathrm N$ und die Gesamtfläche beträgt $0{,}030\,\mathrm m^2+0{,}020\,\mathrm m^2=0{,}050\,\mathrm m^2$. Über den gesamten Bereich ist der mittlere Druck, geschrieben $\bar p$ und gelesen "p bar",

$$
\bar p=\frac{160\,\mathrm N}{0{,}050\,\mathrm m^2}=3200\,\mathrm{Pa}=3{,}2\,\mathrm{kPa}.
$$

Der einfache Durchschnitt der beiden Drucke ist $\dfrac{2{,}0+5{,}0}{2}\,\mathrm{kPa}=3{,}5\,\mathrm{kPa}$. Multipliziert mit der Gesamtfläche würde geben $3500\cdot0{,}050\,\mathrm N=175\,\mathrm N$, die anders ist als die wahre Kraft von $160\,\mathrm N$. Bei Regionen mit ungleicher Fläche zählt jeder Druck proportional zum Gebiet, über das er wirkt. Der mittlere Druck gibt die gleiche Gesamtkraft, während die Drücke der einzelnen Regionen beschreiben, wie diese Kraft verteilt wird.

Im Diagramm zeigt die horizontale Achse die Fläche in Quadratdezimetern. Ein Quadratdezimeter ($\mathrm{dm^2}$) ist ein Quadrat von Seite $10\,\mathrm{cm}$ und beträgt $0{,}01\,\mathrm m^2$, so dass die beiden Zonen $3$ und $2\,\mathrm{dm^2}$ messen.

::grafico{linee="0,2 3,2;3,5 5,5" asintoti="x=3;y=3.2" nomi="A (dm²),p (kPa)" xmin=0 xmax=5.5 ymin=0 ymax=6 titolo="Die Abszisse zeigt die von einem Rand aus aufsummierte Fläche in Quadratdezimetern. Der breitere Abschnitt trägt stärker zum gestrichelt dargestellten Mittelwert bei."}
:::

## Druckeinheiten

:::osservazione{#unita titolo="Pascal und Umrechnung von Flächeneinheiten"}
Ein Pascal ist ein Newton pro Quadratmeter. Das Präfix "kilo" bedeutet tausend, also $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$.

Viele Flächen sind in Quadratzentimetern angegeben ($\mathrm{cm^2}$). Ein Zentimeter ist der hundertste Teil eines Meters, das heißt $1\,\mathrm{cm}=0{,}01\,\mathrm m=10^{-2}\,\mathrm m$. Ein Quadratzentimeter ist ein Quadrat von Seite $1\,\mathrm{cm}$, also ist seine Fläche

$$
1\,\mathrm{cm^2}=0{,}01\,\mathrm m\cdot0{,}01\,\mathrm m=0{,}0001\,\mathrm m^2=10^{-4}\,\mathrm m^2.
$$

Der Exponent verdoppelt sich, von $-2$ auf $-4$, weil die Fläche zwei Längenfaktoren enthält. Folgende

$$
1\,\mathrm{N/cm^2}=\frac{1\,\mathrm N}{10^{-4}\,\mathrm m^2}=10^4\,\mathrm{Pa}=10\,000\,\mathrm{Pa}.
$$

Beispiel. Ein **Pistone** ist eine Scheibe, die in einen Zylinder fließt, ohne die Flüssigkeit durchlassen zu lassen. Ein **Unterdruck** ist ein Druck, der niedriger ist als der, der zum Vergleich genommen wird. Auf einem Kolben von $25\,\mathrm{cm^2}$ entspricht ein Unterdruck von $8\,\mathrm{kPa}$ in Bezug auf die andere Seite einer resultierenden Kraft, d.h. einer Differenz zwischen den Kräften auf den beiden Seiten, von $8000\cdot25\cdot10^{-4}\,\mathrm N=20\,\mathrm N$. In dieser Berechnung $8\,\mathrm{kPa}=8000\,\mathrm{Pa}$ und $25\,\mathrm{cm^2}=25\cdot10^{-4}\,\mathrm m^2$. Seine Richtung ist von der Hochdruckseite in Richtung der Unterdruckseite.
:::

:::esempio{#taratura-pistone titolo="Einen Sensor mit einer bekannten Kraft kalibrieren"}
Ein Drucksensor ist ein Instrument, das den Druck misst und den Wert zeigt, den man als Lesegerät bezeichnet. Ein Sensor zu kalibrieren bedeutet, seine Messwerte mit Drücken von bekanntem Wert zu vergleichen.

Ein Kolben mit einer Fläche von $20\,\mathrm{cm^2}$ kommuniziert mit einem Sensor. Die Messung wird vor dem Hinzufügen einer Last Null, d.h. das Instrument zeigt Null am Anfang an, also nach dem Hinzufügen der Last ist die Messung nur die Druckerhöhung, geschrieben $\Delta p$. Der griechische Buchstabe $\Delta$ wird "delta" gelesen und steht für eine Veränderung oder einen Unterschied.

Eine Last von $8\,\mathrm N$ wirkt auf Fläche $20\,\mathrm{cm^2}=20\cdot10^{-4}\,\mathrm m^2=0{,}0020\,\mathrm m^2$, dann produziert

$$
\Delta p=\frac{8\,\mathrm N}{0{,}0020\,\mathrm m^2}=4000\,\mathrm{Pa}.
$$

Wenn ein zweites Werkzeug in $\mathrm{N/cm^2}$ liest, zeigt es $\dfrac{8}{20}=0{,}40$. Beide Werte beschreiben die gleiche Last, die über den gleichen Bereich verteilt ist.

Bei unverändertem Kolben ist die Druckerhöhung die Last, die durch einen festen Bereich geteilt wird, so dass der Graph der Druckerhöhung gegen die zusätzliche Last eine Gerade durch den Ursprung ist, d.h. durch den Punkt mit Nulllast und Nullerhöhung. Die **Slope** einer Geraden ist das Verhältnis zwischen der Höhe der Geraden und der Höhe der waagerechten Bahn. In diesen Einheiten ist die Steigung

$$
\frac{4000\,\mathrm{Pa}}{8\,\mathrm N}=500\,\mathrm{Pa/N}.
$$

Das **Intercept** ist der Wert, den die Gerade bei Nulllast nimmt. In einer idealen Kalibrierung und ohne ungezählte Anfangslast ist der Abfang Null. Ein anderer Abfangabschnitt als Null bedeutet, dass die Null des Instruments verschoben wird. In diesem Fall wird die Steigung immer noch aus der Differenz zwischen zwei Messwerten gefunden, geteilt durch die Differenz zwischen den beiden Lasten, da der Offset der Null in beiden Messwerten und Absagen in der Subtraktion gleich ist.

::grafico{f="0.5*x" punti="0,0,pieno;8,4,pieno" nomi="F (N),Δp (kPa)" xmin=0 xmax=10 ymin=0 ymax=6 titolo="Einer Kraft von 8 N entsprechen 4 kPa. Die in kPa/N abgelesene Steigung entspricht 500 Pa/N."}
:::

## Hydrostatisches Grundgesetz

::::teorema{#stevino titolo="Druck und Tiefe"}
Wer in den Pool taucht, fühlt den Druck auf die Ohren, wenn er abfällt. Stevins Gesetz sagt, wie viel. Vier Mengen erscheinen darin.

- Die **Dichte** einer Flüssigkeit ist die Masse in jeder Volumeneinheit. Es ist mit dem griechischen Buchstaben $\rho$ geschrieben, "rho" gelesen und wird in Kilogramm pro Kubikmeter ($\mathrm{kg/m^3}$) gemessen. Ein Kubikmeter Wasser hat eine Masse von $1000\,\mathrm{kg}$, so dass die Dichte des Wassers $1000\,\mathrm{kg/m^3}$ beträgt.
- Das **Gravitationsfeld** $g$ ist das Gewicht, in Newton, jedes Kilogramm Masse. In der Nähe der Erdoberfläche ist es etwa $9{,}8\,\mathrm{N/kg}$ wert und in den Beispielen dieses Kapitels ist es auf $10\,\mathrm{N/kg}$ gerundet.
- Die **Tiefe** $h$ ist der vertikal gemessene Abstand zwischen dem Punkt und der flüssigen Oberfläche darüber.
- $p_0$, "p null" ist der auf die flüssige Oberfläche wirkende Druck, z.B. der Druck der Luft.

In einer Flüssigkeit mit konstanter Dichte $\rho$, mit gleichmäßigem Gravitationsfeld $g$, ist der Druck in der vertikalen Tiefe $h$ unter der Oberfläche bei Druck $p_0$
$$
p=p_0+\rho gh.
$$
Der Begriff $\rho gh$ ist die Druckerhöhung aufgrund der Flüssigkeit über dem Punkt.

Um zwei Punkte in derselben Flüssigkeit in Tiefen $h_1$ und $h_2$ zu vergleichen, wird für jeden von ihnen das Gesetz geschrieben und die beiden subtrahiert. Der Begriff $p_0$ ist bei beiden gleich und storniert, so dass das Ergebnis $p_2-p_1=\rho g(h_2-h_1)$ ist.

:::dimostrazione
Betrachten wir eine imaginäre vertikale Flüssigkeitssäule, die von der Oberfläche bis in die Tiefe $h$ reicht, mit Grundfläche $A$ und Höhe $h$. Diese Kräfte wirken auf die Säule.

- Im unteren Bereich übt die Flüssigkeit darunter die Aufwärtskraft $pA$ aus, wobei $p$ der Druck in der Tiefe $h$ ist.
- Oben übt der äußere Druck die Abwärtskraft $p_0A$ aus.
- Das Gewicht der Säule wirkt nach unten. Das Volumen der Säule ist $Ah$, seine Masse ist die Dichte mal das Volumen, das ist $\rho Ah$, und sein Gewicht ist die Masse mal $g$, das ist $\rho Ahg$.
- Die Seitenkräfte sind horizontal, weil sie senkrecht zu den vertikalen Seiten der Säule sind. Sie haben daher keine Vertikalkomponente.

Die Spalte ist in Ruhe, also ist die Summe der vertikalen Kräfte Null. Die Zählung der Aufwärtskräfte als positiv ergibt $pA-p_0A-\rho Ahg=0$, das ist $pA=p_0A+\rho Ahg$. Beide Seiten sind durch $A>0$ geteilt, was abbricht, und das Ergebnis ist $p=p_0+\rho gh$.
:::
::::

:::esempio{titolo="Drücke in zwei Höhen"}
Die **Tit** eines Punktes ist seine Höhe, gemessen in senkrechter Höhe. In Wasser mit $\rho=1000\,\mathrm{kg/m^3}$ und $g=10\,\mathrm{N/kg}$ ist das Produkt $\rho g$

$$
\rho g=1000\cdot10\,\mathrm{Pa/m}=10\,000\,\mathrm{Pa/m}=10\,\mathrm{kPa/m},
$$

so steigt der Druck für jeden Meter Tiefe um $10\,\mathrm{kPa}$. Diese Zunahme pro Meter, das heißt $\rho g$, wird in diesem Kapitel als **gradient** bezeichnet.

Zwei Punkte $2$ und $5\,\mathrm m$ unterhalb derselben Fläche haben einen Höhenunterschied von $3\,\mathrm m$. Ihre Drücke unterscheiden sich um $10\,\mathrm{kPa/m}\cdot3\,\mathrm m=30\,\mathrm{kPa}$. Ein horizontaler Abstand zwischen den beiden Punkten ändert den Unterschied nicht, da im Gesetz nur der vertikale Höhenunterschied $h_2-h_1$ erscheint.
:::

::grafico{f="10*x" nomi="h (m),Δp (kPa)" punti="2,20,pieno,A;5,50,pieno,B" xmin=0 xmax=6 ymin=0 ymax=65 titolo="Im Wasser beträgt die Steigung 10 kPa je Meter. Bei 3 m Höhenunterschied zwischen A und B steigt der Druck um 30 kPa"}

:::esempio{#densita-da-pressioni titolo="Dichte und Oberflächendruck ableiten"}
In einem geschlossenen Gefäß sind die Flüssigkeitsdichte und der Oberflächendruck unbekannt. Zwei absolute Sensoren, d.h. Sensoren, die den Druck ab Null des Vakuums messen, lesen $104\,\mathrm{kPa}$ zu $0{,}50\,\mathrm m$ Tiefe und $120\,\mathrm{kPa}$ zu $2{,}50\,\mathrm m$. Die Flüssigkeit ist gleichförmig, das heißt, sie hat an jedem Punkt die gleiche Dichte und $g=10\,\mathrm{N/kg}$.

Das Gesetz Stevins für die beiden Punkte geschrieben gibt $104\,\mathrm{kPa}=p_0+\rho g\cdot0{,}50\,\mathrm m$ und $120\,\mathrm{kPa}=p_0+\rho g\cdot2{,}50\,\mathrm m$. Die Subtraktion der ersten Gleichheit von der zweiten eliminiert den Oberflächendruck $p_0$. Die Trennung durch die Tiefendifferenz ergibt den Gradienten.

$$
\rho g=\frac{(120-104)\,\mathrm{kPa}}{(2{,}50-0{,}50)\,\mathrm m}
       =\frac{16\,\mathrm{kPa}}{2{,}00\,\mathrm m}
       =8{,}0\,\mathrm{kPa/m}.
$$

Die Verteilung des Gradienten, $8000\,\mathrm{Pa/m}$, durch das Gravitationsfeld gibt die Dichte.

$$
\rho=\frac{8000\,\mathrm{Pa/m}}{10\,\mathrm{N/kg}}=800\,\mathrm{kg/m^3}.
$$

Dann geht man von jedem Punkt zur Oberfläche hinauf. Der erste Punkt ist bei $0{,}50\,\mathrm m$ Tiefe, also steigt der Druck zwischen der Oberfläche und diesem Punkt um $8{,}0\cdot0{,}50=4{,}0\,\mathrm{kPa}$. Diese Zunahme wird vom Lesen abgezogen und $p_0=104\,\mathrm{kPa}-4{,}0\,\mathrm{kPa}=100\,\mathrm{kPa}$. Aus dem zweiten Punkt werden $8{,}0\cdot2{,}50=20\,\mathrm{kPa}$ abgezogen und der gleiche Wert wiedergefunden: $120\,\mathrm{kPa}-20\,\mathrm{kPa}=100\,\mathrm{kPa}$.

Mit einer Messung passt mehr als ein Paar Dichte und Oberflächendruck dazu. Die einzige Messwert von $104\,\mathrm{kPa}$ zu $0{,}50\,\mathrm m$ wird mit $\rho=800\,\mathrm{kg/m^3}$ und $p_0=100\,\mathrm{kPa}$, und Sie erhalten auch mit $\rho=1000\,\mathrm{kg/m^3}$ und $p_0=99\,\mathrm{kPa}$, weil $99+10\cdot0{,}50=104$. Das Paar ist einzigartig, wenn eine der beiden Größen bekannt ist oder ein zweiter Druck in einer anderen Tiefe gemessen wird.

::grafico{f="100+8*x" punti="0,100,pieno;0.5,104,pieno,A;2.5,120,pieno,B" nomi="h (m),p (kPa)" xmin=0 xmax=3 ymin=94 ymax=127 titolo="Der Achsenabschnitt entspricht dem Druck an der Oberfläche. Zwischen A und B steigt der Druck auf 2 m um 16 kPa."}
:::

:::esempio{#spinta-su-parete titolo="Druckkraft auf eine senkrechte Wand"}
Eine rechteckige Platte ist vertikal, $0{,}30\,\mathrm m$ breit und ist in Wasser eingetaucht. Sein oberer Rand ist $0{,}20\,\mathrm m$ unter der Oberfläche und der untere Rand ist $0{,}80\,\mathrm m$. Die andere Seite der Platte ist der gleichen Atmosphäre ausgesetzt, die auf der Wasseroberfläche drückt. Die Luft drückt daher auf beiden Seiten mit gleichem Druck, und nur der Druckunterschied $\Delta p=\rho gh$ durch das Wasser zählt auf der Platte.

Bei Gradienten $10\,\mathrm{kPa/m}$ beträgt der Druckunterschied am oberen Rand $10\cdot0{,}20=2\,\mathrm{kPa}$ und am unteren Rand $10\cdot0{,}80=8\,\mathrm{kPa}$.

Der Druckunterschied variiert linear, d.h. er steigt für jeden Zentimeter Tiefe um den gleichen Betrag an. Die Platte ist ein Rechteck, so dass alle horizontalen Streifen gleicher Höhe den gleichen Bereich haben. Die zentrale Höhe der Platte ist bei $0{,}50\,\mathrm m$ Tiefe, wo der Druckunterschied ist $5\,\mathrm{kPa}$. Streifen gleich weit von der mittleren Höhe sind paarweise. Die Streifen bei $0{,}30$ und $0{,}70\,\mathrm m$ haben $3$ und $7\,\mathrm{kPa}$, und ihr Durchschnitt ist $5\,\mathrm{kPa}$. Das gleiche gilt für jedes Paar, also ist der Mittelwert über die ganze Platte

$$
\bar p=\frac{2\,\mathrm{kPa}+8\,\mathrm{kPa}}{2}=5\,\mathrm{kPa}.
$$

Die Höhe der Platte ist $0{,}80-0{,}20=0{,}60\,\mathrm m$ und seine Fläche ist $0{,}30\cdot0{,}60\,\mathrm m^2=0{,}18\,\mathrm m^2$. Die Kraft ist der mittlere Druck mal der Bereich.

$$
F=5000\,\mathrm{Pa}\cdot0{,}30\cdot0{,}60\,\mathrm m^2=900\,\mathrm N.
$$

Diese Berechnung gibt die Größe der Gesamtkraft an. Ein gleichmäßiger Druck von $5\,\mathrm{kPa}$ auf der gesamten Platte würde das gleiche Modul geben, während die Kräfte auf den einzelnen Streifen unterschiedlich wären.

::grafico{poligoni="0.2,0 0.8,0 0.8,8 0.2,2" linee="0.2,2 0.8,8" segmenti="0.2,5,0.8,5" punti="0.2,2,pieno;0.5,5,pieno;0.8,8,pieno" xmin=0 xmax=1 ymin=0 ymax=9 nomi="h (m),Δp (kPa)" titolo="Von der Oberkante zur Unterkante steigt der Druck von 2 auf 8 kPa. Die gestrichelte Linie zeigt den Mittelwert von 5 kPa."}
:::

## Absolutdruck und Relativdruck

:::definizione{#assoluta titolo="Den Bezugspunkt wählen"}
**Leer** ist ein Raum ohne Materie, in dem der Druck Null ist. **Absolutdruck** ist der Druck, der von einem Vakuum ausgehend gemessen wird und $p_{\mathrm{ass}}$ geschrieben wird. Der **Atmosphärendruck** ist der Luftdruck, der die Erde umgibt. Auf dem Meeresspiegel ist es etwa $101\,\mathrm{kPa}$ absolut, und in den Beispielen ist es auf $100\,\mathrm{kPa}$ abgerundet.

Viele Instrumente messen, wie viel ein Druck einen anderen Druck übersteigt, gewählt als Referenz und geschrieben $p_{\mathrm{rif}}$. Der **-Gauge-Druck** oder der Druck im Verhältnis zu dieser Referenz ist der Unterschied

$$
p_{\mathrm{rel}}=p_{\mathrm{ass}}-p_{\mathrm{rif}}.
$$

Für ein offenes Gefäß ist der meiste Bezug der atmosphärische Druck, weil die Luft auf die flüssige Oberfläche drückt. In einem verschlossenen Gefäß über der Flüssigkeit befindet sich ein Gas mit einem eigenen Druck, das nicht gleich atmosphärischen Druck benötigt.

Mit einer Atmosphäre bei $100\,\mathrm{kPa}$ und einem Gradienten von $10\,\mathrm{kPa/m}$, in Wasser in der Tiefe von $1{,}5\,\mathrm m$ ist der Anstieg durch Wasser $10\cdot1{,}5=15\,\mathrm{kPa}$. Der absolute Druck ist $100+15=115\,\mathrm{kPa}$ und der Relativdruck im Verhältnis zur Atmosphäre $115-100=15\,\mathrm{kPa}$.

Eine Membran ist eine dünne Platte, die zwei Räume trennt. Wenn eine flache Membran die Atmosphäre von einem Gas bei $90\,\mathrm{kPa}$ Absoluten trennt, beträgt der Relativdruck des Gases $90-100=-10\,\mathrm{kPa}$. Das Minuszeichen zeigt, dass der Druck unter dem Referenzpunkt liegt. Die Kräfte auf den beiden Membranseiten haben entgegengesetzte Richtungen, so dass die resultierende Kraft der Unterschied zwischen den beiden Kräften ist und von der Druckdifferenz abhängt.
:::

:::esempio{#tre-riferimenti titolo="Drei Ablesungen für denselben Punkt"}
Ein verschlossenes Behältnis enthält Wasser. Das Gas über der Flüssigkeit ist bei einem absoluten Druck von $103\,\mathrm{kPa}$ und die Umgebung bei einem absoluten Druck von $98\,\mathrm{kPa}$. Bei Gradienten $10\,\mathrm{kPa/m}$ ist bei $1{,}5\,\mathrm m$ unter der Oberfläche der absolute Druck $103+10\cdot1{,}5=118\,\mathrm{kPa}$.

Ein gemessener Sensor von außen zieht den äußeren Druck ab und zeigt $118-98=20\,\mathrm{kPa}$ an. Ein Sensor, der das Gas im Behälter erfasst, entzieht den Gasdruck und zeigt $118-103=15\,\mathrm{kPa}$ an.

| Position | Absolut | Außen | Gas |
| --- | ---: | ---: | ---: |
| Externe Umwelt | 98 kPa | 0 kPa | -5 kPa |
| Innenfläche | 103 kPa | 5 kPa | 0 kPa |
| A 1,5 m Tiefe | 118 kPa | 20 kPa | 15 kPa |

Die Differenz zwischen den Drücken an zwei Positionen ist in jeder Spalte gleich, da die beiden Werte den gleichen Bezugsnull teilen. So beträgt die Zunahme zwischen der Innenfläche und dem untergetauchten Sensor $118-103=15\,\mathrm{kPa}$ in Beträgen und $20-5=15\,\mathrm{kPa}$ in Bezug auf die Umgebung.

Die Kraft auf einer Wand hängt von der Differenz zwischen den Drücken ab, die tatsächlich auf ihren beiden Flächen wirken. Zwei Messwerte werden verglichen, nachdem beide in der gleichen Referenzskala ausgedrückt wurden.

::grafico{f="5+10*x;10*x" legenda="\text{Außendruck als Bezug};\text{Gas als Bezug}" punti="1.5,20,pieno;1.5,15,pieno" nomi="h (m),p_rel (kPa)" xmin=0 xmax=2 ymin=0 ymax=28 titolo="Die obere Gerade bezieht sich auf den Außendruck, die andere auf den Gasdruck im Inneren. Der Druckgradient ist in beiden Fällen gleich."}
:::

## Pascalsches Prinzip

:::teorema{#pascal titolo="Eine Druckänderung übertragen"}
Eine Flüssigkeit ist **unverständlich**, wenn ihr Volumen nicht verändert wird, auch wenn sie gedrückt wird. Flüssigkeiten sind zu einer sehr guten Annäherung unkompressibel. Eine Flüssigkeit ist in einem Behälter, aus dem sie nicht herauskommt, verschlossen.

In einer geschlossenen, ruhenden, unkompressiblen Flüssigkeit wird eine Druckänderung, die an einem Punkt aufgetragen wird, durch die Flüssigkeit übertragen. Wenn sich die Form des Behälters und die Tiefe nicht ändern, bleibt die $\rho gh$-Permektion jedes Punktes gleich, und die gleiche Veränderung, die an der Oberfläche auferlegt wird, wird an jedem Punkt hinzugefügt.

Ein **Hydraulischer Druck** besteht aus zwei Zylindern aus verschiedenen Bereichen, die mit Flüssigkeit gefüllt und miteinander verbunden sind, jeweils mit einem Kolben verschlossen. Ideal ist es, wenn Reibung und Flüssigkeitsverluste vernachlässigt werden. Eine zusätzliche Kraft $F_1$ auf dem Kolben der Fläche $A_1$ erhöht den Druck um $\dfrac{F_1}{A_1}$. Die gleiche Zunahme erreicht den Kolben der Fläche $A_2$, wo es die zusätzliche Kraft $F_2$ produziert. In einer idealen Presse mit Kolben in gleicher Höhe und demselben Außendruck auf beiden Kolben erfüllen die zusätzlichen Kräfte daher

$$
\frac{F_1}{A_1}=\frac{F_2}{A_2}.
$$

Mit $A_1=5\,\mathrm{cm^2}$, $A_2=25\,\mathrm{cm^2}$ und $F_1=16\,\mathrm N$, der Druckanstieg ist $\dfrac{16\,\mathrm N}{5\,\mathrm{cm^2}}=3{,}2\,\mathrm{N/cm^2}$. Der große Kolben entwickelt $3{,}2\,\mathrm{N/cm^2}\cdot25\,\mathrm{cm^2}=80\,\mathrm N$.

Wenn der kleine Kolben um $5\,\mathrm{cm}$ vorrückt und die Flüssigkeit nicht komprimierbar ist, ist das verdrängte Volumen die Fläche mal der Vorstoß, das heißt $5\,\mathrm{cm^2}\cdot5\,\mathrm{cm}=25\,\mathrm{cm^3}$. Der große Kolben bewegt sich heraus, um Platz für das gleiche Volumen zu machen, so dass er sich um $\dfrac{25\,\mathrm{cm^3}}{25\,\mathrm{cm^2}}=1\,\mathrm{cm}$ bewegt. Das Flächenverhältnis erhöht die Kraft und reduziert die Verschiebung.

Ein Kreiskolben mit Radius $r$ hat einen Bereich von $\pi r^2$, wo $\pi$ "griechisch" und ist etwa $3{,}14$. Das Verhältnis der Flächen von zwei Kreiskolben ist daher das Quadrat des Verhältnisses ihrer Radien. Bei Radien von $8$ und $16\,\mathrm{cm}$ beträgt das Verhältnis der Radien $2$ und das Verhältnis der Bereiche und Kräfte $2^2=4$.
:::

:::esempio{#corsa-e-lavoro titolo="Die Kraft nimmt zu und der Hub wird kürzer"}
Der **Lauf** eines Kolbens ist der Abstand, den er bewegt. In der idealen Presse wirkt eine zusätzliche Last von $16\,\mathrm N$ auf einen Kolben von $4\,\mathrm{cm^2}$. Ein zweiter Kolben hat $12\,\mathrm{cm^2}$ Bereich. Die Kräfte, die hier betrachtet werden, sind die, die allein auf die Druckänderung zurückzuführen sind.

Die Druckerhöhung ist $\dfrac{16\,\mathrm N}{4\,\mathrm{cm^2}}=4\,\mathrm{N/cm^2}$. Die zusätzliche Ausgangskraft ist $4\,\mathrm{N/cm^2}\cdot12\,\mathrm{cm^2}=48\,\mathrm N$, das Dreifache der Eingangskraft, da der Ausgangsbereich dreimal größer ist.

In einer kleinen Bewegung, bei der die Druckerhöhung konstant bleibt, bewegt sich der erste Kolben um $6\,\mathrm{cm}$ und verdrängt $4\,\mathrm{cm^2}\cdot6\,\mathrm{cm}=24\,\mathrm{cm^3}$ Flüssigkeit. Der zweite Kolben bewegt sich heraus, um dieses Volumen aufzunehmen, also bewegt er sich um $\dfrac{24\,\mathrm{cm^3}}{12\,\mathrm{cm^2}}=2\,\mathrm{cm}$.

Für eine konstante Kraft, die in Bewegungrichtung wirkt, ist das **Arbeit** den Kraftbetrag multipliziert mit der zurückgelegten Distanz. Es wird in Joule, Symbol $\mathrm J$, und ein Joule ist ein Newton mal einen Meter gemessen. Die Fahrten in Metern sind $6\,\mathrm{cm}=0{,}06\,\mathrm m$ und $2\,\mathrm{cm}=0{,}02\,\mathrm m$. Die Produkte der zusätzlichen Kraft und der entsprechenden Reise, wie Größen,

$$
\begin{aligned}
16\,\mathrm N\cdot0{,}06\,\mathrm m&=0{,}96\,\mathrm J\\[6pt]
48\,\mathrm N\cdot0{,}02\,\mathrm m&=0{,}96\,\mathrm J
\end{aligned}
$$

Die beiden Arbeitsmengen sind gleich. Für jeden Kolben beträgt die zusätzliche Kraft $\Delta p\cdot A$ und das verschobene Volumen $A$ mal die Fahrt, so dass die Arbeit $\Delta p$ mal das verschobene Volumen ist, was für die beiden Kolben gleich ist.

Die Gleichheit betrifft die zusätzlichen Kräfte in der idealen Presse. Werden die Gesamtlasten gemessen oder sind die Kolben in unterschiedlichen Höhen, so geben die vor der Last vorhandenen Drücke auch die Berechnung, d. h. den Außendruck und den $\rho gh$ Term ein.

::grafico{assi=0 uguale=1 linee="0,3 0,0 6,0 6,3;1,3 1,0.5 3,0.5 3,3;0,2.5 1,2.5;3,2.1 6,2.1" segmenti="0,1.3,1,1.3;3,1.7,6,1.7" vettori="0.5,2.35,0.5,1.4;4.5,1.76,4.5,2.06" etichette="0.1,2.9,4 cm²;3.8,2.6,12 cm²;-0.8,1.9,6 cm;4.9,1.95,2 cm" xmin=-1 xmax=6.4 ymin=-0.3 ymax=3.45 titolo="Der kleinere Kolben bewegt sich 6 cm vorwärts. Der Kolben mit dreifacher Fläche bewegt sich 2 cm zurück."}
:::

## Kommunizierende Gefäße

:::teorema{#vasi titolo="Druckgleichheit auf gleicher Höhe"}
**Verbindungsgefäße** sind zwei oder mehr Behälter, sogenannte Zweige, die unten so verbunden sind, dass die Flüssigkeit von einem zum anderen wechselt. Eine Flüssigkeit ist homogen, wenn sie an jedem Punkt die gleiche Dichte hat. Die **freie Oberfläche** ist die Oberfläche der Flüssigkeit, die mit Luft oder Gas in Berührung kommt.

Zwei Punkte bei gleicher Höhe in einer ruhenden, gleichmäßigen, verbundenen Flüssigkeit sind bei gleichem Druck. Wären die Drücke anders, würde sich die Flüssigkeit von dem Punkt bei höherem Druck zum Punkt bei niedrigerem Druck bewegen und nicht ruhen.

Sind beide Arme offen für dieselbe Atmosphäre und enthalten die gleiche Flüssigkeit, so sind ihre freien Flächen auf derselben Höhe. In der Tat beträgt der Druck an zwei Punkten des Bodens bei gleicher Höhe $p_{\mathrm{atm}}+\rho gh$, wobei $p_{\mathrm{atm}}$ atmosphärischer Druck ist und $h$ die Tiefe unterhalb der freien Oberfläche dieses Arms. Die beiden Drücke sind gleich, also sind die beiden Tiefen gleich. Das Ergebnis gilt auch, wenn ein Arm breiter als der andere ist. Der breitere Arm hält für jeden Zentimeter mehr Volumen, und der Druck hängt nur von der Tiefe ab.

Zwei Flüssigkeiten sind unmissverständlich, wenn sie sich nicht mischen, wie Öl und Wasser. Die Oberfläche, die sie trennt, wird **Schnittstelle** genannt. Bei unmisziblen Flüssigkeiten werden Drücke in der gleichen Höhe in der gemeinsamen Flüssigkeit verglichen, das heißt, die, die den Boden füllt und von einem Arm zum anderen geht.

Ein Arm enthält eine Ölsäule mit einer Dichte von $800\,\mathrm{kg/m^3}$, $25\,\mathrm{cm}$ hoch über der Schnittstelle, mit Wasser der Dichte $1000\,\mathrm{kg/m^3}$ darunter. Der gegenüberliegende Arm enthält nur Wasser, das eine Höhe $h$ über dem Niveau der Schnittstelle erhebt. Auf dieser Höhe sind die beiden Zweige gleich.

$$
p_{\mathrm{atm}}+800\cdot g\cdot0{,}25=p_{\mathrm{atm}}+1000\cdot g\cdot h
$$

Luftdruck ist auf beiden Seiten üblich und der Faktor $g$ storniert. $800\cdot0{,}25=1000\cdot h$ bleibt, dann steigt das Wasser über die Quote von $h=\dfrac{200}{1000}\,\mathrm m=0{,}20\,\mathrm m=20\,\mathrm{cm}$.
:::

:::esempio{#vasi-con-gas titolo="Zwei Oberflächen unter unterschiedlichem Druck"}
Zwei miteinander kommunizierende Zweige, A und B, enthalten das gleiche Wasser. Jeder Zweig wird durch ein Gas geschlossen. Der Druck an der Oberfläche A ist $106\,\mathrm{kPa}$ und an der Oberfläche B $101\,\mathrm{kPa}$. Der Gradient ist $\rho g=10\,\mathrm{kPa/m}$.

Die Höhe der Oberfläche A wird als Vergleichsebene in der Flüssigkeit gewählt. In Zweig A beträgt der Druck auf diesem Niveau direkt $106\,\mathrm{kPa}$. Im Zweig B wird der gleiche Level erreicht, indem von der Oberfläche B durch eine Tiefe $d$ nach unten bewegt wird und der Druck dort $101\,\mathrm{kPa}+10\,\mathrm{kPa/m}\cdot d$ ist. Die beiden Drücke sind in derselben Höhe in derselben Flüssigkeit, also gleich.

$$
101\,\mathrm{kPa}+10\,\mathrm{kPa/m}\cdot d=106\,\mathrm{kPa}
$$

Es ist eine hydrostatische Zunahme erforderlich, d. h. aufgrund des Flüssigkeitsgewichts von $106-101=5\,\mathrm{kPa}$. Es wird $d=\dfrac{5\,\mathrm{kPa}}{10\,\mathrm{kPa/m}}=0{,}50\,\mathrm m$ erreicht, so dass die Fläche von B ist höher als $0{,}50\,\mathrm m$ als die von A.

Wie weit sich jede Oberfläche von einer gemeinsamen Ausgangsebene bewegte, erfordert auch ein Volumengleichgewicht. Der Querschnitt eines Asts ist der Bereich seines horizontalen Schnitts. Das Wasservolumen, das den Zweig A verlässt, ist der Querschnitt von A mal der Fall von A, und es entspricht dem Volumen, das B eingibt, das heißt, der Querschnitt von B mal der Anstieg von B. Wenn der Querschnitt von A doppelt so hoch ist wie B, steigt B daher doppelt so hoch wie A.

Der Anstieg und der Sturz ergeben sich aus der Differenz der letzten Stufe. Wenn $x$ der Rückgang von A ist, ist der Anstieg von B $2x$ und

$$
\begin{aligned}
x+2x&=0{,}50\,\mathrm m\\[6pt]
3x&=0{,}50\,\mathrm m\\[6pt]
x&=\frac{0{,}50}{3}\,\mathrm m\approx0{,}17\,\mathrm m
\end{aligned}
$$

Das Symbol $\approx$ wird "etwa gleich" gelesen. A fällt dann um ca. $0{,}17\,\mathrm m$ und B Salz von ca. $0{,}33\,\mathrm m$.

::grafico{assi=0 uguale=1 poligoni="0,0.7 1.4,0.7 1.4,0.35 2.5,0.35 2.5,1.2 3.2,1.2 3.2,0 0,0" linee="0,1.8 0,0 3.2,0 3.2,1.8;1.4,1.8 1.4,0.35 2.5,0.35 2.5,1.8;0,0.7 1.4,0.7;2.5,1.2 3.2,1.2" segmenti="1.4,0.7,2.85,0.7;2.2,1.2,2.5,1.2;2.2,0.7,2.2,1.2" etichette="0.08,1.5,A 106 kPa;2.1,1.95,B 101 kPa;1.49,0.97,0.50 m" xmin=-0.35 xmax=3.8 ymin=-0.24 ymax=2.25 titolo="Der höhere Druck senkt den Flüssigkeitsspiegel A. Im Schenkel B werden die Drücke 0,50 m unter dem Spiegel verglichen."}
:::

## Übereinanderliegende Schichten

:::osservazione{#strati titolo="Summe der hydrostatischen Beiträge"}
Wenn zwei unmissverständliche Flüssigkeiten im selben Gefäß sind, bleibt je weniger dicht man oben und bildet eine Schicht. Jede einheitliche Schicht mit Dichte $\rho_i$ und Dicke $h_i$ trägt $\rho_i g h_i$ zum Druck bei. Das Subskript $i$ ist die Nummer der Ebene, $1$ für die erste von oben, $2$ für die zweite. Ausgehend von der Oberfläche und nach unten bewegen, werden die Erhöhungen bis zum gewünschten Punkt addiert.

In einem Behälter gibt es $0{,}5\,\mathrm m$ Dichteöl $800\,\mathrm{kg/m^3}$ über $1\,\mathrm m$ Wasser, mit $g=10\,\mathrm{N/kg}$.

$$
\begin{aligned}
\text{Öl}\quad &800\cdot10\cdot0{,}5\,\mathrm{Pa}=4000\,\mathrm{Pa}=4\,\mathrm{kPa}\\[6pt]
\text{Wasser}\quad &1000\cdot10\cdot1\,\mathrm{Pa}=10\,000\,\mathrm{Pa}=10\,\mathrm{kPa}
\end{aligned}
$$

Der Boden liegt somit $4+10=14\,\mathrm{kPa}$ über dem Oberflächendruck, als Referenz genommen.

Oberflächenspannung ist der Widerstand, den die Oberfläche einer Flüssigkeit dem Verformen bietet. An der flachen Schnittstelle zwischen zwei ruhenden Flüssigkeiten, die Oberflächenspannung vernachlässigend, ist der Druck kontinuierlich, d.h. er hat den gleichen Wert knapp über und knapp unterhalb der Schnittstelle. Im Beispiel ist es $4\,\mathrm{kPa}$ auf beiden Seiten. Die Neigung des Druckgraphen gegen Tiefe ändert sich stattdessen, weil der Druck in der dichteren Schicht schneller steigt, mit $8\,\mathrm{kPa/m}$ in Öl und $10\,\mathrm{kPa/m}$ in Wasser. Der steilere Abschnitt in der Figur stellt Wasser dar.
:::

::grafico{linee="0,0 0.5,4 1.5,14" punti="0.5,4,pieno,I;1.5,14,pieno,F" nomi="h (m),Δp (kPa)" xmin=0 xmax=1.65 ymin=0 ymax=16 titolo="Der Punkt I ist die Grenzfläche zwischen Öl und Wasser. Der Druck bleibt stetig und die Steigung nimmt im Wasser zu"}

:::esempio{#spessori-da-pressione titolo="Zwei Schichtdicken aus einer Messung bestimmen"}
Ein Behälter enthält überlappendes Öl und Wasser mit einer Gesamtdicke von $1{,}50\,\mathrm m$. Der Druck am Boden übersteigt den Druck der Oberfläche von $13{,}2\,\mathrm{kPa}$. Der Gradient im Öl ist $8\,\mathrm{kPa/m}$ und der im Wasser $10\,\mathrm{kPa/m}$.

$x$ sei die Öldicke in Metern. Die beiden zusammengezählten Dicken geben $1{,}50\,\mathrm m$, so dass die Wasserdicke $1{,}50-x$ beträgt. Der Beitrag des Öls ist $8x$ und das des Wassers ist $10(1{,}50-x)$, beide in der Kilopascal. Ihre Summe ist die gemessene Zunahme.

$$
\begin{aligned}
8x+10(1{,}50-x)&=13{,}2\\
8x+15{,}0-10x&=13{,}2\\
15{,}0-2x&=13{,}2 \\
2x&=1{,}8\\
x&=0{,}90.
\end{aligned}
$$

Das Öl ist oft $0{,}90\,\mathrm m$ und Wasser $1{,}50-0{,}90=0{,}60\,\mathrm m$. Die beiden Beiträge sind $8\cdot0{,}90=7{,}2\,\mathrm{kPa}$ und $10\cdot0{,}60=6{,}0\,\mathrm{kPa}$.

Ein Behälter mit nur Öl würde $8\cdot1{,}50=12{,}0\,\mathrm{kPa}$ geben, während ein Behälter mit nur Wasser $10\cdot1{,}50=15{,}0\,\mathrm{kPa}$ geben würde. Die Messwerte von $13{,}2\,\mathrm{kPa}$ liegen zwischen diesen beiden Werten, und dieser Vergleich wird vorgenommen, bevor die Gleichung gelöst wird. Ein Messwert von weniger als $12{,}0$ oder mehr als $15{,}0\,\mathrm{kPa}$ würde mit beiden Stärken nicht positiv sein. Die beiden Endpunktwerte entsprechen dem Fall, in dem eine der beiden Ebenen fehlt.

In der Grafik sind die zwei leeren Kreise die Werte $12{,}0$ und $15{,}0\,\mathrm{kPa}$ der reinen Flüssigkeiten.

::grafico{linee="0,0 0.9,7.2 1.5,13.2" f="8*x;10*x" legenda="\text{Nur Öl};\text{Nur Wasser}" xmin=0 xmax=1.6 ymin=0 ymax=16.5 nomi="h (m),Δp (kPa)" punti="0.9,7.2,pieno,I;1.5,12,vuoto;1.5,13.2,pieno;1.5,15,vuoto" titolo="Der Streckenzug folgt zunächst der Geraden für Öl und knickt in I ab. Am Boden liegt der Wert zwischen denen der reinen Flüssigkeiten."}
:::

## Manometer und Barometer

:::osservazione{#manometri titolo="Flüssigkeitssäulen als Druckmesser"}
Ein **Manometer** ist ein Instrument, das einen Druckunterschied misst. Das U-Rohr-Manometer ist ein in eine U-Form gebogenes Rohr, das eine Flüssigkeit enthält. Jeder der beiden Arme ist mit einem Gas in Kontakt. Der Niveauunterschied zwischen den beiden flüssigen Oberflächen ist geschrieben $\Delta h$.

Wenn die Flüssigkeit gleichförmig ist und das Gas eine vernachlässigbare Dichte hat, d.h. so klein ist, dass das Gewicht des Gases nicht zählt, gibt die Füllstandsdifferenz zwischen den Oberflächen die Größe der Druckdifferenz an, die $\rho g\Delta h$ beträgt. Die Seite mit der unteren Oberfläche hat den höheren Druck. Auf der Ebene der unteren Oberfläche sind die Drücke in den beiden Armen tatsächlich gleich. In einem Arm ist nur der Druck des ersten Gases, im anderen der Druck des zweiten Gases plus der Druck der flüssigen Säule der Höhe $\Delta h$. Das erste Gas hat daher einen Druck größer um $\rho g\Delta h$.

Mit Wasser, $g=10\,\mathrm{N/kg}$ und Höhenunterschied $12\,\mathrm{cm}=0{,}12\,\mathrm m$, ist der Betrag $1000\cdot10\cdot0{,}12\,\mathrm{Pa}=1200\,\mathrm{Pa}$.

Ein **barometer** ist ein Instrument, das den atmosphärischen Druck misst. Es ist ein oben geschlossener Schlauch, der mit Flüssigkeit gefüllt und in einem Reservoir derselben Flüssigkeit umgedreht ist. Die Flüssigkeit fällt in das Rohr auf eine Höhe $h$ über der Reservoiroberfläche, und ein fast leerer Raum bleibt über der Säule. In einem idealen Barometer ist der Druck über der Säule gegenüber dem atmosphärischen Druck vernachlässigbar. Durch das hydrostatische Gesetz mit $p_0=0$ erfüllt dann die Höhe $h$

$$
p_{\mathrm{atm}}=\rho gh.
$$

Bei gleichem Druck erfordert eine dickere Flüssigkeit eine kürzere Säule. Mit $p_{\mathrm{atm}}=100\,\mathrm{kPa}$ und $g=10\,\mathrm{N/kg}$ gibt Wasser eine Säule von $10\,\mathrm m$. Quecksilber, ein flüssiges Metall der Dichte $13\,600\,\mathrm{kg/m^3}$, gibt $h=\dfrac{100\,000}{13\,600\cdot10}\,\mathrm m\approx0{,}74\,\mathrm m$.

Eine weniger dichte Flüssigkeit erhöht den Höhenunterschied für den gleichen Druckunterschied. Im Manometer erzeugt der Unterschied von $1200\,\mathrm{Pa}$ $12\,\mathrm{cm}$ mit Wasser und $\dfrac{1200}{800\cdot10}\,\mathrm m=0{,}15\,\mathrm m=15\,\mathrm{cm}$ mit einem Öl der Dichte $800\,\mathrm{kg/m^3}$. Der Messbereich des Instruments ändert sich dadurch, d.h. das Druckintervall, das ein Rohr mit gegebener Länge messen kann.
:::

:::esempio{#barometro-pressione-residua titolo="Restdruck im Barometer"}
Ein Barometer enthält eine Flüssigkeit mit einer Dichte von $12\,500\,\mathrm{kg/m^3}$ und wird mit $g=10\,\mathrm{N/kg}$ verwendet. Ein Gas, das Restgas genannt wird, bleibt oben auf der Säule, mit einem absoluten Druck von $3\,\mathrm{kPa}$. Die Säule ist $0{,}80\,\mathrm m$ hoch.

Die Berechnung beginnt mit dem Druck oben und bewegt sich zur Reservoiroberfläche. Die hydrostatische Zunahme ist

$$
\rho gh=12\,500\cdot10\cdot0{,}80\,\mathrm{Pa}=100\,000\,\mathrm{Pa}=100\,\mathrm{kPa}.
$$

Auf Höhe der Reservoiroberfläche beträgt der Druck im Rohr $3+100=103\,\mathrm{kPa}$. Auf gleicher Ebene, außerhalb des Rohres, ist die Flüssigkeit mit der Atmosphäre in Kontakt. Die beiden Drücke sind in derselben Höhe in derselben Flüssigkeit, also sind sie gleich, und der atmosphärische Druck ist $103\,\mathrm{kPa}$.

Eine Berechnung, die das Vakuum an der Spitze vermuten würde, würde $p_{\mathrm{atm}}=\rho gh$ verwenden und der Atmosphäre nur $100\,\mathrm{kPa}$ der Säule zuschreiben, mit einem niedrigeren Wert als der echte Wert von $3\,\mathrm{kPa}$. Bei gleicher Atmosphäre drückt das Gas an der Spitze die Säule nach unten und reduziert die Höhe der Flüssigkeit, die die Atmosphäre aufrechterhält.

In der Gleichung $h$ ist die vertikale Höhe der Säule, auch wenn das Rohr geneigt ist. Bei sehr präzisen Messungen wird der Druck an der Spitze bei der Temperatur, bei der die Messung durchgeführt wird, bewertet, da der Dampf der Flüssigkeit, d. h. der Teil der Flüssigkeit, der zu einem Gas geworden ist, ebenfalls zu diesem Druck beiträgt.

::grafico{f="125*x;3+125*x" legenda="\text{Oben Vakuum};\text{Restgas}" xmin=0 xmax=1 ymin=0 ymax=132 nomi="h (m),p (kPa)" punti="0.8,100,vuoto;0.8,103,pieno" segmenti="0.8,0,0.8,100;0.65,100,0.8,100;0.8,103,0.82,122" etichette="0.52,101,100 kPa;0.83,125,103 kPa" titolo="Bei 0,80 m beträgt der Luftdruck mit Restgas 103 kPa. Die vom Vakuum ausgehende Gerade ergäbe 100 kPa."}
:::
