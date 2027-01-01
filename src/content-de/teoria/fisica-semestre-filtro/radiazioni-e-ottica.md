---
titolo: "Strahlung, Radioaktivität und Optik"
sommario: "Felder und Photonen, Spektrum und Abschwächung, Zerfallswahrscheinlichkeit und Aktivität, Ionisation und Dosis, Brechung und Abbildung mit dünnen Linsen."
---

## Energietransport durch Felder

:::osservazione{titolo="Felder und Ausbreitung"}
Licht, Radiowellen und Röntgenstrahlen sind **elektromagnetische Wellen**. Anders als Schall benötigen sie kein Medium und breiten sich auch im Vakuum aus. So erreicht das Sonnenlicht die Erde. Bei einer elektromagnetischen Welle schwingen ein elektrisches und ein magnetisches Feld. Die Welle transportiert Energie und gibt sie an Materie ab, auf die sie trifft. Um die Ausbreitung zu untersuchen, betrachtet man sie als Welle. Für den Energieaustausch mit Atomen beschreibt man sie als eine Folge von Energiepaketen, den Photonen. Beide Beschreibungen sind erforderlich.
:::

:::definizione{#onde-em titolo="Ebene elektromagnetische Welle"}
In einer elektromagnetischen Welle oszillieren das elektrische Feld $\mathbf E$ und das Magnetfeld $\mathbf B$ senkrecht zueinander in Richtung, und beide sind senkrecht zur Richtung, in der die Welle vordringt. Die Welle ist daher quer. Die beiden Felder oszillieren zusammen: Sie sind am größten in den gleichen Augenblicken und Null in den gleichen Augenblicken. In einem Vakuum bewegen sich alle elektromagnetischen Wellen mit der gleichen Geschwindigkeit, die **Lichtgeschwindigkeit** $c$. Wie bei jeder Welle ist die Geschwindigkeit das Produkt von Wellenlänge und Frequenz:
$$
c=\lambda_0\nu,\qquad T=\dfrac1\nu,\qquad c\simeq3{,}00\cdot10^8\,\mathrm{m/s}.
$$
In diesem Kapitel wird die Frequenz mit dem griechischen Buchstaben $\nu$ (nu) geschrieben, weil der Buchstabe $f$ später die Brennweite der Linsen bezeichnet. Das Symbol $\lambda_0$ ist die Wellenlänge in einem Vakuum. Frequenz und Wellenlänge sind umgekehrt proportional. Ein grünes Licht mit $\lambda_0=500\,\mathrm{nm}=5{,}00\cdot10^{-7}\,\mathrm m$ hat $\nu=\dfrac{c}{\lambda_0}=\dfrac{3{,}00\cdot10^8}{5{,}00\cdot10^{-7}}=6{,}0\cdot10^{14}\,\mathrm{Hz}$ Frequenz.
:::

:::osservazione{titolo="Intensität und Ablesen der Feldstärken"}
Die **Intensität** $I$ einer Welle ist die Kraft, die eine Fläche senkrecht zur Ausbreitungsrichtung durchquert, geteilt durch die Fläche der Oberfläche, $I=\dfrac PS$. Es wird im $\mathrm{W/m^2}$ gemessen. Es ist mit der Amplitude $E_0$ des elektrischen Feldes, d. h. seinem Maximalwert, in Volt pro Meter verbunden:
$$
I=\dfrac12\varepsilon_0cE_0^2,\qquad
\varepsilon_0\simeq8{,}85\cdot10^{-12}\,\mathrm{F/m}.
$$
Die Intensität ist proportional zum Quadrat der Amplitude, so dass sie mit der doppelten Amplitude viermal größer ist. Ein Laser mit einer Leistung von $1{,}0\,\mathrm{mW}$ mit einem Bereich von $1{,}0\,\mathrm{mm^2}=1{,}0\cdot10^{-6}\,\mathrm{m^2}$ hat eine Stärke von $\dfrac{1{,}0\cdot10^{-3}}{1{,}0\cdot10^{-6}}=1000\,\mathrm{W/m^2}$. Wenn dieselbe Kraft über das Doppelte der Fläche verteilt ist, dann ist die Intensität halbiert.

![Elektrische und magnetische Komponenten in der Phase entlang der Ausbreitungsrichtung.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/em-wave-it.svg)

In einem transparenten Material wie Wasser oder Glas ist Licht langsamer als in einem Vakuum. Das Verhältnis der beiden Geschwindigkeiten ist der **refraktive Index** $n$ des Materials, so dass die Geschwindigkeit im Material $v=\dfrac cn$ beträgt. Der Index ist 1 im Vakuum, fast 1 in der Luft, $1{,}33$ im Wasser und etwa $1{,}5$ im Glas. Es hängt leicht von der Farbe des Lichts ab.
:::

## Das elektromagnetische Spektrum lesen

:::osservazione{titolo="Strahlungsarten ordnen"}
Elektromagnetische Wellen unterscheiden sich in der Frequenz voneinander. Die Menge aller möglichen Frequenzen wird als **elektromagnetisches Spektrum** bezeichnet. Von Radiowellen zu Gammastrahlen gehend, verändern sich drei Größen zusammen: Frequenzerhöhungen, Wellenlängensenkungen und die Energie jedes Photons steigt.
:::

:::osservazione{#spettro titolo="Bereiche und Skalen des Spektrums"}
Das Spektrum ist in sieben Regionen unterteilt. In der Reihenfolge der zunehmenden Frequenz sind es Radiowellen, Mikrowellen, Infrarot, sichtbares Licht, ultraviolette, Röntgenstrahlen und Gammastrahlen. Die Tabelle gibt eine typische Wellenlänge für jede Region. Die Grenzen zwischen den Regionen sind nicht scharf.

| Gebiet | Wellenlänge im Beispielvakuum | Physikalische Verbindung |
| --- | --- | --- |
| Radio | $3\,\mathrm m$ | Signal bei $100\,\mathrm{MHz}$ |
| Mikrowellen | $3\,\mathrm{cm}$ | Wechselwirkungen mit der elektrischen Energie |
| Infrarot | $10\,\mathrm{\mu m}$ | Wärmeausstoß und molekulare Schwingungen |
| Sichtbar | $600\,\mathrm{nm}$ | Nachweis im Auge und in den Instrumenten |
| Ultraviolette | $100\,\mathrm{nm}$ | Elektronische und mögliche Ionisationen |
| X-Strahlen | $0{,}1\,\mathrm{nm}$ | Unterschiedliche Minderung der Materialien |
| Gamma | $0{,}001\,\mathrm{nm}$ | mögliche Nuklearemissionen |
:::

:::osservazione{titolo="Spektralgrenzen und Wechselwirkungsmechanismen"}
Die **sichtbares Licht** nimmt einen sehr kleinen Teil des Spektrums, zwischen etwa $400\,\mathrm{nm}$ (Violett) und $700\,\mathrm{nm}$ (rot). Violet hat daher eine höhere Frequenz als Rot.

Röntgenstrahlen und Gammastrahlen zeichnen sich durch ihre Herkunft aus. **Röntgenstrahlen** werden durch Elektronen erzeugt, zum Beispiel wenn schnelle Elektronen durch ein Metall verlangsamt werden. **Gammastrahlen** werden von Atomkernen abgegeben. Im Allgemeinen haben Gammastrahlen eine höhere Frequenz, aber die Frequenzbereiche der beiden Typen überlappen sich teilweise.

Jede Region interagiert mit Materie unterschiedlich, und die Medizin nutzt verschiedene Regionen für unterschiedliche Zwecke. Radiowellen werden in der Magnetresonanztomographie eingesetzt, Infrarot misst die Hauttemperatur, sichtbares Licht wird in der Endoskopie und Röntgenstrahlen in der Radiographie eingesetzt, weil sie durch weiches Gewebe gehen und in größerem Maße durch Knochen gestoppt werden.
:::

## Energie einzelner Photonen und Energiebilanz eines Strahls

:::osservazione{titolo="Vom Quant zur Leistung"}
Eine elektromagnetische Welle tauscht Energie mit Materie in bestimmten Mengen, genannt **Photonen**. Ein Lichtstrahl einer einzigen Farbe besteht aus Photonen, die alle die gleiche Energie haben. Die Energie eines Photons hängt nur von der Frequenz ab. Die Leistung des Strahls hängt auch davon ab, wie viele Photonen jede Sekunde ankommen.
:::

:::definizione{#fotoni titolo="Energie und Anzahl der Photonen"}
$$
E_\gamma=h\nu=\dfrac{hc}{\lambda_0},\qquad
h\simeq6{,}626\cdot10^{-34}\,\mathrm{J\,s}.
$$
Diese Formel gibt die Energie $E_\gamma$ eines Photons. Die Energie ist proportional zur Frequenz, und die Konstante $h$ ist die **Planckkonstante**. Die Photonenenergien sind sehr klein und sind mit $1\,\mathrm{eV}\simeq1{,}602\cdot10^{-19}\,\mathrm J$ in Elektronvolt ausgedrückt. Mit der Energie in Elektronvolt und der Wellenlänge in Nanometern wird die Formel bequemer. Die Verteilung der Leistung $P$ des Strahls durch die Energie eines Photons gibt die Anzahl der Photonen pro Sekunde, $\dot N_\gamma$ und multipliziert mit der Zeit gibt die Gesamtzahl $N_\gamma$:
$$
E_\gamma\,(\mathrm{eV})\simeq\dfrac{1240}{\lambda_0\,(\mathrm{nm})},\qquad
\dot N_\gamma=\dfrac P{E_\gamma},\qquad
N_\gamma=\dfrac{P\Delta t}{E_\gamma}
$$
Die letzten beiden Formeln halten, wenn die Leistung während der Zeit $\Delta t$ konstant bleibt.
:::

:::osservazione{titolo="Photonenenergien und Photonenraten vergleichen"}
Ein grünes Licht Photon mit $\lambda_0=500\,\mathrm{nm}$, hat $\dfrac{1240}{500}=2{,}48\,\mathrm{eV}$, d.h. $2{,}48\cdot1{,}602\cdot10^{-19}\simeq3{,}97\cdot10^{-19}\,\mathrm J$ Energie. Ein grüner Laser von $1{,}0\,\mathrm{mW}$ strahlt dann $\dfrac{1{,}0\cdot10^{-3}}{3{,}97\cdot10^{-19}}\simeq2{,}5\cdot10^{15}$ Photonen pro Sekunde aus. Zwei Regeln folgen den Formeln.

- Wenn die Leistung verdoppelt und die Farbe gleich bleibt, verdoppelt sich die Anzahl der Photonen pro Sekunde. Die Energie jedes Photons ändert sich nicht.
- Wenn die Wellenlängenhälften und die Leistung gleich bleiben, verdoppelt sich die Energie jedes Photons und die Anzahl der Photonen pro Sekunde.

![Photonenergie in Abhängigkeit von der Wellenlänge im Vakuum und Schwelle von drei Elektronvolt.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/photon-energy-it.svg)

Wenn Licht von der Luft in ein transparentes Material übergeht, bleibt die Frequenz gleich. Die Energie der Photonen, $h\nu$, bleibt also auch gleich. Die Geschwindigkeit und die Wellenlänge verändern sich, und die Wellenlänge im Material wird $\dfrac{\lambda_0}{n}$. In der Formel $E_\gamma=\dfrac{hc}{\lambda_0}$ wird immer die Wellenlänge in einem Vakuum verwendet.

Licht aus mehreren Farben, wie weißes Licht, enthält Photonen verschiedener Energien. Die Photonenzahl wird für jede Farbe separat durchgeführt.
:::

## Abschwächung, Anteile, Exponentialfunktionen und Extinktion

:::osservazione{titolo="Bedeutung des relativen Verlusts"}
Ein Strahlenstrahl, der durch ein Material geht, schwächt sich, weil ein Teil der Photonen absorbiert oder abgelenkt wird. Dieses Phänomen wird **Unterhaltung** genannt. Jede Schicht aus Material derselben Dicke entfernt aus dem Strahl den gleichen Bruchteil der Intensität, die sie erreicht, und nicht die gleiche Menge. Wenn der erste Zentimeter die Hälfte des Balkens durchlässt, dann durchlässt der zweite die Hälfte der Hälfte, das heißt ein Viertel der Gesamtsumme. Eine auf diese Weise abnehmende Menge folgt einem exponentiellen Gesetz.
:::

:::teorema{#attenuazione titolo="Abschwächung und Lambert-Beer-Gesetz"}
Bei einem Strahl mit einer einzigen Farbe, der eine Dicke von $x$ einem homogenen Material durchläuft, verringert sich die Intensität nach folgendem Gesetz, wobei $I_0$ die Anfangsintensität ist:
$$
\dfrac{dI}{dx}=-\mu I,\qquad I(x)=I_0e^{-\mu x},\qquad
\mathcal T=\dfrac I{I_0},\qquad x_{1/2}=\dfrac{\ln2}{\mu}.
$$
Die Konstante $\mu$ ist der **Hinterspannungskoeffizient** des Materials. Es wird in $\mathrm{m^{-1}}$ oder $\mathrm{cm^{-1}}$ gemessen und ist größer in Materialien, die Strahlung mehr stoppen. Die **Transmission** $\mathcal T$ ist der Bruchteil der Intensität, die durch das Material geht. Die Dicke **Halbwertsstärke** $x_{1/2}$ ist die Dicke, die die Intensität halbiert. Für Röntgenblei hat eine wesentlich kleinere Halbwertsdicke als Wasser, und aus diesem Grund wird es für die Abschirmung verwendet.
:::

:::osservazione{titolo="Von Transmissionsdaten zur Konzentration"}
Jede Halbwertsdicke halbiert die Intensität. Nach zwei Halbwertsstärken bleiben $\dfrac12\cdot\dfrac12=\dfrac14$ der Intensität und nach drei $\dfrac18$ bleibt. Ein Material mit $\mu=0{,}20\,\mathrm{cm^{-1}}$ Stärke ist emivalenter $\dfrac{\ln2}{0{,}20}\simeq3{,}5\,\mathrm{cm}$. Eine Schicht von $10\,\mathrm{cm}$ lässt den Bruch $e^{-0{,}20\cdot10}=e^{-2}\simeq0{,}14$, das heißt 14%, durchgehen. Der Koeffizient wird aus einer Intensitätsmessung mit $\mu=\dfrac{\ln\!\left(\dfrac{I_0}{I}\right)}{x}$ ermittelt, wobei der Logarithmus der natürliche ist.

![Exponentielle Übertragung und Darstellung mit natürlichem Logarithmus.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/attenuation-it.svg)

Das gleiche Gesetz wird im Labor zur Messung der Konzentration eines gelösten Stoffes verwendet, mit einem Gerät, das Spektrphotometer genannt wird. Ein Lichtstrahl wird durch die Lösung geleitet und die Menge, die entsteht, gemessen. Die verwendete Menge ist die **Absorbanz** $\mathcal A$, definiert mit dem Basis-10 Logarithmus. Das **Beer-Lambert-Gesetz** besagt, dass Absorption proportional zur Konzentration ist:
$$
\mathcal A=\log_{10}\dfrac{I_0}{I}=-\log_{10}\mathcal T
=\varepsilon c_s\ell.
$$
In der Formel $c_s$ ist die Konzentration des Stoffes, in $\mathrm{mol/L}$, $\ell$ ist die Länge des Lichtwegs in der Lösung, in Zentimetern, und $\varepsilon$ ist der Molabsorptionskoeffizient, der von der Substanz und von der Farbe des Lichts abhängt. Absorption ist eine reine Zahl. Eine Absorption von 1 bedeutet, dass $\dfrac{1}{10}$ des Lichts durchgeht, das heißt 10%. Eine Absorption von 2 bedeutet, dass $\dfrac{1}{100}$ durchläuft, das heißt 1%.

Da Absorption und Konzentration proportional sind, hat eine Lösung mit doppelter Absorption die doppelte Konzentration. In der Praxis wird die Absorption des Lösungsmittels allein in seinem Behälter, der Leere genannt wird, zuerst gemessen und subtrahiert. Wenn Licht zwei Filter nacheinander durchläuft, vermehren sich die Transmissionen und die Absorptionen fügen hinzu. Zwei Filter lassen jeweils 10% durch, lassen 1% durch zusammen. Das Gesetz gilt für Licht einer einzigen Farbe und für Lösungen, die nicht zu konzentriert sind.
:::

## Was ändert sich bei einem Kernzerfall?

:::osservazione{titolo="Protonen und Nukleonen zählen"}
Der Kern eines Atoms besteht aus Protonen und Neutronen, zusammen **Nukleonen** genannt. Einige Kerne sind instabil: sie verwandeln sich spontan in einen anderen Kern und senden Strahlung aus. Dieses Phänomen wird **Radioaktivität** oder radioaktiver Zerfall genannt. Im Gegensatz zu einer chemischen Reaktion, die Elektronen betrifft, verändert ein Zerfall den Kern und kann ein Element in ein anderes verwandeln.
:::

:::definizione{#decadimenti titolo="Nuklide, Isotope und Umwandlungen"}
Ein Kern wird ${}^{A}_{Z}X$ geschrieben, wo $X$ das Symbol des Elements ist. Die **atomare Zahl** $Z$ ist die Anzahl der Protonen und bestimmt, welches Element sie ist. Die **Massenzahl** $A$ ist die Gesamtzahl der Nukleonen, also die Neutronenzahl $A-Z$. Zwei **Isotope** sind Kerne desselben Elements, das heißt, mit demselben $Z$, mit einer anderen Anzahl von Neutronen, das heißt mit unterschiedlichen $A$. Kohlenstoff-12 und Kohlenstoff-14 sind Isotope: Das erste ist stabil und das zweite radioaktiv. Es gibt vier Arten von Zerfall.

| Ausgabe | Umwandlung des Kerns | Wesentlicher Haushaltsplan |
| --- | --- | --- |
| Alpha | $A-4$, $Z-2$ | Ein Kern kommt heraus ${}^{4}_{2}\mathrm{He}$ |
| Beta minus | $A$ unverändert, $Z+1$ | $n\to p+e^-+\bar\nu_e$ |
| Beta plus | $A$ unverändert, $Z-1$ | $p\to n+e^++\nu_e$ im Kern |
| Gamma | $A$ und $Z$ unverändert | Der Kern wird in einen niedrigeren Energiezustand umgewandelt |
:::

:::osservazione{titolo="Kernbilanzen und Ruhemasse"}
Die Tabelle wird wie folgt gelesen.

- In **alpha** zerfällt der Kern, er gibt ein Alphateilchen aus, das heißt einen Heliumkern aus zwei Protonen und zwei Neutronen. Es verliert daher 4 Nukleonen, 2 davon Protonen.
- In **beta minus** zerfällt ein Neutronen des Kerns in ein Proton, und ein Elektron und ein Antineutrino werden emittiert. Die Anzahl der Nukleonen bleibt gleich und die Protonen steigen um eins. Das emittierte Elektron wird im Moment der Transformation im Kern erzeugt und ist nicht eines der Elektronen, die den Kern umgeben.
- In **beta plus** zerfällt ein Proton des Kerns in ein Neutron, und ein Positron, das heißt ein Elektron mit positiver Ladung und ein Neutrino werden emittiert. Die Protonen sinken um eins.
- In **gamma** zerfällt der Kern von einem Zustand mit mehr Energie zu einem mit weniger Energie und sendet ein Gammaphoton. Die Anzahl der Protonen und Neutronen ändert sich nicht.

In jedem Zerfall werden die Gesamtzahl der Nukleonen und die Gesamtladung konserviert. Mit diesen beiden Regeln wird der produzierte Kern gefunden.

![Masse- und Atomzahlbilanz in einer Alpha- und Beta-Kette weniger, mit separatem Gamma-Übergang.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/nuclear-decays-it.svg)

Uran-238, ${}^{238}_{92}\mathrm U$, zum Beispiel, gibt ein Alpha-Teilchen aus. Der produzierte Kern hat $A=238-4=234$ und $Z=92-2=90$. Das Element mit $Z=90$ ist Thorium, also das Produkt ist ${}^{234}_{90}\mathrm{Th}$. Thorium-234 wird dann Beta minus Zerfall: $A$ bleibt 234 und $Z$ wird 91. Eine zweite Beta minus Zerfall bringt $Z$ zu 92, das Uran wieder, mit $A=234$. Das Ergebnis ist daher Uran-234, ein Isotop des Ausgangsurans.

Alpha- und Beta-Teilchen haben Masse. Gammastrahlung ist eine elektromagnetische Welle, d.h. sie besteht aus Photonen. Der durch einen Zerfall erzeugte Kern ist auch oft radioaktiv, und die Zerfalle gehen in einer Reihe fort, die als Zerfallskette bezeichnet wird, bis hin zu einem stabilen Kern.
:::

## Halbwertszeit, Wahrscheinlichkeit und Exponentialgesetz

:::osservazione{titolo="Statistische Vorhersage des Zerfalls"}
Der Zerfall eines einzelnen Kerns ist ein zufälliges Ereignis: Es ist nicht möglich vorherzusagen, wann es passieren wird. Jeder Kern eines bestimmten Typs hat die gleiche Wahrscheinlichkeit, in der nächsten Sekunde zu verrotten, egal welche Zeit bereits vergangen ist. Ein Kern altert nicht. Über eine große Anzahl von Kernen wird jedoch der Bruch, der in einer bestimmten Zeit zerfällt, genau vorhergesagt. Die Zeit, in der die Hälfte der Kerne zerfallen wird, wird **Halbwertszeit** genannt und wird $T_{1/2}$ geschrieben. Jod-131, in der Medizin verwendet, hat eine Halbwertszeit von 8 Tagen. Carbon-14 hat eine Halbwertszeit von 5730 Jahren.
:::

:::teorema{#decadimento-esponenziale titolo="Überlebenswahrscheinlichkeit eines einzelnen Radionuklids"}
Wenn es $N_0$ Kerne im ersten Moment gibt, bleiben nach einer Zeit von $t$ im Durchschnitt folgende übrig:
$$
N(t)=N_0e^{-\lambda_d t}=N_0\,2^{-\dfrac{t}{T_{1/2}}},\qquad
T_{1/2}=\dfrac{\ln2}{\lambda_d}.
$$
Die **Decay-Konstante** $\lambda_d$ ist die Wahrscheinlichkeit, dass ein Kern in einer Zeiteinheit zerfällt. Es wird in $\mathrm{s^{-1}}$ gemessen und darf nicht mit Wellenlänge verwechselt werden, die ein ähnliches Symbol hat. Es ist mit der Halbwertszeit durch die zweite Formel verbunden: ein Kern mit einer kurzen Halbwertszeit hat eine große Zerfallskonstante. Die beiden Formen des Gesetzes sind gleichwertig, und die mit der Leistung von 2 ist bequemer, wenn die Zeit ein Vielfaches der Halbwertszeit ist. Für einen einzelnen Kern geben die gleichen Ausdrücke die Wahrscheinlichkeiten an:
$$
P(\text{kein Zerfall bis zum Zeitpunkt }t)=e^{-\lambda_d t},\qquad
P(\text{Zerfall bis zum Zeitpunkt }t)=1-e^{-\lambda_d t}.
$$
:::

:::osservazione{titolo="Mittelwert, Schwankungen und Grenzen des Modells"}
Bei jeder Halbwertszeit ist die Anzahl der noch vorhandenen Kerne in diesem Moment halbiert. Nach einer Halbwertszeit von $\dfrac12$ der Anfangskerne bleibt nach zwei $\dfrac14$ und nach drei $\dfrac18$, während die $\dfrac78$ abgefallen sind. Eine Probe Jod-131 nach 24 Tagen, also drei Halbwertszeiten, enthält ein Achtel der ersten Kerne. Wenn die Zeit nicht ein Vielfaches der Halbwertszeit ist, wird die Formel verwendet. Nach einer halben Halbwertszeit bleibt der Anteil $2^{-1{,}5}\simeq0{,}35$.

![Durchschnittliche Anzahl der Überlebenden und zwei mögliche diskrete Ergebnisse für eine kleine Probe.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/decay-statistics-it.svg)

Das Gesetz gibt den Durchschnittswert an. In der Abbildung ist die glatte Kurve der Durchschnitt, und die Stufenlinien sind zwei mögliche reale Verhaltensweisen einer kleinen Probe. Von 100 Kernen bleiben nach einer Halbwertszeit durchschnittlich 50 übrig, und in einem einzigen Experiment z.B. 47 oder 54 bleiben. Bei einer enormen Anzahl von Kernen, wie in einer realen Probe, sind diese Unterschiede vernachlässigbar. Ein Kern, der bereits drei Halbleben überlebt hat, hat noch die Wahrscheinlichkeit $\dfrac12$, eine weitere Halblebensdauer zu überleben.

Um die Zeit zu finden, die für einen Bruchteil $r$ der Kerne benötigt wird, um zu bleiben, wird das Gesetz umgekehrt, $t=-\dfrac{\ln r}{\lambda_d}$. In einem Organismus nimmt auch eine radioaktive Substanz ab, weil sie eliminiert wird, zum Beispiel im Urin. Die Menge im Körper dann schneller abnimmt als der Zerfall allein voraussagt.
:::

## Aktivität und Zählwerte eines Detektors

:::osservazione{titolo="Radioaktive Proben vergleichen"}
Um zu beschreiben, wie radioaktiv eine Probe ist, reicht die Anzahl der Kerne nicht aus. Wichtig ist die Anzahl der Zerfalle, die jede Sekunde auftreten, genannt **Aktivität**. Zwei Proben mit der gleichen Anzahl von Kernen haben unterschiedliche Aktivitäten, wenn die Halbwertszeit unterschiedlich ist: Die mit der kürzeren Halbwertszeit zerfällt schneller und hat eine höhere Aktivität.
:::

:::definizione{#attivita titolo="Mittlere Anzahl der Zerfälle pro Sekunde"}
$$
\mathscr A(t)=-\dfrac{dN}{dt}=\lambda_dN(t)
=\mathscr A_0e^{-\lambda_d t},\qquad 1\,\mathrm{Bq}=1\,\mathrm{s^{-1}}.
$$
Aktivität $\mathscr A$ ist das Produkt der Zerfallskonstante und der Anzahl der vorhandenen Kerne. Es wird in **becquerel** gemessen, und $1\,\mathrm{Bq}$ ist ein Zerfall pro Sekunde. Da es proportional zur Anzahl der Kerne ist, nimmt die Aktivität im Laufe der Zeit mit dem gleichen exponentiellen Gesetz und Hälften an jeder Halbwertszeit ab. Eine Probe von Jod-131 mit einer Aktivität von $400\,\mathrm{MBq}$ hat nach 16 Tagen, das heißt, zwei Halbwertszeiten, eine Aktivität von $100\,\mathrm{MBq}$.
:::

:::osservazione{titolo="Kernzahlen, Detektoren und emittierte Energie"}
Aus der Definition, die $\lambda_d=\dfrac{\ln2}{T_{1/2}}$ ersetzt, erhält man die Anzahl der Kerne, die einer bestimmten Aktivität entsprechen, $N=\dfrac{\mathscr A\,T_{1/2}}{\ln2}$. Es folgen zwei Vergleiche. Für die gleiche Aktivität enthält die Probe mit der längeren Halbwertszeit mehr Kerne. Für die gleiche Anzahl von Kernen hat die Probe mit der längeren Halbwertszeit eine geringere Aktivität.

![Gerade Aktivität-Anzahl der Kerne für zwei Halbwertszeiten, mit gleicher Aktivität aus verschiedenen Populationen.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/activity-it.svg)

Die Aktivität wird mit einem **Detektor** gemessen, der die Strahlung, die sie erreicht, zählt. Der Detektor zählt nicht alle Zerfalle, aus drei Gründen. Nur ein Bruchteil $b$ der Zerfalle emittiert die Strahlung, die das Instrument erkennt. Nur ein Bruchteil $\eta$ dieser Strahlung, der **Wirkungsgrad** genannt, erreicht das Instrument und wird aufgezeichnet. Zusätzlich erfasst das Instrument einige Zählungen auch ohne Probe, aufgrund der natürlichen Radioaktivität der Umwelt, genannt **Hintergrund** $R_f$. Die Werte pro Sekunde werden daher gemessen:
$$
R_{\mathrm{mis}}=\eta b\mathscr A+R_f.
$$
Um die Aktivität aus der Messung zu erhalten, wird der Hintergrund zunächst subtrahiert und dann das Ergebnis durch $\eta b$ geteilt. Ein Detektor erfasst beispielsweise 1300 Zählungen in einer Minute mit einem Fonds von 100 Zählungen pro Minute, Effizienz $\eta=0{,}10$ und $b=1$. Die Anzahl der Proben beträgt $1300-100=1200$ pro Minute, das heißt $\dfrac{1200}{60}=20$ pro Sekunde. Die Aktivität beträgt $\dfrac{20}{0{,}10}=200\,\mathrm{Bq}$.

Die Zahl der Zerfalle, die in einer Zeit $t$ auftreten, ist $N_0-N(t)$. Wenn $t$ viel kürzer ist als die Halbwertszeit, bleibt die Aktivität fast konstant, und die Zahl der Zerfalle ist auf eine gute Annäherung $\mathscr A_0t$. Aktivität zeigt an, wie viele Zerfalle auftreten und nicht wie viel Energie ausgestoßen wird. Zwei Proben mit der gleichen Aktivität senden unterschiedliche Energien aus, wenn ihre Strahlungen unterschiedliche Energien haben.
:::

## Ionisation, deponierte Energie und Dosis

:::osservazione{titolo="Das Photon mit dem Zielteilchen vergleichen"}
Die **Ionisierung** ist die Entfernung eines Elektrons aus einem Atom oder einem Molekül. Für jedes Atom wird eine minimale Energie benötigt, die Ionisationsenergie genannt wird, von einigen Elektronvolten. Ein Photon ionisiert ein Atom nur, wenn seine Energie $h\nu$ mindestens dieser minimalen Energie entspricht. Ein Photon mit weniger Energie ionisiert nicht, und eine größere Anzahl von Photonen des gleichen Typs ändert das Ergebnis nicht, weil die Energie jedes bleibt die gleiche.
:::

:::definizione{#ionizzazione titolo="Einzelenergie und Energiedosis"}
Aus diesem Grund fällt Strahlung in zwei Gruppen.

- **Nichtionisierende Strahlung** hat Photonen mit zu wenig Energie zum Ionisieren. Es umfasst Radiowellen, Mikrowellen, Infrarot und sichtbares Licht.
- **Ionisierende Strahlung** hat genügend Energie. Es umfasst Röntgenstrahlen, Gammastrahlen und die höherfrequenten ultravioletten sowie Alpha- und Beta-Partikel.

Ionisierende Strahlung bricht chemische Bindungen und beschädigt die Moleküle der Zellen, einschließlich der DNA. Die Strahlungsmenge, die von einem Material aufgenommen wird, wird durch die **absorbierte Dosis** $D$ gemessen, d. h. die Energie, die die Strahlung dem Material gibt, geteilt durch die Masse des Materials:
$$
D=\dfrac{E_{\mathrm{ass}}}{m},\qquad 1\,\mathrm{Gy}=1\,\mathrm{J/kg}.
$$
Die Dosis wird in **grays** (Gy) gemessen. Nur die Energie, die vom Material absorbiert wird, zählt, und nicht die Energie, die durchläuft, ohne absorbiert zu werden. Ein Gewebe aus $0{,}50\,\mathrm{kg}$, das $1{,}0\,\mathrm J$ absorbiert, erhält eine Dosis von $\dfrac{1{,}0}{0{,}50}=2{,}0\,\mathrm{Gy}$.
:::

:::osservazione{titolo="Von der Schwelle zur Energiedeposition"}
Ein Atom hat beispielsweise eine Ionisationsenergie von $10\,\mathrm{eV}$. Ein Photon hat diese Energie, wenn seine Wellenlänge $\lambda_0=\dfrac{1240}{10}=124\,\mathrm{nm}$ ist. Ein Photon mit einer kürzeren Wellenlänge hat mehr Energie. Ein $100\,\mathrm{nm}$ Photon mit $12{,}4\,\mathrm{eV}$ Energie ionisiert das Atom. Ein $200\,\mathrm{nm}$ Photon mit $6{,}2\,\mathrm{eV}$ Energie ionisiert es nicht.

Alpha- und Betateilchen ionisieren die Atome, die sie auf ihrem Weg treffen. Alphapartikel geben ihre gesamte Energie über einen sehr kurzen Abstand auf und werden von einem Blatt Papier gestoppt. Betapartikel werden durch ein paar Millimeter Aluminium gestoppt. Gammastrahlen sind viel durchdringender. Nichtionisierende Strahlung hat noch Auswirkungen: Mikrowellen und Infrarot-Wärmegewebe.

Die drei Mengen dieses Kapitels beantworten drei verschiedene Fragen. **Activity** sagt in Becquerels, wie viele Zerfalle in jeder Sekunde in der Quelle auftreten. Die **Photonenenergie**, in Elektronvolt, sagt, ob die Strahlung ionisierend ist. Die **Dosis** in Gray sagt, wieviel Energie für jedes Kilogramm Gewebe absorbiert wurde. Biologische Schäden hängen auch von der Art der Strahlung und vom betroffenen Gewebe ab.
:::

## Reflexion, Brechung und Totalreflexion

:::osservazione{titolo="Das Lot als Bezug"}
Die **Geometrische Optik** Beschreibung des Lichts mit i **Strahlen**, d.h. Geraden, die die Richtung des Vorwärtsleuchtens zeigen. Wenn ein Strahl die Oberfläche erreicht, die zwei transparente Materialien, zum Beispiel Luft und Wasser, trennt, geht ein Teil des Lichts zurück (**Reflexion**) und ein Teil tritt in die zweite Materialwechselrichtung ein (**Refraktion**). Alle Winkel werden relativ zum **normalen** gemessen, d.h. die Gerade senkrecht zur Oberfläche an dem Punkt, an dem der Strahl ankommt, und nicht relativ zur Oberfläche.
:::

:::teorema{#snell titolo="Gesetze an der Grenzfläche"}
Der einfallende, der reflektierte und der gebrochene Strahl liegen mit dem Einfallslot in derselben Ebene. Bezeichnen $\theta_i$ den Einfallswinkel, $\theta_r$ den Reflexionswinkel und $\theta_t$ den Brechungswinkel, so gelten das **Reflexionsgesetz** und das **Snelliussche Brechungsgesetz**.
$$
\theta_r=\theta_i,\qquad n_1\sin\theta_i=n_2\sin\theta_t,
\qquad v_i=\dfrac c{n_i}.
$$
Das erste Gesetz sagt, dass der Reflexionswinkel dem Einfallswinkel entspricht. In der zweiten, $n_1$ und $n_2$ sind die Brechungsindizes der beiden Materialien. Die folgenden Regelergebnisse.

- Wenn Licht in ein Material mit einem höheren Index, zum Beispiel von Luft zu Glas, übergeht, biegt sich der Strahl in Richtung Normal.
- Wenn es in ein Material mit einem niedrigeren Index, zum Beispiel von Glas zu Luft, geht, biegt der Strahl weg von der normalen.

Ein Strahl, der den Normalen entlang kommt, geht geradeaus weiter. Im Durchgang bleibt die Lichtfrequenz gleich, und die Geschwindigkeit und Wellenlänge ändern sich.
:::

:::osservazione{titolo="Winkel, Grenzflächen und Lichtführung"}
![Unfallstrahl, Reflex und Refrakt mit Winkeln gemessen im Vergleich zur Normal.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/snell-it.svg)

Ein Strahl fließt von der Luft ($n_1=1$) in das Glas ($n_2=1{,}5$) mit einem Einschlagwinkel von $\theta_i=30^\circ$. Nach dem Gesetz von Snell $1\cdot\sin30^\circ=1{,}5\cdot\sin\theta_t$, dann $\sin\theta_t=\dfrac{0{,}5}{1{,}5}=\dfrac13$ und $\theta_t\simeq19{,}5^\circ$. Der Winkel ist kleiner als der Einfallswinkel, da der Strahl in ein Material mit einem höheren Index eintritt.

Im entgegengesetzten Durchgang, vom Material mit einem höheren Index bis zum mit einem niedrigeren Index, ist der Brechungswinkel größer als der Einfallswinkel. Mit zunehmender Einfallswinkel erreicht der Brechungswinkel $90^\circ$, und der gebrochene Strahl verläuft entlang der Oberfläche. Der Einfallswinkel, bei dem dies geschieht, ist der **kritische Winkel** $\theta_c$. Snells Gesetz sieht in Snell $\theta_t=90^\circ$ Folgendes vor:
$$
\theta_c=\arcsin\dfrac{n_2}{n_1}.
$$
Bei Einfallswinkeln größer als der kritische Winkel existiert der gebrochene Strahl nicht, und das ganze Licht wird reflektiert. Dieses Phänomen wird als **gesamte innere Reflexion** bezeichnet. Es tritt nur auf, wenn Licht von einem Material mit einem höheren Index zu einem mit einem niedrigeren Index geht. Von Glas ($n_1=1{,}5$) bis zur Luft ist der Grenzwinkel $\arcsin\dfrac{1}{1{,}5}\simeq41{,}8^\circ$.

![Drei Auswirkungen von Glas in die Luft: Übertragung, kritischer Winkel und Gesamtreflexion.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/total-reflection-it.svg)

**Optische Fasern** arbeiten durch totale innere Reflexion. Eine Faser ist ein dünnes Glasgewinde aus einem zentralen Teil und eine Verkleidung mit einem niedrigeren Brechungsindex. Licht, das in den zentralen Teil eintritt, schlägt die Wand in einem Winkel größer als der kritische Winkel, wird vollständig reflektiert und geht in einem Zickzack entlang der Faser weiter, auch wenn die Faser gebogen ist. Das **endoskop** verwendet Bündel aus optischen Fasern, um Licht in den Körper zu tragen und das Bild wieder herauszubringen.
:::

## Bildlage, Orientierung und Bildgröße bei dünnen Linsen

:::osservazione{titolo="Annahmen des optischen Modells"}
Ein **Lente** ist ein transparentes Objekt mit gebogenen Oberflächen, das die Brechungsstrahlen umleitet. Eine **konvergente** Linse, die in der Mitte dicker ist als an den Rändern, bringt die Strahlen, die parallel zu ihrer Achse kommen, an einer Stelle zusammen. Der Punkt ist der **Fokus**, und sein Abstand von der Linse ist die **Fokallänge** $f$. Eine **Zerstreuungslinse**, dünner in der Mitte, entfernt die Strahlen untereinander. Die folgenden Formeln halten für eine dünne Linse, d.h. eine, deren Dicke im Vergleich zu den betreffenden Entfernungen klein ist, und für Strahlen in der Nähe der Achse.
:::

:::teorema{#lenti titolo="Vorzeichenkonvention und konjugierte Punkte"}
Ein Objekt liegt in Entfernung $p$ von der Linse. Die Linse bildet ein Bild davon in Entfernung $q$. Die **dünne Linsengleichung**verbindet die drei Abstände, und die**Vergrößerung** $M$ ist das Verhältnis der Bildhöhe $h_i$ zur Gegenstandshöhe $h_o$:
$$
\dfrac1f=\dfrac1p+\dfrac1q,\qquad
q=\dfrac{fp}{p-f},\qquad M=\dfrac{h_i}{h_o}=-\dfrac qp.
$$
Die Zeichen haben eine genaue Bedeutung.

- $f$ ist positiv für eine Sammellinse und negativ für eine Zerstreuungslinse.
- $q$ ist positiv, wenn sich das Bild auf der Seite gegenüber dem Objekt bildet. Das Bild ist **real**: die Strahlen passieren es tatsächlich und es kann auf einem Bildschirm gefangen werden.
- $q$ ist negativ, wenn sich das Bild auf derselben Seite wie das Objekt bildet. Das Bild ist **virtuell**: Es wird durch das Durchsehen der Linse gesehen und kann nicht auf einem Bildschirm erfasst werden.
- $M$ ist negativ, wenn das Bild invertiert und positiv ist, wenn es aufrecht ist. Das Bild wird vergrößert, wenn $|M|>1$ und reduziert, wenn $|M|<1$.

Die **Leistung** einer Linse beträgt $\mathcal D=\dfrac1f$, mit $f$ in Metern. Es wird in **Dioptrien** gemessen. Eine Linse mit $f=0{,}50\,\mathrm m$ hat Macht von 2 Dioptrien. Es ist die Menge, die auf Brillenrezepten angegeben ist.
:::

:::osservazione{titolo="Konstruktion reeller und virtueller Bilder"}
| Objektposition | Lage und Art des Bildes |
| --- | --- |
| $p>2f$ | $f<q<2f$, real, umgekehrt, reduziert |
| $p=2f$ | $q=2f$, real, umgekehrt, gleich Höhe im Formular |
| $f<p<2f$ | $q>2f$, real, umgekehrt, vergrößert |
| $p=f$ | Parallele aufsteigende Strahlen, kein Bild in der Ferne |
| $0<p<f$ | $q<0$, virtuelle, gerade, vergrößert |

![Drei Hauptstrahlen bilden ein reales Bild, das sich um ein Objekt dreht, das mehr als doppelt so groß ist wie das Fokusbild.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/lens-real-it.svg)

Das Bild wird auf der Zeichnung mit drei Strahlen ab der Spitze des Objekts konstruiert.

1. Der parallel zur Achse verlaufende Strahl nach der Linse durchläuft den Fokus auf der anderen Seite.
2. Der Strahl, der durch die Mitte der Linse geht, geht geradeaus weiter.
3. Der Strahl, der durch den Fokus auf der Objektseite verläuft, nach der Linse, entsteht parallel zur Achse.

Die drei Strahlen treffen sich an der Spitze des Bildes. Mit $f=10\,\mathrm{cm}$ und $p=30\,\mathrm{cm}$ ergibt die Gleichung $\dfrac1q=\dfrac1{10}-\dfrac1{30}=\dfrac{2}{30}$, also $q=15\,\mathrm{cm}$. Die Vergrößerung ist $M=-\dfrac{15}{30}=-\dfrac12$. Das Bild ist real, invertiert und halb so hoch wie das Objekt. Das ist der Fall von Auge und Kamera.

![Divergierende Strahlen und Verlängerungen nach hinten erkennen das gerade virtuelle Bild.](/figure/fisica-semestre-filtro/radiazioni-e-ottica/lens-virtual-it.svg)

Mit der gleichen Linse und dem Objekt näher als der Fokus, $p=6\,\mathrm{cm}$, gibt die Gleichung $\dfrac1q=\dfrac1{10}-\dfrac16=-\dfrac{4}{60}$, also $q=-15\,\mathrm{cm}$. Die Vergrößerung ist $M=-\dfrac{-15}{6}=2{,}5$. Das Minuszeichen $q$ zeigt an, dass das Bild virtuell ist und auf der gleichen Seite wie das Objekt liegt. Nach der Linse breiteten sich die Strahlen auseinander, und nur ihre rückwärts gerichteten Verlängerungen treffen aufeinander. Das Bild ist zweieinhalb Mal aufrecht und vergrößert. Das ist der Fall der Lupe. Wenn das Objekt sehr nah am Fokus ist, ist $p-f$ klein und eine kleine Änderung in $p$ ändert $q$ stark.
:::
