---
titolo: "Grenzwerte"
sommario: "Umgebungen und Häufungspunkte, die vier Fälle der Grenzwertdefinition für Funktionen sowie die Sätze über Eindeutigkeit, Vorzeichenerhaltung und Vergleich. Wir berechnen Grenzwerte mit Rechenregeln und bekannten Grenzwerten, vergleichen unendlich kleine und unendlich große Größen und definieren den Grenzwert einer Folge."
---

## Intervalle und Umgebungen

:::definizione{#intervalli titolo="Intervalle"}
Es seien $a$ und $b$ zwei reelle Zahlen mit $a < b$. Ein **Intervall** ist die Menge der reellen Zahlen zwischen $a$ und $b$, wobei die Randpunkte dazugehören können oder auch nicht:

| Symbol | Nummer $x$, die darin enthalten ist | Name |
| --- | --- | --- |
| $[a, b]$ | $a \leq x \leq b$ | abgeschlossenes Intervall |
| $(a, b)$ | $a < x < b$ | offenes Intervall |
| $[a, b)$ | $a \leq x < b$ | links geschlossen und rechts geöffnet |
| $(a, b]$ | $a < x \leq b$ | links und rechts geschlossen |

Die Zahlen $a$ und $b$ sind die **Endpunkte** des Intervalls, und die Differenz $b - a$ ist seine Länge. Unbeschränkte Intervalle werden mit den Symbolen $+\infty$ und $-\infty$ geschrieben. $[a, +\infty)$ ist zum Beispiel der Satz der Zahlen $x \geq a$, $(-\infty, b)$ ist der Satz der Zahlen $x < b$, und der Satz $\mathbb{R}$ kann auch als $(-\infty, +\infty)$ geschrieben werden.

Intervalle beschreiben die Definitionsmengen von Funktionen und die Lösungsmengen von Ungleichungen. Die Lösungsmenge der Ungleichung $x^2 < 4$ ist das offene Intervall $(-2, 2)$ der Länge $4$ und die Lösungsmenge der Ungleichung $2x - 6 \geq 0$ das unbeschränkte Intervall $[3, +\infty)$.
:::

:::definizione{#intorni titolo="Um einen Punkt herum"}
Sowohl $x_0$ eine reelle Zahl und $\delta$ eine positive Zahl. Die **symmetrische Umgebung** von $x_0$ Radius $\delta$ ist das offene Intervall $(x_0 - \delta, x_0 + \delta)$ zentriert bei $x_0$. Seine Punkte sind die Zahlen $x$, deren Abstand von $x_0$ ist weniger als $\delta$, das heißt, diejenigen, die die Ungleichung befriedigen
$$
|x - x_0| < \delta .
$$
Im Allgemeinen wird es **um** als $x_0$ bezeichnet und mit $I(x_0)$ angegeben, jedes offene Intervall, das $x_0$ enthält. Das Intervall $[x_0, x_0 + \delta)$ wird als rechte Umgebung von $x_0$ bezeichnet und das Intervall $(x_0 - \delta, x_0]$ wird als linke Umgebung bezeichnet.

Umgebungen geben eine genaue Bedeutung für die Aussage, dass eine Zahl $x$ nahe bei $x_0$ liegt. Je kleiner der Radius $\delta$, desto näher die Punkte in der Umgebung sind $x_0$. Zum Beispiel ist die runde Umgebung von $3$ Radius $0{,}1$ das Intervall $(2{,}9;\ 3{,}1)$, da die Ungleichung $|x - 3| < 0{,}1$ $-0{,}1 < x - 3 < 0{,}1$, d. h. $2{,}9 < x < 3{,}1$ entspricht.
:::

:::definizione{#intorni-infinito titolo="Unendliche Umgebungen"}
$a$ ist eine echte Nummer. Ein **um mehr unendlich** ist ein Bereich $(a, +\infty)$, und eine Umgebung von weniger unendlich ist ein Bereich $(-\infty, a)$. Mit $a > 0$, die $(-\infty, -a) \cup (a, +\infty)$-Einheit wird um Unendlichkeit, ohne Vorzeichen genannt; seine Punkte sind die Zahlen, die $|x| > a$ erfüllen.

Diese Umgebungen geben eine genaue Bedeutung für die Aussage, dass eine Zahl $x$ sehr groß ist oder einen sehr großen Betrag hat. Zum Beispiel ist das Intervall $(1000, +\infty)$ ein Viertel von $+\infty$, und die Zahlen befriedigend $|x| > 10$ bilden ein Viertel von Unendlichkeit.
:::

:::definizione{#punti-accumulazione titolo="Häufungspunkte und isolierte Punkte"}
Seien Sie $A$ eine Reihe von reellen Zahlen. Eine Zahl $x_0$ ist ein **Häufungspunkt** von $A$, wenn jede $x_0$-Umgebung mindestens einen Punkt von $A$ enthält, der nicht $x_0$ ist; die Zahl $x_0$ kann zu $A$ gehören oder nicht. Ein Punkt $x_0$ von $A$ ist ein **isolierter Punkt** von $A$ wenn es eine Umgebung von $x_0$ die keine anderen Punkte enthält, die $A$. Zum Beispiel für die Menge $A = (0, 1] \cup \{2\}$:

- $0$ ist ein Häufungspunkt von $A$, der nicht zu $A$ gehört, weil jede Umgebung $(-\delta, \delta)$ mit $\delta < 1$ den Punkt $\dfrac{\delta}{2}$ enthält, der zu $(0, 1]$ gehört.
- $2$ ist ein isolierter Punkt von $A$, weil die Umgebung $(1{,}5;\ 2{,}5)$ keine weiteren Punkte von $A$ enthält.

Der Grenzwert einer Funktion als $x$ nähert sich $x_0$ nur, wenn $x_0$ ein Häufungspunkt der Definitionsmenge $D$ ist, weil $x$ $x_0$ erreichen muss, während sie in $D$ bleibt. Die Funktion $f(x) = \sqrt{x^3 - x^2}$ ist beispielsweise definiert, wenn $x^2 (x - 1) \geq 0$, d.h. für $x = 0$ und $x \geq 1$, angegeben wird. Sein Gebiet ist daher $D = \{0\} \cup [1, +\infty)$. Der Punkt $0$ ist isoliert, so dass der Grenzwert als $x \to 0$ nicht definiert ist, während der Punkt $1$ ein Häufungspunkt ist.
:::

## Endlicher Grenzwert für x gegen eine Zahl

:::definizione{#limite-finito titolo="Endlicher Grenzwert an einer Stelle"}
Die Idee ist, dass die Werte $f(x)$ willkürlich nahe an eine Zahl $\ell$ herankommen, da $x$ $x_0$ herankommt. Um dies genau zu machen, wählen Sie einen willkürlich kleinen Abstand $\varepsilon$ und erfordern die Entfernung von $f(x)$ bis $\ell$, um weniger als $\varepsilon$ für alle $x$ ausreichend nahe an $x_0$.

$f$ eine Funktion mit Definitionsmenge $D$ sein, $x_0$ einen Häufungspunkt von $D$ sein und $\ell$ eine reelle Zahl sein lassen. Wir sagen, dass $f(x)$ **Ansätze** $\ell$ als $x$ nähert sich $x_0$ und schreiben
$$
\lim_{x \to x_0} f(x) = \ell ,
$$
wenn für jede Zahl $\varepsilon > 0$ eine Zahl $\delta > 0$ vorhanden ist, so dass
$$
|f(x) - \ell| < \varepsilon \qquad \text{für alle } x \text{ von } D \text{ mit } 0 < |x - x_0| < \delta .
$$
Mit anderen Worten, der Abstand von $f(x)$ bis $\ell$ ist kleiner als die gewählte Zahl $\varepsilon$, vorausgesetzt, der Abstand von $x$ bis $x_0$ ist kleiner als ein geeigneter $\delta$. Die Bedingung $0 < |x - x_0|$ schließt den Punkt $x_0$ aus, so dass der Wert $f(x_0)$ in der Definition keine Rolle spielt und die Funktion nicht einmal bei $x_0$ definiert werden muss. Auf dem Diagramm bedeutet die Ungleichung $|f(x) - \ell| < \varepsilon$, dass der Punkt $\big( x, f(x) \big)$ im horizontalen Streifen $\ell - \varepsilon < y < \ell + \varepsilon$ liegt.

Für $f(x) = 2x + 1$ und $x_0 = 1$ beträgt der Grenzwert $\ell = 3$. Tatsächlich entspricht $|f(x) - 3| = |2x - 2| = 2\,|x - 1|$ und die Ungleichung $2\,|x - 1| < \varepsilon$ $|x - 1| < \dfrac{\varepsilon}{2}$. Also, für jeden $\varepsilon > 0$, die Zahl $\delta = \dfrac{\varepsilon}{2}$ entspricht der Definition. Mit $\varepsilon = 1$ haben wir $\delta = \dfrac{1}{2}$ und für $\dfrac{1}{2} < x < \dfrac{3}{2}$ liegen die Werte von $f$ zwischen $2$ und $4$.

::grafico{f="2*x+1" area="4;2;0.5;1.5" segmenti="-1,2,3,2;-1,4,3,4;0.5,0,0.5,2;1.5,0,1.5,4" punti="1,3,pieno" xmin=-1 xmax=3 ymin=-1 ymax=7 legenda="y = 2x + 1" titolo="Mit $\varepsilon = 1$ und $\delta = \dfrac{1}{2}$ liegt für $\dfrac{1}{2} < x < \dfrac{3}{2}$ der Graph von $y = 2x + 1$ im Streifen $2 < y < 4$"}

:::

:::esempio{titolo="Eine Grenzwert an einem Punkt, der nicht in der Definitionsmenge ist"}
Die Funktion $f(x) = \dfrac{x^2 - 4}{x - 2}$ hat Definitionsmenge $D = \mathbb{R} \setminus \{2\}$ und $2$ ist ein Häufungspunkt von $D$. Bei $x \neq 2$ ist der Zähler zu berücksichtigen und der gemeinsame Faktor zu streichen:
$$
\frac{x^2 - 4}{x - 2} = \frac{(x - 2)(x + 2)}{x - 2} = x + 2 .
$$
Es ist festzustellen, dass der Grenzwert für $x \to 2$ $4$ beträgt. Für $x \neq 2$ ist es $|f(x) - 4| = |x + 2 - 4| = |x - 2|$, so dass die Ungleichung $|f(x) - 4| < \varepsilon$ gilt für $0 < |x - 2| < \varepsilon$, und Sie können $\delta = \varepsilon$ nehmen. Der Graph von $f$ ist die Gerade $y = x + 2$ mit dem Punkt $(2, 4)$ entfernt. Die Funktion ist bei $2$ nicht definiert, dennoch existiert ihr Grenzwert und entspricht $4$.

::grafico{f="(x^2-4)/(x-2)" punti="2,4,vuoto" segmenti="2,0,2,4;0,4,2,4" xmin=-3 xmax=4 ymin=-2 ymax=7 legenda="y = \dfrac{x^2 - 4}{x - 2}" titolo="Der Graph von $f(x) = \dfrac{x^2 - 4}{x - 2}$ ist die Gerade $y = x + 2$ ohne den Punkt $(2, 4)$. Der Grenzwert von $f$ für $x \to 2$ beträgt $4$"}

:::

:::definizione{#limite-destro-sinistro titolo="Rechts- und linksseitiger Grenzwert"}
Wenn die Definition eines Limits auf Punkte mit $x > x_0$ beschränkt ist, d.h. auf die Bedingung $x_0 < x < x_0 + \delta$, gibt es die **rechte Grenzwert**, geschrieben $\displaystyle\lim_{x \to x_0^+} f(x)$. Die Beschränkung auf Punkte mit $x < x_0$, d.h. bis zum Zustand $x_0 - \delta < x < x_0$, gibt die **links-Hand-Grenzwert** $\displaystyle\lim_{x \to x_0^-} f(x)$. Der Grenzwert als $x \to x_0$ existiert und entspricht $\ell$ if und *nur if* die Rechte- und die Linke-Grenzwert und beide gleich $\ell$.

Die Funktion, die $x + 1$ für $x < 1$ und $4 - x$ für $x \geq 1$ ergibt, hat beispielsweise bei $x_0 = 1$ eine linke Grenzwert von $2$, weil bei $x < 1$ die Werte $x + 1$ für $2$ und eine rechte Grenzwert von $3$, weil bei $x > 1$ die Werte $4 - x$ für $3$. Die beiden Grenzwerte unterscheiden sich, so dass der Grenzwert wie $x \to 1$ *nicht* existiert.

::grafico{linee="-2,-1 1,2;1,3 4,0" punti="1,2,vuoto;1,3,pieno" segmenti="1,0,1,3" xmin=-2 xmax=4 ymin=-2 ymax=4 titolo="Die Funktion hat den Wert $x + 1$ für $x < 1$ und $4 - x$ für $x \geq 1$. Somit ist bei $x_0 = 1$ der linksseitige Grenzwert $2$ und der rechtsseitige $3$"}

:::

## Unendlicher Grenzwert für x gegen eine Zahl

:::definizione{#limite-infinito titolo="Unendliche Grenzwert an einem Punkt"}
Die Idee ist, dass die Werte $f(x)$ jede gegebene Zahl überschreiten, wie $x$ nähert sich $x_0$. $f$ eine Funktion mit Definitionsmenge $D$ sein und $x_0$ einen Häufungspunkt von $D$ sein. Schreiben
$$
\lim_{x \to x_0} f(x) = +\infty
$$
wenn für jede Nummer $M > 0$ eine Zahl $\delta > 0$ vorhanden ist, so dass $f(x) > M$ für jede $x$ in $D$ mit $0 < |x - x_0| < \delta$. Die Zahl $M$ ist eine willkürlich große Schwelle, die die Werte von $f$ überschreiten, wenn $x$ so nahe an $x_0$ liegt. Der Grenzwert ist $-\infty$, wenn die Bedingung $f(x) > M$ in derselben Definition durch $f(x) < -M$ ersetzt wird.

Für $f(x) = \dfrac{1}{x^2}$ und $x_0 = 0$ beträgt der Grenzwert $+\infty$. Für $x \neq 0$ ist die Ungleichung $\dfrac{1}{x^2} > M$ nämlich $x^2 < \dfrac{1}{M}$, oder $|x| < \dfrac{1}{\sqrt{M}}$ gleichzusetzen, so dass wir $\delta = \dfrac{1}{\sqrt{M}}$ nehmen können. Mit $M = 4$ erhalten wir $\delta = \dfrac{1}{2}$, und mit $M = 100$ erhalten wir $\delta = \dfrac{1}{10}$.

::grafico{f="1/x^2" asintoti="x=0" segmenti="-3,4,3,4;-0.5,0,-0.5,4;0.5,0,0.5,4" xmin=-3 xmax=3 ymin=-1 ymax=9 legenda="y = \dfrac{1}{x^2}" titolo="Mit $M = 4$ und $\delta = \dfrac{1}{2}$ liegt für $0 < |x| < \dfrac{1}{2}$ der Graph von $y = \dfrac{1}{x^2}$ über der Geraden $y = 4$"}

Nur in Erwägung gezogen $x > x_0$ oder nur $x < x_0$ Sie erhalten die unendlichen Grenzwerte rechts und links. Zum Beispiel ist $\dfrac{1}{x}$ bei $+\infty$ mal $x \to 0^+$ und $-\infty$ mal $x \to 0^-$, weil bei $x$ positiv und nahe $0$ der Quotient $\dfrac{1}{x}$ positiv und groß ist, während bei $x$ negativ ist. Wenn mindestens eine der beiden Grenzwerte in $x_0$ unendlich ist, wird die Gerade $x = x_0$ vertikale Asymptoto des Diagramms genannt; die Asymptotiten werden im Thema Stetigkeit und Asymptoten untersucht.
:::

## Grenzwerte für x gegen unendlich

:::definizione{#limite-finito-all-infinito titolo="Unendlich endlich"}
$f$ eine Funktion sein, deren Definitionsmenge $D$ eine Umgebung von $+\infty$ enthält. Schreiben
$$
\lim_{x \to +\infty} f(x) = \ell
$$
wenn für jede Nummer $\varepsilon > 0$ eine Zahl $N > 0$ vorhanden ist, so dass $|f(x) - \ell| < \varepsilon$ für jede $x$ in $D$ mit $x > N$. Die Zahl $N$ spielt die Rolle, die $\delta$ an einem Punkt im Grenzwert gespielt hat, weil die Bedingung $x > N$ besagt, dass $x$ in der Umgebung $(N, +\infty)$ liegt. Bei $x \to -\infty$ wird die Bedingung $x > N$ durch $x < -N$ ersetzt. Wenn $f(x)$ eine Zahl $\ell$ als $x \to +\infty$ oder $x \to -\infty$ annähert, ist die Zeile $y = \ell$ ein horizontales Asymptote des Graphen.

Für $f(x) = \dfrac{2x + 1}{x}$ beträgt der Grenzwert $x \to +\infty$ $2$. Tatsächlich, $f(x) = 2 + \dfrac{1}{x}$, und für $x > 0$ haben wir $|f(x) - 2| = \dfrac{1}{x}$. Die Ungleichung $\dfrac{1}{x} < \varepsilon$ entspricht $x > \dfrac{1}{\varepsilon}$, also können wir $N = \dfrac{1}{\varepsilon}$ nehmen. Mit $\varepsilon = \dfrac{1}{2}$ haben wir $N = 2$ und für $x > 2$ liegen die Werte von $f$ zwischen $2$ und $\dfrac{5}{2}$.

::grafico{f="(2*x+1)/x" area="2.5;1.5;2;10" asintoti="y=2" segmenti="0,2.5,10,2.5;0,1.5,10,1.5;2,0,2,2.5" xmin=0 xmax=10 ymin=0 ymax=5 legenda="y = \dfrac{2x + 1}{x}" titolo="Mit $\varepsilon = \dfrac{1}{2}$ und $N = 2$ liegt für $x > 2$ der Graph von $y = \dfrac{2x + 1}{x}$ im Streifen $\dfrac{3}{2} < y < \dfrac{5}{2}$"}

:::

:::definizione{#limite-infinito-all-infinito titolo="Unendliche Grenzwert"}
$f$ eine Funktion sein, deren Definitionsmenge $D$ eine Umgebung von $+\infty$ enthält. Schreiben
$$
\lim_{x \to +\infty} f(x) = +\infty
$$
wenn für jede Nummer $M > 0$ eine Zahl $N > 0$ vorhanden ist, so dass $f(x) > M$ für jede $x$ in $D$ mit $x > N$. Die Definitionen für $-\infty$ werden durch die Substitution von $f(x) > M$ durch $f(x) < -M$ oder $x > N$ durch $x < -N$ ermittelt.

$\sqrt{x}$ nähert sich beispielsweise $+\infty$ als $x \to +\infty$. Tatsächlich entspricht die Ungleichung $\sqrt{x} > M$ $x > M^2$, also können wir $N = M^2$ nehmen. Mit $M = 10$ bekommen wir $N = 100$, und für $x > 100$ haben wir $\sqrt{x} > 10$.
:::

:::osservazione{#quattro-definizioni titolo="Die vier Definitionen im Vergleich"}
Die vier Definitionen haben dieselbe Struktur. Die erste Bedingung ist $f(x)$, entweder $\varepsilon$ oder $M$ willkürlich, und dann ist die Bedingung $x$, $\delta$ oder $N$, die garantiert.

| Grenzwert | $f(x)$ | $x$ |
| --- | --- | --- |
| $\displaystyle\lim_{x \to x_0} f(x) = \ell$ | $\lvert f(x) - \ell \rvert < \varepsilon$ | $0 < \lvert x - x_0 \rvert < \delta$ |
| $\displaystyle\lim_{x \to x_0} f(x) = +\infty$ | $f(x) > M$ | $0 < \lvert x - x_0 \rvert < \delta$ |
| $\displaystyle\lim_{x \to +\infty} f(x) = \ell$ | $\lvert f(x) - \ell \rvert < \varepsilon$ | $x > N$ |
| $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$ | $f(x) > M$ | $x > N$ |

Um ein Limit zu überprüfen, starten Sie mit der Ungleichung für $f(x)$ und lösen Sie es für $x$. Der Grenzwert wird überprüft, ob das Lösungsset eine Umgebung von $x_0$ enthält, die höchstens $x_0$ entfernt wurde, oder eine Umgebung von $+\infty$.
:::

## Grenzwertsätze

::::teorema{#unicita-limite titolo="Das Konzept der Eindeutigkeit der Grenzwert"}
Wenn der Grenzwert von $f(x)$ als $x \to x_0$ existiert, dann ist sie einzigartig.

Der Satz erlaubt es uns, von *der* Grenzwert einer Funktion zu sprechen. Es gibt auch einen Weg, um zu beweisen, dass es keinen Grenzwert gibt. Wenn die Annäherung $x_0$ auf zwei verschiedene Arten zwei unterschiedliche Werte ergibt, existiert der Grenzwert nicht. $\dfrac{|x|}{x}$ ist zum Beispiel $1$ für $x > 0$ und $-1$ für $x < 0$, bei $0$ also ist der rechtsseitige Grenzwert $1$ und der linksseitige Grenzwert $-1$, und der Grenzwert als $x \to 0$ existiert nicht. Der Satz gilt auch für $x \to +\infty$, für $x \to -\infty$ und für unendliche Grenzwerte.

:::dimostrazione
Die Idee ist, dass zwei ausreichend schmale horizontale Streifen mit zwei verschiedenen Zahlen zentriert haben keine Punkte gemeinsam. Wir beweisen den Fall von zwei endlichen Grenzwerte durch Widerspruch. Angenommen, $f(x)$ nähert sich sowohl $\ell_1$ als auch $\ell_2$, mit $\ell_1 < \ell_2$, und wählen
$$
\varepsilon = \frac{\ell_2 - \ell_1}{2} ,
$$
Das heißt, die Hälfte des Abstandes zwischen den beiden Zahlen. Da $f(x)$ nähert sich $\ell_1$, es gibt eine $\delta_1 > 0$, so dass $|f(x) - \ell_1| < \varepsilon$ für $0 < |x - x_0| < \delta_1$, und insbesondere $f(x) < \ell_1 + \varepsilon$. Da $f(x)$ nähert sich $\ell_2$, es gibt eine $\delta_2 > 0$, so dass $|f(x) - \ell_2| < \varepsilon$ für $0 < |x - x_0| < \delta_2$, und insbesondere $f(x) > \ell_2 - \varepsilon$.

$\delta$ werden die kleiner von $\delta_1$ und $\delta_2$. Da $x_0$ ein Punkt der Definitionsmengenakkumulation ist, gibt es einen $x$ Punkt der Definitionsmenge mit $0 < |x - x_0| < \delta$, und für diesen Punkt gelten beide Ungleichungen. Unsere Wahl von $\varepsilon$ gibt
$$
\ell_1 + \varepsilon = \ell_2 - \varepsilon = \frac{\ell_1 + \ell_2}{2} ,
$$
So müssten sowohl $f(x) < \dfrac{\ell_1 + \ell_2}{2}$ als auch $f(x) > \dfrac{\ell_1 + \ell_2}{2}$ halten, was unmöglich ist. Daher gilt $\ell_1 = \ell_2$.
:::
::::

::::teorema{#permanenza-segno titolo="Theorie der Vorzeichenerhaltung"}
Wenn $\displaystyle\lim_{x \to x_0} f(x) = \ell$ mit $\ell \neq 0$, dann gibt es ein Viertel $I(x_0)$, in dem $f(x)$ das gleiche Vorzeichen wie $\ell$ für alle $x$ in der Definitionsmenge außer $x_0$.

Der Satz gibt das Vorzeichen einer Funktion nahe $x_0$ aus dem Vorzeichen seines Grenzwerts, ohne uns zu einer Ungleichung zu lösen. Zum Beispiel $\displaystyle\lim_{x \to 2} \left( x^3 - 3x \right) = 8 - 6 = 2$, was positiv ist, also $x^3 - 3x > 0$ in einer Umgebung von $2$. Der Satz gilt auch für $x \to \pm\infty$.

:::dimostrazione
Wir beweisen den Fall $\ell > 0$. Die Idee ist, einen Abstand $\varepsilon$ kleiner als $\ell$ in der Definition eines Limits zu verwenden, so dass der Streifen um $\ell$ vollständig über der $x$-Achse liegt. Mit $\varepsilon = \dfrac{\ell}{2}$ gibt es einen $\delta > 0$ solcher, dass für jeden $x$ in der Definitionsmenge mit $0 < |x - x_0| < \delta$,
$$
|f(x) - \ell| < \frac{\ell}{2} ,
\qquad
\text{also}
\qquad
\ell - \frac{\ell}{2} < f(x) < \ell + \frac{\ell}{2} .
$$
Insbesondere $f(x) > \dfrac{\ell}{2} > 0$, so dass $f(x)$ positiv in der Umgebung $(x_0 - \delta, x_0 + \delta)$, mit der möglichen Ausnahme von $x_0$. Für $\ell < 0$ wählen Sie $\varepsilon = -\dfrac{\ell}{2}$ und erhalten $f(x) < \dfrac{\ell}{2} < 0$ auf die gleiche Weise.
:::
::::

:::attenzione
Eine positive Funktion in der Nähe von $x_0$ kann $0$ Limit haben. Die Funktion $x^2$ ist für alle $x \neq 0$ und $\displaystyle\lim_{x \to 0} x^2 = 0$ positiv. Wenn $f(x) > 0$ also in einer Umgebung von $x_0$ und der Grenzwert $\ell$ existiert, ist die einzige Schlussfolgerung, dass $\ell \geq 0$. Tatsächlich, wenn $\ell < 0$, das Vorzeichen Erhaltung Theorem würde bedeuten, dass die Funktion war negativ bei $x_0$.
:::

::::teorema{#teorema-confronto titolo="Einschließungssatz"}
$f$, $g$ und $h$ werden drei Funktionen in einer Umgebung von $x_0$, mit der möglichen Ausnahme von $x_0$, so dass
$$
g(x) \leq f(x) \leq h(x)
$$
für alle $x$ Personen in dieser Umgebung, außer $x_0$. Wenn $\displaystyle\lim_{x \to x_0} g(x) = \lim_{x \to x_0} h(x) = \ell$, dann $\displaystyle\lim_{x \to x_0} f(x) = \ell$ als auch.

Der Satz, auch bekannt als die beiden Polizisten Theorem, gibt der Rand einer Funktion zwischen zwei Funktionen mit der gleichen Grenzwert beschränkt. Es gilt auch für $x \to \pm\infty$. Zum Beispiel, um $\displaystyle\lim_{x \to +\infty} \frac{\sin x}{x}$ zu berechnen, beginnen Sie mit $-1 \leq \sin x \leq 1$. Für $x > 0$ alle drei Ausdrücke durch $x$ teilen, um
$$
-\frac{1}{x} \leq \frac{\sin x}{x} \leq \frac{1}{x} .
$$
Die beiden Grenzfunktionen nähern sich $0$ als $x \to +\infty$, so dass sich durch das **Einschließungskriterium** $\dfrac{\sin x}{x}$ auch $0$ nähert.

::grafico{f="sin(x)/x;1/x;-1/x" xmin=0 xmax=20 ymin=-1 ymax=1.5 legenda="y = \dfrac{\sin x}{x};y = \dfrac{1}{x};y = -\dfrac{1}{x}" titolo="Für $x > 0$ liegt der Graph von $y = \dfrac{\sin x}{x}$ zwischen den Graphen von $y = -\dfrac{1}{x}$ und $y = \dfrac{1}{x}$, die gegen $0$ streben für $x \to +\infty$"}

:::dimostrazione
Die Idee ist, dass $f$ zwischen zwei Funktionen liegt, die bei $x_0$ beide im Streifen $\ell - \varepsilon < y < \ell + \varepsilon$ bleiben. $\varepsilon > 0$ beheben. Da $g(x)$ $\ell$ nähert, gibt es einen $\delta_1 > 0$, der $\ell - \varepsilon < g(x)$ für $0 < |x - x_0| < \delta_1$. Da $h(x)$ $\ell$ nähert, gibt es einen $\delta_2 > 0$, der $h(x) < \ell + \varepsilon$ für $0 < |x - x_0| < \delta_2$. Wählen Sie $\delta$ nicht größer als $\delta_1$ oder $\delta_2$ und klein genug für das Intervall $(x_0 - \delta, x_0 + \delta)$ in der Umgebung in der Voraussetzung angegeben liegen. Für $0 < |x - x_0| < \delta$ halten dann alle drei Ungleichungen gleichzeitig und
$$
\ell - \varepsilon < g(x) \leq f(x) \leq h(x) < \ell + \varepsilon .
$$
Also gilt $|f(x) - \ell| < \varepsilon$. Die Zahl $\varepsilon$ ist willkürlich, $f(x)$ nähert sich $\ell$.
:::
::::

:::osservazione{#confronto-infinito titolo="Vergleich mit einer unendlichen Grenzwert"}
Wenn $f(x) \geq g(x)$ in einer Umgebung von $x_0$ und $g(x)$ $+\infty$ annähert, dann nähert sich $f(x)$ auch $+\infty$. Tatsächlich haben wir, wann immer $g(x) > M$ ist, auch $f(x) \geq g(x) > M$. Hier genügt eine Schrankenfunktion. Zum Beispiel $x + \sin x \geq x - 1$, weil $\sin x \geq -1$ und $x - 1$ $+\infty$ als $x \to +\infty$, also $\displaystyle\lim_{x \to +\infty} (x + \sin x) = +\infty$. Ebenso, wenn $f(x) \leq g(x)$ und $g(x)$ nähert sich $-\infty$, dann $f(x)$ auch nähert sich $-\infty$.
:::

## Grenzwertberechnung und unbestimmte Formen

:::teorema{#limiti-funzioni-elementari titolo="Grenzwerte für die Grundfunktionen"}
$f$ sei eine elementare Funktion (eine polynomische, rationale Funktion, Wurzel, exponentielle, Logarithmus oder trigonometrische Funktion) oder eine Funktion, die aus diesen Summen, Produkten, Quotienten und Zusammensetzungen gewonnen werde. Wenn $x_0$ zur Definitionsmenge $f$ gehört und ein Häufungspunkt dieser Definitionsmenge ist, dann
$$
\lim_{x \to x_0} f(x) = f(x_0) .
$$
In diesen Fällen kann der Grenzwert daher durch Substitution von $x_0$ für $x$ berechnet werden. Zum Beispiel
$$
\lim_{x \to 2} \left( x^3 - x + 1 \right) = 7 ,
\qquad
\lim_{x \to \frac{\pi}{3}} \cos x = \frac{1}{2} ,
\qquad
\lim_{x \to e} \ln x = 1 .
$$
Diese Eigenschaft wird Stetigkeit genannt und wird im Kapitel über Stetigkeit und Asymptoten untersucht. Am Endpunkt der Definitionsmenge können die Grenzwerte aus den Graphen der im Kapitel über Funktionen und deren Eigenschaften untersuchten Elementarfunktionen abgelesen werden:

| $f(x)$ | Grenzwerte für die Extreme der Definitionsmenge |
| --- | --- |
| $x^n$, mit $n$ natürliche, $n \geq 1$ | $+\infty$ mal $x \to +\infty$; $x \to -\infty$, $+\infty$ mal $n$ gleich und $-\infty$ mal $n$ ungerade |
| $\sqrt{x}$ | $+\infty$ für $x \to +\infty$ |
| $a^{x}$, mit $a > 1$ | $+\infty$ für $x \to +\infty$, $0$ für $x \to -\infty$ |
| $a^{x}$, mit $0 < a < 1$ | $0$ für $x \to +\infty$, $+\infty$ für $x \to -\infty$ |
| $\log_a x$, mit $a > 1$ | $+\infty$ für $x \to +\infty$, $-\infty$ für $x \to 0^+$ |
| $\log_a x$, mit $0 < a < 1$ | $-\infty$ für $x \to +\infty$, $+\infty$ für $x \to 0^+$ |
| $\tan x$ | $+\infty$ für $x \to \left( \dfrac{\pi}{2} \right)^-$, $-\infty$ für $x \to \left( \dfrac{\pi}{2} \right)^+$ |
| $\arctan x$ | $\dfrac{\pi}{2}$ für $x \to +\infty$, $-\dfrac{\pi}{2}$ für $x \to -\infty$ |

Die Funktionen $\sin x$ und $\cos x$ haben keinen Grenzwert als $x \to \pm\infty$, weil sie jeden Wert zwischen $-1$ und $1$ unendlich oft nehmen.
:::

:::teorema{#operazioni-limiti titolo="Grenzwerte für Summe, Produkt und Quotient"}
Angenommen $\displaystyle\lim_{x \to x_0} f(x) = \ell$ und $\displaystyle\lim_{x \to x_0} g(x) = m$, wo $\ell$ und $m$ reelle Zahlen sind. Dann gilt
$$
\lim_{x \to x_0} \big( f(x) + g(x) \big) = \ell + m ,
\qquad
\lim_{x \to x_0} f(x)\,g(x) = \ell\,m ,
\qquad
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \frac{\ell}{m} \quad \text{falls } m \neq 0 .
$$
Die gleichen Ergebnisse halten für $x \to \pm\infty$. Der Satz lässt uns der Rand eines Ausdrucks aus den Grenzwerten seiner Teile berechnen. Zum Beispiel
$$
\lim_{x \to 0} \frac{e^{x} + \cos x}{x + 2} = \frac{1 + 1}{0 + 2} = 1 .
$$
Die Nachweise verwenden die Definition eines Limits und werden auf Hochschulebene studiert.
:::

:::teorema{#operazioni-infinito titolo="Operationen mit unendlichen Grenzwerte"}
Wenn mindestens eine der Grenzwerte von $f$ und $g$ unendlich ist, gelten die folgenden Regeln, wobei $\ell$ eine reelle Zahl ist und das Ergebniszeichen mit der Vorzeichenregel erzielt wird.

- Summe: $\ell + (\pm\infty) = \pm\infty$, $\ (+\infty) + (+\infty) = +\infty$, $\ (-\infty) + (-\infty) = -\infty$.
- Produkt: $\ell \cdot (\pm\infty) = \pm\infty$ se $\ell > 0$, mit dem anderen Vorzeichen, wenn $\ell < 0$; $\ (\pm\infty) \cdot (\pm\infty) = \pm\infty$, mit der Regel der Vorzeichen.
- Zitat: $\dfrac{\ell}{\pm\infty} = 0$, $\ \dfrac{\pm\infty}{\ell} = \pm\infty$, wenn $\ell \neq 0$, $\ \dfrac{\ell}{0} = \infty$, wenn $\ell \neq 0$.

Diese Ausdrücke sind Kurzfassung. $\dfrac{\ell}{\pm\infty} = 0$ bedeutet beispielsweise, dass $f(x)$ $\ell$ und $g(x)$ $+\infty$ oder $-\infty$ annähert, dann $\dfrac{f(x)}{g(x)}$ $0$ annähert. In der Regel für $\dfrac{\ell}{0}$, das Vorzeichen hängt vom Vorzeichen von $g(x)$ bei $x_0$. Wir schreiben $0^+$, wenn $g(x)$ $0$ durch positive Werte und $0^-$ nähert, wenn es $0$ durch negative Werte nähert. Zum Beispiel
$$
\lim_{x \to 1^+} \frac{2}{x - 1} = \frac{2}{0^+} = +\infty ,
\qquad
\lim_{x \to 1^-} \frac{2}{x - 1} = \frac{2}{0^-} = -\infty ,
\qquad
\lim_{x \to +\infty} \frac{3}{x^2 + 1} = \frac{3}{+\infty} = 0 .
$$
:::

:::teorema{#limite-funzione-composta titolo="Grenzwerte für die zusammengesetzte Funktion"}
Angenommen $\displaystyle\lim_{x \to x_0} g(x) = t_0$, mit $g(x) \neq t_0$ für jeden $x \neq x_0$ in einer Umgebung von $x_0$ und angenommen $\displaystyle\lim_{t \to t_0} F(t) = L$. Dann gilt
$$
\lim_{x \to x_0} F\big( g(x) \big) = L .
$$
Der Satz gilt auch, wenn $x_0$, $t_0$ oder $L$ unendlich sind. Ermöglicht die Berechnung eines Grenzwerts mit dem **Umtausch der Variable** $t = g(x)$ und seine Beweis wird an der Universität studiert. Zum Beispiel, für $x \to 0^+$ steht $t = \dfrac{1}{x}$, die bei $+\infty$; da $e^{t}$ bei $+\infty$, ist $\displaystyle\lim_{x \to 0^+} e^{\frac{1}{x}} = +\infty$. Für $x \to 0^-$ dagegen ist es $t = \dfrac{1}{x}$ bei $-\infty$ und $e^{t}$ bei $0$, also $\displaystyle\lim_{x \to 0^-} e^{\frac{1}{x}} = 0$.
:::

:::definizione{#forme-indeterminate titolo="Unbestimmte Formen"}
In einigen Fällen bestimmen die Regeln für die Vorgänge nicht das Ergebnis, da der Grenzwert von den besonderen Funktionen abhängt. Diese Fälle heißen **unbestimmte Formen** und es sind sieben:
$$
+\infty - \infty ,
\qquad
0 \cdot \infty ,
\qquad
\frac{0}{0} ,
\qquad
\frac{\infty}{\infty} ,
\qquad
1^{\infty} ,
\qquad
0^{0} ,
\qquad
\infty^{0} .
$$
So haben zum Beispiel $x \to 0$ die Quotienten $\dfrac{x}{x}$, $\dfrac{x^2}{x}$ und $\dfrac{x}{x^3}$ die Form $\dfrac{0}{0}$, doch ihr Grenzwertn sind $1$, $0$ und $+\infty$. Um einen Grenzwert mit einer unbestimmten Form zu berechnen, schreiben Sie den Ausdruck durch Factoring, nehmen einen gemeinsamen Faktor oder rationalisieren, oder verwenden Sie Standard-Grenzwerte. Die Regel von L'Hôpital, die für die Formen $\dfrac{0}{0}$ und $\dfrac{\infty}{\infty}$ gilt, wird im Kapitel über Theoreme der Differentialrechnung untersucht.
:::

:::esempio{titolo="Eine unbestimmte Form, die durch eine Auflösung gelöst wird"}
Der Grenzwert
$$
\lim_{x \to 3} \frac{x^2 - 9}{x^2 - 2x - 3}
$$
hat die Form $\dfrac{0}{0}$, weil sowohl Zähler und Nenner verschwinden bei $x = 3$. Mit dem Faktor Theorem, beide Polynome sind teilbar durch $x - 3$, und wir haben
$$
\frac{x^2 - 9}{x^2 - 2x - 3} = \frac{(x - 3)(x + 3)}{(x - 3)(x + 1)} = \frac{x + 3}{x + 1} \qquad \text{für } x \neq 3 .
$$
Das Abbrechen ist gültig, weil den Punkt $x = 3$ bei der Berechnung der Grenzwert ausgeschlossen ist. Der letzte Ausdruck ist eine rationale Funktion, die bei $3$ definiert ist, also ist der Grenzwert $\dfrac{6}{4} = \dfrac{3}{2}$.
:::

:::teorema{#limiti-razionali-infinito titolo="Grenzwerte von Polynomen und rationalen Funktionen im Unendlichen"}
Als $x \to \pm\infty$ hat ein Polynom denselben Grenzwert wie sein führender Term. Für eine rationale Funktion $\dfrac{P(x)}{Q(x)}$, bei der $P$ Grad $p$ und $a$ und $Q$ Grad $q$ und $b$:

- wenn $p < q$, der Grenzwert $0$ beträgt.
- wenn $p = q$, der Grenzwert $\dfrac{a}{b}$ beträgt.
- wenn $p > q$, der Grenzwert ist unendlich mit dem Vorzeichen von $\dfrac{a\,x^{p}}{b\,x^{q}}$.

Diese Regeln folgen, indem sie die höchste Macht ausgleichen. Zum Beispiel für $x \to +\infty$,
$$
x^3 - 5x^2 + 2 = x^3 \left( 1 - \frac{5}{x} + \frac{2}{x^3} \right) \to +\infty ,
\qquad
\frac{3x^2 - x}{2x^2 + 5} = \frac{x^2 \left( 3 - \dfrac{1}{x} \right)}{x^2 \left( 2 + \dfrac{5}{x^2} \right)} \to \frac{3}{2} .
$$
Im ersten Fall verschwindet die Form $+\infty - \infty$, weil der Faktor $1 - \dfrac{5}{x} + \dfrac{2}{x^3}$ $1$ nähert. In der zweiten, die Form $\dfrac{\infty}{\infty}$ verschwindet nach $x^2$ wird abgebrochen. $\dfrac{x + 1}{x^2 + 4}$ tendiert auf die gleiche Weise zu $0$.
:::

:::esempio{titolo="Unbestimmte Formen mit Wurzeltermen"}
Der Grenzwert $\displaystyle\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$ ist in Form $\dfrac{0}{0}$. Die Multiplikation des Zählers und Nenners durch $\sqrt{x} + 2$ gibt den Unterschied der Quadrate $x - 4$ im Zähler an:
$$
\frac{\sqrt{x} - 2}{x - 4} = \frac{(\sqrt{x} - 2)(\sqrt{x} + 2)}{(x - 4)(\sqrt{x} + 2)} = \frac{x - 4}{(x - 4)(\sqrt{x} + 2)} = \frac{1}{\sqrt{x} + 2} ,
$$
also ist der Grenzwert gleich $\dfrac{1}{4}$.

Der Grenzwert $\displaystyle\lim_{x \to +\infty} \left( \sqrt{x^2 + 4x} - x \right)$ ist in Form $+\infty - \infty$. Multiplizieren und dividieren durch $\sqrt{x^2 + 4x} + x$ und dann Faktor aus $x$, was positiv ist:
$$
\begin{aligned}
\sqrt{x^2 + 4x} - x
&= \frac{x^2 + 4x - x^2}{\sqrt{x^2 + 4x} + x} \\[6pt]
&= \frac{4x}{x \left( \sqrt{1 + \dfrac{4}{x}} + 1 \right)} \\[6pt]
&= \frac{4}{\sqrt{1 + \dfrac{4}{x}} + 1} .
\end{aligned}
$$
Als $x \to +\infty$ nähert sich der Nenner $2$, also ist der Grenzwert $2$.
:::

:::attenzione
Um $x$ aus einer Quadratwurzel zu bringen, wird die Gleichheit $\sqrt{x^2} = |x|$, die für $x < 0$ gibt $\sqrt{x^2} = -x$ verwendet. Zum Beispiel, für $x \to -\infty$ ist es $\sqrt{x^2 + 1} = |x| \sqrt{1 + \dfrac{1}{x^2}} = -x \sqrt{1 + \dfrac{1}{x^2}}$, also
$$
\lim_{x \to -\infty} \frac{\sqrt{x^2 + 1}}{x} = \lim_{x \to -\infty} \left( -\sqrt{1 + \frac{1}{x^2}} \right) = -1 ,
$$
Für $x \to +\infty$ ergibt sich ein gleicher Grenzwert von $1$. Das Ergebnis $-1$ stimmt mit dem Vorzeichen der Funktion überein, das für $x < 0$ negativ ist.
:::

## Wichtige Grenzwerte

::::teorema{#limite-notevole-seno titolo="Wichtiger Grenzwert der Sinusfunktion"}
Wenn $x$ in Radianten gemessen wird,
$$
\lim_{x \to 0} \frac{\sin x}{x} = 1 .
$$
Der Grenzwert ist in Form $\dfrac{0}{0}$ dargestellt, und die algebraischen Transformationen erlauben es nicht, sie zu berechnen. Das Ergebnis besagt, dass bei $x$ nahe $0$, die Sinus von $x$ fast $x$ beträgt; z.B. $\sin 0{,}1 = 0{,}0998\ldots$ Dieses Limit dient zur Berechnung der Ableitung von $\sin x$ im Argument über Ableitungen.

::grafico{f="sin(x)/x" punti="0,1,vuoto" xmin=-10 xmax=10 ymin=-1 ymax=2 legenda="y = \dfrac{\sin x}{x}" titolo="Die Funktion $y = \dfrac{\sin x}{x}$ ist bei $0$ undefiniert. Ihr Grenzwert für $x \to 0$ ist $1$"}

:::dimostrazione
Erste Erwägung $0 < x < \dfrac{\pi}{2}$. Auf dem Einheitskreis mit Mitte $O$ und Radius $1$, lassen $A(1, 0)$ und lassen $P(\cos x, \sin x)$ der Punkt auf dem Kreis sein, für den der Winkel $A\widehat{O}P$ $x$ Radiante misst. $T(1, \tan x)$ sei der Punkt, wo die Gerade $OP$ die Tangente auf den Kreis bei $A$ trifft. Die Idee ist, die Bereiche von drei Zahlen zu vergleichen, die jeweils im nächsten enthalten sind: Dreieck $OAP$, Kreissektor $OAP$ und Dreieck $OAT$.

::grafico{curve="cos(t),sin(t),0,1.5708" segmenti="0,0,1,0.8423;1,0,1,0.8423;0.7648,0.6442,1,0;0.7648,0.6442,0.7648,0" punti="0,0,pieno,O;1,0,pieno,A;0.7648,0.6442,pieno,P;1,0.8423,pieno,T" etichette="0.62,0.3,sin x;1.05,0.42,tan x" xmin=-0.2 xmax=1.4 ymin=-0.2 ymax=1.2 uguale=1 legenda=0 titolo="Für $0 < x < \dfrac{\pi}{2}$ liegt das Dreieck $OAP$ im Kreissektor $OAP$, der wiederum im Dreieck $OAT$ liegt"}

- Dreieck $OAP$ hat Basis $OA = 1$ und Höhe gleich der vertikalen Koordinaten von $P$, nämlich $\sin x$, so dass seine Fläche $\dfrac{\sin x}{2}$ ist.
- Der Kreisverkehr hat Radius $1$ und Winkel $x$. Der Bereich eines Sektors ist proportional zum Winkel, und der gesamte Kreis, von Winkel $2\pi$, hat Fläche $\pi$; so hat der Sektor Fläche $\dfrac{x}{2}$.
- Triangle $OAT$ hat Basis $OA = 1$ und Höhe $AT = \tan x$, so dass seine Fläche $\dfrac{\tan x}{2}$ ist.

Jede Figur ist in der nächsten enthalten, also $\dfrac{\sin x}{2} < \dfrac{x}{2} < \dfrac{\tan x}{2}$. Multiplikation durch $2$ gibt
$$
\sin x < x < \frac{\sin x}{\cos x} .
$$
Da $\sin x > 0$ können alle drei Ausdrücke durch $\sin x$ geteilt werden, ohne die Ungleichungen umzukehren:
$$
1 < \frac{x}{\sin x} < \frac{1}{\cos x} .
$$
Alle drei Ausdrücke sind positiv, so dass ihre gegenseitigen umgekehrt die Ungleichungen:
$$
\cos x < \frac{\sin x}{x} < 1 .
$$
Als $x \to 0^+$ haben wir $\cos x \to 1$ und die Konstante $1$ nähert sich $1$. Der **squeeze Satz** gibt daher $\displaystyle\lim_{x \to 0^+} \frac{\sin x}{x} = 1$.

Für $x < 0$, beobachten Sie, dass $\dfrac{\sin(-x)}{-x} = \dfrac{-\sin x}{-x} = \dfrac{\sin x}{x}$, weil Sinus ist eine ungerade Funktion. Die Funktion $\dfrac{\sin x}{x}$ ist also gleich, und ihr linkes Limit bei $0$ gleicht des rechtsseitigen Grenzwerts. Somit ist der Grenzwert als $x \to 0$ $1$.
:::
::::

:::teorema{#limiti-goniometrici titolo="Grenzwerte, die sich aus dem Sinusgrenzwert ergeben"}
Mit $x$ in Radianten haben wir
$$
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2} ,
\qquad
\lim_{x \to 0} \frac{1 - \cos x}{x} = 0 ,
\qquad
\lim_{x \to 0} \frac{\tan x}{x} = 1 .
$$
Für die erste Grenzwert multiplizieren Sie den Zähler und Nenner mit $1 + \cos x$ und verwenden Sie die Identität $1 - \cos^2 x = \sin^2 x$:
$$
\frac{1 - \cos x}{x^2} = \frac{1 - \cos^2 x}{x^2 (1 + \cos x)} = \left( \frac{\sin x}{x} \right)^2 \cdot \frac{1}{1 + \cos x} ,
$$
mit einer Neigung von $1^2 \cdot \dfrac{1}{2} = \dfrac{1}{2}$. Die zweite Grenzwert ergibt sich aus der ersten, weil $\dfrac{1 - \cos x}{x} = \dfrac{1 - \cos x}{x^2} \cdot x$ $\dfrac{1}{2} \cdot 0 = 0$ nähert. Das dritte ergibt sich aus $\dfrac{\tan x}{x} = \dfrac{\sin x}{x} \cdot \dfrac{1}{\cos x}$, die sich $1 \cdot 1 = 1$ nähert.

Durch der Satz über die Grenzwerte von zusammengesetzten Funktionen, die Standard-Grenzwerte auch halten, wenn $x$ durch eine Funktion $g(x)$ ersetzt wird, die $0$ nähert. Zum Beispiel mit $t = 5x$,
$$
\lim_{x \to 0} \frac{\sin (5x)}{x} = \lim_{x \to 0} 5 \cdot \frac{\sin (5x)}{5x} = 5 \cdot 1 = 5 .
$$
:::

:::esempio{titolo="Eine Grenzwert mit zwei großen Trigonometrien"}
Der Grenzwert $\displaystyle\lim_{x \to 0} \frac{1 - \cos (2x)}{x \sin x}$ ist in Form $\dfrac{0}{0}$. Multiplizieren und durch $4x^2 = (2x)^2$ teilen, um die Standard-Kosinus-Grenzwert mit $t = 2x$ herauszubringen:
$$
\frac{1 - \cos (2x)}{x \sin x} = \frac{1 - \cos (2x)}{(2x)^2} \cdot \frac{4x^2}{x \sin x} = \frac{1 - \cos (2x)}{(2x)^2} \cdot 4 \cdot \frac{x}{\sin x} .
$$
Der erste Faktor nähert sich $\dfrac{1}{2}$ und der letzte Ansatz $1$, so dass der Grenzwert $\dfrac{1}{2} \cdot 4 \cdot 1 = 2$ ist.
:::

:::teorema{#limite-notevole-e titolo="Wichtiger Grenzwert für die Eulersche Zahl e"}
Es gilt
$$
\lim_{x \to +\infty} \left( 1 + \frac{1}{x} \right)^{x} = e ,
\qquad
\lim_{x \to -\infty} \left( 1 + \frac{1}{x} \right)^{x} = e ,
$$
wobei $e = 2{,}71828\ldots$ die Zahl der Neperus ist, die Basis der natürlichen Logarithmen. Der Rand hat die Form $1^{\infty}$, weil die Basis $1$ nähert und der Exponent unendlich naht. Die Funktionswerte nähern sich $e$ an, da $x$ steigt:

| $x$ | $1$ | $10$ | $100$ | $1000$ |
| --- | --- | --- | --- | --- |
| $\left( 1 + \dfrac{1}{x} \right)^{x}$ | $2$ | $2{,}5937\ldots$ | $2{,}7048\ldots$ | $2{,}7169\ldots$ |

Der Beweis wird auf dem College studiert. Dieser Grenzwert gibt die Standard-exponentialen und logarithmischen Grenzwerte an, die zur Berechnung der Ableitungen von $e^{x}$ und $\ln x$ verwendet werden.

::grafico{f="(1+1/x)^x" asintoti="y=2.71828" xmin=0 xmax=20 ymin=0 ymax=4 legenda="y = \left( 1 + \dfrac{1}{x} \right)^{x}" titolo="Für $x \to +\infty$ steigt die Funktion $y = \left( 1 + \dfrac{1}{x} \right)^{x}$ und nähert sich der Geraden $y = e$"}

:::

:::teorema{#limiti-esponenziali-logaritmici titolo="Grenzwerte aufgrund des Grenzwerts der Zahl und"}
Für jede reelle Zahl $k$ und $a > 0$ haben wir
$$
\lim_{x \to \pm\infty} \left( 1 + \frac{k}{x} \right)^{x} = e^{k} ,
\qquad
\lim_{x \to 0} (1 + x)^{\frac{1}{x}} = e ,
$$
$$
\lim_{x \to 0} \frac{\ln (1 + x)}{x} = 1 ,
\qquad
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1 ,
\qquad
\lim_{x \to 0} \frac{a^{x} - 1}{x} = \ln a ,
\qquad
\lim_{x \to 0} \frac{(1 + x)^{k} - 1}{x} = k .
$$
Dieser Grenzwertn folgen einer Änderung der Variablen.

- Für $k \neq 0$ stellt sich $t = \dfrac{x}{k}$, die neigt zu unendlich, und es hat $\left( 1 + \dfrac{k}{x} \right)^{x} = \left[ \left( 1 + \dfrac{1}{t} \right)^{t} \right]^{k}$, die strebt gegen $e^{k}$. Für $k = 0$ ist die Funktion $1 = e^{0}$ wert.
- Mit $t = \dfrac{1}{x}$, die in die Unendlichkeit als $x \to 0$ neigt, erhalten wir $(1 + x)^{\frac{1}{x}} = \left( 1 + \dfrac{1}{t} \right)^{t}$, die sich $e$ nähert.
- Durch die Eigenschaften der Logarithmen, $\dfrac{\ln(1 + x)}{x} = \ln (1 + x)^{\frac{1}{x}}$, die sich $\ln e = 1$ nähert.
- Mit $t = e^{x} - 1$, die $0$ nähert, haben wir $x = \ln (1 + t)$, also $\dfrac{e^{x} - 1}{x} = \dfrac{t}{\ln(1 + t)}$, die $1$ nähert.
- Da $a^{x} = e^{x \ln a}$, für $a \neq 1$ es gilt $\dfrac{a^{x} - 1}{x} = \dfrac{e^{x \ln a} - 1}{x \ln a} \cdot \ln a$, die tendenziell $\ln a$; für $a = 1$ die Funktion ist gültig $0 = \ln 1$.
- Da $(1 + x)^{k} = e^{k \ln (1 + x)}$, für $k \neq 0$ haben wir $\dfrac{(1 + x)^{k} - 1}{x} = \dfrac{e^{k \ln(1 + x)} - 1}{k \ln (1 + x)} \cdot k \cdot \dfrac{\ln (1 + x)}{x}$, die sich $1 \cdot k \cdot 1 = k$ nähert.

Zum Beispiel $\displaystyle\lim_{x \to 0} \frac{\ln (1 + 3x)}{x} = \lim_{x \to 0} 3 \cdot \frac{\ln (1 + 3x)}{3x} = 3$, und $\displaystyle\lim_{x \to 0} \frac{\sqrt{1 + x} - 1}{x} = \frac{1}{2}$, mit $k = \dfrac{1}{2}$.
:::

:::esempio{titolo="Eine unbestimmte Form des Typs ein hoch bis unendlich"}
Der Grenzwert $\displaystyle\lim_{x \to +\infty} \left( \frac{x + 2}{x} \right)^{3x}$ hat die Form $1^{\infty}$, weil die Basis $1$ nähert. Schreiben Sie die Basis als $1 + \dfrac{2}{x}$ und verwenden Sie die Gesetze der Exponenten:
$$
\left( \frac{x + 2}{x} \right)^{3x} = \left( 1 + \frac{2}{x} \right)^{3x} = \left[ \left( 1 + \frac{2}{x} \right)^{x} \right]^{3} .
$$
Bei des bekannten Grenzwerts mit $k = 2$ nähert sich die Potenz $\left( 1 + \dfrac{2}{x} \right)^{x}$ $e^{2}$, so dass der Grenzwert $\left( e^{2} \right)^{3} = e^{6}$ entspricht.
:::

## Unendlich kleine und unendlich große Größen

:::definizione{#infinitesimi titolo="Unendlich kleine und unendlich große Größen"}
Eine Funktion $f$ ist ein **unendliches**für $x \to x_0$ wenn $\displaystyle\lim_{x \to x_0} f(x) = 0$, und ist ein**unendlich** für $x \to x_0$, wenn der Grenzwert $+\infty$, $-\infty$ oder unendlich ohne Vorzeichen ist. Die gleiche Definition gilt für $x \to \pm\infty$. Zum Beispiel, $x \to 0$, die Aufgaben $x^2$, $\sin x$, $1 - \cos x$ und $e^{x} - 1$ Sie sind unendlich, während $\dfrac{1}{x^2}$ Er ist ein unendlicher Mann. Für $x \to +\infty$ sind die Funktionen $e^{x}$ und $\ln x$ unendlich, und $\dfrac{1}{x}$ ist ein unendliches. Der Quotient von zwei Unendlichkeiten ist eine Form $\dfrac{0}{0}$, und der Quotient von zwei Unendlichkeiten ist eine Form $\dfrac{\infty}{\infty}$; daher werden unendliche und unendliche Unterschiede mit dem Rand ihres Quotients verglichen.
:::

:::definizione{#confronto-infinitesimi titolo="Vergleich von Unendlichkeiten"}
$f$ und $g$ seien zwei unendliche Simalen wie $x \to x_0$, $g(x) \neq 0$ für $x \neq x_0$ nahe $x_0$. Betrachten wir der Grenzwert $\displaystyle\lim_{x \to x_0} \frac{f(x)}{g(x)}$.

- Wenn der Grenzwert $0$ ist, dann ist $f$ ein unendlicher Wert von **höherer Ordnung** als $g$, was bedeutet, dass es $0$ schneller nähert.
- Wenn der Rand eine Zahl $\ell \neq 0$ ist, dann sind $f$ und $g$ unendliche Simalen derselben Ordnung. Insbesondere, wenn $\ell = 1$, dann $f$ und $g$ sind **äquivalent**, und wir schreiben $f(x) \sim g(x)$.
- Wenn der Grenzwert unendlich ist, dann ist $f$ ein unendliches Unendlichkeitszeichen niedrigerer Ordnung als $g$.
- Wenn der Grenzwert nicht existiert, können die beiden Infinitesimals nicht auf diese Weise verglichen werden.

Ein unendlicher $f$ ist in Ordnung $\alpha > 0$ relativ zu $x$ als $x \to 0$, wenn $\dfrac{f(x)}{x^{\alpha}}$ eine andere Zahl als $0$ annähert. Aus den Standardgrenzwerte ergibt sich, dass als $x \to 0$
$$
\sin x \sim x ,
\qquad
\tan x \sim x ,
\qquad
\ln (1 + x) \sim x ,
\qquad
e^{x} - 1 \sim x ,
\qquad
1 - \cos x \sim \frac{x^2}{2} .
$$
$1 - \cos x$ ist daher ein unendliches Symbol der Ordnung $2$, das heißt, von höherer Ordnung als $x$, und $\sin x$ ist ein unendliches Symbol der Ordnung $1$.

::grafico{f="x;1-cos(x)" xmin=-2 xmax=2 ymin=-2 ymax=2 uguale=1 legenda="y = x;y = 1 - \cos x" titolo="Für $x$ nahe bei $0$ sind die Werte von $1 - \cos x$ viel kleiner als die von $x$, weil $1 - \cos x$ eine unendlich kleine Größe der Ordnung $2$ ist"}

:::

:::teorema{#sostituzione-infinitesimi titolo="Prinzip der Substitution unendlicher Werte"}
Angenommen $f \sim f_1$ und $g \sim g_1$ als $x \to x_0$. Dann gilt
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f_1(x)}{g_1(x)} ,
$$
in dem Sinne, dass, wenn eine der beiden Grenzwerte existiert, die andere auch existiert und die beiden Grenzwerte gleich sind. Tatsächlich
$$
\frac{f(x)}{g(x)} = \frac{f(x)}{f_1(x)} \cdot \frac{f_1(x)}{g_1(x)} \cdot \frac{g_1(x)}{g(x)} ,
$$
und der erste und letzte Faktor sind bei $1$. Außerdem können in einer Summe von Unendlichkeiten höhere Ordnungen vernachlässigt werden: z.B. $x + 3x^2 \sim x$ mal $x \to 0$, weil $\dfrac{x + 3x^2}{x} = 1 + 3x$ bei $1$ liegt.

Dieses Prinzip erlaubt es, jedes unendliche durch ein einfacheres zu ersetzen. Zum Beispiel seit $\sin (3x) \sim 3x$ und $e^{2x} - 1 \sim 2x$,
$$
\lim_{x \to 0} \frac{\sin (3x)}{e^{2x} - 1} = \lim_{x \to 0} \frac{3x}{2x} = \frac{3}{2} .
$$
:::

:::attenzione
Diese Substitution gilt für Faktoren in einem Produkt oder Quotient, nicht aber für die Bedingungen eines Unterschieds. In der Grenzwert $\displaystyle\lim_{x \to 0} \frac{\tan x - \sin x}{x^3}$, $\tan x$ und $\sin x$ durch $x$ zu ersetzen, würde $\dfrac{0}{x^3} = 0$ geben, was falsch ist. Schreib stattdessen den Zähler als Produkt:
$$
\tan x - \sin x = \frac{\sin x}{\cos x} - \sin x = \frac{\sin x \, (1 - \cos x)}{\cos x} = \tan x \, (1 - \cos x) \sim x \cdot \frac{x^2}{2} ,
$$
also ist der Grenzwert gleich $\dfrac{1}{2}$.
:::

:::definizione{#confronto-infiniti titolo="Wachstumsvergleich"}
Es seien $f$ und $g$ zwei unendliche $x \to x_0$ oder $x \to \pm\infty$. Wenn $\dfrac{f(x)}{g(x)}$ endlose Zelte, $f$ ist eine unendliche von **Obere Ordnung** zu $g$; wenn sie auf eine andere Zahl als $0$, die beiden unendlichen sind von der gleichen Reihenfolge; wenn neigt zu $0$, $f$ ist niedrigerer Ordnung. Für $x \to +\infty$ ist ein Polynom der Grad $n$ eine unendliche Ordnung $n$ im Vergleich zu $x$. Zum Beispiel ist $x^2 + 1$ größer als $x$, weil $\dfrac{x^2 + 1}{x}$ bei $+\infty$ liegt.

In einer Summe von unendlich großen Funktionen können die Terme unterer Ordnung vernachlässigt werden. Die Regel für Grenzwerte rationaler Funktionen in der Unendlichkeit ist ein besonderer Fall dieses Prinzips. Als $x \to +\infty$ hat die Funktion $\dfrac{x^3 + x}{2x^3 - 5}$ zum Beispiel denselben Grenzwert wie $\dfrac{x^3}{2x^3} = \dfrac{1}{2}$.
:::

:::teorema{#gerarchia-infiniti titolo="Wachstumshierarchie"}
Als $x \to +\infty$, mit $\alpha > 0$ und $a > 1$, haben wir
$$
\lim_{x \to +\infty} \frac{\ln x}{x^{\alpha}} = 0 ,
\qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0 .
$$
Daher wächst der Logarithmus, wie $x \to +\infty$, langsamer als jede Potenz von $x$, und jede Potenz von $x$ wächst langsamer als jedes Exponential mit Basis größer als $1$. Von zwei Exponentialen mit $1 < a < b$ wächst das mit der größeren Basis schneller, weil $\dfrac{a^{x}}{b^{x}} = \left( \dfrac{a}{b} \right)^{x}$ $0$ nähert. Die beiden Grenzwerte werden anhand der l'Hôpital's Regel im Kapitel über Theoreme der Differentialrechnung nachgewiesen.

Zum Beispiel, die Teilung des Zählers und Nenner durch $2^{x}$
$$
\lim_{x \to +\infty} \frac{x^3 + 2^{x}}{3 \cdot 2^{x} - x^5} = \lim_{x \to +\infty} \frac{\dfrac{x^3}{2^{x}} + 1}{3 - \dfrac{x^5}{2^{x}}} = \frac{0 + 1}{3 - 0} = \frac{1}{3} .
$$
:::

## Grenzwerte von Folgen

:::definizione{#successioni titolo="Folgen"}
Eine **Nachfolge** ist eine Funktion, die mit jeder natürlichen Zahl $n$ eine reelle Zahl $a_n$, die Bezeichnung $n$-ste der Folge verbindet. Normalerweise beginnt $n$ bei $0$ oder $1$. Die Folge $a_n = \dfrac{1}{n}$ mit $n \geq 1$ hat zum Beispiel die Terme $1, \dfrac{1}{2}, \dfrac{1}{3}, \dfrac{1}{4}, \ldots$ und die Terme der Folge $a_n = (-1)^n$ wechseln zwischen $1$ und $-1$.
:::

:::definizione{#limite-successione titolo="Grenzwert einer Folge"}
Die Variable $n$ nimmt nur natürliche Werte an, so dass für eine Folge nur der Grenzwert für $n \to +\infty$ untersucht wird. Es wird $\displaystyle\lim_{n \to +\infty} a_n = \ell$ geschrieben, wenn für jeden $\varepsilon > 0$ eine Zahl $N$ vorhanden ist, die $|a_n - \ell| < \varepsilon$ für jeden $n > N$ beträgt. In diesem Fall wird die Reihenfolge als **konvergierend** bezeichnet. Wenn $a_n$ auf $+\infty$ oder $-\infty$ mit der gleichen Definition abstellt, wird die Folge **divergiert**; wenn der Grenzwert nicht existiert, wird die Folge als unregulär bezeichnet.

Zum Beispiel wird $a_n = \dfrac{2n + 1}{n} = 2 + \dfrac{1}{n}$ zu $2$. $|a_n - 2| = \dfrac{1}{n}$, und die Ungleichung $\dfrac{1}{n} < \varepsilon$ gilt für $n > \dfrac{1}{\varepsilon}$; mit $\varepsilon = \dfrac{1}{100}$, alle Terme mit $n > 100$ sind von $2$ weniger als ein Cent. Die Reihenfolge $(-1)^n$ ist unregulär, da ihre Bedingungen weiter von $1$ auf $-1$ steigen.
:::

:::teorema{#successioni-funzioni titolo="Grenzwerte von Folgen und Funktionen"}
$a_n = f(n)$, wobei $f$ eine Funktion ist, die in einer Umgebung von $+\infty$ definiert ist. Wenn $\displaystyle\lim_{x \to +\infty} f(x) = L$, ob endlich oder unendlich, dann $\displaystyle\lim_{n \to +\infty} a_n = L$.

Der Satz erlaubt die Berechnung der Grenzwert einer Reihenfolge mit den bemerkenswerten Regeln und Grenzwerte der Funktionen; der Beweis wird an der Universität studiert. Zum Beispiel
$$
\lim_{n \to +\infty} \frac{n^2 + 1}{3n^2} = \frac{1}{3} ,
\qquad
\lim_{n \to +\infty} \left( 1 + \frac{1}{n} \right)^{n} = e ,
\qquad
\lim_{n \to +\infty} \frac{\ln n}{n} = 0 .
$$
:::

:::teorema{#progressioni titolo="Grenzwerte der Fortschritte"}
Eine arithmetische Folge mit gemeinsamer Differenz $d$ hat Glieder $a_n = a_1 + (n - 1)\,d$. Als $n \to +\infty$, es divergiert zu $+\infty$, wenn $d > 0$, divergiert zu $-\infty$, wenn $d < 0$, und ist konstant, wenn $d = 0$.

Eine geometrische Folge des ersten Terms $a_1 \neq 0$ und Grund $q$ hat $a_n = a_1\,q^{\,n-1}$ Termine, also hängt sein Grenzwert von des Randes von $q^n$ ab:

- wenn $q > 1$, dann $q^n$ nähert sich $+\infty$.
- wenn $q = 1$, dann $q^n = 1$ für alle $n$.
- wenn $-1 < q < 1$, dann $q^n$ nähert sich $0$.
- wenn $q \leq -1$, dann $q^n$ hat keinen Grenzwert, weil seine Bedingungen ändern sich Vorzeichen bei jedem Schritt.

Für $q \neq 1$ ist die Summe der ersten $n$ Terme einer geometrischen Folge
$$
S_n = a_1 \cdot \frac{1 - q^n}{1 - q} .
$$
Wenn $-1 < q < 1$, der Term $q^n$ $0$, so $S_n$ $\dfrac{a_1}{1 - q}$ nähert. Zum Beispiel, mit $a_1 = 1$ und $q = \dfrac{1}{2}$, die Summe $1 + \dfrac{1}{2} + \dfrac{1}{4} + \ldots + \dfrac{1}{2^{n-1}}$ ist $S_n = 2 \left( 1 - \dfrac{1}{2^n} \right)$, und neigt $2$ mal $n \to +\infty$.
:::
