---
titolo: "Zweiter Hauptsatz, Wärmekraftmaschinen und Entropie"
sommario: "Richtung spontan ablaufender Prozesse, Wirkungsgrad von Wärmekraftmaschinen, Carnot-Prozess und Entropiebilanz."
---

## Reversible und irreversible Zustandsänderungen

:::definizione{#reversibilita titolo="Reversibilität"}
Eine Zustandsänderung ist **reversibel**, wenn sie sich so umkehren lässt, dass sowohl das System als auch die Umgebung in ihren Anfangszustand zurückkehren. Dazu muss sich die Richtung der Austauschvorgänge durch unendlich kleine Änderungen der äußeren Bedingungen umkehren lassen. Reibung und andere dissipative Vorgänge dürfen dabei nicht auftreten.

Ein Gas unter einem  Reibungsfreien Kolben ist ein Beispiel. Wenn der äußere Druck den Druck des Gases um einen geringen Wert überschreitet, wird das Gas langsam durch den Kolben komprimiert. Eine unendliche Abnahme des Außendrucks ermöglicht eine langsame Expansion. Im reversiblen Modell durchläuft das Gas in umgekehrter Reihenfolge dieselben Zwischenzustände. Ein reversibler Wärmekontakt erfordert in gleicher Weise, dass der Temperaturunterschied unendlich hoch ist.
:::

:::osservazione
Langsamkeit hält das System in der Nähe des Gleichgewichts, so dass die Transformation ist fast statisch. Wenn der Kolben jedoch reibt, wird Energie in beiden Versen von Bewegung zerstreut. Nach einem Hin- und Rückflug kann sich das Gas im Ausgangszustand befinden, während die Umwelt Energie erhielt, die zuvor eine andere Form hatte. Die Transformation ist also **unumkehrbar**, auch wenn sie langsam ist.

Die spontane Wärmeübertragung zwischen zwei Körpern bei verschiedenen Temperaturen ist ein weiterer irreversibler Prozess. Wenn der warme Körper $100\,\mathrm{J}$ nachgibt, erhält der kalte Körper $100\,\mathrm{J}$. Der Austausch im Gegenzug würde wiederum die Energieerhaltung befriedigen. Der erste Grundsatz bestimmt die Menge der übertragenen Energie, während der zweite Grundsatz die spontane Richtung des Austauschs bestimmt.
:::

:::esempio{titolo="Energie durch Reibung in einem Hin- und Rückweg"}
Ein Kolben führt einen Kompressionslauf von $0{,}20\,\mathrm{m}$ und einen Expansionslauf von $0{,}20\,\mathrm{m}$ durch, mit einer konstanten Reibkraft von $15\,\mathrm{N}$. Die Gesamtverschiebung beträgt $0{,}40\,\mathrm{m}$, so dass die Reibung $15\,\mathrm{N}\cdot0{,}40\,\mathrm{m}=6{,}0\,\mathrm{J}$ zerfällt. Diese Energie geht in Form von Wärme an Wände und Umgebung und wird nicht von der umgekehrten Bewegung zurückgegeben. Das Gas kehrt in den ursprünglichen Zustand zurück, während die Umwelt $6{,}0\,\mathrm{J}$ Wärmeenergie gekauft hat, so dass die Umwandlung unumkehrbar ist.
:::

## Formulierungen des zweiten Hauptsatzes

:::teorema{#secondo-principio titolo="Verkündet von Clausius und Kelvin-Planck"}
Die Erklärung von **Clausius** schließt einen Prozess aus, dessen einziges Ergebnis die Wärmeübertragung von einem kalten auf einen heißen Körper ist. In einem Kühlschrank wird eine solche Übertragung vorgenommen, und der Kompressor erhält auch Arbeit von außen.

Die Erklärung von **Kelvin-Planck** schließt eine zyklische Maschine aus, deren einziges Ergebnis die Wärmeentnahme aus einer einzigen Quelle und ihre vollständige Umwandlung in die Arbeit ist. In einer Maschine, die Wärme gegen zwei Sonnenquellen eintauscht, muss ein Teil der Wärme, die von der heißen Quelle absorbiert wird, an die kalte Quelle abgegeben werden.
:::

::::teorema{#equivalenza-enunciati titolo="Gleichwertigkeit der beiden Aussagen"}
Eine Verletzung von Clausius' Angeklagten würde es ermöglichen, gegen Kelvin-Plancks und umgekehrt zu verstoßen.

:::dimostrazione
Ein gewöhnlicher Motor absorbiert $Q_h$ von der heißen Quelle und gibt $Q_c$ bis zum kalten. Angenommen, ein Gerät kann $Q_c$ genau von der kalten auf die heißen Quellen zurückbringen, ohne Arbeit zu bekommen. Die kalte Quelle findet ihre ursprüngliche Energie. Das kombinierte System $Q_h-Q_c$ nimmt aus der heißen Quelle und erledigt eine Arbeit von gleicher Energie. Das widerspricht Kelvin-Planck.

Angenommen, eine Maschine kann Arbeit $W$ produzieren, indem sie eine Wärmeprobe $W$ aus der heißen Quelle vollständig umwandelt. Mit dieser Arbeit wird ein Kühlschrank betrieben, der $Q_c$ der kalten Quelle abnimmt und $Q_c+W$ der Wärme ablöst. Die Arbeit wird im kombinierten System produziert und verbraucht. Die Wärmequelle erhält insgesamt $Q_c$, also ist das einzige Ergebnis die Wärmeübertragung von der kalten auf die warme Quelle. Das widerspricht Clausius.
:::
::::

:::attenzione
In einer einzigen reversiblen Isotherme-Erweiterung eines idealen Gases bleibt die innere Energie konstant. Die absorbierte Wärme entspricht somit der geleisteten Arbeit. Das Gas endet mit einem größeren Volumen, so dass die Expansion allein kein Zyklus ist. Um in den ursprünglichen Zustand zurückzukehren, müssen weitere Veränderungen vorgenommen werden.
:::

:::esempio{titolo="Eine Maschine mit einer einzigen Quelle"}
Es wird eine zyklische Maschine erklärt, die $500\,\mathrm{J}$ pro Zyklus aus dem Wasser eines $290\,\mathrm{K}$ Sees aufsaugt und $500\,\mathrm{J}$ Arbeit erzeugt, ohne Wärme auf andere Quellen zu geben. Das erste Prinzip ist erfüllt, weil $Q_h-W=(500-500)\,\mathrm{J}=0=\Delta U$. Die angegebene Wirkungsgrad beträgt $\eta=\dfrac{500\,\mathrm{J}}{500\,\mathrm{J}}=1$ mit $Q_c=0$. Das einzige Ergebnis des Zyklus wäre die vollständige Umwandlung von Wärme in eine einzige Quelle, so dass die Maschine gegen Kelvin-Plancks Aussage verstößt und nicht existieren kann.
:::

## Wärmekraftmaschinen und Wirkungsgrad

:::definizione{#rendimento titolo="Bilanz einer Wärmemaschine"}
Ein zyklischer Wärmekraftmaschine absorbiert eine Wärmemenge von $Q_h>0$ aus der heißen Quelle, gibt $Q_c>0$ auf die kalte Wärmemenge ab und leistet $W>0$ Gesamtarbeit. Buchstaben $h$ und $c$ die Wärmequelle bzw. die kalte Quelle. Die beiden Größen $Q_h$ und $Q_c$ Das sind Formulare. Mit dem Wärmezeichen auf die Flüssigkeit, die Netto-Wärme absorbiert ist $Q_h-Q_c$.

Da die Flüssigkeit wieder in den Anfangszustand zurückkehrt, hat man $\Delta U=0$. Wenn man das erste Prinzip auf den gesamten Zyklus anwendet, erhält man
$$
0=Q_h-Q_c-W,\qquad W=Q_h-Q_c.
$$
Das **Rendition** ist der Teil der absorbierten Wärme, den die Maschine als nützliche Arbeit liefert.
$$
\eta=\frac{W}{Q_h}=1-\frac{Q_c}{Q_h}.
$$
Das Verhältnis ist einheitslos, weil Zähler und Nenner Energie sind. Die Nettowärme entspricht $W$, also wird die aufgenommene Wärme $Q_h$ am Nenner verwendet.
:::

:::esempio{titolo="Energie pro Zyklus und Leistung"}
Eine Maschine absorbiert $2000\,\mathrm{J}$ pro Zyklus und gibt $1400\,\mathrm{J}$. Der Haushaltsplan stellt
$$
\begin{aligned}
W &= (2000-1400)\,\mathrm{J}=600\,\mathrm{J},\\[6pt]
\eta &= \frac{600\,\mathrm{J}}{2000\,\mathrm{J}}=0{,}30.
\end{aligned}
$$
Der Wirkungsgrad beträgt somit $30\%$. Mit einer Frequenz von $5\,\mathrm{Hz}$ wiederholt die Maschine den Zyklus fünfmal in einer Sekunde. Die mittlere Leistung ist $P=fW=(5\cdot600)\,\mathrm{W}=3000\,\mathrm{W}$. An die kalte Quelle werden geliefert $7000\,\mathrm{W}$Die Summe der beiden Ausgangsmächte ist also gleich den $10000\,\mathrm{W}$ absorbiert.

::grafico{assi=0 uguale=1 linee="-2,2 2,2 2,3 -2,3 -2,2;-1,-0.65 1,-0.65 1,0.65 -1,0.65 -1,-0.65;-2,-3 2,-3 2,-2 -2,-2 -2,-3" vettori="0,1.95,0,0.7,Q_h;0,-0.7,0,-1.95,Q_c;1.05,0,2.85,0,W" etichette="-1.37,2.5,Sorgente calda;-0.61,0.03,Motore;-1.38,-2.5,Sorgente fredda" xmin=-3 xmax=4 ymin=-3.6 ymax=3.6 titolo="Bilanz pro Zyklus. Zugeführt wird $Q_h=2000\,\mathrm{J}$, abgegeben werden $Q_c=1400\,\mathrm{J}$ und $W=600\,\mathrm{J}$."}

:::

## Carnot-Prozess und Satz von Carnot

:::definizione{#ciclo-carnot titolo="Die vier Veränderungen des Zyklus"}
Der Carnot-Zyklus findet zwischen zwei Quellen bei absoluten Temperaturen $T_h>T_c>0$ statt. Bei der Funktion als Motor breitet sich die Flüssigkeit in Kontakt mit der heißen Quelle aus und absorbiert Wärme bei $T_h$ Temperatur. Danach wächst die adiabatische umkehrbare Ausdehnung auf $T_c$. Bei Temperatur $T_c$ wird es komprimiert und gibt Wärme an die kalte Quelle. Eine reversible adibatische Kompression führt schließlich zu der anfänglichen Temperatur und dem Zustand zurück.

Im Temperatur-Entropie-Plan haben die Isothermen konstante Temperatur. Bei reversiblen Adiabaten beträgt $\Delta S=0$, daher ist Entropie konstant. Wenn $\Delta S_*>0$ die Zunahme der Entropie entlang der heißen Isothermie ist, dann $Q_h=T_h\Delta S_*$. Da der Zyklus geschlossen wird, hat der Rückgang an der kalten Isothermie das gleiche Betrag $\Delta S_*$ und beträgt $Q_c=T_c\Delta S_*$.

::grafico{linee="2,600 4,600 4,300 2,300 2,600" punti="2,600,pieno;4,600,pieno;4,300,pieno;2,300,pieno" vettori="2.55,600,3.45,600;4,515,4,385;3.45,300,2.55,300;2,385,2,515" etichette="1.78,644,A;4.05,644,B;4.05,262,C;1.78,262,D" xmin=0 xmax=5 ymin=0 ymax=750 nomi="S,T (K)" titolo="Reversibler Kreisprozess im $T$-$S$-Diagramm. Auf $AB$ wird die Wärme $600\cdot2\,\mathrm{J}$ aufgenommen und auf $CD$ werden $300\cdot2\,\mathrm{J}$ abgegeben. Auf den senkrechten Abschnitten ist $S$ konstant."}

:::

:::osservazione
In der Ebene $T$-$S$ ist der Zyklus ein Grund Rechteck $\Delta S_*$ und Höhe $T_h-T_c$. Die Fläche $(T_h-T_c)\,\Delta S_*$ ist gleich $Q_h-Q_c$, das heißt, bei der Arbeit $W$ des Zyklus. Mit den Werten der Abbildung ist die Fläche $(600-300)\,\mathrm{K}\cdot2\,\mathrm{J/K}=600\,\mathrm{J}$. Der Wirkungsgrad beträgt $\eta=\dfrac{(T_h-T_c)\,\Delta S_*}{T_h\,\Delta S_*}=1-\dfrac{T_c}{T_h}=0{,}50$.
:::

:::esempio{titolo="Carnot-Zyklus im Druck-Volume-Plan"}
Ein idealer einatomischer Gasfüller mit $\gamma=\dfrac{5}{3}$ läuft den Zyklus zwischen $T_h=600\,\mathrm{K}$ und $T_c=300\,\mathrm{K}$. Beginn des Staates $A$ mit $V_A=10\,\mathrm{L}$ und in Isotherme bis $V_B=20\,\mathrm{L}$. Bei reversiblen Adiabaten beträgt $TV^{\gamma-1}=\mathrm{costante}$, d. h
$$
\begin{aligned}
V_C&=V_B\left(\frac{T_h}{T_c}\right)^{\frac{3}{2}}=20\,\mathrm{L}\cdot2^{\frac{3}{2}}\simeq56{,}6\,\mathrm{L},\\[6pt]
V_D&=V_A\left(\frac{T_h}{T_c}\right)^{\frac{3}{2}}=10\,\mathrm{L}\cdot2^{\frac{3}{2}}\simeq28{,}3\,\mathrm{L}.
\end{aligned}
$$
Die absorbierte Wärme beträgt $Q_h=nRT_h\ln2\simeq3456\,\mathrm{J}$ und die abgetretene Wärme $Q_c=nRT_c\ln2\simeq1728\,\mathrm{J}$. Die Gesamtarbeit ist $W=Q_h-Q_c=1728\,\mathrm{J}$ und der Wirkungsgrad $\eta=\dfrac{1728}{3456}=0{,}50$.

::grafico{curve="t,4986/t,10,20;t,249.3*(20/t)^(5/3),20,56.57;t,2493/t,28.28,56.57;t,88.14*(28.28/t)^(5/3),10,28.28" punti="10,498.6,pieno,A;20,249.3,pieno,B;56.57,44.07,pieno,C;28.28,88.14,pieno,D" etichette="14,420,600 K;48,95,300 K" legenda=0 xmin=0 xmax=65 ymin=0 ymax=560 nomi="V,p (kPa)" titolo="Carnot-Prozess mit einem Mol eines einatomigen idealen Gases und $V$ in Litern. $AB$ und $CD$ sind Isothermen bei $600\,\mathrm{K}$ und $300\,\mathrm{K}$. Die Kurven $BC$ und $DA$ sind reversible Adiabaten."}

:::

::::teorema{#carnot titolo="Maximale Effizienz zwischen zwei Quellen"}
Jeder zyklische Motor, der Wärme nur mit zwei Quellen bei Temperaturen $T_h>T_c>0$ austauscht, hat seine Leistung
$$
\eta\leq\eta_C=1-\frac{T_c}{T_h}.
$$
Gleichheit gilt für reversible Funktion. Bei irreversiblen Ergebnissen ist die Leistung geringer.

:::dimostrazione
Die Entropieänderung der Flüssigkeit in einem Zyklus ist Null. Die beiden Quellen variieren ihre Entropie von $-\dfrac{Q_h}{T_h}$ und $\dfrac{Q_c}{T_c}$. Die Veränderung der Gesamtentropie sollte nicht negativ sein, daher sollte die
$$
\frac{Q_c}{T_c}-\frac{Q_h}{T_h}\geq0
\quad\Longrightarrow\quad
\frac{Q_c}{Q_h}\geq\frac{T_c}{T_h}.
$$
Die Ersetzung des Berichts $\eta=1-\dfrac{Q_c}{Q_h}$ wird die Grenze erreichen. Wenn der Prozess reversibel ist, ist die Gesamtänderung der Entropie null und die Grenze ist erreicht.
:::
::::

:::esempio{titolo="Messleistung und theoretische Grenze"}
Zwischen $600\,\mathrm{K}$ und $300\,\mathrm{K}$ Die Grenze ist gültig $\eta_C=1-\dfrac{300}{600}=0{,}50$. Bei $Q_h=1000\,\mathrm{J}$ würde ein reversibler Motor $500\,\mathrm{J}$ produzieren und $500\,\mathrm{J}$ abtreten.

Ein Motor, der im Zyklus $400\,\mathrm{J}$ produziert, gibt $600\,\mathrm{J}$ ab und hat $0{,}40$. Die Daten entsprechen der Energiebilanz und dem zweiten Grundsatz. Eine angegebene Produktion von $600\,\mathrm{J}$ wäre nur in der Energiebilanz möglich, aber es würde $\eta=0{,}60$ entsprechen und würde die Grenze von Carnot verletzen.

::grafico{f="100*(1-300/x)" xmin=300 xmax=900 ymin=0 ymax=80 punti="600,50,pieno" nomi="Tₕ,η_C (%)" titolo="Carnot-Grenze in Abhängigkeit von $T_h$ für $T_c=300\,\mathrm{K}$ in Prozent. Der markierte Punkt zeigt die Grenze bei $T_h=600\,\mathrm{K}$, also $50\%$."}

:::

:::esempio{titolo="Vergleich eines echten Motors mit dem Grenzwert"}
Ein Kraftwerk arbeitet zwischen $T_h=800\,\mathrm{K}$ und $T_c=300\,\mathrm{K}$ mit tatsächlicher Leistung $\eta=0{,}35$. Der Grenzwert ist $\eta_C=1-\dfrac{300}{800}=0{,}625$. Für $Q_h=1000\,\mathrm{J}$ wird das Kraftwerk $350\,\mathrm{J}$ produziert und $650\,\mathrm{J}$ ablöst, während ein reversibler Motor $625\,\mathrm{J}$ produzieren und $375\,\mathrm{J}$ abtreten würde. Die Strahlenquellen erhöhen ihre Entropie um
$$
\Delta S_{\mathrm{tot}}=\left(\frac{650}{300}-\frac{1000}{800}\right)\mathrm{J/K}\simeq0{,}917\,\mathrm{J/K}.
$$
Das Produkt $T_c\,\Delta S_{\mathrm{tot}}=275\,\mathrm{J}$ entspricht $625\,\mathrm{J}-350\,\mathrm{J}$, d.h. der Arbeit, die die Anlage im Vergleich zu dem reversiblen Fall nicht produziert.
:::

:::osservazione
Die Begrenzung $\eta_C=1-\dfrac{T_c}{T_h}$ ist nur eine, wenn $T_c=0$ oder $T_h$ unendlich sind. Mit $T_c=300\,\mathrm{K}$, um $\eta_C=0{,}90$ Dienst $T_h=\dfrac{T_c}{1-\eta_C}=\dfrac{300\,\mathrm{K}}{0{,}10}=3000\,\mathrm{K}$. Die Grenze wächst langsamer, wenn es um $T_h$ geht: von $400$ auf $500\,\mathrm{K}$ von $0{,}25$ auf $0{,}40$, während von $800$ auf $900\,\mathrm{K}$ von $0{,}625$ auf $0{,}667$.
:::

:::attenzione
Carnots Bericht verwendet absolute Temperaturen. Für Quellen $27\,{}^\circ\mathrm{C}$ und $327\,{}^\circ\mathrm{C}$ Die Temperaturen sind etwa $300$ und $600\,\mathrm{K}$, also $\eta_C\simeq0{,}50$. Das Verhältnis der Werte in Grad Celsius würde eine andere Grenze geben, da die Null Celsius-Werte im Vergleich zu der absoluten Null übertragen werden.
:::

## Kältemaschinen und Wärmepumpen

:::definizione{#frigorifero titolo="Leistungskoeffizienten"}
Ein Kühlschrank holt Wärme $Q_c>0$ an die kalte Quelle und erhält Arbeit $W_{\mathrm{in}}>0$. Die Arbeit der Flüssigkeit, mit der Konvention im ersten Prinzip verwendet, ist $-W_{\mathrm{in}}$. Da seine innere Energie wieder zum ursprünglichen Wert zurückkehrt,
$$
Q_h=Q_c+W_{\mathrm{in}}.
$$

Im Betrieb als Kühlschrank ist der gewünschte Effekt $Q_c$ zu subtrahieren, also $\mathrm{COP}_f=\dfrac{Q_c}{W_{\mathrm{in}}}$. Bei der Bedienung als Wärmepumpe ist der gewünschte Effekt $Q_h$, also $\mathrm{COP}_p=\dfrac{Q_h}{W_{\mathrm{in}}}=\mathrm{COP}_f+1$. Die Koeffizienten können einen überschreiten, weil die Arbeit Energie aus der kalten Quelle übertragen kann. Wenn $Q_c=600\,\mathrm{J}$ und $W_{\mathrm{in}}=200\,\mathrm{J}$, dann $Q_h=800\,\mathrm{J}$ und die beiden Koeffizienten $3$ und $4$.
:::

:::teorema{#cop-carnot titolo="Reversible Leistungen"}
Ist der Zyklus reversibel, tauschen sich die beiden Quellen mit demselben Modul aus, also $\dfrac{Q_h}{T_h}=\dfrac{Q_c}{T_c}$. Ersetzen $Q_h=Q_c\dfrac{T_h}{T_c}$ in $W_{\mathrm{in}}=Q_h-Q_c$ befindet sich
$$
W_{\mathrm{in}}=Q_c\frac{T_h-T_c}{T_c}.
$$
Die maximalen Koeffizienten zwischen zwei Quellen bei konstanten Temperaturen sind dabei zu beachten.
$$
\mathrm{COP}_{f,C}=\frac{T_c}{T_h-T_c},\qquad
\mathrm{COP}_{p,C}=\frac{T_h}{T_h-T_c}.
$$
Zwischen $270$ und $300\,\mathrm{K}$ Der Kühlschrank ist reversibel und hat $\mathrm{COP}_{f,C}=9$. Um $360\,\mathrm{J}$ aus der Zelle zu entfernen, müssen Sie daher mindestens $40\,\mathrm{J}$ Arbeiten durchführen. Bei gleicher Wärme, die abgesenkt wird, erfordert ein irreversibler Zyklus mehr Arbeit.

::grafico{assi=0 uguale=1 linee="-2,2 2,2 2,3 -2,3 -2,2;-1.45,-0.65 1.45,-0.65 1.45,0.65 -1.45,0.65 -1.45,-0.65;-2,-3 2,-3 2,-2 -2,-2 -2,-3" vettori="0,0.7,0,1.95,Q_h;0,-1.95,0,-0.7,Q_c;3.15,0,1.5,0,W_in" etichette="-1.37,2.5,Sorgente calda;-1.06,0.03,Frigorifero;-1.38,-2.5,Sorgente fredda" xmin=-3 xmax=4 ymin=-3.6 ymax=3.6 titolo="Energieströme im umgekehrten Betrieb. Der Kühlraum gibt $Q_c$ an die Kältemaschine ab. Sie nimmt zusätzlich Arbeit auf und gibt $Q_h$ an die Umgebung ab."}

:::

:::esempio{titolo="Wärmepumpe für ein Haus"}
Die Außenluft ist bei $273\,\mathrm{K}$ und das Haus bei $293\,\mathrm{K}$. Der maximale Koeffizient beträgt $\mathrm{COP}_{p,C}=\dfrac{293}{293-273}=14{,}65$. Um dem Haus $Q_h=3{,}6\,\mathrm{MJ}$ zu geben, das $1\,\mathrm{kWh}$ entspricht, ist die Mindestarbeit
$$
W_{\mathrm{in}}=\frac{Q_h}{\mathrm{COP}_{p,C}}=\frac{3{,}6\,\mathrm{MJ}}{14{,}65}\simeq0{,}246\,\mathrm{MJ},
$$
$0{,}068\,\mathrm{kWh}$. Der Rest, $3{,}35\,\mathrm{MJ}$, wird der Außenluft entzogen.
:::

:::attenzione
Auch bei den Leistungskoeffizienten sind die Temperaturen absolut. Für eine Zelle bei $0\,{}^\circ\mathrm{C}$ in einer Umgebung bei $27\,{}^\circ\mathrm{C}$ ist es $T_c=273\,\mathrm{K}$ und $T_h=300\,\mathrm{K}$, also $\mathrm{COP}_{f,C}=\dfrac{273}{27}\simeq10{,}1$. Bei Werten in Grad Celsius würde ein Kühlschrank $\dfrac{0}{27}=0$ erreichen, der keine Wärme abziehen kann.
:::

## Entropie des Systems

:::definizione{#entropia titolo="Entropieänderung"}
**Entropie** $S$ ist eine Zustandsfunktion. Der Unterschied zwischen Endentropie und Anfangsentropie kann daher auf jedem reversiblen Weg, der die gleichen Zustände miteinander verbindet, berechnet werden, selbst wenn der tatsächliche Prozess unumkehrbar ist.

In einem reversiblen Austausch bei konstanter Temperatur $T$ mit $Q_{\mathrm{rev}}$ positiver Wärme, wenn absorbiert, ist
$$
\Delta S=\frac{Q_{\mathrm{rev}}}{T}.
$$
Die Einheit ist die Joule al kelvin, $\mathrm{J/K}$. Eine ideale Quelle bei $400\,\mathrm{K}$ hält seine Temperatur konstant, wenn es $800\,\mathrm{J}$ gibt. Die Wärme ist negativ für die Quelle und die Entropieänderung ist $-\dfrac{800\,\mathrm{J}}{400\,\mathrm{K}}=-2\,\mathrm{J/K}$.

Bei Temperaturschwankungen werden die Verhältniszahlen zwischen den kleinen reversiblen Kalorien und den jeweiligen Temperaturen addiert. In der Sprache der Vollkorn, $\Delta S=\int_i^f\dfrac{\delta Q_{\mathrm{rev}}}{T}$. Die Kalorien eines irreversiblen Prozesses und ein willkürlicher Temperaturwert geben diese Summe nicht.
:::

:::teorema{#formule-entropia titolo="Heizung, Phasenübergänge und ideale Gase"}
Für einen Körper mit konstanter Wärmeleistung $C$, ohne Phasenschritte, ist die Wärme für einen kleinen Temperaturanstieg $C\,\mathrm{d}T$. Die Summe der Beiträge $\dfrac{C\,\mathrm{d}T}{T}$ gibt
$$
\Delta S=C\ln\frac{T_f}{T_i}.
$$
Bei $C=100\,\mathrm{J/K}$ und Temperaturen von $300$ bis $600\,\mathrm{K}$ ist es $\Delta S=100\ln 2\,\mathrm{J/K}\simeq69{,}3\,\mathrm{J/K}$. Indem man die Zustände umkehrt, wird das Verhältnis zu $\dfrac12$ und die Entropie nimmt um die gleiche Menge ab.

Bei einer reversiblen Schmelze bei Gleichgewichtstemperatur $T_{\mathrm{fus}}$ ist die Temperatur konstant und die absorbierte Wärme beträgt $m\ell_f$. Dann wird $\Delta S=\dfrac{m\ell_f}{T_{\mathrm{fus}}}$ erreicht. Bei derselben Temperatur und bei derselben Masse hat die Erstarrung eine entgegengesetzte Veränderung.

Für ein ideales Gas von $n$ Mengen und konstante Wärmeleistung $C_V$ kann ein reversibler Weg in zwei Abschnitten gewählt werden. Der erste ändert die Temperatur auf Festvolumen und trägt zu $nC_V\ln\dfrac{T_f}{T_i}$. Die zweite ändert das Volumen bei konstanter Temperatur $T_f$. Auf dieser Strecke sind $\delta Q_{\mathrm{rev}}=p\,\mathrm{d}V$ und $p=\dfrac{nRT_f}{V}$ also $nR\ln\dfrac{V_f}{V_i}$. Die Summe ist
$$
\Delta S=nC_V\ln\frac{T_f}{T_i}+nR\ln\frac{V_f}{V_i}.
$$

::grafico{f="100*log(x/300)" punti="300,0,pieno;600,69.3,pieno" xmin=200 xmax=700 ymin=-30 ymax=90 nomi="T,ΔS (J/K)" titolo="Entropieänderung eines Körpers mit $C=100\,\mathrm{J/K}$ gegenüber dem Zustand bei $300\,\mathrm{K}$ mit $T$ in Kelvin. Der Punkt bei $600\,\mathrm{K}$ entspricht $100\ln2\,\mathrm{J/K}$."}

:::

:::esempio{titolo="Eisschmelzen"}
Die latente Schmelzwärme des Eises beträgt $\ell_f=3{,}34\cdot10^{5}\,\mathrm{J/kg}$. Zum Schmelzen $0{,}50\,\mathrm{kg}$ Eis $273\,\mathrm{K}$ muss $Q=m\ell_f=1{,}67\cdot10^{5}\,\mathrm{J}$. Die Temperatur bleibt während des Schmelzens konstant, also
$$
\Delta S=\frac{1{,}67\cdot10^{5}\,\mathrm{J}}{273\,\mathrm{K}}\simeq612\,\mathrm{J/K}.
$$
:::

:::esempio{titolo="Freie Ausdehnung und reversibler Weg"}
Ein idealer Gashaufen breitet sich in einem isolierten Behälter in das Vakuum aus. Gas tauscht keine Wärme aus und leistet keine Arbeit gegen Außen, also $\Delta U=0$. Die Energie des idealen Gases hängt nur von der Temperatur ab und hat $T_f=T_i$. Wenn das Volumen verdoppelt, gibt die Formel für die Abweichung zwischen den beiden Zuständen
$$
\Delta S=R\ln2\simeq5{,}76\,\mathrm{J/K}.
$$
Die tatsächliche Wärme ist Null, während Entropie steigt. Die Wärme, die in der Definition von $\Delta S$ erscheint, gehört zu der reversiblen Isotherme, die zwischen den gleichen Zustände vermutet wird.

::grafico{f="2493/x" punti="10,249.3,pieno,A;20,124.65,pieno,B" xmin=0 xmax=30 ymin=0 ymax=320 nomi="V,p (kPa)" titolo="Anfangszustand $A$ und Endzustand $B$ (Volumen in Litern) eines Mols bei $300\,\mathrm{K}$ mit Volumenänderung von $10\,\mathrm{L}$ auf $20\,\mathrm{L}$. Beide liegen auf derselben Isotherme. Bei der freien Expansion durchläuft das Gas keine Gleichgewichtszustände. Die Kurve zeigt daher nicht den tatsächlichen Prozess."}

:::



:::richiamo{titolo="Bereich unter dem Diagramm des umgekehrten"}
Für $0<a<b$ gilt der Bereich zwischen dem Diagramm von $y=\dfrac{1}{x}$, der Achse $x$ und den Geraden $x=a$ und $x=b$ $\ln\dfrac{b}{a}$. Das Ergebnis ist mit Vollkommenheit zu finden und wird auf das Thema Mathe 5. Jahr verwiesen.
:::

::::teorema{#lavoro-isoterma titolo="Arbeit, Wärme und Entropie in einer Isothermie-Erweiterung"}
Eine ideale Gasmenge von $n$ erweitert sich bei konstanter Temperatur von $T$ von Volumen $V_i$ bis Volumen $V_f>V_i$ reversibel. Die Arbeit des Gases und die Wärmeaufnahme sind
$$
W=Q=nRT\ln\frac{V_f}{V_i},
$$
und die Entropie des Gases variiert um $\Delta S=nR\ln\dfrac{V_f}{V_i}$.

:::dimostrazione
Die Arbeit des Gases in einer reversiblen Transformation ist der Bereich unter dem Diagramm von $p$ in Funktion von $V$. Für die Zustandsgleichung bei konstanter Temperatur $p=\dfrac{nRT}{V}$. Das Diagramm ist also $\dfrac{1}{V}$ multipliziert mit der Konstante $nRT$, und ein konstanter Faktor multipliziert die Fläche. Für den Rückruf $W=nRT\ln\dfrac{V_f}{V_i}$.

Die innere Energie eines idealen Gases hängt nur von der Temperatur ab, also $\Delta U=0$. Das erste Prinzip $\Delta U=Q-W$ gibt dann $Q=W$. Die Isotherme ist ein reversibler Weg bei konstanter Temperatur, also $\Delta S=\dfrac{Q}{T}=nR\ln\dfrac{V_f}{V_i}$.
:::
::::

:::esempio{titolo="Doppelter Volumenanstieg auf 300 K"}
Zwei ideale Gasmole bei $300\,\mathrm{K}$ verdoppeln das Volumen von $10\,\mathrm{L}$ bis $20\,\mathrm{L}$. Mit $R=8{,}31\,\mathrm{J/(mol\cdot K)}$ gilt
$$
\begin{aligned}
W=Q&=2\cdot8{,}31\cdot300\cdot\ln2\,\mathrm{J}\simeq3456\,\mathrm{J},\\[6pt]
\Delta S&=\frac{3456\,\mathrm{J}}{300\,\mathrm{K}}\simeq11{,}5\,\mathrm{J/K}.
\end{aligned}
$$
Die Arbeit ist der Bereich unter der Isothermie in der Abbildung. Von der gleichen Formel $\Delta S=2R\ln2\simeq11{,}5\,\mathrm{J/K}$.

::grafico{f="4986/x" area="4986/x;0;10;20" punti="10,498.6,pieno,A;20,249.3,pieno,B" xmin=5 xmax=25 ymin=0 ymax=600 nomi="V,p (kPa)" titolo="Isotherme von zwei Mol bei $300\,\mathrm{K}$ mit $V$ in Litern. Die farbige Fläche zwischen $10\,\mathrm{L}$ und $20\,\mathrm{L}$ hat den Inhalt $3456\,\mathrm{J}$."}

:::

## Gesamtentropie und spontane Prozesse

:::teorema{#entropia-totale titolo="Einen einzigen Satz innerhalb des Haushalts"}
Für einen isolierten Satz, der das System und alle Umgebungen umfasst, die mit ihm interagieren, wird der zweite Grundsatz in Form einer
$$
\Delta S_{\mathrm{tot}}=\Delta S_{\mathrm{sist}}+\Delta S_{\mathrm{amb}}\geq0.
$$
Ein reversibler Prozess gibt Gleichheit und ein irreversibler Prozess gibt eine positive Veränderung. Die Entropie eines Teils kann verringert werden, wenn die Summe der Änderungen dem Haushalt entspricht.
:::

:::esempio{titolo="Übertragung zwischen zwei isolierten Quellen"}
Zwei Quellen a $600$ und $300\,\mathrm{K}$ Austausch $600\,\mathrm{J}$. Um die Übertragung von Wärme auf Kälte zu bewerten, wird der Wärme der ersten und positiven Wärme negatives Vorzeichen zugeordnet. Da die Temperaturen konstant bleiben,
$$
\begin{aligned}
\Delta S_h &= -\frac{600}{600}\,\mathrm{J/K}=-1\,\mathrm{J/K},\\[6pt]
\Delta S_c &= \frac{600}{300}\,\mathrm{J/K}=2\,\mathrm{J/K},\\[6pt]
\Delta S_{\mathrm{tot}} &= 1\,\mathrm{J/K}.
\end{aligned}
$$
Die kalte Quelle empfängt die gleiche Energie, die die Wärme verliert. Seine Zunahme der Entropie ist größer in Form, weil die Temperatur am Nenner ist niedriger. Durch Umkehrung des Stroms würde $\Delta S_{\mathrm{tot}}=-1\,\mathrm{J/K}$, unvereinbar mit einer direkten Übertragung in Einzelhaft, erreicht.

::grafico{assi=0 uguale=1 linee="-3,-0.65 -1,-0.65 -1,0.65 -3,0.65 -3,-0.65;1,-0.65 3,-0.65 3,0.65 1,0.65 1,-0.65" vettori="-0.95,0,0.95,0,600 J" etichette="-2.73,0,600 K;1.3,0,300 K" xmin=-3.5 xmax=3.5 ymin=-1.35 ymax=1.45 titolo="Direkte Übertragung von $600\,\mathrm{J}$. Die Entropie des warmen Reservoirs ändert sich um $-1\,\mathrm{J/K}$ und die des kalten um $+2\,\mathrm{J/K}$."}

:::

::::teorema{#passaggio-diretto titolo="Zeichen der Entropie beim direkten Wärmedurchgang"}
Eine Quelle bei Temperatur $T_h$ gibt die Wärme $Q>0$ direkt auf eine Quelle bei Temperatur $T_c<T_h$ (in Kelvin) ab. Die Gesamtabweichung der Entropie ist
$$
\Delta S_{\mathrm{tot}}=Q\,\frac{T_h-T_c}{T_hT_c}>0.
$$
Für $T_h=600\,\mathrm{K}$, $T_c=300\,\mathrm{K}$ und $Q=600\,\mathrm{J}$ erhalten wir $600\cdot\dfrac{300}{180000}\,\mathrm{J/K}=1\,\mathrm{J/K}$.

:::dimostrazione
Die Wärmequelle verliert bei konstanter Temperatur die Wärme von $Q$, also $\Delta S_h=-\dfrac{Q}{T_h}$. Die kalte Quelle empfängt sie bei konstanter Temperatur, also $\Delta S_c=\dfrac{Q}{T_c}$. Die Summe ist $\Delta S_{\mathrm{tot}}=Q\left(\dfrac{1}{T_c}-\dfrac{1}{T_h}\right)=Q\,\dfrac{T_h-T_c}{T_hT_c}$. Da $Q>0$, $T_h>T_c>0$ und somit $T_h-T_c>0$, ist der Wert positiv. Der Wechsel in die entgegengesetzte Richtung verändert das Vorzeichen von $Q$ und würde $\Delta S_{\mathrm{tot}}<0$ geben, so kann es nicht als einzige Wirkung geschehen.
:::
::::

:::attenzione
Eine adiabatische Transformation hat $Q=0$, aber nicht immer $\Delta S=0$. Die Entropie eines Systems in einer Nebenabtake bleibt nur konstant, wenn die Transformation reversibel ist. In der freien Expansion eines Volumens, das das Volumen verdoppelt, $Q=0$ und $\Delta S=R\ln2\simeq5{,}76\,\mathrm{J/K}>0$.
:::

:::richiamo{titolo="Entropie mit konstanter Wärmeleistung"}
Ein Körper mit konstanter Wärmeleistung von $C$, der von Temperatur $T_i$ auf Temperatur $T_f$ ohne Phasenübergänge wechselt, hat $\Delta S=C\ln\dfrac{T_f}{T_i}$.
:::

::::teorema{#miscelazione titolo="Mischung von zwei gleich großen Massen"}
Zwei Leichen mit der gleichen Masse $m$ und der gleichen spezifischen Wärme $c$, bei Temperaturen $T_1\neq T_2$ (in Kelvin) werden in einem isolierten Behälter in Berührung gebracht und erreichen das Gleichgewicht ohne Phasenübergänge. Die Endtemperatur beträgt $T_f=\dfrac{T_1+T_2}{2}$ und die Gesamtabweichung der Entropie ist
$$
\Delta S_{\mathrm{tot}}=mc\ln\frac{(T_1+T_2)^2}{4T_1T_2}>0.
$$

:::dimostrazione
Das Gefäß ist isoliert, so dass die Summe der ausgetauschten Kalorien null ist: $mc(T_f-T_1)+mc(T_f-T_2)=0$. Daraus folgt, dass $T_f=\dfrac{T_1+T_2}{2}$. Für die Rückrufung sind die Entropie-Änderungen der beiden Körper $mc\ln\dfrac{T_f}{T_1}$ und $mc\ln\dfrac{T_f}{T_2}$ und ihre Summe $mc\ln\dfrac{T_f^2}{T_1T_2}$. Die Ersetzung von $T_f$ hat $T_f^2=\dfrac{(T_1+T_2)^2}{4}$.

Es entspricht $(T_1+T_2)^2-4T_1T_2=(T_1-T_2)^2>0$, weil $T_1\neq T_2$. Also $T_f^2>T_1T_2$ und das Logarithmus Argument ist größer als eins. Der Logarithmus ist also positiv und $\Delta S_{\mathrm{tot}}>0$.
:::
::::

:::esempio{titolo="Heißes und kaltes Wasser"}
$1{,}0\,\mathrm{kg}$ Wasser werden bei $300\,\mathrm{K}$ und $1{,}0\,\mathrm{kg}$ Wasser bei $360\,\mathrm{K}$ gemischt, mit $c=4{,}19\cdot10^{3}\,\mathrm{J/(kg\cdot K)}$. Die Endtemperatur ist $T_f=330\,\mathrm{K}$. Die Veränderungen der Entropie sind
$$
\begin{aligned}
\Delta S_1&=4190\ln\frac{330}{300}\,\mathrm{J/K}\simeq399{,}3\,\mathrm{J/K},\\[6pt]
\Delta S_2&=4190\ln\frac{330}{360}\,\mathrm{J/K}\simeq-364{,}6\,\mathrm{J/K},\\[6pt]
\Delta S_{\mathrm{tot}}&\simeq34{,}8\,\mathrm{J/K}.
\end{aligned}
$$
Kaltes Wasser gewinnt mehr Entropie als heißes Wasser, weil die Wärme, die ausgetauscht wird, $4190\cdot30\,\mathrm{J}\simeq1{,}26\cdot10^{5}\,\mathrm{J}$ durch durch niedrigere Durchschnittstemperaturen geteilt wird.
:::


:::osservazione
Im Zyklus einer Maschine kehrt die Flüssigkeit in den Anfangszustand zurück, so dass ihre Entropieänderung nichts ist. Bei dem echten Motor von $400\,\mathrm{J}$ mit $Q_h=1000\,\mathrm{J}$ bis $600\,\mathrm{K}$ und $Q_c=600\,\mathrm{J}$ bis $300\,\mathrm{K}$ gilt das Wachstum der Entropie der Quellen
$$
\Delta S_{\mathrm{tot}}=\left(-\frac{1000}{600}+\frac{600}{300}\right)\,\mathrm{J/K}
=\frac13\,\mathrm{J/K}.
$$
Der Haushalt weist einen irreversiblen Zyklus auf. Die gleiche Berechnung für den reversiblen Motor, der $500\,\mathrm{J}$ an die kalte Quelle abgibt, gibt Null.
:::

## Mikroskopische Interpretation

:::osservazione{#interpretazione titolo="Makrostate und Mikrostate"}
Ein **Makrostat** beschreibt das System durch mittlere Größen wie Druck, Volumen und Temperatur. Ein **Mikrostat** gibt eine mikroskopische Konfiguration an, die mit dem Makrostat kompatibel ist. Wenn kompatible Mikrozustände vergleichbar sind, ist die Boltzmann Formel $S=k_B\ln\Omega$, wobei $\Omega$ ihre Zahl und $k_B$ die Boltzmann Konstante ist.

Für ein ideales Gas, das bei der gleichen Temperatur ein doppeltes Volumen einnimmt, verdoppelt sich das für die Position jedes Teilchens verfügbare Volumen. Bei $N$ Partikeln steigt die Anzahl der Positionen-Konfigurationen um einen Faktor $2^N$. Die statistische Veränderung ist dann $k_B\ln(2^N)=Nk_B\ln2=nR\ln2$, die mit der auf dem Weg der reversiblen entspricht.

Nach der Expansion ist die Wahrscheinlichkeit, alle Partikel in der ersten Hälfte zu finden $2^{-N}$ in der unabhängigen Partikel-Modell. Bei einer makroskopischen Probe ist dieser Wert vernachlässigbar. Die Berechnung quantifizierbar, weil die spontane Expansion beobachtbar ist, während die spontane Rückkehr zur ursprünglichen Konfiguration äußerst unwahrscheinlich ist.
:::

:::esempio{titolo="Wahrscheinlichkeit der ursprünglichen Konfiguration"}
Mit $N=10$ unabhängigen Partikeln ist die Wahrscheinlichkeit, dass sie alle in der ersten Hälfte des Behälters gefunden werden, $2^{-10}=\dfrac{1}{1024}\simeq9{,}8\cdot10^{-4}$. Mit $N=100$ wird dies $2^{-100}\simeq7{,}9\cdot10^{-31}$. Jedes weitere Teilchen halbiert die Wahrscheinlichkeit, also für ein Mol, mit $N\simeq6{,}02\cdot10^{23}$, ist der Exponent von $2$ $-6{,}02\cdot10^{23}$.
:::
