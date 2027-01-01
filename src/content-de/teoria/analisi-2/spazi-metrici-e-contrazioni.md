---
titolo: "Metrische Räume und Banachscher Fixpunktsatz"
sommario: "Abstände und metrische Räume, Cauchy-Folgen und Vollständigkeit, Kontraktionen und der Banachsche Fixpunktsatz mit Fehlerabschätzungen und Anwendungen auf die numerische Lösung von Gleichungen, linearen Systemen und Integralgleichungen."
---

## Abstand und metrischer Raum

:::definizione{#distanza titolo="Abstand und metrischer Raum"}
$X$ soll eine nichtleere Menge sein. Eine **Abstand** von $X$ ist eine Funktion $d : X \times X \to [0, +\infty)$, die für jede $x, y, z \in X$ die drei Bedingungen erfüllt
$$
\begin{cases}
d(x, y) = 0 \iff x = y & \text{(Definitheit)} \\[4pt]
d(x, y) = d(y, x) & \text{(Symmetrie)} \\[4pt]
d(x, y) \leq d(x, z) + d(z, y) & \text{(Dreiecksungleichung)}
\end{cases}
$$
Das Paar $(X, d)$ wird als **metrischer Raum** bezeichnet und die Elemente von $X$ werden als Punkte bezeichnet, auch wenn es sich um Vektoren oder Funktionen handelt. Die drei Bedingungen sind die Eigenschaften des Absolutwerts $|x - y|$, der in der Mathematischen Analyse 1 verwendet wird, um Grenzwerte und Stetigkeit zu definieren; mit ihnen übertragen dieselben Terme auf Vektoren und Funktionen. In den Übungen ist die Bedingung, die eine Berechnung erfordert, fast immer die Dreiecksungleichheit.
:::

:::esempio{titolo="Die reelle Gerade und die drei Metriken auf ℝⁿ"}
Bei $\mathbb{R}$ ist die Funktion $d(x, y) = |x - y|$ eine Distanz. Auf $\mathbb{R}^n$, für $x = (x_1, \dots, x_n)$ und $y = (y_1, \dots, y_n)$, verwendet man die **Euklidean-Entfernung**, die **Summe-Entfernung** und die **Maximale Distanz**:
$$
\begin{aligned}
d_2(x, y) &= \sqrt{\sum_{i=1}^{n} (x_i - y_i)^2} \\[4pt]
d_1(x, y) &= \sum_{i=1}^{n} |x_i - y_i| \\[4pt]
d_\infty(x, y) &= \max_{1 \leq i \leq n} |x_i - y_i|
\end{aligned}
$$
Für $P = (1, 2)$ und $Q = (4, 6)$ sind die Unterschiede der Koordinaten $3$ und $4$, also
$$
d_2(P, Q) = \sqrt{9 + 16} = 5, \qquad d_1(P, Q) = 7, \qquad d_\infty(P, Q) = 4 .
$$
Für $d_1$ und $d_\infty$ ergibt sich die Dreiecksungleichheit aus der Betragzahl, die für jede Koordinateneinheit gilt; für $d_2$ ergibt sich die Cauchy-Schwarz-Ungleichung. Die drei Entfernungen sind durch die Ungleichungen verbunden
$$
d_\infty(x, y) \leq d_2(x, y) \leq d_1(x, y) \leq n \, d_\infty(x, y) .
$$
:::

:::esempio{titolo="Diskrete Metrik"}
Auf einer beliebigen Menge $X$ die Funktion
$$
d(x, y) =
\begin{cases}
0 & \text{falls } x = y \\[4pt]
1 & \text{falls } x \neq y
\end{cases}
$$
ist ein Abstand, genannt diskrete **Metrik**. Für die Dreiecksungleichheit, wenn $x = y$ die linke Seite $0$ ist; wenn $x \neq y$, ist der Punkt $z$ von mindestens einem von $x$ und $y$, also $d(x, z) + d(z, y) \geq 1 = d(x, y)$. In diesem Raum enthält der Ball mit Mitte $x_0$ und Radius $1$ nur den Punkt $x_0$, und eine Folge konvergiert nur, wenn sie schließlich konstant ist.
:::

:::definizione{#spazio-normato titolo="Norm und induzierte Metrik"}
$V$ soll ein echter Vektorraum sein. Eine **von $V$ ist eine Funktion von $\| \cdot \| : V \to [0, +\infty)$, die für jede $u, v \in V$ und alle $\lambda \in \mathbb{R}$ eine Funktion von** ist.
$$
\begin{cases}
\|v\| = 0 \iff v = 0 \\[4pt]
\|\lambda v\| = |\lambda| \, \|v\| \\[4pt]
\|u + v\| \leq \|u\| + \|v\|
\end{cases}
$$
Das Paar $(V, \|\cdot\|)$ wird als **normierter Raum** bezeichnet. Jeder normierte Raum ist ein metrischer Raum mit der **induzierten Entfernung** $d(u, v) = \|u - v\|$. Die Identität von Unzertrennlichen ergibt sich aus der ersten Eigenschaft, der Symmetrie aus der zweiten mit $\lambda = -1$ und der Dreiecksungleichheit aus der dritten:
$$
\|u - v\| = \|(u - w) + (w - v)\| \leq \|u - w\| + \|w - v\| .
$$
Die Entfernungen $d_2$, $d_1$, $d_\infty$ auf $\mathbb{R}^n$ werden durch die Normen $\|x\|_2$, $\|x\|_1$, $\|x\|_\infty$ induziert. Die diskrete Metrik auf $\mathbb{R}$ wird durch keine Norm induziert, da eine induzierte Distanz $d(2u, 2v) = 2\,d(u, v)$, während in der diskreten Metrik $d(2, 0) = d(1, 0) = 1$ entspricht.
:::

:::definizione{#distanze-su-c titolo="Supremumsmetrik und Integralmetrik auf C([a, b])"}
$C([a, b])$ sei der Vektorraum der stetigen Funktionen $f : [a, b] \to \mathbb{R}$. Die **Sup-Norm** und die **Sup-Distanz** sind
$$
\|f\|_\infty = \max_{x \in [a, b]} |f(x)|, \qquad
d_\infty(f, g) = \|f - g\|_\infty ,
$$
wo das Maximum durch das Weierstraß-Theorem existiert. Die **integrale Entfernung** ist
$$
d_1(f, g) = \int_a^b |f(x) - g(x)| \, dx .
$$
Beide werden durch eine Norm induziert. Für die Identität von Unzertrennlichen von $d_1$ verwendet man Stetigkeit, da eine stetige nichtnegative Funktion mit Null-Integral identisch Null ist. Die Zahl $d_\infty(f, g)$ ist die maximale vertikale Lücke zwischen den beiden Graphen, während $d_1(f, g)$ die Fläche zwischen den beiden Graphen ist. Nach dem Suprem-Kriterium des Kapitels über die Funktionsfolgen, $f_n \to f$ gleichmäßig auf $[a, b]$, wenn und nur wenn $d_\infty(f_n, f) \to 0$.
:::

:::esempio{titolo="Zwei Abstände zwischen denselben Funktionen"}
$C([0, 1])$ mal $f(x) = x$ und $g(x) = x^2$. Auf $[0, 1]$ haben wir $x - x^2 \geq 0$ und die Ableitung $1 - 2x$ verschwindet bei $x = \dfrac{1}{2}$, was der maximale Punkt ist. Also gilt
$$
d_\infty(f, g) = \frac{1}{2} - \frac{1}{4} = \frac{1}{4}, \qquad
d_1(f, g) = \int_0^1 (x - x^2)\,dx = \frac{1}{6} .
$$

::grafico{f="x;x^2" legenda="y = x;y = x^2" area="x;x^2;0;1" xmin=0 xmax=1.15 ymin=0 ymax=1.15 uguale=1 segmenti="0.5,0.25,0.5,0.5" punti="0.5,0.25,pieno;0.5,0.5,pieno" titolo="Das gestrichelte Segment ist $d_\infty(f, g) = \dfrac{1}{4}$; die farbige Fläche ist $d_1(f, g) = \dfrac{1}{6}$ wert"}
:::

:::attenzione
Die Dreiecksungleichheit folgt nicht aus den beiden anderen Bedingungen. Die Funktion $d(x, y) = (x - y)^2$ auf $\mathbb{R}$ ist nicht negativ, symmetrisch und nur für $x = y$ Null, aber
$$
d(0, 2) = 4 > 2 = d(0, 1) + d(1, 2) ,
$$
**ist also keine Entfernung**.
:::

## Kugeln, offene und abgeschlossene Mengen

:::definizione{#palla titolo="Offene und abgeschlossene Kugeln"}
$(X, d)$ sei ein metrischer Raum, $x_0 \in X$ und $r > 0$. Die **offene Kugel**und die**geschlossene Kugel** mit Mitte $x_0$ und Radius $r$ sind
$$
B(x_0, r) = \{ x \in X : d(x, x_0) < r \}, \qquad
\overline{B}(x_0, r) = \{ x \in X : d(x, x_0) \leq r \} .
$$
Auf der reellen Linie ist der Ball $B(x_0, r)$ das Intervall $(x_0 - r, x_0 + r)$. In einem anderen Raum hängt seine Form von der Entfernung ab. In $\mathbb{R}^2$ ist der Ball $B(O, 1)$ zentriert auf den Ursprung die Scheibe $x^2 + y^2 < 1$ für $d_2$, das Quadrat $|x| + |y| < 1$ für $d_1$ und das Quadrat $\max\{|x|, |y|\} < 1$ für $d_\infty$. In $C([a, b])$ mit $d_\infty$ besteht die Kugel $B(f, r)$ aus den stetigen Funktionen, deren Graphen im offenen Streifen zwischen $f - r$ und $f + r$ enthalten ist.

::grafico{curve="cos(t),sin(t),0,6.29" legenda=0 linee="1,0 0,1 -1,0 0,-1 1,0;1,1 -1,1 -1,-1 1,-1 1,1" xmin=-1.7 xmax=1.7 ymin=-1.5 ymax=1.5 uguale=1 etichette="0.2,0.3,d₁;0.74,0.82,d₂;1.12,1.15,d∞" titolo="Ballrand $B(O, 1)$ von $\mathbb{R}^2$: Quadrat mit den Spitzen auf den Achsen für $d_1$, Umfang für $d_2$, Quadrat mit den Seiten parallel zu den Achsen für $d_\infty$"}
:::

:::definizione{#aperti-e-chiusi titolo="Offene Mengen, abgeschlossene Mengen und Abschluss"}
$A$ sei eine Teilmenge eines metrischen Raumes $(X, d)$.

- $A$ ist **offen** wenn für jedes $x \in A$ gibt es $r > 0$ so dass $B(x, r) \subseteq A$.
- $A$ ist **geschlossen**, wenn die Ergänzung $X \setminus A$ geöffnet ist.
- Ein Punkt $x \in X$ ist **der Akkumulation** für $A$, wenn jeder Ball $B(x, r)$ einen Punkt von $A$ enthält, der sich von $x$ unterscheidet.
- Die **Schloss** $\overline{A}$ ist die Vereinigung von $A$ und deren Häufungspunkte.

$\mathbb{R}$ mit der üblichen Entfernung $(0, 1)$ ist offen, $[0, 1]$ ist geschlossen und $(0, 1]$ ist weder offen noch geschlossen; die Schließung von $(0, 1)$ ist $[0, 1]$. Ein Satz ist geschlossen, wenn und nur wenn es alle seine eigenen Häufungspunkte enthält. Geschlossene Sätze geben den Kontraktionssatz durch Vollständigkeit ein, da eine geschlossene Teilmenge eines kompletten Raumes vollständig ist.
:::

:::proposizione{#palla-aperta-e-aperta titolo="Eine offene Kugel ist eine offene Menge"}
In jedem metrischen Raum ist der offene Ball $B(x_0, r)$ eine offene Menge. Für $x \in B(x_0, r)$ setzt man $\rho = r - d(x, x_0)$, was positiv ist. Für jeden $y \in B(x, \rho)$ ergibt die Dreiecksungleichheit
$$
d(y, x_0) \leq d(y, x) + d(x, x_0) < \rho + d(x, x_0) = r ,
$$
$B(x, \rho) \subseteq B(x_0, r)$. Das gleiche Argument, das auf die Punkte mit $d(x, x_0) > r$ angewendet wird, beweist, dass der geschlossene Ball $\overline{B}(x_0, r)$ ein geschlossener Satz ist. Das Kapitel über die Cauchy Existenz und Eindeutigkeit Theorem wendet die Kontraktion Mapping Theorem auf einem geschlossenen Ball von $C([a, b])$.
:::

## Konvergente Folgen und Cauchy-Folgen

:::definizione{#successione-convergente titolo="Konvergente Folge"}
Eine Folge von $(x_n)$ Punkten von $(X, d)$ **konvergiert** zu $x \in X$, wenn die numerische Reihenfolge der Distanzen auf Null abstellt,
$$
\lim_{n \to +\infty} d(x_n, x) = 0 ,
$$
Das heißt, wenn für jedes $\varepsilon > 0$ $N$ solcher $d(x_n, x) < \varepsilon$ für jedes $n \geq N$ vorhanden ist. Es wird $x_n \to x$ geschrieben. Die Definition reduziert die Konvergenz in einem beliebigen Raum auf einen Grenzwert von reellen Zahlen. $\mathbb{R}^n$ mit $d_\infty$ erhält man eine koordinateweise Konvergenz und $C([a, b])$ mit $d_\infty$ gleichmäßige Konvergenz.
:::

::::teorema{#unicita-del-limite titolo="Eindeutigkeit des Grenzwerts"}
Wenn $x_n \to x$ und $x_n \to y$ in $(X, d)$, dann $x = y$. Das Theorem ermöglicht es, zwei Punkte zu identifizieren, indem es zeigt, dass sie Grenzwerte der gleichen Reihenfolge sind; auf diese Weise der Beweis für die Kontraktion-Theorem zeigt, dass $T(x^*) = x^*$.

:::dimostrazione
Für jeden $n$ die Dreiecksungleichheit und die Symmetrie geben
$$
0 \leq d(x, y) \leq d(x, x_n) + d(x_n, y) .
$$
Die rechte Seite neigt zu $0$ als $n \to +\infty$, während $d(x, y)$ nicht von $n$ abhängt. $d(x, y) = 0$ und durch die Identität der Unerkennbaren $x = y$.
:::
::::

:::definizione{#successione-di-cauchy titolo="Cauchy-Folge"}
Eine Folge $(x_n)$ in $(X, d)$ ist **Cauchy** wenn für jede $\varepsilon > 0$ es gibt $N$ so dass
$$
d(x_n, x_m) < \varepsilon \qquad \text{für alle } n, m \geq N .
$$
Die Bedingung betrifft die Entfernungen zwischen den Bedingungen der Folge und enthält keinen Grenzwert. Aus diesem Grund kann man auch dann überprüfen, wenn der Grenzwert nicht bekannt ist, wie es bei den iterierten Kontraktionen der Fall ist.
:::

::::teorema{#convergente-implica-cauchy titolo="Jede konvergente Folge ist eine Cauchy-Folge"}
Wenn $x_n \to x$ in $(X, d)$ ist, dann $(x_n)$ eine Cauchy-Folge. Folglich konvergiert eine Folge, die keine Cauchy-Folge ist, nicht.

:::dimostrazione
Bei $\varepsilon > 0$ gibt es $N$ solcher, dass $d(x_n, x) < \dfrac{\varepsilon}{2}$ für jeden $n \geq N$. Für $n, m \geq N$ gibt die Dreiecksungleichheit
$$
d(x_n, x_m) \leq d(x_n, x) + d(x, x_m) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon .
$$
:::
::::

:::attenzione
Eine Cauchy-Folge kann nicht zusammenpassen. In $X = (0, 1]$ mit der üblichen Distanz ist die Folge $x_n = \dfrac{1}{n}$ eine Cauchy-Folge, weil sie in $\mathbb{R}$ zusammenläuft und die Distanzen in $X$ die gleichen sind wie in $\mathbb{R}$. In $X$, jedoch **nicht konvergieren**. Tatsächlich würde, wenn es zu einem Punkt $x \in (0, 1]$ konvergieren würde, es $x$ sogar in $\mathbb{R}$ zusammenfügen, und für die Eindeutigkeit der Grenzwert würde es $x = 0$ sein, die nicht zu $X$ gehört.
:::

## Vollständige metrische Räume

:::definizione{#spazio-completo titolo="Vollständiger metrischer Raum"}
Ein metrischer Raum $(X, d)$ ist **voll**, wenn jede Folge der Punkte $X$ Cauchy auf einen Punkt $X$ konvergiert. Ein voll normierter Raum im Vergleich zu der induzierten Entfernung wird als **Banach-Raum** bezeichnet. In einem kompletten Raum garantiert der Cauchy Zustand, der allein auf die Bedingungen der Folge überprüft wird, die Existenz der Grenzwert. Im Nachweis des Kontraktionstheorems wird der Fixpunkt auf diese Weise als Rand einer Cauchy-Folge ermittelt.
:::

:::teorema{#completezza-di-rn titolo="Vollständigkeit von ℝⁿ"}
$\mathbb{R}$ mit der üblichen Entfernung ist durch das Cauchy-Kriterium der Mathematischen Analyse 1 und $\mathbb{R}^n$ ist in Bezug auf jede der Entfernungen $d_2$, $d_1$, $d_\infty$ vollständig. Wenn $(P_k)$ eine Cauchy-Folge für $d_\infty$ ist, ist jede Koordinaten von $P_k$ eine Cauchy-Folge in $\mathbb{R}$, also konvergiert sie, und der Punkt $P$, dessen Koordinaten die Grenzwerte sind, erfüllt $d_\infty(P_k, P) \to 0$. Für die beiden anderen Entfernungen nutzt man die Ungleichungen $d_\infty \leq d_2 \leq d_1 \leq n \, d_\infty$. Das Intervall $(0, 1)$, in dem die Folge von Cauchy $x_n = \dfrac{1}{n+1}$ einen Grenzwert von $0 \notin (0, 1)$ hat, und die Reihe $\mathbb{Q}$ der rationalen Zahlen, in denen die Folge der Dezimalzahlen $1$; $1{,}4$; $1{,}41$; $1{,}414$; $\dots$ Cauchy ist und $\sqrt{2} \notin \mathbb{Q}$ hat, sind nicht vollständig.
:::

::::teorema{#chiuso-di-un-completo titolo="Eine abgeschlossene Teilmenge eines vollständigen Raums ist vollständig"}
$(X, d)$ ein kompletter metrischer Raum und $C \subseteq X$ eine nichtleere geschlossene Teilmenge sein. Dann ist $(C, d)$ abgeschlossen. Das Theorem bietet die Räume, auf denen der Banachsche Fixpunktsatz angewendet wird: die geschlossenen Intervalle $[a, b]$ und $[a, +\infty)$ von $\mathbb{R}$, die geschlossenen Kugeln $\mathbb{R}^n$ und $C([a, b])$.

:::dimostrazione
$(x_n)$ sei eine Cauchy-Folge von Punkten von $C$. Es ist eine Cauchy-Folge auch in $X$, die vollständig ist, so dass sie zu einem Punkt $x \in X$ zusammenläuft. Wir beweisen, dass $x \in C$. Im Widerspruch, lass $x \in X \setminus C$. Da $C$ geschlossen ist, ist $X \setminus C$ offen, so dass es $r > 0$ solcher $B(x, r) \subseteq X \setminus C$ gibt. Durch die Konvergenz gibt es $N$, also $d(x_N, x) < r$, d.h. $x_N \in B(x, r)$. Dann $x_N \notin C$, was der Voraussetzung widerspricht, dass die Terme der Folge zu $C$ gehören. $x \in C$ und die Folge konvergiert sich daher in $C$.
:::
::::

::::teorema{#completezza-di-c titolo="Vollständigkeit von C([a, b]) mit der Supremumsmetrik"}
Der Raum $C([a, b])$ mit der Entfernung $d_\infty$ ist komplett. In diesem Raum sucht man nach Lösungen von Integralgleichungen und, im Kapitel über die Cauchy Existenz und Eindeutigkeit Theorem, von Differentialgleichungen.

:::dimostrazione
$(f_n)$ sei eine Cauchy-Folge in $(C([a, b]), d_\infty)$. Bei $\varepsilon > 0$ gibt es $N$ solcher, dass $d_\infty(f_n, f_m) < \varepsilon$ für $n, m \geq N$, das heißt,
$$
|f_n(x) - f_m(x)| < \varepsilon \qquad \text{für alle } n, m \geq N \text{ und für alle } x \in [a, b] .
$$
Durch die **Cauchy Bedingung für gleichmäßige Konvergenz**, $(f_n)$ konvergiert gleichmäßig auf $[a, b]$ zu einer Funktion $f$. Für das Theorem über die **Stetigkeit des gleichmäßigen Grenzwerts** ist $f$ stetig, also $f \in C([a, b])$. Durch das Suprem-Kriterium entspricht die gleichmäßige Konvergenz $d_\infty(f_n, f) \to 0$, also $f_n \to f$ im Raum $(C([a, b]), d_\infty)$.
:::
::::

:::richiamo{titolo="Cauchy-Bedingung und Stetigkeit der Grenzfunktion bei gleichmäßiger Konvergenz"}
Wenn für jeden $\varepsilon > 0$ $N$ solcher $|f_n(x) - f_m(x)| < \varepsilon$ für jeden $n, m \geq N$ und für jeden $x \in A$ vorhanden ist, dann trifft $(f_n)$ auf $A$ gleichmäßig zusammen. Wenn die $f_n$ auf $A$ und $f_n \to f$ gleichmäßig auf $A$ stetig sind, dann ist $f$ auf $A$ stetig.
:::

::::teorema{#distanza-integrale-non-completa titolo="C([a, b]) ist mit der Integralmetrik nicht vollständig"}
Der Raum $C([-1, 1])$ mit der Entfernung $d_1$ ist nicht vollständig. Die Folge
$$
f_n(x) =
\begin{cases}
0 & \text{falls } -1 \leq x \leq 0 \\[4pt]
n x & \text{falls } 0 < x < \dfrac{1}{n} \\[8pt]
1 & \text{falls } \dfrac{1}{n} \leq x \leq 1
\end{cases}
$$
ist eine Cauchy-Folge für $d_1$ und konvergiert nicht zu einer stetigen Funktion in Bezug auf $d_1$. Die Vollständigkeit hängt daher von der Entfernung und nicht vom Menge allein ab.

::grafico{f="min(1,max(0,2*x));min(1,max(0,6*x))" legenda="y = f_2(x);y = f_6(x)" xmin=-1.1 xmax=1.25 ymin=-0.25 ymax=1.35 area="min(1,max(0,6*x));min(1,max(0,2*x));0;0.5" titolo="Die Funktionen $f_2$ und $f_6$: Die farbige Fläche ist $d_1(f_2, f_6) = \dfrac{1}{4} - \dfrac{1}{12} = \dfrac{1}{6}$"}

:::dimostrazione
Jedes $f_n$ ist stetig und seine Integral über $[-1, 1]$, die Summe der Fläche eines Dreiecks mit Basis $\dfrac{1}{n}$ und eines Rechtecks mit Basis $1 - \dfrac{1}{n}$, beide Höhe $1$, entspricht $1 - \dfrac{1}{2n}$. Für $n \leq m$ ist es $f_n \leq f_m$, also
$$
d_1(f_n, f_m) = \int_{-1}^{1} (f_m - f_n)\,dx = \frac{1}{2n} - \frac{1}{2m} \leq \frac{1}{2n} ,
$$
und die Folge ist eine Cauchy-Folge. Im Widerspruch, angenommen, es gibt $f \in C([-1, 1])$ solcher $d_1(f_n, f) \to 0$. Auf $[-1, 0]$ ist jeder $f_n$ Null, also
$$
\int_{-1}^{0} |f(x)|\,dx \leq d_1(f_n, f) \to 0 .
$$
Das Integral auf der linken Seite hängt nicht von $n$ ab, also ist es Null; da $|f|$ stetig und nicht negativ ist, $f = 0$ auf $[-1, 0]$. Jetzt sei es $a \in (0, 1)$. Für $n \geq \dfrac{1}{a}$ haben wir $f_n = 1$ auf $[a, 1]$, also
$$
\int_{a}^{1} |1 - f(x)|\,dx \leq d_1(f_n, f) \to 0 ,
$$
und aus dem gleichen Grund $f = 1$ auf $[a, 1]$. Da $a$ ist willkürlich, $f = 1$ auf $(0, 1]$. Dann $f(0) = 0$ und $\displaystyle\lim_{x \to 0^+} f(x) = 1$, was der Stetigkeit von $f$ bei $0$ widerspricht.
:::
::::

:::definizione{#compattezza titolo="Folgenkompaktheit"}
Ein metrischer Raum $(X, d)$ ist **kompakte**, wenn jede Folge von $X$ Punkten eine konvergierende Teilfolge mit einem Punkt von $X$ hat. In $\mathbb{R}^n$ sind die kompakten Mengen die geschlossenen und gebundenen Sets. Jeder kompakte metrische Raum ist komplett; die Konverse hält nicht, da $\mathbb{R}$ vollständig ist und die Folge $x_n = n$ keine konvergenten Folgefolgen hat. Der Banachsche Fixpunktsatz erfordert allein Vollständigkeit, und aus diesem Grund gilt es auch für nichtkompakte Räume wie $\mathbb{R}$ und $C([a, b])$.
:::

## Stetige Funktionen, Lipschitz-stetige Funktionen und Kontraktionen

:::definizione{#funzione-continua titolo="Stetige Funktion zwischen metrischen Räumen"}
$(X, d_X)$ und $(Y, d_Y)$ seien metrische Leerzeichen. Eine Funktion $f : X \to Y$ ist **stetig** in $x_0 \in X$ wenn für jede $\varepsilon > 0$ es gibt $\delta > 0$ so dass
$$
d_X(x, x_0) < \delta \implies d_Y(f(x), f(x_0)) < \varepsilon .
$$
Dies ist die Definition der mathematischen Analyse 1 mit den Entfernungen anstelle der Beträge. Wie auf der reellen Linie ist $f$ bei $x_0$ stetig, wenn und nur, wenn $x_n \to x_0$ $f(x_n) \to f(x_0)$ impliziert; in dieser Form ermöglicht Stetigkeit, $f$ mit dem Rand einer Folge zu tauschen.
:::

:::definizione{#funzione-lipschitziana titolo="Lipschitz-stetige Funktion"}
Eine Funktion $f : X \to Y$ ist **lipschitzianisch** wenn eine Konstante vorhanden ist $L \geq 0$, **Lipschitz-Konstante**, in der Erwägung, dass
$$
d_Y(f(x), f(y)) \leq L \, d_X(x, y) \qquad \text{für alle } x, y \in X .
$$
Der Zustand beschränkt den Faktor, um den $f$ Distanzen dehnen kann. Eine lipschitzische Funktion ist stetig. Tatsächlich, wenn $L > 0$ und $\varepsilon > 0$, mit $\delta = \dfrac{\varepsilon}{L}$ die Ungleichung $d_X(x, x_0) < \delta$ impliziert $d_Y(f(x), f(x_0)) \leq L \, d_X(x, x_0) < \varepsilon$; wenn $L = 0$ die Funktion konstant ist. Das Gegenteil hält nicht. Zum Beispiel $f(x) = \sqrt{x}$ ist stetig auf $[0, 1]$, aber das Verhältnis $\dfrac{\sqrt{x} - \sqrt{0}}{x - 0} = \dfrac{1}{\sqrt{x}}$ ist nicht als $x \to 0^+$ beschränkt, so dass keine Konstante $L$ erfüllt die Definition.
:::

:::definizione{#contrazione titolo="Kontraktion und Fixpunkt"}
$(X, d)$ sei ein metrischer Raum. Eine Funktion $T : X \to X$ ist eine **Vertrag**, wenn sie lipschitzisch ist und eine Konstante *minder als* $1$ hat, d.h. wenn es $L \in [0, 1)$ gibt, so dass
$$
d(T(x), T(y)) \leq L \, d(x, y) \qquad \text{für alle } x, y \in X .
$$
Ein Punkt $x^* \in X$ ist ein **Fixpunkt** von $T$ wenn $T(x^*) = x^*$. Die Lösung einer Gleichung der Form $x = T(x)$ ist äquivalent zu der Suche nach einem festen Punkt von $T$ und skalare Gleichungen, lineare Systeme, Integralgleichungen und Differentialgleichungen sind in dieser Form geschrieben. Zum Beispiel $T(x) = \dfrac{x}{2} + 1$ ist eine Kontraktion von $\mathbb{R}$ mit $L = \dfrac{1}{2}$, seit $|T(x) - T(y)| = \dfrac{1}{2}\,|x - y|$, und seine feste Punkt ist $x^* = 2$. Ab $x_0 = 0$ und $T$ wiederholt erhält man $1$, $\dfrac{3}{2}$, $\dfrac{7}{4}$, $\dfrac{15}{8}$, und bei jedem Schritt wird der Abstand von $2$ halbiert.
:::

## Der Banachsche Fixpunktsatz

::::teorema{#teorema-delle-contrazioni titolo="Banachscher Fixpunktsatz (Banach-Caccioppoli)"}
$(X, d)$ sei ein **komplettes**metrisches Leerzeichen und $T : X \to X$ ein**Kontraktion** mit konstantem $L \in [0, 1)$. Dann:

- $T$ hat einen festen Punkt $x^* \in X$, und er ist *unique*;
- für jeden Anfangspunkt $x_0 \in X$ konvergiert die Folge der iterierten $x_{n+1} = T(x_n)$ auf $x^*$.

Das Theorem gibt zur gleichen Zeit die Existenz und Eindeutigkeit der Lösung von $x = T(x)$ und ein Verfahren für die Berechnung, genannt **Methode der sukzessiven Annäherungen**.

:::dimostrazione
Die Abstände zwischen aufeinanderfolgenden Iteraten werden oben durch eine geometrische Progression mit einem gemeinsamen Verhältnis $L$ beschränkt, und daraus folgt, dass die Abfolge der Iterate eine Cauchy-Folge ist.

Schritt 1, aufeinanderfolgende iteriert. Für jeden $n \geq 1$
$$
d(x_{n+1}, x_n) = d(T(x_n), T(x_{n-1})) \leq L \, d(x_n, x_{n-1}) .
$$
Die $n$ malige Ungleichung anwenden, die man $d(x_{n+1}, x_n) \leq L^n \, d(x_1, x_0)$ erhält.

Schritt 2, Zustand Cauchy. Für $m > n$ die Dreiecksungleichheit, die entlang der Zwischen Iterate angewendet wird, und die Summe der geometrischen Reihe geben
$$
\begin{aligned}
d(x_m, x_n)
&\leq \sum_{k=n}^{m-1} d(x_{k+1}, x_k)
\leq d(x_1, x_0) \sum_{k=n}^{m-1} L^k \\[4pt]
&\leq d(x_1, x_0) \sum_{k=n}^{\infty} L^k
= \frac{L^n}{1 - L} \, d(x_1, x_0) .
\end{aligned}
$$
Da $0 \leq L < 1$, es ist $L^n \to 0$. Für jeden $\varepsilon > 0$ gibt es $N$ solchermassen, dass der letzte Ausdruck weniger als $\varepsilon$ für $n \geq N$ ist und $(x_n)$ eine Cauchy-Folge ist.

Schritt 3, Existenz. $X$ ist abgeschlossen, $(x_n)$ konvergiert zu einem Punkt $x^* \in X$. Die Funktion $T$ ist Lipschitz-stetig, also stetig, also $T(x_n) \to T(x^*)$. Auf der anderen Seite $T(x_n) = x_{n+1} \to x^*$. Durch die **Eindeutigkeit der Grenzwert**, $T(x^*) = x^*$.

Schritt 4, Eindeutigkeit. Wenn $x^*$ und $y^*$ feste Punkte von $T$ sind, dann
$$
d(x^*, y^*) = d(T(x^*), T(y^*)) \leq L \, d(x^*, y^*) ,
$$
$(1 - L)\, d(x^*, y^*) \leq 0$. Da $1 - L > 0$ folgt es diesem $d(x^*, y^*) = 0$, also $x^* = y^*$.
:::
::::

::::teorema{#stime-dell-errore titolo="A-priori- und A-posteriori-Fehlerabschätzungen"}
Unter den Voraussetzungen des Kontraktion-Theorems halten für jeden $n \geq 1$ die **a priori-Schätzung** und die **a posteriori-Schätzung**:
$$
d(x_n, x^*) \leq \frac{L^n}{1 - L} \, d(x_1, x_0), \qquad
d(x_n, x^*) \leq \frac{L}{1 - L} \, d(x_n, x_{n-1}) .
$$
Die erste verwendet nur die iterate $x_1$ und ermöglicht es, vor der Berechnung festzustellen, wie viele Iterationen eine gegebene Toleranz garantieren. Die zweite verwendet die letzten beiden berechneten Iterate, ist in der Regel genauer und dient als Stoppkriterium.

:::dimostrazione
Für die a priori Schätzung wird die Ungleichung von Schritt 2 des Nachweises des Kontraktion-Theorems verwendet, gültig für $m > n$. Mit dem Dreieck Ungleichung erhält man
$$
d(x_n, x^*) \leq d(x_n, x_m) + d(x_m, x^*) \leq \frac{L^n}{1 - L}\, d(x_1, x_0) + d(x_m, x^*) .
$$
Als $m \to +\infty$ mit $n$ Fix haben wir $d(x_m, x^*) \to 0$, und die erste Schätzung folgt. Für die zweite, seit $x_n = T(x_{n-1})$ und $x^* = T(x^*)$,
$$
d(x_n, x^*) \leq L \, d(x_{n-1}, x^*) \leq L \bigl[ d(x_{n-1}, x_n) + d(x_n, x^*) \bigr] .
$$
Der Term $L \, d(x_n, x^*)$ auf die linke Seite zu verschieben gibt $(1 - L)\, d(x_n, x^*) \leq L \, d(x_n, x_{n-1})$ an und dividiert durch $1 - L > 0$ erhält man die zweite Schätzung.
:::
::::

:::esempio{titolo="Iterierte und Fehlerabschätzungen"}
$T(x) = 2 + \dfrac{1}{2}\cos x$ auf $\mathbb{R}$, was vollständig ist. Für Lagranges Theorem $|\cos x - \cos y| \leq |x - y|$, weil $|\sin c| \leq 1$ für alle $c$; $T$ ist eine Kontraktion mit $L = \dfrac{1}{2}$ und die Gleichung $x = 2 + \dfrac{1}{2}\cos x$ ha **nur eine Lösung** $x^*$. Ab $x_0 = 0$ erhält man
$$
x_1 = 2{,}5, \qquad x_2 \approx 1{,}5994, \qquad x_3 \approx 1{,}9857, \qquad x_4 \approx 1{,}7985 .
$$
Da $d(x_1, x_0) = \dfrac{5}{2}$ ist die a priori Schätzung
$$
|x_n - x^*| \leq \frac{\left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} \cdot \frac{5}{2} = \frac{5}{2^n} ,
$$
Der Fehler ist also kleiner als $10^{-3}$ mal $n \geq 13$, da $2^{12} = 4096 < 5000 < 8192 = 2^{13}$. Die Nachbarschätzung mit $n = 4$ gibt $|x_4 - x^*| \leq |x_4 - x_3| \approx 0{,}187$. Der feste Punkt ist $x^* \approx 1{,}8582$ und der reelle Fehler von $x_4$ ist ca. $0{,}060$.

::grafico{f="2+cos(x)/2;x" legenda="y = 2 + \dfrac{1}{2}\cos x;y = x" linee="0,0 0,2.5 2.5,2.5 2.5,1.5994 1.5994,1.5994 1.5994,1.9857 1.9857,1.9857 1.9857,1.7985 1.7985,1.7985" punti="1.8582,1.8582,pieno" xmin=-0.4 xmax=3.3 ymin=-0.4 ymax=3.3 uguale=1 titolo="Die $x_0 = 0$ Itherate: Der Bruch geht von der $T$-Grafik zur Bise und umwickelt sich um den $x^* \approx 1{,}86$-Punkt"}
:::

## Gegenbeispiele zu den Voraussetzungen des Satzes

Keine der Voraussetzungen des Kontraktion-Theorems kann weggelassen werden, wie die folgenden Beispiele zeigen.

:::esempio{titolo="Unvollständiger Raum"}
$X = (0, 1]$ mit der üblichen Entfernung und $T(x) = \dfrac{x}{2}$ lassen. Die Funktion $T$ stellt $X$ in sich selbst und ist eine Kontraktion mit $L = \dfrac{1}{2}$, aber die Gleichung $x = \dfrac{x}{2}$ hat die einzige Lösung $x = 0$, die nicht zu $X$ gehört. $T$ **hat daher keine festen Punkte** in $X$. Die iterierten $x_n = \dfrac{x_0}{2^n}$ bilden eine Cauchy-Folge, deren Limit $0$ nicht zu $X$ gehört, die aber nicht vollständig ist.
:::

:::esempio{titolo="Lipschitz-Konstante gleich 1"}
$X = \mathbb{R}$ und $T(x) = x + 1$. Wir haben $|T(x) - T(y)| = |x - y|$, also ist die Ungleichung der Definition mit $L = 1$ und ohne kleinere Konstante zufrieden. Die Gleichung $x = x + 1$ hat keine Lösungen, also $T$ **hat keine festen Punkte**. Die Funktion $T(x) = x$ erfüllt die gleiche Gleichheit und jeder Punkt von $\mathbb{R}$ ist ein fester Punkt davon, so dass bei $L = 1$ nicht einmal Eindeutigkeit garantiert ist.
:::

:::attenzione
Die Bedingung $d(T(x), T(y)) < d(x, y)$ für jeden $x \neq y$ ist schwächer als die Definition von Kontraktion und **garantiert nicht** die Existenz des festen Punktes. Lassen Sie $X = [1, +\infty)$, das vollständig ist, weil es in $\mathbb{R}$ geschlossen ist, und lassen $T(x) = x + \dfrac{1}{x}$, das $X$ in sich selbst kartografiert. Für $x \neq y$ in $X$ haben wir $xy > 1$, also
$$
|T(x) - T(y)| = \left| (x - y) - \frac{x - y}{x y} \right| = |x - y| \left( 1 - \frac{1}{x y} \right) < |x - y| ,
$$
aber die Gleichung $x = x + \dfrac{1}{x}$ hat keine Lösungen. Der Faktor $1 - \dfrac{1}{xy}$ neigt zu $1$ als $x$ und $y$ neigen zu $+\infty$, so dass keine Konstante $L < 1$ der Definition der Kontraktion entspricht.

::grafico{f="x+1/x;x" legenda="y = x + \dfrac{1}{x};y = x" xmin=0 xmax=8.5 ymin=0 ymax=8.5 uguale=1 punti="1,2,pieno" titolo="Auf $[1, +\infty)$ nähert sich das $T$ Diagramm der Winkelhalbierendein, ohne sie zu treffen"}
:::

## Ableitungskriterien und Kontraktivität von Iterierten

::::teorema{#criterio-della-derivata titolo="Ableitungskriterium"}
$I \subseteq \mathbb{R}$ ein geschlossenes Intervall, beschränkt oder ungebunden sein, und $f : I \to \mathbb{R}$ auf $I$ stetig und an den Innenpunkten differenzierbar sein, so dass
$$
\begin{cases}
f(I) \subseteq I \\[4pt]
|f'(x)| \leq L < 1 \ \text{ für alle } x \text{ innerer Punkt von } I
\end{cases}
$$
Dann ist $f$ eine Kontraktion von $I$ mit konstanten $L$, und die Gleichung $x = f(x)$ hat eine und nur eine Lösung in $I$, der Grenzwert der iterierten $x_{n+1} = f(x_n)$ für jeden $x_0 \in I$. Die kleinste Konstante ist $L = \sup |f'|$, die durch Studie $f'$ auf $I$ bestimmt wird. Die erste Bedingung ist unabhängig von der zweiten. Zum Beispiel $f(x) = \dfrac{x}{2} + 1$ hat Ableitung $\dfrac{1}{2}$, aber es Karten $[0, 1]$ in $\left[1, \dfrac{3}{2}\right]$ und hat keine festen Punkte in $[0, 1]$.

:::dimostrazione
$x, y \in I$ mit $x < y$. Mit dem **Mittelwert-Theorem** gibt es $c \in (x, y)$ solcher $f(y) - f(x) = f'(c)(y - x)$. Da $c$ befindet sich im Innenraum von $I$,
$$
|f(x) - f(y)| = |f'(c)| \, |x - y| \leq L \, |x - y| .
$$
Zusammen mit der Voraussetzung $f(I) \subseteq I$ beweist dies, dass $f : I \to I$ eine Kontraktion ist. Das Intervall $I$ ist eine geschlossene Teilmenge von $\mathbb{R}$, die vollständig ist, also $I$ ist vollständig. Die Schlußfolgerung ist durch das **contraction mapping theorem** zu ziehen.
:::
::::

:::richiamo{titolo="Mittelwertsatz von Lagrange"}
Wenn $f$ stetig auf $[a, b]$ und differenzierbar auf $(a, b)$ ist, gibt es $c \in (a, b)$ solcher $f(b) - f(a) = f'(c)(b - a)$.
:::

:::teorema{#criterio-della-jacobiana titolo="Kriterium mit der Jacobi-Matrix in ℝⁿ"}
$K \subseteq \mathbb{R}^n$ sei ein geschlossener konvexer Satz und $F : K \to K$ sei die Einschränkung einer Funktion der Klasse $C^1$ auf einem offenen Satz, der $K$ enthält, mit Jacobi-Matrix $J_F$. Wenn es $L < 1$ solcher Art gibt,
$$
\|J_F(x)\|_\infty = \max_{1 \leq i \leq n} \, \sum_{j=1}^{n} \left| \frac{\partial F_i}{\partial x_j}(x) \right| \leq L \qquad \text{für alle } x \in K ,
$$
dann $F$ ist eine Kontraktion von $(K, d_\infty)$ mit konstant $L$ und hat einen einzigartigen festen Punkt in $K$. Die Menge $\|A\|_\infty$ ist die maximale Summe der Beträge der Einträge jeder Zeile von $A$. Bei der Entfernung $d_1$ gilt das Kriterium für die Spaltensummen. Der Nachweis, der nicht erbracht wird, gilt für jede Komponente von $F$ entlang des Segments, das zwei Punkte von $K$ verbindet.
:::

:::esempio{titolo="Eine Kontraktion auf ℝ²"}
$F(x, y) = \left( \dfrac{1}{3}\cos y, \ \dfrac{1}{2}\sin x + 1 \right)$ auf $\mathbb{R}^2$. Die Jacobi-Matrix ist
$$
J_F(x, y) =
\begin{pmatrix}
0 & -\dfrac{1}{3}\sin y \\[8pt]
\dfrac{1}{2}\cos x & 0
\end{pmatrix} ,
$$
und die Partialsummen sind $\dfrac{1}{3}|\sin y| \leq \dfrac{1}{3}$ und $\dfrac{1}{2}|\cos x| \leq \dfrac{1}{2}$. $F$ ist daher eine Kontraktion von $(\mathbb{R}^2, d_\infty)$ mit $L = \dfrac{1}{2}$, und das System $x = \dfrac{1}{3}\cos y$, $y = \dfrac{1}{2}\sin x + 1$ hat **nur eine Lösung**.
:::

::::teorema{#contrazione-delle-iterate titolo="Korollar für Iterierte"}
$(X, d)$ sei ein vollständiger metrischer Raum und $T : X \to X$ eine Funktion, so dass für eine ganze Zahl $m \geq 1$ die itere $T^m = T \circ \dots \circ T$ ($m$ mal) eine Kontraktion sei. Dann $T$ hat einen festen Punkt $x^*$, und es ist einzigartig; außerdem konvergieren die iterierten $x_{n+1} = T(x_n)$ zu $x^*$ für jedes $x_0 \in X$. Die Korollary gilt für Funktionen, die keine Kontraktionen sind und nach einigen Kompositionen Kontraktionen werden, wie die Operatoren von Volterra integralen Gleichungen.

:::dimostrazione
$T^m$ hat durch das Kontraktion einen einzigartigen festen Punkt $x^*$. Da $T^m \circ T = T \circ T^m$,
$$
T^m(T(x^*)) = T(T^m(x^*)) = T(x^*) ,
$$
$T(x^*)$ ist also ein fester Punkt von $T^m$. Durch Eindeutigkeit, $T(x^*) = x^*$. Wenn $y^*$ ein fester Punkt von $T$ ist, dann ist $T$ für $m$ Mal $T^m(y^*) = y^*$, dann ist $y^*$ ein fester Punkt von $T^m$ und $y^* = x^*$. Für die Konvergenz, let $r \in \{0, 1, \dots, m - 1\}$. Die Terme $x_{km + r}$, mit $k = 0, 1, 2, \dots$, sind die iterierten der Kontraktion $T^m$ ab $x_r$, so dass sie zu $x^*$ als $k \to +\infty$ konvergieren. Die Folge $(x_n)$ ist die Vereinigung dieser $m$ Folgefolgen, die alle auf $x^*$ konvergieren, also $x_n \to x^*$.
:::
::::

:::esempio{titolo="Der Kosinus auf ℝ"}
Die Funktion $T(x) = \cos x$ auf $\mathbb{R}$ ist keine Kontraktion. Tatsächlich $T'\!\left(\dfrac{\pi}{2}\right) = -1$, so dass das Verhältnis $\dfrac{|T(x) - T(y)|}{|x - y|}$ nimmt Werte willkürlich nahe an $1$. Die itere $T^2(x) = \cos(\cos x)$ hat die Ableitung $\sin(\cos x)\,\sin x$. Da $\cos x \in [-1, 1]$ und den Sinus ist auf $[-1, 1]$, es ist $|\sin(\cos x)| \leq \sin 1$, dann $|(T^2)'(x)| \leq \sin 1 \approx 0{,}84$. Für das **Kriterium der Ableitung**$T^2$ ist eine Kontraktion von $\mathbb{R}$ und für die Folge hat die Gleichung $x = \cos x$**eine reelle Lösung**, $x^* \approx 0{,}7391$.
:::

## Numerische Lösung von Gleichungen und linearen Systemen

:::esempio{titolo="Sukzessive Approximationen für eine algebraische Gleichung"}
Die Gleichung $x^3 + 4x - 1 = 0$ wird in Form $x = f(x)$ mit $f(x) = \dfrac{1 - x^3}{4}$ umgeschrieben. Im geschlossenen Intervall $I = \left[0, \dfrac{1}{2}\right]$ nimmt die Funktion $f$ ab, also $f(I) = \left[\dfrac{7}{32}, \dfrac{1}{4}\right] \subseteq I$. Die Ableitung ist $f'(x) = -\dfrac{3x^2}{4}$ und auf $I$ haben wir $|f'(x)| \leq \dfrac{3}{16}$. Für das **Kriterium der Ableitung** $f$ ist eine Kontraktion von $I$ mit $L = \dfrac{3}{16}$, so dass die Gleichung in $I$ nur eine Lösung $x^*$ hat. Ab $x_0 = 0$ erhält man
$$
x_1 = 0{,}25, \qquad x_2 \approx 0{,}24609, \qquad x_3 \approx 0{,}24627 .
$$
Die a posteriori Schätzung gibt
$$
|x_3 - x^*| \leq \frac{L}{1 - L}\,|x_3 - x_2| \approx \frac{3}{13} \cdot 0{,}00018 \approx 0{,}00004 .
$$
Die Form $x = f(x)$ einer Gleichung ist nicht einzigartig. Die gleiche Gleichung, geschrieben als $x = 1 - x^3 - 3x$, führt zu einer Funktion mit $|f'(x)| = 3x^2 + 3 \geq 3$, die keine Kontraktion auf einem Intervall ist.
:::

::::teorema{#sistemi-lineari titolo="Lineare Systeme in Fixpunktform"}
$A = (a_{ij})$ sei eine $n \times n$ Matrix und $b \in \mathbb{R}^n$. Wenn
$$
L = \|A\|_\infty = \max_{1 \leq i \leq n} \, \sum_{j=1}^{n} |a_{ij}| < 1 ,
$$
dann $T(x) = Ax + b$ ist eine Kontraktion von $(\mathbb{R}^n, d_\infty)$ mit konstant $L$. Das lineare System $x = Ax + b$ hat also eine und nur eine Lösung, der Grenzwert der Iterate von $T$ ausgehend von einem beliebigen Anfangsvektor. Das Kriterium garantiert die Löslichkeit des Systems ohne Rechendeterminanten.

:::dimostrazione
$x, y \in \mathbb{R}^n$ werden. $i$-th-Komponente von $T(x) - T(y) = A(x - y)$ ist $\displaystyle\sum_{j=1}^{n} a_{ij}(x_j - y_j)$. Da $|x_j - y_j| \leq d_\infty(x, y)$ für alle $j$
$$
\left| \sum_{j=1}^{n} a_{ij}(x_j - y_j) \right|
\leq \left( \sum_{j=1}^{n} |a_{ij}| \right) d_\infty(x, y)
\leq L \, d_\infty(x, y) .
$$
Unter dem Maximum über $i$ erhält man $d_\infty(T(x), T(y)) \leq L \, d_\infty(x, y)$. Der Raum $(\mathbb{R}^n, d_\infty)$ ist vollständig, so dass die **contraction mapping Theorem** gibt den Schluss.
:::
::::

:::esempio{titolo="Ein lineares 2 × 2-System"}
Im System
$$
\begin{cases}
x = \dfrac{1}{2}\,y + 1 \\[8pt]
y = \dfrac{1}{4}\,x + 1
\end{cases}
$$
Die Partialsummen der Koeffizienten sind $\dfrac{1}{2}$ und $\dfrac{1}{4}$, also $L = \dfrac{1}{2}$. Ab $P_0 = (0, 0)$ sind die Iterate
$$
P_1 = (1, 1), \qquad P_2 = \left( \frac{3}{2}, \frac{5}{4} \right), \qquad P_3 = \left( \frac{13}{8}, \frac{11}{8} \right) .
$$
Die genaue Lösung, berechnet durch Substitution, ist $P^* = \left( \dfrac{12}{7}, \dfrac{10}{7} \right)$. Da $d_\infty(P_1, P_0) = 1$ ergibt die a priori Schätzung $d_\infty(P_3, P^*) \leq \dfrac{1}{4}$; der reelle Fehler ist $\dfrac{12}{7} - \dfrac{13}{8} = \dfrac{5}{56}$.
:::

## Anwendungen auf Integralgleichungen

In einer Integralgleichung ist das Unbekannte eine Funktion $y$, die unter dem Integralzeichen erscheint. Der Raum, in dem man arbeitet, ist $C([a, b])$ mit der Sup-Distanz, die vollständig ist.

::::teorema{#equazione-di-fredholm titolo="Fredholmsche Integralgleichung"}
Lassen $g \in C([a, b])$, $K$ eine stetige Funktion auf dem Quadrat $[a, b] \times [a, b]$, $M = \max |K|$ und $\lambda \in \mathbb{R}$. Wenn
$$
|\lambda| \, M \, (b - a) < 1 ,
$$
Die Formel **Fredholm**
$$
y(x) = g(x) + \lambda \int_a^b K(x, t)\, y(t)\,dt, \qquad x \in [a, b],
$$
hat nur eine und eine Lösung $y \in C([a, b])$. Es ist der gleichmäßige Grenzwert der Iterate $y_{n+1} = T(y_n)$, wo $T(y)$ die rechte Seite der Gleichung ist, beginnend mit einem beliebigen $y_0 \in C([a, b])$.

:::dimostrazione
Für $y \in C([a, b])$ let $T(y)$ die Funktion von der rechten Seite definiert sein; die stetigen Lösungen der Gleichung sind die festen Punkte von $T$. Die Funktion $T(y)$ ist stetig. Tatsächlich $K$ ist gleichmäßig stetig auf dem Platz durch die Heine-Cantor-Theorem. Bei $\varepsilon > 0$ gibt es daher $\delta > 0$ solcher, dass $|K(x, t) - K(x', t)| < \varepsilon$ für $|x - x'| < \delta$ und für alle $t$, und dann
$$
\left| \int_a^b \bigl[ K(x, t) - K(x', t) \bigr]\, y(t)\,dt \right| \leq \varepsilon \, (b - a)\, \|y\|_\infty .
$$
Da $g$ auch stetig ist, ist $T(y)$ stetig und $T$ Karten $C([a, b])$ in sich selbst. für $y, z \in C([a, b])$ und für alle $x \in [a, b]$
$$
|T(y)(x) - T(z)(x)|
\leq |\lambda| \int_a^b |K(x, t)|\,|y(t) - z(t)|\,dt
\leq |\lambda| \, M \, (b - a)\, d_\infty(y, z) .
$$
Unter dem Maximum über $x$ erhält man $d_\infty(T(y), T(z)) \leq L\, d_\infty(y, z)$ mit $L = |\lambda| \, M \, (b - a) < 1$. Da $(C([a, b]), d_\infty)$ vollständig ist, gibt die **-Auftrags-Mapping-Theorem** die Schlussfolgerung, und Konvergenz in Bezug auf $d_\infty$ ist gleichmäßige Konvergenz.
:::
::::

:::esempio{titolo="Eine Fredholm-Gleichung und ihre ersten Iterierten"}
In der Gleichung
$$
y(x) = x + \frac{1}{2}\int_0^1 x\,t\,y(t)\,dt, \qquad x \in [0, 1] ,
$$
wir haben $K(x, t) = x t$, $M = 1$, $\lambda = \dfrac{1}{2}$ und $b - a = 1$, also $L = \dfrac{1}{2}$ und die Lösung existiert und ist einzigartig. Ab $y_0 = 0$ erhält man
$$
y_1(x) = x, \qquad
y_2(x) = x + \frac{x}{2}\int_0^1 t^2\,dt = \frac{7}{6}\,x, \qquad
y_3(x) = \frac{43}{36}\,x .
$$
Für die exakte Lösung setzt man $c = \displaystyle\int_0^1 t\,y(t)\,dt$, das ist eine Zahl. Die Gleichung wird $y(x) = \left(1 + \dfrac{c}{2}\right) x$, und die Substitution in die Definition von $c$ ergibt $c = \dfrac{1}{3}\left(1 + \dfrac{c}{2}\right)$, also $c = \dfrac{2}{5}$ und $y(x) = \dfrac{6}{5}\,x$. Die Koeffizienten $1$, $\dfrac{7}{6} \approx 1{,}167$, $\dfrac{43}{36} \approx 1{,}194$ der Iterate liegen bei $\dfrac{6}{5} = 1{,}2$.
:::

::::teorema{#equazione-di-volterra titolo="Volterrasche Integralgleichung"}
Lassen $g \in C([a, b])$, $K$ eine stetige Funktion auf dem Quadrat $[a, b] \times [a, b]$, $M = \max|K|$ und $\lambda \in \mathbb{R}$. Die Gleichung **Volterra**
$$
y(x) = g(x) + \lambda \int_a^x K(x, t)\, y(t)\,dt, \qquad x \in [a, b],
$$
hat nur eine Lösung $y \in C([a, b])$ für *jeden* Wert von $\lambda$, der gleichmäßige Grenzwert der Iterate. Im Vergleich zur Fredholm-Gleichung ist die obere Schranke der Integration die Variable $x$, und es ist keine Bedingung für $\lambda$, $M$ und $b - a$ erforderlich.

:::dimostrazione
Lassen Sie $T(y)$ die Funktion sein, die von der rechten Seite definiert wird. Sie ist wie im Fall Fredholm stetig; der Unterschied $T(y)(x) - T(y)(x')$ enthält zusätzlich das Integral zwischen $x'$ und $x$, das oben durch $|\lambda| \, M \, \|y\|_\infty \, |x - x'|$ beschränkt ist. Im Allgemeinen $T$ ist keine Kontraktion, und man beweist, dass eine seiner iterierten ist. Für $y, z \in C([a, b])$, $x \in [a, b]$ und $m \geq 1$ haben wir
$$
|T^m(y)(x) - T^m(z)(x)| \leq \frac{(|\lambda| M)^m \, (x - a)^m}{m!}\; d_\infty(y, z) .
$$
Die Ungleichung wird durch die Induktion am $m$ bewiesen. für $m = 1$,
$$
|T(y)(x) - T(z)(x)| \leq |\lambda| \int_a^x M \, |y(t) - z(t)|\,dt \leq |\lambda| M \,(x - a)\, d_\infty(y, z) .
$$
Wenn die Ungleichung für $m$ gilt, dann
$$
\begin{aligned}
|T^{m+1}(y)(x) - T^{m+1}(z)(x)|
&\leq |\lambda| M \int_a^x |T^m(y)(t) - T^m(z)(t)|\,dt \\[4pt]
&\leq |\lambda| M \int_a^x \frac{(|\lambda| M)^m (t - a)^m}{m!}\,dt \; d_\infty(y, z) \\[4pt]
&= \frac{(|\lambda| M)^{m+1} (x - a)^{m+1}}{(m+1)!}\; d_\infty(y, z) .
\end{aligned}
$$
Maximal über $x \in [a, b]$,
$$
d_\infty(T^m(y), T^m(z)) \leq \frac{\bigl[ |\lambda| M (b - a) \bigr]^m}{m!}\; d_\infty(y, z) .
$$
Da $\dfrac{c^m}{m!} \to 0$ für alle $c \geq 0$ gibt es $m$, für die der Koeffizient weniger als $1$ ist, und für solche $m$ ist die iterierte $T^m$ eine Kontraktion. Die Schlußfolgerung ist die **Kollärung für Iterate**.
:::
::::

:::esempio{titolo="Eine Volterra-Gleichung und die Exponentialfunktion"}
In der Gleichung
$$
y(x) = 1 + \int_0^x y(t)\,dt, \qquad x \in [0, b] ,
$$
die iterierten $y_{n+1}(x) = 1 + \displaystyle\int_0^x y_n(t)\,dt$ ab $y_0 = 1$ sind
$$
y_1(x) = 1 + x, \qquad
y_2(x) = 1 + x + \frac{x^2}{2}, \qquad
y_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} ,
$$
Das heißt, die teilweisen Summen der exponentiellen Reihe. Sie konvergieren gleichmäßig auf $[0, b]$ bis $y(x) = e^x$, das ist die Lösung, seit $1 + \displaystyle\int_0^x e^t\,dt = e^x$. Die Differentiation der Gleichung ergibt $y' = y$ und die Einstellung $x = 0$ ergibt $y(0) = 1$, also ist die Integralgleichung dem Anfangswertproblem $y' = y$, $y(0) = 1$ gleichgestellt.
:::

:::osservazione
Das Anfangswertproblem $y' = f(x, y)$, $y(x_0) = y_0$ entspricht der Integralgleichung $y(x) = y_0 + \displaystyle\int_{x_0}^{x} f(t, y(t))\,dt$, die die Struktur einer Volterra-Gleichung mit einer Abhängigkeit von $y$ hat, die im Allgemeinen nichtlinear ist. Im Kapitel über die Cauchy-Existenz und Eindeutigkeit Theorem die Kontraktion Mapping Theorem, auf den Operator durch die rechte Seite auf einem geschlossenen Ball von $C([x_0 - \delta, x_0 + \delta])$ definiert angewendet, gibt die lokale Existenz und Eindeutigkeit der Lösung.
:::
