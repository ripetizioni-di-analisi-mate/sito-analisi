---
titolo: "Termumformungen und Bruchterme"
sommario: "In TIEC-Aufgaben mit Monomen und Polynomen rechnen, besondere Produktformeln, Polynomdivision und das Ruffini-Verfahren anwenden, Polynome in Faktoren zerlegen sowie Bruchterme kürzen und addieren."
---

## Monome

:::definizione{#monomio titolo="Monom"}
Ein **Monom** ist ein Produkt aus einer Zahl und Variablenpotenzen mit natürlichen Exponenten, etwa $-5a^2b$ oder $\dfrac{3}{4}x^3$. Die Zahl heißt **Koeffizient**. Die Variablen mit ihren Exponenten bilden den **Variablenteil**. Der **Grad** eines Monoms ist die Summe der Exponenten aller Variablen. So hat $-5a^2b$ den Grad $2 + 1 = 3$, während sein Grad allein in der Variablen $a$ gleich $2$ ist. Eine von null verschiedene Zahl ist ein Monom vom Grad $0$.

Die Ausdrücke $\dfrac{2}{x}$ und $\sqrt{x}$ sind keine Monome, weil die Variable in einem Nenner oder unter einem Radikal erscheint. Der Abschluss hilft uns, die Bedingungen eines Polynoms zu bestellen und Berechnungen zu prüfen, wie die folgenden Regeln zeigen.
:::

:::definizione{#monomi-simili titolo="Gleichartige Monome und ihre Summe"}
Zwei Monome sind **gleichartig**, wenn sie den gleichen variablen Teil haben, wie in $3x^2y$ und $-7x^2y$. Um gleichartige Terme hinzuzufügen, behalten Sie ihren variablen Teil und fügen Sie ihre Koeffizienten mit ihren Zeichen hinzu:
$$
3x^2y - 7x^2y + x^2y = (3 - 7 + 1)\,x^2y = -3x^2y .
$$
Diese Regel folgt, indem die Vertriebseigenschaft umgekehrt angewendet wird, um den gemeinsamen variablen Teil zu berücksichtigen. Zwei anders als Begriffe, wie $x^2$ und $x^3$, können nicht in ein Monom kombiniert werden, so dass ihre Summe bleibt $x^2 + x^3$.
:::

:::teorema{#operazioni-monomi titolo="Produkt, Quotient und Potenz von Monomen"}
Die drei Operationen werden getrennt auf den Koeffizienten und Buchstaben durchgeführt, wobei die Eigenschaften der Kräfte $a^m \cdot a^n = a^{m+n}$, $a^m : a^n = a^{m-n}$ und $(a^m)^n = a^{m \cdot n}$, die sich in das Kapitel über die Kräfte, exponentiell und logarithmisch zurückverfolgen.

- Um ein **Produkt** zu finden, multiplizieren Sie die Koeffizienten und fügen Sie die Exponenten jeder Variable hinzu, wie in $(3a^2b) \cdot (-2ab^3) = -6a^3b^4$.
- Um einen **quotient** zu finden, teilen Sie die Koeffizienten und subtrahieren Sie die Exponenten, mit einem nicht Null-Divisor, wie in $\dfrac{12x^5y^2}{4x^2y} = 3x^3y$. Das Ergebnis ist nur dann ein Monom, wenn jede Variable im Divisor in der Dividende mit einem mindestens so großen Exponenten erscheint.
- Um eine **Macht** zu finden, erhöhen Sie den Koeffizienten auf diese Macht und multiplizieren Sie den Exponenten jeder einzelnen Variable mit dem äußeren Exponenten, wie in $(-2a^2b)^3 = (-2)^3a^6b^3 = -8a^6b^3$.

Der Grad des Produkts ist die Summe der Faktorgrade: $3a^2b$ Grad $3$, $-2ab^3$ Grad $4$ Grad, und $-6a^3b^4$ Grad $7$ Grad.
:::

:::attenzione
In der Leistung eines Monoms wird der Exponent aufgetragen *auch* den Koeffizienten und sein Zeichen. Zum Beispiel $(2x)^3 = 8x^3$, und das Ergebnis $2x^3$ ist falsch; mit $x = 1$ wird tatsächlich $2^3 = 8$ und nicht $2$. Ebenso $(-3x^2)^2 = 9x^4$, weil das Quadrat einer negativen Zahl positiv ist, während $-(3x^2)^2 = -9x^4$.
:::

## Polynome

:::definizione{#polinomio titolo="Polynom und Grad"}
Ein **Polynom** ist eine algebraische Summe von Monomen; jedes Monom ist ein **Termin** des Polynoms. Es wird in reduzierter Form durch Addition der ähnlichen Begriffe geschrieben. Das **Grad** eines reduzierten Polynoms ist das Maximum der Grade seiner Begriffe; der Begriff ohne Buchstaben wird **Bekannter Begriff** genannt. In einem Polynom in einem Buchstaben, wie
$$
P(x) = 2x^3 - x + 5 ,
$$
Der Grad ist $3$, der **führende Koeffizient** (der Koeffizient des höchsten Grades) ist $2$ und der konstante Term ist $5$. Das Polynom ist **geordnet**durch absteigende Kräfte von $x$ und hat einen**fehlenden Begriff**, weil es keinen quadratischen Begriff gibt.

Der **Wert** von $P(x)$ bei $x = a$ wird durch $P(a)$ bezeichnet und durch $a$ für $x$, also $P(-1) = -2 + 1 + 5 = 4$, gefunden. Die Werte $P(0)$ und $P(1)$ geben den konstanten Term bzw. die Summe der Koeffizienten an und sorgen für schnelle Überprüfungen. Der Wert $P(a)$ erscheint im restlichen Satz wieder.
:::

:::teorema{#operazioni-polinomi titolo="Algebraische Summe und Produkt von Polynomen"}
- Um **add or subtract** zu erhalten, schreiben Sie die Begriffe aus und kombinieren Sie sie gleichartige Terme. Ein Minuszeichen vor einem Polynom ändert das Zeichen von *jedem* Term, wie in $(3x^2 - x + 2) - (x^2 - 4x + 7) = 3x^2 - x + 2 - x^2 + 4x - 7 = 2x^2 + 3x - 5$.
- Um **multiplizieren** multiplizieren Sie jeden Term des ersten Polynoms mit jedem Term des zweiten, dann kombinieren Sie gleich Begriffe. Zum Beispiel
$$
\begin{aligned}
(2x - 3)(x^2 + x - 1) &= 2x^3 + 2x^2 - 2x - 3x^2 - 3x + 3 \\[6pt]
&= 2x^3 - x^2 - 5x + 3 .
\end{aligned}
$$

Diese Multiplikationsregel folgt aus der Verteilungseigenschaft. Die Anzahl der Teilprodukte ist das Produkt der Zahlen der Begriffe, hier $2 \cdot 3 = 6$, und der Grad des Produkts ist die Summe der Grade, hier $1 + 2 = 3$.
:::

:::osservazione{#grado-somma titolo="Grad einer Summe"}
Der Grad einer Summe von Polynomen ist am größten der Grad der Summanden, und kann geringer sein, wenn die maximalen Gradbedingungen beseitigt werden. Zum Beispiel $(x^2 + 3x) - (x^2 - 1) = 3x + 1$ hat $1$, obwohl die beiden Polynomen $2$. Die Quizs über den Grad eines Ausdrucks erfordern daher, zu entwickeln und zu reduzieren, bevor sie reagieren.
:::

## Binomische Formeln

::::teorema{#quadrato-binomio titolo="Quadrat eines Binoms"}
Für zwei Nummern $a$ und $b$,
$$
(a + b)^2 = a^2 + 2ab + b^2 ,
\qquad
(a - b)^2 = a^2 - 2ab + b^2 .
$$
Das Quadrat eines Binoms ist das Quadrat des ersten Wortes, plus das **doppeltes Produkt** Die beiden Begriffe plus das Quadrat der zweiten. Zum Beispiel $(3x - 2y)^2 = 9x^2 - 12xy + 4y^2$, wo $-12xy = 2 \cdot 3x \cdot (-2y)$. Die Formel ermöglicht es, ohne Wort zu multiplizieren und, im Gegenteil, ein Quadrat in der Exposition zu erkennen.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5" linee="0,0 5,0 5,5 0,5 0,0;3,0 3,5;0,3 5,3" etichette="1.5,1.5,a²;4,4,b²;4,1.5,ab;1.5,4,ab;1.5,-0.5,a;4,-0.5,b;-0.5,1.5,a;-0.5,4,b" xmin=-1.2 xmax=6 ymin=-1.2 ymax=5.8 titolo="Das Quadrat der Seitenlänge $a + b$ besteht aus einem Quadrat mit Flächeninhalt $a^2$, einem Quadrat mit Flächeninhalt $b^2$ und zwei Rechtecken mit je dem Flächeninhalt $ab$"}

:::dimostrazione
$(a + b)(a + b)$ Terme nach Termen multiplizieren ergibt $a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$. $-b$ für $b$ zu ersetzen, gibt die zweite Formel an.
:::
::::

:::teorema{#somma-per-differenza titolo="Produkt aus Summe und Differenz"}
Für zwei Nummern $a$ und $b$,
$$
(a + b)(a - b) = a^2 - b^2 .
$$
Wenn wir den Begriff mit dem Begriff multiplizieren, sind die Produkte $-ab$ und $+ba$ Gegensätze und kündigen an. Zum Beispiel $(2x + 5)(2x - 5) = 4x^2 - 25$. Die Formel hilft auch bei der mentalen Arithmetik, wie in $41 \cdot 39 = (40 + 1)(40 - 1) = 1600 - 1 = 1599$.
:::

:::teorema{#quadrato-trinomio titolo="Quadrat eines Trinoms"}
Für alle drei Zahlen $a$, $b$ und $c$,
$$
(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc .
$$
Das Quadrat eines Trinoms ist die Summe der Quadrate der drei Begriffe plus das Doppelte des Produkts jedes Paares, wobei jedes Produkt sein eigenes Zeichen trägt. Zum Beispiel
$$
(x - y + 2)^2 = x^2 + y^2 + 4 - 2xy + 4x - 4y .
$$
Das Zeichen jeder Querform ist das Produkt der Zeichen der beiden Begriffe in dem Paar, wie in $2 \cdot x \cdot (-y) = -2xy$ und $2 \cdot (-y) \cdot 2 = -4y$.
:::

:::teorema{#cubo-binomio titolo="Dritte Potenz eines Binoms"}
Für zwei Nummern $a$ und $b$,
$$
(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 ,
\qquad
(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3 .
$$
Die Formel wird durch Multiplikation von $(a + b)^2 = a^2 + 2ab + b^2$ mit $a + b$ und durch Verringerung der ähnlichen Begriffe. Die Koeffizienten $1$, $3$, $3$, $1$ sind in beiden Formeln identisch; im Würfel eines Unterschieds wechseln sich die Zeichen ab. Zum Beispiel $(x - 2)^3 = x^3 - 6x^2 + 12x - 8$.
:::

:::esempio{titolo="Aufeinanderfolgende Wachstumsphasen"}
Ein Preis, der um $10\%$ für zwei Jahre steigt, wird mit $(1 + 0{,}1)^2$ multipliziert. Mit dem Quadrat eines Binom gibt
$$
(1 + 0{,}1)^2 = 1 + 2 \cdot 0{,}1 + 0{,}01 = 1{,}21 ,
$$
so ist der Gesamtanstieg $21\%$. Der Begriff $0{,}01$ ist das Interesse an Zinsen, und erklärt, warum zwei $10\%$-Erhöhungen mehr als $20\%$ Schaden. Die nachfolgenden prozentualen Veränderungen werden im Kapitel über Sätze, Zahlen und Prozentsätze behandelt.
:::

:::attenzione
Das Quadrat einer Summe ist *nicht* die Summe der Quadrate. Mit $a = 3$ und $b = 2$ es gilt $(3 + 2)^2 = 25$, während $3^2 + 2^2 = 13$; der Unterschied ist das doppelte Produkt $2 \cdot 3 \cdot 2 = 12$. Ebenso ist $(a + b)^3$ anders als $a^3 + b^3$, weil $(1 + 1)^3 = 8$ und $1^3 + 1^3 = 2$.
:::

## Polynomdivision und Ruffini-Schema

:::teorema{#divisione-polinomi titolo="Polynomdivision"}
Bei zwei Polynomen $A(x)$ und $B(x)$, mit $B(x)$ Nicht-Null, gibt es einzigartige Polynome $Q(x)$, die **Quotient**, und $R(x)$, die **Remainder**, so dass
$$
A(x) = B(x) \cdot Q(x) + R(x)
$$
$R(x)$ ist Null oder hat einen Grad unter dem Grad von $B(x)$. Es wird gesagt, dass $A(x)$ **teilbar** durch $B(x)$ ist, wenn der Rest das Nullpolnom ist. Lange Teilung funktioniert wie mit Zahlen, mit den Polynomen in absteigenden Kräften angeordnet:

- Die Leitlaufzeit der Dividende wird durch die Leitlaufzeit des Divisors geteilt, um eine Laufzeit des Quotienten zu erhalten.
- Multiplizieren Sie diese Bezeichnung durch den Divisor und subtrahieren Sie das Ergebnis von der Dividende.
- Wiederholen Sie mit dem resultierenden Polynom, bis es Null ist oder sein Grad kleiner ist als der Grad des Divisierers.

Zum Beispiel, wenn die Division $x^3 - 2x^2 + 4x - 5$ durch $x^2 + 1$, die erste Amtszeit des Quotienten ist $\dfrac{x^3}{x^2} = x$ und die zweite ist $\dfrac{-2x^2}{x^2} = -2$. Da $(x^2 + 1)(x - 2) = x^3 - 2x^2 + x - 2$ erreicht wird
$$
x^3 - 2x^2 + 4x - 5 = (x^2 + 1)(x - 2) + 3x - 3 ,
$$
Der Quotient ist $x - 2$ und der Rest $3x - 3$ Grad weniger als $2$.
:::

:::teorema{#regola-ruffini titolo="Ruffini-Schema"}
Wenn der Teiler ein Zwei- und Zweinom $x - a$ ist, wird der Quotient und der Rest mit der **Ruffini-Regel** erzielt, die nur die Koeffizienten verwendet. Die Koeffizienten der Dividende werden in Zeile zusammengestellt, indem man $0$ anstelle der fehlenden Begriffe und $a$ links setzt. Der erste Koeffizienten wird gesenkt; dann multipliziert sich jede Zahl der unteren Zeile mit $a$, das Produkt wird unter dem nächsten Koeffizienten und die beiden Zahlen addieren. Um $2x^3 - 3x^2 + 5$ durch $x - 2$ zu teilen:
$$
\begin{array}{c|ccc|c}
 & 2 & -3 & 0 & 5 \\
2 & & 4 & 2 & 4 \\ \hline
 & 2 & 1 & 2 & 9
\end{array}
$$
Die letzte Zahl ist der Rest, $R = 9$; die anderen sind die Koeffizienten des Quotient, die eine weniger als die Dividende: $Q(x) = 2x^2 + x + 2$. Wenn der Teiler $x + a$ ist, schreiben Sie links $-a$, weil $x + a = x - (-a)$.
:::

:::attenzione
Die $0$ für jeden fehlenden Begriff ist wesentlich. Bei der Division $2x^3 - 3x^2 + 5$ durch $x - 2$, schriftlich nur die Koeffizienten $2$, $-3$, und $5$ würde stattdessen teilen $2x^2 - 3x + 5$, was Rest $7$ anstatt $9$.
:::

::::teorema{#teorema-resto titolo="Restsatz"}
Der Rest, wenn ein Polynom $P(x)$ durch $x - a$ geteilt wird, ist $P(a)$. Der Satz lässt uns den Rest finden, ohne die Division zu erfüllen. Zum Beispiel ist der Rest, wenn $2x^3 - 3x^2 + 5$ durch $x - 2$ geteilt wird,
$$
P(2) = 16 - 12 + 5 = 9 ,
$$
im Einvernehmen mit der synthetischen Abteilung. Für den Divisor $x + 3$ berechnen Sie stattdessen $P(-3)$.

:::dimostrazione
Der Divisor $x - a$ hat einen Grad $1$, also hat jeder Rest nicht Null Grad $0$ und der Rest ist eine Konstante $R$. $P(x) = (x - a)\,Q(x) + R$ für alle $x$. $x = a$ zu ersetzen macht den ersten Begriff Null und verlässt $P(a) = R$.
:::
::::

:::teorema{#teorema-ruffini titolo="Teilbarkeit durch x − a"}
Ein Polynom $P(x)$ ist durch $x - a$ teilbar, wenn und nur wenn $P(a) = 0$. Dies ergibt sich aus dem übrigen Satz, weil der Rest nach der Teilung durch $x - a$ genau $P(a)$ beträgt. Die Zahl $a$, für die $P(a) = 0$ ein **null**(oder**root**) des Polynoms ist. $P(x) = x^3 - 2x^2 - 5x + 6$ ist zum Beispiel bei $1$ Null, weil $1 - 2 - 5 + 6 = 0$, also durch $x - 1$ teilbar ist. Jede Null gibt einen Punkt an, an dem der Graph die $x$-Achse trifft.

::grafico{f="x^3-2*x^2-5*x+6" punti="-2,0,pieno;1,0,pieno;3,0,pieno" xmin=-3.5 xmax=4.5 ymin=-10 ymax=10 nomi="x,y" legenda="y = x^3 - 2x^2 - 5x + 6" titolo="Der Graph von $P(x) = x^3 - 2x^2 - 5x + 6$ trifft die $x$-Achse bei $-2$, $1$ und $3$. Daher ist $P(x)$ durch $x + 2$, durch $x - 1$ und durch $x - 3$ teilbar"}

:::

:::osservazione{#zeri-razionali titolo="Nullstellen bestimmen"}
Wenn ein Polynom ganze Koeffizienten hat, werden seine ganzen Nullen zwischen den Teilen des bekannten, positiven und negativen Ausdrucks gesucht. Für $x^3 - 2x^2 - 5x + 6$ sind $\pm 1$, $\pm 2$, $\pm 3$, $\pm 6$ Kandidaten. Wenn der Lenkungsausschuss von $1$ abweicht, sind rationale Nullen $\dfrac{p}{q}$-Fraktionen mit $p$-Teiler des bekannten Termins und $q$-Teiler des Lenkungsausschusses: $2x^2 + x - 1$ wird in $\dfrac{1}{2}$ aufgehoben, weil $\dfrac{2}{4} + \dfrac{1}{2} - 1 = 0$.
:::

## Faktorisierung

:::definizione{#scomposizione titolo="Faktorisierung"}
**Ein Polynom in Faktoren** zu komponieren bedeutet, es als Produkt von Polynomen von geringerer Qualität zu schreiben. Ein Polynom, das man nicht zerbrechen kann, sagt man **nicht wiederverwertbar**; Die Aufgliederung ist vollständig, wenn alle Faktoren nicht erstattungsfähig sind. Zum Beispiel $x^3 - 4x = x(x - 2)(x + 2)$. Die Fraktionierung dient der Vereinfachung der algebraischen Fraktionen und der Lösung von Gleichungen und Ungleichungen, wie im Kapitel über Gleichungen, Ungleichungen und Systeme zu sehen ist.
:::

:::teorema{#raccoglimento titolo="Ausklammern eines gemeinsamen Faktors und Ausklammern in Gruppen"}
- **Die Entwicklung eines gemeinsamen Faktors** nutzt die Verteilungseigenschaft, wenn jeder Term einen Faktor teilt, wie in $ab + ac = a(b + c)$. Der größte gemeinsame Teiler ist der größte gemeinsame Teiler der Koeffizienten mal die gemeinsamen Variablen, jede angehoben, um seine kleinste Exponent, wie in $6x^3y - 9x^2y^2 = 3x^2y\,(2x - 3y)$.
- **Teilweise Berücksichtigung**: Die Begriffe werden so zusammengefasst, dass jede Gruppe einen gemeinsamen Faktor hat, und dann wird das Polynom gesammelt, das sich wiederholt:
$$
\begin{aligned}
ax + ay + 2x + 2y &= a(x + y) + 2(x + y) \\[6pt]
&= (x + y)(a + 2) .
\end{aligned}
$$

Überprüfen Sie das Ergebnis, indem Sie die Faktoren multiplizieren und überprüfen, ob sie das ursprüngliche Polynom geben.
:::

:::teorema{#scomposizione-prodotti-notevoli titolo="Faktorisieren mithilfe binomischer Formeln"}
Das Lesen der speziellen Produktformeln von rechts nach links gibt folgende Faktoren:

- Die **Differenz der Quadrate**-Faktoren als $a^2 - b^2 = (a - b)(a + b)$, zum Beispiel $9x^2 - 25 = (3x - 5)(3x + 5)$.
- **Binom-Quadrat**: $a^2 \pm 2ab + b^2 = (a \pm b)^2$, z. B. $4x^2 - 12x + 9 = (2x - 3)^2$;
- **Kubikmeter einer Binomie**: $a^3 \pm 3a^2b + 3ab^2 \pm b^3 = (a \pm b)^3$.

Ein Trinom ist das Quadrat eines Binoms nur, wenn zwei Begriffe quadratisch sind und das dritte ist ihr doppeltes Produkt: in $4x^2 - 12x + 9$ hat es $4x^2 = (2x)^2$, $9 = 3^2$ und $12x = 2 \cdot 2x \cdot 3$. Ein Unterschied von Quadraten kann sich wiederholen, wie in $x^4 - 16 = (x^2 - 4)(x^2 + 4) = (x - 2)(x + 2)(x^2 + 4)$.
:::

:::attenzione
Die Summe von zwei Quadraten $a^2 + b^2$ wird nicht in die reellen Zahlen zerlegt. Zum Beispiel $x^2 + 4$ ist immer größer oder gleich $4$, so dass es nie stornieren und hat keine erstklassigen Faktoren; Schreiben $(x + 2)^2$ ist falsch, weil es $x^2 + 4x + 4$ wert ist.
:::

:::teorema{#somma-differenza-cubi titolo="Summe und Differenz zweier Kuben"}
Für zwei Nummern $a$ und $b$,
$$
a^3 - b^3 = (a - b)(a^2 + ab + b^2) ,
\qquad
a^3 + b^3 = (a + b)(a^2 - ab + b^2) .
$$
Die Formeln treten auf, indem man die Faktoren pro Mitglied multipliziert. Der zweite Faktor ist **falsch Quadrat**, weil anstelle des doppelten Produkts das einfache Produkt $ab$ hat und nicht wiederverwendbar ist. Zum Beispiel $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ und $27a^3 + 1 = (3a + 1)(9a^2 - 3a + 1)$.
:::

:::teorema{#trinomio-somma-prodotto titolo="Quadratisches Trinom mit Leitkoeffizient 1"}
Wenn es zwei Zahlen $m$ und $n$ mit Summe $s$ und Produkt $p$, dann
$$
x^2 + sx + p = (x + m)(x + n) .
$$
Die Regel gilt, weil $(x + m)(x + n) = x^2 + (m + n)x + mn$. Um $x^2 - 7x + 10$ zu zertrümmern, suchen wir nach zwei Zahlen mit Summe $-7$ und Produkt $10$; es sind $-2$ und $-5$, also $x^2 - 7x + 10 = (x - 2)(x - 5)$. Es ist vom Produkt zu beginnen. Wenn es positiv ist, haben die beiden Zahlen das gleiche Zeichen, das ist das der Summe; wenn es negativ ist, haben sie die entgegengesetzten Zeichen.
:::

:::teorema{#trinomio-secondo-grado titolo="Quadratisches Trinom"}
$ax^2 + bx + c$ sei ein quadratisches Trinom mit $a \neq 0$ und $\Delta = b^2 - 4ac$ sei sein Diskriminant.

- Wenn $\Delta > 0$, die Gleichung $ax^2 + bx + c = 0$ Wurzeln $x_1$ und $x_2$ und $ax^2 + bx + c = a(x - x_1)(x - x_2)$ hat.
- Wenn $\Delta = 0$, die beiden Wurzeln zusammenfallen und $ax^2 + bx + c = a(x - x_1)^2$.
- Wenn $\Delta < 0$, ist die Quadratic irreduzierbar über die reellen Zahlen.

Die Wurzeln können mit Hilfe der Lösungsformel für quadratische Gleichungen gefunden werden, die im Kapitel über Gleichungen, Ungleichungen und Systeme überprüft wird. Für $3x^2 - 5x - 2$ ist die Diskriminante $\Delta = 25 + 24 = 49$, also $x = \dfrac{5 \pm 7}{6}$, $x_1 = 2$ und $x_2 = -\dfrac{1}{3}$. Daher gilt
$$
3x^2 - 5x - 2 = 3(x - 2)\left(x + \frac{1}{3}\right) = (x - 2)(3x + 1) ,
$$
wenn der Koeffizient $3$ in den zweiten Faktor multipliziert wurde, um den Bruchteil zu löschen.

::grafico{f="3*x^2-5*x-2" punti="2,0,pieno;-0.3333,0,pieno" xmin=-2 xmax=3.5 ymin=-5 ymax=8 nomi="x,y" legenda="y = 3x^2 - 5x - 2" titolo="Die Parabel $y = 3x^2 - 5x - 2$ schneidet die $x$-Achse bei $-\dfrac{1}{3}$ und $2$, den Nullstellen der Faktoren $3x + 1$ und $x - 2$"}

:::

:::teorema{#scomposizione-ruffini titolo="Faktorisieren mit dem Horner-Schema"}
Wenn $a$ eine Null von $P(x)$ ist, dann $P(x) = (x - a)\,Q(x)$, wo $Q(x)$ der Quotient ist, der durch Division durch $x - a$ mit synthetischer Teilung erhalten wird. Verwenden Sie diese Methode, wenn die anderen nicht gelten. Für $P(x) = x^3 - 2x^2 - 5x + 6$ ergibt die Null $1$
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6 \\
1 & & 1 & -1 & -6 \\ \hline
 & 1 & -1 & -6 & 0
\end{array}
$$
$P(x) = (x - 1)(x^2 - x - 6)$. Trinom $x^2 - x - 6$ hat $-1$ und produziert $-6$, dann zerfällt er mit den Nummern $-3$ und $2$, und die komplette Aufteilung ist $P(x) = (x - 1)(x - 3)(x + 2)$.
:::

:::osservazione{#ordine-scomposizione titolo="Reihenfolge der Lösungsversuche"}
Vor einem Polynom, das zersplittert werden muss, ist die gesamte Aufnahme zuerst zu beweisen, dann die Anzahl der Begriffe zu sehen:

- Mit zwei Begriffen, suchen Sie nach einer Differenz der Quadrate oder eine Summe oder Differenz der Würfel.
- Mit drei Begriffen, suchen Sie nach einem perfekten Quadrat oder einem quadratischen Trinom.
- Mit vier Begriffen versuchen Sie es mit Gruppierung oder suchen Sie einen perfekten Würfel.
- In anderen Fällen versuchen synthetische Division.

Überprüfen Sie jeden Faktor erneut, weil er noch weiter, wie in $2x^3 - 18x = 2x(x^2 - 9) = 2x(x - 3)(x + 3)$.
:::

## ggT und kgV von Monomen und Polynomen

:::definizione{#mcd-mcm titolo="Größter gemeinsamer Teiler und kleinstes gemeinsames Vielfaches"}
Faktor alle angegebenen Monome oder Polynome.

- Der **höchste Common-Divider**(ggT) ist das Produkt der *allen gemeinsamen Faktoren*, die jeweils mit dem kleineren Exponent genommen werden.
- **Gewöhnliches Vielfaches**(kgV) ist das Produkt der gemeinsamen und gelegentlichen Faktoren, die jeweils mit dem größten Exponent *einmal* eingenommen werden.

Für die numerischen Koeffizienten nehmen Sie ihre GCD bzw. LCM. Die Monome $12a^3b$ und $18a^2b^2$ haben GCD $= 6a^2b$ und LCM $= 36a^3b^2$. Für die Polynome
$$
x^2 - x = x(x - 1),
\qquad
x^2 - 1 = (x - 1)(x + 1),
\qquad
2x - 2 = 2(x - 1)
$$
Die GCD ist $x - 1$ und die LCM $2x(x - 1)(x + 1)$. Die LCM der Nenner gibt den kleinsten gemeinsamen Nenner beim Hinzufügen rationaler Ausdrücke an.
:::

## Bruchterme

:::definizione{#frazione-algebrica titolo="Bruchterm und Definitionsbedingungen"}
Eine **algebraische Fraktion** ist ein Quotient von $\dfrac{A(x)}{B(x)}$ zwei Polynomen, mit $B(x)$ anderen als Nullpolynomen. Der Bruch bedeutete nur für die Werte von $x$, die den Nenner nicht aufheben; diese Forderungen heißen **Definitionsbedingungen** (C.E). Um sie zu schreiben, zerbricht der Nenner und jeder Faktor ist anders als Null. Zum Beispiel der Bruch $\dfrac{x + 1}{x^2 - 3x}$ Nenner hat $x(x - 3)$, so dass es existiert, um
$$
\begin{cases}
x \neq 0 \\
x \neq 3
\end{cases}
$$
Der Zähler greift nicht in den Zustand der Existenz ein, und für $x = -1$ der Bruch existiert und beträgt $0$.
:::

:::teorema{#semplificazione-frazioni titolo="Vereinfachung"}
Ein algebraischer Bruch ändert an den Stellen, an denen er existiert, keinen Wert, wenn er sich durch einen nicht Nullfaktor auf einen Zähler und Nenner teilt. Um die Vereinfachung zu erleichtern, werden Zähler und Nenner zusammengestellt und gemeinsame Faktoren beseitigt. Die Definitionsbedingungen sind *vor* der Vereinfachung zu schreiben und bleiben auch nach:
$$
\frac{x^2 - 1}{x - 1} = \frac{(x - 1)(x + 1)}{x - 1} = x + 1 ,
\qquad
x \neq 1 .
$$
Die beiden Ausdrücke sind für $x \neq 1$ identisch; in $x = 1$ gibt es keinen Bruch, $x + 1$ beträgt $2$.

::grafico{f="x+1" punti="1,2,vuoto" xmin=-3 xmax=3.5 ymin=-2 ymax=4.5 nomi="x,y" legenda="y = \dfrac{x^2 - 1}{x - 1}" titolo="Der Graph von $y = \dfrac{x^2 - 1}{x - 1}$ ist die Gerade $y = x + 1$ ohne den Punkt $(1;2)$, an dem der Bruchterm undefiniert ist"}

:::

:::attenzione
Nur *Faktoren* können storniert werden, niemals einzelne Bedingungen einer Summe. $\dfrac{x + 3}{x}$ unterscheidet sich beispielsweise von $3$, da bei $x = 1$ der Bruchteil $4$ entspricht. $\dfrac{x^2 + 4}{x + 2}$ kann ebenfalls nicht vereinfacht werden, weil $x^2 + 4$ irreduzierbar ist und nicht den Faktor $x + 2$ hat.
:::

:::teorema{#operazioni-frazioni titolo="Rechnen mit Bruchtermen"}
Fügen, multiplizieren und teilen Sie rationale Ausdrücke mit den gleichen Regeln wie für numerische Fraktionen, nachdem Sie die Domain-Beschränkungen identifiziert haben.

- **Algebraische Somma**: Die Nenner werden zerlegt, die kgV als gemeinsamen Nenner genommen und jeder Zähler mit dem Quotient zwischen dem kgV und dem eigenen Nenner multipliziert. Für $x \neq \pm 1$:
$$
\frac{1}{x - 1} - \frac{2}{x^2 - 1} = \frac{(x + 1) - 2}{(x - 1)(x + 1)} = \frac{x - 1}{(x - 1)(x + 1)} = \frac{1}{x + 1} .
$$
- **Produkt**: Die Zähler untereinander und die Nenner untereinander multiplizieren sich, indem sie zuerst die gemeinsamen Faktoren, auch am Kreuz, vereinfachen: $\dfrac{x^2 - 4}{3x} \cdot \dfrac{6}{x + 2} = \dfrac{2(x - 2)}{x}$ mal $x \neq 0$ und $x \neq -2$.
- Mit **dividieren** multiplizieren Sie den ersten Bruch mit dem Gegenwert der zweiten. Auch den Zähler der zweiten Fraktion zu verlangen, um nicht Null, weil es ein Nenner wird.

Vereinfachen Sie das Ergebnis einer Ergänzung, wie im Beispiel, wo der Zähler $x - 1$ mit demselben Faktor im Nenner absagt.
:::

## Schnelle Lösungsverfahren für Testfragen

:::osservazione{#sostituzione-valori titolo="Einsetzen eines Werts"}
Eine Identität zwischen algebraischen Ausdrücken, wie z.B. einer speziellen Produktformel oder einer Faktorisierung, gilt für *jeden* zulässigen Wert der Variablen. Daher ersetzen Sie eine bequeme Zahl in den angegebenen Ausdruck und jede Wahl, und beseitigen Sie Entscheidungen, die einen anderen Wert geben. Um die Wahl zu finden, die $x^3 - 8$ entspricht, gehen Sie wie folgt vor:

- Mit $x = 3$ ergibt der angegebene Ausdruck $27 - 8 = 19$.
- Die Wahl $(x - 2)(x^2 + 2x + 4)$ entspricht $1 \cdot 19 = 19$, während $(x - 2)^3$ $1$ und $(x - 2)(x^2 + 4x + 4)$ $25$ entspricht.

Es ist richtig, Werte wie $2$ oder $3$ zu wählen, weil $0$ und $1$ viele verschiedene Ausdrücke gleich machen; in den Fraktionen muss der Wert die Definitionsbedingungen erfüllen. Ein Wert, der das gleiche Ergebnis für zwei Optionen gibt, entscheidet nicht, und es wird eine Sekunde probiert.
:::

:::osservazione{#controlli-rapidi titolo="Grad, Koeffizienten und Vorzeichen prüfen"}
Viele falsche Entscheidungen können beseitigt werden, ohne den Ausdruck vollständig zu erweitern.

- **Maximale und bekannte Frist**: Bei einem Produkt ist der Koeffizient der Leitfaktor der Faktor, und der bekannte Begriff ist das Produkt der bekannten Begriffe. Die Entwicklung von $(2x - 3)(x^2 + x - 1)$ beginnt mit $2x^3$ und endet mit $+3$.
- **Aufnahme der Koeffizienten**: Der Wert $P(1)$ ist die Summe der Koeffizienten und muss für Text und korrekte Option übereinstimmen.
- **Weiter**: Der Rest der Abteilung für $x - a$ wird als $P(a)$ ohne Ruffini-Regel berechnet; ein Polynom ist durch $x - a$ teilbar, wenn $P(a) = 0$.
- **Definitionsbedingungen**: Wenn sich die Optionen nur in den Bedingungen unterscheiden, wird der Nenner des Ausgangsfraktions vor jeder Vereinfachung aufgelöst.

Optionen, die sich nur durch ein Zeichen unterscheiden, entstehen in der Regel aus einem Doppelprodukt oder einem weniger ausgeprägten Zeichen vor einem Polynom; man muss nur diesen Koeffizienten prüfen.
:::
