---
titolo: "Elektrisches Feld"
sommario: "Definition und Berechnung des elektrischen Felds von Punktladungen, Dipolen und kontinuierlichen Ladungsverteilungen auf Draht, Ring, Scheibe und Ebene. Feldlinien und Bewegung einer Ladung im homogenen Feld."
---

## Definition des elektrischen Feldes

In diesem Kapitel ruhen die felderzeugenden Ladungen in einem Inertialsystem und befinden sich im Vakuum.

:::richiamo{titolo="Coulomb-Gesetz"}
Zwei Punktladungen $q_1$ und $q_2$, die in der Entfernung $r$ im Vakuum platziert sind, üben auf einander Kräfte der Magnitude $F = k\,\dfrac{|q_1 q_2|}{r^2}$ aus, mit $k = \dfrac{1}{4\pi\varepsilon_0} = 8{,}99 \cdot 10^{9}\,\mathrm{N\cdot m^2/C^2}$, die entlang der Verbindungslinie gerichtet sind, abstoßend zwischen Ladungen desselben Zeichens und attraktiv zwischen Ladungen entgegengesetzter Zeichen. Die Kraft, die durch mehrere Ladungen verursacht wird, ist die Vektorsumme der einzelnen Kräfte. Wir beziehen uns auf das Thema elektrische Ladung und Coulombs Gesetz.
:::

