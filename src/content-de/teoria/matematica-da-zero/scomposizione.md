---
titolo: "Faktorisierung und Bruchterme"
sommario: "Polynome durch Ausklammern, besondere Produktformeln oder mithilfe von Summe und Produkt bei Trinomen in Faktoren zerlegen. Wir berechnen ggT und kgV von Polynomen und vereinfachen und verknüpfen Bruchterme unter Beachtung ihrer Definitionsbedingungen."
---

## Was bedeutet Faktorisieren?

:::definizione{#scomposizione-in-fattori titolo="Faktorisierung"}
Ein Polynom zu **faktorisieren** bedeutet, es als Produkt von Polynomen kleineren Grades zu schreiben. Jedes Polynom in diesem Produkt heißt **Faktor**. Der Grad eines Polynoms in $x$ ist der höchste Exponent, mit dem $x$ darin vorkommt. Das kennst du schon aus dem Kapitel über Monome und Polynome.

Einfach ausgedrückt, machen wir aus einer Summe ein Produkt, genauso wie wir eine Zahl bei der Erstellung von $12 = 2^2 \cdot 3$ einkalkulieren. Zum Beispiel
$$
x^2 + 3x = x\,(x + 3) .
$$
Das Polynom $x^2 + 3x$ hat den Grad $2$, während seine Faktoren $x$ und $x + 3$ den Grad $1$ haben. Die beiden Formen geben den gleichen Wert für jede Zahl ersetzt $x$. Mit $x = 2$ haben wir $4 + 6 = 10$ und auch $2 \cdot 5 = 10$.

Die Faktorisierung wird verwendet, um rationale Ausdrücke zu vereinfachen, d.h. Brüche, die Variablen enthalten, und um die Zahlen zu finden, die eine polynomiale Null bilden.
:::

:::esempio{titolo="Eine Faktorisierung durch Ausmultiplizieren überprüfen"}
Um zu überprüfen, dass $(x - 2)(x + 5)$ die Faktorisierung von $x^2 + 3x - 10$ ist, multiplizieren Sie die beiden Faktoren:
$$
\begin{aligned}
(x - 2)(x + 5) &= x^2 + 5x - 2x - 10 \\[6pt]
&= x^2 + 3x - 10 .
\end{aligned}
$$
Das Produkt entspricht dem ursprünglichen Polynom, so dass die Faktorisierung korrekt ist.
:::

:::definizione{#polinomio-irriducibile titolo="Irreduzibles Polynom und vollständige Faktorisierung"}
Ein Polynom, das nicht als Produkt von Polynomen niedrigerer Grades geschrieben werden kann, wird **irreduzierbar** genannt. Jedes lineare Polynom, wie $x + 3$ oder $2x - 5$, ist irreduzierbar. Eine Faktorisierung ist **vollständig**, wenn alle seine Faktoren außer Zahlen irreduzierbar sind.

Jedes lineare Polynom ist Null bei genau einem Wert seiner Variable. $x - 2$ ist z.B. gleich Null für $x = 2$, und $2x + 1$ ist gleich Null für $x = -\dfrac{1}{2}$, weil $2 \cdot \left(-\dfrac{1}{2}\right) + 1 = 0$. Ein Produkt, das den Faktor $x - 2$ enthält, ist daher für $x = 2$ gleich Null. Das Polynom $x^2 + 4$ ist jedoch nie Null, weil $x^2$ größer oder gleich $0$ ist, also $x^2 + 4 \geq 4$. $x^2 + 4$ hat daher keine linearen Faktoren und ist irreduzierbar.

::grafico{f="x^2-4;x^2+4" xmin=-4 xmax=4 ymin=-5 ymax=12 punti="-2,0,pieno;2,0,pieno" nomi="x,y" titolo="Der Graph von $y = x^2 - 4$ schneidet die $x$-Achse bei $x = -2$ und $x = 2$. Dort verschwinden die Faktoren von $(x + 2)(x - 2)$. Der Graph von $y = x^2 + 4$ bleibt oberhalb der $x$-Achse und erreicht nie den Wert null"}
:::

## Ausklammern eines gemeinsamen Faktors und Ausklammern in Gruppen

:::richiamo{titolo="Distributivgesetz"}
Für alle Zahlen $a$, $b$, und $c$ haben wir
$$
a \cdot (b + c) = a \cdot b + a \cdot c .
$$
:::

:::teorema{#raccoglimento-totale titolo="Einen gemeinsamen Faktor ausklammern"}
Wenn alle Terme eines Polynoms einen Faktor teilen, entspricht das Polynom diesem Faktor mal dem Polynom, das durch die Division jedes Terms durch den Faktor erhalten wird. Diese Methode wird **bestimmend einen gemeinsamen Faktor** oder einen gemeinsamen Faktor extrahieren genannt.

Dies ist die Verteilungseigenschaft, die von rechts nach links gelesen wird. Zum Beispiel
$$
3x + 6 = 3 \cdot x + 3 \cdot 2 = 3\,(x + 2) .
$$
Mit $x = 1$ ist Polynom $3 + 6 = 9$ wert und das Produkt $3 \cdot 3 = 9$ wert.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,0 7,0 7,4 4,4" linee="0,0 7,0 7,4 0,4 0,0;4,0 4,4;0,4.6 7,4.6" etichette="1.55,1.9,x²;5.05,1.9,3x;1.85,-0.65,x;5.35,-0.65,3;-0.75,1.9,x;2.85,5.05,x + 3" xmin=-1.3 xmax=8 ymin=-1.3 ymax=5.7 titolo="Das Rechteck mit Seiten $x$ und $x + 3$ besteht aus einem Quadrat mit Flächeninhalt $x^2$ und einem Rechteck mit Flächeninhalt $3x$. Daher gilt $x^2 + 3x = x\,(x + 3)$"}

:::

:::esempio{titolo="Den gemeinsamen Faktor auswählen"}
Der gemeinsame Faktor besteht aus der GCD der Koeffizienten und den Variablen, die in *all* der Terme enthalten sind, die jeweils auf den kleinsten Exponenten angehoben werden.

Im Polynom $6x^3 - 9x^2$ sind die Koeffizienten $6$ und $9$ und $\operatorname{MCD}(6, 9) = 3$. Die Variable $x$ erscheint in beiden Worten, mit dem kleinsten Exponenten $2$. Der gemeinsame Faktor ist daher $3x^2$. Die Differentiation der Terme ergibt $\dfrac{6x^3}{3x^2} = 2x$ und $\dfrac{9x^2}{3x^2} = 3$, so
$$
6x^3 - 9x^2 = 3x^2\,(2x - 3) .
$$
$10x^2 y - 15xy^2 = 5xy\,(2x - 3y)$, weil $\operatorname{MCD}(10, 15) = 5$ und die Variablen $x$ und $y$ in beiden Worten mit dem kleinsten Exponent $1$ erscheinen.
:::

:::attenzione
Wenn ein Glied gleich dem gemeinsamen Faktor, seine Position im zweiten Faktor wird von $1$, weil der Term durch sich geteilt ergibt $1$ genommen. Zum Beispiel $5x^2 + 5x = 5x\,(x + 1)$. Das Schreiben $5x \cdot x$ ist falsch. Für $x = 1$ ergibt das Polynom $5 + 5 = 10$, während $5x \cdot x$ $5$ ergibt.
:::

:::osservazione
Der gemeinsame Faktor kann ein Binom sein. In $3x\,(x - 2) + 5\,(x - 2)$ enthalten beide Terme $x - 2$, so dass
$$
3x\,(x - 2) + 5\,(x - 2) = (x - 2)(3x + 5) .
$$
Eine negative Zahl kann auch berücksichtigt werden. Zum Beispiel $-2x - 6 = -2\,(x + 3)$, weil $-2 \cdot x = -2x$ und $-2 \cdot 3 = -6$.
:::

:::teorema{#raccoglimento-parziale titolo="Ausklammern in Gruppen"}
Wenn kein Faktor allen Termen gemeinsam ist, können wir sie in Gruppen unterteilen und einen gemeinsamen Faktor aus jeder Gruppe herausfaktorisieren. Wenn dasselbe Polynom in beiden Gruppen bleibt, dann ist es wiederum aus dem Spiel. Diese Methode wird **faktoring durch Gruppierung** genannt. Zum Beispiel
$$
\begin{aligned}
ax + ay + 2x + 2y &= a\,(x + y) + 2\,(x + y) \\[6pt]
&= (x + y)(a + 2) .
\end{aligned}
$$
In der ersten Gruppe haben wir $a$, in der zweiten $2$, und $x + y$ in beiden Gruppen. Mit $a = 1$, $x = 3$ und $y = 4$ ist Polynom $3 + 4 + 6 + 8 = 21$ wert und das Produkt $7 \cdot 3 = 21$ wert.
:::

:::esempio{titolo="Ausklammern in Gruppen bei einer Variablen"}
Im Polynom $x^3 - 2x^2 + 3x - 6$ sind die ersten beiden Terme zusammen und die letzten beiden Terme zusammen:
$$
\begin{aligned}
x^3 - 2x^2 + 3x - 6 &= x^2\,(x - 2) + 3\,(x - 2) \\[6pt]
&= (x - 2)(x^2 + 3) .
\end{aligned}
$$
Die Faktorisierung ist abgeschlossen, weil $x - 2$ den Grad $1$ und $x^2 + 3$ nie Null hat, seit $x^2 + 3 \geq 3$.
:::

:::osservazione
Manchmal faktorisieren wir eine negative Zahl aus einer Gruppe heraus, um dasselbe Polynom wie in der anderen Gruppe zu verlassen. Im Polynom $ax - ay - 2x + 2y$, Faktor aus $-2$ von den letzten beiden Termen, weil $-2 \cdot x = -2x$ und $-2 \cdot (-y) = 2y$:
$$
\begin{aligned}
ax - ay - 2x + 2y &= a\,(x - y) - 2\,(x - y) \\[6pt]
&= (x - y)(a - 2) .
\end{aligned}
$$
:::

## Differenz von Quadraten und Quadrat eines Binoms

:::richiamo{titolo="Binomische Formeln"}
Für alle Zahlen $a$ und $b$ halten sich folgende Identitäten:
$$
(a + b)(a - b) = a^2 - b^2 ,
$$
$$
(a + b)^2 = a^2 + 2ab + b^2 ,
\qquad
(a - b)^2 = a^2 - 2ab + b^2 .
$$
:::

:::teorema{#differenza-di-quadrati titolo="Differenz zweier Quadrate"}
Die **Basis** eines Quadrats ist die Zahl oder das Monom, das, wenn Quadrat, gibt dieses Quadrat. Eine Differenz von zwei Quadraten entspricht dem Produkt der Summe der Basen und ihrer Differenz:
$$
a^2 - b^2 = (a + b)(a - b) .
$$
Die Basis von $9$ ist $3$ und die Basis von $4x^2$ $2x$. Daher gilt
$$
x^2 - 9 = (x + 3)(x - 3) ,
\qquad
4x^2 - 25 = (2x + 5)(2x - 5) .
$$
Die Regel ist auch nützlich bei numerischen Berechnungen. Zum Beispiel $10^2 - 3^2 = 13 \cdot 7 = 91$ und $100 - 9 = 91$.

::grafico{assi=0 uguale=1 poligoni="0,0 5,0 5,3 3,3 3,5 0,5;8,0 13,0 13,3 8,3;13,0 15,0 15,3 13,3" linee="0,0 5,0 5,3 3,3 3,5 0,5 0,0;0,3 3,3;8,0 15,0 15,3 8,3 8,0;13,0 13,3" segmenti="3,5,5,5;5,3,5,5" etichette="2.3,-0.7,a;-0.7,2.4,a;3.8,5.4,b;1.0,4.0,A;2.2,1.3,B;10.3,1.3,B;13.75,1.3,A;10.6,-0.7,a + b;15.3,1.3,a − b;6.1,1.5,→" xmin=-1.2 xmax=17.6 ymin=-1.3 ymax=6 titolo="Aus dem Quadrat der Seitenlänge $a$ entfernt man das Quadrat der Seitenlänge $b$. Die übrigen Teile $A$ und $B$ bilden ein Rechteck mit Seiten $a + b$ und $a - b$. Daher gilt $a^2 - b^2 = (a + b)(a - b)$"}

:::

:::attenzione
Eine Summe von zwei Quadraten, wie $x^2 + 9$, unterscheidet sich von $(x + 3)(x - 3)$ und $(x + 3)^2$. Tatsächlich sind es $(x + 3)(x - 3) = x^2 - 9$ und $(x + 3)^2 = x^2 + 6x + 9$. Für $x = 1$ ergibt die binomiale $x^2 + 9$ $10$, während $(x + 3)(x - 3)$ $-8$ und $(x + 3)^2$ $16$ entspricht. Der binomiale $x^2 + 9$ ist irreduzierbar, weil $x^2 + 9 \geq 9$, also nie gleich Null ist.
:::

:::teorema{#quadrato-di-binomio titolo="Ein Trinom als Quadrat eines Binoms"}
Ein Trinom, in dem zwei Terme Quadrate sind und das dritte ist doppelt so groß wie das Produkt ihrer Basen ist das Quadrat eines Binom:
$$
a^2 + 2ab + b^2 = (a + b)^2 ,
\qquad
a^2 - 2ab + b^2 = (a - b)^2 .
$$
Das Zeichen im Inneren der Binom ist das Vorzeichen des doppelten Produkts. Im Trinom $x^2 + 6x + 9$ sind die Quadrate $x^2$ und $9 = 3^2$, und das Produkt der Basen ist zweimal $2 \cdot x \cdot 3 = 6x$, also
$$
x^2 + 6x + 9 = (x + 3)^2 .
$$
Im Trinom $4x^2 - 20x + 25$ sind die Basen $2x$ und $5$ und $2 \cdot 2x \cdot 5 = 20x$. Zweimal hat das Produkt ein Minuszeichen, also $4x^2 - 20x + 25 = (2x - 5)^2$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,0 7,0 7,4 4,4;0,4 4,4 4,7 0,7;4,4 7,4 7,7 4,7" linee="0,0 7,0 7,7 0,7 0,0;4,0 4,7;0,4 7,4" etichette="1.55,1.9,x²;5.05,1.9,3x;1.55,5.35,3x;5.3,5.35,9;1.85,-0.65,x;5.35,-0.65,3;-0.75,1.9,x;-0.75,5.35,3" xmin=-1.3 xmax=8 ymin=-1.3 ymax=7.7 titolo="Das Quadrat der Seitenlänge $x + 3$ besteht aus einem Quadrat der Fläche $x^2$, zwei Rechtecken der Fläche $3x$ und einem Quadrat der Fläche $9$. Somit gilt $(x + 3)^2 = x^2 + 6x + 9$"}

:::

:::attenzione
Das Trinom $x^2 + 2x + 4$ unterscheidet sich von $(x + 2)^2$. Die Terme $x^2$ und $4$ sind Quadrate mit Basen $x$ und $2$, aber das Doppelte des Produkts der Basen ist $2 \cdot x \cdot 2 = 4x$, und die lineare Bezeichnung des Trinoms ist $2x$. Tatsächlich gilt $(x + 2)^2 = x^2 + 4x + 4$. Für $x = 1$ ergibt das Trinom $7$ und $(x + 2)^2$ $9$.
:::

## Zerlegung eines Trinoms mithilfe von Summe und Produkt

:::teorema{#trinomio-somma-prodotto titolo="Quadratisches Trinom mit Summe und Produkt"}
Betrachten Sie ein trinomial $x^2 + sx + p$, in dem der Koeffizient $x^2$ $1$ ist. Wenn zwei Zahlen $a$ und $b$ erfüllen
$$
\begin{cases}
a + b = s \\
a \cdot b = p
\end{cases}
$$
dann
$$
x^2 + sx + p = (x + a)(x + b) .
$$
In Worten, finden Sie zwei Zahlen, deren *sum*ist der Koeffizient von $x$ und deren*Produkt* ist der Term ohne $x$. Die Regel folgt aus dem Produkt
$$
(x + a)(x + b) = x^2 + bx + ax + ab = x^2 + (a + b)\,x + ab .
$$
Zum Beispiel $x^2 + 5x + 6 = (x + 2)(x + 3)$, weil $2 + 3 = 5$ und $2 \cdot 3 = 6$.

::grafico{assi=0 uguale=1 poligoni="0,0 4,0 4,4 0,4;4,0 7,0 7,4 4,4;0,4 4,4 4,6 0,6;4,4 7,4 7,6 4,6" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,4 7,4" etichette="1.55,1.9,x²;5.05,1.9,3x;1.55,4.85,2x;5.3,4.85,6;1.85,-0.65,x;5.35,-0.65,3;-0.75,1.9,x;-0.75,4.85,2" xmin=-1.3 xmax=8 ymin=-1.3 ymax=6.7 titolo="Das Rechteck mit Seiten $x + 2$ und $x + 3$ hat den Flächeninhalt $x^2 + 3x + 2x + 6 = x^2 + 5x + 6$. Der Term $6$ ist das Produkt $2 \cdot 3$ und der Koeffizient $5$ die Summe $2 + 3$"}

:::

:::esempio{titolo="Wie man die beiden Zahlen findet"}
Es beginnt mit dem Produkt, weil Paare von ganzen Zahlen mit einem Produkt gegeben sind wenige, und das Zeichen wird mit der Regel der Zeichen im Thema auf die relativen Zahlen gesehen gewählt.

Im Trinom $x^2 - 8x + 15$ ist das Produkt $15$ positiv, so dass die beiden Zahlen das gleiche Vorzeichen haben. Die Summe $-8$ ist negativ, also sind beide Zahlen negativ. Von den Paaren $(-1, -15)$ und $(-3, -5)$, nur hat die Sekunde die Summe $-8$, so
$$
x^2 - 8x + 15 = (x - 3)(x - 5) .
$$
Im Trinom $x^2 - x - 6$ ist das Produkt $-6$ negativ, so dass die beiden Zahlen entgegengesetzte Vorzeichen haben. Das Paar $2$ und $-3$ produziert $-6$ und Summe $-1$, also $x^2 - x - 6 = (x + 2)(x - 3)$.

::grafico{f="x^2-8*x+15" xmin=0 xmax=8 ymin=-2 ymax=16 punti="3,0,pieno;5,0,pieno" nomi="x,y" titolo="Das Trinom $x^2 - 8x + 15 = (x - 3)(x - 5)$ ist für $x = 3$ und $x = 5$ null. Bei diesen Werten verschwindet jeweils einer der beiden Faktoren"}
:::

:::osservazione
Wenn der Koeffizient $x^2$ von $1$ abweicht, aber alle Koeffizienten teilt, dann erst einmal aus. Zum Beispiel
$$
2x^2 + 10x + 12 = 2\,(x^2 + 5x + 6) = 2\,(x + 2)(x + 3) .
$$
Wenn kein Paar ganze Zahlen die erforderliche Summe und das gewünschte Produkt hat, wie es bei $x^2 + x + 1$ der Fall ist, gilt diese Methode nicht.
:::

## Summe und Differenz zweier Kuben

:::teorema{#somma-differenza-cubi titolo="Summe und Differenz zweier Kuben"}
Für alle Zahlen $a$ und $b$ halten sich folgende Identitäten:
$$
a^3 + b^3 = (a + b)(a^2 - ab + b^2) ,
$$
$$
a^3 - b^3 = (a - b)(a^2 + ab + b^2) .
$$
Die zweite Identität kann durch Multiplikation überprüft werden, da die mittleren Terme paarweise absagen:
$$
\begin{aligned}
(a - b)(a^2 + ab + b^2) &= a^3 + a^2 b + ab^2 - a^2 b - ab^2 - b^3 \\[6pt]
&= a^3 - b^3 .
\end{aligned}
$$
Die erste Identität kann auf dieselbe Weise überprüft werden. Zum Beispiel
$$
x^3 - 8 = (x - 2)(x^2 + 2x + 4) ,
\qquad
27x^3 + 1 = (3x + 1)(9x^2 - 3x + 1) ,
$$
weil $8 = 2^3$, $27x^3 = (3x)^3$ und $1 = 1^3$. Numerisch, $3^3 - 1^3 = 27 - 1 = 26$ und $(3 - 1)(9 + 3 + 1) = 2 \cdot 13 = 26$.

::grafico{f="x^3-8" xmin=-3 xmax=4 ymin=-30 ymax=60 punti="2,0,pieno" nomi="x,y" titolo="Der Graph von $y = x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ schneidet die $x$-Achse nur bei $x = 2$, weil der zweite Faktor nie null ist"}
:::

:::osservazione{#falso-quadrato titolo="Quadratischer Faktor einer Kubensumme oder Kubendifferenz"}
Trinom $a^2 + ab + b^2$ und sogar $a^2 - ab + b^2$ wird als **falsch quadratisch** bezeichnet, weil es dem Quadrat eines Binoms ähnelt, aber den Term $ab$ anstelle des doppelten Produkts $2ab$ hat. Ein falsches Quadrat ist unwiederholbar. Zum Beispiel $x^2 + 2x + 4$ schreibt man
$$
x^2 + 2x + 4 = x^2 + 2x + 1 + 3 = (x + 1)^2 + 3 .
$$
Das Quadrat $(x + 1)^2$ ist größer oder gleich $0$, also $x^2 + 2x + 4 \geq 3$ für jeden $x$. Das Trinom ist nie Null und hat daher keine linearen Faktoren. Die Faktorisierung $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$ ist also abgeschlossen.
:::

:::osservazione{#scomposizione-completa titolo="Reihenfolge der Verfahren für eine vollständige Faktorisierung"}
Um eine vollständige Faktorisierung zu erhalten, wenden Sie die Methoden in der folgenden Reihenfolge an.

1. Faktor aus einem gemeinsamen Faktor, wenn man durch alle Terme geteilt wird.
2. Für zwei Terme verwenden Sie die Differenz der Quadrate oder die Summe oder Differenz der Würfel.
3. Für drei Terme, suchen Sie nach einem Binom Quadrat oder Faktor der Trinom mit einer Summe und einem Produkt.
4. Für vier Terme, Faktor nach Gruppierung.

Beginnen Sie von der ersten Stufe für jeden resultierenden Faktor, bis alle Faktoren irreduzierbar sind. Zum Beispiel
$$
2x^3 - 18x = 2x\,(x^2 - 9) = 2x\,(x + 3)(x - 3) ,
$$
$$
x^4 - 16 = (x^2 + 4)(x^2 - 4) = (x^2 + 4)(x + 2)(x - 2) .
$$
Im zweiten Beispiel $x^4 = (x^2)^2$ und $16 = 4^2$ gilt der Unterschied der Quadrate zweimal. Der Faktor $x^2 + 4$ ist irreduzierbar, weil $x^2 + 4 \geq 4$.
:::

## ggT und kgV von Polynomen

:::richiamo{titolo="ggT und kgV durch Faktorisierung berechnen"}
Sobald zwei Zahlen als Produkte von Primzahlen geschrieben werden, ist die $\operatorname{MCD}$ das Produkt ihrer gemeinsamen Faktoren, jede mit seinem kleinsten Exponenten, und die $\operatorname{mcm}$ ist das Produkt aller ihrer Faktoren, gemeinsame oder anders, jede mit seinem größten Exponenten.
:::

:::definizione{#mcd-mcm-polinomi titolo="ggT und kgV von Polynomen"}
Die **größter gemeinsamer Teiler** und **kleinstes gemeinsames Vielfaches** zwei oder mehr Polynomen werden nach vollständiger Auflösung jedes Polynoms als Zahlen berechnet.

- Die $\operatorname{MCD}$ ist das Produkt der Faktoren, die allen Polynomen gemeinsam sind, jedes auf seinen kleinsten Exponenten angehoben.
- Die $\operatorname{mcm}$ ist das Produkt aller Faktoren, häufig oder anders, jeder angehoben, um seinen größten Exponent.

Für die Zahlen $12 = 2^2 \cdot 3$ und $18 = 2 \cdot 3^2$ erhalten wir $\operatorname{MCD}(12, 18) = 2 \cdot 3 = 6$ und $\operatorname{mcm}(12, 18) = 2^2 \cdot 3^2 = 36$. Für die Polynome $x^2 - 4 = (x + 2)(x - 2)$ und $x^2 + 4x + 4 = (x + 2)^2$ erhalten wir
$$
\operatorname{MCD} = x + 2 ,
\qquad
\operatorname{mcm} = (x + 2)^2 (x - 2) .
$$
Der $\operatorname{MCD}$ wird verwendet, um rationale Ausdrücke zu vereinfachen, und der $\operatorname{mcm}$ liefert den gemeinsamen Nenner, wenn er sie hinzufügt.
:::

:::esempio{titolo="ggT und kgV mit einem Zahlenfaktor"}
Betrachten wir $6x^2 + 6x$ und $4x^2 - 4$. Ihre vollständigen Faktorisierungen sind
$$
6x^2 + 6x = 2 \cdot 3 \cdot x\,(x + 1) ,
\qquad
4x^2 - 4 = 2^2 \,(x + 1)(x - 1) .
$$
Die gemeinsamen Faktoren sind $2$ und $x + 1$, jeweils mit kleinstem Exponent $1$, also $\operatorname{MCD} = 2\,(x + 1)$. Die $\operatorname{mcm}$ enthält $2^2$, $3$, $x$, $x + 1$ und $x - 1$, also $\operatorname{mcm} = 12x\,(x + 1)(x - 1)$.
:::

## Bruchterme und Definitionsmenge

:::definizione{#frazione-algebrica titolo="Bruchterm"}
Eine **algebraische Bruch** ist ein Quotient $\dfrac{A}{B}$, bei dem der Zähler $A$ und der Nenner $B$ Polynome sind und $B$ den Buchstaben enthält. Es handelt sich um einen Bruch, der Variablen enthält. Zum Beispiel
$$
\frac{2x + 1}{x^2 - 4x}
$$
ist ein rationaler Ausdruck. Eine Zahl für $x$ zu ersetzen, ergibt einen numerischen Bruch. Mit $x = 2$ gilt $\dfrac{4 + 1}{4 - 8} = \dfrac{5}{-4} = -\dfrac{5}{4}$.
:::

:::definizione{#condizioni-di-esistenza titolo="Bedingungen für die Definitionsmenge"}
Die Division um Null ist undefiniert, so dass wir die Zahlen, die den Nenner Null machen, von einem rationalen Ausdruck ausschließen. Die **domain Beschränkungen** sind die Bedingungen, die $x$ erfüllen muss, damit der Nenner nicht Null ist. In einfachen Worten sagen sie uns, welche Zahlen $x$ ersetzt werden können.

In des Bruchs $\dfrac{2x + 1}{x^2 - 4x}$, wenn $x = 4$ der Nenner $16 - 16 = 0$ und das Ergebnis $\dfrac{9}{0}$ entspricht, ist das nicht definiert. Der Wert $x = 4$ ist daher ausgeschlossen.
:::

:::teorema{#legge-annullamento-prodotto titolo="Satz vom Nullprodukt"}
Ein Produkt ist Null, wenn und nur, wenn mindestens ein Faktor Null ist.

Zum Beispiel $3 \cdot 0 = 0$, wohingegen ein Produkt von nicht Null Zahlen, wie $2 \cdot (-5) = -10$, ist nicht Null. Diese Eigenschaft hilft uns, die ausgeschlossenen Werte zu finden, weil ein Faktor-Nennator Null ist, genau wenn einer seiner Faktoren Null ist.

Im Bruch $\dfrac{2x + 1}{x^2 - 4x}$, Faktor der Nenner durch Herausnehmen eines gemeinsamen Faktors, geben $x^2 - 4x = x\,(x - 4)$. Der Faktor $x$ ist Null für $x = 0$ und der Faktor $x - 4$ ist Null für $x = 4$, weil $4 - 4 = 0$. Beide Faktoren müssen gleichzeitig ungleich Null sein, so dass die Definitionsmenge-Reflation
$$
\begin{cases}
x \neq 0 \\
x \neq 4
\end{cases}
$$

::grafico{assi=0 uguale=1 linee="-2.5,0 6.5,0;6.3,0.1 6.5,0 6.3,-0.1;-2,-0.08 -2,0.08;-1,-0.08 -1,0.08;0,-0.08 0,0.08;1,-0.08 1,0.08;2,-0.08 2,0.08;3,-0.08 3,0.08;4,-0.08 4,0.08;5,-0.08 5,0.08;6,-0.08 6,0.08" punti="0,0,vuoto;4,0,vuoto" etichette="-2.12,-0.4,−2;-1.12,-0.4,−1;-0.05,-0.4,0;0.95,-0.4,1;1.95,-0.4,2;2.95,-0.4,3;3.95,-0.4,4;4.95,-0.4,5;5.95,-0.4,6;6.45,0.25,x" xmin=-2.8 xmax=6.9 ymin=-0.7 ymax=0.5 titolo="Beim Bruchterm $\dfrac{2x + 1}{x^2 - 4x}$ sind die durch offene Kreise markierten Werte $x = 0$ und $x = 4$ ausgeschlossen. Alle anderen Zahlen sind zulässig"}

:::

## Bruchterme vereinfachen

:::richiamo{titolo="Werterhaltung beim Erweitern und Kürzen von Brüchen"}
Die Teilung des Zählers und Nenners eines Bruchs durch dieselbe ungleiche Zahl ergibt eine äquivalente Bruch.
:::

:::teorema{#semplificazione-frazioni-algebriche titolo="Vereinfachen eines Bruchterms"}
Um einen rationalen Ausdruck zu vereinfachen, den Zähler und Nenner zu bestimmen, die Definitionsmenge-Restriktionen anzugeben und Zähler und Nenner durch ihre gemeinsamen Faktoren zu teilen, d.h. durch ihre $\operatorname{MCD}$. Durch die Eigenschaft äquivalenter Brüche entspricht die resultierende Bruch dem Original für alle zulässigen Werte von $x$. Zum Beispiel
$$
\frac{x^2 - 9}{x^2 + 3x} = \frac{(x + 3)(x - 3)}{x\,(x + 3)} = \frac{x - 3}{x} ,
\qquad
\begin{cases}
x \neq 0 \\
x \neq -3
\end{cases}
$$
Der gemeinsame Faktor $x + 3$ ist für alle zulässigen Werte ungleich Null, so dass die Division durch $x + 3$ gültig ist. Mit $x = 1$ ist die ursprüngliche Bruch $\dfrac{1 - 9}{1 + 3} = \dfrac{-8}{4} = -2$ und die vereinfachte Bruch $\dfrac{1 - 3}{1} = -2$.
:::

:::attenzione
Bestimmen Sie die Definitionsmenge-Beschränkungen aus dem ursprünglichen Bruch vor der Vereinfachung. Der Bruch $\dfrac{x - 3}{x}$ ist selbst für $x = -3$ definiert, aber der Bruch $\dfrac{x^2 - 9}{x^2 + 3x}$ mit $x = -3$ wird $\dfrac{0}{0}$, was undefiniert ist. Daher hält die Bedingung $x \neq -3$ nach der Vereinfachung noch.
:::

:::attenzione
Nur *Faktoren*, die dem Zähler und Nenner gemeinsam sind, können storniert werden, niemals einzelne Terme in einer Summe. Der Bruch $\dfrac{x + 3}{x + 5}$ unterscheidet sich von $\dfrac{3}{5}$. Für $x = 1$ entspricht den Bruch $\dfrac{4}{6} = \dfrac{2}{3}$, die sich von $\dfrac{3}{5}$ unterscheidet.
:::

## Rechnen mit Bruchtermen

:::teorema{#somma-frazioni-algebriche titolo="Summe und Differenz von Bruchtermen"}
Zwei algebraische Brüche addieren oder subtrahieren, wie die Brüche zwischen Zahlen. Der gemeinsame Nenner ist $\operatorname{mcm}$ der Nenner; jeder Zähler multipliziert sich mit dem Quotient zwischen dem gemeinsamen Nenner und dem eigenen Nenner. Mit Zahlen haben Sie
$$
\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6} .
$$
Bei Variablen für $x \neq 1$ und $x \neq -1$ ist der gemeinsame Nenner von $\dfrac{1}{x - 1}$ und $\dfrac{2}{x + 1}$ $(x - 1)(x + 1)$, also
$$
\begin{aligned}
\frac{1}{x - 1} + \frac{2}{x + 1} &= \frac{(x + 1) + 2\,(x - 1)}{(x - 1)(x + 1)} \\[6pt]
&= \frac{x + 1 + 2x - 2}{(x - 1)(x + 1)} \\[6pt]
&= \frac{3x - 1}{(x - 1)(x + 1)} .
\end{aligned}
$$
Für $x = 2$ ergibt die ursprüngliche Summe $1 + \dfrac{2}{3} = \dfrac{5}{3}$ und das Ergebnis $\dfrac{6 - 1}{1 \cdot 3} = \dfrac{5}{3}$.
:::

:::teorema{#prodotto-quoziente-frazioni-algebriche titolo="Produkt und Quotient von Bruchtermen"}
Das Produkt aus zwei rationalen Ausdrücken hat das Produkt ihrer Zähler als ihren Zähler und das Produkt ihrer Nenner als ihren Nenner. Um den ersten Bruch mit dem **reziproken** der zweiten zu teilen, wird der Bruch mit seinem Zähler und Nenner ausgetauscht. Bevor man sich vervielfacht, alles miteinbezieht und die gemeinsamen Faktoren aufhebt. Zum Beispiel mit $x \neq -2$ und $x \neq 1$,
$$
\begin{aligned}
\frac{x^2 - 1}{x + 2} \cdot \frac{3x + 6}{x - 1} &= \frac{(x + 1)(x - 1)}{x + 2} \cdot \frac{3\,(x + 2)}{x - 1} \\[6pt]
&= 3\,(x + 1) .
\end{aligned}
$$
In der Division wird auch der Zähler des zweiten Bruchs zum Nenner, so dass der Zähler auch ungleich Null sein muss. Im Verhältnis
$$
\frac{x}{x + 3} : \frac{x^2}{x^2 - 9}
$$
der Nenner $x^2 - 9 = (x + 3)(x - 3)$ gibt die Bedingungen $x \neq -3$ und $x \neq 3$ an, und der Zähler $x^2$ des zweiten Bruchs gibt die Bedingung $x \neq 0$ an. Die Definitionsmenge-Beschränkungen sind daher
$$
\begin{cases}
x \neq -3 \\
x \neq 3 \\
x \neq 0
\end{cases}
$$
und der Quotient gleich
$$
\frac{x}{x + 3} \cdot \frac{(x + 3)(x - 3)}{x^2} = \frac{x - 3}{x} .
$$
Für $x = 1$ ist der ursprüngliche Quotient $\dfrac{1}{4} : \left(-\dfrac{1}{8}\right) = \dfrac{1}{4} \cdot (-8) = -2$ und das Ergebnis $\dfrac{1 - 3}{1} = -2$.
:::
