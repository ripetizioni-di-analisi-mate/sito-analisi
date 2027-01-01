---
titolo: "Bohr’sches Atommodell, Materiewellen und Unschärferelation"
sommario: "Von Linienspektren und dem Rutherford-Versuch zum Bohrschen Atommodell. Wir leiten Radien und Energieniveaus des Wasserstoffatoms her, betrachten De-Broglie-Materiewellen und die Heisenbergsche Unschärferelation und berechnen die Energieniveaus eines Teilchens im Kastenpotenzial."
---

## Atomspektren und Rydberg-Formel

:::definizione{#spettro-emissione-assorbimento titolo="Emissions- und Absorptionsspektren"}
Das Licht eines verdünnten Gases, das durch eine elektrische Entladung angeregt oder erhitzt wurde, lässt sich mit einem Prisma oder einem Beugungsgitter zerlegen. Es entsteht ein **Emissionslinienspektrum** aus einzelnen hellen Linien, die jeweils einer bestimmten Wellenlänge entsprechen. Durchläuft dagegen weißes Licht, das alle sichtbaren Wellenlängen enthält, dasselbe kalte Gas, so erscheinen dunkle Linien im kontinuierlichen Spektrum. Das ist das **Absorptionsspektrum**. Die dunklen Linien liegen bei denselben Wellenlängen wie die Emissionslinien.

Jedes chemische Element hat seine eigenen Geraden, so dass sein Spektrum die Elemente in einem Gas, auch in einem entfernten Stern identifizieren kann. Wasserstoff beispielsweise gibt vier sichtbare Geraden aus, mit Wellenlängen $656\,\mathrm{nm}$ (rot), $486\,\mathrm{nm}$ (blau) und $434\,\mathrm{nm}$ und $410\,\mathrm{nm}$ (violett).

::grafico{assi=0 uguale=1 poligoni="3.4,0 7.2,0 7.2,1 3.4,1" linee="6.563,0 6.563,1;4.861,0 4.861,1;4.341,0 4.341,1;4.102,0 4.102,1;4,0 4,-0.12;5,0 5,-0.12;6,0 6,-0.12;7,0 7,-0.12" segmenti="3.646,0,3.646,1" etichette="6.45,1.2,Hα;4.75,1.2,Hβ;4.25,1.2,Hγ;3.95,1.45,Hδ;3.45,1.2,limite;3.7,-0.42,400 nm;4.7,-0.42,500 nm;5.7,-0.42,600 nm;6.7,-0.42,700 nm" xmin=3.2 xmax=7.4 ymin=-0.7 ymax=1.7 titolo="Linien der Balmer-Serie des Wasserstoffs bei $656{,}3\,\mathrm{nm}$, $486{,}1\,\mathrm{nm}$, $434{,}1\,\mathrm{nm}$ und $410{,}2\,\mathrm{nm}$. Zur gestrichelt markierten Seriengrenze bei $364{,}6\,\mathrm{nm}$ hin rücken die Linien enger zusammen"}

:::

:::teorema{#formula-di-rydberg titolo="Rydberg-Formel"}
Die Wellenlängen $\lambda$ der Geraden im Wasserstoffspektrum erfüllen die Relation
$$
\frac{1}{\lambda} = R_H \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) ,
$$
wobei $n_f$ und $n_i$ sind natürliche Zahlen mit $n_i > n_f \geq 1$ und $R_H = 1{,}097 \cdot 10^{7}\,\mathrm{m^{-1}}$ ist die **Rydberg-Konstante**. Es ist ein experimentelles Gesetz, das nach einer Regel in den gemessenen Werten gesucht wird; im Bohr-Modell wird es gewonnen.

Die sichtbaren Geraden werden mit $n_f = 2$ erreicht und gehören zur **Balmer Serie**. Mit $n_i = 3$ erhalten wir zum Beispiel
$$
\frac{1}{\lambda} = 1{,}097 \cdot 10^{7} \left( \frac{1}{4} - \frac{1}{9} \right) \mathrm{m^{-1}} = 1{,}524 \cdot 10^{6}\,\mathrm{m^{-1}} ,
\qquad
\lambda = 656{,}3\,\mathrm{nm} ,
$$
die rote $\mathrm{H}_\alpha$ Linie ist.
:::

:::osservazione{#serie-spettrali titolo="Wasserstoffspektrale Reihen"}
Geraden mit dem gleichen Wert von $n_f$ bilden eine **Serie**.

- Mit $n_f = 1$ haben Sie die Lyman-Serie, im Ultraracioletto, und die erste Zeile, mit $n_i = 2$, hat $\lambda = 121{,}5\,\mathrm{nm}$.
- Für $n_f = 2$ erhalten wir die Balmer-Serie in den sichtbaren und nahezu ultravioletten Regionen.
- Mit $n_f = 3$ haben Sie die Paschen-Serie, in Infrarot, und die erste Zeile, mit $n_i = 4$, hat $\lambda = 1875\,\mathrm{nm}$.

Mit $n_i$ erhöht sich der Begriff $\dfrac{1}{n_i^2}$ auf $0$, so dass die Geraden in einer Serie eine Begrenzungswellenlänge $\lambda_\infty = \dfrac{n_f^2}{R_H}$ annähern. Für die Balmer-Serie ist die Grenze $\lambda_\infty = \dfrac{4}{1{,}097 \cdot 10^{7}}\,\mathrm{m} = 364{,}6\,\mathrm{nm}$.
:::

## Vom thomsonschen Atommodell zum rutherfordschen Atomkern

:::osservazione{#modello-di-thomson titolo="Atommodell von Thomson"}
Nach der Entdeckung des Elektrons schlug Thomson vor, das Atom als eine gleichmäßig verteilte, positive Ladungskugel mit einem Radius von etwa $10^{-10}\,\mathrm{m}$ zu verwenden, wobei die Elektronen in seinem Inneren eingetaucht waren. Das Atom ist neutral, also ist die positive Gesamtladung gleich der Elektronenladung. In diesem Modell ist die positive Ladung über das gesamte Atomvolumen verteilt, so dass das elektrische Feld in ihm schwach ist und ein schnelles geladenes Teilchen durch es fließt, um wenig umgeleitet.
:::

:::osservazione{#esperimento-di-rutherford titolo="Rutherford-Erlebnis"}
Im Experiment von Geiger, Marsden und Rutherford schlägt ein Strahl von $\alpha$ Teilchen, die Heliumkerne mit Ladung $+2e$ und kinetische Energien von einigen $\mathrm{MeV}$ sind, eine sehr dünne Goldfolie auf. Ein Leuchtstoffbildschirm zeichnet die Richtung auf, in der die Partikel entstehen. Die Messungen zeigen, dass fast alle Teilchen gerade durchgehen, aber einige werden durch große Winkel abgelenkt und ein winziger Bruchteil zurück zur Quelle.

Thomsons Modell erklärt nicht große Abweichungen, weil in ihm das elektrische Feld zu schwach ist. Rutherford kam zu dem Schluß, dass die positive Ladung und fast die ganze Masse des Atoms in einer sehr kleinen Region im Zentrum, dem **Nukleus**, konzentriert sind und dass die Elektronen sich um den Kern, in einem fast leeren Raum, befinden. Ein Teilchen $\alpha$, das in der Nähe des Kerns vorbeigeht, wird stark elektrisch abstoßen und wird durch einen Ast der Hyperbel umgeleitet.

::grafico{assi=0 uguale=1 linee="-7.5,0.25 -4.84,0.25 -2.62,0.26 -1.65,0.28 -1.25,0.30 -0.95,0.36 -0.82,0.47 -0.85,0.68 -1.01,0.98 -1.36,1.54 -1.77,2.18 -2.22,2.86 -2.69,3.56 -3.17,4.28;-7.5,0.8 -4.84,0.81 -2.61,0.84 -1.62,0.89 -1.19,0.95 -0.81,1.06 -0.5,1.25 -0.22,1.53 0.05,1.88 0.45,2.5 0.86,3.18 1.28,3.9 1.56,4.4;-7.5,2 -4.84,2.01 -2.85,2.06 -1.77,2.13 -1.0,2.22 -0.26,2.38 0.47,2.61 1.21,2.89 1.97,3.21 2.74,3.56 3.53,3.92 4.32,4.29 4.86,4.54;-7.5,-2 -4.84,-2.01 -2.85,-2.06 -1.77,-2.13 -1.0,-2.22 -0.26,-2.38 0.47,-2.61 1.21,-2.89 1.97,-3.21 2.74,-3.56 3.53,-3.92 4.32,-4.29 4.86,-4.54" vettori="-7.5,-3.6,-5.5,-3.6,α" punti="0,0,pieno,nucleo" xmin=-8 xmax=6 ymin=-4.8 ymax=4.8 titolo="Bahnen von $\alpha$-Teilchen, die ein Kern abstößt. Je näher das Teilchen am Kern vorbeifliegt, desto größer ist der Ablenkwinkel"}

:::

:::richiamo{titolo="Elektrisches Potential von zwei polierten Ladungen"}
Zwei $q_1$ und $q_2$ Punktladungen, die in der Entfernung $r$ im Vakuum aufgestellt sind, haben ein elektrisches Potential $U = \dfrac{1}{4\pi\varepsilon_0} \dfrac{q_1 q_2}{r}$ mit $\dfrac{1}{4\pi\varepsilon_0} = 8{,}99 \cdot 10^{9}\,\mathrm{N\cdot m^2/C^2}$ und ziehen sich mit einer Modulkraft $F = \dfrac{1}{4\pi\varepsilon_0} \dfrac{|q_1 q_2|}{r^2}$ (Coulombs Gesetz) an oder lehnen sie ab.
:::

:::esempio{titolo="Eine Schätzung der Kerngröße"}
Ein Teilchen $\alpha$ mit kinetischer Energie $K = 5{,}0\,\mathrm{MeV}$ geht frontal zu einem goldenen Kern, der $Ze$ mit $Z = 79$ belastet hat. Der Kern ist viel schwerer als das Teilchen und wird als stationär behandelt. Das Teilchen verlangsamt sich, ruht sich in der nächsten Entfernung $d$ aus und dreht um. Durch die Erhaltung der Energie entspricht die anfängliche kinetische Energie der elektrischen Potentialenergie am Umkehrpunkt, also
$$
K = \frac{1}{4\pi\varepsilon_0} \frac{2e \cdot Ze}{d}
\qquad \Longrightarrow \qquad
d = \frac{1}{4\pi\varepsilon_0} \frac{2 Z e^2}{K} = 8{,}99 \cdot 10^{9} \cdot \frac{2 \cdot 79 \cdot \left( 1{,}60 \cdot 10^{-19} \right)^2}{5{,}0 \cdot 1{,}60 \cdot 10^{-13}}\,\mathrm{m} \approx 4{,}5 \cdot 10^{-14}\,\mathrm{m} ,
$$
wobei $1\,\mathrm{MeV} = 1{,}60 \cdot 10^{-13}\,\mathrm{J}$. Das Teilchen nähert sich bis zu $4{,}5 \cdot 10^{-14}\,\mathrm{m}$, ohne den Kern zu berühren, so dass der Radius des goldenen Kerns kleiner ist als dieser Abstand, der bereits etwa zweitausendmal kleiner ist als der Radius des Atoms.
:::

:::osservazione{#instabilita-modello-planetario titolo="Stabilität des planetarischen Modells"}
In Rutherfords Modell kreisen Elektronen den Kern unter der attraktiven Coulomb-Kraft, genauso wie Planeten die Sonne umkreisen. Ein Elektron in kreisförmiger Bewegung hat Zentripetalbeschleunigung, und der klassische Elektromagnetismus sagt voraus, dass eine beschleunigte Ladung elektromagnetische Wellen aussendet, wie im Kapitel über Maxwells Gleichungen beschrieben. Das Elektron sollte daher kontinuierlich Energie verlieren, nach innen spiralförmig, und in einer Zeit der Ordnung $10^{-11}\,\mathrm{s}$ in den Kern fallen, die ein kontinuierliches Spektrum ausstrahlt, wenn es fällt. Atome sind stabil und senden Geradenspektren aus, so dass das klassische planetarische Modell mit Experimenten in Konflikt steht.
:::

## Bohrsches Modell des Wasserstoffatoms

:::teorema{#postulati-di-bohr titolo="Bohr-Postulate"}
Im Jahr 1913 beschrieb Bohr das Wasserstoffatom, bestehend aus einem Proton und einem Elektron, mit drei Postulaten.

1. Das Elektron bewegt sich um den Kern auf Kreisbahnen, unter der Einwirkung der Kraft von Coulomb. Es gibt nur einige erlaubte Umlaufbahnen, die als **stationäre Zustände bezeichnet werden**: Das Elektron *nicht* strahlt Strahlung aus und seine Energie bleibt konstant.
2. Die zulässigen Umlaufbahnen sind jene, bei denen das Massenprodukt für die Geschwindigkeit und den Radius ein ganzes Vielfaches von $\dfrac{h}{2\pi}$ ist, d. h. $m_e v r = n \dfrac{h}{2\pi}$ mit $n = 1, 2, 3, \ldots$ Die natürliche Zahl $n$ wird **Hauptquantitative Zahl** genannt.
3. Das Atom emittiert oder absorbiert Strahlung nur, wenn sich das Elektron von einer zulässigen Umlaufbahn zur anderen bewegt. Wenn das Elektron von einem Energieniveau $E_i$ auf ein niedrigeres Niveau $E_f$ umsteigt, sendet das Atom ein Photon der Frequenz $f$, so dass $h f = E_i - E_f$.

Sie werden postuliert, von Bohr ausgewählt, um die Stabilität der Atome und die gestreiften Spektren zu erklären; ihre Folgen stehen im Vergleich zu den Messungen. Das zweite Postulat legt die Strahlen und Energien der Umlaufbahnen fest, das dritte verbindet die Energien mit den Frequenzen der Geraden. Ein Elektron, das zwischen zwei Ebenen fällt, die sich von $1{,}89\,\mathrm{eV}$ unterscheiden, sendet beispielsweise ein Photon der Frequenz $f = \dfrac{1{,}89 \cdot 1{,}60 \cdot 10^{-19}}{6{,}63 \cdot 10^{-34}}\,\mathrm{Hz} \approx 4{,}56 \cdot 10^{14}\,\mathrm{Hz}$.
:::

:::richiamo{titolo="Gleichförmige Kreisbewegung"}
Ein Objekt der Masse $m$, das sich auf einem Radiuskreis $r$ mit konstanter Geschwindigkeit $v$ bewegt, hat eine Zentripetalbeschleunigung $a = \dfrac{v^2}{r}$, die in Richtung Zentrum gerichtet ist. Durch Newtons zweites Gesetz weist die resultierende Kraft auf dem Objekt in Richtung Zentrum und hat die Magnitude $F = \dfrac{m v^2}{r}$.
:::

::::teorema{#raggi-orbite-bohr titolo="Bohr-Birthium-Strahlen und -Geschwindigkeiten"}
Im Bohr-Modell sind Radius und Geschwindigkeit für eine Umlaufbahn der Quantenzahl $n$
$$
r_n = n^2 r_1 ,
\qquad
r_1 = \frac{\varepsilon_0 h^2}{\pi m_e e^2} \approx 5{,}3 \cdot 10^{-11}\,\mathrm{m} ,
\qquad
v_n = \frac{e^2}{2 \varepsilon_0 h\, n} = \frac{v_1}{n} ,
\qquad
v_1 \approx 2{,}2 \cdot 10^{6}\,\mathrm{m/s} .
$$
Der Radius $r_1$ der kleinsten Umlaufbahn wird **Bohr-Ring** genannt, und sein Wert entspricht der Größe der Atome, die auf andere Weise gewonnen werden. Die Strahlen wachsen wie die Quadrate der natürlichen Zahlen, also $r_2 = 4 r_1 \approx 2{,}1 \cdot 10^{-10}\,\mathrm{m}$ und $r_3 = 9 r_1 \approx 4{,}8 \cdot 10^{-10}\,\mathrm{m}$. Die Geschwindigkeit $v_1$ beträgt etwa $\dfrac{1}{137}$ der Lichtgeschwindigkeit, daher ist $v \ll c$ und die Verwendung der klassischen Mechanik gerechtfertigt.

::grafico{assi=0 uguale=1 curve="0.5*cos(t),0.5*sin(t),0,6.29;2*cos(t),2*sin(t),0,6.29;4.5*cos(t),4.5*sin(t),0,6.29" vettori="0,4.5,0,2.1,hf" punti="0,0,pieno" etichette="0.35,0.55,n = 1;1.5,1.75,n = 2;3.3,3.35,n = 3" xmin=-5 xmax=5 ymin=-5 ymax=5 legenda=0 titolo="Die ersten drei Bohrschen Bahnen mit den Radien $r_1$, $4 r_1$ und $9 r_1$. Der Pfeil zeigt den Übergang von der Bahn $n = 3$ zur Bahn $n = 2$ unter Aussendung eines Photons"}

:::dimostrazione
Kombinieren Sie die Gleichung der kreisförmigen Bewegung, mit der Coulomb Kraft, die die Zentripetale Kraft, und die Bedingung, die durch die zweite Postulat. Die Kraft, die das Proton auf das Elektron ausübt, hat die Stärke $\dfrac{1}{4\pi\varepsilon_0} \dfrac{e^2}{r^2}$ und weist auf das Proton hin, also
$$
\begin{cases}
\dfrac{1}{4\pi\varepsilon_0} \dfrac{e^2}{r^2} = \dfrac{m_e v^2}{r} \\[12pt]
m_e v r = n \dfrac{h}{2\pi}
\end{cases}
$$
Die Multiplikation der ersten Gleichung um $r$ ergibt $m_e v^2 = \dfrac{e^2}{4\pi\varepsilon_0 r}$. Die zweite Gleichung ergibt $v = \dfrac{n h}{2\pi m_e r}$, und Substitutionserträge
$$
m_e \cdot \frac{n^2 h^2}{4\pi^2 m_e^2 r^2} = \frac{e^2}{4\pi\varepsilon_0 r}
\qquad \Longrightarrow \qquad
\frac{n^2 h^2}{\pi m_e r} = \frac{e^2}{\varepsilon_0} ,
$$
wobei beide Seiten mit $4\pi r$ multipliziert wurden. Lösung für $r$ gibt
$$
r_n = \frac{\varepsilon_0 h^2}{\pi m_e e^2}\, n^2 .
$$
Und schließlich $v_n = \dfrac{n h}{2\pi m_e r_n} = \dfrac{n h}{2\pi m_e} \cdot \dfrac{\pi m_e e^2}{\varepsilon_0 h^2 n^2} = \dfrac{e^2}{2 \varepsilon_0 h\, n}$. Die Werte der Konstanten werden ersetzt
$$
r_1 = \frac{8{,}85 \cdot 10^{-12} \cdot \left( 6{,}63 \cdot 10^{-34} \right)^2}{\pi \cdot 9{,}11 \cdot 10^{-31} \cdot \left( 1{,}60 \cdot 10^{-19} \right)^2}\,\mathrm{m} \approx 5{,}3 \cdot 10^{-11}\,\mathrm{m} ,
\qquad
v_1 = \frac{\left( 1{,}60 \cdot 10^{-19} \right)^2}{2 \cdot 8{,}85 \cdot 10^{-12} \cdot 6{,}63 \cdot 10^{-34}}\,\mathrm{m/s} \approx 2{,}2 \cdot 10^{6}\,\mathrm{m/s} .
$$
:::
::::

::::teorema{#livelli-energia-idrogeno titolo="Energieniveaus des Wasserstoffatoms"}
Im Bohr-Modell ist die Gesamtenergie eines Elektrons in einer Umlaufbahn mit der Quantenzahl $n$
$$
E_n = -\frac{m_e e^4}{8 \varepsilon_0^2 h^2} \cdot \frac{1}{n^2} = -\frac{13{,}6\,\mathrm{eV}}{n^2} .
$$
Energie kann nur diese Werte annehmen, die als **Energiespiegel**bezeichnet werden, und deshalb wird die Energie als**quantifiziert** bezeichnet. Die niedrigste Ebene, $E_1 = -13{,}6\,\mathrm{eV}$, wird als **Grundstand** bezeichnet; die anderen werden als aufgeregt bezeichnet. Die Energie ist negativ, weil das Elektron an das Proton gebunden ist, und die Null entspricht dem in unendlicher Entfernung stillgehaltenen Elektron. Zum Beispiel $E_2 = -\dfrac{13{,}6}{4}\,\mathrm{eV} = -3{,}40\,\mathrm{eV}$ und $E_3 = -\dfrac{13{,}6}{9}\,\mathrm{eV} \approx -1{,}51\,\mathrm{eV}$. Der Beweis zeigt auch, dass die kinetische Energie und die potentielle Energie $K_n = -E_n$ und $U_n = 2 E_n$; im Grundzustand $K_1 = 13{,}6\,\mathrm{eV}$ und $U_1 = -27{,}2\,\mathrm{eV}$.

:::dimostrazione
Die Gesamtenergie ist die Summe der kinetischen Energie des Elektrons und der elektrischen Potentialenergie des Proton-Elektronen-Systems, dessen Ladung $+e$ und $-e$ beträgt:
$$
E = \frac{1}{2} m_e v^2 - \frac{1}{4\pi\varepsilon_0} \frac{e^2}{r} .
$$
Vom Gesetz der Kreisbewegung, das bei des Beweises des Theorems auf den Umlaufbahnen verwendet wird, hat man $m_e v^2 = \dfrac{e^2}{4\pi\varepsilon_0 r}$, also die kinetische Energie ist $K = \dfrac{1}{2} \cdot \dfrac{e^2}{4\pi\varepsilon_0 r}$, das heißt die Hälfte des Betrags der potentiellen Energie. Daher gilt
$$
E = \frac{e^2}{8\pi\varepsilon_0 r} - \frac{e^2}{4\pi\varepsilon_0 r} = -\frac{e^2}{8\pi\varepsilon_0 r} .
$$
Daraus folgt, dass $K = -E$ und $U = 2E$. Durch die Ersetzung des Radius $r_n = \dfrac{\varepsilon_0 h^2 n^2}{\pi m_e e^2}$ erhalten Sie
$$
E_n = -\frac{e^2}{8\pi\varepsilon_0} \cdot \frac{\pi m_e e^2}{\varepsilon_0 h^2 n^2} = -\frac{m_e e^4}{8 \varepsilon_0^2 h^2 n^2} .
$$
Die Werte der Konstanten betragen $\dfrac{m_e e^4}{8 \varepsilon_0^2 h^2} \approx 2{,}17 \cdot 10^{-18}\,\mathrm{J}$, d.h. etwa $13{,}5\,\mathrm{eV}$. Mit den Konstanten mit mehreren Ziffern wird die Berechnung $13{,}6\,\mathrm{eV}$, die auch der gemessene Wert ist. Der kleine Unterschied hängt also nur von der Rundung der dreistelligen Konstanten ab, und bei den Berechnungen wird $13{,}6\,\mathrm{eV}$ verwendet.
:::
::::

## Übergänge, Spektrallinien und Ionisation

:::teorema{#transizioni-righe-spettrali titolo="Photonen, die bei Übergängen freigesetzt und absorbiert werden"}
Der Übergang des Elektrons von einer Ebene zur anderen wird **Transition** genannt. Für das dritte Bohr postulate und die Wasserstoffenergiewerte wird bei einem Übergang von Level $n_i$ auf Level $n_f < n_i$ ein Photon der Energie freigesetzt
$$
E_{\text{Photon}} = h f = \frac{h c}{\lambda} = E_{n_i} - E_{n_f} = 13{,}6\,\mathrm{eV} \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) .
$$
Umgekehrt absorbiert das Atom ein Photon nur, wenn seine Energie gleich der Differenz zwischen zwei Ebenen ist, wobei sich das Elektron auf die höhere Ebene bewegt. Deshalb fallen die Absorptionslinien mit den Emissionslinien zusammen.

Im Übergang von $n_i = 3$ zu $n_f = 2$ Das emittierte Photon hat Energie $13{,}6 \left( \dfrac{1}{4} - \dfrac{1}{9} \right) \mathrm{eV} \approx 1{,}89\,\mathrm{eV}$ und Wellenlänge
$$
\lambda = \frac{h c}{E_{\text{Photon}}} = \frac{6{,}63 \cdot 10^{-34} \cdot 3{,}00 \cdot 10^{8}}{1{,}89 \cdot 1{,}60 \cdot 10^{-19}}\,\mathrm{m} \approx 658\,\mathrm{nm} ,
$$
in Übereinstimmung mit dem $0{,}3\%$ mit Zeile $\mathrm{H}_\alpha$ gemessen, von $656{,}3\,\mathrm{nm}$.

::grafico{assi=0 linee="1,-13.6 9,-13.6;1,-3.4 9,-3.4;1,-1.51 9,-1.51;1,-0.85 9,-0.85;1,-0.544 9,-0.544;1,0 9,0" unicolore=1 vettori="2,-3.4,2,-13.6;3,-1.51,3,-13.6;4,-0.85,4,-13.6;6,-1.51,6,-3.4;7,-0.85,7,-3.4;8,-0.544,8,-3.4" etichette="4.4,-8.5,Lyman;6.1,-4.6,Balmer;9.2,-13.8,n = 1   −13,6 eV;9.2,-3.6,n = 2   −3,40 eV;9.2,-1.75,n = 3   −1,51 eV;9.2,-0.95,n = 4;9.2,0.25,E = 0" xmin=0 xmax=12.5 ymin=-14.5 ymax=1 titolo="Energieniveaus des Wasserstoffatoms. Übergänge nach $n = 1$ ergeben die Lyman-Serie, Übergänge nach $n = 2$ die Balmer-Serie"}

:::

:::definizione{#energia-di-ionizzazione titolo="Ionisierungsenergie"}
Die **ionisationsenergie** eines Atoms ist die minimale Energie, die dem Elektron zugeführt werden muss, um es in eine unendliche Entfernung zu entfernen, d.h. es von seinem aktuellen Niveau zur Energie $E = 0$ zu bringen. Für ein Wasserstoffatom im Bodenzustand ist diese Energie
$$
E_{\text{ion}} = 0 - E_1 = 13{,}6\,\mathrm{eV} ,
$$
in Übereinstimmung mit dem Messwert. Von Level $n$ ist die Ionisationsenergie $\dfrac{13{,}6\,\mathrm{eV}}{n^2}$; von Level $n = 2$ ist $3{,}40\,\mathrm{eV}$, was einem Photon der Wellenlänge $\lambda = \dfrac{h c}{3{,}40\,\mathrm{eV}} \approx 366\,\mathrm{nm}$ entspricht, nahe der Grenze der Balmer-Serie. Wenn die gelieferte Energie die Ionisationsenergie übersteigt, wird der Unterschied zu einer kinetischen Energie des befreiten Elektrons.
:::

::::teorema{#formula-rydberg-ricavata titolo="Rydberg-Formel aus Bohr-Modell"}
Das Bohr-Modell gibt die Rydberg Formel, mit der konstanten
$$
R_H = \frac{m_e e^4}{8 \varepsilon_0^2 h^3 c} .
$$
Bei abgerundeten Konstantenwerten wird $R_H \approx 1{,}09 \cdot 10^{7}\,\mathrm{m^{-1}}$ entsprechend dem Messwert $1{,}097 \cdot 10^{7}\,\mathrm{m^{-1}}$; wie bei den Energiewerten, der Unterschied hängt von der Rundung der Konstanten ab, und bei den Berechnungen wird der gemessene Wert verwendet. Diese Vereinbarung, die nur von $m_e$, $e$, $\varepsilon_0$, $h$ und $c$ erhalten wurde, war die wichtigste Bestätigung des Modells. Das Modell gibt auch die Bedeutung der Nummern $n_i$ und $n_f$, die die Quantenzahlen der Ausgangs- und Ankunftsstufe sind.

:::dimostrazione
Bei einem Übergang von $n_i$ auf $n_f < n_i$ hat das ausgestrahlte Photon Energie $\dfrac{h c}{\lambda} = E_{n_i} - E_{n_f}$. Der Ausdruck für die Energieniveaus gibt
$$
\frac{h c}{\lambda} = -\frac{m_e e^4}{8 \varepsilon_0^2 h^2 n_i^2} + \frac{m_e e^4}{8 \varepsilon_0^2 h^2 n_f^2} = \frac{m_e e^4}{8 \varepsilon_0^2 h^2} \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) .
$$
Auf beiden Seiten durch $h c$ teilen
$$
\frac{1}{\lambda} = \frac{m_e e^4}{8 \varepsilon_0^2 h^3 c} \left( \frac{1}{n_f^2} - \frac{1}{n_i^2} \right) ,
$$
die Rydberg-Formel mit der oben angegebenen Konstante.
:::
::::

:::osservazione{#esperimento-franck-hertz titolo="Erlebnis von Franck und Hertz"}
Im Jahre 1914 beschleunigten Franck und Hertz Elektronen durch ein Quecksilberdampfrohr und messen den Strom, der in die Elektrode eindringt, wenn die Beschleunigungsspannung sich ändert. Es wird beobachtet, dass der Strom mit Spannung wächst, aber es fällt plötzlich, wenn die Spannung steigt um etwa $4{,}9\,\mathrm{V}$. Ein Elektron mit einer kinetischen Energie von weniger als $4{,}9\,\mathrm{eV}$ stoßt Quecksilberatome, ohne Energie zu verlieren; wenn seine Energie $4{,}9\,\mathrm{eV}$ erreicht, gibt es es einem Atom, das in den ersten aufgeregten Zustand wechselt. Gleichzeitig sendet der Dampf ultraviolette Strahlung von Wellenlänge aus
$$
\lambda = \frac{h c}{4{,}9\,\mathrm{eV}} = \frac{6{,}63 \cdot 10^{-34} \cdot 3{,}00 \cdot 10^{8}}{4{,}9 \cdot 1{,}60 \cdot 10^{-19}}\,\mathrm{m} \approx 254\,\mathrm{nm} ,
$$
von Atomen, die in den Bodenzustand zurückkehren, abgegeben werden. Ohne Licht zu benutzen, um die Atome zu erregen, bestätigt das Experiment, dass sie Energie nur in diskreten Mengen aufnehmen.
:::

## Materiewellen

:::richiamo{titolo="Energie und Photonenimpuls"}
Ein Photon der Frequenz $f$ und der Wellenlänge $\lambda$ hat Energie $E = h f$ und Impuls von der Magnitude $p = \dfrac{h}{\lambda}$. Siehe das Kapitel über Schwarzkörperstrahlung, den photoelektrischen Effekt und den Compton-Effekt.
:::

:::teorema{#ipotesi-di-de-broglie titolo="Voraussetzungen von de Broglie"}
In 1924, de Broglie vorgeschlagen, dass Wellen-Teilchen-Dualität gilt auch für Materialteilchen. Ein Teilchen mit Impulsen von der Größenordnung $p$ ist mit einer Welle, die als **Materiewelle** bezeichnet wird, der Wellenlänge assoziiert
$$
\lambda = \frac{h}{p} .
$$
Das Davisson-Germer-Experiment bestätigte diese Voraussetzung. Bei Geschwindigkeiten viel kleiner als $c$, $p = m v$. Die Wellenlänge von de Broglie bestimmt, ob Welleneffekte beobachtbar sind. Solche Effekte treten auf, wenn das Teilchen mit Objekten interagiert, deren Dimensionen mit $\lambda$ vergleichbar sind. Für ein Elektron mit Geschwindigkeit $v = 1{,}0 \cdot 10^{6}\,\mathrm{m/s}$ hat
$$
\lambda = \frac{h}{m_e v} = \frac{6{,}63 \cdot 10^{-34}}{9{,}11 \cdot 10^{-31} \cdot 1{,}0 \cdot 10^{6}}\,\mathrm{m} \approx 7{,}3 \cdot 10^{-10}\,\mathrm{m} ,
$$
die in der Reihenfolge des Abstands zwischen den Atomen in einem Kristall ist.
:::

:::esempio{titolo="Beschleunigte Elektronen und makroskopische Körper"}
Ein Elektron in Ruhe wird zunächst durch einen potenziellen Unterschied $V = 100\,\mathrm{V}$ beschleunigt. Es gewinnt kinetische Energie $K = eV$, und seit $K = \dfrac{p^2}{2 m_e}$ ist sein Impuls $p = \sqrt{2 m_e e V}$. Also gilt
$$
\lambda = \frac{h}{\sqrt{2 m_e e V}} = \frac{6{,}63 \cdot 10^{-34}}{\sqrt{2 \cdot 9{,}11 \cdot 10^{-31} \cdot 1{,}60 \cdot 10^{-19} \cdot 100}}\,\mathrm{m} \approx 1{,}23 \cdot 10^{-10}\,\mathrm{m} = 0{,}123\,\mathrm{nm} .
$$
Ein $0{,}15\,\mathrm{kg}$ Massen-Tennisball gestartet bei $30\,\mathrm{m/s}$ hat stattdessen
$$
\lambda = \frac{6{,}63 \cdot 10^{-34}}{0{,}15 \cdot 30}\,\mathrm{m} \approx 1{,}5 \cdot 10^{-34}\,\mathrm{m} ,
$$
einen Wert, der weit kleiner ist als die Abmessungen eines Objekts, mit dem der Ball interagieren kann. Deshalb werden Welleneffekte bei makroskopischen Objekten nicht beobachtet.
:::

::::teorema{#onde-stazionarie-bohr titolo="Bohr-Orbits und stationäre Wellen"}
Der Zustand in Bohrs zweites Postulat, $m_e v r = n \dfrac{h}{2\pi}$, entspricht der Forderung, dass der Umfang der Umlaufbahn eine ganze Zahl von de Broglie Wellenlängen des Elektrons enthält:
$$
2\pi r_n = n \lambda_n .
$$
Die mit dem Elektron verbundene Welle schließt sich selbst, ohne sich in destruktiver Weise einzumischen und bildet eine**stehende Welle**Wie ein ringverschlossenes Vibrationsseil. Die erlaubten Umlaufbahnen sind also jene, auf denen die Wellen des Elektrons stationär sind. Zum Beispiel auf der Umlaufbahn $n = 1$ es gilt $\lambda_1 = 2\pi r_1 \approx 2\pi \cdot 5{,}3 \cdot 10^{-11}\,\mathrm{m} \approx 3{,}3 \cdot 10^{-10}\,\mathrm{m}$.

::grafico{assi=0 uguale=1 curve="(3+0.45*sin(4*t))*cos(t),(3+0.45*sin(4*t))*sin(t),0,6.29;3*cos(t),3*sin(t),0,6.29" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-4 ymax=4 legenda="\text{De-Broglie-Welle};\text{Bahn } r_4" titolo="Stehende Welle auf der Bahn $n = 4$. Der Umfang entspricht genau vier De-Broglie-Wellenlängen"}

:::dimostrazione
Nach der Voraussetzung von de Broglie hat ein Elektron der Geschwindigkeit $v_n$ Wellenlänge $\lambda_n = \dfrac{h}{m_e v_n}$, weil $v_n \ll c$. Die Bedingung $2\pi r_n = n \lambda_n$ wird daher
$$
2\pi r_n = n \frac{h}{m_e v_n} .
$$
Die Multiplikation beider Seiten um $\dfrac{m_e v_n}{2\pi}$ ergibt $m_e v_n r_n = n \dfrac{h}{2\pi}$, der Zustand im zweiten Postulat. Die gleichen Schritte können umgekehrt erfolgen, so dass die beiden Bedingungen gleichwertig sind.
:::
::::

:::richiamo{titolo="Beugungsgitter"}
Wenn eine ebene Welle der Wellenlänge $\lambda$ normalerweise auf einer Reihe von gleich großen Schlitzen oder Streuzentren einfällt, mit Abstand $d$ zwischen Nachbarn, stören die verstreuten Wellen konstruktiv in Richtungen, die einen Winkel $\theta$ mit dem normalen so machen, dass
$$
d \sin\theta = k \lambda , \qquad k = 1, 2, \ldots
$$
:::

:::osservazione{#esperimento-davisson-germer titolo="Experiment von Davisson und Germer"}
Im Jahr 1927 lenkten Davisson und Germer einen Elektronenstrahl, der durch eine Spannung von $54\,\mathrm{V}$ normal auf die Oberfläche eines Nickelkristalls beschleunigt wurde, und vermessen, wie viele Elektronen in verschiedene Richtungen verstreut waren. Sie beobachteten ein scharfes Maximum bei einem Winkel $\theta = 50^\circ$ zur normalen Oberfläche. Die Atome der Oberfläche bilden $d = 0{,}215\,\mathrm{nm}$-Filme und verhalten sich wie ein Beugungsgitter. Das erste Maximum entspricht somit
$$
\lambda = d \sin\theta = 0{,}215 \cdot \sin 50^\circ\,\mathrm{nm} \approx 0{,}165\,\mathrm{nm} .
$$
Die Wellenlänge der Elektronen von de Broglie wird durch $54\,\mathrm{eV}$ beschleunigt
$$
\lambda = \frac{h}{\sqrt{2 m_e e V}} = \frac{6{,}63 \cdot 10^{-34}}{\sqrt{2 \cdot 9{,}11 \cdot 10^{-31} \cdot 1{,}60 \cdot 10^{-19} \cdot 54}}\,\mathrm{m} \approx 0{,}167\,\mathrm{nm} ,
$$
in Übereinstimmung mit dem Messwert. Die Elektronen produzieren dann eine Form der Beugung, wie die Wellen, und das war die experimentelle Bestätigung der Voraussetzung von de Broglie. Das Elektronenmikroskop basiert auf der Beugung der Elektronen, die viel kleinere Details als die Lichtdetails unterscheidet, weil es viel kürzere Wellenlängen verwendet.

::grafico{assi=0 uguale=1 unicolore=1 linee="-1,0 7,0" vettori="2,4,2,0.15;4,4,4,0.15;2,0,4.45,2.06;4,0,6.45,2.06" segmenti="2,0.15,2,3.2;4,0,3.17,0.985" punti="0,0,pieno;2,0,pieno;4,0,pieno;6,0,pieno" etichette="2.2,2.7,θ;2.9,-0.45,d;2.55,0.12,d sin θ;1.2,3.5,e⁻" xmin=-1.5 xmax=7.5 ymin=-1.2 ymax=4.4 titolo="Elektronen treffen senkrecht auf eine Atomreihe mit dem Atomabstand $d$. Die unter dem Winkel $\theta$ an benachbarten Atomen gestreuten Wellen haben den Gangunterschied $d \sin\theta$"}

:::

## Unschärferelation

:::teorema{#indeterminazione-posizione titolo="Prinzip der Selbstbestimmung nach Position und Menge der Bewegung"}
Die Position $x$ eines Teilchens und die Komponente $p_x$ seines Impulses in derselben Richtung können nicht beides mit beliebiger Präzision gemessen werden. Wenn $\Delta x$ und $\Delta p_x$ die Unsicherheiten in diesen beiden Mengen sind, dann
$$
\Delta x \cdot \Delta p_x \geq \frac{h}{4\pi} .
$$
Das ist **Heisenbergs Unsicherheitsprinzip** (1927), ein Prinzip der Quantenmechanik, das mit allen experimentellen Tests übereinstimmt. Die Unsicherheit ist eine Eigenschaft der Natur, die mit dem Wellencharakter von Teilchen in Verbindung steht und auch mit idealen Instrumenten fortbesteht. Die Bindung gilt für das Produkt der beiden Unsicherheiten, so dass die kleinere $\Delta x$ wird, muss die größere $\Delta p_x$ sein.

Ein Elektron in einem Atom befindet sich in einer Region von etwa $\Delta x = 1{,}0 \cdot 10^{-10}\,\mathrm{m}$ Größe. Dann gilt
$$
\Delta p_x \geq \frac{6{,}63 \cdot 10^{-34}}{4\pi \cdot 1{,}0 \cdot 10^{-10}}\,\mathrm{kg\cdot m/s} \approx 5{,}3 \cdot 10^{-25}\,\mathrm{kg\cdot m/s} ,
\qquad
\Delta v_x = \frac{\Delta p_x}{m_e} \geq 5{,}8 \cdot 10^{5}\,\mathrm{m/s} .
$$
Die Geschwindigkeitsunsicherheit beträgt etwa ein Viertel der Geschwindigkeit $v_1 \approx 2{,}2 \cdot 10^{6}\,\mathrm{m/s}$ der Bohr-Richtung. So folgt ein Elektron in einem Atom nicht einer präzisen Flugbahn, und die Quantenmechanik ersetzt Bohr-Orbits durch eine probabilistische Beschreibung.
:::

:::esempio{titolo="Das Prinzip der Selbstbestimmung für einen makroskopischen Körper"}
Ein $m = 1{,}0 \cdot 10^{-3}\,\mathrm{kg}$-Massenkorn hat eine bekannte Position mit der Unsicherheit $\Delta x = 1{,}0\,\mu\mathrm{m}$. Die minimale Unsicherheit in seiner Geschwindigkeit ist
$$
\Delta v_x = \frac{h}{4\pi\, m\, \Delta x} = \frac{6{,}63 \cdot 10^{-34}}{4\pi \cdot 1{,}0 \cdot 10^{-3} \cdot 1{,}0 \cdot 10^{-6}}\,\mathrm{m/s} \approx 5{,}3 \cdot 10^{-26}\,\mathrm{m/s} ,
$$
weit unter der Genauigkeit jeder Messung. Für makroskopische Objekte hat das Unsicherheitsprinzip vernachlässigbare Effekte, und die klassische Mechanik beschreibt ihre Bewegung auf eine ausgezeichnete Annäherung.
:::

:::teorema{#indeterminazione-energia-tempo titolo="Grundsatz der Selbstbestimmung für Energie und Zeit"}
Wenn ein System für ein Zeitintervall $\Delta t$ in einem Zustand bleibt, hat seine Energie in diesem Zustand eine Unsicherheit $\Delta E$ befriedigend
$$
\Delta E \cdot \Delta t \geq \frac{h}{4\pi} .
$$
Auch das ist ein Bericht der Quantenmechanik, der durch Experimente bestätigt wurde. Ein aufgeregter Zustand eines Atoms dauert im Durchschnitt ein Ende, bevor das Elektron auf ein niedrigeres Niveau fällt, so dass seine Energie eine Unsicherheit hat, und die Spektrallinien haben eine geringe Frequenzbreite. Der grundlegende Zustand hingegen hält unabsehbar an und seine Energie wird genau bestimmt.

Ein aufgeregter Zustand mit mittlerer Lebensdauer $\Delta t = 1{,}0 \cdot 10^{-8}\,\mathrm{s}$ hat eine Unsicherheit über Energie
$$
\Delta E \geq \frac{6{,}63 \cdot 10^{-34}}{4\pi \cdot 1{,}0 \cdot 10^{-8}}\,\mathrm{J} \approx 5{,}3 \cdot 10^{-27}\,\mathrm{J} \approx 3{,}3 \cdot 10^{-8}\,\mathrm{eV} ,
$$
sehr klein im Vergleich zu den Unterschieden zwischen den Ebenen, die von einigen $\mathrm{eV}$; deshalb erscheinen die Wasserstoffzeilen dünn.
:::

## Wellenfunktion und Wahrscheinlichkeitsinterpretation

:::definizione{#funzione-d-onda titolo="Wellenfunktion"}
In der Quantenmechanik wird der Zustand eines Teilchens, das sich entlang einer geraden Linie bewegt, durch eine Funktion $\psi(x)$ beschrieben, die **Wellenfunktion** genannt wird. Das Quadrat seines Betrags ist mit der Wahrscheinlichkeit verbunden, das Teilchen zu finden. Die Wahrscheinlichkeit, dass eine Positionsmessung das Teilchen in einem kleinen Abstand von $\Delta x$ Breite um Punkt $x$ findet, ist
$$
P = |\psi(x)|^2 \, \Delta x .
$$
Dies ist die von Born 1926 vorgeschlagene **provisorische Interpretation**. Das Teilchen ist irgendwo sicher, also ist die Summe der Wahrscheinlichkeiten über die gesamte Achse $1$. An Stellen, an denen $\psi = 0$ das Teilchen nie gefunden wird, an Stellen, an denen $|\psi|^2$ am meisten ist, findet man es am häufigsten. Die Quantenmechanik sieht vor, wie oft die verschiedenen Ergebnisse durch wiederholte Messung erzielt werden, während das Ergebnis der einzelnen Messung zufällig ist. Wenn beispielsweise in einem Bereich von $\Delta x = 0{,}010\,\mathrm{nm}$ um einen Punkt herum $|\psi|^2 = 2{,}0\,\mathrm{nm^{-1}}$ liegt, ist die Wahrscheinlichkeit, dass das Teilchen dort gefunden wird, $2{,}0 \cdot 0{,}010 = 0{,}020$, also $2\%$.
:::

:::osservazione{#doppia-fenditura-elettroni titolo="Elektron durch einen doppelten Bruch"}
Wenn ein sehr schwacher Elektronenstrahl zwei nahegelegene Schlitze durchläuft, hinterlässt jedes Elektron einen einzigen Punkt auf dem Schirm, wie ein Teilchen es tun würde. Nach vielen Elektronen bilden sich helle und dunkle Randflächen, wie in einem optischen Interferenzmuster. Die Dichte der Punkte folgt $|\psi|^2$, wobei $\psi$ die Summe der Wellen ist, die aus den beiden Schlitzen kommen. Die Ankunftsposition eines einzelnen Elektrons ist zufällig, während die Verteilung vieler Eintreffen genau vorhergesagt werden kann.
:::

## Teilchen im Kasten und Tunneleffekt

:::richiamo{titolo="Staffelwellen in einem Seil an den Extremen befestigt"}
In einem Seil der Länge $L$ mit festen Extremen haben stationäre Wellen Knoten an den Extremen, und die möglichen Wellenlängen sind diejenigen, für die das Seil eine ganze Anzahl von halben Wellenlängen enthält: $L = n \dfrac{\lambda}{2}$, mit $n = 1, 2, 3, \ldots$
:::

::::teorema{#particella-in-una-scatola titolo="Energieniveaus eines Teilchens in einer Kiste"}
Ein Teilchen der Masse $m$ bewegt sich entlang einer Gerade zwischen zwei Wänden, die nicht durchqueren kann, in der Entfernung $L$; Länge $L$ wird als Breite der Box. Innerhalb der potenziellen Energie ist nichts und die Geschwindigkeit ist viel weniger als $c$. Dann kann die Energie des Teilchens nur die Werte annehmen
$$
E_n = \frac{n^2 h^2}{8 m L^2} , \qquad n = 1, 2, 3, \ldots
$$
und die Wellenfunktion in Level $n$ ist $\psi_n(x) = A \sin\left( \dfrac{n \pi x}{L} \right)$ mal $0 \leq x \leq L$, mit $A$ konstant. Auch hier ist die Energie **quantifiziert**, weil das Teilchen in einer begrenzten Region eingegrenzt ist. Die unterste Ebene, $E_1 = \dfrac{h^2}{8 m L^2}$, unterscheidet sich von Null, so dass das Teilchen nicht in der Box stehen kann; dies ist im Einklang mit dem Prinzip der Entflechtung, weil mit $\Delta x \leq L$ der Impuls nicht genau bekannt sein kann.

Für ein Elektron in einer Box mit einer Breite von $L = 0{,}50\,\mathrm{nm}$, ähnlich wie ein Atom, hat man
$$
E_1 = \frac{\left( 6{,}63 \cdot 10^{-34} \right)^2}{8 \cdot 9{,}11 \cdot 10^{-31} \cdot \left( 0{,}50 \cdot 10^{-9} \right)^2}\,\mathrm{J} \approx 2{,}4 \cdot 10^{-19}\,\mathrm{J} \approx 1{,}5\,\mathrm{eV} ,
$$
Und dann $E_2 = 4 E_1 \approx 6{,}0\,\mathrm{eV}$ und $E_3 = 9 E_1 \approx 13{,}6\,\mathrm{eV}$, Werte der gleichen Ordnung wie Atomenergien.

::grafico{f="x<0||x>4?NaN:sin(pi*x/4);x<0||x>4?NaN:sin(pi*x/2)" linee="0,-1.4 0,1.4;4,-1.4 4,1.4" xmin=-1 xmax=5 ymin=-1.5 ymax=1.5 nomi="x,ψ" legenda="\psi_1;\psi_2" titolo="Wellenfunktionen der Niveaus $n = 1$ und $n = 2$ in einem Kasten der Breite $L$ (hier $L = 4$ Einheiten). In den Kasten passen eine bzw. zwei halbe Wellenlängen"}

:::dimostrazione
Das Teilchen kann nicht außerhalb der Box gefunden werden, so dass die Wellenfunktion dort Null ist. Die Wellenfunktion variiert kontinuierlich, so dass sie auch an den Wänden verschwindet, bei $x = 0$ und $x = L$. Die Welle de Broglie des Teilchens ist daher eine stehende Welle mit Knoten an den Enden, wie eine Welle auf einer festen Saite, und die Box enthält eine ganze Zahl von Halbwellenlängen:
$$
L = n \frac{\lambda_n}{2}
\qquad \Longrightarrow \qquad
\lambda_n = \frac{2L}{n} .
$$
Der Wert $n = 0$ wird ausgeschlossen, weil er eine Wellenfunktion gibt, die überall Null ist, was bedeutet, dass es kein Teilchen gibt. Die Stärke des Impulses ist $p_n = \dfrac{h}{\lambda_n} = \dfrac{n h}{2L}$, wenn de Broglies Voraussetzung lautet. Die potentielle Energie ist Null, also ist die gesamte Energie kinetische und, seit $v \ll c$,
$$
E_n = \frac{p_n^2}{2m} = \frac{n^2 h^2}{4 L^2} \cdot \frac{1}{2m} = \frac{n^2 h^2}{8 m L^2} .
$$
Die Funktion $A \sin\left( \dfrac{n\pi x}{L} \right)$ verschwindet bei $x = 0$ und $x = L$ weil $\sin(n\pi) = 0$, und hat Wellenlänge $\dfrac{2\pi}{\frac{n\pi}{L}} = \dfrac{2L}{n} = \lambda_n$.
:::
::::

:::esempio{titolo="Wo ist das Teilchen in der Schachtel"}
Bei der Ebene $n = 2$ ist die Wahrscheinlichkeitsdichte für das Finden des Teilchens proportional zu $|\psi_2(x)|^2 = A^2 \sin^2\left( \dfrac{2\pi x}{L} \right)$. Diese Funktion ist am größten bei $x = \dfrac{L}{4}$ und $x = \dfrac{3L}{4}$ und verschwindet in der Mitte der Box, bei $x = \dfrac{L}{2}$. Ein klassisches Teilchen, das mit konstanter Geschwindigkeit zwischen den Wänden hüpft, wäre an jeder beliebigen Stelle ebenfalls wahrscheinlich. Wenn $n$ sehr groß ist, sind die Maxima von $|\psi_n|^2$ sehr eng voneinander getrennt, und die Wahrscheinlichkeit, die über ein kleines, aber nicht mikroskopisches Intervall gemittelt wird, wird gleichförmig, wie im klassischen Fall.

::grafico{f="x<0||x>4?NaN:sin(pi*x/2)^2;x<0||x>4?NaN:sin(pi*x/4)^2" linee="0,0 0,1.4;4,0 4,1.4" xmin=-1 xmax=5 ymin=-0.5 ymax=1.5 nomi="x,P" legenda="|\psi_2|^2;|\psi_1|^2" titolo="Wahrscheinlichkeitsdichte $|\psi|^2$ in den Niveaus $n = 2$ und $n = 1$ eines Kastens der Breite $L = 4$ Einheiten. Im Niveau $n = 2$ befindet sich das Teilchen nie in der Mitte"}

:::

:::osservazione{#effetto-tunnel titolo="Tunneleffekt"}
Betrachten Sie ein Teilchen, das eine Barriere trifft, d. h. eine Region, in der die potentielle Energie $U$ größer ist als die Gesamtenergie $E$. Für die klassische Mechanik kann das Teilchen nicht in die Barriere gelangen, weil seine kinetische Energie $E - U$ negativ wäre und immer abgelehnt wird. Bei der Quantenmechanik unterscheidet sich die Wellenfunktion innerhalb der Barriere von Null und nimmt exponentiell ab; wenn die Barriere recht dünn ist, ist die Wellenfunktion auf der anderen Seite immer noch anders als Null. Es besteht also eine kleine, aber keine Chance, dass das Teilchen die Barriere durchquert. Dieses Phänomen wird **Tunneleffekt** genannt.

Die Wahrscheinlichkeit einer Überquerung nimmt sehr schnell ab, wenn die Dicke der Barriere, die Differenz $U - E$ und die Masse des Teilchens wachsen, so dass der Tunneleffekt nur für mikroskopische Teilchen und atomdicke Barrieren relevant ist. Auf dieser Grundlage werden die Kerne $\alpha$ zerstört, wobei das Teilchen $\alpha$ aus dem Kern kommt, obwohl es eine geringere Energie als die elektrische Barriere hat, und das Tunneleffektmikroskop, das den Elektronenstrom mißt, der zwischen einer Spitze und einer Oberfläche durch den kleinen leeren Raum führt.

::grafico{f="x<0?cos(4*x+0.3588):(x<=1?0.9363*exp(-1.5*x):0.2231*cos(4*(x-1)+0.3588))" poligoni="0,0 1,0 1,1.2 0,1.2" xmin=-3 xmax=4 ymin=-1.5 ymax=1.5 nomi="x,ψ" legenda="\psi" titolo="Qualitativer Verlauf der Wellenfunktion beim Auftreffen auf eine Barriere (farbiges Rechteck). In der Barriere fällt sie exponentiell ab, dahinter bleibt eine Welle geringerer Amplitude"}

:::
