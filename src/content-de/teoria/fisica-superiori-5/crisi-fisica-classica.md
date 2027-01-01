---
titolo: "Schwarzkörperstrahlung, Photoeffekt und Compton-Effekt"
sommario: "Wärmestrahlung und Plancks Einführung der Energiequanten. Wir untersuchen Einsteins Erklärung des photoelektrischen Effekts mit Photonen und zeigen am Compton-Effekt, dass Photonen einen Impuls besitzen."
---

## Wärmestrahlung und schwarzer Körper

:::definizione{#radiazione-termica titolo="Wärmestrahlung"}
Jeder Körper mit einer Temperatur über dem absoluten Nullpunkt sendet elektromagnetische Wellen aus. Sie entstehen durch die thermische Bewegung der elektrischen Ladungen im Körper. Diese Emission heißt **Wärmestrahlung**. Sie umfasst alle Wellenlängen mit unterschiedlicher Intensität. Ihre Leistung steigt mit der Temperatur. Bei Raumtemperatur strahlt ein Körper fast ausschließlich im für das Auge unsichtbaren Infrarotbereich. Erhitzt man einen Eisendraht auf mehr als $800\,^\circ\mathrm{C}$, glüht er rot. Bei noch höheren Temperaturen wird er erst gelb und dann weiß, weil ein immer größerer Teil der Strahlung in den sichtbaren Bereich fällt. Mehr dazu findest du im Kapitel über die Maxwell-Gleichungen und elektromagnetische Wellen.
:::

:::definizione{#corpo-nero titolo="Schwarzer Körper"}
Ein Körper, der *ganz* die Strahlung absorbiert, die ihn bei jeder Wellenlänge trifft, wird **schwarzer Körper** genannt. Ein gutes schwarzes Körpermodell ist eine Hohlraum mit matten Wänden und einem kleinen Loch. Die Strahlung, die durch das Loch kommt, wird oft von den Wänden reflektiert und bei jedem Aufprall wird ein Teil aufgenommen, so dass die Wahrscheinlichkeit, dass es wieder aus dem Loch kommt, vernachlässigbar ist. Das Loch ist also eine Oberfläche, die alles absorbiert.

Wenn die Wände bei der Temperatur $T$ sind, entsteht Wärmestrahlung aus der Hohlraum durch das Loch. Experimental hängt die Verteilung dieser Strahlung zwischen den Wellenlängen ab *nur* durch Temperatur und nicht durch Material oder Form der Hohlraumform. Das macht einen Schwarzkörper zum einfachsten Fall, um zu studieren. Die Sonne, andere Sterne und ein Glühbirnen-Filament emittieren Strahlung, die ungefähr Schwarzkörperstrahlung.

::grafico{assi=0 uguale=1 linee="0,1.3 0,0 4,0 4,3 0,3 0,1.7;0,1.5 2.2,0 4,1.9 1.4,3 0.4,2.2" vettori="-1.6,1.5,-0.1,1.5,luce" etichette="-0.45,1.05,foro" xmin=-2 xmax=4.6 ymin=-0.5 ymax=3.5 titolo="Modell eines schwarzen Körpers. Die durch die Öffnung eintretende Strahlung wird an der Wand jedes Mal teilweise absorbiert und reflektiert. Die Wahrscheinlichkeit eines erneuten Austritts ist vernachlässigbar"}

:::

:::definizione{#intensita-spettrale titolo="Spektralintensität"}
Die von einem Schwarzkörper abgegebene Leistung wird über einen Wellenlängenbereich verteilt. Die **spektrale Intensität** $I(\lambda)$ ist die pro Flächeneinheit pro Wellenlängenintervall pro Einheit abgegebene Leistung in der Nähe von $\lambda$. Sein Graph in der Funktion von $\lambda$ wird die Blackbody-Kurve genannt. Die Fläche unter der Kurve ist die Gesamtleistung pro Flächeneinheit.

Die gemessenen Kurven haben alle die gleiche Form. Die Intensität ist fast nichts für sehr kleine Wellenlängen, wächst bis zu einem Maximum und dann langsam abnimmt. Wenn die Temperatur steigt, steigt die Kurve an jedem Punkt und das Maximum bewegt sich in Richtung kleinerer Wellenlängen. Bei $5000\,\mathrm{K}$ ist der Höchstwert bei $580\,\mathrm{nm}$, bei $4000\,\mathrm{K}$ bei $725\,\mathrm{nm}$, bei Infrarotgrenze und bei $2{,}4$ mal kleiner.

::grafico{f="100/(x^5*(exp(2.88/x)-1));100/(x^5*(exp(3.6/x)-1))" punti="0.58,10.7,pieno;0.725,3.51,pieno" segmenti="0.58,0,0.58,10.7;0.725,0,0.725,3.51" xmin=-0.2 xmax=3.2 ymin=-0.5 ymax=12 nomi="λ,I" legenda="T = 5000\,\mathrm{K};T = 4000\,\mathrm{K}" titolo="Strahlungskurven eines schwarzen Körpers bei zwei Temperaturen mit $\lambda$ in Mikrometern und $I$ in willkürlichen Einheiten. Bei höherer Temperatur ist die Kurve höher und das Maximum liegt bei kürzerer Wellenlänge"}

:::

## Stefan-Boltzmann-Gesetz und wiensches Verschiebungsgesetz

:::teorema{#legge-stefan-boltzmann titolo="Stefan-Boltzmann-Gesetz"}
Ein Schwarzkörper der Oberfläche $A$ bei absoluter Temperatur $T$ emittiert Leistung
$$
P = \sigma A T^4 ,
\qquad
\sigma = 5{,}67 \cdot 10^{-8}\,\mathrm{W/(m^2\cdot K^4)} ,
$$
wobei $\sigma$ der **Konstante von Stefan-Boltzmann** ist. Es ist ein experimentelles Gesetz. Die Leistung ist proportional zur vierten Leistung der Temperatur, so dass die Verdoppelung der Temperatur erhöht die emittierte Leistung um den Faktor $2^4 = 16$. Das Gesetz erlaubt uns, die Leistung eines Sterns aus seiner Oberflächentemperatur zu berechnen.

Die Sonne hat einen Radius von $R = 6{,}96 \cdot 10^{8}\,\mathrm{m}$ und eine Oberflächentemperatur von $T = 5800\,\mathrm{K}$. Seine Oberfläche ist $4\pi R^2$, also seine emittierte Leistung ist
$$
P = 5{,}67 \cdot 10^{-8} \cdot 4\pi \cdot \left( 6{,}96 \cdot 10^{8} \right)^2 \cdot 5800^4\,\mathrm{W} \approx 3{,}9 \cdot 10^{26}\,\mathrm{W} .
$$
:::

:::esempio{#potenza-corpo-umano titolo="Strahlung, die vom menschlichen Körper ausgeht"}
Im Infrarot strahlt der menschliche Körper fast wie ein Schwarzkörper aus. Bei einer Oberfläche von $1{,}8\,\mathrm{m^2}$ und einer Temperatur von $310\,\mathrm{K}$ ist die emittierte Leistung
$$
P = 5{,}67 \cdot 10^{-8} \cdot 1{,}8 \cdot 310^4\,\mathrm{W} \approx 9{,}4 \cdot 10^{2}\,\mathrm{W} .
$$
Der Körper absorbiert auch Strahlung aus den Wänden des Raumes. Wenn die Wände $293\,\mathrm{K}$ sind, ist die Energieaufnahme $5{,}67 \cdot 10^{-8} \cdot 1{,}8 \cdot 293^4\,\mathrm{W} \approx 7{,}5 \cdot 10^{2}\,\mathrm{W}$. Die durch Bestrahlung verlorene Leistung ist also der Unterschied, etwa $1{,}9 \cdot 10^{2}\,\mathrm{W}$.
:::

:::teorema{#legge-di-wien titolo="Gesetz über die Verbringung Wiens"}
Die Wellenlänge $\lambda_{\max}$, bei der die Schwarzkörperkurve umgekehrt proportional zur absoluten Temperatur ist:
$$
\lambda_{\max}\, T = 2{,}90 \cdot 10^{-3}\,\mathrm{m\cdot K} .
$$
Es ist ein experimentelles Gesetz. Es erklärt, warum ein Objekt die Farbe von rot nach weiß ändert, wenn es sich aufheizt, und es erlaubt uns, die Temperatur eines entfernten Objekts von der Farbe seines Lichts zu messen. Der menschliche Körper, bei $310\,\mathrm{K}$, hat seinen Emissionshöchstwert bei
$$
\lambda_{\max} = \frac{2{,}90 \cdot 10^{-3}}{310}\,\mathrm{m} \approx 9{,}4 \cdot 10^{-6}\,\mathrm{m} = 9{,}4\,\mu\mathrm{m} ,
$$
im Infrarot. Wärmekameras arbeiten in diesem Wellenlängenbereich.
:::

:::esempio{#temperatura-del-sole titolo="Oberflächentemperatur der Sonne"}
Das Spektrum der Sonnenstrahlen gipfelt bei $\lambda_{\max} = 500\,\mathrm{nm}$. Die Sonne als schwarzen Körper behandeln, **Wiens Gesetz** gibt
$$
T = \frac{2{,}90 \cdot 10^{-3}\,\mathrm{m\cdot K}}{5{,}00 \cdot 10^{-7}\,\mathrm{m}} = 5{,}80 \cdot 10^{3}\,\mathrm{K} .
$$
Dies ist die Temperatur, die zur Berechnung der Sonnenleistung mit dem Stefan-Boltzmann-Gesetz verwendet wird. Ein roter Stern mit einer Höchsttemperatur von $725\,\mathrm{nm}$ hat $4{,}0 \cdot 10^{3}\,\mathrm{K}$, ein blauer Stern mit einer Höchsttemperatur von $290\,\mathrm{nm}$ $1{,}0 \cdot 10^{4}\,\mathrm{K}$.
:::

## Plancksche Quantenhypothese

:::osservazione{#problema-corpo-nero titolo="Die schwarze Körperkurve und klassische Physik"}
Im späten neunzehnten Jahrhundert versuchten Physiker, die Form der Schwarzkörperkurve mit Maxwells Elektromagnetismus und Thermodynamik abzuleiten. Die klassische Berechnung (das Rayleigh-Jeans-Gesetz) weist die gleiche durchschnittliche Energie, proportional zu $T$, auf jede Schwingung der Wellen in der Kavität. Die Anzahl der Modi steigt ohne Bindung, wenn die Wellenlänge sinkt, so dass die klassische Kurve $\dfrac{1}{\lambda^4}$ für $\lambda \to 0$ ansteigt. Die klassische Theorie beschreibt lange Wellenlängen gut, sagt aber unendliche Intensität in der ultravioletten Grenze und unendliche Gesamtleistung voraus, während die gemessene Kurve Null nähert. Diese Diskrepanz wurde als die *ultraviolette Katastrophe* bekannt.

::grafico{f="100/(x^5*(exp(2.88/x)-1));100/(2.88*x^4)" xmin=-0.2 xmax=3.2 ymin=-0.5 ymax=12 nomi="λ,I" legenda="\text{experimentelle Kurve};\text{klassische Vorhersage}" titolo="Schwarzer Körper bei $5000\,\mathrm{K}$ mit $\lambda$ in Mikrometern. Die klassische Vorhersage stimmt bei großem $\lambda$ mit der Messkurve überein und wächst bei kleinem $\lambda$ unbegrenzt"}

:::

:::teorema{#ipotesi-di-planck titolo="Plancksche Quantenhypothese"}
1900 schlug Planck vor, dass Ladungen in den Hohlraumwänden, die bei Frequenz $f$ oszillieren, nur die Energien haben können
$$
E = n h f ,
\qquad
n = 0, 1, 2, 3, \dots
$$
wobei $h$ eine neue Konstante ist, jetzt **Planck-Konstante** genannt:
$$
h = 6{,}63 \cdot 10^{-34}\,\mathrm{J\cdot s} .
$$
Das ist ein Postulat. Die Energie eines Oszillators ändert sich daher in Schritten, und die kleinste Menge $hf$, die er aussenden oder absorbieren kann, wird als **Quantum Energie** bezeichnet. Mit dieser Voraussetzung hat Planck eine Formel abgeleitet, die mit den experimentellen Kurven bei jeder Temperatur übereinstimmt. Bei einem Oszillator mit einer Frequenz von $f = 5{,}00 \cdot 10^{14}\,\mathrm{Hz}$, der dem sichtbaren Licht entspricht, ist das Ausmaß
$$
hf = 6{,}63 \cdot 10^{-34} \cdot 5{,}00 \cdot 10^{14}\,\mathrm{J} \approx 3{,}3 \cdot 10^{-19}\,\mathrm{J} .
$$

::grafico{assi=0 uguale=1 linee="0,0 3,0;0,1 3,1;0,2 3,2;0,3 3,3;0,4 3,4" vettori="1.5,1,1.5,2;2.3,3,2.3,2" etichette="3.2,0,E = 0;3.2,1,E = hf;3.2,2,E = 2hf;3.2,3,E = 3hf;3.2,4,E = 4hf;0.55,1.5,assorbe;1.45,2.5,emette" xmin=-0.5 xmax=5 ymin=-0.5 ymax=4.5 titolo="Mögliche Energien eines Oszillators der Frequenz $f$ nach Planck. Die Energie ändert sich nur sprunghaft. Der Abstand benachbarter Werte ist ein Quant $hf$"}

:::

:::osservazione{#perche-planck-funziona titolo="Warum die Leute erklären die Kurve"}
Kurze Wellenlängen entsprechen hohen Frequenzen und damit großen Quanten $hf$. Wenn ein Quanten viel größer ist als die typische Energie der thermischen Bewegung, bleiben fast alle Oszillatoren dieser Frequenz im Zustand $n = 0$ und senden fast keine Strahlung aus. Dies erklärt, warum die Kurve für $\lambda \to 0$ Null annähert. Bei langen Wellenlängen ist das Quanten klein, die Energieschritte sind unmerklich, und die klassische Vorhersage wird zurückgewonnen.

Die Formel für die Spektralintensität von Planck ist
$$
I(\lambda) = \frac{2\pi h c^2}{\lambda^5} \cdot \frac{1}{e^{\frac{hc}{\lambda k T}} - 1} ,
$$
wobei $k = 1{,}38 \cdot 10^{-23}\,\mathrm{J/K}$ die Boltzmann Konstante ist. Das Maximum finden und einen integralen Ertrag bewerten Wiens Gesetz bzw. das Stefan-Boltzmann-Gesetz mit den experimentell beobachteten Werten der Konstanten.
:::

:::esempio{#quanti-oggetti-macroscopici titolo="Quanten in den Objekten des allgemeinen Gebrauchs"}
Ein Pendel, das mit einer Frequenz von $f = 1{,}0\,\mathrm{Hz}$ schwingt und Energie von $E = 0{,}050\,\mathrm{J}$ hat, kann nur bei einem Sprung von $hf = 6{,}63 \cdot 10^{-34}\,\mathrm{J}$ Energie ändern. Die Quantenzahl seines Zustandes ist
$$
n = \frac{E}{hf} = \frac{0{,}050}{6{,}63 \cdot 10^{-34}} \approx 7{,}5 \cdot 10^{31} .
$$
Ein Sprung von einem, wie viel die Energie von etwa einem Teil zu $10^{32}$ ändert, Menge, die keine Messung offenbaren kann. Deshalb erscheint die Energie in den makroskopischen Körpern kontinuierlich, und die Menschen werden nur für Atomoszillatoren sichtbar, bei Frequenzen von $10^{14}$ oder $10^{15}\,\mathrm{Hz}$.
:::

## Versuchsergebnisse zum Photoeffekt

:::definizione{#effetto-fotoelettrico titolo="Photoeffekt"}
Es wird **photoelektrische Wirkung** die Freisetzung von Elektronen durch ein Metall, das von elektromagnetischer Strahlung betroffen ist. Die abgestrahlten Elektronen heißen Photoelektronen. Zum Beispiel wird eine Zinkplatte, die negativ geladen und an ein Elektroskop angeschlossen ist, mit ultraviolettem Licht beleuchtet, weil sie Elektronen verliert, während sie bei sichtbarem, auch sehr intensivem Licht geladen bleibt.
:::

:::definizione{#fotocella titolo="Photozellen und Gegenspannung"}
Die Wirkung kann mit einer **Photozelle** untersucht werden, einem evakuierten Glasrohr, das zwei Metallelektroden enthält. Licht trifft die Kathode, die Elektronen aussendet, und die Anode sammelt sie. Ein einstellbares Netzteil hält eine Spannung $V$ zwischen Anode und Kathode, und ein Amperemeter misst den Strom $I$, da die Elektronen die Anode erreichen.

Wenn die Anode größer ist als die Kathode ($V > 0$), beschleunigt das elektrische Feld die Elektronen in Richtung der Anode und wenn $V$ groß genug ist, sammelt es sie alle. Der Strom erreicht dann einen Höchstwert, der als **Sättigungsstrom bezeichnet wird**. Wenn die Polarität ($V < 0$) umgekehrt wird, bremst das Feld die Elektronen und nur die mit ausreichender kinetischer Energie zur Anode gelangen. Die **Störkraft** $V_0$ ist der Wert der Bremsspannung, für die der Strom abbricht.

::grafico{assi=0 uguale=1 curve="2.5+2.4*cos(t),1+1.3*sin(t),0,6.29;3.4+0.25*cos(t),-1.2+0.25*sin(t),0,6.29" linee="1,0.2 1,1.8;4,0.2 4,1.8;1,0.2 1,-1.2 2.4,-1.2;2.6,-1.2 3.15,-1.2;3.65,-1.2 4,-1.2 4,0.2;2.4,-0.9 2.4,-1.5;2.6,-1.05 2.6,-1.35" vettori="-0.6,2.8,0.9,1.5,luce;1.2,1,3.8,1,e⁻" etichette="-0.45,1.0,catodo;5.45,1.0,anodo;2.5,-1.75,V;3.4,-1.65,A" xmin=-1.2 xmax=6.2 ymin=-2.1 ymax=3.1 legenda=0 titolo="Fotozelle. Licht trifft die Kathode, die ausgelösten Elektronen bewegen sich zur Anode. Die Spannungsquelle legt die Spannung $V$ zwischen Anode und Kathode fest. Das Amperemeter misst den Strom"}

Ein Elektron, das mit kinetischer Energie von der Kathode $K$ ausgeht und die Bremsanlage $|V|$ durchquert, verliert die Energie $e|V|$, dann kommt es zur Anode, wenn $K \ge e|V|$. Der Strom wird abgeschaltet, wenn die Spannung selbst die schnellsten Elektronen anhält, also misst die Gegenspannung die maximale kinetische Energie der Photoelektronen:
$$
e V_0 = K_{\max} .
$$
Wenn zum Beispiel $V_0 = 0{,}80\,\mathrm{V}$ die schnellsten Elektronen kinetische Energie $K_{\max} = 0{,}80\,\mathrm{eV} = 1{,}28 \cdot 10^{-19}\,\mathrm{J}$ haben.
:::

:::osservazione{#osservazioni-fotoelettrico titolo="Die experimentellen Beobachtungen"}
Experimente mit Photozellen, die mit verschiedenen Metallen wiederholt werden und mit Licht unterschiedlicher Frequenzen und Intensitäten, liefern folgende Ergebnisse.

- Für jedes Metall gibt es eine **Grenzfrequenz** $f_0$. Bei einer Frequenz von weniger als $f_0$ wird kein Elektron emittiert, obwohl das Licht intensiv ist; bei einer Frequenz von mehr als $f_0$ erfolgt die Emission auch bei sehr schwachem Licht.
- Die mit der Gegenspannung bestimmte maximale kinetische Energie der Fotoelektronen wächst linear mit der Frequenz und hängt *nicht* von der Lichtintensität ab.
- Die Lichtintensität ändert nur die Anzahl der pro Sekunde emittierten Elektronen, und der Sättigungsstrom ist proportional zur Intensität.
- Die Emission ist sofort. Elektronen verlassen das Metall innerhalb von $10^{-9}\,\mathrm{s}$ nach der Ankunft des Lichts, auch wenn das Licht sehr schwach ist.

::grafico{f="max(0,4*(1-exp(-(x+1.2)/0.5)));max(0,2*(1-exp(-(x+1.2)/0.5)))" punti="-1.2,0,pieno,−V₀" xmin=-2 xmax=4 ymin=-0.5 ymax=5 nomi="V,I" legenda="\text{stärkeres Licht};\text{schwächeres Licht}" titolo="Strom $I$ als Funktion der Spannung $V$ zwischen Anode und Kathode für Licht gleicher Frequenz bei zwei Intensitäten. Der Sättigungsstrom ist proportional zur Intensität, die Gegenspannung zum Stoppen der Elektronen $V_0$ bleibt gleich"}

:::

:::osservazione{#contrasto-teoria-ondulatoria titolo="Der Kontrast zur Welle"}
Nach Maxwells Theorie ist Licht eine Welle, die Energie kontinuierlich trägt, und ihre Intensität ist proportional zum Quadrat der elektrischen Feldamplitude. Eine intensivere Welle übt größere Kräfte auf Elektronen aus und sollte daher schnellere Elektronen erzeugen. Eine Welle jeder Frequenz sollte auch Elektronen auswerfen, wenn ihre Intensität hoch genug ist. Die Beobachtungen widersprechen beiden Vorhersagen.

Die Emissionszeit widerspricht auch der klassischen Wellentheorie. Als Lichtintensität $1{,}0 \cdot 10^{-2}\,\mathrm{W/m^2}$ auf einem Metall, das $2{,}3\,\mathrm{eV} = 3{,}7 \cdot 10^{-19}\,\mathrm{J}$ benötigt, um ein Elektron zu extrahieren. Wenn ein Elektron die Energie sammelt, die auf eine Fläche in der Reihenfolge eines Atoms gelangt, $\pi \left( 1{,}0 \cdot 10^{-10}\,\mathrm{m} \right)^2 \approx 3{,}1 \cdot 10^{-20}\,\mathrm{m^2}$, erhält es die Leistung $3{,}1 \cdot 10^{-22}\,\mathrm{W}$, und sammelt die benötigte Energie in
$$
\Delta t = \frac{3{,}7 \cdot 10^{-19}\,\mathrm{J}}{3{,}1 \cdot 10^{-22}\,\mathrm{W}} \approx 1{,}2 \cdot 10^{3}\,\mathrm{s} ,
$$
oder etwa 20 Minuten. Die beobachtete Emission ist sofort.
:::

## Photonen und Einstein-Gleichung

:::teorema{#fotone titolo="Einstein Photonenhypothesen"}
In 1905, Einstein vorgeschlagen, dass Licht der Frequenz $f$ besteht aus Paketen von Energie, später **photonen** genannt, jedes mit Energie
$$
E = h f = \frac{h c}{\lambda} .
$$
Dieses Postulat erweitert die Voraussetzung von Planck auf Strahlung selbst. Selbst wenn Strahlung sich bewegt, wird ihre Energie quantifiziert, und ein Photon wird als Ganzes absorbiert oder emittiert. In einem Lichtstrahl ist die Intensität proportional zur Anzahl der Photonen, die in einer Sekunde durch einen Bereich einer Einheit gehen. Ein grünes Lichtphoton mit $\lambda = 500\,\mathrm{nm}$ hat Energie
$$
E = \frac{6{,}63 \cdot 10^{-34} \cdot 3{,}00 \cdot 10^{8}}{5{,}00 \cdot 10^{-7}}\,\mathrm{J} \approx 3{,}98 \cdot 10^{-19}\,\mathrm{J} \approx 2{,}49\,\mathrm{eV} ,
$$
und ein Laser, der die Leistung ausstrahlt $1{,}0\,\mathrm{mW}$ zu $650\,\mathrm{nm}$ emittiert $\dfrac{1{,}0 \cdot 10^{-3}}{3{,}06 \cdot 10^{-19}} \approx 3{,}3 \cdot 10^{15}$ Photonen pro Sekunde.
:::

:::osservazione{#energia-fotone-ev titolo="Photonenergie in Elektronvolt"}
Bei Photonenberechnungen wird häufig das Produkt $hc = 6{,}63 \cdot 10^{-34} \cdot 3{,}00 \cdot 10^{8}\,\mathrm{J\cdot m} = 1{,}99 \cdot 10^{-25}\,\mathrm{J\cdot m}$ verwendet. Wenn man durch $1{,}60 \cdot 10^{-19}\,\mathrm{J/eV}$ teilt und zu den Nanometern übergeht, erhält man $hc \approx 1{,}24 \cdot 10^{3}\,\mathrm{eV\cdot nm}$, also
$$
E\,(\text{in eV}) \approx \frac{1240}{\lambda\,(\text{in nm})} .
$$
Die Photonen des sichtbaren Lichts zwischen $380\,\mathrm{nm}$ und $750\,\mathrm{nm}$ haben somit Energie zwischen etwa $3{,}3\,\mathrm{eV}$ und $1{,}7\,\mathrm{eV}$.
:::

:::definizione{#lavoro-di-estrazione titolo="Austrittsarbeit"}
Die Leitungselektronen können sich innerhalb des Metalls bewegen, aber sie werden von der Oberfläche festgehalten. **Extraktionsarbeit** $W_0$ ist die Mindestenergie, die einem Elektron zur Verfügung gestellt werden muss, um es aus dem Metall zu bringen. Es hängt von Metall ab und wird in der Regel in Elektronvolt ausgedrückt. Ungefähre Werte sind: Cäsium $2{,}1\,\mathrm{eV}$, Natrium $2{,}3\,\mathrm{eV}$, Calcium $2{,}9\,\mathrm{eV}$, Zink $4{,}3\,\mathrm{eV}$, Kupfer $4{,}7\,\mathrm{eV}$. Die weniger gefesselten Elektronen benötigen genau $W_0$; die anderen brauchen mehr Energie.
:::

:::teorema{#equazione-di-einstein titolo="Einstein-Gleichung für den photoelektrischen Effekt"}
Wenn ein Photon der Frequenz $f$ von einem Elektron in einem Metall der Austrittsarbeit $W_0$ absorbiert wird, ist die maximale kinetische Energie des emittierten Elektrons
$$
K_{\max} = h f - W_0 .
$$
Die Gleichung folgt der Photonenhypothese und der Energieerhaltung. Das Elektron empfängt die gesamte Energie des Photons $hf$ und gibt mindestens $W_0$ aus dem Metall aus, so bleibt ihm die kinetische Energie $hf - W_0$, die der Wert der weniger gebundenen Elektronen ist. Auf einer Natriumplatte ($W_0 = 2{,}30\,\mathrm{eV}$) mit Licht von $400\,\mathrm{nm}$Photonen haben Energie $\dfrac{hc}{\lambda} \approx 3{,}11\,\mathrm{eV}$, also $K_{\max} \approx 3{,}11\,\mathrm{eV} - 2{,}30\,\mathrm{eV} = 0{,}81\,\mathrm{eV}$ und die Gegenspannung ist $V_0 \approx 0{,}81\,\mathrm{V}$.
:::

:::definizione{#frequenza-di-soglia titolo="Frequenz und Wellenlänge der Schwelle"}
Ein Elektron wird nur dann emittiert, wenn $K_{\max} \ge 0$ oder äquivalent bei $hf \ge W_0$. Die Frequenz eines Metalls **Grenzfrequenz** ist daher
$$
f_0 = \frac{W_0}{h} ,
$$
und seine entsprechende **Schwellenwellenlänge** ist $\lambda_0 = \dfrac{c}{f_0} = \dfrac{hc}{W_0}$. Der photoelektrische Effekt tritt bei $f \ge f_0$ auf, äquivalent zu $\lambda \le \lambda_0$. für Natrium,
$$
f_0 = \frac{2{,}30 \cdot 1{,}60 \cdot 10^{-19}}{6{,}63 \cdot 10^{-34}}\,\mathrm{Hz} \approx 5{,}55 \cdot 10^{14}\,\mathrm{Hz} ,
\qquad
\lambda_0 = \frac{3{,}00 \cdot 10^{8}}{5{,}55 \cdot 10^{14}}\,\mathrm{m} \approx 540\,\mathrm{nm} ,
$$
so blau und violett Licht auswerfen Elektronen aus Natrium, während gelb und rot Licht nicht. Bei Zink mit $W_0 = 4{,}3\,\mathrm{eV}$ beträgt die Schwelle $\lambda_0 \approx 290\,\mathrm{nm}$, im Ultraraciolett, wie in der Erfahrung des Elektroskops.
:::

:::osservazione{#spiegazione-osservazioni titolo="Wie die Photonenhypothese die Beobachtungen erklärt"}
- Jedes Elektron absorbiert nur ein Photon. Wenn $hf < W_0$ kein Photon genug Energie hat und die Intensität erhöht die Anzahl der Photonen, ohne die Energie jedes einzelnen zu ändern; daher gibt es unter der Schwelle Frequenz keine Emission.
- Die maximale kinetische Energie $hf - W_0$ hängt von der Frequenz und nicht von der Anzahl der Photonen ab, so dass sie unabhängig von der Intensität ist.
- Die Anzahl der pro Sekunde emittierten Elektronen ist proportional zur Anzahl der Photonen, die pro Sekunde ankommen, so dass der Sättigungsstrom proportional zur Intensität ist.
- Ein Photon überträgt seine Energie in einem einzigen Ereignis auf ein Elektron, so dass die Emission beginnt, sobald das erste Photon kommt.
:::

:::attenzione{#intensita-ed-energia}
Die Lichtintensität und Energie der Photonen sind unterschiedlich groß. Die doppelte Intensität verdoppelt nicht die kinetische Energie der Photoelektronen. Zum Beispiel, auf Natrium, Licht von $400\,\mathrm{nm}$ gibt $K_{\max} \approx 0{,}81\,\mathrm{eV}$ unabhängig von seiner Intensität; bei doppelter Intensität verdoppelt sich nur der Sättigungsstrom. Um die Frequenz von $K_{\max}$ zu erhöhen, ist eine Erhöhung der Frequenz erforderlich.
:::

## Gegenspannung und Messung der Planck-Konstante

::::teorema{#potenziale-arresto-frequenza titolo="Frequenzabhängige Gegenspannung"}
Bei einem Metall der Austrittsarbeit $W_0$, das mit Licht der Frequenz $f \ge f_0$ beleuchtet wird, ist das Stopppotential
$$
V_0 = \frac{h}{e}\, f - \frac{W_0}{e} .
$$
Das $V_0$-Grafik in Funktion von $f$ ist daher eine Gerade mit Steigung $\dfrac{h}{e}$, die die Frequenzachse in der Schwelle von $f_0$ schneidet. Die Steigung ist für alle Metalle gleich und ist $\dfrac{6{,}63 \cdot 10^{-34}}{1{,}60 \cdot 10^{-19}}\,\mathrm{V\cdot s} \approx 4{,}14 \cdot 10^{-15}\,\mathrm{V\cdot s}$; sie ändert nur die Schwelle Frequenz. Daher ermöglicht das Diagramm $h$ zu messen.

::grafico{f="(x>=5.55?0.4144*x-2.30:NaN);(x>=10.38?0.4144*x-4.30:NaN)" segmenti="0,-2.3,5.55,0;0,-4.3,10.38,0" punti="5.55,0,pieno;10.38,0,pieno" etichette="5.2,0.45,f₀;10.1,0.45,f₀" xmin=-0.5 xmax=16.5 ymin=-5 ymax=5 nomi="f,V₀" legenda="\text{Natrium};\text{Zink}" titolo="Grenzspannung $V_0$ in Volt als Funktion der Frequenz $f$ in Einheiten von $10^{14}\,\mathrm{Hz}$ für Natrium und Zink. Die parallelen Geraden haben die Steigung $\dfrac{h}{e}$ und schneiden die Frequenzachse bei den Grenzfrequenzen. Die gestrichelte Verlängerung schneidet die $V_0$-Achse bei $-\dfrac{W_0}{e}$"}

:::dimostrazione
Das Stopppotential und die maximale kinetische Energie werden durch $e V_0 = K_{\max}$ bezogen. Durch **Einsteins Gleichung**, $K_{\max} = hf - W_0$, so
$$
e V_0 = h f - W_0 .
$$
Die Aufteilung der beiden Seiten durch $e$ erhalten Sie $V_0 = \dfrac{h}{e}\, f - \dfrac{W_0}{e}$. Die Einstellung $V_0 = 0$ ergibt $f = \dfrac{W_0}{h} = f_0$, so dass die Gerade die Frequenzachse bei der Grenzfrequenz überquert.
:::
::::

:::esempio{#misura-di-h titolo="Messung von h aus zwei Punkten der Gerade"}
Zwischen 1914 und 1916 hat Millikan das Stopppotential mehrerer Metalle in unterschiedlichen Frequenzen gemessen. Seine Daten lagen auf parallelen geraden Geraden, deren Steigung gab einen Wert von $h$ in Übereinstimmung mit Planck, bestätigt Einsteins Gleichung. Angenommen, man messe auf einem Metall $V_1 = 0{,}60\,\mathrm{V}$ mit $f_1 = 7{,}0 \cdot 10^{14}\,\mathrm{Hz}$ und $V_2 = 1{,}84\,\mathrm{V}$ mit $f_2 = 1{,}00 \cdot 10^{15}\,\mathrm{Hz}$. Die Steigung der Geraden ist $\dfrac{h}{e}$, so
$$
h = e\, \frac{V_2 - V_1}{f_2 - f_1} = 1{,}60 \cdot 10^{-19} \cdot \frac{1{,}84 - 0{,}60}{3{,}0 \cdot 10^{14}}\,\mathrm{J\cdot s} \approx 6{,}6 \cdot 10^{-34}\,\mathrm{J\cdot s} .
$$
Die Extraktionsarbeiten werden von einem Punkt der Geraden abgeleitet: $\dfrac{W_0}{e} = \dfrac{h}{e}\, f_1 - V_1 \approx 2{,}89\,\mathrm{V} - 0{,}60\,\mathrm{V} \approx 2{,}3\,\mathrm{V}$, also $W_0 \approx 2{,}3\,\mathrm{eV}$, der Natriumwert.
:::

## Impuls des Photons

:::richiamo{titolo="Energie und Menge der Bewegung in Relativität"}
Ein Teilchen der Masse $m$, Gesamtenergie $E$ und Impuls $p$ erfüllt $E^2 = p^2 c^2 + m^2 c^4$. Für ein Teilchen von Nullmasse wird diese Beziehung $E = pc$. Siehe das Kapitel über Dynamik und Energie in besonderer Relativität.
:::

::::teorema{#quantita-di-moto-fotone titolo="Impuls des Photons"}
Ein Photon der Wellenlänge $\lambda$ hat Impuls der Größenordnung
$$
p = \frac{h}{\lambda} = \frac{h f}{c} ,
$$
in Richtung der Lichtausbreitung gerichtet. Das Photon bewegt sich mit Geschwindigkeit $c$, und ein Teilchen mit Masse kann nichts erreichen; das Photon hat also keine Masse. Der Impuls eines Photons von sichtbarem Licht ist sehr klein. Zum Beispiel, bei $500\,\mathrm{nm}$ haben Sie
$$
p = \frac{6{,}63 \cdot 10^{-34}}{5{,}00 \cdot 10^{-7}}\,\mathrm{kg\cdot m/s} \approx 1{,}33 \cdot 10^{-27}\,\mathrm{kg\cdot m/s} .
$$
Dieses Impuls führt zu Strahlungsdruck, der im Kapitel über Maxwells Gleichungen und elektromagnetische Wellen diskutiert wird. Eine Oberfläche, die $N$ Photonen pro Sekunde absorbiert, hat eine durchschnittliche Kraft von $N p$.

:::dimostrazione
Ein Photon hat Nullmasse, also gibt die Energie-Impuls-Beziehung $E = pc$ an. Die Energie des Photons beträgt $E = hf$, daher
$$
p = \frac{E}{c} = \frac{h f}{c} .
$$
Da $c = \lambda f$ haben wir $\dfrac{f}{c} = \dfrac{1}{\lambda}$ und damit $p = \dfrac{h}{\lambda}$.
:::
::::

## Compton-Effekt

:::osservazione{#esperimento-compton titolo="Comptons Experiment"}
Im Jahr 1923 richtete Compton einen Röntgenstrahl der bekannten Wellenlänge $\lambda$ auf einen Graphitblock und maß die Wellenlänge der Strahlung, die in verschiedenen Winkeln $\theta$ auf den Strahl verteilt war. Neben der Strahlung der ursprünglichen Wellenlänge $\lambda$ fand er Strahlung der Wellenlänge $\lambda' > \lambda$. Der Unterschied $\lambda' - \lambda$ erhöht sich mit dem Streuwinkel und ist unabhängig vom Zielmaterial. In der klassischen Wellentheorie schwingen die Elektronen im Ziel auf die Frequenz der einfallenden Welle und senden Strahlung auf dieselbe Frequenz aus, so dass die Wellenlängenverschiebung ungeklärt bleibt. Compton erklärte es als Kollision zwischen einem Photon und einem freien Elektron, indem er Energie und Impuls sparte.
:::

:::richiamo{titolo="Erhaltung der Energie und des Impulses in Relativität"}
In einem isolierten System werden die Gesamtenergie und der Träger Menge der Bewegung gespeichert. Ein feststehendes Masseelektron $m_e$ hat Energie $m_e c^2$; nach dem Aufprall, mit des Impulses des Betrags $p_e$, hat die Energie $E_e$ so, dass $E_e^2 = p_e^2 c^2 + m_e^2 c^4$. Siehe das Kapitel über Dynamik und Energie in besonderer Relativität.
:::

::::teorema{#formula-compton titolo="Compton-Formel"}
Ein Photon der Wellenlänge $\lambda$ kollidiert mit einem freien Elektron zunächst in Ruhe und wird in einem Winkel $\theta$ zu seiner ursprünglichen Richtung gestreut. Die Wellenlänge $\lambda'$ des Streuphotonen erfüllt
$$
\Delta\lambda = \lambda' - \lambda = \frac{h}{m_e c}\,(1 - \cos\theta) .
$$
Die Änderung der Wellenlänge hängt nur vom Verbreitungswinkel ab. Es ist nichts für $\theta = 0^\circ$, es ist $\dfrac{h}{m_e c}$ mal $\theta = 90^\circ$ wert und erreicht maximal $\dfrac{2h}{m_e c}$ mal $\theta = 180^\circ$, wenn das Photon zurückkehrt. Das diffuse Photon hat eine größere Wellenlänge, also weniger Energie; die Energie, die durch das Photon verloren geht, wird zu einer kinetischen Energie des Elektrons.

::grafico{assi=0 uguale=1 vettori="-3,0,-0.12,0,λ;0,0,1.92,1.61,λ′;0,0,1.64,-1.15,e⁻" segmenti="0,0,2.8,0" curve="0.8*cos(t),0.8*sin(t),0,0.698;0.6*cos(t),0.6*sin(t),-0.611,0" punti="0,0,pieno" etichette="1.0,0.35,θ;0.85,-0.25,φ" xmin=-3.3 xmax=3 ymin=-1.6 ymax=2 legenda=0 titolo="Compton-Effekt. Ein Photon der Wellenlänge $\lambda$ trifft ein ruhendes Elektron. Das unter dem Winkel $\theta$ gestreute Photon hat die Wellenlänge $\lambda'$. Das Elektron fliegt unter dem Winkel $\varphi$ auf der anderen Seite der ursprünglichen Richtung weg"}

:::dimostrazione
Die Idee ist, die beiden Gesetze der Aufbewahrung zu schreiben und die Größen des Elektrons zu beseitigen, die nicht gemessen werden. Es seien $p = \dfrac{h}{\lambda}$ und $p' = \dfrac{h}{\lambda'}$ Module des Impulsesn des Photons vor und nach dem Aufprall; die Energie des Photons ist $pc$ und $p'c$.

**Energiekonservierung** ergibt $pc + m_e c^2 = p'c + E_e$, also ist die Energie des Elektrons nach dem Stoß
$$
E_e = c\,(p - p') + m_e c^2 .
$$
Nehmen Sie die $x$-Achse entlang der Einfall-Photonenrichtung und die $y$-Achse in der Kollisionsebene, positiv auf der Seite des verstreuten Photonen. Die **Erhaltung der Menge an Bewegung** gibt $\vec{p} = \vec{p}\,' + \vec{p}_e$, d.h. $\vec{p}_e = \vec{p} - \vec{p}\,'$. in Bauteilen
$$
p_{e,x} = p - p' \cos\theta ,
\qquad
p_{e,y} = -p' \sin\theta ,
$$
und die Quadratgröße ist
$$
\begin{aligned}
p_e^2 &= (p - p' \cos\theta)^2 + (p' \sin\theta)^2 \\[6pt]
&= p^2 - 2 p p' \cos\theta + p'^2 \cos^2\theta + p'^2 \sin^2\theta \\[6pt]
&= p^2 + p'^2 - 2 p p' \cos\theta ,
\end{aligned}
$$
weil $\cos^2\theta + \sin^2\theta = 1$. Jetzt $E_e$ und $p_e^2$ in das Verhältnis $E_e^2 = p_e^2 c^2 + m_e^2 c^4$ ersetzen:
$$
\left[ c\,(p - p') + m_e c^2 \right]^2 = c^2 \left( p^2 + p'^2 - 2 p p' \cos\theta \right) + m_e^2 c^4 .
$$
Das Quadrat links ausdehnen gibt
$$
c^2 \left( p^2 - 2 p p' + p'^2 \right) + 2 m_e c^3 (p - p') + m_e^2 c^4 = c^2 \left( p^2 + p'^2 - 2 p p' \cos\theta \right) + m_e^2 c^4 .
$$
Die Terme $c^2 p^2$, $c^2 p'^2$ und $m_e^2 c^4$ erscheinen auf beiden Seiten und kündigen,
$$
-2 c^2 p p' + 2 m_e c^3 (p - p') = -2 c^2 p p' \cos\theta .
$$
$-2c^2 pp'$ nach rechts verschieben und durch $2c^2$ teilen
$$
m_e c\,(p - p') = p p' (1 - \cos\theta) .
$$
Teilen Sie beide Seiten durch $m_e c\, p p'$. Da $\dfrac{p - p'}{p p'} = \dfrac{1}{p'} - \dfrac{1}{p}$ erreicht wird
$$
\frac{1}{p'} - \frac{1}{p} = \frac{1 - \cos\theta}{m_e c} .
$$
Schließlich $\dfrac{1}{p} = \dfrac{\lambda}{h}$ und $\dfrac{1}{p'} = \dfrac{\lambda'}{h}$, also $\dfrac{\lambda' - \lambda}{h} = \dfrac{1 - \cos\theta}{m_e c}$; Multiplikation mit $h$ wird die Compton-Formel.
:::
::::

:::definizione{#lunghezza-onda-compton titolo="Compton-Wellenlänge"}
Die Konstante in der Compton Streuformel wird als die Wellenlänge des Elektrons **Compton** bezeichnet:
$$
\lambda_C = \frac{h}{m_e c} = \frac{6{,}63 \cdot 10^{-34}}{9{,}11 \cdot 10^{-31} \cdot 3{,}00 \cdot 10^{8}}\,\mathrm{m} \approx 2{,}43 \cdot 10^{-12}\,\mathrm{m} = 2{,}43\,\mathrm{pm} .
$$
Es ist die Wellenlängenverschiebung eines Photons, das bei $90^\circ$ verstreut ist, und die Formel kann als $\Delta\lambda = \lambda_C (1 - \cos\theta)$ geschrieben werden. Für Röntgenstrahlen mit $\lambda = 50{,}0\,\mathrm{pm}$ Diffusion bei $90^\circ$ ist es $\lambda' = 52{,}4\,\mathrm{pm}$. Die Energie des Photons wird von $\dfrac{hc}{\lambda} \approx 24{,}9\,\mathrm{keV}$ auf $\dfrac{hc}{\lambda'} \approx 23{,}7\,\mathrm{keV}$ erhöht, und das Elektron kauft die kinetische Energie $hc \left( \dfrac{1}{\lambda} - \dfrac{1}{\lambda'} \right) \approx 1{,}15\,\mathrm{keV}$.
:::

:::osservazione{#compton-e-luce-visibile titolo="Warum Röntgenstrahlen verwendet werden"}
Die Änderung $\Delta\lambda$ ist nicht abhängig von $\lambda$ und ist maximal $2\lambda_C \approx 4{,}85\,\mathrm{pm}$. Für sichtbares Licht mit $\lambda = 500\,\mathrm{nm}$ ist die relative Änderung zu $\dfrac{4{,}85 \cdot 10^{-12}}{5{,}00 \cdot 10^{-7}} \approx 9{,}7 \cdot 10^{-6}$, zu klein, um mit den Spektrometern der Epoche gemessen zu werden. Bei Röntgenstrahlen mit Wellenlängen von einigen Dutzend Picometern beträgt die relative Verschiebung mehrere Prozent und kann leicht gemessen werden. Auch die Röntgen-Photonenenergien von zig keV überschreiten die Bindungsenergien der äußeren Elektronen in Graphitatomen stark, so dass diese Elektronen als frei und zunächst in Ruhe behandelt werden können.

Die Strahlung, die mit der ursprünglichen Wellenlänge $\lambda$ verbreitet wird, ist auf die engsten gebundenen Elektronen zurückzuführen: Photon stoßt praktisch das ganze Atom, und anstelle von $m_e$ erscheint die Masse des Atoms, etwa $2 \cdot 10^{4}$ Mal größer, was $\Delta\lambda$ vernachlässigbar macht.
:::

## Welle-Teilchen-Dualismus

:::osservazione{#dualismo-onda-corpuscolo titolo="Dualismus Welle-Kronlicht"}
Die Störung und Beugung des Lichts wird durch elektromagnetische Wellen und nicht durch Partikel erklärt. Der photoelektrische Effekt und der Compton-Effekt erklären sich dagegen durch Photonen, die Energie $hf$ und Impulse $\dfrac{h}{\lambda}$ haben und diese Größen mit Elektronen als Teilchen in einem Schlag austauschen. Das Licht hat somit ein welliges und körperförmiges Verhalten, und welches von beiden ist vom Experiment abhängig. Diese Tatsache wird **dualismus Welle-Korpuskel** genannt.

Die beiden Beschreibungen sind durch die Berichte $E = hf$ und $p = \dfrac{h}{\lambda}$, die links enthalten die Größen eines Teilchens und rechts die Größen einer Welle verbunden. Die Planck-Konstante setzt die Skala fest, auf der das Korpusverhalten sichtbar wird. Zum Beispiel enthält ein Strahl von $1{,}0\,\mathrm{mW}$ etwa $10^{15}$ Photonen pro Sekunde, und deshalb erscheint das Licht im täglichen Leben wie eine kontinuierliche Welle.
:::

:::esempio{#interferenza-fotoni titolo="Interferenz mit wenigen Photonen"}
In einem Experiment mit doppeltem Bruch wird die Lichtintensität reduziert, bis durchschnittlich ein Photon auf einmal ankommt, und anstelle des Schirms wird ein Detektor verwendet, der die einzelnen Eingänge aufzeichnet. Jedes Photon wird an einem Punkt, wie ein Teilchen, offenbart. Nach Tausenden von Eingängen bilden die Punkte jedoch die Interferenzen, die von der Welle Theorie erwartet werden. Die Welle bestimmt dann die Wahrscheinlichkeit, dass das Photon an jedem Punkt ankommt. Das gleiche gilt für Elektronen und andere Teilchen, wie man in dem Thema Bohrs Atom, Materiewellen und das Prinzip der Selbstbestimmung sehen wird.
:::
