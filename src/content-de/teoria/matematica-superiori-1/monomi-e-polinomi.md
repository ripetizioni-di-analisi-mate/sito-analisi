---
titolo: "Monome und Polynome"
sommario: "Monome und Polynome vereinfachen, ihren Grad bestimmen und mit ihnen rechnen. Mit Variablentermen beweisen wir Identitäten und berechnen Größen."
---

## Koeffizient und Variablenteil

:::definizione{#monomi titolo="Das Monom"}
In der Algebra steht ein Buchstabe wie $x$ oder $y$ für eine Zahl, die noch nicht festgelegt ist. Ein **Produkt** ist das Ergebnis einer Multiplikation. Die Zahlen, die man multipliziert, heißen **Faktoren**. Eine **Potenz** ist ein Produkt aus gleichen Faktoren. Man liest $x^2$ als „$x$ hoch zwei“. Das bedeutet $x\cdot x$. In $x^2$ ist der Buchstabe $x$ die **Basis** und die Zahl $2$ der **Exponent**. Er gibt die Anzahl der Faktoren an. Schreibt man einen Buchstaben ohne Exponenten, so ist der Exponent eins, denn $y=y^1$.

Ein **Monom** ist das Produkt einer Anzahl und der Potenz der Buchstaben. Die Zahl wird **koeffizient** genannt und ist eine reelle Zahl, d.h. jede Zahl: eine ganze Zahl, einen Bruch oder eine Dezimalzahl, positiv, negativ oder gleich Null. Die Exponenten der Buchstaben sind nichtnegative Ganzzahl, d.h. $0,1,2,3,\dots$ Das Produkt der Potenzen der Buchstaben wird als **variabler Teil** bezeichnet.

Im Monom $-3x^2y$:

- der Koeffizient $-3$ ist;
- der variable Teil ist $x^2y$;
- Der Exponent von $x$ ist zwei und der Exponent von $y$ ist eins.

Das Multiplikationszeichen zwischen der Zahl und den Buchstaben wird ausgelassen, $-3x^2y$ bedeutet also $(-3)\cdot x\cdot x\cdot y$. Die Ersatzzahlen für die Buchstaben geben den Wert des Monoms an. Mit $x=2$ und $y=5$ hat man $(-3)\cdot2\cdot2\cdot5=-60$. Der variable Teil gibt an, welche Faktoren schon vor der Bekanntheit dieser Zahlen multipliziert werden.

Zwei Monome sind **ähnliche Terme**, wenn sie den gleichen variablen Teil haben, d.h. wenn jeder Buchstabe in beiden Monomen den gleichen Exponenten hat. Die Reihenfolge, in der die Buchstaben geschrieben werden, spielt keine Rolle, da die Faktoren einer Multiplikation ausgetauscht werden können. $5yx^2$ und $-3x^2y$ sind zum Beispiel gleich Terme, weil das Produkt $yx^2$ $x^2y$ entspricht.

Das Monom $x^2y$ enthält den Faktor $x$ zweimal, während $xy^2$ den Faktor $y$ zweimal enthält. In beiden ist die Summe der Exponenten, die als Gesamtgrad bezeichnet wird, $2+1=3$. Die variablen Teile sind jedoch unterschiedlich, so dass die beiden Monoms nicht wie Terme sind.
:::

:::esempio{titolo="Gegenterme und Vorzeichenwechsel"}
Die**entgegengesetzt** einer Zahl ist die Zahl mit dem geänderten Zeichen. Das Gegenteil von $12$ ist $-12$. Zwei Monome sind **opposit**, wenn sie den gleichen variablen Teil und gegenüberliegende Koeffizienten haben, wie $3x^2y$ und $-3x^2y$.

Mit der Einstellung $y=1$ werden die beiden Monoms in $3x^2$ und $-3x^2$ umgewandelt. Für jeden Wert von $x$ ist die Sekunde das Gegenteil vom ersten.

Die Abbildung zeigt die beiden Monome auf einer Ebene mit zwei Achsen. Die horizontale Achse gibt den Wert $x$ an, der **horizontale Koordinaten** genannt wird. Die vertikale Achse gibt den Wert des Monoms an, der als **vertikale Koordinaten** bezeichnet wird. Jede Kurve besteht aus den Punkten, deren horizontale Koordinaten einen Wert von $x$ und deren vertikale Koordinaten den entsprechenden Wert des Monoms sind. Die beiden markierten Punkte haben horizontale Koordinaten $2$. Der Punkt auf der ersten Kurve hat die vertikale Koordinaten $3\cdot2^2=12$ und der Punkt auf der zweiten hat die vertikale Koordinaten $-3\cdot2^2=-12$. Die beiden Punkte sind gleich weit von der horizontalen Achse entfernt und liegen auf entgegengesetzten Seiten davon.

::grafico{f="3*x^2;-3*x^2" xmin=-2.4 xmax=2.4 ymin=-14 ymax=14 punti="2,12;2,-12" legenda="y=3x^2;y=-3x^2" titolo="Entgegengesetzte Monome haben entgegengesetzte y-Werte"}
:::

:::osservazione{titolo="Konstanten und Nullmonom"}
Eine **Konstante** ist eine Zahl, die ohne Buchstaben geschrieben wurde, wie $-7$. Eine andere Konstante als Null ist ein Monom. Sein variabler Teil ist $1$, weil $-7=-7\cdot1$. Sein Grad ist Null, weil es keine Buchstaben gibt.

Wenn der Koeffizient Null ist, entspricht das Monom Null, was auch immer Zahlen den Buchstaben zugeordnet werden, weil ein Produkt mit einem Faktor gleich Null Null ist. $0x^4$, $0y^2$ und $0$ bezeichnen also alle dasselbe Monom, das **null monomial** genannt wird. In diesem Kapitel wird kein Grad dem Null-Monom zugeordnet.

Der **Quote** ist das Ergebnis einer Teilung und wird als Bruch geschrieben. Der Quotient $\dfrac{x}{3}$ ist das Produkt $\dfrac13\cdot x$, also ist es ein Monom mit dem Koeffizienten $\dfrac13$.

Im Quotient $\dfrac{3}{x}$ befindet sich der Buchstabe im Nenner, das heißt unterhalb des Bruchstabes. Die Teilung um Null ist nicht definiert, daher hat der Ausdruck nur einen Wert für $x\ne0$ (das Symbol $\ne$ wird "nicht gleich" gelesen). Als Produkt geschrieben, wird der Ausdruck $3x^{-1}$, wobei $x^{-1}$ $\dfrac1x$ bedeutet. Der Exponent $-1$ ist negativ, während die Exponenten eines Monoms nichtnegative Ganzzahlen sind. $\dfrac3x$ ist aus diesem Grund kein Monom.
:::

## Vereinfachte Form und Grad

:::definizione{#grado titolo="Das Polynom und sein Grad"}
Ein **polinom** ist eine Summe einer endlichen Zahl von Monomen, die seine **Termine** genannt werden. $3x^2+2x-1$ ist beispielsweise die Summe der drei Terme $3x^2$, $2x$ und $-1$. Ein Polynom mit zwei Termen wie $x+3$ heißt **Binom**. Eins mit drei Termen wird als **trinomial** bezeichnet.

Ein Polynom ist in **reduzierter Form**, wenn es nur einen Term für jeden buchstäblichen Teil enthält. Die vereinfachte Form erhält man durch Addition der Koeffizienten gleicher Terme und durch Weglassen der Koeffizienten mit Null. $5x+2x^2-3x$ sind die Terme $5x$ und $-3x$ wie Terme und $5-3=2$, so dass die vereinfachte Form $2x^2+2x$ ist.

Der **konstante Term** ist der Term ohne Buchstaben, d.h. der mit variablem Teil $1$. In $3x^2+2x-1$ ist der konstante Term $-1$. Wenn der Term ohne Buchstaben fehlt, wie in $2x^2+2x$, ist der konstante Term Null.

Der **Gesamtgrad** eines nicht Nullmonomials ist die Summe der Exponenten seiner Buchstaben. Sein **Grad im Vergleich zu einem Buchstaben** ist der Exponent dieses Buchstabens, und es ist Null, wenn der Buchstabe fehlt. Das Monom $x^2y$ hat den Gesamtgrad $2+1=3$, das zweite Grad $x$ und das erste Grad $y$.

Für ein nicht Nullpolynom werden die Grade aus den nach der Vereinfachung verbleibenden Termen gelesen. Der Gesamtgrad des Polynoms ist der größte der Gesamtgrade seiner Terme. Der Abschluss in einem gegebenen Brief ist der größte Exponent dieses Briefes. Wenn alle Koeffizienten der vereinfachten Form Null sind, ist das Polynom das **nuller-Polynom** und, wie für das Null-Monom, kein Grad zugeordnet.

In einem Polynom im Einzelbuchstaben $x$ sind die Terme nach ihrem Grad benannt. Der Term mit $x$ ist der **lineare**Term (erster Grad), der mit $x^2$ der**quadratische**Term (zweiter Grad) und der mit $x^3$ der**kubische** Term (dritte Stufe).

Einige Polynome enthalten neben $x$, ein **Parameter**, das heißt, einen Buchstaben wie $k$, der für eine noch nicht gewählte feste Zahl steht. Die Bestimmung des Grades "da der Parameter $k$ variiert" bedeutet, den Grad für jeden Wert von $k$ zu finden. $(k-1)x^2+3x$ hat zum Beispiel Grad zwei für $k\ne1$ und Grad eins für $k=1$, weil für $k=1$ der Koeffizient $k-1$ gleich Null ist.
:::

:::esempio{titolo="Höchste Exponenten der einzelnen Variablen"}
Die Notation $P(x,y)$ wird mit "$P$ von $x$ und $y$" bezeichnet und ist der Name eines Polynoms in den Buchstaben $x$ und $y$. Betrachten Sie

$$
\begin{aligned}
P(x,y)&=2x^2y+5x^4-x^2y-5x^4+4\\[6pt]
      &=x^2y+4.
\end{aligned}
$$

In diesem Schritt werden die gleichen Terme hinzugefügt. Es ist $2x^2y-x^2y=(2-1)x^2y=x^2y$ und $5x^4-5x^4=0$. Der Term in $x^4$ hat den Koeffizienten Null in der vereinfachten Form, so dass sein Exponent $4$ nicht in die Berechnung der Grade eintritt.

Der Gesamtgrad ist drei, von den Exponenten $2$ und $1$ von $x^2y$. Der Abschluss in $x$ ist zwei und der Abschluss in $y$ ist eins. In diesem Beispiel entspricht die Summe $2+1$ der Grade in den einzelnen Buchstaben dem Gesamtgrad, da die beiden größten Exponenten im gleichen Monom vorkommen.

Im Polynom $x^3+y^4$ treten die größten Exponenten, drei für $x$ und vier für $y$, in unterschiedlichen Termen auf. Die erste Amtszeit hat den Gesamtabschluss drei und die zweite hat den Gesamtabschluss vier. Der Gesamtgrad des Polynoms ist also vier, während die Summe der Grade in den beiden Buchstaben $3+4=7$ ist.
:::

:::esempio{titolo="Wegfall des führenden Glieds"}
Die Notation $P(x)$ wird "$P$ von $x$" gelesen und ist der Name eines Polynoms im Buchstaben $x$. Die Notation $P(1)$ bezeichnet den Wert, der durch die Substitution von $1$ für $x$ erzielt wird. In einem Polynom in einem einzigen Buchstaben ist der **führende Term** der Term des höchsten Grades.

$P(x)=4x^3-2x+1$ und $Q(x)=-4x^3+x+6$. Die führenden Terme sind $4x^3$ und $-4x^3$, die sich gegenüberstehen. Die Summe wird jeweils in einem Grad berechnet:

- der Koeffizient $x^3$ ist $4-4=0$;
- der Koeffizient $x$ ist $-2+1=-1$;
- der konstante Term ist $1+6=7$.

Das gibt $P(x)+Q(x)=-x+7$ Grad eins, während die beiden Original-Polynome Grad drei haben.

Die Grafik zeigt die drei vertikalen Koordinaten bei $x=1$. Hier $P(1)=4-2+1=3$ und $Q(1)=-4+1+6=3$, während die Summe $-1+7=6$ entspricht. Der Graph eines Polynoms ersten Grades ist eine Gerade. Die Summe wird durch eine Gerade dargestellt, weil die kubischen Bedingungen für jeden Wert von $x$ stornieren.

::grafico{f="4*x^3-2*x+1;-4*x^3+x+6;7-x" xmin=-1.45 xmax=1.45 ymin=-8 ymax=16 punti="1,3;1,6" legenda="P(x);Q(x);P(x)+Q(x)" titolo="Die Summe der beiden kubischen Funktionen ergibt eine Gerade"}
:::

:::osservazione{titolo="Wann die Summe den höheren Grad behält"}
Betrachten Sie zwei nicht Null-Polynome in einem einzigen Buchstaben, der auch als **variable**. Wenn ihre Summe nicht Null ist, ist der Grad der Summe kleiner oder gleich dem größeren der beiden Grade. Der Grund dafür ist, dass die Summe nur Potenzen enthält, die bereits in den beiden Polynomen vorhanden sind.

Wenn die beiden Grade abweichen, entspricht der Grad der Summe dem größeren der beiden. Der Leitbegriff des höheren Grades Polynom hat keinen ähnlichen Term im anderen Polynom, so dass sein Koeffizient in der Summe unverändert ist. Zum Beispiel hat $(4x^3-2x+1)+(x^2+5)=4x^3+x^2-2x+6$ Grad drei.
:::

## Summen, Differenzen und Gegenterme

::::teorema{#somme titolo="Summe gleichartiger Monome"}
Zwei ähnliche Terme werden hinzugefügt, indem ihre Koeffizienten hinzugefügt werden und der variable Teil unverändert bleibt. Zum Beispiel $4x^2y+3x^2y=(4+3)x^2y=7x^2y$.

Wenn $L$ ein variabler Teil ist und $a,b$ zwei Koeffizienten sind, ist die Summe von $aL$ und $bL$ $(a+b)L$. Wenn Polynome hinzugefügt werden, kombiniert diese Regel alle Monome mit demselben variablen Teil zu einem einzigen Term.

:::dimostrazione
Die **addends** sind die Zahlen, die hinzugefügt werden. Mit der **distributive Eigenschaft** ist das Multiplizieren einer Summe mit einer Zahl dasselbe wie das Multiplizieren jedes Addends mit dieser Zahl und das Hinzufügen der Ergebnisse. Zum Beispiel $(4+3)\cdot5=4\cdot5+3\cdot5=35$.

Auf die Summe $a+b$ und den Faktor $L$ angewandt, ergibt die Vertriebseigenschaft $(a+b)L=aL+bL$. Die Gleichheit von rechts nach links zu lesen, verwandelt sich in $aL+bL$ in $(a+b)L$. Diese Operation wird **ausführen** der gemeinsame Faktor $L$ genannt, d.h. der Faktor, der in beiden Termen vorhanden ist. Zum Beispiel $4x^2y-7x^2y=(4-7)x^2y=-3x^2y$.

Mit verschiedenen variablen Teilen, wie in $4x^2y-7xy^2$, multiplizieren die Koeffizienten $4$ und $-7$ verschiedene Faktoren. Die beiden Koeffizienten werden daher nicht hinzugefügt, und der Ausdruck ist bereits vereinfacht.
:::
::::

:::esempio{titolo="Ein ganzes Polynom subtrahieren"}
Ein Polynom zu subtrahieren ist dasselbe wie das Gegenteil. Das Gegenteil eines Polynoms wird durch Multiplikation jeder seiner Terme mit $-1$, d.h. durch Änderung des Zeichens jedes Terms, erreicht. Das Gegenteil von $Q(x)=x^2-4x+5$ ist $-x^2+4x-5$. Der Term $-4x$ wird daher $+4x$.

$$
\begin{aligned}
(3x^2+2x-1)-(x^2-4x+5)
&=3x^2+2x-1-x^2+4x-5\\[6pt]
&=(3-1)x^2+(2+4)x+(-1-5)\\[6pt]
&=2x^2+6x-6.
\end{aligned}
$$

Die Tabelle listet die Koeffizienten jeweils eins nach dem anderen auf, und die dritte Zeile enthält die Summe der ersten beiden. Zum Beispiel ist der konstante Term $-1-5=-6$.

| Polynom | Koeffizient von $x^2$ | Koeffizient von $x$ | Bekannte Frist |
| --- | --- | --- | --- |
| $3x^2+2x-1$ | $3$ | $2$ | $-1$ |
| $-(x^2-4x+5)$ | $-1$ | $4$ | $-5$ |
| Differenz | $2$ | $6$ | $-6$ |

Um die vollständige Berechnung zu überprüfen, wird $Q$ zu der Differenz hinzugefügt, die die Koeffizienten $2+1=3$, $6-4=2$ und $-6+5=-1$ von $3x^2+2x-1$ zurückgibt.
:::

:::esempio{titolo="Eine Differenz innerhalb einer weiteren Differenz"}
Betrachten wir $P-(Q-R)$, wo $P=x^2+2x-3$, $Q=3x^2-x+1$ und $R=2x^2-x-4$. Um $Q-R$ zu subtrahieren, wird das Gegenteil hinzugefügt, d.h. die ganze Differenz wird mit $-1$ multipliziert, sowohl $Q$ als auch $-R$. Das gibt $-Q+R$, also

$$
\begin{aligned}
P-(Q-R)&=P-Q+R\\[6pt]
&=(1-3+2)x^2+(2+1-1)x+(-3-1-4)\\[6pt]
&=2x-8.
\end{aligned}
$$

Der Term $-R$ im Inneren des Unterschieds wird $+R$, wenn das Gegenteil genommen wird. Die quadratischen Bedingungen stornieren, weil $1-3+2=0$, und der Grad sinkt auf ein. Der konstante Term wird mit einer separaten Berechnung überprüft, indem für jeden $x$er Null ersetzt wird. Von $P$, $Q$ und $R$ bleiben nur die konstanten Terme $-3$, $1$ und $-4$. Das ergibt $-3-(1-(-4))=-3-5=-8$.
:::

## Produkte und Distributivgesetz

::::teorema{#prodotti titolo="Produkte von Monomen und Polynomen"}
Die Produkte werden mit drei Regeln berechnet.

- **Monome Zeiten monomial.** Die Koeffizienten werden multipliziert und für jeden Buchstaben die Exponenten in den Faktoren hinzugefügt.
- **Monom für Polynom.** Monom multiplizieren jeden Term der Summe. Zum Beispiel $2x(x+3)=2x\cdot x+2x\cdot3=2x^2+6x$.
- **Polynom-Polen.** Jeder Term des ersten Faktors multipliziert jeden Term des zweiten Faktors.

Das Produkt als Summe von Monoms auszuführen und das Ergebnis zu schreiben, heißt **expanding**.

:::dimostrazione
Mit zwei Monomen werden die numerischen Faktoren und die Potenzen desselben Buchstabens gruppiert. Das Ergebnis ändert sich nicht, da die Faktoren eines Produkts ausgetauscht werden können. Zum Beispiel

$$
(3x^2y)(-2xy^3)=(3\cdot(-2))(x^2\cdot x)(y\cdot y^3)=-6x^3y^4.
$$

Das Produkt $x^2\cdot x$ ist $(x\cdot x)\cdot x$ und enthält drei Faktoren $x$, also $x^3$. Deshalb werden die Exponenten hinzugefügt.

Für zwei Binomien wird die Vertriebseigenschaft zunächst auf die Bedingungen des ersten Faktors, dann einmal auf jedes der hergestellten Produkte angewandt. Mit vier Symbolen $A,B,C,D$, die für alle vier Monome stehen, ist die Berechnung

$$
\begin{aligned}
(A+B)(C+D)&=A(C+D)+B(C+D)\\[6pt]
          &=AC+AD+BC+BD.
\end{aligned}
$$

In der ersten Zeile wird die Summe $C+D$ als ein einziger Faktor behandelt.
:::
::::

:::esempio{titolo="Unterteilung in vier Flächen"}
Der Bereich eines Rechtecks ist das Produkt der Längen von zwei benachbarten Seiten. Für $x>0$ (das Symbol $>$ wird "größer als" gelesen), ein Rechteck mit den Seitenlängen $x+3$ und $x+2$ betrachten. Die horizontale Seite ist in Segmente $x$ und $3$ unterteilt, die vertikale Seite in Segmente $x$ und $2$. Das Rechteck ist somit in die vier in der Abbildung dargestellten Regionen unterteilt, die Bereiche haben:

- $x\cdot x=x^2$;
- $3\cdot x=3x$;
- $x\cdot2=2x$;
- $3\cdot2=6$.

Der Punkt $6$ ist das Produkt der beiden konstanten Längen. Die beiden Erst-Grad-Bereiche $3x$ und $2x$ ergeben $5x$, weil sie wie Terme sind.

::struttura{poligoni="0,0 2,0 2,2 0,2;2,0 5,0 5,2 2,2;0,2 2,2 2,4 0,4;2,2 5,2 5,4 2,4" riferimento=0 etichette="1,-0.4,x;3.5,-0.4,3;-0.38,1,x;-0.38,3,2;1,1,x^2;3.5,1,3x;1,3,2x;3.5,3,6" titolo="Die vier Teilflächen entsprechen den vier Produkten"}
$$
(x+3)(x+2)=x^2+3x+2x+6=x^2+5x+6.
$$

Die Figur benötigt positive Seitenlängen. Die Gleichheit der beiden Ausdrücke ergibt sich aus der Verteilungseigenschaft, ohne die Zahl zu verwenden, und hält für jede reelle Zahl $x$.
:::

::::teorema{titolo="Grad eines Produkts in einer Variablen"}
Der Grad des Produkts von zwei nicht Null Polynomen in einer Variable ist die Summe der Grade der beiden Faktoren. Ein Polynom der Grade zwei multipliziert mit einem Polynom der Grade ein gibt ein Polynom der Grade $2+1=3$. Mit Buchstaben, wenn die beiden Polynome Grad $m$ und $n$ haben, hat das Produkt Grad $m+n$.

:::dimostrazione
Im Produkt multipliziert jeder Term des ersten Polynoms jeden Term des zweiten, und die Exponenten werden hinzugefügt. Der Erhalt von Exponent $m+n$ erfordert die Wahl des Terms der höchsten Exponent in jedem Faktor, das heißt, der führende Term. Wenn ein Exponent kleiner ist, ist ihre Summe kleiner als $m+n$. Kein anderes Produkt ist daher eine ähnliche Bezeichnung des Produkts der beiden führenden Terme.

Die Koeffizienten der beiden führenden Terme sind ungleich Null, also ist ihr Produkt ungleich Null. Die Dauer des Abschlusses $m+n$ bleibt daher in vereinfachter Form. So sind beispielsweise $(2x^2-1)(-3x+4)$ die führenden Terme $2x^2$ und $-3x$. Der Koeffizient $x^3$ ist $2\cdot(-3)=-6$, also hat das Produkt Grad drei.
:::
::::

## Division und ausgeschlossene Werte

::::teorema{#quozienti titolo="Einen Quotienten aus Monomen vereinfachen"}
Der Quotient von zwei Monomen wird als Bruch geschrieben, wobei das erste Monom im Zähler (über dem Bruchstab) und das zweite im Nenner (unter ihm) steht. Um dies zu vereinfachen, werden die Koeffizienten geteilt und für jeden Buchstaben, der sowohl oben als auch unten vorhanden ist, der Exponent im Nenner vom Exponenten im Zähler subtrahiert. Zum Beispiel für $x\ne0$,

$$
\frac{10x^5}{2x^2}=\frac{10}{2}\cdot x^{5-2}=5x^3.
$$

Der Quotient hat nur einen Wert, wenn der Nenner sich von Null unterscheidet. Es gibt zwei Anforderungen, die als die **Restrictions** (oder Definitionsbedingungen) des Quotienten bezeichnet werden:

- der Koeffizient im Nenner nicht Null ist;
- Jeder Buchstabe mit positivem Exponent im Nenner nimmt einen Wert von nicht Null.

Ist ein resultierender Exponent negativ, bleibt ein variabler Faktor im Nenner. Zum Beispiel gibt für $x\ne0$, in $\dfrac{x^2}{x^5}$ die Subtraktion $2-5=-3$ und das Ergebnis $\dfrac1{x^3}$ an.

:::dimostrazione
Die Koeffizienten sind von den variablen Faktoren getrennt. Jeder nicht Null-Buchstabe wird wie in einem numerischen Bruch vereinfacht, d.h. durch die Division von Zähler und Nenner durch denselben Faktor. Für $x\ne0$ gilt

$$
\frac{x^5}{x^2}=\frac{x\cdot x\cdot x\cdot x\cdot x}{x\cdot x}=x\cdot x\cdot x=x^3.
$$

Die beiden Faktoren $x$ im Nenner stornieren mit zwei der fünf Faktoren im Zähler, und $5-2=3$ davon bleiben erhalten.

Bei zwei Exponenten $a$ und $b$ ist das Argument dasselbe. $x\ne0$ und $a\ge b$, das heißt $a$ größer oder gleich $b$. Die Gleichheit $x^a=x^b x^{a-b}$ gilt, weil in einem Produkt die Exponenten hinzugefügt werden und $b+(a-b)=a$. Indem Sie teilen Sie sich auf $x^b$ die beiden Seiten des Zeichens $=$ man erhält $\dfrac{x^a}{x^b}=x^{a-b}$. Wenn $a<b$, schreiben Sie $x^b=x^a x^{b-a}$. Die Aufhebung des Faktors $x^a$ hinterlässt $\dfrac{x^a}{x^b}=\dfrac1{x^{b-a}}$.
:::
::::

:::esempio{titolo="Der ausgeschlossene Wert nach dem Kürzen"}
Der Quotient $\dfrac{12x^2}{3x}$ hat den Buchstaben $x$ im Nenner, so dass die Beschränkung $x\ne0$ ist. Vereinfachung für $x\ne0$ gibt

$$
\frac{12x^2}{3x}=\frac{12}{3}\cdot\frac{x^2}{x}=4x.
$$

Der Ausdruck $4x$ entspricht für $x=0$ Null. Der ursprüngliche Quotient hat jedoch $3\cdot0=0$ für $x=0$ Nenner und hat daher keinen Wert. Der Graph des Quotienten ist die Gerade $y=4x$ ohne den Ursprung, d.h. der Punkt, an dem die beiden Achsen aufeinandertreffen. In der Abbildung wird der Ursprung als offener Punkt gezeichnet und der gefüllte Punkt hat horizontale Koordinaten $1$ und vertikale Koordinaten $4$. Die Vereinfachung ermöglicht die Berechnung der Quotientwerte für jeden zulässigen $x$ und behält die Beschränkung $x\ne0$.

::grafico{f="4*x" xmin=-2.2 xmax=2.2 ymin=-8 ymax=8 punti="0,0,vuoto;1,4" legenda="y=4x,\ x\ne0" titolo="Nach dem Vereinfachen bleibt der Ursprung ausgeschlossen"}
:::

:::osservazione{titolo="Die Bedingungen hängen vom Nenner ab"}
Im Bruch $\dfrac{18x^2y^3}{6y^2}$ kommt nur $y$ im Nenner vor, so dass die einzige Einschränkung $y\ne0$ ist. Der Wert $x=0$ ist zulässig, da $x$ nur im Zähler vorkommt. Der Quotient ist $\dfrac{18}{6}\,x^2y^{3-2}=3x^2y$ und ist für $x=0$ gleich Null.

Im Quotient $\dfrac{18x^2y}{6y^2}$ wird dagegen der Exponent von $y$ zu $1-2=-1$, so dass ein Faktor $y$ im Nenner bleibt. Dies gibt $\dfrac{3x^2}{y}$, mit der gleichen Beschränkung $y\ne0$.

In beiden Fällen wird das Ergebnis durch Multiplikation mit dem ursprünglichen Nenner überprüft. Für die zulässigen Werte stellt das Produkt den Zähler wieder her. Im ersten Fall zum Beispiel, $3x^2y\cdot6y^2=18x^2y^3$.

Die Beschränkung auf $y$ wird vor der Vereinfachung festgelegt. Der Grund dafür ist, dass die Vereinfachung Zähler und Nenner durch eine Potenz von $y$ teilt, und die Teilung ist nur für eine nicht Nullzahl definiert.
:::

## Potenzen und Vorzeichen

:::teorema{#potenze-di-monomi titolo="Potenz eines Monoms"}
Die Potenz eines Monoms ist das Produkt mehrerer Faktoren, die dem Monom gleichen. Zum Beispiel

$$
(2x^3y)^2=(2x^3y)(2x^3y)=(2\cdot2)(x^3\cdot x^3)(y\cdot y)=4x^6y^2.
$$

Der Koeffizient $2$ ist quadratisch und jeder Exponent wird mit zwei multipliziert.

Mit Buchstaben ist die Regel wie folgt. $k$ eine positive Ganzzahl sein und $ax^my^n$ ein Monom mit Koeffizient $a$ und Exponenten $m$ und $n$ sein. In $(ax^my^n)^k$:

- der Koeffizient wird $a^k$;
- der Exponent von $x$ wird $mk$, weil beim Produkt von $k$ gleich Faktoren $k$ Kopien von $m$ hinzugefügt werden;
- Der Exponent von $y$ wird $nk$.

Ein hoher negativer Koeffizient für einen gleich hohen Exponent gibt eine positive Zahl. Er wurde zu einem seltsamen Exponenten erhoben und gibt eine negative Zahl an. Im Quadrat von $-2x$ ist der Koeffizient $(-2)\cdot(-2)=4$ und der Exponent von $x$ zwei, also $(-2x)^2=4x^2$. Im Würfel ist der Koeffizient $(-2)\cdot(-2)\cdot(-2)=-8$ und der Exponent drei, also $(-2x)^3=-8x^3$.

Ist der Koeffizient ein Bruch, so werden sowohl der Zähler als auch der Nenner auf die Potenz angehoben. Zum Beispiel $\left(-\dfrac23x\right)^3=-\dfrac{8}{27}x^3$, weil $2^3=8$ und $3^3=27$.

Die Grafik zeigt $4x^2$ und $-8x^3$. Bei $x=1$ sind die vertikalen Koordinaten $4$ und $-8$. Bei $x=-1$ ergibt der Würfel $-8\cdot(-1)^3=-8\cdot(-1)=8$, weil der Faktor $x^3$ auch negativ ist.

::grafico{f="4*x^2;-8*x^3" xmin=-1.3 xmax=1.3 ymin=-14 ymax=14 punti="1,4;1,-8;-1,8" legenda="y=(-2x)^2;y=(-2x)^3" titolo="Quadrat und dritte Potenz desselben Monoms"}
:::

## Zahlenwerte

:::esempio{#valore titolo="In jedem Glied einen Wert einsetzen"}
Der **-Wert** eines Polynoms an einer bestimmten Zahl wird berechnet, indem diese Zahl für den Buchstaben in jedem Term ersetzt wird. Der Wert eines einzigen Terms wird auch als **Beitrag** dieses Terms bezeichnet. Für $P(x)=2x^2-3x+4$ werden der quadratische Term $2x^2$, der lineare Term $-3x$ und der konstante Term $4$ separat berechnet.

Wenn $x=-2$:

- der quadratische Beitrag $2\cdot(-2)^2=2\cdot4=8$ beträgt;
- der lineare Beitrag $(-3)\cdot(-2)=6$ beträgt;
- der konstante Term ist $4$.

Der Endwert ist

$$
P(-2)=2(-2)^2-3(-2)+4=8+6+4=18.
$$

Für $x=2$ beträgt der quadratische Beitrag immer noch $8$, weil $2^2=(-2)^2=4$. Der lineare Beitrag ist $(-3)\cdot2=-6$. Also gilt $P(2)=8-6+4=6$.

Die beiden Werte $18$ und $6$ unterscheiden sich um $12$. Der Unterschied hängt nur vom linearen Term ab, während die anderen beiden Terme den gleichen Wert haben. Im Diagramm haben die Punkte $A$ und $B$ horizontale Koordinaten $-2$ und $2$, im gleichen Abstand vom Ursprung, und vertikale Koordinaten $18$ und $6$.

::grafico{f="2*x^2-3*x+4" xmin=-2.8 xmax=3 ymin=-1 ymax=22 punti="-2,18,pieno,A;2,6,pieno,B;0,4" legenda="y=P(x)" titolo="Dasselbe Polynom an den Stellen $-2$ und $2$"}
:::

:::osservazione{titolo="Der Wert bei null gibt das konstante Glied an"}
Für eine Variable ist der Wert $P(0)$ der konstante Term. Der Grund ist, dass jeder positive Grad Term einen Faktor $x$ enthält und für $x=0$ Null ergibt.

Wenn das Polynom als Produkt geschrieben wird, gibt die gleiche Substitution den konstanten Term, ohne das gesamte Produkt zu erweitern. $Q(x)=(x-3)(x+5)+2$ gibt zum Beispiel $Q(0)=(-3)\cdot5+2=-15+2=-13$ an.

Wenn es mehrere Buchstaben gibt, wird jeder Wert durch den entsprechenden Buchstaben ersetzt. In der Notation $R(-1,2)$ ist die erste Zahl der Wert von $x$ und die zweite der Wert von $y$, in der Reihenfolge, in der die Buchstaben in $R(x,y)$ erscheinen. Für $R(x,y)=3x^2y-2xy^2$, $x=-1$ und $y=2$, sind die beiden Beiträge

$$
3x^2y=3\cdot(-1)^2\cdot2=6,\qquad -2xy^2=-2\cdot(-1)\cdot2^2=8.
$$

Also gilt $R(-1,2)=6+8=14$. Die beiden Werte zu ändern, ergibt eine andere Berechnung, $R(2,-1)=3\cdot4\cdot(-1)-2\cdot2\cdot1=-12-4=-16$.
:::

:::osservazione{titolo="Der Wert bei eins ist die Summe der Koeffizienten"}
In einer Variable sind für $x=1$ alle Potenzen eine wert, weil ein Produkt von Faktoren gleich einem wert ist. Jeder Term entspricht dann seinem Koeffizienten. $P(1)$ ist somit die Summe der Koeffizienten in vereinfachter Form.

Für $P(x)=x(x-2)(x+4)$ ergibt die Substitution in das Produkt $1\cdot(1-2)\cdot(1+4)=1\cdot(-1)\cdot5=-5$. Die Ausdehnung beträgt $x(x^2+2x-8)=x^3+2x^2-8x$ und die Summe ihrer Koeffizienten beträgt $1+2-8=-5$, in Übereinstimmung mit dem gefundenen Wert.
:::

## Modelle für Flächeninhalt und Umfang

Ein Modell ist ein Ausdruck mit Buchstaben, der eine Messung, zum Beispiel eine Fläche, für jeden Wert von $x$ gibt.

:::esempio{#modelli titolo="Maße durch Addition von Teilflächen"}
Das **Perimeter** eines Rechtecks ist die Summe der Längen seiner vier Seiten. Das **Bereich** ist das Produkt der Basis und der Höhe.

Ein Rechteck hat Basis $3x+2$ und Höhe $x$, mit $x>0$. Die Division der Basis in Abschnitte der Längen $3x$ und $2$ ergibt zwei Regionen mit der gleichen Höhe $x$. Die Teilbereiche sind $3x\cdot x=3x^2$ und $2\cdot x=2x$. Die Figur ist mit $x=2$ gezeichnet. Die Basis misst dann $8$ und die beiden Regionen haben Gebiete $3\cdot2^2=12$ und $2\cdot2=4$.

::struttura{poligoni="0,0 6,0 6,2 0,2;6,0 8,0 8,2 6,2" riferimento=0 etichette="3,-0.4,3x;7,-0.4,2;-0.45,1,x" titolo="Zwei gleich hohe Teilflächen im Rechteck"}

$$
\begin{aligned}
A&=x(3x+2)=3x^2+2x,\\[6pt]
P&=2((3x+2)+x)=8x+4.
\end{aligned}
$$

Im Umfang $P$ erscheinen die Basis und die Höhe jeweils zweimal, da gegenüberliegende Seiten eines Rechtecks gleich sind. Ihre Summe beträgt $(3x+2)+x=4x+2$ und $2(4x+2)=8x+4$.

Der Umfang wird entlang der vier Außenkanten berechnet. Die Linie, die die beiden Regionen teilt, wird zur Berechnung der Fläche verwendet und ist nicht Teil des Umfangs. Wenn die Längen in Zentimetern ausgedrückt werden, ist der Umfang in Zentimetern und die Fläche in Quadratzentimetern, weil es das Produkt von zwei Längen ist.
:::

:::esempio{titolo="Differenz zweier Flächen mit gleicher Höhe"}
Zwei rechteckige Kartenstücke haben die gleiche Höhe $2x$ und Basen $x+4$ und $x+1$, mit $x>0$. Die beiden Rechtecke werden jeweils oben auf dem anderen, am linken Rand ausgerichtet, platziert. Das breiteste Rechteck bleibt entdeckt einen Grundstreifen $(x+4)-(x+1)=x+4-x-1=3$ und Höhe $2x$. Die zusätzliche Fläche ist daher $3\cdot2x=6x$.

Das gleiche Ergebnis ergibt sich durch die Erweiterung der beiden Bereiche und die Subtraktion der zweiten von der ersten:

$$
\begin{aligned}
2x(x+4)&=2x^2+8x,\\[6pt]
2x(x+1)&=2x^2+2x,\\[6pt]
(2x^2+8x)-(2x^2+2x)&=6x.
\end{aligned}
$$

Die quadratischen Terme stornieren, weil sie gleiche Regionen beschreiben. Der Term $2x^2$ ist die Fläche der Region der Basis $x$ und Höhe $2x$, die in beiden Kartenstücken vorhanden ist.

::struttura{linee="0,0 6,0 6,4 0,4 0,0;0,0 3,0 3,4 0,4 0,0" poligoni="3,0 6,0 6,4 3,4" riferimento=0 etichette="1.5,-0.45,x+1;4.5,-0.45,3;-0.55,2,2x" titolo="Die Flächendifferenz entspricht dem Streifen mit Grundseite $3$"}
:::

:::osservazione{titolo="Auswirkung eines Skalierungsfaktors"}
Ein **Skalierungsfaktor** ist eine Zahl $k>0$, für die sich alle Längen einer Abbildung vermehren. Werden die Basis $b$ und die Höhe $h$ eines Rechtecks mit $k$ multipliziert, so ändern sich die Messungen wie folgt:

- der Umfang $P=2(b+h)$ wird $2(kb+kh)=k\cdot2(b+h)=kP$, weil jede Seite in der Summe den Faktor $k$ erhält;
- die Fläche $A=bh$ wird $(kb)(kh)=k^2bh=k^2A$, weil beide Faktoren im Produkt $k$ erhalten.

So ergibt die Verdoppelung der Seiten eines Rechtecks mit dem Bereich $12$ eine Fläche von $2^2\cdot12=4\cdot12=48$.
:::

## Identitäten und Gegenbeispiele

:::definizione{#identita titolo="Polynomidentitäten"}
In einer Gleichheit wird der Ausdruck links vom Vorzeichen $=$ die **linke Seite**(oder linke Seite) genannt und der rechts vom Vorzeichen **rechtsseite** (oder rechte Seite). Die **Definitionsmenge** ist der für die Buchstaben zulässige Wert. Für Polynome besteht die Definitionsmenge aus allen reellen Zahlen.

Eine Gleichheit ist eine **Identität**, wenn sie für jeden Wert der Buchstaben in der angegebenen Definitionsmenge gilt. Zum Beispiel ist $2(x+3)=2x+6$ eine Identität.

Eine Identität zwischen Polynomen wird durch die Aufnahme beider Ausdrücke in die gleiche vereinfachte Form bewiesen. Im Beispiel, die Erweiterung der linken Seite ergibt $2\cdot x+2\cdot3=2x+6$, die die rechte Seite ist.

Um zu zeigen, dass eine Gleichheit keine Identität ist, genügt ein einziger zulässiger Wert, bei dem die beiden Seiten voneinander abweichen. Ein solcher Wert ist ein **counterexample**. Die Gleichheit $2(x+3)=2x+3$ ist keine Identität, denn für $x=0$ ist die linke Seite $6$ und die rechte Seite $3$.
:::

:::attenzione
Die Ausdrücke $x^2$ und $x$ haben den gleichen Wert bei $x=0$ und $x=1$. Bei $x=2$ liegen die Werte bei $4$ bzw. $2$. Der Wert $x=2$ ist ein Gegenbeispiel, also ist $x^2=x$ keine Identität. Alleine in zwei Punkten reicht ein Abkommen nicht aus, um etwas anderes zu schließen.

Im Diagramm treffen sich die beiden Kurven an den Punkten mit horizontalen Koordinaten $0$ und $1$ und haben verschiedene vertikale Koordinaten bei horizontalen Koordinaten $2$.

::grafico{f="x^2;x" xmin=-0.7 xmax=2.45 ymin=-1 ymax=5 punti="0,0;1,1;2,2;2,4" legenda="y=x^2;y=x" titolo="Zwei Schnittpunkte und ein Gegenbeispiel zu $x=2$"}
:::

:::osservazione{titolo="Zwei Einsetzungen für lineare Terme"}
Ein **linearer Ausdruck** in $x$ hat die Form $ax+b$, wobei $a$ und $b$ zwei Zahlen sind. Sein Grad ist höchstens eins, das heißt eins oder Null. Um festzustellen, ob $ax+b$ und $cx+d$ für alle $x$ stimmen, reichen die Substitutionen $x=0$ und $x=1$ aus.

- Für $x=0$ sind die beiden Ausdrücke $b$ und $d$ gleich. Die erste Substitution erfordert daher $b=d$.
- Für $x=1$ sind die beiden Ausdrücke $a+b$ und $c+d$ gleich. Die zweite Substitution erfordert $a+b=c+d$ und, weil die konstanten Terme gleich sind, ergibt dies $a=c$.

Mit beiden Koeffizienten gleich, die beiden Ausdrücke für alle $x$.

Die Annahme des Grades ist höchstens eine, was dieses Argument funktioniert, denn in diesem Fall gibt es nur zwei Koeffizienten zu vergleichen. Für Zweitgrad-Ausdrücke, wie $x^2$ und $x$, reichen die gleichen beiden Substitutionen nicht aus.
:::

:::esempio{titolo="Ein Koeffizient, der eine Identität erfüllt"}
Es wird eine Nummer $c$ gesucht, für die $c(x+1)+2(x-1)=5x+1$ für jede reelle Zahl $x$ wahr ist. Die linke Seite wird erweitert:

$$
\begin{aligned}
c(x+1)+2(x-1)&=cx+c+2x-2\\[6pt]
&=(c+2)x+(c-2).
\end{aligned}
$$

Für $x=0$ wird die Gleichheit $c-2=1$, also $c=3$. Für diesen Wert beträgt der Koeffizient $x$ $c+2=5$. Die linke Seite ist dann $5x+1$, gleich der rechten Seite, und die Identität wird für alle $x$ verifiziert.

Wenn die rechte Seite $5x+4$ ist, ist die Bedingung auf dem konstanten Term $c-2=4$ und benötigt $c=6$. Für diesen Wert ist der lineare Koeffizient $6+2=8$ und die linke Seite $8x+4$. Für $x=1$ ergibt die linke Seite $12$ und die rechte Seite $5+4=9$. Es gibt also keinen Wert von $c$, für den diese zweite Gleichheit für jeden $x$ gilt.
:::
