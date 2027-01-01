---
titolo: "Maxwell-Gleichungen und elektromagnetische Wellen"
sommario: "Wie zeitlich veränderliche Magnetfelder elektrische Felder erzeugen und umgekehrt. Die vier Maxwell-Gleichungen, Aufbau elektromagnetischer Wellen, Energietransport, Intensität und Impuls sowie Polarisation und elektromagnetisches Spektrum."
---

## Induziertes elektrisches Feld

:::richiamo{titolo="Durchlauf und Kreisläufe"}
Wir zerlegen eine Fläche in kleine Teilflächen mit dem Flächeninhalt $\Delta S$. Jeder Teilfläche ordnen wir den Vektor $\Delta\vec{S}$ zu, der senkrecht auf ihr steht und den Betrag $\Delta S$ hat. Der **Fluss** eines Feldes $\vec{B}$ durch die Fläche ist die Summe $\Phi(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{S}$. Nun zerlegen wir eine geschlossene, orientierte Kurve in kleine Wegstücke $\Delta\vec{\ell}$, die in Durchlaufrichtung zeigen. Die **Zirkulation** von $\vec{B}$ längs der Kurve ist die Summe $\Gamma(\vec{B}) = \sum \vec{B} \cdot \Delta\vec{\ell}$. Dieselben Definitionen gelten für das elektrische Feld $\vec{E}$. Zwei Fälle treten besonders häufig auf:

- Wenn das Feld gleichförmig und senkrecht zu einer flachen Fläche von $S$ ist, beträgt der Fluss $B S$.
- Wenn das Feld auf einen Radiuskreis von $r$ tangentiert und an jedem Punkt des Kreises die gleiche Größe hat, beträgt die Zirkulation $2\pi r\,B$.
:::

:::richiamo{titolo="Gesetz von Faraday-Neumann-Lenz"}
Wenn der magnetische Fluss mit einem Stromkreis verbunden variiert mit der Zeit, entwickelt sich ein induzierter EMK $\mathcal{E} = -\dfrac{d\Phi(\vec{B})}{dt}$ in der Schaltung. Der induzierte Strom fließt in die Richtung, die das Magnetfeld, das es erzeugt, gegen die Veränderung des Flusses macht. Siehe das Thema elektromagnetische Induktion.
:::

:::definizione{#campo-elettrico-indotto titolo="Induziertes elektrisches Feld"}
In einem stillen Leiterschleife, der in einem magnetischen Feld liegt, das sich im Laufe der Zeit ändert, schalten sich die Elektronen des Drahtes in Bewegung. Lorentz $q\,\vec{v} \times \vec{B}$ ist nichts über anfänglich stille Ladungen, also ist die Kraft, die sie in Bewegung setzt, eine elektrische Kraft. Das elektrische Feld, das diese Kraft erzeugt, wird als **induzierter elektrischer Bereich** bezeichnet. Es existiert in dem Raum, in dem der magnetische Fluss variiert, auch wenn es keine Leiter gibt, und es atmet nur, um es mit einem Strom zu enthüllen.

Die Arbeit, die das induzierte Feld auf einer Einheitsladung in einer kompletten Reise um die Schleife leistet, ist das induzierte Spannung, also $\mathcal{E} = \Gamma(\vec{E})$ entlang des Drahtes.
:::

:::teorema{#circuitazione-campo-elettrico titolo="Faraday-Neumanns Gesetz für elektrisches Feld"}
Für jeden stationären, geschlossenen Pfad $\gamma$,
$$
\Gamma(\vec{E}) = -\frac{d\Phi(\vec{B})}{dt} ,
$$
wobei $\Phi(\vec{B})$ der magnetische Fluss durch eine Oberfläche ist, die $\gamma$ als Rand hat, mit der Vers $\Delta\vec{S}$, die durch die rechte Handregel im Vergleich zur $\gamma$-Wege-Version gegeben wird. Es ist ein experimentelles Gesetz, das Maxwell von der Leitungsatmosphäre zu einer beliebigen geschlossenen Linie verlängert.

Das Gesetz kann verwendet werden, um das induzierte elektrische Feld zu berechnen, wenn es genügend Symmetrie gibt. Wenn ein homogenes Magnetfeld senkrecht zu einem Kreis im Radius $r = 10\,\mathrm{cm}$ schnell wächst, wächst $0{,}20\,\mathrm{T/s}$, die Kreisung des induzierten Feldes entlang des Umfanges hat den Betrag
$$
|\Gamma(\vec{E})| = \pi r^2 \cdot 0{,}20\,\mathrm{T/s} = \pi \cdot (0{,}10\,\mathrm{m})^2 \cdot 0{,}20\,\mathrm{T/s} \approx 6{,}3 \cdot 10^{-3}\,\mathrm{V} .
$$
:::

:::attenzione{#campo-indotto-non-conservativo}
Das elektrostatische Feld, das durch stille Ladungen erzeugt wird, hat nichts entlang jeder geschlossenen Linie, und deshalb ist es konservative und erlaubt elektrisches Potential. Das induzierte elektrische Feld dagegen hat eine andere Zirkulation als Null, so dass *nicht* konservativer ist und das Potential für dieses Feld nicht definiert ist. Mit $r = 10\,\mathrm{cm}$ und $0{,}20\,\mathrm{T/s}$ ein Elektron, das einmal den Umfang durchläuft, erhält die Arbeit aus dem induzierten Feld $e\,|\Gamma(\vec{E})| = 1{,}60 \cdot 10^{-19}\,\mathrm{C} \cdot 6{,}3 \cdot 10^{-3}\,\mathrm{V} \approx 1{,}0 \cdot 10^{-21}\,\mathrm{J}$, und bei jeder nächsten Runde erhält er wieder die gleiche Arbeit, während er zurück zum Ausgangspunkt.
:::

:::esempio{#campo-indotto-solenoide titolo="Von einer Zylinderspule induziertes elektrisches Feld"}
Ein sehr langer gerader Magnetstrahl hat einen Radius von $a$, und das Magnetfeld ist innerhalb gleichmäßig, parallel zur Achse und variiert schnell $\dfrac{dB}{dt}$; außen ist das Magnetfeld null. Für die Symmetrie des Solenoids sind die Geraden des induzierten Feldes koaxiale Umgrenzungen, auf denen jeweils $\vec{E}$ tangent ist und konstante Form hat. Das Gesetz von Faraday-Neumann gilt für einen Radius von $r$:

- Wenn $r \leq a$, der magnetische Fluss $\pi r^2 B$, dann $2\pi r\,E = \pi r^2 \left| \dfrac{dB}{dt} \right|$ und $E = \dfrac{r}{2} \left| \dfrac{dB}{dt} \right|$;
- Wenn $r \geq a$, der Fluss ist $\pi a^2 B$, weil $B = 0$ außerhalb des Magnetoids, so $E = \dfrac{a^2}{2r} \left| \dfrac{dB}{dt} \right|$.

Mit $a = 3{,}0\,\mathrm{cm}$ und $\left| \dfrac{dB}{dt} \right| = 0{,}40\,\mathrm{T/s}$, in der Entfernung $r = 2{,}0\,\mathrm{cm}$ von der Achse das Feld ist gültig $E = 0{,}010\,\mathrm{m} \cdot 0{,}40\,\mathrm{T/s} = 4{,}0 \cdot 10^{-3}\,\mathrm{V/m}$, und in der Entfernung $r = 6{,}0\,\mathrm{cm}$ gilt $E = \dfrac{(0{,}030\,\mathrm{m})^2}{0{,}12\,\mathrm{m}} \cdot 0{,}40\,\mathrm{T/s} = 3{,}0 \cdot 10^{-3}\,\mathrm{V/m}$. Das induzierte Feld ist ungleich Null, auch außerhalb des Magnets, wo das Magnetfeld verschwindet. Wenn $\vec{B}$ von der Seite aus zeigt und zunimmt, gibt das Lenzsche Gesetz eine im Uhrzeigersinn gerichtete Richtung für die Feldlinien von $\vec{E}$ an.

::grafico{assi=0 uguale=1 unicolore=1 poligoni="1.500,0.000 1.449,0.388 1.299,0.750 1.061,1.061 0.750,1.299 0.388,1.449 0.000,1.500 -0.388,1.449 -0.750,1.299 -1.061,1.061 -1.299,0.750 -1.449,0.388 -1.500,0.000 -1.449,-0.388 -1.299,-0.750 -1.061,-1.061 -0.750,-1.299 -0.388,-1.449 0.000,-1.500 0.388,-1.449 0.750,-1.299 1.061,-1.061 1.299,-0.750 1.449,-0.388" curve="cos(t),sin(t),0,6.29;2.5*cos(t),2.5*sin(t),0,6.29" vettori="-0.45,1,0.45,1,E;0.45,-1,-0.45,-1;-0.6,2.5,0.6,2.5,E;0.6,-2.5,-0.6,-2.5;2.5,0.6,2.5,-0.6;-2.5,-0.6,-2.5,0.6" segmenti="0,0,1.061,-1.061" etichette="-0.1,-0.05,⊙;-0.55,0.45,⊙;0.45,0.45,⊙;-0.55,-0.5,⊙;0.45,-0.5,⊙;0.75,-0.45,a" xmin=-3.2 xmax=3.2 ymin=-3 ymax=3 legenda=0 titolo="Spulenquerschnitt von oben. Das Feld $\vec{B}$ zeigt aus der Zeichenebene heraus und nimmt zu. Innerhalb und außerhalb der Spule verlaufen die induzierten elektrischen Feldlinien als konzentrische Kreise im Uhrzeigersinn"}

:::

## Verschiebungsstrom

:::richiamo{titolo="Ampèresches Gesetz"}
Für konstante Ströme, entlang jeder geschlossenen Gerade $\gamma$ ist $\Gamma(\vec{B}) = \mu_0\, i_{\text{umschl}}$, wobei $i_{\text{umschl}}$ der Strom mit $\gamma$ verkettet ist, d.h. der Strom, der eine beliebige Oberfläche durchläuft, die $\gamma$ als Rand hat. Es wird auf das Thema der Quellen des Magnetfeldes verwiesen.
:::

:::osservazione{#problema-condensatore titolo="Ampere-Theoretik und Kondensator, der sich auflädt"}
Ein Plattenkondensator füllt sich durch einen Draht, der durch den Strom $i$ fließt. Sie wählen einen Umfang $\gamma$ um den Draht und zwei Oberflächen, die $\gamma$ als Rand haben. Die flache Oberfläche $S_1$ wird durch den Draht quer, so dass der Strom angebunden ist $i$. Die Oberfläche $S_2$ in Form eines Beutels verläuft stattdessen zwischen den Kondensatorplatten, wo es keine Ladungen gibt, also ist der Strom, der durch sie fließt, nichts. Mit den beiden Oberflächen würde das Ampere-Theorem zwei verschiedene Werte der gleichen Zirkulation $\Gamma(\vec{B})$ geben, so dass es in Form der Erinnerung nicht auf unterschiedliche Ströme angewendet wird.

Zwischen den Platten jedoch gibt es ein elektrisches Feld, das wächst, wenn der Kondensator lädt, und sein Fluss durch $S_2$ erhöht. Maxwell vollendete Ampères Gesetz, indem er einen Begriff hinzufügte, der die Änderungsrate dieses Flusses beinhaltete.

::grafico{assi=0 uguale=1 linee="0,0 5,0;6,0 10,0;5,-1.4 5,1.4;6,-1.4 6,1.4" curve="2.5+0.25*cos(t),sin(t),0,6.29" segmenti="2.5,1,3.2,1.7;3.2,1.7,4.2,1.95;4.2,1.95,5.5,1.95;5.5,1.95,5.5,-1.95;5.5,-1.95,4.2,-1.95;4.2,-1.95,3.2,-1.7;3.2,-1.7,2.5,-1" vettori="0.4,0,1.5,0,i;7.6,0,8.7,0,i" etichette="2.0,1.2,γ;1.8,-0.55,S₁;3.6,2.25,S₂;4.4,-1.15,+q;6.2,-1.15,−q" xmin=-0.3 xmax=10.3 ymin=-2.5 ymax=2.6 legenda=0 titolo="Beim Laden des Kondensators wird die ebene Fläche $S_1$ vom Strom $i$ durchsetzt. Die Fläche $S_2$ mit demselben Rand $\gamma$ verläuft zwischen den Platten, wo sich keine Ladungen bewegen"}

:::

:::definizione{#corrente-di-spostamento titolo="Verschiebungsstrom"}
Der **verschiebende Strom** durch eine Fläche ist
$$
i_s = \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} ,
$$
Dabei ist $\Phi(\vec{E})$ der elektrische Fluss durch die Fläche. Der Verschiebungsstrom wird in Ampere gemessen, denn $\varepsilon_0 \Phi(\vec{E})$ hat die Einheit $\mathrm{C^2/(N\cdot m^2)} \cdot \mathrm{N\cdot m^2/C} = \mathrm{C}$ und seine zeitliche Ableitung somit die Einheit $\mathrm{C/s} = \mathrm{A}$. Im Gegensatz zum Leitungsstrom beruht der Verschiebungsstrom *nicht* auf einer Bewegung von Ladungen, sondern auf der Änderung des elektrischen Felds. Nimmt das homogene Feld zwischen zwei Kondensatorplatten der Fläche $S = 0{,}025\,\mathrm{m^2}$ mit der Rate $\dfrac{dE}{dt} = 2{,}0 \cdot 10^{12}\,\mathrm{V/(m\cdot s)}$ zu, so beträgt der elektrische Fluss $E S$ und für den Verschiebungsstrom gilt
$$
i_s = \varepsilon_0 S \frac{dE}{dt} = 8{,}85 \cdot 10^{-12} \cdot 0{,}025 \cdot 2{,}0 \cdot 10^{12}\,\mathrm{A} \approx 0{,}44\,\mathrm{A} .
$$
:::

:::esempio{#corrente-spostamento-condensatore titolo="Verschiebungsstrom in einem Plattenkondensator"}
Ein Plattenkondensator im Vakuum hat Platten mit einer Fläche von $S$ und lädt bei einem Strom von $i = \dfrac{dq}{dt}$ auf, wobei $q$ die Ladung auf der positiven Platte ist. Vernachlässigende Kanteneffekte, das Feld zwischen den Platten ist einheitlich und gleich $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{q}{\varepsilon_0 S}$. Der Fluss durch eine Oberfläche zwischen und parallel zu den Platten ist daher
$$
\Phi(\vec{E}) = E S = \frac{q}{\varepsilon_0} ,
\qquad \text{also} \qquad
i_s = \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} = \frac{dq}{dt} = i .
$$
Der Verschiebungsstrom zwischen den Platten entspricht dem Strom in den Drähten und setzt den Strom fort, in dem die Leitung stoppt. Mit $i = 0{,}50\,\mathrm{A}$ und $S = 0{,}010\,\mathrm{m^2}$ Das Feld zwischen den Kondensatorplatten wächst schnell $\dfrac{dE}{dt} = \dfrac{i}{\varepsilon_0 S} = \dfrac{0{,}50}{8{,}85 \cdot 10^{-12} \cdot 0{,}010}\,\mathrm{V/(m\cdot s)} \approx 5{,}6 \cdot 10^{12}\,\mathrm{V/(m\cdot s)}$.
:::

:::teorema{#legge-ampere-maxwell titolo="Ampère-Maxwell-Gesetz"}
Für jeden orientierten geschlossenen Pfad $\gamma$ und jede von $\gamma$ begrenzte und nach der rechten Regel ausgerichtete Fläche,
$$
\Gamma(\vec{B}) = \mu_0 \left( i_{\text{umschl}} + i_s \right) = \mu_0\, i_{\text{umschl}} + \mu_0 \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} ,
$$
wobei $i_{\text{umschl}}$ der Leitstrom durch die Oberfläche ist und $\Phi(\vec{E})$ der elektrische Fluss durch dieselbe Oberfläche. Dieses Gesetz ist eines von Maxwells Postulaten und wurde durch die experimentelle Entdeckung elektromagnetischer Wellen bestätigt.

Das Gesetz besagt, dass sowohl Ströme als auch zeitveränderliche elektrische Felder ein Magnetfeld erzeugen. Für konstante Ströme ändert sich der Fluss $\Phi(\vec{E})$ nicht, und Ampères Gesetz wird wiedererlangt. In einem Kondensator, der mit $i = 0{,}50\,\mathrm{A}$ geladen wird, ist die $\gamma$ lange Kreisung $\mu_0 i = 4\pi \cdot 10^{-7} \cdot 0{,}50\,\mathrm{T\cdot m} \approx 6{,}3 \cdot 10^{-7}\,\mathrm{T\cdot m}$ wert, sowohl mit der Oberfläche $S_1$, die durch den Leitungsstrom durchquert wird, als auch mit der durch den Bewegungsstrom kreuzten Oberfläche $S_2$.
:::

:::esempio{#campo-magnetico-condensatore titolo="Magnetfeld zwischen den Kondensatorplatten eines Kondensators"}
Ein Plattenkondensator mit kreisförmigen Kondensatorplatten im Radius von $R$ geladen mit dem Strom $i$. Zwischen den Kondensatorplatten ist das elektrische Feld gleichmäßig, und die Geschwindigkeit, mit der es wächst, wird wie im Plattenkondensator des Beispiels auf dem Verschiebenstrom mit $S = \pi R^2$, das heißt $\dfrac{dE}{dt} = \dfrac{i}{\varepsilon_0 \pi R^2}$. Für Symmetrie sind die Geraden von $\vec{B}$ kohärente Umgrenzungen mit den Kondensatorplatten. Das Gesetz von Ampère-Maxwell gilt für einen Umfang von $r$ parallel zu den Kondensatorplatten und zwischen ihnen; der Kreis, den es begrenzt, wird nicht durch Leitungsströme durchquert.

- Wenn $r \leq R$, der Fluss ist $\Phi(\vec{E}) = E\,\pi r^2$, also $2\pi r\,B = \mu_0 \varepsilon_0\,\pi r^2 \dfrac{i}{\varepsilon_0 \pi R^2}$ und $B = \dfrac{\mu_0\, i\, r}{2\pi R^2}$.
- Wenn $r \geq R$, das elektrische Feld außerhalb der Platten Null, also $\Phi(\vec{E}) = E\,\pi R^2$ und $B = \dfrac{\mu_0\, i}{2\pi r}$, wie für einen geraden Draht ist.

Mit $R = 4{,}0\,\mathrm{cm}$ und $i = 1{,}0\,\mathrm{A}$ Das Feld auf dem Rand der Kondensatorplatte ist gültig $B = \dfrac{4\pi \cdot 10^{-7} \cdot 1{,}0}{2\pi \cdot 0{,}040}\,\mathrm{T} = 5{,}0 \cdot 10^{-6}\,\mathrm{T}$.

::grafico{f="min(1.25*x,20/x)" punti="4,5,pieno" segmenti="4,0,4,5" xmin=0 xmax=12 ymin=0 ymax=6 nomi="r,B" legenda=0 titolo="Magnetfeld in $\mu\mathrm{T}$ als Funktion des Achsenabstands $r$ in $\mathrm{cm}$ für $R = 4{,}0\,\mathrm{cm}$ und $i = 1{,}0\,\mathrm{A}$. Es wächst bis zum Plattenrand linear und nimmt danach wie $\dfrac{1}{r}$ ab"}

:::

## Maxwell-Gleichungen

:::teorema{#equazioni-di-maxwell titolo="Maxwell-Gleichungen"}
In einem Vakuum, für jede geschlossene Oberfläche und jeden orientierte geschlossenen Pfad erfüllen die elektrischen und magnetischen Felder die vier Gleichungen
$$
\begin{cases}
\Phi(\vec{E}) = \dfrac{Q}{\varepsilon_0} & \text{(geschlossene Oberfläche)} \\[10pt]
\Phi(\vec{B}) = 0 & \text{(geschlossene Oberfläche)} \\[10pt]
\Gamma(\vec{E}) = -\dfrac{d\Phi(\vec{B})}{dt} & \text{(geschlossene Kurve)} \\[10pt]
\Gamma(\vec{B}) = \mu_0 \left( i_{\text{umschl}} + \varepsilon_0 \dfrac{d\Phi(\vec{E})}{dt} \right) & \text{(geschlossene Kurve)}
\end{cases}
$$
wobei $Q$ die Last in der geschlossenen Fläche ist; in den letzten beiden Gleichungen werden die Ströme durch eine Fläche berechnet, die die Gerade als Rand hat. Sie sind postuliert und versammeln Gauß-Theorem für das elektrische Feld, Gauß-Theorem für das Magnetfeld, das Faraday-Neumann-Gesetz und das Ampère-Maxwell-Gesetz.

Zusammen mit der Lorentz-Kraft $\vec{F} = q\vec{E} + q\,\vec{v} \times \vec{B}$, die beschreibt, wie Felder auf Ladungen wirken, beschreiben Maxwells Gleichungen alle elektrischen und magnetischen Phänomene der klassischen Physik. Zum Beispiel erzeugt eine Ladung von $2{,}0\,\mathrm{nC}$ in einer geschlossenen Fläche für die erste Gleichung durch sie den Fluss $\Phi(\vec{E}) = \dfrac{2{,}0 \cdot 10^{-9}}{8{,}85 \cdot 10^{-12}}\,\mathrm{V\cdot m} \approx 2{,}3 \cdot 10^{2}\,\mathrm{V\cdot m}$, unabhängig von der Form der Oberfläche.
:::

:::osservazione{#significato-equazioni-maxwell titolo="Bedeutung der vier Gleichungen"}
- Gauß's Theorie für das elektrische Feld sagt, dass elektrische Ladungen die Quellen des elektrischen Feldes sind, also beginnen die Geraden von $\vec{E}$ mit positiven Ladungen und kommen zu negativen Ladungen.
- Gauß's Theorie für das Magnetfeld sagt, dass der Strom von $\vec{B}$ durch eine geschlossene Oberfläche immer null ist, so dass es keine isolierten Magnetpole gibt und die Geraden von $\vec{B}$ geschlossen sind.
- Faradays Gesetz besagt, dass ein sich veränderndes Magnetfeld ein elektrisches Feld mit geschlossenen Feldlinien und einer nichtzero-Zirkulation erzeugt.
- Das Ampère-Maxwell-Gesetz besagt, dass das Magnetfeld durch Ströme und durch unterschiedliche elektrische Felder erzeugt wird.

Wenn die Felder nicht im Laufe der Zeit variieren, sind die Ableitungen der Ströme null und die Gleichungen für $\vec{E}$ trennen sich von denen für $\vec{B}$; dann finden sich Elektrostatische und Magnetostatika.
:::

:::osservazione{#campi-che-si-generano titolo="Felder, die sich gegenseitig erzeugen"}
In einer Region ohne Ladungen oder Ströme, $Q = 0$ und $i_{\text{umschl}} = 0$, und die letzten beiden Gleichungen werden
$$
\Gamma(\vec{E}) = -\frac{d\Phi(\vec{B})}{dt} ,
\qquad
\Gamma(\vec{B}) = \mu_0 \varepsilon_0 \frac{d\Phi(\vec{E})}{dt} .
$$
Ein sich veränderndes Magnetfeld erzeugt ein sich veränderndes elektrisches Feld, das wiederum ein sich veränderndes Magnetfeld erzeugt. Die beiden Felder können sich so sogar weit von den Ladungen, die sie produzierten und sich durch den Raum verbreiten können, gegenseitig stützen. Aus dieser Eigenschaft abgeleitet Maxwell die Existenz von **elektromagnetischen Wellen**.
:::

## Elektromagnetische Wellen

:::osservazione{#produzione-onde titolo="Wie elektromagnetische Wellen entstehen"}
Eine feste Ladung erzeugt nur ein elektrostatisches Feld, und eine gleichmäßige Geradebewegung erzeugt auch ein Magnetfeld, das sich mit ihr bewegt. Eine **beschleunigte Ladung** dagegen strahlt eine elektromagnetische Welle aus, die sich von der Ladung entfernt. In einer Antenne schwingen die Elektronen an einem Leiter mit der Frequenz $f$ des Wechselstroms, der durch einen Schwingkreis erzeugt wird, und die Antenne sendet eine Welle derselben Frequenz; bei der Schaltung $LC$ wird auf das Thema über den Wechselstrom und den Transformator verwiesen.

Maxwells Wellen wurden von Hertz zwischen 1886 und 1888 erzeugt und geoffenbart. Eine schwingende Entladung zwischen zwei Leitern strahlte die Welle aus, und ein Funke sprang in wenigen Metern Entfernung in den Bruch eines Metallrings, der als Empfänger diente. Hertz maß die Wellenlänge und die Frequenz der erzeugten Wellen und erntete eine Ausbreitungsrate, die der Lichtgeschwindigkeit nahe war.
:::

:::definizione{#onda-elettromagnetica titolo="Elektromagnetische Wellen"}
Eine **elektromagnetische Welle** ist eine Störung, die sich durch den Raum als unterschiedliche elektrische und magnetische Felder, die durch Maxwells Gleichungen verbunden sind, ausbreitet. Weit entfernt von der Quelle hat die Welle folgende Eigenschaften:

- An jedem Punkt sind $\vec{E}$ und $\vec{B}$ senkrecht zueinander und zur Ausbreitungsrichtung, so dass die Welle **transversal** ist.
- Das Kreuzprodukt $\vec{E} \times \vec{B}$ weist in die Ausbreitungsrichtung.
- Die beiden Felder schwingen sich in der Phase: Sie erreichen null und ihre Maximalwerte gleichzeitig.
- Die Welle kann sich in einem Vakuum, ohne ein materielles Medium, ausbreiten.

Das Mondlicht, das von der Erde um $3{,}84 \cdot 10^{8}\,\mathrm{m}$ entfernt ist, durchquert den leeren Raum und kommt nach $\dfrac{3{,}84 \cdot 10^{8}}{3{,}00 \cdot 10^{8}}\,\mathrm{s} = 1{,}28\,\mathrm{s}$.

::grafico{assi=0 uguale=1 linee="0,0 10.2,0;0,0 0,2.2;0,0 -1.1,-1.1" curve="t,1.5*sin(t),0,9.42;t-0.6*sin(t),-0.6*sin(t),0,9.42" vettori="1.571,0,1.571,1.5,E;1.571,0,0.971,-0.6,B;8.6,-1.5,10.1,-1.5,c" etichette="10.4,-0.05,x;0.15,2.35,y;-1.4,-1.3,z" xmin=-1.7 xmax=10.8 ymin=-2 ymax=2.6 legenda=0 titolo="Elektromagnetische Welle entlang der $x$-Achse. Das elektrische Feld schwingt entlang $y$, das magnetische phasengleich entlang $z$. Der Vektor $\vec{E} \times \vec{B}$ zeigt in Ausbreitungsrichtung"}

:::

:::teorema{#velocita-della-luce titolo="Geschwindigkeit der elektromagnetischen Wellen"}
Aus Maxwells Gleichungen folgt, dass elektromagnetische Wellen in einem Vakuum mit Geschwindigkeit
$$
c = \frac{1}{\sqrt{\varepsilon_0 \mu_0}} .
$$
Die Ableitung erfordert Mathematik über das High School Niveau hinaus, so dass nur das Ergebnis hier gegeben ist. Das Produkt der beiden Konstanten ist
$$
\varepsilon_0 \mu_0 = 8{,}85 \cdot 10^{-12} \cdot 4\pi \cdot 10^{-7}\,\mathrm{s^2/m^2} \approx 1{,}112 \cdot 10^{-17}\,\mathrm{s^2/m^2} ,
$$
somit
$$
c = \frac{1}{\sqrt{1{,}112 \cdot 10^{-17}}}\,\mathrm{m/s} = \frac{1}{3{,}335 \cdot 10^{-9}}\,\mathrm{m/s} \approx 3{,}00 \cdot 10^{8}\,\mathrm{m/s} .
$$
Dieser Wert stimmt mit der gemessenen Lichtgeschwindigkeit überein, und aus dieser Vereinbarung kam Maxwell zu dem Schluss, dass Licht eine elektromagnetische Welle ist. Die Geschwindigkeit $c$ ist unabhängig von der Frequenz und der Amplitude der Welle.
:::

:::teorema{#relazione-e-cb titolo="Verhältnis zwischen den Feldern einer Welle"}
In einer elektromagnetischen Welle, die sich in einem Vakuum ausbreitet, erfüllen die Größen der beiden Felder an jedem Punkt und sofort
$$
E = c B .
$$
Diese Beziehung folgt auch aus Maxwells Gleichungen. Es gibt das Magnetfeld der Welle, wenn das elektrische Feld bekannt ist. Ein elektrisches Feld von $600\,\mathrm{V/m}$ entspricht dem Magnetfeld $B = \dfrac{600}{3{,}00 \cdot 10^{8}}\,\mathrm{T} = 2{,}0 \cdot 10^{-6}\,\mathrm{T}$. Daher ist die magnetische Kraft der Welle, die sich mit einer Geschwindigkeit von $v \ll c$ bewegt, von Modul zu Betrag $q v B = q E \dfrac{v}{c}$, viel kleiner als die elektrische Kraft $q E$.
:::

## Sinusförmige ebene Wellen

:::definizione{#onda-piana-sinusoidale titolo="Sinusförmige ebene Welle"}
Eine Welle wird **Plane** genannt, wenn die Felder in einem gegebenen Zeitpunkt an allen Punkten in jeder Ebene senkrecht zur Ausbreitungsrichtung gleich sind. Weit entfernt von einer kleinen Quelle ist die Welle ungefähr eben. Eine Ebene Welle entlang der positiven $x$ Achse ist **sinusoidal** wenn ihre Felder sind
$$
E(x,t) = E_0 \sin(kx - \omega t) ,
\qquad
B(x,t) = B_0 \sin(kx - \omega t) ,
$$
mit $B_0 = \dfrac{E_0}{c}$. Die positiven Konstanten in den Formeln haben die folgenden Namen:

- $E_0$ und $B_0$ sind die **Amplituden** der beiden Felder.
- $k = \dfrac{2\pi}{\lambda}$ ist die **Wellenzahl**, wobei die **Wellenlänge** $\lambda$ der Abstand zwischen aufeinander folgenden Kämmen in einem gegebenen Zeitpunkt ist.
- $\omega = \dfrac{2\pi}{T} = 2\pi f$ ist die **Kreisfrequenz**, wobei die **Periode**$T$ die Zeit für eine vollständige Schwingung an einem festen Punkt ist und $f = \dfrac{1}{T}$ die**Frequenz**.

Die Wellenzahl wird in $\mathrm{rad/m}$ und die Kreisfrequenz in $\mathrm{rad/s}$ gemessen. Zum Moment $t = 0$, das elektrische Feld ist $E_0 \sin(kx)$, die wiederholt, wenn $x$ steigt um $\lambda$, weil $k\lambda = 2\pi$.

::grafico{f="2*sin(pi*x/4)" segmenti="2,2.5,10,2.5;2,0,2,2;10,0,10,2" punti="2,2,pieno;10,2,pieno" etichette="5.7,2.75,λ;2.3,1.0,E₀" xmin=0 xmax=18 ymin=-3 ymax=3 nomi="x,E" titolo="Elektrisches Feld einer Sinuswelle zum Zeitpunkt $t = 0$. Benachbarte Wellenberge haben den Abstand einer Wellenlänge $\lambda$. Die Höhe eines Wellenbergs ist die Amplitude $E_0$"}

:::

::::teorema{#relazione-lambda-f titolo="Verhältnis zwischen Wellenlänge und Frequenz"}
Für eine sinusförmige elektromagnetische Welle im Vakuum,
$$
c = \lambda f = \frac{\omega}{k} .
$$
Die Welle bewegt sich also in einer Periode über eine Wellenlänge. Ist die Frequenz oder die Wellenlänge bekannt, gibt die Beziehung die andere an. Die WLAN-Wellen mit $f = 2{,}4\,\mathrm{GHz}$ haben eine Wellenlänge von $\lambda = \dfrac{c}{f} = \dfrac{3{,}00 \cdot 10^{8}}{2{,}4 \cdot 10^{9}}\,\mathrm{m} = 0{,}125\,\mathrm{m}$.

:::dimostrazione
Die Idee ist, ein reisendes Profil in der Wellengleichung zu identifizieren. Faktor $k$ aus dem Argument des Sinus ergibt
$$
E(x,t) = E_0 \sin\left( k \left( x - \frac{\omega}{k}\, t \right) \right) .
$$
In der Zeit $t$ ist das Feld in Punkt $x$ gleich dem Feld, das in Punkt $0$ in Punkt $x - \dfrac{\omega}{k}\, t$ war. Das Feldprofil transliert dann ohne sich zu verformen, und im Laufe der Zeit $t$ geht es in der Entfernung $\dfrac{\omega}{k}\, t$; daher beträgt seine Geschwindigkeit $\dfrac{\omega}{k}$. Diese Geschwindigkeit ist die Geschwindigkeit $c$ der Welle, also $c = \dfrac{\omega}{k}$. $\omega = \dfrac{2\pi}{T}$ und $k = \dfrac{2\pi}{\lambda}$
$$
c = \frac{2\pi}{T} \cdot \frac{\lambda}{2\pi} = \frac{\lambda}{T} = \lambda f .
$$
:::
::::

:::esempio{titolo="Eine Welle Gleichung lesen"}
Das elektrische Feld einer Welle ist $E(x,t) = 80 \sin\left( 1{,}0 \cdot 10^{7}\,x - 3{,}0 \cdot 10^{15}\,t \right)$, mit $E$ in $\mathrm{V/m}$, $x$ in Metern und $t$ in Sekunden. Aus dem Vergleich mit der Formel der Sinuswelle geht hervor, dass es $E_0 = 80\,\mathrm{V/m}$, $k = 1{,}0 \cdot 10^{7}\,\mathrm{rad/m}$ und $\omega = 3{,}0 \cdot 10^{15}\,\mathrm{rad/s}$ ist. Also gilt
$$
\lambda = \frac{2\pi}{k} \approx 6{,}3 \cdot 10^{-7}\,\mathrm{m} ,
\qquad
f = \frac{\omega}{2\pi} \approx 4{,}8 \cdot 10^{14}\,\mathrm{Hz} ,
\qquad
B_0 = \frac{E_0}{c} \approx 2{,}7 \cdot 10^{-7}\,\mathrm{T} .
$$
Das Verhältnis $\dfrac{\omega}{k} = 3{,}0 \cdot 10^{8}\,\mathrm{m/s}$ ist gleich $c$, wie es für eine Welle im Vakuum sein muss. Die Wellenlänge von etwa $630\,\mathrm{nm}$ liegt im sichtbaren Bereich.
:::

## Energie und Intensität

:::richiamo{titolo="Energiedichte der Felder"}
Im Vakuum hat das elektrische Feld Energiedichte $u_E = \dfrac{1}{2} \varepsilon_0 E^2$, wie es beim Plattenkondensator der Fall ist, und das Magnetfeld Energiedichte $u_B = \dfrac{B^2}{2\mu_0}$, wie es beim Magnetoid in der Thematik Selbstinduktion, RL- und magnetische Energie erzeugt wird.
:::

::::teorema{#densita-energia-onda titolo="Energiedichte einer Welle"}
In einer elektromagnetischen Welle im Vakuum sind die elektrischen und magnetischen Energiedichten an jedem Punkt und jedem Augenblick gleich, und die Gesamtenergiedichte ist
$$
u = u_E + u_B = \varepsilon_0 E^2 .
$$
Die Hälfte der Energie der Welle ist somit mit dem Magnetfeld assoziiert. In einer sinusförmigen Welle oszilliert $E^2$, und der Durchschnitt von $\sin^2$ über einen Zeitraum beträgt $\dfrac{1}{2}$, wie bei wechselnden Strömen. Die durchschnittliche Energiedichte ist daher
$$
\bar{u} = \frac{1}{2} \varepsilon_0 E_0^2 = \varepsilon_0 E_{\text{eff}}^2 ,
\qquad \text{mit} \qquad
E_{\text{eff}} = \frac{E_0}{\sqrt{2}} ,
$$
wobei $E_{\text{eff}}$ der **root-mean-square-Wert** des elektrischen Feldes ist. Mit $E_{\text{eff}} = 50\,\mathrm{V/m}$ gilt $\bar{u} = 8{,}85 \cdot 10^{-12} \cdot 50^2\,\mathrm{J/m^3} \approx 2{,}2 \cdot 10^{-8}\,\mathrm{J/m^3}$.

:::dimostrazione
Die Beziehung zwischen den Feldern in einer Welle ergibt $B = \dfrac{E}{c}$, und der Ausdruck für die Geschwindigkeit der elektromagnetischen Wellen ergibt $c^2 = \dfrac{1}{\varepsilon_0 \mu_0}$. Substitution in die magnetische Energiedichte
$$
u_B = \frac{B^2}{2\mu_0} = \frac{E^2}{2\mu_0 c^2} = \frac{\varepsilon_0 \mu_0 E^2}{2\mu_0} = \frac{1}{2} \varepsilon_0 E^2 = u_E .
$$
Die Gesamtdichte beträgt daher $u = 2 u_E = \varepsilon_0 E^2$.
:::
::::

:::definizione{#intensita-onda titolo="Wellenintensität"}
Die **Intensität** $I$ einer Welle ist die durchschnittliche Energie, die eine Fläche von $1\,\mathrm{m^2}$ senkrecht zur Ausbreitungsrichtung in einer Sekunde durchquert. Wenn die mittlere Leistung der Welle $P$ gleichmäßig über eine senkrechte Fläche von $S$ verteilt ist, ist die Intensität
$$
I = \frac{P}{S} ,
$$
und es wird im $\mathrm{W/m^2}$ gemessen. Da $I$ Intensität bezeichnet, bezeichnet der Kleinbuchstabe $i$ die aktuelle in diesem Kapitel. Ein Laserpointer, der $1{,}0\,\mathrm{mW}$ auf einem $1{,}0\,\mathrm{mm^2}$-Abschnitt ausstrahlt, erzeugt die Intensität $I = \dfrac{1{,}0 \cdot 10^{-3}\,\mathrm{W}}{1{,}0 \cdot 10^{-6}\,\mathrm{m^2}} = 1{,}0 \cdot 10^{3}\,\mathrm{W/m^2}$.
:::

::::teorema{#intensita-campo-efficace titolo="Intensität und elektrisches Feld"}
Die Intensität einer sinusförmigen elektromagnetischen Welle in einem Vakuum ist
$$
I = c\,\bar{u} = c\,\varepsilon_0 E_{\text{eff}}^2 = \frac{1}{2}\, c\,\varepsilon_0 E_0^2 .
$$
Die Intensität ist proportional zum Quadrat des Feldes, also verdoppelt sich die Amplitude die Intensität. Das rms Feld kann aus der Intensität mit $E_{\text{eff}} = \sqrt{\dfrac{I}{c\,\varepsilon_0}}$ gefunden werden. Für den Laserpointer mit einer Intensität von $1{,}0 \cdot 10^{3}\,\mathrm{W/m^2}$
$$
E_{\text{eff}} = \sqrt{\frac{1{,}0 \cdot 10^{3}}{3{,}00 \cdot 10^{8} \cdot 8{,}85 \cdot 10^{-12}}}\,\mathrm{V/m} \approx 6{,}1 \cdot 10^{2}\,\mathrm{V/m} .
$$

::grafico{assi=0 uguale=1 linee="1,0 5,0;1,2 5,2" curve="5+0.35*cos(t),1+sin(t),0,6.29;1+0.35*cos(t),1+sin(t),-1.571,1.571" segmenti="1,-0.4,5,-0.4" vettori="5.5,1,7.3,1,c" etichette="2.7,-0.8,c Δt;5.45,2.2,S" xmin=0.2 xmax=7.8 ymin=-1.2 ymax=2.6 legenda=0 titolo="In der Zeit $\Delta t$ strömt durch die Fläche $S$ die Energie des Zylinders mit Grundfläche $S$ und Höhe $c\,\Delta t$, also $\bar{u}\,S\,c\,\Delta t$"}

:::dimostrazione
Die Welle bewegt sich eine Distanz $c\,\Delta t$ in Zeit $\Delta t$. Somit ist die Energieübergangsfläche $S$ in dieser Zeit die gesamte Energie in einem Zylinder der Grundfläche $S$ und Höhe $c\,\Delta t$ unmittelbar davor. Das Volumen des Zylinders ist $S\,c\,\Delta t$, also ist die durchschnittliche Energieüberschreitung $S$ $\bar{u}\,S\,c\,\Delta t$. Die Verteilung durch die Zeit $\Delta t$ und Fläche $S$ gibt die Intensität
$$
I = \frac{\bar{u}\,S\,c\,\Delta t}{S\,\Delta t} = c\,\bar{u} .
$$
$\bar{u} = \varepsilon_0 E_{\text{eff}}^2 = \dfrac{1}{2} \varepsilon_0 E_0^2$ zu ersetzen, gibt die beiden anderen Ausdrücke an.
:::
::::

:::teorema{#sorgente-puntiforme titolo="Intensität einer Punktquelle"}
Eine Punktquelle, die in allen Richtungen gleichmäßig eine durchschnittliche Leistung $P$ in einem Medium ausstrahlt, das keine Energie absorbiert, erzeugt eine Intensität bei Abstand $r$, die durch
$$
I = \frac{P}{4\pi r^2} .
$$
Die Formel folgt aus der Erhaltung der Energie. Die Leistung $P$ kreuzt jede Kugel, die sich auf die Quelle konzentriert und verteilt sich gleichmäßig über ihre Fläche $4\pi r^2$. Die Intensität sinkt also als $\dfrac{1}{r^2}$, und das rms-Feld, proportional zu $\sqrt{I}$, sinkt als $\dfrac{1}{r}$. Eine Lampe, die $60\,\mathrm{W}$ elektromagnetische Strahlung ausstrahlt, produziert bei $r = 3{,}0\,\mathrm{m}$ die Intensität $I = \dfrac{60}{4\pi \cdot 3{,}0^2}\,\mathrm{W/m^2} \approx 0{,}53\,\mathrm{W/m^2}$.
:::

## Impuls und Strahlungsdruck

:::teorema{#quantita-di-moto-onda titolo="Strahlungsimpuls"}
Eine elektromagnetische Welle, die die Energie $U$ im Vakuum trägt, trägt auch einen Impuls von Größenordnung
$$
p = \frac{U}{c} ,
$$
in Richtung der Ausbreitung gerichtet. Das Ergebnis folgt aus Maxwells Gleichungen und wird durch Messungen der Kraft bestätigt, die ein Lichtstrahl auf einen Spiegel ausübt, der von einer dünnen Faser suspendiert wird. Der Faktor $\dfrac{1}{c}$ ist sehr klein, so dass selbst für große Energien der Lichtimpuls klein ist. Ein Laserimpuls von Energie $2{,}0\,\mathrm{J}$ transportiert $p = \dfrac{2{,}0}{3{,}00 \cdot 10^{8}}\,\mathrm{kg\cdot m/s} \approx 6{,}7 \cdot 10^{-9}\,\mathrm{kg\cdot m/s}$.
:::

:::richiamo{titolo="Impulssatz"}
Wenn sich während eines Zeitintervalls $\Delta t$ das Impuls eines Objekts um $\Delta p$ ändert, hat die auf es wirkende durchschnittliche Kraft den Betrag $F = \dfrac{\Delta p}{\Delta t}$.
:::

::::teorema{#pressione-di-radiazione titolo="Strahlungsdruck"}
Eine Welle von $I$ Intensität beeinflusst senkrecht eine flache Oberfläche. Dann übt die Welle auf der Oberfläche eine Kraft senkrecht zu ihr, und das Verhältnis zwischen dem Kraftbetrag und der Fläche, sagte **Strahlungsdruck**, ist gültig

- $p_{\text{Str}} = \dfrac{I}{c}$ wenn die Oberfläche die gesamte Strahlung absorbiert;
- $p_{\text{Str}} = \dfrac{2I}{c}$ wenn die Oberfläche die gesamte Strahlung reflektiert.

Die Sonnenstrahlung in der Nähe der Erde außerhalb der Atmosphäre hat eine Intensität von etwa $1360\,\mathrm{W/m^2}$, und auf einer Oberfläche, die sie absorbiert, erzeugt sie den Druck $p_{\text{Str}} = \dfrac{1360}{3{,}00 \cdot 10^{8}}\,\mathrm{Pa} \approx 4{,}5 \cdot 10^{-6}\,\mathrm{Pa}$, etwa $4 \cdot 10^{-11}$ Mal Luftdruck. Dieser Druck wirkt nur auf sehr leichte Körper mit einer großen Oberfläche, wie z. B. Sonnensegel, und auf Kometenstaub, der einen von der Sonne abgewandten Schweif bildet.

:::dimostrazione
$S$ sei die Fläche der Oberfläche. In der Zeit $\Delta t$ kommt auf der Oberfläche die Energie $U = I\,S\,\Delta t$, die durch das Gesetz des Impulses der Strahlung der Impuls $\dfrac{U}{c} = \dfrac{I\,S\,\Delta t}{c}$, senkrecht zur Oberfläche trägt. Wenn die Oberfläche Strahlung absorbiert, erhält sie diese ganze Menge an Bewegung. Wenn es reflektiert, kehrt die Welle mit der Menge der entgegengesetzten Bewegung zurück, dann variiert die Strahlungsimpuls von $\dfrac{2U}{c}$ und die Oberfläche erhält $\dfrac{2U}{c}$. Für das **-Theorem des Impulses** ist die durchschnittliche Kraft die Menge des erhaltenen Bewegung, geteilt durch $\Delta t$:
$$
F = \frac{I\,S}{c} \quad \text{(Absorption)} ,
\qquad
F = \frac{2 I\,S}{c} \quad \text{(Reflexion)} .
$$
Die Trennung durch $S$ gibt den beiden Drücken.
:::
::::

## Polarisation

:::definizione{#polarizzazione titolo="Polarisation"}
Eine elektromagnetische Welle ist **linear polarisiert** wenn ihr elektrisches Feld immer in die gleiche Richtung oszilliert, die Richtung der Polarisation genannt. Die Welle, die von einer geraden Antenne ausstrahlt, wird entlang der Antenne polarisiert, weil die Ladungen in diese Richtung oszillieren. Licht von der Sonne oder eine Glühlampe ist **unpolarisiert**, weil es die Summe der Wellen ist, die von vielen unabhängigen Atomen emittiert werden, wobei elektrische Feldrichtungen zufällig verteilt und sich sehr schnell ändern.
:::

:::definizione{#filtro-polarizzatore titolo="Polarisationsfilter"}
Ein **Polarisationsfilter** ist eine Platte mit einer privilegierten Richtung, die sogenannte Übertragungsachse. Der Filter überträgt die elektrische Feldkomponente parallel zur Achse und absorbiert die senkrechte Komponente. Das neu entstehende Licht ist entlang der Filterachse polarisiert. Wenn unpolarisiertes Licht der Intensität $I_0$ auf dem Filter einfällt, ist die übertragene Intensität
$$
I = \frac{I_0}{2} ,
$$
weil der Durchschnitt von $\cos^2\theta$ über alle Feldrichtungen $\dfrac{1}{2}$ beträgt. Ein unpolarisierter Intensitätsstrahl $800\,\mathrm{W/m^2}$ entsteht aus einem Polarisator mit Intensität $400\,\mathrm{W/m^2}$ unabhängig von der Filterorientierung.
:::

::::teorema{#legge-di-malus titolo="Gesetz von Malus"}
Eine linear polarisierte Intensitätswelle $I_0$ trifft auf einen Polarisationsfilter, dessen Übertragungsachse einen Winkel $\theta$ mit Polarisationsrichtung bildet. Die übertragene Intensität ist dann
$$
I = I_0 \cos^2\theta .
$$
Das Gesetz erlaubt die Einstellung der Lichtintensität durch Drehen des Filters. Mit $\theta = 0^\circ$ fließt das ganze Licht, während mit $\theta = 90^\circ$ Das Licht ist vollständig blockiert. Die Lichtaustrittsleuchte von $400\,\mathrm{W/m^2}$ aus einem ersten Filter führt durch einen zweiten $30^\circ$-drehbaren Filter mit einer Intensität von $I = 400 \cdot \cos^2 30^\circ\,\mathrm{W/m^2} = 400 \cdot \dfrac{3}{4}\,\mathrm{W/m^2} = 300\,\mathrm{W/m^2}$.

::grafico{curve="t,cos(t*pi/180)^2,0,180" punti="0,1,pieno;90,0,pieno;180,1,pieno" xmin=0 xmax=200 ymin=0 ymax=1.2 nomi="θ,I" legenda=0 titolo="Durchgelassene Intensität eines Polarisators in Einheiten von $I_0$ als Funktion des Winkels $\theta$ in Grad. Sie ist maximal für $\theta = 0^\circ$ und $\theta = 180^\circ$ und null für $\theta = 90^\circ$"}

:::dimostrazione
$E_0$ sei die elektrische Feldamplitude der einfallenden Welle. Der Filter überträgt nur die Feldkomponente parallel zur Achse, deren Amplitude $E_0 \cos\theta$ beträgt. Die Formel, die Intensität auf elektrisches Feld bezieht, zeigt, dass die Intensität proportional zum Quadrat der Amplitude ist, so
$$
\frac{I}{I_0} = \frac{\left( E_0 \cos\theta \right)^2}{E_0^2} = \cos^2\theta .
$$
:::
::::

## Elektromagnetisches Spektrum

:::definizione{#spettro-elettromagnetico titolo="Elektromagnetisches Spektrum"}
Alle elektromagnetischen Wellen haben dieselbe Art und im Vakuum die gleiche Geschwindigkeit $c$; sie unterscheiden sich durch Frequenz oder, in gleicher Weise, durch Wellenlänge $\lambda = \dfrac{c}{f}$. Die Gesamtheit aller Frequenzen wird als **Elektromagnetisches Spektrum** bezeichnet und wird in Bands unterteilt, die unterschiedliche Namen für die Art und Weise, wie Wellen entstehen und sich zeigen, nehmen. Die Grenzen zwischen den Bandbreiten sind als Hinweis zu verstehen:

- Radiowellen, mit $\lambda$ mehr als etwa $1\,\mathrm{m}$, werden für den Rundfunk und Fernsehen verwendet.
- Mikrowellen, mit $\lambda$ zwischen $1\,\mathrm{mm}$ und $1\,\mathrm{m}$, werden in Radar, Handys, Wi-Fi und Mikrowellenöfen verwendet.
- Infrarot, mit $\lambda$ zwischen etwa $750\,\mathrm{nm}$ und $1\,\mathrm{mm}$, wird von warmen Objekten emittiert und wird in Fernbedienungen und Wärmebildkameras verwendet.
- Sichtbares Licht hat $\lambda$ zwischen etwa $380\,\mathrm{nm}$ (violett) und $750\,\mathrm{nm}$ (rot).
- Ultraviolett, mit $\lambda$ zwischen etwa $10\,\mathrm{nm}$ und $380\,\mathrm{nm}$, bräunt die Haut und wird zur Sterilisation verwendet.
- Röntgenstrahlen mit $\lambda$ zwischen $0{,}01\,\mathrm{nm}$ und $10\,\mathrm{nm}$: Röntgenaufnahmen;
- Gammastrahlen mit einer Leistung von $\lambda$ weniger als ca. $0{,}01\,\mathrm{nm}$: in nuklearen Dekaden freigesetzt, die in Strahlentherapie verwendet werden.

Die Lichtgrenzen entsprechen den Frequenzen $\dfrac{3{,}00 \cdot 10^{8}}{750 \cdot 10^{-9}}\,\mathrm{Hz} = 4{,}0 \cdot 10^{14}\,\mathrm{Hz}$ und $\dfrac{3{,}00 \cdot 10^{8}}{380 \cdot 10^{-9}}\,\mathrm{Hz} \approx 7{,}9 \cdot 10^{14}\,\mathrm{Hz}$. Eine Mikrowelle funktioniert bei der Frequenz $f = 2{,}45\,\mathrm{GHz}$, also $\lambda = \dfrac{3{,}00 \cdot 10^{8}}{2{,}45 \cdot 10^{9}}\,\mathrm{m} \approx 12\,\mathrm{cm}$.

::grafico{assi=0 uguale=1 poligoni="-14,0 3,0 3,0.8 -14,0.8;-6.42,0 -6.12,0 -6.12,0.8 -6.42,0.8" segmenti="-11,0,-11,0.8;-8,0,-8,0.8;-3,0,-3,0.8;0,0,0,0.8" linee="-12,0 -12,-0.2;-9,0 -9,-0.2;-6,0 -6,-0.2;-3,0 -3,-0.2;0,0 0,-0.2;3,0 3,-0.2" vettori="-6.27,2.0,-6.27,0.95" etichette="-12.8,0.3,γ;-9.8,0.3,X;-7.5,0.3,UV;-4.8,0.3,IR;-2.6,0.3,microonde;1.1,0.3,radio;-7.1,2.25,visibile;-12.6,-0.6,1 pm;-9.6,-0.6,1 nm;-6.6,-0.6,1 μm;-3.7,-0.6,1 mm;-0.4,-0.6,1 m;2.4,-0.6,1 km" xmin=-14.5 xmax=3.5 ymin=-1.1 ymax=2.7 legenda=0 titolo="Elektromagnetisches Spektrum mit logarithmischer Wellenlängenskala. Nach links nimmt $\lambda$ ab und die Frequenz $f = \dfrac{c}{\lambda}$ zu. Sichtbares Licht belegt das schmale Band zwischen $380\,\mathrm{nm}$ und $750\,\mathrm{nm}$"}

:::
