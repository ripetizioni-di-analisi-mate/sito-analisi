---
titolo: "Impulssatz und Kräfte strömender Flüssigkeiten"
sommario: "Kontrollvolumen und Impulsstrom, integraler Impulssatz für stationäre Strömung mit Druckkräften, Gewichtskraft und Wandreaktion sowie Kräfte auf Rohrkrümmer, Verengungen, Düsen, Diffusoren, Schaufeln, Platten und Schütze."
---

## Das Kontrollvolumen

Die Bernoulli-Gleichung verknüpft die Energiehöhen in zwei Querschnitten und beantwortet Fragen zur Energie der Strömung. Um zu ermitteln, mit welcher Kraft das Wasser auf einen Rohrkrümmer, eine Düse oder ein Schütz drückt, benötigen wir eine Kräftebilanz. Dazu wählen wir einen geeigneten Bereich des Fluids und stellen für ihn die Bilanz auf.

:::definizione{#volume-di-controllo titolo="Kontrollvolumen und Kontrollfläche"}
Es wird als **Kontrollvolumen** bezeichnet, eine feste Zone des Raumes, die von der Flüssigkeit besetzt ist, die für die Erstellung eines Bilanzberichts gewählt wurde; ihre Grenze ist die **Kontrollfläche**. Die Kontrollfläche besteht aus zwei Teilen: den **Durchlaufabschnitten**, durch die die Flüssigkeit ein- und austritt, und der **Konturfläche**, bestehend aus festen Wänden und eventuell freien Flächen, durch die keine Durchflußleitung erfolgt.

Die Flüssigkeitspartikel durchdringen das Kontrollvolumen, während die Region im Raum stillsteht. Bei einem Rohrkrümmergang ist das Kontrollvolumen der Leitungsstamm zwischen einem vorn liegenden Abschnitt des Rohrkrümmers und einem nach unten liegenden Abschnitt, und die Beilage ist die Wand des Rohrkrümmers.

::schema{nodi="A,0,1.2,-;B,6,1.2,-" condotte="A-B,1.6" tratteggi="0.9,0.25 0.9,2.15;5.1,0.25 5.1,2.15" frecce="1.5,1.2,2.5,1.2,v_1;3.5,1.2,4.5,1.2,v_2" etichette="0.9,2.45,1;5.1,2.45,2" riferimento=0 titolo="Kontrollvolumen eines Rohrabschnitts. Durch die Querschnitte $1$ und $2$ tritt Fluid hindurch, die Rohrwand bildet die seitliche Begrenzung"}
:::

:::osservazione{#scelta-del-volume titolo="Wahl der Durchflussquerschnitte"}
Die Durchgänge werden ausgewählt, wo der Strom *linear* ist, d. h. wo die Strecken gerade und parallel zueinander verlaufen. In einem linearen Stromabschnitt folgt der Druck der hydrostatischen Verteilung, so dass der Druck der äußeren Flüssigkeit auf dem Abschnitt mit den Formeln der statischen Flüssigkeit berechnet wird; wo die Bahnen gebogen sind, wie in einem Ellenbogen oder über der Schwelle eines Überfalls, ist die Druckverteilung nicht hydrostatisch und der Abschnitt ist nicht zur Berechnung geeignet.

Für den Rohrkrümmer einer Leitung nehmen sich die beiden Abschnitte dann in den geraden Abschnitten vor und nach ihm, und nicht in der Kurve. Das Kontrollvolumen zeichnet sich immer mit der gestrichelten Kontur und den nummerierten Abschnitten, weil jeder Begriff der Gleichung von dem gewählten Volumen abhängt.
:::

## Der Impulsstrom

Die Kraftbilanz für eine Region mit Flüssigkeit, die durch sie fließt, ergibt sich aus der Anwendung des linearen Impulssatzes auf das Material, das das Kontrollvolumen in einem bestimmten Moment besetzt.

:::richiamo{titolo="Impulssatz"}
Für ein Materialsystem mit Impuls $\vec{P} = \displaystyle\sum_i m_i \vec{v}_i$, das einer resultierenden Außenkraft $\vec{R}^{(e)}$ unterliegt,
$$
\frac{d\vec{P}}{dt} = \vec{R}^{(e)} ,
$$
Die Zeitableitung des Impulss des Systems entspricht also der Vektorsumme der äußeren Kräfte. Siehe das Kapitel Physik 1 über Impuls und Kollisionen.
:::

:::definizione{#flusso-di-quantita-di-moto titolo="Impulsstrom durch einen Querschnitt"}
Es wird **Flow-Impuls** durch einen Abschnitt der Impuls, die die Flüssigkeit in der Zeiteinheit durch diesen Abschnitt trägt genannt. Durch die Areola $dA$ geht die Masse $\rho\,v\,dA$, die der Impuls $\rho\,v^2\,dA$ direkt wie Geschwindigkeit trägt in der Zeiteinheit; Integration über den gesamten Abschnitt und unter der normalen Geschwindigkeit zum Abschnitt erhalten Sie
$$
\vec{M} = \rho \int_A v^2\,dA\;\hat{t} = \beta\,\rho\,Q\,v\;\hat{t} ,
$$
wobei $v = \dfrac{Q}{A}$ die mittlere Geschwindigkeit ist, $\hat{t}$ die Geschwindigkeitsrichtung und $\beta$ der Genauigkeitskoeffizient des Impulses. Mit $\beta = 1$ ist der Fluss des Impulses $\rho Q v$ wert und wird in Newton, wie eine Kraft gemessen.

In einer Leitung mit einem Durchmesser von $D = 200\,\mathrm{mm}$, die $Q = 50\,\mathrm{L/s}$ trägt, ist die durchschnittliche Geschwindigkeit $v = 1{,}59\,\mathrm{m/s}$ und der Fluss der Menge der Strömung ist $\rho Q v = 1000 \cdot 0{,}050 \cdot 1{,}59 = 79{,}6\,\mathrm{N}$.
:::

:::definizione{#coefficiente-beta titolo="Impulskorrekturbeiwert"}
Die **Angabe des Impulses** ist die Zahl
$$
\beta = \frac{1}{v^2 A}\int_A u^2\,dA ,
$$
Dabei ist $u$ die lokale Geschwindigkeit und $v$ die durchschnittliche Geschwindigkeit; es korrigiert den Impulsstrom, berechnet mit der durchschnittlichen Geschwindigkeit allein. Es ergibt $\beta \ge 1$, mit Gleichheit, wenn Geschwindigkeit gleichmäßig auf dem Abschnitt ist. Bei turbulenten Bewegungen ist das Geschwindigkeitsprofil abgeflacht und $\beta$ gilt von $1{,}02$ bis $1{,}05$; bei Laminieren mit Parabolprofil $\beta = \dfrac{4}{3}$.

In den aktuellen Anwendungen stellt sich $\beta = 1$ wie beim Koeffizient $\alpha$ des Bernoulli Theorem, weil der Fehler, der sich daraus auf den Bewegungsfluss ergibt, nur wenige Prozentpunkte beträgt und weniger Unsicherheit als die Daten aufweist. Sofern nichts anderes angegeben ist, wird daher in dem gesamten Vorbringen $\beta = 1$ berücksichtigt.
:::

## Der integrale Impulssatz

Wir berechnen zuerst die Kräfte, die die umgebende Flüssigkeit auf die Strömungsabschnitte ausübt, da diese Kräfte in das Gleichgewicht eintreten.

:::definizione{#spinta-sulle-sezioni titolo="Druckkraft auf die Durchflussquerschnitte"}
Die **Druckkraft auf einem Strömungsabschnitt** ist die Kraft, die Flüssigkeit außerhalb des Regelvolumens auf einem Strömungsabschnitt durch Druck ausübt:
$$
\vec{\Pi} = p_G\,A\;\hat{n} ,
$$
$A$ ist die Schnittfläche, $p_G$ der Druck an seinem Zentrioid und $\hat{n}$ die Einheit, die normal ist, um den Abschnitt **in** das Kontrollvolumen zu zeigen. Am Eingang $\hat{n}$ Punkte in die Geschwindigkeitsrichtung, und am Ausgang zeigt er in die entgegengesetzte Richtung.

Der Ausdruck gilt, weil der Abschnitt von linearem Strom ist, so dass der Druck auf ihm hydrostatische Verteilung hat und das Ergebnis der Drucke auf einer flachen Oberfläche das Produkt des Drucks im Schwerpunkt für die Fläche ist. Bei einem Rohr mit einem Durchmesser von $D = 200\,\mathrm{mm}$ und einem relativen Druck von $p = 300\,\mathrm{kPa}$ auf die Achse ist die Druckkraft $\Pi = 300 \cdot 0{,}0314 = 9{,}42\,\mathrm{kN}$ wert, d. h. ein viel höherer Wert als der Kraftstrom der gleichen Leitung, der $79{,}6\,\mathrm{N}$ wert ist. Es wird auf das Thema "Schlauch auf glatten Flächen und Kurven" verwiesen.
:::

::::teorema{#equazione-globale titolo="Integraler Impulssatz"}
Sowohl eine unmissverständliche Flüssigkeit in ständigem Bewegung, und es wird ein Kontrollvolumen durch einen Einlassabschnitt $1$ und einen Auslassabschnitt $2$, beide linearen Strom, und von den Wänden begrenzt. Es seien $\vec{v}_1$ und $\vec{v}_2$ mittlere Geschwindigkeiten in den beiden Abschnitten, $Q$ Durchflussrate, $\vec{\Pi}_1$ und $\vec{\Pi}_2$ die Druckmittel auf die Abschnitte, $\vec{G}$ das Gewicht der im Kontrollvolumen enthaltenen Flüssigkeit und $\vec{R}$ das Ergebnis der Kräfte, die die Wände auf die Flüssigkeit ausbringen. Dann gilt
$$
\rho\,Q\,(\vec{v}_2 - \vec{v}_1) = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{G} + \vec{R} .
$$
Auf der linken Seite erscheint die Veränderung des Impulses zwischen Ausgang und Eingang, auf der rechten Seite das Ergebnis der äußeren Kräfte auf die Flüssigkeit im Volumen angewendet.

Die Gleichung dient zur Berechnung der zwischen Strom und Wänden ausgetauschten Kraft. Er ist im Vergleich zu $\vec{R}$ gelöst und gibt die Kraft, mit der die Wände die Flüssigkeit halten, und für das Prinzip der Wirkung und Reaktion ist die Kraft, die die Flüssigkeit an den Wänden ausübt $-\vec{R}$. Das ist die Kraft, die die Verankerungen eines Ellenbogens, die Schrauben einer Düse und den Hebemechanismus einer Schütztafel drängt.

:::dimostrazione
Die Idee ist, das Theorem der Menge der Strömung auf die flüssige Masse, die zu einem bestimmten Zeitpunkt nimmt das Volumen der Kontrolle, und beobachten, dass in der ständigen Bewegung die Menge der Strömung im Volumen nicht verändert sich in der Zeit.

Es sei $W$ das Kontrollvolumen und $\mathcal{M}$ die flüssige Masse, die sofort $t$ besetzt $W$. Der Impuls von $\mathcal{M}$ variiert im Laufe der Zeit aus zwei Gründen: weil es der Impuls in $W$ enthält ändert, und weil $\mathcal{M}$ aus $W$ durch Abschnitt $2$ herauskommt, während andere Flüssigkeit durch Abschnitt $1$ eindringt. Es ist daher offensichtlich, dass
$$
\frac{d\vec{P}}{dt} = \frac{\partial}{\partial t}\int_W \rho\,\vec{v}\,dW + \vec{M}_{\text{ausströmend}} - \vec{M}_{\text{einströmend}} .
$$
Die Strömung ist dauerhaft, so dass an jedem Punkt von $W$ Geschwindigkeit nicht von der Zeit und der erste Begriff ist null. Durch die Wände nicht Durchfluss, so dass der Fluss des Impulses durch die Kontrollfläche reduziert sich auf die Beiträge der beiden Abschnitte der Durchfahrt, die mit $\beta = 1$ sind $\rho Q \vec{v}_2$ in der Ausgangs-und $\rho Q \vec{v}_1$ in der Eingangs. Folgende
$$
\frac{d\vec{P}}{dt} = \rho\,Q\,(\vec{v}_2 - \vec{v}_1) .
$$
Die äußeren Kräfte auf $\mathcal{M}$ sind die Druckkräfte $\vec{\Pi}_1$ und $\vec{\Pi}_2$, die die umgebende Flüssigkeit an den beiden Abschnitten ausübt, das Gewicht $\vec{G}$ der Flüssigkeit im Volumen und die daraus resultierende Wandkraft $\vec{R}$. Der Impulssatz entspricht der linken Seite, wie erforderlich, der Summe dieser Kräfte.
:::
::::

:::osservazione{#reazione-delle-pareti titolo="Bestandteile der Wandreaktion"}
Der Vektor $\vec{R}$ sammelt alle Handlungen, die die feste Kontur auf der Flüssigkeit ausübt, d. h. normale Wanddrucke und Schubspannungen aufgrund der Viskosität. Die globale Gleichung liefert ihr Ergebnis, ohne dass man wissen muss, wie der Druck an der Wand verteilt wird, und das ist der Grund, warum man ihn benutzt, da die Verteilung des Drucks innerhalb eines Ellenbogens nicht bekannt ist, während das Ergebnis aus einem Budget entsteht.

Die Flüssigkeit übt die Kraft $-\vec{R}$ auf die Wände aus. In Berechnungen lösen Sie zunächst die Gleichung für $\vec{R}$, dann die Zeichen beider Komponenten umkehren und die Richtung der Kraft an der Wand angeben.
:::

:::osservazione{#peso-del-volume titolo="Wann die Gewichtskraft eine Rolle spielt"}
Das Gewicht $\vec{G} = -\gamma\,W\,\hat{k}$ ist vertikal und nach unten, mit $W$ Volumen Wasser im Kontrollvolumen enthalten. Bei den flachen Problemen mit der horizontalen Achse ist das Gewicht senkrecht zur Ebene des Entwurfs und erscheint nicht in den beiden Projektionen; es zählt in den Rohrkrümmer, die in einer vertikalen Ebene angeordnet sind, in den speziellen Teilen großer Volumen und in den freien Schlafströmen, wo die Abschnitte vertikal sind und das Gewicht in die auf die vertikale Projektion projizierte Gleichung eindringt.

Für einen Rohrkrümmer, der $0{,}020\,\mathrm{m^3}$ Wasser enthält, ist das Gewicht $G = 9{,}81 \cdot 0{,}020 = 0{,}196\,\mathrm{kN}$, der gleichen Reihenfolge wie der Fluss der Bewegung und viel kleiner als die Druckkräfte auf den Abschnitten.
:::

:::attenzione
Der Druck bei den Drücken $\vec{\Pi}$ ist relativ, so dass der atmosphärische Druck nicht auftritt. Das Auslassen ist erlaubt, weil die Atmosphäre auch auf die Außenseite der Wände drückt, und die beiden Aktionen werden bei der Berechnung der Kraft, die das Werkstück an die Verankerungen überträgt, aufgehoben.

Bei absolutem Druck bleibt die Bilanz gültig, aber die Atmosphäre muss auf der gesamten Außenfläche des Werkstücks gedrückt werden. In einer Düse, die im Freien entleert, hat der Absatzteil nichts relativen Druck und die Druckkraft $\vec{\Pi}_2$ ist nichts; mit dem absoluten Druck $p_2 = 101\,\mathrm{kPa}$ und die äußere Atmosphäre zu vergessen würde ein nicht vorhandener Schub einiger Kilonewtons zu erreichen.
:::

## Projektion auf die Achsen und Rechenverfahren

Die globale Gleichung ist Vektor, daher wird in den Planproblemen als zwei Skalierungsgleichungen geschrieben.

:::osservazione{#proiezione-sugli-assi titolo="Die beiden skalaren Gleichungen"}
Wählen Sie die Achsen $x$ und $y$ in der Bewegungsebene und lösen Sie die Impulsgleichung entlang jeder:
$$
\begin{cases}
\rho\,Q\,(v_{2x} - v_{1x}) = \Pi_{1x} + \Pi_{2x} + G_x + R_x \\[4pt]
\rho\,Q\,(v_{2y} - v_{1y}) = \Pi_{1y} + \Pi_{2y} + G_y + R_y
\end{cases}
$$
Die beiden Gleichungen halten gleichzeitig für die unbekannten Komponenten $R_x$ und $R_y$.

Die Berechnung geht in dieser Reihenfolge vor: Man zeichnet das Kontrollvolumen mit den nummerierten Abschnitten und setzt die Achsen fest; man erhält die Geschwindigkeiten aus der Kontinuität, $v_i = \dfrac{Q}{A_i}$, und der Druck aus Bernoullis Theorem, der zwischen den beiden Abschnitten geschrieben wurde; man schreibt die Komponenten von $\vec{\Pi}_1$ und $\vec{\Pi}_2$, wobei man bedenkt, dass die Verdrehungen nach innen gerichtet sind; man addiert das Gewicht, wenn die Abschnitte nicht in einer horizontalen Ebene sind; man löst sie gegenüber $R_x$ und $R_y$ und ändert das Zeichen, um die Kraft an den Wänden zu erhalten. Der Betrag ist $\sqrt{R_x^2 + R_y^2}$ und die Richtung wird mit der Ecke zu einer Achse gegeben.
:::

:::richiamo{titolo="Bernoulli-Gleichung für eine reale Strömung"}
Für einen eindimensionalen Steady Flow in den Abschnitten $1$ und $2$, mit $\alpha = 1$,
$$
z_1 + \frac{p_1}{\gamma} + \frac{v_1^2}{2g} = z_2 + \frac{p_2}{\gamma} + \frac{v_2^2}{2g} + \Delta H ,
$$
wobei $\Delta H \ge 0$ der Höhenverlust zwischen den beiden Abschnitten ist. Es wird auf das Thema über Bernoulli Theorem und die gesamte Last verwiesen.
:::

## Kraft auf einen Rohrkrümmer

Im Rohrkrümmer haben die Stoßrichtungen auf den beiden Abschnitten unterschiedliche Richtungen, so dass ihr Ergebnis nicht null ist und der Strom auf dem Werkstück eine Kraft ausübt, die die Verankerungen ausgleichen müssen.

::::teorema{#spinta-su-un-gomito titolo="Kraft auf einen Rohrkrümmer"}
Betrachten Sie einen Winkel von konstantem Durchmesser $D$ in einer horizontalen Ebene, die Drehung des Durchflusses durch Winkel $\theta$. $Q$ sei die Durchflussrate, $A$ die Querschnittsfläche, $v = \dfrac{Q}{A}$ die Geschwindigkeit und $p$ der Druck, der bei den beiden Abschnitten gleich ist, wenn Höhenverluste im Ellenbogen vernachlässigt werden. Die Kraft, die der Fluss auf den Ellenbogen ausübt, hat eine Größenordnung
$$
F = 2\,(\rho\,Q\,v + p\,A)\,\sin\frac{\theta}{2}
$$
und wirkt von der Biegung entlang des zweiteiligen Winkels zwischen den beiden Querschnittsebenen nach außen.

Die Formel gibt direkt die Kraft, die die Anker des Ellenbogens widerstehen müssen. Bei einem Ellenbogen mit $90^\circ$ Durchmesser $D = 200\,\mathrm{mm}$ mit $Q = 50\,\mathrm{L/s}$ und $p = 300\,\mathrm{kPa}$ ergibt sich $\rho Q v = 79{,}6\,\mathrm{N}$, $pA = 9{,}42\,\mathrm{kN}$ und $F = 2 \cdot 9{,}50 \cdot \sin 45^\circ = 13{,}4\,\mathrm{kN}$, der auf der Eingangsachse um $45^\circ$ geneigt ist.

::schema{nodi="A,0,0,-;B,3.2,0,-;C,3.2,3.2,-" condotte="A-B-C,0.6" tratteggi="0.9,-0.6 0.9,0.6;2.6,2.2 3.8,2.2" forze="0.9 0,1.1,0,Π_1;3.2 2.2,0,-1.1,Π_2;2.4 1,1.2,-1.2,F" etichette="0.72,0.95,1;3.98,2.2,2" riferimento=0 titolo="Rohrkrümmer mit Winkel $90^\circ$. Die Druckkräfte an den Querschnitten zeigen ins Kontrollvolumen, die Kraft $F$ auf den Krümmer zeigt zur Kurvenaußenseite"}

:::dimostrazione
Wählen Sie die $x$-Achse entlang der Einlassgeschwindigkeit und orientieren Sie die $y$-Achse so, dass die Auslassgeschwindigkeit Komponenten $(v\cos\theta,\;v\sin\theta)$ hat. Der Durchmesser ist konstant, so dass Kontinuität die gleiche Geschwindigkeit $v$ an beiden Abschnitten gibt.

Die Druckkräfte zeigen in das Regelvolumen, was $\vec{\Pi}_1 = pA\,(1,\,0)$ und $\vec{\Pi}_2 = -pA\,(\cos\theta,\;\sin\theta)$ ergibt. Der Rohrkrümmer ist in einer horizontalen Ebene, so dass das Gewicht aus den beiden Gleichungen der Komponenten fällt. Die Auflösung der Impulsgleichung ergibt
$$
\begin{cases}
\rho Q\,(v\cos\theta - v) = pA - pA\cos\theta + R_x \\[4pt]
\rho Q\,v\sin\theta = -pA\sin\theta + R_y
\end{cases}
$$
Platz $K = \rho Q v + pA$, von der ersten Gleichung folgen $R_x = -K\,(1 - \cos\theta)$ und von der zweiten $R_y = K\sin\theta$. Die Kraft an den Wänden ist $-\vec{R}$, so dass es Komponenten $\big(K(1-\cos\theta),\;-K\sin\theta\big)$ und Modul
$$
F = K\sqrt{(1-\cos\theta)^2 + \sin^2\theta} = K\sqrt{2 - 2\cos\theta} = 2K\sin\frac{\theta}{2} ,
$$
wo der letzte Schritt die $1 - \cos\theta = 2\sin^2\dfrac{\theta}{2}$-Identität verwendet. Das Verhältnis zwischen den beiden Komponenten beträgt $\dfrac{-\sin\theta}{1-\cos\theta} = -\dfrac{1}{\tan\frac{\theta}{2}}$, so dass die Kraft mit der Achse $x$ den Winkel $-\left(90^\circ - \dfrac{\theta}{2}\right)$ bildet, der die Richtung der Winkelbisektorin zwischen den beiden Abschnitten ist, die nach außen der Kurve gerichtet ist.
:::
::::

:::osservazione{#peso-relativo-dei-termini titolo="Welcher Term überwiegt?"}
In Druckleitungen übersteigt der Begriff $pA$ den Begriff $\rho Q v$ um ein oder zwei Größenordnungen, wie die Werte $9{,}42\,\mathrm{kN}$ und $79{,}6\,\mathrm{N}$ des Beispiels zeigen. Die Druckkraft auf einen Rohrkrümmer hängt daher hauptsächlich vom Betriebsdruck ab, und ein für die Bewegung allein dimensionierter Verankerungsblock wäre unzureichend.

In freien Düsen ist der relative Druck nichts über die gesamte Strahlkontur, so bleibt nur noch der Begriff $\rho Q v$.
:::

:::osservazione{#curva-a-180 titolo="180°-Krümmer"}
Für $\theta = 180^\circ$ sind die beiden Enden parallel zu den gegensätzlichen Orientierungen, und die Druckkräfte $\vec{\Pi}_1$ und $\vec{\Pi}_2$ Punkt in die gleiche Richtung. Wenn der Höhenverlust in der Kurve signifikant ist, unterscheiden sich die beiden Schnittdrücke und die Kraft auf der Kurve ist
$$
F = 2\,\rho\,Q\,v + (p_1 + p_2)\,A ,
$$
Direkt wie die Eingangsgeschwindigkeit. Der Verlust wird mit dem Koeffizient $\xi$ der Kurve, $\Delta H = \xi\,\dfrac{v^2}{2g}$, und aus dem Bernoulli Theorem folgt $p_2 = p_1 - \gamma\,\Delta H$, weil der Durchmesser konstant ist und die beiden Abschnitte in der gleichen Höhe liegen.
:::

## Rohrverengungen, Düsen und Diffusoren

Für eine gerade Montage mit einem Durchmesserwechsel sind die beiden Abschnitte parallel und nur der axiale Bestandteil der Impulsgleichung ist erforderlich.

::::teorema{#spinta-su-una-riduzione titolo="Kraft auf eine Rohrverengung"}
Sowohl ein gerader und horizontaler Leitungsstamm, der von der Fläche $A_1$ in die Fläche $A_2 < A_1$, von der Förderstrecke $Q$ gefahren wird, mit $p_1$ und $p_2$ Drücken in den beiden Abschnitten und Geschwindigkeiten $v_1 = \dfrac{Q}{A_1}$ und $v_2 = \dfrac{Q}{A_2}$. Dann ist die Kraft, die der Strom auf die Reduktion ausübt, wie Geschwindigkeit gerichtet und hat den Betrag
$$
F = p_1 A_1 - p_2 A_2 - \rho\,Q\,(v_2 - v_1) .
$$

Dies ist die Kraft, die dazu neigt, den Reduktionsmesser vom Rohr wegzuziehen und von den Gelenken getragen werden muss. Für eine Reduktion von $300\,\mathrm{mm}$ auf $200\,\mathrm{mm}$ mit $Q = 150\,\mathrm{L/s}$ und $p_1 = 300\,\mathrm{kPa}$ erhalten Sie $p_2 = 291\,\mathrm{kPa}$ aus dem Bernoulli Theorem und $F = 11{,}7\,\mathrm{kN}$ direkt ins Tal.

::schema{acqua="0,0.75 2.6,0.75 3.6,1.05 7,1.05 7,1.55 3.6,1.55 2.6,1.85 0,1.85" linee="0,0.75 2.6,0.75 3.6,1.05 7,1.05;0,1.85 2.6,1.85 3.6,1.55 7,1.55" frecce="0.9,1.3,2.1,1.3,v_1;5.1,1.3,6.5,1.3,v_2" tratteggi="1.6,0.5 1.6,2.1;5.8,0.8 5.8,1.8" etichette="1.6,2.4,1;5.8,2.1,2" riferimento=0 titolo="Bei der Verengung liegt das Kontrollvolumen zwischen dem Einlaufquerschnitt $1$ und dem Auslaufquerschnitt $2$"}

:::dimostrazione
Wählen Sie die $x$-Achse in Strömungsrichtung. Die Druckkräfte zeigen in das Regelvolumen, also $\Pi_{1x} = p_1 A_1$ und $\Pi_{2x} = -p_2 A_2$. Das Rohr ist horizontal, so dass das Gewicht keine Komponente entlang $x$ hat. Die Impulsgleichung ergibt
$$
\rho\,Q\,(v_2 - v_1) = p_1 A_1 - p_2 A_2 + R_x ,
$$
davon $R_x = \rho Q (v_2 - v_1) - p_1 A_1 + p_2 A_2$. Die Stärke an den Wänden ist $-R_x$, d.h. der Ausdruck der These. Da $A_1 > A_2$ und der Druck gleich sind, ist der Begriff $p_1 A_1 - p_2 A_2$ positiv und überschreitet die Frist des Impulses, so dass die Kraft in stromabwärts gerichtet.
:::
::::

:::osservazione{#ugello titolo="Ins Freie mündende Düse"}
In einer Düse ist der Auslassabschnitt mit Luft in Berührung, also ist der relative Druck nichts und die Druckkraft $\vec{\Pi}_2$ wird aufgehoben. Die Kraft auf der Düse ist dann
$$
F = p_1 A_1 - \rho\,Q\,(v_2 - v_1) ,
$$
nach unten gerichtet, und es ist die Kraft, die die Flanschschrauben ausbalancieren müssen. Der Durchfluss wird zuerst aus Bernoullis Theorem zwischen dem Abschnitt der Leitung und dem Abschnitt der Einfahrt, wo die Last auf die kinetische Höhe reduziert wird, abgeleitet.
:::

:::osservazione{#diffusore titolo="Diffusor"}
Ein Diffusor ist ein Stamm, der den Querschnitt allmählich erweitert, um kinetische Höhe in piezometrische Höhe zu verwandeln. Die Geschwindigkeit sinkt, so dass bei Bernoullis Theorem der Druck von Berg zu Berg steigt, und der lokalisierte Verlust wird mit $\Delta H = \xi\,\dfrac{(v_1 - v_2)^2}{2g}$, wobei $\xi$ vom Öffnungswinkel abhängt und durch Labormessungen (für Öffnungswinkel $7^\circ$ bis $10^\circ$ ergibt $\xi$ zwischen $0{,}15$ und $0{,}30$) gegeben wird.

Sowohl die Fläche als auch der Druckanstieg im Diffusor, also $p_2 A_2$ über $p_1 A_1$ und die Kraft auf den Diffusor wirkt **upstream**, gegenüber der Kraft auf einen Reduktionser.
:::

:::osservazione{#brusco-allargamento titolo="Plötzliche Erweiterung"}
Wenn der Abschnitt plötzlich von $A_1$ auf $A_2$ wechselt, löst sich der Strom von der Ecke ab und bildet sich eine Flüssigkeit in der Umwälzung, die die Fläche der Krone $A_2 - A_1$ einnimmt. Die Messungen zeigen, dass der Druck auf diese Krone bei $p_1$ liegt. Wenn man diese Bedingung anstellt, ist der Gesamtschub auf den Oberwasserquerschnitt des Steuervolumens $p_1 A_2$ wert und die auf die Achse der Leitung projizierte globale Gleichung wird
$$
\rho\,Q\,(v_2 - v_1) = (p_1 - p_2)\,A_2 .
$$
Die axiale Kraft auf den Annulus ist daher $p_1\,(A_2 - A_1)$, die stromaufwärts wirkt. Die Kombination dieser Beziehung mit Bernoullis Gleichung gibt den Borda-Carnot Expansionsverlust, der im Kapitel über verteilte und lokale Höhenverluste diskutiert wird.
:::

:::osservazione{#biforcazioni titolo="Knoten und Verzweigungen"}
Bei einer Kreuzung, die die Durchflussrate $Q_1$ zwischen den Zweigen $Q_2$ und $Q_3$ teilt, ist der ausgehende Impulsstrom die Summe ihrer Beiträge, so dass die integrale Impulsgleichung
$$
\rho\,(Q_2\vec{v}_2 + Q_3\vec{v}_3) - \rho\,Q_1\vec{v}_1 = \vec{\Pi}_1 + \vec{\Pi}_2 + \vec{\Pi}_3 + \vec{G} + \vec{R} ,
$$
mit einer Druckkraft für jeden Fließbereich, in das Volumen gerichtet. Diese Form gilt für eine beliebige Anzahl von Abschnitten, wobei die Verbindungskontinuität $Q_1 = Q_2 + Q_3$ erfordert.
:::

## Freistrahlen

In einem Strahl, der sich in der Luft bewegt, ist der relative Druck nichts über die gesamte Kontur und in allen Abschnitten, so dass die $\vec{\Pi}$ Druck verschwinden und bleibt der einzige Strom von Impulse.

::::teorema{#getto-su-piastra-normale titolo="Kraft eines senkrecht auf eine ebene Platte treffenden Strahls"}
Sowohl ein freier Strahl aus Fläche $A$ und Geschwindigkeit $v$, mit Tragfähigkeit $Q = A\,v$, als auch ein ebenes, normalerweise an seiner Achse angeordnetes flaches Platte stoßt und teilt sich in die entlang der Platte fließenden Platten. Die Vernachlässigung des Flüssigkeitsgewichts im Regelvolumen, die Kraft, die der Strahl auf die Platte ausübt, wirkt in der Strahlrichtung und ist
$$
S = \rho\,Q\,v = \rho\,A\,v^2 .
$$

Dieser Ausdruck gibt die Kraft auf einen Deflektor oder Schaufel, die normalerweise von einem Strahl getroffen wird, und die Kraft, die benötigt wird, um die Platte an Ort und Stelle zu halten. Für einen Strahl mit Durchmesser $40\,\mathrm{mm}$ und Geschwindigkeit $10\,\mathrm{m/s}$ hat es $Q = 12{,}6\,\mathrm{L/s}$ und $S = 126\,\mathrm{N}$.

::schema{acqua="0,1.1 4.3,1.1 4.3,1.5 0,1.5;4.1,1.5 4.3,1.5 4.3,3 4.1,3;4.1,1.1 4.3,1.1 4.3,-0.4 4.1,-0.4" solidi="4.3,-0.6 4.7,-0.6 4.7,3.2 4.3,3.2" frecce="0.5,1.3,1.7,1.3,v" forze="6 1.3,1.3,0,S" riferimento=0 titolo="Ein Strahl trifft senkrecht auf eine ebene Platte. Die Kraft $S$ beträgt $\rho Q v$"}

:::dimostrazione
Als Kontrollvolumen wird die Region, die den Endabschnitt des Strahls und die beiden Laminen enthält, mit dem normalen Einlassabschnitt $1$ am Strahl und den Ausgangsabschnitten auf der Kontur der Laminen als Kontrollvolumen verwendet. Nehmen Sie die Achse $x$ in Richtung des Strahls.

Die gesamte Volumenkontur ist mit Luft oder Platte in Berührung gekommen, so dass auf jedem Durchgangsabschnitt der relative Druck nichts ist und die $\vec{\Pi}$ Drucke null sind. Die Platten kommen parallel zur Platte, dh in normaler Richtung bei $x$, dann hat ihre Menge an Strömung nichts langes $x$. Das Gewicht wird als Voraussetzung übersehen. Die auf $x$ projizierte globale Gleichung gibt
$$
0 - \rho\,Q\,v = R_x ,
$$
$R_x = -\rho Q v$. Die Kraft, die der Strahl auf die Platte ausübt, beträgt $-R_x = \rho Q v$ in Richtung des ankommenden Jets.
:::
::::

::::teorema{#getto-su-piastra-inclinata titolo="Strahl auf eine geneigte ebene Platte"}
Sowohl ein freier Strahl mit $Q$ und Geschwindigkeit $v$ als auch ein flacher flacher, glatter Platte, dessen Platte den Winkel $\alpha$ mit der Strahlachse bildet, und teilt sich in zwei Platten, die entlang der Platte in den beiden Versen fließen. Die Reibung auf der Platte und das Gewicht übersehen, haben die beiden Seiten die gleiche Geschwindigkeit wie der Strahl $v$, die Kraft auf der Platte ist normal an der Platte und ist wert
$$
F = \rho\,Q\,v\,\sin\alpha ,
$$
und die beiden Durchflussraten sind
$$
Q_1 = \frac{Q}{2}\,(1 + \cos\alpha) ,
\qquad
Q_2 = \frac{Q}{2}\,(1 - \cos\alpha) .
$$

Die beiden Gänge sagen, wie der Strahl sich teilt, und sie werden im Labor leicht gemessen, so dass der Vergleich mit der Formel ist die experimentelle Überprüfung der Bilanz des Impulses. Für $\alpha = 90^\circ$ findet sich $F = \rho Q v$ und $Q_1 = Q_2 = \dfrac{Q}{2}$.

::schema{acqua="0,1 3.65,1 4.35,1.4 0,1.4;4.35,1.40 5.65,2.15 5.51,2.38 4.21,1.63;3.65,1.00 2.92,0.58 2.86,0.68 3.59,1.10" solidi="2.98,0.27 5.75,1.87 5.60,2.12 2.83,0.53" frecce="0.6,1.2,1.8,1.2,v" forze="5.65 0.08,0.75,-1.30,F" riferimento=0 titolo="Bei einer um $\alpha$ gegen die Strahlachse geneigten Platte wirkt die Kraft senkrecht zur Platte"}

:::dimostrazione
Nehmen Sie die Achse $\xi$ parallel zur Platte in Richtung der großen Platte und die normale Achse $\eta$ zur Platte. Das Steuervolumen enthält den Endabschnitt des Strahls und die beiden Seiten, und seine gesamte Kontur ist relativ Druck nichts, so dass die Druck auf die Abschnitte sind null.

Da die Platte glatt ist, ist ihre Kraft auf die Flüssigkeit normal auf die Platte und hat keine Komponente entlang $\xi$. Die Impulsgleichung entlang $\xi$ gibt dann
$$
\rho\,Q_1\,v - \rho\,Q_2\,v = \rho\,Q\,v\cos\alpha ,
$$
weil die Eingangsgeschwindigkeit mit der Platte den Winkel $\alpha$ bildet. Durch die Vereinfachung von $\rho v$ erhalten Sie $Q_1 - Q_2 = Q\cos\alpha$, die zusammen mit der Kontinuität $Q_1 + Q_2 = Q$ bildet das System
$$
\begin{cases}
Q_1 + Q_2 = Q \\[4pt]
Q_1 - Q_2 = Q\cos\alpha
\end{cases}
$$
deren Lösung die angegebenen Durchflussraten gibt. Die Auflösung entlang $\eta$ statt gibt
$$
0 - \big(-\rho\,Q\,v\sin\alpha\big) = R_\eta ,
$$
weil die abgehenden Blätter parallel zur Platte verlaufen, ohne Bauteil entlang $\eta$, während die eingehende Geschwindigkeit Bauteil $-v\sin\alpha$ hat. So $R_\eta = \rho Q v \sin\alpha$, und die Kraft auf der Platte hat die Stärke $\rho Q v \sin\alpha$ und wirkt normal auf die Platte.
:::
::::

::::teorema{#getto-su-una-pala titolo="Durch eine feste Schaufel umgelenkter Strahl"}
Sowohl ein freier Strahl mit einer Durchflussrate von $Q$ und Geschwindigkeit $v$, der eine feste Schaufel nimmt und um den Winkel $\theta$ von der Eingangsrichtung abzweigt. Ist die Reibung vernachlässigbar, bleibt die Auslaufgeschwindigkeit $v$ und die Kraft, die der Strahl auf die Schaufel ausübt, hat Komponenten
$$
F_x = \rho\,Q\,v\,(1 - \cos\theta) ,
\qquad
F_y = -\rho\,Q\,v\,\sin\theta ,
$$
und Stärke $F = 2\,\rho\,Q\,v\,\sin\dfrac{\theta}{2}$. Das Minuszeichen von $F_y$ bedeutet, dass die Winde gegenüber der Richtung gedrückt wird, in die der Strahl abgelenkt wird.

Die maximale Abweichung beträgt $\theta = 180^\circ$, was $F = 2\rho Q v$ ergibt, d.h. doppelt so viel wie die Druckkraft auf eine normale flache Platte; deshalb haben die Turbinenschaufeln der Pelton-Turbinen eine Form von Doppellöffeln. Wenn die Reibung nicht vernachlässigt wird, stellt sich $v_2 = k\,v$ mit $k$ etwas weniger als $1$ und erhält $F_x = \rho Q v\,(1 - k\cos\theta)$.

::schema{acqua="0,1 3.6,1 3.6,1.4 0,1.4;3.60,1.00 3.88,1.03 4.14,1.13 4.37,1.28 4.56,1.48 4.70,1.72 4.78,1.99 4.80,2.27 4.75,2.54 4.64,2.80 4.29,2.60 4.37,2.43 4.40,2.25 4.39,2.06 4.33,1.88 4.24,1.72 4.11,1.59 3.96,1.49 3.78,1.42 3.60,1.40" solidi="3.54,1.00 3.84,1.02 4.12,1.12 4.37,1.28 4.57,1.50 4.72,1.76 4.79,2.05 4.79,2.35 4.72,2.64 4.57,2.91 4.80,3.07 4.98,2.75 5.07,2.39 5.07,2.02 4.98,1.66 4.80,1.34 4.55,1.07 4.24,0.87 3.89,0.75 3.52,0.72" frecce="0.6,1.2,1.8,1.2,v_1;4.52,2.61,3.97,3.57,v_2" forze="5.5 0.1,1.3,-0.75,F" riferimento=0 titolo="Die feste Schaufel lenkt den Strahl um den Winkel $\theta$ ab. Die Kraft ergibt sich aus der Änderung des Impulsstroms"}

:::dimostrazione
Nehmen Sie die Achse $x$ in Richtung des Eingangsstrahls. Die Kontur des Steuervolumens ist relativ null Druck, weil der Strahl frei ist, und das Gewicht wird vernachlässigt, so dass die globale Gleichung auf $\rho Q (\vec{v}_2 - \vec{v}_1) = \vec{R}$ reduziert wird.

Die Eingangsgeschwindigkeit ist $\vec{v}_1 = v\,(1,\,0)$ und die Ausgangsgeschwindigkeit ist $\vec{v}_2 = v\,(\cos\theta,\;\sin\theta)$, also
$$
\begin{cases}
R_x = \rho\,Q\,v\,(\cos\theta - 1) \\[4pt]
R_y = \rho\,Q\,v\,\sin\theta
\end{cases}
$$
Die Kraft auf der Schaufel ist $-\vec{R}$ und hat daher die angegebenen Komponenten. Die Größe des Ellenbogens beträgt $\rho Q v \sqrt{(1-\cos\theta)^2 + \sin^2\theta} = 2\rho Q v \sin\dfrac{\theta}{2}$, bei gleicher Berechnung wie beim Ellenbogen.
:::
::::

## Kraft auf ein Schütz in einer Gerinneströmung

In den freien Schlafstrom sind die Durchgänge vertikal und der Druck auf sie ist hydrostatisch, so dass die $\vec{\Pi}$ Drucke sind hydrostatischen Druck auf den beiden Abschnitten.

::::teorema{#spinta-su-una-paratoia titolo="Kraft auf ein ebenes Schütz in einem Rechteckgerinne"}
Sowohl ein rechteckiger Kanal mit einer Breite von $b$ und einem horizontalen Boden, der von der Durchflussrate $Q$ verläuft, mit einer senkrechten flachen Schütztafel, die den Strom von einer Höhe von $h_1$ auf eine Höhe von $h_2 < h_1$ stromabwärts fließt. Es seien $v_1 = \dfrac{Q}{b\,h_1}$ und $v_2 = \dfrac{Q}{b\,h_2}$ die mittlere Geschwindigkeit. Die Kraft, die der Strom auf der Schütztafel ausübt, wird durch die Vernachlässigung des Bodens in dem betreffenden Abschnitt nach unten gerichtet und gilt als
$$
S = \frac{\gamma\,b\,h_1^2}{2} - \frac{\gamma\,b\,h_2^2}{2} - \rho\,Q\,(v_2 - v_1) .
$$

Die Formel gibt die Kraft, dass der Mechanismus muss ausgeglichen, und zeigt, dass die Druckkraft ist geringer als nur hydrostatischen Schub des Berges, weil ein Teil davon wird ausgegeben, um den Strom zu beschleunigen. Die Durchflussrate, wenn nicht zugewiesen, wird aus Bernoullis Theorem zwischen den beiden Abschnitten, weil der Verlust der Ladung unter der Schütztafel ist klein.

::schema{acqua="0,0 3,0 3,2.4 0,2.4;3,0 3.3,0 3.3,0.5 3,0.5;3.3,0 8,0 8,0.5 3.3,0.5" solidi="0,-0.5 8,-0.5 8,0 0,0;3,0.5 3.3,0.5 3.3,3.4 3,3.4" pelo="0,3,2.4,p_a;3.3,8,0.5" quote="0 0,0 2.4,h_1,-0.9" frecce="0.6,1.1,1.8,1.1,v_1;4.4,0.25,5.6,0.25,v_2" etichette="2,2.8,1;5.2,1.3,2;7.4,0.95,h_2" riferimento=0 titolo="Ebenes Schütz im Rechteckgerinne. Das Kontrollvolumen liegt zwischen dem oberwasserseitigen Querschnitt $1$ und dem unterwasserseitigen Querschnitt $2$"}

:::dimostrazione
Wählen Sie das Steuervolumen zwischen Abschnitt $1$ vor- und Abschnitt $2$ stromabwärts des Gates, wo der Durchfluss eindimensional ist, und nehmen Sie die $x$-Achse in die Strömungsrichtung.

Auf dem Abschnitt $1$ ist der Druck hydrostatisch, so dass der Schub der auf einer senkrechten ebenen Fläche von $b$ Breite und Höhe $h_1$, d.h. $\Pi_1 = \gamma\,\dfrac{h_1}{2}\,b\,h_1 = \dfrac{\gamma b h_1^2}{2}$, ist, der Richtung des Tales, weil der eingehende Kurs die Richtung der Strömung hat. Genauso wie $\Pi_2 = \dfrac{\gamma b h_2^2}{2}$, auf dem Weg zum Berg.

Der Boden ist horizontal, so dass das Gewicht vertikal ist und in der Projektion auf $x$; die Widerstandsfähigkeit des Bodens wird durch Voraussetzungen vernachlässigt, so dass die einzige Beilage Aktion mit einer Länge von $x$ ist die Kraft $R_x$, die die Schotter auf der Flüssigkeit ausübt. Die auf $x$ projizierte globale Gleichung gibt
$$
\rho\,Q\,(v_2 - v_1) = \frac{\gamma b h_1^2}{2} - \frac{\gamma b h_2^2}{2} + R_x ,
$$
von denen $R_x$ negativ, dh auf den Berg gerichtet, und die Kraft auf der Schütz $S = -R_x$ ist der Ausdruck der These.
:::
::::

:::osservazione{#paratoia-e-spinta-idrostatica titolo="Vergleich mit der hydrostatischen Druckkraft"}
Wenn das Wasser auf beiden Seiten der Schütztafel stehen geblieben wäre, wäre der Schub der Unterschied zwischen den beiden hydrostatischen Drücken, $\dfrac{\gamma b (h_1^2 - h_2^2)}{2}$. Mit der Strömungstrom wird der Begriff $\rho Q (v_2 - v_1)$ entfernt, der positiv ist, weil der Strom beschleunigt, so dass der Schub weniger ist.

In einem breiten Kanal $3\,\mathrm{m}$ mit $h_1 = 2{,}40\,\mathrm{m}$ und $h_2 = 0{,}50\,\mathrm{m}$ gibt das Bernoulli Theorem die Durchflussrate $Q = 9{,}36\,\mathrm{m^3/s}$. Der Unterschied zwischen hydrostatischen Impulsen ist dann $81{,}1\,\mathrm{kN}$ und der Begriff des Impulses $46{,}3\,\mathrm{kN}$, also die Druckkraft auf der Schütztafel ist $34{,}8\,\mathrm{kN}$, d.h. weniger als die Hälfte des einzigen hydrostatischen Bergschubs, der $84{,}8\,\mathrm{kN}$ wert ist.
:::

## Energie und Impuls

Die beiden Gleichgewichtsgleichungen in der Hydraulik beantworten unterschiedliche Fragen und können zusammen für den gleichen Fluss verwendet werden.

:::osservazione{#energia-e-quantita-di-moto titolo="Zwei Bilanzen für dasselbe Volumen"}
Bernoullis Theorie ist eine Energiebilanz, die als Skalierungsgleichung geschrieben wurde, die Höhen, Druck und Geschwindigkeiten enthält und die, um zwischen zwei Abschnitten angewendet zu werden, die Höhenverluste $\Delta H$ zu kennen erfordert. Die globale Gleichung ist eine Kraftbilanz, die als Vektorgleichung geschrieben wird, die zusätzlich die Reaktion der Wände und das Gewicht enthält und die auch dann gilt, wenn die Abrissbildung stark ist, da der Impuls erhalten bleibt, während die mechanische Energie abnimmt.

In den Problemen werden die beiden Bilanzen nacheinander verwendet, da Bernoullis Theorem Geschwindigkeit und Druck in den Abschnitten liefert und die globale Gleichung dann Kraft liefert. In einer Düse zum Beispiel gibt Bernoulli den Durchfluss vom Druck in der Leitung und die globale Gleichung gibt die Kraft auf den Bolzen des Flansches.
:::

:::attenzione
Die globale Gleichung liefert nicht allein den Verlust der Last, und das Bernoulli-Theorem gibt nicht allein die Kraft an den Wänden, da jeder von beiden unbekannte enthält, die der andere nicht hat.

Auf eine plötzliche Expansion, die Anwendung der beiden Gleichungen zwischen den gleichen Abschnitten zeigt die Wirkung der Vernachlässigung eines Verlustes. Die Impulsgleichung mit dem angenommenen Winkeldruck ergibt $\dfrac{p_2 - p_1}{\gamma} = \dfrac{v_2\,(v_1 - v_2)}{g}$, während eine verlustfreie Bernoulli-Berechnung $\dfrac{p_2 - p_1}{\gamma} = \dfrac{v_1^2 - v_2^2}{2g}$ ergeben würde. Der Unterschied zwischen den beiden Werten ist genau der Verlust von Borda $\dfrac{(v_1 - v_2)^2}{2g}$, der bei einer Erweiterung von $200\,\mathrm{mm}$ auf $300\,\mathrm{mm}$ mit $Q = 90\,\mathrm{L/s}$ $0{,}129\,\mathrm{m}$ beträgt.
:::
