---
titolo: "Fluidmechanik"
sommario: "Dichte und Druck beschreiben ein Fluid. Das hydrostatische Grundgesetz, das Pascalsche und das Archimedische Prinzip erklären ruhende Flüssigkeiten und den Auftrieb. Für strömende Fluide verwenden wir die Kontinuitätsgleichung und die Bernoulli-Gleichung."
---

## Dichte und Druck

:::definizione{#fluido titolo="Flüssigkeit"}
Ein **Fluid** hat keine eigene Form und kann im Ruhezustand keine Schubspannungen aufnehmen. Schon eine beliebig kleine tangential zu seiner Oberfläche wirkende Kraft setzt es in Bewegung. Flüssigkeiten und Gase sind Fluide. Eine Flüssigkeit hat ein eigenes Volumen und eine freie Oberfläche. Ein Gas füllt das gesamte verfügbare Volumen aus. Ein Fluid heißt **inkompressibel**, wenn seine Dichte überall gleich ist und sich mit dem Druck nicht ändert. Bei Flüssigkeiten sind sehr hohe Drücke nötig, um ihr Volumen auch nur geringfügig zu verringern. Sie lassen sich daher in den meisten Fällen als inkompressibel behandeln. Diese Annahme gilt im gesamten Kapitel.
:::

:::definizione{#densita titolo="Dichte"}
Die **Dichte** eines homogenen Massenkörpers von $m$ und Volumen $V$ ist
$$
\rho = \frac{m}{V} ,
$$
und es wird im $\mathrm{kg/m^3}$ gemessen. Typische Werte sind $1{,}00 \cdot 10^3\,\mathrm{kg/m^3}$ für Süßwasser, $1{,}03 \cdot 10^3\,\mathrm{kg/m^3}$ für Meerwasser, $13{,}6 \cdot 10^3\,\mathrm{kg/m^3}$ für Quecksilber und $1{,}2\,\mathrm{kg/m^3}$ für Luft bei Raumtemperatur. Dichte ermöglicht es, von Volumen zu Masse und damit zu Gewicht zu gehen: ein Aluminiumblock ($\rho = 2{,}70 \cdot 10^3\,\mathrm{kg/m^3}$) des Volumens $0{,}20\,\mathrm{dm^3} = 2{,}0 \cdot 10^{-4}\,\mathrm{m^3}$ hat Masse $0{,}54\,\mathrm{kg}$.
:::

:::definizione{#pressione titolo="Druck"}
$\vec{F}$ sei die Kraft, die eine Flüssigkeit auf eine ebene Fläche von $A$ ausübt. Der **-Druck** ist das Verhältnis zwischen der Komponente $\vec{F}$ senkrecht zur Oberfläche und der Fläche:
$$
p = \frac{F_\perp}{A} .
$$
Ist die Kraft nicht gleichförmig, so ist der Druck an einem Punkt die Grenze von $\dfrac{\Delta F_\perp}{\Delta A}$ auf kleineren und kleineren Flächen um den Punkt herum. Der Druck ist ein Skalar und wird in **pascals**, $1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}$ gemessen. Eine stille Flüssigkeit übt auf jeder Oberfläche nur senkrechte Kräfte aus, weil eine Tangente die Flüssigkeit selbst in Bewegung setzen würde; außerdem hat der Druck an einer Stelle den gleichen Wert, unabhängig davon, auf welchem Gebiet sie gemessen wird. Die Druckkraft auf einer kleinen Fläche $\Delta A$ hat also den Betrag $p\,\Delta A$ und ist senkrecht zur Oberfläche gerichtet. Die gleiche Kraft erzeugt je nach Bereich sehr unterschiedliche Belastungen: eine Person mit einem Gewicht von $600\,\mathrm{N}$ auf $0{,}040\,\mathrm{m^2}$ steht auf dem Boden $1{,}5 \cdot 10^4\,\mathrm{Pa}$ und auf einem Absatz von $1{,}0\,\mathrm{cm^2}$ ausgeübt $6{,}0 \cdot 10^6\,\mathrm{Pa}$.
:::

:::osservazione{#unita-di-pressione titolo="Andere Druckeinheiten"}
Neben dem Pascal werden folgende Einheiten verwendet: die **bar**, $1\,\mathrm{bar} = 10^5\,\mathrm{Pa}$, die **Atmosphäre**, $1\,\mathrm{atm} = 1{,}013 \cdot 10^5\,\mathrm{Pa}$, das ist der durchschnittliche Luftdruck auf dem Meeresspiegel, und die **Millimeter Quecksilber**, $1\,\mathrm{mmHg} \approx 133\,\mathrm{Pa}$, so dass $1\,\mathrm{atm} = 760\,\mathrm{mmHg}$. In den Übungen $p_0 = 1{,}013 \cdot 10^5\,\mathrm{Pa}$ bezeichnet atmosphärischen Druck, und jeder Wert muss in Pascal umgewandelt werden, bevor in den Formeln verwendet werden.
:::

## Hydrostatisches Grundgesetz

::::teorema{#legge-di-stevino titolo="Hydrostatisches Grundgesetz"}
Betrachten wir eine unkompressible Flüssigkeit der Dichte $\rho$ in Ruhe im gleichmäßigen Gravitationsfeld $g$ und lassen Sie $y$ die Höhe entlang der vertikalen gemessen werden, nach oben. Für zwei Punkte der Flüssigkeit in den Höhen $y_1$ und $y_2$ haben wir
$$
p_2 = p_1 + \rho g\,(y_1 - y_2) .
$$
Insbesondere haben alle Punkte in gleicher Höhe denselben Druck und, wenn die freie Oberfläche mit Luft bei Druck $p_0$ in der Tiefe $h$ unter der Oberfläche in Berührung kommt, ist der Druck
$$
p = p_0 + \rho g h .
$$
Das Gesetz besagt, dass der Druck in einer Flüssigkeit nur *nur* von der Tiefe abhängt und mit ihr linear wächst, unabhängig von der Form des Behälters. In Wasser $\rho g = 9{,}81 \cdot 10^3\,\mathrm{Pa/m}$, also in einer Tiefe von $10\,\mathrm{m}$ beträgt der Druck $1{,}013 \cdot 10^5 + 0{,}981 \cdot 10^5 \approx 1{,}99 \cdot 10^5\,\mathrm{Pa}$, etwa doppelt so viel Luftdruck.

::grafico{f="1.013+0.0981*x" xmin=0 xmax=20 ymin=0 ymax=3.4 nomi="h,p" punti="0,1.013,pieno;10,1.994,pieno" segmenti="10,0,10,1.994;0,1.994,10,1.994" titolo="Absoluter Druck $p$ (in $10^5\,\mathrm{Pa}$) bei der Wassertiefe $h$ (in Metern): Die Gerade $p = p_0 + \rho g h$ Salz von etwa $0{,}98 \cdot 10^5\,\mathrm{Pa}$ je $10\,\mathrm{m}$"}

:::dimostrazione
Im Inneren der Flüssigkeit, betrachten Sie einen imaginären Zylinder mit vertikaler Achse, Basen des Bereichs $A$ in den Höhen $y_2 < y_1$ und Höhe $y_1 - y_2$. Die im Zylinder enthaltene Flüssigkeit ist in Ruhe, so dass die Kraft, die darauf wirkt, gleich Null ist. Die Druckkräfte auf der Seitenfläche sind horizontal und, da die Flüssigkeit auch in horizontaler Richtung im Gleichgewicht ist, ist ihr Ergebnis gleich Null. Entlang der vertikalen drei Kräfte wirken: die Kraft $p_1 A$ nach unten auf der oberen Basis, die Kraft $p_2 A$ nach oben auf der unteren Basis und das Gewicht $mg = \rho A\,(y_1 - y_2)\,g$, wo wir die Tatsache, dass die Dichte gleichförmig ist verwendet haben. Gleichgewicht entlang der Senkrechten
$$
p_2 A - p_1 A - \rho g A\,(y_1 - y_2) = 0 ,
$$
und teilen durch $A$ erhalten wir den Anspruch. Bei einem horizontalen Zylinder hat das Gewicht keine Komponente entlang der Achse, daher sind die Drücke auf den beiden Basen gleich, so dass Punkte in der gleichen Höhe den gleichen Druck haben. Schließlich, unter Punkt $1$ auf der freien Oberfläche, wo $p_1 = p_0$ und Einstellung $h = y_1 - y_2$ erhalten wir $p = p_0 + \rho g h$.

::grafico{assi=0 uguale=1 linee="1,4.6 1,0 7,0 7,4.6" poligoni="1,0 7,0 7,4 1,4;3.5,1 4.5,1 4.5,2.5 3.5,2.5" segmenti="3.5,1,4.5,1;4.5,1,4.5,2.5;4.5,2.5,3.5,2.5;3.5,2.5,3.5,1;0.4,1,3.5,1;0.4,2.5,3.5,2.5" vettori="4,3.3,4,2.5,p₁A;4,0.2,4,1,p₂A;4,1.75,4,1.2,mg" etichette="0,1.12,y₂;0,2.62,y₁" xmin=-0.2 xmax=8 ymin=-0.2 ymax=4.8 titolo="Der Flüssigkeitszylinder zwischen den Quoten $y_2$ und $y_1$ ist unter dem Gewicht und den Druckkräften auf beiden Seiten im Gleichgewicht"}

:::
::::

:::definizione{#pressione-assoluta-e-relativa titolo="Absoluter Druck und Relativdruck"}
Der Druck $p$, der im hydrostatischen Druckgesetz erscheint, ist der **absolute Druck**. Der Unterschied $p - p_0$ zwischen dem absoluten Druck und dem atmosphärischen Druck wird **gauge pressure** (oder relativer Druck) genannt: es ist die gemessene Menge von Manometern und Reifendruckmessgeräten, die in der freien Luft Null ablesen. In einer Flüssigkeit mit ihrer freien Oberfläche in Kontakt mit der Atmosphäre, ist der Relativdruck in der Tiefe $h$ $\rho g h$. Die Unterscheidung ist bei der Berechnung der Kräfte wichtig: An einer Wand, die die Flüssigkeit auf der einen Seite und Luft auf der anderen Seite hat, wirkt atmosphärischer Druck auf beide Seiten, so dass die resultierende Kraft allein mit dem Relativdruck berechnet wird.
:::

:::osservazione{#vasi-comunicanti titolo="Verbindungsgefäße und U-Rohr"}
Bei der Kommunikation von Gefäßen mit derselben Flüssigkeit in Ruhe liegen die freien Oberflächen, alle bei Druck $p_0$, in gleicher Höhe, unabhängig von der Form der Gefäße. Es ist eine direkte Folge des **Gesetzes von Stevin**, weil Punkte derselben Flüssigkeit bei demselben Druck die gleiche Höhe haben. Wenn ein U-Rohr zwei unmissverständliche Flüssigkeiten enthält, Dichten $\rho_1$ und $\rho_2$, wählen wir die Höhe der Schnittstelle: Die Punkte $A$ und $B$ in dieser Höhe in den beiden Armen liegen in der gleichen angeschlossenen Flüssigkeit, so dass sie den gleichen Druck haben. Wenn wir $h_1$ und $h_2$ die Höhe der flüssigen Säulen über diesem Niveau bezeichnen, haben wir $p_0 + \rho_1 g h_1 = p_0 + \rho_2 g h_2$, das heißt,
$$
\rho_1 h_1 = \rho_2 h_2 .
$$
Die Höhen sind umgekehrt proportional zu den Dichten, und der Vergleich der Säulen ermöglicht es, die Dichte einer Flüssigkeit relativ zur Dichte des Wassers zu messen.

::grafico{assi=0 uguale=1 linee="1,5.2 1,0 5,0 5,5.2;2,5.2 2,1 4,1 4,5.2" poligoni="1,0 5,0 5,4 4,4 4,1 2,1 2,2 1,2;1,0 5,0 5,4 4,4 4,1 2,1 2,2 1,2;1,2 2,2 2,4.5 1,4.5" segmenti="0.4,2,5.6,2;0.6,2,0.6,4.5;5.4,2,5.4,4" punti="1.5,2,pieno,A;4.5,2,pieno,B" etichette="0.15,3.3,h₁;5.55,3.1,h₂;1.15,3.6,olio;4.1,3.3,acqua" xmin=0 xmax=6.2 ymin=-0.2 ymax=5.3 titolo="U-Rohr mit Öl und Wasser: die Punkte $A$ und $B$ Sie sind in derselben Flüssigkeit auf der gleichen Höhe, also $\rho_1 g h_1 = \rho_2 g h_2$"}

:::

:::osservazione{#barometro titolo="Torricelli-Barometer"}
Ein etwa einen Meter langer Schlauch, der an einem Ende verschlossen und mit Quecksilber gefüllt ist, wird in einen Quecksilberbehälter gewickelt. Das Quecksilber fällt auf eine Höhe $h$ über der Oberfläche der Schale und darüber bleibt ein Volumen, in dem der Druck vernachlässigbar ist. Der Punkt des Rohres auf Höhe der Oberfläche der Schale hat den gleichen Druck $p_0$ wie die Luft, und durch **das hydrostatische Druckgesetz** $p_0 = 0 + \rho_{\mathrm{Hg}}\, g h$. Das Barometer misst deshalb den atmosphärischen Druck durch eine Höhe: mit $h = 760\,\mathrm{mm}$ erhalten wir $p_0 = 13{,}6 \cdot 10^3 \cdot 9{,}81 \cdot 0{,}760 \approx 1{,}01 \cdot 10^5\,\mathrm{Pa}$. Bei Wasser, das $13{,}6$ mal weniger dicht ist, ist die äquivalente Säule $\dfrac{p_0}{\rho g} \approx 10{,}3\,\mathrm{m}$ hoch.
:::

:::richiamo{titolo="Begriffsbestimmung für ’Integral’"}
Wird eine Menge über einen Zeitraum von $[a, b]$ mit einem Beitrag von $f(y)\,dy$ auf jedes Stück Länge $dy$ verteilt, so beträgt die Gesamtmenge $\displaystyle\int_a^b f(y)\,dy$. Für die Berechnung beziehen wir uns auf das Thema auf bestimmte Integrale in Mathematische Analyse 1.
:::

::::teorema{#forza-su-una-parete titolo="Kraft auf einer vertikalen Wand"}
Eine Flüssigkeit mit einer Dichte von $\rho$ in der Stille, mit der freien Oberfläche in Kontakt mit der Luft, feucht eine rechteckige vertikale Wand von $w$ Breite bis $H$ Höhe und auf der anderen Seite der Wand gibt es Luft bei Druck $p_0$. Dann ist die resultierende Kraft, die die Flüssigkeit an der Wand ausübt, senkrecht zur Wand und hat eine Größe
$$
F = \frac{1}{2}\,\rho g w H^2 .
$$
Die Kraft wächst mit dem Quadrat der Tiefe, weshalb Dämme eine Basis dicker als ihre Spitze haben. Für ein Tor $4{,}0\,\mathrm{m}$ breit mit Wasser $3{,}0\,\mathrm{m}$ tief haben wir $F = \dfrac{1}{2} \cdot 1000 \cdot 9{,}81 \cdot 4{,}0 \cdot 9{,}0 \approx 1{,}77 \cdot 10^5\,\mathrm{N}$.

:::dimostrazione
Der Druck ist nicht gleichmäßig auf die Wand, so dass wir es in horizontale Streifen der Höhe $dz$, in der Tiefe $z$, auf denen der Druck kann als konstant. Auf dem Band, der Fläche $w\,dz$, beträgt der Manometerdruck $\rho g z$, weil der atmosphärische Druck auf beide Seiten der Wand wirkt und sein Beitrag abbricht. Die Kräfte auf den Streifen sind alle senkrecht zur Wand, so dass sie als Zahlen und die Gesamtkraft ist die integrale
$$
F = \int_0^H \rho g z\, w\, dz = \rho g w \left[ \frac{z^2}{2} \right]_0^H = \frac{1}{2}\,\rho g w H^2 .
$$
Das gleiche Ergebnis kann man $F = \rho g\,\dfrac{H}{2}\,(wH)$ schreiben: es ist die benetzte Fläche multipliziert mit dem Relativdruck in halber Höhe, das ist der durchschnittliche Druck, weil der Druck linear mit der Tiefe wächst.
:::
::::

## Pascalsches Prinzip und hydraulische Presse

:::teorema{#principio-di-pascal titolo="Pascalsches Prinzip"}
Eine Druckänderung an einem Punkt einer in der Ruhe nicht zu verständlichen Flüssigkeit, die in einem geschlossenen Behälter enthalten ist, wird an jeden Punkt der Flüssigkeit und an die Wände des Behälters unverändert übertragen. Es ist ein experimentelles Prinzip, das Pascal formuliert hat; für Flüssigkeiten ist es auch eine Folge des **Hydrostatischen Druckgesetzes**, weil die Beziehung $p_2 = p_1 + \rho g\,(y_1 - y_2)$ besagt, dass, wenn $p_1$ um $\Delta p$ zunimmt, $p_2$ auch um $\Delta p$ zunimmt. Das Prinzip wird verwendet, um Kräfte in hydraulischen Geräten zu multiplizieren: Autobremsen, Aufzüge, Pressen. Wenn beispielsweise ein Kolben der Fläche $2{,}0\,\mathrm{cm^2}$ mit einer Kraft von $10\,\mathrm{N}$ auf die Flüssigkeit eines geschlossenen Kreislaufs drückt, steigt der Druck an jedem Punkt der Schaltung um $\dfrac{10}{2{,}0 \cdot 10^{-4}} = 5{,}0 \cdot 10^4\,\mathrm{Pa}$.
:::

::::teorema{#torchio-idraulico titolo="Hydraulische Presse"}
Zwei vertikale Zylinder mit Querschnitten $A_1 < A_2$, die durch Kolben mit vernachlässigbarer Masse in gleicher Höhe geschlossen werden, sind durch einen Kanal voller unkompressibler Flüssigkeit verbunden. Wenn die Kraft $F_1$ auf den kleinen Kolben wirkt, ist der große Kolben im Gleichgewicht mit der Kraft
$$
F_2 = \frac{A_2}{A_1}\, F_1 ,
$$
und wenn der kleine Kolben um $s_1$ nach unten bewegt, steigt der große Kolben um $s_2 = \dfrac{A_1}{A_2}\, s_1$. Die Presse vervielfacht die Kraft durch das Verhältnis der Bereiche und teilt die Verschiebung durch dasselbe Verhältnis, daher ist die Arbeit $F_1 s_1 = F_2 s_2$ auf den beiden Kolben gleich. Mit $A_2 = 100\,A_1$ einer Kraft von $50\,\mathrm{N}$ unterstützt eine Last von $5000\,\mathrm{N}$, aber um sie um $1\,\mathrm{cm}$ zu erhöhen muss der kleine Kolben um $1\,\mathrm{m}$ nach unten bewegen.

::grafico{assi=0 uguale=1 linee="1,4 1,0 6,0 6,4;1.6,4 1.6,0.8 3,0.8 3,4;1,2.5 1.6,2.5 1.6,2.7 1,2.7 1,2.5;3,2.5 6,2.5 6,2.7 3,2.7 3,2.5" poligoni="1,0 6,0 6,2.5 3,2.5 3,0.8 1.6,0.8 1.6,2.5 1,2.5" vettori="1.3,3.6,1.3,2.75,F₁;4.5,2.75,4.5,4,F₂" etichette="1.75,2.6,A₁;5.2,2.1,A₂" xmin=0.4 xmax=7 ymin=-0.2 ymax=4.2 titolo="Hydraulikpresse: Der Druck $\dfrac{F_1}{A_1}$ wird auf den großen Kolben übertragen, der die Kraft $F_2 = \dfrac{A_2}{A_1}\,F_1$ erhält"}

:::dimostrazione
Die Kraft $F_1$ erzeugt unter dem kleinen Kolben zusätzlich den Druck $\dfrac{F_1}{A_1}$, der allein durch die Flüssigkeit entsteht. Die beiden Kolben sind in gleicher Höhe, so dass nach **Pascals Prinzip** die gleiche Druckänderung auf den großen Kolben wirkt, der die Kraft $F_2 = \dfrac{F_1}{A_1}\, A_2$ erhält. Die Flüssigkeit ist unkompressibel, daher das Volumen $A_1 s_1$, das den kleinen Zylinder verlässt, in den großen Zylinder eintritt, so dass ab $A_1 s_1 = A_2 s_2$ das Verhältnis zwischen den Verschiebungen folgt. Die entsprechenden Seiten der beiden Beziehungen vervielfachen wir $F_2 s_2 = F_1 s_1$.
:::
::::

## Archimedisches Prinzip

::::teorema{#principio-di-archimede titolo="Archimedisches Prinzip"}
Ein ganz oder teilweise in eine stille Dichte $\rho_f$ eingetauchter Körper erhält von der Flüssigkeit eine vertikale Kraft, die nach oben gerichtet ist, genannt **Archimedes-Spule**, der Betrag, das dem Gewicht der bewegten Flüssigkeit entspricht:
$$
S = \rho_f\, V_{\mathrm{imm}}\, g ,
$$
wobei $V_{\mathrm{imm}}$ das Volumen des eingetauchten Teils des Körpers ist. Die Auftriebskraft wird in der Mitte der Masse der verdrängten Flüssigkeit, genannt das Zentrum der Auftriebswirkung, aufgebracht. Der Begriff "Prinzip" ist historisch, weil das Ergebnis aus **dem hydrostatischen Druckgesetz** abgeleitet ist. Die Auftriebskraft hängt von der Dichte der Flüssigkeit und vom eingetauchten Volumen ab, und sie wird verwendet, um das scheinbare Gewicht der eingetauchten Körper und die Bedingungen für die Flotation zu berechnen; zum Beispiel erhält ein Körper von Volumen $2{,}0\,\mathrm{dm^3}$ vollständig in Wasser eingetaucht die Auftriebskraft $1000 \cdot 2{,}0 \cdot 10^{-3} \cdot 9{,}81 \approx 19{,}6\,\mathrm{N}$, unabhängig von dem Material, aus dem sie besteht.

::grafico{assi=0 uguale=1 linee="1,5.6 1,0 7,0 7,5.6;3,1.5 5,1.5 5,3 3,3 3,1.5" poligoni="1,0 4,0 4,1.5 3,1.5 3,3 5,3 5,1.5 4,1.5 4,0 7,0 7,5 1,5" vettori="4,3.85,4,3.05,F₁;4,0.15,4,1.45,F₂;2.2,2.25,2.95,2.25;5.8,2.25,5.05,2.25" xmin=0.4 xmax=7.6 ymin=-0.2 ymax=5.7 titolo="Die seitlichen Druckkräfte werden aufgehoben; auf der unteren, tieferen Basis ist die Kraft größer, und der Unterschied $F_2 - F_1$ ist der Schub"}

:::dimostrazione
Wir betrachten zuerst ein eingetauchtes parallelepiped, mit horizontalen Basen der Fläche $A$ in den Höhen $y_2 < y_1$. Die Druckkräfte auf den Seitenseiten brechen paarweise ab, weil auf den gegenüberliegenden Seiten gleiche Drucke in der gleichen Tiefe mit entgegengesetzten Richtungen wirken. Auf der oberen Basis wirkt die Kraft $F_1 = p_1 A$ nach unten, auf der unteren Basis wirkt die Kraft $F_2 = p_2 A$ nach oben. Durch **das hydrostatische Druckgesetz** $p_2 - p_1 = \rho_f g\,(y_1 - y_2)$, so dass das Ergebnis nach oben gerichtet ist und gleicht
$$
F_2 - F_1 = \rho_f g\,(y_1 - y_2)\,A = \rho_f\, V g .
$$
Für einen Körper von willkürlicher Form argumentieren wir durch Substitution. Stellen Sie sich vor, den Körper zu entfernen und die Region, die er mit der gleichen Flüssigkeit, die ihn umgibt besetzt zu füllen. Diese Flüssigkeit ist im Gleichgewicht, so dass die resultierende Druckkräfte auf seiner Oberfläche gegen ihr Gewicht sind: sie ist vertikal, nach oben, von der Stärke $\rho_f V_{\mathrm{imm}}\, g$, und ihre Handlungslinie durchläuft das Zentrum der Masse der ersetzten Flüssigkeit. Die Druckkräfte hängen nur von der äußeren Flüssigkeit und von der Form der Oberfläche ab, nicht von dem, was die Oberfläche umschließt; daher wirkt dasselbe Ergebnis auf den Körper. Wird der Körper nur teilweise eingetaucht, wirkt der atmosphärische Druck $p_0$ auf den über der Oberfläche liegenden Teil, gleichmäßig, weil das Gewicht der Luft vernachlässigt wird. Ein gleichmäßiger Druck auf die gesamte geschlossene Oberfläche des Körpers hat zu nichts geführt, so bleibt der einzige relative Druck auf den eingetauchten Teil, und die Argumentation durch Ersatz gilt für die Region, die von der eingetauchten Seite besetzt ist.
:::
::::

:::osservazione{#peso-apparente titolo="Scheinbares Gewicht"}
Ein Körper mit einem Gewicht von $P$, der an einem Leistungsprüfstand hängt und vollständig in eine Dichte-Lösung von $\rho_f$ eingetaucht ist, ist unter dem Gewicht, dem Schub $S$ und der Kraft des Leistungsprüfstands im Gleichgewicht. Der Federkraftmesser zeigt daher das **scheinbare Gewicht** an
$$
P_{\mathrm{app}} = P - S = (\rho_c - \rho_f)\, V g ,
$$
wobei $\rho_c$ die Dichte des Körpers und $V$ sein Volumen ist. Das scheinbare Gewicht ermöglicht es, das Volumen und die Dichte eines unregelmäßig geformten Körpers zu messen: der Unterschied $P - P_{\mathrm{app}} = \rho_f V g$ gibt das Volumen und das Verhältnis
$$
\frac{P}{P - P_{\mathrm{app}}} = \frac{\rho_c}{\rho_f}
$$
gibt die Dichte im Verhältnis zur der Flüssigkeit an.
:::

## Schwimmen und Schweben

::::teorema{#condizione-di-galleggiamento titolo="Wasserzustand"}
Betrachten Sie einen homogenen Körper mit Dichte $\rho_c$ und Volumen $V$ in einer Flüssigkeit mit Dichte $\rho_f$ und vernachlässigen Sie die Kräfte durch Luft. Dann:

- wenn $\rho_c < \rho_f$, der Körper schwebt, im Gleichgewicht mit dem eingetauchten Volumenanteil
$$
\frac{V_{\mathrm{imm}}}{V} = \frac{\rho_c}{\rho_f} ;
$$
- wenn $\rho_c = \rho_f$ der vollständig eingetauchte Körper in jeder Tiefe im Gleichgewicht ist;
- wenn $\rho_c > \rho_f$, der Körper sinkt.

Das Verhalten des Körpers hängt daher nur vom Vergleich der Dichten ab, und die eingetauchte Fraktion wird berechnet, ohne die Dimensionen zu kennen. Für einen nicht homogenen Körper oder für einen Hohlkörper wie ein Schiff wird die mittlere Dichte $\dfrac{m}{V}$ verwendet, wobei $V$ auch die geschlossenen Hohlräume enthält.

::grafico{assi=0 uguale=1 linee="1,4.4 1,0 7,0 7,4.4;3,1.8 5,1.8 5,3.8 3,3.8 3,1.8" poligoni="1,0 7,0 7,3 5,3 5,1.8 3,1.8 3,3 1,3" vettori="3.85,2.8,3.85,1.6,P;4.15,2.4,4.15,3.6,S" xmin=0.4 xmax=7.6 ymin=-0.2 ymax=4.5 titolo="Ein Block mit einer Dichte von $0{,}6$ mal der Dichte des Wassers schwimmt mit $0{,}6$ des Volumens eingetaucht: das Gewicht $P$ und der Schub $S$ sind gleich und entgegengesetzt"}

:::dimostrazione
Der vollständig eingetauchte Körper erhält die Auftriebskraft $\rho_f V g$ und hat Gewicht $\rho_c V g$, so dass der vertikale, nach oben positive resultierende Körper $(\rho_f - \rho_c)\,V g$ ist. Wenn $\rho_c > \rho_f$ das Ergebnis nach unten gerichtet ist und der Körper sinkt; wenn $\rho_c = \rho_f$ ist es Null in jeder Position. Wenn $\rho_c < \rho_f$ der resultierende nach oben gerichtet ist, so steigt der Körper auf und taucht teilweise auf; als er auftaucht, sinkt das eingetauchte Volumen und mit ihm die Auftriebskraft, bis die Auftriebskraft dem Gewicht gleicht. Im Gleichgewicht haben wir daher $\rho_f V_{\mathrm{imm}}\, g = \rho_c V g$, aus denen die eingetauchte Fraktion folgt.
:::
::::

:::esempio{titolo="Eisberg"}
Eis hat Dichte $917\,\mathrm{kg/m^3}$ und Meerwasser $1025\,\mathrm{kg/m^3}$, so dass ein Eisblock mit der eingetauchten Fraktion $\dfrac{917}{1025} \approx 0{,}895$ schwebt. Es erscheint etwa $10{,}5\,\%$ des Volumens, und der sichtbare Teil eines Eisbergs ist ein kleiner Bruchteil der Gesamtmenge.
:::

:::attenzione
Die Auftriebskraft wird mit der Dichte des *fluid* und mit dem *immers* Volumen berechnet; die Dichte des Körpers tritt nur in das Gewicht ein. Ein Eisenwürfel und ein Holzwürfel der Seite $10\,\mathrm{cm}$, die beide vollständig unter Wasser gehalten werden, erhalten dieselbe Auftriebskraft $1000 \cdot 10^{-3} \cdot 9{,}81 \approx 9{,}8\,\mathrm{N}$; der Holzwürfel steigt, wenn er losgelassen wird, weil sein Gewicht weniger als $9{,}8\,\mathrm{N}$ beträgt.
:::

## Volumenstrom und Kontinuitätsgleichung bei strömenden Fluiden

:::definizione{#fluido-ideale titolo="Ideale Flüssigkeit und Steady-Motion"}
Der Fluss einer Flüssigkeit ist **stabil**, wenn sich an jedem festen Punkt des Raumes die Geschwindigkeit und der Druck der Flüssigkeit nicht mit der Zeit ändern, obwohl jedes einzelne Teilchen die Geschwindigkeit ändert, während es sich bewegt. Im stetigen Fluss sind die Bahnen der Teilchen die **streamlines**, die an jedem Punkt zur Geschwindigkeit Tangente sind, und die Menge der Stromlinien, die die Grenze einer kleinen Oberfläche überschreiten, bildet eine *streamtube*, durch deren Wände keine flüssige Blätter sind. Es wird als ideale **Fluid** eine unmissverständliche Flüssigkeit genannt, die keine innere Reibung (Viskosität nichts) in stationären Bewegung hat. Es ist das Modell, in dem die Kontinuitätsgleichung und Bernoullis Satz halten, und es beschreibt genau Wasser, das in Kanälen fließt, die nicht zu lang und bei mäßigen Geschwindigkeiten sind.
:::

:::definizione{#portata titolo="Volumenstrom"}
$A$ sei der Bereich eines Querschnitts eines Kanals, senkrecht zum Fluss, und $v$ sei die Geschwindigkeit der Flüssigkeit durch ihn, angenommen gleichmäßig über den Abschnitt. Der **volumetrale Durchfluss** ist das Volumen der Flüssigkeit, die den Abschnitt pro Zeiteinheit durchquert:
$$
Q = \frac{dV}{dt} = A v ,
$$
und es wird in $\mathrm{m^3/s}$ gemessen; Liter pro Sekunde werden oft verwendet, mit $1\,\mathrm{L/s} = 10^{-3}\,\mathrm{m^3/s}$. Die Relation $Q = Av$ wird durch die Beobachtung gewonnen, dass in einem Intervall $dt$ die in einem Zylinder des Sockels $A$ und der Höhe $v\,dt$ enthaltene Flüssigkeit den Abschnitt durchquert. Der **Massenstrom** ist $\rho Q$, in $\mathrm{kg/s}$. Ein Rohr mit einem Querschnitt von $2{,}0\,\mathrm{cm^2}$, in dem das Wasser bei $1{,}5\,\mathrm{m/s}$ fließt, hat $3{,}0 \cdot 10^{-4}\,\mathrm{m^3/s}$, d.h. $0{,}30\,\mathrm{L/s}$.
:::

::::teorema{#equazione-di-continuita titolo="Kontinuitätsgleichung"}
In einem Kanal oder in einem Stromrohr, durch das ein nichtkompressibles Fluid stetig fließt, ist der Durchfluss in jedem Abschnitt gleich: für zwei Abschnitte der Bereiche $A_1$ und $A_2$, mit Geschwindigkeiten $v_1$ und $v_2$,
$$
A_1 v_1 = A_2 v_2 .
$$
Die Geschwindigkeit ist umgekehrt proportional zum Bereich des Abschnitts, so dass der Kanal die Flüssigkeit verengt. Wenn ein Rundrohr seinen Durchmesser halbiert, wird die Fläche zu einem Viertel und die Geschwindigkeit vervierfacht.

::grafico{assi=0 uguale=1 linee="0,1.2 3,1.2 5,0.85 8,0.85;0,-1.2 3,-1.2 5,-0.85 8,-0.85" poligoni="0,1.2 3,1.2 5,0.85 8,0.85 8,-0.85 5,-0.85 3,-1.2 0,-1.2" segmenti="1.5,-1.2,1.5,1.2;6.5,-0.85,6.5,0.85" vettori="0.3,0.5,1.1,0.5,v₁;5.4,0.4,7,0.4,v₂" etichette="1.65,-0.95,A₁;6.65,-0.65,A₂" xmin=0 xmax=8 ymin=-1.6 ymax=1.6 titolo="Wo der Abschnitt halbiert die Geschwindigkeit verdoppelt, weil der Durchfluss $Q = A_1 v_1 = A_2 v_2$ in jedem Abschnitt gleich ist"}

:::dimostrazione
Betrachten Sie die Flüssigkeit zwischen den Abschnitten $A_1$ und $A_2$. In einem Zeitintervall $dt$ tritt die Masse $\rho A_1 v_1\, dt$ durch den ersten Abschnitt ein und die Masse $\rho A_2 v_2\, dt$ durch die Sekunde, während keine Flüssigkeit durch die Seitenwände hindurchgeht. Da der Durchfluss konstant ist, ändert sich die Masse zwischen den beiden Abschnitten nicht mit der Zeit, also die Masse, die eingegeben wird, gleich der Masse, die übrig geblieben ist: $\rho A_1 v_1\, dt = \rho A_2 v_2\, dt$. Die Flüssigkeit ist unkompressibel, daher ist die Dichte an den beiden Abschnitten gleich und stoppt zusammen mit $dt$, was $A_1 v_1 = A_2 v_2$ ergibt.
:::
::::

## Bernoulli-Gleichung

:::richiamo{titolo="Arbeitssatz"}
Die Veränderung der kinetischen Energie eines Systems entspricht der Gesamtarbeit der darauf wirkenden Kräfte: $\Delta K = L_{\mathrm{tot}}$. Es geht um Arbeit und Energie.
:::

::::teorema{#teorema-di-bernoulli titolo="Bernoulli-Gleichung"}
Betrachten Sie eine ideale Flüssigkeit der Dichte $\rho$, die in einem Kanal fließt. Für alle zwei Abschnitte des Kanals, in den Höhen $y_1$ und $y_2$, mit Drücken $p_1$ und $p_2$ und Geschwindigkeiten $v_1$ und $v_2$, haben wir
$$
p_1 + \frac{1}{2}\rho v_1^2 + \rho g y_1 = p_2 + \frac{1}{2}\rho v_2^2 + \rho g y_2 ,
$$
Das heißt, die Menge $p + \dfrac{1}{2}\rho v^2 + \rho g y$ ist entlang des Kanals konstant. Jeder Begriff ist eine Energie pro Volumeneinheit: $\dfrac{1}{2}\rho v^2$ ist die kinetische Energie, $\rho g y$ die Gravitationspotentialenergie, $p$ die Arbeit, die die Druckkräfte tun, um ein Volumeneinheit von Flüssigkeit zu drücken. Das Theorem drückt Energieerhaltung für eine Flüssigkeit ohne Reibung aus und ermöglicht es zusammen mit der Kontinuitätsgleichung Geschwindigkeiten und Drücke zu berechnen. In einem horizontalen Kanal, wo die Geschwindigkeit von $1{,}0$ bis $3{,}0\,\mathrm{m/s}$ geht, sinkt der Druck des Wassers um $\dfrac{1}{2} \cdot 1000 \cdot (9{,}0 - 1{,}0) = 4{,}0 \cdot 10^3\,\mathrm{Pa}$.

::grafico{assi=0 uguale=1 linee="0,1.6 3,1.6 5,3.4 8,3.4;0,0.4 3,0.4 5,2.6 8,2.6" poligoni="0,1.6 3,1.6 5,3.4 8,3.4 8,2.6 5,2.6 3,0.4 0,0.4" segmenti="1.5,0.4,1.5,1.6;6.5,2.6,6.5,3.4;-0.3,1,1.5,1;-0.3,3,6.5,3" vettori="0.3,1.3,1.1,1.3,v₁;6.7,2.85,7.9,2.85,v₂" etichette="-0.3,1.15,y₁;-0.3,3.15,y₂;1.6,0.55,A₁;6.6,2.7,A₂" xmin=-0.4 xmax=8.4 ymin=0 ymax=3.8 titolo="Die Flüssigkeit zwischen den Abschnitten $A_1$ und $A_2$ steigt von $y_1$ auf $y_2$ und beschleunigt von $v_1$ auf $v_2$"}

:::dimostrazione
Betrachten Sie die Flüssigkeit, die zum Zeitpunkt $t$ zwischen den Abschnitten $A_1$ und $A_2$ liegt. Im Intervall $dt$ geht der hintere Abschnitt um $v_1\, dt$ und der vorde Abschnitt um $v_2\, dt$ vor. Für die **Kontinuitätsgleichung** sind die beiden gefegten Bände gleich, $dV = A_1 v_1\, dt = A_2 v_2\, dt$ und enthalten die gleiche Masse $dm = \rho\, dV$.

Wir berechnen die Arbeit der Kräfte auf der Flüssigkeit berücksichtigt. Die Flüssigkeit hinter drückt den hinteren Abschnitt mit der Kraft $p_1 A_1$ in Bewegung, was die Arbeit $p_1 A_1 v_1\, dt = p_1\, dV$ tut; die Flüssigkeit vor wirkt auf den vorderen Abschnitt mit der Kraft $p_2 A_2$ gegenüber der Bewegung, die die Arbeit $-p_2\, dV$ tut. Die Wände des Kanals üben Kräfte senkrecht zur Geschwindigkeit aus, weil die Flüssigkeit keine Reibung hat, so dass sie keine Arbeit tun. Der Durchfluss ist konstant, daher hat der Fluidanteil zwischen den beiden Zwischenpositionen die gleiche Verteilung von Geschwindigkeiten und Höhen vor und nach: Der Gesamteffekt der Verschiebung ist, dass die Masse $dm$ von der Höhe $y_1$ mit Geschwindigkeit $v_1$ bis zur Höhe $y_2$ mit Geschwindigkeit $v_2$ geht. Die Arbeit des Gewichts ist daher $-dm\, g\,(y_2 - y_1)$ und die Veränderung der kinetischen Energie ist $\dfrac{1}{2}\, dm\,(v_2^2 - v_1^2)$.

Nach dem **Arbeitssatz**
$$
\frac{1}{2}\,\rho\, dV\,(v_2^2 - v_1^2) = (p_1 - p_2)\, dV - \rho\, dV\, g\,(y_2 - y_1) ,
$$
und dividieren durch $dV$ und verschieben die Terme mit Index $1$ auf die linke Seite erhalten wir den Anspruch.
:::
::::

:::osservazione{#bernoulli-e-stevino titolo="Bernoulli für eine ruhige Flüssigkeit"}
Wenn die Flüssigkeit in Ruhe ist, reduziert $v_1 = v_2 = 0$ und Bernoulli Theorem auf $p_2 = p_1 + \rho g\,(y_1 - y_2)$, das heißt, auf **das Hydrostatische Druckgesetz**. Wenn der Kanal stattdessen horizontal ist, $y_1 = y_2$ und was bleibt ist $p_1 + \dfrac{1}{2}\rho v_1^2 = p_2 + \dfrac{1}{2}\rho v_2^2$, so dass, wo die Geschwindigkeit größer ist, der Druck niedriger ist. Die Venturi-Rohr basiert auf dieser Beziehung.
:::

## Anwendungen nach Torricelli und Venturi

::::teorema{#teorema-di-torricelli titolo="Ausflussgesetz von Torricelli"}
Ein offener Tank enthält eine ideale Flüssigkeit, und in seiner Wand ist ein Loch von Fläche $a$ viel kleiner als die Fläche $A$ der freien Oberfläche, in einer Tiefe $h$ unter der freien Oberfläche. Dann fließt die Flüssigkeit mit Geschwindigkeit aus dem Loch
$$
v = \sqrt{2 g h} .
$$
Es ist die gleiche Geschwindigkeit, die ein Körper im freien Fall aus einer Höhe $h$ erwirbt. Das Theorem gibt den Durchfluss durch das Loch, $Q = a\sqrt{2gh}$, und zusammen mit den Gesetzen der projektilen Bewegung, die Flugbahn des Jets; aus einem Loch $1{,}25\,\mathrm{m}$ unter der Oberfläche fließt das Wasser bei $\sqrt{2 \cdot 9{,}81 \cdot 1{,}25} \approx 4{,}95\,\mathrm{m/s}$ heraus.

::grafico{assi=0 uguale=1 curve="2.5+t,0.4-t^2/8.4,0,1.833" linee="0.5,3.2 0.5,0 2.5,0 2.5,0.3;2.5,0.5 2.5,3.2;2.5,0 4.6,0" poligoni="0.5,0 2.5,0 2.5,2.5 0.5,2.5" vettori="2.5,0.4,3.2,0.4,v" segmenti="2.2,0.4,2.2,2.5" etichette="1.95,1.4,h" xmin=0 xmax=4.8 ymin=-0.2 ymax=3.3 titolo="Aus der Öffnung in der Tiefe $h$ unter der freien Oberfläche tritt die Flüssigkeit mit der Geschwindigkeit $v = \sqrt{2 g h}$ aus. Der Strahl beschreibt einen Parabelbogen."}

:::dimostrazione
Wir wenden **Bernoullis Satz** zwischen einem Punkt der freien Oberfläche und einem Punkt des Jets außerhalb des Lochs an und nehmen die Höhe des Lochs als Null an. Beide Punkte sind mit Luft in Berührung, so dass sie Druck $p_0$ haben. Durch die **Kontinuitätsgleichung** steigt die freie Oberfläche mit Geschwindigkeit $\dfrac{a}{A}\, v$ ab, was wegen $a \ll A$ vernachlässigt wird. Dann gilt
$$
p_0 + 0 + \rho g h = p_0 + \frac{1}{2}\rho v^2 + 0 ,
$$
und Lösung für $v$ erhalten wir $v = \sqrt{2gh}$. Ist die Fläche des Lochs nicht vernachlässigbar, ergibt die gleiche Berechnung mit der Geschwindigkeit der Oberfläche $v = \sqrt{\dfrac{2gh}{1 - \left( \dfrac{a}{A} \right)^2}}$.
:::
::::

::::teorema{#tubo-di-venturi titolo="Venturirohr"}
Ein horizontaler Rohr mit Abschnitt $A_1$ hat eine Engpassbildung von Abschnitt $A_2 < A_1$ und wird von einer idealen Dichte von $\rho$ geleitet. Wenn der Druckunterschied zwischen dem breiten Abschnitt und der Verengung $\Delta p = p_1 - p_2$ beträgt, ist die Geschwindigkeit im breiten Abschnitt
$$
v_1 = \sqrt{\frac{2\,\Delta p}{\rho\left( \dfrac{A_1^2}{A_2^2} - 1 \right)}} ,
$$
und der Durchfluss ist $Q = A_1 v_1$. Das Venturi-Rohr ist daher ein Durchflussmesser, das nur die Messung einer Druckdifferenz erfordert. Wenn der Druck mit zwei offenen vertikalen Rohren abgelesen wird, die mit den beiden Abschnitten verbunden sind und mit derselben Flüssigkeit gefüllt sind, die im Kanal fließt, gibt **das in den Rohren angewandte hydrostatische Druckgesetz** $\Delta p = \rho g\, \Delta h$ an, wobei $\Delta h$ der Unterschied in der Höhe zwischen den Spalten ist.

::grafico{assi=0 uguale=1 linee="0,1 1.3,1 1.3,3.6;1.7,3.6 1.7,1 2.5,1 3.5,0.5 3.8,0.5 3.8,3.6;4.2,3.6 4.2,0.5 4.5,0.5 5.5,1 8,1;0,-1 2.5,-1 3.5,-0.5 4.5,-0.5 5.5,-1 8,-1" poligoni="0,1 1.3,1 1.3,3 1.7,3 1.7,1 2.5,1 3.5,0.5 3.8,0.5 3.8,1.8 4.2,1.8 4.2,0.5 4.5,0.5 5.5,1 8,1 8,-1 5.5,-1 4.5,-0.5 3.5,-0.5 2.5,-1 0,-1" segmenti="1.7,3,4.8,3;4.2,1.8,4.8,1.8;4.8,1.8,4.8,3" etichette="4.95,2.35,Δh;0.95,-0.75,A₁;3.6,-0.3,A₂" vettori="0.3,0.4,0.7,0.4,v₁;3.2,0.2,4.8,0.2,v₂" xmin=0 xmax=8 ymin=-1.4 ymax=3.8 titolo="Venturirohr: Im Engpass ist die Geschwindigkeit höher und der Druck geringer, und der Höhenunterschied $\Delta h$ in vertikalen Rohren misst $p_1 - p_2$"}

:::dimostrazione
Mit der **Kontinuitätsgleichung** $v_2 = \dfrac{A_1}{A_2}\, v_1$. Der Kanal ist horizontal, so **Bernoulli's Satz** zwischen den beiden Abschnitten gibt
$$
p_1 - p_2 = \frac{1}{2}\rho\,(v_2^2 - v_1^2) = \frac{1}{2}\rho\, v_1^2 \left( \frac{A_1^2}{A_2^2} - 1 \right) .
$$
Da $A_1 > A_2$ ist der Faktor $\dfrac{A_1^2}{A_2^2} - 1$ positiv, also $p_1 > p_2$ und wir können für $v_1$ lösen, indem wir die Formel in der Aussage erhalten.
:::
::::

## Viskosität

:::definizione{#viscosita titolo="Viskosität"}
In einer realen Flüssigkeit tauschen sich bei unterschiedlichen Geschwindigkeiten fließende Schichten tangentielle Kräfte aus, wie eine innere Reibung. Betrachten Sie zwei parallele flache Platten der Fläche $A$, im Abstand $d$, mit der Flüssigkeit zwischen ihnen: eine Platte ist in Ruhe und die andere bewegt sich mit Geschwindigkeit $v$. Für viele Flüssigkeiten, Newtonian genannt, die Kraft, die benötigt wird, um die Bewegung zu erhalten, ist
$$
F = \eta\, A\, \frac{v}{d} ,
$$
wobei $\eta$ die **viskosität** der Flüssigkeit ist, gemessen in $\mathrm{Pa \cdot s}$. A $20\,^{\circ}\mathrm{C}$ Wasser hat $\eta \approx 1{,}0 \cdot 10^{-3}\,\mathrm{Pa \cdot s}$ und Luft $\eta \approx 1{,}8 \cdot 10^{-5}\,\mathrm{Pa \cdot s}$; in Flüssigkeiten nimmt die Viskosität nach Temperaturanstieg ab. Viskosität ist die Ursache für die Energieableitung in Kanälen, die Bernoullis Satz nicht berücksichtigt.
:::

:::teorema{#legge-di-poiseuille titolo="Hagen-Poiseuille-Gesetz"}
In einem horizontalen zylindrischen Rohr mit Radius $R$ und Länge $L$ hat eine Newtonsche Flüssigkeit der Viskosität $\eta$ im konstanten laminaren Fluss einen Durchfluss von
$$
Q = \frac{\pi R^4\, \Delta p}{8\, \eta L} ,
$$
wobei $\Delta p$ der Druckunterschied zwischen den Enden ist. Das Gesetz wird abgeleitet, indem man das Gleichgewicht zwischen den Druckkräften und den zähen Kräften auf jeder zylindrischen Flüssigkeitsschicht aufsetzt; das Ergebnis ist ein parabolisches Geschwindigkeitsprofil, maximal auf der Achse und Null an der Wand, dessen Integration über den Querschnitt $Q$ ergibt. Die Berechnung entfällt. Bei $\Delta p$ gleich ist der Durchfluss proportional zur vierten Leistung des Radius, so dass die Halbierung des Radius eines Rohres zu $\dfrac{1}{16}$ des Anfangsstroms führt.
:::

:::osservazione{#numero-di-reynolds titolo="Radfahren und Turbulenzen"}
Der Fluss einer Flüssigkeit in einem Rohr ist **laminar**, wenn die Schichten in geordneter Weise eine neben der anderen gleiten, **turbulent**, wenn Wirbel bilden, die die Flüssigkeit mischen. Das Regime hängt von der **Reynolds-Nummer ab**
$$
\mathrm{Re} = \frac{\rho\, v D}{\eta} ,
$$
$v$ ist die Durchschnittsgeschwindigkeit und $D$ der Durchmesser des Rohres; $\mathrm{Re}$ ist eine dimensionslose Zahl. In zylindrischen Rohren ist der Fluss laminar für $\mathrm{Re}$ weniger als etwa $2000$ und nur in diesem Fall hält Poiseuilles Gesetz. Für Wasser bei $0{,}10\,\mathrm{m/s}$ in einem Rohr mit Durchmesser $1{,}0\,\mathrm{cm}$ haben wir $\mathrm{Re} = \dfrac{1000 \cdot 0{,}10 \cdot 0{,}010}{1{,}0 \cdot 10^{-3}} = 1000$, so dass der Fluss laminar ist.
:::
