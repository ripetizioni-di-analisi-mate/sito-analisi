---
titolo: "Zweiter Hauptsatz, Wärmekraftmaschinen und Entropie"
sommario: "Wie begrenzt der zweite Hauptsatz die Umwandlung von Wärme in Arbeit? Warum bestimmt der Carnot-Prozess den maximalen Wirkungsgrad zwischen zwei Temperaturen und wie lässt sich die Irreversibilität von Zustandsänderungen mit der Entropie erfassen?"
---

## Reversible und irreversible Zustandsänderungen

:::definizione{#serbatoio-termico titolo="Wärmebehälter"}
Ein **Wärmereservoir** (auch Wärmequelle) ist ein System mit so großer Wärmekapazität, dass der Wärmeaustausch mit anderen Körpern seine Temperatur kaum verändert. Zur Beschreibung eines Reservoirs genügt daher eine einzige Größe, seine konstante Temperatur $T$. Die Atmosphäre, ein See oder ein auf konstanter Temperatur gehaltener Kraftwerkskessel lassen sich näherungsweise als Wärmereservoirs betrachten. Zur Beschreibung einer Wärmekraftmaschine gibt man an, mit welchen Reservoirs sie Wärme austauscht.
:::

:::definizione{#trasformazione-reversibile titolo="Reversible Verarbeitung"}
Eine Transformation eines Systems ist **reversible**, wenn sie in umgekehrter Richtung verlaufen kann, indem sie sowohl das System als auch die Umgebung, mit der sie interagiert, in den ursprünglichen Zustand zurückführt. Eine reversible Transformation ist fast statisch, d.h. aus Gleichgewichtszustanden, und ohne zerstreuende Wirkung. Außerdem wird Wärme darin nur zwischen Körpern ausgetauscht, deren Temperaturen sich durch eine unendliche Menge unterscheiden.

Reale Prozesse sind **unreversibel**. Typische Ursachen sind Reibung, Wärmeaustausch zwischen Körpern bei unterschiedlichen Temperaturen, die freie Ausdehnung eines Gases in Vakuum und das Mischen verschiedener Stoffe. Eine reversible Transformation ist daher ein ideales Modell; sie dient als Vergleichsbegriff, denn wie Carnots Theorie zeigt, hat eine reversible Maschine die maximale Leistung zwischen zwei zugeteilten Tanks.
:::

:::richiamo{titolo="Erster Hauptsatz der Thermodynamik"}
Für ein geschlossenes System, das von einem Zustand $A$ in einen Zustand $B$ wechselt, gilt $\Delta U = Q - L$, wobei $Q$ die Wärme vom System absorbiert und $L$ die Arbeit des Systems. In einem Zyklus fällt der Endzustand mit dem Anfangszustand zusammen, also $\Delta U = 0$ und $L = Q$. Siehe das Thema über der erste Hauptsatz der Thermodynamik.
:::

## Wärmekraftmaschinen und Wirkungsgrad

:::definizione{#macchina-termica titolo="Wärmekraftmaschine"}
Eine **Wärmemaschine** ist ein System, das eine zyklische Transformation durchführt, Wärme aus einem oder mehreren Tanks absorbiert, einen Teil davon an andere Tanks abführt und eine positive Arbeit bewirkt. Wir bezeichnen mit $Q_{\text{zu}} > 0$ die Summe der in einem Zyklus absorbierten Wärmemengen und mit $Q_{\text{ab}} > 0$ die Summe der Beträge der freigesetzten Wärmemengen. Da $L = Q$ in einem Zyklus, die Arbeit in einem Zyklus produziert wird
$$
L = Q_{\text{zu}} - Q_{\text{ab}} .
$$
Im einfachsten Fall arbeitet der Motor zwischen zwei Stauseen bei Temperaturen $T_1 > T_2$; dann $Q_1$ und $Q_2$ bezeichnen die Wärmemengen, die mit dem heißen und dem kalten Stauseen ausgetauscht werden, mit dem Zeichen des Übereinkommens des ersten Gesetzes. Für einen Motor $Q_1 > 0$, $Q_2 < 0$ und $L = Q_1 + Q_2 > 0$. Geht die Arbeitsflüssigkeit des Motors durch einen quasistatischen Zyklus, so ist die Arbeit der Bereich, der durch den Zyklus in der $(V, p)$ Ebene eingeschlossen ist, positiv, wenn der Zyklus im Uhrzeigersinn durchquert wird.

::grafico{curve="3+2*cos(t),3+1.5*sin(t),0,6.29" area="3+1.5*sqrt(1-((x-3)/2)^2);3-1.5*sqrt(1-((x-3)/2)^2);1;5" vettori="2.6,4.47,3.4,4.47;3.4,1.53,2.6,1.53" etichette="2.2,3.1,L = area" xmin=-0.5 xmax=6 ymin=-0.5 ymax=5.5 nomi="V,p" titolo="Ein Zyklus im Uhrzeigersinn in Plan $(V, p)$ in willkürlichen Einheiten: Die Arbeit durch Flüssigkeit in einem Zyklus ist positiv und entspricht dem Bereich, der eingeschlossen ist"}

:::

:::definizione{#rendimento titolo="Wirkungsgrad"}
Der **Wirkungsgrad** eines Wärmekraftmaschine ist das Verhältnis der in einem Zyklus erzeugten Arbeit zur Wärme, die in demselben Zyklus absorbiert wird:
$$
\eta = \frac{L}{Q_{\text{zu}}} = 1 - \frac{Q_{\text{ab}}}{Q_{\text{zu}}} .
$$
Für einen Motor zwischen zwei Reservoirs wird die Formel $\eta = 1 + \dfrac{Q_2}{Q_1} = 1 - \dfrac{|Q_2|}{Q_1}$. Der Wirkungsgrad ist eine dimensionslose Zahl und misst, welcher Anteil der absorbierten Wärme zur Arbeit wird. Aus der Formel folgt, dass $\eta < 1$, wenn der Motor Wärme freisetzt; das zweite Gesetz besagt, dass diese Freisetzung unvermeidlich ist. Ein Motor, der in jedem Zyklus $2000\,\mathrm{J}$ absorbiert und $1500\,\mathrm{J}$ abgibt, produziert $L = 500\,\mathrm{J}$ und hat einen Wirkungsgrad $\eta = 0{,}25$.
:::

## Kältemaschinen und Wärmepumpen

:::definizione{#macchina-frigorifera titolo="Kühlmaschine"}
Eine **Kühlmaschine** ist eine Maschine, die einen Zyklus durchläuft, in dem sie Wärme aus einem kalten Behälter bei Temperatur $T_2$ absorbiert und Wärme in einen heißen Tank bei Temperatur $T_1 > T_2$ absetzt, wobei sie von außen Arbeit erhält. Mit dem Zeichen Konvention haben wir $Q_2 > 0$, $Q_1 < 0$ und $L < 0$, und gibt das Gleichgewicht von dem Zyklus $L = Q_1 + Q_2$
$$
|Q_1| = Q_2 + |L| ,
$$
Das heißt, das heiße Reservoir erhält sowohl die Wärme aus dem kalten Reservoir als auch das Äquivalent der Arbeit, die sie verbraucht. In der $(V, p)$ Ebene wird der Zyklus eines Kühlschranks gegen den Uhrzeigersinn durchquert, und der umschlossene Bereich ist die erhaltene Arbeit. Ein Haushaltskühlschrank schneidet Wärme im Inneren ab und gibt sie in die Küche ab; eine **Wärmepumpe** ist die gleiche Maschine, die verwendet wird, um eine Umgebung mit der Kältesten Wärme aus dem Freien zu erwärmen.
:::

:::definizione{#efficienza titolo="Effizienz von Kühl- und Wärmepumpen"}
Der **Leistungskoeffizient** (oder Wirkungsgrad) eines Kühlschranks ist das Verhältnis der Wärme, die aus dem kalten Reservoir gewonnen wird, zu den Arbeitsausgaben:
$$
\varepsilon = \frac{Q_2}{|L|} .
$$
Für eine Wärmepumpe ist der Nutzeffekt die Wärme, die an den heißen Speicher abgegeben wird, daher ist ihr Leistungskoeffizient
$$
\varepsilon_{\text{WP}} = \frac{|Q_1|}{|L|} = \frac{Q_2 + |L|}{|L|} = \varepsilon + 1 .
$$
Die Leistungskoeffizienten können $1$ überschreiten, da die Arbeit nur dazu dient, Wärme von einem Reservoir in das andere zu übertragen. Ein Kühlschrank, der $300\,\mathrm{J}$ aus dem Innenraum extrahiert und $100\,\mathrm{J}$ Arbeiten ausgibt, hat $\varepsilon = 3$ und gibt $400\,\mathrm{J}$ an die Küche ab; dieselbe Maschine, die als Wärmepumpe verwendet wird, hat $\varepsilon_{\text{WP}} = 4$.
:::

## Formulierungen des zweiten Hauptsatzes

:::teorema{#enunciato-di-kelvin-planck titolo="Zweites Prinzip: Erklärung von Kelvin-Planck"}
Es ist unmöglich, einen Prozess durchzuführen, dessen *nur* Ergebnis die Absorption der Wärme aus einem einzigen Reservoir und ihre vollständige Umwandlung in Arbeit ist.

Es ist ein Gesetz, das heißt, eine Aussage, die aus Erfahrung abgeleitet und nicht aus anderen Gesetzen bewiesen wird. Das Wort *only* hat eine präzise Rolle. In einer isothermen Ausdehnung wandelt ein ideales Gas die gesamte Wärme aus einem Reservoir in Arbeit um, aber sein Volumen steigt, daher ist das Ergebnis nicht das einzige. Für eine zyklische Maschine besagt die Aussage, dass es keinen Motor gibt, der mit einem einzigen Reservoir arbeitet; daher muss jeder Motor Wärme in ein kälteres Reservoir abgeben, und daher hat er Effizienz $\eta < 1$.
:::

:::teorema{#enunciato-di-clausius titolo="Zweites Prinzip: Clausius' Aussage"}
Es ist unmöglich, einen Vorgang durchzuführen, dessen *nur* Ergebnis die Übertragung der Wärme von einem Körper bei niedrigerer Temperatur auf einen Körper bei höherer Temperatur ist.

Auch das ist ein Gesetz, das aus Erfahrung abgeleitet ist, wonach Wärme spontan nur vom heißeren Körper zum kälteren fließt. Ein Kühlschrank überträgt Wärme von innen nach innen kalt in die Küche, aber dafür erhält er Arbeit von außen; in Bezug auf der Wirkungsgrad, sagt der Kerl, dass jeder Kühlschrank $|L| > 0$, d.h. $\varepsilon$ fertig.
:::

::::teorema{#equivalenza-degli-enunciati titolo="Gleichheit der Aussagen"}
Die Kelvin-Planck-Anweisung und die Clausius-Anweisung sind gleichwertig, d.h. wenn einer der beiden falsch wäre, wäre auch der andere falsch.

Die Äquivalenz ermöglicht es, in jedem Argument die bequemere Aussage zu verwenden. Die Beweise für Carnots Satz und für die Clausius-Ungleichung basieren auf der Kelvin-Planck-Erklärung.

:::dimostrazione
Lassen Sie zwei Reservoirs bei Temperaturen $T_1 > T_2$ gegeben werden.

Angenommen, die Kelvin-Planck-Erklärung ist falsch. Dann gibt es eine Maschine $M$, die in einem Zyklus $Q$ aus dem heißen Reservoir absorbiert und die Arbeit $L = Q$ produziert. Diese Arbeit wird verwendet, um einen Kühlschrank $F$ zu fahren, der $Q_2' > 0$ vom kalten Reservoir absorbiert und $Q_2' + L$ in das heiße Reservoir abgibt. Die Maschine besteht aus $M$ und $F$ tauscht keine Arbeit mit der Außenseite; das heiße Reservoir erhält insgesamt $Q_2' + L - Q = Q_2'$ und das kalte Reservoir gibt $Q_2'$ frei. Das einzige Ergebnis ist daher die Übertragung von $Q_2'$ vom kalten Körper auf den heißen Körper, und die Clausius-Anweisung ist falsch.

Angenommen, die Aussage des Clausius ist falsch. Dann gibt es ein Gerät $D$, das eine Menge Wärme $Q$ vom kalten Reservoir ohne andere Effekte auf das heiße überträgt. Zwischen den beiden Stauseen, die $Q_1$ aus dem heißen Stausee aufnehmen, $L > 0$ produzieren und $Q$ in den kalten Stausee abgeben, wird ein Motor betrieben, mit dem $D$ $Q$ wieder in den heißen Stausee gebracht wird. Das kalte Reservoir wird nicht verändert, und das heiße Reservoir löst insgesamt $Q_1 - Q = L$ aus. Das einzige Ergebnis ist daher die vollständige Umwandlung in Wärmearbeit aus einem einzigen Reservoir, und die Kelvin-Planck-Anweisung ist falsch.
:::
::::

## Carnot-Prozess

:::definizione{#ciclo-di-carnot titolo="Carnot-Prozess"}
Der **Carnot-Zyklus** ist ein reversibler Kreislauf, der Wärme mit nur zwei Reservoirs bei Temperaturen $T_1 > T_2$ austauscht. Es besteht aus vier quasi-statischen Prozessen:

- $A \to B$: isotherme Ausdehnung bei der Temperatur $T_1$, in der die Flüssigkeit $Q_1 > 0$ absorbiert;
- $B \to C$: adiabatische Ausdehnung, bei der die Temperatur von $T_1$ auf $T_2$ sinkt;
- $C \to D$: isotherme Kompression bei der Temperatur $T_2$, bei der die Flüssigkeit Wärme abgibt, $Q_2 < 0$;
- $D \to A$: adiabatische Kompression, bei der die Temperatur von $T_2$ auf $T_1$ wieder steigt.

Wärmeaustausche treten nur entlang der Isothermen auf, bei gleicher Temperatur wie das Reservoir, mit dem die Flüssigkeit in Kontakt steht, und daher ist der Zyklus reversibel. In entgegengesetzter Richtung bewegt, $A \to D \to C \to B \to A$, ist der Carnot-Zyklus ein Kühlschrank.

::grafico{curve="t<1?(1+(1.5)*(t-0)):(t<2?(2.5+(2.5)*(t-1)):(t<3?(5+(-3)*(t-2)):((2+(-1)*(t-3))))),t<1?8/(1+(1.5)*(t-0)):(t<2?14.74/(2.5+(2.5)*(t-1))^1.6667:(t<3?5.04/(5+(-3)*(t-2)):(8/(2+(-1)*(t-3))^1.6667))),0,4" vettori="1.6,5,1.9,4.21;3.5,1.83,4,1.46;3.8,1.33,3.2,1.57;1.6,3.65,1.4,4.57" punti="1,8,pieno,A;2.5,3.2,pieno,B;5,1.01,pieno,C;2,2.52,pieno,D" etichette="1.95,5.3,T₁;3.4,1.05,T₂" xmin=-0.3 xmax=6 ymin=-0.5 ymax=9 nomi="V,p" titolo="Carnot-Zyklus eines perfekten monoatomischen Gases in Plan $(V, p)$ in willkürlichen Einheiten: Isotherm $AB$ und $CD$, Adiabat $BC$ und $DA$, steiler als Isothermen"}

:::

:::richiamo{titolo="Reversible Adiabate des idealen Gases"}
In einem reversiblen adiabatischen Prozess eines idealen Gas $T V^{\gamma - 1} = \text{konstant}$ hält, mit $\gamma = \dfrac{c_p}{c_V}$. Siehe das Thema über der erste Hauptsatz der Thermodynamik.
:::

::::teorema{#rendimento-di-carnot titolo="Carnot-Zyklus-Leistung"}
Lassen Sie ein ideales Gas durch einen Carnot Zyklus zwischen den Reservoirs bei Temperaturen $T_1 > T_2$ gehen. Dann gilt
$$
\frac{Q_2}{Q_1} = -\frac{T_2}{T_1}
\qquad\text{und}\qquad
\eta_C = 1 - \frac{T_2}{T_1} .
$$
Der Wirkungsgrad hängt nur von den Temperaturen der beiden Reservoirs ab, ausgedrückt in Kelvins. Für einen Carnot-Motor zwischen $T_1 = 800\,\mathrm{K}$ und $T_2 = 300\,\mathrm{K}$ erhält man $\eta_C = 1 - \dfrac{3}{8} = 0{,}625$. Die erste Beziehung kann $\dfrac{Q_1}{T_1} + \dfrac{Q_2}{T_2} = 0$ geschrieben werden, und aus dieser Form entstehen die Clausius Ungleichung und Entropie.

:::dimostrazione
Entlang des Isotherms $A \to B$ ändert sich die innere Energie des idealen Gases nicht, da es nur von der Temperatur abhängt. Daher entspricht die absorbierte Wärme nach dem ersten Gesetz der Arbeit des Gases:
$$
Q_1 = L_{AB} = \int_{V_A}^{V_B} \frac{nRT_1}{V}\, dV = nRT_1 \ln\frac{V_B}{V_A} > 0 .
$$
In gleicher Weise hat man entlang der Isotherme $C \to D$
$$
Q_2 = nRT_2 \ln\frac{V_D}{V_C} = -\,nRT_2 \ln\frac{V_C}{V_D} < 0 .
$$
Die Prozesse $B \to C$ und $D \to A$ sind reversibel und adiabatikisch, daher
$$
\begin{cases}
T_1 V_B^{\gamma - 1} = T_2 V_C^{\gamma - 1} \\[4pt]
T_1 V_A^{\gamma - 1} = T_2 V_D^{\gamma - 1}
\end{cases}
$$
Die entsprechenden Seiten der ersten Gleichung durch die der zweiten zu dividieren, ergibt $\left(\dfrac{V_B}{V_A}\right)^{\gamma - 1} = \left(\dfrac{V_C}{V_D}\right)^{\gamma - 1}$, also $\dfrac{V_B}{V_A} = \dfrac{V_C}{V_D}$. Dann stimmen die beiden Logarithmen überein und
$$
\frac{Q_2}{Q_1} = -\frac{nRT_2 \ln\dfrac{V_C}{V_D}}{nRT_1 \ln\dfrac{V_B}{V_A}} = -\frac{T_2}{T_1} .
$$
Und schließlich $\eta_C = 1 + \dfrac{Q_2}{Q_1} = 1 - \dfrac{T_2}{T_1}$.
:::
::::

:::osservazione{#efficienza-di-carnot titolo="Carnot Kühlschrank und Wärmepumpe"}
Der in umgekehrter Richtung durchfahrene Carnot-Zyklus tauscht die gleichen Wärmemengen mit entgegengesetzten Zeichen aus, daher hält $\dfrac{|Q_1|}{Q_2} = \dfrac{T_1}{T_2}$ noch. Aus den Definitionen des Leistungskoeffizienten ergibt sich, dass
$$
\varepsilon_C = \frac{Q_2}{|Q_1| - Q_2} = \frac{T_2}{T_1 - T_2} ,
\qquad
\varepsilon_{\text{WP},C} = \frac{|Q_1|}{|Q_1| - Q_2} = \frac{T_1}{T_1 - T_2} .
$$
Die Leistungskoeffizienten steigen, wenn die beiden Temperaturen nahe sind. Ein Carnot Kühlschrank zwischen $T_2 = 260\,\mathrm{K}$ und $T_1 = 300\,\mathrm{K}$ hat $\varepsilon_C = \dfrac{260}{40} = 6{,}5$; eine Carnot Wärmepumpe, die ein Haus auf $300\,\mathrm{K}$ erwärmt, Wärme von außen zu $270\,\mathrm{K}$ hat $\varepsilon_{\text{WP},C} = \dfrac{300}{30} = 10$.
:::

## Satz von Carnot und thermodynamische Temperatur

::::teorema{#teorema-di-carnot titolo="Satz von Carnot"}
Lassen Sie zwei Reservoirs bei Temperaturen $T_1 > T_2$ gegeben werden. Dann:

- alle umkehrbaren Motoren, die zwischen den beiden Speichern arbeiten, haben denselben Wirkungsgrad;
- jeder zwischen den beiden Speichern betriebene Motor hat eine Leistung von weniger als oder gleich der eines umkehrbaren Motors.

Da der Carnot-Zyklus eines idealen Gases ein umkehrbarer Motor ist, beträgt der gemeinsame Wirkungsgrad von umkehrbaren Motoren $\eta_C = 1 - \dfrac{T_2}{T_1}$, unabhängig von der Arbeitsflüssigkeit. Jeder Motor zwischen $T_1$ und $T_2$ erfüllt somit $\eta \leq 1 - \dfrac{T_2}{T_1}$, und der Satz setzt den maximalen Wirkungsgrad eines Motors zwischen zwei vorgegebenen Temperaturen.

:::dimostrazione
Es sind $R$ eine umkehrbare Maschine und $M$ eine beliebige Maschine zwischen den beiden Tanks. Es wird $M$ so bearbeitet, dass in einem Zyklus $Q_1 > 0$ aus dem heißen Tank aufsaugt; dann produziert Arbeit $L_M = \eta_M Q_1$. Da $R$ reversibel ist, wird es umgekehrt als Kühlschrank betrieben, der so eingestellt ist, dass die gleiche Wärme $Q_1$ in den heißen Tank abfließt; damit erhält $R$ die Arbeit $L_R = \eta_R Q_1$ und nimmt dem kalten Behälter die Wärme $Q_1 - L_R$ ab.

Die Maschine, bestehend aus $M$ und $R$, tauscht keine Wärme mit dem heißen Reservoir aus. Mit dem kalten Reservoir tauscht es sich insgesamt
$$
(Q_1 - L_R) - (Q_1 - L_M) = L_M - L_R ,
$$
Wärme, die absorbiert wird, und es produziert die Netzarbeit $L_M - L_R$. Wenn $L_M - L_R > 0$, die Kompositmaschine würde vollständig Wärme aus einem einzigen Reservoir in Arbeit genommen, im Widerspruch zu der **Kelvin-Planck-Anweisung**. Also $L_M \leq L_R$, also $\eta_M \leq \eta_R$. Ist $M$ auch reversibel, wird das Argument mit den Rollen der beiden ausgetauschten Motoren wiederholt und man erhält $\eta_R \leq \eta_M$, also $\eta_M = \eta_R$.
:::
::::

:::osservazione{#bilancio-di-una-macchina titolo="Fahrzeugbilanz zwischen zwei Tanks"}
Für einen beliebigen Motor zwischen $T_1$ und $T_2$ mit $Q_1 > 0$, gibt Carnots Satz $1 + \dfrac{Q_2}{Q_1} \leq 1 - \dfrac{T_2}{T_1}$; Multiplikation mit $\dfrac{Q_1}{T_2} > 0$ erhält man
$$
\frac{Q_1}{T_1} + \frac{Q_2}{T_2} \leq 0 ,
$$
mit dem Gleichheitszeichen *nur* für reversible Motoren. Diese Beziehung ist das praktische Kriterium für die Entscheidung, ob ein beanspruchter Motor möglich ist. Ein Motor zwischen $400\,\mathrm{K}$ und $300\,\mathrm{K}$, der $5000\,\mathrm{J}$ absorbiert und $1500\,\mathrm{J}$ produziert, würde $3500\,\mathrm{J}$ und $\dfrac{5000}{400} - \dfrac{3500}{300} \approx 0{,}83\,\mathrm{J/K} > 0$ herausgeben; daher existiert ein Motor mit dieser Leistung **nicht**. Sein beanspruchter Wirkungsgrad, $0{,}30$, übersteigt $\eta_C = 0{,}25$.
:::

:::definizione{#temperatura-termodinamica titolo="Thermodynamische Temperatur"}
Durch Carnots Theorem ist das Verhältnis $\dfrac{|Q_2|}{Q_1}$ für alle reversiblen Motoren zwischen zwei Reservoirs gleich, und es hängt daher nur von den Reservoirs und von keiner Eigenschaft der Arbeitsflüssigkeit ab. Die **thermodynamische Temperatur** ist die Skala, die durch die Relation definiert wird
$$
\frac{T_2}{T_1} = \frac{|Q_2|}{Q_1} \qquad \text{(reversible Maschine zwischen } T_1 \text{ und } T_2\text{)} ,
$$
mit der durch Zuordnung von $T = 273{,}16\,\mathrm{K}$ zum Dreifach-Wasserpunkt fixierten Einheit. Die Skala hängt nicht von einer thermometrischen Substanz ab. Die für das ideale Gas berechnete **Effizienz des Carnot-Zyklus** zeigt, dass das Verhältnis der Wärmemengen mit dem Verhältnis der Idealgastemperaturen übereinstimmt, daher stimmen die beiden Skalen überein und das Kelvin des Gasthermometers ist der thermodynamische Kelvin.
:::

## Clausius-Ungleichung

::::teorema{#disuguaglianza-di-clausius titolo="Clausius-Ungleichung"}
Lassen Sie ein System durch einen Zyklus gehen, der die Wärmemengen $Q_1, Q_2, \dots, Q_n$ mit $n$ Reservoirs bei den Temperaturen $T_1, T_2, \dots, T_n$, wo $Q_i$ die Wärme vom Reservoir $i$ absorbiert wird, tauscht. Dann gilt
$$
\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0 ,
$$
und das Gleichheitszeichen gilt, wenn der Zyklus reversibel ist. Wenn die Austausche kontinuierlich sind, wird die Summe zum Integral entlang des Zyklus
$$
\oint \frac{\delta Q}{T} \leq 0 ,
$$
wobei $\delta Q$ die unendliche Wärme ist, die absorbiert wird, und $T$ die Temperatur des Reservoirs, das es liefert. Das Symbol $\delta Q$ zeigt an, dass Wärme vom Prozess abhängt und somit nicht das Differential einer Zustandsfunktion ist. Für zwei Reservoirs ist die Ungleichung die Balance $\dfrac{Q_1}{T_1} + \dfrac{Q_2}{T_2} \leq 0$, die aus Carnots Theorem gewonnen wird; die Definition der Entropie ergibt sich aus dieser Ungleichung.

:::dimostrazione
Wir führen einen Hilfsbehälter bei der Temperatur $T_0$ und, für jeden $i$, einen Carnot Motor $C_i$ zwischen $T_0$ und $T_i$ ein, so dass er in einem Zyklus in das Reservoir $i$ genau die Hitze $Q_i$ freigibt, die das System daraus extrahiert (wenn $Q_i < 0$, so entzieht der Motor $C_i$ die Wärme $|Q_i|$ aus dem Reservoir). Da $C_i$ reversibel ist, erfüllt die Wärme $Q_{0,i}$, die sie mit dem Hilfsbehälter austauscht, $\dfrac{Q_{0,i}}{T_0} + \dfrac{-Q_i}{T_i} = 0$, d. h
$$
Q_{0,i} = T_0\, \frac{Q_i}{T_i} .
$$
Betrachten Sie die Maschine aus dem System und den $n$ Carnot Motoren. Am Ende eines Zyklus ist jedes Reservoir $i$ wieder in seinen Zustand zurückgekehrt, und die Verbundmaschine hat nur Wärme mit dem Hilfsreservoir ausgetauscht, wobei sie insgesamt
$$
Q_0 = \sum_{i=1}^{n} Q_{0,i} = T_0 \sum_{i=1}^{n} \frac{Q_i}{T_i} .
$$
Durch das erste Gesetz, das auf den Zyklus angewendet wird, hat die Kompositmaschine die Arbeit $L = Q_0$ produziert. Durch die **Kelvin-Planck-Anweisung** ist es nicht möglich, dass $Q_0 > 0$, weil die Maschine würde vollständig Wärme aus einem einzigen Reservoir in Arbeit umgewandelt. Daher $Q_0 \leq 0$, und seit $T_0 > 0$ hat man $\displaystyle\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0$.

Wenn der Zyklus des Systems reversibel ist, wird er in die entgegengesetzte Richtung zusammen mit den Carnot Motoren durchquert; auf diese Weise alle Mengen von Wärmewechselzeichen, und das gleiche Argument gibt $-\displaystyle\sum_{i=1}^{n} \frac{Q_i}{T_i} \leq 0$. Die beiden Ungleichungen zusammen geben der Gleichheit.
:::
::::

## Entropie

::::teorema{#indipendenza-dal-cammino titolo="Clausius' Integral auf reversible Transformationen"}
$A$ und $B$ seien zwei Gleichgewichtszustände eines Systems. Dann das Integral
$$
\int_A^B \frac{\delta Q}{T}
$$
Der Wert für *jeden* reversiblen Prozess, der die beiden Zustände verbindet, ist bei einem reversiblen Prozess von $A$ bis $B$ gleich.

Das Theorem sagt, dass $\dfrac{\delta Q}{T}$ über reversible Prozesse das Differential einer Zustandsfunktion ist, während $\delta Q$ allein vom Pfad abhängt. In einem reversiblen Prozess entspricht die Temperatur des Systems der des Reservoirs, mit dem es Wärme tauscht, daher $T$ ist auch die Temperatur des Systems.

:::dimostrazione
$\gamma_1$ und $\gamma_2$ sind zwei reversible Prozesse von $A$ bis $B$. Durch die Traversierung von $\gamma_1$ von $A$ auf $B$ und dann $\gamma_2$ in entgegengesetzter Richtung von $B$ auf $A$ ergibt sich ein reversibler Zyklus. Im umgekehrten Prozess wird jede Menge Wärme ausgetauschten Änderungszeichen, daher die **Clausius Ungleichung** mit dem Gleichheitszeichen gibt
$$
\int_{\gamma_1} \frac{\delta Q}{T} - \int_{\gamma_2} \frac{\delta Q}{T} = 0 ,
$$
Das heißt, die beiden Integralen sind gleich.
:::
::::

:::definizione{#entropia titolo="Entropie"}
**Entropie** ist die Zustandsfunktion $S$, die bis zu einer additiven Konstante durch die Relation definiert ist
$$
S(B) - S(A) = \int_A^B \left( \frac{\delta Q}{T} \right)_{\text{rev}} ,
$$
wenn das Integral entlang eines reversiblen Prozesses von $A$ bis $B$ berechnet wird. Die Maßeinheit ist $\mathrm{J/K}$. Da $S$ eine Zustandsfunktion ist, hängt die Änderung $\Delta S$ nur von den Ausgangs- und Endzuständen ab; für einen irreversiblen Prozess wird sie daher entlang eines bequem gewählten reversiblen Prozesses zwischen den gleichen Zuständen berechnet. In einem reversiblen Prozess $dS = \dfrac{\delta Q}{T}$, also $\delta Q = T\, dS$; ein reversibler adiabatischer Prozess hat $\Delta S = 0$ und wird **isentropisch** genannt. Ein System, das $1200\,\mathrm{J}$ reversibel bei konstanter Temperatur von $300\,\mathrm{K}$ absorbiert, hat beispielsweise $\Delta S = \dfrac{1200}{300} = 4{,}0\,\mathrm{J/K}$.
:::

:::osservazione{#diagramma-ts titolo="Der T-S-Diagramm"}
Entlang eines reversiblen Prozesses, der in der $(S, T)$ Ebene dargestellt wird, hat man $Q = \displaystyle\int_{S_A}^{S_B} T\, dS$, also ist die Wärmeaufnahme die Fläche unter der Kurve, positiv, wenn Entropie steigt.

::grafico{f="250+150*(x-1)-25*(x-1)^2" area="250+150*(x-1)-25*(x-1)^2;0;1.5;4" punti="1.5,318.75,pieno,A;4,475,pieno,B" segmenti="1.5,0,1.5,318.75;4,0,4,475" xmin=-0.3 xmax=5 ymin=0 ymax=1000 nomi="S,T" titolo="In einer reversiblen Transformation von $A$ zu $B$ Die absorbierte Wärme ist $Q = \displaystyle\int_{S_A}^{S_B} T\, dS$, Fläche unter der Kurve in der Ebene $(S, T)$, mit $T$ in Kelvin und $S$ in willkürlichen Einheiten"}

Für einen reversiblen Zyklus ist der geschlossene Bereich die Nettowärmeaufnahme, d.h. die Arbeit. Der Carnot-Zyklus in der $(S, T)$-Ebene ist ein Rechteck, da die Isothermen horizontale und die reversiblen vertikalen Segmente sind. Die Wärmeaufnahme beträgt $Q_1 = T_1 \Delta S$, die Arbeit $(T_1 - T_2)\,\Delta S$ und ihr Verhältnis ist wieder $\eta_C = 1 - \dfrac{T_2}{T_1}$.

::grafico{vettori="1,800,4,800,Q₁;4,800,4,300;4,300,1,300,Q₂;1,300,1,800" area="800;300;1;4" etichette="2.3,550,L" xmin=-0.3 xmax=5 ymin=0 ymax=1000 nomi="S,T" titolo="Carnot-Zyklus zwischen $T_1 = 800\,\mathrm{K}$ und $T_2 = 300\,\mathrm{K}$ in der Ebene $(S, T)$, mit $S$ in willkürlichen Einheiten: die Fläche des Rechtecks ist Arbeit $L = (T_1 - T_2)\,\Delta S$"}

:::

::::teorema{#entropia-e-irreversibilita titolo="Entropie in irreversiblen Transformationen"}
Lassen Sie ein System vom Gleichgewichtszustand $A$ zum Gleichgewichtszustand $B$ durch einen willkürlichen Prozess gehen, indem Sie Wärme mit Reservoirs austauschen, deren Temperaturen mit $T$ bezeichnet werden. Dann gilt
$$
S(B) - S(A) \geq \int_A^B \frac{\delta Q}{T} ,
$$
mit dem Gleichheitszeichen, wenn der Prozess reversibel ist. In einem irreversiblen Prozess übertrifft die Entropieänderung daher das Clausius-Integral; der Unterschied ist die Entropie, die durch die Unumkehrbarkeit erzeugt wird.

:::dimostrazione
$\gamma$ sei der Prozess von $A$ bis $B$ und $\rho$ sei ein reversibler Prozess von $B$ bis $A$. Der Zyklus von $\gamma$ und $\rho$ erfüllt die **Clausius Ungleichung**:
$$
\int_{\gamma} \frac{\delta Q}{T} + \int_{\rho} \frac{\delta Q}{T} \leq 0 .
$$
Da $\rho$ reversibel ist, ist die Entropie $\displaystyle\int_{\rho} \frac{\delta Q}{T} = S(A) - S(B)$ definiert. Die Substitution ergibt $\displaystyle\int_{\gamma} \frac{\delta Q}{T} \leq S(B) - S(A)$, das heißt, die Forderung.
:::
::::

## Entropie des idealen Gases

:::richiamo{titolo="Integral des gegenseitigen"}
Für $0 < a < b$ ist es $\displaystyle\int_a^b \frac{dx}{x} = \ln b - \ln a = \ln\frac{b}{a}$ wert. Siehe das Thema Integrale in Mathematische Analyse 1.
:::

::::teorema{#entropia-del-gas-perfetto titolo="Entropieänderung des idealen Gases"}
Lassen $n$ Mol ideales Gas mit Mol-Wärme-Kapazität bei konstantem Volumen $c_V$ vom Zustand $(T_A, V_A)$ zum Zustand $(T_B, V_B)$ durch einen willkürlichen Prozess gehen. Dann gilt
$$
\Delta S = n c_V \ln\frac{T_B}{T_A} + nR \ln\frac{V_B}{V_A} = n c_p \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A} .
$$
Die Formel gilt auch für irreversible Prozesse, denn $S$ ist eine Zustandsfunktion und nur das Paar Staaten spielt eine Rolle. $2{,}0$ Mol monatomisches Gas, mit $c_V = \dfrac{3}{2}R$, das bei konstantem Volumen von $300\,\mathrm{K}$ auf $450\,\mathrm{K}$ erhitzt wird, haben $\Delta S = 2{,}0 \cdot \dfrac{3}{2} \cdot 8{,}314 \cdot \ln 1{,}5 \approx 10{,}1\,\mathrm{J/K}$.

:::dimostrazione
$\Delta S$ wird entlang eines reversiblen Prozesses von $A$ bis $B$ berechnet. In einem unendlichen Schritt gibt das erste Gesetz $\delta Q = dU + p\, dV$, mit $dU = n c_V\, dT$ für das ideale Gas und $p = \dfrac{nRT}{V}$ durch die Gleichung des Zustandes. Also gilt
$$
dS = \frac{\delta Q}{T} = n c_V \frac{dT}{T} + nR \frac{dV}{V} ,
$$
und die Integration jedes Begriffs gibt die erste Formel. Für die zweite verwenden wir $\dfrac{V_B}{V_A} = \dfrac{T_B}{T_A} \cdot \dfrac{p_A}{p_B}$, die sich aus der Gleichung des Zustands und **Mayers Beziehung** $c_p = c_V + R$:
$$
\begin{aligned}
\Delta S &= n c_V \ln\frac{T_B}{T_A} + nR \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A} \\[6pt]
&= n c_p \ln\frac{T_B}{T_A} - nR \ln\frac{p_B}{p_A} .
\end{aligned}
$$
:::
::::

:::osservazione{#trasformazioni-del-gas-perfetto titolo="Sonderfälle"}
Von der allgemeinen Formel folgen die Veränderungen der Entropie in den elementaren Prozessen:

- isotherm: $\Delta S = nR \ln\dfrac{V_B}{V_A} = \dfrac{Q}{T}$, positive Ausdehnungen;
- Isochor: $\Delta S = n c_V \ln\dfrac{T_B}{T_A}$;
- Isobarisch: $\Delta S = n c_p \ln\dfrac{T_B}{T_A}$;
- reversible adiabatische: $\Delta S = 0$, da $T V^{\gamma - 1}$ konstant ist und sich die beiden Logarithmen gegenseitig stornieren.

Bei gleichem Temperaturanstieg verändert sich die Entropie der Isobara größer als die der Hisocora, da $c_p > c_V$. Bei konstantem Druck absorbiert das Gas mehr Wärme, weil es einen Teil davon als Expansionsarbeit zurückgibt.

::grafico{curve="t,300*exp((t-1)/3),1,4.3;t,300*exp((t-1)/5),1,4.3" punti="1,300,pieno,A" etichette="2.3,640,isocora;3.5,420,isobara" xmin=-0.3 xmax=5 ymin=0 ymax=1000 nomi="S,T" titolo="Im Plan $(S, T)$ mit $T$ in Kelvin und $S$ in willkürlichen Einheiten ist die Isobra $T = T_A \exp\left(\dfrac{S - S_A}{n c_V}\right)$ steiler als die Isobar $T = T_A \exp\left(\dfrac{S - S_A}{n c_p}\right)$, die aus demselben Staat $A$ herauskam"}

:::

:::esempio{titolo="Freie Expansion"}
Ein ideales Gas ist in der einen Hälfte eines Behälters mit starren und isolierenden Wänden eingeschlossen; die andere Hälfte ist leer. Wenn die Trennwand gebrochen ist, nimmt das Gas den gesamten Behälter ein, ohne Wärme oder Arbeit auszutauschen, daher $\Delta U = 0$ und die Endtemperatur gleicht dem ursprünglichen. Der Prozess ist irreversibel und hat $Q = 0$, aber die Entropieänderung wird entlang eines reversiblen Isotherms zwischen den gleichen Zuständen berechnet:
$$
\Delta S = nR \ln\frac{V_B}{V_A} = nR \ln 2 .
$$
Für einen Mol $\Delta S = 8{,}314 \cdot \ln 2 \approx 5{,}76\,\mathrm{J/K} > 0 = \displaystyle\int \frac{\delta Q}{T}$, in Übereinstimmung mit dem Theorem über Entropie in irreversiblen Prozessen.
:::

## Entropie von Körpern und Wärmereservoirs

:::teorema{#entropia-di-corpi-e-serbatoi titolo="Entropie von Tanks, Körpern und Statusveränderungen"}
Die folgenden Formeln halten, wo $Q$ die Wärme absorbiert ist.

- Ein Behälter bei Temperatur $T$, der Wärme absorbiert $Q$ hat $\Delta S = \dfrac{Q}{T}$.
- Ein $m$ Massenkörper und spezifische Wärme $c$ konstant, erwärmt oder gekühlt von $T_A$ bis $T_B$, hat $\Delta S = m c \ln\dfrac{T_B}{T_A}$.
- Eine Masse von $m$, die bei Temperatur $T$ mit latenter Wärme $\lambda$ umwandelt, hat $\Delta S = \pm\dfrac{m \lambda}{T}$, mit positivem Zeichen für Schmelzen und Verdampfen.

Der Speicher tauscht Wärme bei konstanter Temperatur aus, und der Austausch kann als reversibel für das Reservoir angesehen werden, daher $\Delta S = \dfrac{Q}{T}$ auch wenn der Körper, mit dem er in Kontakt ist, eine andere Temperatur hat. Betrachten Sie für den Körper die Erwärmung mit einer Reihe von Reservoirs bei allmählich steigenden Temperaturen, so dass jeder Austausch reversibel ist; dann $\delta Q = m c\, dT$ und $\Delta S = \displaystyle\int_{T_A}^{T_B} \frac{m c\, dT}{T}$. In der Phase ändert sich die Temperatur konstant, daher wird die Wärme $m\lambda$ durch $T$ geteilt. Zum Beispiel $1{,}0\,\mathrm{kg}$ Wasser von $293\,\mathrm{K}$ bis $353\,\mathrm{K}$ erwärmt, mit $c = 4186\,\mathrm{J/(kg\cdot K)}$, hat $\Delta S = 4186 \ln\dfrac{353}{293} \approx 780\,\mathrm{J/K}$, und $1{,}0\,\mathrm{kg}$ Eis, das bei $273\,\mathrm{K}$ verschmilzt, mit $\lambda_f = 3{,}33 \cdot 10^5\,\mathrm{J/kg}$, hat $\Delta S \approx 1{,}22 \cdot 10^3\,\mathrm{J/K}$.
:::

## Prinzip der Entropiezunahme

::::teorema{#aumento-dell-entropia titolo="Prinzip der Entropiezunahme"}
Lassen Sie ein isoliertes System, das heißt, ein, das weder Wärme austauscht noch mit außen arbeitet, vom Staat $A$ zum Staat $B$ gehen. Dann gilt
$$
\Delta S = S(B) - S(A) \geq 0 ,
$$
mit dem Gleichheitszeichen nur dann, wenn der Prozess reversibel ist. Das System, das von einem Körper und von allen Reservoirs und Körpern gebildet wird, mit denen es zusammenwirkt, wird **universum** genannt und isoliert; daher, indem es von $\Delta S_{\text{u}}$ die Veränderung in seiner Entropie, in jedem realen Prozess $\Delta S_{\text{u}} > 0$ bezeichnet. Das Prinzip legt die Richtung spontaner Prozesse fest, da es jeden Prozess ausschließt, der die Entropie eines isolierten Systems verringern würde.

:::dimostrazione
Das System ist isoliert, daher ist in jedem Schritt des Prozesses $\delta Q = 0$ und der Clausius Integral Null. Durch **Entropie in irreversiblen Prozessen** hat man dann $S(B) - S(A) \geq 0$, mit Gleichheit nur im reversiblen Fall.
:::
::::

:::esempio{titolo="Wärmedurchlässigkeit zwischen zwei Tanks"}
Eine Wärmemenge $Q = 1000\,\mathrm{J}$ geht durch Leitung von einem Reservoir bei $500\,\mathrm{K}$ zu einem Reservoir bei $250\,\mathrm{K}$. Das heiße Reservoir absorbiert $-1000\,\mathrm{J}$ und das kalte $+1000\,\mathrm{J}$, daher
$$
\Delta S_{\text{u}} = -\frac{1000}{500} + \frac{1000}{250} = -2{,}0 + 4{,}0 = 2{,}0\,\mathrm{J/K} > 0 .
$$
Die umgekehrte Übertragung würde $\Delta S_{\text{u}} = -2{,}0\,\mathrm{J/K}$ geben, und das Prinzip schließt es aus; auf diese Weise wird die **Clausius-Anweisung** wiedergefunden.
:::

:::osservazione{#equilibrio-e-massimo-di-entropia titolo="Gleichgewicht und Maximum der Entropie"}
Zwei Körper mit Wärmekapazität $C = 50\,\mathrm{J/K}$ bei den Temperaturen $400\,\mathrm{K}$ und $200\,\mathrm{K}$ bilden ein isoliertes System. Wenn die erste die Wärme $Q$ auf die zweite abgibt, werden die Temperaturen $400 - \dfrac{Q}{C}$ und $200 + \dfrac{Q}{C}$, und die Entropie des Systems ändert sich durch
$$
\Delta S(Q) = C \ln\frac{400 - \dfrac{Q}{C}}{400} + C \ln\frac{200 + \dfrac{Q}{C}}{200} .
$$
Die Funktion steigt, solange der heiße Körper heißer ist als der andere und hat sein Maximum bei $Q = 5\,\mathrm{kJ}$, wenn beide Temperaturen $300\,\mathrm{K}$ sind; dort $\Delta S \approx 5{,}9\,\mathrm{J/K}$. Der Gleichgewichtszustand eines isolierten Systems ist daher der Zustand der **maximalen Entropie**, der mit den Einschränkungen vereinbar ist.

::grafico{f="50*(log(1-x*20/400)+log(1+x*20/200))" punti="5,5.89,pieno" segmenti="5,0,5,5.89" xmin=-0.5 xmax=10.5 ymin=-0.5 ymax=7 nomi="Q,ΔS" titolo="Entropie-Änderung (in $\mathrm{J/K}$) nach Wärmeübertragung $Q$ (in $\mathrm{kJ}$): das Maximum entspricht dem Wärmegleichgewicht bei $300\,\mathrm{K}$"}

:::

:::osservazione{#lavoro-perso titolo="Entropie und verlorene Arbeit"}
Lassen Sie einen Motor zwischen den Speichern $T_1 > T_2$ arbeiten, absorbieren $Q_1$ und produzieren $L = Q_1 + Q_2$. In einem Zyklus ändert sich die Entropie der Arbeitsflüssigkeit nicht, daher ist die Entropie des Universums die Summe der Reservoirs, $\Delta S_{\text{u}} = -\dfrac{Q_1}{T_1} - \dfrac{Q_2}{T_2}$. Eine reversible Maschine, die dasselbe $Q_1$ absorbiert, würde $L_{\text{rev}} = Q_1\left(1 - \dfrac{T_2}{T_1}\right)$ produzieren, und der Unterschied ist gültig
$$
L_{\text{rev}} - L = -\,Q_2 - \frac{T_2}{T_1}\, Q_1 = T_2\, \Delta S_{\text{u}} .
$$
Das verlorene Werk wegen Unumkehrbarkeit ist daher proportional zur produzierten Entropie. So entsteht beispielsweise ein Motor zwischen $500\,\mathrm{K}$ und $300\,\mathrm{K}$, der $1000\,\mathrm{J}$ absorbiert und $250\,\mathrm{J}$ erzeugt, $\Delta S_{\text{u}} = -2{,}0 + 2{,}5 = 0{,}5\,\mathrm{J/K}$ und $300 \cdot 0{,}5 = 150\,\mathrm{J}$ im Vergleich zum $400\,\mathrm{J}$ des reversiblen Motors verliert.
:::
