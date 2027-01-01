---
titolo: "Stetigkeit und Asymptoten"
sommario: "Stetigkeit an einer Stelle und auf einem Intervall, Arten von Unstetigkeitsstellen, Extremwertsatz von Weierstraß, Zwischenwertsatz und Nullstellensatz. Wir nähern eine Nullstelle durch Intervallhalbierung an, bestimmen senkrechte, waagerechte und schiefe Asymptoten und skizzieren den möglichen Verlauf eines Funktionsgraphen."
---

## Stetige Funktionen

:::definizione{#continuita-punto titolo="Dauerfunktion an einem Punkt"}
Die Funktion $f$ sei in einer Umgebung $I(x_0)$ des Punkts $x_0$ definiert, einschließlich des Punkts $x_0$ selbst. Die Funktion $f$ heißt **stetig** in $x_0$, wenn
$$
\lim_{x \to x_0} f(x) = f(x_0) .
$$
Diese Gleichheit erfordert drei Bedingungen gleichzeitig zu halten:
$$
\begin{cases}
f(x_0) \text{ es gibt} \\[4pt]
\displaystyle\lim_{x \to x_0} f(x) \text{ existiert und ist endlich} \\[4pt]
\displaystyle\lim_{x \to x_0} f(x) = f(x_0)
\end{cases}
$$
Durch die Definition eines Grenzwerts aus dem Kapitel über Grenzwerte bedeutet Stetigkeit bei $x_0$, dass es für jeden $\varepsilon > 0$ einen $\delta > 0$ solcher $|f(x) - f(x_0)| < \varepsilon$ für jeden $x$ erfüllenden $|x - x_0| < \delta$ gibt. Mit anderen Worten, wenn $x$ nahe $x_0$ ist, dann ist $f(x)$ nahe $f(x_0)$. $f(x) = x^2 + 1$ ist beispielsweise bei $x_0 = 2$ stetig, weil $f(2) = 5$ und $\displaystyle\lim_{x \to 2} \left( x^2 + 1 \right) = 5$.
:::

:::definizione{#continuita-destra-sinistra titolo="Stetige und linke Stetigkeit"}
Sowohl $f$ definiert in $x_0$ und rechts von $x_0$. Die Funktion ist **Fortsetzung rechts** in $x_0$ wenn $\displaystyle\lim_{x \to x_0^+} f(x) = f(x_0)$. Ebenso wird mit der linken Grenzwert die **Stetigkeit links** definiert. Eine Grenzwert existiert, wenn und nur wenn die rechte und der linksseitige Grenzwert existieren und gleich sind, dann $f$ ist in $x_0$ fort, wenn und * nur, wenn* ist stetig rechts und links.

Diese Definition ist für stückweise definierte Funktionen nützlich. Nimmt eine Funktion den Wert $x^2$ für $x \leq 1$ und den Wert $2x$ für $x > 1$ an, so ist $f(1) = 1$. Der linksseitige Grenzwert an der Stelle $1$ ist $1$. Die Funktion ist dort also linksseitig stetig. Der rechtsseitige Grenzwert ist jedoch $2$. Die Funktion ist daher *nicht* rechtsseitig stetig und folglich bei $1$ unstetig.
:::

:::definizione{#continuita-intervallo titolo="Stetige Funktion in einem Bereich"}
Eine Funktion ist **in einem Bereich** fortdauernd, wenn sie an jedem Punkt des Bereichs stetig ist. Bei einem zum Intervall gehörenden Endpunkt ist nur einseitige Stetigkeit erforderlich. $f$ ist beispielsweise stetig auf $[a, b]$, wenn es an jedem Punkt von $(a, b)$ stetig von rechts bei $a$ und stetig von links bei $b$ ist. Eine stetige Funktion an allen Punkten seiner Definitionsmenge heißt einfach **continuity**.

Der Graph einer Funktion stetig auf einem Intervall kann gezeichnet werden, ohne den Bleistift von der Seite zu heben. Die Funktion $\sqrt{x}$ ist stetig auf $[0, +\infty)$ und bei $0$ ist sie von rechts stetig, weil $\displaystyle\lim_{x \to 0^+} \sqrt{x} = 0 = \sqrt{0}$.
:::

:::teorema{#continuita-funzioni-elementari titolo="Stetigkeit der Grundfunktionen und der Tätigkeiten"}
Die elementaren Funktionen sind an allen Punkten ihrer Definitionsmenge stetig: Polynome, fragmentierte rationale Funktionen, Wurzeln, Potenzen, Exponentialfunktionen, logarithmische Funktionen, trigonometrische Funktionen und ihre Umkehrfunktionen. Außerdem $f$ und $g$ sind stetig in $x_0$, die $x_0$ auch
$$
f + g ,
\qquad
f - g ,
\qquad
f \cdot g ,
\qquad
\frac{f}{g} \quad \text{falls } g(x_0) \neq 0 .
$$
Wenn $g$ bei $x_0$ stetig ist und $f$ bei $g(x_0)$ stetig ist, dann ist die Composite-Funktion $f\big( g(x) \big)$ bei $x_0$ stetig.

Der Satz lässt uns der Rand einer stetigen Funktion durch Substitution, d.h. durch Auswertung der Funktion an der Stelle, finden. Zum Beispiel
$$
\lim_{x \to 2} \frac{x^2 + 1}{x + 3} = \frac{4 + 1}{2 + 3} = 1 ,
\qquad
\lim_{x \to \pi} x \cos x = \pi \cos \pi = -\pi .
$$
Für Polynome und rationale Funktionen gebrochenes Theorem folgt Theorem von Theoremen auf dem Rand von Summe, Produkt und Quotient; für andere Funktionen wird der Beweis an der Universität studiert.
:::

:::esempio{titolo="Grenzwert einer verketteten Funktion"}
Das ist $\displaystyle\lim_{x \to 0} e^{\frac{\sin x}{x}}$. Durch den bekannten Grenzwert aus dem Kapitel über Grenzwerte nähert sich der Exponent $\dfrac{\sin x}{x}$ $1$. Die Exponentialfunktion ist stetig bei $1$, also
$$
\lim_{x \to 0} e^{\frac{\sin x}{x}} = e^{1} = e .
$$
:::

## Unstetigkeitsstellen

:::definizione{#punto-discontinuita titolo="Unstetigkeitsstelle"}
$f$ werden in einer Umgebung von $x_0$ definiert, mit der möglichen Ausnahme von $x_0$ selbst. Der Punkt $x_0$ ist ein **Punkt der Unstetigkeit** von $f$, wenn $f$ nicht stetig bei $x_0$ ist. Dies geschieht in zwei Fällen:

- $f$ ist bei $x_0$ definiert, aber der Grenzwert als $x \to x_0$ existiert nicht, ist unendlich oder unterscheidet sich von $f(x_0)$.
- $f$ ist bei $x_0$ nicht definiert, ist aber an allen nahe gelegenen Punkten außer $x_0$ definiert.

Zum Beispiel ist die Funktion $\dfrac{1}{x}$ nicht in $0$ definiert, sondern in allen anderen Punkten definiert; daher ist $0$ ein Bruchpunkt. Die Unstetigkeitsstellen sind nach den Werten der rechten und der linken Grenzwert in drei Arten eingeteilt.
:::

:::definizione{#discontinuita-prima-specie titolo="Unstetigkeit erster Art"}
Der Punkt $x_0$ ist eine **Unstetigkeit der ersten Art**, wenn die rechte und linke Grenzwert von $f$ bei $x_0$ beide existieren, endlich sind und ungleich sind:
$$
\lim_{x \to x_0^-} f(x) = \ell_1 ,
\qquad
\lim_{x \to x_0^+} f(x) = \ell_2 ,
\qquad
\ell_1 \neq \ell_2 .
$$
Der Punkt $|\ell_2 - \ell_1|$ heißt **Salto** der Funktion in $x_0$. In der Grafik bricht die Kurve ab und nimmt in einer anderen Höhe wieder auf. Für die Funktion, die $x + 1$ für $x < 1$ und $x - 2$ für $x \geq 1$ ist es $\ell_1 = 2$ und $\ell_2 = -1$, so dass in $x_0 = 1$ gibt es einen Bruch der ersten Spezies mit Sprung $|-1 - 2| = 3$.

::grafico{f="x+1-3*(sign(x-1)+1)/2+0*sqrt(abs(x-1)-0.01)" punti="1,2,vuoto;1,-1,pieno" segmenti="1,-1,1,2" xmin=-3 xmax=4 ymin=-3 ymax=4 legenda=0 titolo="Die Funktion hat den Wert $x + 1$ für $x < 1$ und $x - 2$ für $x \geq 1$. Bei $x = 1$ beträgt der linksseitige Grenzwert $2$, der rechtsseitige $-1$ und die Sprunghöhe $3$"}

:::

:::definizione{#discontinuita-seconda-specie titolo="Unstetige Verwendung der zweiten Art"}
Der Punkt $x_0$ ist eine **Unstetigkeit der zweiten Art**, wenn *mindestens eine* der beiden einseitigen Grenzwerte unendlich ist oder nicht existiert. Für $f(x) = e^{\frac{1}{x}}$ und $x_0 = 0$ erhalten wir:

- $x \to 0^+$, der Exponent $\dfrac{1}{x}$ nähert sich $+\infty$, also $f(x) \to +\infty$.
- als $x \to 0^-$, der Exponent nähert sich $-\infty$, also $f(x) \to 0$.

Die rechte Handgrenze ist unendlich, $0$ also eine Unstetigkeit der zweiten Art. Die Funktion $\dfrac{1}{x}$ hat auch eine Unstetigkeit der zweiten Art bei $0$, da die beiden Grenzwerte $+\infty$ und $-\infty$ sind. Für die Funktion $\sin \dfrac{1}{x}$ gibt es keine einseitige Grenzwert bei $0$, da die Werte zwischen $-1$ und $1$ immer schneller oszillieren.

::grafico{f="exp(1/x)" punti="0,0,vuoto" asintoti="x=0" xmin=-4 xmax=4 ymin=-1 ymax=7 legenda="y = e^{\frac{1}{x}}" titolo="Die Funktion $e^{\frac{1}{x}}$ strebt gegen $0$ für $x \to 0^-$ und gegen $+\infty$ für $x \to 0^+$. Daher liegt bei $0$ eine Unstetigkeit zweiter Art vor"}

:::

:::definizione{#discontinuita-terza-specie titolo="Hebbare Unstetigkeit"}
Der Punkt $x_0$ ist eine **Unstetigkeit der dritten Art**oder**Entfernbare Unstetigkeit**, wenn der Grenzwert von $f$ als $x \to x_0$ existiert und endlich ist, aber entweder $f$ ist bei $x_0$ oder $f(x_0)$ nicht definiert, unterscheidet sich von der Grenzwert. In diesem Fall können wir eine neue Funktion definieren, die $f$ entspricht, wenn $x \neq x_0$ und der Grenzwert bei $x_0$ gleicht, wodurch sie bei $x_0$ stetig ist. Wir entfernen die Unstetigkeit durch **Verlängerung der Funktion durch Stetigkeit**.

$f(x) = \dfrac{\sin x}{x}$ ist beispielsweise bei $0$ nicht definiert, und den bekannten Grenzwert gibt $\displaystyle\lim_{x \to 0} \dfrac{\sin x}{x} = 1$ an. $0$ ist daher eine herausnehmbare Unstetigkeit, und die Funktion, die $\dfrac{\sin x}{x}$ entspricht, wenn $x \neq 0$ und $1$, wenn $x = 0$ stetig auf $\mathbb{R}$ ist.

::grafico{f="sin(x)/x" punti="0,1,vuoto" xmin=-12 xmax=12 ymin=-1 ymax=2 legenda="y = \dfrac{\sin x}{x}" titolo="Der Graph von $\dfrac{\sin x}{x}$ nähert sich dem Punkt $(0, 1)$, der nicht zu ihm gehört. Die Unstetigkeit bei $0$ ist hebbar"}

:::

:::osservazione{#ricerca-discontinuita titolo="Wo die Unstetigkeitsstellen gesucht werden"}
Durch der Satz über die Stetigkeit der elementaren Funktionen, eine Funktion, die von einem einzigen elementaren Ausdruck ist stetig auf seinem Gebiet. Daher suchen wir nach Unstetigkeiten

- an Punkten, die nicht in der Definitionsmenge enthalten sind, in der die Funktion in der Nähe definiert ist, wie z. B. die Nullstellen eines Nenners,
- an Punkten, an denen sich die Formel für eine stückweise Funktion ändert.

An jedem dieser Punkte berechnen wir die Rechte- und Links-Grenzwerte. Für $f(x) = \dfrac{x^2 - 4}{x - 2}$ ist der einzige ausgeschlossene Punkt $2$. Für $x \neq 2$ haben wir $f(x) = \dfrac{(x - 2)(x + 2)}{x - 2} = x + 2$, die $4$ nähert, also $2$ ist eine abnehmbare Unstetigkeit.
:::

## Sätze über stetige Funktionen

:::teorema{#teorema-weierstrass titolo="Extremwertsatz von Weierstraß"}
Sowohl $f$ eine stetige Funktion in einem geschlossenen und beschränkten Bereich $[a, b]$. Dann gilt $f$ Es wird $[a, b]$ ein Höchstwert und ein Mindestwert, d. h. es gibt zwei Punkte $x_1$ und $x_2$ von $[a, b]$ so dass
$$
f(x_1) \leq f(x) \leq f(x_2) \qquad \text{für alle } x \in [a, b] .
$$
Der Satz garantiert, dass das Maximum und das Minimum vorhanden sind, aber es sagt nicht, wo sie sich befinden; sie werden mit den Ableitungen gefunden, wie man in dem Argument über maximale, minimale, flexible und Kurvendiskussionen sieht. Zum Beispiel ist $f(x) = x^3 - 3x$ in $[-2, 2]$ stetig. Sein Höchstwert beträgt $2$, angenommen in $x = -1$ und in $x = 2$, und sein Mindestwert ist $-2$, angenommen in $x = -2$ und in $x = 1$. Der Beweis wird auf dem College studiert.

::grafico{f="x^3-3*x+0*sqrt(4-x^2)" punti="-2,-2,pieno;-1,2,pieno;1,-2,pieno;2,2,pieno" segmenti="-2,2,2,2;-2,-2,2,-2" xmin=-3 xmax=3 ymin=-3 ymax=3 legenda="y = x^3 - 3x" titolo="Auf $[-2, 2]$ hat die Funktion $x^3 - 3x$ das Maximum $2$ bei $x = -1$ und $x = 2$ sowie das Minimum $-2$ bei $x = -2$ und $x = 1$"}

:::

:::attenzione
Wenn eine Voraussetzung des extremen Wertes Theorem fehlschlägt, kann das Maximum oder das Minimum nicht existieren.

- Das Intervall $(0, 1]$ ist nicht geschlossen. Die Funktion $\dfrac{1}{x}$ ist stetig auf $(0, 1]$, aber es dauert willkürlich große Werte in der Nähe von $0$, so dass es *no* Maximum.
- Die Funktion entspricht $x$ bei $0 \leq x < 1$ und $0$ bei $x = 1$ bei geschlossenem Intervall $[0, 1]$, ist aber bei $1$ unstetig. Es nimmt jeden Wert in $[0, 1)$ und erreicht nie $1$, so dass es *no* Maximum hat.
:::

:::teorema{#teorema-esistenza-zeri titolo="Nullstellensatz von Bolzano"}
Lassen $f$ eine Funktion stetig auf einem geschlossenen, beschränkt Intervall $[a, b]$, mit $f(a)$ und $f(b)$ gegenüberliegenden Vorzeichen, das heißt $f(a) \cdot f(b) < 0$ sein. Dann gibt es mindestens einen Punkt $c$ in $(a, b)$ so dass $f(c) = 0$.

In der Grafik stehen Punkt $\big( a, f(a) \big)$ und Punkt $\big( b, f(b) \big)$ gegenüber der Achse $x$ und die Kurve, die sie verbindet, hat keine Unterbrechungen, also überquert sie die Achse $x$. Der Satz soll zeigen, dass eine Gleichung $f(x) = 0$ auch dann eine Lösung hat, wenn sie nicht gelöst werden kann. Zum Beispiel ist $f(x) = x^3 - x - 1$ ein Polynom, so dass es weiter in $[1, 2]$, und $f(1) = -1 < 0$, $f(2) = 5 > 0$. Die Gleichung $x^3 - x - 1 = 0$ hat also eine Lösung zwischen $1$ und $2$, die ungefähr $1{,}32$ wert ist. Der Beweis wird auf dem College studiert.

::grafico{f="x^3-x-1" punti="1,-1,pieno;2,5,pieno;1.3247,0,vuoto" segmenti="1,0,1,-1;2,0,2,5" xmin=-1 xmax=3 ymin=-3 ymax=6 legenda="y = x^3 - x - 1" titolo="Die Funktion $x^3 - x - 1$ ist bei $1$ negativ und bei $2$ positiv. Somit hat sie eine Nullstelle $c$ in $(1, 2)$ mit $c \approx 1{,}32$"}

:::

:::attenzione
Ohne Stetigkeit im gesamten Bereich der Satz nicht anwendbar. Funktion $\dfrac{1}{x}$ in $[-1, 1]$ ist $-1$ in $-1$ und $1$ in $1$ wert, aber es wird nie storniert, weil es nicht in $0$ definiert ist und folglich nicht in $[-1, 1]$ fortgesetzt wird. Außerdem ist die Bedingung auf den Vorzeichen ausreichend, aber * nicht* notwendig: $f(x) = x^2$ in $[-1, 1]$ hat $f(-1) = f(1) = 1$ und verschwindet bei $0$.
:::

:::osservazione{#unicita-zero titolo="Eindeutigkeit der Nullstelle"}
Bozens Satz garantiert *mindestens* eine Null. Wenn $f$ auch bei $[a, b]$ streng erhöht oder streng abnimmt, dann ist die Null *unique*, weil eine streng monotone Funktion jeden Wert höchstens einmal nimmt. $g(x) = e^{x} + x - 2$ ist zum Beispiel stetig auf $[0, 1]$, mit $g(0) = -1$ und $g(1) = e - 1 > 0$. Darüber hinaus ist $g$ streng erhöht, weil es die Summe der streng wachsenden Funktionen $e^{x}$ und $x - 2$. Die Gleichung $e^{x} = 2 - x$ hat daher in $(0, 1)$ eine *genaue* Lösung.
:::

:::teorema{#teorema-valori-intermedi titolo="Zwischenwertsatz"}
Sowohl $f$ als auch eine Dauerfunktion in einem geschlossenen und beschränkten Bereich $[a, b]$, mit mindestens $m$ und maximal $M$. Dann nimmt $f$ alle Werte zwischen $m$ und $M$ an, d. h. für jede $y_0$ mit $m \leq y_0 \leq M$ gibt es mindestens einen Punkt $c$ von $[a, b]$, der $f(c) = y_0$ entspricht.

Der Satz folgt, indem Bozens Theorem auf die Funktion $f(x) - y_0$ angewendet wird. $f(x) = x^2 + x$ beispielsweise steigt auf $[0, 2]$, also ist sein Minimum $f(0) = 0$ und sein Maximum $f(2) = 6$. Der Wert $3$ liegt zwischen $0$ und $6$, so dass es einen Punkt $c$ in $(0, 2)$, so dass $c^2 + c = 3$. Die Gleichung wird $c = \dfrac{-1 + \sqrt{13}}{2} \approx 1{,}30$ gelöst.

::grafico{f="x^2+x+0*sqrt(x*(2-x))" punti="0,0,pieno;2,6,pieno;1.3028,3,pieno" segmenti="0,3,1.3028,3;1.3028,0,1.3028,3" xmin=-1 xmax=3 ymin=-1 ymax=7 legenda="y = x^2 + x" titolo="Auf $[0, 2]$ nimmt die Funktion $x^2 + x$ alle Werte zwischen $0$ und $6$ an. Den Wert $3$ erreicht sie bei $c = \dfrac{-1 + \sqrt{13}}{2}$"}

:::

:::attenzione
Ohne Stetigkeit werden einige Zwischenwerte möglicherweise nicht übernommen. Die Funktion, die $x + 1$ für $x < 1$ und $x - 2$ für $x \geq 1$, $[0, 2]$, gilt, nimmt die Werte $1$ und $0$ an den Extremen, aber *nicht* nimmt $\dfrac{1}{2}$. Die Werte liegen bei $0 \leq x < 1$ zwischen $1$ und $2$, während die Werte bei $1 \leq x \leq 2$ zwischen $-1$ und $0$ liegen.
:::

## Bisektionsverfahren

:::definizione{#metodo-bisezione titolo="Bisektionsverfahren"}
Die **bisektionsmethode** entspricht einer Null einer Funktion $f$ stetig auf $[a, b]$, mit $f(a) \cdot f(b) < 0$. $f$ hat durch Bozens Satz eine Null in $(a, b)$. Die Schritte sind wie folgt:

1. Beurteilen Sie $f$ auf dem mittleren Punkt $m = \dfrac{a + b}{2}$.
2. Wenn $f(m) = 0$, die Null ist $m$.
3. Andernfalls wählen Sie die Hälfte, $[a, m]$ oder $[m, b]$, bei deren Endpunkten $f$ entgegengesetzte Vorzeichen aufweisen, und wiederholen Sie die Prozedur auf dieser Hälfte.

Bei jedem Schritt wird das Intervall, das Null enthält, halbiert. Nach $n$ Schritten ist seine Länge
$$
\frac{b - a}{2^n} ,
$$
Der Wert der Messwerte ist in der Regel gleich Null, wenn der Fehler kleiner ist als dieser. Um die Anzahl der Schritte zu finden, die für den Fehler benötigt werden, um unter einen vorgeschriebenen Wert zu fallen, lösen Sie die Ungleichung $\dfrac{b - a}{2^n} < \text{Fehler}$.
:::

:::esempio{titolo="$\sqrt{2}$-Schwerpunkt"}
Die Zahl $\sqrt{2}$ ist die positive Null von $f(x) = x^2 - 2$. Da $f(1) = -1 < 0$ und $f(2) = 2 > 0$ liegt die Null in $(1, 2)$. Jede Zeile der Tabelle listet das Intervall, seinen Mittelpunkt und das Vorzeichen von $f$ am Mittelpunkt auf.

| Intervall | $m$ | $f(m)$ | neue Bandbreite |
| --- | --- | --- | --- |
| $[1, 2]$ | $1{,}5$ | $0{,}25 > 0$ | $[1;\ 1{,}5]$ |
| $[1;\ 1{,}5]$ | $1{,}25$ | $-0{,}4375 < 0$ | $[1{,}25;\ 1{,}5]$ |
| $[1{,}25;\ 1{,}5]$ | $1{,}375$ | $-0{,}109\ldots < 0$ | $[1{,}375;\ 1{,}5]$ |
| $[1{,}375;\ 1{,}5]$ | $1{,}4375$ | $0{,}066\ldots > 0$ | $[1{,}375;\ 1{,}4375]$ |

Nach vier Schritten liegt die Null in einem Bereich von $\dfrac{1}{2^4} = \dfrac{1}{16} = 0{,}0625$ Breite und $\sqrt{2} = 1{,}414\ldots$ gehört zu $[1{,}375;\ 1{,}4375]$. Um einen Fehler von weniger als $0{,}001$ zu machen, braucht man $2^n > 1000$, das heißt $n \geq 10$, weil es $2^{10} = 1024$ ist.

::grafico{f="x^2-2" punti="1,-1,pieno;2,2,pieno;1.5,0.25,pieno;1.25,-0.4375,pieno;1.375,-0.1094,pieno;1.4142,0,vuoto" segmenti="1.5,0,1.5,0.25;1.25,0,1.25,-0.4375;1.375,0,1.375,-0.1094" xmin=0 xmax=2 ymin=-2 ymax=2 legenda="y = x^2 - 2" titolo="Die Mittelpunkte $1{,}5$, $1{,}25$ und $1{,}375$ grenzen das Intervall mit der Nullstelle $\sqrt{2}$ von $x^2 - 2$ ein"}

:::

## Senkrechte Asymptoten

:::definizione{#asintoto-verticale titolo="Senkrechte Asymptote"}
Eine **asymptote** des Graphen einer Funktion ist eine Gerade, die der Graph beliebig nahe rückt. Die Zeile $x = x_0$ ist eine **vertikale Asymptote**des Diagramms von $f$, wenn*mindestens einer* der beiden Grenzwerte
$$
\lim_{x \to x_0^-} f(x) ,
\qquad
\lim_{x \to x_0^+} f(x)
$$
ist $+\infty$ oder $-\infty$. Vertikale Asymptote werden an den Punkten gesucht, die nicht von der Definitionsmenge und den Extremen der Definitionsmenge, die nicht zu ihnen gehören, ausgeschlossen sind. Für $f(x) = \dfrac{3}{x - 2}$ ist der Punkt $2$ ausgeschlossen. Bei $x \to 2^+$ liegt der Nenner bei $0$ mit positiven Werten, also $f(x) \to +\infty$, bei $x \to 2^-$ ist der Nenner negativ, also $f(x) \to -\infty$. Die Gerade $x = 2$ ist also eine vertikale Asymptote.

::grafico{f="3/(x-2)" asintoti="x=2" xmin=-4 xmax=8 ymin=-6 ymax=6 legenda="y = \dfrac{3}{x - 2}" titolo="Der Graph von $\dfrac{3}{x - 2}$ nähert sich der Geraden $x = 2$ von rechts nach oben und von links nach unten"}

:::

:::osservazione{#asintoto-verticale-un-lato titolo="Vertikale Assyntomen auf einer Seite"}
Ein vertikaler Asymptote kann nur auf einer Seite sein. Die Funktion $\ln x$ ist nur für $x > 0$ und $\displaystyle\lim_{x \to 0^+} \ln x = -\infty$ definiert, so dass die $y$-Achse ein vertikales Asymptote ist, während wir $0$ von rechts nähern. Die Funktion $e^{\frac{1}{x}}$ nähert sich $+\infty$ als $x \to 0^+$ und $0$ als $x \to 0^-$, so dass die Gerade $x = 0$ nur von rechts ein vertikales Asymptote ist.
:::

:::attenzione
Ein Punkt, der nicht immer von der Definitionsmenge ausgeschlossen ist, gibt nicht immer ein vertikales Asymptot. Die Funktion $\dfrac{x^2 - 1}{x - 1}$ ist bei $1$ nicht definiert, für $x \neq 1$ aber $x + 1$, die $2$ nähert. Der Grenzwert ist endlich, so dass die Gerade $x = 1$ *nicht* ein vertikales Asymptote ist, und der Punkt $1$ ist eine abnehmbare Unstetigkeit.
:::

## Waagerechte Asymptoten

:::definizione{#asintoto-orizzontale titolo="Waagerechte Asymptote"}
Lassen Sie $f$ auf einem ungebundenen Intervall rechts definiert werden. Die Gerade $y = \ell$, wo $\ell$ eine reelle Zahl ist, ist eine **horizontale Asymptote rechts** des Diagramms von $f$, wenn
$$
\lim_{x \to +\infty} f(x) = \ell .
$$
In ähnlicher Weise definiert der Grenzwert als $x \to -\infty$ eine **horizontale Asymptote nach links**. Wenn die beiden Grenzwerte übereinstimmen, nennen wir die Gerade einfach ein horizontales Asymptote. Zum Beispiel
$$
\lim_{x \to \pm\infty} \frac{2x^2 + x}{x^2 + 1} = 2 ,
$$
Da die Division des Zählers und Nenners durch $x^2$ ergibt $\dfrac{2 + \dfrac{1}{x}}{1 + \dfrac{1}{x^2}}$, die sich $2$ nähert. Die Gerade $y = 2$ ist daher ein horizontales Asymptote. Die Funktion $e^{x}$ hat horizontales Asymptote $y = 0$ links, weil $\displaystyle\lim_{x \to -\infty} e^{x} = 0$, und hat keine horizontales Asymptote rechts, weil $\displaystyle\lim_{x \to +\infty} e^{x} = +\infty$.
:::

:::osservazione{#grafico-incontra-asintoto titolo="Der Graph kann eine horizontale Asymptote schneiden"}
Der Graph einer Funktion kann sein horizontales Asymptote sogar mehr als einmal kreuzen. Um die Punkte der Kreuzung zu finden, lösen Sie $f(x) = \ell$. Für $f(x) = \dfrac{2x^2 + x}{x^2 + 1}$ wird die Gleichung $\dfrac{2x^2 + x}{x^2 + 1} = 2$ zu $2x^2 + x = 2x^2 + 2$ oder $x = 2$. Somit entspricht die Grafik der Asymptote $y = 2$ bei $(2, 2)$. Außerdem liegt $f(x) - 2 = \dfrac{x - 2}{x^2 + 1}$, also für $x > 2$ das Diagramm über der Asymptote, und für $x < 2$ liegt es darunter.

::grafico{f="(2*x^2+x)/(x^2+1)" punti="2,2,pieno" asintoti="y=2" xmin=-8 xmax=12 ymin=-1 ymax=3 legenda="y = \dfrac{2x^2 + x}{x^2 + 1}" titolo="Der Graph von $\dfrac{2x^2 + x}{x^2 + 1}$ schneidet seine waagerechte Asymptote $y = 2$ im Punkt $(2, 2)$"}

:::

## Schiefe Asymptoten

:::definizione{#asintoto-obliquo titolo="Schiefe Asymptote"}
Lassen Sie $f$ auf einem ungebundenen Intervall rechts definiert werden. Die Gerade $y = mx + q$ mit $m \neq 0$ ist eine **oblique Asymptote rechts** des Diagramms $f$, wenn
$$
\lim_{x \to +\infty} \big( f(x) - (mx + q) \big) = 0 ,
$$
Das heißt, wenn der vertikale Abstand zwischen dem Graphen und der Geraden $0$ nähert. Eine schiefe Asymptote links ist ähnlich definiert wie $x \to -\infty$. Ein schräges Asymptote kann nur auftreten, wenn $f(x)$ $+\infty$ oder $-\infty$ annähert, weil $mx + q$ $\pm\infty$ annähert. $f(x) = \dfrac{x^2 + 1}{x} = x + \dfrac{1}{x}$ hat zum Beispiel schräges Asymptote $y = x$, weil $f(x) - x = \dfrac{1}{x}$ $0$ als $x \to \pm\infty$ herannaht.

::grafico{f="(x^2+1)/x;x" asintoti="x=0" xmin=-6 xmax=6 ymin=-6 ymax=6 legenda="y = \dfrac{x^2 + 1}{x};y = x" titolo="Der Graph von $\dfrac{x^2 + 1}{x}$ hat die senkrechte Asymptote $x = 0$ und die schiefe Asymptote $y = x$"}

:::

:::teorema{#formule-asintoto-obliquo titolo="Berechnung des oblique-Asymptotes"}
Lassen Sie $f$ auf einem ungebundenen Intervall rechts definiert werden. Die Gerade $y = mx + q$ ist eine schiefe Asymptote rechts vom Graphen von $f$, wenn und nur, wenn mit $m \neq 0$, beide der folgenden Grenzwerten existieren und endlich sind:
$$
m = \lim_{x \to +\infty} \frac{f(x)}{x} ,
\qquad
q = \lim_{x \to +\infty} \big( f(x) - mx \big) .
$$
Das gleiche gilt für $x \to -\infty$. Die Formel für $m$ folgt der Definition. Wenn $f(x) - mx - q$ $0$ annähert, dann nach der Teilung durch $x$, nähert sich der Ausdruck $\dfrac{f(x)}{x} - m - \dfrac{q}{x}$ auch $0$, und seit $\dfrac{q}{x} \to 0$ erhalten wir $\dfrac{f(x)}{x} \to m$. Die Formel für $q$ folgt aus der Definition, weil $f(x) - mx - q$ Ansätze $0$ entspricht der Aussage, dass $f(x) - mx$ Ansätze $q$.

Diese Formeln sind nützlich, wenn das Asymptote nicht durch Inspektion sichtbar ist. Für $f(x) = \dfrac{2x^2 - 3x}{x + 1}$ gilt
$$
m = \lim_{x \to \pm\infty} \frac{2x^2 - 3x}{x\,(x + 1)} = 2 ,
\qquad
q = \lim_{x \to \pm\infty} \left( \frac{2x^2 - 3x}{x + 1} - 2x \right) = \lim_{x \to \pm\infty} \frac{-5x}{x + 1} = -5 ,
$$
Die Gerade $y = 2x - 5$ ist also eine schiefe Asymptote sowohl rechts als auch links.
:::

:::osservazione{#asintoti-funzioni-razionali titolo="Asymptoten gebrochenrationaler Funktionen"}
$f(x) = \dfrac{N(x)}{D(x)}$, wo $N$ und $D$ Polynome ohne gemeinsame Nullen sind. Die horizontalen und schiefen Asymptote hängen von den Graden der beiden Polynome ab:

- Wenn der Grad $N$ kleiner ist als der von $D$, ist das horizontale Asymptote $y = 0$.
- Wenn die Grade gleich sind, ist das horizontale Asymptote $y = \dfrac{a}{b}$, wo $a$ und $b$ die führenden Koeffizienten von $N$ und $D$ sind.
- Wenn der Grad $N$ genau $1$ größer ist als der von $D$, gibt es eine schiefe Asymptote, die wir durch polynomische Teilung finden.
- Wenn der Grad $N$ mindestens $2$ größer ist als der von $D$, gibt es weder eine horizontale noch eine schiefe Asymptote.

Die vertikalen Asymptoten sind die Geraden $x = x_0$, wo $x_0$ eine Null des Nenners ist. Wenn es eine schiefe Asymptote gibt, gibt die Teilung $N$ durch $D$ einen Quotient $Q(x) = mx + q$ und einen Rest $R(x)$, und wir haben $f(x) = mx + q + \dfrac{R(x)}{D(x)}$. Der Restgrad ist weniger als der von $D$, so dass der letzte Bruch nähert sich $0$. Für $\dfrac{2x^2 - 3x}{x + 1}$ ergibt Division $2x^2 - 3x = (x + 1)(2x - 5) + 5$, die Asymptote $y = 2x - 5$ wieder ergibt.
:::

:::attenzione
Eine $m$ endliche und andere Grenzwert als $0$ nicht genug, weil ein synodotisches schräge Asymptote auch $q$ endlich dient. Für die Funktion $f(x) = x + \ln x$ haben wir
$$
m = \lim_{x \to +\infty} \left( 1 + \frac{\ln x}{x} \right) = 1 ,
\qquad
\lim_{x \to +\infty} \big( f(x) - x \big) = \lim_{x \to +\infty} \ln x = +\infty ,
$$
Der Graph hat also *keine* schiefe Asymptote. Außerdem können die rechte und die linke Assnote unterschiedlich sein: für $\sqrt{x^2 + 1}$ befinden sich $y = x$ rechts und $y = -x$ links, weil $\sqrt{x^2 + 1}$ in der Nähe von $|x|$ ist, wenn $|x|$ groß ist.
:::

## Möglicher Verlauf eines Funktionsgraphen

:::osservazione{#grafico-probabile titolo="Schema für die wahrscheinliche Grafik"}
Die **möglicher Graphenverlauf** eine Funktion ist eine annähernde Zeichnung des Diagramms, die ohne Ableitungen erzielt wird. Bestimmen Sie die folgenden in Reihenfolge:

1. die Definitionsmenge $D$,
2. Symmetrien ($f$ sind sogar $f(-x) = f(x)$ und ungerade, wenn $f(-x) = -f(x)$),
3. die Achsenschnittpunkte,
4. das Vorzeichen $f$, das zeigt, wo der Graph über oder unter der $x$-Achse liegt,
5. die Grenzwerte an den Endpunkten der Definitionsmenge und an ausgeschlossenen Punkten, und somit die Asymptome und Punkte der Unstetigkeit.

Das Design wird mit diesen Elementen verfolgt, indem die Merkmale in einer Weise mit dem Vorzeichen und den Grenzwerten verbunden werden. Die Maximalwerte, die Minimalwerte und die Konkavität sind mit den Ableitungen zu finden, wie in dem Argument zu den Maximalwerten, den Minimalwerten, den Wendepunkte und der Kurvendiskussion zu sehen ist; die wahrscheinliche Grafik kann daher in diesen Aspekten ungenau sein.
:::

:::esempio{titolo="Wahrscheinliche Darstellung einer rationalen Funktion"}
Wir studieren $f(x) = \dfrac{x^2 - 4}{x - 1}$.

- **Definitionsmenge.** Der Nenner wird für $x = 1$, also $D = \mathbb{R} \setminus \{1\}$ ungültig. Die Definitionsmenge ist nicht symmetrisch über den Ursprung, so dass die Funktion weder gleichmäßig noch ungerade ist.
- **Intersektionen.** Der Zähler null macht für $x = \pm 2$, dann trifft das Diagramm auf die Achse $x$ in $(-2, 0)$ und $(2, 0)$. Auch $f(0) = \dfrac{-4}{-1} = 4$, so dass der Graph trifft die $y$-Achse bei $(0, 4)$.
- **Sign.** Der Zähler ist positiv für $x < -2$ und für $x > 2$ und der Nenner positiv für $x > 1$. Nach den Vorzeichenregeln $f(x) > 0$ für $-2 < x < 1$ und $x > 2$, $f(x) < 0$ für $x < -2$ und $1 < x < 2$.

**Limite und Asymptoti.** Für $x \to 1$ liegt der Zähler bei $-3$ und der Nenner bei $0$. $f(x) \to +\infty$ als $x \to 1^-$, wobei der Nenner negativ ist, und $f(x) \to -\infty$ als $x \to 1^+$. Die Gerade $x = 1$ ist eine vertikale Asymptote. Der Zähler hat Grad $2$ und der Nenner hat Grad $1$ und die Teilung ergibt $x^2 - 4 = (x - 1)(x + 1) - 3$, also
$$
f(x) = x + 1 - \frac{3}{x - 1} .
$$
Die Gerade $y = x + 1$ ist ein schräger Asymptot, rechts und links. Für $x > 1$ ist der Bruch $\dfrac{3}{x - 1}$ positiv, so dass das Diagramm unter dem Asymptote liegt; für $x < 1$ steht es über.

::grafico{f="(x^2-4)/(x-1);x+1" punti="-2,0,pieno;2,0,pieno;0,4,pieno" asintoti="x=1" xmin=-6 xmax=8 ymin=-12 ymax=16 legenda="y = \dfrac{x^2 - 4}{x - 1};y = x + 1" titolo="Graph von $\dfrac{x^2 - 4}{x - 1}$ mit der senkrechten Asymptote $x = 1$ und der schiefen Asymptote $y = x + 1$"}

:::
