---
titolo: "Temperatur und Wärmeausdehnung"
sommario: "Thermisches Gleichgewicht, Temperaturskalen, Längen-, Flächen- und Volumenausdehnung und Ablesen eines Thermometers."
---

## Thermisches Gleichgewicht

:::definizione{#equilibrio titolo="Thermische Zustände vergleichen"}
Die **Temperatur** eines Körpers gibt an, wie warm oder kalt er ist. Man misst sie mit einem Thermometer. **Wärme** ist Energie, die aufgrund eines Temperaturunterschieds von einem Körper auf einen anderen übergeht. Sie wird in Joule ($\mathrm J$) gemessen.

Zwei Körper tauschen Wärme aus, wenn sie in Kontakt sind, oder wenn sie durch eine Wand getrennt werden, die Wärme durchlässt, wie z.B. ein Blech. Eine Wand, die keine Hitze durchlässt, wird **isolierend** genannt. Ein System ist **isoliert**, wenn es keine Energie mit seiner Umgebung austauscht. Wenn zwei Körper in einem isolierten System bei unterschiedlichen Temperaturen beginnen, fließt die Wärme von sich aus, d.h. **spontan**, vom Körper bei der höheren Temperatur zum Körper bei der niedrigeren Temperatur. Die beiden Körper befinden sich im **thermalen Gleichgewicht**, wenn die Nettowärmeübertragung aufhört und ihre Temperaturen gleich sind. Zwischen zwei durch eine Isolierwand getrennten Körpern passiert auch bei unterschiedlichen Temperaturen keine Wärme, so dass in diesem Fall das Fehlen von Übertragung nicht auf gleiche Temperaturen hindeutet.

Das **Nullth Gesetz der Thermodynamik** besagt, dass, wenn zwei Körper jeweils im thermischen Gleichgewicht mit demselben dritten Körper sind, sie im thermischen Gleichgewicht miteinander sind. In der Praxis ist der dritte Körper ein Thermometer. Wenn ein Thermometer $36\,{}^\circ\mathrm C$ zuerst in einer Tasse und dann in einer Flasche liest, haben Tasse und Flasche daher die gleiche Temperatur, auch ohne dass sie in Kontakt gebracht werden.

Der Körper, dessen Temperatur gemessen wird, wird **Probe** genannt. Das Thermometer-Messgerät ist die Temperatur der Probe, wenn zwei Bedingungen halten. Das Thermometer hat das Gleichgewicht mit der Probe erreicht. Außerdem tauscht das Thermometer so wenig Wärme aus, dass die Temperatur der Probe nahezu unverändert bleibt. Dies geschieht, wenn die **Wärmekapazität** des Thermometers, d. h. die Energie, die benötigt wird, um es um einen Grad zu erwärmen, im Vergleich zur Probe gering ist. Ein sehr schwerer und kälter **Sensor**, also ein elektronisches Thermometer, das in einen kleinen Tropfen eingetaucht wird, nimmt eine beträchtliche Wärmemenge aus der Tröpfchen. Es kühlt daher den Tropfen und liest die Endtemperatur von Tropfen und Sensor zusammen.
:::

:::esempio{titolo="Stabilisierung der Anzeige"}
Ein Sensor bei $20\,{}^\circ\mathrm C$ wird zunächst in einen Tank mit $40\,{}^\circ\mathrm C$ eingetaucht. Nach wenigen Sekunden liest es $35\,{}^\circ\mathrm C$. Der Unterschied zwischen der Temperatur des Tanks und der des Sensors beträgt immer noch $5$ Grad, das heißt $5\,\mathrm K$ (der Kelvin, $\mathrm K$, ist die Temperatureinheit des Internationalen Einheitensystems, und ein Unterschied von einem Grad Celsius entspricht einem Kelvin). Der Sensor ist kälter als der Tank, so dass er immer noch Energie empfängt und seine Messwerte steigen. Bleibt der Tank konstant, kommt die ideale Messwertangabe immer näher an $40\,{}^\circ\mathrm C$ heran.

Im Graphen beginnt die Messung bei $20\,{}^\circ\mathrm C$, steigt immer langsamer und nähert sich der $40\,{}^\circ\mathrm C$-Linie. Der Tankwert wird aufgezeichnet, wenn sich die Messwerte nicht ändern.

::grafico{f="40-20*exp(-x/4)" punti="0,20,pieno" xmin=0 xmax=24 ymin=15 ymax=45 nomi="t (s),T (°C)" asintoti="y=40" titolo="Möglicher Verlauf der Anzeige. Die Gerade bei 40 °C zeigt die Temperatur des Bades."}
:::

:::osservazione
Die Temperatur beschreibt den thermischen Zustand eines Körpers und wird in Kelvins gemessen. Wärme beschreibt eine Energieübertragung und wird in Joule gemessen. Ein kleines Stück heißes Metall überträgt Wärme in eine Pfanne lauwarmes Wasser, obwohl es viel weniger Materie enthält, weil die Richtung der Übertragung nur von den Temperaturen abhängt.

Die **Energie im Innern** Die Gesamtenergie eines Körpers ist die Energie der Partikel, die ihn bilden. Es hängt von der Temperatur, aber auch von der Masse und vom Material ab. Ein Bad und eine Tasse Wasser bei $40\,{}^\circ\mathrm C$ sind im thermischen Gleichgewicht, doch das Bad hat eine viel größere innere Energie, weil es viele weitere Partikel enthält. Die Berechnung der Übertragung von Energie erfordert daher weitere Informationen, wie z.B. die Massen und die Wärmekapazitäten.
:::

## Grad Celsius und Kelvin

:::definizione{#scale titolo="Die absolute Temperatur"}
Auf der Skala **Celsius** ist Null die Temperatur des Schmelzeis und $100\,{}^\circ\mathrm C$ ist ungefähr die Temperatur des kochenden Wassers, bei atmosphärischem Druck. In der absoluten **Skala**oder Kelvin Skala ist die Einheit**kelvin**($\mathrm K$) und die Null ist die absolute**zero**, d. h. die niedrigste Temperatur, die möglich ist. Kein Körper hat eine niedrigere Temperatur, also ist eine Temperatur in Kelvins nie negativ.

$t_C$ bezeichnen den numerischen Wert der Temperatur auf der Celsius-Skala, ausgedrückt in Grad Celsius, und $T$ seinen Wert auf der absoluten Skala, ausgedrückt in Kelvins. Der Buchstabe $C$, der unter der Zeile steht, wird **subscript** genannt, bezieht sich auf die Celsius-Skala. Die Umrechnungen zwischen numerischen Werten sind
$$
T=t_C+273{,}15,\qquad t_C=T-273{,}15.
$$
Der Begriff $273{,}15$ ist der Abstand zwischen den beiden Nullen. Zum Beispiel entspricht $0\,{}^\circ\mathrm C$ $273{,}15\,\mathrm K$, während $0\,\mathrm K$ $-273{,}15\,{}^\circ\mathrm C$ entspricht. Absolute Temperaturen werden mit dem Symbol $\mathrm K$ ohne Gradzeichen, wie in $300\,\mathrm K$ geschrieben.
:::

::::teorema{#intervalli titolo="Gleichwertigkeit von Temperaturintervallen"}
Die **Temperaturänderung** ist die Endtemperatur minus die Anfangstemperatur, $\Delta T=T_f-T_i$. Der griechische Buchstabe $\Delta$ (Hauptkapital *delta*) weist auf eine Änderung hin, und die Subskripte $i$ und $f$ stehen für Erst- und Endbuchstaben. Wenn $\Delta T>0$ der Körper erwärmt, wenn $\Delta T<0$ es abkühlt.

Ein Anstieg um einen Grad Celsius ist ein Anstieg um einen Kelvin. Um $\Delta T$ zu berechnen, können wir also die beiden Werte in Grad Celsius oder die beiden Werte in Kelvins subtrahieren, vorausgesetzt, beide liegen auf der gleichen Skala. Zum Beispiel ist eine Änderung von $-8\,{}^\circ\mathrm C$ auf $12\,{}^\circ\mathrm C$ $12-(-8)=20\,\mathrm K$.

In der Abbildung von $T$ in Funktion von $t_C$ sind die markierten Punkte $20$ horizontal und $20$ vertikal. Die Gerade hat somit **Neigung** $1$ (die Steigung ist die vertikale Steigung geteilt durch die horizontale Erhöhung) und trifft auf die vertikale Achse bei $273{,}15\,\mathrm K$.

:::dimostrazione
Schreiben Sie die beiden Temperaturen in Kelvins mit der Umrechnungsformel und subtrahieren Sie sie:
$$
\begin{aligned}
\Delta T&=(t_{C,f}+273{,}15)-(t_{C,i}+273{,}15)\\[6pt]
        &=t_{C,f}-t_{C,i}.
\end{aligned}
$$
Die Zahl $273{,}15$ erscheint einmal mit dem Zeichen plus und einmal mit dem Zeichen minus, dann werden die konstanten Bedingungen aufgehoben. Die Gleichwertigkeit betrifft also die Intervalle, während die Werte der gleichen Temperatur um $273{,}15$ voneinander abweichen.
:::
::::

::grafico{f="x+273.15" punti="-20,253.15,pieno;0,273.15,pieno;20,293.15,pieno" xmin=-30 xmax=30 ymin=240 ymax=308 nomi="t_C (°C),T (K)" titolo="Die markierten Punkte liegen auf beiden Achsen jeweils 20 Einheiten auseinander. Der senkrechte Achsenabschnitt beträgt 273,15 K."}

:::attenzione
Ein Temperaturverhältnis hat nur dann eine physikalische Bedeutung, wenn Absolutwerte verwendet werden. Der Wechsel von $10\,{}^\circ\mathrm C$ auf $20\,{}^\circ\mathrm C$ erhöht die Temperatur um $10\,\mathrm K$. Das Verhältnis $\dfrac{20}{10}=2$ würde vermuten, dass sich die Temperatur verdoppelt hat. In Kelvin sind die beiden Temperaturen $283{,}15\,\mathrm K$ und $293{,}15\,\mathrm K$, und das Verhältnis zwischen den beiden Absolutwerten ist $\dfrac{293{,}15}{283{,}15}\simeq1{,}035$ (das Symbol $\simeq$ steht "etwa gleich"). Die absolute Temperatur steigt also um etwa $3{,}5\%$.
:::

:::esempio{#taratura-termometro titolo="Einen Sensor anhand zweier Referenzwerte kalibrieren"}
Um **kalibrieren** ein Instrument bedeutet, den wahren Wert mit jedem seiner Messwerte zu verknüpfen, mit Proben, deren Temperatur bekannt ist. Ein Sensor gibt einen Wert $r$ in **skaligen Divisionen** zurück, das heißt in Markierungen auf seiner Skala. Zwischen zwei Referenztemperaturen, angenommen, die Messung folgt der Affine Beziehung $r=at_C+b$. Der Graph einer **affine**-Beziehung ist eine Gerade, in der $a$ die Steigung ist, das heißt die zusätzlichen Divisionen pro Grad, und $b$ ist der konstante Begriff, das ist die Messung bei $0\,{}^\circ\mathrm C$. Um $a$ und $b$ zu bestimmen, lassen Sie den Sensor in jedem Bad Gleichgewicht erreichen, dann die Temperatur aufzeichnen und als Paar ablesen.

| Badezimmer oder Probe | Temperatur (°C) | Lesen (Dez.) |
| --- | ---: | ---: |
| Kalte Referenz | 0 | 6 |
| Warme Referenz | 100 | 86 |
| Stichprobe | zu entnehmen | 46 |

Die kalte Referenz ist bei $0\,{}^\circ\mathrm C$. $t_C=0$ in das Verhältnis zu ersetzen, ergibt $r=b$, also $b=6$. Zwischen den beiden Referenzen steigt das Lesen um $86-6=80$ Divisionen, während die Temperatur um $100$ Grad, dann $a=\dfrac{80}{100}=0{,}80$ Divisionen nach Grad steigt. Um die Probentemperatur zu finden, subtrahieren Sie zunächst den konstanten Term vom Probenlesen und teilen Sie dann durch die Steigung.
$$
t_C=\dfrac{46-6}{0{,}80}=50.
$$
Die Probe ist bei $50\,{}^\circ\mathrm C$. Der Wert $r$ liegt auf halber Strecke zwischen $6$ und $86$, so dass der entsprechende Punkt halb zwischen den beiden Referenztemperaturen liegt. Eine dritte Messung bei bekannter Temperatur, die innerhalb des Intervalls erfolgt, prüft, ob das Instrument wirklich einer geraden Linie folgt.

Bei einem Unterschied der Messwerte entfernt $b$ und behält den Faktor $a$. Eine Änderung der $\Delta r$ Divisionen entspricht somit $\Delta T=\dfrac{\Delta r}{a}$. Aus demselben Grund ändert ein Fehler von **null**, der alle Messwerte um den gleichen Betrag verschiebt, die Unterschiede nicht. Wenn ein Thermometer immer $2\,{}^\circ\mathrm C$ über dem wahren Wert liest, entsprechen die Werte $14\,{}^\circ\mathrm C$ und $23\,{}^\circ\mathrm C$ immer noch einer realen Zunahme von $9\,\mathrm K$. Um eine einzelne Messung zu korrigieren, wird der Fehler hingegen entfernt, so dass die wahre Temperatur $14-2=12\,{}^\circ\mathrm C$ ist.
::grafico{f="0.8*x+6" xmin=-7 xmax=108 ymin=0 ymax=95 punti="0,6,pieno;50,46,pieno;100,86,pieno" segmenti="0,46,50,46;50,0,50,46" nomi="t_C (°C),r (div.)" titolo="Der Anzeigewert 46 liegt genau zwischen den beiden Referenzwerten und entspricht 50 °C"}
:::

## Längenausdehnung

:::teorema{#lineare titolo="Die Längenänderung"}
Wenn sich ein Körper erwärmt, nimmt seine Größe meist zu. Dieses Phänomen wird **thermale Expansion** genannt. Betrachten wir einen **nicht kontrahierten** Stab, der eine ist, deren Enden nicht fixiert sind, die **uniform ist**, der an jedem Punkt aus demselben Material besteht und die dieselbe Temperatur durchweg hat. Let $L_0$ bezeichnen seine Anfangslänge (das Subskript $0$ zeigt den Anfangswert) und $\Delta T$ die Temperaturänderung. Bei kleinen Verformungen, d. h. wenn der Stab die Länge um einen kleinen Bruchteil ändert, und bei einem Ausdehnungskoeffizienten $\alpha$, der ungefähr über das Intervall konstant ist, ist die Längenänderung $\Delta L=L-L_0$
$$
\Delta L\simeq\alpha L_0\Delta T,\qquad L\simeq L_0(1+\alpha\Delta T).
$$
Der griechische Buchstabe $\alpha$ (*alpha*) ist der **lineare Ausdehnungskoeffizient** des Materials. Die Verlängerung ist daher **direkt proportional** sowohl auf $L_0$ als auch auf $\Delta T$, d.h. sie verdoppelt sich, wenn $L_0$ sich verdoppelt oder $\Delta T$ sich verdoppelt.

Die **relative Änderung** $\dfrac{\Delta L}{L_0}$ ist die durch die Anfangslänge geteilte Änderung. Die Verteilung der Formel durch $L_0$ ergibt $\dfrac{\Delta L}{L_0}\simeq\alpha\Delta T$, so dass der Koeffizient $\alpha$ die relative Längenänderung pro Kelvin ist. Die relative Änderung hat keine Einheit, da sie ein Verhältnis von zwei Längen ist. Die Einheit von $\alpha$ ist $\mathrm{K^{-1}}$, die "kelvin zu minus" gelesen wird und "per kelvin" bedeutet.

Wenn $\alpha>0$, was der häufigste Fall ist, gibt Kühlung $\Delta T<0$ und produziert Kontraktion, mit $\Delta L<0$. Einige Materialien haben $\alpha<0$ in bestimmten Temperaturbereichen, und in diesen Bereichen macht Erwärmung sie kürzer. Wenn die Enden fixiert sind, stellt sich die **Beeinträchtigung**, das heißt, was Bewegung verhindert, der Ausdehnung entgegen und innere Kräfte entstehen in der Stange. Die Gleichung gibt dann die Änderung, die der ungezwungene Stab bei der gleichen Temperatur zeigen würde.
:::

:::esempio{titolo="Den Koeffizienten aus zwei Messwerten bestimmen"}
A $20\,{}^\circ\mathrm C$ ein Stab misst $1{,}0000\,\mathrm m$. A $70\,{}^\circ\mathrm C$ Messung $1{,}0006\,\mathrm m$. $\Delta T=70-20=50\,\mathrm K$ und $\Delta L=1{,}0006-1{,}0000=0{,}0006\,\mathrm m$. Die Verteilung der fraktionalen Ausdehnung durch das Temperaturintervall ergibt
$$
\alpha\simeq \frac{0{,}0006\,\mathrm m}{1{,}0000\,\mathrm m\cdot50\,\mathrm K}
=1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}.
$$
In der Abbildung $\Delta L$ ist in Millimetern. Die Gerade geht durch den Ursprung und Punkt $A$, die $50\,\mathrm K$ und $0{,}6\,\mathrm{mm}$ koordiniert, so dass seine Steigung ist $\dfrac{0{,}6}{50}=0{,}012\,\mathrm{mm}$ pro Kelvin. Diese Steigung beträgt $\alpha L_0$, so dass $\alpha$ die Steigung durch die Anfangslänge in Millimetern, $\dfrac{0{,}012}{1000}=1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}$ geteilt wird.

Löst sich das Instrument nur ganze Millimeter, d.h. es hat ein Millimeter-Divisionen, so werden die beiden Längen durch weniger als eine Skalenteilung getrennt und das Instrument kann sie nicht unterscheiden. Um den Koeffizienten genau zu schätzen, kann das Experiment eine längere Stange verwenden, die sich mehr erstreckt, oder ein Gerät, das kleinere Änderungen löst.

::grafico{f="0.012*x" punti="50,0.6,pieno,A" xmin=-14 xmax=56 ymin=-0.2 ymax=0.9 nomi="ΔT (K),ΔL (mm)" titolo="Die Steigung beträgt 0,012 mm je Kelvin. Den Koeffizienten erhält man durch Division der Steigung durch die Anfangslänge in Millimetern."}
:::

:::esempio{#tratti-temperature titolo="Ein Stab mit zwei Temperaturzonen"}
Ein freier Stab besteht aus zwei Teilen des gleichen Materials mit $\alpha=2\cdot10^{-5}\,\mathrm{K^{-1}}$ Sitzen **in Reihe**, d. h. einer nach der anderen auf der gleichen Linie. Der erste Abschnitt ist $0{,}60\,\mathrm m$ lang und wird gleichmäßig um $40\,\mathrm K$ erwärmt. Die zweite ist $1{,}40\,\mathrm m$ lang und wärmt sich um $10\,\mathrm K$. In diesem Modell wird die Übergangsregion zwischen den beiden Abschnitten vernachlässigt. Die Gesamtlänge ist die Summe der Längen der Abschnitte, so dass die Gesamtlänge die Summe ihrer einzelnen Erweiterungen ist. Faktor $\alpha$ gibt
$$
\begin{aligned}
\Delta L
&\simeq \alpha\big[(0{,}60\,\mathrm m)(40\,\mathrm K)
                 +(1{,}40\,\mathrm m)(10\,\mathrm K)\big]\\[6pt]
&=0{,}00076\,\mathrm m=0{,}76\,\mathrm{mm}.
\end{aligned}
$$
Die Summe $(0{,}60)(40)+(1{,}40)(10)$ beträgt $24+14=38\,\mathrm{m\,K}$. Geteilt durch die Gesamtlänge von $2{,}00\,\mathrm m$, gibt eine mittlere Veränderung von $19\,\mathrm K$ Die Längen sind gewogen, d. h. ein Mittelwert, bei dem jeder Abschnitt proportional zur Länge zählt. Die beiden Strecken haben unterschiedliche Längen, so dass der einfache Durchschnitt zwischen $40$ und $10\,\mathrm K$, der $25\,\mathrm K$ wert ist, beiden das gleiche Gewicht geben würde und die Verlängerung überschätzen würde, wodurch sie auf $1{,}00\,\mathrm{mm}$ erhöht würde.
::grafico{linee="0,40 0.6,40;0.6,10 2,10" segmenti="0.6,0,0.6,40" punti="0,40,pieno;2,10,pieno" xmin=0 xmax=2.2 ymin=0 ymax=47 nomi="x (m),ΔT (K)" etichette="0.06,43,Tratto 1;0.95,14,Tratto 2;0.56,2.5,0,60 m" titolo="Der wärmste Abschnitt ist zugleich der kürzeste. Der Mittelwert berücksichtigt die Länge jedes Abschnitts"}
:::

:::esempio{#coefficiente-intervallo titolo="Zwei Temperaturintervalle beim selben Material vergleichen"}
Ein $2{,}00\,\mathrm m$ bis $20\,{}^\circ\mathrm C$ langer freier Stab verlängert sich um $0{,}40\,\mathrm{mm}$ zwischen $20$ und $40\,{}^\circ\mathrm C$. Zwischen $40$ und $80\,{}^\circ\mathrm C$ erhöht sich um andere $0{,}96\,\mathrm{mm}$. Die mittlere **Neigung** in einem Bereich ist die Dehnung, geteilt durch Temperaturanstieg. In Bezug auf beide Abweichungen auf der gleichen Anfangslänge ist für den ersten Bereich die mittlere Steigung $\dfrac{0{,}40}{20}=0{,}020\,\mathrm{mm/K}$ und für die zweite $\dfrac{0{,}96}{40}=0{,}024\,\mathrm{mm/K}$. Die Aufteilung durch $2000\,\mathrm{mm}$ wird auf durchschnittlich $1{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$ und $1{,}2\cdot10^{-5}\,\mathrm{K^{-1}}$ geschätzt.

Die Summe der beiden Erhöhungen ergibt $1{,}36\,\mathrm{mm}$. Wenn man die erste Steigung um alle $60\,\mathrm K$ verlängert, dann würde man $0{,}020\cdot60=1{,}20\,\mathrm{mm}$ erreichen. Der Unterschied von $0{,}16\,\mathrm{mm}$ ist mit der **Unsicherheit** der Messungen zu vergleichen, d. h. mit dem größten Fehler, den das Instrument begehen kann. Ist dieser Unterschied im Vergleich zur Unsicherheit spürbar, so erfordern die Daten für die beiden Intervalle unterschiedliche Abstände. In gleicher Weise beschreibt ein einzelner Koeffizient, wenn die gemessenen Punkte von $\Delta L$ gegen $\Delta T$ eine Kurve bilden, nur sehr enge Intervalle gut. Eine mittlere Steigung, die aus zwei Punkten bestimmt wird, beschreibt das Intervall zwischen diesen Punkten. Es ist an anderer Stelle zu prüfen, ob sich das Material dort ähnlich verhält. Wenn der Verschiebungssensor einen Nullfehler hat, ist die Erweiterung die letzte Lesung minus die erste Lesung.
:::

:::osservazione{#variazione-relativa titolo="Von der relativen Änderung zum Messwert"}
Zwei freie Stäbe desselben Materials, die sich der gleichen Temperaturänderung unterziehen, teilen die relative Veränderung $\alpha\Delta T$. Die Multiplikation durch die Anfangslänge wandelt den Bruchteil in eine tatsächliche Änderung um. Zum Beispiel gibt eine relative Änderung von $0{,}1\%$, d.h. $0{,}001$, von $0{,}50\,\mathrm m$ $0{,}001\cdot0{,}50\,\mathrm m=0{,}50\,\mathrm{mm}$, während von $2{,}00\,\mathrm m$ $2{,}00\,\mathrm{mm}$ gibt. Das Verhältnis zwischen den Verlängerungen ist $\dfrac{2{,}00}{0{,}50}=4$ und entspricht dem Verhältnis zwischen den Längen. Der Prozentsatz hängt also nur vom Material und $\Delta T$ ab und nicht von der Größe der Probe.
:::

## Ein Beispiel zur Wärmeausdehnung

:::esempio{#esempio titolo="Ein Metallstab"}
Eine $2{,}00\,\mathrm m$ lange freie Bar hat $\alpha=12\cdot10^{-6}\,\mathrm{K^{-1}}$ und wird um $50\,\mathrm K$ erwärmt. Da die Anfangslänge in Metern liegt, gibt das Produkt eine Änderung in Metern. Um es mit der Breite eines **Expansionsspaltes** zu vergleichen, also dem freien Raum zwischen dem Stab und einem Hindernis, drücken wir ihn auch in Millimetern aus, multiplizieren ihn mit $1000$.
$$
\begin{aligned}
\Delta L&\simeq(12\cdot10^{-6})\cdot2{,}00\cdot50\,\mathrm m\\[6pt]
        &=0{,}0012\,\mathrm m=1{,}2\,\mathrm{mm},\\[6pt]
L&\simeq2{,}0012\,\mathrm m.
\end{aligned}
$$
Die Gerade des Diagramms ist $\alpha L_0=12\cdot10^{-6}\cdot2000\,\mathrm{mm}=0{,}024\,\mathrm{mm}$ pro Kelvin geneigt. Der rechte Punkt hat $50\,\mathrm K$ scizza und $1{,}2\,\mathrm{mm}$ bestellt. Die Verlängerung der Geraden auf $\Delta T=-25\,\mathrm K$, d. h. eine Kühlung von $25\,\mathrm K$, ist $\Delta L=-0{,}6\,\mathrm{mm}$, was eine Kontraktion von $0{,}6\,\mathrm{mm}$ ist. Punkte über der horizontalen Achse zeigen eine Verlängerung an, Punkte darunter eine Kontraktion. Die Schätzung liegt innerhalb des Bereichs, über den der $\alpha$ des Materials ungefähr konstant ist.

::grafico{f="0.024*x" punti="50,1.2,pieno; -25,-0.6,pieno" xmin=-40 xmax=65 ymin=-1 ymax=2 nomi="ΔT (K),ΔL (mm)" titolo="Beim Stab im Beispiel zeigt die Verschiebung relativ zum Ursprung eine Verlängerung oder Verkürzung an."}
:::

:::esempio{titolo="Vergleich mit dem verfügbaren Freiraum"}
Wenn derselbe Stab vor einem Ende einen breiten Gelenk $0{,}96\,\mathrm{mm}$ hat und das andere Ende still bleibt, schließt sich der Gelenk, wenn die Dehnung gleich seiner Breite ist, d. h. wenn $\Delta L=0{,}96\,\mathrm{mm}$. Die Steigung des Diagramms ist $0{,}024\,\mathrm{mm/K}$. Die Verbindung schließt sich dann für $\Delta T\simeq \dfrac{0{,}96}{0{,}024}\,\mathrm K=40\,\mathrm K$. Darüber hinaus berührt der Stab das Hindernis und ist nicht mehr frei, so dass das freie Expansionsmodell nicht mehr anwendbar ist.
:::

:::esempio{#giunto-due-barre titolo="Eine Fuge verengt sich von beiden Seiten"}
Zwei **kollineare** Stäbe, d.h. Stäbe, die entlang der gleichen Gerade liegen, werden nur an ihren äußeren Enden befestigt. Zwischen den inneren Enden bleibt ein Gelenk von $1{,}60\,\mathrm{mm}$. Die linke Bar ist $1{,}50\,\mathrm m$ lang und hat $\alpha_s=2{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$. Die rechte ist $1{,}00\,\mathrm m$ lang und hat $\alpha_d=1{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$. Wenn beide um $\Delta T$ warm sind, dehnt sich jeder zum anderen aus, während der Spalt offen ist. Für jeden Kelvin fährt die linke Balkenleiste um $2{,}0\cdot10^{-5}\cdot1500\,\mathrm{mm}=0{,}030\,\mathrm{mm}$ und die rechte um $1{,}0\cdot10^{-5}\cdot1000\,\mathrm{mm}=0{,}010\,\mathrm{mm}$. Die Summe der beiden Bewegungen ist also $0{,}040\,\mathrm{mm}$ pro Kelvin, und das ist, wie eng die Verbindung für jeden Kelvin ist. Die Enden ersten Berührung, wenn die Verengung gleich der Anfangsbreite, das heißt bei
$$
\Delta T\simeq\dfrac{1{,}60\,\mathrm{mm}}{0{,}040\,\mathrm{mm/K}}=40\,\mathrm K.
$$
Bei dieser Temperatur geht der linke Stab um $0{,}030\cdot40=1{,}20\,\mathrm{mm}$ und der rechte um $0{,}010\cdot40=0{,}40\,\mathrm{mm}$ vor. Der Kontaktpunkt ist daher näher an der rechten Seite des ursprünglichen Spaltes. Im Graphen fällt die Breite des Spaltes entlang einer geraden Linie auf Null, die er bei $40\,\mathrm K$ erreicht. Nach dem Kontakt beschreibt das Modell nur, wie sich die Stäbe bei freiem Kontakt ausdehnen würden. Die Suche nach den Kräften erfordert Daten über die Stäbe und ihre Einschränkungen.
::grafico{linee="0,1.6 40,0" xmin=0 xmax=45 ymin=0 ymax=2 punti="0,1.6,pieno;40,0,pieno" segmenti="20,0,20,0.8" nomi="ΔT (K),varco (mm)" titolo="Der gezeichnete Abschnitt endet beim ersten Kontakt der beiden Enden"}
:::

## Flächen, Volumina und Bohrungen

::::teorema{#volume titolo="Ausdehnung eines isotropen Festkörpers"}
Ein Feststoff ist **isotrop**, wenn er sich um denselben Faktor in jede Richtung ausdehnt. Die Einstellung $\varepsilon=\alpha\Delta T$ (der griechische Buchstabe $\varepsilon$ wird *epsilon* gelesen), $\varepsilon$ ist die relative Veränderung jeder Länge, und jede Länge wird mit etwa $1+\varepsilon$ multipliziert. Die Anfangsfläche $A_0$ und das Anfangsvolumen $V_0$ ändern sich nach
$$
\Delta A\simeq2\alpha A_0\Delta T,\qquad
\Delta V\simeq3\alpha V_0\Delta T.
$$
Die Nummer $2\alpha$ wird als Flächenerweiterungskoeffizient bezeichnet. Die Zahl $3\alpha$ wird als **Volumenausdehnungskoeffizient** bezeichnet und wird durch $\beta$ (*beta*) bezeichnet, also für einen isotropen Feststoff $\beta\simeq3\alpha$ und $\alpha\simeq\dfrac{\beta}{3}$. Für $\alpha=2{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$ beträgt der Oberflächenfaktor $4{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$ und $\beta\simeq6{,}0\cdot10^{-5}\,\mathrm{K^{-1}}$.

Diese Gleichungen erfordern $|\varepsilon|\ll1$, d.h. den **Betrag** von $\varepsilon$, dessen Wert ohne Vorzeichen viel kleiner als $1$ sein muss. Im Graphen der relativen Veränderungen gegenüber $\varepsilon$ hat die Volumenlinie Neigung $3$ und steigt schneller als die Fläche Linie, die Neigung $2$ hat.

:::dimostrazione
Betrachten Sie ein Rechteck von Bereich $A_0$. Beide Seiten des Rechtecks werden mit $1+\varepsilon$ multipliziert, so dass die Fläche mit $(1+\varepsilon)^2$ multipliziert wird. Die fraktionelle Flächenänderung ist daher
$$
(1+\varepsilon)^2-1=1+2\varepsilon+\varepsilon^2-1=2\varepsilon+\varepsilon^2.
$$
Das Produkt der drei Dimensionen eines rechteckigen Blocks wird mit $(1+\varepsilon)^3=1+3\varepsilon+3\varepsilon^2+\varepsilon^3$ multipliziert, so dass es sich stattdessen mit $(1+\varepsilon)^3-1=3\varepsilon+3\varepsilon^2+\varepsilon^3$ ändert. Bei kleinen Verformungen sind die quadratischen und kubischen Terme im Vergleich zu den linearen vernachlässigbar. Zum Beispiel, mit $\varepsilon=0{,}001$ ist es $\varepsilon^2=0{,}000001$. Nur die Bedingungen mit $\varepsilon$ bis zur ersten Leistung, das heißt **bis zur ersten Ordnung**, bleiben bei $2\varepsilon$ und $3\varepsilon$. Die Faktoren $2$ und $3$ entsprechen der Anzahl der Richtungen, die zum Produkt beitragen, zwei für die Fläche und drei für das Volumen.
:::
::::

::grafico{f="2*x;3*x" xmin=0 xmax=0.006 ymin=0 ymax=0.021 nomi="ε,ΔA/A₀ o ΔV/V₀" legenda="\Delta A/A_0 = 2\varepsilon;\Delta V/V_0 = 3\varepsilon" titolo="Im Modell kleiner Verformungen wächst die relative Volumenänderung schneller als die relative Flächenänderung."}

:::esempio{#foro titolo="Die Erweiterung einer Bohrung"}
Ein Rundloch hat einen Durchmesser $20\,\mathrm{mm}$ in einer ungezwungenen Aluminiumplatte, d.h. eine Platte ohne Einschränkungen. Mit $\alpha=2{,}4\cdot10^{-5}\,\mathrm{K^{-1}}$ und $\Delta T=50\,\mathrm K$ Der Durchmesser wächst um $2{,}4\cdot10^{-5}\cdot20\cdot50\,\mathrm{mm}=0{,}024\,\mathrm{mm}$. Alle Entfernungen zwischen den Punkten auf dem Rand werden mit demselben Faktor $1+\varepsilon$ multipliziert, so dass der Abstand zwischen zwei diametral entgegengesetzten Punkten steigt und das Loch breiter wird. Wir können uns vorstellen, das Loch mit einer Scheibe aus demselben Material zu füllen und das freie Expansionsmodell auf die Scheibe aufzutragen, da die Kante der Scheibe mit dem Rand des Lochs zusammenfällt.

Aus dem gleichen Grund hält das Loch seine Form. Ein elliptisches Loch bleibt eine Ellipse mit den gleichen Proportionen. Wenn die Platte erwärmt wird, geht ein Drehpunkt, der kaum in das Loch passen würde, leichter durch.
:::

:::osservazione{#direzioni-distinte titolo="Unterschiedliche Änderungen in zwei Richtungen"}
Der Faktor $2$ in der Flächenerweiterung gilt, wenn die relativen Veränderungen in beiden Richtungen gleich sind. In einem **Kristall** sind die Atome in regelmäßigen Reihen angeordnet, und in einigen Kristallen unterscheidet sich die Ausdehnung entlang verschiedener Richtungen. Wenn ein Rechteck, das mit zwei Richtungen in einem Kristall ausgerichtet ist, um einen Bruchteil $\varepsilon_x$ entlang einer Seite und $\varepsilon_y$ entlang der anderen wächst, ändert sich sein Bereich nach
$$
\dfrac{\Delta A}{A_0}=(1+\varepsilon_x)(1+\varepsilon_y)-1
=\varepsilon_x+\varepsilon_y+\varepsilon_x\varepsilon_y .
$$
Für $\varepsilon_x=0{,}002$ und $\varepsilon_y=0{,}001$ Das Ergebnis ist $1{,}002\cdot1{,}001-1=0{,}003002$. Bei der ersten Bestellung erhält man $\varepsilon_x+\varepsilon_y=0{,}003$, also $0{,}3\%$. Der Unterschied zwischen den beiden Ergebnissen ist das Produkt der zwei kleinen relativen Verlängerungen, $0{,}002\cdot0{,}001=0{,}000002$.

Wenn eine Richtung eingeschränkt wäre, auf eine feste Länge zu bleiben, wäre ihr Beitrag gleich Null. Zum Beispiel ändert ein rechteckiger Block, der sich nur um den Bruchteil $\varepsilon$ in eine Richtung ausdehnt, mit den anderen beiden fixiert, sein Volumen um den Bruchteil $\varepsilon$. Daher werden die Belastungen, die die Einschränkungen erlauben, verwendet und, wenn die Richtungen abweichen, wird jede Seite getrennt betrachtet.
:::

## Flüssigkeiten und scheinbare Ausdehnung

:::osservazione{#apparente titolo="Auch das Gefäß dehnt sich aus"}
Eine Flüssigkeit nimmt die Form ihres Behälters an, so dass für eine Flüssigkeit nur die Volumenänderung untersucht wird und der Volumenausdehnungskoeffizient $\beta$ verwendet wird. Bei konstantem Druck und über einen Intervall, in dem $\beta$ ungefähr konstant ist, beträgt das Modell $\Delta V\simeq\beta V_0\Delta T$. **Druck** ist die Kraft, die die Flüssigkeit für jede Oberflächeneinheit erleidet, und hier bleibt die atmosphärische Kraft.

Der Container hat ein **Zeichen**, das ist eine Gerade an seiner Wand, und die **Kapazität bis zur Marke** ist das interne Volumen unterhalb dieser Linie. Angenommen, die Flüssigkeit füllt zunächst ein Volumen $V_0$ bis zur Marke und dass Behälter und Flüssigkeit die gleiche Temperaturänderung durchlaufen. Die Flüssigkeit steigt um $\beta_{\mathrm{liq}}V_0\Delta T$. Der Container erweitert sich auch, so dass sich die Kapazität bis zur Marke auch ändert, um $\beta_{\mathrm{rec}}V_0\Delta T$. Die "liq" und "Rec" -Pedale sind für Flüssigkeit und Behälter. Ist der Behälter frei zu erweitern, wird der Unterschied zwischen dem flüssigen Volumen und der Kapazität bis zur Marke, ausgedrückt als Volumen in erster Ordnung, als **scheinliche Ausdehnung** bezeichnet:
$$
\Delta V_{\mathrm{app}}\simeq
(\beta_{\mathrm{liq}}-\beta_{\mathrm{rec}})V_0\Delta T.
$$
Wir subtrahieren die Änderungen, weil sich die Referenzebene im Container verschiebt. Der Unterschied $\beta_{\mathrm{liq}}-\beta_{\mathrm{rec}}$ wird als scheinbarer Koeffizient $\beta_{\mathrm{app}}$ bezeichnet. Für einen isotropen Behälter mit linearem Koeffizienten $\alpha_{\mathrm{rec}}$ haben wir $\beta_{\mathrm{rec}}\simeq3\alpha_{\mathrm{rec}}$.

Sind die beiden Koeffizienten gleich, bleibt der angegebene Wert gleich, obwohl sich die Volumina geändert haben. Wenn $\beta_{\mathrm{rec}}$ größer als $\beta_{\mathrm{liq}}$ ist, fällt der Flüssigkeitsstand unter die Marke. In einem flüssigen Thermometer $\beta_{\mathrm{liq}}$ ist größer als $\beta_{\mathrm{rec}}$, so dass die scheinbare Ausdehnung positiv ist und die Säule steigt, wenn das Thermometer erwärmt wird.
:::

:::esempio{titolo="Eine Flüssigkeit in einem Messgefäß"}
Für $V_0=200\,\mathrm{mL}$, $\Delta T=40\,\mathrm K$, $\beta_{\mathrm{liq}}=7\cdot10^{-4}\,\mathrm{K^{-1}}$ und $\beta_{\mathrm{rec}}=3\cdot10^{-5}\,\mathrm{K^{-1}}$ berechnen wir die beiden Änderungen und deren Differenz.
$$
\begin{aligned}
\Delta V_{\mathrm{liq}}&\simeq(7\cdot10^{-4})\cdot200\cdot40\,\mathrm{mL}=5{,}6\,\mathrm{mL}\\[6pt]
\Delta V_{\mathrm{rec}}&\simeq(3\cdot10^{-5})\cdot200\cdot40\,\mathrm{mL}=0{,}24\,\mathrm{mL}\\[6pt]
\Delta V_{\mathrm{app}}&\simeq(5{,}6-0{,}24)\,\mathrm{mL}=5{,}36\,\mathrm{mL}.
\end{aligned}
$$
Die Flüssigkeit erweitert sich um $5{,}6\,\mathrm{mL}$. Das Behältnis erweitert sich um $0{,}24\,\mathrm{mL}$ bis zum ursprünglichen Zeichen. Die beobachtete Differenz beträgt daher $5{,}36\,\mathrm{mL}$. Die Grafik zeigt die wahre Veränderung der Flüssigkeit, die Containeränderung und die scheinbare Veränderung als drei Geraden durch den Ursprung mit verschiedenen Steigungen. A $40\,\mathrm K$ das vertikale Segment zwischen dem Punkt der Flüssigkeit und dem Punkt des Behälters misst die scheinbare Ausdehnung.

::grafico{f="0.14*x;0.006*x;0.134*x" punti="40,5.6,pieno;40,0.24,pieno" segmenti="40,0.24,40,5.6" xmin=0 xmax=48 ymin=-1.05 ymax=7 nomi=",ΔV (mL)" etichette="42,-.85,ΔT (K)" legenda="\mathrm{liquido};\mathrm{recipiente};\mathrm{apparente}" titolo="Bei 40 K betragen die Volumenänderungen 5,6 mL für die Flüssigkeit und 0,24 mL für das Gefäß. Die Kurve der scheinbaren Ausdehnung zeigt die Differenz."}
:::

:::esempio{#trabocco titolo="Wenn die Flüssigkeit den Rand erreicht"}
Ein Behälter hat eine Ausgangskapazität von $102\,\mathrm{mL}$ bis zum **rim**, das bis zu seiner oberen Kante liegt und $100\,\mathrm{mL}$ Flüssigkeit enthält. Es gibt also $2\,\mathrm{mL}$ Freiräume. Nach einer Erwärmung von $40\,\mathrm K$ wächst die Kapazität um $0{,}40\,\mathrm{mL}$ und wird $102{,}40\,\mathrm{mL}$. Die Flüssigkeit würde um $3{,}60\,\mathrm{mL}$ wachsen, also würde sie bei dieser Temperatur $103{,}60\,\mathrm{mL}$ einnehmen, wenn alles im Behälter bleibt. Das Volumen, das **Überlauf**, das heißt, das aus dem Rand kommt, bezogen auf die Endtemperatur, also gilt $103{,}60-102{,}40=1{,}20\,\mathrm{mL}$.

Die beiden Volumen werden direkt bei der Endtemperatur verglichen, da die Ausgangskapazität bis zur Felge und das Ausgangsvolumen der Flüssigkeit sich unterscheiden. Die gleiche Berechnung kann von der anfänglichen Kapazitätsreserven von $2\,\mathrm{mL}$ ausgehen. Um den Rand zu erreichen, muss die Flüssigkeit den Raum und weitere $0{,}40\,\mathrm{mL}$ Produkte aus der Erweiterung des Behälters, d. h. $2{,}40\,\mathrm{mL}$ in allen. Von den $3{,}60\,\mathrm{mL}$ freien Flüssigkeitswachstum bleiben $3{,}60-2{,}40=1{,}20\,\mathrm{mL}$ über den Rand hinaus. Die Geraden des Diagramms steigen um $0{,}09$ und $0{,}01\,\mathrm{mL}$ pro Kelvin, dann treffen sie sich nach $\dfrac{2}{0{,}09-0{,}01}=25\,\mathrm K$, bei $102{,}25\,\mathrm{mL}$, und dann fließt die Flüssigkeit über.
::grafico{f="100+0.09*x;102+0.01*x" xmin=0 xmax=46 ymin=99 ymax=105 punti="25,102.25,pieno;40,103.6,pieno;40,102.4,pieno" segmenti="40,102.4,40,103.6" nomi="ΔT (K),V (mL)" legenda="\text{Flüssigkeit ohne Verluste};\text{Fassungsvermögen bis zum Rand}" titolo="Am ersten Schnittpunkt erreicht die Flüssigkeit den Rand. Bei 40 K beträgt der senkrechte Abstand 1,20 mL"}
:::

:::attenzione{#acqua-anomala titolo="Das Intervall zwischen 0 und 4 °C"}
Bei atmosphärischem Druck schrumpft flüssiges Wasser, wenn es von $0\,{}^\circ\mathrm C$ auf etwa $4\,{}^\circ\mathrm C$ erwärmt wird, also sein Volumen sinkt. Die **Dichte**ist die Masse, geteilt durch Volumen, $\rho=\dfrac mV$ (der griechische Buchstabe $\rho$ lautet*rho*). Da die Masse konstant bleibt und das Volumen abnimmt, steigt die Dichte. Über $4\,{}^\circ\mathrm C$ Wasser dehnt sich aus und die Dichte nimmt mit steigender Temperatur wieder ab. Bei etwa $4\,{}^\circ\mathrm C$ ist das Volumen einer festen Wassermasse daher auf seinem Minimum und die Dichte auf ihrem Maximum. Ein einzelner positiver Konstantenkoeffizient kann nicht beide Bereiche beschreiben.
:::

:::osservazione{#modello-acqua titolo="Das passende Intervall für einen Koeffizienten wählen"}
Bei flüssigem Wasser bei atmosphärischem Druck sinkt das Volumen von $1$ auf $3\,{}^\circ\mathrm C$, so dass ein über dieses Intervall geschätzter Koeffizient negativ ist. Von $5$ auf $8\,{}^\circ\mathrm C$ steigt das Volumen und der geschätzte Koeffizient ist positiv. Die Messung nur der Endpunkte eines Intervalls, das $4\,{}^\circ\mathrm C$ überschreitet, gibt die Gesamtänderung. So ist beispielsweise das Volumen bei $2\,{}^\circ\mathrm C$ und das bei $6\,{}^\circ\mathrm C$ fast gleich, obwohl zwischen den beiden Temperaturen das Volumen zuerst sinkt und dann wieder steigt. Eine Zwischenmessung bei $4\,{}^\circ\mathrm C$ zeigt stattdessen die Umkehrung. Im Diagramm hat die vertikale Achse keine numerische Skala. Die Kurve fällt bei $4\,{}^\circ\mathrm C$ auf ihr Minimum und steigt dann wieder an, und die beiden Steigungen zeigen nur, wie sich das Vorzeichen der Volumenänderung unterscheidet.
::grafico{assi=0 unicolore=1 curve="t,(t-4)^2/5+1.1,0,8" xmin=-1 xmax=9 ymin=0 ymax=6 vettori="0,0.6,8.7,0.6,;0,0.6,0,5.4," punti="4,1.1,pieno" segmenti="4,.6,4,1.1" etichette="4.1,.34,4 °C;5.35,.33,temperatura;0.17,5.2,volume" titolo="Qualitativer Verlauf des Volumens einer festen Masse flüssigen Wassers bei Atmosphärendruck"}
:::
