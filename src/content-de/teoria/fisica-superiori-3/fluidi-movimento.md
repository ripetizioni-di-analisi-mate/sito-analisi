---
titolo: "Strömende Fluide"
sommario: "Volumenstrom, Kontinuitätsgleichung, Bernoulli-Gleichung, Ausfluss und Modelle für viskose Strömungen."
---

## Volumenstrom und stationäre Strömung

:::definizione{#portata titolo="Volumen, das einen Querschnitt durchströmt"}
Ein **Fluid** ist eine Flüssigkeit oder ein Gas. Ein **Querschnitt** ist eine Fläche, die ein Rohr quer zur Längsrichtung schneidet.

Der **mittlere Volumendurchsatz** ist das Volumen der Flüssigkeit, die einen Abschnitt durch die Zeit geteilt durch die genommene Zeit durchquert:
$$
Q_m=\frac{\Delta V}{\Delta t}.
$$
Das Symbol $\Delta$ (großes *Delta*) bezeichnet eine Änderung; $\Delta V$ ist das Volumen, das überschritten hat, und $\Delta t$ das Zeitintervall. Im Internationalen System (SI) wird das Volumen in Kubikmetern und in Sekunden gemessen, so dass die Durchflussrate im $\mathrm{m^3/s}$ gemessen wird.

Angenommen, die Geschwindigkeit $v$ ist an jedem Punkt des Abschnitts gleich (**uniform** Geschwindigkeit) und senkrecht zum Abschnitt. In einem kurzen Intervall $\Delta t$ bewegt sich jedes Teilchen um $v\Delta t$ vorwärts, so dass die Flüssigkeit, die gekreuzt wird, einen Zylinder mit Basis $A$, der Fläche des Abschnitts und Höhe $v\Delta t$ füllt. Sein Volumen ist $\Delta V=Av\Delta t$. Durch Division durch $\Delta t$ erhalten Sie
$$
Q=Av.
$$
Wenn sich die Geschwindigkeit von Punkt zu Punkt des Abschnitts (**nichtuniform**Profil) ändert, verwendet $Q=Av$ den Schnittdurchschnitt der**normal** Komponente der Geschwindigkeit, dessen Teil senkrecht zum Abschnitt. Wenn der Abschnitt in Teile mit unterschiedlichen Geschwindigkeiten unterteilt ist, ist der Durchfluss die Summe der Fläche mal Geschwindigkeit über die Teile. Wenn sich die Flüssigkeit in der Mitte des Rohres schneller bewegt als in der Nähe der Wände, ist die gemessene Geschwindigkeit in der Mitte größer als der Durchschnitt und, ersetzt durch $Q=Av$, gibt zu große Durchflussrate.

Ein Liter ($\mathrm L$) ist ein Tausendstel eines Kubikmeters, $1\,\mathrm L=10^{-3}\,\mathrm{m^3}$. Eine Durchflussrate von $6\,\mathrm{L/s}$ ist daher $0{,}006\,\mathrm{m^3/s}$.

Die **Dichte**$\rho$ (griechisch*rho*) ist die Masse in einem Kubikmeter, in $\mathrm{kg/m^3}$. Der **Massenstrom** ist die Masse, die den Abschnitt in einer Sekunde, in $\mathrm{kg/s}$, durchquert. Wenn die Dichte über den gesamten Abschnitt gleich ist, beträgt die Massedurchflussrate $\dot m=\rho Q$ (siehe "m dot").

Der Durchfluss ist **stabil**, wenn sich Geschwindigkeit, Druck und Dichte, gemessen an einem festen Punkt, nicht mit der Zeit ändern. Diese Werte können von einem Abschnitt zum anderen abweichen. *A Berg* den Teil des Rohres, den die Flüssigkeit zuerst durchläuft, *nachgeschaltet* Die, die danach durchläuft. In einer **Verengung**, einer Dehnung, wo das Rohr verengt, ist die Geschwindigkeit größer als stromaufwärts. Ein feststehender Meter stromaufwärts und einer in der Eingrenzung lesen daher zwei unterschiedliche Geschwindigkeiten, jede in der Zeit konstant. Das gleiche flüssige Teilchen beschleunigt, wie es sich von der ersten auf die zweite bewegt, obwohl der Fluss stetig ist.
:::

:::esempio{titolo="Volumen aus einem Volumenstrom-Zeit-Diagramm"}
Eine Pumpe überträgt $4\,\mathrm{L/s}$ für $10\,\mathrm s$, dann $2\,\mathrm{L/s}$ für $5\,\mathrm s$. Bei konstanter Durchflussrate ist das Volumen die Durchflussrate mal Dauer, die auf dem Durchflussrate-Zeit-Diagramm ist der Bereich eines Rechtecks:
$$
\Delta V_1=(4\cdot10)\,\mathrm L=40\,\mathrm L,\qquad \Delta V_2=(2\cdot5)\,\mathrm L=10\,\mathrm L.
$$
In allen $50\,\mathrm L$ Durchgängen in $15\,\mathrm s$, so dass die mittlere Durchflussrate über die fünfzehn Sekunden ist
$$
Q_m=\frac{50\,\mathrm L}{15\,\mathrm s}\simeq3{,}33\,\mathrm{L/s}.
$$
Das Symbol $\simeq$ bedeutet "etwa gleich". Der normale Durchschnitt der beiden Werte, $\dfrac{4+2}{2}\,\mathrm{L/s}=3\,\mathrm{L/s}$, wäre nur gültig, wenn die beiden Dauern gleich wären.

Selbst wenn sich die Durchflussrate mit der Zeit ändert, ist das übertragene Volumen der Bereich zwischen dem Graphen und der Zeitachse. Wenn der Durchfluss ein Zeichen hat, z.B. positiv, wenn Flüssigkeit in einen Tank eintritt und negativ, wenn er geht, wird der Bereich unterhalb der Zeitachse mit einem Minuszeichen gezählt. Die Summe der Gebiete mit ihren Vorzeichen ist das Nettovolumen, das eingegeben wurde.

::grafico{linee="0,4 10,4;10,2 15,2" area="4;0;0;10|2;0;10;15" xmin=0 xmax=17 ymin=0 ymax=5.3 nomi="t (s),Q (L/s)" titolo="Die Flächeninhalte der Rechtecke entsprechen den in den beiden Zeitintervallen übertragenen Volumina"}
:::

:::esempio{titolo="Welche Geschwindigkeitskomponente durchsetzt die Fläche?"}
Velocity ist ein Vektor: Es hat eine Größe (wie groß es ist), eine Richtung und einen Sinn. Die **normale** zu einer Oberfläche ist die Richtung senkrecht zur Oberfläche. Um dem Durchfluss ein Zeichen zu geben, wird entlang des Normalen ein Sinn gewählt, und der Durchfluss ist positiv, wenn die Flüssigkeit in diesem Sinne die Oberfläche überquert.

Wenn die Geschwindigkeit gleichförmig ist und einen Winkel $\theta$ (griechischer Buchstabe *theta*) mit der Normalen bildet, beträgt seine Komponente entlang der Normalen $v\cos\theta$. Kosinus $\cos\theta$ ist der Faktor, der der Betrag eines Vektors in seine Komponente auf einer geneigten Linie von $\theta$; z.B. $\cos60^\circ=0{,}5$ und $\cos90^\circ=0$ verwandelt. Die parallel zur Oberfläche verlaufende Komponente trägt Flüssigkeit entlang, ohne sie zu überqueren. Das signierte Volumen, das die Oberfläche in einer Sekunde überquert, ist daher
$$
Q=Av\cos\theta.
$$
Mit $A=0{,}015\,\mathrm{m^2}$, $v=4\,\mathrm{m/s}$ und $\theta=60^\circ$ ist der normale Bestandteil $(4\cdot0{,}5)\,\mathrm{m/s}=2\,\mathrm{m/s}$ und
$$
Q=(0{,}015\cdot2)\,\mathrm{m^3/s}=0{,}030\,\mathrm{m^3/s}.
$$
Mit derselben Geschwindigkeit hat ein parallel zur Oberfläche verlaufender Durchfluss $\theta=90^\circ$ und $\cos90^\circ=0$, also Nulldurchsatz. Das Umkehren des gewählten Sinnes des Normalen kehrt das Vorzeichen des Ergebnisses um.

::grafico{assi=0 uguale=1 linee="0,-.85 0,4.2" vettori="-2,0,0,0,v_n;-2,0,0,3.4641,v" curve="-2+.78*cos(t),.78*sin(t),0,1.047198" etichette="-0.91,0.62,60°;0.25,2.6,sezione" xmin=-2.8 xmax=2.0 ymin=-.9 ymax=4.4 titolo="Der waagerechte Pfeil stellt die für den Volumenstrom maßgebliche Normalkomponente dar."}
:::

## Kontinuität

:::teorema{#continuita titolo="Massenerhaltung"}
Man betrachtet die Flüssigkeit, die in der Rohrstrecke zwischen zwei Abschnitten enthalten ist. Über einen Zeitabschnitt ändert sich seine Masse durch die Masse, die eintritt, minus die Masse, die geht. Im stetigen Fluss bleibt die Masse in der Dehnung gleich. Wenn das Rohr keine Verluste (Löschungen) und keine Äste hat, entspricht die Masse, die in eine Sekunde eingeht, also der Masse, die geht, also sind die beiden Massendurchsätze gleich. Da $\dot m=\rho Q=\rho Av$, hat es
$$
\rho_1 A_1 v_1=\rho_2A_2v_2,
$$
wobei die Unterschriften 1 und 2 die beiden Abschnitte kennzeichnen.

Eine Flüssigkeit ist **unkompressibel**, wenn sich ihre Dichte nicht ändert; Flüssigkeiten werden als unkompressibel behandelt. Für eine unkompressible Flüssigkeit $\rho_1=\rho_2$ wird die Dichte so abgebrochen und der Volumenstrom auch erhalten:
$$
A_1v_1=A_2v_2.
$$
Ist der Schnitt kleiner, ist die mittlere Geschwindigkeit daher größer. Ein Kreisabschnitt des Radius $r$ hat Fläche $A=\pi r^2$. Die Halbierung des Radius macht die Fläche $\pi\left(\dfrac r2\right)^2=\dfrac{\pi r^2}{4}$, ein Viertel. Bei gleicher Durchflussrate vervierfacht sich die mittlere Geschwindigkeit. Die Dichte eines Gases kann sich dagegen von einem Abschnitt zum anderen ändern; in diesem Fall beschränkt die Beziehung den Massenstrom und die Volumendurchsatzrate.

Bei einem **Zweige** (oder Kreuzung) teilt sich ein Rohr in mehrere Äste. Wenn sich die Dehnung nicht ansammelt, entspricht der Eingangsmassendurchsatz der Summe der ausgehenden Massenstromraten. Mit derselben inkompressiblen Flüssigkeit in allen Branchen werden Volumendurchsatzraten direkt addiert, z.B. $Q_1=Q_2+Q_3$ mit einem eingehenden und zwei ausgehenden Branchen. Kontinuität setzt nur die Summe der ausgehenden Durchflussraten fest. Wie sich der Durchfluss zwischen den Zweigen teilt, hängt von den Drücken und vom Widerstand ab, den jedes Rohr dem Fluss bietet.
:::

:::esempio{titolo="Eine Verzweigung"}
Der Eingangsstrom beträgt $10\,\mathrm{L/s}$ und die Abflussrichtung 2 entlädt $6\,\mathrm{L/s}$. Da es keine Ansammlung gibt, erhält der dritte Zweig $(10-6)\,\mathrm{L/s}=4\,\mathrm{L/s}$, das heißt $0{,}004\,\mathrm{m^3/s}$. Wenn sein senkrechter Abschnitt zum Bewegung $0{,}002\,\mathrm{m^2}$ beträgt, ist die mittlere Geschwindigkeit im Zweig 3
$$
v_3=\frac{Q_3}{A_3}=\frac{0{,}004}{0{,}002}\,\mathrm{m/s}=2\,\mathrm{m/s}.
$$
Die Geschwindigkeiten in den Zweigen 2 und 3 können unterschiedlich sein, da die Berechnung nur die Daten für den Zweig 3 verwendet.

::grafico{assi=0 vettori="-3,0,-.4,0,10;.2,.3,2.7,1.4,6;.2,-.3,2.4,-1.3,4" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-2 ymax=2.5 titolo="Die Volumenströme an den Pfeilen sind in Litern pro Sekunde angegeben"}
:::

:::esempio{titolo="Die Dichte ändert sich in einer Gasleitung"}
Ein Gas kreuzt ein Rohr ohne Äste bei konstanter Massenstromrate. Im Vorwärtsgang fahren $8\,\mathrm{L/s}$ mit $1{,}20\,\mathrm{kg/m^3}$, dann kommen sie vorbei
$$
\dot m=\rho_1Q_1=(1{,}20\cdot0{,}008)\,\mathrm{kg/s}=0{,}0096\,\mathrm{kg/s}.
$$
Nach unten wird eine Dichte von $0{,}96\,\mathrm{kg/m^3}$ gemessen. Die gleiche Masse pro Sekunde nimmt dann auf
$$
Q_2=\frac{\dot m}{\rho_2}=\frac{0{,}0096}{0{,}96}\,\mathrm{m^3/s}=0{,}010\,\mathrm{m^3/s}=10\,\mathrm{L/s},
$$
Das ist $25\%$ mehr. In einem Rohr mit gleichmäßigem Querschnitt, mit der gleichen Fläche überall, die mittlere Geschwindigkeit um den gleichen Prozentsatz erhöht, weil $v=\dfrac QA$. Allein der Vergleich der Volumenraten deutet auf Gaseindringen hin. Eine erste vervielfacht die Volumenraten durch ihre jeweiligen Dichten. In der Abbildung $\dfrac{\rho_2}{\rho_1}=0{,}8$ Es wird gelesen $\dfrac{Q_2}{Q_1}=1{,}25$.

::grafico{f="1/x" punti=".8,1.25,pieno;1,1,pieno" segmenti=".8,0,.8,1.25;0.54,1.25,.8,1.25" etichette=".80,.13,0,8;.70,1.42,1,25" xmin=.54 xmax=1.31 ymin=0 ymax=2.15 nomi="ρ₂/ρ₁,Q₂/Q₁" titolo="Bei konstantem Massenstrom steigt der Volumenstrom mit abnehmender Dichte."}
:::

## Bernoulli-Gleichung

:::teorema{#bernoulli titolo="Energie entlang einer Stromlinie"}
Im stetigen Fluss folgen alle flüssigen Teilchen, die durch denselben Punkt gelangen, demselben Pfad, der als **streamline** bezeichnet wird. Eine Flüssigkeit ist **ideal**, wenn Reibung, innerhalb der Flüssigkeit und mit den Wänden, ist zu vernachlässigen. Die **Druck** $p$ die Kraft, die die Flüssigkeit auf jedem Quadratmeter der Oberfläche ausübt; sie wird in Pascal (Pa) gemessen und $1\,\mathrm{kPa}=1000\,\mathrm{Pa}$. Der Buchstabe $y$ bedeutet **Tasso**, d. h. die Höhe des Punktes über einer als Null gewählten Ebene und $g\simeq9{,}81\,\mathrm{m/s^2}$ ist die Erdbeschleunigung.

Für eine unkompressible ideale Flüssigkeit im Fließband, ohne Pumpen oder Turbinen zwischen zwei Punkten auf der gleichen Strömungslinie,
$$
p_1+\frac12\rho v_1^2+\rho gy_1
=
p_2+\frac12\rho v_2^2+\rho gy_2 .
$$
Jeder Begriff ist eine Energie pro Volumeneinheit, die auf einen Kubikmeter Flüssigkeit bezieht:
- $\dfrac12\rho v^2$ ist die kinetische Energie pro Volumeneinheit, da ein Volumen $V$ Masse $\rho V$ und kinetische Energie $\dfrac12\rho Vv^2$ hat;
- $\rho gy$ ist die Gravitationspotentialenergie pro Volumeneinheit, $mgy=\rho Vgy$ geteilt durch $V$;
- $p$ wird in Pascal und $1\,\mathrm{Pa}=1\,\dfrac{\mathrm N}{\mathrm{m^2}}=1\,\dfrac{\mathrm{N\cdot m}}{\mathrm{m^3}}=1\,\dfrac{\mathrm J}{\mathrm{m^3}}$, ein Joule pro Kubikmeter gemessen.

Um die Gleichung zu erhalten, folgt man einem kleinen Volumen $\Delta V$ Flüssigkeit entlang der Strömung. Beim Eintritt drückt die Flüssigkeit hinter ihr und arbeitet $p_1\Delta V$ darauf. Beim Ausgang drückt das Volumen die nachgeschaltete Flüssigkeit und arbeitet $p_2\Delta V$. Das Netz $(p_1-p_2)\Delta V$ entspricht der Veränderung der kinetischen Energie plus der Veränderung der Gravitationspotentialenergie des Volumens:
$$
(p_1-p_2)\Delta V=\frac12\rho\Delta V\,(v_2^2-v_1^2)+\rho\Delta V\,g(y_2-y_1).
$$
Die Trennung durch $\Delta V$ und das Sammeln auf jeder Seite die Terme für den gleichen Punkt gibt die Gleichung.

Der Druck **absolut** wird im Verhältnis zum Vakuum gemessen. Der **relative Druck** ist der absolute Druck abzüglich des atmosphärischen Drucks, etwa $101\,\mathrm{kPa}$, und das ist der, der ein Manometer liest. Absolute oder Messdrücke können in der Gleichung verwendet werden, sofern sie an beiden Punkten in gleicher Weise verwendet werden, da dann atmosphärischer Druck auf beiden Seiten erscheint und abschaltet.

Aus der Gleichung folgen zwei einfache Fälle:
- bei gleicher Geschwindigkeit senkt eine Erhöhung der Höhe den Druck;
- bei gleicher Höhe senkt eine Geschwindigkeitserhöhung den Druck im Idealmodell.

Das Produkt $\rho g$ wird als **spezifisches Gewicht** bezeichnet. Für Wasser, mit $\rho=1000\,\mathrm{kg/m^3}$ und $g=10\,\mathrm{m/s^2}$, ist es $10\,\mathrm{kPa/m}$, so dass jeder Meter Aufstieg entfernt $10\,\mathrm{kPa}$ vom Druck. Wenn sich Höhe und Geschwindigkeit ändern, werden die beiden Beiträge separat berechnet, jeweils mit seinem Zeichen, und dann hinzugefügt. Eine Pumpe versorgt die Flüssigkeit mit Energie und eine Turbine extrahiert sie, so dass bei jeder Maschine zwischen den beiden Punkten der Satz nicht gilt.
:::

:::esempio{titolo="Terme mit entgegengesetzten Vorzeichen"}
Wasser bewegt sich von Höhe $y_1$ bis $y_1+1\,\mathrm m$. Die Geschwindigkeit sinkt von $6$ auf $2\,\mathrm{m/s}$. Mit $\rho=1000\,\mathrm{kg/m^3}$ und $g=10\,\mathrm{m/s^2}$ sind die beiden Beiträge:
$$
\frac12\rho(v_1^2-v_2^2)=\frac12\cdot1000\cdot(36-4)\,\mathrm{Pa}=16000\,\mathrm{Pa},
$$
$$
\rho g(y_2-y_1)=1000\cdot10\cdot1\,\mathrm{Pa}=10000\,\mathrm{Pa}.
$$
Die Verlangsamung erhöht den Druck um $16000\,\mathrm{Pa}$, während der Anstieg ihn um $10000\,\mathrm{Pa}$ senkt. Daher gilt
$$
p_2-p_1=(16000-10000)\,\mathrm{Pa}=6000\,\mathrm{Pa}.
$$
Da die Nettoänderung positiv ist, kann ein höherer Abschnitt einen höheren Druck haben, wenn die Geschwindigkeitsverringerung groß genug ist.
:::

:::osservazione{titolo="Die Beiträge vor dem Addieren trennen"}
Der erste Abschnitt wird als das Höhendatum genommen, so dass sein Gravitationsbegriff Null ist. Der zweite Abschnitt hat eine Gravitationsbezeichnung von $(1000\cdot10\cdot1)\,\mathrm{Pa}=10\,\mathrm{kPa}$. Die kinetischen Terme sind $\dfrac12\cdot1000\cdot6^2\,\mathrm{Pa}=18\,\mathrm{kPa}$ und $\dfrac12\cdot1000\cdot2^2\,\mathrm{Pa}=2\,\mathrm{kPa}$. Die Druckänderung ist das Gleichgewicht zwischen dem $(18-2)\,\mathrm{kPa}=16\,\mathrm{kPa}$ durch Verlangsamung und dem $10\,\mathrm{kPa}$ für den Anstieg benötigt, wie die drei Balken des Diagramms zeigen. In gleicher Geschwindigkeit würde das Gesetz des Drucks in einer Flüssigkeit in Ruhe (Stevins Gesetz) bleiben, $p_1-p_2=\rho g(y_2-y_1)$. Bei gleichen Drücken an beiden Punkten würde stattdessen die Abnahme des kinetischen Begriffs der Zunahme des Gravitationsbegriffs gleichkommen.

::grafico{assi=0 linee=".22,0 3.8,0" poligoni=".62,0 1.38,0 1.38,16 .62,16;1.62,0 2.38,0 2.38,-10 1.62,-10;2.62,0 3.38,0 3.38,6 2.62,6" etichette=".72,18,+16 kPa;1.72,-12.2,−10 kPa;2.72,8,+6 kPa;.58,-2.5,velocità;1.76,2.6,quota;2.64,-2.5,Saldo" xmin=.1 xmax=3.85 ymin=-14.5 ymax=21 titolo="Die Verlangsamung und der Höhengewinn tragen mit entgegengesetzten Vorzeichen zur Druckänderung bei."}
:::

:::esempio{titolo="Zwei Druckmessstellen im Vergleich"}
Eine **Druckdose** ist ein Loch, das mit einem Manometer verbunden ist. Ein Seitenhahn, spült mit der Wand, misst den **statischen Druck** $p$, d.h. den Druck der bewegten Flüssigkeit. Ein kleines Rohr, das dem entgegenkommenden Fluss zugewandt ist, bringt die Flüssigkeit zum Ruhen an ihrer Öffnung, am **Stagnation** Punkt, wo der Druck $p_0$ ist.

In einer geraden Durchflussrate, wo die Stromlinien fast parallel sind, gibt der Seitenhahn den statischen Druck am Probenpunkt in der gleichen Höhe. Wenn Verluste zwischen diesem Punkt und dem Stagnation Punkt vernachlässigbar sind, Bernoullis Gleichung mit der letzten Geschwindigkeit Null und gleiche Höhen ergibt
$$
p_0-p=\frac12\rho v^2.
$$
Für Wasser mit Dichte $1000\,\mathrm{kg/m^3}$ und einem Unterschied von $8\,\mathrm{kPa}$,
$$
v=\sqrt{\frac{2(p_0-p)}{\rho}}=\sqrt{\frac{2\cdot8000}{1000}}\,\mathrm{m/s}=4\,\mathrm{m/s}.
$$
Die Ermittlung der Durchflussmenge erfordert auch den Bereich des Abschnitts und die mittlere Geschwindigkeit, die unterschiedlich sein kann. Bei laminarem Fluss in einem Rohr beispielsweise ist die Geschwindigkeit in der Mitte doppelt so hoch wie der Mittelwert.
:::

## Venturi-Effekt

:::osservazione{#venturi titolo="Engstellen und Druck"}
Ein **Venturi-Rohr** ist ein Schlauch mit einem Engpass, genannt **Gola**. Man betrachtet ein horizontales Rohr, das eine ideale, unkompressible Flüssigkeit trägt. Am Hals ist der Bereich kleiner, so dass durch Kontinuität die Geschwindigkeit größer ist. Die Höhen sind gleich, so dass durch Bernoullis Gleichung der Druck am Hals niedriger ist. Aus Kontinuität $A_1v_1=A_2v_2$ erhält man $v_2=\dfrac{A_1}{A_2}v_1$. $p_1-p_2=\dfrac12\rho\left(v_2^2-v_1^2\right)$ und die Faktorisierung $v_1^2$ ergibt
$$
p_1-p_2=\frac12\rho v_1^2\left[\left(\frac{A_1}{A_2}\right)^2-1\right].
$$
Wenn die Bereiche fixiert sind, ist der Druckabfall $p_1-p_2$ proportional zum Quadrat der Einlassgeschwindigkeit; wenn sich beispielsweise $v_1$ verdoppelt, wird der Tropfen viermal so groß. Umgekehrt findet man aus der Druckdifferenz und dem Flächenverhältnis $v_1^2$, dann $v_1$ durch eine Quadratwurzel und schließlich den Durchfluss $Q=A_1v_1$.

Über den Hals hinaus weitet sich das Rohr wieder, die Geschwindigkeit sinkt und der statische Druck steigt; der Druck soll **wiedergefunden sein**. In einem realen flüssigen Teil der mechanischen Energie wird durch Reibung (**Dissipation**) in Wärme umgewandelt, so dass der zurückgewonnene Druck niedriger ist, als das ideale Modell vorhersagt. Zwei Geschwindigkeiten zu vergleichen reicht nicht aus, um zu entscheiden, welcher Druck größer ist, wenn:
- die Höhen der Punkte unterscheiden sich;
- zwischen den beiden Punkten eine Maschine, wie eine Pumpe, vorhanden ist;
- die Punkte liegen auf Stromlinien mit verschiedenen Energien.
:::

:::esempio{titolo="Volumenstrom aus einer Druckdifferenz"}
In einem idealen horizontalen Venturi ist der Einlassbereich doppelt so groß wie der Halsbereich, so dass $\dfrac{A_1}{A_2}=2$ und die Formel ergibt
$$
p_1-p_2=\frac12\rho v_1^2\left(2^2-1\right)=\frac32\rho v_1^2.
$$
Für Wasser mit Dichte $1000\,\mathrm{kg/m^3}$ und $p_1-p_2=6000\,\mathrm{Pa}$ ist die Quadrateinlassgeschwindigkeit
$$
v_1^2=\frac{2\cdot6000}{1000\cdot3}\,\mathrm{m^2/s^2}=4\,\mathrm{m^2/s^2}.
$$
So $v_1=2\,\mathrm{m/s}$ und, da der Hals hat die Hälfte der Fläche, $v_2=4\,\mathrm{m/s}$. Wenn $A_1=0{,}010\,\mathrm{m^2}$, ist der Durchfluss $Q=A_1v_1=(0{,}010\cdot2)\,\mathrm{m^3/s}=0{,}020\,\mathrm{m^3/s}$.

::grafico{assi=0 linee="-4,1.4 -1,1.4 1,1 4,1;-4,-1.4 -1,-1.4 1,-1 4,-1" vettori="-3.3,0,-1.9,0,v_1;1,0,3.8,0,v_2" xmin=-4.5 xmax=4.7 ymin=-2.2 ymax=2.3 titolo="An der Engstelle ist der Querschnitt halb so groß und die mittlere Geschwindigkeit doppelt so groß"}
:::

:::esempio{titolo="Die Kalibrierung eines Venturi-Rohrs ablesen"}
Die **Tasten** ist die Tabelle, die das Lesen des Instruments, hier der Druckunterschied, mit der gewünschten Größe verbindet. Für die Geometrie im vorherigen Beispiel $\Delta p=\dfrac32\rho v_1^2$, $v_2=2v_1$ und $Q=A_1v_1$.

| $\Delta p$ (kPa) | $v_1$ (m/s) | $v_2$ (m/s) | $Q$ (L/s) |
| ---: | ---: | ---: | ---: |
| 1,5 | 1 | 2 | 10 |
| 6 | 2 | 4 | 20 |
| 13,5 | 3 | 6 | 30 |

Wenn das Lesen von $1{,}5$ zu $6\,\mathrm{kPa}$ der vierfache Unterschied und der Umfang verdoppelt sich, weil $\Delta p$ ist proportional zum Quadrat von $Q$. Ein Messwert von $13{,}5\,\mathrm{kPa}$, neunmal die erste, zeigt eine dreifache Durchflussrate als die erste. Die Parabel auf dem Graphen beginnt am Ursprung, weil im idealen horizontalen Modell, im Ruhezustand die beiden Drücke in der gleichen Höhe gleich sind.

Ein zweiter Vergleich verwendet zwei Druckhähne in gleicher Höhe und in zwei gleich großen Abschnitten, einen vor der Kontraktion und einen über die Ausdehnung hinaus. Im steten Fluss sind die mittleren Geschwindigkeiten in den beiden Abschnitten durch Kontinuität gleich. Ohne Pumpen misst der verbleibende Druckunterschied zwischen den Armaturen daher den Verlust mechanischer Energie pro Volumeneinheit.

::grafico{f=".015*x^2" punti="10,1.5,pieno;20,6,pieno;30,13.5,pieno" segmenti="20,0,20,6;0,6,20,6;30,0,30,13.5;0,13.5,30,13.5" xmin=0 xmax=33 ymin=0 ymax=16.5 nomi="Q (L/s),Δp (kPa)" titolo="Bei festem Querschnitt und fester Dichte ist der Druckunterschied proportional zum Quadrat des Volumenstroms."}
:::

## Das Ausflussgesetz von Torricelli

:::teorema{#torricelli titolo="Ausflussgeschwindigkeit aus einem Behälter"}
Ein offener Behälter, d. h. in Kontakt mit der Luft, entleert aus einem kleinen Tiefenloch $h$ unter der freien Oberfläche der Flüssigkeit, auch **Freier Strohhalm** genannt. Der **Flux** ist der Ausgang der Flüssigkeit aus dem Loch, und der **Getto** ist die frisch ausgetretene Flüssigkeit. Die Annahmen sind:
- die Oberfläche ist viel größer als das Loch und der Pegel fällt langsam, so dass die Oberflächengeschwindigkeit im Vergleich zur Jetgeschwindigkeit vernachlässigbar ist;
- die Oberfläche und der entstehende Strahl sind beide unter atmosphärischem Druck.

Bernoullis Gleichung wird zwischen einem Punkt auf der Oberfläche, mit Geschwindigkeit Null und Höhe $h$ über dem Loch, und einem Punkt im Jet, mit Geschwindigkeit $v$ und Höhe Null angewendet. Der Druck ist gleich und löscht, also bleibt das, was bleibt
$$
\rho gh=\frac12\rho v^2,\qquad v=\sqrt{2gh}.
$$
Unter diesen Annahmen beträgt der Durchfluss $Q=Av$, wobei $A$ das **effektive Gebiet** des Jets ist, sein Querschnittsgebiet direkt außerhalb des Lochs. Wenn der Druck an der Oberfläche $p_{\mathrm s}$ vom Druck am Ausgang $p_{\mathrm u}$ abweicht, wird der Begriff $\dfrac{p_{\mathrm s}-p_{\mathrm u}}{\rho}$ in die Waage pro Masseeinheit eingefügt:
$$
\frac{v^2}{2}=gh+\frac{p_{\mathrm s}-p_{\mathrm u}}{\rho}.
$$
Wären die beiden Bereiche vergleichbar, müsste die Oberflächengeschwindigkeit auch in die Bilanz einbezogen werden, die sich aus der Kontinuität $A_{\mathrm s}v_{\mathrm s}=Av$ ergibt.

Mit dem Abfluss des Tanks sinkt die Höhe und die Tiefe des Lochs sinkt. Daraus folgt, dass Geschwindigkeit und Durchfluss abnimmt. Die Verwendung des gesamten Anfangsstromes gibt zu viel Volumen in einer bestimmten Zeit, oder zu kurz eine Zeit, in der ein bestimmtes Volumen verlassen kann. In der Praxis verengt sich der Strahl kurz nach dem Verlassen (**Kontraktion** des Jets) und Reibung löst Energie ab. Aus diesen Gründen ist der Durchfluss weniger als das Produkt der idealen Geschwindigkeit und geometrischen Bereich des Lochs; man verwendet dann den effektiven Bereich oder einen **Ausflussbeiwerte**, eine Zahl weniger als 1, die den idealen Durchfluss multipliziert.
:::

:::esempio{titolo="Änderung der Tiefe"}
Mit $g=10\,\mathrm{m/s^2}$, Tiefe $0{,}80\,\mathrm m$ ist das ideale Geschwindigkeitsbetrag gültig
$$
v=\sqrt{2\cdot10\cdot0{,}80}\,\mathrm{m/s}=\sqrt{16}\,\mathrm{m/s}=4\,\mathrm{m/s}.
$$
Wenn die Ebene fällt, so dass das Loch in Tiefe $0{,}20\,\mathrm m$, die Tiefe wird ein Viertel. Die Geschwindigkeit wird $\sqrt{2\cdot10\cdot0{,}20}\,\mathrm{m/s}=\sqrt4\,\mathrm{m/s}=2\,\mathrm{m/s}$, das heißt die Hälfte, weil $\sqrt{\dfrac14}=\dfrac12$. Bei festem Auslassbereich ist der Volumenstrom auch halbiert. Die Geschwindigkeit ist proportional zur Quadratwurzel der Tiefe, so dass der Graph eine Kurve ist, die immer langsamer steigt.

::grafico{f="sqrt(20*x)" punti=".2,2,pieno;0.8,4,pieno" xmin=0 xmax=1 ymin=0 ymax=5 nomi="h (m),v (m/s)" titolo="Im idealen Modell bestimmt die Tiefe die Ausflussgeschwindigkeit"}
:::

:::esempio{titolo="Ein geschlossener Behälter entleert sich ins Freie"}
In einem geschlossenen Behälter kann das Gas über der Flüssigkeit einen Druck $p_{\mathrm s}$ haben, der sich vom atmosphärischen Druck $p_{\mathrm u}$ unterscheidet, der auf den Strahl wirkt. Wenn die freie Oberfläche viel breiter ist als das Loch, gibt das Gleichgewicht multipliziert mit zwei
$$
v^2=2gh+\frac{2(p_{\mathrm s}-p_{\mathrm u})}{\rho}.
$$
Für Wasser mit $\rho=1000\,\mathrm{kg/m^3}$, $h=0{,}45\,\mathrm m$ und $g=10\,\mathrm{m/s^2}$ bei gleichen Drücken ist es $v^2=(2\cdot10\cdot0{,}45)\,\mathrm{m^2/s^2}=9\,\mathrm{m^2/s^2}$, so dass die Absatz $3\,\mathrm{m/s}$. Ein Überdruck von $3500\,\mathrm{Pa}$ an der Oberfläche, ein Druck $3500\,\mathrm{Pa}$ darüber am Ausgang, fügt $\dfrac{2\cdot3500}{1000}\,\mathrm{m^2/s^2}=7\,\mathrm{m^2/s^2}$ zu dem $9\,\mathrm{m^2/s^2}$ durch die Tiefe zur Verfügung gestellt. In allen $v^2=16\,\mathrm{m^2/s^2}$, und die Geschwindigkeit steigt auf $4\,\mathrm{m/s}$. Wenn der Druck an der Oberfläche niedriger als am Ausgang wäre, wäre sein Beitrag negativ. Die Flüssigkeit fließt durch das Loch in diese Richtung nur, wenn der berechnete Wert von $v^2$ positiv ist.

::grafico{assi=0 linee="-2,0 -2,3.6 1.5,3.6 1.5,.8;-2,0 1.5,0 1.5,.42;-2,2.37 1.5,2.37" poligoni="-2,0 1.5,0 1.5,2.37 -2,2.37" segmenti="1.5,2.37,2.12,2.37;1.5,.61,2.12,.61;2.06,2.37,2.06,.61" vettori="1.53,.61,3.26,.61,v" etichette="-.40,2.88,pₛ;2.67,1.0,pᵤ;2.19,1.52,h" xmin=-2.3 xmax=3.5 ymin=-.36 ymax=3.91 titolo="Für den Austritt betrachtet man die Tiefe der Öffnung und vergleicht die Drücke an der Oberfläche und am Strahl."}
:::

## Viskosität und reale Strömung

:::osservazione{#viscosita titolo="Strömungswiderstand und laminare Strömung"}
Die **Viskosität** ist die innere Reibung einer Flüssigkeit, so dass zwei benachbarte Schichten, die mit unterschiedlichen Geschwindigkeiten fließen, einander bremsen. **Dynamische Viskosität**$\eta$ (griechischer Buchstabe*eta*) misst den Widerstand gegen relatives Gleiten zwischen den Schichten der Flüssigkeit und wird in paskalischen Sekunden gemessen, $\mathrm{Pa\cdot s}$. Eine Flüssigkeit ist **Newtonian**, wenn ihre Viskosität nicht davon abhängt, wie schnell die Schichten schieben, wie für Wasser, Öl und Luft. Der Abfluss ist **laminar**, wenn sich die Flüssigkeit in geordneten Schichten bewegt, ohne Wirbel, und **turbulent**, wenn sich die Wirbel bilden und die Bewegung unregelmäßig wird.

Man betrachtet eine Newtonsche inkompressible Flüssigkeit in einem laminaren Fließband in einem langen zylindrischen Rohr, lang genug, um das gleiche Geschwindigkeitsprofil in jedem Abschnitt (**voll entwickelt** Strömung) zu haben. Nach diesen Annahmen **Poiseuilles Gesetz** hält,
$$
Q=\frac{\pi r^4\Delta p}{8\eta L},
$$
wobei $r$ der Rohrradius, $L$ seine Länge und $\Delta p$ die Druckdifferenz zwischen seinen Enden ist.

Auch bei konstanter Durchschnittsgeschwindigkeit und Höhe ist ein Druckunterschied erforderlich, da er die Energie liefert, die die Viskosität ableitet und in Wärme verwandelt. Das Geschwindigkeitsprofil entlang der Rohrachse ist eine Parabel, maximal in der Mitte und Null an der Wand, weil die Flüssigkeit an der stationären Wand klebt und nicht darauf rutscht. Die maximale Geschwindigkeit ist doppelt so hoch wie die mittlere Geschwindigkeit über den Abschnitt. Bei festem Druckunterschied wird der Durchfluss durch die Verdoppelung des Radius $2^4=16$ mal größer, wenn der Durchfluss laminar bleibt.

Eine kleine Kugel mit Radius $r$ bewegt sich langsam in einer Newtonschen Flüssigkeit, weit weg von Wänden. Die **Relative Geschwindigkeit** ist die Kugelgeschwindigkeit abzüglich der Geschwindigkeit der Flüssigkeit; zum Beispiel hat eine Kugel mit $0{,}020\,\mathrm{m/s}$ nach rechts in einer Flüssigkeit mit $0{,}005\,\mathrm{m/s}$ nach rechts eine Relativgeschwindigkeit von $0{,}015\,\mathrm{m/s}$ nach rechts. Der Widerstand der Flüssigkeit, genannt **Stokes Drag**, hat eine Größenordnung
$$
F_v=6\pi\eta rv,
$$
$v$ ist die Größe der Relativgeschwindigkeit, und sie zeigt gegenüber der Geschwindigkeit der Kugel relativ zur Flüssigkeit.

Dieses Gesetz erfordert eine sehr kleine Reynolds-Nummer. Die **Reynolds-Zahl** vergleicht die Trägheit der Flüssigkeit mit ihrer Viskosität:
$$
\mathrm{Re}=\frac{\rho vD}{\eta},
$$
bei $D$ der Rohrdurchmesser mit der mittleren Geschwindigkeit oder gegebenenfalls der Kugeldurchmesser. Es ist eine reine Zahl, ohne Einheit. In einem geraden Rohr ist der Durchfluss für Werte von $\mathrm{Re}$ bis etwa $2000$ laminar; bei viel größeren Werten wird er turbulent.

Die **terminale Geschwindigkeit** $v_\ell$ einer fallenden Kugel ist die konstante Geschwindigkeit, die erreicht wird, wenn die Summe der Zug- und Auftriebskraft, die Aufwärtskraft, die dem Gewicht der verdrängten Flüssigkeit entspricht, dem Gewicht entspricht. Von da an ist die resultierende Kraft gleich Null und die Beschleunigung gleich Null. Für eine Sphäre der Dichte $\rho_{\mathrm s}$ und Volumen $\dfrac43\pi r^3$, in einer Flüssigkeit der Dichte $\rho$, die Gleichheit
$$
6\pi\eta rv_\ell=(\rho_{\mathrm s}-\rho)\frac43\pi r^3g
$$
gibt $v_\ell=\dfrac{2(\rho_{\mathrm s}-\rho)gr^2}{9\eta}$. Ein Objekt, das weniger dicht ist als die Flüssigkeit, steigt an, so dass seine Endgeschwindigkeit nach oben und der Zug nach unten ist, gegen den Aufstieg.
:::

:::esempio{titolo="Dasselbe Fluid in einem längeren Rohr"}
Ein Rohr wird durch einen der gleichen Querschnitte und das Dreifache der Länge ersetzt. In Poiseuilles Gesetz $L$ ist im Nenner, so dass der Durchfluss invers proportional zur Länge ist. Bei fester Viskosität und Druckdifferenz sinkt der Durchfluss, wenn der Poiseuille-Durchfluss noch gilt, auf ein Drittel. Die Beibehaltung der alten Durchflussmenge erfordert stattdessen das Dreifache des Druckabfalls. Der Radiuswechsel hätte eine stärkere Wirkung, da der Radius auf die vierte Leistung angehoben wird.

Das Diagramm zeigt das Laminarprofil. Horizontal ist der Abstand von der Achse geteilt durch den Radius $R$ des Rohres, vertikal die Geschwindigkeit geteilt durch die Maximalgeschwindigkeit; der Wert ist 1 auf der Achse und Null an den Wänden.

::grafico{curve="t,1-t^2,-1,1" punti="0,1,pieno;1,0,pieno;-1,0,pieno" xmin=-1.25 xmax=1.25 ymin=-.16 ymax=1.25 nomi="r/R,v/v_max" titolo="Im normierten laminaren Strömungsprofil ist die Geschwindigkeit an den Wänden null"}
:::

:::esempio{titolo="Den Volumenstrom in einem engeren Rohr beibehalten"}
Aus Poiseuilles Gesetz, $\Delta p=\dfrac{8\eta LQ}{\pi r^4}$. Bei fester Durchflussmenge, Viskosität und Länge ist der erforderliche Druckabfall daher proportional zu $\dfrac1{r^4}$. Wenn der neue Radius $0{,}80$ mal so groß ist wie der ursprüngliche, dann ist ein Drucksprung von
$$
\frac{1}{0{,}80^4}=\frac{1}{0{,}4096}\simeq2{,}44
$$
mal den ursprünglichen Wert. Bei demselben Sprung würde der Bruch $0{,}80^4\simeq0{,}41$, d. h. etwa $41\%$ der vorhergehenden Durchflussrate, überschritten. Die Erhöhung der Druckdifferenz zur Aufrechterhaltung der Durchflussrate erhöht die mittlere Geschwindigkeit, weil $v=\dfrac{Q}{\pi r^2}$ proportional zu $\dfrac1{r^2}$ ist. In der Reynolds-Nummer $\dfrac{\rho vD}{\eta}$ ist die Geschwindigkeit proportional zu $\dfrac1{r^2}$ und der Durchmesser $D=2r$ proportional zu $r$, also $\mathrm{Re}$ proportional zu $\dfrac1r$. Da $\dfrac1{0{,}80}=1{,}25$, die Zahl von Reynolds wächst um $25\%$. Bevor man das Gesetz für das neue Rohr verwendet, überprüft man daher, dass die Strömung laminar bleibt.

Zwei Rohrabschnitte sind **in Reihe**, wenn sie nacheinander verbunden sind, so dass die gleiche Durchflussrate durch beide fließt. Ihre Druckabfalle addieren sich. Mit dem gleichen Radius und der gleichen Viskosität ist der Anteil jeder Dehnung am Druckabfall proportional zu ihrer Länge.

::grafico{f="1/x^4" punti=".8,2.441406,pieno;1,1,pieno" segmenti=".8,0,.8,2.441406;.6,2.441406,.8,2.441406" etichette=".80,2.95,2,44" xmin=.6 xmax=1.42 ymin=0 ymax=8.2 nomi="r/r₀,Δp/Δp₀" titolo="Mit abnehmendem Radius steigt der für denselben Volumenstrom nötige Druck rasch an."}
:::
