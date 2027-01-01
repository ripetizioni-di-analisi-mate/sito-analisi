---
titolo: "Grenzwerte und Stetigkeit"
sommario: "Bedeutung und Berechnung von Grenzwerten, unbestimmte Ausdrücke, Asymptoten, Stetigkeit, Nullstellensatz und Extremwertsatz von Weierstraß."
---

## Endlicher Grenzwert an einer Stelle

:::definizione{#limite-finito titolo="Endlicher Grenzwert an einer Stelle"}
Die Funktion $f$ sei auf einem offenen Intervall definiert, das $x_0$ enthält. Ausgenommen sein darf höchstens der Punkt $x_0$. Man schreibt
$$
\lim_{x \to x_0} f(x) = L
$$
wenn für jeden $\varepsilon > 0$er $\delta > 0$er so vorhanden ist, dass für jeden $x$er in der Definitionsmenge,
$$
0 < |x - x_0| < \delta \implies |f(x) - L| < \varepsilon .
$$
Mit anderen Worten: $f(x)$ ist nahe bei $L$ so viel Sie wollen, innerhalb der Toleranz $\varepsilon$, sofern $x$ ist ziemlich nah an $x_0$, innerhalb der Entfernung $\delta$. Die Bedingung $0 < |x - x_0|$ schließt der Punkt $x_0$ aus, so dass der Wert $f(x_0)$, falls vorhanden, nicht zählt. Für $\displaystyle\lim_{x \to 1} (2x + 3) = 5$, $\varepsilon$, $|(2x + 3) - 5| = 2\,|x - 1|$, das ist weniger als $\varepsilon$, wenn $|x - 1| < \dfrac{\varepsilon}{2}$; also $\delta = \dfrac{\varepsilon}{2}$.

::grafico{f="2*x+3" area="6;4;0.5;1.5" segmenti="-1,4,3,4;-1,6,3,6;0.5,0,0.5,4;1.5,0,1.5,6" punti="1,5,pieno" xmin=-1 xmax=3 ymin=-1 ymax=9 legenda="y = 2x + 3" titolo="Mit $\varepsilon = 1$ und $\delta = \dfrac{1}{2}$ liegt für $0 < |x - 1| < \dfrac{1}{2}$ der Wert $2x + 3$ im Streifen $4 < y < 6$"}

:::

:::definizione{#limite-destro-sinistro titolo="Rechts- und linksseitiger Grenzwert"}
Wenn in der Definition der Grenzwerte nur die $x > x_0$ wird die **rechtsseitiger Grenzwert**, $\displaystyle\lim_{x \to x_0^+} f(x)$; mit den Alleinstehenden $x < x_0$ wird die **linksseitiger Grenzwert**, $\displaystyle\lim_{x \to x_0^-} f(x)$. Der Grenzwert existiert *genau dann, wenn* Die rechte und der linksseitige Grenzwert sind gleich. Sie dienen für die Funktionen, die in einzelnen Abschnitten definiert sind, an den Stellen, wo man von einer Formel zur anderen wechselt. Für die Funktion, die $5$ für $0 < x \leq 2$ und $8$ für $x > 2$, der linksseitige Grenzwert in $2$ ist $5$ und der rechtsseitige Grenzwert ist $8$, so dass der Grenzwert in $2$ nicht existiert.

::grafico{linee="0,5 2,5;2,8 5,8" punti="0,5,vuoto;2,5,pieno;2,8,vuoto" segmenti="2,0,2,5" xmin=-1 xmax=5 ymin=-1 ymax=9 titolo="Die Funktion hat den Wert $5$ für $0 < x \leq 2$ und $8$ für $x > 2$. Daher ist an der Stelle $x = 2$ der linksseitige Grenzwert $5$ und der rechtsseitige Grenzwert $8$"}

:::

## Unendliche Grenzwerte und Grenzwerte im Unendlichen

:::definizione{#limiti-infiniti titolo="Unendliche Grenzwerte und Grenzwerte im Unendlichen"}
Die anderen Fälle sind in der gleichen Weise definiert, mit Halbgeraden an Stelle von Umgebungen einer Zahl.

- $\displaystyle\lim_{x \to x_0} f(x) = +\infty$ wenn für jedes $M$ $\delta > 0$ vorhanden ist, so dass $f(x) > M$ für $0 < |x - x_0| < \delta$, d. h. wenn nahe $x_0$ die Werte von $f$ jeden Schwellenwert überschreiten. Der Grenzwert $-\infty$ ist in gleicher Weise definiert.
- $\displaystyle\lim_{x \to +\infty} f(x) = L$ wenn für jedes $\varepsilon > 0$ $N$ vorhanden ist, so dass $|f(x) - L| < \varepsilon$ für $x > N$, d.h. wenn bei großen Werten der Variable die Werte von $f$ nahe bei $L$ bleiben. Der Grenzwert als $x \to -\infty$ ist in gleicher Weise definiert.
- $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$ wenn für jedes $M$ vorhanden ist $N$ sodass $f(x) > M$ für $x > N$.

Zum Beispiel $\dfrac{1}{x} \to 0$ mal $x \to +\infty$, $\dfrac{1}{x^2} \to +\infty$ mal $x \to 0$, während $\dfrac{1}{x}$ bei $+\infty$ mal $x \to 0^+$ und $-\infty$ mal $x \to 0^-$ liegt. In den Wirtschaftsmodellen beschreibt der Grenzwert für $x \to +\infty$, was bei großen Mengen geschieht; z.B. die durchschnittlichen Kosten $\dfrac{200}{q} + 12$ liegt bei $12$ mal $q \to +\infty$.

::grafico{f="1/x" xmin=-5 xmax=5 ymin=-5 ymax=5 legenda="y = \dfrac{1}{x}" titolo="$\dfrac{1}{x}$ strebt gegen $0$ für $x \to \pm\infty$. Die $x$-Achse ist also eine waagerechte Asymptote. Die Funktion strebt gegen $+\infty$ für $x \to 0^+$ und gegen $-\infty$ für $x \to 0^-$"}

:::

## Rechenregeln und unbestimmte Formen

:::teorema{#algebra-dei-limiti titolo="Rechenregeln für Grenzwerte"}
Wenn $f(x) \to A$ und $g(x) \to B$, mit $A$ und $B$ reellen Zahlen, dann
$$
f(x) \pm g(x) \to A \pm B,
\qquad
f(x)\,g(x) \to A\,B,
\qquad
\frac{f(x)}{g(x)} \to \frac{A}{B} \quad (B \neq 0) .
$$
Die Grenzwerte gelten für die Konventionen $+\infty + \infty = +\infty$, $a + \infty = +\infty$ für die wirklichen $a$, $a \cdot (+\infty) = +\infty$ für $a > 0$, $\dfrac{a}{\pm\infty} = 0$ und $\dfrac{a}{0^{+}} = +\infty$ für $a > 0$. Für die **unbestimmten Formen**
$$
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \qquad 1^{\infty}, \qquad 0^{0}, \qquad \infty^{0},
$$
für die das Ergebnis von den Funktionen abhängt und durch Umwandlung des Ausdrucks gefunden werden muss. Die elementaren Funktionen (Polynome, Wurzeln, Exponentielle, Logarithmus, Goniometrie) an den Punkten innerhalb ihrer Definitionsmenge haben ihr Grenzwertn, so dass an diesen Punkten den Grenzwert für **Substitution**, wie in $\displaystyle\lim_{x \to 2} (x^2 + 1) = 5$ berechnet wird.
:::

:::osservazione{#tecniche-forme-indeterminate titolo="Verfahren zur Auflösung unbestimmter Formen"}
Drei Techniken behandeln die häufigsten unbestimmten Formen.

- **Factorization** übernimmt die Form $\dfrac{0}{0}$ für Quotiente von Polynomen. Der Zähler und Nenner verschwinden bei $x_0$, also enthalten beide den gemeinsamen Faktor $x - x_0$, der absagt. Zum Beispiel $\dfrac{x^2 - 9}{x - 3} = \dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$ für $x \neq 3$, und der Grenzwert als $x \to 3$ ist $6$.
- **Erfassung** der höchsten Potenz für $\dfrac{\infty}{\infty}$ mit $x \to \pm\infty$, wie in $\dfrac{2x^2 + 1}{x^2 - 3x} = \dfrac{2 + \dfrac{1}{x^2}}{1 - \dfrac{3}{x}} \to 2$. Wie bei Folgen hängt der Rand eines Quotients von Polynomen in Unendlichkeit davon ab, wie ihre Grade miteinander vergleichen.
- **Regulierung** für $+\infty - \infty$ mit Wurzeln. Multiplikation und Division durch die Summe macht den Zähler zu einem Unterschied von Quadraten. Zum Beispiel
$$
\sqrt{x^2 + x} - x = \frac{x}{\sqrt{x^2 + x} + x} = \frac{1}{\sqrt{1 + \dfrac{1}{x}} + 1} \to \frac{1}{2} \quad (x \to +\infty) .
$$
:::

## Wichtige Grenzwerte und Vergleich von Wachstumsraten

:::teorema{#limiti-notevoli titolo="Wichtige Grenzwerte"}
Die folgenden Grenzwerte sind eingehalten:
$$
\lim_{x \to \pm\infty} \left( 1 + \frac{1}{x} \right)^{x} = e,
\qquad
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1,
\qquad
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1,
\qquad
\lim_{x \to 0} \frac{\sin x}{x} = 1 .
$$
Die erste Erweiterung des Grenzwerts auf die Funktionen, die $e$ im Thema Folgen und Reihen definiert, und wird übernommen; die zweite folgt von der ersten Stelle, indem $x = \dfrac{1}{t}$, und die dritte von der zweiten und die zweite, indem $y = e^{x} - 1$; für die vierte wird auf das Argument der Analysegrenzen 1 verwiesen. Sie werden verwendet, indem man den Ausdruck auf einen von ihnen mit einem Substitution zurückführt; zum Beispiel für $r > 0$ und $t = \dfrac{x}{r}$,
$$
\lim_{x \to +\infty} \left( 1 + \frac{r}{x} \right)^{x} = \lim_{t \to +\infty} \left[ \left( 1 + \frac{1}{t} \right)^{t} \right]^{r} = e^{r} ,
$$
der stetige Compoundierungsfaktor mit der Rate $r$ ist. Der bekannte Grenzwertn werden zur Berechnung der Ableitungen von $\ln x$, $e^{x}$ und $\sin x$ verwendet.
:::

:::teorema{#gerarchia-infiniti titolo="Wachstumsvergleich"}
Als $x \to +\infty$, mit $a > 1$, $\alpha > 0$ und $\beta > 0$,
$$
\lim_{x \to +\infty} \frac{(\ln x)^{\beta}}{x^{\alpha}} = 0,
\qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0 .
$$
Mit anderen Worten, jedes Exponential mit Basis größer als $1$ wächst schneller als jede Macht, und jede Macht wächst schneller als jede Kraft des Logarithmus. In einem Quotient oder Summe von Termen, die zur Unendlichkeit neigen, faktorisieren Sie den Term, der am schnellsten wächst, wie in $\dfrac{x^3 + 2^{x}}{3 \cdot 2^{x}} = \dfrac{\dfrac{x^3}{2^{x}} + 1}{3} \to \dfrac{1}{3}$.

::grafico{f="x^3;exp(x)" punti="1.857,6.406,pieno;4.536,93.35,pieno" segmenti="4.536,0,4.536,93.35" xmin=-1 xmax=6 ymin=-20 ymax=180 legenda="y = x^3;y = e^{x}" titolo="Die Graphen von $x^3$ und $e^{x}$ schneiden sich in $x \approx 1{,}86$ und $x \approx 4{,}54$. Für $x > 4{,}54$ ist näherungsweise $e^{x}$ größer als $x^3$ und es gilt $\dfrac{x^3}{e^{x}} \to 0$"}

:::

## Asymptoten

:::definizione{#asintoti titolo="Senkrechte, waagerechte und schiefe Asymptoten"}
Ein **Asymptote** ist eine Gerade, der das Diagramm unabsehbar nahe kommt.

- Die Gerade $x = x_0$ ist eine**vertikale Asymptote**, wenn mindestens eine der einseitigen Grenzwerte von $f$, als $x \to x_0^+$ oder als $x \to x_0^-$ unendlich ist. Suchen Sie nach vertikalen Asymptoten an Punkten, die von der Definitionsmenge und an ihren offenen Endpunkten ausgeschlossen sind.
- Die Gerade $y = L$ ist eine (rechts) **horizontale Asymptote** wenn $\displaystyle\lim_{x \to +\infty} f(x) = L$; ebenfalls bei $-\infty$.
- Die Gerade $y = m x + q$ mit $m \neq 0$ ist eine (rechts) **oblique asymptote** wenn $\displaystyle\lim_{x \to +\infty} \big( f(x) - m x - q \big) = 0$.

Um die schräge Asymptote zu finden, wenn $f(x) \to \pm\infty$ als $x \to +\infty$, berechnen wir
$$
m = \lim_{x \to +\infty} \frac{f(x)}{x},
\qquad
q = \lim_{x \to +\infty} \big( f(x) - m x \big) ,
$$
und das Asymptote existiert, wenn beide Grenzwerte sind vorbei und $m \neq 0$. Die Formeln folgen der Definition, denn wenn $f(x) - m x - q \to 0$ geteilt durch $x$, dann wird $\dfrac{f(x)}{x} - m \to 0$ erreicht.
:::

:::esempio{titolo="Asymptoten einer rationalen Funktion"}
Die Funktion $f(x) = \dfrac{x^2 + 1}{x - 1}$ ist für $x \neq 1$ definiert. An der ausgeschlossenen Stelle entspricht der Zähler $2$ und der Nenner strebt gegen $0$, positiv von rechts und negativ von links, also $f(x) \to +\infty$ als $x \to 1^+$ und $f(x) \to -\infty$ als $x \to 1^-$, daher ist die Gerade $x = 1$ ein vertikales Asymptote. Als $x \to \pm\infty$ divergiert die Funktion, weil der Zähler einen höheren Grad hat, also keine horizontalen Asymptoten vorhanden sind. Für die schräge Asymptote
$$
m = \lim_{x \to \pm\infty} \frac{x^2 + 1}{x\,(x - 1)} = 1,
\qquad
q = \lim_{x \to \pm\infty} \left( \frac{x^2 + 1}{x - 1} - x \right) = \lim_{x \to \pm\infty} \frac{x + 1}{x - 1} = 1 ,
$$
Die Gerade $y = x + 1$ ist also eine schräge Asymptote sowohl rechts als auch links.

::grafico{f="(x^2+1)/(x-1)" asintoti="x=1" segmenti="-6,-5,8,9" xmin=-6 xmax=8 ymin=-12 ymax=16 titolo="Graph von $f(x) = \dfrac{x^2 + 1}{x - 1}$ mit senkrechter Asymptote $x = 1$ und schräger Asymptote $y = x + 1$ (gestrichelt)"}

:::

## Stetigkeit

:::definizione{#continuita titolo="Stetige Funktion"}
Eine Funktion $f$, definiert in einem Bereich, der $x_0$ enthält, ist **stetig** in $x_0$, wenn
$$
\lim_{x \to x_0} f(x) = f(x_0) ,
$$
Wenn der Grenzwert existiert, ist sie endlich und stimmt mit dem Wert der Funktion überein. Die Funktion wird in einem Bereich fortgesetzt, wenn sie an jedem Punkt des Bereichs fortgesetzt wird; in den geschlossenen Enden des Bereichs wird die rechte oder linke Grenzwert verwendet. Die elementaren Funktionen sind in ihrer Definitionsmenge stetig, und Summen, Produkte, Quotient (wo der Nenner nicht storniert) und stetigen Funktionen Zusammensetzungen sind stetig. Das Diagramm einer stetigen Funktion über einen Bereich wird verfolgt, ohne den Bleistift vom Blatt zu entfernen.
:::

:::definizione{#discontinuita titolo="Unstetigkeitsstellen"}
Wenn $f$ nicht in $x_0$ stetig ist, ist der Punkt **Unruhe**, und es werden drei Fälle unterschieden.

- **Eliminierbar**: Der Grenzwert existiert als Endwert und $f$ in $x_0$ hat einen anderen Wert als der Grenzwert oder ist nicht definiert. Durch die Neudefinition von $f(x_0)$ als der Grenzwert wird die Funktion stetig. Zum Beispiel ist $\dfrac{x^2 - 1}{x - 1}$ nicht definiert in $1$, aber sein Grenzwert ist $2$.
- **Schlauch**: Die linken und rechten Grenzwerte existieren und sind unterschiedlich; ihr Unterschied ist die Breite des Sprungs.
- **Zweitartige Art**: Mindestens eine der linken und rechten Grenzwerte ist unendlich oder nicht vorhanden, wie bei $\dfrac{1}{x}$ in $0$.

Die Funktion gleich $5$ für $0 < x \leq 2$ und $8$ für $x > 2$ hat eine Sprungstelle bei $x = 2$ der Größe $8 - 5 = 3$.

::grafico{f="x+1" punti="1,2,vuoto" segmenti="1,0,1,2" xmin=-2 xmax=4 ymin=-1 ymax=5 legenda="y = \dfrac{x^2 - 1}{x - 1}" titolo="Der Graph von $\dfrac{x^2 - 1}{x - 1}$ ist die Gerade $y = x + 1$ ohne den Punkt $(1, 2)$. Daher ist die Unstetigkeit in $x = 1$ hebbar"}

:::

## Sätze über stetige Funktionen

::::teorema{#teorema-degli-zeri titolo="Nullstellensatz von Bolzano"}
Lassen $f$ auf dem geschlossenen Intervall $[a, b]$ mit $f(a)$ und $f(b)$ gegenüberliegendem Vorzeichen stetig sein. Dann gibt es mindestens einen Punkt $c \in (a, b)$, so dass $f(c) = 0$.

Die Grafik ist eine unterbrechungsfreie Kurve, die einen Punkt von einer Seite der Achse $x$ zu einer anderen Seite verbindet, so dass sie die Achse trifft. Das Theorem gewährleistet, dass eine Gleichung auch dann eine Lösung hat, wenn sie nicht gelöst werden kann, und auf ihr basiert die **Zweischnittmethode**, um sie zu skalieren. Es wird berechnet $f$ am mittleren Punkt des Bereichs, es ist die Hälfte der Extreme $f$ hat das Gegenteil Vorzeichen, und es wiederholt sich. Für $f(x) = x^3 + x - 1$ ist es $f(0) = -1$ und $f(1) = 1$, also gibt es eine Null in $(0, 1)$; da $f\left( \dfrac{1}{2} \right) = -\dfrac{3}{8}$ und $f\left( \dfrac{3}{4} \right) = \dfrac{11}{64}$, die Null liegt bei $\left( \dfrac{1}{2}, \dfrac{3}{4} \right)$ und ist ungefähr $0{,}682$ wert.

::grafico{f="x^3+x-1" punti="0,-1,pieno;1,1,pieno;0.5,-0.375,pieno;0.75,0.1719,pieno;0.6823,0,vuoto" segmenti="0.5,0,0.5,-0.375;0.75,0,0.75,0.1719" xmin=-0.5 xmax=1.5 ymin=-1.5 ymax=2 titolo="$f(x) = x^3 + x - 1$ wechselt zwischen $0$ und $1$ und dann zwischen $\dfrac{1}{2}$ und $\dfrac{3}{4}$ das Vorzeichen. Die Nullstelle liegt ungefähr bei $0{,}682$"}

:::dimostrazione
Nehmen Sie $f(a) < 0 < f(b)$; der entgegengesetzte Fall ist analog. Es sei
$$
E = \{ x \in [a, b] : f(x) < 0 \} .
$$
Die Aussage $E$ enthält $a$ und ist oben durch $b$ beschränkt, also durch die **Vollständigkeit der reellen Zahlen** gibt es $c = \sup E$ und $c \in [a, b]$.

- Angenommen $f(c) < 0$. Durch das **Vorzeichen-erhaltende Eigentum** $f$ ist in einer Umgebung von $c$ negativ. Da $f(b) > 0$ haben wir $c < b$, also enthält die Umgebung Punkte von $E$ mehr als $c$. Das ist unmöglich, weil $c$ eine obere Schranke von $E$ ist.
- Angenommen $f(c) > 0$. Durch die **sign-preserving Eigenschaft** $f$ ist positiv auf einem Intervall $(c - \delta, c + \delta)$. Da $f(a) < 0$, es ist $c > a$. Kein Punkt von $(c - \delta, c]$ gehört zu $E$, und kein Punkt größer als $c$ gehört zu $E$, weil $c = \sup E$. $c - \delta$ ist somit eine obere Schranke von $E$ kleiner als $c$, was der Tatsache widerspricht, dass $c$ die kleinste obere Schranke ist.

Daher gilt $f(c) = 0$. Schließlich $c \neq a$ und $c \neq b$, weil $f(a) \neq 0$ und $f(b) \neq 0$, also $c \in (a, b)$.
:::
::::

:::richiamo{titolo="Vollständigkeit der reellen Zahlen"}
Jede nicht-leere Menge von reellen Zahlen, die oben beschränkt ist, hat ein Supremum, das heißt, eine obere Schranke kleiner oder gleich jeder anderen oberen Schranke.
:::

:::richiamo{titolo="Vorzeichenerhaltung"}
Wenn $f$ stetig bei $x_0$ und $f(x_0) \neq 0$ ist, dann hat $f$ das Vorzeichen $f(x_0)$ an jedem Punkt eines Viertels von $x_0$.
:::

::::teorema{#valori-intermedi titolo="Zwischenwertsatz"}
$f$ wird im Intervall $[a, b]$ stetig sein. Dann nimmt $f$ jeden Wert zwischen $f(a)$ und $f(b)$.

Das Theorem dient dazu festzustellen, dass eine Gleichung $f(x) = k$ eine Lösung hat und das Bild einer stetigen Funktion zu bestimmen. Zum Beispiel $f(x) = x^2$ ist stetig auf $[1, 3]$, mit $f(1) = 1$ und $f(3) = 9$, dann nimmt es den Wert $5$ an einem Punkt von $(1, 3)$, das ist $\sqrt{5}$.

:::dimostrazione
$y_0$ sei ein Wert zwischen $f(a)$ und $f(b)$. Wenn $y_0 = f(a)$ oder $y_0 = f(b)$, wird der Wert an einem Endpunkt genommen. Ansonsten liegt $y_0$ streng zwischen $f(a)$ und $f(b)$; definieren
$$
g(x) = f(x) - y_0 .
$$
Die Funktion $g$ ist stetig auf $[a, b]$, weil es der Unterschied zwischen $f$ und einer Konstante ist. Die Zahlen $g(a) = f(a) - y_0$ und $g(b) = f(b) - y_0$ haben gegenüberliegende Vorzeichen, so dass durch **Bozenano's Satz** gibt es $c \in (a, b)$ mit $g(c) = 0$, das heißt $f(c) = y_0$.
:::
::::

:::richiamo{titolo="Nullstellensatz von Bolzano"}
Wenn $f$ stetig auf $[a, b]$ und $f(a)$ und $f(b)$ gegenüberliegende Vorzeichen haben, gibt es $c \in (a, b)$ mit $f(c) = 0$.
:::

:::teorema{#weierstrass titolo="Extremwertsatz von Weierstraß"}
$f$ auf dem geschlossenen und beschränkten Intervall $[a, b]$ stetig sein. Dann $f$ hat ein Maximum und ein Minimum auf $[a, b]$, das heißt, es gibt $x_1, x_2 \in [a, b]$ solche, dass
$$
f(x_1) \leq f(x) \leq f(x_2) \qquad \text{für alle } x \in [a, b] .
$$
Jede Voraussetzung ist notwendig, um beide Extrema zu garantieren. In einem offenen Intervall kann das Maximum fehlschlagen; zum Beispiel $f(x) = x$ auf $(0, 1)$ nimmt Werte so nahe an $1$ wie wir wollen, aber nie den Wert $1$. Ohne Stetigkeit kann das Maximum auch bei geschlossenem Intervall nicht existieren, wie bei der Funktion $x$ für $0 \leq x < 1$ und $0$ bei $x = 1$. Das Theorem garantiert, dass das Maximum und das Minimum vorhanden sind, und das Kapitel über Kurvenskizze und -optimierung erklärt, wie man sie mit Ableitungen findet. Dieses Theorem wird auch unter Verwendung der Vollständigkeit der reellen Zahlen nachgewiesen.

::grafico{f="x+0*sqrt(x*(1-x))" punti="0,0,vuoto;1,1,vuoto" segmenti="0,1,1,1;1,0,1,1" xmin=-1 xmax=2 ymin=-1 ymax=2 legenda="y = x" titolo="Auf $(0, 1)$ nimmt die Funktion $f(x) = x$ Werte beliebig nahe bei $1$ an, aber nie den Wert $1$. Sie hat daher kein Maximum und auch kein Minimum"}

:::
