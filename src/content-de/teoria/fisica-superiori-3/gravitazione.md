---
titolo: "Gravitation und Umlaufbahnen"
sommario: "Gravitationsfeld, Energien, Bahngeschwindigkeiten und Umlaufzeiten, Keplersche Gesetze und Fluchtgeschwindigkeit."
---

## Das Gravitationsgesetz

:::teorema{#legge-gravitazione titolo="Anziehung zwischen Massen"}
Eine Masse kann man als **punktförmig** betrachten, wenn die Abmessungen des Körpers im Vergleich zu den Abständen von anderen Körpern vernachlässigbar sind. Zwei Punktmassen $m_1$ und $m_2$ im Abstand $r$ ziehen einander mit zwei Kräften vom gleichen **Betrag**, also gleicher Stärke, an:
$$
F=G\frac{m_1m_2}{r^2},\qquad G=6{,}67\cdot10^{-11}\,\mathrm{N\cdot m^2/kg^2}.
$$
$G$ ist die **universale Gravitationskonstante** und hat den gleichen Wert für jedes Paar von Körpern. Seine Einheit, Newton mal Quadratmeter geteilt durch Quadrat Kilogramm, ist die, die $F$ eine Kraft in Newton ($\mathrm N$) macht. Zum Beispiel zwei Massen von $1000\,\mathrm{kg}$ zu $1\,\mathrm m$ locken sich mit $F=6{,}67\cdot10^{-11}\cdot10^6\,\mathrm N=6{,}67\cdot10^{-5}\,\mathrm N$.

Jede Kraft zeigt auf die andere Masse. Die beiden Kräfte bilden ein Aktions-Reaktions-Paar (Newtons drittes Gesetz) und handeln auf verschiedenen Körpern.

Ein Körper hat eine **sphärisch symmetrische Massenverteilung**, wenn seine Masse in jeder Richtung um das Zentrum in gleicher Weise angeordnet ist, wie eine Kugel aus konzentrischen Schichten. Außerhalb eines solchen Körpers entspricht sein Feld (die Kraft, die auf jedes Kilogramm angezogener Masse ausgeübt wird, definiert im Abschnitt "Feld und Gewicht") dem Feld eines Punktes derselben Masse in seinem Zentrum. Insbesondere bei zwei kugelförmigen Körpern dieser Art, die sich voneinander trennen (d.h. sie überlappen sich nicht), ist die Entfernung in der Formel der Abstand zwischen den Zentren. Innerhalb einer festen Kugel zählt nur die Masse, die innerhalb des Punktes von der Mitte entfernt ist; für eine einheitliche Kugel ist das Feld Null im Zentrum und wächst bis zur Oberfläche.

Über der Oberfläche eines Planeten mit Radius $R$, ergibt die Höhe $h$ eine Entfernung $r=R+h$ vom Zentrum. Für die Schwerkraft * am Boden*, $r=R$. Wenn die Nullhöhe statt $R$ in den Nenner gesetzt würde, wäre der Nenner Null und die Formel gäbe keinen Wert.

Die Kraft ist direkt proportional zum Produkt $m_1m_2$. Eine Masse bei einer festen Trennung zu verdoppeln verdoppelt daher die Kraft auf beiden Körpern. Ihre Beschleunigungen hängen jedoch auch von ihren jeweiligen Massen ab, denn durch Newtons zweites Gesetz $a=\dfrac Fm$. Bei festen Massen vervielfacht sich die Dreifachung der Trennung $r^2$ durch $9$ und reduziert die Größe auf ein Neuntel. Wenn sich mehrere Mengen ändern, berechnet man das Verhältnis der neuen Kraft zur ersten, in der $G$ absagt.
:::

:::esempio{titolo="Richtungen der gegenseitigen Gravitationskräfte"}
Für zwei Massen auf einer Geraden liegt $m_1$ links und $m_2$ rechts. Die Kraft auf $m_1$ Punkte rechts und die Kraft auf $m_2$ Punkte links, mit der gleichen Helligkeit $F$. Wenn $m_2=3m_1$, die Beschleunigungen $a_1=\dfrac F{m_1}$ und $a_2=\dfrac F{3m_1}$ sind, so hat der zweite Körper ein Drittel des Beschleunigungsbetrags des ersten Körpers. Die **Menge an Bewegungen** ist das Produkt $mv$ Masse und Geschwindigkeit, und im Bereich $\Delta t$ (der griechische Buchstabe delta, $\Delta$ bedeutet eine Änderung) ändert sich um $F\Delta t$. Da die beiden Kräfte die gleiche Größe und entgegengesetzte Richtungen haben, haben die beiden Veränderungen im Impuls die gleiche Größe und entgegengesetzte Richtungen.

::grafico{assi=0 vettori="0,0,1,0,F_1;4,0,3,0,F_2" punti="0,0,pieno,m_1;4,0,pieno,m_2" xmin=-1 xmax=5 ymin=-1 ymax=1 titolo="Die beiden Kräfte greifen an verschiedenen Körpern an"}
:::

:::esempio{titolo="Modellprüfung mit Relativmessungen"}
Ein Apparat misst die Kraft zwischen zwei Massen, die klein sind, verglichen mit der Trennung ihrer Zentren, in drei Positionen. In den Entfernungen $r_1$, $2r_1$ und $3r_1$ wird das Gesetz $F_1$, $\dfrac{F_1}{4}$ und $\dfrac{F_1}{9}$ vorausgesagt. Das Produkt $Fr^2$ ist daher immer $F_1r_1^2$:
$$
F_1r_1^2,\qquad \frac{F_1}{4}\,(2r_1)^2=F_1r_1^2,\qquad \frac{F_1}{9}\,(3r_1)^2=F_1r_1^2.
$$
Aus diesem Grund wird der Vergleich der drei Produkte auch dann gesetzlich getestet, wenn der Sensor nicht genau in Newton kalibriert ist, sofern die Kalibrierung für die drei Messwerte gleich ist. Bei einer tatsächlichen Messung werden die Unterschiede zwischen den Produkten mit der Unsicherheit, d.h. dem möglichen Fehler, in Entfernung und Kraft verglichen. Im Produkt erscheint der Abstand im Quadrat, so dass ein relativer Fehler von $1\%$ zu $r$ ungefähr $2\%$ zu $r^2$ ergibt, weil $1{,}01^2\simeq1{,}02$.

::grafico{f="100/x^2" punti="1,100,pieno;2,25,pieno;3,11.111111,pieno" xmin=.9 xmax=3.45 ymin=0 ymax=115 nomi="r/r_1,100 F/F_1" titolo="Bei doppeltem und dreifachem Abstand sinkt die Kraft auf 25 % bzw. etwa 11 % des Ausgangswerts"}
:::

## Gravitationsfeld und Gewichtskraft

:::definizione{#campo-gravitazionale titolo="Kraft pro Einheit der Probemasse"}
Eine **Prüfmasse** ist eine kleine Masse, die sich an einer Stelle befindet, um die Anziehungskraft der anderen Massen (die **Quellen**) zu messen, ohne sie zu verschieben. Das **-Gravitationsfeld** ist an einem Punkt die Kraft auf die Prüfmasse, geteilt durch die Prüfmasse, d. h. die Kraft pro Kilogramm. Außerhalb eines sphärisch symmetrischen Körpers von Masse $M$, die $F=G\dfrac{Mm}{r^2}$ durch $m$ teilt, ergibt sich die Größe
$$
g(r)=\frac{GM}{r^2},
$$
und der Vektor zeigt in Richtung Zentrum. Die Einheit $\mathrm{N/kg}$ entspricht $\mathrm{m/s^2}$, weil $1\,\mathrm N=1\,\mathrm{kg\cdot m/s^2}$. Ein Körper der Masse $m$ hat ein **Gewicht** der Stärke $mg(r)$. Das Feld hängt von der Quelle und dem Punkt ab und hängt nicht von der Masse des Körpers ab, die ihn misst, während das Gewicht proportional zu dieser Masse ist.

$2R$ vom Zentrum entfernt, ist $r^2$ viermal $R^2$, also ist das Feld ein Viertel seines Oberflächenwertes. A *quota* $2R$ von der Oberfläche ist die Entfernung vom Zentrum $R+2R=3R$, so dass das Feld auf ein neuntes reduziert. Wenn mehrere Quellen an einem Punkt wirken, fügen ihre Felder als Vektoren hinzu:
- wenn zwei Felder dieselbe Richtung und denselben Sinn haben, ist die Gesamtgröße die Summe der Größen;
- wenn sie in entgegengesetzte Richtungen zeigen, ist die Gesamtgröße die Differenz der Größen;
- Wenn sie senkrecht sind, sind die beiden Felder die Beine eines rechten Dreiecks und die Gesamtgröße folgt aus dem Satz von Pythagoras: mit den Magnituden $3$ und $4\,\mathrm{m/s^2}$ erhält man $\sqrt{3^2+4^2}=5\,\mathrm{m/s^2}$.

Entlang einer Achse zwischen zwei Massen zeigen die Komponenten der beiden Felder in entgegengesetzte Richtungen und können stornieren, obwohl keines der beiden Nullen ist. Außerhalb des Segments, das die Massen verbindet, zeigen die beiden Komponenten auf die gleiche Weise.
:::

:::esempio{titolo="Feld in einer Höhe, die dem Radius entspricht"}
Für einen Planeten mit Oberflächenfeld $g_0=12\,\mathrm{m/s^2}$, in Höhe $R$ ist der Abstand vom Zentrum $2R$ und das Feld ist
$$
g=\frac{g_0}{4}=3\,\mathrm{m/s^2}.
$$
Ein Objekt mit $2\,\mathrm{kg}$ wiegt $2\cdot12=24\,\mathrm N$ an der Oberfläche und $2\cdot3=6\,\mathrm N$ an dieser Höhe. Seine Masse bleibt gleich, also ist das Verhältnis der Gewichte gleich dem Verhältnis der Felder.

::grafico{f="12/x^2" punti="1,12,pieno,A;2,3,pieno,B" xmin=1 xmax=4 ymin=0 ymax=16 nomi="r/R,g (m/s²)" titolo="A liegt auf der Oberfläche und B ist doppelt so weit vom Mittelpunkt entfernt"}
:::

:::esempio{titolo="Wo verschwindet das Feld zweier Quellen?"}
Zwei Punktquellen der Massen $4M$ und $M$ sind durch $6\,\mathrm{km}$ getrennt. $x$ bezeichnet auf der ihnen verbindenden Strecke die Entfernung in Kilometern von der größeren Quelle; die Entfernung von der kleineren ist dann $6-x$. Zwischen den Quellen zeigen die beiden Felder in entgegengesetzte Richtungen, so dass das Gesamtfeld Null ist, wo die Größen gleich sind. Man schreibt die Gleichheit der Größen, storniert $GM$ und nimmt die Quadratwurzel beider Seiten:
$$
\frac{4}{x^2}=\frac{1}{(6-x)^2},
\qquad
\frac{2}{x}=\frac{1}{6-x}.
$$
Da beide Entfernungen positiv sind, wurde die positive Wurzel genommen. Das Cross-Multiplizieren ergibt $2(6-x)=x$, das heißt $12=3x$, und das Ergebnis ist $x=4\,\mathrm{km}$. Der Punkt ist näher an der kleineren Masse, weil der kleinere Abstand die kleinere Masse ausgleicht. Eine dort platzierte Testmasse erlebt zu diesem Zeitpunkt Null-Gesamtfeld, obwohl jede der beiden Quellen eine Kraft auf sie ausübt.

::grafico{assi=0 linee="0,0 6,0" punti="0,0,pieno,A;6,0,pieno,B;4,0,pieno,P" vettori="4,.52,2.5,.52,g_A;4,.52,5.5,.52,g_B" etichette="-.09,-.33,4M;5.88,-.33,M" xmin=-.65 xmax=6.65 ymin=-.72 ymax=1.15 titolo="In P, 4 km von A und 2 km von B entfernt, sind die Beträge der beiden Feldstärken gleich"}
:::

## Gravitationsenergie

:::teorema{#energia-gravitazionale titolo="Energienullpunkt im Unendlichen"}
Für Gravitationspotentialenergie wird die Null als die Situation gewählt, in der die beiden Körper *unendlich weit auseinander* sind, d.h. so weit entfernt, dass die Anziehung vernachlässigbar ist. Bei einer Masse $m$ außerhalb einer kugelförmigen Massenquelle $M$, in der Entfernung $r$ vom Zentrum, ist die potentielle Energie
$$
U(r)=-\frac{GMm}{r}.
$$
Der Wert ist negativ, denn wenn der Körper näher gebracht wird, ausgehend von der Unendlichkeit Schwerkraft, wirkt positiv und die potentielle Energie fällt unter Null. Der Körper näher zu bringen macht daher $U$ negativer; es weg zu bewegen erhöht $U$ Richtung Null.

Wenn sich der Körper von der Entfernung $r_i$ (initial) zu der Entfernung $r_f$ (endgültig) bewegt, ist die Änderung $\Delta U=U(r_f)-U(r_i)$ und die Schwerkraft funktioniert
$$
W_g=-\Delta U=GMm\left(\frac1{r_f}-\frac1{r_i}\right).
$$
Wenn der Abstand steigt, ist $\dfrac1{r_f}$ kleiner als $\dfrac1{r_i}$ und die Arbeit ist negativ. Die Arbeit hängt nur von der Anfangs- und Enddistanz ab, nicht vom Pfad; auf einem geschlossenen Pfad, der zum Ausgangspunkt zurückkehrt, ist die Schwerkraft daher Null. Wenn mehrere Quellen auf den gleichen Körper wirken, fügen die potentiellen Energien, die Zahlen sind und nicht Vektoren, mit ihren Vorzeichen hinzu: zwei Beiträge von $-18\,\mathrm{MJ}$ und $-7\,\mathrm{MJ}$ geben $-25\,\mathrm{MJ}$ (ein Megajoule, $\mathrm{MJ}$, entspricht $10^6\,\mathrm J$).

Um zu entscheiden, ob sich der Körper unbegrenzt fortbewegen kann, wird die kinetische Energie $K=\dfrac12mv^2$ der potentiellen Energie hinzugefügt. Die Geschwindigkeit muss relativ zur **dominanten Quelle** gemessen werden, d.h. die Masse ist viel größer als die anderen. Dieser Bezugssystem ist etwa **inertial** (ein Bezugssystem, in dem Newtons erstes Gesetz hält), wenn die Masse des Körpers im Vergleich zur Quelle vernachlässigbar ist. Eine gemessene Geschwindigkeit im Verhältnis zu einem bewegten Fahrzeug würde eine andere kinetische Energie und eine falsche Balance geben.

Potenzielle Energie $U$ wird in Joule ausgedrückt und hängt auch von der Masse $m$ ab. Das **Gravitationspotential** ist stattdessen $\Phi=\dfrac Um$ (der griechische Buchstabe phi), ausgedrückt in Joule pro Kilogramm. An einer festen Quelle und Position verdoppelt sich die Prüfmasse $U$ und lässt $\Phi$ unverändert.

Für einen Anstieg der Höhe $h$ ab der Oberfläche, von Radius $R$, ist der genaue Unterschied
$$
\begin{aligned}
U(R+h)-U(R)&=GMm\left(\frac1R-\frac1{R+h}\right)\\[6pt]
&=GMm\,\frac{(R+h)-R}{R(R+h)}=\frac{GMmh}{R(R+h)}.
\end{aligned}
$$
Wenn $h\ll R$ (lesen Sie "$h$ viel weniger als $R$"), der Nenner ist fast $R\cdot R=R^2$. Da $g_0=\dfrac{GM}{R^2}$ das Feld an der Oberfläche ist, beträgt der Unterschied etwa $m g_0 h$, die Formel für potentielle Energie mit konstanter Schwerkraft. Das Verhältnis der Schätzung zum genauen Wert ist
$$
\frac{mg_0h}{\dfrac{GMmh}{R(R+h)}}=\frac{GMmh}{R^2}\cdot\frac{R(R+h)}{GMmh}=\frac{R+h}{R}=1+\frac hR.
$$
Bei niedrigen Höhen ist der relative Fehler $\dfrac hR$ daher gering; wenn $h$ mit $R$ vergleichbar ist, übersteigt die Schätzung die genaue Differenz erheblich. Die Formel $mg_0h$ wird normalerweise mit der Null am Boden verwendet; diese Wahl ändert den Vergleich nicht, der nur Unterschiede der Energie betrifft.
:::

:::esempio{titolo="Wechsel zwischen zwei Abständen"}
Wenn $r$ von $R$ auf $2R$ geht, geht die potentielle Energie von $-\dfrac{GMm}{R}$ auf $-\dfrac{GMm}{2R}$. Die Veränderung ist
$$
\Delta U=-\frac{GMm}{2R}-\left(-\frac{GMm}{R}\right)=\frac{GMm}{2R},
$$
Das ist positiv, also muss Energie geliefert werden, um den Körper weg zu bewegen. Die Konstanten-Schwerkraft-Schätzung mit $h=R$ ist $mg_0R=m\dfrac{GM}{R^2}R=\dfrac{GMm}{R}$, das Doppelte der exakten Differenz.

::grafico{f="-1/x" punti="1,-1,pieno,A;2,-.5,pieno,B" xmin=1 xmax=4 ymin=-1.5 ymax=.25 nomi="r/R,U/(GMm/R)" titolo="Mit wachsendem r steigt die potenzielle Energie gegen null"}
:::

:::esempio{titolo="Höhenwahl für eine Näherung"}
Der Anstieg der potentiellen Energie ist mit dem Oberflächenfeld zu schätzen, wobei ein relativer Fehler von höchstens $5\%$ gegenüber dem genauen Wert vorliegt. Die Schätzung übersteigt den genauen Wert des $\dfrac hR$-Anteils dieses Wertes, so dass $\dfrac hR\le0{,}05$ vorgeschrieben wird. Die Quote kann also bis zu $0{,}05R$ betragen. Mit $R=6400\,\mathrm{km}$ ist die Grenze $0{,}05\cdot6400=320\,\mathrm{km}$. Das Feld in dieser Höhe beträgt $\dfrac{g_0}{1{,}05^2}\simeq0{,}91\,g_0$, etwa $91\%$ des Oberflächenfeldes. Die beiden Prozentsätze messen unterschiedliche Größen, weil Energie von der Arbeit über das gesamte Intervall abhängt, über das das Feld zwischen seinem Wert an der Oberfläche und seinem Wert in der Endhöhe variiert.

::grafico{f="100*x/(1+x);100*x" punti="1,50,pieno;1,100,pieno" xmin=0 xmax=1.15 ymin=0 ymax=120 nomi="h/R,100 ΔU/(mg₀R)" legenda="100\,\dfrac{x}{1+x};100x" titolo="Die Kurve gibt die genaue Änderung an. Die Gerade beruht auf dem konstanten Feld g₀."}
:::

## Kreisbahnen

:::teorema{#orbite titolo="Gravitation als resultierende Zentripetalkraft"}
Ein **Satellit** ist ein Körper, der sich um eine $M$-Massenquelle dreht, die weit größer ist als seine. Das Produkt $\mu=GM$ (der griechische Buchstabe mu) wird als **gravitationsparameter** der Quelle bezeichnet und wird in $\mathrm{m^3/s^2}$ gemessen. Ein Körper, der einen Radiuskreis $r$ mit konstanter Geschwindigkeit $v$ umkreist, hat eine **zentripetale Beschleunigung**, die in Richtung Zentrum gerichtet ist, von der Helligkeit $\dfrac{v^2}{r}$. In einer Kreisbahn wird diese Beschleunigung allein durch die Schwerkraft erzeugt, so dass das Feld $\dfrac{\mu}{r^2}$ $\dfrac{v^2}{r}$ entspricht. Die Multiplikation um $r$ ergibt $v^2=\dfrac\mu r$. Die **Periode** $T$ ist die Zeit für eine Umdrehung, d.h. der Umfang $2\pi r$ geteilt durch die Geschwindigkeit; Ersatz $v$ gibt
$$
v=\sqrt{\frac\mu r},\qquad
T=\frac{2\pi r}{v}=2\pi r\sqrt{\frac r\mu}=2\pi\sqrt{\frac{r^3}{\mu}}.
$$
Die **Winkelgeschwindigkeit** $\omega=\dfrac{2\pi}{T}$ (der griechische Buchstabe Omega) ist der Winkel in Radianten, die jede Sekunde gefahren werden, und beträgt $v=\omega r$.

Die Kraft fällt als das inverse Quadrat des Radius, während die kreisförmige Geschwindigkeit nur als die inverse Quadratwurzel des Radius fällt: bei vierfacher Radius ist das Feld ein sechzehnter und die Geschwindigkeit eine Hälfte. Die Periode wächst stattdessen mit dem Radius, weil ein längerer Umfang mit einer niedrigeren Geschwindigkeit zurückgelegt wird.

Die Berechnung setzt voraus, dass die Schwerkraft die einzige signifikante Kraft ist und dass die Geschwindigkeit senkrecht zum Radius tangentiert. An der gleichen Stelle führt eine Geschwindigkeit von unterschiedlicher Größe oder mit einer Komponente entlang des Radius zu einer anderen Bahn als dem Kreis. Entlang einer kreisförmigen Umlaufbahn, die radial ist, ist immer senkrecht zur Geschwindigkeit, so dass es keine Arbeit. Ein Astronaut in einem umkreisenden Fahrzeug spürt sein eigenes Gewicht nicht, weil Fahrzeug und Astronaut zusammenfallen, mit fast identischen Gravitationsbeschleunigungen; der Boden übt daher keine Stützkraft auf den Astronauten aus, obwohl das Feld nicht Null ist.
:::

:::esempio{titolo="Die Zentralmasse aus einer Umlaufbahn abschätzen"}
Ein Satellit fährt einen Radius von $8{,}0\cdot10^6\,\mathrm m$ in $7200\,\mathrm s$. Die Länge einer Umdrehung durch die Periode zu dividieren gibt
$$
v=\frac{2\pi\cdot8{,}0\cdot10^6\,\mathrm m}{7200\,\mathrm s}\simeq6{,}98\cdot10^3\,\mathrm{m/s}.
$$
Die Anziehung liefert die Zentripetalbeschleunigung, die die Richtung dieser Geschwindigkeit ändert, also $v^2=\dfrac\mu r$ und
$$
\mu=v^2r\simeq(6{,}98\cdot10^3)^2\cdot8{,}0\cdot10^6\,\mathrm{m^3/s^2}\simeq3{,}90\cdot10^{14}\,\mathrm{m^3/s^2}.
$$
Die Aufteilung durch $G$ wird die zentrale Masse, $M=\dfrac\mu G\simeq5{,}8\cdot10^{24}\,\mathrm{kg}$. Die Wiederholung der Berechnung für eine andere Umlaufbahn um denselben Planeten muss den gleichen Parameter innerhalb der Unsicherheit der Messungen geben. Das Produkt $v^2r$ verwendet den Radius, der von der Mitte gemessen wird, und die Geschwindigkeit in dem Bezugssystem, in dem die Quelle ungefähr in Ruhe ist.

::grafico{assi=0 uguale=1 curve="2*cos(t),2*sin(t),0,6.283185" linee="0,0 2,0" punti="0,0,pieno,O;2,0,pieno,S" vettori="2,0,2,1.33,v;2,0,.9,0,g" xmin=-2.35 xmax=2.9 ymin=-2.35 ymax=2.35 titolo="In S verläuft die Geschwindigkeit tangential und das Feld zeigt zum Mittelpunkt O"}
:::

:::esempio{titolo="Vergrößerung des Bahnradius"}
Zwei Kreisbahnen um denselben Planeten haben Radien $r$ und $4r$. Da $v$ proportional zu $\dfrac1{\sqrt r}$ ist, hat die breitere Umlaufbahn Geschwindigkeit $\dfrac{v}{\sqrt4}=\dfrac v2$, die Hälfte der anderen. Sein Weg ist viermal länger. Die Zeit pro Umdrehung wird daher $4\cdot2=8$ mal größer. Die Masse der Satelliten erscheint nicht in $v$ und $T$, so dass sie keine Rolle spielt im Vergleich.
:::

:::osservazione{titolo="Umlaufzeit als Maß für den Radius"}
Für dieselbe Quelle ergibt die Formel für $T$ $\dfrac{T_2}{T_1}=\left(\dfrac{r_2}{r_1}\right)^{\frac32}$ und damit $\dfrac{r_2}{r_1}=\left(\dfrac{T_2}{T_1}\right)^{\frac23}$: Das Verhältnis der Perioden gibt das Verhältnis der Radien an. Eine doppelte Periode entspricht einem Radius, multipliziert mit $2^{\frac23}\simeq1{,}59$. Der Radius wächst daher weniger als der Zeitraum. Bei einer elliptischen Umlaufbahn ergibt sich aus der gleichen Berechnung die **halbe-Meilen-Achse**, d.h. die Hälfte der längsten Achse der Ellipse. Um die minimalen und maximalen Entfernungen von der Quelle zu finden, muss auch die Form der Umlaufbahn bekannt sein.

::grafico{f="x^(3/2)" punti="1,1,pieno;1.587401,2,pieno;4,8,pieno" segmenti="0,2,1.587401,2;1.587401,0,1.587401,2" xmin=0 xmax=4.35 ymin=0 ymax=10 nomi="r/r_1,T/T_1" titolo="Der doppelten Umlaufzeit entspricht etwa das 1,59-Fache des Bezugsradius"}
:::

## Die keplerschen Gesetze

:::teorema{#keplero titolo="Form, Flächen und Perioden der Umlaufbahnen"}
Eine **ellipse** ist die geschlossene Kurve, die durch die Punkte gebildet wird, für die die Summe der Abstände von zwei festen Punkten, dem **foci**, immer gleich ist. Eine Umlaufbahn ist **gebunden**, wenn der Körper in einem begrenzten Abstand von der Quelle bleibt. Der **-Drehimpuls** eines um einen Punkt drehenden Körpers ist $L=mrv_\perp$, wobei $v_\perp$ die Komponente der Geschwindigkeit senkrecht zum Radius ist. Das Modell ist das Zwei-Körper-Modell, in dem eine dominante Quelle einen viel leichteren Körper anzieht. Keplers drei Gesetze sind die folgenden.
- **Erstes Gesetz.** Die mit einem anderen Drehimpuls als Null verbundenen Umlaufbahnen werden mit der Quelle in einem Feuer erwischt. Der Kreis ist der Fall, in dem die beiden Schwerpunkte mit dem Zentrum übereinstimmen.
- **Zweites Gesetz.** Das Segment, das von der Quelle zum Körper reicht, sagte **Vektorstrahl**, fegt gleiche Flächen in gleicher Zeit.
- **Drittes Gesetz.** Das Verhältnis zwischen dem Quadrat der Periode und dem Würfel der größeren Halbachse $a$ ist das gleiche für alle Umlaufbahnen um die gleiche Quelle.

Das zweite Gesetz folgt aus der Erhaltung des Drehimpulses. Das Drehmoment einer Kraft um einen Punkt ist das Produkt der Kraft und des **-Lever-Arms**, der Abstand zwischen dem Punkt und der Linie, entlang der die Kraft wirkt. Die Gerade der Gravitationskraft durchläuft den Fokus, so dass der Hebelarm Null und das Drehmoment um den Fokus Null ist; Drehimpuls bleibt also konstant. Das **pericentro** ist der Punkt der Umlaufbahn, der der Quelle am nächsten liegt, und das **apocentro** ist der weiter entfernte Punkt. Bei der Periapsis ist der Abstand kleiner, so dass der Radiusvektor durch einen größeren Winkel drehen muss, um den gleichen Bereich zu fegen. An den beiden Extrempunkten ist die Geschwindigkeit senkrecht zum Radius, also $v_\perp=v$ und das Produkt $rv$ hat den gleichen Wert: $r_pv_p=r_av_a$.

Nach dem dritten Gesetz,
$$
\frac{T^2}{a^3}=\frac{4\pi^2}{GM}.
$$
Für eine Ellipse ist $a$ die Hälfte der Summe der geringsten und größten Entfernungen vom Fokus. Für zwei Umlaufbahnen um dieselbe Quelle, $\dfrac{T_2}{T_1}=\left(\dfrac{a_2}{a_1}\right)^{\frac32}$. Um verschiedene Quellen herum die konstanten Änderungen, weil es von $GM=\mu$ abhängt; der Vergleich muss dann die beiden Gravitationsparameter enthalten:
$$
\frac{T_2}{T_1}=\left(\frac{a_2}{a_1}\right)^{\frac32}\sqrt{\frac{\mu_1}{\mu_2}}.
$$
Zum Beispiel, mit der gleichen semi-major-Achse und $\mu_2=9\mu_1$ die zweite Periode ist $\sqrt{\dfrac19}=\dfrac13$ der ersten.
:::

:::osservazione{titolo="Exzentrizität und überstrichene Fläche"}
$c$ sei der Abstand vom Zentrum der Ellipse zu einem Fokus. Die **ekzentrizität** ist $e=\dfrac ca$. Es ist $0$ für einen Kreis und nähert sich $1$ für eine sehr längliche Ellipse. Entlang der Hauptachse ist die Periapsis $a$ vom Zentrum und der Fokus ist $c$ vom Zentrum, also $r_p=a-c=a(1-e)$; in der gleichen Weise $r_a=a+c=a(1+e)$. Periapsis und Apapsis sind die Punkte, an denen die Komponente der Geschwindigkeit entlang des Radius Null ist, da dort die Distanz nicht mehr abnimmt oder steigt.

In einem kurzen Intervall von $\Delta t$ ist die gefiederte Fläche ungefähr die eines Dreiecks mit Basis $r$ und Höhe $v_\perp\Delta t$, das heißt $\dfrac12 rv_\perp\Delta t$. Das Produkt $mrv_\perp$ ist der Drehimpuls und bleibt konstant, so dass $\dfrac12rv_\perp$ die Fläche in einer Sekunde fegte, bleibt auch auf der gesamten Umlaufbahn gleich.
:::

:::esempio{titolo="Extremwerte des Radius und Halbachse"}
Ein Satellit reicht von der Mindestdistanz $2R$ bis zum Maximum $6R$. Die große Halbachse ist $\dfrac{2R+6R}{2}=4R$. Die Periode ist die gleiche wie die eines Satelliten in einer kreisförmigen Umlaufbahn von Radius $4R$ um dieselbe Quelle. Die momentanen Geschwindigkeiten unterscheiden sich jedoch. Von $r_pv_p=r_av_a$ erhält man $v_p=\dfrac{6R}{2R}v_a=3v_a$, also ist die Periapsisgeschwindigkeit dreimal so hoch wie die Apapsisgeschwindigkeit.

::grafico{uguale=1 assi=0 curve="4*cos(t),3.464102*sin(t),0,6.283185" punti="2,0,pieno,F;4,0,pieno,P;-4,0,pieno,A" linee="-4,0 4,0" xmin=-5 xmax=5 ymin=-4 ymax=4 titolo="Die Endpunkte P und A haben vom Brennpunkt F die Abstände 2R und 6R"}
:::

:::esempio{titolo="Geschwindigkeit entlang einer elliptischen Bahn"}
$r_p,r_a$ seien die Periapsis und Apoapsis-Abstände und $v_p,v_a$ die Größen der Geschwindigkeiten. Die Drehimpulserhaltung gibt $v_a=\dfrac{r_p}{r_a}v_p$. Auch mechanische Energie wird konserviert, und pro Masse beträgt sie $\dfrac12v^2-\dfrac\mu r$ an jedem Punkt. Man gleicht die Werte an den beiden Enden, ersetzt $v_a$ und sammelt Terme:
$$
\begin{aligned}
\frac12v_p^2-\frac{\mu}{r_p}&=\frac12\,\frac{r_p^2}{r_a^2}\,v_p^2-\frac{\mu}{r_a}\\[6pt]
v_p^2\,\frac{(r_a-r_p)(r_a+r_p)}{r_a^2}&=2\mu\,\frac{r_a-r_p}{r_pr_a}\\[6pt]
v_p^2&=\frac{2\mu r_a}{r_p(r_p+r_a)}.
\end{aligned}
$$
Der zweite Schritt setzt $1-\dfrac{r_p^2}{r_a^2}=\dfrac{r_a^2-r_p^2}{r_a^2}$ und $\dfrac1{r_p}-\dfrac1{r_a}=\dfrac{r_a-r_p}{r_pr_a}$ ein; der dritte Teil wird durch $r_a-r_p$ geteilt. $v_p^2$ in die Energie bei Periapsis zu ersetzen gibt
$$
\frac Em=\frac{\mu r_a}{r_p(r_p+r_a)}-\frac{\mu}{r_p}=-\frac{\mu}{r_p+r_a}=-\frac{\mu}{2a}.
$$
Der Begriff $\dfrac Em$ ist die mechanische Energie pro Masseeinheit. Da es konstant bleibt, in jeder Entfernung $\dfrac12v^2-\dfrac\mu r=-\dfrac\mu{2a}$, das heißt, $v^2=\mu\left(\dfrac2r-\dfrac1a\right)$. In der Ellipse mit $a=4R$ variiert die Geschwindigkeit zwischen den beiden Endpunkten, die im Diagramm dargestellt sind. Das Feld, das auf die Quelle gerichtet ist, erhöht die Geschwindigkeit, während der Satellit sich nähert und verringert, während er sich entfernt, weil in den beiden Beinen die Komponente der Geschwindigkeit entlang des Radius entgegengesetzte Richtungen hat.

::grafico{curve="t,sqrt(24/t-3),2,6" punti="2,3,pieno,P;6,1,pieno,A" xmin=1.85 xmax=6.45 ymin=0 ymax=4 nomi="r/R,v/v_A" titolo="Auf der Ellipse mit der Halbachse 4R fällt das Verhältnis v/v_A vom nächsten zum entferntesten Punkt von drei auf eins"}
:::

## Bahnenergie und Fluchtgeschwindigkeit

:::teorema{#fuga titolo="Gebundene Systeme und Mindestfluchtgeschwindigkeit"}
In einer Kreisbahn $v^2=\dfrac{GM}{r}$ ist die kinetische Energie $K=\dfrac12mv^2=\dfrac{GMm}{2r}$, während die potentielle Energie $U=-\dfrac{GMm}{r}$ ist. Die kinetische Energie ist also die Hälfte der potentiellen Energie, und die gesamte mechanische Energie ist
$$
E=K+U=\frac{GMm}{2r}-\frac{GMm}{r}=-\frac{GMm}{2r},
$$
negativ im Verhältnis zu Null bei Unendlichkeit. Das System wird **gebunden** genannt.

Die **Mindest-Escape-Geschwindigkeit** ist die minimale Geschwindigkeit, mit der ein nach außen gerichteter Körper unendliche Distanz erreichen kann, wo seine Geschwindigkeit auf Null neigt. Atmosphäre, Hindernisse und weitere Schubs werden vernachlässigt. In der Unendlichkeit $U=0$ und $K=0$, so setzt man $E=0$, das heißt, $\dfrac12mv^2=\dfrac{GMm}{r}$, die gibt
$$
v_{\mathrm{fuga}}=\sqrt{\frac{2GM}{r}}.
$$
Bei einer bestimmten Radius-Fluchtgeschwindigkeit ist $\sqrt2$ mal kreisförmige Geschwindigkeit, weil es doppelt so viel kinetische Energie der kreisförmigen Bewegung erfordert. Bei positiver Ausgangsenergie bleibt unendlich eine kinetische Energie von $E$ und die Geschwindigkeit liegt bei $v_\infty$, die sich von Null unterscheidet; $\dfrac12mv^2-\dfrac{GMm}{r}=\dfrac12mv_\infty^2$ ergibt sich $v^2=v_{\mathrm{fuga}}^2+v_\infty^2$. Zum Beispiel, mit $v_{\mathrm{fuga}}=8\,\mathrm{km/s}$ und $v_\infty=6\,\mathrm{km/s}$ dient $v=\sqrt{64+36}\,\mathrm{km/s}=10\,\mathrm{km/s}$. Mit negativer Energie kann der Körper nicht unendlich weit kommen.

Eine **geostationäre Umlaufbahn** ist eine Umlaufbahn, die den Satelliten immer über dem gleichen Punkt wie die Erdoberfläche hält. Aus diesem Grund ist die Umlaufbahn:
- kreisförmig;
- äquatorialer Wert, d. h. in der Ebene des Äquators;
- in der gleichen Richtung wie die Rotation der Erde gereist ist;
- mit einer Zeit von **sidral**, der Zeit einer Erdumdrehung gegenüber den Sternen (ca. $23\,\mathrm h\;56\,\mathrm{min}$).

Eine Bahn, die zum Äquator geneigt ist, trägt den Satelliten mit der gleichen Periode abwechselnd nördlich und südlich des Äquators, so dass sich seine Breite vom Boden aus ändert und der Satellit nicht über demselben Punkt bleibt.
:::

:::esempio{titolo="Einem Satelliten zuzuführende Energie"}
Ein Satellit im Kreisumlauf hat $K=4\,\mathrm{MJ}$ und $U=-8\,\mathrm{MJ}$. Die Summe ergibt $4-8=-4\,\mathrm{MJ}$. Ein idealer Motorschub, der in gleicher Entfernung geliefert wird, muss mindestens $4\,\mathrm{MJ}$ mechanische Energie hinzufügen, um die Schwelle $E=0$ zu erreichen. Die potentielle Energie ändert sich nicht, weil die Entfernung gleich ist, so dass die kinetische Energie von $4$ bis $8\,\mathrm{MJ}$ reicht. Die kinetische Energie verdoppelt sich und die Geschwindigkeit steigt um den Faktor $\sqrt2$.
:::

:::osservazione{titolo="Schwellenwert und Restgeschwindigkeit"}
Die Energie pro Masseeinheit beträgt $\varepsilon=\dfrac12v^2-\dfrac{\mu}{r}$ (der griechische Buchstabe Epsilon). Die Tabelle beschreibt das Zwei-Körper-Modell mit nicht Null Drehimpuls. Es geht davon aus, dass der Körper ohne die Oberfläche der Quelle oder andere Hindernisse weiter. Parabola und Hyperbola sind offene Kurven, die sich nicht schließen.

| $\varepsilon$ | Ideale Fahrstrecke | Verhalten |
| --- | --- | --- |
| Negativ | Ellipse oder Kreis | Begrenzte Entfernung |
| Null | Parabel | Flucht mit $v_\infty=0$ |
| Positiv | Hyperbel | Flucht mit $v_\infty>0$ |

Bei einer gegebenen Ausgangsposition setzt die Bedingung $\varepsilon=0$ die minimale Fluchtgeschwindigkeit. In jeder endlichen Entfernung ist diese Geschwindigkeit immer noch positiv. Mit dem Körper steigt die potentielle Energie neigt zu Null und die kinetische Energie sinkt ohne Sprünge. Für $\varepsilon>0$ bleibt die kinetische Energie $m\varepsilon$ in Unendlichkeit. Wenn für die potentielle Energie eine andere Null gewählt wird, ist die Fluchtschwelle der Wert, der $U(\infty)$ zugewiesen wird, da der physikalische Vergleich die Differenz zwischen der Ausgangsenergie und der Energie in Unendlichkeit verwendet.

::grafico{f="sqrt(2/x);sqrt(2+2/x)" punti="1,1.414214,pieno;1,2,pieno" asintoti="y=1.414214" xmin=1 xmax=10 ymin=0 ymax=2.35 nomi="r/R,v/v_c(R)" legenda="\sqrt{2/x};\sqrt{2+2/x}" titolo="Bei genau der Fluchtgeschwindigkeit geht die Geschwindigkeit in großer Entfernung gegen null. Bei positiver Anfangsenergie geht sie gegen einen von null verschiedenen Grenzwert."}
:::