:::definizione{#campo-elettrico titolo="Elektrisches Feld"}
Betrachten Sie eine Reihe von Ladungen in Ruhe, genannt **Quellengebühren**, und Platz an der Stelle $P$ eine Punktladung $q_0$, genannt *test Ladung*, klein genug, um die Quellengebühren nicht zu verschieben. Wenn $\vec{F}$ die Kraft ist, die die Quellladungen auf $q_0$ ausüben, ist das **elektrische Feld** bei $P$
$$
\vec{E}(P) = \frac{\vec{F}}{q_0} .
$$
Nach Coulombs Gesetz ist die Kraft proportional zu $q_0$, so dass das Verhältnis nicht von der Prüfladung abhängt und beschreibt eine Eigenschaft der Nummer $P$. Das elektrische Feld weist jedem Punkt des Raumes einen Vektor zu, d.h. es ist ein Vektorfeld, für das wir uns in Mathematischer Analyse 2 auf das Thema Vektorfelder beziehen. Es wird in $\mathrm{N/C}$ gemessen, einer Einheit, die mit dem $\mathrm{V/m}$ übereinstimmt, wie im Thema über das elektrische Potential zu sehen ist.

Wenn beispielsweise eine Probeladung $q_0 = 2{,}0\,\mathrm{nC}$ bei $P$ eine Kraft von $6{,}0 \cdot 10^{-5}\,\mathrm{N}$ hat, hat das Feld bei $P$ eine Stärke von $E = \dfrac{6{,}0 \cdot 10^{-5}}{2{,}0 \cdot 10^{-9}}\,\mathrm{N/C} = 3{,}0 \cdot 10^{4}\,\mathrm{N/C}$ und weist in die gleiche Richtung wie die Kraft.
:::

:::osservazione{#forza-in-un-campo titolo="Kraft auf eine Ladung im Feld"}
Wenn das Feld $\vec{E}$ an einem Punkt bekannt ist, ist die Kraft auf eine Punktladung $q$ an diesem Punkt gesetzt
$$
\vec{F} = q\,\vec{E} .
$$
Wenn $q > 0$ die Kraft die gleiche Richtung wie das Feld hat, wenn $q < 0$ hat sie die entgegengesetzte Richtung. Das Feld teilt das Problem also in zwei Teile auf: zuerst wird das Feld, das von den Quellen erzeugt wird, berechnet, dann die Kraft auf jede Ladung, die im Feld platziert wird. Ein Elektron in einem Feld von $3{,}0 \cdot 10^{4}\,\mathrm{N/C}$ erfährt die Kraft der Stärke $eE = 1{,}60 \cdot 10^{-19} \cdot 3{,}0 \cdot 10^{4}\,\mathrm{N} = 4{,}8 \cdot 10^{-15}\,\mathrm{N}$, gegenüber dem Feld.
:::

## Feld von Punktladungen

::::teorema{#campo-carica-puntiforme titolo="Feld einer Punktladung"}
Das Feld, das durch eine Punktladung $q$ im Vakuum, in einem Punkt $P$ im Abstand $r$ von der Ladung erzeugt wird, ist
$$
\vec{E} = k\,\frac{q}{r^2}\,\hat{r} = \frac{1}{4\pi\varepsilon_0}\,\frac{q}{r^2}\,\hat{r} ,
$$
wobei $\hat{r}$ der Einheitsvektor ist, der von der Ladung in Richtung $P$ geleitet wird. Das Feld hat die Stärke $E = k\,\dfrac{|q|}{r^2}$ und ist radial, nach außen von der Ladung, wenn $q > 0$ und nach innen, wenn $q < 0$. Da die Größe umgekehrt proportional zum Quadrat der Distanz ist, wird das Feld, wenn die Distanz verdoppelt, viermal schwächer. A $10\,\mathrm{cm}$ von einer Ladung von $5{,}0\,\mathrm{nC}$ hat $E = \dfrac{8{,}99 \cdot 10^{9} \cdot 5{,}0 \cdot 10^{-9}}{0{,}10^2}\,\mathrm{N/C} \approx 4{,}5 \cdot 10^{3}\,\mathrm{N/C}$.

::grafico{assi=0 uguale=1 linee="0.7,0 1.9,0;1.75,0.1 1.9,0 1.75,-0.1;1.29,0.54 1.57,0.65;1.43,0.68 1.57,0.65 1.49,0.53;0.49,0.49 1.34,1.34;1.17,1.31 1.34,1.34 1.31,1.17;0.54,1.29 0.65,1.57;0.53,1.49 0.65,1.57 0.68,1.43;0,0.7 0,1.9;-0.1,1.75 0,1.9 0.1,1.75;-0.54,1.29 -0.65,1.57;-0.68,1.43 -0.65,1.57 -0.53,1.49;-0.49,0.49 -1.34,1.34;-1.31,1.17 -1.34,1.34 -1.17,1.31;-1.29,0.54 -1.57,0.65;-1.49,0.53 -1.57,0.65 -1.43,0.68;-0.7,0 -1.9,0;-1.75,-0.1 -1.9,0 -1.75,0.1;-1.29,-0.54 -1.57,-0.65;-1.43,-0.68 -1.57,-0.65 -1.49,-0.53;-0.49,-0.49 -1.34,-1.34;-1.17,-1.31 -1.34,-1.34 -1.31,-1.17;-0.54,-1.29 -0.65,-1.57;-0.53,-1.49 -0.65,-1.57 -0.68,-1.43;0,-0.7 0,-1.9;0.1,-1.75 0,-1.9 -0.1,-1.75;0.54,-1.29 0.65,-1.57;0.68,-1.43 0.65,-1.57 0.53,-1.49;0.49,-0.49 1.34,-1.34;1.31,-1.17 1.34,-1.34 1.17,-1.31;1.29,-0.54 1.57,-0.65;1.49,-0.53 1.57,-0.65 1.43,-0.68" punti="0,0,pieno,+q" xmin=-2.2 xmax=2.2 ymin=-2.2 ymax=2.2 titolo="Die Feldvektoren einer positiven Punktladung zeigen nach außen. Bei doppeltem Abstand sinkt ihre Länge auf ein Viertel"}

:::dimostrazione
Bei $P$ eine Prüfladung $q_0$ anbringen. Durch **Coulombs Gesetz** ist die Kraft, die $q$ auf $q_0$ ausübt, $\vec{F} = k\,\dfrac{q\,q_0}{r^2}\,\hat{r}$, mit $\hat{r}$ gerichtet von $q$ in Richtung $q_0$; die Richtung ist für jede Kombination von Zeichen korrekt, weil das Produkt $q\,q_0$ positiv ist zwischen Ladungen gleichen Vorzeichens, die sich gegenseitig abstoßen, und negativ zwischen Ladungen des entgegengesetzten Vorzeichens, die sich gegenseitig anziehen. Durch $q_0$ teilen wir uns mit der Definition des elektrischen Feldes den Anspruch.
:::
::::

:::teorema{#sovrapposizione-campi titolo="Überlappungsprinzip für elektrisches Feld"}
Das Feld, das bei Punkt $P$ durch die Punktladungen $q_1, \dots, q_n$ erzeugt wird, ist die Vektorsumme der Felder, die jede Ladung allein erzeugen würde:
$$
\vec{E}(P) = \sum_{i=1}^{n} k\,\frac{q_i}{r_i^2}\,\hat{r}_i ,
$$
wobei $r_i$ der Abstand von $P$ von $q_i$ und $\hat{r}_i$ der Einheitsvektor ist, der von $q_i$ in Richtung $P$ gerichtet ist. Das Prinzip folgt dem Überlagerungsprinzip für elektrische Kräfte, das ein experimentelles Gesetz ist, indem die Gesamtkraft auf die Prüfladung durch $q_0$ geteilt wird. In Berechnungen wird jedes Feld in kartesischen Komponenten geschrieben, die Komponenten werden hinzugefügt, und nur am Ende sind der Betrag und die Richtung des resultierenden Feldes erhalten.
:::

:::esempio{titolo="Feld mit zwei gegensätzlichen Positionen"}
Eine $q = 4{,}0\,\mathrm{nC}$ Ladung befindet sich in $A = (-3{,}0\,\mathrm{cm},\, 0)$ und eine $-q$ in $B = (3{,}0\,\mathrm{cm},\, 0)$. Der Punkt $P = (0,\, 4{,}0\,\mathrm{cm})$ ist $5{,}0\,\mathrm{cm}$ von beiden, also haben die beiden Felder die gleiche Größe
$$
E_1 = E_2 = \frac{8{,}99 \cdot 10^{9} \cdot 4{,}0 \cdot 10^{-9}}{0{,}050^2}\,\mathrm{N/C} \approx 1{,}44 \cdot 10^{4}\,\mathrm{N/C} .
$$
Das Feld $\vec{E}_1$ zeigt von $A$ nach außen und hat die Richtung des Einheitsvektors $\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$; das Feld $\vec{E}_2$ ist in Richtung $B$ gerichtet, mit dem Einheitsvektor $\left( \dfrac{3}{5}, -\dfrac{4}{5} \right)$. Die $y$ Komponenten stornieren und die $x$ Komponenten addieren sich daher
$$
\vec{E} = 2 E_1 \cdot \frac{3}{5}\,\hat{\imath} \approx 1{,}7 \cdot 10^{4}\,\mathrm{N/C}\;\hat{\imath} ,
$$
Das ist das Feld bei $P$ ist parallel zur Linie $AB$, die die Ladungen verbindet und in Richtung der negativen Ladung zeigt.

::grafico{assi=0 uguale=1 punti="-3,0,pieno,+q;3,0,pieno,−q;0,4,pieno,P" segmenti="-3,0,0,4;3,0,0,4;1.08,5.44,2.16,4;1.08,2.56,2.16,4" vettori="0,4,2.16,4,E;0,4,1.08,5.44,E₁;0,4,1.08,2.56,E₂" xmin=-3.8 xmax=3.8 ymin=-0.8 ymax=6 titolo="Das Feld $\vec{E}_1$ der positiven Ladung zeigt nach außen, das Feld $\vec{E}_2$ der negativen nach innen. Die Summe $\vec{E}$ ist parallel zur Verbindungslinie der Ladungen"}

:::

:::attenzione{#somma-vettoriale-dei-campi}
Im Allgemeinen addieren sich die Größen der Felder *nicht*. Im vorherigen Beispiel $E_1 + E_2 \approx 2{,}9 \cdot 10^{4}\,\mathrm{N/C}$, während das resultierende Feld den Betrag $1{,}7 \cdot 10^{4}\,\mathrm{N/C}$ hat, weil die beiden Vektoren einen Winkel bilden und ihre $y$ Komponenten absagen. Die Summe der Größen gibt die Größe des resultierenden Feldes nur an, wenn die Felder parallel sind und dieselbe Richtung haben.
:::

## Feldlinien

:::definizione{#linee-di-campo titolo="Feldlinien"}
Eine **Feldlinie** ist eine Kurve, die an jedem Punkt tangent zum elektrischen Feld ist und die Richtung des Feldes hat. Die Linien werden so gezeichnet, dass ihre Anzahl pro Flächeneinheit auf einer senkrechten Fläche proportional zur Größe des Feldes ist; daher sind die Linien dichter, wenn das Feld stärker ist. Bei einer positiven Punktladung sind die Linien Strahlen, die von der Ladung nach außen zeigen, und durch eine Kugel mit Radius $r$, die auf der Ladung zentriert ist, geht immer dieselbe Anzahl von Linien vor, verteilt auf einen Bereich $4\pi r^2$; die Dichte der Linien sinkt daher wie der Betrag der Feldstärke als $\dfrac{1}{r^2}$.
:::

:::osservazione{#proprieta-linee-di-campo titolo="Eigenschaften der Feldlinien"}
Für ein Feld, das durch Ladungen in Ruhe erzeugt wird, halten die folgenden Eigenschaften.

- Die Linien hinterlassen positive Ladungen und geben negative Ladungen ein, oder kommen aus der Unendlichkeit oder gehen zu ihr; die Anzahl der Zeilen, die eine Ladung hinterlassen, ist proportional zur Ladung.
- An Stellen mit $\vec{E} \neq \vec{0}$ schneiden sich zwei Feldlinien *nicht*, da das Feld dort jeweils nur eine Richtung hat.
- Keine Linie mit einer bestimmten Richtung durchläuft Punkte, wo das Feld Null ist.

Im Dipol, gebildet durch zwei entgegengesetzte Ladungen, treten alle Linien, die die positive Ladung verlassen, in die negative Ladung ein, außer der Linie, die $+q$ entlang der Achse, auf der Seite gegenüber $-q$, und geht in die Unendlichkeit; zwischen zwei gleichen positiven Ladungen geht keine Linie von einer Ladung zur anderen, die Linien biegen sich vom Mittelpunkt und an diesem Punkt ist das Feld Null.

::grafico{assi=0 uguale=1 linee="1.12,0.03 1.23,0.06 1.35,0.09 1.47,0.13 1.58,0.16 1.7,0.19 1.82,0.23 1.93,0.27 2.05,0.3 2.17,0.34 2.29,0.38 2.4,0.42 2.52,0.46 2.64,0.5 2.75,0.54 2.86,0.58 2.98,0.62 3.09,0.66 3.2,0.71 3.3,0.75;-1.12,0.03 -1.23,0.06 -1.35,0.09 -1.47,0.13 -1.58,0.16 -1.7,0.19 -1.82,0.23 -1.93,0.27 -2.05,0.3 -2.17,0.34 -2.29,0.38 -2.4,0.42 -2.52,0.46 -2.64,0.5 -2.75,0.54 -2.86,0.58 -2.98,0.62 -3.09,0.66 -3.2,0.71 -3.3,0.75;1.08,0.08 1.17,0.17 1.25,0.26 1.33,0.34 1.42,0.43 1.49,0.52 1.57,0.62 1.65,0.71 1.72,0.81 1.79,0.9 1.86,1 1.93,1.11 2,1.21 2.06,1.31 2.12,1.42 2.18,1.53 2.23,1.64 2.28,1.75 2.33,1.86 2.37,1.97 2.41,2.08 2.45,2.2 2.49,2.3;-1.08,0.08 -1.17,0.17 -1.25,0.26 -1.33,0.34 -1.42,0.43 -1.49,0.52 -1.57,0.62 -1.65,0.71 -1.72,0.81 -1.79,0.9 -1.86,1 -1.93,1.11 -2,1.21 -2.06,1.31 -2.12,1.42 -2.18,1.53 -2.23,1.64 -2.28,1.75 -2.33,1.86 -2.37,1.97 -2.41,2.08 -2.45,2.2 -2.49,2.3;1.03,0.12 1.06,0.24 1.09,0.36 1.12,0.48 1.14,0.6 1.15,0.72 1.16,0.83 1.17,0.95 1.17,1.08 1.16,1.2 1.15,1.32 1.13,1.44 1.1,1.56 1.06,1.67 1.01,1.79 0.96,1.9 0.9,2 0.82,2.1 0.74,2.19 0.65,2.27 0.62,2.3;-1.03,0.12 -1.06,0.24 -1.09,0.36 -1.12,0.48 -1.14,0.6 -1.15,0.72 -1.16,0.83 -1.17,0.95 -1.17,1.08 -1.16,1.2 -1.15,1.32 -1.13,1.44 -1.1,1.56 -1.06,1.67 -1.01,1.79 -0.96,1.9 -0.9,2 -0.82,2.1 -0.74,2.19 -0.65,2.27 -0.62,2.3;0.97,0.12 0.94,0.24 0.9,0.35 0.86,0.47 0.82,0.58 0.76,0.69 0.7,0.79 0.63,0.9 0.55,0.99 0.46,1.07 0.36,1.14 0.25,1.19 0.14,1.22 0.02,1.24 -0.1,1.23 -0.22,1.2 -0.33,1.15 -0.43,1.09 -0.53,1.01 -0.61,0.92 -0.68,0.82 -0.75,0.72 -0.8,0.61 -0.85,0.5 -0.89,0.38 -0.93,0.26 -0.96,0.15 -0.97,0.11;0.92,0.08 0.83,0.17 0.74,0.25 0.65,0.34 0.55,0.41 0.45,0.48 0.34,0.53 0.23,0.58 0.1,0.6 -0.01,0.61 -0.13,0.6 -0.25,0.57 -0.36,0.52 -0.47,0.46 -0.57,0.4 -0.66,0.32 -0.75,0.24 -0.84,0.16 -0.92,0.08;0.88,0.03 0.77,0.06 0.65,0.09 0.53,0.12 0.41,0.15 0.29,0.17 0.16,0.18 0.04,0.19 -0.08,0.19 -0.2,0.18 -0.32,0.16 -0.44,0.14 -0.56,0.11 -0.68,0.08 -0.8,0.05 -0.89,0.03;0.88,-0.03 0.77,-0.06 0.65,-0.09 0.53,-0.12 0.41,-0.14 0.3,-0.16 0.18,-0.18 0.05,-0.19 -0.07,-0.19 -0.19,-0.18 -0.31,-0.16 -0.43,-0.14 -0.55,-0.11 -0.67,-0.09 -0.79,-0.06 -0.89,-0.03;0.92,-0.08 0.83,-0.17 0.74,-0.25 0.65,-0.34 0.55,-0.41 0.45,-0.48 0.34,-0.53 0.23,-0.58 0.1,-0.6 -0.01,-0.61 -0.13,-0.6 -0.25,-0.57 -0.36,-0.52 -0.47,-0.46 -0.57,-0.4 -0.66,-0.32 -0.75,-0.24 -0.84,-0.16 -0.92,-0.08;0.97,-0.12 0.94,-0.24 0.9,-0.35 0.86,-0.47 0.82,-0.58 0.76,-0.69 0.7,-0.79 0.63,-0.9 0.55,-0.99 0.46,-1.07 0.36,-1.14 0.25,-1.19 0.14,-1.22 0.02,-1.24 -0.1,-1.23 -0.22,-1.2 -0.33,-1.15 -0.43,-1.09 -0.53,-1.01 -0.61,-0.92 -0.68,-0.82 -0.75,-0.72 -0.8,-0.61 -0.85,-0.5 -0.89,-0.38 -0.93,-0.26 -0.96,-0.15 -0.97,-0.11;1.03,-0.12 1.06,-0.24 1.09,-0.36 1.12,-0.48 1.14,-0.6 1.15,-0.72 1.16,-0.83 1.17,-0.95 1.17,-1.08 1.16,-1.2 1.15,-1.32 1.13,-1.44 1.1,-1.56 1.06,-1.67 1.01,-1.79 0.96,-1.9 0.9,-2 0.82,-2.1 0.74,-2.19 0.65,-2.27 0.62,-2.3;-1.03,-0.12 -1.06,-0.24 -1.09,-0.36 -1.12,-0.48 -1.14,-0.6 -1.15,-0.72 -1.16,-0.83 -1.17,-0.95 -1.17,-1.08 -1.16,-1.2 -1.15,-1.32 -1.13,-1.44 -1.1,-1.56 -1.06,-1.67 -1.01,-1.79 -0.96,-1.9 -0.9,-2 -0.82,-2.1 -0.74,-2.19 -0.65,-2.27 -0.62,-2.3;1.08,-0.08 1.17,-0.17 1.25,-0.26 1.33,-0.34 1.42,-0.44 1.5,-0.53 1.58,-0.62 1.65,-0.72 1.73,-0.81 1.8,-0.91 1.87,-1.01 1.94,-1.12 2,-1.22 2.06,-1.32 2.12,-1.43 2.18,-1.54 2.23,-1.65 2.28,-1.76 2.33,-1.87 2.38,-1.98 2.42,-2.09 2.46,-2.21 2.49,-2.3;-1.08,-0.08 -1.17,-0.17 -1.25,-0.26 -1.33,-0.34 -1.42,-0.44 -1.5,-0.53 -1.58,-0.62 -1.65,-0.72 -1.73,-0.81 -1.8,-0.91 -1.87,-1.01 -1.94,-1.12 -2,-1.22 -2.06,-1.32 -2.12,-1.43 -2.18,-1.54 -2.23,-1.65 -2.28,-1.76 -2.33,-1.87 -2.38,-1.98 -2.42,-2.09 -2.46,-2.21 -2.49,-2.3;1.12,-0.03 1.23,-0.06 1.35,-0.09 1.47,-0.13 1.58,-0.16 1.7,-0.19 1.82,-0.23 1.93,-0.27 2.05,-0.3 2.17,-0.34 2.29,-0.38 2.4,-0.42 2.52,-0.46 2.64,-0.5 2.75,-0.54 2.86,-0.58 2.98,-0.62 3.09,-0.66 3.2,-0.71 3.3,-0.75;-1.12,-0.03 -1.23,-0.06 -1.35,-0.09 -1.47,-0.13 -1.58,-0.16 -1.7,-0.19 -1.82,-0.23 -1.93,-0.27 -2.05,-0.3 -2.17,-0.34 -2.29,-0.38 -2.4,-0.42 -2.52,-0.46 -2.64,-0.5 -2.75,-0.54 -2.86,-0.58 -2.98,-0.62 -3.09,-0.66 -3.2,-0.71 -3.3,-0.75;1.12,0 -1.12,0;1.12,0 3.3,0;-3.3,0 -1.12,0;2.1,0.43 2.29,0.38 2.17,0.23;-2.4,0.53 -2.29,0.38 -2.47,0.33;1.76,1.03 1.93,1.11 1.93,0.92;-1.93,1.3 -1.93,1.11 -2.1,1.18;1.07,1.14 1.15,1.32 1.28,1.17;-1.02,1.46 -1.15,1.32 -1.23,1.49;0.07,1.15 -0.1,1.23 0.04,1.36;0.15,0.51 -0.01,0.61 0.14,0.72;0.09,0.09 -0.08,0.19 0.08,0.3;0.09,-0.3 -0.07,-0.19 0.1,-0.09;0.14,-0.72 -0.01,-0.61 0.15,-0.51;0.04,-1.36 -0.1,-1.23 0.07,-1.15;1.28,-1.17 1.15,-1.32 1.07,-1.14;-1.23,-1.49 -1.15,-1.32 -1.02,-1.46;1.94,-0.93 1.94,-1.12 1.76,-1.04;-2.11,-1.19 -1.94,-1.12 -1.93,-1.31;2.17,-0.23 2.29,-0.38 2.1,-0.43;-2.47,-0.33 -2.29,-0.38 -2.4,-0.53;0.16,-0.1 0,0 0.16,0.1;2.24,0.1 2.4,0 2.24,-0.1;-2.56,0.1 -2.4,0 -2.56,-0.1" punti="1,0,pieno,+q;-1,0,pieno,−q" xmin=-3.3 xmax=3.3 ymin=-2.3 ymax=2.3 titolo="Feldlinien zweier entgegengesetzter Ladungen $+q$ und $-q$ verlaufen von der positiven zur negativen Ladung"}

::grafico{assi=0 uguale=1 linee="1.12,0 1.24,0 1.36,0 1.48,0 1.6,0 1.72,0 1.84,0 1.96,0 2.08,0 2.2,0 2.32,0 2.44,0 2.56,0 2.68,0 2.8,0 2.92,0 3.04,0 3.16,0 3.28,0 3.3,0;-1.12,0 -1.24,0 -1.36,0 -1.48,0 -1.6,0 -1.72,0 -1.84,0 -1.96,0 -2.08,0 -2.2,0 -2.32,0 -2.44,0 -2.56,0 -2.68,0 -2.8,0 -2.92,0 -3.04,0 -3.16,0 -3.28,0 -3.3,0;1.1,0.06 1.21,0.12 1.32,0.18 1.42,0.24 1.53,0.3 1.64,0.35 1.75,0.41 1.86,0.47 1.97,0.52 2.08,0.58 2.19,0.63 2.3,0.68 2.41,0.73 2.53,0.78 2.63,0.83 2.75,0.88 2.86,0.93 2.97,0.98 3.08,1.03 3.19,1.08 3.3,1.13;-1.1,0.06 -1.21,0.12 -1.32,0.18 -1.42,0.24 -1.53,0.3 -1.64,0.35 -1.75,0.41 -1.86,0.47 -1.97,0.52 -2.08,0.58 -2.19,0.63 -2.3,0.68 -2.41,0.73 -2.53,0.78 -2.63,0.83 -2.75,0.88 -2.86,0.93 -2.97,0.98 -3.08,1.03 -3.19,1.08 -3.3,1.13;1.06,0.1 1.12,0.21 1.19,0.32 1.25,0.42 1.32,0.52 1.39,0.62 1.46,0.71 1.53,0.81 1.6,0.91 1.68,1 1.76,1.09 1.83,1.18 1.92,1.28 2,1.37 2.08,1.46 2.16,1.54 2.24,1.63 2.32,1.72 2.41,1.8 2.49,1.89 2.58,1.98 2.66,2.06 2.75,2.15 2.84,2.24 2.9,2.3;-1.06,0.1 -1.12,0.21 -1.19,0.32 -1.25,0.42 -1.32,0.52 -1.39,0.62 -1.46,0.71 -1.53,0.81 -1.6,0.91 -1.68,1 -1.76,1.09 -1.83,1.18 -1.92,1.28 -2,1.37 -2.08,1.46 -2.16,1.54 -2.24,1.63 -2.32,1.72 -2.41,1.8 -2.49,1.89 -2.58,1.98 -2.66,2.06 -2.75,2.15 -2.84,2.24 -2.9,2.3;1,0.12 1,0.24 1.01,0.36 1.01,0.48 1.02,0.6 1.04,0.72 1.06,0.84 1.09,0.96 1.12,1.08 1.15,1.2 1.19,1.31 1.23,1.43 1.27,1.54 1.31,1.66 1.36,1.77 1.41,1.88 1.45,1.99 1.5,2.11 1.55,2.21 1.59,2.3;-1,0.12 -1,0.24 -1.01,0.36 -1.01,0.48 -1.02,0.6 -1.04,0.72 -1.06,0.84 -1.09,0.96 -1.12,1.08 -1.15,1.2 -1.19,1.31 -1.23,1.43 -1.27,1.54 -1.31,1.66 -1.36,1.77 -1.41,1.88 -1.45,1.99 -1.5,2.11 -1.55,2.21 -1.59,2.3;0.94,0.1 0.88,0.21 0.82,0.32 0.77,0.43 0.72,0.54 0.69,0.65 0.65,0.77 0.63,0.89 0.62,1.01 0.62,1.13 0.62,1.25 0.62,1.38 0.63,1.5 0.65,1.62 0.66,1.75 0.68,1.86 0.7,1.98 0.72,2.1 0.74,2.22 0.75,2.3;-0.94,0.1 -0.88,0.21 -0.82,0.32 -0.77,0.43 -0.72,0.54 -0.69,0.65 -0.65,0.77 -0.63,0.89 -0.62,1.01 -0.62,1.13 -0.62,1.25 -0.62,1.38 -0.63,1.5 -0.65,1.62 -0.66,1.75 -0.68,1.86 -0.7,1.98 -0.72,2.1 -0.74,2.22 -0.75,2.3;0.9,0.06 0.79,0.12 0.69,0.18 0.59,0.25 0.49,0.32 0.4,0.41 0.33,0.5 0.27,0.61 0.23,0.73 0.2,0.85 0.19,0.97 0.18,1.09 0.18,1.21 0.17,1.33 0.17,1.45 0.17,1.57 0.18,1.69 0.18,1.81 0.18,1.93 0.19,2.05 0.19,2.18 0.2,2.3 0.2,2.3;-0.9,0.06 -0.79,0.12 -0.69,0.18 -0.59,0.25 -0.49,0.32 -0.4,0.41 -0.33,0.5 -0.27,0.61 -0.23,0.73 -0.2,0.85 -0.19,0.97 -0.18,1.09 -0.18,1.21 -0.17,1.33 -0.17,1.45 -0.17,1.57 -0.18,1.69 -0.18,1.81 -0.18,1.93 -0.19,2.05 -0.19,2.18 -0.2,2.3 -0.2,2.3;0.9,-0.06 0.79,-0.12 0.69,-0.18 0.59,-0.25 0.49,-0.32 0.41,-0.4 0.33,-0.5 0.27,-0.6 0.23,-0.71 0.21,-0.84 0.19,-0.95 0.18,-1.07 0.18,-1.19 0.17,-1.31 0.17,-1.44 0.17,-1.56 0.18,-1.68 0.18,-1.8 0.18,-1.93 0.19,-2.05 0.19,-2.17 0.2,-2.29 0.2,-2.3;-0.9,-0.06 -0.79,-0.12 -0.69,-0.18 -0.59,-0.25 -0.49,-0.32 -0.41,-0.4 -0.33,-0.5 -0.27,-0.6 -0.23,-0.71 -0.21,-0.84 -0.19,-0.95 -0.18,-1.07 -0.18,-1.19 -0.17,-1.31 -0.17,-1.44 -0.17,-1.56 -0.18,-1.68 -0.18,-1.8 -0.18,-1.93 -0.19,-2.05 -0.19,-2.17 -0.2,-2.29 -0.2,-2.3;0.94,-0.1 0.88,-0.21 0.82,-0.32 0.77,-0.43 0.72,-0.54 0.69,-0.65 0.66,-0.77 0.63,-0.89 0.62,-1.01 0.62,-1.13 0.62,-1.25 0.62,-1.37 0.63,-1.5 0.65,-1.62 0.66,-1.74 0.68,-1.86 0.7,-1.98 0.72,-2.1 0.74,-2.22 0.75,-2.3;-0.94,-0.1 -0.88,-0.21 -0.82,-0.32 -0.77,-0.43 -0.72,-0.54 -0.69,-0.65 -0.66,-0.77 -0.63,-0.89 -0.62,-1.01 -0.62,-1.13 -0.62,-1.25 -0.62,-1.37 -0.63,-1.5 -0.65,-1.62 -0.66,-1.74 -0.68,-1.86 -0.7,-1.98 -0.72,-2.1 -0.74,-2.22 -0.75,-2.3;1,-0.12 1,-0.24 1.01,-0.36 1.01,-0.48 1.02,-0.6 1.04,-0.72 1.06,-0.84 1.09,-0.96 1.12,-1.08 1.15,-1.2 1.19,-1.31 1.23,-1.43 1.27,-1.54 1.31,-1.66 1.36,-1.77 1.41,-1.88 1.45,-1.99 1.5,-2.11 1.55,-2.21 1.59,-2.3;-1,-0.12 -1,-0.24 -1.01,-0.36 -1.01,-0.48 -1.02,-0.6 -1.04,-0.72 -1.06,-0.84 -1.09,-0.96 -1.12,-1.08 -1.15,-1.2 -1.19,-1.31 -1.23,-1.43 -1.27,-1.54 -1.31,-1.66 -1.36,-1.77 -1.41,-1.88 -1.45,-1.99 -1.5,-2.11 -1.55,-2.21 -1.59,-2.3;1.06,-0.1 1.12,-0.21 1.19,-0.32 1.25,-0.42 1.32,-0.52 1.39,-0.62 1.46,-0.71 1.53,-0.81 1.6,-0.91 1.68,-1 1.76,-1.09 1.83,-1.18 1.92,-1.28 2,-1.37 2.08,-1.46 2.16,-1.54 2.24,-1.63 2.32,-1.72 2.41,-1.8 2.49,-1.89 2.58,-1.98 2.66,-2.06 2.75,-2.15 2.84,-2.24 2.9,-2.3;-1.06,-0.1 -1.12,-0.21 -1.19,-0.32 -1.25,-0.42 -1.32,-0.52 -1.39,-0.62 -1.46,-0.71 -1.53,-0.81 -1.6,-0.91 -1.68,-1 -1.76,-1.09 -1.83,-1.18 -1.92,-1.28 -2,-1.37 -2.08,-1.46 -2.16,-1.54 -2.24,-1.63 -2.32,-1.72 -2.41,-1.8 -2.49,-1.89 -2.58,-1.98 -2.66,-2.06 -2.75,-2.15 -2.84,-2.24 -2.9,-2.3;1.1,-0.06 1.21,-0.12 1.32,-0.18 1.43,-0.24 1.53,-0.3 1.64,-0.36 1.75,-0.41 1.86,-0.47 1.97,-0.52 2.08,-0.58 2.2,-0.63 2.31,-0.68 2.42,-0.74 2.53,-0.79 2.65,-0.84 2.76,-0.89 2.87,-0.94 2.98,-0.99 3.1,-1.04 3.21,-1.09 3.3,-1.13;-1.1,-0.06 -1.21,-0.12 -1.32,-0.18 -1.43,-0.24 -1.53,-0.3 -1.64,-0.36 -1.75,-0.41 -1.86,-0.47 -1.97,-0.52 -2.08,-0.58 -2.2,-0.63 -2.31,-0.68 -2.42,-0.74 -2.53,-0.79 -2.65,-0.84 -2.76,-0.89 -2.87,-0.94 -2.98,-0.99 -3.1,-1.04 -3.21,-1.09 -3.3,-1.13;-0.88,0 -0.08,0;0.08,0 0.88,0;2.04,0.1 2.2,0 2.04,-0.1;-2.04,-0.1 -2.2,0 -2.04,0.1;1.89,0.6 2.08,0.58 1.98,0.41;-1.98,0.41 -2.08,0.58 -1.89,0.6;1.5,0.94 1.68,1 1.66,0.81;-1.66,0.81 -1.68,1 -1.5,0.94;1,1.07 1.15,1.2 1.2,1.01;-1.2,1.01 -1.15,1.2 -1,1.07;0.52,0.97 0.62,1.13 0.72,0.97;-0.72,0.97 -0.62,1.13 -0.52,0.97;0.13,0.67 0.2,0.85 0.33,0.71;-0.33,0.71 -0.2,0.85 -0.13,0.67;0.34,-0.69 0.21,-0.84 0.13,-0.66;-0.13,-0.66 -0.21,-0.84 -0.34,-0.69;0.72,-0.97 0.62,-1.13 0.52,-0.97;-0.52,-0.97 -0.62,-1.13 -0.72,-0.97;1.2,-1.01 1.15,-1.2 1,-1.07;-1,-1.07 -1.15,-1.2 -1.2,-1.01;1.66,-0.81 1.68,-1 1.5,-0.94;-1.5,-0.94 -1.68,-1 -1.66,-0.81;1.98,-0.41 2.08,-0.58 1.89,-0.6;-1.89,-0.6 -2.08,-0.58 -1.98,-0.41;-0.56,0.1 -0.4,0 -0.56,-0.1;0.56,-0.1 0.4,0 0.56,0.1" punti="1,0,pieno,+q;-1,0,pieno,+q" xmin=-3.3 xmax=3.3 ymin=-2.3 ymax=2.3 titolo="Bei zwei gleichen positiven Ladungen verschwindet das Feld im Mittelpunkt. Alle Feldlinien verlaufen ins Unendliche"}

:::

:::attenzione{#linee-e-traiettorie}
Im Allgemeinen ist eine Feldzeile *nicht* die Flugbahn einer Ladung, die im Feld freigegeben wird. Die Kraft gibt die Beschleunigung der Ladung, die Tangente zur Linie ist, während die Geschwindigkeit eine andere Richtung haben kann: ein Elektron, das senkrecht zu einem homogenen Feld gestartet wird, dessen Linien parallel gerade Linien sind, beschreibt einen Bogen einer Parabel. Feldlinie und Flugbahn fallen nur in bestimmten Fällen zusammen, beispielsweise für eine Ladung, die von der Ruhe in einem homogenen Feld beginnt.
:::

## Elektrischer Dipol

:::definizione{#dipolo-elettrico titolo="Elektrisches Dipol und Dipolzeit"}
Ein **elektrischer Dipol** ist ein System mit zwei Punktladungen $+q$ und $-q$, mit $q > 0$, das in Entfernung $d$ platziert ist. Der **dipole Moment** ist der Vektor
$$
\vec{p} = q\,\vec{d} ,
$$
wobei $\vec{d}$ der Vektor ist, der von der negativen Ladung zur positiven Ladung geht; seine Größe ist $p = q\,d$ und er wird in $\mathrm{C\cdot m}$ gemessen. Die Linie durch die beiden Ladungen wird als *Achse* des Dipols bezeichnet. Viele Moleküle, wie das Wassermolekül, haben die Zentren der positiven und negativen Ladungen getrennt, und in großen Entfernungen verhalten sie sich als Dipole. Zwei Ladungen von $2{,}0\,\mathrm{nC}$ in der Entfernung $4{,}0\,\mathrm{mm}$ bilden einen Dipol mit $p = 2{,}0 \cdot 10^{-9} \cdot 4{,}0 \cdot 10^{-3}\,\mathrm{C\cdot m} = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$.
:::

:::richiamo{titolo="Überlappungsprinzip für elektrisches Feld"}
Das Feld, das durch mehrere Punktladungen erzeugt wird, ist die Vektorsumme der Felder, die durch jede Ladung erzeugt werden, $\vec{E} = \displaystyle\sum_i k\,\frac{q_i}{r_i^2}\,\hat{r}_i$.
:::

::::teorema{#campo-dipolo-asse titolo="Dipolfeld auf der Achse"}
Betrachten Sie einen Dipol mit den Ladungen bei $x = \pm\dfrac{d}{2}$ auf der $x$-Achse, mit $\vec{p} = p\,\hat{\imath}$, und einen Punkt $P$ der Achse in der Entfernung $r > \dfrac{d}{2}$ vom Zentrum des Dipols. Das Feld bei $P$ ist parallel zu $\vec{p}$, mit der gleichen Richtung und hat eine Magnitude
$$
E = \frac{2 k\,p\,r}{\left( r^2 - \dfrac{d^2}{4} \right)^2} .
$$
Für $r \gg d$ erhalten wir die Annäherung
$$
\vec{E} \approx \frac{2 k\,\vec{p}}{r^3} .
$$
Das Feld des Dipols bei großen Entfernungen nimmt als $\dfrac{1}{r^3}$ schneller ab als das Feld der Ladung, weil die Felder der beiden entgegengesetzten Ladungen fast stornieren; außerdem hängt es von den Ladungen und von der Entfernung nur durch das Produkt $p = q\,d$ ab. Für den Dipol mit $p = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$ und $d = 4{,}0\,\mathrm{mm}$ bei $r = 10\,\mathrm{cm}$ ergibt die ungefähre Formel $E = \dfrac{2 \cdot 8{,}99 \cdot 10^{9} \cdot 8{,}0 \cdot 10^{-12}}{0{,}10^3}\,\mathrm{N/C} \approx 1{,}4 \cdot 10^{2}\,\mathrm{N/C}$, mit einer Abweichung von $0{,}08\,\%$ vom genauen Wert.

:::dimostrazione
Betrachten Sie $P$ auf der Seite der positiven Ladung, bei $x = r$. Die Ladung $+q$ ist in der Entfernung $r - \dfrac{d}{2}$ von $P$ und erzeugt ein äußeres Feld, gerichtet als $\hat{\imath}$; die Ladung $-q$ ist in der Entfernung $r + \dfrac{d}{2}$ und produziert ein Feld, gerichtet auf sich selbst, das ist $-\hat{\imath}$. Nach dem **Überlagerungsprinzip**
$$
\begin{aligned}
E_x &= k q \left[ \frac{1}{\left( r - \dfrac{d}{2} \right)^2} - \frac{1}{\left( r + \dfrac{d}{2} \right)^2} \right] \\[6pt]
&= k q\,\frac{\left( r + \dfrac{d}{2} \right)^2 - \left( r - \dfrac{d}{2} \right)^2}{\left( r^2 - \dfrac{d^2}{4} \right)^2} = \frac{2 k\,q\,d\,r}{\left( r^2 - \dfrac{d^2}{4} \right)^2} ,
\end{aligned}
$$
was positiv ist; seit $q\,d = p$ erhalten wir den Anspruch. Auf der Seite der negativen Ladung, bei $x = -r$, ist die Ladung $-q$ die nähere und erzeugt ein Feld, das auf sich selbst gerichtet ist, das heißt $\hat{\imath}$, und es herrscht über das Feld von $+q$, gerichtet als $-\hat{\imath}$; die gleiche Berechnung ergibt die gleiche Größe und die gleiche Richtung. Wenn $r \gg d$, der Begriff $\dfrac{d^2}{4}$ ist vernachlässigbar im Vergleich zu $r^2$, so ist der Nenner etwa $r^4$ und $E \approx \dfrac{2kp}{r^3}$.
:::
::::

::::teorema{#campo-dipolo-asse-mediano titolo="Diffusorfeld auf der Mittellinie"}
Unter den gleichen Voraussetzungen, lassen $P$ ein Punkt von dem senkrechten Bisektor von dem Segment sein, das die Ladungen verbindet, das ist von der Linie senkrecht zur Achse von dem Dipol durch sein Zentrum, im Abstand $r$ von dem Zentrum. Das Feld bei $P$ ist gegenüber $\vec{p}$ und hat eine Größe von
$$
E = \frac{k\,p}{\left( r^2 + \dfrac{d^2}{4} \right)^{\frac{3}{2}}} ,
\qquad
\vec{E} \approx -\frac{k\,\vec{p}}{r^3} \quad \text{für } r \gg d .
$$
In gleicher Entfernung liegt das Feld auf der Mittelachse etwa zur Hälfte des Feldes auf der Dipolachse. Für den Dipol mit $p = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$, bei $10\,\mathrm{cm}$ aus dem Zentrum auf dem senkrechten Bisektor haben wir $E \approx 72\,\mathrm{N/C}$.

:::dimostrazione
Die beiden Ladungen liegen beide in der Entfernung $s = \sqrt{r^2 + \dfrac{d^2}{4}}$ von $P$, so dass die beiden Felder die gleiche Helligkeit $k\,\dfrac{q}{s^2}$ haben. Das Feld von $+q$ Punkten nach außen von $+q$ und das von $-q$ ist auf $-q$ gerichtet; ihre Komponenten senkrecht zur Achse des Dipols sind entgegengesetzt und stornieren, während die parallel zur Achse verlaufenden Komponenten gegenüber $\vec{p}$ und jeweils $k\,\dfrac{q}{s^2} \cdot \dfrac{d}{2s}$ sind, wobei $\dfrac{d}{2s}$ der Kosinus des Winkels zwischen jedem Feld und der Achse ist. Summe ergibt
$$
E = 2\,k\,\frac{q}{s^2} \cdot \frac{d}{2 s} = \frac{k\,q\,d}{s^3} = \frac{k\,p}{\left( r^2 + \dfrac{d^2}{4} \right)^{\frac{3}{2}}} .
$$
:::
::::

::::teorema{#momento-dipolo-campo-uniforme titolo="Dipol in einem homogenen Feld"}
Betrachten Sie einen starren Dipol des Moments $\vec{p}$ in einem homogenen elektrischen Feld $\vec{E}$ und lassen Sie $\theta$ der Winkel zwischen $\vec{p}$ und $\vec{E}$ sein. Das Ergebnis der Kräfte auf dem Dipol ist Null, und das Drehmoment um jeden Punkt ist
$$
\vec{\tau} = \vec{p} \times \vec{E} , \qquad \tau = p\,E \sin\theta .
$$
Das Drehmoment neigt dazu, den Dipol zu drehen, bis $\vec{p}$ mit $\vec{E}$ ausgerichtet ist. Die Gleichgewichtspositionen sind $\theta = 0$, die stabil ist, und $\theta = \pi$, die instabil ist; das Drehmoment ist maximal für $\theta = \dfrac{\pi}{2}$. Für den Dipol mit $p = 8{,}0 \cdot 10^{-12}\,\mathrm{C\cdot m}$ in einem Feld von $5{,}0 \cdot 10^{4}\,\mathrm{N/C}$, mit $\theta = 30^\circ$ haben wir $\tau = 8{,}0 \cdot 10^{-12} \cdot 5{,}0 \cdot 10^{4} \cdot 0{,}50\,\mathrm{N\cdot m} = 2{,}0 \cdot 10^{-7}\,\mathrm{N\cdot m}$.

::grafico{assi=0 uguale=1 linee="-2.5,-1.75 2.5,-1.75;-1.76,-1.65 -1.6,-1.75 -1.76,-1.85;1.44,-1.65 1.6,-1.75 1.44,-1.85;-2.5,1.75 2.5,1.75;-1.76,1.85 -1.6,1.75 -1.76,1.65;1.44,1.85 1.6,1.75 1.44,1.65" punti="0.82,0.57,pieno,+q;-0.82,-0.57,pieno,−q" segmenti="0,0,1.4,0" vettori="-0.82,-0.57,0.82,0.57,p;0.82,0.57,1.92,0.57,F₊;-0.82,-0.57,-1.92,-0.57,F₋" etichette="0.5,0.08,θ;2.15,1.95,E" xmin=-2.6 xmax=2.6 ymin=-2.2 ymax=2.2 titolo="Im homogenen Feld haben die Kräfte $\vec{F}_{+} = q\vec{E}$ und $\vec{F}_{-} = -q\vec{E}$ die Resultierende null und das Drehmoment $\vec{p} \times \vec{E}$, das $\vec{p}$ am Feld auszurichten sucht"}

:::dimostrazione
Die Ladung $+q$ erlebt die Kraft $q\vec{E}$ und die Ladung $-q$ die Kraft $-q\vec{E}$, daher ist das Ergebnis Null. $\vec{r}_{+}$ und $\vec{r}_{-}$ seien die Positionen der beiden Ladungen in Bezug auf eine Ziffer $O$. Das Gesamtdrehmoment von $O$ ist
$$
\vec{\tau} = \vec{r}_{+} \times q\vec{E} + \vec{r}_{-} \times \left( -q\vec{E} \right) = q\left( \vec{r}_{+} - \vec{r}_{-} \right) \times \vec{E} = q\,\vec{d} \times \vec{E} = \vec{p} \times \vec{E} ,
$$
da $\vec{r}_{+} - \vec{r}_{-} = \vec{d}$ der Vektor ist, der von $-q$ bis $+q$ geht. Das Ergebnis hängt nicht von $O$ ab, wie es bei jedem Kraftsystem mit Null-Resultant der Fall ist. Die Größe des kreuzseitigen Produkts ist $p\,E\sin\theta$.
:::
::::

:::osservazione{#energia-dipolo titolo="Arbeiten an Dipol und potentielle Energie"}
Im Elektromagnetismus Arbeit wird durch $W$, weil der Buchstabe $L$ ist reserviert für Induktivität. Wenn sich der Dipol von $\theta_1$ bis $\theta_2$ dreht, wird das Drehmoment der elektrischen Kräfte, das $-p\,E\sin\theta$ mit dem Vorzeichen entspricht, das auf die Richtung verweist, in der $\theta$ zunimmt, die Arbeit
$$
W = \int_{\theta_1}^{\theta_2} \left( -p\,E\sin\theta \right) d\theta = p\,E \left( \cos\theta_2 - \cos\theta_1 \right) .
$$
Die Arbeit hängt nur von der Ausgangs- und Endlage ab, so dass dem Dipol die potentielle Energie $U(\theta) = -p\,E\cos\theta = -\vec{p} \cdot \vec{E}$ zugewiesen wird, die an der Position des stabilen Gleichgewichts minimal ist. Für den Dipol des vorherigen Beispiels, das mit dem Feld ab $\theta = 30^\circ$ ausgerichtet ist, wird die Arbeit $W = 4{,}0 \cdot 10^{-7} \cdot \left( 1 - \cos 30^\circ \right)\,\mathrm{J} \approx 5{,}4 \cdot 10^{-8}\,\mathrm{J}$ durchgeführt. Für elektrische Potentialenergie beziehen wir uns auf das Thema elektrische Potentiale und elektrostatische Energie.
:::

## Kontinuierliche Ladungsverteilungen

:::definizione{#densita-di-carica titolo="Ladungsdichte"}
Wird die Ladung über einen erweiterten Körper verteilt, so wird sie durch eine Dichte beschrieben, die als das Verhältnis zwischen der Ladung $dq$ eines kleinen Elements und dessen Maß definiert ist:

- die **lineare Dichte** $\lambda = \dfrac{dq}{d\ell}$, in $\mathrm{C/m}$, für einen Draht oder einen dünnen Stab;
- die **Oberflächendichte** $\sigma = \dfrac{dq}{dA}$, in $\mathrm{C/m^2}$, für eine Platte oder eine Oberfläche;
- die *Volumendichte* $\rho = \dfrac{dq}{dV}$, in $\mathrm{C/m^3}$, für einen dreidimensionalen Körper.

Ist die Verteilung gleichförmig, so ist die Dichte das Verhältnis zwischen Gesamtladung und Länge, Fläche oder Volumen; eine Stange $20\,\mathrm{cm}$ lang mit gleichmäßiger Ladung $4{,}0\,\mathrm{nC}$ hat $\lambda = \dfrac{4{,}0 \cdot 10^{-9}}{0{,}20}\,\mathrm{C/m} = 2{,}0 \cdot 10^{-8}\,\mathrm{C/m}$.
:::

:::richiamo{titolo="Integral und Doppel-Integral"}
Das Integral einer Funktion entlang einer Kurve wird berechnet, indem die Kurve parametrisiert und auf ein Integral in einer Variable reduziert wird; das Integral über einer Ebene Region wird als Doppelintegral berechnet, z. B. in Polarkoordinaten, wo das Flächenelement $dA = s\,ds\,d\varphi$ ist. Das Integral eines Vektors wird nach Komponenten berechnet. Wir beziehen uns auf die Themen Kurven und Linien-Integrale und auf Doppel- und Dreifach-Integrale in Mathematical Analysis 2.
:::

:::teorema{#campo-distribuzione-continua titolo="Bereich einer kontinuierlichen Verteilung"}
Das Feld produziert bei $P$ durch eine kontinuierlich verteilte Ladung ist
$$
\vec{E}(P) = \int k\,\frac{dq}{r^2}\,\hat{r} ,
$$
wobei $r$ der Abstand des Elements $dq$ von $P$ und $\hat{r}$ der vom Element in Richtung $P$ gerichtete Einheitsvektor ist und das Integral sich über die gesamte Verteilung erstreckt. Die Formel folgt dem **-Superpositionsprinzip**, indem die Verteilung in so kleine Elemente geteilt wird, dass sie als Punktladungen behandelt und an die Grenze der Summe überführt werden können. Die Berechnung folgt einem festen System:

- wählen Sie das Element $dq$ und schreiben Sie es mit der Dichte, $dq = \lambda\,d\ell$, $dq = \sigma\,dA$ oder $dq = \rho\,dV$;
- die Entfernung $r$ und das Feld $d\vec{E}$ des Elements schreiben;
- die Symmetrien verwenden, um festzustellen, welche Bestandteile von $\vec{E}$ verschwinden;
- die einzige verbleibende Komponente integrieren.
:::

## Geladener Ring und geladener Draht

::::teorema{#campo-anello titolo="Feld auf der Achse eines Lastrings"}
Betrachten Sie einen dünnen Ring mit Radius $R$ mit Ladung $Q$ gleichmäßig verteilt, und lassen Sie $z$ die Koordinaten entlang der Achse des Rings, mit Ursprung in der Mitte sein. Am Punkt der Achse mit der Koordinaten $z$ ist das Feld entlang der Achse gerichtet und gleich
$$
E_z = \frac{k\,Q\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}} .
$$
In der Mitte ist das Feld Null, weil die Beiträge der entgegengesetzten Elemente absagen; für $|z| \gg R$ haben wir $E_z \approx \dfrac{kQ}{z^2}$, das heißt, der Ring verhält sich als Punktladung. Der Betrag der Feldstärke ist für $|z| = \dfrac{R}{\sqrt{2}}$, wo die Ableitung von $E_z$ in Bezug auf $z$ verschwindet, maximal. Für $R = 3{,}0\,\mathrm{cm}$ und $Q = 1{,}0\,\mathrm{nC}$ ist das Maximum bei $2{,}1\,\mathrm{cm}$ von der Mitte und ist etwa $3{,}8 \cdot 10^{3}\,\mathrm{N/C}$.

::grafico{assi=0 uguale=1 curve="0.6*cos(t),2*sin(t),0,6.29" linee="-1.2,0 6.8,0" punti="0,0,pieno,O;4,0,pieno,P;0,2,pieno,dq;0,-2,pieno,dq′" segmenti="0,2,4,0;0,-2,4,0;0,0,0,2" vettori="4,0,5.16,-0.58;4,0,5.16,0.58" etichette="0.12,0.95,R;2,-0.45,z;5.3,-0.9,dE;5.3,0.75,dE′" legenda=0 xmin=-1.4 xmax=7 ymin=-2.6 ymax=2.6 titolo="Gegenüberliegende Ringelemente $dq$ und $dq'$ erzeugen in $P$ Felder, deren Komponenten senkrecht zur Achse sich aufheben"}

::grafico{f="89.9*x/(x^2+9)^1.5" punti="2.12,3.84,pieno;-2.12,-3.84,pieno" segmenti="2.12,0,2.12,3.84;-2.12,0,-2.12,-3.84" nomi="z,E" legenda="E_z" xmin=-12 xmax=12 ymin=-4.6 ymax=4.6 titolo="Feld auf der Achse eines Rings mit $R = 3{,}0\,\mathrm{cm}$ und $Q = 1{,}0\,\mathrm{nC}$, wobei $z$ in Zentimetern und $E_z$ in $\mathrm{kN/C}$ angegeben ist. Der Betrag ist für $|z| = \dfrac{R}{\sqrt{2}}$ maximal"}

:::dimostrazione
Den Ring in Elemente der Ladung $dq$ teilen. Jedes Element ist im Abstand $r = \sqrt{z^2 + R^2}$ vom Punkt $P$ und erzeugt ein Feld der Stärke $dE = k\,\dfrac{dq}{z^2 + R^2}$, das mit der Achse den Winkel $\alpha$ so bildet, dass $\cos\alpha = \dfrac{z}{\sqrt{z^2 + R^2}}$. Das diametral entgegengesetzte Element erzeugt ein Feld mit derselben Komponente entlang der Achse und mit entgegengesetzter rechtwinkliger Komponente, so dass durch Symmetrie das Gesamtfeld entlang der Achse gerichtet ist. Die Komponenten entlang der Achse, in der $z$ und $R$ konstant sind, werden hinzugefügt
$$
E_z = \int k\,\frac{dq}{z^2 + R^2} \cdot \frac{z}{\sqrt{z^2 + R^2}} = \frac{k\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}} \int dq = \frac{k\,Q\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}} .
$$
:::
::::

::::teorema{#campo-filo titolo="Magnetfeld eines geraden Leiters"}
Betrachten Sie einen geraden Draht der Länge $2\ell$ mit gleichmäßiger linearer Dichte $\lambda$ und einen Punkt $P$ im Abstand $r$ vom Draht auf dem senkrechten Bisektor des Drahtes selbst, das heißt auf dem senkrechten durch den Mittelpunkt. Das Feld bei $P$ ist senkrecht zum Draht und gleich
$$
E = \frac{2 k\,\lambda\,\ell}{r\sqrt{r^2 + \ell^2}} .
$$
Für einen **unendlich langen Draht**, also im Grenzfall $\ell \to +\infty$, ist das Feld radial zum Draht gerichtet und hat in jedem Punkt im Abstand $r$ den Betrag
$$
E = \frac{2 k\,\lambda}{r} = \frac{\lambda}{2\pi\varepsilon_0\, r} .
$$
Das Feld des unendlichen Drahtes nimmt als $\dfrac{1}{r}$ langsamer ab als das Feld einer Punktladung. Die Annäherung an den Endlosdraht ist ausreichend, wenn $r$ im Vergleich zur Länge des Drahtes klein ist und der Punkt weit von den Enden entfernt ist. A $5{,}0\,\mathrm{cm}$ von einem langen Draht mit $\lambda = 2{,}0\,\mathrm{nC/m}$ hat $E = \dfrac{2 \cdot 8{,}99 \cdot 10^{9} \cdot 2{,}0 \cdot 10^{-9}}{0{,}050}\,\mathrm{N/C} \approx 7{,}2 \cdot 10^{2}\,\mathrm{N/C}$. Das gleiche Ergebnis ergibt sich mit dem Gaußsches Gesetz, für das wir uns auf das Thema Stromfluss und Gaußsches Gesetz beziehen.

::grafico{assi=0 uguale=1 linee="-3,0 3,0" punti="1.6,0,pieno,dq;-1.6,0,pieno,dq′;0,2.2,pieno,P" segmenti="1.6,0,0,2.2;-1.6,0,0,2.2;0,0,0,2.2" vettori="0,2.2,-0.71,3.17,dE;0,2.2,0.71,3.17,dE′" etichette="0.12,1,r;0.7,-0.45,x;-3.25,-0.45,−ℓ;2.9,-0.45,ℓ" xmin=-3.6 xmax=3.6 ymin=-0.9 ymax=3.6 titolo="Die zur Drahtmitte symmetrischen Elemente $dq$ und $dq'$ erzeugen in $P$ Felder mit entgegengesetzten Komponenten parallel zum Draht. Nur die senkrechte Komponente bleibt"}

:::dimostrazione
Den Draht auf die $x$-Achse von $-\ell$ bis $\ell$ und $P = (0, r)$ stellen. Das Drahtelement zwischen $x$ und $x + dx$ hat eine Ladung von $dq = \lambda\,dx$ und ist $\sqrt{x^2 + r^2}$ von $P$ entfernt. Durch Symmetrie der $y$-Achsen werden die $x$ Komponenten der Felder der Elemente bei $x$ und bei $-x$ abgesagt, so dass die $y$ Komponente bleibt, in der der Kosinus des Winkels mit der $y$-Achse $\dfrac{r}{\sqrt{x^2 + r^2}}$ beträgt:
$$
E_y = \int_{-\ell}^{\ell} k\,\frac{\lambda\,dx}{x^2 + r^2} \cdot \frac{r}{\sqrt{x^2 + r^2}} = k\,\lambda\,r \int_{-\ell}^{\ell} \frac{dx}{\left( x^2 + r^2 \right)^{\frac{3}{2}}} .
$$
Eine Stammfunktion des Integrands ist $\dfrac{x}{r^2\sqrt{x^2 + r^2}}$, wie durch Differenzierung überprüft werden kann, daher
$$
E_y = k\,\lambda\,r \left[ \frac{x}{r^2\sqrt{x^2 + r^2}} \right]_{-\ell}^{\ell} = \frac{2 k\,\lambda\,\ell}{r\sqrt{r^2 + \ell^2}} .
$$
Für $\ell \to +\infty$ haben wir $\dfrac{\ell}{\sqrt{r^2 + \ell^2}} \to 1$, also $E \to \dfrac{2k\lambda}{r}$; schließlich $2k = \dfrac{1}{2\pi\varepsilon_0}$.
:::
::::

## Scheibe und unendlich ausgedehnte Ebene

:::richiamo{titolo="Feld auf der Achse eines Lastrings"}
Ein dünner Ring mit Radius $R$ mit gleichmäßiger Ladung $Q$ erzeugt am Punkt der Achse $z$ das Feld $E_z = \dfrac{k\,Q\,z}{\left( z^2 + R^2 \right)^{\frac{3}{2}}}$, das entlang der Achse gerichtet ist.
:::

::::teorema{#campo-disco titolo="Feld auf der Achse einer Ladescheibe"}
Betrachten Sie eine dünne Scheibe mit Radius $R$ mit gleichmäßiger Oberflächendichte $\sigma$. Am Punkt der Achse im Abstand $z > 0$ vom Zentrum, auf der Seite des positiven $z$, ist das Feld entlang der Achse gerichtet und gleich
$$
E_z = \frac{\sigma}{2\varepsilon_0} \left( 1 - \frac{z}{\sqrt{z^2 + R^2}} \right) .
$$
Auf der gegenüberliegenden Seite hat das Feld die gleiche Größe und entgegengesetzte Richtung. Das Feld ist etwa $\dfrac{\sigma}{2\varepsilon_0}$ in der Nähe der Scheibe, das ist für $z \ll R$ und verringert sich das Fortbewegen; für $z \gg R$ verhält sich die Scheibe als Punktladung. Für $\sigma = 3{,}0 \cdot 10^{-6}\,\mathrm{C/m^2}$ und $R = 10\,\mathrm{cm}$ bei $z = 5{,}0\,\mathrm{cm}$ haben wir $E_z \approx 1{,}69 \cdot 10^{5} \cdot 0{,}553\,\mathrm{N/C} \approx 9{,}4 \cdot 10^{4}\,\mathrm{N/C}$.

:::dimostrazione
Die Scheibe in konzentrische Ringe mit Radius $s$ und Breite $ds$ mit $0 \leq s \leq R$ teilen. Der Ring hat Fläche $2\pi s\,ds$ und lädt $dq = \sigma\,2\pi s\,ds$, also durch die Formel für das Feld auf der Achse eines geladenen Rings, produziert er das Feld
$$
dE_z = \frac{k\,z\,\sigma\,2\pi s\,ds}{\left( z^2 + s^2 \right)^{\frac{3}{2}}} .
$$
Alle Beiträge sind auf die Achse ausgerichtet, daher addieren sie sich:
$$
\begin{aligned}
E_z &= 2\pi k\,\sigma\,z \int_0^R \frac{s\,ds}{\left( z^2 + s^2 \right)^{\frac{3}{2}}} = 2\pi k\,\sigma\,z \left[ -\frac{1}{\sqrt{z^2 + s^2}} \right]_0^R \\[6pt]
&= 2\pi k\,\sigma\,z \left( \frac{1}{z} - \frac{1}{\sqrt{z^2 + R^2}} \right) = \frac{\sigma}{2\varepsilon_0} \left( 1 - \frac{z}{\sqrt{z^2 + R^2}} \right) ,
\end{aligned}
$$
wo wir im letzten Schritt $2\pi k = \dfrac{1}{2\varepsilon_0}$ verwendet haben.
:::
::::

::::teorema{#campo-piano-infinito titolo="Bereich einer unendlichen Ladefläche"}
Eine unendliche Ebene mit gleichmäßiger Oberflächendichte $\sigma$ erzeugt ein **uniformes** Feld, senkrecht zur Ebene, von der Größe
$$
E = \frac{\sigma}{2\varepsilon_0} ,
$$
von der Ebene weg, wenn $\sigma > 0$ und zu ihr, wenn $\sigma < 0$, auf beiden Seiten. Das Feld hängt nicht von der Entfernung von der Ebene ab. Das Modell beschreibt eine endlich geladene Platte an Stellen, deren Abstand zur Platte im Vergleich zu den Abmessungen der Platte gering ist und die weit von den Kanten entfernt sind. Für $\sigma = 8{,}85\,\mathrm{nC/m^2}$ wird $E = \dfrac{8{,}85 \cdot 10^{-9}}{2 \cdot 8{,}85 \cdot 10^{-12}}\,\mathrm{N/C} = 500\,\mathrm{N/C}$ erreicht.

::grafico{f="1-x/sqrt(x^2+1)+0*sqrt(x);1+0*sqrt(x)" nomi="z,E" legenda="E_{\text{Scheibe}};E_{\text{Ebene}}" xmin=-0.4 xmax=4.5 ymin=-0.2 ymax=1.3 titolo="Achsenfeld einer Scheibe und Feld einer unendlichen Ebene mit gleichem $\sigma$, mit $z$ in Einheiten von $R$ und $E$ in Einheiten von $\dfrac{\sigma}{2\varepsilon_0}$. Nahe der Scheibe stimmen die Felder überein"}

:::dimostrazione
Jeder Punkt ist auf der Achse einer Scheibe mit Radius $R$ zentriert auf der Projektion auf der Ebene. Nach der Formel für das Feld auf der Achse einer geladenen Scheibe, in der Entfernung $z > 0$,
$$
E_z = \frac{\sigma}{2\varepsilon_0} \left( 1 - \frac{z}{\sqrt{z^2 + R^2}} \right) ,
$$
und für $R \to +\infty$ neigt der Bruch $\dfrac{z}{\sqrt{z^2 + R^2}}$ zu $0$, also $E_z \to \dfrac{\sigma}{2\varepsilon_0}$. Die Grenze ist weder von $z$ noch von dem gewählten Punkt auf der Ebene abhängig.
:::
::::

:::osservazione{#piani-paralleli titolo="Zwei parallele Ebenen mit entgegengesetzten Ladungen"}
Betrachten Sie zwei parallele unendliche Ebenen mit Dichten $+\sigma$ und $-\sigma$. Jede Ebene erzeugt ein Feld der Stärke $\dfrac{\sigma}{2\varepsilon_0}$; das Feld der positiven Ebene weist von ihr weg und das der negativen Ebene zeigt auf sie hin. Zwischen den Ebenen haben die beiden Felder die gleiche Richtung, von der positiven Ebene zur negativen Ebene, und durch das Überlagerungsprinzip addieren sie sich; außen haben sie entgegengesetzte Richtungen und stornieren. Also gilt
$$
E =
\begin{cases}
\dfrac{\sigma}{\varepsilon_0} & \text{zwischen den Ebenen} \\[8pt]
0 & \text{außen}
\end{cases}
$$
und zwischen den Ebenen ist das Feld gleichförmig. Mit $\sigma = 8{,}85\,\mathrm{nC/m^2}$ ist das Feld zwischen den Ebenen $1{,}00 \cdot 10^{3}\,\mathrm{N/C}$. Dies ist die Konfiguration des Plattenkondensators, für den wir uns auf das Thema Leiter, Kondensatoren und Dielektrik beziehen.
:::

## Bewegung einer Ladung im homogenen Feld

:::richiamo{titolo="Gleichmäßig beschleunigte Bewegung"}
Ein Materialpunkt mit konstanter Beschleunigung $\vec{a}$, Ausgangsposition $\vec{r}_0$ und Ausgangsgeschwindigkeit $\vec{v}_0$ hat $\vec{v}(t) = \vec{v}_0 + \vec{a}\,t$ und $\vec{r}(t) = \vec{r}_0 + \vec{v}_0\,t + \dfrac{1}{2}\vec{a}\,t^2$; entlang einer parallelen Gerade zu $\vec{a}$ gilt $v^2 = v_0^2 + 2a\,\Delta x$. Wir beziehen uns auf die Themen Kinematik in einer Dimension und Bewegung in der Ebene.
:::

::::teorema{#moto-campo-uniforme titolo="Beschleunigung einer Ladung in einem homogenen Feld"}
Betrachten Sie ein Teilchen der Masse $m$ und laden $q$ in einem homogenen elektrischen Feld $\vec{E}$, nur unter der elektrischen Kraft. Dann hat das Teilchen eine konstante Beschleunigung
$$
\vec{a} = \frac{q\,\vec{E}}{m} ,
$$
und seine Bewegung wird gleichmäßig beschleunigt: rektilinear, wenn die Anfangsgeschwindigkeit Null oder parallel zum Feld ist, parabolisch in den anderen Fällen. Für Elektronen und Protonen ist das Gewicht vernachlässigbar; für ein Elektron in einem Feld von $1{,}0 \cdot 10^{3}\,\mathrm{N/C}$ ist das Verhältnis zwischen der elektrischen Kraft und dem Gewicht $\dfrac{eE}{m_e g} \approx 1{,}8 \cdot 10^{13}$. Bei gleichem Feld ist die Beschleunigung umgekehrt proportional zur Masse, daher beschleunigt ein Elektron etwa $1800$ mal mehr als ein Proton.

:::dimostrazione
Nur die Kraft $q\vec{E}$ wirkt auf das Teilchen, also durch **Newtons zweites Gesetz** $m\vec{a} = q\vec{E}$. Da $q$, $m$ und $\vec{E}$ konstant sind, ist die Beschleunigung konstant, und die Bewegung ist die eines Punktes mit konstanter Beschleunigung, rektilinear, wenn $\vec{v}_0$ Null oder parallel zu $\vec{a}$ ist und parabolisch, anders als die Bewegung eines Projektils.
:::
::::

:::esempio{titolo="Elektron durch Stoppen beschleunigt"}
Ein Elektron beginnt in einem homogenen Feld der Stärke $E = 2{,}0 \cdot 10^{3}\,\mathrm{N/C}$ und bewegt sich in der Richtung gegenüber dem Feld, weil es eine negative Ladung hat. Die Beschleunigung hat eine Größenordnung
$$
a = \frac{eE}{m_e} = \frac{1{,}60 \cdot 10^{-19} \cdot 2{,}0 \cdot 10^{3}}{9{,}11 \cdot 10^{-31}}\,\mathrm{m/s^2} \approx 3{,}5 \cdot 10^{14}\,\mathrm{m/s^2} .
$$
Nach einer Entfernung von $\Delta x = 1{,}0\,\mathrm{cm}$, von $v^2 = 2a\,\Delta x$ ist die Geschwindigkeit $v = \sqrt{2 \cdot 3{,}51 \cdot 10^{14} \cdot 0{,}010}\,\mathrm{m/s} \approx 2{,}7 \cdot 10^{6}\,\mathrm{m/s}$, erreicht in etwa $7{,}5\,\mathrm{ns}$.
:::

::::teorema{#moto-perpendicolare-al-campo titolo="Einen Auftrag in einem homogenen Feld kippen"}
Ein $m$-Massenteilchen mit einer Ladung von $q$ wird mit einer Geschwindigkeit von $\vec{v}_0$ senkrecht zum Feld in eine Zone von $\ell$ Länge, gemessen in Richtung $\vec{v}_0$, eingedrungen, wo es ein homogenes Feld $\vec{E}$ gibt, zum Beispiel zwischen zwei geladenen flachen Kondensatorplatten. Mit der $x$-Achse entlang $\vec{v}_0$ und der $y$-Achse entlang der Kraft ist die Bahn in der Region der Bogen der Parabel
$$
y = \frac{|q|\,E}{2 m v_0^2}\,x^2 .
$$
Am Ausgang wird das Teilchen durch die Verschiebung $y_u$ und seine Geschwindigkeit mit der Anfangsrichtung der Winkel $\alpha$ abgelenkt, wobei
$$
y_u = \frac{|q|\,E\,\ell^2}{2 m v_0^2} , \qquad \tan\alpha = \frac{|q|\,E\,\ell}{m v_0^2} .
$$
Über die Feldregion hinaus geht das Teilchen in einer geraden Linie weiter. Kathodenstrahloszilloskope arbeiteten an diesem Prinzip, wobei der Elektronenstrahl bei variabler Spannung von Platten abgelenkt wurde. Ein Elektron mit $v_0 = 2{,}0 \cdot 10^{7}\,\mathrm{m/s}$, das über $\ell = 4{,}0\,\mathrm{cm}$ durch ein Feld von $5{,}0 \cdot 10^{3}\,\mathrm{N/C}$ geht, wird durch $y_u \approx 1{,}8\,\mathrm{mm}$ abgelenkt und mit $\alpha \approx 5{,}0^\circ$ ausgeschaltet.

::grafico{assi=0 uguale=1 linee="0,1 6,1;0,-1 6,-1;1.2,0.9 1.2,-0.9;2.4,0.9 2.4,-0.9;3.6,0.9 3.6,-0.9;4.8,0.9 4.8,-0.9;1.28,-0.17 1.2,-0.3 1.12,-0.17;2.48,-0.17 2.4,-0.3 2.32,-0.17;3.68,-0.17 3.6,-0.3 3.52,-0.17;4.88,-0.17 4.8,-0.3 4.72,-0.17;-0.8,0 0,0;6,0.6 8.5,1.1" curve="t,0.6*(t/6)^2,0,6" segmenti="0,0,6.4,0;6.4,0,6.4,0.6;0,-1.7,6,-1.7" vettori="-2,0,-0.8,0,v₀;3,0.15,3,0.85,F" etichette="0.3,1.2,+  +  +  +  +  +  +  +;0.3,-1.45,−  −  −  −  −  −  −  −;5.05,-0.6,E;6.55,0.15,y;2.9,-2.1,ℓ" legenda=0 xmin=-2.3 xmax=8.8 ymin=-2.4 ymax=1.7 titolo="Ein Elektron tritt mit Geschwindigkeit $\vec{v}_0$ senkrecht zum Feld zwischen die Platten. Die Kraft $\vec{F} = -e\vec{E}$ lenkt es auf einer Parabel zur positiven Platte ab. Danach fliegt es geradlinig weiter"}

:::dimostrazione
Die Beschleunigung ist mit dem vorhergehenden Theorem konstant, von der Magnitude $a = \dfrac{|q|\,E}{m}$, gerichtet entlang $y$. Entlang $x$ gibt es keine Kräfte, also ist die Bewegung gleichförmig; entlang $y$ ist die Anfangsgeschwindigkeit gleich Null und die Bewegung gleichmäßig beschleunigt:
$$
\begin{cases}
x = v_0\,t \\[4pt]
y = \dfrac{1}{2}\,a\,t^2
\end{cases}
$$
$t = \dfrac{x}{v_0}$ von der ersten Gleichung zu erhalten und in die zweite zu ersetzen, gibt $y = \dfrac{a}{2 v_0^2}\,x^2$, die die Flugbahn ist. Das Teilchen verlässt die Region im Moment $t_u = \dfrac{\ell}{v_0}$, wenn $y_u = \dfrac{a\,\ell^2}{2 v_0^2}$; in diesem Moment sind die Komponenten der Geschwindigkeit $v_x = v_0$ und $v_y = a\,t_u = \dfrac{a\,\ell}{v_0}$, also $\tan\alpha = \dfrac{v_y}{v_x} = \dfrac{a\,\ell}{v_0^2}$. Die Forderung wird durch die Ersatzlieferung $a = \dfrac{|q|\,E}{m}$ gestellt.
:::
::::
