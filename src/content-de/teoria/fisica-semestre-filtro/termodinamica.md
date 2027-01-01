---
titolo: "Temperatur, Wärme und Thermodynamik"
sommario: "Zustandsgrößen und ideale Gase, Kalorimetrie, Wärmeübertragung, Arbeit, reversible und irreversible Prozesse, Carnot-Maschinen und Entropie."
---

## Systeme, Gleichgewicht und Temperatur

:::definizione{#stato-termico titolo="System und Zustandsgrößen"}
Die Thermodynamik untersucht den Energieaustausch eines Körpers mit seiner Umgebung. Den betrachteten Körper, etwa ein in einem Zylinder eingeschlossenes Gas, nennt man **System**. Alles Übrige bildet die **Umgebung**. Je nachdem, was ein System mit der Umgebung austauscht, unterscheidet man drei Arten von Systemen.

- Ein **offenes** System tauscht Materie und Energie aus. Ein lebendiger Organismus ist ein offenes System.
- Ein **geschlossenes System** tauscht Energie und nicht Materie. Ein Beispiel ist ein Gas in einem Zylinder, der durch einen Kolben geschlossen wird.
- Ein **isoliertes** System tauscht weder Materie noch Energie aus. Ein Beispiel ist etwa der Inhalt eines Vakuumkolbens.

Eine Wand, die keine Wärme durchlässt, wird **adiabatic** genannt.

Der **Zustand** eines Systems wird durch einige messbare Größen beschrieben, die als **Zustandsvariablen** bezeichnet werden: Druck $p$, Volumen $V$, Temperatur $T$ und Menge der Substanz $n$, gemessen in Molen. Diese Mengen haben nur dann einen bestimmten Wert, wenn das System im **Equilibrium** ist, d.h. wenn Druck und Temperatur an allen Punkten gleich sind und sich im Laufe der Zeit nicht ändern.

Eine **Zustandsfunktion** ist eine Größe, deren Wert nur vom Zustand des Systems abhängt und nicht von der Art, wie es dort angekommen ist. Interne Energie $U$ und Entropie $S$ sind Zustandsfunktionen. Wärme und Arbeit sind nicht: sie sind Energiemengen, die während eines Prozesses ausgetauscht werden, und ihr Wert hängt davon ab, wie der Prozess stattfindet.
:::

:::osservazione{titolo="Temperaturskalen und Thermometer"}
Zwei Körper in Kontakt tauschen Energie aus, bis sie dieselbe Temperatur erreichen. An diesem Punkt befinden sie sich im **thermalen Gleichgewicht**. Das **Nullte Gesetz** der Thermodynamik besagt, dass, wenn zwei Körper jeweils im thermischen Gleichgewicht mit einem dritten Körper sind, sie im thermischen Gleichgewicht miteinander sind. Das Thermometer, das der dritte Körper ist, basiert darauf. Die Temperatur wird in Grad Celsius oder in Kelvin, der Einheit des Internationalen Systems, gemessen. Die Temperatur in Kelvin wird auch als absolute Temperatur bezeichnet. Die Umwandlung ist:
$$
T\,(\mathrm K)=t\,({}^\circ\mathrm C)+273{,}15.
$$
Eine Temperatur von $15\,{}^\circ\mathrm C$ entspricht $288{,}15\,\mathrm K$. Die beiden Skalen haben Grade von gleicher Größe, so dass eine Temperaturdifferenz den gleichen Wert in beiden Einheiten hat: eine Erhöhung von $15\,{}^\circ\mathrm C$ ist eine Erhöhung von $15\,\mathrm K$. In Formeln mit einem Unterschied $\Delta T$ kann jeder Maßstab verwendet werden. In Formeln, die allein die Temperatur $T$ enthalten, wie z.B. die Gasgesetze, oder ein Verhältnis der Temperaturen, wird immer Kelvin verwendet.
:::

## Ideale Gase und Wärmekapazitäten

:::teorema{#gas-ideale titolo="Zustandsgleichung des idealen Gases"}
Ein **ideales Gas** ist ein Modell, bei dem Moleküle Punkte ohne Volumen sind, die sich nicht gegenseitig anziehen und nur durch Kollidieren interagieren. Echte Gase verhalten sich so, wenn sie nicht dicht sind und weit von der Temperatur entfernt sind, bei der sie flüssig werden. Luft bei Raumtemperatur ist ein ideales Gas zu einer guten Annäherung. Druck, Volumen und Temperatur von $n$ Mol ideales Gas werden durch die **Gleichung des Zustands** verbunden:
$$
pV=nRT,\qquad R\simeq8{,}314\,\mathrm{J\,mol^{-1}K^{-1}}.
$$
Die Konstante $R$ ist für alle Gase gleich. In der Formel ist der Druck absolut, in der Pascha, das Volumen ist in Kubikmetern und die Temperatur in Kelvin. Ein Gasmol mit $0\,{}^\circ\mathrm C$ ($273{,}15\,\mathrm K$) und atmosphärischem Druck ($1{,}013\cdot10^5\,\mathrm{Pa}$) nimmt $V=\dfrac{nRT}{p}=\dfrac{1\cdot8{,}314\cdot273{,}15}{1{,}013\cdot10^5}\simeq0{,}0224\,\mathrm{m^3}=22{,}4\,\mathrm L$.

Wenn die Gasmenge gleich bleibt, hält zwischen zwei Staaten $\dfrac{p_1V_1}{T_1}=\dfrac{p_2V_2}{T_2}$. Es folgen drei Gesetze, eine für jede konstant gehaltene Menge.

- Bei konstantem Temperaturdruck ist umgekehrt proportional zum Volumen (**Boyles Gesetz**). Wenn sich das Volumen halbiert, verdoppelt sich der Druck.
- Bei konstantem Druck ist das Volumen proportional zur absoluten Temperatur (**Charles' Gesetz**).
- Bei konstantem Volumendruck ist proportional zur absoluten Temperatur (**Gay-Lussacs Gesetz**).
:::

:::definizione{titolo="Innere Energie und Freiheitsgrade"}
Die **Innenenergie** $U$ eines Systems ist die Summe der Energie aller Moleküle, d.h. der kinetischen Energie ihrer ungeordneten Bewegung und der potentiellen Energie ihrer Interaktionen. In einem idealen Gas interagieren die Moleküle nicht, so dass die innere Energie nur kinetische Energie ist und allein von der Temperatur abhängt. Wenn die Temperatur von $T_i$ bis $T_f$ reicht, ändert sich die innere Energie um:
$$
\Delta U=nC_V(T_f-T_i)
$$
Die Menge $C_V$ ist die **molare Wärmekapazität bei konstantem Volumen**, d.h. die Energie, die benötigt wird, um die Temperatur eines Mols Gas, das bei festem Volumen gehalten wird, um einen Kelvin zu erhöhen. Sein Wert hängt von der Art des Moleküls ab. Für ein **monatomisches** Gas, wie Helium, $C_V=\dfrac32R$. Für ein **diatomisches** Gas, wie Stickstoff und Sauerstoff, $C_V=\dfrac52R$, weil die Moleküle rotieren und sich bewegen.

Wird das Gas unter konstantem Druck erhitzt, dehnt es sich aus und arbeitet an der Umgebung. Daher ist mehr Energie erforderlich, um den gleichen Temperaturanstieg zu erzielen. Die **molare Wärmekapazität bei konstantem Druck** $C_p$ ist somit größer als $C_V$ und für ein ideales Gas $C_p=C_V+R$ (Mayer's Relation). Das Verhältnis $\gamma=\dfrac{C_p}{C_V}$ ist $\dfrac53$ für ein monatomisches Gas und $\dfrac75$ für ein diatomisches Gas.
:::

## Wärme und kalorimetrische Bilanzen

:::definizione{#calorimetria titolo="Wärmekapazität und spezifische Wärmekapazität"}
Der **Wärme** $Q$ ist die Energie, die von einem wärmeren auf einen kühleren Körper durch die Temperaturdifferenz wechselt. Es wird in Joule gemessen. Durch Konvention ist es positiv, wenn es in das System eintritt und negativ, wenn es geht. Wärme und Temperatur sind unterschiedliche Größen: Temperatur beschreibt den Zustand eines Körpers, Wärme ist Energie im Transit.

Die Wärme, die benötigt wird, um um $\Delta T$ die Temperatur eines Massenkörpers $m$ ohne Änderung des Zustands zu ändern, ist:
$$
Q=mc\Delta T=C\Delta T.
$$
Die **spezifische Wärme** $c$ die Energie, die erforderlich ist, um die Temperatur um ein Kilogramm Substanz um einen Kelvin zu erhöhen. Es wird im $\mathrm{J\,kg^{-1}K^{-1}}$ gemessen. Wasser hat eine sehr hohe spezifische Wärme, $4186\,\mathrm{J\,kg^{-1}K^{-1}}$, so dass es sich erwärmt und langsam abkühlt. **Hitzkapazität** $C=mc$ ist die gleiche Menge, die auf den gesamten Körper bezogen wird. Um $2\,\mathrm{kg}$ Wasser von $20\,{}^\circ\mathrm C$ bis $50\,{}^\circ\mathrm C$ zu erwärmen, sind $Q=2\cdot4186\cdot30\simeq2{,}5\cdot10^5\,\mathrm J$ benötigt.

Wenn mehrere Körper bei unterschiedlichen Temperaturen in einem isolierten Behälter, genannt **Kalorimeter**, in Kontakt gebracht werden, entspricht die Wärme, die von den heißen Körpern aufgegeben wird, der von den kalten absorbiert wird. Die Summe der ausgetauschten Wärmen, jede mit ihrem Zeichen, ist daher Null: $\sum_i m_ic_i(T_f-T_i)=0$. Alle Körper erreichen die gleiche Endtemperatur $T_f$, was die Unbekannte ist. Für einen heißen Körper $T_f-T_i$ ist negativ und für einen kalten Körper ist es positiv.
:::

:::esempio{titolo="Die Endtemperatur als gewichteter Mittelwert"}
In einem isolierten Behälter werden $0{,}20\,\mathrm{kg}$ Wasser bei $60\,{}^\circ\mathrm C$ und $0{,}30\,\mathrm{kg}$ Wasser bei $20\,{}^\circ\mathrm C$ gemischt. Die Summe der ausgetauschten Wärmen ist Null, und die spezifische Wärme $c$ ist die gleiche für die beiden Massen:
$$
0{,}20c(t_f-60)+0{,}30c(t_f-20)=0,
$$
$$
t_f=\dfrac{0{,}20\cdot60+0{,}30\cdot20}{0{,}50}=36\,{}^\circ\mathrm C.
$$
Man teilt sich durch $c$ und isoliert $t_f$. Die Endtemperatur, $36\,{}^\circ\mathrm C$, ist näher an der der größeren Masse. Es ist nicht das Mittel der beiden Temperaturen, die $40\,{}^\circ\mathrm C$ sein würde. Sind die beiden Stoffe unterschiedlich, wird jede Temperatur mit dem Produkt $mc$ des entsprechenden Körpers gewichtet.
:::

## Phasenübergänge und Verdunstung

:::definizione{#calore-latente titolo="Energie bei Koexistenz mehrerer Phasen"}
Ein Stoff geht durch Absorbieren von Wärme vom Feststoff zur Flüssigkeit (Schmelz) und von der Flüssigkeit zum Gas (Verdampfen). Während der Änderung bleibt die Temperatur konstant: die gesamte absorbierte Energie dient dazu, die Moleküle zu trennen und nicht ihre Geschwindigkeit zu erhöhen. Das Schmelzeis bleibt bei $0\,{}^\circ\mathrm C$, bis es geschmolzen ist. Die Wärme, die benötigt wird, um den Zustand einer Masse $m$ zu ändern, ist:
$$
Q=m\ell
$$
Die Menge $\ell$ ist die **Latentwärme**, d.h. die Energie, die benötigt wird, um den Zustand eines Kilogramms Substanz zu ändern. Für Wasser ist die latente Schmelzwärme $3{,}34\cdot10^5\,\mathrm{J/kg}$ und die Verdampfung $2{,}26\cdot10^6\,\mathrm{J/kg}$. Bei umgekehrten Veränderungen, dem Einfrieren und der Kondensation gibt die Substanz die gleiche Wärmemenge auf.

Bei $-30\,{}^\circ\mathrm C$ Eis ins Wasser zu bringen erfordert bei $40\,{}^\circ\mathrm C$ drei Mengen Wärme, die hinzufügen.

1. Die Wärme, um das Eis von $-30\,{}^\circ\mathrm C$ bis $0\,{}^\circ\mathrm C$, $mc_{\mathrm{ghiaccio}}\Delta T$ zu erwärmen.
2. Die Wärme, um das Eis bei $0\,{}^\circ\mathrm C$, $m\ell_f$ zu schmelzen.
3. Die Wärme, um das Wasser von $0\,{}^\circ\mathrm C$ bis $40\,{}^\circ\mathrm C$, $mc_{\mathrm{acqua}}\Delta T$ zu erwärmen.

Im Diagramm der Temperatur gegen Wärme versorgt, sind die Stufen 1 und 3 abfallende Strecken und Stufe 2 ist eine horizontale Strecke.

![Heizkurve für 0,200 kg Eis von weniger als 30 Grad bis 40 Grad Wasser, mit Schmelzplateau](/figure/fisica-semestre-filtro/termodinamica/riscaldamento-it.svg)

Wenn Eis in lauwarmes Wasser gelegt wird, werden vor dem Schreiben des Gleichgewichts zwei Energien verglichen: die eine, die das Wasser in der Kühlung auf $0\,{}^\circ\mathrm C$ und die eine, die benötigt wird, um das ganze Eis zu schmelzen. Ist das erste größer, schmilzt das ganze Eis und die Endtemperatur liegt über $0\,{}^\circ\mathrm C$. Wenn es kleiner ist, schmilzt nur ein Teil des Eises und die Mischung bleibt bei $0\,{}^\circ\mathrm C$.
:::

:::osservazione{titolo="Verdunstung und Energiebilanz des Körpers"}
Die **Verdampfung** ist der Wechsel von Flüssigkeit zu Gas, der bei jeder Temperatur an die Oberfläche der Flüssigkeit erfolgt. **Das Bohren** erfolgt in der gesamten Flüssigkeit mit Bildung von Blasen bei einer genauen Temperatur. Die Verdampfung entfernt Wärme von der restlichen Flüssigkeit und von der Oberfläche, auf der sie liegt. Der menschliche Körper kühlt sich auf diese Weise durch Schweiß ab. Bei Körpertemperatur beträgt die latente Wasserdampfwärme etwa $2{,}4\,\mathrm{kJ/g}$, so dass die Verdampfung von $10\,\mathrm g$ Schweiß dem Körper $10\cdot2{,}4=24\,\mathrm{kJ}$ entgeht. Nur Schweiß, der verdunstet, zählt. Schweiß, der abtropft, kühlt nicht. In sehr feuchter Luft verdunstet Schweiß langsam, und aus diesem Grund ist feuchte Wärme schwerer zu tragen.
:::

## Wärmeübertragung

:::definizione{#trasmissione-calore titolo="Wärmeleitung, Konvektion und Wärmestrahlung"}
Wärme wird auf drei Arten übertragen: Leitung, Konvektion und Strahlung.

In **leitung** durchläuft Wärme ein Material, ohne dass sich das Material bewegt. Die Moleküle des heißen Teils, die schneller sind, kollidieren mit ihren Nachbarn und geben ihnen Energie. Es ist der typische Modus in Feststoffen. Die Leistung $P$, die eine Fläche von $A$ und die Dicke $L$ durchquert, mit ihren beiden Streben bei Temperaturen $T_h$ und $T_c$, wird durch **Fouriers Gesetz** angegeben:
$$
P=\kappa A\dfrac{T_h-T_c}{L}.
$$
Die Leistung ist die Wärme, die in einer Sekunde in Watt übergeht, also in einer Zeit $\Delta t$ die Wärme $Q=P\,\Delta t$ geht. Die Konstante $\kappa$ ist die **thermische Leitfähigkeit** des Materials. Es ist hoch in Metallen, die gute Leiter sind, und niedrig in Luft, Holz und Fett, die Isolatoren sind. Der Wärmeübergang nimmt mit der Fläche und mit der Temperaturdifferenz zu und nimmt mit der Dicke ab. Durch ein Glas mit einer Fläche von $1{,}0\,\mathrm{m^2}$ und einer Dicke von $5{,}0\,\mathrm{mm}$, mit $\kappa=0{,}80\,\mathrm{W\,m^{-1}K^{-1}}$ und einem Unterschied von $10\,\mathrm K$ zwischen den Gesichtern, gehen $0{,}80\cdot1{,}0\cdot\dfrac{10}{0{,}0050}=1600\,\mathrm W$.

Das Gesetz wird auch als $P=\dfrac{T_h-T_c}{R_{\mathrm{th}}}$ geschrieben, wo $R_{\mathrm{th}}=\dfrac{L}{\kappa A}$ der **thermische Widerstand** der Platte ist. Wenn Wärme mehrere Schichten nacheinander durchquert, wie z.B. eine Wand mit einer Isolierplatte, fügen die thermischen Widerstände hinzu. Der größte Temperaturunterschied findet sich über die Schicht mit dem größten Widerstand, das heißt der isolierendsten Schicht.

![Steady-Temperaturprofil durch zwei Schichten in der Reihe, mit einem größeren Fall in die widerstandsfähigste Schicht](/figure/fisica-semestre-filtro/termodinamica/conduzione-it.svg)

In **Konvektion** wird Wärme von einer bewegten Flüssigkeit getragen. Luft in Kontakt mit einem Heizkörper erwärmt sich, wird weniger dicht und steigt, und kalte Luft nimmt seinen Platz. Die Bewegung ist spontan, wie in diesem Fall, oder durch eine Pumpe oder einen Ventilator gezwungen. Durch Zwangskonvektion trägt das Blut Wärme von der Körperinnenseite zur Haut. Die Leistung zwischen einer Oberfläche bei der Temperatur $T_s$ und einer Flüssigkeit bei der Temperatur $T_f$ ist $P=hA(T_s-T_f)$. Der Koeffizient $h$ hängt von der Flüssigkeit und ihrer Geschwindigkeit ab, und deshalb kühlt der Wind ab.
:::

:::teorema{titolo="Netto-Strahlungsaustausch"}
In **Strahlung** wird Wärme von elektromagnetischen Wellen getragen, die sich auch in einem Vakuum fortpflanzen. Es ist die Art, wie die Wärme der Sonne die Erde erreicht. Jeder Körper strahlt Strahlung aus, desto mehr ist es, und absorbiert, dass die Körper um ihn herum ausgestoßen. Ein Körper von $A$ bei Temperatur $T$, in Umgebung bei Temperatur $T_a$, verliert durch Strahlung die Nettoleistung durch das **Stefan-Boltzmann-Gesetz**:
$$
P_{\mathrm{net}}=\varepsilon\sigma A(T^4-T_a^4),
$$
In der Formel $\sigma\simeq5{,}67\cdot10^{-8}\,\mathrm{W\,m^{-2}K^{-4}}$ ist eine universelle Konstante und die Temperaturen sind in Kelvin. Der **Emissivität** $\varepsilon$ ist eine Zahl zwischen 0 und 1, die von der Oberfläche abhängt. Es ist fast 1 für eine dunkelmatte Oberfläche, und auch für die menschliche Haut, und fast 0 für eine glänzende Oberfläche. Der Begriff $T^4$ ist die Strahlung, die emittiert wird und der Begriff $T_a^4$ ist die absorbierte. Wenn der Körper heißer als die Umgebung ist, ist die Nettoenergie positiv und der Körper verliert Energie. Wenn es bei der gleichen Temperatur ist, ist die Nettoleistung Null.

![Netto-Strahlleistung einer Fläche von einem Quadratmeter und Emissivität 0,90 in einer Umgebung 293,15 kelvin](/figure/fisica-semestre-filtro/termodinamica/irraggiamento-it.svg)

Die abgegebene Leistung hängt von der vierten Leistung der absoluten Temperatur ab. Bei doppelter Temperatur ist es $2^4=16$ mal größer. Eine Person in Ruhe im Raum gibt die Wärme in der Umgebung in allen Formen zusammen: Strahlung, Konvektion, Leitung und Verdunstung von Schweiß. In einem Saldo wird jeder Beitrag gesondert berechnet.
:::

## Arbeit, Prozesswege und erster Hauptsatz

:::teorema{#primo-principio titolo="Vorzeichenkonvention und Energiebilanz"}
Ein System tauscht Energie mit seiner Umgebung auf zwei Arten, als Wärme $Q$ und als Arbeit $W$. Der **erste Hauptsatz der Thermodynamik** beschreibt die Energieerhaltung. Die Änderung der inneren Energie ist gleich der zugeführten Energie abzüglich der abgegebenen Energie. Bei der hier verwendeten Konvention ist $Q$ positiv, wenn Wärme in das System eindringt und $W$ positiv, wenn das System an der Umgebung arbeitet. Dann:
$$
\Delta U=Q-W.
$$
Ein Gas, das $500\,\mathrm J$ Wärme absorbiert und $200\,\mathrm J$ Arbeit leistet, während es seine innere Energie um $500-200=300\,\mathrm J$ erhöht. Ein Gas, das ohne Wärmeaustausch komprimiert wird, erhält Arbeit, $W$ ist also negativ. Mit $Q=0$ und $W=-200\,\mathrm J$ hat man $\Delta U=0-(-200)=+200\,\mathrm J$: Das Gas erwärmt sich. Einige Texte verwenden die entgegengesetzte Konvention für die Arbeit und schreiben $\Delta U=Q+W$, mit $W$ positiv, wenn das System empfangen.

Ein Gas funktioniert, wenn es Volumen ändert. Wenn es erweitert, drückt es den Kolben und die Arbeit positiv ist, wenn es komprimiert wird, ist die Arbeit negativ. Bei konstantem Druck $W=p\,\Delta V$. Ändert sich der Druck, ist die Arbeit das Integral:
$$
W=\int_{V_i}^{V_f}p_{\mathrm{ext}}\,dV.
$$
Wenn der Prozess langsam ist, ist der äußere Druck in jedem Augenblick gleich dem des Gases. In einem Graphen mit Volumen auf der horizontalen Achse und Druck auf der vertikalen Achse, die $p$-$V$ Ebene genannt wird, ist die Arbeit der Bereich unter der Kurve, die den Prozess darstellt. Mit Druck in kPa und Volumen in Litern gibt das Produkt direkt Joule, weil $1\,\mathrm{kPa}\cdot1\,\mathrm L=10^3\,\mathrm{Pa}\cdot10^{-3}\,\mathrm{m^3}=1\,\mathrm J$.

![Zwei mechanisch reversible Strecken zwischen den gleichen Zustände: Hochdruck- oder Niederdruckerweiterung und verschiedene Arbeitsbereiche](/figure/fisica-semestre-filtro/termodinamica/lavoro-it.svg)

Die Abbildung zeigt, dass die Arbeit vom Pfad abhängt. Das Gas geht von Zustand A zu Zustand B, mit einem Volumenanstieg von $2\,\mathrm L$, in zweierlei Hinsicht. Wenn es sich bei einem Druck von $300\,\mathrm{kPa}$ ausdehnt, dann macht es $300\cdot2=600\,\mathrm J$. Wenn es bei $100\,\mathrm{kPa}$ expandiert, dann ist es $100\cdot2=200\,\mathrm J$. Die innere Energie ist eine Zustandsfunktion, $\Delta U$ also ist in beiden Fällen gleich. Durch das erste Gesetz, $Q=\Delta U+W$, unterscheidet sich auch die Wärme zwischen den beiden Wegen, durch $400\,\mathrm J$.
:::

## Typische Zustandsänderungen und Reversibilität

:::definizione{titolo="Quasistatische und reversible Prozesse"}
Ein Prozess ist **reversibel**, wenn er so langsam stattfindet, dass das System in jedem Augenblick, ohne Reibung, im Gleichgewicht bleibt und rückwärts zurückverfolgt werden kann, um System und Umgebung genau wieder in den Ausgangszustand zurückzubringen. Es ist ein idealer Fall mit Einschränkungen. Reale Prozesse sind **unreversibel**: Sie finden in einer endlichen Zeit, mit Reibung oder mit Wärme zwischen Körpern bei verschiedenen Temperaturen. Nur ein reversibler Prozess wird durch eine Kurve in der $p$-$V$ Ebene dargestellt, da nur in ihr Druck und Volumen in jedem Augenblick definiert sind.

**Freie Expansion** ist ein Beispiel für einen irreversiblen Prozess. Ein ideales Gas nimmt die Hälfte eines isolierten Behälters ein, und die andere Hälfte ist leer. Die Trennwand wird entfernt und das Gas nimmt den gesamten Behälter ein. Das Gas drückt nichts, also $W=0$. Der Behälter ist isoliert, also $Q=0$. Nach dem ersten Gesetz $\Delta U=0$ und in einem idealen Gas bedeutet dies, dass die Temperatur nicht ändert. Das Gas kehrt nicht allein in die erste Hälfte zurück.
:::

:::osservazione{#trasformazioni titolo="Vier Zustandsänderungen des idealen Gases"}
Die einfachsten Prozesse eines idealen Gases sind vier. In jedem bleibt eine Menge konstant, oder es gibt keinen Wärmeaustausch. Der Name gibt an, was konstant bleibt: Volumen im **isochorischen** Prozess, Druck im **isobarischen**, Temperatur im **isothermischen**. Im **adiabatic**-Verfahren ist die Wärmetauscher-Leistung gleich Null.

| Verfahren | Einschränkungen | Haushaltsplan und Bericht |
| --- | --- | --- |
| Isochor | Konstantes Volumen | $W=0$, $Q=\Delta U=nC_V\Delta T$ |
| mechanisch reversibles Isobar | konstanter Druck | $W=p\Delta V=nR\Delta T$, $Q=nC_p\Delta T$ |
| reversibles Isotherm | Temperatur konstant | $\Delta U=0$, $W=Q=nRT\ln\dfrac{V_f}{V_i}$ |
| Adiabatico | Wärme frei | $Q=0$, $\Delta U=-W$ |

Die Tabelle wird reihenweise mit dem ersten Gesetz gelesen.

- Im isochorischen Prozess ändert sich das Volumen nicht, so dass die Arbeit Null ist und die gesamte Wärmeaufnahme die innere Energie erhöht.
- Im isobarischen Prozess tauscht das Gas sowohl Arbeit als auch Wärme aus.
- Im isothermen Prozess ändert sich die Temperatur nicht, so dass $\Delta U=0$ und alle absorbierten Wärme wird Arbeit. Der Logarithmus stammt aus dem Integral von $p=\dfrac{nRT}{V}$.
- Im adiabatischen Prozess gibt es keine Wärme, so dass die Arbeit auf Kosten der inneren Energie durchgeführt wird. Ein Gas, das sich adiabatikisch ausdehnt, kühlt ab, und ein Gas, das komprimiert wird, erwärmt sich.

Für einen reversiblen adiabatischen Prozess halten sich auch die folgenden Beziehungen, in denen das Verhältnis $\gamma=\dfrac{C_p}{C_V}$ erscheint:
$$
TV^{\gamma-1}=\text{konstant},\qquad pV^\gamma=\text{konstant}.
$$
Die Arbeit in einem reversiblen adiabatischen Prozess ist $W=\dfrac{p_iV_i-p_fV_f}{\gamma-1}$. In der $p$-$V$ Ebene fällt der Adiabat steiler als der Isotherme ab dem gleichen Punkt. In einer adiabatischen Ausdehnung ist neben dem Volumenanstieg die Temperatur rückläufig und der Druck sinkt aus beiden Gründen. Diese Formeln halten für reversible adiabatische Prozesse. Sie halten nicht für freie Expansion, die adiabatische und irreversible.

![Isobara, Isotherm und monoatomische reversible Adiabatika, die durch denselben Ausgangszustand hindurchgehen](/figure/fisica-semestre-filtro/termodinamica/trasformazioni-it.svg)
:::

## Zweiter Hauptsatz, Kreisprozesse und Maschinen

:::teorema{#secondo-principio titolo="Ablaufrichtung von Prozessen und zyklisch arbeitende Maschinen"}
Das erste Gesetz besagt, dass Energie konserviert wird. Es heißt nicht, in welcher Richtung Prozesse stattfinden. Ein heißer Kaffee in einem Raum kühlt ab und erwärmt sich nicht allein, obwohl Energie in beiden Fällen konserviert werden würde. Das **zweite Gesetz der Thermodynamik** legt die Richtung fest. Es hat zwei gleichwertige Aussagen.

- **Clausius-Statement.** Wärme geht nicht spontan von einem kalten Körper zu einem heißen über. Es zu passieren erfordert Arbeit, und das ist, was ein Kühlschrank tut.
- **Kelvin-Plancks Bericht.** Keine zyklische Maschine verwandelt die gesamte Wärme, die sie aus einer einzigen Quelle holt, in Arbeit. Ein Teil der Wärme wird immer einer kälteren Quelle zugeführt.

Eine **thermische Maschine** ist eine Vorrichtung, die Wärme in Arbeit verwandelt, indem sie einen **Zyklus** wiederholt, d. h. eine Reihe von Transformationen, die das System wieder in den ursprünglichen Zustand bringen. Ein Benzinmotor ist ein Wärmekraftmaschine. Am Ende jedes Zyklus ist die innere Energie wieder auf ihren Anfangswert zurückgekehrt, also $\Delta U=0$ und die geleistete Arbeit entspricht der Nettowärmeaufnahme. In der $p$-$V$ Ebene ist ein Zyklus eine geschlossene Kurve und die Arbeit ist der eingeschlossene Bereich, positiv, wenn der Zyklus im Uhrzeigersinn durchquert wird.

In jedem Zyklus absorbiert der Motor Wärme $Q_h$ von einer heißen Quelle, wandelt einen Teil davon in Arbeit $W$ und gibt den Rest, $Q_c$, zu einer kalten Quelle auf. Die **Wirkung** $\eta$ ist der Anteil der absorbierten Wärme, der zur Arbeit wird:
$$
W=Q_h-Q_c,\qquad \eta=\dfrac{W}{Q_h}=1-\dfrac{Q_c}{Q_h}.
$$
In den Formeln $Q_h$ und $Q_c$ werden beide als positive Zahlen betrachtet. Eine Maschine, die in jedem Zyklus $1000\,\mathrm J$ absorbiert und $700\,\mathrm J$ ablöst, hat eine Leistung von $300\,\mathrm J$ und $\dfrac{300}{1000}=0{,}30$, das sind 30%. Nach dem zweiten Gesetz $Q_c$ ist nie Null, so dass der Wirkungsgrad immer weniger als 1.
:::

:::teorema{titolo="Carnot-Prozess und Leistungszahlen von Kältemaschinen"}
Der **Carnot-Zyklus** ist der ideale Zyklus, der den maximal möglichen Wirkungsgrad zwischen zwei Quellen bei Temperaturen $T_h$ und $T_c$ gibt. Es besteht aus vier reversiblen Prozessen eines Gases.

1. Eine isotherme Ausdehnung bei Temperatur $T_h$, in der das Gas Wärme $Q_h$ absorbiert.
2. Eine adiabatische Ausdehnung, bei der das Gas von $T_h$ auf $T_c$ abkühlt.
3. Eine isotherme Kompression bei Temperatur $T_c$, bei der das Gas Wärme $Q_c$ abgibt.
4. Eine adiabatische Kompression, in der das Gas von $T_c$ auf $T_h$ erwärmt und in den Anfangszustand zurückgeht.

![Carnot-Zyklus eines einatomigen Gases mit zwei Isothermen bei Temperatur im Verhältnis zwei zu eins und zwei reversiblen Adiabaten](/figure/fisica-semestre-filtro/termodinamica/carnot-it.svg)

In diesem Zyklus sind die ausgetauschten Wärmen im gleichen Verhältnis wie die absoluten Temperaturen der Quellen, $\dfrac{Q_c}{Q_h}=\dfrac{T_c}{T_h}$. Der Wirkungsgrad ist daher:
$$
\eta_C=1-\dfrac{T_c}{T_h}.
$$
Die Temperaturen sind in Kelvin. Die **Carnot-Theorem** Es heißt, dass keine Maschine, die zwischen denselben Temperaturen arbeitet, einen höheren Wirkungsgrad hat. Zwischen einer Quelle bei $500\,\mathrm K$ und einer Quelle bei $300\,\mathrm K$ beträgt der maximale Wirkungsgrad $1-\dfrac{300}{500}=0{,}40$. Ein echter Motor zwischen den gleichen Temperaturen ist weniger effizient, weil Reibung und andere Unwiderruflichkeiten. Der maximale Wirkungsgrad steigt, wenn der Unterschied zwischen den beiden Temperaturen steigt.

Ein **Kühlschrank** ist eine Wärmemaschine, die umgekehrt arbeitet. Es erhält Arbeit $W_{\mathrm{in}}$, entfernt Wärme $Q_c$ von der kalten Quelle, das heißt, die Innenseite des Kühlschranks, und gibt Wärme $Q_h=Q_c+W_{\mathrm{in}}$ an die heiße Quelle, das heißt, den Raum. Seine Wirksamkeit wird gemessen an dem **Leistungskoeffizienten**, $\mathrm{COP}_R=\dfrac{Q_c}{W_{\mathrm{in}}}$, das ist die Wärme entfernt pro Joule der Arbeit ausgegeben. Eine **Heizpumpe** ist dieselbe Heizmaschine, die zum Heizen verwendet wird, und ihr Koeffizient ist $\mathrm{COP}_H=\dfrac{Q_h}{W_{\mathrm{in}}}=\mathrm{COP}_R+1$. Diese Koeffizienten sind im Allgemeinen größer als 1, weil die Maschine Wärme bewegt, die bereits existiert und nicht produziert. Der maximale Wert für einen Kühlschrank, erreicht mit einem Carnot Zyklus, ist $\dfrac{T_c}{T_h-T_c}$.
:::

## Entropie und Irreversibilität

:::definizione{#entropia titolo="Entropieänderung zwischen zwei Zuständen"}
**Entropie** $S$ ist die Größe, die es ermöglicht, das zweite Prinzip mit einer Zahl auszudrücken. Es ist eine Zustandsfunktion und wird im $\mathrm{J\,K^{-1}}$ gemessen. Wenn ein System bei Temperatur $T$ eine kleine Menge Wärme reversibel absorbiert, steigt seine Entropie durch diese Wärme geteilt durch die Temperatur. Für einen Prozess zwischen zwei Zuständen ist die Änderung:
$$
\Delta S=\int_i^f\dfrac{\delta Q_{\mathrm{rev}}}{T}.
$$
Entropie ist eine Zustandsfunktion, daher hängt ihre Veränderung nur von den Anfangs- und Endzuständen ab. Für einen irreversiblen Prozess wird er entlang eines reversiblen Prozesses zwischen den beiden gleichen Zuständen berechnet. Es gibt vier häufige Fälle.

- **Wärmeaustausch bei konstanter Temperatur.** Ein Körper, der Wärme $Q$ absorbiert, wobei die Temperatur $T$ beträgt $\Delta S=\dfrac{Q}{T}$. Wenn es auf Wärme verzichtet, ist $Q$ negativ und Entropie sinkt.
- **Zustandsänderung.** Die Temperatur ist konstant, also zum Schmelzen $\Delta S=\dfrac{m\ell_f}{T_0}$. Ein Kilogramm Eis, das bei $273\,\mathrm K$ schmelzt, erhöht seine Entropie um $\dfrac{3{,}34\cdot10^5}{273}\simeq1220\,\mathrm{J\,K^{-1}}$.
- **Beheizung eines Körpers.** Die Temperatur ändert sich während des Austausches, so dass $\dfrac{mc\,dT}{T}$ integriert ist und man $\Delta S=mc\ln\left(\dfrac{T_f}{T_i}\right)$ erhält.
- **Idealgas.** Entropie ändert sich sowohl mit der Temperatur als auch mit dem Volumen:
$$
\Delta S=nC_V\ln\dfrac{T_f}{T_i}+nR\ln\dfrac{V_f}{V_i}.
$$
In allen Formeln sind die Temperaturen in Kelvin. In der freien Ausdehnung eines idealen Gases ändert sich die Temperatur nicht und das Volumen steigt, also $\Delta S=nR\ln\left(\dfrac{V_f}{V_i}\right)>0$. Die Entropie des Gases nimmt zu, obwohl das Gas keine Wärme ausgetauscht hat, weil der Prozess irreversibel ist.
:::

:::teorema{titolo="Gesamtentropie und statistische Interpretation"}
Das zweite Gesetz ist in der Entropie wie folgt angegeben. In jedem Prozess nimmt die Gesamtentropie, d.h. die Summe der Entropie des Systems und der Umgebung, nicht ab:
$$
\Delta S_{\mathrm{tot}}=\Delta S_{\mathrm{sist}}+\Delta S_{\mathrm{amb}}\ge0.
$$
Die Gesamtentropie bleibt in reversiblen Prozessen konstant und steigt in irreversiblen, d.h. in allen realen Prozessen. Die Entropie eines einzelnen Teils kann abnehmen, sofern der Rest mehr zunimmt. Das Einfrieren von Wasser in einem Gefrierschrank verliert Entropie, und der Raum, der Wärme aus dem Gefrierschrank erhält, gewinnt mehr.

Ein Beispiel zeigt die Verbindung mit der Clausius-Anweisung. Eine Wärme von $2000\,\mathrm J$ geht von einem Körper bei $400\,\mathrm K$ auf einen Körper bei $250\,\mathrm K$ über. Der heiße Körper verliert Entropie, $\Delta S_h=\dfrac{-2000}{400}=-5\,\mathrm{J\,K^{-1}}$. Der kalte Körper gewinnt es, $\Delta S_c=\dfrac{+2000}{250}=+8\,\mathrm{J\,K^{-1}}$. Die Gesamtsumme ist $+3\,\mathrm{J\,K^{-1}}$, positiv, so dass die Übertragung spontan erfolgt. Der entgegengesetzte Übergang vom kalten Körper zum heißen würde $-3\,\mathrm{J\,K^{-1}}$ geben und tritt nicht allein auf.

![Entropieänderung der heißen und kalten Tanks und Gesamtanstieg für 2000 Joule von 400 auf 250 Kelvin](/figure/fisica-semestre-filtro/termodinamica/entropia-it.svg)

Entropie hat auch eine mikroskopische Bedeutung. Ein und derselbe Zustand des Gases, mit einem gegebenen Druck und einer bestimmten Temperatur, entspricht einer sehr großen Anzahl verschiedener Anordnungen der einzelnen Moleküle, genannt **Mikrozustände**. Die **Formel von Boltzmann** bindet Entropie an die Zahl $\Omega$ Mikrostate: $S=k_B\ln\Omega$, mit $k_B=1{,}38\cdot10^{-23}\,\mathrm{J\,K^{-1}}$. Ein Zustand mit mehr Mikrozuständen ist wahrscheinlicher und hat eine höhere Entropie. Ein Gas, das frei ist, einen ganzen Container zu besetzen, hat viel mehr Möglichkeiten, sich selbst zu arrangieren, als ein in der Hälfte gesammeltes Gas, und aus diesem Grund erweitert es sich und sammelt sich nicht allein. Die Zunahme der Entropie ist daher der Übergang zu den wahrscheinlichsten Zuständen.
:::
