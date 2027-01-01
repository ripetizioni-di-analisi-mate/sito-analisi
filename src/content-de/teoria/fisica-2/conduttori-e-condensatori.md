---
titolo: "Leiter, Kondensatoren und Dielektrika"
sommario: "Feldfreiheit im Inneren und Oberflächenladung eines Leiters im Gleichgewicht, Kapazität von Platten-, Kugel- und Zylinderkondensatoren und ihren Schaltungen, Energie des elektrischen Felds und Einfluss eines Dielektrikums auf Kapazität, Feld und Energie."
---

## Leiter im elektrostatischen Gleichgewicht

In diesem Kapitel ruhen die Ladungen und die Leiter sind homogen. Außer in den Abschnitten über Dielektrika nehmen wir an, dass die Leiter von Vakuum umgeben sind. Die Arbeit bezeichnen wir mit $W$.

:::definizione{#conduttore-in-equilibrio titolo="Elektrostatisches Gleichgewicht"}
Ein **Läufer** ist ein Material, das freie Ladungen enthält, die sich innerhalb des Fahrzeugs bewegen können, wie z. B. die Leitungselektronen eines Metalls. Ein Leiter ist in **elektrostatischem Gleichgewicht**, wenn keine Ladung innerhalb oder auf der Oberfläche des Leiters in einem makroskopischen Bewegung ist. Wird ein Leiter geladen oder in ein externes Feld gebracht, so werden die freien Ladungen in sehr kurzer Zeit erreicht, was bei Elektrostatikproblemen vernachlässigt wird. Alle Eigenschaften, die folgen, halten für Leiter im Gleichgewicht, und sie dienen dazu zu bestimmen, wo die Ladung liegt und was das Feld ist, ohne die Bewegung der Ladungen während der Umverteilung zu wissen.
:::

::::teorema{#campo-interno-nullo titolo="Elektrisches Feld innerhalb eines Leiters"}
An jedem Punkt im Inneren des Materials eines Leiters im elektrostatischen Gleichgewicht ist das elektrische Feld Null:
$$
\vec{E} = \vec{0} .
$$
Das Innenfeld ist gleich Null, auch wenn sich der Leiter in einem Außenfeld befindet $\vec{E}_0$. In diesem Fall verteilen sich die Ladungen auf der Oberfläche, mit negativer Ladung auf der Seite die Linien von $\vec{E}_0$ kommen von und positive Ladung auf der gegenüberliegenden Seite, und das Feld, das durch diese Ladungen produziert wird, genannt **induzierte Ladungen**, storniert $\vec{E}_0$ im Material. Das Phänomen wird als elektrostatische Induktion bezeichnet, und die Gesamtladung eines isolierten neutralen Leiters bleibt gleich Null.

:::dimostrazione
An einer inneren Stelle $P$ das Feld $\vec{E} \neq \vec{0}$. Eine freie Ladung $q$ in $P$ Er leidet unter Gewalt $q\vec{E} \neq \vec{0}$Also startet er. Dies widerspricht der Voraussetzung, dass der Leiter im Gleichgewicht ist, also $\vec{E} = \vec{0}$ an jedem Innenpunkt.
:::
::::

:::richiamo{titolo="Gaußsches Gesetz"}
Der Fluss des elektrischen Feldes durch eine geschlossene Oberfläche $S$ entspricht der Ladung $Q_{\text{innen}}$ umschlossen durch $S$ geteilt durch $\varepsilon_0$: $\Phi_E = \displaystyle\oint_S \vec{E} \cdot \hat{n}\,dA = \dfrac{Q_{\text{innen}}}{\varepsilon_0}$. Siehe das Thema Gaußsches Recht und, für Oberflächenintegratoren, das Thema Oberflächen und Flüsse in Mathematische Analyse 2.
:::

::::teorema{#carica-sulla-superficie titolo="Auf die Oberfläche eines Betriebsinhabers laden"}
In einem Leiter im elektrostatischen Gleichgewicht beträgt die Volumenladungsdichte an jedem Innenpunkt Null, und jede Nettoladung des Leiters wird mit Oberflächendichte $\sigma$ auf seine Oberfläche verteilt.

Dieses Ergebnis zeigt, dass es zur Beschreibung eines geladenen Leiters genügt, $\sigma$ auf der Oberfläche zu erkennen. Die Verteilung von $\sigma$ hängt von der Form des Leiters und von den nahe gelegenen Ladungen ab; auf einer isolierten Kugel, durch Symmetrie, ist sie gleichmäßig, und eine Kugel von Radius $R$ mit Ladung $Q$ hat $\sigma = \dfrac{Q}{4\pi R^2}$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="1.300,0.000 1.293,0.136 1.272,0.270 1.236,0.402 1.188,0.529 1.126,0.650 1.052,0.764 0.966,0.870 0.870,0.966 0.764,1.052 0.650,1.126 0.529,1.188 0.402,1.236 0.270,1.272 0.136,1.293 0.000,1.300 -0.136,1.293 -0.270,1.272 -0.402,1.236 -0.529,1.188 -0.650,1.126 -0.764,1.052 -0.870,0.966 -0.966,0.870 -1.052,0.764 -1.126,0.650 -1.188,0.529 -1.236,0.402 -1.272,0.270 -1.293,0.136 -1.300,0.000 -1.293,-0.136 -1.272,-0.270 -1.236,-0.402 -1.188,-0.529 -1.126,-0.650 -1.052,-0.764 -0.966,-0.870 -0.870,-0.966 -0.764,-1.052 -0.650,-1.126 -0.529,-1.188 -0.402,-1.236 -0.270,-1.272 -0.136,-1.293 -0.000,-1.300 0.136,-1.293 0.270,-1.272 0.402,-1.236 0.529,-1.188 0.650,-1.126 0.764,-1.052 0.870,-0.966 0.966,-0.870 1.052,-0.764 1.126,-0.650 1.188,-0.529 1.236,-0.402 1.272,-0.270 1.293,-0.136 1.300,-0.000" vettori="1.65,0.0,2.45,0.0,E;1.167,1.167,1.732,1.732;0.0,1.65,0.0,2.45;-1.167,1.167,-1.732,1.732;-1.65,0.0,-2.45,0.0;-1.167,-1.167,-1.732,-1.732;-0.0,-1.65,-0.0,-2.45;1.167,-1.167,1.732,-1.732" etichette="1.33,0.30,+;0.96,0.95,+;0.31,1.32,+;-0.45,1.32,+;-1.10,0.95,+;-1.47,0.30,+;-1.47,-0.46,+;-1.10,-1.11,+;-0.45,-1.48,+;0.31,-1.48,+;0.96,-1.11,+;1.33,-0.46,+;-0.4,-0.1,E = 0" xmin=-4 xmax=4 ymin=-2.6 ymax=2.6 titolo="Bei einer geladenen leitenden Kugel im Gleichgewicht sitzt die Ladung auf der Oberfläche. Innen verschwindet das Feld, außen steht es senkrecht zur Oberfläche"}

:::dimostrazione
$P$ sei ein Punkt im Material und $S$ sei eine geschlossene Oberfläche, die $P$ umschließt und vollständig im Material liegt. Durch den Satz auf dem Feld in einem Leiter $\vec{E} = \vec{0}$ an jedem Punkt von $S$, daher ist der Fluss durch $S$ Null. Für das **Gesetz Gauss** ist die $S$-Lade dann nichts. Da $S$ beliebig klein um $P$ gewählt werden kann, ist die Volumenladungsdichte bei $P$ gleich Null. Die Netzladung, die konserviert wird, kann daher nur auf der Oberfläche sein.
:::
::::

:::richiamo{titolo="Differenz zwischen Potential und elektrischem Feld"}
Das elektrostatische Feld ist konservativ, und für zwei Punkte $A$ und $B$ haben wir $V_A - V_B = \displaystyle\int_A^B \vec{E} \cdot d\vec{\ell}$ entlang *jeden* Pfad von $A$ bis $B$. Siehe das Thema über das elektrische Potential und, für Linienintegrale, das Thema über Kurven und Linienintegrale in Mathematische Analyse 2.
:::

::::teorema{#conduttore-equipotenziale titolo="Äquivalenttreiber"}
Alle Punkte eines Leiters im elektrostatischen Gleichgewicht, im Inneren und auf der Oberfläche, sind mit dem gleichen Potential. Die Oberfläche des Leiters ist daher eine gerätebezogene Oberfläche, und das Feld an Punkten direkt außerhalb ist **senkrecht zur Oberfläche**.

Der Betriebsinhaber erhält somit nur einen Wert, das Potential des Betriebsinhabers, und zwei Leiter, die durch einen Leiter verbunden sind, bilden einen einzigen Betriebsinhaber und führen somit zum gleichen Potential. Diese Eigenschaft ermöglicht es, zu berechnen, wie die Ladung zwischen angeschlossenen Leitern geteilt wird.

:::dimostrazione
$A$ und $B$ seien zwei Punkte des Leiters, verbunden mit einem Pfad, der in das Material hineinführt. Entlang des Pfades $\vec{E} = \vec{0}$, also $V_A - V_B = \displaystyle\int_A^B \vec{E} \cdot d\vec{\ell} = 0$. Wenn das Feld außerhalb der Oberfläche einen Bestandteil hatte, der zur Oberfläche tangiert, würden sich die freien Ladungen der Oberfläche entlang ihm bewegen, entgegen der Voraussetzung des Gleichgewichts; folglich ist das äußere Feld senkrecht zur Oberfläche, im Einklang mit der Tatsache, dass das Feld senkrecht zu den ausstattungsbezogenen Oberflächen ist.
:::
::::

:::osservazione{#cavita-nel-conduttore titolo="Kabel in einem Leiter und elektrostatischer Bildschirm"}
Betrachten wir einen Leiter mit einer Hohlraum darin.

- Wenn die Hohlraum *nicht* Ladungen enthält, ist das Feld in der Hohlraumhälfte Null und es gibt keine Ladung an der Wand der Hohlraum. Tatsächlich würde eine Feldlinie in der Hohlraum von einer positiven zu einer negativen Ladung der Wand gehen, und das Integral des Feldes entlang dieser Linie wäre positiv, während die Wand äquipotential ist. Ein geschlossener Leiter isoliert dann das Innere von den äußeren Feldern, und es heißt **Elektrostatischer Bildschirm** oder Faraday Käfig.
- Enthält der Hohlraum eine Ladung $q$, wird die Ladung $-q$ an der Wand der Hohlraum induziert. Tatsächlich hat eine geschlossene Oberfläche, die im Material enthalten ist und die den Hohlraum umgibt, einen Nullstrom, also schließt sie Null-Gesamtladung ein. Wenn der Leiter eine Nettoladung $Q$ hat, ist die Ladung $Q + q$ auf der Außenfläche.

So trägt beispielsweise eine neutral leitende Kugelschale mit einer Ladung $q = 5{,}0\,\mathrm{nC}$ $-5{,}0\,\mathrm{nC}$ auf der Innenfläche und $+5{,}0\,\mathrm{nC}$ auf der Außenfläche und außerhalb des Feldes die Ladung $q$, die in der Mitte der Schale, unabhängig von der Position von $q$ in der Hohlkammer, platziert ist.
:::

## Oberflächenfeld und Spitzenwirkung

::::teorema{#teorema-di-coulomb titolo="Coulombscher Satz"}
$\sigma$ sei die Oberflächenladungsdichte an einem Punkt der Oberfläche eines Leiters im Gleichgewicht, und $\hat{n}$ sei die Einheit, die sich normal auf die nach außen gerichtete Oberfläche befinde. An Punkten direkt draußen, ist das elektrische Feld
$$
\vec{E} = \frac{\sigma}{\varepsilon_0}\,\hat{n} .
$$
Das Theorem gibt das Feld in der Nähe eines Leiters von der lokalen Ladungsdichte, und umgekehrt; das Feld zeigt nach außen wo $\sigma > 0$ und nach innen wo $\sigma < 0$. Zum Beispiel, wo $\sigma = 1{,}0\,\mu\mathrm{C/m^2}$ das Feld $E = \dfrac{1{,}0 \cdot 10^{-6}}{8{,}85 \cdot 10^{-12}}\,\mathrm{V/m} \approx 1{,}1 \cdot 10^{5}\,\mathrm{V/m}$ ist.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 6,2 0,2" linee="0,2 6,2;2.4,1.4 3.6,1.4 3.6,2.6 2.4,2.6 2.4,1.4" vettori="3,2.6,3,3.8,E" etichette="0.33,2.10,+;0.93,2.10,+;1.53,2.10,+;2.13,2.10,+;2.68,2.10,+;3.18,2.10,+;3.73,2.10,+;4.33,2.10,+;4.93,2.10,+;5.53,2.10,+;3.75,2.75,ΔA;0.5,0.8,E = 0;4.3,0.8,conduttore" xmin=-0.2 xmax=6.2 ymin=-0.2 ymax=4.1 titolo="Der kleine Zylinder mit Grundfläche $\Delta A$ beiderseits der Oberfläche umschließt die Ladung $\sigma\,\Delta A$. Nur durch die äußere Stirnfläche tritt Fluss aus"}

:::dimostrazione
Betrachten wir einen kleinen Zylinder mit einer Fläche von $\Delta A$ parallel zur Oberfläche, einen gerade außen und einen gerade innerhalb des Leiters und eine vernachlässigbare Höhe. Die Grundfläche ist so klein, dass $\sigma$ und das Außenfeld als konstant betrachtet werden können. Auf der inneren Basis ist das Feld Null; auf der seitlichen Oberfläche, der vernachlässigbaren Fläche, ist der Fluss vernachlässigbar; auf der äußeren Basis ist das Feld senkrecht zur Oberfläche, durch den Theorem auf dem gerätepotentiellen Leiter, daher ist der Fluss $E_n\,\Delta A$, wo $E_n$ ist der Bestandteil von $\vec{E}$ entlang $\hat{n}$. Der Zylinder schließt die Ladung $\sigma\,\Delta A$ ein, so dass das **Gaußsche Gesetz** gibt
$$
E_n\,\Delta A = \frac{\sigma\,\Delta A}{\varepsilon_0}
\quad\Longrightarrow\quad
E_n = \frac{\sigma}{\varepsilon_0} .
$$
:::
::::

:::osservazione{#confronto-piano-carico titolo="Vergleich mit dem Ladeplan"}
Eine isolierte unendliche Ebene mit Dichte $\sigma$ produziert auf jeder Seite das Feld $\dfrac{\sigma}{2\varepsilon_0}$, wie im Thema Gauß's Gesetz gezeigt. In der Nähe eines Leiters ist das Feld doppelt so groß, $\dfrac{\sigma}{\varepsilon_0}$, weil das Feld der lokalen Ladung zu dem aller anderen Ladungen des Leiters hinzukommt; diese Ladungen ordnen sich so ein, dass innerhalb des Leiters die beiden Beiträge absagen und außerhalb sie hinzufügen. Der Faktor $2$ erscheint in der Kraft zwischen den Platten eines Kondensators.
:::

::::teorema{#potere-delle-punte titolo="Spitzenwirkung"}
Betrachten Sie zwei leitende Kugeln von Radien $R_1$ und $R_2$ in einem Abstand viel größer als die Radien und verbunden durch einen dünnen leitenden Draht, auf dem die Ladung ist zu vernachlässigen. Im Gleichgewicht sind die Oberflächenladungsdichten umgekehrt proportional zu den Radien:
$$
\frac{\sigma_1}{\sigma_2} = \frac{R_2}{R_1} .
$$
Durch Coulombs Satz sind die Felder an den Oberflächen im gleichen Verhältnis. Das Ergebnis erstreckt sich qualitativ auf einen Leiter jeder Form, auf dem die Ladungsdichte und Feldstärke größer sind, wo der Krümmungsradius der Oberfläche kleiner ist, d.h. nahe Punkte und Kanten. Wenn das Feld in der Nähe eines Punktes die dielektrische Stärke der Luft übersteigt, wird die Luft leitend und der Punkt entlädt; der Blitzstab arbeitet auf diesem Prinzip. Mit $R_1 = 1\,\mathrm{cm}$ und $R_2 = 10\,\mathrm{cm}$ hat man $\sigma_1 = 10\,\sigma_2$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="0.662,1.346 0.551,1.395 0.436,1.435 0.318,1.466 0.198,1.487 0.077,1.498 -0.045,1.499 -0.166,1.491 -0.286,1.472 -0.405,1.444 -0.520,1.407 -0.632,1.360 -0.741,1.304 -0.844,1.240 -0.942,1.168 -1.033,1.088 -1.118,1.000 -1.195,0.906 -1.265,0.807 -1.326,0.702 -1.378,0.592 -1.422,0.478 -1.456,0.361 -1.480,0.242 -1.495,0.122 -1.500,0.000 -1.495,-0.122 -1.480,-0.242 -1.456,-0.361 -1.422,-0.478 -1.378,-0.592 -1.326,-0.702 -1.265,-0.807 -1.195,-0.906 -1.118,-1.000 -1.033,-1.088 -0.942,-1.168 -0.844,-1.240 -0.741,-1.304 -0.632,-1.360 -0.520,-1.407 -0.405,-1.444 -0.286,-1.472 -0.166,-1.491 -0.045,-1.499 0.077,-1.498 0.198,-1.487 0.318,-1.466 0.436,-1.435 0.551,-1.395 0.662,-1.346 3.4,0" vettori="0.0,1.6,0.0,2.25;-1.131,1.131,-1.591,1.591;-1.6,0.0,-2.25,0.0;-1.131,-1.131,-1.591,-1.591;-0.0,-1.6,-0.0,-2.25;2.075,0.763,2.472,1.57;2.075,-0.763,2.472,-1.57;3.5,0,5.2,0,E" etichette="-0.64,1.50,+;-1.65,0.49,+;-1.65,-0.65,+;-0.64,-1.66,+;2.17,0.68,+;2.17,-0.84,+;2.72,0.41,+;2.72,-0.57,+;3.13,0.21,+;3.13,-0.37,+;3.41,0.14,+" xmin=-2.6 xmax=5.6 ymin=-2.5 ymax=2.5 titolo="Bei einem spitzen Leiter sind Ladungsdichte und Feld dort am größten, wo der Krümmungsradius am kleinsten ist, also an der Spitze"}

:::dimostrazione
Die beiden Kugeln und der Draht bilden einen einzigen Leiter, daher durch den Satz auf dem gerätebezogenen Leiter sind sie bei dem gleichen Potential. Da die Kugeln weit auseinander liegen, ist das Potential jeder einzelnen Kugel das eines isolierten Raumes mit eigener Ladung, also
$$
\frac{k Q_1}{R_1} = \frac{k Q_2}{R_2}
\quad\Longrightarrow\quad
\frac{Q_1}{Q_2} = \frac{R_1}{R_2} .
$$
Die Dichte beträgt $\sigma_i = \dfrac{Q_i}{4\pi R_i^2}$, also $\dfrac{\sigma_1}{\sigma_2} = \dfrac{Q_1}{Q_2} \cdot \dfrac{R_2^2}{R_1^2} = \dfrac{R_2}{R_1}$.
:::
::::

## Kapazität eines Leiters und Kondensatoren

:::definizione{#capacita titolo="Fähigkeit eines isolierten Betriebsinhabers"}
Betrachten Sie einen isolierten Leiter, weit entfernt von anderen Körpern, mit Ladung $Q$ und Potential $V$, mit dem potenziellen Bezug auf Unendlichkeit. Die **Kapazität** des Leiters ist
$$
C = \frac{Q}{V} .
$$
Das Verhältnis hängt nicht von $Q$ ab. Die Multiplikation der Ladung mit einer Zahl vervielfacht die Dichte $\sigma$ an jedem Punkt, das Feld und das Potential mit derselben Zahl, weil Coulombs Gesetz in den Ladungen linear ist; daher hängt $C$ nur von der Form und Größe des Leiters ab. Die Einheit ist die **farad**, $1\,\mathrm{F} = 1\,\mathrm{C/V}$, und in der Praxis werden die Submultiple $1\,\mu\mathrm{F} = 10^{-6}\,\mathrm{F}$, $1\,\mathrm{nF} = 10^{-9}\,\mathrm{F}$, $1\,\mathrm{pF} = 10^{-12}\,\mathrm{F}$ verwendet. Die Kapazität misst, wie viel Ladung benötigt wird, um den Leiter zu einem bestimmten Potential zu bringen.
:::

::::teorema{#capacita-sfera titolo="Fähigkeit einer Leitsphäre"}
Eine isolierte leitende Kugel von Radius $R$ hat Kapazität
$$
C = 4\pi\varepsilon_0 R = \frac{R}{k} .
$$
Eine Kugel im Radius von $10\,\mathrm{cm}$ hat $C = \dfrac{0{,}10}{8{,}99 \cdot 10^{9}}\,\mathrm{F} \approx 11\,\mathrm{pF}$, und die Erde hat $R \approx 6{,}37 \cdot 10^{6}\,\mathrm{m}$, $C \approx 7{,}1 \cdot 10^{-4}\,\mathrm{F}$. Die Farade ist daher eine sehr große Einheit für isolierte Leiter.

:::dimostrazione
Die Ladung $Q$ ist gleichmäßig über die Oberfläche verteilt, daher ist das Feld nach Gauss' Gesetz außerhalb der Kugel das einer Punktladung $Q$ in der Mitte platziert. Das Potential an der Oberfläche, mit Bezug auf die Unendlichkeit, ist daher $V = \dfrac{kQ}{R}$, und $C = \dfrac{Q}{V} = \dfrac{R}{k} = 4\pi\varepsilon_0 R$.
:::
::::

:::definizione{#condensatore titolo="Kondensator"}
Ein **Kondensator** ist ein System aus zwei Leitern, die als "**armaturen**" bezeichnet werden, die vollständig induzierend sind, d. h., alle Feldlinien, die von einer Kondensatorplatte ausgehen, müssen auf der anderen enden. Unter diesen Bedingungen tragen die Platten gegenüberliegende Ladungen $+Q$ und $-Q$ und die Kapazität des Kondensators ist
$$
C = \frac{Q}{\Delta V} ,
$$
wobei $\Delta V = V_+ - V_- > 0$ die mögliche Differenz zwischen der positiven und der negativen Platte ist und $Q > 0$ die Ladung der positiven Platte ist. Was den isolierten Leiter betrifft, so hängt $C$ nur von der Geometrie der Platten und vom Material zwischen ihnen ab. Ein Kondensator, der an einen Generator angeschlossen ist, der den Unterschied zwischen Potential $\Delta V$ aufrechterhält, wird mit $Q = C\,\Delta V$ geladen; die Kondensatoren dienen zur Speicherung von Ladung und Energie in den Stromkreisen, und für das Auf- und Entladen durch einen Widerstandsgeber wird auf das Thema über Strom und Gleichstrom verwiesen. In Schaltungen wird der Kondensator als zwei parallele Segmente gezeichnet.
:::

:::osservazione{#calcolo-capacita titolo="Wie man eine Kapazität berechnet"}
Die Kapazität eines Kondensators wird in vier Schritten erreicht.

1. Die Ladungen $+Q$ und $-Q$ den Platten zuweisen.
2. Berechnen Sie das Feld zwischen den Platten, in der Regel mit Gauß' Gesetz Nutzung der Symmetrie.
3. Berechnen $\Delta V = \displaystyle\int_{+}^{-} \vec{E} \cdot d\vec{\ell}$ entlang eines Pfades von der positiven zur negativen Platte.
4. Berechnen $C = \dfrac{Q}{\Delta V}$; die Ladung $Q$ storniert, wie erwartet aus der Definition.

Das Verfahren wird in den folgenden drei Fällen angewendet, und es kann für jede ausreichend symmetrische Geometrie wiederholt werden.
:::

## Platten-, Kugel- und Zylinderkondensator

::::teorema{#condensatore-piano titolo="Plattenkondensator"}
Betrachten wir zwei flache parallele Platten der Fläche $A$, in einem Abstand $d$ viel kleiner als ihre Abmessungen, im Vakuum, und vernachlässigen Kanteneffekte. Die Kapazität ist
$$
C = \frac{\varepsilon_0 A}{d} ,
$$
und zwischen den Platten ist das Feld gleichmäßig, senkrecht zu den Platten, mit der Größenordnung
$$
E = \frac{\sigma}{\varepsilon_0} = \frac{\Delta V}{d} , \qquad \sigma = \frac{Q}{A} .
$$
Die Kapazität erhöht sich mit der Fläche und nimmt mit der Entfernung ab. Mit $A = 1{,}0\,\mathrm{m^2}$ und $d = 1{,}0\,\mathrm{mm}$ erhält man $C = \dfrac{8{,}85 \cdot 10^{-12} \cdot 1{,}0}{1{,}0 \cdot 10^{-3}}\,\mathrm{F} = 8{,}85\,\mathrm{nF}$; Kapazitäten der Ordnung einer Mikrofanade erfordern daher große Flächen, kleine Entfernungen und eine Dielektrik zwischen den Platten.

::grafico{unicolore=1 assi=0 uguale=1 linee="1,0 1,3;5,0 5,3" vettori="1.4,0.6,4.6,0.6;1.4,1.2,4.6,1.2;1.4,1.8,4.6,1.8;1.4,2.4,4.6,2.4,E" segmenti="1,-0.35,5,-0.35" etichette="1.08,0.22,+;1.08,0.82,+;1.08,1.42,+;1.08,2.02,+;1.08,2.62,+;4.75,0.22,−;4.75,0.82,−;4.75,1.42,−;4.75,2.02,−;4.75,2.62,−;2.95,-0.75,d;0.6,3.25,+Q;4.75,3.25,−Q" xmin=-0.5 xmax=6.5 ymin=-1 ymax=3.5 titolo="Im Plattenkondensator liegen die Ladungen $+Q$ und $-Q$ auf den einander zugewandten Plattenseiten. Dazwischen herrscht das homogene Feld $E = \dfrac{\sigma}{\varepsilon_0}$"}

:::dimostrazione
Die Ladungen $\pm Q$ ordnen sich auf den nach außen gerichteten Seiten der Platten mit gleichmäßigen Dichten $\pm\sigma$ an und jede Seite, die als unendliche Ebene behandelt wird, erzeugt ein Feld von der Stärke $\dfrac{\sigma}{2\varepsilon_0}$, das von der positiven Seite und in Richtung der negativen Seite weggerichtet wird. Zwischen den Platten haben die beiden Felder die gleiche Richtung und fügen hinzu, außerhalb haben sie entgegengesetzte Richtungen und kündigen, daher zwischen den Platten $E = \dfrac{\sigma}{\varepsilon_0}$, in Übereinstimmung mit **Coulombs Satz**. Das Feld ist homogen, daher entlang eines Segments senkrecht zu den Platten
$$
\Delta V = \int_{+}^{-} \vec{E} \cdot d\vec{\ell} = E\,d = \frac{Q\,d}{\varepsilon_0 A}
\quad\Longrightarrow\quad
C = \frac{Q}{\Delta V} = \frac{\varepsilon_0 A}{d} .
$$
:::
::::

::::teorema{#condensatore-sferico titolo="Kugelkondensator"}
Betrachten wir zwei konzentrische sphärische Platten, eine leitende Kugel des Radius $R_1$ und eine leitende Schale des inneren Radius $R_2 > R_1$, mit Vakuum dazwischen. Die Kapazität ist
$$
C = 4\pi\varepsilon_0\,\frac{R_1 R_2}{R_2 - R_1} .
$$
Für $R_2 \to +\infty$ gewinnt man die Kapazität der isolierten Kugel, $4\pi\varepsilon_0 R_1$. Wenn stattdessen der Abstand $d = R_2 - R_1$ viel kleiner als $R_1$ ist, haben wir $R_1 R_2 \approx R_1^2$ und $C \approx \dfrac{\varepsilon_0 \cdot 4\pi R_1^2}{d}$, das heißt die Formel des Plattenkondensators mit dem Bereich der Kugel. Mit $R_1 = 10\,\mathrm{cm}$ und $R_2 = 11\,\mathrm{cm}$ erhalten wir $C \approx 1{,}2 \cdot 10^{-10}\,\mathrm{F} = 120\,\mathrm{pF}$.

::grafico{f="4/x^2+0*sqrt((x-1)*(2.5-x))" punti="1,4,pieno;2.5,0.64,pieno;1,0,vuoto;2.5,0,vuoto" segmenti="1,0,1,4;2.5,0,2.5,0.64" xmin=0 xmax=3.6 ymin=-0.4 ymax=4.8 nomi="r,E" legenda="E(r)" titolo="Beim Kugelkondensator mit $R_1 = 1$ und $R_2 = 2{,}5$ beträgt das Feld zwischen den Elektroden $E = \dfrac{Q}{4\pi\varepsilon_0 r^2}$ und verschwindet für $r < R_1$ und für $r > R_2$"}

:::dimostrazione
Die Ladung $+Q$ der inneren Kugel und $-Q$ der Schale zuweisen. Für $R_1 < r < R_2$ umschließt die kugelförmige Oberfläche des Radius $r$ die Ladung $Q$, daher ist das Feld durch **Gauss's Gesetz** und kugelförmige Symmetrie radial mit der Magnitude $E(r) = \dfrac{Q}{4\pi\varepsilon_0 r^2}$. die sich entlang eines Radius integrieren,
$$
\Delta V = \int_{R_1}^{R_2} \frac{Q}{4\pi\varepsilon_0 r^2}\,dr = \frac{Q}{4\pi\varepsilon_0} \left( \frac{1}{R_1} - \frac{1}{R_2} \right) = \frac{Q}{4\pi\varepsilon_0}\,\frac{R_2 - R_1}{R_1 R_2} ,
$$
$C = \dfrac{Q}{\Delta V} = 4\pi\varepsilon_0\,\dfrac{R_1 R_2}{R_2 - R_1}$.
:::
::::

::::teorema{#condensatore-cilindrico titolo="Zylinderkondensator"}
Betrachten wir zwei koaxiale zylindrische Platten der Länge $\ell$, einen leitenden Zylinder des Radius $a$ und eine zylindrische Schale des inneren Radius $b > a$, mit Vakuum zwischen und $\ell$ viel größer als $b$, so dass Kanteneffekte sind zu vernachlässigen. Die Kapazität ist
$$
C = \frac{2\pi\varepsilon_0\,\ell}{\ln \dfrac{b}{a}} .
$$
Die Kapazität ist proportional zur Länge, und die **Kapazität pro Stücklänge** $\dfrac{C}{\ell}$ hängt nur vom Verhältnis $\dfrac{b}{a}$ ab. Das Modell beschreibt das Koaxialkabel; mit $b = 2a$ erhält man $\dfrac{C}{\ell} = \dfrac{2\pi \cdot 8{,}85 \cdot 10^{-12}}{\ln 2}\,\mathrm{F/m} \approx 80\,\mathrm{pF/m}$.

:::dimostrazione
Die Ladung $+Q$ dem Innenzylinder und $-Q$ der Schale zuordnen, mit linearer Dichte $\lambda = \dfrac{Q}{\ell}$. Für $a < r < b$ gilt **Gauss' Gesetz** auf einen koaxialen Zylinder mit Radius $r$ und Länge $h$. Durch Symmetrie ist das Feld radial und der Fluss durchquert nur die Seitenfläche, also $E \cdot 2\pi r h = \dfrac{\lambda h}{\varepsilon_0}$ und $E(r) = \dfrac{\lambda}{2\pi\varepsilon_0 r}$. die sich entlang eines Radius integrieren,
$$
\Delta V = \int_a^b \frac{\lambda}{2\pi\varepsilon_0 r}\,dr = \frac{\lambda}{2\pi\varepsilon_0} \ln\frac{b}{a} = \frac{Q}{2\pi\varepsilon_0\,\ell} \ln\frac{b}{a} ,
$$
$C = \dfrac{Q}{\Delta V} = \dfrac{2\pi\varepsilon_0\,\ell}{\ln \dfrac{b}{a}}$.
:::
::::

## Reihen- und Parallelschaltung von Kondensatoren

::::teorema{#condensatori-in-parallelo titolo="Kondensatoren parallel"}
Betrachten wir $n$ Kondensatoren der Kapazität $C_1, \dots, C_n$ in **parallel** angeschlossen, das heißt, mit den Platten auf der einen Seite mit dem gleichen Draht und denen auf der anderen Seite mit einem zweiten Draht verbunden. Das System entspricht einem einzigen Kondensator der Kapazität
$$
C_{\text{Gl}} = C_1 + C_2 + \dots + C_n .
$$
Alle Kondensatoren haben den gleichen Potentialdifferenz $\Delta V$, und die Ladung wird im Verhältnis zu den Kapazitäten geteilt, $Q_i = C_i\,\Delta V$. Die äquivalente Kapazität ist größer als die Kapazität jedes Kondensators; zwei Kondensatoren von $2{,}0\,\mu\mathrm{F}$ und $3{,}0\,\mu\mathrm{F}$ parallel entsprechen $5{,}0\,\mu\mathrm{F}$.

::grafico{assi=0 uguale=1 linee="0,0 0,1.35;-0.2,1.35 0.2,1.35;-0.4,1.65 0.4,1.65;0,1.65 0,3 6,3 6,1.65;5.6,1.65 6.4,1.65;5.6,1.35 6.4,1.35;6,1.35 6,0 0,0;3,3 3,1.65;2.6,1.65 3.4,1.65;2.6,1.35 3.4,1.35;3,1.35 3,0" punti="3,3,pieno;3,0,pieno" etichette="0.5,1.75,+;0.35,1.05,−;-1.05,1.4,ΔV;3.55,1.4,C₁;6.55,1.4,C₂" xmin=-1.4 xmax=7.4 ymin=-0.5 ymax=3.5 titolo="Bei parallelen Kondensatoren haben die mit demselben Draht verbundenen Platten dasselbe Potenzial. Daher ist $\Delta V$ für alle Kondensatoren gleich"}

:::dimostrazione
Die Platten, die mit demselben Draht verbunden sind, bilden einen einzigen Leiter, daher sind sie durch den Satz am geräteseitigen Leiter gleich potential; daher hat jeder Kondensator den gleichen $\Delta V$ und die Ladung $Q_i = C_i\,\Delta V$. Die von der Quelle gelieferte Gesamtladung ist
$$
Q = Q_1 + \dots + Q_n = (C_1 + \dots + C_n)\,\Delta V ,
$$
und das Verhältnis $\dfrac{Q}{\Delta V}$ ist die Summe der Kapazitäten.
:::
::::

::::teorema{#condensatori-in-serie titolo="Kondensatoren in Reihe"}
Als $n$ Kondensatoren, die ursprünglich aus dem Abwasser entleert wurden, gelten $C_1, \dots, C_n$, die in **Serie**, d. h. einer nach dem anderen, mit der negativen Kondensatorplatte jedes einzelnen verbunden sind, die mit der positiven Kondensatorplatte des nächsten verbunden ist. Das System entspricht einem einzigen Kondensator der Kapazität $C_{\text{Gl}}$ mit
$$
\frac{1}{C_{\text{Gl}}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots + \frac{1}{C_n} .
$$
Alle Kondensatoren haben die gleiche Ladung $Q$ und der mögliche Unterschied wird im umgekehrten Verhältnis zu den Kapazitäten geteilt, $\Delta V_i = \dfrac{Q}{C_i}$, daher hat der Kondensator mit der kleinsten Kapazität die größte Spannung. Die entsprechende Kapazität ist kleiner als die kleinste Kapazität; bei zwei Kondensatoren $C_{\text{Gl}} = \dfrac{C_1 C_2}{C_1 + C_2}$ und $2{,}0\,\mu\mathrm{F}$ und $3{,}0\,\mu\mathrm{F}$ wird $1{,}2\,\mu\mathrm{F}$ erreicht.

::grafico{assi=0 uguale=1 linee="0,0 0,1.35;-0.2,1.35 0.2,1.35;-0.4,1.65 0.4,1.65;0,1.65 0,3 2.35,3;2.35,2.6 2.35,3.4;2.65,2.6 2.65,3.4;2.65,3 4.35,3;4.35,2.6 4.35,3.4;4.65,2.6 4.65,3.4;4.65,3 6,3 6,0 0,0" etichette="0.5,1.75,+;0.35,1.05,−;-1.05,1.4,ΔV;2.25,3.65,C₁;4.25,3.65,C₂;2.0,3.1,+;2.85,3.1,−;4.0,3.1,+;4.85,3.1,−" xmin=-1.4 xmax=7 ymin=-0.5 ymax=4.1 titolo="Bei Kondensatoren in Reihe bilden die miteinander verbundenen und nach außen isolierten inneren Platten einen neutralen Leiter. Alle Kondensatoren tragen dieselbe Ladung $Q$"}

:::dimostrazione
Die negative Platte eines Kondensators und die positive Platte des nächsten, mit dem Draht, der sie verbindet, bilden einen isolierten Leiter, der zunächst unbeladen ist, also mit Null-Gesamtladung durch Erhaltung der Ladung. Wenn die positive Platte des ersten Kondensators die Ladung $Q$ erhält, durch vollständige elektrostatische Induktion seine negative Platte trägt $-Q$, daher die positive Platte des zweiten trägt $+Q$ usw.; daher hat jeder Kondensator Ladung $Q$. Die möglichen Unterschiede fügen sich entlang der Reihe,
$$
\Delta V = \Delta V_1 + \dots + \Delta V_n = Q \left( \frac{1}{C_1} + \dots + \frac{1}{C_n} \right) ,
$$
und $\dfrac{\Delta V}{Q} = \dfrac{1}{C_{\text{Gl}}}$ gibt den Anspruch.
:::
::::

:::esempio{titolo="Verringerung eines Kondensatornetzes"}
Ein Kondensator $C_1 = 3{,}0\,\mu\mathrm{F}$ ist in Reihe an den Parallelen $C_2 = 2{,}0\,\mu\mathrm{F}$ und $C_3 = 4{,}0\,\mu\mathrm{F}$ angeschlossen, und auf die Netzleiter wird die Differenz von Potential $\Delta V = 12\,\mathrm{V}$ angewendet. Zuerst wird die Parallelkombination durch $C_{23} = C_2 + C_3 = 6{,}0\,\mu\mathrm{F}$ ersetzt, dann die Serie durch
$$
C_{\text{Gl}} = \frac{C_1 C_{23}}{C_1 + C_{23}} = \frac{3{,}0 \cdot 6{,}0}{9{,}0}\,\mu\mathrm{F} = 2{,}0\,\mu\mathrm{F} .
$$
Die von der Quelle gelieferte Ladung beträgt $Q = C_{\text{Gl}}\,\Delta V = 24\,\mu\mathrm{C}$, und sie ist auch die Ladung von $C_1$ und der parallelen Kombination. $\Delta V_1 = \dfrac{24}{3{,}0}\,\mathrm{V} = 8{,}0\,\mathrm{V}$ und die parallele Kombination haben $\Delta V_{23} = 4{,}0\,\mathrm{V}$, von denen $Q_2 = 8{,}0\,\mu\mathrm{C}$ und $Q_3 = 16\,\mu\mathrm{C}$. Mit anderen Worten, das Netz wird rückwärts durchquert, vom äquivalenten Kondensator zu den einzelnen Kondensatoren.
:::

## Energie des Kondensators und des elektrischen Feldes

::::teorema{#energia-condensatore titolo="Energie eines Lastkondensators"}
Ein $C$ Kapazität Kondensator mit Ladung $Q$ und Potentialdifferenz $\Delta V$ speichert elektrisches Potential
$$
U = \frac{Q^2}{2C} = \frac{1}{2} C\,\Delta V^2 = \frac{1}{2} Q\,\Delta V .
$$
Die Energie entspricht der Arbeit, die zum Aufladen des Kondensators benötigt wird, und sie wird zurückgegeben, wenn der Kondensator entlädt, zum Beispiel im Blitz einer Kamera. Von den drei Formen ist die bequeme die, die die Menge enthält, die konstant im Problem bleibt: $\dfrac{Q^2}{2C}$ für einen isolierten Kondensator, $\dfrac{1}{2} C\,\Delta V^2$ für einen Kondensator, der an eine Quelle angeschlossen ist. Ein Kondensator von $100\,\mu\mathrm{F}$ zu $50\,\mathrm{V}$ Lagerung $U = \dfrac{1}{2} \cdot 100 \cdot 10^{-6} \cdot 50^2\,\mathrm{J} = 0{,}125\,\mathrm{J}$.

::grafico{f="2*x+0*sqrt(x*(3-x))" area="2*x;0;0;3" segmenti="3,0,3,6;0,6,3,6" punti="3,6,pieno" etichette="1.9,1.4,U" xmin=-0.4 xmax=4 ymin=-0.6 ymax=7.4 nomi="q,ΔV" legenda="\Delta V(q)" titolo="Beim Laden wächst $\Delta V = \dfrac{q}{C}$ linear mit $q$. Die Arbeit zur Erhöhung der Ladung von $0$ auf $Q$ ist die Dreiecksfläche $\dfrac{1}{2} Q\,\Delta V$"}

:::dimostrazione
Der Kondensator wird durch den Transport von Ladung in kleinen Mengen $dq$ von der negativen auf die positive Platte geladen. Wenn die Ladung der positiven Platte $q$ ist, ist die mögliche Differenz $\dfrac{q}{C}$, daher die Arbeit, $dq$ gegen die elektrische Kraft zu transportieren $dW = \dfrac{q}{C}\,dq$. Die Gesamtarbeit von $q = 0$ bis $q = Q$ ist
$$
W = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C} ,
$$
und diese Arbeit bleibt als potentielle Energie gespeichert $U$. Die beiden anderen Formen folgen durch Ersatz $Q = C\,\Delta V$.
:::
::::

::::teorema{#densita-energia titolo="Energiedichte des elektrischen Feldes"}
In einer Region des leeren Raumes, wo es das elektrische Feld $\vec{E}$, die Energie pro Stück Volumen ist
$$
u = \frac{1}{2} \varepsilon_0 E^2 ,
$$
die in $\mathrm{J/m^3}$ gemessen wird. Die Energie eines Ladungssystems kann daher als in der Region verteilt betrachtet werden, die von dem Feld besetzt ist, mit Dichte $u$, und es wird durch die Integration $u$ über das Volumen erhalten. Die Formel wird für den Plattenkondensator abgeleitet und hält für jedes elektrostatische Feld im Vakuum. Wo $E = 1{,}0 \cdot 10^{6}\,\mathrm{V/m}$ wir $u = \dfrac{1}{2} \cdot 8{,}85 \cdot 10^{-12} \cdot 10^{12}\,\mathrm{J/m^3} \approx 4{,}4\,\mathrm{J/m^3}$ haben.

:::dimostrazione
In einem Plattenkondensator ist das Feld gleichmäßig und zwischen den Platten auf das Volumen $A\,d$ beschränkt. Da $C = \dfrac{\varepsilon_0 A}{d}$ und $\Delta V = E\,d$ ist die Energie des Kondensators
$$
U = \frac{1}{2} \frac{\varepsilon_0 A}{d}\,(E\,d)^2 = \frac{1}{2} \varepsilon_0 E^2 \cdot A\,d ,
$$
Daher ist die Energie pro Volumeneinheit $u = \dfrac{U}{A\,d} = \dfrac{1}{2} \varepsilon_0 E^2$.
:::
::::

::::teorema{#forza-tra-armature titolo="Kraft zwischen den Kondensatorplatten eines Plattenkondensators"}
Die Platten eines Plattenkondensators mit Ladung $Q$ ziehen sich mit einer Kraft von der Größe an
$$
F = \frac{Q^2}{2\varepsilon_0 A} = \frac{1}{2} \varepsilon_0 E^2 A .
$$
Die Kraft entspricht der Energiedichte mal der Fläche, und sie entspricht dem Feld $\dfrac{\sigma}{2\varepsilon_0}$, das allein von einer Platte erzeugt wird, und wirkt auf die Ladung $Q$ der anderen; in der Tat, das Gesamtfeld $\dfrac{\sigma}{\varepsilon_0}$ beinhaltet auch den Beitrag der Platte, auf die die Kraft wirkt, und eine Platte übt keine Kraft auf sich selbst. Mit $A = 0{,}010\,\mathrm{m^2}$ und $Q = 0{,}10\,\mu\mathrm{C}$ erhalten wir $F = \dfrac{(1{,}0 \cdot 10^{-7})^2}{2 \cdot 8{,}85 \cdot 10^{-12} \cdot 0{,}010}\,\mathrm{N} \approx 0{,}056\,\mathrm{N}$.

:::dimostrazione
Betrachten Sie den isolierten Kondensator, also mit konstanten $Q$, und bewegen Sie langsam eine Platte weg von $dx$ mit einer äußeren Kraft, die die Anziehung ausgleicht. Die Energie mit den Platten im Abstand $x$ ist $U(x) = \dfrac{Q^2}{2C} = \dfrac{Q^2\,x}{2\varepsilon_0 A}$. Die Arbeit der äußeren Kraft, $F\,dx$, entspricht der Energieerhöhung $dU$, weil der Kondensator isoliert ist und keine Quelle funktioniert; daher
$$
F = \frac{dU}{dx} = \frac{Q^2}{2\varepsilon_0 A} ,
$$
und mit $Q = \sigma A = \varepsilon_0 E A$ erhalten Sie $F = \dfrac{1}{2} \varepsilon_0 E^2 A$.
:::
::::

## Dielektrika

:::teorema{#condensatore-con-dielettrico titolo="Kondensator mit dielektrischer"}
Es ist ein experimentelles Gesetz. Wenn der Raum zwischen den Kondensatorplatten eines Kondensators Kapazität $C_0$ im Vakuum gefüllt *vollständig* einem homogenen Isotrop, genannt **Dielektrikum**, die Fähigkeit wird
$$
C = \varepsilon_r\,C_0 , \qquad \varepsilon_r \geq 1 ,
$$
wobei $\varepsilon_r$ eine Zahl ist, die nur vom Material abhängt, unabhängig von der Form des Kondensators. Das Gesetz ermöglicht es, größere Kapazitäten für die gleichen Abmessungen zu erhalten, und aus diesem Grund enthalten echte Kondensatoren ein Dielektrikum. Zum Beispiel hat ein $10\,\mathrm{pF}$ Kondensator im Vakuum mit Teflon gefüllt, mit $\varepsilon_r \approx 2{,}1$, Kapazität $21\,\mathrm{pF}$.
:::

:::definizione{#costante-dielettrica-relativa titolo="Relative Permittivität"}
Die dimensionslose Nummer $\varepsilon_r$ im Gesetz des Kondensators mit einem Dielektrikum wird die **relative Permittivität** des Materials genannt, und das Produkt $\varepsilon = \varepsilon_0\,\varepsilon_r$ wird die absolute Permittivität genannt. Vakuum hat $\varepsilon_r = 1$, Luft $\varepsilon_r \approx 1{,}0006$, Polyethylen $\varepsilon_r \approx 2{,}3$, Glaswerte etwa zwischen $4$ und $10$ und Wasser $\varepsilon_r \approx 80$. Da $\varepsilon_r$ Luft von $1$ um weniger als einen Teil von tausend unterscheidet, wird in Problemen Luft als Vakuum behandelt. Die Kapazität eines mit einem Dielektrikum gefüllten Kondensators wird durch den Austausch von $\varepsilon_0$ durch $\varepsilon$ erreicht; z. B. hat ein gefüllter Plattenkondensator $C = \dfrac{\varepsilon_0 \varepsilon_r A}{d}$.
:::

:::osservazione{#polarizzazione titolo="Polarisierung der Dielektrizität"}
In einer dielektrischen Maschine können sich die *Nicht* Ladungen über makroskopische Distanzen bewegen. In einem elektrischen Feld deformiert sich jedes Molekül jedoch oder orientiert sich selbst und wird zu einem kleinen Dipol, das mit dem Feld ausgerichtet ist; das Dielektrikum soll **polarisiert sein**. In einem homogenen Dielektrikum kompensieren sich die Ladungen der benachbarten Dipole, während auf den Seitenflächen neben den Platten eine Schicht von **Polarisationsladungen** bleibt, negativ nahe der positiven Platte und positiv nahe der negativen. Das Feld dieser Ladungen ist dem der freien Ladungen der Platten entgegengesetzt und reduziert es. Für den Dipol in einem elektrischen Feld siehe das Thema auf dem elektrischen Feld.
:::

::::teorema{#campo-nel-dielettrico titolo="Feld und Polarisationsladungen"}
Betrachten Sie einen Plattenkondensator mit freier Ladungsdichte $\sigma$ auf den Platten, komplett gefüllt mit einem Dielektrikum mit relativer Erlaubbarkeit $\varepsilon_r$ und lassen Sie $E_0 = \dfrac{\sigma}{\varepsilon_0}$ das Feld sein, das im Vakuum mit der gleichen Ladung vorhanden wäre. Im Dielektrikum sind das Feld und die Dichte der Polarisationsladungen
$$
E = \frac{E_0}{\varepsilon_r} = \frac{\sigma}{\varepsilon_0 \varepsilon_r} ,
\qquad
\sigma_p = \sigma \left( 1 - \frac{1}{\varepsilon_r} \right) .
$$
Die Dichte $\sigma_p$ ist kleiner als $\sigma$. Daher wird das Feld schwächer, ohne zu verschwinden. Im Grenzfall $\varepsilon_r \to +\infty$ ergäbe sich $\sigma_p = \sigma$ und das Feld wäre wie in einem Leiter null. Aus demselben Grund ist die anziehende oder abstoßende Kraft zwischen zwei Punktladungen in einem Dielektrikum um den Faktor $\varepsilon_r$ kleiner als im Vakuum. Die Energiedichte im Dielektrikum beträgt $u = \dfrac{1}{2} \varepsilon_0 \varepsilon_r E^2$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="1,0 5,0 5,3 1,3" linee="1,0 1,3;5,0 5,3" vettori="1.85,0.3,4.15,0.3;1.85,1.5,4.15,1.5,E;1.85,2.7,4.15,2.7" etichette="1.08,0.22,+;1.08,0.82,+;1.08,1.42,+;1.08,2.02,+;1.08,2.62,+;4.75,0.22,−;4.75,0.82,−;4.75,1.42,−;4.75,2.02,−;4.75,2.62,−;1.43,0.52,−;1.43,1.12,−;1.43,1.72,−;1.43,2.32,−;4.41,0.52,+;4.41,1.12,+;4.41,1.72,+;4.41,2.32,+;0.7,3.3,σ;1.25,3.3,−σₚ;4.25,3.3,+σₚ;4.85,3.3,−σ" xmin=-0.5 xmax=6.5 ymin=-0.3 ymax=3.7 titolo="Im polarisierten Dielektrikum schwächen die Polarisationsladungen $\mp\sigma_p$ an den Plattenseiten das Feld auf $E = \dfrac{E_0}{\varepsilon_r}$ ab"}

:::dimostrazione
Bei gleicher Ladung $Q$ beträgt für das Gesetz des Kondensators mit dielektrischem Potential der Potentialdifferenz $\Delta V = \dfrac{Q}{\varepsilon_r C_0} = \dfrac{\Delta V_0}{\varepsilon_r}$. Das Feld ist homogen, daher $E = \dfrac{\Delta V}{d} = \dfrac{E_0}{\varepsilon_r}$. Dann wenden Sie **Gauss' Gesetz** auf einen kleinen Zylinder mit einem Sockel innerhalb der positiven Platte und der andere in der Dielektrik. Die pro Flächeneinheit beiliegende Ladung ist die freie Ladung der Platte, $\sigma$, plus die Polarisationsladung der Oberfläche der Dielektrik, $-\sigma_p$, daher
$$
E = \frac{\sigma - \sigma_p}{\varepsilon_0}
\quad\Longrightarrow\quad
\sigma_p = \sigma - \varepsilon_0 E = \sigma - \frac{\sigma}{\varepsilon_r} = \sigma \left( 1 - \frac{1}{\varepsilon_r} \right) .
$$
:::
::::

:::osservazione{#inserimento-del-dielettrico titolo="Einfügen einer dielektrischen konstanten Ladung und konstanter Spannung"}
Wird ein Dielektrikum eingesetzt, bis er einen geladenen Kondensator füllt, hängt der Effekt davon ab, welche Menge konstant bleibt.

- Isolierter Kondensator: Die Ladung $Q$ bleibt konstant, $\Delta V$ und $E$ werden $\varepsilon_r$ mal kleiner und die Energie $U = \dfrac{Q^2}{2C}$ wird $\dfrac{U_0}{\varepsilon_r}$. Die Energie sinkt, weil das Feld den Dielektrikum nach innen zieht und positiv daran arbeitet.
- Kondensator an eine Quelle angeschlossen: der potentielle Unterschied $\Delta V$ bleibt konstant, daher bleibt das Feld $E = \dfrac{\Delta V}{d}$ unverändert, die Ladung wird $\varepsilon_r Q_0$ und die Energie $U = \dfrac{1}{2} C\,\Delta V^2$ wird $\varepsilon_r U_0$. Die Quelle bewegt die Ladung $(\varepsilon_r - 1)\,Q_0$ und verrichtet die Arbeit $W_{\text{gen}} = \Delta V\,(\varepsilon_r - 1)\,Q_0$, die doppelt so viel Energie wie die Energie ist; die Hälfte der Arbeit geht auf das Feld und die Hälfte ist die Arbeit, die vom Feld auf dem Dielektrikum, wenn es eingeht.
:::

:::definizione{#rigidita-dielettrica titolo="Durchschlagfestigkeit"}
Die **Dielektrische Starrheit** einer Isoliervorrichtung ist das maximal $E_{\max}$ Modul des elektrischen Feldes, das das Material trägt, ohne Leiter zu werden. Über diesen Wert hinaus tritt eine Entladung im Material auf, und der Kondensator ist beschädigt oder entladungen. Für Luft unter normalen Bedingungen $E_{\max} \approx 3 \cdot 10^{6}\,\mathrm{V/m}$. In einem Plattenkondensator beträgt der maximale mögliche Unterschied, der aufgetragen werden kann, $\Delta V_{\max} = E_{\max}\,d$; bei $1{,}0\,\mathrm{mm}$ Luft erhält man etwa $3\,\mathrm{kV}$. Die in Kondensatoren verwendeten festen Dielektrikatoren haben in der Regel eine höhere Dielektrikfestigkeit als Luft und erhöhen somit sowohl die Kapazität als auch die Betriebsspannung.
:::

## Teilweise mit einem Dielektrikum gefüllte Kondensatoren

::::teorema{#condensatore-parzialmente-riempito titolo="Dielektrische Platte parallel zu den Kondensatorplatten"}
In einem Plattenkondensator von Bereich $A$ und Trennung $d$ mit vernachlässigbaren Kanteneffekten eine dielektrische Platte mit relativer Erlaubbarkeit $\varepsilon_r$, Dicke $s < d$ und Fläche $A$ parallel zu den Platten einsetzen. Die Kapazität wird
$$
C = \frac{\varepsilon_0 A}{d - s + \dfrac{s}{\varepsilon_r}} .
$$
Die Kapazität hängt nur von der Dicke der Platte ab, und ihre Lage zwischen den Platten ist irrelevant. Der Kondensator entspricht zwei Kondensatoren in Reihe, einer von $d - s$ Dicke im Vakuum und einer von $s$ Dicke, die mit Dielektrik gefüllt sind. Mit $s = \dfrac{d}{2}$ und $\varepsilon_r = 3$ erhält man $C = \dfrac{\varepsilon_0 A}{\dfrac{d}{2} + \dfrac{d}{6}} = \dfrac{3}{2}\,C_0$.

::grafico{unicolore=1 assi=0 uguale=1 poligoni="3,0 5,0 5,3 3,3" linee="1,0 1,3;5,0 5,3" vettori="1.15,0.4,2.85,0.4;1.15,1.1,2.85,1.1;1.15,1.8,2.85,1.8;1.15,2.5,2.85,2.5,E₀;3.15,0.75,4.85,0.75;3.15,2.15,4.85,2.15,E" segmenti="1,-0.35,3,-0.35;3,-0.35,5,-0.35" etichette="1.75,-0.75,d − s;3.95,-0.75,s;3.9,1.35,εᵣ" xmin=-0.5 xmax=6.5 ymin=-1 ymax=3.4 titolo="Bei einer dielektrischen Schicht der Dicke $s$ parallel zu den Platten beträgt das Feld $E_0$ im Vakuum und $E = \dfrac{E_0}{\varepsilon_r}$ in der Schicht"}

:::dimostrazione
Die freie Ladung $\pm Q$ der Platten hat die Dichte $\sigma = \dfrac{Q}{A}$. Im Vakuum ist das Feld $E_0 = \dfrac{\sigma}{\varepsilon_0}$, und in der Platte, durch den Theorem auf Feld und Polarisation Ladungen, es ist $\dfrac{E_0}{\varepsilon_r}$. die Beiträge der Strecken im Vakuum, der Gesamtdicke $d - s$ und der Dehnung in der Platten,
$$
\Delta V = E_0\,(d - s) + \frac{E_0}{\varepsilon_r}\,s = \frac{Q}{\varepsilon_0 A} \left( d - s + \frac{s}{\varepsilon_r} \right) ,
$$
und $C = \dfrac{Q}{\Delta V}$ gibt den Anspruch. Die Lage der Platte ändert sich nur, wie die Dehnung im Vakuum geteilt wird, und nicht ihre Gesamtlänge $d - s$.
:::
::::

::::teorema{#dielettrico-affiancato titolo="Dielektrische, die einen Teil des Gebiets besetzt"}
In einem Plattenkondensator der Fläche $A$ und der Trennung $d$ füllt ein Dielektrikum mit relativer Erlaubbarkeit $\varepsilon_r$ die gesamte Dicke über einen Teil $A_1$ der Fläche, während der verbleibende Teil $A_2 = A - A_1$ leer ist. Die Kapazität ist
$$
C = \frac{\varepsilon_0 \left( A_2 + \varepsilon_r A_1 \right)}{d} .
$$
Der Kondensator entspricht zwei Kondensatoren parallel. In den beiden Teilen ist das Feld gleich, $E = \dfrac{\Delta V}{d}$, während die freie Ladungsdichte auf den Platten $\varepsilon_0 E$ im leeren Teil und $\varepsilon_r \varepsilon_0 E$ im Teil mit der Dielektrik beträgt. Wenn die Dielektrikum die Hälfte der Fläche, $C = \dfrac{1 + \varepsilon_r}{2}\,C_0$.

:::dimostrazione
Die beiden Teile teilen sich die Platten, sie haben also den gleichen Potentialdifferenz $\Delta V$; sie sind also zwei parallele Kondensatoren, die Kapazität $\dfrac{\varepsilon_0 \varepsilon_r A_1}{d}$ und $\dfrac{\varepsilon_0 A_2}{d}$. Durch den Satz auf **Kapazitäten in paralleler** ist die Kapazität die Summe der beiden.
:::
::::

:::osservazione{#lastra-conduttrice titolo="Die Leiterplatte zwischen den Kondensatorplatten"}
Wird eine ungeladene *leitende* Platten mit einer Dicke von $s$ und einer Fläche von $A$ parallel zu den Platten zwischen die Platten eines Plattenkondensators eingefügt, so ist das Feld in der Platten gleich Null und die Ladungen $-Q$ und $+Q$ werden auf ihren Streben induziert. Der Kondensator entspricht zwei Vakuumkondensatoren in Reihe, mit Dicken, die bis zu $d - s$ ergeben, daher
$$
C = \frac{\varepsilon_0 A}{d - s} ,
$$
unabhängig von der Lage der Platte. Das gleiche Ergebnis ergibt sich aus der Formel der dielektrischen Platte im Grenzwert $\varepsilon_r \to +\infty$, was der Tatsache entspricht, dass ein Leiter das Feld in ihm vollständig abschaltet.
:::
