---
titolo: "Funktionen und ihre Eigenschaften"
sommario: "Funktionen einteilen und Definitionsbereich, Vorzeichen und Achsenschnittpunkte bestimmen. Wir untersuchen gerade, ungerade, periodische, steigende, injektive und surjektive Funktionen und bilden Umkehrfunktionen und Verkettungen. Wie verändern sich die Graphen elementarer Funktionen durch Verschiebung, Spiegelung, Streckung oder Betragsbildung?"
---

## Funktion, Definitionsmenge und Zielmenge

:::definizione{#funzione titolo="Funktion"}
Es seien $A$ und $B$ zwei nichtleere Mengen. Eine **Funktion** $f$ von $A$ nach $B$ ist eine Vorschrift, die *jedem* Element $x$ aus $A$ *genau ein* Element $y$ aus $B$ zuordnet. Man schreibt $f : A \to B$ und $y = f(x)$. Die Menge $A$ heißt **Definitionsmenge** der Funktion, die Menge $B$ heißt **Zielmenge**. In diesem Kapitel sind $A$ und $B$ Mengen reeller Zahlen. Wir betrachten also reellwertige Funktionen einer reellen Variablen. Dabei ist $x$ die unabhängige und $y$ die abhängige Variable.

So ist beispielsweise die Regel $f(x) = 2x - 1$, von $\mathbb{R}$ bis $\mathbb{R}$, der Punkt $3$ bis $f(3) = 2 \cdot 3 - 1 = 5$ und der Punkt $-2$ bis $f(-2) = -5$ zu kartieren. Die Regel, die jeder reellen Zahl $x$ die Zahlen $y$ zuweist, so dass $y^2 = x$ *nicht* eine Funktion ist, weil sie $x = 4$ zwei Zahlen, $2$ und $-2$, zuweist.
:::

:::definizione{#immagine titolo="Bild und Bild insgesamt"}
Sowohl $f : A \to B$. Die Zahl $f(x)$ wird als das **Bild** von $x$ bezeichnet. Wenn $y = f(x)$, die Zahl $x$ wird ein *preimage* von $y$. Der Satz aller Bilder
$$
f(A) = \{ f(x) \mid x \in A \}
$$
Es wird **Bild** von $f$ genannt und ist in der Codominium enthalten.

Für $f : \mathbb{R} \to \mathbb{R}$ mit $f(x) = x^2$, das Bild von $-3$ ist $9$, und die Zahl $9$ hat zwei Vorbilder, $3$ und $-3$. Der Bereich ist $[0, +\infty)$, weil ein Quadrat immer größer oder gleich $0$ ist und jede Zahl $y \geq 0$ das Quadrat von $\sqrt{y}$ ist. Die Zahl $-1$ gehört zur Codomain $\mathbb{R}$ und hat keine Vorbilder, so dass in diesem Fall der Bereich eine richtige Teilmenge der Codomain ist.
:::

:::definizione{#grafico-funzione titolo="Graph einer Funktion"}
Die **graph** einer Funktion $f$ mit Definitionsmenge $A$ ist die Anzahl der Punkte in der kartesischen Ebene mit Koordinaten $\big( x, f(x) \big)$, wo $x$ zu $A$ gehört. Ein Punkt $P(x_0, y_0)$ gehört zum Diagramm, wenn * nur wenn* $x_0$ zur Definitionsmenge und $y_0 = f(x_0)$ gehört. Für $f(x) = x^2 - 3$ liegt den Punkt $(2, 1)$ auf dem Schaubild, weil $2^2 - 3 = 1$, während den Punkt $(1, 1)$ nicht auf $1^2 - 3 = -2$ zurückgeht.

A alle $x$ Definitionsmenge entspricht nur einem Wert $f(x)$, dann trifft eine vertikale Gerade auf das Diagramm einer Funktion in *mehr als* Ein Punkt. Diese Eigenschaft lässt uns aus einer Zeichnung sagen, ob eine Kurve der Graph einer Funktion ist. Die Parabel $x = y^2$ entspricht der Geraden $x = 4$ an den beiden Punkten $(4, 2)$ und $(4, -2)$, also ist sie nicht die Grafik einer Funktion $y = f(x)$. Der Teil der Parabel mit $y \geq 0$, dessen Gleichung $y = \sqrt{x}$ ist, ist der Graph einer Funktion.

::grafico{f="sqrt(x)" curve="t^2,t,-3,3" segmenti="4,-3,4,3" punti="4,2,pieno;4,-2,pieno" xmin=-2 xmax=8 ymin=-3 ymax=3 uguale=1 legenda="y = \sqrt{x};x = y^2" titolo="Die Gerade $x = 4$ trifft die Parabel $x = y^2$ in zwei Punkten. Die Parabel ist daher kein Funktionsgraph. Den Graphen von $y = \sqrt{x}$ trifft die Gerade nur einmal"}

:::

:::definizione{#classificazione titolo="Algebra- und Transzendentenfunktionen"}
Eine Funktion, die mit einer Formel gegeben wird, wird **algebraisch** genannt, wenn in der Formel die Variable $x$ nur in Addition, Subtraktion, Multiplikation, Division, Potenzen mit ganzem Exponent und Wurzelauszug erscheint. Algebraische Funktionen fallen in drei Typen.

- Polynomische Funktionen, auch als integrale rationale Funktionen bezeichnet, wenn $x$ weder in einem Nenner noch unter einem radikalen Vorzeichen erscheint, wie in $y = x^3 - 2x + 1$.
- Rationale Funktionen mit einem variablen Nenner, wenn $x$ im Nenner erscheint und nicht unter einem radikalen Vorzeichen, wie in $y = \dfrac{x + 1}{x^2 - 4}$.
- Wurzelterme Funktionen, wenn $x$ unter einem radikalen Vorzeichen erscheint, wie in $y = \sqrt{x - 1}$ oder $y = \sqrt[3]{x^2 + x}$.

Eine Funktion, die nicht algebraisch ist, wird **transzendent** genannt. Transzendentale Funktionen umfassen Exponentialfunktionen wie $y = 2^{x}$, logarithmische Funktionen wie $y = \ln(x + 1)$, trigonometrische Funktionen wie $y = \sin x$ und Funktionen, die sie betreffen, wie $y = x\,e^{x}$. Die Art der Funktion gibt an, welche Bedingungen für die Suche nach ihrer Definitionsmenge vorgeschrieben werden müssen.
:::

## Bestimmung der Definitionsmenge

:::definizione{#dominio titolo="Maximaler Definitionsbereich"}
Wenn eine Funktion nur durch ihre Formel $y = f(x)$ gegeben wird, ist ihre Definitionsmenge der Satz der reellen Zahlen $x$, für die die Formel eine reelle Zahl ergibt. Dieser Satz wird als **maximale Definitionsmenge** oder Definitionsdomäne bezeichnet und wird durch $D$ bezeichnet. Die Bedingungen sind wie folgt.

- Jeder Nenner muss sich von $0$ unterscheiden.
- Der Radikand einer Gleichindexwurzel muss größer oder gleich $0$ sein. Odd-Index-Wurzeln setzen keine Einschränkungen auf.
- Das Argument eines Logarithmus muss größer als $0$ sein.
- In einer Potenz $\big( f(x) \big)^{g(x)}$, deren Exponent von $x$ abhängt, muss die Basis größer als $0$ sein.
- Das Argument von $\tan x$ unterscheidet sich von $\dfrac{\pi}{2} + k\pi$, mit $k$ Ganzen; das Argument von $\arcsin x$ und $\arccos x$ liegt zwischen $-1$ und $1$.

Polynome, Exponentialfunktionen mit einer positiven konstanten Basis, Sinus, Kosinus und Arkustangens sind für jeden reellen $x$ definiert. Wenn es mehrere Bedingungen gibt, müssen sie alle gleichzeitig halten, also lösen wir ein System und die Definitionsmenge ist die Schnittstelle der Lösungsmengen. $y = \dfrac{1}{x - 2}$ hat beispielsweise Definitionsmenge $D = \mathbb{R} \setminus \{2\}$, und $y = \sqrt{6 - 2x}$ hat Definitionsmenge $D = (-\infty, 3]$, weil $6 - 2x \geq 0$ $x \leq 3$ entspricht.
:::

:::esempio{titolo="Dominanz einer irrationalen Funktion"}
Für $f(x) = \dfrac{\sqrt{x + 3}}{x^2 - 1}$ benötigt die Quadratwurzel $x + 3 \geq 0$ und der Nenner $x^2 - 1 \neq 0$. Beide Bedingungen müssen eingehalten werden, also lösen wir das System
$$
\begin{cases}
x + 3 \geq 0 \\[4pt]
x^2 - 1 \neq 0
\end{cases}
\iff
\begin{cases}
x \geq -3 \\[4pt]
x \neq -1, \quad x \neq 1 .
\end{cases}
$$
Die Definitionsmenge ist daher $D = [-3, -1) \cup (-1, 1) \cup (1, +\infty)$. Der Punkt $-3$ gehört zur Definitionsmenge, weil $f(-3) = \dfrac{\sqrt{0}}{8} = 0$ davon betroffen ist.
:::

:::esempio{titolo="Definitionsmenge einer logarithmischen Funktion"}
Für $f(x) = \ln \dfrac{x - 1}{x + 2}$ muss das Argument des Logarithmus positiv sein, so dass wir die rationale Ungleichung $\dfrac{x - 1}{x + 2} > 0$ lösen. Der Zähler ist für $x > 1$ positiv und der Nenner für $x > -2$ positiv. Ein Bruch ist positiv, wenn Zähler und Nenner das gleiche Vorzeichen haben, und das passiert bei $x < -2$ und $x > 1$. Die Definitionsmenge ist daher $D = (-\infty, -2) \cup (1, +\infty)$. Der Punkt $-2$ ist auch ausgeschlossen, weil sie den Nenner Null macht.
:::

:::attenzione
Die Gesetze der Logarithmen halten nur, wenn die Argumente positiv sind, so dass die Anwendung dieser Gesetze auf eine Formel kann ein mit einem anderen Bereich produzieren. Die Funktion $f(x) = \ln \left( x^2 \right)$ hat Definitionsmenge $\mathbb{R} \setminus \{0\}$, weil $x^2 > 0$ für jeden $x \neq 0$, während die Funktion $g(x) = 2 \ln x$ Definitionsmenge $(0, +\infty)$ hat. Zum Beispiel $f(-1) = \ln 1 = 0$, während $g(-1)$ nicht ** existieren. Die beiden Funktionen sind daher unterschiedlich, obwohl $\ln \left( x^2 \right) = 2 \ln x$ für alle $x > 0$ Personen.
:::

## Vorzeichen und Achsenschnittpunkte

:::definizione{#segno-intersezioni titolo="Nullen, Vorzeichen und Schnitte mit Achsen"}
Sowohl $f$ als auch eine Funktion mit Definitionsmenge $D$. Eine Zahl $x_0$ von $D$ Ja **Null** von $f$ wenn $f(x_0) = 0$. Nullen sind die Abszissen der Punkte, an denen das Diagramm die Achse $x$ schneidet, und sie sind durch die Lösung der Gleichung $f(x) = 0$ zu finden. Wenn $0$ $D$ beträgt, schneidet das Diagramm die Achse $y$ in $\big( 0, f(0) \big)$ und nur in diesem, weil $x = 0$ nur einen Wert hat.

Um das **Vorzeichen** von $f$ zu untersuchen, finden wir die Werte von $x$ in $D$, für die $f(x) > 0$, was bedeutet, dass der Graph über der $x$-Achse liegt, und jene, für die $f(x) < 0$, was bedeutet, dass der Graph unter der $x$-Achse liegt. Für $f(x) = x^2 - 4$ sind die Nullstellen $-2$ und $2$ und der Graph entspricht der $y$-Achse bei Punkt $(0, -4)$. Die Parabel öffnet sich nach oben, so dass die Funktion positiv für $x < -2$ und für $x > 2$ und negativ für $-2 < x < 2$ ist.
:::

:::esempio{titolo="Vorzeichen einer rationalen Funktion"}
Betrachten wir die Funktion $f(x) = \dfrac{x^2 - x - 2}{x - 3}$, deren Definitionsmenge $D = \mathbb{R} \setminus \{3\}$ ist. Die Zählerfaktoren sind $(x + 1)(x - 2)$, also sind die Nullstellen $-1$ und $2$, und der Graph entspricht der $x$-Achse bei $(-1, 0)$ und $(2, 0)$. Da $f(0) = \dfrac{-2}{-3} = \dfrac{2}{3}$ entspricht das Diagramm der $y$-Achse bei $\left( 0, \dfrac{2}{3} \right)$.

Das Vorzeichen der Bruch folgt den in der Tabelle aufgeführten Vorzeichen der drei Faktoren. In jedem Intervall ist das Vorzeichen $f$ das Produkt der Vorzeichen in dieser Spalte.

| | $x < -1$ | $-1 < x < 2$ | $2 < x < 3$ | $x > 3$ |
| --- | --- | --- | --- | --- |
| $x + 1$ | $-$ | $+$ | $+$ | $+$ |
| $x - 2$ | $-$ | $-$ | $+$ | $+$ |
| $x - 3$ | $-$ | $-$ | $-$ | $+$ |
| $f(x)$ | $-$ | $+$ | $-$ | $+$ |

Die Funktion ist daher positiv für $-1 < x < 2$ und $x > 3$ und negativ für $x < -1$ und $2 < x < 3$. In der Grafik trennt die Zeile $x = 3$ zwei Teile der Kurve, da die Zahl $3$ nicht zur Definitionsmenge gehört.

::grafico{f="(x^2-x-2)/(x-3)" punti="-1,0,pieno;2,0,pieno;0,0.667,pieno" asintoti="x=3" xmin=-4 xmax=8 ymin=-12 ymax=18 titolo="Der Graph von $f(x) = \dfrac{x^2 - x - 2}{x - 3}$ liegt über der $x$-Achse für $-1 < x < 2$ und für $x > 3$ und unter der $x$-Achse in den übrigen Intervallen des Definitionsbereichs"}

:::

## Gerade, ungerade und periodische Funktionen

:::definizione{#funzioni-pari-dispari titolo="Gerade und ungerade Funktionen"}
Sowohl $f$ eine Funktion, deren Definitionsmenge $D$ symmetrisch ist als $0$, dh, dass $-x$ gehört $D$ für jede $x$ von $D$. Die Funktion wird aufgerufen

- **sogar** wenn $f(-x) = f(x)$ für alle $x$ im Jahr $D$,
- **Gerade** wenn $f(-x) = -f(x)$ für jeden $x$ $D$.

Die Grafik einer geraden Funktion ist symmetrisch um die $y$-Achse, weil sie immer dann, wenn sie die $(x, y)$ enthält, auch die $(-x, y)$ enthält. Das Diagramm einer ungeraden Funktion ist symmetrisch um den Ursprung, weil, wenn es der Punkt $(x, y)$ enthält, es auch der Punkt $(-x, -y)$ enthält. Die Funktionen $x^2$, $x^4$, $|x|$ und $\cos x$ sind gleich, und $x$, $x^3$, $\dfrac{1}{x}$ und $\sin x$ sind seltsam. Eine ungerade Funktion, die bei $0$ definiert ist, nimmt den Wert $0$ bei $0$, weil $f(0) = -f(0)$. Wenn eine Funktion gleich oder ungerade ist, genügt es, sie für $x \geq 0$ zu studieren und den Rest des Graphen durch Symmetrie zu erhalten.
:::

:::esempio{titolo="Eine gleiche oder ungerade Funktion erkennen"}
- Die Funktion $f(x) = x^3 - 4x$ ist auf $\mathbb{R}$ und $f(-x) = (-x)^3 - 4\,(-x) = -x^3 + 4x = -f(x)$ definiert. $f$ ist daher **ungerade**.
- Die Funktion $g(x) = \dfrac{x^2}{x^2 + 1}$ ist auf $\mathbb{R}$ und $g(-x) = \dfrac{(-x)^2}{(-x)^2 + 1} = \dfrac{x^2}{x^2 + 1} = g(x)$ definiert. $g$ ist also gleich.
- Für die Funktion $h(x) = x^2 + x$ haben wir $h(1) = 2$ und $h(-1) = 0$. Da $h(-1) \neq h(1)$ ist die Funktion nicht mehr einmal, und seit $h(-1) \neq -h(1)$ ist sie auch nicht mehr seltsam.
:::

:::attenzione
Eine Funktion, die $0$ in $0$ wert ist, kann nicht ungerade sein. Für $f(x) = x^2 - 2x$ haben wir $f(0) = 0$, aber $f(1) = -1$ und $f(-1) = 3$. Da $f(-1) \neq -f(1)$ ist die Funktion *nicht* ungerade.
:::

:::definizione{#funzioni-periodiche titolo="Regelmäßige Funktionen"}
Eine Funktion $f$ mit Definitionsmenge $D$ wird **periodisch** genannt, wenn es eine $T > 0$-Nummer gibt, die für $x$ von $D$ $x + T$ auch $D$ und
$$
f(x + T) = f(x) .
$$
Die kleinste Zahl $T > 0$ mit dieser Eigenschaft wird **Zeit** der Funktion genannt. Der Graph einer periodischen Funktion wiederholt sich über Intervalle der Länge $T$, so dass es ausreicht, um es auf ein Intervall wie $[0, T]$ zu zeichnen und dann zu wiederholen. Die Funktionen $\sin x$ und $\cos x$ haben Periode $2\pi$, und die Funktion $\tan x$ hat Periode $\pi$.

Ein weiteres Beispiel ist die Funktion *fraktional part* $y = x - [x]$, wo $[x]$ der ganze Teil von $x$ ist, d.h. die größte ganze Zahl kleiner oder gleich $x$. Zum Beispiel $[2{,}7] = 2$ und $[-0{,}5] = -1$, so ist die Mantel $0{,}7$ in $2{,}7$ und $0{,}5$ in $-0{,}5$ wert. Diese Funktion hat die Periode $1$.

::grafico{linee="-3,0 -2,1;-2,0 -1,1;-1,0 0,1;0,0 1,1;1,0 2,1;2,0 3,1" punti="-3,0,pieno;-2,0,pieno;-1,0,pieno;0,0,pieno;1,0,pieno;2,0,pieno;-2,1,vuoto;-1,1,vuoto;0,1,vuoto;1,1,vuoto;2,1,vuoto;3,1,vuoto" xmin=-3 xmax=3 ymin=-1 ymax=2 uguale=1 titolo="Der gebrochene Anteil $y = x - [x]$ ist periodisch mit der Periode $1$. Der Graph zwischen $0$ und $1$ wiederholt sich in jedem Intervall zwischen zwei aufeinanderfolgenden ganzen Zahlen"}

:::

:::teorema{#periodo-sin-kx titolo="Zeit der Trigonometrie mit Argument kx"}
Sowohl $k > 0$. Die Funktionen $\sin (kx)$ und $\cos (kx)$ haben Periode $\dfrac{2\pi}{k}$, und die Funktion $\tan (kx)$ hat Periode $\dfrac{\pi}{k}$. Für Sinus ergibt sich dies aus der Berechnung
$$
\sin \left( k \left( x + \frac{2\pi}{k} \right) \right) = \sin (kx + 2\pi) = \sin (kx) ,
$$
und das gleiche Argument gilt für Kosinus und Tangente. $\sin (3x)$ hat beispielsweise den Zeitraum $\dfrac{2\pi}{3}$ und $\tan \dfrac{x}{2}$ den Zeitraum $\dfrac{\pi}{\frac{1}{2}} = 2\pi$.

Wenn zwei reguläre Funktionen Perioden $T_1$ und $T_2$ haben und eine Zahl $T$ sowohl $T_1$ als auch $T_2$ mehrfach ist, dann erfüllt auch ihre Summe die Gleichheit $f(x + T) = f(x)$. Funktion $y = \sin (2x) + \cos (3x)$ ist die Summe von zwei Funktionen der Perioden $\pi$ und $\dfrac{2\pi}{3}$. Die Zahl $2\pi$ ist $2 \cdot \pi$ und $3 \cdot \dfrac{2\pi}{3}$ und ist das kleinste gemeinsame Vielfache der beiden Zeiträume; in diesem Fall ist $2\pi$ genau der Zeitraum der Summe.
:::

## Monoton wachsende und fallende Funktionen

:::definizione{#funzioni-monotone titolo="Monoton wachsende und fallende Funktionen"}
$f$ werden auf einem Intervall von $I$ definiert. Die Funktion wird aufgerufen

- **Zunahme** auf $I$, wenn wir für alle $x_1$ und $x_2$ in $I$ mit $x_1 < x_2$ $f(x_1) < f(x_2)$ haben,
- **Abschwächung** auf $I$, wenn, für alle $x_1$ und $x_2$ in $I$ mit $x_1 < x_2$, wir $f(x_1) > f(x_2)$ haben.

Eine wachsende Funktion behält somit die Reihenfolge der Zahlen, und eine abnehmende Funktion umgekehrt. In der Grafik, von links nach rechts, steigt eine wachsende Funktion und eine abnehmende Funktion fällt. Wenn die Ungleichungen zwischen den Werten groß sind, $f(x_1) \leq f(x_2)$ oder $f(x_1) \geq f(x_2)$, die Funktion wird als wachsende oder abnehmende *im weiteren Sinne*; um diese zu unterscheiden, wird die Funktion der Definition auch als streng wachsende oder streng abnehmende. Eine zunehmende oder abnehmende Funktion in $I$ wird **Monoton** in $I$ genannt.

$f(x) = 3x - 2$ beispielsweise steigt auf $\mathbb{R}$. Wenn $x_1 < x_2$, multipliziert mit $3$ ergibt $3x_1 < 3x_2$ und subtrahierend $2$ ergibt $f(x_1) < f(x_2)$. Im Kapitel über die Theoreme der Differentialrechnung finden wir die Intervalle, auf denen eine Funktion steigt oder abnimmt vom Vorzeichen ihrer Ableitung.
:::

:::esempio{titolo="Monotonie der gegenseitigen Funktion"}
Die Funktion $f(x) = \dfrac{1}{x}$ nimmt im Intervall $(0, +\infty)$ ab. $0 < x_1 < x_2$ werden. Dann gilt
$$
f(x_1) - f(x_2) = \frac{1}{x_1} - \frac{1}{x_2} = \frac{x_2 - x_1}{x_1\,x_2} > 0 ,
$$
weil der Zähler und Nenner positiv sind. Also gilt $f(x_1) > f(x_2)$. Die gleiche Berechnung zeigt, dass $f$ auch auf $(-\infty, 0)$ rückläufig ist, weil für $x_1 < x_2 < 0$ das Produkt $x_1\,x_2$ noch positiv ist.
:::

:::attenzione
Eine degressive Funktion in zwei getrennten Intervallen kann in ihrer Verbindung nicht monoton fallend sein. Die Funktion $\dfrac{1}{x}$ nimmt auf $(-\infty, 0)$ und auf $(0, +\infty)$ ab, aber $-1 < 1$ und $f(-1) = -1 < 1 = f(1)$. $\dfrac{1}{x}$ ist daher auf seiner Definitionsmenge $\mathbb{R} \setminus \{0\}$ nicht ** rückläufig.
:::

## Injektive, surjektive und bijektive Funktionen

:::definizione{#iniettiva-suriettiva titolo="Injektive, surjektive und bijektive Funktionen"}
Sowohl $f : A \to B$.

- $f$ ist **injektiv**, wenn verschiedene Elemente von $A$ unterschiedliche Bilder haben, das heißt, wenn $x_1 \neq x_2$ $f(x_1) \neq f(x_2)$ impliziert. Entsprechend hat jedes Element von $B$ * höchstens* ein Vorbild.
- $f$ ist **Suriektive** wenn jedes Element $B$ ha *mindestens* ein Gegenbild, d.h. wenn das Bild-Set mit dem Kodominium übereinstimmt.
- $f$ ist **bijektiv**, oder eine Eins-zu-eins-Korrespondenz, wenn es sowohl injektive als auch kursiv ist, d.h. wenn jedes Element von $B$ eins hat *genaues* Vorbild.

In Bezug auf die Grafik ist $f$ injektiv, wenn jede horizontale Gerade $y = k$, mit $k$ in $B$, entspricht dem Diagramm höchstens einmal, und es ist kursiv, wenn jede solche Linie mindestens einmal erfüllt. Die Funktion $f : \mathbb{R} \to \mathbb{R}$ mit $f(x) = x^2$ ist nicht injektive, weil $f(-2) = f(2) = 4$, und es ist nicht kursiv, weil die Zahl $-1$ ist nicht das Quadrat einer reellen Zahl. Die gleiche Formel, mit Definitionsmenge und Codomain gleich $[0, +\infty)$, definiert eine bijektive Funktion. Die drei Eigenschaften hängen daher von der Wahl von Definitionsmenge und Codomain ab und helfen zu bestimmen, ob eine Funktion eine inverse hat.

::grafico{f="x^2;4" punti="-2,4,pieno;2,4,pieno" xmin=-4 xmax=4 ymin=-2 ymax=8 legenda="y = x^2;y = 4" titolo="Die Gerade $y = 4$ trifft den Graphen von $y = x^2$ zweimal. Somit ist $x^2$ auf $\mathbb{R}$ nicht injektiv. Die Geraden $y = k$ mit $k < 0$ treffen ihn nicht"}

:::

:::teorema{#monotona-iniettiva titolo="Monotone Funktionen sind inspiziert"}
Wenn $f$ in einem Bereich von $I$, steigt oder abnimmt, dann wird $f$ in $I$ injiziert. Wenn nämlich eine der beiden Zahlen $x_1 \neq x_2$ weniger als die andere ist, z. B. $x_1 < x_2$. Wenn $f$ wächst, dann ist es $f(x_1) < f(x_2)$, und wenn es abnimmt, ist $f(x_1) > f(x_2)$; in beiden Fällen $f(x_1) \neq f(x_2)$.

Der Satz lässt uns die Injektivität ohne Lösung von Gleichungen. $y = x^3$ und $y = 2^{x}$ zum Beispiel nehmen auf $\mathbb{R}$ zu, so dass sie auf $\mathbb{R}$ injektiv sind.
:::

:::attenzione
Eine injektive Funktion muss nicht monoton sein. Die Funktion $\dfrac{1}{x}$ ist injektive auf seiner Definitionsmenge, weil $\dfrac{1}{x_1} = \dfrac{1}{x_2}$ impliziert $x_1 = x_2$, aber es ist *nicht* Monoton auf $\mathbb{R} \setminus \{0\}$. Es geht nicht zurück, weil $-1 < 1$ und $f(-1) = -1 < 1 = f(1)$, und es steigt nicht, weil $1 < 2$ und $f(1) = 1 > \dfrac{1}{2} = f(2)$.
:::

## Umkehrfunktion und verkettete Funktion

:::definizione{#funzione-inversa titolo="Umkehrfunktion"}
$f : A \to B$ sei bijektiv. Dann hat jede $y$ in $B$ genau ein Vorbild $x$ in $A$. Die **inverse Funktion** von $f$ ist die Funktion $f^{-1} : B \to A$, die jedem $y$ in $B$ sein Vorbild zuweist:
$$
f^{-1}(y) = x \iff f(x) = y .
$$
Um eine Formel für $f^{-1}$ zu finden, lösen Sie die Gleichung $y = f(x)$ für $x$, dann tauschen Sie die beiden Buchstaben so, dass die unabhängige Variable wieder $x$ genannt wird. Für $f(x) = 2x + 6$, von $\mathbb{R}$ bis $\mathbb{R}$, ergibt die Gleichung $y = 2x + 6$ $x = \dfrac{y - 6}{2}$, also
$$
f^{-1}(x) = \frac{x - 6}{2} .
$$
Zur Kontrolle, $f(1) = 8$ und $f^{-1}(8) = \dfrac{8 - 6}{2} = 1$. $f$ und dann $f^{-1}$ geben immer die ursprüngliche Nummer zurück.
:::

:::attenzione
Das Symbol $f^{-1}$ bezeichnet die inverse Funktion, die sich von der reziproken $\dfrac{1}{f(x)}$ unterscheidet. Für $f(x) = 2x + 6$ ist es $f^{-1}(8) = 1$, während $\dfrac{1}{f(8)} = \dfrac{1}{22}$.
:::

:::teorema{#grafico-inversa titolo="Diagramm der Umkehrfunktion"}
Der Graph von $f^{-1}$ ist die Reflexion des Graphen von $f$ über die Linie, die den ersten und dritten Quadranten, nämlich $y = x$, aufwiegt. Der Punkt $(a, b)$ liegt nämlich auf dem Schaubild von $f$, wenn und nur wenn $f(a) = b$, oder äquivalent, wenn und nur wenn $f^{-1}(b) = a$, was bedeutet, dass den Punkt $(b, a)$ auf dem Schaubild von $f^{-1}$ liegt. Die Punkte $(a, b)$ und $(b, a)$ sind Reflexionen über die Gerade $y = x$.

Die Funktion $f(x) = x^2$ mit Definitionsmenge und Codomain $[0, +\infty)$ ist bijektiv, und die Gleichung $y = x^2$ mit $x \geq 0$ gibt $x = \sqrt{y}$. Also gilt $f^{-1}(x) = \sqrt{x}$. Der Punkt $(2, 4)$ ist auf dem Schaubild von $x^2$ und den Punkt $(4, 2)$ auf dem Schaubild von $\sqrt{x}$.

::grafico{f="x^2+0*sqrt(x);sqrt(x)" punti="2,4,pieno;4,2,pieno" segmenti="-1,-1,5,5;2,4,4,2" xmin=-1 xmax=5 ymin=-1 ymax=5 uguale=1 legenda="y = x^2 \text{ mit } x \geq 0;y = \sqrt{x}" titolo="Die Graphen von $y = x^2$ mit $x \geq 0$ und der Umkehrfunktion $y = \sqrt{x}$ liegen symmetrisch zur Geraden $y = x$. Die Punkte $(2, 4)$ und $(4, 2)$ entsprechen einander bei der Spiegelung"}

:::

:::osservazione{#restrizione titolo="Gegen eine Beschränkung"}
Eine nicht-injizierende Funktion hat nicht umgekehrt, aber ihre Beschränkung auf einen Bereich, in dem sie eintönig ist, ist für der Satz auf monotonen Funktionen injiziert. Die Beschränkung der Codomain auf den Bereich ergibt auch eine bijektive Funktion, die eine umgekehrte hat.

- $y = x^2$ auf $[0, +\infty)$ beschränkt hat inverse $y = \sqrt{x}$.
- $y = \sin x$ auf $\left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$ beschränkt, mit Codomain $[-1, 1]$, hat inverse $y = \arcsin x$. $\arcsin \dfrac{1}{2} = \dfrac{\pi}{6}$, weil $\sin \dfrac{\pi}{6} = \dfrac{1}{2}$ und $\dfrac{\pi}{6}$ zum Intervall gehören.
- $y = \tan x$ auf $\left( -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right)$ beschränkt hat inverse $y = \arctan x$, definiert auf $\mathbb{R}$.
:::

:::definizione{#funzione-composta titolo="Verkettete Funktion"}
$f$ und $g$ sollen zwei Funktionen sein. Die **Kompositfunktion** $f \circ g$, gelesen "$f$ zusammengesetzt mit $g$", wird durch die Anwendung zuerst $g$ und dann $f$ erhalten:
$$
(f \circ g)(x) = f\big( g(x) \big) .
$$
Die Funktion $g$ wird die innere Funktion und $f$ die äußere Funktion genannt. Die Definitionsmenge von $f \circ g$ besteht aus den Zahlen $x$ in der Definitionsmenge von $g$, für die $g(x)$ zur Definitionsmenge von $f$ gehört.

Für $f(x) = \sqrt{x}$ und $g(x) = x - 1$ es gilt $(f \circ g)(x) = \sqrt{x - 1}$, mit Definitionsmenge $[1, +\infty)$, und $(g \circ f)(x) = \sqrt{x} - 1$, mit Definitionsmenge $[0, +\infty)$. Die beiden zusammengesetzten sind unterschiedlich, so dass die Reihenfolge, in der die Funktionen bestehen, das Ergebnis ändert. Eine Funktion wie $y = \ln \left( x^2 + 1 \right)$ wird als $g(x) = x^2 + 1$ und $f(x) = \ln x$; diese Aufgliederung dient zur Berechnung der Ableitung, wie im Thema der Ableitungen zu sehen ist.
:::

## Graphen elementarer Funktionen

:::definizione{#potenze-radici titolo="Potenzen und Wurzeln"}
$n$ sei eine natürliche Zahl mit $n \geq 2$. Die Potenz der Funktion $y = x^n$ ist auf $\mathbb{R}$ definiert und ihr Graph durchläuft $(0, 0)$ und $(1, 1)$.

- Wenn $n$ gleich ist, ist die Funktion gleich, sinkt auf $(-\infty, 0]$ und steigt auf $[0, +\infty)$ und hat einen Bereich $[0, +\infty)$. Sein Graph geht durch $(-1, 1)$.
- Wenn $n$ seltsam ist, ist die Funktion seltsam, steigt auf $\mathbb{R}$ und hat einen Bereich $\mathbb{R}$. Sein Graph geht durch $(-1, -1)$.

Für $0 < x < 1$, die Potenzen verringern, wenn der Exponent steigt, und für $x > 1$ erhöhen sie. Zum Beispiel $0{,}5^2 = 0{,}25$ und $0{,}5^3 = 0{,}125$, während $2^2 = 4$ und $2^3 = 8$.

Die Funktion **road** $y = \sqrt[n]{x}$ ist die umgekehrte Potenz $x^n$. Wenn $n$ gleich ist, wird die Wurzel in $[0, +\infty)$ definiert und ist die umgekehrte $x^n$ beschränkt auf $[0, +\infty)$; wenn $n$ ungerade ist, wird die Wurzel auf $\mathbb{R}$ definiert. Zum Beispiel $\sqrt[3]{-8} = -2$, weil $(-2)^3 = -8$. Funktion $y = \dfrac{1}{x}$ hat Definitionsmenge $\mathbb{R} \setminus \{0\}$ und sein Diagramm ist eine gleichseitige Hyperbole mit Mittelpunkt in der Herkunft.

::grafico{f="x^2;x^3" punti="1,1,pieno;-1,1,pieno;-1,-1,pieno;0,0,pieno" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="y = x^2;y = x^3" titolo="Graphen der geraden Funktion $y = x^2$ und der ungeraden Funktion $y = x^3$. Zwischen $0$ und $1$ ist die dritte Potenz kleiner als das Quadrat, oberhalb von $1$ ist sie größer"}

:::

:::definizione{#esponenziali-logaritmi titolo="Exponentielle und logarithmische Funktionen"}
Sowohl $a > 0$ mit $a \neq 1$. Die Funktion **exponentiell** $y = a^{x}$ ist auf $\mathbb{R}$, hat $(0, +\infty)$ Bildsatz und seine Grafik geht durch $(0, 1)$ und $(1, a)$. Sie nimmt zu, wenn $a > 1$ und wenn $0 < a < 1$ abnehmen.

Die **logarithmische** Funktion $y = \log_a x$ ist die Umkehrung der exponentiellen Funktion mit Basis $a$. Es ist definiert auf $(0, +\infty)$, hat einen Bereich $\mathbb{R}$, und seine Grafik geht durch $(1, 0)$ und $(a, 1)$. Sie nimmt zu, wenn $a > 1$ und wenn $0 < a < 1$ abnehmen. Durch der Satz auf dem Graphen einer inversen Funktion sind die Graphen von $a^{x}$ und $\log_a x$ Reflexionen von einander über $y = x$. Die am häufigsten verwendete Basis ist die Zahl $e \approx 2{,}718$, und der Logarithmus zur Basis $e$ wird mit $\ln x$ angegeben.

Zum Beispiel $2^{3} = 8$ und $2^{-1} = \dfrac{1}{2}$, also $\log_2 8 = 3$ und $\log_2 \dfrac{1}{2} = -1$.

::grafico{f="2^x;log(x)/log(2)" punti="0,1,pieno;1,2,pieno;1,0,pieno;2,1,pieno" segmenti="-3,-3,5,5" xmin=-3 xmax=5 ymin=-3 ymax=5 uguale=1 legenda="y = 2^{x};y = \log_2 x" titolo="Die Graphen von $y = 2^{x}$ und $y = \log_2 x$ liegen symmetrisch zur Geraden $y = x$. Dem Punkt $(1, 2)$ des ersten entspricht der Punkt $(2, 1)$ des zweiten"}

:::

:::definizione{#funzioni-goniometriche titolo="Trigonometrische Funktionen"}
Mit $x$ in Radianten gemessenen Funktionen sind die Funktionen $y = \sin x$ und $y = \cos x$ auf $\mathbb{R}$ definiert und haben einen Bereich $[-1, 1]$ und einen Zeitraum $2\pi$. Der Sinus ist ungerade und verschwindet bei $x = k\pi$, und der Kosinus ist gleich und verschwindet bei $x = \dfrac{\pi}{2} + k\pi$, wo $k$ eine ganze Zahl ist.

Die Funktion $y = \tan x$ ist für $x \neq \dfrac{\pi}{2} + k\pi$ definiert, hat einen Bereich $\mathbb{R}$ und Periode $\pi$, ist ungerade und verschwindet bei $x = k\pi$. Zum Beispiel $\sin \dfrac{\pi}{6} = \dfrac{1}{2}$, $\cos \pi = -1$ und $\tan \dfrac{\pi}{4} = 1$.

Für jeden $x$ haben wir $\cos x = \sin \left( x + \dfrac{\pi}{2} \right)$, so dass der Kosinusgraph durch Verschiebung des Sinusgraphen $\dfrac{\pi}{2}$ nach links erhalten wird.

::grafico{f="sin(x);cos(x)" punti="0,0,pieno;1.571,1,pieno;0,1,pieno" xmin=-8 xmax=8 ymin=-2 ymax=2 legenda="y = \sin x;y = \cos x" titolo="Die Graphen von $y = \sin x$ und $y = \cos x$ haben die Periode $2\pi$. Dem Sinusmaximum bei $x = \dfrac{\pi}{2}$ entspricht das Kosinusmaximum bei $x = 0$"}

:::

## Geometrische Transformationen von Graphen

:::teorema{#traslazioni titolo="Translations"}
$y = f(x)$ sei eine Funktion, und $a$ und $b$ seien reelle Zahlen.

- Die Grafik von $y = f(x - a)$ wird durch Verschiebung des Diagramms von $f$ horizontal durch $a$, nach rechts, wenn $a > 0$ und nach links, wenn $a < 0$.
- Die Grafik von $y = f(x) + b$ wird durch Verschiebung des Diagramms von $f$ vertikal durch $b$, nach oben, wenn $b > 0$ und nach unten, wenn $b < 0$.

Für die erste Regel, wenn den Punkt $(x_0, y_0)$ auf dem Graphen von $f$ liegt, dann liegt den Punkt $(x_0 + a, y_0)$ auf dem Graphen von $f(x - a)$, weil $f\big( (x_0 + a) - a \big) = f(x_0) = y_0$. Für die zweite Regel einfach $b$ zu jeder vertikalen Koordinaten hinzufügen.

Zum Beispiel, das Ausfüllen des Quadrats gibt $y = x^2 - 4x + 5 = (x - 2)^2 + 1$. Der Graph ist daher die Parabel $y = x^2$ verschoben $2$ nach rechts und $1$ nach oben, und sein Scheitel ist der Punkt $(2, 1)$.

::grafico{f="x^2;(x-2)^2+1" punti="0,0,pieno;2,1,pieno,V" vettori="0,0,2,1" xmin=-3 xmax=5 ymin=-1 ymax=7 legenda="y = x^2;y = (x - 2)^2 + 1" titolo="Die Parabel $y = (x - 2)^2 + 1$ entsteht aus $y = x^2$ durch die Verschiebung, die den Ursprung auf den Scheitelpunkt $V(2, 1)$ abbildet"}

:::

:::attenzione
Im horizontalen Translation ist das Vorzeichen innerhalb des Arguments dem Vers der Verschiebung entgegengesetzt. Das Diagramm von $y = \sqrt{x + 3}$ ist das von $\sqrt{x}$ transliert $3$ in *links*, weil $x + 3 = x - (-3)$; seine Definitionsmenge ist $[-3, +\infty)$ und das Diagramm beginnt mit $(-3, 0)$.
:::

:::teorema{#simmetrie titolo="Symmetrien gegenüber Achsen und Ursprung"}
$y = f(x)$ soll eine Funktion sein.

- Der Graph von $y = f(-x)$ ist die Reflexion des Graphen von $f$ in der $y$-Achse.
- Der Graph von $y = -f(x)$ ist die Reflexion des Graphen von $f$ in der $x$-Achse.
- Der Graph von $y = -f(-x)$ ist die Reflexion des Graphen von $f$ durch den Ursprung.

Wenn nämlich $(x_0, y_0)$ zum Diagramm von $f$ gehört, gehören die Punkte $(-x_0, y_0)$, $(x_0, -y_0)$ bzw. $(-x_0, -y_0)$ zu den drei Diagrammen. Zum Beispiel $y = 2^{-x} = \left( \dfrac{1}{2} \right)^{x}$ hat für Diagramm die symmetrische von der $2^{x}$ zur Achse $y$; Punkt $(1, 2)$ des Diagramms von $2^{x}$ entspricht dem Punkt $(-1, 2)$, weil $2^{-(-1)} = 2$. Die Grafik von $y = -\ln x$ ist die symmetrische von der $\ln x$ zur Achse $x$.
:::

:::teorema{#dilatazioni titolo="Verlängerungen"}
$y = f(x)$ sei eine Funktion und $k > 0$.

- Der Graph von $y = k\,f(x)$ wird durch Multiplikation mit $k$ der vertikalen Koordinaten der Punkte auf dem Graph von $f$ erhalten. Für $k > 1$ ergibt sich eine vertikale Dehnung und für $0 < k < 1$ eine vertikale Kompression.
- Das Diagramm von $y = f(kx)$ wird durch $k$ geteilt durch die Axzisse der Punkte des Diagramms von $f$. Für $k > 1$ ergibt sich eine horizontale Kompression und für $0 < k < 1$ eine horizontale Dehnung.

Die zweite Regel folgt, weil, wenn $(x_0, y_0)$ liegt auf dem Graphen von $f$, dann $f\left( k \cdot \dfrac{x_0}{k} \right) = f(x_0) = y_0$, so liegt der Punkt $\left( \dfrac{x_0}{k}, y_0 \right)$ auf dem Graphen von $f(kx)$. $y = 3 \sin x$ hat beispielsweise einen Bereich $[-3, 3]$ und $2\pi$, $y = \sin (2x)$ einen Bereich $[-1, 1]$ und $\pi$. Das Maximum von $\sin x$ bei $x = \dfrac{\pi}{2}$ wird für $\sin (2x)$, ein Maximum bei $x = \dfrac{\pi}{4}$.

::grafico{f="sin(x);sin(2*x)" punti="1.571,1,pieno;0.785,1,pieno" xmin=-1 xmax=7 ymin=-2 ymax=2 legenda="y = \sin x;y = \sin (2x)" titolo="Der Graph von $y = \sin (2x)$ entsteht aus dem von $y = \sin x$ durch Halbieren der Abszissen. Die Periode ändert sich von $2\pi$ auf $\pi$"}

:::

:::teorema{#valore-assoluto titolo="Diagramme mit dem Betrag"}
$y = f(x)$ soll eine Funktion sein.

- Die Grafik von $y = |f(x)|$ entspricht dem von $f$, wobei $f(x) \geq 0$; wobei $f(x) < 0$ die symmetrische Abbildung von $f$ gegenüber der Achse $x$ ist. Der Grund ist die Definition des Betrags, weil $|f(x)| = f(x)$ wenn $f(x) \geq 0$ und $|f(x)| = -f(x)$ wenn $f(x) < 0$.
- Das Diagramm von $y = f(|x|)$ stimmt mit dem Diagramm von $f$ für $x \geq 0$ überein. Die Funktion $f(|x|)$ ist sogar weil $|-x| = |x|$, also für $x < 0$ ist der Graph die Reflexion über die $y$-Achse des Teils mit $x \geq 0$.

$f(x) = x^2 - 4x + 3 = (x - 1)(x - 3)$ ist beispielsweise für $1 < x < 3$ negativ und hat seinen Mindestwert $-1$ am Scheitelpunkt $(2, -1)$. Im Diagramm von $y = \left| x^2 - 4x + 3 \right|$ wird der Bogen zwischen $1$ und $3$ durch seine Reflexion über die $x$-Achse ersetzt und der Scheitelpunkt wird zum Punkt $(2, 1)$. Der Graph von $y = x^2 - 4|x| + 3$ stimmt stattdessen mit der Parabel für $x \geq 0$ überein und durch Symmetrie schneidet die $x$-Achse an den vier Punkten mit den horizontalen Koordinaten $-3$, $-1$, $1$ und $3$.

::grafico{f="abs(x^2-4*x+3);x^2-4*x+3" punti="2,1,pieno;2,-1,vuoto;1,0,pieno;3,0,pieno" xmin=-2 xmax=6 ymin=-2 ymax=6 legenda="y = \left| x^2 - 4x + 3 \right|;y = x^2 - 4x + 3" titolo="Der Graph von $y = \left| x^2 - 4x + 3 \right|$ entsteht aus der Parabel, indem man den Bogen zwischen $x = 1$ und $x = 3$ unterhalb der $x$-Achse durch sein Spiegelbild ersetzt"}

:::

:::esempio{titolo="Eine Folge der Veränderungen"}
Um den Graphen von $y = \left| \ln (x - 1) \right|$ zu zeichnen, beginnen Sie mit dem Graphen von $\ln x$.

- Der Graph von $y = \ln (x - 1)$ ist der Graph von $\ln x$ verschoben $1$ nach rechts. Die Definitionsmenge wird $(1, +\infty)$ und die Null verschiebt sich von $x = 1$ auf $x = 2$.
- Die Funktion $\ln (x - 1)$ ist für $1 < x < 2$ negativ, da in diesem Intervall das Argument $x - 1$ zwischen $0$ und $1$ liegt. Im Diagramm von $\left| \ln (x - 1) \right|$ wird der Bogen mit $1 < x < 2$ daher durch seine Reflexion über die $x$-Achse ersetzt.

Die resultierende Funktion ist in ihrer gesamten Definitionsmenge größer oder gleich $0$, verschwindet nur bei $x = 2$ und nimmt zum Beispiel den Wert $\left| \ln \dfrac{1}{2} \right| = \ln 2$ bei $x = \dfrac{3}{2}$ und den Wert $\ln 2$ bei $x = 3$ ebenfalls.

::grafico{f="abs(log(x-1));log(x-1)" punti="2,0,pieno;1.5,0.693,pieno;3,0.693,pieno" asintoti="x=1" xmin=-1 xmax=7 ymin=-3 ymax=3 legenda="y = \left| \ln (x - 1) \right|;y = \ln (x - 1)" titolo="Der Graph von $y = \left| \ln (x - 1) \right|$ entsteht durch Verschiebung von $\ln x$ um $1$ nach rechts und anschließende Spiegelung an der $x$-Achse für den Bogen mit $1 < x < 2$"}

:::
