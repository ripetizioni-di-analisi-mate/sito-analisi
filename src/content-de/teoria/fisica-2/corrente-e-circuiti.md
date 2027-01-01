---
titolo: "Elektrischer Strom und Gleichstromkreise"
sommario: "Stromstärke und Stromdichte, Zusammenhang von Strom und Spannung über das Ohmsche Gesetz und den spezifischen Widerstand, Verlustleistung, Schaltungen mit realen Spannungsquellen, Reihen- und Parallelschaltungen, Kirchhoffsche Regeln sowie Laden und Entladen im RC-Kreis."
---

## Elektrischer Strom und Stromdichte

In diesem Kapitel bestehen die Leiter aus homogenem Metall. Den Widerstand der Verbindungsleitungen vernachlässigen wir. Die Ströme sind stationär, außer im RC-Kreis. Dort ändern sie sich so langsam, dass die Gesetze für stationäre Ströme zu jedem Zeitpunkt anwendbar sind.

:::definizione{#corrente-elettrica titolo="Stromstärke"}
Eine geordnete Ladungsbewegung wird als **elektrischer Strom** bezeichnet. Wenn die Ladung $\Delta q$ einen Querschnitt eines Leiters im Zeitintervall $\Delta t$ durchläuft, beträgt der durchschnittliche Strom $\dfrac{\Delta q}{\Delta t}$; der momentane **current** ist
$$
i(t) = \frac{dq}{dt} ,
$$
und wenn es nicht in der Zeit variiert, wird es durch $I$ bezeichnet. Im Internationalen System wird es in Amperen, $1\,\mathrm{A} = 1\,\mathrm{C/s}$ gemessen. Die konventionelle Richtung des Stroms ist die, in der positive Ladungen sich bewegen; in Metallen sind die Ladungsträger Elektronen, die sich in die entgegengesetzte Richtung bewegen.

Aus der Definition folgt, dass die Ladung, die den Abschnitt zwischen den Momenten $t_1$ und $t_2$ durchquert, $q = \displaystyle\int_{t_1}^{t_2} i(t)\,dt$ ist, d.h. die Fläche unter dem Diagramm $i(t)$. Ein konstanter Strom von $3{,}0\,\mathrm{A}$ transportiert in einer Minute die Ladung $3{,}0 \cdot 60\,\mathrm{C} = 180\,\mathrm{C}$, die der von $\dfrac{180}{1{,}60 \cdot 10^{-19}} \approx 1{,}1 \cdot 10^{21}$ Elektronen entspricht.
:::

:::richiamo{titolo="Fluss eines Vektorfeldes"}
Der Fluss eines Vektorfeldes $\vec{J}$ durch eine $S$-gezielte Fläche $\hat{n}$ ist das gesamte Oberflächenfeld $\displaystyle\iint_S \vec{J} \cdot \hat{n}\,dA$. Auf Oberflächen, Flüssen und Theoretikern von Gauss und Stokes von Analyse 2 wird auf das Thema verwiesen.
:::

:::definizione{#densita-di-corrente titolo="Stromdichte"}
Die **-Stromdichte** $\vec{J}$ ist der Vektor, der an jedem Punkt des Leiters die Bewegungsrichtung der positiven Ladungen und als Größe den Strom pro Einheitsfläche durch eine kleine Fläche senkrecht zu dieser Richtung hat. Der Strom durch einen Querschnitt $S$ ist der Fluss von $\vec{J}$:
$$
I = \iint_S \vec{J} \cdot \hat{n}\,dA .
$$
Wenn $\vec{J}$ gleichförmig und senkrecht zum Querschnitt des Gebiets $A$ ist, verringert sich der Fluss auf $I = J A$. Die Einheit ist $\mathrm{A/m^2}$. Der Strom beschreibt den Leiter als Ganzes, die Stromdichte beschreibt die Bewegung der Ladungen Punkt für Punkt; zum Beispiel hat ein Strom von $2{,}0\,\mathrm{A}$ in einem Draht des Querschnitts $1{,}0\,\mathrm{mm^2}$ die Dichte $J = \dfrac{2{,}0}{1{,}0 \cdot 10^{-6}}\,\mathrm{A/m^2} = 2{,}0 \cdot 10^{6}\,\mathrm{A/m^2}$.
:::

::::teorema{#velocita-di-deriva titolo="Stromdichte und Driftgeschwindigkeit"}
Betrachten wir einen Leiter mit $n$ Ladungsträgern pro Volumeneinheit, jeder mit Ladung $q$, der sich mit Durchschnittsgeschwindigkeit $\vec{v}_d$ bewegt, die **drift speed** genannt wird. Dann gilt
$$
\vec{J} = n q\, \vec{v}_d .
$$
In den Metallen $q = -e$ haben $\vec{J}$ und $\vec{v}_d$ entgegengesetzte Richtungen, und in den Draht des Querschnitts $A$ haben wir $v_d = \dfrac{I}{n e A}$. Die Driftgeschwindigkeit ist sehr gering: in einem Kupferdraht, mit $n = 8{,}5 \cdot 10^{28}\,\mathrm{m^{-3}}$, Querschnitt $1{,}0\,\mathrm{mm^2}$ und Strom $2{,}0\,\mathrm{A}$, ist es
$$
v_d = \frac{2{,}0}{8{,}5 \cdot 10^{28} \cdot 1{,}60 \cdot 10^{-19} \cdot 1{,}0 \cdot 10^{-6}}\,\mathrm{m/s} \approx 1{,}5 \cdot 10^{-4}\,\mathrm{m/s} .
$$
Eine Lampe leuchtet jedoch, sobald der Schalter geschlossen ist, weil sich das elektrische Feld in kürzester Zeit entlang des Drahts niederlässt und fast alle Elektronen des Stromkreises in Bewegung setzt.

::grafico{assi=0 uguale=1 poligoni="3,-1 4.6,-1 4.6,1 3,1" linee="0,1 7,1;0,-1 7,-1;0.35,0 0.343,0.195 0.323,0.383 0.291,0.556 0.247,0.707 0.194,0.831 0.134,0.924 0.068,0.981 0,1 -0.068,0.981 -0.134,0.924 -0.194,0.831 -0.247,0.707 -0.291,0.556 -0.323,0.383 -0.343,0.195 -0.35,0 -0.343,-0.195 -0.323,-0.383 -0.291,-0.556 -0.247,-0.707 -0.194,-0.831 -0.134,-0.924 -0.068,-0.981 0,-1 0.068,-0.981 0.134,-0.924 0.194,-0.831 0.247,-0.707 0.291,-0.556 0.323,-0.383 0.343,-0.195 0.35,0;3.35,0 3.343,0.195 3.323,0.383 3.291,0.556 3.247,0.707 3.194,0.831 3.134,0.924 3.068,0.981 3,1 2.932,0.981 2.866,0.924 2.806,0.831 2.753,0.707 2.709,0.556 2.677,0.383 2.657,0.195 2.65,0 2.657,-0.195 2.677,-0.383 2.709,-0.556 2.753,-0.707 2.806,-0.831 2.866,-0.924 2.932,-0.981 3,-1 3.068,-0.981 3.134,-0.924 3.194,-0.831 3.247,-0.707 3.291,-0.556 3.323,-0.383 3.343,-0.195 3.35,0;4.95,0 4.943,0.195 4.923,0.383 4.891,0.556 4.847,0.707 4.794,0.831 4.734,0.924 4.668,0.981 4.6,1 4.532,0.981 4.466,0.924 4.406,0.831 4.353,0.707 4.309,0.556 4.277,0.383 4.257,0.195 4.25,0 4.257,-0.195 4.277,-0.383 4.309,-0.556 4.353,-0.707 4.406,-0.831 4.466,-0.924 4.532,-0.981 4.6,-1 4.668,-0.981 4.734,-0.924 4.794,-0.831 4.847,-0.707 4.891,-0.556 4.923,-0.383 4.943,-0.195 4.95,0" punti="0.9,0.5,pieno;1.6,-0.4,pieno;2.3,0.3,pieno;3.5,-0.5,pieno;3.8,0.45,pieno;4.2,-0.1,pieno;5.3,0.55,pieno;5.9,-0.45,pieno;6.5,0.2,pieno;1.2,-0.7,pieno;2.6,-0.6,pieno" vettori="5.2,-1.6,6.8,-1.6" segmenti="3,-1.25,3,-1.75;4.6,-1.25,4.6,-1.75;3,-1.5,4.6,-1.5" etichette="2.6,1.35,dA" xmin=-0.6 xmax=7.6 ymin=-2.4 ymax=1.8 titolo="In der Zeit $dt$ durchqueren die Ladungsträger im farbigen Zylinder den Querschnitt $dA$. Der Zylinder hat die Länge $v_d\,dt$. Der Pfeil zeigt die Richtung der Driftgeschwindigkeit $\vec{v}_d$"}

:::dimostrazione
Ein Oberflächenelement von $dA$ ist senkrecht zu $\vec{v}_d$ zu betrachten. Im Laufe der Zeit $dt$ geht jeder Träger um $v_d\,dt$, dann durchqueren $dA$ Träger im Basiszylinder $dA$ und Höhe $v_d\,dt$. Der Zylinder hat das Volumen $v_d\,dt\,dA$ und enthält $n\,v_d\,dt\,dA$ Träger, so dass die Ladung $dA$ durchquert $dq = n q\, v_d\,dt\,dA$. Indem Sie teilen Sie sich auf $dt$ und $dA$ Sie erhalten das Formular $|\vec{J}| = n\,|q|\,v_d$. Wenn $q > 0$ der Strom $\vec{v}_d$ hat, wenn $q < 0$ die entgegengesetzte Richtung hat; in beiden Fällen $\vec{J} = n q\, \vec{v}_d$.
:::
::::

:::osservazione{#corrente-stazionaria titolo="Stationärer Strom und Lagerort"}
Im steady state ändert sich die Ladungsverteilung nicht in der Zeit, daher tritt so viel Ladung in jede Region des Leiters ein wie sie verlässt. Durch **Konservation der Ladung** ist der Fluss von $\vec{J}$ durch jede geschlossene Fläche gleich Null:
$$
\oiint \vec{J} \cdot \hat{n}\,dA = 0 .
$$
Daraus folgt, dass in einem Draht ohne Äste der Strom in jedem Querschnitt gleich ist, auch wenn sich der Querschnitt ändert; wo der Draht verengt, steigt die Stromdichte und die Driftgeschwindigkeit. Durch das Divergenztheorem entspricht die Beziehung der lokalen Form $\nabla \cdot \vec{J} = 0$.
:::

## Ohmsches Gesetz und Widerstand

:::definizione{#resistenza titolo="Elektrischer Widerstand"}
Betrachten Sie einen Leiter mit zwei Enden $A$ und $B$, die der Strom $I$, die bei $A$ und Blätter bei $B$, und $\Delta V = V_A - V_B$. Die **Resistenz** des Betriebsinhabers ist
$$
R = \frac{\Delta V}{I} ,
$$
und es wird in Ohm, $1\,\Omega = 1\,\mathrm{V/A}$ gemessen. Bei Leitern geht der Strom von dem Punkt bei höherem Potential bis zum Punkt bei geringerem Potential, also $R > 0$. Eine Komponente, die für einen bekannten Widerstand ausgelegt ist, heißt **Resistore**.
:::

:::teorema{#legge-di-ohm titolo="Gesetz von Ohm"}
Dies ist ein experimentelles Gesetz: für einen metallischen Leiter bei konstanter Temperatur ist der Strom proportional zum angewandten Potentialdifferenz,
$$
\Delta V = R\, I ,
$$
mit $R$ unabhängig von $\Delta V$ und $I$. Die Leiter, die das Gesetz erfüllen, werden **ohmisch** genannt, und ihre charakteristische Kurve, der Graph von $I$ in Funktion von $\Delta V$, ist eine gerade Linie durch den Ursprung mit Steigung $\dfrac{1}{R}$. Das Gesetz ermöglicht es, eine der drei Mengen zu erhalten, wenn die beiden anderen bekannt sind: ein $20\,\Omega$ Widerstand, der mit $12\,\mathrm{V}$ verbunden ist, trägt $I = \dfrac{12}{20}\,\mathrm{A} = 0{,}60\,\mathrm{A}$.

::grafico{f="x/2;x/4" xmin=-0.6 xmax=10.6 ymin=-0.6 ymax=5.8 nomi="ΔV,I" legenda="R_1 = 2\,\Omega;R_2 = 4\,\Omega" titolo="Kennlinien zweier ohmscher Widerstände mit $\Delta V$ in Volt und $I$ in Ampere. Die Geraden gehen durch den Ursprung und haben die Steigung $\dfrac{1}{R}$. Bei gleicher Spannung fließt durch den kleineren Widerstand ein größerer Strom"}

:::

:::attenzione{#componenti-non-ohmici}
Das Verhältnis $\dfrac{\Delta V}{I}$ kann für jede Komponente berechnet werden, aber Ohm's Gesetz hält nur, wenn das Verhältnis konstant ist. Eine Halbleiterdiode ist ein *nicht* ohmisches Element: Bei der in einer Richtung aufgebrachten Spannung wird ein vernachlässigbarer Strom durchquert, im anderen Fall wächst der Strom sehr schnell mit der Spannung, und seine charakteristische Kurve ist keine Gerade.
:::

:::teorema{#legge-di-ohm-locale titolo="Gesetz von Ohm in lokaler Form"}
Dies ist ein experimentelles Gesetz: in einem ohmschen homogenen Material ist die Stromdichte proportional zum elektrischen Feld,
$$
\vec{E} = \rho\, \vec{J} ,
$$
wobei $\rho$ der **spezifische Widerstand** des Materials ist; in diesem Thema $\rho$ steht immer für den spezifischen Widerstand, da die Volumenladungsdichte nicht erscheint. Der spezifische Widerstand wird in $\Omega \cdot \mathrm{m}$ gemessen und seine reziproke $\sigma = \dfrac{1}{\rho}$ wird Leitfähigkeit genannt. Widerstand ist eine Eigenschaft des einzelnen Objekts, Widerstand eine Eigenschaft des Materials. Das Gesetz gibt dem elektrischen Feld innerhalb eines Drahtes, der Strom trägt: in Kupfer, mit $\rho = 1{,}7 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ und $J = 2{,}0 \cdot 10^{6}\,\mathrm{A/m^2}$, haben wir $E = 0{,}034\,\mathrm{V/m}$. Das Feld unterscheidet sich von Null, da der Leiter *nicht* im elektrostatischen Gleichgewicht ist; für die Leiter im Gleichgewicht wird auf das Thema über Leiter, Kondensatoren und dielektrisch verwiesen.
:::

::::teorema{#resistenza-di-un-filo titolo="Widerstand eines Drahtes"}
Betrachten Sie einen homogenen zylindrischen Leiter der Länge $\ell$, Querschnittsfläche $A$ und dem spezifischen Widerstand $\rho$, der einen gleichmäßigen Strom mit gleichmäßiger Dichte parallel zur Achse trägt. Dann gilt
$$
R = \rho\, \frac{\ell}{A} .
$$
Der Widerstand ist proportional zur Länge und umgekehrt proportional zum Querschnittsbereich. Ein $10\,\mathrm{m}$ langer Kupferdraht mit $1{,}0\,\mathrm{mm^2}$ Querschnitt hat $R = 1{,}7 \cdot 10^{-8} \cdot \dfrac{10}{1{,}0 \cdot 10^{-6}}\,\Omega = 0{,}17\,\Omega$, eine vernachlässigbare Festigkeit im Vergleich zu fast allen Geräten, die er versorgt.

:::dimostrazione
Die Stromdichte ist gleichmäßig und senkrecht zum Querschnitt, daher $J = \dfrac{I}{A}$. Durch **Ohm's Gesetz in lokaler Form** ist das elektrische Feld gleichförmig, parallel zur Achse und von der Magnitude $E = \rho J = \dfrac{\rho I}{A}$. Der potentielle Unterschied zwischen den Enden ist die Linie Integral des Feldes entlang der Achse, und für ein homogenes Feld parallel zum Pfad ist es
$$
\Delta V = \int_0^{\ell} E\,dx = E\,\ell = \frac{\rho\,\ell}{A}\, I .
$$
Daher gilt $R = \dfrac{\Delta V}{I} = \rho\,\dfrac{\ell}{A}$.
:::
::::

## Spezifischer Widerstand und Temperatur

:::osservazione{#valori-resistivita titolo="Leiter und Isolatoren"}
Der spezifische Widerstand unterscheidet Materialien durch ihre Fähigkeit, zu leiten. A $20\,^\circ\mathrm{C}$ Metalle haben kleine spezifischer Widerstand: etwa $1{,}7 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ Kupfer, $2{,}8 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ Aluminium, $5{,}6 \cdot 10^{-8}\,\Omega \cdot \mathrm{m}$ Wolfram. Legierungen wie Nichrom erreichen etwa $1{,}1 \cdot 10^{-6}\,\Omega \cdot \mathrm{m}$ und werden deshalb in den Heizelementen von Öfen und Heizern eingesetzt. Isolatoren wie Glas haben spezifische Widerstände der Größenordnung $10^{10}$-$10^{14}\,\Omega \cdot \mathrm{m}$, Halbleiter hingegen haben Zwischenwerte, die stark von Temperatur und Verunreinigungen abhängen.
:::

:::teorema{#resistivita-e-temperatura titolo="Abhängigkeit von der Temperatur"}
Dies ist ein empirisches Gesetz: in einem begrenzten Temperaturbereich um $T_0$ wächst der Widerstand eines Metalls linear mit der Temperatur,
$$
\rho(T) = \rho_0 \left[ 1 + \alpha\,(T - T_0) \right] ,
$$
wobei $\rho_0$ der Widerstand bei $T_0$ und $\alpha$ der **Temperaturkoeffizient** ist, der in $\mathrm{K^{-1}}$ gemessen wird und für reine Metalle einige Tausendstel beträgt. Die Vernachlässigung der thermischen Ausdehnung, die $\ell$ und $A$ in einem viel kleineren Ausmaß ändert, folgt der Widerstand eines Drahtes dem gleichen Gesetz, $R(T) = R_0 \left[ 1 + \alpha\,(T - T_0) \right]$. Widerstandsthermometer basieren auf dieser Eigenschaft. Eine Kupferwaage, mit $\alpha = 3{,}9 \cdot 10^{-3}\,\mathrm{K^{-1}}$, die bei $20\,^\circ\mathrm{C}$ hat $R_0 = 10{,}0\,\Omega$, bei $80\,^\circ\mathrm{C}$ hat $R = 10{,}0 \cdot (1 + 3{,}9 \cdot 10^{-3} \cdot 60)\,\Omega \approx 12{,}3\,\Omega$. Kohlenstoff und Halbleiter haben $\alpha < 0$, das heißt, ihr Widerstand verringert sich, wenn die Temperatur steigt.
:::

:::osservazione{#modello-microscopico titolo="Mikromikroskopisches Leitungsmodell"}
Im Drude-Modell werden die leitenden Elektronen durch das Feld beschleunigt, mit einer Beschleunigung von $\dfrac{eE}{m_e}$, und bei jeder Kollision mit dem Gitter verlieren sie die erreichte Geschwindigkeit. Wenn $t_c$ die mittlere Zeit zwischen zwei Kollisionen ist, beträgt die Driftgeschwindigkeit $v_d = \dfrac{eE}{m_e}\,t_c$, und durch die Beziehung zwischen Stromdichte und Driftgeschwindigkeit
$$
J = n e\, v_d = \frac{n e^2 t_c}{m_e}\, E
\quad\Longrightarrow\quad
\rho = \frac{m_e}{n e^2 t_c} .
$$
Das Modell erklärt das Gesetz von Ohm, da $J$ sich als proportional zu $E$ erweist und erklärt die Zunahme des Widerstandes bei der Temperatur: die Gitterschwingungen werden größer, die Kollisionen häufiger und $t_c$ sinkt.
:::

## Leistung und Joulesche Wärme

::::teorema{#potenza-elettrica titolo="Von einem Bauteil aufgenommene Leistung"}
Betrachten Sie eine Komponente mit zwei Enden $A$ und $B$, die die konstante Strom $I$, die bei $A$ und Blätter bei $B$, und lassen $\Delta V = V_A - V_B$. Die Energie, die das Bauteil aus dem elektrischen Feld erhält, ist
$$
P = \Delta V\, I .
$$
In diesem Thema Arbeit wird durch $W$, weil der Buchstabe $L$ ist für Induktivität vorbehalten. Wenn $P > 0$ die Komponente Energie absorbiert, wie ein Widerstand oder eine Batterie geladen wird; wenn $P < 0$ liefert sie Energie, wie eine Quelle, die einen Stromkreis liefert. Ein Motor mit $12\,\mathrm{V}$ und $2{,}0\,\mathrm{A}$-Pfad ist an $24\,\mathrm{W}$ angeschlossen.

:::dimostrazione
In der Zeit $dt$ bei $A$ tritt die Ladung $dq = I\,dt$ ein und eine gleiche Ladung verlässt von $B$, weil der Strom konstant ist. Das Nettoergebnis ist der Transport der Ladung $dq$ vom Potential $V_A$ zum Potential $V_B$, bei dem das elektrische Feld gleich der Abnahme der potenziellen Energie arbeitet,
$$
dW = dq\,(V_A - V_B) = \Delta V\, I\, dt .
$$
Die durch $dt$ geteilte Leistung ergibt $P = \dfrac{dW}{dt} = \Delta V\, I$.
:::
::::

:::teorema{#effetto-joule titolo="Joulesche Wärme"}
In einem Widerstand von $R$, der die Strom $I$ trägt, wird die aus dem elektrischen Feld empfangene Energie in innere Energie des Leiters umgewandelt, der sich erwärmt, und die abgeführte Leistung ist
$$
P = R I^2 = \frac{\Delta V^2}{R} .
$$
Die beiden Ausdrücke folgen aus der absorbierten Leistung $P = \Delta V\, I$ durch Ersatz $\Delta V = RI$ oder $I = \dfrac{\Delta V}{R}$. Bei eingestelltem Strom wächst die Leistung mit $R$, bei fixierter Spannung mit $R$ ab. Ein Wasserkocher von $2{,}0\,\mathrm{kW}$ ist $230\,\mathrm{V}$ angetrieben und hat $I = \dfrac{2000}{230}\,\mathrm{A} \approx 8{,}7\,\mathrm{A}$ und $R = \dfrac{230^2}{2000}\,\Omega \approx 26\,\Omega$ Widerstand; in drei Minuten verbraucht er $2{,}0\,\mathrm{kW} \cdot 0{,}050\,\mathrm{h} = 0{,}10\,\mathrm{kWh}$, d.h. $3{,}6 \cdot 10^5\,\mathrm{J}$.
:::

## Spannungsquellen und elektromotorische Kraft

:::richiamo{titolo="Elektrostatische Feldkreisung"}
Das elektrostatische Feld ist konservativ: entlang jeder geschlossenen Kurve $\gamma$ haben wir $\displaystyle\oint_\gamma \vec{E} \cdot d\vec{\ell} = 0$ und der potentielle Unterschied zwischen zwei Punkten hängt nicht vom Pfad ab. Siehe das Thema über das elektrische Potential und die elektrostatische Energie, und für Linienintegratoren das Thema über Kurven und Linienintegratoren in Mathematische Analyse 2.
:::

:::definizione{#forza-elettromotrice titolo="Elektromotorische Kraft"}
Durch das zurückgerufene Ergebnis bei der Zirkulation arbeitet das elektrostatische Feld Nullarbeit an einer Ladung, die um einen geschlossenen Stromkreis geht, während Widerstände Energie ableiten. Um einen Strom zu erhalten, ist daher eine **Quelle** erforderlich, bei der Kräfte nicht-elektrostatischer Natur (chemischer in einer Batterie, magnetischer in einem Dynamo) die positiven Ladungen vom negativen Terminal zum positiven Terminal gegen das elektrostatische Feld schieben. Wenn diese Kräfte die Arbeit $W$ auf einer Ladung $q$ über die Quelle tun, ist die **Elektromotorkraft**
$$
\mathcal{E} = \frac{W}{q} ,
$$
und es wird in Volt gemessen. $\mathcal{E}$ ist trotz seines Namens ein Werk pro Stückladung; $1{,}5\,\mathrm{V}$ Batterie liefert $1{,}5\,\mathrm{J}$ an jedes Coulomb, das es durchquert. Ein Generator wird als **ideal** bezeichnet, wenn der Potentialdifferenz zwischen seinen Polen $\mathcal{E}$ wert ist, unabhängig von der Strommenge.
:::

::::teorema{#generatore-reale titolo="Realer Generator und interner Widerstand"}
Ein echter Generator wird als idealer elektromotorischer Kraftgenerator bezeichnet $\mathcal{E}$ Serien mit einem **Innenwiderstand** $r$. Wenn es einen externen Widerstand von $R$ liefert, sind der Strom und die Klemmspannung
$$
I = \frac{\mathcal{E}}{R + r} ,
\qquad
\Delta V = \mathcal{E} - r I = \frac{R}{R + r}\,\mathcal{E} .
$$
Die Klemmspannung ist kleiner als $\mathcal{E}$, wenn die Quelle Strom liefert, und fällt mit $\mathcal{E}$ im offenen Stromkreis, wenn $I = 0$; mit den Klemmen durch einen Draht mit einem geringfügigen Widerstand angeschlossen ist der Strom der Kurzschlussstrom, $\dfrac{\mathcal{E}}{r}$. Eine Batterie mit $\mathcal{E} = 9{,}0\,\mathrm{V}$ und $r = 0{,}50\,\Omega$, die mit $R = 4{,}0\,\Omega$ verbunden ist, gibt $I = 2{,}0\,\mathrm{A}$ mit $\Delta V = 8{,}0\,\mathrm{V}$ an die Klemmen.

::grafico{assi=0 uguale=1 linee="0,0 0,1.41;0,1.59 0,3;-0.36,1.59 0.36,1.59;-0.19,1.41 0.19,1.41;0,3 0.5,3;0.5,3 1,3 1.083,3.17 1.25,2.83 1.417,3.17 1.583,2.83 1.75,3.17 1.917,2.83 2,3 2.5,3;2.5,3 5.5,3;5.5,3 5.5,2 5.67,1.917 5.33,1.75 5.67,1.583 5.33,1.417 5.67,1.25 5.33,1.083 5.5,1 5.5,0;5.5,0 0,0" vettori="4,3.35,5,3.35" punti="3.4,3,pieno,A;3.4,0,pieno,B" segmenti="-1.2,-0.45,2.9,-0.45;2.9,-0.45,2.9,3.8;2.9,3.8,-1.2,3.8;-1.2,3.8,-1.2,-0.45" etichette="0.45,1.69,+;0.45,1.09,−;-0.65,1.43,ℰ;1.28,3.38,r;5.8,1.43,R;4.38,3.57,I;3.55,1.4,ΔV" xmin=-1.6 xmax=6.6 ymin=-0.8 ymax=4.2 titolo="Reale Spannungsquelle (gestrichelter Rahmen) mit elektromotorischer Kraft $\mathcal{E}$ in Reihe mit dem Innenwiderstand $r$. Zwischen den Klemmen $A$ und $B$ liegt die Spannung $\Delta V = \mathcal{E} - rI$"}

:::dimostrazione
Im steady-state ist der Strom der gleiche während der Schaltung, die keine Zweige hat. In der Zeit $dt$ wirkt die ideale Quelle auf die Ladung $I\,dt$ und verrichtet die Arbeit $\mathcal{E} I\,dt$, während durch den **Joule-Effekt** die beiden Widerstände die Energie $(R + r)\, I^2\,dt$ ableiten. Das elektrostatische Feld arbeitet entlang des geschlossenen Stromkreises ohne Kraft und die Energie des Systems ändert sich nicht, daher
$$
\mathcal{E} I = R I^2 + r I^2
\quad\Longrightarrow\quad
I = \frac{\mathcal{E}}{R + r} .
$$
Die Klemmspannung ist die Spannung über $R$, d.h. $\Delta V = R I = \mathcal{E} - r I$.
:::
::::

::::teorema{#massimo-trasferimento-di-potenza titolo="Maximale Übertragung der Leistung"}
Betrachten Sie eine reale Quelle mit festem $\mathcal{E}$ und $r$, verbunden mit einem Widerstand von variablem Widerstand $R$. Die Leistung löste sich im Jahre $R$ auf,
$$
P(R) = \frac{\mathcal{E}^2 R}{(R + r)^2} ,
$$
ist maximal für $R = r$ und entspricht $P_{\max} = \dfrac{\mathcal{E}^2}{4 r}$. In diesem Zustand ist der Wirkungsgrad, das Verhältnis der Leistung in $R$ zur Leistung $\mathcal{E} I$ von der Quelle geliefert, $\dfrac{R}{R + r} = \dfrac{1}{2}$. Der Zustand $R = r$ wird gesucht, wenn die Leistung auf der Last, wie zwischen einem Verstärker und einem Lautsprecher, die Energieverteilung der Effizienz, und man arbeitet mit $R$ viel größer als $r$. Mit $\mathcal{E} = 12\,\mathrm{V}$ und $r = 2{,}0\,\Omega$ ist die maximale Leistung $\dfrac{144}{8{,}0}\,\mathrm{W} = 18\,\mathrm{W}$.

::grafico{f="(x>=0?1:NaN)*144*x/(x+2)^2" punti="2,18,pieno" segmenti="2,0,2,18" xmin=-0.9 xmax=20.5 ymin=-0.9 ymax=21 nomi="R,P" titolo="Lastleistung in Abhängigkeit von $R$ (in Ohm) für $\mathcal{E} = 12\,\mathrm{V}$ und $r = 2{,}0\,\Omega$. Der Höchstwert $18\,\mathrm{W}$ tritt bei $R = r$ auf"}

:::dimostrazione
Für die reale Quelle $I = \dfrac{\mathcal{E}}{R + r}$, also durch den Joule Effekt $P = R I^2 = \dfrac{\mathcal{E}^2 R}{(R + r)^2}$. Die Ableitung von $R$ ist
$$
P'(R) = \mathcal{E}^2\, \frac{(R + r)^2 - 2R\,(R + r)}{(R + r)^4} = \mathcal{E}^2\, \frac{r - R}{(R + r)^3} ,
$$
$0 \leq R < r$ und $R > r$ positiv. $P$ steigt also auf $[0, r]$ und sinkt auf $[r, +\infty)$, und $R = r$ ist der absolute Maximalpunkt, mit $P(r) = \dfrac{\mathcal{E}^2 r}{4 r^2} = \dfrac{\mathcal{E}^2}{4 r}$.
:::
::::

## Reihen- und Parallelschaltung von Widerständen

::::teorema{#resistori-in-serie titolo="Massenwiderstandsvorrichtungen"}
Mehrere Widerstände sollen **in Reihe** sein, wenn sie nacheinander ohne Äste miteinander verbunden sind, so dass sie denselben Strom tragen. Die Widerstände $R_1, \dots, R_n$ in Reihe sind einem einzigen Widerstand gleichzusetzen
$$
R_{\text{Gl}} = R_1 + R_2 + \dots + R_n .
$$
Der Ersatzwiderstand ist größer als jeder der Widerstände. Drei Widerstände von $10\,\Omega$, $20\,\Omega$ und $30\,\Omega$ in Reihe, verbunden mit $12\,\mathrm{V}$, entsprechen $60\,\Omega$ und tragen $0{,}20\,\mathrm{A}$, die Spannungen über sie sind $2{,}0\,\mathrm{V}$, $4{,}0\,\mathrm{V}$ und $6{,}0\,\mathrm{V}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.21;0,1.39 0,2.6;-0.36,1.39 0.36,1.39;-0.19,1.21 0.19,1.21;0,2.6 0.7,2.6 0.783,2.77 0.95,2.43 1.117,2.77 1.283,2.43 1.45,2.77 1.617,2.43 1.7,2.6 2.4,2.6;2.4,2.6 3.1,2.6 3.183,2.77 3.35,2.43 3.517,2.77 3.683,2.43 3.85,2.77 4.017,2.43 4.1,2.6 4.8,2.6;4.8,2.6 5.5,2.6 5.583,2.77 5.75,2.43 5.917,2.77 6.083,2.43 6.25,2.77 6.417,2.43 6.5,2.6 7.2,2.6;7.2,2.6 7.2,0 0,0" vettori="7.55,1.8,7.55,0.8" etichette="0.45,1.49,+;0.45,0.89,−;-0.65,1.23,ℰ;0.98,2.98,R₁;3.38,2.98,R₂;5.78,2.98,R₃;7.69,1.23,I" xmin=-1.4 xmax=8.4 ymin=-0.6 ymax=3.4 titolo="Durch Widerstände in Reihe fließt derselbe Strom $I$. Die Teilspannungen addieren sich"}

:::dimostrazione
Durch die Erhaltung der Ladung im steady-state, ist der Strom $I$ in jedem Widerstand gleich. indiziert mit $A$ und $B$ Die Enden der Reihe und mit $\Delta V_k$ Spannung zu den Führern des Widerstands $k$-sechs, die Differenz des Potentials $V_A - V_B$ die Summe der Potentialdifferenze zwischen den aufeinanderfolgenden Verbindungspunkten und der **Ohms Gesetz** $\Delta V_k = R_k I$. Also gilt
$$
V_A - V_B = \Delta V_1 + \dots + \Delta V_n = (R_1 + \dots + R_n)\, I ,
$$
Das heißt, die Serie verhält sich wie ein Widerstand $R_1 + \dots + R_n$.
:::
::::

::::teorema{#resistori-in-parallelo titolo="Parallelwiderstände"}
Mehrere Widerstandswiderstände sagen **parallel**, wenn sie zwischen den gleichen beiden Knoten verbunden sind, so dass sie die gleichen Unterschiede in der Potential. Die Widerstände $R_1, \dots, R_n$ parallel sind einem einzelnen Widerstand $R_{\text{Gl}}$ gleichgestellt, so dass
$$
\frac{1}{R_{\text{Gl}}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n} .
$$
Der Ersatzwiderstand ist kleiner als der kleinste der Widerstände; für zwei Widerstände $R_{\text{Gl}} = \dfrac{R_1 R_2}{R_1 + R_2}$. Zwei Widerstände von $6{,}0\,\Omega$ und $3{,}0\,\Omega$ parallel sind $\dfrac{18}{9{,}0}\,\Omega = 2{,}0\,\Omega$ gleich.

::grafico{assi=0 uguale=1 linee="0,0 0,1.41;0,1.59 0,3;-0.36,1.59 0.36,1.59;-0.19,1.41 0.19,1.41;0,3 6.5,3;0,0 6.5,0;2.5,3 2.5,2 2.67,1.917 2.33,1.75 2.67,1.583 2.33,1.417 2.67,1.25 2.33,1.083 2.5,1 2.5,0;4.5,3 4.5,2 4.67,1.917 4.33,1.75 4.67,1.583 4.33,1.417 4.67,1.25 4.33,1.083 4.5,1 4.5,0;6.5,3 6.5,2 6.67,1.917 6.33,1.75 6.67,1.583 6.33,1.417 6.67,1.25 6.33,1.083 6.5,1 6.5,0" vettori="2.1,2.7,2.1,2;4.1,2.7,4.1,2;6.1,2.7,6.1,2;0.7,3.35,1.7,3.35" punti="2.5,3,pieno;4.5,3,pieno;2.5,0,pieno;4.5,0,pieno" etichette="0.45,1.69,+;0.45,1.09,−;-0.65,1.43,ℰ;2.8,1.43,R₁;2.24,2.28,I₁;4.8,1.43,R₂;4.24,2.28,I₂;6.8,1.43,R₃;6.24,2.28,I₃;1.08,3.57,I" xmin=-1.4 xmax=7.6 ymin=-0.6 ymax=3.9 titolo="An parallelen Widerständen liegt dieselbe Spannung an. Der Strom $I$ teilt sich auf die Zweige auf, sodass $I = I_1 + I_2 + I_3$ gilt"}

:::dimostrazione
Die Widerstände haben die gleiche Spannung $\Delta V$ über sie, daher durch **Ohm's Gesetz** der $k$-th Widerstände trägt $I_k = \dfrac{\Delta V}{R_k}$. Der Strom $I$, der am Knoten ankommt, teilt sich zwischen den Zweigen und ist durch die Erhaltung der Ladung die Summe der Zweigströme:
$$
I = I_1 + \dots + I_n = \left( \frac{1}{R_1} + \dots + \frac{1}{R_n} \right) \Delta V .
$$
Die parallele Kombination verhält sich daher wie ein Widerstand mit $\dfrac{1}{R_{\text{Gl}}} = \dfrac{1}{R_1} + \dots + \dfrac{1}{R_n}$.
:::
::::

:::osservazione{#partitori titolo="Spannungsteiler und Stromteiler"}
In einer Serie, in der die Spannung $\Delta V$ aufgetragen wird, wird die Spannung im Verhältnis zu den Widerständen, $\Delta V_k = \dfrac{R_k}{R_{\text{Gl}}}\,\Delta V$ (**Spannungsteiler**) geteilt. In einer parallelen Kombination von zwei Widerständen mit dem Gesamtstrom $I$ wird der Strom im umgekehrten Verhältnis zu den Widerständen, $I_1 = \dfrac{R_2}{R_1 + R_2}\, I$ und $I_2 = \dfrac{R_1}{R_1 + R_2}\, I$ geteilt (**Stromteiler**). Die beiden Formeln folgen aus den Beweisen auf Serie und parallel, und ermöglichen es, Spannungen und Ströme zu finden, ohne Ohm's Gesetz jedes Mal umzuschreiben.
:::

:::esempio{titolo="Netzabbau"}
Eine ideale Quelle mit $\mathcal{E} = 16\,\mathrm{V}$ liefert einen Widerstand $R_1 = 4{,}0\,\Omega$ in Reihe mit der parallelen Kombination aus $R_2 = 6{,}0\,\Omega$ und $R_3 = 12\,\Omega$. Die parallele Kombination entspricht $\dfrac{6{,}0 \cdot 12}{18}\,\Omega = 4{,}0\,\Omega$, das Netz entspricht $8{,}0\,\Omega$ und die gelieferte Strommenge $I = 2{,}0\,\mathrm{A}$. Über die parallele Kombination ist die Spannung $4{,}0 \cdot 2{,}0\,\mathrm{V} = 8{,}0\,\mathrm{V}$, und der Stromteiler gibt
$$
I_2 = \frac{12}{18} \cdot 2{,}0\,\mathrm{A} \approx 1{,}33\,\mathrm{A} ,
\qquad
I_3 = \frac{6{,}0}{18} \cdot 2{,}0\,\mathrm{A} \approx 0{,}67\,\mathrm{A} .
$$
:::

## Kirchhoffsche Regeln

:::definizione{#nodi-rami-maglie titolo="Knoten, Zweige und Maschen"}
In einer Schaltung ist ein **node** ein Punkt, an dem mindestens drei Leiter aufeinandertreffen, ein**Branch**ist ein Abschnitt des Kreises zwischen zwei aufeinander folgenden Knoten, ein **loop** ist ein geschlossener Pfad, der von Zweigen gebildet wird. Entlang eines Asts ist der Strom an jedem Punkt gleich, weil es keine Kreuzungen gibt. Ein Stromkreis mit Generatoren auf verschiedenen Zweigen ist in der Regel nicht auf Reihen und Parallelen beschränkt, und es löst sich durch die Gesetze von Kirchhoff, die für jedes Netzwerk gelten.
:::

::::teorema{#leggi-di-kirchhoff titolo="Kirchhoffsche Regeln"}
Betrachten wir einen Stromkreis im steady state aus Quellen und Widerständen, wobei die inneren Widerstände der Quellen als Widerstände behandelt werden.

- **Knotengesetz**: In jedem Knoten entspricht die Summe der kommenden Ströme der Summe der aussteigenden Ströme.
- **Maschenlegge**: Durch eine Masche in einer ausgewählten Richtung hat man $\sum_k \pm\,\mathcal{E}_k = \sum_k \pm\,R_k I_k$, wobei $\mathcal{E}_k$ das Vorzeichen $+$ hat, wenn der Generator vom negativen Pol zum positiven Pol durchquert wird, und $R_k I_k$ das Vorzeichen $+$ hat, wenn der Aststrom die Fahrrichtung hat.

Die beiden Gesetze geben ein System von linearen Gleichungen in den Zweigströmungen, die mit den Methoden der linearen Algebra gelöst wird.

:::dimostrazione
Betrachten wir eine geschlossene Oberfläche, die einen Knoten umschließt. Durch die Erhaltung der Ladung im steady-state, der Fluss von $\vec{J}$ durch die Oberfläche ist Null, und der Fluss ist die Summe der ausgehenden Ströme abzüglich der Summe der eingehenden Ströme; die **-Kommando-Regel** folgt.

Für die Schleife, gehen Sie um den geschlossenen Pfad, der die Änderungen im Potential addiert. Das elektrostatische Feld hat eine Nullzirkulation, daher ist die Summe der Veränderungen entlang des geschlossenen Pfades gleich Null. Durch einen Widerstand in Richtung Strom geht das Potential um $R I$ zurück, weil der Strom von höher auf niedriger geht; durchquert er in entgegengesetzter Richtung, steigt er um $R I$. Durchqueren einer idealen Quelle vom negativen Terminal zum positiven Terminal steigt das Potential um $\mathcal{E}$, in entgegengesetzter Richtung sinkt es um $\mathcal{E}$. Die Einstellung der Summe gleich Null ergibt $\sum_k \pm\,\mathcal{E}_k - \sum_k \pm\,R_k I_k = 0$, d.h. die **Loop-Regel**.
:::
::::

:::osservazione{#metodo-kirchhoff titolo="Auflösung eines Mehrmaschen-Schaltungen"}
Für einen Stromkreis mit $n$ Knoten und $b$ Zweigen wird jedem Zweig ein unbekannter Strom mit beliebiger Richtung zugeordnet. Die Verbindungsregel gibt $n - 1$ unabhängige Gleichungen, weil die Gleichung des letzten Knotens die Summe der anderen ist; die Schleifenregel gibt $b - n + 1$ unabhängige Gleichungen an, wobei Schleifen gewählt werden, von denen jeder mindestens einen Zweig enthält, der nicht in den vorherigen verwendet wird. Dies ergibt $b$ Gleichungen in den $b$ Unbekannten. Ein Strom mit negativem Wert fließt in die entgegengesetzte Richtung zu der gewählten. Das Ergebnis wird mit dem Leistungsgleichgewicht überprüft: Die von den Quellen gelieferte Leistung entspricht der Summe der in den Widerständen abgeführten und von den geladenen Quellen absorbierten Kräfte.
:::

:::esempio{titolo="Stromkreis mit zwei Generatoren"}
Zwei ideale Quellen mit $\mathcal{E}_1 = 12\,\mathrm{V}$ bzw. $\mathcal{E}_2 = 6{,}0\,\mathrm{V}$, in Reihe mit $R_1 = 2{,}0\,\Omega$ bzw. $R_2 = 3{,}0\,\Omega$, sind zwischen den Knoten $A$ und $B$ mit den positiven Klemmen in Richtung $A$ verbunden; $R_3 = 6{,}0\,\Omega$ ist zwischen denselben Knoten verbunden. Die Ströme $I_1$ und $I_2$ werden in Richtung $A$ in den Zweigen der Quellen und $I_3$ in Richtung $A$ bis $B$ in $R_3$ gerichtet gewählt. Die Kreuzungsregel am Knoten $A$ und die Schleifenregeln für die beiden Schleifen, die $R_3$ enthalten, geben
$$
\begin{cases}
I_1 + I_2 = I_3 \\[4pt]
\mathcal{E}_1 = R_1 I_1 + R_3 I_3 \\[4pt]
\mathcal{E}_2 = R_2 I_2 + R_3 I_3
\end{cases}
\quad\Longrightarrow\quad
I_1 = 2{,}0\,\mathrm{A} , \quad
I_2 \approx -0{,}67\,\mathrm{A} , \quad
I_3 \approx 1{,}33\,\mathrm{A} .
$$
Der Strom $I_2$ ist negativ, daher fließt der Strom im Zweig von $\mathcal{E}_2$ von $A$ bis $B$ und tritt an der positiven Klemme in die Quelle ein: Quelle 2 **absorbiert** die Leistung $\mathcal{E}_2\,|I_2| = 4{,}0\,\mathrm{W}$, wie eine Batterie, die geladen wird. Quelle 1 liefert $\mathcal{E}_1 I_1 = 24\,\mathrm{W}$ und die Widerstände verteilen sich $8{,}0\,\mathrm{W} + 1{,}3\,\mathrm{W} + 10{,}7\,\mathrm{W} = 20\,\mathrm{W}$ in Übereinstimmung mit der Leistungsbilanz.

::grafico{assi=0 uguale=1 linee="0,0 0,0.91;0,1.09 0,2;-0.36,1.09 0.36,1.09;-0.19,0.91 0.19,0.91;0,2 0,2.5 0.17,2.583 -0.17,2.75 0.17,2.917 -0.17,3.083 0.17,3.25 -0.17,3.417 0,3.5 0,4;3.5,0 3.5,1.5 3.67,1.583 3.33,1.75 3.67,1.917 3.33,2.083 3.67,2.25 3.33,2.417 3.5,2.5 3.5,4;7,0 7,0.91;7,1.09 7,2;6.64,1.09 7.36,1.09;6.81,0.91 7.19,0.91;7,2 7,2.5 7.17,2.583 6.83,2.75 7.17,2.917 6.83,3.083 7.17,3.25 6.83,3.417 7,3.5 7,4;0,4 7,4;0,0 7,0" vettori="0.8,4.35,1.9,4.35;6.2,4.35,5.1,4.35;3.05,3.6,3.05,2.8" punti="3.5,4,pieno,A;3.5,0,pieno,B" etichette="0.45,1.19,+;0.45,0.59,−;-0.8,0.93,ℰ₁;0.3,2.93,R₁;3.8,1.93,R₃;6.38,1.19,+;6.4,0.59,−;7.5,0.93,ℰ₂;6.44,2.93,R₂;1.23,4.57,I₁;5.53,4.57,I₂;3.19,3.13,I₃" xmin=-1.5 xmax=8.6 ymin=-0.6 ymax=5.0 titolo="Schaltung mit zwei Spannungsquellen. Die Ströme $I_1$ und $I_2$ sind zum Knoten $A$ hin angesetzt, der Strom $I_3$ von $A$ nach $B$. Die Rechnung ergibt $I_2 < 0$"}

:::

:::osservazione{#amperometro-voltmetro titolo="Amperemeter und Voltmeter"}
Der **ammeter** misst den Strom in einem Zweig und wird in Reihe eingefügt; damit sein Vorhandensein den Strom nicht ändert, muss sein Widerstand im Vergleich zu dem des Zweigs klein sein, und der ideale hat einen Nullwiderstand. Der **Voltmeter** misst die Spannung zwischen zwei Punkten und ist parallel geschaltet; sein Widerstand muss im Vergleich zu dem der Dehnung, über die die Messung erfolgt, groß sein, und der ideale Widerstand hat unendlichen Widerstand. Ein $10\,\mathrm{M\Omega}$ Voltmeter, das an die Leiter eines $10\,\mathrm{k\Omega}$ Widerstands angeschlossen ist, bildet einen $9{,}99\,\mathrm{k\Omega}$ Parallelen und die Messung verändert den Widerstand des Abschnitts um etwa ein Tausendstel.
:::

## Laden und Entladen des Kondensators im RC-Kreis

Wenn es einen Kondensator im Stromkreis gibt, variiert der Strom in der Zeit; der quasi-beständige Zustand wird angenommen, in dem in jedem Augenblick der Strom in einem Zweig gleich ist und Kirchhoffs Gesetze halten.

:::richiamo{titolo="Kapazität und Energie eines Kondensators"}
Ein Kondensator mit $C$ Kapazität mit $q$ Ladung auf Kondensatorplatten hat zwischen den Kondensatorplatten die Spannung $\Delta V = \dfrac{q}{C}$ und speichert Energie $U = \dfrac{q^2}{2C} = \dfrac{1}{2} C\, \Delta V^2$. Siehe das Thema Leiter, Kondensatoren und Dielektrik.
:::

:::richiamo{titolo="Lineare Differentialgleichungen der ersten Ordnung"}
Die Gleichung $y'(t) + a\,y(t) = b$, mit $a \neq 0$ und $b$ Konstanten, hat die allgemeine Lösung $y(t) = \dfrac{b}{a} + K e^{-a t}$, mit $K \in \mathbb{R}$ durch die Ausgangsbedingung fixiert. Siehe auch das Thema "Differenzgleichungen der Analyse 1."
:::

::::teorema{#carica-condensatore titolo="Laden eines Kondensators"}
Betrachten Sie eine Schaltung aus einer idealen Quelle der elektromotorischen Kraft $\mathcal{E}$, einem Widerstand $R$ und einem Kondensator $C$ in der Reihe, mit dem Kondensator ungeladen, und lassen $t = 0$ der Augenblick, an dem der Schalter geschlossen ist. Dann für $t \geq 0$
$$
q(t) = C\mathcal{E} \left( 1 - e^{-\frac{t}{\tau}} \right) ,
\qquad
i(t) = \frac{\mathcal{E}}{R}\, e^{-\frac{t}{\tau}} ,
\qquad
\tau = R C .
$$
Im Anfangsmoment ist der Strom $\dfrac{\mathcal{E}}{R}$, als wäre der Kondensator ein Draht; als Zeitverstrichener neigt der Strom zu Null und die Spannung über den Kondensator zu $\mathcal{E}$. Mit $R = 10\,\mathrm{k\Omega}$, $C = 100\,\mu\mathrm{F}$ und $\mathcal{E} = 12\,\mathrm{V}$ haben wir $\tau = 1{,}0\,\mathrm{s}$, Ausgangsstrom $1{,}2\,\mathrm{mA}$ und Endladung $1{,}2\,\mathrm{mC}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.41;0,1.59 0,3;-0.36,1.59 0.36,1.59;-0.19,1.41 0.19,1.41;0,3 0.8,3 1.32,3.32;1.4,3 2.2,3;2.2,3 3.3,3 3.383,3.17 3.55,2.83 3.717,3.17 3.883,2.83 4.05,3.17 4.217,2.83 4.3,3 5.4,3;5.4,3 5.6,3;5.6,3 5.6,1.6;5.6,1.4 5.6,0;5.28,1.4 5.92,1.4;5.28,1.6 5.92,1.6;5.6,0 0,0" vettori="5.95,2.7,5.95,2" punti="0.8,3,vuoto;1.4,3,vuoto" etichette="0.45,1.69,+;0.45,1.09,−;-0.65,1.43,ℰ;1,3.55,T;3.58,3.38,R;5,1.43,C;6.05,1.62,+q;6.05,1.12,−q;6.09,2.28,i" xmin=-1.4 xmax=7.0 ymin=-0.6 ymax=3.8 titolo="Beim Schließen des Schalters $T$ im RC-Kreis lädt die Spannungsquelle den Kondensator über den Widerstand"}

::grafico{f="(x>=0?1:NaN)*12*(1-exp(-x));(x>=0?1:NaN)*12*exp(-x)" asintoti="y=12" punti="1,7.585,pieno" segmenti="1,0,1,7.585" xmin=-0.4 xmax=5.6 ymin=-0.8 ymax=13.4 nomi="t,V" legenda="\Delta V_C = \mathcal{E}\,\big( 1 - e^{-\frac{t}{\tau}} \big);\Delta V_R = \mathcal{E}\, e^{-\frac{t}{\tau}}" titolo="Ladevorgang mit $\mathcal{E} = 12\,\mathrm{V}$ und $\tau = 1{,}0\,\mathrm{s}$, Zeit in Sekunden und Spannungen in Volt. Die Kondensatorspannung steigt gegen $\mathcal{E}$, die stromproportionale Widerstandsspannung fällt auf null. Bei $t = \tau$ ist der Kondensator zu $63\,\%$ geladen"}

:::dimostrazione
Im Moment $t$ hat der Kondensator Ladung $q$ auf der Platte an den Widerstand angeschlossen, und der Strom, der in den Stromkreis fließt, trägt Ladung auf diese Platte, also $i = \dfrac{dq}{dt}$. Die Regel **loop** gibt die Schleife um die Schleife herum
$$
\mathcal{E} = R\, i + \frac{q}{C}
\quad\Longrightarrow\quad
\frac{dq}{dt} + \frac{1}{RC}\, q = \frac{\mathcal{E}}{R} .
$$
Es ist eine lineare Gleichung der ersten Ordnung mit $a = \dfrac{1}{RC}$ und $b = \dfrac{\mathcal{E}}{R}$, also $q(t) = C\mathcal{E} + K e^{-\frac{t}{RC}}$. Der Kondensator ist bei $t = 0$ entladen, daher werden $K = -C\mathcal{E}$ und $q(t)$ gewonnen. Unterschiedlich, $i(t) = \dfrac{dq}{dt} = \dfrac{C\mathcal{E}}{RC}\, e^{-\frac{t}{\tau}} = \dfrac{\mathcal{E}}{R}\, e^{-\frac{t}{\tau}}$.
:::
::::

:::osservazione{#costante-di-tempo titolo="Zeitkonstante"}
Die **Zeitkonstante** $\tau = RC$ hat die Dimensionen einer Zeit, seit $\Omega \cdot \mathrm{F} = \dfrac{\mathrm{V}}{\mathrm{A}} \cdot \dfrac{\mathrm{C}}{\mathrm{V}} = \dfrac{\mathrm{C}}{\mathrm{A}} = \mathrm{s}$. Nach einer Zeit von $\tau$ hat die Ladung den Bruch $1 - e^{-1} \approx 0{,}63$ des Endwertes erreicht, und nach $5\tau$ unterscheidet sie sich von dem Endwert um weniger als $1\,\%$, seit $e^{-5} \approx 0{,}0067$. Die Zeit, die benötigt wird, um den Bruch $f$ der Endladung zu erreichen, ergibt sich aus $1 - e^{-\frac{t}{\tau}} = f$ und es ist $t = -\tau \ln(1 - f)$. Die Erhöhung von $R$ oder $C$ macht den Prozess langsamer.
:::

::::teorema{#scarica-condensatore titolo="Einen Kondensator herunterladen"}
Betrachten Sie einen Kondensator der Kapazität $C$ mit Initialladung $Q_0$, das heißt, mit der Anfangsspannung $\Delta V_0 = \dfrac{Q_0}{C}$, die im Moment $t = 0$ über einen Widerstand $R$ verbunden ist. Dann für $t \geq 0$
$$
q(t) = Q_0\, e^{-\frac{t}{\tau}} ,
\qquad
i(t) = \frac{\Delta V_0}{R}\, e^{-\frac{t}{\tau}} ,
\qquad
\tau = R C ,
$$
wobei $i$ der Strom die positive Platte verlässt. Die Ladung und der Strom werden alle $\tau \ln 2 \approx 0{,}69\,\tau$; ein Kondensator mit $\tau = 2{,}0\,\mathrm{s}$ beginnt bei $12\,\mathrm{V}$ ist $6{,}0\,\mathrm{V}$ nach ca. $1{,}4\,\mathrm{s}$ und $3{,}0\,\mathrm{V}$ nach ca. $2{,}8\,\mathrm{s}$.

::grafico{f="(x>=0?1:NaN)*12*exp(-x/2)" punti="1.386,6,pieno;2.773,3,pieno" segmenti="1.386,0,1.386,6;2.773,0,2.773,3" xmin=-0.5 xmax=10.5 ymin=-0.8 ymax=13.4 nomi="t,V" legenda="\Delta V_C = \Delta V_0\, e^{-\frac{t}{\tau}}" titolo="Bei der Entladung mit $\Delta V_0 = 12\,\mathrm{V}$ und $\tau = 2{,}0\,\mathrm{s}$ halbiert sich die Spannung alle $\tau \ln 2 \approx 1{,}4\,\mathrm{s}$"}

:::dimostrazione
Der Strom, der die positive Platte verlässt, verringert seine Ladung, daher $i = -\dfrac{dq}{dt}$. Die Schleife enthält nur den Kondensator und den Widerstand, daher gibt die **Loop-Regel**
$$
\frac{q}{C} = R\, i = -R\, \frac{dq}{dt}
\quad\Longrightarrow\quad
\frac{dq}{dt} + \frac{1}{RC}\, q = 0 .
$$
Durch das zurückgerufene Ergebnis auf linearen Gleichungen erster Ordnung, mit $b = 0$, haben wir $q(t) = K e^{-\frac{t}{RC}}$, und die Bedingung $q(0) = Q_0$ gibt $K = Q_0$. Unterschiedlich, $i(t) = -\dfrac{dq}{dt} = \dfrac{Q_0}{RC}\, e^{-\frac{t}{\tau}} = \dfrac{\Delta V_0}{R}\, e^{-\frac{t}{\tau}}$.
:::
::::

::::teorema{#bilancio-energetico-rc titolo="Energiebilanz im Laderaum"}
Bei der vollständigen Ladung eines Kondensators durch einen Widerstand, unter den Voraussetzungen des Theorems beim Laden, liefert die Quelle die Energie $C\mathcal{E}^2$; die Hälfte davon wird im Kondensator gespeichert, $\dfrac{1}{2} C\mathcal{E}^2$, und die andere Hälfte wird durch den Joule-Effekt, unabhängig vom Wert von $R$, im Widerstand abgeführt. Mit $C = 100\,\mu\mathrm{F}$ und $\mathcal{E} = 12\,\mathrm{V}$ liefert die Quelle $14{,}4\,\mathrm{mJ}$, und der Kondensator speichert $7{,}2\,\mathrm{mJ}$ davon.

:::dimostrazione
Die Quelle bewegt die Ladung $dq = i\,dt$ über die elektrische Antriebskraft $\mathcal{E}$, und in der kompletten Ladung beträgt die Gesamtladung $C\mathcal{E}$; daher wird die gelieferte Energie
$$
W_{\text{gen}} = \int_0^{+\infty} \mathcal{E}\, i(t)\,dt = \mathcal{E} \cdot C\mathcal{E} = C\mathcal{E}^2 .
$$
Die im Widerstand abgeführte Energie ist das Integral der Kraft $R i^2$:
$$
\int_0^{+\infty} R\, \frac{\mathcal{E}^2}{R^2}\, e^{-\frac{2t}{\tau}}\,dt = \frac{\mathcal{E}^2}{R} \cdot \frac{\tau}{2} = \frac{1}{2} C\mathcal{E}^2 .
$$
Durch das zurückgerufene Ergebnis auf die Energie des Kondensators entspricht die Endladung $C\mathcal{E}$ der gespeicherten Energie $\dfrac{1}{2} C\mathcal{E}^2$, und die Summe der beiden Teile entspricht $W_{\text{gen}}$.
:::
::::

:::osservazione{#condensatore-a-regime titolo="Kondensator in einem Drehzahlkreis"}
Wenn viele Zeitkonstanten verstrichen sind, ändert sich die Ladung des Kondensators nicht mehr und der Strom in seinem Zweig ist gleich Null: im steady state verhält sich der Kondensator wie ein offener Stromkreis, und seine Spannung wird durch Lösen des restlichen Stromkreises gefunden. Im Moment wird der Schalter geschlossen, stattdessen hat ein nicht geladener Kondensator Nullspannung und verhält sich wie ein Draht. So liefert eine Quelle mit $\mathcal{E} = 12\,\mathrm{V}$ $R_1 = 2{,}0\,\mathrm{k\Omega}$ in Reihe mit $R_2 = 6{,}0\,\mathrm{k\Omega}$ und ein $50\,\mu\mathrm{F}$ Kondensator wird parallel mit $R_2$ angeschlossen. Der Strom fließt nur durch die beiden Widerstandswiderstände, $I = \dfrac{12}{8{,}0 \cdot 10^3}\,\mathrm{A} = 1{,}5\,\mathrm{mA}$, dann hat der Kondensator die Spannung $R_2 I = 9{,}0\,\mathrm{V}$ und die Ladung $450\,\mu\mathrm{C}$.
:::
