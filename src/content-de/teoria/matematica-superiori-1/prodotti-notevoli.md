---
titolo: "Binomische Formeln"
sommario: "Identitäten, Beweise und Anwendungen von Quadraten und dritten Potenzen zum Erkennen und Umformen von Termen."
---

## Identitäten und Gleichheiten für bestimmte Werte

:::definizione{#identita titolo="Identitäten zwischen Termen"}

Ein **Term mit Variablen** besteht aus Zahlen, Buchstaben und Rechenzeichen, zum Beispiel $x(x+2)$ oder $x^2+2x$. Jeder Buchstabe steht für eine **reelle Zahl**. Das kann eine positive oder negative Zahl oder null sein, etwa eine ganze Zahl, ein Bruch oder eine Dezimalzahl.

Eine **Identität** ist eine Gleichheit zwischen zwei Ausdrücken, die wahr ist für *alle* Wert der Buchstaben. $x(x+2)=x^2+2x$ ist zum Beispiel eine Identität. Für $x=3$ sind die beiden Ausdrücke $3\cdot5=15$ und $9+6=15$ gleich. Für $x=-1$ entsprechen sie $(-1)\cdot1=-1$ und $1-2=-1$.

Diese Kontrollen betreffen nur zwei Werte. Die Gleichheit gilt für alle Werte von $x$ wegen des **Verteilungsgesetzes**: eine Zahl mit einer Summe zu multiplizieren, die Zahl mit jedem Term der Summe zu multiplizieren und die Ergebnisse hinzuzufügen. In Symbolen, $x(x+2)=x\cdot x+x\cdot2=x^2+2x$.

- Die **terms** einer Summe sind die Dinge, die hinzugefügt werden. Die **Faktoren** sind die Dinge, die vervielfacht werden. $x(x+2)$ sind $x$ und $x+2$, $x+2$ sind $x$ und $2$.
- Ein **Monom** ist ein Produkt aus einer Zahl und Buchstaben wie $4x^2$ oder $-12x$. Die Zahl ist der **Koeffizient** des Monoms. Ein Monom ohne Buchstaben, wie $9$, heißt **Bekannter Termin**.
- Ein **Polynom** ist eine Summe von Monomen, wie $4x^2-12x+9$. Ein Polynom mit zwei Monomen ist ein **Binom**, mit drei Monomen ein **Drinom**.

In einem Polynom erscheinen die Buchstaben nur in Summen und Produkten, so dass jeder Buchstabe einen realen Wert erhalten kann. **Spezialprodukte** sind Identitäten zwischen Polynomen, die das Ergebnis von sehr häufigen Multiplikationen, wie das Quadrat eines Binom, ohne die Berechnung jedes Mal neu zu machen.

Zwei Ausdrücke, die durch eine Identität verbunden sind, können sich in einer Summe, einem Produkt oder einer Formel ersetzen. Da sie für jeden Wert der Buchstaben den gleichen Wert haben, bleibt das Ergebnis der Berechnung gleich.

:::

:::attenzione{titolo="Ein passender Wert und ein Gegenbeispiel"}

Die Ausdrücke $(x+2)^2$ und $x^2+4$ haben den gleichen Wert für $x=0$, weil $(0+2)^2=4$ und $0^2+4=4$. Für $x=1$ sind sie jedoch $(1+2)^2=9$ und $1^2+4=5$.

Die Vereinbarung für $x=0$ betrifft einen einzigen Wert. Ein **Gegenbeispiel** ist ein Wert der Buchstaben, für die Gleichheit falsch ist. Der Wert $x=1$ ist ein Gegenbeispiel, und ein einziges Gegenbeispiel reicht aus, um zu schließen, dass $(x+2)^2=x^2+4$ keine Identität ist.

Die Differenz zwischen den beiden Werten für $x=1$ beträgt $9-5=4$, d.h. $2\cdot1\cdot2$. Es ist der Wert des Terms $2\cdot x\cdot2=4x$, der in $(x+2)^2=x^2+4x+4$ erscheint und in $x^2+4$ fehlt. Dieser Term ist das doppelte Produkt im Quadrat eines Binoms.

Im Graphen durchqueren beide Kurven den Punkt mit $x=0$ und Höhe $4$. Bei $x=1$ verbindet ein senkrechtes Segment der Länge $4$ die Höhen $9$ und $5$.

::grafico{f="(x+2)^2;x^2+4" xmin=-1.5 xmax=2.5 ymin=-1 ymax=21 punti="0,4,pieno;1,9,pieno;1,5,pieno" segmenti="1,5,1,9" titolo="Bei $x=0$ stimmen die Kurven überein, bei $x=1$ haben sie unterschiedliche Werte"}

:::

## Quadrat eines Binoms

::::teorema{#quadrati titolo="Quadrat einer Summe und einer Differenz"}

Das Quadrat einer Zahl ist die Zahl, die mit sich selbst multipliziert wird, zum Beispiel $13^2=13\cdot13=169$. Die folgenden zwei Identitäten halten für alle reellen Zahlen $a$ und $b$. In Symbolen wird dies $a,b\in\mathbb R$ geschrieben, wo $\mathbb R$ die Menge der reellen Zahlen ist und $\in$ "gehört zu" gelesen wird.

$$
\begin{aligned}
(a+b)^2&=a^2+2ab+b^2,\\[6pt]
(a-b)^2&=a^2-2ab+b^2.
\end{aligned}
$$

Um **auszudehnen** bedeutet ein Produkt oder eine Potenz, die Multiplikationen durchzuführen, bis eine Summe von Monomen erhalten ist. Die erhaltene Summe ist die **expansion**. Die Erweiterung von $(a+b)^2$ enthält die Quadrate $a^2$ und $b^2$ der beiden Terme und den **mixed Term** $2ab$, d.h. den Term, der $a$ und $b$ enthält. Der Mischbegriff ist das Doppelte des Produkts $ab$, und aus diesem Grund wird er **verdoppeltes Produkt** genannt.

In der zweiten Erweiterung hat der gemischte Term ein Minuszeichen, weil er den Faktor $-b$ nur einmal enthält. Das Quadrat $b^2$ hat ein Pluszeichen in beiden Formeln, weil $(-b)^2=(-b)\cdot(-b)=b^2$.

:::dimostrazione

Durch die Definition eines Quadrats, $(a+b)^2=(a+b)(a+b)$. Durch das Verteilungsgesetz wird jede Bezeichnung des ersten Binoms mit jeder Bezeichnung des zweiten multipliziert, die vier Produkte enthält.

$$
\begin{aligned}
(a+b)^2&=(a+b)(a+b)\\[6pt]
&=a^2+ab+ba+b^2\\[6pt]
&=a^2+2ab+b^2.
\end{aligned}
$$

Der letzte Schritt benutzt das pendelnde Multiplikationsgesetz, $ab=ba$, also $ab+ba=2ab$.

Da $-b$ auch eine reelle Zahl ist, gilt die gerade bewiesene Formel für die Summe $a+(-b)$, die $a-b$ entspricht.

$$
\begin{aligned}
(a-b)^2&=a^2+2\cdot a\cdot(-b)+(-b)^2\\[6pt]
&=a^2-2ab+b^2.
\end{aligned}
$$

:::

::::

:::esempio{titolo="Ein in vier Bereiche unterteiltes Quadrat"}

Wenn $a$ und $b$ positiv sind (in den Symbolen $a,b>0$), werden die beiden Zahlen als Längen gelesen. Die Fläche eines Quadrats ist seine Seite, multipliziert mit sich selbst, so dass das Quadrat der Seite $a+b$ hat Fläche $(a+b)^2$.

Jede Seite des Quadrats ist in einen Teil der Länge $a$ und einen Teil der Länge $b$ unterteilt. Eine vertikale und eine horizontale Gerade, die durch die Trennpunkte führt, bilden vier Regionen.

- Zwei Regionen, an den gegenüberliegenden Ecken, sind Quadrate der Seiten $a$ und $b$. Ihre Gebiete sind $a^2$ und $b^2$.
- Die anderen beiden Regionen sind Rechtecke mit Seiten $a$ und $b$. Jede hat eine Fläche von $ab$, also zusammen haben sie eine Fläche von $2ab$.

Die Fläche des großen Quadrats ist die Summe der vier Bereiche, das heißt, $a^2+2ab+b^2$. Bei $a=4$ und $b=2$ ist die Seite $6$ und die Fläche $6^2=36=16+8+8+4$.

Die Figur erfordert positive Längen. Der Beweis durch das Verteilungsgesetz gilt auch, wenn $a$ oder $b$ Null oder negativ ist.

::struttura{linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,4 6,4" poligoni="4,0 6,0 6,4 4,4;0,4 4,4 4,6 0,6" etichette="2,2,a²;5,2,ab;2,5,ab;5,5,b²;2,-0.65,a;5,-0.65,b;-0.65,2,a;-0.65,5,b" riferimento=0 titolo="Die beiden Rechtecke sind flächengleich"}

:::

:::esempio{titolo="Zwei Glieder mit Koeffizienten"}

Die binomiale $2x-3$ ist die Summe der Terme $2x$ und $-3$, die jeweils mit ihrem eigenen Vorzeichen aufgenommen werden. In der Formel $(a+b)^2=a^2+2ab+b^2$ setzen wir daher $a=2x$ und $b=-3$.

- Das Quadrat des ersten Terms ist $(2x)^2=2x\cdot2x=4x^2$. Der Koeffizient $2$ ist ebenfalls quadratisch.
- Das doppelte Produkt ist $2\cdot2x\cdot(-3)=-12x$. Es ist negativ, weil es den negativen Faktor $-3$ nur einmal enthält.
- Das Quadrat des zweiten Terms ist $(-3)^2=(-3)\cdot(-3)=9$. Es ist positiv, weil es den negativen Faktor zweimal enthält.

$$
(2x-3)^2=4x^2-12x+9.
$$

Für $x=1$ ergibt das Binom $2\cdot1-3=-1$ und sein Quadrat $(-1)^2=1$. Die Erweiterung gibt den gleichen Wert, $4-12+9=1$, und dies bestätigt die Vorzeichen der drei Terme.

:::

:::attenzione{titolo="Gegenzahl des Quadrats und Quadrat der Gegenzahl"}

Die **entgegengesetzt** einer Zahl ist die Zahl mit dem geänderten Zeichen: das Gegenteil von $5$ ist $-5$. Der binomiale $3-x$ ist das Gegenteil von $x-3$, weil $-(x-3)=-x+3=3-x$.

Die Ausdrücke $-(x-3)^2$ und $(3-x)^2$ weisen zwei unterschiedliche Berechnungen auf.

- In $-(x-3)^2$ wird zuerst das Quadrat von $x-3$ berechnet und dann das Vorzeichen des Ergebnisses geändert. Das Ergebnis ist das Gegenteil eines Quadrats, das negativ oder Null ist.
- $(3-x)^2$ ist das Gegenteil von $x-3$ Quadrat. Zwei gegenüberliegende Zahlen haben das gleiche Quadrat, also $(3-x)^2=(x-3)^2$. Das Ergebnis ist positiv oder Null.

Eine negative oder Nullzahl und eine positive oder Nullzahl sind nur dann gleich, wenn beide Nullen gleich sind. Die beiden Ausdrücke haben daher nur für $x=3$ den gleichen Wert, wo $x-3=0$, obwohl sie sich durch das Vorzeichen des ganzen Quadrats unterscheiden. Ein Wert, der die Kombination von Null unterscheidet, gibt zwei verschiedene Ergebnisse. Für $x=0$ entspricht der erste Ausdruck $-(0-3)^2=-9$ und der zweite $(3-0)^2=9$, so dass die beiden Ausdrücke nicht durch eine Identität verbunden sind.

:::

## Produkt aus Summe und Differenz

::::teorema{#somma-differenza titolo="Differenz zweier Quadrate"}

Für $a,b\in\mathbb R$ ist die Identität wert

$$
(a+b)(a-b)=a^2-b^2.
$$

Die beiden Faktoren haben den gleichen ersten Term $a$, während die zweiten Terme $b$ und $-b$ Gegensätze sind. Das Produkt ist das Quadrat des gleichen Terms abzüglich des Quadrats des Terms, der Zeichen ändert. Die Identität gilt auch, wenn die Faktoren in der umgekehrten Reihenfolge geschrieben werden, weil $(a-b)(a+b)=(a+b)(a-b)$.

Die Identität macht aus dem Unterschied zweier Quadrate ein Produkt, das heißt seine **-Faktorform**. Zum Beispiel $x^2-9=x^2-3^2=(x+3)(x-3)$.

:::dimostrazione

Mit dem Vertriebsgesetz wird jede Bezeichnung $a+b$ mit jeder Bezeichnung $a-b$ multipliziert, die vier Produkte enthält.

$$
\begin{aligned}
(a+b)(a-b)&=a^2-ab+ba-b^2\\[6pt]
&=a^2-b^2.
\end{aligned}
$$

Da $ab=ba$ sind die Mischprodukte $-ab$ und $+ba$ Gegensätze, so dass ihre Summe Null ist und $a^2$ und $-b^2$ bleiben.

:::

::::

:::esempio{titolo="Von der L-Form zum Rechteck"}

Ein Quadrat von Seite $7$ hat Fläche $7^2=49$. Von seiner Ecke entfernt man ein Quadrat von Seite $2$, das Fläche $2^2=4$ hat. Was bleibt, ist eine L-förmige Figur von Fläche $49-4=45$.

Die L-förmige Figur teilt sich in zwei Rechtecke auf.

- Die erste hat Seiten $7$ und $7-2=5$, so dass seine Fläche $35$ ist.
- Die zweite hat Seiten $5$ und $2$, so dass seine Fläche $10$ ist.

Das zweite Rechteck wird gedreht und neben dem ersten entlang einer Seite der Länge $5$ platziert. Die beiden Stücke bilden ein einzelnes Rechteck mit Seiten $7+2=9$ und $7-2=5$. Die Fläche ist $9\cdot5=45$, gleich der Fläche der L-förmigen Figur. In Symbolen, $7^2-2^2=(7+2)(7-2)$.

Der gleiche Schnitt kann mit zwei Längen $a$ und $b$, mit $a$ mehr als $b$ und $b$ positive (in Symbolen $a>b>0$) gemacht werden. Man erhält $a^2-b^2=(a+b)(a-b)$.

::struttura{poligoni="0,0 7,0 7,5 0,5;0,5 5,5 5,7 0,7" tratteggi="5,5 7,5 7,7 5,7 5,5" etichette="3.5,2.5,35;2.5,6,10;3.5,-0.65,7;-0.65,2.5,5;6,6,4" riferimento=0 titolo="Die schraffierte Fläche $4$ ist das entfernte Quadrat"}

::struttura{poligoni="0,0 7,0 7,5 0,5;7,0 9,0 9,5 7,5" etichette="3.5,2.5,35;8,2.5,10;3.5,-0.6,7;8,-0.6,2;-0.65,2.5,5" riferimento=0 titolo="Beide Teile bilden ein Rechteck mit Flächeninhalt $45$"}

:::

:::esempio{titolo="Ganzrationale Terme mit mehreren Variablen"}

Im Produkt $(3x+2y)(3x-2y)$ ist der Term, der in den beiden Faktoren gleich ist $3x$ und der Term, der Zeichen ändert $2y$. Wir setzen daher $a=3x$ und $b=2y$. Jeder Term ist als Ganzes quadriert, Koeffizient enthalten: $(3x)^2=9x^2$ und $(2y)^2=4y^2$.

$$
(3x+2y)(3x-2y)=9x^2-4y^2.
$$

Eine Kontrolle wird mit $x$ und $y$, also $3x=2y$, z. B. $x=2$ und $y=3$, erreicht. Der zweite Faktor ist $6-6=0$, also das Produkt gleich Null. Ausmultiplizieren ergibt $9\cdot4-4\cdot9=36-36=0$. Das Produkt ist Null, weil ein Faktor Null ist, und die Erweiterung ist Null, weil die beiden Quadrate gleich sind.

:::

## Dritte Potenz eines Binoms

::::teorema{#cubi titolo="Vier Glieder beim Ausmultiplizieren der dritten Potenz"}

Der Würfel einer Zahl ist das Produkt von drei Faktoren, die der Zahl entsprechen, zum Beispiel $4^3=4\cdot4\cdot4=64$. Für $a,b\in\mathbb R$ halten sich die folgenden Identitäten.

$$
\begin{aligned}
(a+b)^3&=a^3+3a^2b+3ab^2+b^3,\\[6pt]
(a-b)^3&=a^3-3a^2b+3ab^2-b^3.
\end{aligned}
$$

Die zweite Formel wird aus der ersten durch das Schreiben $-b$ anstelle von $b$, weil $a-b=a+(-b)$ erhalten. Die Zeichen hängen davon ab, wie oft der Faktor $-b$ in jedem Term erscheint.

- In $3a^2b$ erscheint der Faktor $b$ einmal, so dass der Term $-3a^2b$ wird.
- In $3ab^2$ erscheint der Faktor $b$ zweimal. Da $(-b)^2=b^2$ bleibt der Term $3ab^2$.
- In $b^3$ erscheint der Faktor $b$ dreimal. Da $(-b)\cdot(-b)\cdot(-b)=-b^3$ wird der Term $-b^3$.

Dieser Vergleich enthält unabhängig von den Vorzeichen $a$ und $b$.

:::dimostrazione

Wir schreiben $(a+b)^3=(a+b)^2(a+b)$ und ersetzen $(a+b)^2$ durch seine Erweiterung. Durch das Verteilungsgesetz werden die drei Terme der Expansion zunächst mit $a$ und dann mit $b$ multipliziert. Schließlich werden die Terme mit den gleichen Buchstaben und den gleichen Exponenten hinzugefügt: $2a^2b+a^2b=3a^2b$ und $ab^2+2ab^2=3ab^2$.

$$
\begin{aligned}
(a+b)^3
&=(a^2+2ab+b^2)(a+b)\\[6pt]
&=a^3+2a^2b+ab^2\\[-1pt]
&\quad{}+a^2b+2ab^2+b^3\\[6pt]
&=a^3+3a^2b+3ab^2+b^3.
\end{aligned}
$$

Das Schreiben $-b$ anstelle von $b$ gibt die Erweiterung von $(a-b)^3$.

:::

::::

:::esempio{titolo="Von den Würfelschnitten zu den Volumina"}

Ein Würfel der Seite $4$ hat Volumen $4^3=64$. Wir schreiben $4=3+1$ und teilen jede Kante in einen Teil der Länge $3$ und einen Teil der Länge $1$.

Ein **Abschnitt** des Würfels ist die Abbildung, die man durch Schneiden mit einer Ebene parallel zu einem Gesicht erhält, und es ist ein Quadrat von Seite $4$. Die Abbildung zeigt einen Querschnitt, der in vier Regionen der Gebiete $9$, $3$, $3$ und $1$ unterteilt ist, wie im Quadrat eines Binoms mit $a=3$ und $b=1$.

Der Würfel besteht aus zwei Schichten, eine auf der anderen, der Dicke $3$ und der Dicke $1$, und jede Schicht ist wie der Querschnitt geteilt. Das Volumen jedes Stücks ist die Fläche seiner Region multipliziert mit der Dicke der Schicht.

- Die Schicht der Dicke $3$ enthält Stücken des Volumens $9\cdot3=27$, $3\cdot3=9$, $3\cdot3=9$ und $1\cdot3=3$.
- Die Schicht der Dicke $1$ enthält Stücken des Volumens $9$, $3$, $3$ und $1$.

Die acht Stücke geben $27+3\cdot9+3\cdot3+1=64$, die gleichen Volumen gruppieren. Mit $a=3$ und $b=1$ sind diese Zahlen $a^3=27$, $a^2b=9$, $ab^2=3$ und $b^3=1$.

Im Produkt $(a+b)(a+b)(a+b)$ wird jeder Term durch die Wahl $a$ oder $b$ aus jedem der drei Faktoren gebildet. Für $a^2b$ wird $b$ nur aus einem Faktor gewählt, der auf $3$ Arten gewählt werden kann. Für $ab^2$ wird $b$ aus zwei Faktoren gewählt, d.h. ein Faktor wird ausgelassen, und es kann auch auf $3$ Arten ausgewählt werden. Aus diesem Grund haben die beiden mittleren Terme den gleichen Koeffizienten $3$.

::struttura{linee="0,0 4,0 4,4 0,4 0,0;3,0 3,4;0,3 4,3" poligoni="0,0 3,0 3,3 0,3;3,3 4,3 4,4 3,4" etichette="1.5,1.5,9;3.5,1.5,3;1.5,3.5,3;3.5,3.5,1;1.5,-0.46,3;3.5,-0.46,1" riferimento=0 titolo="Die Querschnittsflächen werden mit der Schichtdicke multipliziert"}

:::

:::esempio{titolo="Warum das lineare Glied der dritten Potenz positiv sein kann"}

Um $(2x-3)^3$ zu erweitern, verwenden wir die Formel für den Würfel eines Unterschieds mit $a=2x$ und $b=3$.

$$
\begin{aligned}
(2x-3)^3
&=(2x)^3-3\cdot(2x)^2\cdot3+3\cdot2x\cdot3^2-3^3\\[6pt]
&=8x^3-36x^2+54x-27.
\end{aligned}
$$

Der Term $-36x^2$ enthält zwei Faktoren $2x$ und nur einen Faktor $-3$, so dass sein Koeffizient negativ ist. Der **lineare Term** ist der Term der Grad eins, das heißt der, in dem $x$ ohne Exponent erscheint. Hier ist es $54x$, und es enthält einen Faktor $2x$ und zwei Faktoren $-3$. Das Produkt $(-3)\cdot(-3)=9$ ist positiv, der Koeffizient $54$ ist also positiv.

Der Koeffizient $54$ ist positiv, während der Wert $54x$ von $x$ abhängt. Für $x=-1$ zum Beispiel entspricht der Term $54\cdot(-1)=-54$. Das Vorzeichen des Koeffizienten und das Vorzeichen des Werts des Terms sind daher zwei getrennte Tatsachen.

:::

## Quadrat einer Summe aus drei Termen

::::teorema{#trinomio titolo="Drei Quadrate und drei doppelte Produkte"}

Für $a,b,c\in\mathbb R$ ist die Identität wert

$$
\begin{aligned}
(a+b+c)^2&=a^2+b^2+c^2\\[6pt]
&\quad{}+2ab+2ac+2bc.
\end{aligned}
$$

Die Erweiterung enthält das Quadrat von jedem der drei Terme und das doppelte Produkt von jedem der drei Paare: $a$ mit $b$, $a$ mit $c$, $b$ mit $c$. Jedes Paar gibt zwei gleiche Produkte, zum Beispiel $ab$ und $ba$, deren Summe $2ab$ ist.

Wenn ein Term negativ ist, tritt er mit seinem Zeichen in jedes der beiden Paare ein, die ihn enthalten.

:::dimostrazione

Wir behandeln $a+b$ als einen einzigen Term. Das Trinom $a+b+c$ ist dann die Summe der beiden Terme $(a+b)$ und $c$, und die Formel für das Quadrat eines Binoms gilt für diese Summe.

$$
\begin{aligned}
\bigl((a+b)+c\bigr)^2
&=(a+b)^2+2(a+b)c+c^2\\[6pt]
&=a^2+2ab+b^2+2ac+2bc+c^2.
\end{aligned}
$$

Im zweiten Schritt $(a+b)^2=a^2+2ab+b^2$ wird mit der gleichen Formel erweitert. Das Produkt $2(a+b)c$ wird mit dem Vertriebsgesetz berechnet und gibt $2ac+2bc$.

:::

::::

:::esempio{titolo="Die neun Bereiche und die Paare"}

Wenn $a$, $b$ und $c$ positiv sind, wird jede Seite eines Quadrats der Seite $a+b+c$ in drei Teile der Längen $a$, $b$ und $c$ unterteilt. Die Geraden aus den Teilungspunkten bilden ein Raster von drei Zeilen und drei Spalten, das heißt neun Regionen.

Die drei Regionen entlang der Diagonale, die an der unteren linken Ecke beginnt, sind Quadrate der Bereiche $a^2$, $b^2$ und $c^2$. Die anderen sechs sind Rechtecke. Das Umtauschen der Reihe und der Spalte eines Rechtecks gibt das Rechteck mit den gleichen Seiten: So sind die Rechtecke der Bereiche $bc$ und $cb$ an getauschten Positionen und geben zusammen das doppelte Produkt $2bc$.

Mit $a=3$, $b=2$ und $c=1$ ist die Seite $6$ und die Fläche $6^2=36$. Die drei Quadrate haben die Bereiche $9$, $4$ und $1$, mit Summe $14$. Die Rechteckpaare haben die Bereiche $6$ und $6$, $3$ und $3$, $2$ und $2$, mit der Summe $22$. Wieder $14+22=36$.

::struttura{linee="0,0 6,0 6,6 0,6 0,0;3,0 3,6;5,0 5,6;0,3 6,3;0,5 6,5" poligoni="0,0 3,0 3,3 0,3;3,3 5,3 5,5 3,5;5,5 6,5 6,6 5,6" etichette="1.5,1.5,9;4,1.5,6;5.5,1.5,3;1.5,4,6;4,4,4;5.5,4,2;1.5,5.5,3;4,5.5,2;5.5,5.5,1;1.5,-0.46,3;4,-0.46,2;5.5,-0.46,1" riferimento=0 titolo="Die Flächen an den vertauschten Positionen sind gleich groß"}

:::

:::esempio{titolo="Doppelte Produkte mit einem negativen Glied"}

$(x-y+2)^2$ sind die drei Terme, die mit ihren Zeichen genommen werden, $x$, $-y$ und $2$.

- Die Quadrate sind $x^2$, $(-y)^2=y^2$ und $2^2=4$.
- Das Paar $x$ und $-y$ ergibt $2\cdot x\cdot(-y)=-2xy$.
- Das Paar $x$ und $2$ ergibt $2\cdot x\cdot2=4x$.
- Das Paar $-y$ und $2$ ergibt $2\cdot(-y)\cdot2=-4y$.

$$
(x-y+2)^2=x^2+y^2+4-2xy+4x-4y.
$$

Das Ergebnis wird durch Einstellung $y=x$ überprüft. Links erhalten Sie $(x-x+2)^2=2^2=4$. Rechts $4x-4x=0$ und $x^2+x^2-2x^2=0$, also bleibt $4$.

:::

## Ein Quadrat erkennen und ergänzen

:::osservazione{#riconoscimento titolo="Überprüfung des doppelten Produkts"}

Ein **perfektes Quadrat** ist ein Polynom, das dem Quadrat eines anderen Polynoms entspricht.

Zwei Überprüfungen stellen fest, ob ein Trinom das Quadrat eines Binoms ist.

1. Suchen Sie nach zwei Termen, deren Quadrate die erste und die letzte Bezeichnung des Trinoms sind.
2. Berechnen Sie das doppelte Produkt der beiden gefundenen Terme und vergleichen Sie es mit dem mittleren Term, Zeichen enthalten.

In $9x^2-24x+16$ ist das erste Glied $9x^2=(3x)^2$ und der letzte $16=4^2$. $(-4)^2$ entspricht $16$, also ist die zweite Amtszeit des Binom $4$ oder $-4$. Das Quadrat $16$ fixiert seinen **Betrag**, das heißt die Zahl ohne sein Zeichen. Das Zeichen wird aus der Mittelfrist erhalten. Bei $3x$ als erste Bezeichnung ist das doppelte Produkt $2\cdot3x\cdot4=24x$, wenn $4$ genommen wird und $2\cdot3x\cdot(-4)=-24x$, wenn $-4$ genommen wird. Die mittlere Amtszeit des Trinoms ist $-24x$, also ist die zweite Amtszeit $-4$ und

$$
9x^2-24x+16=(3x-4)^2.
$$

:::

::::teorema{#coefficienti titolo="Vergleich der Koeffizienten bis zum zweiten Grad"}

Ein Polynom zweiten Grades in $x$ hat die Form $Ax^2+Bx+C$, wobei die reellen Zahlen $A$, $B$ und $C$ der Koeffizient von $x^2$, der Koeffizient von $x$ und das konstante Glied sind.

Zwei Polynome $Ax^2+Bx+C$ und $A'x^2+B'x+C'$ haben den gleichen Wert für jeden $x$ **und nur, wenn** sie die gleichen Koeffizienten haben, das heißt, $A=A'$, $B=B'$ und $C=C'$. Der Satz "wenn und nur wenn" kombiniert zwei Aussagen: Wenn die Koeffizienten gleich sind, sind die Werte für jeden $x$; wenn die Werte für jeden $x$ gleich sind, sind die Koeffizienten gleich.

Wenn also zwei Erweiterungen den gleichen Term in $x^2$ und den gleichen konstanten Term haben, genügt die Überprüfung des mittleren Koeffizienten, um festzustellen, dass sie durch eine Identität verbunden sind.

:::dimostrazione

Das zweite Polynom vom ersten abziehen. Der Unterschied ist das Polynom $ux^2+vx+w$, wo $u=A-A'$, $v=B-B'$ und $w=C-C'$.

Angenommen, die beiden Polynome haben den gleichen Wert für alle $x$. Dann entspricht der Unterschied Null für jeden $x$, insbesondere für $x=0$, $x=1$ und $x=-1$.

- Für $x=0$ ergibt sich ein Unterschied von $w$, also $w=0$.
- Für $x=1$ ergibt sich ein Unterschied von $u+v+w$. Da $w=0$, es ist $u+v=0$.
- Für $x=-1$ ergibt sich ein Unterschied von $u-v+w$. Da $w=0$, es ist $u-v=0$.

Die Gleichrangigkeiten $u+v=0$ und $u-v=0$ hinzuzufügen, ergibt $2u=0$, also $u=0$. Dann $u+v=0$ gibt $v=0$. Die drei Zahlen $u$, $v$ und $w$ sind Null, daher $A=A'$, $B=B'$ und $C=C'$.

Wenn dagegen die entsprechenden Koeffizienten gleich sind, ist die Differenz für jeden $x$.

:::

::::

:::esempio{titolo="Das fehlende Glied und sein Vorzeichen"}

Wir suchen nach der Nummer $c$, für die $4x^2-12x+c$ das Quadrat eines Binom ist. Das erste Glied ist $4x^2=(2x)^2$, so dass die Binom die Form $2x+b$ hat, mit $b$ zu bestimmen. Die Erweiterung

$$
(2x+b)^2=4x^2+4bx+b^2.
$$

Der Koeffizient von $x$ ist $4b$ in der Ausdehnung und $-12$ im Trinom. Aus der Gleichheit $4b=-12$ ergibt sich $b=-3$. Der konstante Term ist dann $c=b^2=(-3)^2=9$ und $4x^2-12x+9=(2x-3)^2$.

Das Trinomial $4x^2-6x+9$ hat den gleichen ersten Term und den gleichen konstanten Term wie $(2x-3)^2$, während der mittlere Koeffizient $-6$ anstatt $-12$ beträgt. Durch den Vergleich der Koeffizienten sind die beiden Polynome unterschiedlich. Für $x=1$ sind sie $4-6+9=7$ und $(2-3)^2=1$.

Im Graphen teilen sich die beiden Kurven den Punkt mit $x=0$ und Höhe $9$, den konstanten Term, und bei $x=1$ liegen sie in den Höhen $1$ und $7$.

::grafico{f="(2*x-3)^2;4*x^2-6*x+9" xmin=-0.5 xmax=2.7 ymin=-1 ymax=23 punti="1,1,pieno;1,7,pieno;0,9,pieno" segmenti="1,1,1,7" titolo="Bei $x=0$ stimmen die Werte überein, bei $x=1$ unterscheiden sich die Terme"}

:::

:::esempio{titolo="Zwei mögliche Vorzeichen des Koeffizienten"}

Wir suchen nach den Werten von $p$, für die $16x^2+px+25$ das Quadrat eines Binom ist. Das erste Glied ist $16x^2=(4x)^2$, also wird $4x$ als erste Bezeichnung des Binoms genommen. Das zweite Glied hat Quadrat $25$, also entspricht er $5$ oder $-5$.

- Mit $5$ ist das Doppelprodukt $2\cdot4x\cdot5=40x$, also $p=40$ und das Trinom $(4x+5)^2$.
- Mit $-5$ ist das Doppelprodukt $2\cdot4x\cdot(-5)=-40x$, also $p=-40$ und das Trinom $(4x-5)^2$.

Wenn das Problem nur nach einem perfekten Quadrat verlangt, sind beide Werte Lösungen.

Ein Ausdruck **verlässt** für einen Wert von $x$, wenn er Null für diesen Wert ist. Wenn das Problem auch verlangt, dass das Quadrat für einen positiven Wert von $x$ verschwindet, bleibt nur $p=-40$ übrig. Die binomiale $4x-5$ verschwindet, wenn $4x=5$, das heißt, für $x=\dfrac54$, was positiv ist. Der Binom $4x+5$ verschwindet, wenn $4x=-5$, das heißt, für $x=-\dfrac54$, das ist negativ.

Wenn der konstante Term des Trinoms Null ist, gibt es nur eine Wahl. Die zweite Bezeichnung des Binoms hat Quadrat Null, also ist es Null, und das doppelte Produkt ist auch Null. $16x^2+px$ ist zum Beispiel nur für $p=0$ ein Quadrat.

:::

## Flächendifferenzen und Zahlenprodukte

:::esempio{#applicazioni titolo="Das doppelte Produkt deuten"}

Ein Quadrat hat Seite $x$, mit $x$ positiv (in Symbolen $x>0$), und Fläche $x^2$. Wenn die Seite um $3$ wächst, hat das neue Quadrat Seite $x+3$ und Fläche $(x+3)^2$. In der Abbildung wird das neue Quadrat aus dem ursprünglichen Quadrat und drei hinzugefügten Regionen gemacht:

- zwei rechteckige Streifen mit Seiten $3$ und $x$, jeweils mit Fläche $3x$;
- ein Eckquadrat der Seite $3$, der Fläche $9$.

Die Zunahme der Fläche ist die Summe der drei Regionen, das heißt, $3x+3x+9=6x+9$. Der Term $6x$ ist das doppelte Produkt $2\cdot x\cdot3$.

::struttura{linee="0,0 5,0 5,5 0,5 0,0" poligoni="5,0 8,0 8,5 5,5;0,5 5,5 5,8 0,8;5,5 8,5 8,8 5,8" etichette="2.5,-0.55,x;6.5,-0.55,3;-0.65,2.5,x;-0.65,6.5,3;6.5,2.5,3x;2.5,6.5,3x;6.5,6.5,9" riferimento=0 titolo="Die drei Teilflächen ergeben zusammen den Flächenzuwachs $6x+9$"}

In der Berechnung $(x+3)^2-x^2=x^2+6x+9-x^2$ addieren die Terme $x^2$ und $-x^2$ zu Null, also ein Ausdruck des Grades bleibt man, das heißt, einer ohne $x^2$.

Die ursprüngliche Seite ist aus der Zunahme der Fläche gefunden. Mit einer Steigerung um $51$ erfüllt die Seite $x$ die Gleichheit $6x+9=51$. $9$ ergibt $6x=42$, und $6$ ergibt $x=7$. In der zweiten Zeile der Formel wird der Pfeil $\Longrightarrow$ "dann" gelesen.

$$
\begin{aligned}
(x+3)^2-x^2&=6x+9,\\[6pt]
6x+9=51&\ \Longrightarrow\ x=7.
\end{aligned}
$$

Für $x=7$ ist die neue Fläche $10^2=100$ und die alte Fläche $7^2=49$. Der Unterschied ist $100-49=51$, gleich der gegebenen Zunahme.

:::

:::esempio{titolo="Rechnen mit einem gemeinsamen Mittelwert"}

Das **Mittel** von zwei Zahlen ist ihre Summe, geteilt durch $2$. Für die Faktoren des Produkts $103\cdot97$ beträgt der Mittelwert $\dfrac{103+97}{2}=100$. Jeder Faktor ist im Abstand $3$ vom Mittelwert, weil $103=100+3$ und $97=100-3$. Das Produkt wird dann mit der Formel der Summen-Zeiten-Differenz berechnet.

$$
103\cdot97=(100+3)(100-3)=100^2-3^2=10000-9=9991.
$$

Die $105\cdot95$ Faktoren haben auch einen Mittelwert von $100$, mit Abstand $5$. Das Produkt beträgt $100^2-5^2=10000-25=9975$.

Mit dem gleichen Mittelwert entspricht eine größere Entfernung einem größeren Quadrat, das subtrahiert wird, also einem kleineren Produkt. Die beiden Produkte können daher ohne Berechnung bestellt werden: $105\cdot95$ ist kleiner als $103\cdot97$, weil $5$ größer als $3$ ist.

Das Schaubild zeigt die gleiche Tatsache mit mittlerem $10$. Die Faktoren sind $10+d$ und $10-d$, wobei $d$ der Abstand vom Mittelwert ist und das Produkt $P=100-d^2$ ist. Für $d=3$ gilt $13\cdot7=91$. Für $d=5$ gilt $15\cdot5=75$. Die Kurve fällt mit $d$ erhöht sich ab Null (in Symbolen $d\geq0$, die gelesen wird "$d$ größer oder gleich Null").

::grafico{f="100-x^2" xmin=-0.5 xmax=6.4 ymin=60 ymax=104 punti="3,91,pieno;5,75,pieno" nomi="d,P" legenda="P=100-d^2" titolo="Bei den Faktoren $10+d$ und $10-d$ sinkt das Produkt mit wachsendem $d\geq0$"}

:::

:::attenzione{titolo="Faktoren mit unterschiedlichen Abständen"}

Die Formel $(a+b)(a-b)=a^2-b^2$ erfordert, dass die beiden Faktoren im gleichen Abstand $b$ von der Zahl $a$ liegen. In $201\cdot198$ sind die Faktoren in den Entfernungen $1$ und $2$ von $200$, weil $201=200+1$ und $198=200-2$. Die Entfernungen sind unterschiedlich, so dass das Produkt $(200+1)(200-2)$ mit dem Vertriebsgesetz berechnet wird.

Die vier Produkte sind $200\cdot200=40000$, $200\cdot(-2)=-400$, $1\cdot200=200$ und $1\cdot(-2)=-2$. Die beiden Mischerzeugnisse $-400$ und $200$ haben eine Summe von $-200$, was nicht Null ist. Das Ergebnis ist also $40000-200-2=39798$. Die gemischten Produkte addieren sich nur dann zu Null, wenn die beiden Abstände gleich sind.

:::

:::esempio{titolo="Flächeninhalt bei vorgegebenem Umfang"}

Das **Perimeter** eines Rechtecks ist die Summe der Längen seiner vier Seiten, d.h. die doppelte Summe von zwei benachbarten Seiten. Ein Rechteck von $80\,\mathrm{cm}$ hat somit zwei aufeinander folgende Seiten von Summe $\dfrac{80}{2}=40\,\mathrm{cm}$. Die Mittellinie der beiden Seiten ist $20\,\mathrm{cm}$.

$d$ sei der Abstand jeder Seite vom Mittelwert. Die Seiten messen $20+d$ und $20-d$ Zentimeter. Beide Längen sind positiv, wenn $d$ zwischen $0$ und $20$ liegt, wobei $20$ ausgeschlossen sind (in Symbolen $0\le d<20$). Der Bereich des Rechtecks ist das Produkt der Seiten.

$$
(20+d)(20-d)=20^2-d^2=400-d^2.
$$

Die Fläche, in $\mathrm{cm^2}$, ist $400$ minus dem Quadrat $d^2$, das positiv oder Null ist. Die maximale Fläche beträgt $400\,\mathrm{cm^2}$, und es wird für $d=0$, das heißt, wenn beide Seiten $20\,\mathrm{cm}$ messen. Jedes andere Rechteck mit demselben Umfang hat eine kleinere Fläche, und der Unterschied von $400\,\mathrm{cm^2}$ ist genau $d^2$.

Die Berechnung funktioniert auch umgekehrt, vom Bereich bis zu den Seiten. Wenn die Fläche $384\,\mathrm{cm^2}$ ist, dann gibt $400-d^2=384$ $d^2=400-384=16$ an. Da $d$ positiv oder Null ist, $d=4$. Die Seiten messen $20-4=16\,\mathrm{cm}$ und $20+4=24\,\mathrm{cm}$. Ihre Summe ist $40\,\mathrm{cm}$ und ihr Produkt ist $16\cdot24=384\,\mathrm{cm^2}$.

Ein Bereich größer als $400\,\mathrm{cm^2}$ würde einen negativen Wert von $d^2$ erfordern, während das Quadrat einer reellen Zahl positiv oder Null ist.

:::

## Zwei zusammenhängende Quadrate addieren und subtrahieren

:::osservazione{#confronto-quadrati titolo="Glieder, die sich aufheben"}

Die Quadrate der Binomien $x+b$ und $x-b$ sind $x^2+2bx+b^2$ und $x^2-2bx+b^2$. Die Terme $x^2$ und $b^2$ sind in den beiden Erweiterungen gleich, während die gemischten Terme $2bx$ und $-2bx$ Gegensätze sind. Im Unterschied dazu werden die gleichen Bedingungen storniert und $2bx-(-2bx)=4bx$ bleibt. In der Summe werden die gemischten Bedingungen storniert und $2x^2+2b^2$ bleibt.

$$
\begin{aligned}
(x+b)^2-(x-b)^2&=4bx,\\[6pt]
(x+b)^2+(x-b)^2&=2x^2+2b^2.
\end{aligned}
$$

Die erste Formel wird auch mit einer einzigen Identität, der Differenz der Quadrate, als Produkt der Summe der beiden Binomen und ihre Differenz erhalten. Die Summe ist $(x+b)+(x-b)=2x$ und der Unterschied ist $(x+b)-(x-b)=2b$, also ist das Produkt $2x\cdot2b=4bx$.

Zwei Mengen sind **proportional**, wenn eine gleich der anderen multipliziert mit einer festen Zahl. Mit $b$ Fix ist der Unterschied $4bx$ $x$ multipliziert mit $4b$, also ist er proportional zu $x$. Für $b=3$ ist der Unterschied $12x$, was $12$ für $x=1$ und $24$, doppelt so viel, für $x=2$ entspricht.

Für $b=3$ beträgt die Summe $2x^2+18$. Sein Wert bleibt gleich, wenn anstelle von $x$ das Gegenteil von $-x$, weil $(-x)^2=x^2$ geschrieben wird. Für $x=2$ und für $x=-2$ ergibt sich eine Summe von $2\cdot4+18=26$.

Im Diagramm ist die Kurve die Summe, mit den beiden Punkten in der Höhe $26$ und dem Punkt in der Höhe $18$ bei $x=0$. Die Gerade ist die Differenz $12x$, die in $x=2$ $24$ wert ist.

::grafico{f="2*x^2+18;12*x" xmin=-3.5 xmax=3.5 ymin=-26 ymax=48 punti="-2,26,pieno;2,26,pieno;2,24,pieno;0,18,pieno" titolo="Die Summe für $b=3$ ist bei entgegengesetzten Werten von $x$ gleich"}

:::

:::esempio{titolo="Quadrate aus Summe und Differenz rekonstruieren"}

Die Werte der Summe und der Differenz der beiden Quadrate sind angegeben: $(x+b)^2+(x-b)^2=50$ und $(x+b)^2-(x-b)^2=30$. Wir suchen nach den Werten der beiden Quadrate.

- Die beiden Gleichen hinzufügen, $(x-b)^2$ und $-(x-b)^2$ zu Null. Das Ergebnis ist doppelt so groß wie das erste Quadrat: $2(x+b)^2=50+30=80$, also $(x+b)^2=40$.
- Die Subtraktion der zweiten Gleichheit von der ersten gibt zweimal das zweite Quadrat: $2(x-b)^2=50-30=20$, so $(x-b)^2=10$.

Die beiden Quadrate entsprechen $40$ und $10$.

Die Berechnung gibt die Werte der Quadrate an und hinterlässt die Vorzeichen der Binome unbestimmt. Zwei gegenüberliegende Zahlen haben das gleiche Quadrat, also $x+b$ ist eine der beiden gegenüberliegenden Zahlen mit Quadrat $40$, und dasselbe gilt für $x-b$ mit Quadrat $10$.

:::
