---
titolo: "Bernoulli-Gleichung und Gesamtenergiehöhe"
sommario: "Die drei Anteile der Energiehöhe, Bernoulli-Gleichung für ideale und reale Strömungen mit Verlusthöhe, Druck- und Energielinie, Piezometer, Pitotrohr, Venturimeter, Behälterausfluss und Sauggrenze."
---

## Die drei Höhenanteile und die Gesamtenergiehöhe

In einem ruhenden Fluid hat die Summe $z + \dfrac{p}{\gamma}$ in allen Punkten denselben Wert. Strömt das Fluid, so ändert sich diese Summe von Ort zu Ort. Um wieder eine konstante Größe zu erhalten, muss man einen dritten, von der Geschwindigkeit abhängigen Term hinzufügen.

:::richiamo{#legge-di-stevin titolo="Gesetz von Stevin"}
In einer unkompressiblen Flüssigkeit mit spezifischem Gewicht $\gamma$ in Ruhe unter Schwerkraft, Druck steigt linear mit der Tiefe und die Summe der Höhe und Druckhöhe ist in der gesamten Flüssigkeit konstant:
$$
z + \frac{p}{\gamma} = \text{konstant} .
$$
Siehe das Kapitel über die Eigenschaften von Flüssigkeiten und die Statik von Flüssigkeiten.
:::

:::definizione{#carico-piezometrico titolo="Geodätische Höhe, Druckhöhe und piezometrische Höhe"}
Es wird eine horizontale Bezugsebene festgelegt. Die **geodätische Höhe** $z$ ein Punkt ist seine Entfernung von dieser Ebene, gemessen auf der vertikalen und positiven Griff nach oben. Die **piezometrische Höhe** des Punktes ist das Verhältnis $\dfrac{p}{\gamma}$ zwischen dem Druck und dem spezifischen Gewicht der Flüssigkeit, d. h. der Höhe der Flüssigkeitsäule, die den Druck $p$ erzeugt. Ihre Summe
$$
h = z + \frac{p}{\gamma}
$$
ist der **piezometrische Kopf** an der Stelle, gemessen in Metern.

Die Drucke werden relativ zum atmosphärischen Druck gemessen, so dass $\dfrac{p}{\gamma}$ negativ ist, wo immer der Druck unter der atmosphärischen liegt. Piezometrischer Energiehöhe hängt vom Bezugshöhe ab, aber der Unterschied zwischen zwei Punkten ist unabhängig vom Datum.
:::

:::definizione{#carico-totale titolo="Geschwindigkeitshöhe und Gesamtenergiehöhe"}
$v$ sei die Geschwindigkeit eines flüssigen Teilchens an dem Punkt, an dem man sich befindet. Menge
$$
\frac{v^2}{2g}
$$
**Kinetische Höhe** des Punktes, und es ist die Höhe, aus der ein schwerer ins Vakuum fallen muss, um die Geschwindigkeit $v$ zu kaufen. Die Summe der drei Höhen
$$
H = z + \frac{p}{\gamma} + \frac{v^2}{2g}
$$
ist der **Gesamtkopf** an dem Punkt, gemessen in Metern.

Jeder der drei Begriffe ist eine Energie pro Flüssigkeitsgewichtseinheit. Geodätische Höhe ist die mögliche Positionsenergie, piezometrische Höhe ist die Arbeit, die Druckkräfte tun, um die Gewichtseinheit durch den Abschnitt zu drücken, ist die kinetische Höhe die kinetische Energie. Die Gesamtenergiehöhe ist also die mechanische Energie, die von der durch diesen Punkt führenden Flüssigkeitsgewichtseinheit besessen ist, und die Größe, deren Bilanz die gesamte Untersuchung der Druckströme regelt. In einer Leitung mit der Achse $z = 4{,}00\,\mathrm{m}$, relativer Druck $p = 150\,\mathrm{kPa}$ und Geschwindigkeit $v = 1{,}91\,\mathrm{m/s}$ ergibt sich $\dfrac{p}{\gamma} = 15{,}29\,\mathrm{m}$, $\dfrac{v^2}{2g} = 0{,}186\,\mathrm{m}$ und $H = 19{,}48\,\mathrm{m}$.

::schema{nodi="M,2,3,-;N,11,3,-" condotte="M-N,0.7" linee="4,3.35 4,6.6;4.6,3.35 4.6,6.6;6.6,7.4 6.6,2.9 5.8,2.9;6,7.4 6,3.1 5.8,3.1;0.6,0 12,0" piezometrica="1.6,6.6 11.4,6.6" energia="1.6,7.4 11.4,7.4" quote="8 0,8 3,z,-0.8;8 3,8 6.6,p/γ,-0.8;8 6.6,8 7.4,v²/2g,-0.8;11.4 0,11.4 7.4,H,-1" etichette="2.6,6.9,piezometrica;3.2,7.7,linea dei carichi totali;2,0.35,piano di riferimento" riferimento=0 titolo="Die drei Höhen im Rohrquerschnitt. Das Piezometer misst $\dfrac{p}{\gamma}$, das Pitotrohr erfasst zusätzlich $\dfrac{v^2}{2g}$"}
:::

## Die Bernoulli-Gleichung

Die Gesamtenergiehöhe eines Teilchens ändert sich im Allgemeinen, während sich das Teilchen bewegt. Das folgende Theorem gibt die Bedingungen, unter denen Gesamtenergiehöhe erhalten bleibt.

:::richiamo{#continuita titolo="Kontinuitätsgleichung"}
Bei einem konstanten, unkompressiblen Durchfluss durch ein Streamtube ist die Durchflussrate an jedem Querschnitt gleich:
$$
Q = A_1 v_1 = A_2 v_2 .
$$
Siehe das Kapitel über Fluidkinematik, Durchfluss und die Kontinuitätsgleichung.
:::

::::teorema{#teorema-di-bernoulli titolo="Bernoulli-Gleichung"}
Es ist eine perfekte Flüssigkeit, d.h. keine Viskosität, nicht zu verstehen und spezifisches Gewicht $\gamma$, in ständiger Bewegung unter der Einwirkung des Gewichts allein. Die Gesamtenergiehöhe ist dann konstant auf jeder Flugbahn, d.h. zwei Punkte $1$ und $2$ derselben Flugbahn,
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} .
$$

Das Theorem bindet Höhe, Druck und Geschwindigkeit, also bestimmen zwei dieser Größen die dritte. Zusammen mit der Kontinuitätsgleichung, die die Geschwindigkeiten an die Bereiche bindet, kann der Druck in einem bekannten Abschnitt in einem anderen Abschnitt berechnet und der Durchfluss aus einem gemessenen Druckunterschied abgeleitet werden. In ständiger Bewegung passen die Strecken mit den Stromlinien, so dass die Gesamtenergiehöhe entlang jeder Stromlinie konstant ist.

::schema{acqua="1,2.4 4,2.8 7.4,4.8 10,5.4 10,4.5 7.4,3.9 4,1.9 1,1.5" linee="1,2.4 4,2.8 7.4,4.8 10,5.4;1,1.5 4,1.9 7.4,3.9 10,4.5;0,0 11,0" tratteggi="1,1.95 10,4.95;2.2,2.67 2.2,1.67;8.5,5.15 8.5,4.2" frecce="1.3,1.95,2.9,2.2,v_1;8.8,4.67,9.9,4.8,v_2" etichette="0.75,1.2,1;2.35,1.45,1';8.25,3.6,2;10.2,4.2,2';2.2,0.35,piano di riferimento" quote="1 0,1 1.95,z_1,-0.8;10 0,10 4.95,z_2,0.8" riferimento=0 titolo="Stromröhre zwischen den Querschnitten $1$ und $2$. In der Zeit $dt$ rücken die beiden Querschnitte nach $1'$ und $2'$ vor und überstreichen dasselbe Volumen"}

:::dimostrazione
Die Idee ist, das Theorem der kinetischen Energie auf die Flüssigkeit in einem elementaren Strömungsrohr um die Bahn zu wenden und zu beobachten, dass in ständiger Bewegung alles auf die Übertragung einer Masse von der ersten in den zweiten Abschnitt reduziert wird.

Die Strömungsrichtung, die die Flugbahn achse hat, wird als die der beiden normalen Abschnitte von $dA_1$ und $dA_2$ in den Abschnitten $1$ und $2$ betrachtet. Im Bereich von $dt$ geht der erste Abschnitt in $1'$ von $v_1\,dt$ vor und der zweite in $2'$ von $v_2\,dt$. Die beiden gefegten Bände sind $dV_1 = v_1\,dA_1\,dt$ und $dV_2 = v_2\,dA_2\,dt$; für den**Kontinuitätsgleichung** ergibt $v_1\,dA_1 = v_2\,dA_2$, so dass die beiden Bände sind gleich und zeigen sich mit $dV$. Die entsprechende Masse beträgt $dm = \rho\,dV$.

Die Strömung ist dauerhaft, so dass in der Region zwischen $1'$ und $2$, gemeinsam mit den beiden Konfigurationen, die Verteilung der Geschwindigkeiten und Höhen ist die gleiche vor und nach der Verschiebung. Die Änderung der kinetischen Energie des betreffenden Mediums ist somit die einer Masse von $dm$, die von dem Volumen zwischen $1$ und $1'$ auf das Volumen zwischen $2$ und $2'$ übergeht:
$$
dE_c = \frac{1}{2}\,\rho\,dV\,(v_2^2 - v_1^2) .
$$

Die Arbeit der externen Kräfte wird nun berechnet. Die folgende Flüssigkeit drückt auf den Abschnitt $1$ mit der Kraft $p_1\,dA_1$, die in die Richtung der Strömung führt, die Arbeit $p_1\,dA_1\,v_1\,dt = p_1\,dV$; die vorige Flüssigkeit drückt auf den Abschnitt $2$ mit der Kraft $p_2\,dA_2$, die sich gegen die Richtung der Strömung wendet, die Arbeit $-p_2\,dV$. Auf der Seitenoberfläche des Durchflussrohrs ist die Geschwindigkeit tangential zur Oberfläche, und da die Flüssigkeit perfekt ist, ist die Kraft der einzige Druck, senkrecht zur Oberfläche; so ist die Kraft dieser Kräfte nichts und ihre Arbeit ist nichtig. Gewicht Arbeit ist das Produkt des Gewichts $\gamma\,dV$ für die Verringerung der Höhe, dh $-\gamma\,dV\,(z_2 - z_1)$.

Durch das Arbeitssatz, die Veränderung der kinetischen Energie entspricht der gesamten Arbeit, so
$$
\frac{1}{2}\,\rho\,dV\,(v_2^2 - v_1^2) = (p_1 - p_2)\,dV - \gamma\,dV\,(z_2 - z_1) .
$$
Es wird durch $\gamma\,dV$ geteilt und $\gamma = \rho g$ verwendet:
$$
\frac{v_2^2 - v_1^2}{2g} = \frac{p_1 - p_2}{\gamma} - (z_2 - z_1) .
$$
Die Erfassung der Begriffe mit Subskript $1$ links ergibt das angegebene Ergebnis.
:::
::::

:::osservazione{#bernoulli-in-pressioni titolo="Weitere Darstellungen der drei Terme"}
Multiplikation der Gesamtenergiehöhe um $\gamma$ gibt Energie pro Volumeneinheit, und das Verhältnis wird
$$
p_1 + \gamma z_1 + \frac{1}{2}\rho v_1^2 = p_2 + \gamma z_2 + \frac{1}{2}\rho v_2^2 ,
$$
die Form in Physik verwendet 1, wo jeder Begriff hat die Größe eines Drucks; der Begriff $\dfrac{1}{2}\rho v^2$ Ja *Dynamischer Druck*. In der Hydraulik wird die Form in Höhen bevorzugt, da die drei Begriffe in Metern gemessen werden, auf einem maßstabsgetreuen Schema gelesen werden und direkt mit den geometrischen Höhen der Anlage verglichen werden. Für die ruhige Flüssigkeit ist es $v_1 = v_2 = 0$, und die Beziehung wird auf **Stevins Gesetz** reduziert.
:::

## Drucklinie und Energielinie

Das Plotting piezometrischen Energiehöhe und Gesamtenergiehöhe entlang der Rohrprofil gibt zwei Linien, die die Strömungsbedingungen an jedem Abschnitt zeigen.

:::definizione{#piezometrica titolo="Drucklinie"}
Die **piezometrische** ist die Linie, die in jedem Abschnitt die piezometrische Höhe $h = z + \dfrac{p}{\gamma}$ des Stroms in diesem Abschnitt bestellt. Der vertikale Abstand zur Achse der Leitung ist die piezometrische Höhe $\dfrac{p}{\gamma}$, so dass die piezometrische Höhe über der Achse liegt, in der der relative Druck positiv ist und unter der Achse, in der er negativ ist. Im Tank ist die piezometrische Versorgung mit der Ebene der hydrostatischen Belastung, d. h. mit der horizontalen Ebene durch der freie Wasserspiegel, identisch, da dort die Geschwindigkeit vernachlässigbar ist und der relative Druck auf der Oberfläche nichts ist.
:::

:::definizione{#linea-dei-carichi-totali titolo="Energielinie"}
Die Höhe der **Energiegradlinie** an jedem Abschnitt ist die Gesamtenergiehöhe $H$ des Strömungsstroms. Er liegt über der hydraulischen Gradlinie durch den vertikalen Abstand $\dfrac{v^2}{2g}$, weil die Geschwindigkeitshöhe positiv ist. Bernoullis Gleichung gibt eine horizontale Energiegradlinie für eine ideale Flüssigkeit.
:::

:::osservazione{#lettura-delle-linee titolo="Ablesen der beiden Linien"}
Die beiden Zeilen bieten eine grafische Alternative zur Tabulierung der Flussvariablen in jedem Abschnitt.

- Der vertikale Abstand zwischen der Energielinie und der Piezometrie beträgt $\dfrac{v^2}{2g}$, wo sich also die beiden Linien nähern, ist der Strom langsamer. Bei einem Rohr mit konstantem Durchmesser ist der Durchfluss in jedem Abschnitt gleich, so dass die kinetische Höhe konstant ist und die beiden Linien parallel sind.
- Der vertikale Abstand zwischen der hydraulischen Linie und der Rohrmittellinie beträgt $\dfrac{p}{\gamma}$, gemessen in Metern Wasser.
- Die Geschwindigkeit, mit der die Energielinie in die Strömungsrichtung fällt, ist der Höhenverlust pro Stücklänge.
- Wenn die Leitung Durchmesser ändert, ändert sich die kinetische Höhe, so dass die piezometrischen Spule einen Sprung zeigt. Bei einer Reduzierung des Durchmessers tritt die Linie nach unten, während der Durchfluss beschleunigt und ein Teil des piezometrischen Kopfes zu Geschwindigkeitshöhe wird.

::schema{acqua="0.2,0.6 2.4,0.6 2.4,9 0.2,9;15,0.6 18.4,0.6 18.4,5.4 15,5.4" solidi="0,0 2.6,0 2.6,0.6 0,0.6;0,0 0.2,0 0.2,9.6 0,9.6;2.4,0.6 2.6,0.6 2.6,3.65 2.4,3.65;2.4,4.35 2.6,4.35 2.6,9.6 2.4,9.6;14.8,0 18.6,0 18.6,0.6 14.8,0.6;14.8,0.6 15,0.6 15,3.65 14.8,3.65;14.8,4.35 15,4.35 15,6 14.8,6;18.4,0 18.6,0 18.6,6 18.4,6" pelo="0.2,2.4,9;15,18.4,5.4" condotte="2.6 4-15 4,0.7" piezometrica="2.6,9 2.7,8.55 15,5.4" energia="2.6,9 2.7,8.85 15,5.7" quote="8 4,8 7.19,p/γ,0;12 6.17,12 6.47,v²/2g,1.2" etichette="6.2,8.6,linea dei carichi totali;5.6,7,piezometrica;1.3,9.5,A;16.7,5.9,B" riferimento=0 titolo="In der Leitung zwischen zwei Behältern fällt die Energielinie in Strömungsrichtung. Ihr Abstand zur Drucklinie ist die Geschwindigkeitshöhe"}
:::

:::attenzione
Wenn die Piezometrie unter die Achse der Leitung fällt, ist der relative Druck negativ, und der entsprechende Abschnitt arbeitet in Depressionen. In einer Leitung, die eine Reliefhöhe von $2{,}00\,\mathrm{m}$ über dem freien Wasserspiegel des Berges, mit einem Höhenverlust bis zum Gipfel von $1{,}60\,\mathrm{m}$ und kinetischer Höhe $0{,}20\,\mathrm{m}$ überquert, ist die piezometrische Höhe im Gipfel $-1{,}80\,\mathrm{m}$ im Vergleich zum freien Wasserspiegel, so dass der relative Druck $\dfrac{p}{\gamma} = -3{,}80\,\mathrm{m}$, d.h. $-37{,}3\,\mathrm{kPa}$. Die Leitung funktioniert, da der absolute Druck positiv bleibt, aber im Vergleich zum Dampfdruck zu prüfen ist.
:::

## Eindimensionale Strömungen und Korrekturbeiwert

Bernoullis Theorem ist auf einer Flugbahn gültig, während bei Anwendungen der gesamte Strom durch einen Abschnitt, in dem die Geschwindigkeit von Punkt zu Punkt variiert, betroffen ist.

:::richiamo{#coefficiente-di-ragguaglio titolo="Korrekturbeiwert für den kinetischen Energiestrom"}
$A$ sei der Querschnittsbereich, $u$ die lokale Geschwindigkeit und $v = \dfrac{Q}{A}$ die mittlere Geschwindigkeit. Der Koeffizient
$$
\alpha = \frac{1}{A\,v^3}\int_A u^3\,dA
$$
entspricht $1$ für ein gleichmäßiges Geschwindigkeitsprofil und übersteigt $1$ für jedes andere Profil. Für das turbulente Strömung in den Kreisleitungen gilt zwischen $1{,}03$ und $1{,}10$, für das Radrad ist $2$. Siehe das Kapitel über Fluidkinematik, Durchfluss und die Kontinuitätsgleichung.
:::

::::teorema{#bernoulli-per-correnti titolo="Bernoulli-Gleichung für eine eindimensionale Strömung"}
Es ist ein linearer Strom, d.h. ein Strom, dessen Stromlinien gerade und parallel sind oder eine vernachlässigbare Krümmung, eine vollkommene Flüssigkeit, die in einem ständigen Strömung nicht zu verstehen ist. Im Querschnitt ist die Druckverteilung hydrostatisch, d. h. $z + \dfrac{p}{\gamma}$ hat an allen Punkten des Abschnitts den gleichen Wert wie $h$, und die Gesamtstromlast, definiert als Leistung pro durchlaufendes Gewichtseinheit,
$$
H = h + \alpha\,\frac{v^2}{2g} = z + \frac{p}{\gamma} + \alpha\,\frac{v^2}{2g} ,
$$
hat den gleichen Wert in zwei Abschnitten.

Die Größe $z + \dfrac{p}{\gamma}$ kann an irgendeinem Punkt des Abschnitts berechnet werden, z. B. an der Leitungsachse oder am freien Wasserspiegel eines Kanals, und das Ergebnis ändert sich nicht. In Druckleitungen wird $\alpha = 1$ angenommen, da die Abweichung von $1$ die kinetische Höhe beeinflusst, die bei Leitungsproblemen ein kleiner Teil der Gesamtenergiehöhe ist; von hier aus wird $H = z + \dfrac{p}{\gamma} + \dfrac{v^2}{2g}$, wo $v$ die durchschnittliche Geschwindigkeit ist, geschrieben.

:::dimostrazione
Die Stromlinien sind gerade und parallel, so dass die Beschleunigung in die normale Richtung zu den Stromlinien nichts ist. In dieser Richtung wirken das Gewicht und die Druckkräfte, also ist das Gleichgewicht das einer stillen Flüssigkeit, und für das **Stevin-Gesetz** ist die Summe $z + \dfrac{p}{\gamma}$ konstant auf dem Abschnitt; dieser gemeinsame Wert wird mit $h$ angegeben.

Die Geschwindigkeit des Energietransports durch den Abschnitt ist das Integral der lokalen Gesamtkopfzeit des Gewichtsdurchsatzes durch das Element $dA$, nämlich $\gamma\,u\,dA$:
$$
P = \int_A \gamma\left(h + \frac{u^2}{2g}\right) u\,dA
= \gamma\,h\int_A u\,dA + \frac{\gamma}{2g}\int_A u^3\,dA .
$$
Der erste Vollkorn ist der Volumenstrom $Q = v A$ und der zweite gilt $\alpha\,v^3 A$ für die Definition des **Informationsfaktors**, d.h
$$
P = \gamma\,Q\,h + \frac{\gamma}{2g}\,\alpha\,v^3 A = \gamma\,Q\left(h + \alpha\,\frac{v^2}{2g}\right) .
$$
Durch das Gewicht $\gamma Q$, das durch die Zeiteinheit fließt, wird der Ausdruck $H$ geteilt. Die Flüssigkeit ist perfekt, so dass für das **Theorem von Bernoulli** die Gesamtenergiehöhe auf jeder Flugbahn konstant ist und da die Leistung, die aus einem Abschnitt herauskommt, der Wert von $H$ in den beiden Abschnitten gleich ist.
:::
::::

## Reale Strömungen und Energiehöhenverlust

In einer realen Flüssigkeit wirken zähflüssige Scherspannungen negativ, indem sie mechanische Energie in Wärme umwandeln. Die Gesamtenergiehöhe sinkt daher in Strömungsrichtung.

:::definizione{#perdita-di-carico titolo="Energiehöhenverlust"}
$1$ und $2$ werden zwei Strömungsabschnitte, mit $2$ flussabwärts von $1$. Der Unterschied
$$
\Delta H_{1,2} = H_1 - H_2
$$
Ja **Energiehöhenverlust** zwischen den beiden Abschnitten und in Metern gemessen. Es ist die mechanische Energie, die die Einheit des Flüssigkeitsgewichts auf dem Weg verliert, in Wärme durch viskose Anstrengungen umgewandelt. Der Höhenverlust durch Widerstand an den Wänden eines geraden Abschnitts wird als "Stichbruch" bezeichnet *kontinuierlich* und schreiben $\Delta H = J L$, wobei $L$ die Länge des Abschnitts und $J$, adimensional, ist die **Energieliniengefälle**; Verlust durch eine Singularität, wie ein Einlass, eine Kurve oder ein Ventil, wird gesagt, *lokalisiert*. Die Berechnung von $J$ und der lokalen Verlustquoten wird in dem Argument über verteilte und lokalisierte Höhenverluste behandelt.
:::

::::teorema{#bernoulli-fluidi-reali titolo="Bernoulli-Gleichung für reale Fluide"}
Sowohl ein linearer Strom einer nicht verständlichen realen Flüssigkeit in ständiger Bewegung, und $1$ und $2$ zwei Abschnitte, mit $2$ nach unten $1$. Dann gilt
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} + \Delta H_{1,2} ,
$$
mit $\Delta H_{1,2} \geq 0$.

Der Bericht ist zusammen mit der Kontinuitätsgleichung das Instrument, mit dem Druckleitungen gelöst werden. Beachten Sie die Anteile der freien Wasserspiegel von zwei Tanks und das Gesetz, das den Verlust an den Durchfluss bindet, bestimmt die Gleichung den Durchfluss; beachten Sie den Durchfluss, bestimmen den Druck in jedem Abschnitt. Bei einer Leitung, die zwei Tanks mit einem Höhenunterschied von $12{,}00\,\mathrm{m}$ verbindet, bei der der Gesamtverlust $40\,\dfrac{v^2}{2g}$ beträgt, ergibt sich $\dfrac{v^2}{2g} = 0{,}30\,\mathrm{m}$ und damit $v = 2{,}43\,\mathrm{m/s}$.

:::dimostrazione
Wiederholen Sie die Energiebilanz im Beweis des **Bernoulli's Satz**, jetzt einschließlich der Arbeit der viskosen Kräfte auf der seitlichen Oberfläche durch die umgebende Flüssigkeit und die Wände ausgeübt. $L_a$ bezeichnen diese Arbeit über das Intervall $dt$. Der Arbeitssatz gibt jetzt
$$
\gamma\,Q\,dt\,(H_2 - H_1) = L_a ,
$$
wobei $\gamma\,Q\,dt$ das Gewicht der Flüssigkeit ist, die durchläuft. Die Einstellung $\Delta H_{1,2} = -\dfrac{L_a}{\gamma\,Q\,dt}$ ergibt die angegebene Gleichung.

Die tanthentialen Bemühungen viskose Ursprungs widersprechen der relativen Bewegung der Flüssigkeitsschichten, daher ist ihre Leistung negativ, d.h. $L_a \leq 0$ und $\Delta H_{1,2} \geq 0$; Gleichheit gilt nur für die perfekte Flüssigkeit.
:::
::::

:::attenzione
Der Höhenverlust wird immer durch das Abfahren von oberstrom nach unterstrom, unabhängig von der Geometrie der Leitung, entfernt. In einem bergaufsteigenden Lauf wird die Gesamtenergiehöhe jedoch in der Richtung der Strömung verringert, während die piezometrische Höhe wachsen oder sinken kann. Für einen Strom, der von $z_1 = 2{,}00\,\mathrm{m}$ mit $\dfrac{p_1}{\gamma} = 28{,}542\,\mathrm{m}$ und $\dfrac{v_1^2}{2g} = 0{,}053\,\mathrm{m}$ auf $z_2 = 6{,}50\,\mathrm{m}$ mit $\dfrac{p_2}{\gamma} = 21{,}407\,\mathrm{m}$ und $\dfrac{v_2^2}{2g} = 0{,}408\,\mathrm{m}$ wechselt, sind die Gesamtenergiehöhen $H_1 = 30{,}595\,\mathrm{m}$ und $H_2 = 28{,}315\,\mathrm{m}$ wert, so dass der Verlust $2{,}28\,\mathrm{m}$ beträgt und der Strom von Abschnitt $1$ bis Abschnitt $2$, trotz der Höhe steigt.
:::

## Piezometer und Pitotrohr

Die beiden Linien werden Punkt für Punkt gemessen, wobei zwei Instrumente sich unterscheiden, wie der Stecker auf den Strom ausgerichtet ist.

:::definizione{#piezometro titolo="Piezometer"}
Das **piezometer** ist ein durchsichtiges, der Atmosphäre geöffnetes Rohr, das in die Wand der Leitung mit der Achse senkrecht zum Strom und der Kante der Steckdose der inneren Wand eingesteckt ist. Die Flüssigkeit steigt in den Schlauch, bis der Druck an der Basis dem des Stroms entspricht, und der erreichte Wert markiert die piezometrische Höhe $h = z + \dfrac{p}{\gamma}$ des Abschnitts. Der Piezometer misst dann direkt einen Punkt der Piezometrie. Bei hohen Drücken wird die erforderliche Säule unpraktisch und mit einem Manometer, während für negative Drucke der Piezometer Luft saugt und ein Differenzdruckmesser verwendet wird.
:::

::::teorema{#tubo-di-pitot titolo="Pitotrohr"}
Sowohl ein Rohr mit der Steckdose gegen Strom gerichtet, in einem Strom von $v$ und an die Atmosphäre angeschlossen. Die Flüssigkeit, die das Rohr füllt, ist ruhig, so dass das Teilchen, das zum Stecken kommt, anhält und der Punkt des Steckens *Stopppunkt* genannt wird. Dann übersteigt der im Rohr erreichte Wert den Wert des im gleichen Abschnitt der Menge platzierten Piezometers
$$
\Delta = \frac{v^2}{2g} ,
\qquad\text{daraus folgt}\qquad
v = \sqrt{2 g\,\Delta} .
$$

Das Pitotrohr misst dann die lokale Stromgeschwindigkeit durch eine Längenmessung, und das Pyzometer-Pyelometer-Pyelometriepaar gibt in einer Lesung die piezometrische Höhe und die Gesamtenergiehöhe. In den Leitungen sind die beiden Rohre zu einem einzigen Instrument, *Pitot-Prandtl-Rohr*, mit einer Front-Anschluss und seitlichen Steckdosen, die an die beiden Zweige eines Differentialmanometers angeschlossen sind. Bei einem Höhenunterschied von $\Delta = 0{,}22\,\mathrm{m}$ Wassersäule ergibt sich $v = \sqrt{2 \cdot 9{,}81 \cdot 0{,}22} = 2{,}08\,\mathrm{m/s}$.

::schema{nodi="M,0.6,2,-;N,12.4,2,-" condotte="M-N,0.7" linee="4.6,2.35 4.6,5.1;5.2,2.35 5.2,5.1;8.2,6.1 8.2,1.9 7.2,1.9;7.6,6.1 7.6,2.1 7.2,2.1" frecce="1.2,2,2.8,2,v" quote="10.6 4.3,10.6 5.3,Δ,0.9" etichette="4.75,1.25,P;3.8,5.5,piezometro;8,6.5,Pitot" piezometrica="3.6,4.3 11.6,4.3" energia="3.6,5.3 11.6,5.3" riferimento=0 titolo="Piezometer und Pitotrohr im selben Querschnitt. Der Höhenunterschied der Flüssigkeitsspiegel entspricht der Geschwindigkeitshöhe"}

:::dimostrazione
Es gilt: **Bernoulli-Gleichung** entlang der Stromlinie, die am Haltepunkt endet $A$, in einem Punkt $P$ der ihr vorausgeht, weit genug vom Instrument entfernt, damit der Strom noch nicht gestört wird, und der Punkt $A$ Gleiches. Die beiden Punkte liegen auf der gleichen Höhe $z$, die Geschwindigkeit in $P$ ist $v$ und die in $A$ ist nichts, also
$$
z + \frac{p_P}{\gamma} + \frac{v^2}{2g} = z + \frac{p_A}{\gamma} ,
$$
davon $\dfrac{p_A - p_P}{\gamma} = \dfrac{v^2}{2g}$. Die Flüssigkeit in den beiden Rohren ist in Ruhe, so dass bei dem **Lese von Stevin** die Höhe in jedem Rohr auf $z + \dfrac{p}{\gamma}$ des jeweiligen Steckverbinders liegt; der Unterschied zwischen den beiden Stufen ist daher $\dfrac{p_A - p_P}{\gamma}$, d.h. $\dfrac{v^2}{2g}$. Wenn man die These im Vergleich zu $v$ löst, erhält man die These.
:::
::::

## Durchflussmessgeräte mit Querschnittsverengung

Eine Verengung beschleunigt den Strom und senkt bei Bernoullis Theorem die piezometrische Höhe, so dass der Unterschied zwischen zwei Steckdosen zu einer Messung des Durchflusses wird.

:::richiamo{#manometro-differenziale titolo="Differenzdruckmanometer"}
Ein Differenzdruckmesser von $U$ verbindet zwei Steckdosen eines Flüssigkeitsstroms mit einem spezifischen Gewicht von $\gamma$ und enthält eine Manometerflüssigkeit mit einem spezifischen Gewicht von $\gamma_m > \gamma$, die mit dem ersten nicht mehr zu vermischen ist. Wenn der Höhenunterschied zwischen den beiden Menüs $\Delta$ beträgt, ist der Unterschied zwischen den piezometrischen Höhen der beiden Steckdosen
$$
h_1 - h_2 = \Delta\left(\frac{\gamma_m}{\gamma} - 1\right) ,
$$
unabhängig von der Neigung der Leitung oder den Höhen der Zapfen. Für Quecksilber $\dfrac{\gamma_m}{\gamma} = 13{,}6$ ist der Faktor $12{,}6$ wert. Siehe das Kapitel über die Eigenschaften von Flüssigkeiten und die Statik von Flüssigkeiten.
:::

::::teorema{#tubo-di-venturi titolo="Venturirohr"}
Es ist eine Rohrleitung, bestehend aus einem Konvergenten, einem Verengungsvermögen von $A_2$ und einem Divergenten, in einer Leitung von $A_1 > A_2$ Fläche und durch eine perfekte Flüssigkeit, die in einem ständigen Bewegungswerk nicht zu verstehen ist. Ist der Unterschied zwischen den piezometrischen Höhen des Oberwasserquerschnitts und der Verengung $\Delta h = h_1 - h_2$, so gilt der Durchfluss
$$
Q = \frac{A_2}{\sqrt{1 - \left(\dfrac{A_2}{A_1}\right)^2}}\;\sqrt{2 g\,\Delta h} .
$$

Die Durchflussrate erfolgt aus einem gemessenen Füllstandsunterschied, wobei zwei Piezometer verwendet werden, wenn der Druck es zulässt oder ein Differenzmanometer anders ist. Die Formel enthält keine Sektionshöhe, so dass der Venturi Meter in horizontalen, vertikalen und geneigten Rohren gleichermaßen arbeitet. Mit $D_1 = 200\,\mathrm{mm}$, $D_2 = 100\,\mathrm{mm}$ und $\Delta h = 0{,}85\,\mathrm{m}$ ergibt sich $Q = 33{,}1\,\mathrm{L/s}$.

::schema{acqua="0,0.6 3,0.6 4.4,0.3 6,0.3 7.4,0.6 11,0.6 11,-0.6 7.4,-0.6 6,-0.3 4.4,-0.3 3,-0.6 0,-0.6" linee="0,0.6 3,0.6 4.4,0.3 6,0.3 7.4,0.6 11,0.6;0,-0.6 3,-0.6 4.4,-0.3 6,-0.3 7.4,-0.6 11,-0.6;1.5,0.6 1.5,3.6 2.1,3.6 2.1,0.6;5,0.3 5,2.9 5.6,2.9 5.6,0.3" tratteggi="1.5,0 1.5,0.6;5,0 5,0.3;0,0 11,0;2.1,3.6 7.4,3.6;5.6,2.9 7.4,2.9" etichette="1.2,-0.95,1;4.7,-0.95,2;1.1,1.6,D_1;4.6,1.3,D_2" quote="6.9 2.9,6.9 3.6,Δh,0.45" riferimento=0 titolo="Im Venturimeter beschleunigt die Engstelle die Strömung und senkt die piezometrische Höhe um $\Delta h$"}

:::dimostrazione
Durch die **Kontinuitätsgleichung**, $v_1 A_1 = v_2 A_2 = Q$, ergibt $v_1 = \dfrac{Q}{A_1}$ und $v_2 = \dfrac{Q}{A_2}$. Der Fluss an beiden Abschnitten ist eindimensionale, so dass das **Bernoulli's Satz für eindimensionale Strömung** mit $\alpha = 1$:
$$
h_1 + \frac{v_1^2}{2g} = h_2 + \frac{v_2^2}{2g} .
$$
Die Ersetzung der Geschwindigkeiten ergibt
$$
\Delta h = h_1 - h_2 = \frac{Q^2}{2g}\left(\frac{1}{A_2^2} - \frac{1}{A_1^2}\right)
= \frac{Q^2}{2g\,A_2^2}\left(1 - \left(\frac{A_2}{A_1}\right)^2\right) .
$$
Da $A_2 < A_1$ positiv ist, löst sich der Faktor $1 - \left(\dfrac{A_2}{A_1}\right)^2$ gegenüber $Q$ und erhält die These.
:::
::::

:::osservazione{#diaframma titolo="Messblende und Ausflussbeiwert"}
Eine Öffnungsplatte ist eine perforierte Scheibe, die zwischen zwei Rohrflanschen mit Druckhähnen vor und nach der Scheibe installiert ist. Es kostet weniger als ein Venturi-Meter, aber löst viel mehr Energie, weil der Jet Verträge über die Öffnung und dann plötzlich expandiert. Die Abflussformel hat die gleiche Form wie für ein Venturi-Meter, multipliziert mit einem **Ausflussbeiwerte** $C$, der für die Jetkontraktion und -dissipation verantwortlich ist:
$$
Q = C\,\frac{A_2}{\sqrt{1 - \left(\dfrac{A_2}{A_1}\right)^2}}\;\sqrt{2 g\,\Delta h} .
$$
Der Koeffizient wird aus Labormessungen abgeleitet und hängt vom Verhältnis der Durchmesser und der Anzahl der Reynolds ab; die Werte und der Gültigkeitsbereich werden in den technischen Normen für die Verengungsmessgeräte erfasst. Unter den aktuellen Bedingungen ist es etwa $0{,}98$ für den Venturimeter und ca. $0{,}60$ für das Blende. Bei Problemen, bei denen der Koeffizient nicht zugewiesen wird, wird $C = 1$ angenommen, d. h. es handelt sich um den Messgerät als ideal.
:::

## Behälterausfluss und Rohrleitungen zwischen Behältern

Bernoullis Gleichung gilt auch, wenn ein Abschnitt die freie Oberfläche eines Reservoirs ist, wo der Relativdruck Null ist und die Geschwindigkeit vernachlässigbar ist.

::::teorema{#efflusso-da-un-serbatoio titolo="Ausfluss aus einem Behälter bei konstantem Wasserstand"}
Sowohl ein großer Tank, offen für die Atmosphäre und konstant gehalten, aus dem die Flüssigkeit durch eine kurze Konvergente von Fläche $A$ Platz in der Tiefe $h$ unter dem freien Wasserspiegel herauskommt. Wenn die Höhenverluste unerheblich sind, gelten die Geschwindigkeit des Ausfluss und der Durchfluss
$$
v = \sqrt{2 g h} ,
\qquad
Q = A\,\sqrt{2 g h} .
$$

Die Geschwindigkeit des Ausfluss ist die, die ein schwerer Käufer durch das Herunterfallen in das Vakuum von der Höhe $h$ und nicht von der Dichte der Flüssigkeit abhängt. Die Formel wird verwendet, um den Volumenstrom eines Hintergrundabflusses, die Durchflussrate eines Strahls und die Geschwindigkeit am Ausgang einer Düse zu berechnen; von einem Konvergenten mit einem Durchmesser von $60\,\mathrm{mm}$ Sitz bis $4{,}50\,\mathrm{m}$ Tiefe kommen $26{,}6\,\mathrm{L/s}$. Wenn die Ausflussöffnung in dünner Wand ausgeübt wird, wird die Vene zusammengezogen und die tatsächliche Durchflussrate ist geringer, so dass die Formel mit einem Volumenstromwert korrigiert wird; die Frage wird im Thema der Bohrung behandelt.

::schema{acqua="0.2,0.5 5,0.5 5,7.5 0.2,7.5;5,1.1 6.1,1.1 6.1,1.7 5,1.7" solidi="0,0 5.2,0 5.2,0.5 0,0.5;0,0 0.2,0 0.2,8 0,8;5,0.5 5.2,0.5 5.2,1.1 5,1.1;5,1.7 5.2,1.7 5.2,8 5,8" pelo="0.2,5,7.5" linee="5.2,1.1 6.1,1.25 6.1,1.55 5.2,1.7" frecce="6.3,1.4,7.5,1.4,v" quote="2.6 1.4,2.6 7.5,h,0" etichette="2.6,8,pelo libero" riferimento=0 titolo="Beim Ausfluss aus einer verengten Düse in der Tiefe $h$ wird die Energiehöhe des freien Spiegels in Geschwindigkeitshöhe umgewandelt"}

:::dimostrazione
Die Bezugsebene, die durch die Achse des Konvergenten verläuft, wird mit dem **Bernoulli-Theorem** zwischen einem Punkt $S$ des Wasserspiegels und dem Ausschnitt $U$ verwendet. In $S$ ist die Höhe $h$, der relative Druck ist nichts und die Geschwindigkeit ist vernachlässigbar, weil der Behälterabschnitt viel größer ist als der Lichtabschnitt und für die **Kontinuitätsgleichung** ist die Geschwindigkeit der Senkung des freien Wasserspiegels im gleichen Verhältnis. In $U$ ist die Höhe nichts und die Vene ist in Kontakt mit der Atmosphäre, so dass der relative Druck ist nichts. Daher gilt
$$
h + 0 + 0 = 0 + 0 + \frac{v^2}{2g} ,
$$
davon $v = \sqrt{2 g h}$. Die Entlastung erfolgt aus der Definition $Q = A v$.
:::
::::

:::osservazione{#condotta-tra-due-serbatoi titolo="Rohrleitung zwischen zwei Behältern"}
Zwei Tanks auf konstanter Ebene sind durch eine Leitung verbunden, und der Höhenunterschied zwischen den freien Wasserspiegeln beträgt $\Delta z$. Bernoulli-Theorem wird für die realen Flüssigkeiten zwischen den beiden freien Wasserspiegeln angewendet. In beiden ist der relative Druck nichts und die Geschwindigkeit ist vernachlässigbar, so dass die Gesamtenergiehöhen auf den Höhen der freien Wasserspiegel und
$$
\Delta z = \Delta H_{1,2} .
$$
Der gesamte Höhenunterschied wird in Höhenverlusten ausgegeben. Wenn der Gesamtverlust in Form $\Delta H = K\,\dfrac{v^2}{2g}$ mit $K$ Summe der Dauerverlust- und Lokalisierungskoeffizienten angegeben wird, ergibt sich $\dfrac{v^2}{2g} = \dfrac{\Delta z}{K}$, aus denen Geschwindigkeit und Durchfluss. Wenn die Rohrleitung in die Atmosphäre abfällt, bleibt die kinetische Höhe des Einlassabschnitts im Gleichgewicht und der Höhenunterschied zwischen dem freien Wasserspiegel und der Absatzachse beträgt $\dfrac{v^2}{2g} + \Delta H$. Die Dimensionierung dieser Leitungen wird in diesem Zusammenhang über lange Leitungen und Hebeanlagen behandelt.
:::

## Kavitation und Saughöhengrenze

Die piezometrische Höhe kann unter die Achse der Leitung fallen, aber nicht unabsehbar, da ein Druckwert vorhanden ist, unterhalb dessen die Flüssigkeit nicht flüssig bleibt.

:::definizione{#tensione-di-vapore titolo="Dampfdruck"}
Die **Dampfspannung** $p_v$ einer Flüssigkeit ist der absolute Druck, bei dem Flüssigkeit und Dampf bei der betreffenden Temperatur in einem Gleichgewicht sind. Wenn der absolute Druck an einem Punkt des Stroms auf $p_v$ sinkt, verdampft die Flüssigkeit und bilden Dampfblasen. Bei Wasser bei $20\,^\circ\mathrm{C}$ ergibt es $p_v = 2{,}34\,\mathrm{kPa}$, d.h. $\dfrac{p_v}{\gamma} = 0{,}24\,\mathrm{m}$ Wassersäule; der Wert steigt schnell mit der Temperatur. Der atmosphärische Druck auf dem Meeresspiegel ist $101{,}3\,\mathrm{kPa}$, d. h. $10{,}33\,\mathrm{m}$ Wassersäule wert.
:::

:::osservazione{#cavitazione titolo="Kavitation"}
Die Luftblasen, die sich in einem minimalen Druck befinden, werden vom Strom transportiert und kollabieren, wenn sie einen größeren Druckbereich erreichen. Das Phänomen wird **Kabelbildung** genannt und erzeugt Lärm, Vibrationen, verringerte Durchflußmenge und Erosion der Metallwände, da der Zusammenbruch in Kontakt mit der Wand und mit extremen Belastungen auftritt. Die zu kontrollierenden Punkte sind diejenigen, bei denen die piezometrische Höhe niedriger ist als die Achse: der Klumpen eines Siphons, der Oberwasserquerschnitt einer Pumpe, der Engpass eines Venturimeters.
:::

:::osservazione{#altezza-di-aspirazione titolo="Saughöhengrenze"}
Für eine Pumpe in Höhe $z_a$ über der freien Oberfläche ihres Versorgungsbehälters reduzieren die Höhenerhöhung und die Saugleitungsverluste den am Einlass verfügbaren Energiehöhe. Das Schreiben der Energiebilanz in absoluten Drücken zwischen der freien Oberfläche und dem Pumpeneinlass gibt
$$
\frac{p_{\mathrm{ass}}}{\gamma} = \frac{p_{\mathrm{atm}}}{\gamma} - z_a - \frac{v^2}{2g} - \Delta H .
$$
Die Bedingung $\dfrac{p_{\mathrm{ass}}}{\gamma} > \dfrac{p_v}{\gamma}$ gibt somit
$$
z_a < \frac{p_{\mathrm{atm}}}{\gamma} - \frac{p_v}{\gamma} - \frac{v^2}{2g} - \Delta H ,
$$
und die absolute Grenze ist $10{,}33 - 0{,}24 = 10{,}09\,\mathrm{m}$ für Wasser bei $20\,^\circ\mathrm{C}$ auf dem Meeresspiegel. Der vom Pumpenhersteller angegebene Höhenverlust, Geschwindigkeitshöhe und die vom Pumpenhersteller angegebene Spanne reduzieren den zulässigen Hub auf wenige Meter. Im Kapitel über lange Rohrleitungen und Pumpsysteme wird der am Pumpeneinlass erforderliche Rand, der sogenannte Netto-Haltedruckhöhe, diskutiert.

::schema{acqua="0.2,0.5 4.6,0.5 4.6,3 0.2,3" solidi="0,0 4.8,0 4.8,0.5 0,0.5;0,0 0.2,0 0.2,3.4 0,3.4;4.6,0 4.8,0 4.8,3.4 4.6,3.4" pelo="0.2,4.6,3" condotte="2.4 1.2-2.4 7.2-7.2 7.2,0.55" pompa="7.9,7.2,P" quote="1.2 3,1.2 7.2,z_a,0;6 2.45,6 7.2,p/γ,0" piezometrica="0.2,3 2.4,2.8 7.2,2.4" etichette="5.8,1.8,piezometrica;4.6,7.9,condotta di aspirazione" riferimento=0 titolo="In der Saugleitung sinkt die Drucklinie unter die Rohrachse. Der niedrigste Anlagendruck herrscht unmittelbar vor der Pumpe"}
:::
