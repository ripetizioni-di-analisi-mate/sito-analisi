---
titolo: "Gleichungen und Ungleichungen mit Polynomen und Bruchtermen"
sommario: "Wie löst man lineare und quadratische Gleichungen? Wie lässt sich der Grad durch Faktorisieren verringern? Wir bestimmen die Definitionsmenge von Bruchgleichungen und Bruchungleichungen und lösen Ungleichungen mithilfe von Parabeln, Vorzeichentabellen und Ungleichungssystemen."
---

## Lineare Gleichungen

:::definizione{#equazioni-primo-grado titolo="Lineare Gleichung"}
Die Gleichung $ax + b = 0$ mit $a \neq 0$ hat die *Einzelperson* Lösung
$$
x = -\frac{b}{a} .
$$
Diese Form erhält man mit den **Äquivalenzprinzipien**: Die beiden Seiten werden mit der gleichen Menge addiert und mit der gleichen Menge multipliziert *anders als Null* produzieren Gleichungen mit den gleichen Lösungen. Bei $a = 0$ verringert sich die Gleichung auf $b = 0$, und die Fälle sind zwei:

- $b \neq 0$: keine Lösung (Gleichung **unmöglich**);
- $b = 0$: Alle $x$ Lösung (**Identität**).

Zum Beispiel $3(x - 2) + 5 = 2x$ entspricht $3x - 6 + 5 = 2x$, also $3x - 1 = 2x$. Die Subtrahierung von $2x$ und die Addition von $1$ zu den beiden Seiten erhalten $x = 1$.
:::

:::esempio{titolo="Eine lineare Gleichung mit Parameter"}
$(k - 2)\,x = k^2 - 4$, wo $k$ eine reelle Zahl zugewiesen ist. Der Koeffizient von $x$ ist $k - 2$, also trennt die Diskussion den Fall, dass es von Null ist von dem, in dem es null ist.

- Für $k \neq 2$ werden die beiden Seiten durch $k - 2$; da $k^2 - 4 = (k - 2)(k + 2)$, die einzige Lösung ist $x = k + 2$ geteilt.
- Für $k = 2$ wird die Gleichung $0 \cdot x = 0$, die eine **Identität ist**, also ist jede echte $x$ Lösung.

Für $k = 3$ wird $x = 5$; für $k = -2$ wird $x = 0$ erreicht.
:::

:::attenzione
Die Division der beiden Seiten durch einen Ausdruck, der $x$ enthält, setzt voraus, dass der Ausdruck von Null abweicht und Lösungen verliert. Von $x^2 = 3x$, geteilt durch $x$, ergibt man $x = 3$; der Wert $x = 0$ entspricht der Ausgangsgleichung, da $0 = 0$ verloren gegangen ist. Alles zur linken Seite zu bringen, hat $x\,(x - 3) = 0$, so dass die Lösungen sind $0$ und $3$.
:::

## Quadratische Gleichungen

::::teorema{#equazioni-secondo-grado titolo="Lösungsformel"}
Die Gleichung $ax^2 + bx + c = 0$ mit $a \neq 0$ ha **Diskriminante** $\Delta = b^2 - 4ac$. Wenn $\Delta \geq 0$ Lösungen
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} ;
$$
wenn $\Delta < 0$ **keine reellen Lösungen existieren**. Formel löst *alle* quadratische Gleichung. Eine Polynomgleichung gilt daher als gelöst, sobald sie in Faktoren höchstens zweiten Grades zerlegt ist.

:::dimostrazione
Da $a \neq 0$ die beiden Seiten mit $4a$ multipliziert werden, ergibt sich die entsprechende Gleichung $4a^2 x^2 + 4abx + 4ac = 0$. Die ersten beiden Terme **ergänzen ein Quadrat**, da $4a^2 x^2 + 4abx = (2ax + b)^2 - b^2$, dann wird die Gleichung neu geschrieben
$$
(2ax + b)^2 = b^2 - 4ac = \Delta .
$$
Wenn $\Delta < 0$ Keine $x$ Sie erfüllt sie, weil ein Quadrat *ist nie* Negativ. Wenn $\Delta \geq 0$, ist Gleichheit gültig, wenn $2ax + b = \pm\sqrt{\Delta}$, also
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} .
$$
:::
::::

:::osservazione
Wenn der Koeffizient $b$ ist gleich, d.h $b = 2\beta$, die Diskriminante $\Delta = 4\beta^2 - 4ac = 4\left( \beta^2 - ac \right)$, also $\sqrt{\Delta} = 2\sqrt{\dfrac{\Delta}{4}}$ und Vereinfachung des Faktors $2$ Sie erhalten die **reduzierte Formel**
$$
x = \frac{-\beta \pm \sqrt{\dfrac{\Delta}{4}}}{a}, \qquad \frac{\Delta}{4} = \beta^2 - ac .
$$
Für $x^2 - 6x + 7 = 0$ ist es $\beta = -3$ und $\dfrac{\Delta}{4} = 9 - 7 = 2$, also $x = 3 \pm \sqrt{2}$. Mit der vollständigen Formel würden Sie $\Delta = 8$ und $x = \dfrac{6 \pm 2\sqrt{2}}{2}$, die nach der Vereinfachung gibt das gleiche Ergebnis.
:::

