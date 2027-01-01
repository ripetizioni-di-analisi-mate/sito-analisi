---
titolo: "Potenzen, Exponentialfunktionen und Exponentialgleichungen"
sommario: "Potenzen mit ganzzahligen, rationalen und reellen Exponenten, Eigenschaften der Exponentialfunktion und Zeichnen ihrer transformierten Graphen. Wir lösen Exponentialgleichungen und -ungleichungen und beschreiben Kapitalwachstum, Bevölkerungswachstum und radioaktiven Zerfall."
---

## Potenzen mit ganzzahligen und rationalen Exponenten

:::definizione{#potenza-esponente-intero titolo="Potenz mit ganzzahligem Exponenten"}
Es sei $a$ eine reelle Zahl und $n$ eine natürliche Zahl mit $n \geq 1$. Die **Potenz** $a^n$ ist das Produkt aus $n$ Faktoren, die alle gleich $a$ sind. Die Zahl $a$ heißt **Basis** und $n$ heißt **Exponent**. Zum Beispiel gilt $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$.

Um die Definition auf den Exponent $0$ und die Negativen auszudehnen, wird die Definition gewählt, die die Regel des Quotienten $\dfrac{a^m}{a^n} = a^{m - n}$ wahrt. Der Quotient $\dfrac{a^3}{a^3}$ gilt $1$, und die Regel würde geben $a^{3 - 3} = a^0$; der Quotient $\dfrac{a^2}{a^5}$ gilt $\dfrac{1}{a^3}$, und die Regel würde geben $a^{-3}$. Daher $a \neq 0$ und $n$ Natürlich,
$$
a^0 = 1 ,
\qquad
a^{-n} = \frac{1}{a^n} .
$$
Zum Beispiel $2^{-3} = \dfrac{1}{8}$ und $\left( \dfrac{2}{3} \right)^{-2} = \left( \dfrac{3}{2} \right)^2 = \dfrac{9}{4}$. Die Ausdrücke $0^0$ und $0^{-n}$ sind undefiniert, weil sie eine Teilung durch $0$ erfordern.
:::

:::teorema{#proprieta-potenze titolo="Potenzgesetze"}
$a$ und $b$ sind reelle Zahlen, die sich von $0$ unterscheiden, und $m$ und $n$ werden ganze Zahlen. Valgono
$$
a^m \cdot a^n = a^{m + n} ,
\qquad
\frac{a^m}{a^n} = a^{m - n} ,
\qquad
\left( a^m \right)^n = a^{m n} ,
$$
$$
(a b)^n = a^n b^n ,
\qquad
\left( \frac{a}{b} \right)^n = \frac{a^n}{b^n} .
$$
Die Eigenschaften erlauben es, verschiedene Zahlen als Potenzen der gleichen Basis zu schreiben, und das ist der erste Schritt vieler exponentieller Gleichungen. Zum Beispiel seit $4 = 2^2$ und $8 = 2^3$,
$$
\frac{2^5 \cdot 4^{-1}}{8^2} = \frac{2^5 \cdot 2^{-2}}{2^6} = 2^{5 - 2 - 6} = 2^{-3} = \frac{1}{8} .
$$
:::

:::attenzione
Die Gesetze gelten für Produkte und Machtquotienten. Es gibt keine entsprechende Regel für die Summe von zwei Befugnissen, und im Allgemeinen $a^m + a^n \neq a^{m + n}$. Zum Beispiel $2^3 + 2^2 = 8 + 4 = 12$, während $2^5 = 32$.

Ebenso $-2^2$ und $(-2)^2$ Das sind verschiedene Zahlen. Im ersten Schreiben bezieht sich der Exponent nur auf $2$, also $-2^2 = -4$; im zweiten auf die Zahl $-2$, also $(-2)^2 = 4$.
:::

:::definizione{#potenza-esponente-razionale titolo="Potenz mit rationalem Exponenten"}
Wir wollen Ausdrücke wie $8^{\frac{1}{3}}$ eine Bedeutung geben, die die Regel $\left( a^m \right)^n = a^{mn}$ bewahrt. Wir würden $\left( 8^{\frac{1}{3}} \right)^3 = 8^1 = 8$ brauchen, also $8^{\frac{1}{3}}$ ist die positive Zahl, deren Würfel $8$, nämlich $\sqrt[3]{8} = 2$, entspricht.

$a > 0$, $m$ eine ganze Zahl sein lassen, und $n$ eine natürliche Zahl mit $n \geq 2$ sein. Es stellt sich
$$
a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left( \sqrt[n]{a} \right)^m .
$$
Zum Beispiel
$$
8^{\frac{2}{3}} = \left( \sqrt[3]{8} \right)^2 = 4 ,
\qquad
16^{-\frac{3}{4}} = \frac{1}{\left( \sqrt[4]{16} \right)^3} = \frac{1}{8} .
$$
Der Wert der Macht hängt nur von der rationalen Zahl ab, unabhängig von dem Anteil, der sie darstellt. Zum Beispiel $4^{\frac{2}{4}} = \sqrt[4]{16} = 2$ und $4^{\frac{1}{2}} = \sqrt{4} = 2$. Mit einer positiven Basis halten die Exponentengesetze auch rationale Exponenten.
:::

:::attenzione
Für Potenzen mit rationalen Exponenten nehmen wir die Basis positiv. Wenn wir eine negative Basis zulassen, könnte dieselbe Potenz zwei verschiedene Werte haben. Der Ausdruck $\dfrac{1}{3}$ würde $(-8)^{\frac{1}{3}} = \sqrt[3]{-8} = -2$ geben, während der äquivalente Ausdruck $\dfrac{2}{6}$ $(-8)^{\frac{2}{6}} = \sqrt[6]{64} = 2$ geben würde.
:::

:::esempio{titolo="Wurzeln als Potenzen schreiben"}
Wurzelterme als Potenzen mit rationalen Exponenten zu schreiben, lässt uns Wurzelterme mit verschiedenen Indizes mit den Exponentengesetzen multiplizieren. Zum Beispiel
$$
\sqrt{2} \cdot \sqrt[3]{2} = 2^{\frac{1}{2}} \cdot 2^{\frac{1}{3}} = 2^{\frac{1}{2} + \frac{1}{3}} = 2^{\frac{5}{6}} = \sqrt[6]{32} .
$$
Genauso wie $\left( \sqrt[3]{9} \right)^{\frac{3}{2}} = \left( 9^{\frac{1}{3}} \right)^{\frac{3}{2}} = 9^{\frac{1}{2}} = 3$.
:::

## Potenzen mit reellen Exponenten

:::definizione{#potenza-esponente-reale titolo="Potenz mit reellem Exponenten"}
Die Zahl $\sqrt{2}$ ist irrational, so dass der Ausdruck $2^{\sqrt{2}}$ außerhalb unserer vorherigen Definitionen liegt. Die Idee ist, ungefähr $\sqrt{2}$ durch rationale Zahlen von unten und von oben, und die Potenzen von $2$ mit diesen Exponenten zu berechnen.

| fehlerfrei exponent | Potenz | Exponent für Überschuß | Potenz |
| --- | --- | --- | --- |
| $1{,}4$ | $2^{1{,}4} \approx 2{,}639$ | $1{,}5$ | $2^{1{,}5} \approx 2{,}828$ |
| $1{,}41$ | $2^{1{,}41} \approx 2{,}657$ | $1{,}42$ | $2^{1{,}42} \approx 2{,}676$ |
| $1{,}414$ | $2^{1{,}414} \approx 2{,}6647$ | $1{,}415$ | $2^{1{,}415} \approx 2{,}6666$ |

Die Potenzen der ersten Säule wachsen, die Potenzen der zweiten Säule wachsen, und der Abstand zwischen den beiden Säulen wird immer kleiner. Es gibt nur eine Zahl zwischen allen Potenzen der ersten und der zweiten Säule, und diese Zahl heißt $2^{\sqrt{2}} \approx 2{,}665$.

Im Allgemeinen, $a > 1$ und $x$ eine irrationale Zahl sein lassen. Die Potenz $a^x$ ist die einzigartige reelle Zahl größer als jede Potenz $a^r$ für rationale $r$ weniger als $x$ und weniger als jede Potenz $a^s$ für rationale $s$ größer als $x$. Für $0 < a < 1$ werden die beiden Ungleichungen umgekehrt, und für $a = 1$ definieren wir $1^x = 1$.
:::

:::teorema{#proprieta-potenze-reali titolo="Potenzgesetze für reelle Exponenten"}
Angenommen $a > 0$ und $b > 0$ und $u$ und $v$ sind reelle Zahlen. Valgono
$$
a^u \cdot a^v = a^{u + v} ,
\quad
\frac{a^u}{a^v} = a^{u - v} ,
\quad
\left( a^u \right)^v = a^{u v} ,
\quad
(a b)^u = a^u b^u ,
\quad
a^u > 0 .
$$
Die Gesetze sind die gleichen wie für ganze und rationale Exponenten, so dass Berechnungen mit irrationalen Exponenten in der gleichen Weise. Zum Beispiel
$$
\left( 3^{\sqrt{2}} \right)^{\sqrt{2}} = 3^{\sqrt{2} \cdot \sqrt{2}} = 3^2 = 9 ,
\qquad
5^{1 + \sqrt{3}} \cdot 5^{1 - \sqrt{3}} = 5^{2} = 25 .
$$
Die Eigenschaften werden von den rationalen Exponenten mit den Näherungen der Definition erreicht; der Beweis wird nicht durchgeführt.
:::

::::teorema{#confronto-potenze titolo="Vergleich von Potenzen mit gleicher Basis"}
$u$ und $v$ sind reelle Zahlen mit $u < v$.
- Wenn $a > 1$, dann $a^u < a^v$.
- Wenn $0 < a < 1$, dann $a^u > a^v$.

Das Theorem lässt uns Potenzen mit der gleichen Basis vergleichen, indem sie ihre Exponenten vergleichen. Da $\sqrt{5} \approx 2{,}236 < 2{,}3$ und $3$ über $1$, beträgt $3^{\sqrt{5}} < 3^{2{,}3}$. Da $\dfrac{1}{3} < \dfrac{1}{2}$ und $0{,}5$ zwischen $0$ und $1$ liegen, ist $0{,}5^{\frac{1}{3}} > 0{,}5^{\frac{1}{2}}$ gültig.

:::dimostrazione
Es zeigt sich das Theorem für rationale Exponenten; der reelle Fall folgt aus der Definition mit Näherung. Die Idee ist, zu zeigen, dass eine Grundleistung von mehr als $1$ mit positivem Exponent ist größer als $1$, und dann schreiben $a^v$ als $a^u$ multipliziert mit einer solchen Potenz.

$a > 1$ und $r = \dfrac{m}{n}$ eine positive rationale Zahl sein lassen, mit $m$ und $n$ natürlichen Zahlen. Die Zahl $a^m$ ist das Produkt von $m$ Faktoren größer als $1$, also $a^m > 1$. Wenn $\sqrt[n]{a^m} \leq 1$, beide Seiten auf die Potenz $n$ erhöhen würde, würde $a^m \leq 1$ geben, was falsch ist. Daher gilt $a^r = \sqrt[n]{a^m} > 1$.

Jetzt lass $u < v$. Die Zahl $v - u$ ist positiv, also $a^{v - u} > 1$. Multiplikation beider Seiten durch die positive Zahl $a^u$ ergibt
$$
a^v = a^u \cdot a^{v - u} > a^u \cdot 1 = a^u .
$$
Wenn $0 < a < 1$, die Basis $\dfrac{1}{a}$ größer als $1$ ist und wir $a^x = \left( \dfrac{1}{a} \right)^{-x}$ haben. Aus $u < v$ folgt daraus $-u > -v$, also durch den ersten Fall $\left( \dfrac{1}{a} \right)^{-u} > \left( \dfrac{1}{a} \right)^{-v}$, d. h. $a^u > a^v$.
:::
::::

## Die Exponentialfunktion

:::definizione{#funzione-esponenziale titolo="Exponentialfunktion"}
$a$ ist eine reelle Zahl mit $a > 0$ und $a \neq 1$. Die **Exponentialfunktion** mit Basis $a$ ist die Funktion
$$
f(x) = a^x ,
$$
die jeder realen Nummer $x$ die Potenz mit Basis $a$ und Exponent $x$ zuweist. Wir schließen die Basis $1$ aus, weil $1^x = 1$ für jeden $x$, was eine konstante Funktion geben würde. Für $a = 2$ sind einige Werte
$$
2^{-2} = \frac{1}{4} ,
\quad
2^{-1} = \frac{1}{2} ,
\quad
2^{0} = 1 ,
\quad
2^{1} = 2 ,
\quad
2^{2} = 4 ,
\quad
2^{3} = 8 .
$$
Jedes Mal, wenn $x$ um $1$ erhöht, wird der Wert der Funktion mit $2$ multipliziert. Diese Eigenschaft unterscheidet eine Exponentialfunktion von einer linearen Funktion, für die jede Erhöhung von $1$ in der Variable einen festen Betrag zum Funktionswert hinzufügt.
:::

:::teorema{#proprieta-funzione-esponenziale titolo="Eigenschaften der Exponentialfunktion"}
$f(x) = a^x$ mit $a > 0$ und $a \neq 1$.
- Die Domain ist $\mathbb{R}$ und das Bild ist $(0, +\infty)$; insbesondere $a^x > 0$ für jeden $x$.
- Die Grafik geht durch die Punkte $(0, 1)$ und $(1, a)$.
- Wenn $a > 1$ die Funktion ist stark erhöht; wenn $0 < a < 1$ ist streng monoton fallend.
- Die Achse $x$, d. h. die Gerade $y = 0$, ist ein horizontales **Asymptote**, d. h. das Diagramm nähert sich dieser Gerade immer näher, ohne sie zu berühren, nach links, wenn $a > 1$ und nach rechts, wenn $0 < a < 1$.

Zum Beispiel $2^{-10} = \dfrac{1}{1024} \approx 0{,}001$, dann $x = -10$ ist das $2^x$ Diagramm etwa ein Tausendstel von der Achse $x$ entfernt. Die Monotonie folgt aus dem Theorem über den Vergleich der Potenzen mit der gleichen Basis. Die Tatsache, dass jede positive Zahl ein Wert der Funktion ist, wird ohne Nachweis akzeptiert und führt zur Definition des Logarithmus.

::grafico{f="2^x;0.5^x" punti="0,1,pieno;1,2,pieno;-1,2,pieno" xmin=-4 xmax=4 ymin=-1 ymax=8 legenda="y = 2^x;y = \left(\frac{1}{2}\right)^x" titolo="Der Graph von $2^x$ steigt und der von $\left(\dfrac{1}{2}\right)^x$ fällt. Beide gehen durch $(0, 1)$ und haben die $x$-Achse als Asymptote"}

:::

:::osservazione{#basi-reciproche titolo="Zueinander reziproke Basen"}
Für die Eigenschaften der Potenzen ist es $\left( \dfrac{1}{a} \right)^x = a^{-x}$ wert. Der Wert von $\left( \dfrac{1}{2} \right)^x$ in einem Punkt $x$ ist somit gleich dem Wert von $2^x$ in dem anderen Punkt $-x$, z. B. $\left( \dfrac{1}{2} \right)^{3} = 2^{-3} = \dfrac{1}{8}$. Die Abbildungen von $a^x$ und $\left( \dfrac{1}{a} \right)^x$ sind also symmetrisch zur Achse $y$, wie in der obigen Abbildung unter den Punkten $(1, 2)$ und $(-1, 2)$ dargestellt.
:::

:::osservazione{#confronto-basi titolo="Vergleich verschiedener Basen"}
$1 < a < b$ werden. Bei $x > 0$ ist die Potenz mit der größten Basis größer, also $a^x < b^x$; bei $x < 0$ ist die entgegengesetzte Ungleichung gleich. Zum Beispiel $2^2 = 4 < 9 = 3^2$, während $2^{-1} = \dfrac{1}{2} > \dfrac{1}{3} = 3^{-1}$. Also rechts von der Achse $y$ steht das $3^x$-Grafik über dem $2^x$-Grafik und wächst schneller; links ist es unten und nähert sich schneller der Achse $x$.

::grafico{f="2^x;3^x" punti="0,1,pieno;2,4,pieno;2,9,pieno" segmenti="2,0,2,9" xmin=-4 xmax=3 ymin=-1 ymax=10 legenda="y = 2^x;y = 3^x" titolo="Für $x > 0$ liegt der Graph von $3^x$ über dem von $2^x$, für $x < 0$ darunter. Bei $x = 2$ betragen die Werte $4$ und $9$"}

:::

::::teorema{#iniettivita-esponenziale titolo="Injektivität der Exponentialfunktion"}
$a > 0$ und $a \neq 1$. Für jedes Paar realer Zahlen $u$ und $v$ gilt
$$
a^u = a^v \iff u = v .
$$
Mit anderen Worten, die Potenzen mit der gleichen Basis sind nur dann gleich, wenn sie den gleichen Exponenten haben. Dieses Theorem ist die Grundlage für die Lösung exponentieller Gleichungen. Zum Beispiel folgt $2^x = 32 = 2^5$ $x = 5$.

:::dimostrazione
Wenn $u = v$, die beiden Potenzen sind die gleichen und daher gleich. Umgekehrt, nehmen Sie an $u \neq v$, zum Beispiel $u < v$. Durch das Theorem auf den Vergleich der Potenzen mit der gleichen Basis, wenn $a > 1$ dann $a^u < a^v$, und wenn $0 < a < 1$ dann $a^u > a^v$. In beiden Fällen $a^u \neq a^v$. Die Gleichheit $a^u = a^v$ impliziert daher $u = v$.
:::
::::

:::osservazione{#esponenziale-e-potenza titolo="Exponentialfunktion und Potenz"}
In den Funktionen $2^x$ und $x^2$ Zahlen $2$ und $x$ die Rolle der Grund- und Exponentinnen. Für $x$ groß wachsen die beiden Funktionen sehr unterschiedlich. Die beiden Funktionen sind gleich für $x = 2$ und $x = 4$, da $2^2 = 2^2$ und $2^4 = 16 = 4^2$. Für $x = 3$ ist es $2^3 = 8 < 9 = 3^2$, für $x = 10$ $2^{10} = 1024$ ist es $10^2 = 100$. Für jeden $x > 4$ übersteigt die Exponentialfunktion die Potenz, und der Unterschied steigt immer mehr; der genaue Vergleich wird mit den Grenzen im Programm des fünften Jahres gemacht.
:::

## Die Zahl e

:::definizione{#numero-e titolo="Die Zahl e"}
Ein Kapital in Höhe von $1$ Euro wird für ein Jahr zum Jahreszins von $100\%$ hinterlegt. Wird einmal Zinsen gezahlt, so beträgt der Restbetrag am Jahresende $1 + 1 = 2$. Wenn das Jahr in $n$ Zeiträume unterteilt wird und in jedem die Zinsen $\dfrac{1}{n}$ auf das bereits erworbene Kapital gezahlt werden, ist das Kapital am Jahresende
$$
\left( 1 + \frac{1}{n} \right)^n .
$$
Für $n = 2$ wird $1{,}5^2 = 2{,}25$, für $n = 12$ ca. $2{,}613$, für $n = 365$ ca. $2{,}7146$ und für $n = 10\,000$ ca. $2{,}7181$ erreicht. Mit $n$ erhöht sich diese Zahl und nähert sich einer irrationalen Zahl, die mit dem Buchstaben $e$ bezeichnet wird:
$$
e = 2{,}718281828\ldots
$$
Der Punkt $e$ wird als **Eulers Nummer** bezeichnet. Die genaue Schrift von "sich nähern" ist eine Grenze, und man wird in dem Argument über die Grenzen des fünften Jahres zu sehen.

::grafico{f="2.718281828" punti="1,2,pieno;2,2.25,pieno;3,2.370,pieno;4,2.441,pieno;5,2.488,pieno;6,2.522,pieno;7,2.546,pieno;8,2.566,pieno;9,2.581,pieno;10,2.594,pieno" xmin=0 xmax=11 ymin=0 ymax=3 nomi="n,y" legenda="y = e" titolo="Die Werte von $\left(1 + \dfrac{1}{n}\right)^n$ steigen für $n$ von $1$ bis $10$ und bleiben unter der Geraden $y = e$"}

:::

:::definizione{#esponenziale-naturale titolo="Natürliche Exponentialfunktion"}
Die Exponentialfunktion mit Basis $e$,
$$
f(x) = e^x ,
$$
Ja **natürliche Exponentiell** und wird auch mit $\exp x$. Da $2 < e < 3$, die Funktion wächst und seine Grafik zwischen $2^x$ und $3^x$ liegt. Von allen exponentiellen Funktionen ist $e^x$ die einzige, für die die Tangente in der Abbildung in $(0, 1)$ Winkelwert $1$, d. h. die Gerade $y = x + 1$, ist. Für diese Eigenschaft wird die Basis $e$ in Wissenschaft und Analyse verwendet; im Thema der Ableitungen des fünften Jahres zeigt sich, dass $e^x$ mit seiner Ableitung übereinstimmt.

Berechnungen mit der natürlichen exponentiellen Funktion folgen den gleichen Regeln wie für jede andere Basis. Zum Beispiel
$$
\frac{e^{3x}}{e^{x - 1}} = e^{3x - (x - 1)} = e^{2x + 1} ,
\qquad
e^2 \approx 7{,}389 .
$$

::grafico{f="exp(x);x+1" punti="0,1,pieno" xmin=-4 xmax=3 ymin=-2 ymax=8 legenda="y = e^x;y = x + 1" titolo="Die Gerade $y = x + 1$ berührt den Graphen von $e^x$ im Punkt $(0, 1)$. Sonst liegt der Graph über der Geraden"}

:::

## Transformationen des Graphen

:::teorema{#traslazioni-grafico titolo="Verschiebungen des Exponentialgraphen"}
Angenommen $a > 0$ und $a \neq 1$ und $h$ und $k$ sind reelle Zahlen. Die Grafik von
$$
y = a^{x - h} + k
$$
wird durch Verschiebung des Graphen von $y = a^x$ um $h$ Einheiten horizontal und $k$ Einheiten vertikal ermittelt. Das horizontale Asymptote wird somit zur Geraden $y = k$, der Bereich wird $(k, +\infty)$ und der Punkt $(0, 1)$ bewegt sich auf $(h, 1 + k)$. Die Funktion hat die gleiche Monotonizität wie $a^x$.

Zum Beispiel wird $y = 2^{x + 1} - 4$ aus $y = 2^x$ mit einer Übertragung von $1$ Einheiten nach links und $4$ Einheiten nach unten. Das asanthotische ist $y = -4$ und das Bild ist $(-4, +\infty)$. Das Diagramm schneidet die Achse $y$ in Punkt $(0, 2 - 4) = (0, -2)$; schneidet die Achse $x$, wobei $2^{x + 1} = 4 = 2^2$, d. h. $x = 1$,

::grafico{f="2^x;2^(x+1)-4" punti="0,-2,pieno;1,0,pieno;-1,-3,pieno" asintoti="y=-4" xmin=-5 xmax=3 ymin=-5 ymax=8 legenda="y = 2^x;y = 2^{x+1} - 4" titolo="Der Graph von $2^{x+1} - 4$ entsteht aus dem von $2^x$ durch Verschiebung um $1$ nach links und um $4$ nach unten. Seine Asymptote ist $y = -4$"}

:::

:::teorema{#simmetrie-grafico titolo="Symmetrien und Beträge"}
Sia $a > 0$, $a \neq 1$ und $k > 0$. Ab dem Diagramm von $y = a^x$:
- der Graph von $y = -a^x$ ist seine Reflexion über die $x$-Achse mit dem Bereich $(-\infty, 0)$;
- die Abbildung von $y = a^{-x}$ ist ihre Reflexion über die $y$-Achse;
- die Grafik von $y = a^{|x|}$ fällt mit der von $a^x$ für $x \geq 0$ zusammen, und für $x < 0$ ist sie die Spiegelung dieses Teils über die $y$-Achse;
- Das Diagramm von $y = \left| a^x - k \right|$ wird aus dem Diagramm von $a^x - k$ gewonnen, indem der Teil unter der $x$-Achse nach oben reflektiert wird.

Diese Regeln lassen uns viele Graphen ohne Wertetabellen zeichnen. So wird $y = 4 - 2^x$ beispielsweise durch die Reflexion von $2^x$ über die $x$-Achse und die Verschiebung von $4$ Einheiten nach oben gewonnen. Er nimmt ab, hat einen Bereich $(-\infty, 4)$ und Asymptote $y = 4$ und überquert die $x$-Achse bei $x = 2$, weil $2^2 = 4$.

::grafico{f="2^abs(x)" punti="0,1,pieno;2,4,pieno;-2,4,pieno" xmin=-4 xmax=4 ymin=-1 ymax=9 legenda="y = 2^{|x|}" titolo="Der Graph von $2^{|x|}$ liegt symmetrisch zur $y$-Achse und hat das Minimum $1$ bei $x = 0$"}

:::

:::esempio{titolo="Der Graph von y = |2^x - 4|"}
Das Diagramm von $y = 2^x - 4$ ist das $2^x$-Grafik, das von $4$ nach unten gedreht wurde. Er syntot $y = -4$, schneidet Achse $y$ in $(0, -3)$ und Achse $x$ in $(2, 0)$ und ist für $x < 2$ negativ. Der Betrag lässt den Teil mit $x \geq 2$ und kippt über die Achse $x$ die Seite mit $x < 2$. Daher geht das Diagramm von $\left| 2^x - 4 \right|$ durch $(0, 3)$, berührt die Achse $x$ in $(2, 0)$ und, nach links, nähert sich der Geraden $y = 4$, die das neue Asymptoto ist.

::grafico{f="abs(2^x-4)" punti="0,3,pieno;2,0,pieno" asintoti="y=4" xmin=-5 xmax=4 ymin=-1 ymax=9 legenda="y = |2^x - 4|" titolo="Der Graph von $|2^x - 4|$ berührt die $x$-Achse bei $x = 2$ und hat links die Gerade $y = 4$ als Asymptote"}

:::

## Exponentialgleichungen mit gleicher Basis

:::definizione{#equazione-esponenziale titolo="Exponentialgleichung"}
Eine **exponentielle Gleichung** ist eine Gleichung, in der das Unbekannte im Exponenten einer oder mehrerer Potenzen erscheint. Beispiele für exponentielle Gleichungen sind:
$$
3^x = 81 ,
\qquad
4^x - 2^{x + 1} = 8 ,
\qquad
5^x = 2 .
$$
Die einfachste Gleichung ist die **Grundgleichung** $a^x = b$ mit $a > 0$ und $a \neq 1$. Da das Bild der exponentiellen Funktion $(0, +\infty)$ ist, ist die Gleichung unmöglich, wenn $b \leq 0$ und hat nur eine Lösung, wenn $b > 0$. Zum Beispiel hat $2^x = -4$ keine Lösung, weil $2^x > 0$ für jeden $x$; Gleichung $2^x = \dfrac{1}{8}$ dagegen die Lösung $x = -3$ hat, weil $\dfrac{1}{8} = 2^{-3}$.
:::

:::teorema{#equazioni-stessa-base titolo="Gleichungen mit gleicher Basis"}
Angenommen $a > 0$ und $a \neq 1$, und $f(x)$ und $g(x)$ seien zwei Ausdrücke in der unbekannten $x$. Für jeden $x$, für den $f(x)$ und $g(x)$ definiert sind,
$$
a^{f(x)} = a^{g(x)} \iff f(x) = g(x) .
$$
Diese Gleichwertigkeit folgt, weil die Exponentialfunktion eins zu eins ist. Um es anzuwenden, schreiben Sie beide Seiten als Potenzen mit der gleichen Basis und dann gleichsetzen die Exponenten. Zum Beispiel seit $9 = 3^2$ und $27 = 3^3$,
$$
9^{x + 1} = 27^{x}
\iff
3^{2x + 2} = 3^{3x}
\iff
2x + 2 = 3x
\iff
x = 2 .
$$
Die Überprüfung gibt $9^3 = 729 = 27^2$.
:::

:::esempio{titolo="Exponenten mit Wurzeln und Brüchen"}
Die Ungleichung ist $\sqrt{2^{x}} = 4^{x - 3}$. Die linke Seite ist $\left( 2^x \right)^{\frac{1}{2}} = 2^{\frac{x}{2}}$ und die rechte Seite $\left( 2^2 \right)^{x - 3} = 2^{2x - 6}$. Die Exponenten zu quantifizieren gibt
$$
\frac{x}{2} = 2x - 6
\iff
x = 4x - 12
\iff
x = 4 .
$$
Bei $x = 4$ sind beide Seiten gleich $4$.

Wenn der Exponent einen Bruch enthält, dann ist die Beschränkung auf seine Domäne anzugeben. $2^{\frac{6}{x}} = 8$ ist beispielsweise für $x \neq 0$ definiert und entspricht $\dfrac{6}{x} = 3$, also $x = 2$, was der Beschränkung entspricht.
:::

:::teorema{#raccoglimento titolo="Gleichungen mit einem gemeinsamen Faktor zum Ausklammern"}
Wenn Potenzen mit der gleichen Basis mit Exponenten erscheinen, die sich durch Konstanten, wie $a^{x + 1}$, $a^{x}$ und $a^{x - 1}$, unterscheiden, schreiben Sie jeweils als Produkt $a^{x + c} = a^c \cdot a^x$ und Faktor $a^x$. Die Gleichung reduziert sich dann auf eine elementare Gleichung. Zum Beispiel
$$
3^{x + 1} + 3^{x - 1} = 30
\iff
3^x \left( 3 + \frac{1}{3} \right) = 30
\iff
3^x \cdot \frac{10}{3} = 30
\iff
3^x = 9 ,
$$
$x = 2$. Die Überprüfung gibt $3^3 + 3^1 = 27 + 3 = 30$.
:::

:::attenzione
Eine Summe von Potenzen mit derselben Basis wird nicht auf eine einzige Potenz reduziert, indem man die Exponenten hinzufügt. Zum Beispiel $2^x + 2^{x + 1} \neq 2^{2x + 1}$, wie wir sehen, indem wir $x = 1$ nehmen, wenn die linke Seite $2 + 4 = 6$ ist und die rechte Seite $2^3 = 8$ ist. Faktoring gibt den richtigen Ausdruck, $2^x + 2^{x + 1} = 2^x (1 + 2) = 3 \cdot 2^x$.
:::

:::osservazione{#stesso-esponente titolo="Verschiedene Basen mit gleichem Exponenten"}
$a$ und $b$ seien deutliche positive Zahlen. Die Trennung beider Seiten der Gleichung $a^{f(x)} = b^{f(x)}$ durch die positive Menge $b^{f(x)}$ ergibt $\left( \dfrac{a}{b} \right)^{f(x)} = 1 = \left( \dfrac{a}{b} \right)^0$. Die Basis $\dfrac{a}{b}$ unterscheidet sich von $1$, so dass die Gleichung $f(x) = 0$ entspricht. $2^{x - 3} = 5^{x - 3}$ hat beispielsweise die einzigartige Lösung $x = 3$, bei der beide Seiten $1$ gleichsetzen.
:::

## Gleichungen durch Substitution lösen

:::teorema{#sostituzione-esponenziale titolo="Substitution t = a^x"}
Wenn eine Gleichung nur die Potenzen $a^{2x}$, $a^{x}$, Potenzen der Form $a^{x + c}$ und Konstanten enthält, setzen
$$
t = a^x , \qquad t > 0 ,
$$
und wir schreiben $a^{2x} = \left( a^x \right)^2 = t^2$. Eine algebraische Gleichung wird in der unbekannten $t$ hergestellt. Diese Gleichung wird nur mit positiven Lösungen akzeptiert, weil $a^x > 0$ für alle $x$, und für jede löst man die elementare Gleichung $a^x = t$. Zum Beispiel
$$
4^x - 6 \cdot 2^x + 8 = 0
\iff
t^2 - 6t + 8 = 0
\iff
(t - 2)(t - 4) = 0 .
$$
Von $2^x = 2$ folgt $x = 1$, von $2^x = 4$ folgt $x = 2$. Die Lösungen sind daher $x = 1$ und $x = 2$.
:::

:::esempio{titolo="Eine unzulässige Lösung für t"}
Die Ungleichung ist $9^x - 2 \cdot 3^{x + 1} - 27 = 0$. Da $9^x = \left( 3^x \right)^2$ und $3^{x + 1} = 3 \cdot 3^x$, Einstellung $t = 3^x$ gibt
$$
t^2 - 6t - 27 = 0
\iff
(t - 9)(t + 3) = 0 .
$$
Die Lösung $t = -3$ ist unzulässig, weil $3^x$ positiv ist. Das bleibt $3^x = 9$, also hat die Gleichung die einzigartige Lösung $x = 2$.
:::

:::esempio{titolo="Entgegengesetzte Exponenten"}
Die Ungleichung ist $2^x + 2^{1 - x} = 3$. Das zweite Glied ist $2^{1 - x} = \dfrac{2}{2^x}$, also gibt die Einstellung $t = 2^x$
$$
t + \frac{2}{t} = 3
\iff
t^2 - 3t + 2 = 0
\iff
(t - 1)(t - 2) = 0 .
$$
Die Multiplikation durch $t$ ist gültig, weil $t > 0$. Beide Lösungen $t = 1$ und $t = 2$ sind positiv, so dass $2^x = 1$ und $2^x = 2$ die Lösungen $x = 0$ und $x = 1$ geben.
:::

:::osservazione{#equazioni-omogenee titolo="Homogene Gleichungen"}
Die Basen in der Gleichung $4^x + 6^x = 2 \cdot 9^x$ sind $4 = 2^2$, $6 = 2 \cdot 3$ und $9 = 3^2$. Die beiden Seiten durch die positive Menge $9^x$ zu teilen gibt
$$
\left( \frac{4}{9} \right)^x + \left( \frac{6}{9} \right)^x = 2
\iff
\left( \frac{2}{3} \right)^{2x} + \left( \frac{2}{3} \right)^{x} = 2 .
$$
Mit $t = \left( \dfrac{2}{3} \right)^x$ wird die Gleichung $t^2 + t - 2 = 0$, d.h. $(t - 1)(t + 2) = 0$. Die Lösung $t = -2$ ist unzulässig, $\left( \dfrac{2}{3} \right)^x = 1$ ergibt $x = 0$.
:::

## Gleichungen mit verschiedenen Basen und grafisches Verfahren

:::teorema{#equazioni-con-logaritmi titolo="Gleichung a^x = b und Logarithmus"}
Sia $a > 0$, $a \neq 1$ und $b > 0$. Die Gleichung $a^x = b$ hat genau eine Lösung, da $b$ im Bereich der exponentiellen Funktion liegt und die Funktion eins zu eins ist. Diese Lösung wird **logarithm** bis Basis $a$ von $b$ genannt und wird geschrieben
$$
a^x = b \iff x = \log_a b .
$$
Ist $b$ eine bekannte Potenz von $a$, so ist der Logarithmus eine ganze oder rationale Zahl; andernfalls wird er angezeigt oder nahe rangiert. Zum Beispiel hat $2^x = 7$ die Lösung $x = \log_2 7$, die zwischen $2$ und $3$ liegt, weil $2^2 = 4 < 7 < 8 = 2^3$; es beträgt $\log_2 7 \approx 2{,}807$. Die Eigenschaften der Logarithmen und ihre Verwendung in Gleichungen mit unterschiedlichen Grundlagen werden im Kapitel über Logarithmen untersucht.
:::

:::esempio{titolo="Zwei verschiedene Basen"}
Die Ungleichung ist $3^{x - 1} = 5$. Durch die Definition eines Logarithmus, $x - 1 = \log_3 5$, also $x = 1 + \log_3 5$.

In der Gleichung $2^x = 3^{x - 1}$ können die Basen $2$ und $3$ nicht als Potenzen einer gemeinsamen Basis ausgedrückt werden. Nehmen Sie den natürlichen Logarithmus $\ln$, das heißt den Logarithmus mit Basis $e$, von beiden Seiten und verwenden Sie die Regel $\ln a^x = x \ln a$, die im Kapitel über Logarithmen bewiesen wurde:
$$
x \ln 2 = (x - 1) \ln 3
\iff
x \left( \ln 3 - \ln 2 \right) = \ln 3
\iff
x = \frac{\ln 3}{\ln 3 - \ln 2} .
$$
Der Wert liegt bei $x \approx 2{,}71$.
:::

:::teorema{#metodo-grafico titolo="Grafische Lösung"}
Die Lösungen der Gleichung $f(x) = g(x)$ sind die horizontalen Koordinaten der Schnittpunkte der Graphen $y = f(x)$ und $y = g(x)$. Die grafische Methode gilt, wenn eine Gleichung sowohl ein Exponential als auch ein Polynom enthält und nicht durch algebraische Methoden gelöst werden kann. Die Grafik zeigt die Anzahl der Lösungen und die Zahlen, zwischen denen sie liegen.

In der Gleichung $2^x = 3 - x$ beispielsweise ist die linke Seite eine zunehmende Funktion und die rechte eine abnehmende Funktion, so dass ihre Graphen höchstens einmal kreuzen. Für $x = 1$ ist es $2^1 = 2 = 3 - 1$, also hat die Gleichung die einzige Lösung $x = 1$.

::grafico{f="2^x;3-x" punti="1,2,pieno" segmenti="1,0,1,2" xmin=-3 xmax=4 ymin=-2 ymax=7 legenda="y = 2^x;y = 3 - x" titolo="Der steigende Graph von $2^x$ und die fallende Gerade $y = 3 - x$ schneiden sich genau einmal bei der Abszisse $x = 1$"}

:::

:::esempio{titolo="Eine exakte Lösung und eine Näherungslösung"}
Bestimmen Sie die Lösungen von $2^x = x + 2$. Für $x = 2$ sind beide Seiten gleich $4$, also ist $x = 2$ eine Lösung. Die Abbildung zeigt einen zweiten Schnitt mit negativer horizontaler Koordinaten. Für $x = -2$ ist es $2^{-2} = \dfrac{1}{4} > 0 = -2 + 2$, für $x = -1$ ist es $2^{-1} = \dfrac{1}{2} < 1 = -1 + 2$. Zwischen $-2$ und $-1$ ändert sich der Unterschied $2^x - (x + 2)$, so dass die zweite Lösung zwischen $-2$ und $-1$ liegt. Mit anderen Werten befindet sich $x \approx -1{,}69$.

::grafico{f="2^x;x+2" punti="2,4,pieno;-1.69,0.31,pieno" xmin=-4 xmax=4 ymin=-2 ymax=8 legenda="y = 2^x;y = x + 2" titolo="Die Gerade $y = x + 2$ schneidet den Graphen von $2^x$ in $x = 2$ und in einem Punkt mit einer Abszisse zwischen $-2$ und $-1$"}

:::

## Exponentialungleichungen

::::teorema{#disequazioni-esponenziali titolo="Ungleichungen mit gleicher Basis"}
$f(x)$ und $g(x)$ seien Ausdrücke in der unbekannten $x$, betrachtet wo sie definiert sind.
- Wenn $a > 1$, dann $a^{f(x)} > a^{g(x)} \iff f(x) > g(x)$, so ist die Richtung der Ungleichung *konserviert*.
- Wenn $0 < a < 1$, dann $a^{f(x)} > a^{g(x)} \iff f(x) < g(x)$, so ist die Richtung der Ungleichung *umgekehrt*.

Die gleichen Äquivalenzen halten mit $\geq$ statt $>$. $2^x > 4$ entspricht beispielsweise $2^x > 2^2$, d. h. $x > 2$, $\left( \dfrac{1}{3} \right)^{x - 1} \geq 9 = \left( \dfrac{1}{3} \right)^{-2}$ $x - 1 \leq -2$ $x \leq -1$.

::grafico{f="2^x;4" punti="2,4,vuoto" segmenti="2,0,2,4" xmin=-3 xmax=4 ymin=-1 ymax=9 legenda="y = 2^x;y = 4" titolo="Der Graph von $2^x$ liegt genau dann über der Geraden $y = 4$, wenn $x > 2$ gilt"}

:::dimostrazione
Fallbeispiel $a > 1$; der Fall $0 < a < 1$ Es ist ähnlich, mit den Versen ausgetauscht. Wenn $f(x) > g(x)$, das Theorem über den Vergleich der Potenzen mit der gleichen Basis gibt $a^{f(x)} > a^{g(x)}$. Im Gegensatz dazu wird angenommen, dass $a^{f(x)} > a^{g(x)}$. Wenn es $f(x) = g(x)$ wäre, wären die beiden Potenzen gleich, und wenn es $f(x) < g(x)$ wäre, wäre es $a^{f(x)} < a^{g(x)}$ wert. Beide Fälle stehen im Widerspruch zu der Voraussetzung, also $f(x) > g(x)$.
:::
::::

:::attenzione
Der Vers kehrt nur um, wenn die Basis zwischen $0$ und $1$ liegt, und das Vorzeichen des Exponents spielt keine Rolle. Zum Beispiel hat $2^{-x} > 8$ Basis $2 > 1$, also ist es $-x > 3$, also $x < -3$; hier ändert sich die Ungleichungsrichtung nur im letzten Schritt, wenn beide Seiten sich mit $-1$ vermehren. Tatsächlich ist es für $x = -4$ $2^{4} = 16 > 8$.
:::

:::osservazione{#secondo-membro-negativo titolo="Nichtpositive rechte Seite"}
Da $a^{f(x)} > 0$, wo der Exponent existiert, wird die Ungleichung $a^{f(x)} > b$ mit $b \leq 0$ für jeden $x$ der Exponent-Domain überprüft, und die Ungleichung $a^{f(x)} < b$ mit $b \leq 0$ hat keine Lösung. Zum Beispiel $5^x > -3$ gilt für jeden Real $x$, und $3^{\frac{1}{x}} \leq 0$ hat keine Lösungen. Wenn $b > 0$ keine bekannte Basisleistung ist, wird $b = a^{\log_a b}$; z. B. $3^x > 5$, $x > \log_3 5$ geschrieben.
:::

:::teorema{#disequazioni-sostituzione titolo="Ungleichungen mit Substitution"}
Ungleichungen, die $a^{2x}$ und $a^x$ enthalten, können durch die Substitution von $t = a^x$ und die Auferlegung der Bedingung $t > 0$ gelöst werden. Die Ungleichung in $t$ lösen, kreuzen seine Lösung mit $t > 0$ und kehren zu dem ursprünglichen unbekannten $x$ mit dem Theorem auf Ungleichungen mit der gleichen Basis. Zum Beispiel mit $t = 2^x$,
$$
4^x - 3 \cdot 2^x - 4 < 0
\iff
t^2 - 3t - 4 < 0
\iff
(t - 4)(t + 1) < 0
\iff
-1 < t < 4 .
$$
Das Kombinieren mit der Bedingung $t > 0$ ergibt $0 < 2^x < 4$. Die Ungleichung $2^x > 0$ hält für jede $x$, während $2^x < 4 = 2^2$ $x < 2$ entspricht, da die Basis $1$ übersteigt. Die Lösung ist also $x < 2$.
:::

:::esempio{titolo="Eine Bruchungleichung"}
Die Ungleichung ist $\dfrac{2^x - 8}{3^x - 1} \leq 0$. Der Nenner verschwindet bei $x = 0$, was ausgeschlossen werden muss. Prüfen Sie die Zeichen des Zählers und Nenners.
- Der Zähler ist positiv für $2^x > 8 = 2^3$, das heißt für $x > 3$ und verschwindet bei $x = 3$.
- Der Nenner ist positiv für $3^x > 1 = 3^0$, also für $x > 0$.

Der Quotient ist negativ, wo der Zähler und Nenner gegenüberliegende Zeichen haben, das heißt, für $0 < x < 3$, und verschwindet bei $x = 3$. Die Lösung ist also $0 < x \leq 3$.
:::

## Wachstums- und Zerfallsmodelle

:::definizione{#modello-discreto titolo="Exponentielles Wachstum und Abbau"}
Eine Menge hat eine **exponentielles Wachstum** wenn bei jeder Zeitdauer der gleichen Dauer mit demselben Faktor multipliziert wird $q > 1$; hat eine **exponentieller Zerfall** wenn der Faktor $0 < q < 1$. Indem mit $N_0$ der Anfangswert, nach $n$ Intervalle der Wert ist
$$
N_n = N_0 \, q^n .
$$
Wenn die Menge in jedem Bereich um $p\%$ steigt, ist der Faktor $q = 1 + \dfrac{p}{100}$; wenn sie um $p\%$ sinkt, ist der Faktor $q = 1 - \dfrac{p}{100}$. Zum Beispiel wird eine Bevölkerung von $800$ Personen, die um $5\%$ pro Jahr wächst, von $N_n = 800 \cdot 1{,}05^n$ beschrieben; nach zwei Jahren zählt sie $800 \cdot 1{,}1025 = 882$ Personen. Der Prozentsatz gilt jährlich für den Wert des Vorjahres, so dass die Erhöhung des zweiten Jahres, $42$ Einzelpersonen, ist größer als der erste, $40$ Einzelpersonen.
:::

:::teorema{#interesse-composto titolo="Zinseszins"}
Ein Kapital $C$ wird zu einem jährlichen Satz von $i$, geschrieben als Dezimalzahl, und am Ende jedes Jahres wird der Zinssatz zu dem Kapital hinzugefügt. Nach $n$ Jahren beträgt der **kumulierte Betrag**, d. h. der Hauptzins plus Zinsen,
$$
M = C \, (1 + i)^n .
$$
Jedes Jahr wird der Saldo mit $1 + i$ multipliziert, so dass der kumulierte Betrag einem exponentiellen Wachstumsmodell folgt. Zum Beispiel $2000$ Euro zu $3\%$ pro Jahr geben nach $2$ Jahren $M = 2000 \cdot 1{,}03^2 = 2121{,}80$ Euro, und nach $10$ Jahren ca. $2687{,}83$ Euro. Bei **einfachen Zinsen**, für die die Zinsen immer auf dem ursprünglichen Kapitalbetrag berechnet werden, würde der kumulierte Betrag $C \, (1 + n i)$ betragen, d.h. $2120$ Euro nach $2$ Jahren und $2600$ Euro nach $10$ Jahren.
:::

:::definizione{#tempo-dimezzamento titolo="Halbwertszeit"}
In einer Stichprobe einer radioaktiven Substanz nimmt die Anzahl der Kerne im Laufe der Zeit ab. Die **Halbzeit** $T$ ist die Zeit, nach der die Anzahl der Kerne auf die Hälfte reduziert wird. Nach einer Zeit $t$, die Anzahl der Halbwertszeiten verstrichen ist $\dfrac{t}{T}$, so
$$
N(t) = N_0 \left( \frac{1}{2} \right)^{\frac{t}{T}} .
$$
Das Verhältnis $\dfrac{t}{T}$ ist dimensionslos, da $t$ und $T$ in derselben Einheit gemessen werden. So hat z.B. Carbon-14 eine Halbwertszeit von etwa $5730$ Jahren. Nach $11\,460$ Jahren, also nach zwei Halbleben, bleiben $\left( \dfrac{1}{2} \right)^2 = \dfrac{1}{4}$ der ursprünglichen Kerne.

::grafico{f="100*0.5^(x/5)" punti="0,100,pieno;5,50,pieno;10,25,pieno;15,12.5,pieno" segmenti="5,0,5,50;0,50,5,50;10,0,10,25;0,25,10,25" xmin=0 xmax=20 ymin=0 ymax=100 nomi="t,N" legenda="N = 100 \cdot \left(\frac{1}{2}\right)^{\frac{t}{5}}" titolo="Für $N_0 = 100$ und $T = 5$ halbiert sich die Zahl der Kerne alle $5$ Zeiteinheiten. Es ergeben sich $100$, $50$, $25$, $12{,}5$"}

:::

:::definizione{#modello-continuo titolo="Stetiges Modell mit Basis und"}
In der Wissenschaft werden Wachstum und Verfall oft mit der natürlichen exponentiellen Funktion ausgedrückt:
$$
N(t) = N_0 \, e^{k t} ,
$$
wobei $N_0$ der Wert bei $t = 0$ und $k$ eine Konstante ist. Das Modell beschreibt Wachstum, wenn $k > 0$ und Zerfall, wenn $k < 0$. In jeder Zeiteinheit wird die Menge mit $e^{k}$ multipliziert, so dass das Modell mit $N_0 \, q^t$ für $q = e^{k}$ zusammenfällt. Die **Zeit der Verdoppelung** ist die Zeit $T$, für die $e^{kT} = 2$, das heißt $T = \dfrac{\ln 2}{k}$, mit dem natürlichen Logarithmus. Zum Beispiel ist die Verdopplungszeit bei $k = 0{,}02$ pro Jahr $\dfrac{\ln 2}{0{,}02} \approx 34{,}7$ Jahre.
:::

:::esempio{titolo="Eine Kolonie von Bakterien"}
Eine Bakterienkolonie verdoppelt sich alle $20$ Minuten und zählt im ersten Moment $500$ Bakterien. Nach $t$ Minuten ist die Zahl der Verdopplungen $\dfrac{t}{20}$, also
$$
N(t) = 500 \cdot 2^{\frac{t}{20}} .
$$
Nach zwei Stunden, das heißt $120$ Minuten, beträgt die Anzahl der Verdopplungen $6$ und die Anzahl der Bakterien $500 \cdot 2^6 = 32\,000$. Um die Zeit zu finden, zu der es $4000$ Bakterien gibt, lösen Sie die exponentielle Gleichung $2^{\frac{t}{20}} = 8 = 2^3$, die $\dfrac{t}{20} = 3$ ergibt, das heißt $t = 60$ Minuten.
:::
