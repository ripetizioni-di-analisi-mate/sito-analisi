---
titolo: "Elektrische Ladung und Coulomb-Gesetz"
sommario: "Eigenschaften elektrischer Ladungen, Aufladung von Leitern und Isolatoren, Kräfte zwischen Punktladungen in einer und zwei Dimensionen nach dem Coulombschen Gesetz und dem Superpositionsprinzip sowie Gleichgewicht von Ladungssystemen."
---

## Elektrische Ladung

Sofern nicht anders angegeben, befinden sich die Ladungen in diesem Kapitel im Vakuum und ruhen in einem Inertialsystem.

:::definizione{#carica-elettrica titolo="Elektrische Ladung"}
Die **elektrische Ladung** ist die Höhe, die die Fähigkeit eines Körpers, elektrische Kräfte auszuüben und zu erdulden, misst. Es gibt zwei Arten von Ladung, konventionell als positiv und negativ; zwei Körper mit Ladungen gleichen Vorzeichens abstoßen einander, zwei Körper mit Ladungen des entgegengesetzten Vorzeichens ziehen sich gegenseitig. Die Ladung eines Körpers ist die algebraische Summe der Ladungen seiner Bestandteile, und ein Körper mit Null Gesamtladung wird **neutral** genannt.

Die normale Materie besteht aus Atomen, mit einem Kern von Protonen und Neutronen, umgeben von Elektronen. Das Proton hat Ladung $+e$, das Elektron hat Ladung $-e$ und das Neutron ist neutral, mit
$$
e = 1{,}60 \cdot 10^{-19}\,\mathrm{C} .
$$
Ein Körper ist negativ belastet, wenn er mehr Elektronen als Protonen hat, ist er positiv weniger. Die Einheit im Internationalen System ist die **Coulomb**, bezogen auf die Ampere, die Einheit des Stroms, von $1\,\mathrm{C} = 1\,\mathrm{A \cdot s}$; für Strom beziehen wir uns auf das Thema Strom und Gleichstrom-Schaltungen. Die Ladungen der Laborkörper sind viel kleiner als ein Coulomb, und die Submultiple $1\,\mu\mathrm{C} = 10^{-6}\,\mathrm{C}$ und $1\,\mathrm{nC} = 10^{-9}\,\mathrm{C}$ werden verwendet.
:::

:::teorema{#quantizzazione-della-carica titolo="Ladungsquantelung"}
Es ist eine experimentelle Tatsache, die Robert Millikan mit dem Öltropfenexperiment zunächst genau gemessen hat, dass die Ladung jedes isolierten Körpers ein Integer-Multiple der elementaren Ladung ist:
$$
q = n\,e , \qquad n \in \mathbb{Z} .
$$
Quarks, die Bestandteile von Protonen und Neutronen, haben Ladungen $\pm\dfrac{1}{3}\,e$ und $\pm\dfrac{2}{3}\,e$ und werden nicht isoliert beobachtet; daher sind messbare Ladungen Vielfache von $e$.

Das Gesetz ermöglicht es, die in einem Ladevorgang übertragenen elementaren Ladungen zu zählen. Ein Körper mit Ladung $q = -3{,}2\,\mathrm{nC}$ ha
$$
n = \frac{|q|}{e} = \frac{3{,}2 \cdot 10^{-9}}{1{,}60 \cdot 10^{-19}} = 2{,}0 \cdot 10^{10}
$$
Überschüssige Elektronen. Da $e$ sehr klein ist, ist in makroskopischen Körpern $n$ enorm, und Ladung wird als eine Menge behandelt, die kontinuierlich variiert.
:::

:::teorema{#conservazione-della-carica titolo="Ladungserhaltung"}
Es ist ein experimentelles Prinzip, das in allen bekannten Prozessen, einschließlich Reaktionen zwischen Elementarteilchen, überprüft wird, wonach in einem isolierten System die algebraische Summe der Ladungen in der Zeit konstant bleibt,
$$
\sum_i q_i = \text{konstant} .
$$
Die Ladung bewegt sich von einem Körper zum anderen und ihre algebraische Summe bleibt gleich; neue Ladungen erscheinen nur in Paaren von entgegengesetztem Vorzeichen, wie in der Schaffung eines Elektrons und eines Positrons aus einem Hochenergiephotonen.

Das Prinzip regelt die Gesamtladung bei Kontakt- und Reibproblemen. Wenn zwei Körper mit Ladungen $+5{,}0\,\mathrm{nC}$ und $-1{,}0\,\mathrm{nC}$ Touch und dann getrennt werden, die Summe ihrer endgültigen Ladungen ist $+4{,}0\,\mathrm{nC}$, unabhängig von der Verteilung.
:::

## Leiter und Isolatoren

:::definizione{#conduttori-e-isolanti titolo="Leiter und Isolatoren"}
Ein **Conduktor** ist ein Material, in dem sich ein Teil der Ladungen, die sogenannten Leitungsladungen, frei in seinem Inneren bewegt; in den Metallen sind sie die äußeren Elektronen der Atome, die nicht an einen einzelnen Kern gebunden sind. Ein **isolierendes** oder dielektrisches Material ist ein Material, in dem jedes Elektron an sein Atom oder Molekül gebunden bleibt. Metalle, Graphit, Salzlösungen und der menschliche Körper sind Leiter; Glas, Kunststoff, Gummi, Keramik und trockene Luft sind Isolatoren. Halbleiter wie Silizium haben ein Zwischenverhalten, das von Temperatur und Verunreinigungen abhängt.

Die Unterscheidung bestimmt, wo sich die Ladung einer geladenen Stelle befindet. Auf einem Isolator bleibt die Ladung in der Region, in der sie gelagert wurde. Auf einem Leiter abwehren sich die Überladungen ab und bewegen sich, bis sie zu einer Gleichgewichtskonfiguration gelangen, in der sie auf der äußeren Oberfläche liegen; für die Eigenschaften der Leiter im Gleichgewicht beziehen wir uns auf das Thema Leiter, Kondensatoren und Dielektrik.
:::

:::osservazione{#messa-a-terra titolo="Bodenbedeckung"}
Die Erde ist ein sehr großer Leiter, der Elektronen aufgeben oder absorbieren kann, ohne dass sich ihr elektrischer Zustand spürbar ändert. Durch die Verbindung eines Leiters mit einem Metalldraht mit dem Erdboden können die Leitungsladungen zwischen dem Leiter und der Erde passieren; daher entlädt sich ein Erdleiter weit von anderen geladenen Körpern. Erdung wird bei der Aufladung durch Induktion verwendet, und in elektrischen Anlagen verhindert es, dass die Metallgehäuse von Geräten aufgeladen bleiben.
:::

## Elektrische Aufladung

:::definizione{#elettrizzazione-per-strofinio titolo="Elektrizisierung für Streifdruck"}
Wenn zwei neutrale Körper unterschiedlicher Materialien zusammengerieben werden, gehen einige der Elektronen von einem Körper zum anderen über. Der Körper, der Elektronen gewinnt, wird negativ geladen und der, der sie aufgibt, wird positiv geladen, wobei Ladungen durch **Erhaltung der Ladung** im Betrag gleich sind. Ein Glasstab, der mit einem Seidentuch gerieben wird, wird positiv geladen; ein Plastikstab, der mit einem Wolltuch gerieben wird, wird negativ geladen. Welches der beiden Materialien Elektronen aufgibt, hängt vom Materialpaar ab.

Das Laden durch Reiben ist die einfachste Art, einen Isolator aufzuladen, und es erklärt den Schock, den man beim Berühren eines Metalltürgriffs nach einem Spaziergang auf einem Kunststoffteppich spürt.
:::

:::definizione{#elettrizzazione-per-contatto titolo="Kontakt-Elektronisierung"}
Berührt ein geladener Leiter einen neutralen Leiter, so gehen einige der Leitungsladungen von einem zum anderen über, und nach der Trennung haben beide das gleiche Zeichen. Die Verteilung hängt von der Form und Größe der beiden Leiter ab, während die Summe der Ladungen die erste bleibt. Die Berührung eines Leiters mit einem geladenen Isolator überträgt nur die Ladung der Kontaktregion.
:::

:::osservazione{#contatto-sfere-uguali titolo="Kontakt zwischen zwei gleichen leitenden Kugeln"}
Wenn zwei identische leitende Kugeln, mit Ladungen $q_A$ und $q_B$, berühren und dann getrennt und auseinander bewegt werden, hat jede die Ladung
$$
q_A' = q_B' = \frac{q_A + q_B}{2} .
$$
Tatsächlich wird die Summe der Ladungen konserviert, und die beiden Kugeln sind identisch, so dass durch Symmetrie die Ladung in gleiche Teile teilt. Die Formel hält auch mit anfänglichen Ladungen von entgegengesetztem Vorzeichen. Mit $q_A = +5{,}0\,\mathrm{nC}$ und $q_B = -1{,}0\,\mathrm{nC}$ endet jede Kugel mit $+2{,}0\,\mathrm{nC}$; deshalb hat die Kugel $B$ Kugel $A$ Elektronen in Höhe einer Ladung von $3{,}0\,\mathrm{nC}$ gegeben, das sind $\dfrac{3{,}0 \cdot 10^{-9}}{1{,}60 \cdot 10^{-19}} \approx 1{,}9 \cdot 10^{10}$ Elektronen.
:::

:::definizione{#induzione-elettrostatica titolo="Elektrostatische Induktion"}
Wird ein geladener Körper in die Nähe eines isolierten neutralen Leiters gebracht, ohne ihn zu berühren, bewegen sich die Leitungsladungen des Leiters. Mit einem positiv geladenen Körper akkumulieren sich die Elektronen auf der nahen Seite, und auf der anderen Seite bleibt eine positive Ladung gleich dem Betrag. Diese Ladungstrennung wird **elektrostatische Induktion** genannt; die Gesamtladung des Leiters bleibt gleich Null, und wenn der geladene Körper weg bewegt wird, kehren die Ladungen zur ursprünglichen Verteilung zurück.

::grafico{assi=0 uguale=1 poligoni="0,-0.22 2,-0.22 2,0.22 0,0.22" curve="4+1.3*cos(t),1.3*sin(t),0,6.29" etichette="0.25,-0.09,+;0.75,-0.09,+;1.25,-0.09,+;1.7,-0.09,+;3.0,0.5,−;2.85,-0.1,−;3.0,-0.7,−;4.85,0.5,+;5.05,-0.1,+;4.85,-0.7,+;0,0.45,bacchetta;3.3,1.5,conduttore" xmin=-0.4 xmax=6 ymin=-1.7 ymax=1.85 legenda=0 titolo="Bei der Influenz zieht der positiv geladene Stab die Leitungselektronen auf die ihm zugewandte Seite der leitenden Kugel. Auf der Gegenseite bleibt eine gleich große positive Ladung"}

Für **Ladung durch Induktion** wird der Leiter geerdet, während der positiv geladene Körper in der Nähe ist. Die Elektronen, die vom geladenen Körper angezogen werden, kommen von der Erde hoch und neutralisieren die positive Ladung auf der anderen Seite; die Verbindung wird dann unterbrochen und erst danach wird der geladene Körper weg bewegt. Der Leiter bleibt negativ geladen, d.h. mit der Ladung des Zeichens gegenüber dem des induzierenden Körpers, und der induzierende Körper behält seine eigene Ladung.
:::

:::osservazione{#polarizzazione-isolanti titolo="Polarisierung der Isolierstoffe"}
In einem Isolator bleiben die Elektronen an die Moleküle gebunden. Ein geladener Körper in der Nähe bewegt die elektronische Wolke jedes Moleküls leicht von den Kernen, oder er lenkt Moleküle, die bereits eine Ladungstrennung haben, wie zum Beispiel die des Wassers. Auf der Oberfläche des dem geladenen Körper gegenüberliegenden Isolators erscheint eine Ladung von entgegengesetztem Vorzeichen, und auf der anderen Seite eine Ladung von demselben Zeichen. Da die elektrische Kraft mit der Entfernung abnimmt, übersteigt die Anziehungskraft auf die Nahladung die Abstoßung auf die Fernladung, und die Gesamtkraft ist attraktiv. Deshalb zieht ein aufgeladener Kamm neutrale Papierstücke an.

Daraus folgt, dass eine geladene Körper auch neutrale Körper anzieht. Eine Anziehung zwischen zwei Körpern *nicht* genügt also, um festzustellen, dass beide geladen sind, während eine Abstoßung sie bestimmt. Für die Dielektrik beziehen wir uns auf das Thema Leiter, Kondensatoren und Dielektrik.
:::

## Coulomb-Gesetz

:::definizione{#carica-puntiforme titolo="Punktladung"}
Eine **Point-Ladepunkte** ist ein beladener Körper, dessen Abmessungen im Vergleich zu den Entfernungen von den anderen als relevant erachteten Ladungen unerheblich sind und der sich daher mit der einzigen Position und dem Wert der Ladung beschreibt. Es ist das elektrische Analog des Punktteilchens der Mechanik. Zwei kleine geladene Kugeln mit Radius $1\,\mathrm{mm}$, die $30\,\mathrm{cm}$ voneinander entfernt sind, werden als Punktladungen behandelt.
:::

:::teorema{#legge-di-coulomb titolo="Coulomb-Gesetz"}
Es ist ein experimentelles Gesetz, das von Charles-Augustin de Coulomb in 1785 mit einer Torsionsbalance gegründet wurde. Betrachten Sie zwei Punktladungen $q_1$ und $q_2$, bei Ruhe im Vakuum an den Positionen $\vec{r}_1$ und $\vec{r}_2$, bei Abstand $r = |\vec{r}_2 - \vec{r}_1|$. Die Kraft, die $q_1$ auf $q_2$ ausübt, ist
$$
\vec{F}_{12} = k\,\frac{q_1 q_2}{r^2}\,\hat{r}_{12} , \qquad \hat{r}_{12} = \frac{\vec{r}_2 - \vec{r}_1}{r} ,
$$
wobei $\hat{r}_{12}$ der Einheitsvektor ist, der von $q_1$ in Richtung $q_2$ gerichtet ist und
$$
k = \frac{1}{4\pi\varepsilon_0} = 8{,}99 \cdot 10^{9}\,\mathrm{N\cdot m^2/C^2} , \qquad \varepsilon_0 = 8{,}85 \cdot 10^{-12}\,\mathrm{C^2/(N\cdot m^2)} .
$$
Die Konstante $\varepsilon_0$ wird als **vakuum-Genehmigung** bezeichnet. Die Kraft hat die Richtung der Linie, die die beiden Ladungen und die Größe verbindet
$$
F = k\,\frac{|q_1|\,|q_2|}{r^2} .
$$
Wenn $q_1 q_2 > 0$ die Kraft auf $q_2$ Punkte in Richtung $\hat{r}_{12}$ und die Ladungen abstoßen einander; wenn $q_1 q_2 < 0$ zeigt sie in die entgegengesetzte Richtung und die Ladungen ziehen sich gegenseitig. Wenn die Positionen in Koordinaten angegeben werden, ist die entsprechende Form
$$
\vec{F}_{12} = k\,\frac{q_1 q_2}{|\vec{r}_2 - \vec{r}_1|^3}\,(\vec{r}_2 - \vec{r}_1)
$$
gibt die Komponenten direkt, mit dem Vorzeichen bereits enthalten. Zum Beispiel ziehen sich zwei Ladungen von $+2{,}0\,\mu\mathrm{C}$ und $-3{,}0\,\mu\mathrm{C}$, die $0{,}20\,\mathrm{m}$ voneinander entfernt sind, mit einer Kraft von $F = 8{,}99 \cdot 10^{9} \cdot \dfrac{2{,}0 \cdot 10^{-6} \cdot 3{,}0 \cdot 10^{-6}}{0{,}20^2}\,\mathrm{N} \approx 1{,}3\,\mathrm{N}$ an.

::grafico{assi=0 uguale=1 punti="0,1.6,pieno;4,1.6,pieno;0,0,pieno;4,0,pieno" vettori="0,1.6,-1.4,1.6,F₂₁;4,1.6,5.4,1.6,F₁₂;0,0,1.4,0,F₂₁;4,0,2.6,0,F₁₂" segmenti="0,-0.9,4,-0.9" etichette="-0.25,1.15,+q₁;3.75,1.15,+q₂;-0.25,-0.45,+q₁;3.75,-0.45,−q₂;1.95,-1.25,r" xmin=-1.9 xmax=5.9 ymin=-1.5 ymax=2.2 titolo="Gleichnamige Ladungen stoßen sich ab (oben), ungleichnamige ziehen sich an (unten). In beiden Fällen gilt $\vec{F}_{21} = -\vec{F}_{12}$ und der Betrag ist $k\,\dfrac{|q_1|\,|q_2|}{r^2}$"}

:::

:::osservazione{#azione-e-reazione titolo="Aktion und Reaktion zwischen zwei Ämtern"}
Die Indizes werden um $\hat{r}_{21} = -\hat{r}_{12}$ bereinigt
$$
\vec{F}_{21} = -\vec{F}_{12} .
$$
Die Kräfte, die zwei Ladungen auf sich wirken, haben die gleiche Größenordnung, dieselbe Handlungslinie und entgegengesetzte Richtungen, wie es das dritte Gesetz Newtons verlangt. Dies hält auch für sehr unterschiedliche Ladungen, z.B. $1\,\mathrm{nC}$ und $1\,\mu\mathrm{C}$; sind die Massen unterschiedlich, so sind die Beschleunigungen unterschiedlich. Für die Kräfte zwischen bewegten Ladungen beziehen wir uns auf das Thema Magnetfeld und Lorentzkraft.
:::

:::osservazione{#inverso-del-quadrato titolo="Abhängigkeit von der Entfernung"}
Der Betrag der Kraft ist umgekehrt proportional zum Quadrat der Entfernung, wie im Gesetz der universellen Gravitation. Wenn die Distanz verdoppelt wird die Kraft ein Viertel, wenn sie verdreifacht wird es ein neuntes; wenn stattdessen eine der Ladungen verdoppelt, verdoppelt sich die Kraft. Der Vergleich zwischen zwei Situationen erfolgt daher mit einem Verhältnis, ohne $k$ zu berechnen:
$$
\frac{F'}{F} = \frac{|q_1'|\,|q_2'|}{|q_1|\,|q_2|} \cdot \frac{r^2}{r'^2} .
$$

::grafico{f="1/x^2" punti="1,1,pieno;2,0.25,pieno;3,0.1111,pieno" segmenti="1,0,1,1;0,1,1,1;2,0,2,0.25;3,0,3,0.1111" xmin=0 xmax=4.2 ymin=0 ymax=4.4 nomi="r,F" legenda="F = \dfrac{k\,|q_1|\,|q_2|}{r^2}" titolo="Betrag der Coulomb-Kraft in Abhängigkeit vom Abstand in Einheiten mit $F = 1$ für $r = 1$. Bei doppeltem Abstand beträgt die Kraft $\dfrac{1}{4}$, bei dreifachem $\dfrac{1}{9}$"}

Das Gesetz gilt für Punkt Ladungen. Für eine Kugel mit gleichmäßig verteilter Ladung hält sie auch außerhalb der Kugel, mit $r$ gleich der Entfernung vom Zentrum, und wir beziehen uns auf das Thema über elektrischen Fluss und Gauß's Gesetz.
:::

:::osservazione{#confronto-con-la-gravita titolo="Vergleich mit Gravitationskraft"}
Im Wasserstoffatom sind das Elektron und das Proton im Durchschnitt etwa $r = 5{,}3 \cdot 10^{-11}\,\mathrm{m}$ voneinander getrennt. Die Größe der elektrischen Kraft ist
$$
F_e = k\,\frac{e^2}{r^2} = 8{,}99 \cdot 10^{9} \cdot \frac{\left(1{,}60 \cdot 10^{-19}\right)^2}{\left(5{,}3 \cdot 10^{-11}\right)^2}\,\mathrm{N} \approx 8{,}2 \cdot 10^{-8}\,\mathrm{N} ,
$$
Die Gravitationskraft mit $G = 6{,}67 \cdot 10^{-11}\,\mathrm{N\cdot m^2/kg^2}$, $m_e = 9{,}11 \cdot 10^{-31}\,\mathrm{kg}$ und Protonenmasse $m_p = 1{,}67 \cdot 10^{-27}\,\mathrm{kg}$ beträgt $F_g = G\,\dfrac{m_e m_p}{r^2} \approx 3{,}6 \cdot 10^{-47}\,\mathrm{N}$. Beide Kräfte sind von $\dfrac{1}{r^2}$ abhängig, so dass ihr Verhältnis $\dfrac{F_e}{F_g} \approx 2{,}3 \cdot 10^{39}$ nicht von der Entfernung abhängt. In Atom- und Molekülphänomenen ist die Schwerkraft daher vernachlässigbar. Auf der astronomischen Skala herrscht die Schwerkraft statt, weil Himmelskörper fast neutral sind und sich die elektrischen Kräfte der positiven und negativen Ladungen gegenseitig absagen; für Gravitation beziehen wir uns auf das Thema Gravitation in der Physik 1.
:::

:::osservazione{#coulomb-nella-materia titolo="Gas in einem Isoliermedium"}
Befinden sich die Ladungen in einem homogenen Isolator, der den Raum füllt, so wird die Kraft zwischen ihnen um den Faktor $\varepsilon_r \geq 1$ reduziert, die **relative Erlaubbarkeit** des Mediums:
$$
F = \frac{1}{4\pi\varepsilon_0\,\varepsilon_r}\,\frac{|q_1|\,|q_2|}{r^2} .
$$
Für Luft $\varepsilon_r \approx 1{,}0006$ wird in der Luft das Vakuumgesetz verwendet; für Wasser bei Raumtemperatur $\varepsilon_r \approx 80$ und das erklärt, warum Salze sich im Wasser lösen, wo die Anziehung zwischen den Ionen viel schwächer ist. Die Reduktion ist auf die Polarisierung des Mediums zurückzuführen, und wir beziehen uns auf das Thema Leiter, Kondensatoren und Dielektrik.
:::

## Superpositionsprinzip

:::teorema{#principio-di-sovrapposizione titolo="Superpositionsprinzip"}
Es ist ein experimentelles Prinzip. Wenn der Punkt lädt $q_1, \dots, q_n$ auf die Punktladung $q_0$ wirkt, ist die Gesamtkraft auf $q_0$ die Vektorsumme der Kräfte, die jede Ladung auf $q_0$ ausüben würde, wenn sie allein vorhanden wäre:
$$
\vec{F} = \sum_{i=1}^{n} \vec{F}_{i0} = \sum_{i=1}^{n} k\,\frac{q_i q_0}{r_{i0}^2}\,\hat{r}_{i0} ,
$$
wobei $r_{i0}$ der Abstand zwischen $q_i$ und $q_0$ und $\hat{r}_{i0}$ der Einheitsvektor ist, der von $q_i$ in Richtung $q_0$ gerichtet ist. Insbesondere ändert sich die Kraft zwischen zwei Ladungen *nicht* durch das Vorhandensein anderer Ladungen.

Das Prinzip reduziert jedes Problem mit mehreren Punktladungen auf eine Summe von Kräften zwischen Paaren, die jeweils durch **Coulombs Gesetz** gegeben werden. Zusammen mit dem Gesetz von Coulomb ist es möglich, die Kraft zu berechnen, die von jeder Reihe von Ladungen in der Ruhe im Vakuum ausgeübt wird, auch kontinuierlich verteilt, für die die Summe ein integraler Bestandteil wird; wir beziehen uns auf das Thema auf dem elektrischen Feld.
:::

:::richiamo{titolo="Summe der Vektoren für Komponenten"}
Wenn $\vec{F}_i = F_{ix}\,\hat{\imath} + F_{iy}\,\hat{\jmath}$, die Summe $\vec{F} = \sum_i \vec{F}_i$ Komponenten $F_x = \sum_i F_{ix}$ und $F_y = \sum_i F_{iy}$ hat, die Magnitude $F = \sqrt{F_x^2 + F_y^2}$ und bildet mit der $x$-Achse den Winkel $\varphi$, so dass $\tan\varphi = \dfrac{F_y}{F_x}$, gewählt in dem Quadranten, die durch die Zeichen der Komponenten angezeigt. Wir beziehen uns auf das Thema physikalische Größen und Vektoren in Physik 1.
:::

:::osservazione{#metodo-delle-componenti titolo="Berechnung der resultierenden Kraft"}
Die Gesamtkraft auf Ladung $q_0$ wird in vier Schritten berechnet.

1. Wählen Sie ein System von Achsen und schreiben Sie die Positionen der Ladungen.
2. Für jede Ladung berechnen $q_i$ den Betrag $F_{i0} = k\,\dfrac{|q_i|\,|q_0|}{r_{i0}^2}$ und bestimmen die Richtung: entlang der Verbindungslinie, weg von $q_i$, wenn die Ladungen das gleiche Zeichen haben, in Richtung $q_i$, wenn sie entgegengesetzte Zeichen haben.
3. Lösen Sie jede Kraft entlang der Achsen, mit dem Winkel, den die Verbindungslinie mit der $x$-Achse bildet.
4. Fügen Sie die Komponenten hinzu und erhalten Sie der Betrag und die Richtung des resultierenden.

Alternativ wenden Sie die Vektorform des Coulomb-Gesetzes mit den Koordinaten an, die den Komponenten das richtige Zeichen geben. Wenn die Konfiguration symmetrisch ist, was eine Linie durch $q_0$ betrifft, so löschen die Komponenten senkrecht zu dieser Linie paarweise ab und es genügt, die parallelen Komponenten hinzuzufügen.
:::

## Kräfte auf Ladungen entlang einer Geraden

:::osservazione{#cariche-allineate titolo="Ladung auf einer Gerade"}
Wenn alle Ladungen auf der $x$-Achse liegen, wird jede Kraft entlang der Achse gerichtet, und die Gesamtkraft auf $q_0$, die bei $x_0$ platziert wird, hat nur das Bauteil
$$
F_x = \sum_{i} k\,\frac{q_i q_0}{(x_0 - x_i)^2}\,\operatorname{sgn}(x_0 - x_i) ,
$$
$\operatorname{sgn}(x_0 - x_i)$ entspricht $+1$, wenn $q_0$ rechts von $q_i$ und $-1$, wenn es links ist. Die Formel drückt die Zeichenregel aus, wonach der Beitrag von $q_i$ positiv ist, wenn er $q_0$ nach rechts schiebt. Das Problem reduziert sich somit auf eine Summe von signierten Zahlen, und das Vorzeichen von $F_x$ gibt die Richtung der Gesamtkraft.
:::

:::esempio{titolo="Außenladung mit zwei gegensätzlichen Zeichen"}
Auf der $x$-Achse gibt es $q_1 = +1{,}0\,\mu\mathrm{C}$ bei $x = 0$ und $q_2 = -2{,}0\,\mu\mathrm{C}$ bei $x = 0{,}20\,\mathrm{m}$, und die Ladung $q_0 = +1{,}0\,\mu\mathrm{C}$ bei $x = 0{,}30\,\mathrm{m}$. Die Ladung $q_1$ verwirft $q_0$ nach rechts und $q_2$ zieht sie nach links, daher
$$
\begin{aligned}
F_x &= k\,\frac{q_1 q_0}{0{,}30^2} - k\,\frac{|q_2|\,q_0}{0{,}10^2} \\[6pt]
&= 8{,}99 \cdot 10^{9} \cdot \left( \frac{1{,}0 \cdot 1{,}0}{0{,}090} - \frac{2{,}0 \cdot 1{,}0}{0{,}010} \right) \cdot 10^{-12}\,\mathrm{N} \\[6pt]
&\approx (0{,}10 - 1{,}80)\,\mathrm{N} \approx -1{,}7\,\mathrm{N} .
\end{aligned}
$$
Die gesamte Kraft wird nach links gerichtet. Die Ladung $q_2$ ist näher an $q_0$ und hat den doppelten Betrag, daher ist ihr Beitrag $18$ mal so hoch wie $q_1$.
:::

:::osservazione{#somma-forze-interne titolo="Summe der internen Kräfte"}
In einem System der Ladungen kommen die Kräfte, die die Ladungen auf einander ausüben, in Paar $\vec{F}_{ij} = -\vec{F}_{ji}$ durch Aktion und Reaktion zwischen zwei Ladungen. Die Summe der elektrischen Kräfte auf *alle* ist also gleich Null. Das Ergebnis dient als Prüfung der Berechnungen: Wenn die Kräfte auf jede der drei Ladungen berechnet werden, muss ihre Summe gleich Null sein. Es dient auch dazu, Berechnungen zu verkürzen, denn wenn zwei von drei Ladungen allein unter ihren gegenseitigen Kräften im Gleichgewicht sind, ist die Kraft auf der dritten Null.
:::

## Kräfte auf Ladungen in der Ebene

:::esempio{titolo="Zwei im rechten Winkel angeordnete Ladungen"}
Die Ladung $q_0 = +1{,}0\,\mu\mathrm{C}$ liegt am Ursprung, $q_1 = +4{,}0\,\mu\mathrm{C}$ an den Punkten $(-0{,}20\,\mathrm{m};\,0)$ und $q_2 = -3{,}0\,\mu\mathrm{C}$ an den Punkten $(0;\,0{,}30\,\mathrm{m})$. Die Ladung $q_1$ weist $q_0$ in die positive Richtung der $x$-Achse ab, und $q_2$ zieht sie in die positive Richtung der $y$-Achse an, mit Größen
$$
F_1 = 8{,}99 \cdot 10^{9} \cdot \frac{4{,}0 \cdot 10^{-12}}{0{,}20^2}\,\mathrm{N} \approx 0{,}899\,\mathrm{N} ,
\qquad
F_2 = 8{,}99 \cdot 10^{9} \cdot \frac{3{,}0 \cdot 10^{-12}}{0{,}30^2}\,\mathrm{N} \approx 0{,}300\,\mathrm{N} .
$$
Die beiden Kräfte sind senkrecht, so dass das Ergebnis hat eine Magnitude $F = \sqrt{F_1^2 + F_2^2} \approx 0{,}95\,\mathrm{N}$ und bildet mit der $x$-Achse der Winkel $\varphi$ mit $\tan\varphi = \dfrac{F_2}{F_1} \approx 0{,}33$, das ist $\varphi \approx 18^\circ$.

::grafico{assi=0 uguale=1 punti="0,0,pieno;-2,0,pieno,q₁;0,3,pieno,q₂" vettori="0,0,2.7,0,F₁;0,0,0,0.9,F₂;0,0,2.7,0.9,F" segmenti="2.7,0,2.7,0.9;0,0.9,2.7,0.9" etichette="-0.45,-0.45,q₀" xmin=-2.6 xmax=3.4 ymin=-0.7 ymax=3.4 titolo="Auf $q_0$ wirken $\vec{F}_1$ durch $q_1 = +4{,}0\,\mu\mathrm{C}$ und $\vec{F}_2$ durch $q_2 = -3{,}0\,\mu\mathrm{C}$. Die Resultierende $\vec{F}$ ist die Diagonale des von den beiden Kräften aufgespannten Rechtecks"}

:::

::::teorema{#forza-asse-due-cariche titolo="Kraft auf der Achse von zwei gleichen Ladungen"}
Die beiden gleichen Entgelte $Q$ werden auf die Punkte $(-a, 0)$ und $(a, 0)$ mit $a > 0$ festgelegt, und die Ladung $q_0$ liegt auf der Stelle $(0, y)$ des senkrechten Teils des Segments, das sie verbindet. Die Gesamtkraft auf $q_0$ ist
$$
\vec{F} = \frac{2kQq_0\,y}{\left(a^2 + y^2\right)^{\frac{3}{2}}}\,\hat{\jmath} .
$$
Die Kraft ist entlang der Achse gerichtet, und die Formel hält für jedes Zeichen von $Q$, von $q_0$ und von $y$. Am Mittelpunkt $y = 0$ ist die Kraft gleich Null. Für $y \gg a$ haben wir $\left(a^2 + y^2\right)^{\frac{3}{2}} \approx y^3$, also $F_y \approx k\,\dfrac{2Q\,q_0}{y^2}$, und von weit her wirken die beiden Ladungen als eine einzige Ladung $2Q$, die am Ursprung platziert ist. Das Ergebnis wird in allen symmetrischen Konfigurationen verwendet, zum Beispiel in Quadraten und Isoskelen Dreiecken von Ladungen.

::grafico{assi=0 uguale=1 punti="-3,0,pieno,Q;3,0,pieno,Q;0,2.5,pieno" vettori="0,2.5,1.152,3.46,F₁;0,2.5,-1.152,3.46,F₂;0,2.5,0,4.42,F" segmenti="-3,0,0,2.5;3,0,0,2.5;-3,0,3,0;0,0,0,2.5" etichette="1.4,-0.5,a;0.15,1.2,y;0.25,2.05,q₀" xmin=-4 xmax=4 ymin=-0.8 ymax=4.8 titolo="Zwei gleiche Ladungen $Q$ im Abstand $2a$. Auf der Mittelsenkrechten heben sich die horizontalen Komponenten der Kräfte auf $q_0$ auf und die Resultierende verläuft entlang der Mittelsenkrechten"}

:::dimostrazione
Die Ladung $q_0$ liegt im gleichen Abstand $r = \sqrt{a^2 + y^2}$ von den beiden Ladungen. Der Vektor aus der Ladung bei $(-a, 0)$ bis $q_0$ ist $a\,\hat{\imath} + y\,\hat{\jmath}$, und der Vektor aus der Ladung bei $(a, 0)$ bis $q_0$ ist $-a\,\hat{\imath} + y\,\hat{\jmath}$. Durch die Vektorform des **Coulomb's law** sind die beiden Kräfte
$$
\vec{F}_1 = \frac{kQq_0}{r^3}\,\left( a\,\hat{\imath} + y\,\hat{\jmath} \right) ,
\qquad
\vec{F}_2 = \frac{kQq_0}{r^3}\,\left( -a\,\hat{\imath} + y\,\hat{\jmath} \right) .
$$
Nach dem **Superpositionsprinzip** ist die Gesamtkraft die Summe; die Komponenten entlang $\hat{\imath}$ sind entgegengesetzt und stornieren, während die entlang $\hat{\jmath}$ gleich sind, daher
$$
\vec{F} = \vec{F}_1 + \vec{F}_2 = \frac{2kQq_0\,y}{r^3}\,\hat{\jmath} = \frac{2kQq_0\,y}{\left(a^2 + y^2\right)^{\frac{3}{2}}}\,\hat{\jmath} .
$$
Die Zeichen $Q$, $q_0$ und $y$ sind in den Formeln enthalten, daher gilt das Ergebnis in jedem Fall.
:::
::::

:::osservazione{#forza-massima-sull-asse titolo="Maximale Kraft auf der Achse"}
Für $Q q_0 > 0$ und $y > 0$ Funktion $F_y(y)$ ist nichts in $y = 0$, neigt zu Null für $y \to +\infty$ Und dann hat er ein Maximum. Die Einstellung der Ableitung gleich Null, findet man, dass das Maximum ist bei
$$
y = \frac{a}{\sqrt{2}} ,
$$
wobei $F_y = \dfrac{4kQq_0}{3\sqrt{3}\,a^2}$. Für die Untersuchung der Funktion beziehen wir uns auf das Thema Ableitungen in Mathematische Analyse 1.

::grafico{f="2*x/(1+x^2)^1.5;2/x^2" punti="0.7071,0.7698,pieno" segmenti="0.7071,0,0.7071,0.7698" xmin=-0.3 xmax=4.2 ymin=-0.15 ymax=1.1 nomi="y,F" legenda="F_y;\dfrac{2}{y^2}" titolo="Die Komponente $F_y$ auf der Mittelsenkrechten mit $y$ in Einheiten von $a$ und $F_y$ in Einheiten von $\dfrac{kQq_0}{a^2}$ verschwindet im Mittelpunkt, ist maximal für $y = \dfrac{a}{\sqrt{2}}$ und nähert sich für $y \gg a$ der gestrichelten Kurve einer Ladung $2Q$ im Ursprung"}

:::

:::osservazione{#coppia-di-cariche-opposte titolo="Zwei gegensätzliche Ämter"}
Bei einer Ladung von $+Q$ bei $(-a, 0)$ und $-Q$ bei $(a, 0)$ ergibt sich für die Ladung von $q_0$ bei $(0, y)$ dieselbe Berechnung wie für die Kraft auf den rechtwinkligen Zweisektor von zwei gleichen Ladungen,
$$
\vec{F} = \frac{2kQq_0\,a}{\left(a^2 + y^2\right)^{\frac{3}{2}}}\,\hat{\imath} .
$$
Nun werden die Komponenten entlang der $y$-Achse abgesagt und die entlang der $\hat{\imath}$ bleiben, so dass die Kraft parallel zum Segment ist, das die Ladungen verbindet. Für $y \gg a$ beträgt die Größe etwa $\dfrac{2kQ|q_0|\,a}{|y|^3}$ und sinkt als $\dfrac{1}{|y|^3}$, schneller als die Kraft einer einzigen Ladung, weil die Beiträge der beiden Ladungen fast stornieren. Dieses Ladungspaar ist der elektrische Dipol, für den wir uns auf das Thema auf dem elektrischen Feld beziehen.
:::

## Gleichgewicht von Ladungen

:::definizione{#equilibrio-di-una-carica titolo="Gleichgewicht einer Ladung"}
Eine feste Punktladung ist in **Balance**, wenn das Ergebnis aller Kräfte, die auf sie, elektrisch und nicht, ist nichts. In der Ebene ist der Zustand $\vec{F} = \vec{0}$ dem System gleichwertig
$$
\begin{cases}
F_x = 0 \\[4pt]
F_y = 0
\end{cases}
$$
So bleibt z.B. eine kleine Kugel von $m$ Masse und Ladung $q$ in Höhe $h$ über einer festen Ladung $Q$ desselben Zeichens hängen, wenn die elektrische Abstoßung das Gewicht gleichstellt, d.h. wenn $k\,\dfrac{Qq}{h^2} = mg$, von dem $h = \sqrt{\dfrac{kQq}{mg}}$ abweicht. Wie in der Mechanik ist das Gleichgewicht **stabil**, wenn die Kraft, wenn die Ladung leicht verschoben wird, dazu neigt, sie zurück in die Gleichgewichtsposition zu bringen, und *unstabil*, wenn sie dazu neigt, sie weg zu bewegen; wir beziehen uns auf das Thema Arbeit und Energie in der Physik 1.
:::

::::teorema{#equilibrio-tra-due-cariche titolo="Balance zwischen zwei festen Ladungen"}
Die zwei Punkte, die $q_1$ und $q_2$ desselben Zeichens betragen, sind auf $x = 0$ und $x = d$ festgelegt. Eine dritte Ladung $q_0$, die nur den elektrischen Kräften von $q_1$ und $q_2$ ausgesetzt ist, ist nur an der Stelle der Achse im Gleichgewicht
$$
x_0 = \frac{\sqrt{|q_1|}}{\sqrt{|q_1|} + \sqrt{|q_2|}}\,d .
$$
Der Punkt liegt zwischen den beiden Ladungen, näher an der Ladung des kleineren Absolutwerts, und hängt weder vom Wert noch vom Zeichen von $q_0$ ab. Mit $q_1 = 1{,}0\,\mu\mathrm{C}$, $q_2 = 4{,}0\,\mu\mathrm{C}$ und $d = 0{,}30\,\mathrm{m}$ hat man $x_0 = \dfrac{1}{1 + 2} \cdot 0{,}30\,\mathrm{m} = 0{,}10\,\mathrm{m}$.

::grafico{assi=0 uguale=1 punti="0,0,pieno;3,0,pieno,q₂;1,0,pieno" vettori="1,0,1.72,0,F₁;1,0,0.28,0,F₂" segmenti="0,-0.8,1,-0.8;1,-0.8,3,-0.8" etichette="-0.2,0.3,q₁;0.85,-0.45,q₀;0.4,-1.15,x₀;1.75,-1.15,d − x₀" xmin=-0.6 xmax=3.6 ymin=-1.4 ymax=0.8 titolo="Die Ladung $q_0$ ist im Gleichgewicht, wo die Kräfte der gleichnamigen Ladungen $q_1$ und $q_2$ betragsgleich sind. Für $q_2 = 4\,q_1$ ist der Abstand zu $q_1$ halb so groß wie der zu $q_2$"}

:::dimostrazione
Die Kräfte von $q_1$ und $q_2$ auf $q_0$ haben die Richtungen der Linien, die $q_0$ mit $q_1$ und $q_2$ miteinander verbinden, die unterschiedlich sind; zwei nicht-Null-Vektoren mit unterschiedlichen Richtungen haben eine nicht-Null-Summe, so dass es von der Achse aus kein Gleichgewicht gibt. Auf der Achse, für $x_0 < 0$ Direkte Versen $q_1$ und $q_2$ Richtung des Ungleichheitszeichens $q_0$ und weil $q_1 q_0$ und $q_2 q_0$ die beiden Kräfte haben dasselbe Zeichen und werden nicht vergeblich; $x_0 > d$ Die Argumentation ist identisch. Für $0 < x_0 < d$ haben die beiden Kräfte entgegengesetzte Richtungen, und die Gesamtkraft ist Null, wenn und nur, wenn die Größen gleich sind:
$$
k\,\frac{|q_1|\,|q_0|}{x_0^2} = k\,\frac{|q_2|\,|q_0|}{(d - x_0)^2}
\quad\Longleftrightarrow\quad
\frac{d - x_0}{x_0} = \sqrt{\frac{|q_2|}{|q_1|}} ,
$$
wo die positive Wurzel genommen wurde, weil $x_0$ und $d - x_0$ positiv sind. Die Lösung für $x_0$ ergibt $x_0 = \dfrac{\sqrt{|q_1|}}{\sqrt{|q_1|} + \sqrt{|q_2|}}\,d$. Der Faktor $k\,|q_0|$ storniert, so dass das Ergebnis nicht von $q_0$ abhängt.
:::
::::

:::osservazione{#equilibrio-cariche-opposte titolo="Balance nahe zwei gegensätzlichen Ladungen"}
Wenn $q_1$ und $q_2$ entgegengesetzte Zeichen haben, haben zwischen den beiden Ladungen die Kräfte auf $q_0$ die gleiche Richtung, weil eine Ladung $q_0$ abstößt und die andere sie nach sich zieht, so gibt es dort kein Gleichgewicht. Das Gleichgewicht tritt auf der Achse außerhalb des Segments auf der Seite der Ladung mit einem kleineren Betrag auf: in diesem Bereich haben die Kräfte entgegengesetzte Richtungen, und die kleinere Ladung ist näher und kann die größere ausgleichen. Wenn $|q_2| < |q_1|$, der Gleichgewichtspunkt liegt über $q_2$, in einem Abstand $s$ von $q_2$ gegeben durch
$$
\frac{|q_1|}{(d + s)^2} = \frac{|q_2|}{s^2}
\quad\Longrightarrow\quad
s = \frac{\sqrt{|q_2|}}{\sqrt{|q_1|} - \sqrt{|q_2|}}\,d .
$$
Wenn $|q_1| = |q_2|$ der Nenner verschwindet und es *no* Gleichgewichtsposition gibt.
:::

::::teorema{#equilibrio-tre-cariche titolo="Balance von drei geordneten Positionen"}
Zwei positive Punkteladungen $q_1$ und $q_2$ sind bei $x = 0$ und bei $x = d$ und können sich frei bewegen. Die drei Ladungen $q_1$, $q_2$ und $q_3$ sind alle unter gegenseitigen Kräften im Gleichgewicht, wenn und nur wenn $q_3$ in der Gleichgewichtsposition zwischen zwei Ladungen $x_0 = \dfrac{\sqrt{q_1}}{\sqrt{q_1} + \sqrt{q_2}}\,d$ und
$$
q_3 = -\frac{q_1 q_2}{\left( \sqrt{q_1} + \sqrt{q_2} \right)^2} .
$$
Die Ladung $q_3$ ist negativ und ihr Absolutwert ist kleiner als die von $q_1$ und $q_2$. Wenn $q_1$ und $q_2$ negativ sind, werden alle Zeichen geändert, weil die Kräfte von den Produkten der Ladungen zwei auf einmal abhängig sind. Mit $q_1 = 1{,}0\,\mu\mathrm{C}$, $q_2 = 4{,}0\,\mu\mathrm{C}$ und $d = 0{,}30\,\mathrm{m}$ erhalten wir $q_3 = -\dfrac{4{,}0}{9{,}0}\,\mu\mathrm{C} \approx -0{,}44\,\mu\mathrm{C}$ bei $x_0 = 0{,}10\,\mathrm{m}$.

:::dimostrazione
Durch das Ergebnis für die Gleichgewichtsposition zwischen zwei Ladungen ist die Ladung $q_3$ nur bei $x_0$ im Gleichgewicht, unabhängig von ihrem Wert. Die Ladung $q_1$ wird von $q_2$ nach links abgestoßen; um im Gleichgewicht zu sein, muss sie durch $q_3$ nach rechts angezogen werden, also $q_3 < 0$, und die Größen der beiden Kräfte müssen gleich sein:
$$
k\,\frac{q_1 q_2}{d^2} = k\,\frac{q_1\,|q_3|}{x_0^2}
\quad\Longrightarrow\quad
|q_3| = q_2\,\frac{x_0^2}{d^2} = \frac{q_1 q_2}{\left( \sqrt{q_1} + \sqrt{q_2} \right)^2} .
$$
Schließlich ist die Summe der Kräfte auf den drei Ladungen durch das Ergebnis der Summe der inneren Kräfte gleich Null; da die Kräfte auf $q_1$ und auf $q_3$ gleich Null sind, ist die Kraft auf $q_2$ gleich Null.
:::
::::

:::richiamo{titolo="Summe der internen Kräfte"}
In einem System von Punkt lädt die Summe der elektrischen Kräfte, die die Ladungen auf einander ausüben, ist Null, weil $\vec{F}_{ij} = -\vec{F}_{ji}$ für jedes Paar.
:::

:::osservazione{#stabilita-equilibrio-cariche titolo="Stabilität des elektrostatischen Gleichgewichts"}
Betrachten Sie die Gleichgewichtsposition zwischen zwei festen positiven Ladungen. Wenn $q_0$ auch positiv ist, bringt eine Verschiebung entlang der Achse $q_0$ näher an eine der Ladungen, die sie mehr als die andere abstoßen und zurückschieben, so dass entlang der Achse das Gleichgewicht stabil ist. Eine senkrecht zur Achse liegende Verschiebung gibt beiden Kräften eine Komponente, die $q_0$ von der Achse entfernt, so dass das Gleichgewicht in dieser Richtung instabil ist. Mit $q_0$ negativen werden die beiden Verhaltensweisen ausgetauscht.

In jedem Fall gibt es mindestens eine Richtung der Instabilität. **Earnshaw's Satz** besagt, dass eine Ladung, die nur den elektrostatischen Kräften der festen Ladungen unterliegt, keine Positionen von stabilem Gleichgewicht in alle Richtungen hat; der Beweis verwendet Gauß's Gesetz, für das wir uns auf das Thema über elektrischen Fluss und Gauß's Gesetz beziehen. Das Gleichgewicht von drei kollinearen Ladungen ist ebenfalls instabil. Stabile Konfigurationen werden durch Hinzufügen von Kräften anderer Art, wie Gewicht und Spannung einer Schnur, erhalten.
:::

::::teorema{#pendolini-carichi titolo="Balance von zwei geladenen Pendeln"}
Zwei identische kleine Kugeln der Masse $m$, mit der gleichen Ladung $q$, hängen von der gleichen Stelle auf zwei nicht ausziehbare Isoliersaiten der Länge $\ell$ und vernachlässigbare Masse. Bei Gleichgewicht bildet sich jede Saite mit der Vertikalen der Winkel $\theta$ so, dass
$$
\tan\theta = \frac{F}{mg} , \qquad F = k\,\frac{q^2}{r^2} , \qquad r = 2\ell\sin\theta .
$$
Wenn der Winkel klein ist, $\tan\theta \approx \sin\theta = \dfrac{r}{2\ell}$, und der Abstand zwischen den Kugeln ist
$$
r \approx \left( \frac{2kq^2\ell}{mg} \right)^{\frac{1}{3}} .
$$
Die Formeln geben die Ladung aus der Größe des Winkels, und auf diesem Prinzip arbeiten die Blätter-Elektroskope, bei denen die Öffnung der Blätter wächst mit der Ladung.

::grafico{assi=0 uguale=1 linee="-1.3,3 1.3,3;0,3 -0.776,0.102;0,3 0.776,0.102" punti="-0.776,0.102,pieno;0.776,0.102,pieno" vettori="0.776,0.102,0.776,-1.098,P;0.776,0.102,1.098,0.102,F;0.776,0.102,0.455,1.302,T;-0.776,0.102,-0.776,-1.098;-0.776,0.102,-1.098,0.102;-0.776,0.102,-0.455,1.302" segmenti="0,3,0,0.102;-0.776,0.102,0.776,0.102" etichette="0.05,2.35,θ;0.5,1.9,ℓ;-0.08,-0.22,r" xmin=-3.4 xmax=3.4 ymin=-1.4 ymax=3.3 titolo="Zwei gleich geladene Pendel. Auf jedes Kügelchen wirken die Gewichtskraft $\vec{P}$, die Fadenspannung $\vec{T}$ und die elektrische Kraft $\vec{F}$. Im Gleichgewicht gilt $\tan\theta = \dfrac{F}{mg}$"}

:::dimostrazione
Die rechte Kugel erfährt das Gewicht $mg$ nach unten, die Spannung $T$ entlang der Schnur und die elektrische Kraft $F$, die von der anderen Kugel ausgeübt wird, horizontal und nach außen gerichtet, weil sich die Ladungen gegenseitig abstoßen. Die Kugel ist im Gleichgewicht, so dass die Summe der horizontalen und der vertikalen Komponenten Null ist:
$$
\begin{cases}
F - T\sin\theta = 0 \\[4pt]
T\cos\theta - mg = 0
\end{cases}
\quad\Longrightarrow\quad
\tan\theta = \frac{T\sin\theta}{T\cos\theta} = \frac{F}{mg} .
$$
Die Kugeln sind $r = 2\ell\sin\theta$ voneinander getrennt, weil jede in Abstand $\ell\sin\theta$ von der Vertikalen durch den Punkt der Aussetzung, und durch **Coulombs Gesetz** $F = k\,\dfrac{q^2}{r^2}$. Für kleine Winkel $\tan\theta \approx \sin\theta = \dfrac{r}{2\ell}$, daher
$$
k\,\frac{q^2}{r^2} = mg\,\frac{r}{2\ell}
\quad\Longrightarrow\quad
r^3 = \frac{2kq^2\ell}{mg} ,
$$
die Forderung.
:::
::::