:::definizione{#discriminante titolo="Diskriminante"}
Das Vorzeichen von $\Delta = b^2 - 4ac$ zählt die reellen Lösungen:

- $\Delta > 0$: **zwei verschiedene reelle Lösungen** $x_1 \neq x_2$;
- $\Delta = 0$: **eine doppelte reelle Lösung** $x = -\dfrac{b}{2a}$;
- $\Delta < 0$: **keine wirkliche Lösung**.

Für $x^2 - 2x - 3 = 0$ hat man $\Delta = 4 + 12 = 16 > 0$ und die Lösungen sind $x = \dfrac{2 \pm 4}{2}$, d.h. $3$ und $-1$. Für $x^2 + 2x + 1 = 0$ hat es $\Delta = 0$ und $x = -1$ Doppel. Für $x^2 + x + 1 = 0$ hat man $\Delta = -3 < 0$ und keine wirkliche Lösung.

::grafico{f="x^2-2*x-3;x^2+2*x+1;x^2+x+1" xmin=-4 xmax=4 ymin=-5 ymax=8 punti="3,0,pieno;-1,0,pieno" titolo="Der Graph von $y = x^2 - 2x - 3$ ($\Delta > 0$) schneidet die $x$-Achse bei $-1$ und $3$. Der gestrichelte Graph von $y = x^2 + 2x + 1$ ($\Delta = 0$) berührt sie nur bei $-1$. Der rote Graph von $y = x^2 + x + 1$ ($\Delta < 0$) hat keinen Schnittpunkt mit ihr"}

:::

:::esempio{titolo="Die Diskriminante einer Gleichung mit Parameter"}
Es werden Werte von $k$ ermittelt, so dass $x^2 - 2kx + k + 2 = 0$ **zwei verschiedene reelle Lösungen hat**. Der Koeffizient $b = -2k$ ist gleich, also wird er verwendet
$$
\frac{\Delta}{4} = k^2 - (k + 2) = k^2 - k - 2 = (k - 2)(k + 1) .
$$
Die Lösungen sind zwei und unterscheiden sich, wenn $\dfrac{\Delta}{4} > 0$, das eine **Ungleichung zweiten Grades** im Parameter $k$ ist. Das Produkt $(k - 2)(k + 1)$ ist positiv, wenn beide Faktoren das gleiche Vorzeichen haben. Beide sind positiv bei $k > 2$ und beide negativ bei $k < -1$, so dass die Bedingung für $k < -1$ oder $k > 2$ erfüllt ist. Für $k = -1$ und $k = 2$ Die Diskriminante ist null und die Gleichung wird $(x + 1)^2 = 0$ oder $(x - 2)^2 = 0$, mit einer doppelten Lösung.
:::

:::definizione{#equazioni-incomplete titolo="Unvollständige quadratische Gleichungen"}
Die Lösungsformel gilt auch für Gleichungen mit $b = 0$ oder $c = 0$; diese Fälle werden mit weniger direkten Berechnungen gelöst.

- **Äquation Spuria** $ax^2 + bx = 0$: $x$ wird gesammelt und erhält $x\,(ax + b) = 0$, mit Lösungen $x = 0$ und $x = -\dfrac{b}{a}$.
- **Private Gleichung** $ax^2 + c = 0$: Das entspricht $x^2 = -\dfrac{c}{a}$; wenn $-\dfrac{c}{a} > 0$ Lösungen $x = \pm\sqrt{-\dfrac{c}{a}}$ sind, wenn $-\dfrac{c}{a} = 0$ die einzige Lösung $x = 0$ ist, wenn $-\dfrac{c}{a} < 0$ keine reellen Lösungen gibt.

Zum Beispiel $3x^2 - 12 = 0$ entspricht $x^2 = 4$, also $x = \pm 2$.
:::

::::teorema{#somma-e-prodotto titolo="Summe und Produkt der Nullstellen"}
Wenn $\Delta \geq 0$, $x_1$ und $x_2$ von $ax^2 + bx + c = 0$ (gegebenenfalls zusammenfallend) die Wurzeln
$$
x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a} ,
$$
und das Trinom zerbricht wie der andere
$$
ax^2 + bx + c = a\,(x - x_1)(x - x_2) .
$$
Die beiden Ähnlichkeiten folgen der **Lösungsformel**, addieren und multiplizieren die Ausdrücke der Wurzeln; die Spaltung tritt auf, indem $a\,(x - x_1)(x - x_2) = ax^2 - a\,(x_1 + x_2)\,x + a\,x_1 x_2$ entwickelt und die Summe und das Produkt ersetzt wird. Dabei werden die Wurzeln im Sinn gefunden und die Trinomen zerlegt: für $x^2 - 7x + 12$ zwei Zahlen mit Summe $7$ und Produkt $12$ sind $3$ und $4$, so dass die Wurzeln $3$ und $4$ und Trinom $(x - 3)(x - 4)$. Wenn die Wurzeln rational sind, wird die gleiche Zerlegung auch durch die Suche nach rationalen Wurzeln und die Regel von Ruffini des Kapitels über die Faktorisierung von Polynomen erreicht; die Lösungsformel liefert sie auch, wenn die Wurzeln irrational sind.

:::dimostrazione
Für die Lösungsformel sind die Wurzeln $x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$ und $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$. In der Summe werden die Terme mit $\sqrt{\Delta}$ gestrichen, so dass
$$
x_1 + x_2 = \frac{-2b}{2a} = -\frac{b}{a} .
$$
Das Produkt der Zähler ist das Produkt der Summe für die Differenz von $-b$ und $\sqrt{\Delta}$, also ist es $b^2 - \Delta = b^2 - \left( b^2 - 4ac \right) = 4ac$, und
$$
x_1 \cdot x_2 = \frac{4ac}{4a^2} = \frac{c}{a} .
$$
Wenn $\Delta = 0$ beide Ausdrücke übereinstimmen und die Berechnungen mit $x_1 = x_2$ gültig bleiben.
:::
::::

:::osservazione
Das Wurzelzeichen wird durch die Koeffizienten ohne Lösung der Gleichung gelesen. Wenn $\dfrac{c}{a} < 0$ das Produkt von Wurzeln negativ ist, dann sind die Wurzeln real und **Descords**, das heißt, das Gegenteil, das ist der Unterschied, denn $ac < 0$ gibt $-4ac > 0$ und damit $\Delta = b^2 - 4ac > 0$. Für $3x^2 + 5x - 7 = 0$ ist das Produkt $-\dfrac{7}{3}$, also hat die Gleichung eine positive und eine negative Wurzel; die Lösungsformel gibt ihr $\dfrac{-5 \pm \sqrt{109}}{6}$, d.h. etwa $0{,}91$ und $-2{,}57$.
:::

## Gleichungen höheren Grades

:::teorema{#legge-di-annullamento titolo="Satz vom Nullprodukt"}
Ein Produkt ist null *wenn* und nur dann * * mindestens einer der Faktoren ist null:
$$
A \cdot B = 0 \iff A = 0 \ \text{ oder } \ B = 0 .
$$
Das Gesetz verwandelt eine Gleichung von hohem Grad in mehrere Gleichungen von niedrigem Grad, so dass die Auflösung von der **Faktorisierung** übertrifft. Von $(x - 1)(x + 4) = 0$ folgt $x = 1$ oder $x = -4$.
:::

:::definizione{#grado-superiore titolo="Lösen durch Faktorisieren"}
Eine Polynomgleichung von $P(x) = 0$ mit einem Grad größer als zwei löst sich in drei Schritten: Jede Beendigung wird der linken Seite gegeben, $P$ wird durch die **Faktorierungsstrategie**zerlegt (siehe Kapitel über Polynomfaktorisierung), wobei das**Produktstornierungsgesetz** auf jeden Faktor angewendet wird. Ein Grad-Polynom $n$ ha *mehr als* $n$ reelle Wurzeln, so dass die Lösungen mit einer vollständigen Zersplittung gefunden sind alle.
:::

:::esempio{titolo="Lösen mit dem Horner-Schema"}
$x^3 - 3x + 2 = 0$. Da $P(1) = 1 - 3 + 2 = 0$, die Kombination $x - 1$ teilen $P$ und mit **Horner-Schema** man erhält
$$
x^3 - 3x + 2 = (x - 1)(x^2 + x - 2) = (x - 1)^2 (x + 2) ,
$$
wobei $x^2 + x - 2 = (x - 1)(x + 2)$ ein **Sondertrinom ist**. Nach dem **Satz vom Nullprodukt** sind $x = 1$ (doppelt) und $x = -2$ Lösungen.

::grafico{f="x^3-3*x+2" xmin=-2.8 xmax=2.4 ymin=-3 ymax=7 punti="-2,0,pieno;1,0,pieno" titolo="Der Graph von $y = x^3 - 3x + 2 = (x - 1)^2 (x + 2)$ schneidet die $x$-Achse an der einfachen Nullstelle $-2$ und berührt sie an der doppelten Nullstelle $1$"}

:::

:::definizione{#biquadratiche titolo="Biquadratische Gleichungen"}
Eine Gleichung **biquadratisch** hat die Form $ax^4 + bx^2 + c = 0$. Mit die **Substitution** $t = x^2$ wird die Gleichung zweiten Grades $at^2 + bt + c = 0$. Für jede Lösung $t_i$ wird auf die Variable $x$ zurückgesetzt und $x^2 = t_i$ gelöst:

- Wenn $t_i > 0$, die Lösungen sind $x = \pm\sqrt{t_i}$;
- wenn $t_i = 0$, die einzige Lösung $x = 0$;
- Wenn $t_i < 0$, kein $x$ Real erfüllt, weil ein Quadrat nie negativ ist.

Zum Beispiel wird $x^4 - 5x^2 + 4 = 0$ zu $t^2 - 5t + 4 = 0$, mit Lösungen $t = 1$ und $t = 4$, dann $x = \pm 1$ und $x = \pm 2$.

::grafico{f="x^4-5*x^2+4" xmin=-2.7 xmax=2.7 ymin=-3 ymax=6 punti="-2,0,pieno;-1,0,pieno;1,0,pieno;2,0,pieno" titolo="Der Graph von $y = x^4 - 5x^2 + 4$ ist symmetrisch zur $y$-Achse und schneidet die $x$-Achse an den vier Lösungsstellen $-2$, $-1$, $1$ und $2$"}

:::

:::esempio{titolo="Eine trinomische Gleichung"}
$x^6 - 9x^3 + 8 = 0$. Die Gleichung enthält nur die Grade $6$, $3$ und $0$ und $x^6 = \left( x^3 \right)^2$, so dass die Substitution $t = x^3$ sie in
$$
t^2 - 9t + 8 = 0 ,
$$
mit Lösungen $t = 1$ und $t = 8$, weil ihre Summe $9$ und ihr Produkt $8$ ist. Im Gegensatz zum Zweiquadrierungsfall hat die Gleichung $x^3 = t$ eine und nur eine reelle Lösung für *jedes * $t$, d.h. $x = \sqrt[3]{t}$. So folgt von $x^3 = 1$ $x = 1$ und von $x^3 = 8$ $x = 2$. Die Gleichung hat Grad $6$ und nur zwei reelle Lösungen; die verbleibenden Faktoren $x^2 + x + 1$ und $x^2 + 2x + 4$ haben negative diskriminierende.

::grafico{f="x^6-9*x^3+8" xmin=-0.8 xmax=2.4 ymin=-14 ymax=14 punti="1,0,pieno;2,0,pieno" titolo="Der Graph von $y = x^6 - 9x^3 + 8$ schneidet die $x$-Achse nur bei $1$ und $2$"}

:::

## Lineare Ungleichungen

:::definizione{#disequazioni-primo-grado titolo="Lineare Ungleichung"}
Eine Ungleichung des Typs $ax + b > 0$ (oder $\geq$, $<$, $\leq$) mit $a \neq 0$ löst sich durch Isolierung von $x$ durch zwei Regeln: die beiden Seiten mit der gleichen Menge zu versehen, behält die Ungleichungsrichtung; die beiden Seiten mit einer positiven Menge zu multiplizieren, behält die Ungleichungsrichtung mit einer *negativen* **umkehrend** Menge. Die Lösungen bilden eine **halb gerade**, d.h. alle kleineren oder alle größeren Zahlen einer bestimmten Zahl. Von $5 - 2x > 1$ folgt $-2x > -4$, und teilt sich durch $-2$, mit umgekehrt, $x < 2$.
:::

:::osservazione
Wenn nach den Vereinfachungen der Koeffizient von $x$ null ist, verringert sich die Ungleichung auf eine Ungleichung zwischen Zahlen, und die Lösungen sind alle real oder gar keine. Die Ungleichung $2(x + 1) > 2x + 5$ wird $2 > 5$, was falsch ist, also **hat keine Lösungen**. Die Ungleichung $2(x + 1) > 2x - 1$ wird $2 > -1$, das ist wahr, so ist es zufrieden mit *alle* $x$ reell.
:::

## Quadratische Ungleichungen

::::teorema{#segno-della-parabola titolo="Vorzeichen eines quadratischen Trinoms"}
$y = ax^2 + bx + c$ mit $a > 0$ und $\Delta = b^2 - 4ac$. Die Grafik ist eine Parabel mit Konkavität nach oben, behandelt in Kapitel über analytische Geometrie, und das Trinom ist **positiv** wo die Parabel steht **oben** Achse $x$.

- $\Delta > 0$ Wurzeln $x_1 < x_2$: Trinom ist positiv bei $x < x_1$ oder $x > x_2$, Null bei den Wurzeln, Negativ bei $x_1 < x < x_2$.
- $\Delta = 0$, doppelte Nullstelle $x_0$: Trinom ist für jeden $x \neq x_0$ positiv und Null in $x_0$.
- $\Delta < 0$: Trinom ist für jeden $x$ positiv.

Bei $a < 0$ sind die Zeichen **gegensätzlich**; alternativ multiplizieren sich die beiden Seiten mit $-1$, indem sie die Ungleichungsrichtung umkehren, um sich auf den Fall $a > 0$ zu beugen.

::grafico{f="x*x-2*x-3" xmin=-4 xmax=6 ymin=-5 ymax=7 punti="-1,0,pieno;3,0,pieno" titolo="Bei $y = x^2 - 2x - 3$ liegt die Parabel oberhalb der $x$-Achse für $x < -1$ und $x > 3$, zwischen den Nullstellen dagegen unterhalb der Achse"}

:::dimostrazione
Die Idee ist, Trinom als Produkt oder als Summe der bekannten Zeichen Terme zu schreiben. Die drei Fälle sind voneinander zu unterscheiden.

- $\Delta > 0$. Für die Auflösung des Theorems auf der Summe und dem Erzeugnis der Wurzeln, $ax^2 + bx + c = a\,(x - x_1)(x - x_2)$ und $a > 0$. Für $x < x_1$ Faktoren $x - x_1$ und $x - x_2$ beide negativ sind, so dass das Produkt positiv ist; $x_1 < x < x_2$ Sie sind unterschiedlich, so dass das Produkt negativ ist; $x > x_2$ Beide sind positiv, so dass das Produkt positiv ist.
- $\Delta = 0$. Die Bruch wird $a\,(x - x_0)^2$, das ist positiv für $x \neq x_0$, weil es das Produkt der positiven Zahl $a$ für das Quadrat einer anderen Zahl als Null ist.
- $\Delta < 0$. Wenn Sie das Quadrat wie in der Demonstration der Lösung Formel füllen, erhalten Sie
$$
ax^2 + bx + c = a \left[ \left( x + \frac{b}{2a} \right)^2 - \frac{\Delta}{4a^2} \right] .
$$
Da $\Delta < 0$ positiv ist, ist der Term $-\dfrac{\Delta}{4a^2}$ positiv, so dass der Ausdruck zwischen den Quadraten die Summe eines Quadrats und einer positiven Zahl ist und für jeden $x$ positiv ist. multipliziert mit $a > 0$ bleibt positiv.
:::
::::

:::esempio
$x^2 - 2x - 3 \geq 0$. Die Diskriminante ist $\Delta = 4 + 12 = 16 > 0$ und die Wurzeln sind $-1$ und $3$. Da $a = 1 > 0$ Trinom positiv ist **außerhalb des Definitionsbereichs der Wurzel** und Null in den Wurzeln, sind die Lösungen $x \leq -1$ oder $x \geq 3$. Für $x^2 + x + 1 > 0$ Die Diskriminante ist $\Delta = -3 < 0$ und $a > 0$, also *alle* $x$ Das ist eine reelle Lösung.
:::

:::attenzione
Wer beim Wurzelziehen auf beiden Seiten einer Ungleichung den Betrag weglässt, kann negative Lösungen verlieren. Aus $x^2 > 4$ folgt *nicht* $x > 2$. Der Wert $x = -3$ erfüllt die erste Ungleichung, denn $9 > 4$, aber nicht die zweite. Die ursprüngliche Ungleichung ist gleichbedeutend mit $(x - 2)(x + 2) > 0$. Das quadratische Polynom ist außerhalb des Intervalls zwischen seinen Nullstellen positiv. Die Lösungen erfüllen also $x < -2$ oder $x > 2$.

::grafico{f="x^2;4" xmin=-4 xmax=4 ymin=-1 ymax=10 punti="-2,4,vuoto;2,4,vuoto;-3,9,pieno" etichette="-2.2,9,(−3, 9)" titolo="Die Parabel $y = x^2$ liegt oberhalb der gestrichelten Geraden $y = 4$, wenn $x < -2$ oder $x > 2$ gilt. Der Punkt $(-3, 9)$ liegt im ersten Abschnitt"}

:::

## Ungleichungen höheren Grades

:::definizione{#tabella-dei-segni titolo="Vorzeichentabelle"}
Eine Degleichung $P(x) > 0$ (oder $\geq$, $<$, $\leq$) mit einem Grad größer als zwei wird in drei Schritten untersucht: man nimmt jede Beendigung zur linken Seite, zerreißt $P$ in Grad-zu-Grad-Faktoren, man untersucht das Zeichen jedes Faktors. Die **Vorzeichentabelle** eine Zeile pro Faktor und eine Spalte für jeden Bereich, der durch die Nullstellen der Faktoren ermittelt wird; das Vorzeichen des Produkts auf jedem Bereich ist der **Produkt der Vorzeichen** Spalte. Mit dem Vers $\geq$ oder $\leq$ Die Nullstellen $P$ *gehören* Lösungen, mit Vers $>$ oder $<$ Ich bin *ausgenommen*.
:::

:::esempio{titolo="Beispiel für eine Vorzeichentabelle"}
$x^3 - 4x > 0$. Die Zerlegung lautet $x\,(x - 2)(x + 2)$ mit den Nullstellen $-2$, $0$, $2$. Der Faktor $x + 2$ ist für $x > -2$, der Faktor $x$ für $x > 0$, der Faktor $x - 2$ für $x > 2$ positiv.
$$
\begin{array}{c|cccc}
 & x < -2 & -2 < x < 0 & 0 < x < 2 & x > 2 \\ \hline
x + 2 & - & + & + & + \\
x & - & - & + & + \\
x - 2 & - & - & - & + \\ \hline
x\,(x+2)(x-2) & - & + & - & +
\end{array}
$$
Das Produkt ist in den Spalten mit einer **pari** Anzahl weniger Zeichen positiv, so dass die Lösungen $-2 < x < 0$ oder $x > 2$ sind.

::grafico{f="x^3-4*x" xmin=-2.8 xmax=2.8 ymin=-6 ymax=6 area="x^3-4*x;0;-2;0|x^3-4*x;0;2;2.8" punti="-2,0,vuoto;0,0,vuoto;2,0,vuoto" titolo="Der Graph von $y = x^3 - 4x$ liegt oberhalb der $x$-Achse für $-2 < x < 0$ und $x > 2$. In diesen farbig markierten Intervallen ist das Produkt positiv"}

:::

:::teorema{#segno-e-molteplicita titolo="Vorzeichen eines potenzierten Faktors"}
Sowohl $c$ eine $P$ Wurzel der Vielfachheit $m$, d.h. $P(x) = (x - c)^m\, Q(x)$ mit $Q(c) \neq 0$; die Definition der Vielfachheit findet sich in dem Kapitel über die Faktorisierung der Polynome. Für $x \neq c$ hat Faktor $(x - c)^m$ ein Zeichen:

- positiv, wenn $m = 2k$ gleich ist, da $(x - c)^m = \left( (x - c)^{k} \right)^2$ das Quadrat einer anderen Zahl als Null ist;
- $x - c$, wenn $m$ ungerade ist, weil $(x - c)^m = (x - c)^{m - 1}\,(x - c)$ und $(x - c)^{m - 1}$ positiv sind, weil $m - 1$ gleich ist.

In der Vorzeichentabelle nimmt der Faktor $(x - c)^m$ dann eine *Sola*Zeile ein, die in $c$* nur dann ein Zeichen ändert, wenn* $m$ ungerade ist. Die Faktoren von $Q$ werden nicht in $c$ stornieren, so dass ihre Zeilen nicht das Zeichen in $c$ ändern. Daher ändert sich $P$ in den Wurzeln ungerader Vielfachheit und bewahrt das Zeichen in jenen gleicher Vielfachheit, wo das Diagramm die Achse $x$ berührt, ohne es zu durchqueren. In der Disquartier $(x - 1)^2 (x + 3) < 0$ trägt die Zeile von $(x - 1)^2$ nur mehr Zeichen, so dass das Vorzeichen des Produkts das von $x + 3$ ist und die Lösungen sind $x < -3$.
:::

:::attenzione
Mit dem Vers $\leq$ oder $\geq$ eine Wurzel von gleicher Vielfachheit kann eine Lösung sein **isoliert**, dass die einzige Lesung der Zeichen der Tabelle nicht zeigt. In der Ungleichung $(x - 1)^2 (x + 3) \leq 0$ ist das Produkt durch $x < -3$ negativ und in $-3$ und $1$ null. Der Wert $x = 1$ entspricht der Ungleichung, da die linke Seite $0$ wert ist, auch wenn es nicht zum Bereich $x \leq -3$ gehört. Die Lösungen sind daher $x \leq -3$ oder $x = 1$.
:::

## Bruchgleichungen

:::definizione{#condizioni-di-esistenza titolo="Bedingungen für die Definitionsmenge"}
Ein Ausdruck mit dem unwissenden Nenner wird nur an Stellen definiert, an denen *alle* Nenner ist anders als Null. Die **Definitionsbedingungen**sind die Bedingungen $D(x) \neq 0$, die allen Nennern auferlegt werden, und die Gesamtheit der reellen Zahlen, die sie erfüllen, ist die**Definitionsmenge** der Gleichung oder der Ungleichung. Die Bedingungen ergeben sich aus dem Ausgangsausdruck, da die Verringerung auf den gleichen Nenner und die Vereinfachungen einen Nenner verschwinden lassen können. Für $\dfrac{1}{x} + \dfrac{3}{x^2 - 4}$ bilden Definitionsbedingungen das System
$$
\begin{cases}
x \neq 0 \\[2pt]
x^2 - 4 \neq 0
\end{cases}
$$
und die Definitionsmenge ist die Gesamtheit der reellen Zahlen, die nicht $0$, $2$ und $-2$ sind.
:::

:::definizione{#equazioni-fratte titolo="Bruchgleichung"}
Eine Gleichung ist **fragment**, wenn die Unbekannte in mindestens einem Nenner erscheint. Durch die Übertragung jeder Bezeichnung auf die linke Seite und die Verringerung auf den gleichen Nenner wird die Gleichung in Form
$$
\frac{N(x)}{D(x)} = 0 ,
$$
mit $N$ und $D$ Polynomen. Zum Beispiel $\dfrac{x + 1}{x - 2} = 3$, mit der Definitionsbedingung $x \neq 2$, wird es $\dfrac{x + 1 - 3\,(x - 2)}{x - 2} = 0$, d.h. $\dfrac{7 - 2x}{x - 2} = 0$.
:::

::::teorema{#annullamento-di-una-frazione titolo="Wann ist ein Bruch gleich null?"}
$N$ und $D$ Polynomen. Der Bruch $\dfrac{N(x)}{D(x)}$ ist nichts *genau dann, wenn* Der Zähler ist null und der Nenner ist von Null:
$$
\frac{N(x)}{D(x)} = 0 \iff
\begin{cases}
N(x) = 0 \\[2pt]
D(x) \neq 0
\end{cases}
$$
Das Theorem reduziert eine Bruchgleichung auf die Polynomgleichung $N(x) = 0$; seine Lösungen vergleichen sich dann mit den Definitionsbedingungen, und jene, die einen Nenner abschaffen, **scartan**. Für $\dfrac{7 - 2x}{x - 2} = 0$ löscht der Zähler in $x = \dfrac{7}{2}$, das ist anders als $2$, dann ist $x = \dfrac{7}{2}$ die **Lösung**.

:::dimostrazione
Wenn $D(x) = 0$ nicht definiert ist, ist der Bruch nicht in $x$ definiert, so dass $x$ nicht ohne den Wert von $N(x)$ gelöst ist. Dann sei es $D(x) \neq 0$. Wenn $\dfrac{N(x)}{D(x)} = 0$, multipliziert mit der Zahl $D(x)$, anders als Null, erhalten Sie $N(x) = 0$. Wenn $N(x) = 0$ dagegen der Bruch $\dfrac{0}{D(x)} = 0$ wert ist. Die Lösungen sind also die Zahlen, die *zusammen* $N(x) = 0$ und $D(x) \neq 0$ entsprechen.
:::
::::

:::esempio{titolo="Eine unzulässige Lösung"}
$\dfrac{x^2}{x - 2} = \dfrac{4}{x - 2}$. Die Definitionsbedingung ist $x \neq 2$. Die rechte Seite wird befördert
$$
\frac{x^2 - 4}{x - 2} = 0 ,
$$
und der Zähler $x^2 - 4 = (x - 2)(x + 2)$ wird in $x = 2$ und in $x = -2$ abgesagt. Der Wert $x = 2$ erfüllt nicht die Definitionsbedingungen, also wird er **scarta**, die einzige Lösung ist $x = -2$.

::grafico{f="x^2/(x-2);4/(x-2)" xmin=-5 xmax=6 ymin=-6 ymax=11 asintoti="x=2" punti="-2,-1,pieno" titolo="Die Graphen von $y = \dfrac{x^2}{x - 2}$ und $y = \dfrac{4}{x - 2}$ (gestrichelt) schneiden sich nur an der Stelle $-2$. Bei $x = 2$ ist keiner der beiden Brüche definiert"}

:::

:::attenzione
Die Multiplikation der beiden Seiten mit dem Nenner beseitigt die Bedingung $D(x) \neq 0$ und kann Werte außerhalb der Definitionsmenge erzeugen. Die Gleichung $\dfrac{x}{x - 1} = \dfrac{1}{x - 1}$, multipliziert mit $x - 1$, wird $x = 1$; der Wert $1$ löscht den Nenner, so dass die Ausgangsgleichung **keine Lösungen hat**.

::grafico{f="x/(x-1);1/(x-1)" xmin=-4 xmax=5 ymin=-6 ymax=7 asintoti="x=1" titolo="Für $x \neq 1$ gilt $\dfrac{x}{x - 1} - \dfrac{1}{x - 1} = 1$. Der vertikale Abstand der beiden Graphen beträgt stets $1$, sie schneiden sich also nie"}

:::

## Bruchungleichungen

:::definizione{#disequazioni-fratte titolo="Bruchungleichungen"}
Eine **Fruchtgleichung** wird in Form gebracht
$$
\frac{N(x)}{D(x)} > 0 \quad (\text{oder mit } \geq,\ <,\ \leq)
$$
durch die Übertragung jedes Terms auf die linke Seite und durch die Verringerung auf denselben Nenner. Das Vorzeichen des Quotienten wird mit der Vorzeichentabelle, mit einer Zeile für das Vorzeichen von $N$ und eins für das Vorzeichen von $D$ (oder je einen ihrer Faktoren), da der Quotient **das gleiche Vorzeichen wie das Produkt** $N \cdot D$. Die Punkte, die den Nenner ablösen, sind **ausgeschlossen**von den Lösungen für*jedes* in Richtung, weil sie die Definitionsbedingungen nicht erfüllen; mit der Ungleichungsrichtung $\geq$ oder $\leq$ sind die Nullstellen des Zählers enthalten.
:::

::::teorema{#segno-del-quoziente titolo="Vorzeichen eines Quotienten"}
$N$ und $D$ Polynomen. Für jede $x$ mit $D(x) \neq 0$ der Quotient $\dfrac{N(x)}{D(x)}$ hat **gleiches Vorzeichen** Produkt $N(x)\, D(x)$. Das Theorem rechtfertigt die Tabelle der Zeichen der gebrochenen Abweichungen: die Faktoren des Zählers und die des Nenners nehmen jeweils eine Zeile ein, und das Bruchzeichen auf jedem Bereich ist das **Produkt der Zeichen** der Spalte. Zum Beispiel $\dfrac{x - 3}{x + 1}$ und $(x - 3)(x + 1)$ beide negativ für $-1 < x < 3$ und beide positiv für $x < -1$ und $x > 3$.

:::dimostrazione
Da $D(x) \neq 0$, Quadrat $D(x)^2$ ist positiv. Durch Multiplikation von Zähler und Nenner mit $D(x)$ erhalten Sie
$$
\frac{N(x)}{D(x)} = \frac{N(x)\, D(x)}{D(x)^2} ,
$$
der Quotient zwischen $N(x)\, D(x)$ und einer positiven Zahl. Der Bruch hat also das Vorzeichen von $N(x)\, D(x)$.
:::
::::

:::attenzione
Bevor man beide Seiten mit dem Nenner multipliziert, muss man dessen **Vorzeichen** kennen. Dieses hängt von $x$ ab. Aus $\dfrac{1}{x} < 1$ folgt *nicht* $1 < x$. Der Wert $x = -1$ erfüllt die erste Ungleichung, denn $-1 < 1$, aber nicht die zweite. Die richtigen Lösungen erfüllen $x < 0$ oder $x > 1$. Sie ergeben sich aus der **Vorzeichentabelle** für $\dfrac{1 - x}{x}$.

::grafico{f="1/x;1" xmin=-4 xmax=4 ymin=-4 ymax=4 punti="1,1,vuoto" titolo="Der Graph von $y = \dfrac{1}{x}$ liegt unterhalb der gestrichelten Geraden $y = 1$, wenn $x < 0$ oder $x > 1$ gilt"}

:::

:::attenzione
Eine gebrochene Ungleichung *nicht* entspricht dem System, das einen positiven Zähler und Nenner fordert, weil ein Quotient positiv ist, selbst wenn Zähler und Nenner beide negativ sind. Für $\dfrac{x + 2}{x - 1} \geq 0$
$$
\begin{cases}
x + 2 \geq 0 \\[2pt]
x - 1 > 0
\end{cases}
$$
hat $x > 1$ Lösungen. Der Wert $x = -3$ erfüllt das System nicht, aber $\dfrac{-3 + 2}{-3 - 1} = \dfrac{1}{4} > 0$. Die Vorzeichentabelle enthält beide Fälle und gibt Lösungen $x \leq -2$ oder $x > 1$.
:::

:::esempio
$\dfrac{x + 2}{x - 1} \leq 0$. Der Zähler ist positiv für $x > -2$ und null in $-2$; der Nenner ist positiv für $x > 1$. Der Quotient ist negativ, wenn die Zeichen **unkorrekt sind**, d.h. $-2 < x < 1$. Das Ungleichheitszeichen $\leq$ **beinhaltet**die Null des Zählers und**zzgl.** die Nennerzahl, also sind die Lösungen $-2 \leq x < 1$.

::grafico{f="(x+2)/(x-1)" xmin=-5 xmax=5 ymin=-6 ymax=6 asintoti="x=1;y=1" area="0;(x+2)/(x-1);-2;0.99" punti="-2,0,pieno" titolo="Der Graph von $y = \dfrac{x + 2}{x - 1}$ liegt auf oder unterhalb der $x$-Achse, wenn $-2 \leq x < 1$ gilt. Bei $x = 1$ ist der Bruch nicht definiert (senkrechte Asymptote)"}

:::

:::esempio{titolo="Eine Bruchungleichung mit vier Faktoren"}
$\dfrac{x}{x + 2} \geq \dfrac{1}{x}$. Die Definitionsbedingungen sind $x \neq -2$ und $x \neq 0$. Durch die Beförderung der rechten Seite und die Verringerung auf den gleichen Nenner erhalten Sie
$$
\frac{x^2 - (x + 2)}{x\,(x + 2)} \geq 0 \quad\Longrightarrow\quad \frac{(x + 1)(x - 2)}{x\,(x + 2)} \geq 0 ,
$$
wobei der Zähler $x^2 - x - 2$ ein besonderer Trinom ist. Jeder erstklassige Faktor ist negativ vor dem eigenen Null und positiv danach.
$$
\begin{array}{c|ccccc}
 & x < -2 & -2 < x < -1 & -1 < x < 0 & 0 < x < 2 & x > 2 \\ \hline
x + 2 & - & + & + & + & + \\
x + 1 & - & - & + & + & + \\
x & - & - & - & + & + \\
x - 2 & - & - & - & - & + \\ \hline
\text{Quotient} & + & - & + & - & +
\end{array}
$$
Der Quotient ist in den Spalten mit einer **pari** Anzahl weniger Zeichen positiv. Das Ungleichheitszeichen $\geq$ enthält die Nullstellen $-1$ und $2$ des Zählers, während $-2$ und $0$ von den Definitionsbedingungen ausgeschlossen sind, so dass die Lösungen $x < -2$ oder $-1 \leq x < 0$ oder $x \geq 2$ sind.

::grafico{f="x/(x+2);1/x" xmin=-6 xmax=5 ymin=-6 ymax=6 asintoti="x=-2;x=0" punti="-1,-1,pieno;2,0.5,pieno" titolo="Der Graph von $y = \dfrac{x}{x + 2}$ liegt auf oder oberhalb des gestrichelten Graphen von $y = \dfrac{1}{x}$, wenn $x < -2$, $-1 \leq x < 0$ oder $x \geq 2$ gilt"}

:::

## Ungleichungssysteme

:::definizione{#sistemi-di-disequazioni titolo="Ungleichungssystem"}
Ein System sammelt Ungleichungen, die es wert sein müssen *gleichzeitig*, also sind seine Lösungen die **Schnittmenge** der Lösungen der einzelnen Ungleichungen. Jede Ungleichung löst sich getrennt; dann stellen sich die Lösungen auf der gleichen reellen Gerade dar und nehmen die Intervalle ein **alle**.
:::

:::esempio
$$
\begin{cases}
x^2 - 4 < 0 \\[2pt]
2x + 1 \geq 0
\end{cases}
$$
Die erste Ungleichung entspricht $x^2 < 4$ und hat $-2 < x < 2$-Lösungen. Die zweite Lösung ist $x \geq -\dfrac{1}{2}$. Der**Schnitt** der beiden Sätze ist $-\dfrac{1}{2} \leq x < 2$, das ist die Gesamtheit der Lösungen des Systems.
:::

:::esempio{titolo="Ein System ohne Lösung"}
$$
\begin{cases}
x^2 - 1 < 0 \\[2pt]
x - 3 > 0
\end{cases}
$$
Die erste Ungleichung hat Lösungen $-1 < x < 1$, weil Trinom $x^2 - 1$ Wurzeln hat $\pm 1$ und ist negativ zwischen den Wurzeln. Die zweite Lösung ist $x > 3$. Jede Lösung der ersten Lösung ist weniger als $1$ und jede Lösung der zweiten Lösung ist größer als $3$, so dass die Schnittfläche leer ist und das System **keine Lösung hat**, obwohl jede Lösung unendliche Unterschiede aufweist.
:::
