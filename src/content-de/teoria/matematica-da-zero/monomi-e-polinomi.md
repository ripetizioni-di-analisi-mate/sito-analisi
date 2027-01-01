---
titolo: "Monome, Polynome und binomische Formeln"
sommario: "Buchstaben als Platzhalter für Zahlen verwenden und Monome und Polynome addieren, multiplizieren und dividieren. Wir untersuchen besondere Produktformeln und deuten sie als Summen von Flächeninhalten."
---

## Buchstaben anstelle von Zahlen

:::definizione{#espressione-letterale titolo="Term mit Variablen"}
Ein **Term mit Variablen** ist ein Ausdruck, in dem für manche Zahlen Buchstaben stehen, zum Beispiel $2a + 2b$ oder $x^2 - 3x$. Jeder Buchstabe nimmt also den Platz einer Zahl ein, die noch nicht festgelegt ist. Das Rechnen mit solchen Ausdrücken heißt **Termrechnung**.

Ein Rechteck mit Seitenlängen $a$ und $b$ hat zwei Seiten der Länge $a$ und zwei der Länge $b$. Sein Umfang beträgt daher $2p = 2a + 2b$, und diese Formel gilt für *jedes* Rechteck. Mit Buchstaben können wir eine Berechnung nur einmal schreiben und sie dann mit verschiedenen Zahlen wiederholen.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,3 0,3" linee="0,0 5,0 5,3 0,3 0,0" etichette="2.4,-0.55,a;2.4,3.25,a;-0.55,1.4,b;5.2,1.4,b" xmin=-1 xmax=6 ymin=-1 ymax=4 titolo="Ein Rechteck mit den Seiten $a$ und $b$ hat den Umfang $2p = 2a + 2b$. Für $a = 5$ cm und $b = 3$ cm beträgt der Umfang $2p = 16$ cm"}

:::

:::definizione{#valore-di-un-espressione titolo="Wert eines Variablenterms"}
Wenn eine Zahl für jeden Buchstaben ersetzt wird, wird ein algebraischer Ausdruck zu einem numerischen Ausdruck. Das Ergebnis wird als **Wert** des Ausdrucks für diese Zahlen bezeichnet. Für den Umfang des Rechtecks, ersetzt $a = 5$ cm und $b = 3$ cm
$$
2p = 2 \cdot 5 + 2 \cdot 3 = 10 + 6 = 16 \text{ cm} .
$$
Das Multiplikationszeichen wird normalerweise zwischen einer Zahl und einem Buchstaben oder zwischen zwei Buchstaben weggelassen. $2a$ bedeutet $2 \cdot a$ und $ab$ bedeutet $a \cdot b$. Wenn wir Zahlen ersetzen, schreiben wir den Punkt $\cdot$ wieder.
:::

:::esempio{titolo="Termwert bei einer negativen Zahl"}
Wir bewerten $3x^2 - x$ für $x = -2$. An Stelle von $x$ schreiben wir $(-2)$, also ist das Minuszeichen in der Basis der Potenz enthalten:
$$
\begin{aligned}
3 \cdot (-2)^2 - (-2) &= 3 \cdot 4 + 2 \\[6pt]
&= 12 + 2 = 14 .
\end{aligned}
$$
Die Reihenfolge der Operationen erfordert die Bewertung der Potenz vor der Multiplikation. Das Quadrat $(-2)^2$ entspricht $4$, weil das Produkt aus zwei negativen Zahlen positiv ist und $-(-2)$ $+2$, weil das Gegenteil von $-2$ $2$ ist.
:::

:::attenzione
Für $x = -2$ beträgt der Wert $x^2$ $(-2)^2 = 4$. Die Notation $-2^2$ bezeichnet eine andere Zahl, die $-4$ entspricht, da die Potenz vor der Anwendung des Minuszeichens ausgewertet wird.
:::

:::osservazione{#lettere-al-denominatore titolo="Variablen im Nenner"}
Die Division durch Null ist nicht definiert. Wenn also eine Variable im Nenner eines Bruchs erscheint, schließen wir die Werte aus, die den Nenner Null bilden. Für $\dfrac{5}{x - 3}$ benötigen wir $x - 3 \neq 0$, das heißt $x \neq 3$. Für $x = 4$ entspricht der Ausdruck $\dfrac{5}{4 - 3} = \dfrac{5}{1} = 5$, für $x = 3$ dagegen nicht definiert.
:::

## Monome

:::definizione{#monomio titolo="Monom"}
Ein **Monom** ist ein wörtlicher Ausdruck, der nur aus Multiplikationen zwischen Zahlen und Buchstaben besteht, in denen Buchstaben für exponentielle natürliche Zahlen haben. Beispiele für Monome sind $5x$, $-3a^2b$ und $\dfrac{1}{2}xy^3$. Mit anderen Worten, ein Monom enthält nur Produkte und Kräfte von Variablen, ohne zusätzliche, subtraktion, oder Variablen im Nenner. Aus diesem Grund sind $x + y$ und $\dfrac{3}{x}$ algebraische Ausdrücke, die keine Monome sind.

Polynome, die wir nach Monomen untersuchen, sind Summen von Monomen. Das Monom $4a$ ist zum Beispiel der Umfang eines Quadrats mit Seitenlänge $a$, und für $a = 6$ cm ist sein Wert $24$ cm.
:::

:::definizione{#forma-normale titolo="Normalform, Koeffizient und Variablenteil"}
Ein Monom ist in **Standardform**, wenn es nur einen numerischen Faktor enthält, zuerst geschrieben, und jede Variable erscheint nur einmal. Die Zahl wird als **koeffizient** bezeichnet, und das Produkt der Variablen wird als **variabler Teil** bezeichnet. Zum Beispiel ist die Monom $2a \cdot 3ab$ in Standardform $6a^2b$ weil $2 \cdot 3 = 6$ und $a \cdot a = a^2$. Der Koeffizient von $6a^2b$ ist $6$, und sein variabler Teil ist $a^2b$.

Die Monom $x$ hat einen Koeffizienten $1$ und die Monom $-x$ einen Koeffizienten $-1$. Eine Zahl für sich, wie $7$, ist ein Monom ohne variablen Teil. Ein Monom mit dem Koeffizienten $0$ entspricht $0$ für jeden Wert seiner Variablen und wird als Nullmonomial bezeichnet.
:::

:::definizione{#grado-di-un-monomio titolo="Grad eines Monoms"}
Der Grad eines Monoms in einer Variable ist der Exponent dieser Variable. Der **Grad** des Monoms, auch Totalgrad genannt, ist die Summe der Exponenten aller seiner Variablen. Mit anderen Worten, der Grad ist die Anzahl der variablen Faktoren in der monomialen, Zählen Wiederholungen. Für $4x^3y^2$:

- der Grad $x$ beträgt $3$;
- der Grad $y$ beträgt $2$;
- der Gesamtgrad $3 + 2 = 5$ ist, weil $x^3y^2 = x \cdot x \cdot x \cdot y \cdot y$ fünf variable Faktoren enthält.

Eine Variable ohne Exponent hat Exponent $1$, also hat $7ab$ Grad $2$. Eine nicht Nullzahl, wie $9$, ist ein Monom des Grades $0$. Der Grad wird verwendet, um die Terme eines Polynoms zu ordnen und zwischen den Arten von Gleichungen zu unterscheiden, wie wir im Kapitel über lineare Gleichungen sehen werden.
:::

:::definizione{#monomi-simili titolo="Gleichartige Monome"}
Zwei Monoms in Standardform sind **gleichartige Terme**, wenn sie den gleichen variablen Teil haben. Die Monome $3x^2y$, $-x^2y$ und $\dfrac{2}{5}x^2y$ sind gleichartige Terme, weil ihr variabler Teil jeweils $x^2y$ beträgt. Die Monome $3x^2y$ und $3xy^2$ haben den gleichen Koeffizienten und den gleichen Grad, aber sie sind anders als Terme, weil die ersten Quadrate $x$ und die zweiten Quadrate $y$.

Zwei Monome sind **Opposite**, wenn ihre Koeffizienten Gegensätze sind, wie in $5ab$ und $-5ab$. Durch die Regel für das Hinzufügen von Monoms kann die Summe von zwei Monoms als einzelne Monoms *nur wenn* gleichartige Terme geschrieben werden.
:::

## Rechnen mit Monomen

:::richiamo{titolo="Potenzgesetze"}
Für jedes Paar von Zahlen $a$ und $b$ und natürlichen Zahlen Exponenten $m$ und $n$, die folgenden Eigenschaften halten:
$$
a^m \cdot a^n = a^{m + n} , \qquad \left( a^m \right)^n = a^{m \cdot n} , \qquad (a \cdot b)^n = a^n \cdot b^n .
$$
Wenn $a \neq 0$ und $m \geq n$, die folgenden Eigenschaften auch halten:
$$
\frac{a^m}{a^n} = a^{m - n} , \qquad a^0 = 1 .
$$
:::

:::richiamo{titolo="Distributivgesetz"}
Für alle drei Zahlen $a$, $b$, und $c$, haben wir
$$
a \cdot (b + c) = a \cdot b + a \cdot c .
$$
:::

:::teorema{#somma-di-monomi titolo="Summe gleichartiger Monome"}
Die Summe von zwei oder mehr Monomen ist ein Monom mit demselben variablen Teil und einem Koeffizienten, der der Summe ihrer Koeffizienten entspricht. Zum Beispiel
$$
3x^2 + 5x^2 = 8x^2 , \qquad 7ab - 9ab = -2ab .
$$
Die Regel folgt aus der **Distributive Eigenschaft**, weil $3x^2 + 5x^2 = (3 + 5) \cdot x^2$. Mit anderen Worten, $3$ mal eine Zahl plus $5$ mal die gleiche Zahl entspricht $8$ mal diese Zahl. Für $x = 2$ haben wir $3 \cdot 4 + 5 \cdot 4 = 12 + 20 = 32$ und $8 \cdot 4 = 32$.

Die Summe aus zwei nicht ähnlichen Monoms, wie $3x^2$ und $5x$, bleibt als $3x^2 + 5x$ angegeben. Die Summe aus zwei gegensätzlichen Monomen beträgt $0$; z.B. $4y - 4y = 0$.
:::

:::teorema{#prodotto-di-monomi titolo="Produkt von Monomen"}
Das Produkt aus zwei Monomen ist ein Monom, dessen Koeffizient das Produkt ihrer Koeffizienten ist und in dem der Exponent jeder Variable die Summe ihrer Exponenten in den beiden Faktoren ist. Zum Beispiel
$$
\begin{aligned}
\left( 2a^2b \right) \cdot \left( -3ab^4 \right) &= 2 \cdot (-3) \cdot a^2 \cdot a \cdot b \cdot b^4 \\[6pt]
&= -6a^3b^5 .
\end{aligned}
$$
Die wechselwirkenden und assoziativen Eigenschaften der Multiplikation ermöglichen es, die gleichen Zahlen und Buchstaben in die Nähe zu schreiben. Dann gibt die erste Eigenschaft der Potenzen $a^2 \cdot a = a^{2 + 1} = a^3$ und $b \cdot b^4 = b^{1 + 4} = b^5$, und das Vorzeichen des Koeffizienten wird durch die Regel der Zeichen bestimmt. Der Grad des Produkts ist die Summe der Faktorgrade; im Beispiel sind die Faktoren Grad $3$ und $5$, und das Produkt Grad $8$.

Das Produkt aus zwei Monoms kann als Bereich eines Rechtecks interpretiert werden. Ein Rechteck mit Seitenlängen $3x$ und $2x$ kann in Quadrate mit Seitenlänge $x$ unterteilt werden.

::grafico{assi=0 uguale=1 poligoni="0,0 6,0 6,4 0,4" linee="0,0 6,0 6,4 0,4 0,0;2,0 2,4;4,0 4,4;0,2 6,2" etichette="0.8,0.85,x²;2.8,0.85,x²;4.8,0.85,x²;0.8,2.85,x²;2.8,2.85,x²;4.8,2.85,x²;0.9,-0.55,x;2.9,-0.55,x;4.9,-0.55,x;-0.55,0.85,x;-0.55,2.85,x" xmin=-1 xmax=7 ymin=-1 ymax=5 titolo="Das Rechteck mit den Seiten $3x$ und $2x$ besteht aus $6$ Quadraten der Seitenlänge $x$. Sein Flächeninhalt ist daher $3x \cdot 2x = 6x^2$"}

:::

:::teorema{#potenza-di-un-monomio titolo="Potenz eines Monoms"}
Um ein Monom auf eine Potenz zu heben, erhöhen Sie seinen Koeffizienten auf diese Potenz und multiplizieren Sie den Exponenten jeder einzelnen Variable mit dem Exponenten der Potenz. Zum Beispiel
$$
\left( -2x^3y \right)^2 = (-2)^2 \cdot \left( x^3 \right)^2 \cdot y^2 = 4x^6y^2 .
$$
Die Regel folgt aus den Eigenschaften der Exponenten $(a \cdot b)^n = a^n \cdot b^n$ und $\left( a^m \right)^n = a^{m \cdot n}$. Das Ausschreiben des Produktes ergibt das gleiche Ergebnis, weil $\left( -2x^3y \right) \cdot \left( -2x^3y \right) = 4x^6y^2$ durch die Regel zur Multiplikation von Monomen. Mit einem ungeraden Exponenten, der Koeffizient behält sein Minuszeichen, so $\left( -a^2 \right)^3 = -a^6$.
:::

:::teorema{#quoziente-di-monomi titolo="Quotient von Monomen"}
$B$ sei ein nicht-null-Monom, dessen Variablen nicht-null-Werte haben. Wenn jede Variable in $B$ auch im Monom $A$ mit einem gleichen oder größeren Exponenten erscheint, dann ist der Quotient $\dfrac{A}{B}$ ein Monom. Der Koeffizient ist der Quotient der Koeffizienten, und der Exponent jeder Variable ist die Differenz ihrer Exponenten. Zum Beispiel für $x \neq 0$ und $y \neq 0$,
$$
\frac{12x^5y^3}{4x^2y} = \frac{12}{4} \cdot x^{5 - 2} \cdot y^{3 - 1} = 3x^3y^2 .
$$
Ein Buchstabe, der den gleichen Exponent in den beiden Monomen hat, erscheint nicht im Verhältnis, weil $\dfrac{a^2}{a^2} = a^0 = 1$; z.B. $\dfrac{6a^2b}{2a^2} = 3b$ mal $a \neq 0$. Die Teilung ist die umgekehrte Operation der Multiplikation, und tatsächlich $3x^3y^2 \cdot 4x^2y = 12x^5y^3$. Wenn ein Teilerbrief höher, wie in $\dfrac{x^2}{x^5}$ ausstellte, ist der Quotient ein algebraischer Bruch, der im Thema auf die Division in Faktoren untersucht wird.
:::

:::esempio{titolo="Ein Term mit Monomen"}
Für $x \neq 0$ und $y \neq 0$ vereinfachen wir den Ausdruck $\dfrac{\left( 2x^2y \right)^3}{4x^4y} - 3x^2y^2$.
$$
\begin{aligned}
\frac{\left( 2x^2y \right)^3}{4x^4y} - 3x^2y^2 &= \frac{8x^6y^3}{4x^4y} - 3x^2y^2 \\[6pt]
&= 2x^2y^2 - 3x^2y^2 \\[6pt]
&= -x^2y^2 .
\end{aligned}
$$
Wie in numerischen Ausdrücken bewerten wir zuerst die Potenz, dann teilen und schließlich subtrahieren. Die Monome $2x^2y^2$ und $3x^2y^2$ sind gleichartige Terme, so dass ihre Differenz ist die Monom mit Koeffizient $2 - 3 = -1$.
:::

## Polynome

:::definizione{#polinomio titolo="Polynom"}
Ein **Polynom** ist eine Summe von Monomen, die man **Termine** des Polynoms nennt. Minuszeichen sind Teil der Koeffizienten, also $2x^2 - 3x + 1$ ist die Summe der Monome $2x^2$, $-3x$ und $1$. Ein Polynom mit zwei Termen wird Binom genannt, eins mit drei Termen Trinom und eins mit vier Termen Vier-Persönlich. Ein Monom ist auch ein Polynom, mit einem einzigen Term.

Wir bewerten ein Polynom in der gleichen Weise wie jeder algebraische Ausdruck. Für $x = 2$ ergibt das Trinom $2x^2 - 3x + 1$ $2 \cdot 4 - 3 \cdot 2 + 1 = 8 - 6 + 1 = 3$.
:::

:::definizione{#riduzione-dei-termini-simili titolo="Gleichartige Terme zusammenfassen"}
Ein Polynom wird **vereinfacht**, wenn es keine ähnlichen Terme enthält. Um es zu vereinfachen, fügen wir gleich Terme zusammen, eine Operation namens **kombinieren gleichartige Terme**. Zum Beispiel
$$
\begin{aligned}
4x^2 + 3x - x^2 + 5 - 7x &= \left( 4x^2 - x^2 \right) + (3x - 7x) + 5 \\[6pt]
&= 3x^2 - 4x + 5 .
\end{aligned}
$$
Vor der Vereinfachung hat das Polynom fünf Terme, danach drei. Die beiden Polynome haben den gleichen Wert für jeden Wert von $x$, und das vereinfachte Polynom erfordert weniger Berechnungen. Tatsächlich ist $x = 1$ der erste gleich $4 + 3 - 1 + 5 - 7 = 4$ und der zweite gleich $3 - 4 + 5 = 4$.
:::

:::definizione{#grado-di-un-polinomio titolo="Grad eines Polynoms"}
Der **-Grad** eines vereinfachten Polynoms ist der höchste Grad unter seinen Bezeichnungen. Der Grad in einer Variable ist der höchste Exponent dieser Variable. Für $x^3y + 5x^2y^3 - 2y$ haben die Terme Grad $4$, $5$ und $1$, so dass das Polynom Grad $5$ hat. Sein Abschluss in $x$ ist $3$ und sein Abschluss in $y$ ist auch $3$.

Die Besoldungsgruppe wird nach der Verringerung berechnet. In $x^2 + 3x - x^2$ sind die Terme $x^2$ und $-x^2$ Gegensätze und ihre Summe ist $0$, so dass das vereinfachte Polynom $3x$ und hat Grad $1$.
:::

:::definizione{#polinomio-ordinato titolo="Geordnetes und vollständiges Polynom"}
Ein Polynom in einer Variablen ist **in absteigender Reihenfolge** der Kräfte, wenn seine Terme von der höchsten bis zur niedrigsten Stufe geschrieben werden. Es ist **vollständig**, wenn es jede Potenz der Variable vom Polynomgrad bis zum Grad $0$ enthält. Der Term des Grades $0$, die Zahl ohne Variablen, wird als der **konstante Term** bezeichnet.

- Das Polynom $5x^3 - 2x^2 + x - 4$ ist in absteigender Reihenfolge und vollständig, mit konstantem Term $-4$.
- Das Polynom $x^4 + 3x^2 - 1$ ist in absteigender Reihenfolge, aber unvollständig, weil es keine Terme in $x^3$ oder $x$ enthält.

In einem Polynom in absteigender Reihenfolge gibt das erste Glied den Grad an und der konstante Term kommt zuletzt. Aus diesem Grund werden die Ergebnisse von polynomischen Berechnungen in der Regel in absteigender Reihenfolge geschrieben.
:::

## Summe und Produkt von Polynomen

:::teorema{#somma-di-polinomi titolo="Summe und Differenz von Polynomen"}
Um zwei Polynome hinzuzufügen, schreiben Sie alle ihre Terme nacheinander und kombinieren Sie gleichartige Terme. Um ein Polynom zu subtrahieren, ändern Sie das Vorzeichen von *je* seiner Terme und fügen Sie dann hinzu. Mit anderen Worten, ein Pluszeichen vor einem Polynom lässt die Zeichen seiner Terme unverändert, und ein Minuszeichen kehrt alle von ihnen. Mit $A = 3x^2 - 2x + 1$ und $B = x^2 + 5x - 4$ haben wir
$$
\begin{aligned}
A + B &= 3x^2 - 2x + 1 + x^2 + 5x - 4 \\[6pt]
&= 4x^2 + 3x - 3 ,
\end{aligned}
$$
$$
\begin{aligned}
A - B &= 3x^2 - 2x + 1 - x^2 - 5x + 4 \\[6pt]
&= 2x^2 - 7x + 5 .
\end{aligned}
$$
Ein Minuszeichen vor einem Ausdruck entspricht der Multiplikation durch $-1$. Daher kehrt das Minuszeichen durch die distributive Eigenschaft das Vorzeichen jedes Ausdrucks um.
:::

:::attenzione
In $10 - (x - 4)$ ändert das Minuszeichen die Zeichen von *beiden* Termen, $x$ und $-4$, was $10 - x + 4 = 14 - x$ ergibt. Nur das Vorzeichen $x$ zu ändern, würde $10 - x - 4 = 6 - x$ geben, was ein anderer Ausdruck ist. Für $x = 2$ haben wir $10 - (2 - 4) = 10 + 2 = 12$, während $6 - 2 = 4$.
:::

:::teorema{#monomio-per-polinomio titolo="Produkt eines Monoms mit einem Polynom"}
Um ein Monom mit einem Polynom zu multiplizieren, multiplizieren Sie das Monom mit *jedem* Term des Polynoms und fügen Sie die resultierenden Produkte hinzu. Diese Regel ist die **Verteilungseigenschaft**. Zum Beispiel
$$
\begin{aligned}
3x \left( 2x^2 - x + 4 \right) &= 3x \cdot 2x^2 + 3x \cdot (-x) + 3x \cdot 4 \\[6pt]
&= 6x^3 - 3x^2 + 12x .
\end{aligned}
$$
Jedes Produkt wird nach der Regel für die Multiplikation von Monomen berechnet. Die Verteilungseigenschaft hat auch eine geometrische Interpretation, da ein Rechteck mit Seitenlängen $a$ und $b + c$ in zwei Rechtecke unterteilt werden kann, eines mit Seitenlängen $a$ und $b$ und das andere mit Seitenlängen $a$ und $c$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,3 0,3" linee="0,0 6,0 6,3 0,3 0,0;4,0 4,3" etichette="1.7,1.35,ab;4.75,1.35,ac;1.9,-0.55,b;4.9,-0.55,c;-0.55,1.35,a" xmin=-1 xmax=7 ymin=-1 ymax=4 titolo="Das Rechteck mit den Seiten $a$ und $b + c$ besteht aus zwei Rechtecken mit den Flächeninhalten $ab$ und $ac$. Daher gilt $a(b + c) = ab + ac$. Für $a = 3$, $b = 4$ und $c = 2$ ergibt sich $3 \cdot 6 = 12 + 6 = 18$"}

:::

:::teorema{#prodotto-di-polinomi titolo="Produkt von Polynomen"}
Um zwei Polynome zu multiplizieren, multiplizieren Sie *je* Term des ersten mit *je* Term des zweiten, dann fügen Sie die Produkte und kombinieren Sie gleichartige Terme. Zum Beispiel
$$
\begin{aligned}
(x + 2)(3x - 5) &= x \cdot 3x + x \cdot (-5) + 2 \cdot 3x + 2 \cdot (-5) \\[6pt]
&= 3x^2 - 5x + 6x - 10 \\[6pt]
&= 3x^2 + x - 10 .
\end{aligned}
$$
Die Regel folgt aus der Anwendung der Vertriebseigenschaft zweimal, weil $(x + 2)(3x - 5) = x\,(3x - 5) + 2\,(3x - 5)$ und jede der beiden Summanden ist das Produkt eines Monoms und eines Polynoms. Zwei Binome multiplizieren gibt vier Produkte, und ein Binom multiplizieren mit einem Trinom gibt sechs. Für $x = 1$ entspricht das Originalprodukt $3 \cdot (-2) = -6$ und das Ergebnis $3 + 1 - 10 = -6$.

In der Abbildung sind die vier Produkte in $(x + 2)(x + 3)$ die Flächeninhalte von vier Rechtecken.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,4 7,4" etichette="1.65,1.85,x²;5.15,1.85,3x;1.65,4.85,2x;5.3,4.85,6;1.9,-0.55,x;5.4,-0.55,3;-0.55,1.85,x;-0.55,4.85,2" xmin=-1 xmax=8 ymin=-1 ymax=7 titolo="Das Rechteck mit den Seiten $x + 3$ und $x + 2$ besteht aus vier Teilen. Daraus folgt $(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6$"}

:::

:::osservazione{#grado-del-prodotto titolo="Grad des Produkts"}
Bei Polynomen in einer Variable ist der Grad des Produkts die Summe der Grade der Faktoren, da die höchste Grade des Produkts das Produkt der beiden höchsten Grade sind. $(x - 1)\left( x^2 + x + 1 \right)$ hat zum Beispiel den Grad $1 + 2 = 3$, und tatsächlich
$$
\begin{aligned}
(x - 1)\left( x^2 + x + 1 \right) &= x^3 + x^2 + x - x^2 - x - 1 \\[6pt]
&= x^3 - 1 .
\end{aligned}
$$
In diesem Produkt sind die Terme $x^2$ und $-x^2$ Gegensätze, ebenso wie $x$ und $-x$, so dass nur $x^3$ und $-1$ bleiben.
:::

## Quadrat eines Binoms und Produkt aus Summe und Differenz

:::definizione{#prodotti-notevoli titolo="Binomische Formeln"}
Einige Produkte von Polynomen treten so oft auf, dass es eine Formel für ihr Ergebnis gibt. Diese Produkte werden **Spezialprodukte** genannt. Die Formeln halten für alle Werte der Variablen, und Zahlen, Monome oder andere Polynome können für die Variablen ersetzt werden. Die Formeln lassen uns ein Produkt erweitern, ohne die einzelnen Produkte der Terme zu schreiben. Lesen Sie von rechts nach links, die gleichen Formeln lassen uns ein Polynom als Produkt schreiben, wie wir im Kapitel über Faktorisierung sehen werden.
:::

::::teorema{#quadrato-di-un-binomio titolo="Quadrat eines Binoms"}
Für alle Werte von $a$ und $b$ halten sich folgende Identitäten:
$$
(a + b)^2 = a^2 + 2ab + b^2 , \qquad (a - b)^2 = a^2 - 2ab + b^2 .
$$
Mit anderen Worten, das Quadrat eines Binoms ist die Summe des Quadrats des ersten Terms, **zweimal das Produkt** der beiden Terme, und das Quadrat des zweiten Terms. Zweimal hat das Produkt ein Minuszeichen, wenn die beiden Terme entgegengesetzte Vorzeichen haben. Zum Beispiel
$$
(x + 3)^2 = x^2 + 6x + 9 , \qquad (2y - 5)^2 = 4y^2 - 20y + 25 ,
$$
wobei $6x = 2 \cdot x \cdot 3$ und $-20y = 2 \cdot 2y \cdot (-5)$. In der Abbildung ist das Quadrat mit Seitenlänge $a + b$ in vier Teile unterteilt.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,4 6,4 6,6 4,6" linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,4 6,4" etichette="1.65,1.85,a²;4.75,1.85,ab;1.65,4.85,ab;4.75,4.85,b²;1.9,-0.55,a;4.9,-0.55,b;-0.55,1.85,a;-0.55,4.85,b" xmin=-1 xmax=7 ymin=-1 ymax=7 titolo="Das Quadrat der Seitenlänge $a + b$ besteht aus den Quadraten $a^2$ und $b^2$ und zwei Rechtecken mit je dem Flächeninhalt $ab$. Somit gilt $(a + b)^2 = a^2 + 2ab + b^2$. Für $a = 4$ und $b = 2$ ergeben sich die Teilflächen $16$, $8$, $8$ und $4$ mit der Summe $36 = 6^2$"}

Das Quadrat der Seite $a - b$ wird durch das Entfernen von einem Quadrat der Seite $a$ zwei Rechtecke der Seiten $a$ und $b$ und das Quadrat der Seite $b$, die zweimal entfernt wurde, wird einmal wieder.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3" linee="0,0 5,0 5,5 0,5 0,0;3,0 3,5;0,3 5,3" etichette="0.2,1.4,(a−b)²;3.3,1.4,b(a−b);0.2,3.9,b(a−b);3.7,3.9,b²;1.1,-0.6,a−b;3.8,-0.6,b;-1.2,1.4,a−b;-0.6,3.9,b" xmin=-2 xmax=6 ymin=-1 ymax=6 titolo="Das Quadrat der Seitenlänge $a$ besteht aus einem Quadrat der Seitenlänge $a - b$, zwei Rechtecken mit den Seiten $b$ und $a - b$ und einem Quadrat der Seitenlänge $b$. Für $a = 5$ und $b = 2$ betragen die Flächeninhalte $9$, $6$, $6$ und $4$. Es gilt $9 = 25 - 2 \cdot 10 + 4$"}

:::dimostrazione
Das Quadrat eines Binoms ist das Produkt des Binoms und selbst, so dass die Regel für die Multiplikation von Polynomen gilt:
$$
\begin{aligned}
(a + b)^2 &= (a + b)(a + b) \\[6pt]
&= a^2 + ab + ba + b^2 \\[6pt]
&= a^2 + 2ab + b^2 .
\end{aligned}
$$
Die Terme $ab$ und $ba$ sind gleich durch die penumative Eigenschaft, so dass ihre Summe $2ab$ ist. Für $(a - b)^2$ die Berechnung mit $-b$ anstelle von $b$ wiederholen. Die beiden Querbegriffe werden $-ab$ und $-ba$, während das Quadrat des zweiten Terms noch $(-b)^2 = b^2$ ist. Dann wird $a^2 - 2ab + b^2$ erreicht.
:::
::::

:::attenzione
Das Quadrat einer Summe unterscheidet sich von der Summe der Quadrate. Mit $a = 1$ und $b = 2$ haben wir $(1 + 2)^2 = 3^2 = 9$, wohingegen $1^2 + 2^2 = 1 + 4 = 5$. Der Unterschied zwischen den beiden Ergebnissen ist $4$, das ist das Doppelte des Produkts, $2 \cdot 1 \cdot 2$.
:::

::::teorema{#somma-per-differenza titolo="Produkt aus Summe und Differenz"}
Für alle Werte von $a$ und $b$ gilt:
$$
(a + b)(a - b) = a^2 - b^2 .
$$
Mit anderen Worten, das Produkt der Summe von zwei Termen und ihre Differenz entspricht der **Differenz der Quadrate** der beiden Terme. Zum Beispiel
$$
(x + 4)(x - 4) = x^2 - 16 , \qquad (3a - 2b)(3a + 2b) = 9a^2 - 4b^2 .
$$
Die gleiche Formel kann verwendet werden, um einige numerische Produkte mental berechnen. Zum Beispiel $21 \cdot 19 = (20 + 1)(20 - 1) = 400 - 1 = 399$.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,3 3,3 3,5 0,5;7,0 14,0 14,3 7,3" linee="0,0 5,0 5,3 3,3 3,5 0,5 0,0;0,3 3,3;7,0 14,0 14,3 7,3 7,0;12,0 12,3" segmenti="3,5,5,5;5,5,5,3" etichette="2.3,1.3,I;1.2,3.85,II;3.75,3.85,b²;2.4,-0.6,a;-0.6,3.85,b;1.1,5.3,a − b;5.2,1.4,a − b;9.3,1.3,I;12.75,1.3,II;9.4,-0.6,a;12.9,-0.6,b;14.2,1.4,a − b" xmin=-1 xmax=16 ymin=-1 ymax=6 titolo="Links bleibt von einem Quadrat der Seitenlänge $a$ nach Entfernen eines Quadrats der Seitenlänge $b$ die Fläche $a^2 - b^2$ übrig. Dreht man Teil II und legt ihn neben Teil I, entsteht ein Rechteck mit den Seiten $a + b$ und $a - b$. Für $a = 5$ und $b = 2$ gilt $25 - 4 = 7 \cdot 3 = 21$"}

:::dimostrazione
Multiplizieren Sie jeden Term der ersten binomialen durch jeden Term der zweiten:
$$
\begin{aligned}
(a + b)(a - b) &= a^2 - ab + ba - b^2 \\[6pt]
&= a^2 - b^2 .
\end{aligned}
$$
Die Terme $-ab$ und $ba$ sind Gegensätze, so dass ihre Summe $0$ beträgt und nur die beiden Quadrate übrig bleiben.
:::
::::

## Quadrat eines Trinoms und dritte Potenz eines Binoms

::::teorema{#quadrato-di-un-trinomio titolo="Quadrat eines Trinoms"}
Für alle Werte von $a$, $b$ und $c$ gilt:
$$
(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc .
$$
Das Quadrat eines Trinoms ist also die Summe der Quadrate der drei Terme und das Doppelte des Produkts jedes Termpaares. Es gibt drei solche Produkte, weil drei Terme bilden drei Paare: $a$ und $b$, $a$ und $c$, und $b$ und $c$. Das Zeichen jedes verdoppelten Produkts wird durch die Vorzeichenregel bestimmt. Zum Beispiel
$$
(x + y - 2)^2 = x^2 + y^2 + 4 + 2xy - 4x - 4y ,
$$
wobei $2 \cdot x \cdot (-2) = -4x$ und $2 \cdot y \cdot (-2) = -4y$.

::grafico{assi=0 uguale=1 poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5;5,5 6,5 6,6 5,6" linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;5,0 5,6;0,3 6,3;0,5 6,5" etichette="1.2,1.3,a²;3.7,1.3,ab;5.15,1.3,ac;1.2,3.85,ab;3.7,3.85,b²;5.15,3.85,bc;1.2,5.35,ac;3.7,5.35,bc;5.2,5.35,c²;1.4,-0.6,a;3.9,-0.6,b;5.4,-0.6,c;-0.6,1.3,a;-0.6,3.85,b;-0.6,5.35,c" xmin=-1 xmax=7 ymin=-1 ymax=7 titolo="Das Quadrat der Seitenlänge $a + b + c$ besteht aus drei Quadraten $a^2$, $b^2$, $c^2$ und sechs paarweise gleichen Rechtecken. Für $a = 3$, $b = 2$ und $c = 1$ gilt $9 + 4 + 1 + 12 + 6 + 4 = 36 = 6^2$"}

:::dimostrazione
Multiplizieren Sie das Trinom von sich aus, wobei jeder Term mal jeden Term:
$$
\begin{aligned}
(a + b + c)(a + b + c) &= a^2 + ab + ac \\[6pt]
&\quad + ba + b^2 + bc \\[6pt]
&\quad + ca + cb + c^2 \\[6pt]
&= a^2 + b^2 + c^2 + 2ab + 2ac + 2bc .
\end{aligned}
$$
Die neun Produkte sind drei Quadrate und sechs Querschnitte. Durch die kommutative Eigenschaft sind die Kreuzbegriffe paarweise gleich, so dass sie den drei doppelten Produkten $2ab$, $2ac$ und $2bc$ geben.
:::
::::

::::teorema{#cubo-di-un-binomio titolo="Dritte Potenz eines Binoms"}
Für alle Werte von $a$ und $b$ halten sich folgende Identitäten:
$$
\begin{aligned}
(a + b)^3 &= a^3 + 3a^2b + 3ab^2 + b^3 , \\[6pt]
(a - b)^3 &= a^3 - 3a^2b + 3ab^2 - b^3 .
\end{aligned}
$$
Mit anderen Worten, der Würfel eines Binom ist die Summe von vier Termen: der Würfel des ersten Terms, dreimal das Quadrat des ersten Mals des zweiten, dreimal das erste Mal das Quadrat des zweiten Terms und der Würfel des zweiten Terms. Zum Beispiel
$$
\begin{aligned}
(x + 2)^3 &= x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 + 2^3 \\[6pt]
&= x^3 + 6x^2 + 12x + 8 .
\end{aligned}
$$
Die gleiche Formel gibt $11^3 = (10 + 1)^3 = 1000 + 300 + 30 + 1 = 1331$.

:::dimostrazione
Der Würfel eines Binoms ist sein Quadrat, multipliziert mit dem Binom noch einmal. Daher verwenden wir die Formel für das Quadrat eines Binom und dann die Regel für die Multiplikation von Polynomen:
$$
\begin{aligned}
(a + b)^3 &= (a + b)^2 (a + b) \\[6pt]
&= \left( a^2 + 2ab + b^2 \right)(a + b) \\[6pt]
&= a^3 + a^2b + 2a^2b + 2ab^2 + ab^2 + b^3 \\[6pt]
&= a^3 + 3a^2b + 3ab^2 + b^3 .
\end{aligned}
$$
Für $(a - b)^3$ ersetzen wir $-b$ für $b$. Die Terme $3a^2b$ und $b^3$ ändern sich, weil sie $b$ zu einer ungeraden Potenz enthalten, während $3ab^2$ positiv bleibt, weil $(-b)^2 = b^2$.
:::
::::

:::attenzione
Der Würfel einer Summe unterscheidet sich von der Summe der Würfel. Mit $a = 1$ und $b = 2$ haben wir $(1 + 2)^3 = 3^3 = 27$, wohingegen $1^3 + 2^3 = 1 + 8 = 9$. Die Differenz $18$ ist die Summe der beiden Produkte mit einem Faktor von drei, weil $3 \cdot 1^2 \cdot 2 + 3 \cdot 1 \cdot 2^2 = 6 + 12 = 18$.
:::

## Division eines Polynoms durch ein Monom

:::teorema{#divisione-polinomio-monomio titolo="Division eines Polynoms durch ein Monom"}
$M$ sei ein Monom ungleich Null. Um ein Polynom durch $M$ zu teilen, teilen Sie *jeden* Term des Polynoms durch $M$ und fügen Sie die Quotienten hinzu. Das Ergebnis ist ein Polynom, wenn jeder Term durch $M$ teilbar ist, d.h. wenn jede Variable in $M$ in jedem Term mit einem gleichen oder größeren Exponenten erscheint. Zum Beispiel für $x \neq 0$,
$$
\begin{aligned}
\frac{6x^3 - 9x^2 + 3x}{3x} &= \frac{6x^3}{3x} - \frac{9x^2}{3x} + \frac{3x}{3x} \\[6pt]
&= 2x^2 - 3x + 1 .
\end{aligned}
$$
Die Division durch $3x$ ist gleichbedeutend mit $\dfrac{1}{3x}$, so dass die Regel ist die **Vertriebseigentum** auf die Division angewendet. Bei Zahlen gilt die gleiche Regel, zum Beispiel $\dfrac{12 + 18}{6} = \dfrac{12}{6} + \dfrac{18}{6} = 2 + 3 = 5$, und tatsächlich $\dfrac{30}{6} = 5$.
:::

:::esempio{titolo="Division mit zwei Variablen"}
Für $a \neq 0$ und $b \neq 0$ teilen wir $8a^3b^2 - 12a^2b^3 + 4a^2b^2$ durch $4a^2b$.
$$
\begin{aligned}
&\frac{8a^3b^2 - 12a^2b^3 + 4a^2b^2}{4a^2b} \\[6pt]
&= \frac{8a^3b^2}{4a^2b} - \frac{12a^2b^3}{4a^2b} + \frac{4a^2b^2}{4a^2b} \\[6pt]
&= 2ab - 3b^2 + b .
\end{aligned}
$$
Jeder Quotient wird nach der Monomi-Regel berechnet; im ersten Quotient z. B. $\dfrac{8}{4} = 2$, $a^{3 - 2} = a$ und $b^{2 - 1} = b$. Die Multiplikation ist die umgekehrte Operation der Division, also ist das Produkt des Quotienten für den Teiler das Ausgangspol, nämlich $4a^2b\,\left( 2ab - 3b^2 + b \right) = 8a^3b^2 - 12a^2b^3 + 4a^2b^2$.
:::

:::attenzione
Bei der Teilung durch ein Monom teilen Sie *jeden* Term des Polynoms. Mit $x = 2$ haben wir $\dfrac{6x^3 - 9x^2 + 3x}{3x} = \dfrac{48 - 36 + 6}{6} = \dfrac{18}{6} = 3$ und $2x^2 - 3x + 1$ ist $8 - 6 + 1 = 3$. Nur das erste Glied würde $2x^2 - 9x^2 + 3x$ geben, was für $x = 2$ $8 - 36 + 6 = -22$ entspricht.
:::
