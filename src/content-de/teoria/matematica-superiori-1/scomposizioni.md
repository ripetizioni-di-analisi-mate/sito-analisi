---
titolo: "Faktorisieren von Polynomen"
sommario: "Ausklammern, rückwärts angewandte binomische Formeln, dreigliedrige Terme, Nullstellen und Kontrolle von Faktorisierungen."
---

## Einen gemeinsamen Faktor ausklammern

::::teorema{#comune titolo="Den gemeinsamen Faktor ausklammern"}
Ein **Monom** ist ein Produkt aus Zahlen und Buchstaben, zum Beispiel $6x^2$. Die Zahl $6$ ist sein **Koeffizient** und $2$ ist der Exponent des Buchstabens $x$. Ein **Polynom** ist eine Summe von Monomen. Diese nennt man **Summanden** oder **Glieder** des Polynoms. Ein Polynom zu **faktorisieren** bedeutet, es als Produkt zu schreiben. Die Terme, die man miteinander multipliziert, sind die **Faktoren**.

Mit Zahlen, $5\cdot2+5\cdot7=45$ und auch $5\cdot(2+7)=5\cdot9=45$. Die Zahl $5$ multipliziert beide Terme, so dass sie nur einmal vor der Summe geschrieben wird. Diese Regel ist die **distributive Eigenschaft**, und sie gilt auch für Polynome. Wenn jeder Term eines Polynoms $P$ das Produkt desselben Polynoms $M$ und eines anderen Polynoms ist, dann ist $M$ ein **gemeinsamer Faktor** und wird vor der Summe herausgenommen. Mit drei Termen $MA$, $MB$ und $MC$ ergibt sich

$$
P=MA+MB+MC=M(A+B+C).
$$

Das Muster ist mit zwei oder mehr als drei Termen gleich. Diese Gleichheit ist eine **Identität**, das heißt, es ist für jeden Wert, der den Buchstaben gegeben wird, wahr. Der gemeinsame Faktor wird aus *all* den Termen des Polynoms herausgenommen.

In einem nichtzero Polynom mit Integer-Koeffizienten ist der größte gemeinsame Teiler ein Monom, das in zwei Schritten aufgebaut ist.

- Als Zahl wird der **höchste gemeinsame Teiler (ggT)** der Koeffizienten, d.h. der größte ganze Teil, der sie alle teilt, genommen. Die Koeffizienten werden in **Betrag**, das heißt, ohne ihr Zeichen: der Betrag von $-8$ ist $8$.
- Für jeden Buchstaben ist der Exponent der kleinste, den der Buchstabe in den Termen hat. Ein Brief, der in einem Addand fehlt, zählt mit Null exponent, weil $x^0=1$, und bleibt daher außerhalb des gemeinsamen Faktors.

:::dimostrazione
Mit der Verteilungseigenschaft, multipliziert $M$ mit jeder Amtszeit von $A+B+C$ ergibt $MA$, $MB$ und $MC$, die die Bedingungen von $P$ in der gleichen Reihenfolge sind.

Ein Monom *divide* ein weiteres Monom, wenn der Quotient, das Ergebnis der Teilung, noch ein Monom mit einem vollen Koeffizienten ist. $3x$ teilt sich zum Beispiel $6x^2$, weil $6x^2=3x\cdot2x$. Ein Monom teilt alle Summanden, wenn sein Koeffizient alle Koeffizienten teilt und der Exponent jedes Buchstabens kleiner oder gleich ist als das, was der Buchstabe in jedem Satz hat. Die GCD der Koeffizienten und der kleinsten Exponenten erfüllen beide Bedingungen.

Jedes andere Monom, das alle Terme teilt, hat einen Koeffizienten, der ein gemeinsamer Divisor der Koeffizienten ist, der daher ihre GCD teilt und Exponenten hat, die nicht größer als die kleinsten sind. Es teilt daher das Monom in den beiden Stufen.
:::
::::

:::esempio{titolo="Gemeinsame Höhe zweier Rechtecke"}
Im Ausdruck $6x^2+9x$ ist die GCD der Koeffizienten $6$ und $9$ $3$ und der kleinste Exponent von $x$ $1$. Der gemeinsame Faktor ist daher $3x$. Das erste Glied verlässt $2x$, weil $3x\cdot2x=6x^2$ und das zweite Glied $3$, weil $3x\cdot3=9x$. Also gilt

$$
6x^2+9x=3x\cdot 2x+3x\cdot 3=3x(2x+3).
$$

Wenn $x>0$, die beiden Terme sind die Bereiche von zwei Rechtecken der Höhe $3x$, mit Basen $2x$ und $3$. Das nebeneinanderliegende Setzen gibt ein Rechteck mit gleicher Höhe und Basis $2x+3$. Das Diagramm verwendet $x=2$, so dass die beiden Stücke haben Basen $4$ und $3$ und Höhe $6$.

::struttura{linee="0,0 4,0 4,6 0,6 0,0" poligoni="4,0 7,0 7,6 4,6" riferimento=0 etichette="2,-0.55,2x;5.5,-0.55,3;-0.65,3,3x" titolo="Zwei gleich hohe Rechtecke"}
:::

:::attenzione
In einer Gleichheit ist die **linke Seite** der Ausdruck vor dem gleichen Vorzeichen und die **rechte Seite** der nach ihm. Die Identität $-4x^2-8x=-4x(x+2)$ wird durch die Anerkennung der Produkte $-4x^2=-4x\cdot x$ und $-8x=-4x\cdot2$ erhalten. Es erscheinen nur Multiplikationen, so dass die Identität für alle Werte von $x$ gilt. Bei $x=0$ sind beide Seiten gleich $0$.

Der Bruch $\dfrac{-4x^2-8x}{-4x}$ erfordert stattdessen $x\ne0$, da bei $x=0$ der Nenner Null und die Teilung durch Null nicht definiert ist.

Ein **Binom** ist ein Polynom mit zwei Termen. $-4x$ mit dem Minuszeichen herausnehmen, verlässt die binomiale $x+2$, die positive Koeffizienten hat. $4x$ herauszunehmen gibt $4x(-x-2)$ an, das ist das gleiche Polynom.
:::

:::esempio{titolo="Eine Variable in nur einem Summanden"}
Im Jahr $12x^3y+18x^2+6x^2z$ ist die GCD der Koeffizienten $12$, $18$ und $6$ $6$. Der Buchstabe $x$ erscheint mit den Exponenten $3$, $2$ und $2$, so dass seine kleinste Potenz $x^2$ ist. Der Buchstabe $y$ erscheint nur in der ersten und $z$ nur in der dritten, so dass keiner von ihnen in den gemeinsamen Faktor. Der gemeinsame Faktor ist $6x^2$ und die restlichen Teile sind

$$
\frac{12x^3y}{6x^2}=2xy,\qquad \frac{18x^2}{6x^2}=3,\qquad \frac{6x^2z}{6x^2}=z.
$$

Man erhält

$$
12x^3y+18x^2+6x^2z=6x^2(2xy+3+z).
$$

Der Term $3$ im übrigen Faktor ist ein **konstanter Term**, das heißt ein Term ohne Buchstaben. Es kommt vom Term $18x^2$, der $x$ genau zur zweiten Potenz enthält. Wenn $x^3$ herausgenommen würden, würde der Term $18x^2$ $\dfrac{18x^2}{x^3}=\dfrac{18}{x}$ verlassen, der den Buchstaben $x$ im Nenner hat und ebenso kein Polynom ist. Mit dem Faktor $6x^2$ ist jeder verbleibende Teil ein Monom.
:::

## Ausklammern in Gruppen

::::teorema{#parziale titolo="Derselbe Faktor in verschiedenen Gruppen"}
Im **Ausklammern in Gruppen** Die Polynom-Zustände werden in Gruppen aufgeteilt und in jeder Gruppe wird ein Faktor gesammelt, der den einzelnen Anhängern dieser Gruppe gemeinsam ist. Wenn nach diesem Schritt die Gruppen als $UQ$ und $VQ$ geschrieben werden, also, enthalten sie den gleichen Faktor $Q$, ihre Summe ist

$$
UQ+VQ=Q(U+V).
$$

Der Faktor $Q$ ist ein Polynom, auch eins mit mehr als einem Term, wie $y+3$.

:::dimostrazione
Durch die **kommutative Eigenschaft** der Multiplikation bleibt die Änderung der Reihenfolge der Faktoren unverändert. Also $UQ=QU$ und $VQ=QV$. Durch die Verteilungseigenschaft wird der Faktor $Q$ vor der Summe herausgenommen.

$$
UQ+VQ=QU+QV=Q(U+V).
$$

Diese Schritte enthalten nur Multiplikationen und keine Teilung durch $Q$. Die Gleichheit gilt daher auch für die Werte der Buchstaben, die $Q$ gleich Null machen.
:::
::::

:::esempio{titolo="Vier Produkte in einer Tabelle"}
In $xy+3x+2y+6$ ist kein Faktor allen vier Termen gemeinsam. In der Gruppe der beiden Terme, die $x$ enthalten, wird der Faktor $x$ herausgenommen, was $xy+3x=x(y+3)$ ergibt. In der Gruppe der beiden übrigen Terme wird der Faktor $2$ herausgenommen, der $2y+6=2(y+3)$ ergibt. Die beiden Gruppen enthalten die gleichen binomialen $y+3$, die wiederum herausgenommen wird.

$$
\begin{aligned}
xy+3x+2y+6
&=x(y+3)+2(y+3)\\[6pt]
&=(x+2)(y+3).
\end{aligned}
$$

Das Diagramm zeigt für $x=4$ und $y=5$ ein in vier Stücke unterteiltes Rechteck. Die Basis ist in zwei Teile der Längen $y$ und $3$ unterteilt, die Höhe in zwei Teile der Längen $x$ und $2$. Die vier Stücke haben die Bereiche $xy$, $3x$, $2y$ und $6$, das heißt die vier Terme des Polynoms.

Die beiden Stücke in derselben Reihe haben die gleiche Höhe, und die beiden Stücke in derselben Spalte haben die gleiche Basis. Die in der Berechnung verwendeten Gruppen sind die beiden Zeilen. Die Gruppierung nach Spalte ergibt $xy+2y=y(x+2)$ und $3x+6=3(x+2)$, was zu demselben Produkt mit den Faktoren in umgekehrter Reihenfolge, $(y+3)(x+2)$, führt.

::struttura{linee="0,0 5,0 5,4 0,4 0,0;0,4 5,4 5,6 0,6 0,4" poligoni="5,0 8,0 8,4 5,4;5,4 8,4 8,6 5,6" riferimento=0 etichette="2.5,-0.55,y;6.5,-0.55,3;-0.65,2,x;-0.65,5,2" titolo="Das Produkt der Seitenlängen ergibt die Summe der vier Flächeninhalte"}
:::

:::esempio{titolo="Entgegengesetzte Binome"}
Zwei Polynome sind **opposites**, wenn sie die gleichen Bedingungen mit allen Zeichen geändert haben. $3x(x-2)+4(2-x)$ sind die Binomien $x-2$ und $2-x$ Gegensätze, das heißt $2-x=-(x-2)$. Die zweite Gruppe wird daher als $4(2-x)=-4(x-2)$ umgeschrieben. Nun enthält die erste Gruppe $3x$ mal $x-2$ und die zweite $-4$ mal denselben Faktor.

$$
\begin{aligned}
3x(x-2)+4(2-x)&=3x(x-2)-4(x-2)\\[6pt]
&=(x-2)(3x-4).
\end{aligned}
$$

Wenn die erste Auswahl von Gruppen unterschiedliche Faktoren hinterlässt, wird die Reihenfolge der Terme geändert. In $xy+3x+2y+6$ haben die Gruppen $xy+6$ und $3x+2y$ keinen Faktor zu beseitigen, während die Gruppen $xy+3x$ und $2y+6$ beide die binomialen $y+3$ geben.
:::

## Quadratdifferenzen und vollständige Quadrate

::::teorema{#quadrati titolo="Binomische Formeln rückwärts anwenden"}
Eine **binomische Formel** ist ein Produkt zwischen Polynomen, dessen Ergebnis eine feste Form hat. Mit Zahlen, $7^2-3^2=49-9=40$ und auch $(7-3)(7+3)=4\cdot10=40$.

Für jedes Paar Polynome $A$ und $B$ (insbesondere Zahlen oder Monome) halten die folgenden Identitäten

$$
\begin{aligned}
A^2-B^2&=(A-B)(A+B),\\[4pt]
A^2+2AB+B^2&=(A+B)^2,\\[4pt]
A^2-2AB+B^2&=(A-B)^2.
\end{aligned}
$$

Lesen Sie von links nach rechts, diese Identitäten bestimmen die linke Seite. Die Ausdrücke $A$ und $B$, die Quadrate sind die **Basen** der Quadrate.

- In der ersten Identität ist das Polynom eine **Differenz der Quadrate**. Die Basen bestimmen die beiden Faktoren $A-B$ und $A+B$, die **conjugates** genannt werden, weil sie sich nur im Zeichen zwischen den beiden Termen unterscheiden.
- In den anderen beiden Identitäten ist das Polynom ein **trinomial**, das heißt, es hat drei Terme. Zwei Terme sind die Quadrate $A^2$ und $B^2$. Das Trinom ist das Quadrat eines Binoms, wenn der mittlere Term das **Doppelprodukt** der Basen ist: mit $2AB$ ist es das Quadrat von $A+B$, mit $-2AB$ ist es das Quadrat von $A-B$.

$x^2+6x+9$ sind die Basen $x$ und $3$ und das Doppelprodukt $2\cdot x\cdot3=6x$, also $x^2+6x+9=(x+3)^2$. Genauso wie $x^2-6x+9=(x-3)^2$.

:::dimostrazione
Jedes Produkt wird durch Multiplikation jeder Bezeichnung des ersten Faktors durch jede Bezeichnung des zweiten erweitert. Die **Cross Terms** sind die Produkte von $A$ und $B$. In der ersten Identität sind die Kreuzbegriffe $AB$ und $-AB$, also ist ihre Summe Null.

$$
(A-B)(A+B)=A^2+AB-AB-B^2=A^2-B^2.
$$

Die Erweiterung $(A+B)(A+B)$ gibt die Quadrate $A^2$ und $B^2$ und zwei Kreuzbegriffe gleich $AB$.

$$
(A+B)(A+B)=A^2+AB+AB+B^2=A^2+2AB+B^2.
$$

Im Produkt $(A-B)(A-B)$ sind beide Querbegriffe $-AB$, während $(-B)(-B)=B^2$.

$$
(A-B)(A-B)=A^2-AB-AB+B^2=A^2-2AB+B^2.
$$
:::
::::

:::esempio{titolo="Differenz zweier Flächeninhalte"}
Für $A\ge B\ge0$ ist die Zahl $A^2-B^2$ der Bereich, der nach dem Entfernen eines Quadrats der Seite $B$ von einem Quadrat der Seite $A$ links ist. In der Grafik $A=6$ und $B=2$ wird das kleine Quadrat von der oberen rechten Ecke entfernt. Die verbleibende Fläche ist $36-4=32$.

Die verbleibende Region ist in zwei Rechtecke unterteilt. Der untere hat Basis $6$ und Höhe $4$, der obere hat Basis $4$ und Höhe $2$. Nach einer Vierteldrehung des oberen Stückes wird seine Höhe $4$ und seine Basis $2$. Die beiden Stücke, die nun die gleiche Höhe haben, nebeneinander zu platzieren, ergibt ein Rechteck von Höhe $6-2=4$ und Breite $6+2=8$. Die Fläche beträgt $4\cdot8=32$, das heißt $(A-B)(A+B)$.

::struttura{linee="0,0 6,0 6,6 0,6 0,0;6,4 4,4 4,6" poligoni="0,0 6,0 6,4 0,4;0,4 4,4 4,6 0,6" riferimento=0 etichette="3,-0.56,6;-0.65,2,4;5,5,2" titolo="Das kleine Quadrat liegt in der rechten oberen Ecke"}

Das gleiche Verhältnis gilt für Ausdrücke mit Buchstaben. In $9x^2-16y^2$, das erste Glied ist das Quadrat von $3x$, weil $(3x)^2=9x^2$, und der zweite ist das Quadrat von $4y$, weil $(4y)^2=16y^2$. Die Basen sind $3x$ und $4y$, also

$$
9x^2-16y^2=(3x-4y)(3x+4y).
$$
:::

:::attenzione
Ein Trinom mit zwei quadratischen Termen ist das Quadrat eines Binoms nur, wenn auch der zentrale Term der verlangte ist. $x^2-4x+9$ sind die Basen $x$ und $3$, weil $9=3^2$. Das Doppelprodukt der Basen ist $2\cdot x\cdot3=6x$, also $(x-3)^2=x^2-6x+9$, mit Mittelwert $-6x$. Das gegebene Trinom hat $-4x$ statt, also ist es anders als $(x-3)^2$.

Bei $x=3$ ist das Trinom $9-12+9=6$, das Quadrat $(3-3)^2=0$. Im Graphen sind die Kurven der beiden Ausdrücke deutlich, und über $x=3$ sind die Punkte der Höhe $0$ und $6$ markiert.

::grafico{f="(x-3)^2;x^2-4*x+9" xmin=0 xmax=5 ymin=-1 ymax=11 punti="3,0,pieno;3,6,pieno" titolo="Der andere mittlere Term verändert den Wert bei x = 3"}
:::

## Trinome mit Leitkoeffizient eins

::::teorema{#trinomio titolo="Summe und Produkt in Linearfaktoren"}
In $x^2+5x+6$ ist der **Grad** eines Terms der Exponent von $x$. Der **führende Koeffizient** ist der Koeffizient der Bezeichnung des höchsten Grades, hier $1$. Der Term $5x$ wird auch als **linear** bezeichnet. Die Zahl $6$, ohne $x$, ist der **konstante Term**. Ein **linearer Faktor** ist ein Binom ersten Grades, wie $x+2$. Ein Polynom mit Hauptfaktor $1$ wird **monic** genannt.

Multiplikation zweier schalllinearer Faktoren

$$
(x+2)(x+3)=x^2+3x+2x+6=x^2+5x+6.
$$

Der Koeffizient $5$ ist die Summe $2+3$ und der konstante Term $6$ das Produkt $2\cdot3$.

$b$, $c$, $r$, $s$ seien **reelle Zahlen**, das heißt, ganze Zahlen, Brüche oder Zahlen wie $\sqrt2$. Das Trinom $x^2+bx+c$ entspricht $(x+r)(x+s)$ genau dann, wenn

$$
\begin{cases}
r+s=b\\
rs=c
\end{cases}
$$

Die Faktorisierung des Trinoms bedeutet daher, zwei Zahlen mit Summe $b$ und Produkt $c$ zu finden. Wenn die Faktoren Integer-Koeffizienten und $c\ne0$ haben müssen, sind die beiden Zahlen Integer-Divisoren von $c$, positiv oder negativ. Die Paare von Teilen mit Produkt $c$ werden dann untersucht, und jede Summe wird berechnet.

:::dimostrazione
Die Erweiterung der beiden Binomien gibt

$$
(x+r)(x+s)=x^2+sx+rx+rs=x^2+(r+s)x+rs.
$$

Der Koeffizient von $x$ ergibt sich aus den beiden Querbegriffen $sx$ und $rx$. Der konstante Term ist das einzige Produkt $rs$. Zwei Polynome sind für jeden Wert von $x$ nur dann gleich, wenn sie die gleichen Koeffizienten haben. Wenn $x^2+bx+c$ $(x+r)(x+s)$ entspricht, dann $b=r+s$ und $c=rs$. Umgekehrt, wenn $r+s=b$ und $rs=c$, die oben geschriebene Erweiterung ist genau $x^2+bx+c$.
:::
::::

:::osservazione
Die Vorzeichen $b$ und $c$ zeigen die Vorzeichen der beiden Zahlen.

- Wenn $c>0$, die beiden Zahlen haben das gleiche Vorzeichen, weil ihr Produkt positiv ist. Wenn $b>0$ sie beide positiv sind: in $x^2+5x+6$ sind sie $2$ und $3$. Wenn $b<0$ sie beide negativ sind: in $x^2-12x+11$ sind sie $-1$ und $-11$.
- Wenn $c<0$, die beiden Zahlen haben entgegengesetzte Vorzeichen. Die Summe $b$ hat dann das Vorzeichen der Zahl mit dem größeren Betrag: in $x^2-5x-14$ sind die Zahlen $2$ und $-7$, und die Summe $-5$ ist negativ wie $-7$.
- Wenn $c=0$, eine der beiden Zahlen Null und die andere $b$ ist. Das Trinom reduziert sich auf $x^2+bx$, und das Herausnehmen des gemeinsamen Faktors ergibt $x(x+b)$. Zum Beispiel $x^2+5x=x(x+5)$.
:::

:::esempio{titolo="Teilerpaare und Wahl des Vorzeichens"}
In $x^2-5x-14$ müssen die beiden Ganzzahl das Produkt $-14$ und die Summe $-5$ haben. Das Produkt ist negativ, so dass die beiden Zahlen gegenüberliegenden Zeichen haben. Die Summe ist negativ, also ist die Zahl mit dem größeren Betrag die negative. Die positiven Divisoren von $14$ sind $1$, $2$, $7$ und $14$, und es gibt zwei Paare zu untersuchen.

| Paar | Summe | Produkt |
|---|---:|---:|
| $1,-14$ | $-13$ | $-14$ |
| $2,-7$ | $-5$ | $-14$ |

Das Paar mit Summe $-5$ ist $2,-7$, also

$$
x^2-5x-14=(x+2)(x-7).
$$

Ein **zero** eines Polynoms ist ein Wert von $x$, so dass das Polynom Null ist. Die erweiterte Form $x^2-5x-14$ zeigt den Koeffizienten $-5$ des linearen Terms. Die Faktorform zeigt die Nullstellen: Der Faktor $x+2$ ist gleich Null bei $x=-2$ und der Faktor $x-7$ bei $x=7$.

Der Graph eines Polynoms zweiter Stufe ist eine Kurve, die als **Parabola** bezeichnet wird. Im Diagramm trifft die Parabel auf die $x$-Achse bei den beiden Nullstellen.

::grafico{f="(x+2)*(x-7)" xmin=-4 xmax=9 ymin=-24 ymax=24 punti="-2,0,pieno;7,0,pieno" titolo="Die beiden Faktoren zeigen, wo die Parabel die x-Achse schneidet"}
:::

:::attenzione
Die Paare der Teiler sind endlich in der Zahl, so dass alle von ihnen untersucht werden. Wenn keine die erforderliche Summe hat, hat das Trinom keine linearen Faktoren mit Integer-Koeffizienten. In $x^2+x+6$, das Produkt $6$ und die Summe $1$ sind positiv, so dass die beiden Zahlen wären beide positiv. Die einzigen Paare sind $1,6$ und $2,3$, mit Summen $7$ und $5$. Keine Summe ist $1$, also kann $x^2+x+6$ nicht in Faktoren mit Integerkoeffizienten eingerechnet werden.
:::

:::osservazione
Im Trinom $x^2+bx+c$ mit $b=0$ fehlt der lineare Term.

- Wenn $b=0$ und $c>0$, kein Paar von Ganzzahl erfüllt die beiden Bedingungen, weil zwei Ganzzahl mit einem positiven Produkt sind nicht Null und haben das gleiche Vorzeichen, so dass ihre Summe ist nicht Null. Ein Beispiel ist $x^2+4$.
- Wenn $b=0$ und $c<0$ die beiden Zahlen die Summe Null haben, sind sie also Gegensätze, das heißt, der Form $k$ und $-k$. Ihr Produkt ist $-k^2=c$, also muss $-c$ das Quadrat einer Ganzzahl sein. $x^2-49$ haben wir $-c=49=7^2$, die Basen sind $x$ und $7$ und $x^2-49=(x-7)(x+7)$.

Die Zahl $\sqrt2$ ist die positive reelle Zahl, deren Quadrat $2$ ist und sie ist weder eine ganze noch einen Bruch. In $x^2-2$ ist die Zahl $2$ nicht das Quadrat einer Ganzzahl, aber wenn reale Koeffizienten erlaubt sind, erhalten wir $x^2-2=(x-\sqrt2)(x+\sqrt2)$. Aus diesem Grund wird eine Übungszustände, in denen die Koeffizienten der Faktoren, das heißt, zwischen den ganzen Zahlen oder unter den reellen Zahlen, gesucht werden.
:::

## Trinome mit Leitkoeffizient ungleich eins

::::teorema{#trinomio-generale titolo="Das lineare Glied zerlegen"}
$a$, $b$, $c$ sind mit $a\ne0$ Ganzzahl. Um $ax^2+bx+c$ in zwei lineare Faktoren mit Integer-Koeffizienten zu faktorisieren, sucht man nach zwei Integer $m$ und $n$, so dass

$$
\begin{cases}
m+n=b\\
mn=ac
\end{cases}
$$

Das erforderliche Produkt ist $ac$, das heißt, der Leitkoeffizient mal der konstante Term. Sobald ein Paar gefunden wird, wird der Erst-Grad-Term als Summe aus zwei Termen, $bx=mx+nx$ geschrieben und die vier erhaltenen Terme werden durch Gruppierung berücksichtigt.

:::dimostrazione
Eine Trennung liefert immer ein Paar $m$, $n$. Die Erweiterung eines Produkts aus zwei linearen Faktoren mit Integer-Koeffizienten ergibt tatsächlich, dass

$$
(ux+v)(wx+z)=uw\,x^2+(uz+vw)x+vz.
$$

Vergleicht man die Koeffizienten mit denen von $ax^2+bx+c$, ergibt sich $a=uw$, $b=uz+vw$ und $c=vz$. Die Zahlen $m=uz$ und $n=vw$ haben Summe $b$ und Produkt $uz\cdot vw=uw\cdot vz=ac$.

Umgekehrt ergibt ein Paar $m$, $n$ mit $m+n=b$ und $mn=ac$ eine Faktorisierung. Jeder Schritt wird auf dem Fall $2x^2+7x+3$, mit $m=6$ und $n=1$ verfolgt.

1. $d$ sei die GCD von $|a|$ und $|m|$, wobei die Balken den Betrag bezeichnen. Schreiben Sie $a=d\,a_1$ und $m=d\,m_1$. Die Ganzzahl $a_1$ und $m_1$ sind **coprime**, das heißt, ihre GCD ist $1$, weil die gemeinsamen Divisierer bereits in $d$ enthalten sind. Im numerischen Fall $d=2$, $a_1=1$ und $m_1=3$.
2. Aus $mn=ac$ folgt $d\,m_1n=d\,a_1c$. Die Division beider Mitglieder durch $d$ erhalten Sie $m_1n=a_1c$.
3. Die ganze $a_1$ teilt das Produkt $m_1n$ und ist coprime auf $m_1$. Eine ganze Zahl, die ein Produkt teilt und zu einem der beiden Faktoren coprime ist, teilt den anderen Faktor, so dass $a_1$ teilt $n$. Schreiben Sie $n=a_1e$, mit $e$ eine ganze Zahl. Im numerischen Fall $1=1\cdot e$, also $e=1$.
4. $n=a_1e$ in Schritt 2 zu ersetzen, ergibt $m_1a_1e=a_1c$. Durch die Teilung durch $a_1$ erhalten Sie $c=m_1e$.
5. Das Trinom mit seinem First-Grade-Termin-Split wird dann geschrieben:

$$
\begin{aligned}
ax^2+mx+nx+c&=d\,a_1x^2+d\,m_1x+a_1e\,x+m_1e\\[6pt]
&=dx(a_1x+m_1)+e(a_1x+m_1)\\[6pt]
&=(dx+e)(a_1x+m_1).
\end{aligned}
$$

Im numerischen Fall sind die beiden Gruppen $2x(x+3)$ und $1\cdot(x+3)$.
:::
::::

:::esempio{titolo="Das Zahlenpaar für den linearen Koeffizienten"}
Für $2x^2+7x+3$ ist das Produkt $ac$ $2\cdot3=6$ und die erforderliche Summe $7$. Die Paare der positiven Ganzzahl mit Produkt $6$ sind $1,6$ und $2,3$, mit Summen $7$ und $5$. $7x$ wird also als $6x+x$ geschrieben und $2x$ wird aus den ersten beiden Termen herausgenommen.

$$
\begin{aligned}
2x^2+7x+3&=2x^2+6x+x+3\\[6pt]
&=2x(x+3)+(x+3)\\[6pt]
&=(2x+1)(x+3).
\end{aligned}
$$

In der zweiten Gruppe ist der Faktor $1$ herausgenommen, weil $x+3=1\cdot(x+3)$. Als Kontrolle sind die Querkonditionen $(2x+1)(x+3)$ $2x\cdot3=6x$ und $1\cdot x=x$ mit Summe $7x$.

Der Faktor $x+3$ entspricht bei $x=-3$ Null. Der Faktor $2x+1$ ist gleich Null, wenn $2x=-1$, das heißt bei $x=-\dfrac12$. Dieser Nullpunkt ist ein Bruch, weil der Koeffizient $x$ im Faktor $2$ ist. Die Grafik entspricht an diesen beiden Punkten der $x$-Achse.

::grafico{f="(2*x+1)*(x+3)" xmin=-4 xmax=1 ymin=-4 ymax=12 punti="-3,0,pieno;-0.5,0,pieno" titolo="Eine ganzzahlige und eine gebrochene Nullstelle desselben dreigliedrigen Terms"}
:::

:::esempio{titolo="Vorüberlegung bei negativem Leitkoeffizienten"}
In $-4x^2+5x+6$ ist der Leitkoeffizient negativ. Der Faktor $-1$ wird herausgenommen, d.h. das Vorzeichen jedes Terms wird geändert und ein Minuszeichen wird vor: $-4x^2+5x+6=-(4x^2-5x-6)$ geschrieben. Im Trinom $4x^2-5x-6$ ist das Produkt des Leitkoeffizienten und des konstanten Terms $4\cdot(-6)=-24$ und die erforderliche Summe $-5$. Die Nummern $-8$ und $3$ haben Produkt $-24$ und Summe $-5$, also $-5x=-8x+3x$.

$$
\begin{aligned}
-4x^2+5x+6&=-(4x^2-8x+3x-6)\\[6pt]
&=-\bigl(4x(x-2)+3(x-2)\bigr)\\[6pt]
&=-(4x+3)(x-2).
\end{aligned}
$$

Das am Anfang herausgenommene Minuszeichen vervielfacht das gesamte Produkt, so dass es im Ergebnis bleibt. Bei $x=0$ ergibt sich ein Ergebnis von $-(0+3)(0-2)=-3\cdot(-2)=6$, das mit der konstanten Bezeichnung des ursprünglichen Trinoms übereinstimmt. Der höchste Grad im Ergebnis ist $-(4x\cdot x)=-4x^2$, mit dem negativen Zeichen des ursprünglichen Trinom.
:::

## Faktorisieren in mehreren Schritten

:::esempio{#completa titolo="Das Monom ausklammern und den Restfaktor untersuchen"}
Die Faktorisierung eines Polynoms *vollständig* bedeutet, dass es so lange weitergeht, bis kein Faktor mehr berücksichtigt werden kann. In $3x^3-3x$ wird das gemeinsame Monom $3x$ zuerst herausgenommen. Der Restfaktor, $x^2-1$, hat zwei Terme, die durch ein Minuszeichen getrennt sind, und die Zahl $1$ ist ein Quadrat, weil $1=1^2$. Es ist daher ein Unterschied der Quadrate mit den Basen $x$ und $1$.

$$
\begin{aligned}
3x^3-3x&=3x(x^2-1)\\[6pt]
&=3x(x-1)(x+1).
\end{aligned}
$$

Der Faktor $3x$, der im ersten Schritt herausgenommen wurde, bleibt auch im zweiten Schritt geschrieben, während $x^2-1$ berücksichtigt wird. Die drei Nullen stammen aus drei verschiedenen Faktoren: Der Faktor $3x$ entspricht bei $x=0$, der Faktor $x-1$ bei $x=1$ und der Faktor $x+1$ bei $x=-1$. Die Grafik entspricht an diesen drei Punkten der $x$-Achse.

::grafico{f="3*x^3-3*x" xmin=-1.7 xmax=1.7 ymin=-10 ymax=10 punti="-1,0,pieno;0,0,pieno;1,0,pieno" titolo="Der ausgeklammerte Faktor liefert die Nullstelle im Ursprung"}
:::

:::osservazione
In $x^4-16$ ist das erste Glied das Quadrat von $x^2$, weil $(x^2)^2=x^4$ und der zweite das Quadrat von $4$. Nach dem ersten Schritt ist der Faktor $x^2-4$ noch ein Unterschied von Quadraten, mit Basen $x$ und $2$.

$$
\begin{aligned}
x^4-16&=(x^2-4)(x^2+4)\\[6pt]
&=(x-2)(x+2)(x^2+4).
\end{aligned}
$$

Das Quadrat einer reellen Zahl ist größer oder gleich Null, also $x^2+4\ge4$ für jede reale $x$. Ein linearer Faktor mit realen Koeffizienten wie $x-k$ ist null für $x=k$ und würde somit eine reale Null ergeben. Da $x^2+4$ keine echten Nullen hat, hat es auch keine linearen Faktoren mit realen Koeffizienten.

Die gleiche Prüfung gilt für ein Trinom mit einem Erst-Grad-Term nach dem Schreiben es als Quadrat eines Binom plus einer Zahl. Diese Operation wird **Vervollständigung des Quadrats** genannt. $x^2-8x+20$ ist die Bezeichnung $-8x$ das Doppelprodukt von $x$ und $-4$ und $(x-4)^2=x^2-8x+16$. Da $20=16+4$, es ist $x^2-8x+20=(x-4)^2+4$. Das Trinom ist also immer mindestens $4$, also hat es keine realen Nullen und keine linearen Faktoren mit realen Koeffizienten.

Das Polynom $x^4-5x^2+4$ enthält auch das Quadrat von $x^2$. Die Einstellung $u=x^2$ gibt dem Trinom $u^2-5u+4=(u-1)(u-4)$. Zurück zu $x$, haben wir $x^4-5x^2+4=(x^2-1)(x^2-4)=(x-1)(x+1)(x-2)(x+2)$.

Wenn eine Faktorisierung endet, hängt daher von der Menge, in der die Koeffizienten gesucht werden, und vom Grad der übrigen Faktoren ab.
:::

## Nullstellen und Vorzeichen von Produkten

::::teorema{#zeri titolo="Nullproduktregel und mehrfache Faktoren"}
Ein Polynom * löscht sich* in einer Zahl, wenn die Zahl null wert ist. Betrachten Sie ein Produkt von Polynomen mit realen Koeffizienten, die bei reellen Werten von $x$ bewertet werden. Bei **Satz vom Nullprodukt** ist eine Null des Produkts eine Null von mindestens einem Faktor, und jede Null eines Faktors ist eine Null des Produkts. Die Nullstellen von $(x+11)(x-1)$ sind daher $-11$ und $1$.

Ein **Interval** ist eine Dehnung der Zahlengerade, wie die zwischen zwei Nullen. Das Vorzeichen des Produkts in einem Intervall wird durch die Zeichen aller Faktoren durch die **-Regel der Zeichen** erhalten: das Produkt ist negativ, wenn die Anzahl der negativen Faktoren seltsam ist, und ansonsten positiv.

Ein Faktor ist *wiederholt*, wenn er mehrmals erscheint, wie $x-1$ in $(x-1)^2$. Ein hoher Faktor für einen gleichnamigen Exponent ist sowohl links als auch rechts von seiner Null, also bleibt das Produkt bei der Null. Eine Null, die aus einem Faktor kommt, der einmal vorhanden ist, wird als **Zero einfach** bezeichnet.

:::dimostrazione
Wenn ein Faktor Null ist, ist das Produkt gleich Null, wie in $3\cdot0=0$. Wenn alle Faktoren ungleich Null sind, ist ihr Produkt auch ungleich Null.

Ein linearer Faktor $x-k$ ist negativ für $x<k$ und positiv für $x>k$, also ändert er nur das Zeichen in seiner Null $k$. Zwischen zwei aufeinander folgenden Nullstellen des Produkts, jeder lineare Faktor hält das gleiche Vorzeichen und, durch die Regel der Zeichen, so wie das Produkt.

Ein hoher Faktor für einen gleich hohen Exponent ist das Produkt einer gleichen Anzahl von gleichen Faktoren, so dass außerhalb der eigenen Null ist positiv für die Regel der Zeichen.
:::
::::

:::esempio{titolo="Je eine Nullstelle mit und ohne Vorzeichenwechsel"}
Eine Null eines Polynoms wird auch als **Radide** bezeichnet. Für $P(x)=(x-1)^2(x+2)$ sind die Nullstellen $1$, vom Faktor $(x-1)^2$ und $-2$, vom Faktor $x+2$. Die beiden Nullstellen teilen die Zahlengerade in drei Intervalle auf. Die Tabelle gibt das Vorzeichen der beiden Faktoren und des Produkts auf jedem Intervall.

| Bereich | $(x-1)^2$ | $x+2$ | $P(x)$ |
|---|---:|---:|---:|
| $x<-2$ | $+$ | $-$ | $-$ |
| $-2<x<1$ | $+$ | $+$ | $+$ |
| $x>1$ | $+$ | $+$ | $+$ |

Links von $-2$ ist der lineare Faktor $x+2$ negativ und rechts ist positiv, so dass das Produkt das Zeichen in $-2$ ändert. Links und rechts von $1$ sind beide Faktoren positiv, so bleibt das Produkt positiv. In der Grafik kreuzt die Kurve daher die Achse $x$ in $-2$ und in $1$ berührt sie die Achse, wobei sie darüber bleibt.

::grafico{f="(x-1)^2*(x+2)" xmin=-3 xmax=2.4 ymin=-17 ymax=12 punti="-2,0,pieno;1,0,pieno" titolo="Das Produkt wechselt sein Vorzeichen nur an der einfachen Nullstelle"}
:::

## ggT und kgV von Monomen

::::teorema{#mcd-mcm titolo="Koeffizienten und Exponenten vergleichen"}
Mit Zahlen ist der größte gemeinsame Divisor (GCD) von $12$ und $18$ $6$, die größte Ganzzahl, die beide teilt. Das **minimum mehrere (kgV)** von $12$ und $18$ ist $36$, das kleinste positive Ganzen, das ist mehrfach von beiden.

Die gleichen Terme gelten für zwei Monome mit positiven Integer-Koeffizienten.

- Das **ggT der beiden Monome** hat als Koeffizienten die ggT der Koeffizienten und, für jeden Buchstaben, die kleinste Exponent zwischen den beiden.
- Das **kgV der beiden Monome** hat als Koeffizienten das kgV der Koeffizienten und für jeden Buchstaben den größten der beiden.

Ein Brief, der in einem Monom fehlt, zählt mit Nullexponent. Für $4x$ und $6xz$ beträgt die GCD $2x$ und die LCM $12xz$.

:::dimostrazione
Ein gemeinsamer Teiler hat einen Koeffizienten, der beide Koeffizienten und für jeden Buchstaben einen Exponent, der kleiner oder gleich den beiden angegebenen Exponenten ist, teilt. Die GCD der Koeffizienten und die kleineren Exponenten sind die größten Werte, die diese Bedingungen erfüllen.

Ein häufiges Vielfaches hat einen Mehrfachfaktor von beiden Koeffizienten und für jeden Buchstaben einen Exponent, der größer oder gleich beiden Daten ist. Die LCM der Koeffizienten und die größeren Exponenten sind die kleinsten Werte, die diese Bedingungen erfüllen.
:::
::::

:::esempio{titolo="Warum Minimum und Maximum verwendet werden"}
Betrachten wir $12x^3y^2$ und $18x^2y^4$. In einem gemeinsamen Divisierer erscheint der Buchstabe $x$ höchstens der zweiten Macht, weil das zweite Monom nur $x^2$ enthält. In einem gemeinsamen Vielfachen erscheint der Buchstabe $y$ zumindest der vierten Macht, weil das zweite Monom $y^4$ enthält. Der vollständige Vergleich ergibt

$$
\begin{aligned}
\operatorname{MCD}(12x^3y^2,18x^2y^4)&=6x^2y^2,\\[4pt]
\operatorname{mcm}(12x^3y^2,18x^2y^4)&=36x^3y^4.
\end{aligned}
$$

Die beiden Monoms von der GCD zu trennen, gibt die Quotienten $2x$ und $3y^2$, weil $12x^3y^2=6x^2y^2\cdot2x$ und $18x^2y^4=6x^2y^2\cdot3y^2$. Die gefundene GCD ist daher ein Faktor beider Monoms. Das LCM wird durch Multiplikation des ersten Monoms mit $3y^2$ oder des zweiten mit $2x$, weil $12x^3y^2\cdot3y^2=36x^3y^4$ und $18x^2y^4\cdot2x=36x^3y^4$ gewonnen.

Der gleiche Vergleich wird verwendet, um den gemeinsamen Nenner von zwei rationalen Ausdrücken, das heißt, Brüche mit Polynomen im Zähler und Nenner zu wählen.
:::

:::osservazione{titolo="Das kgV aus Produkt und ggT bestimmen"}
Eine erste Zahl ist ein Ganzer, der größer ist als $1$, der nur durch $1$ und sich selbst teilbar ist. Die **prime-Faktoren** einer Ganzzahl sind die Primzahlen, die sie teilen, wie $2$ und $3$ in $12=2^2\cdot3$ und $18=2\cdot3^2$. Für jeden Primfaktor der Koeffizienten und für jeden Buchstaben gibt der kleinere Exponent, der dem größeren hinzugefügt wird, die Summe der beiden ursprünglichen Exponenten an. Im Produkt von zwei Potenzen mit der gleichen Basis, werden die Exponenten hinzugefügt. Somit für zwei Monome $M$ und $N$ mit positiven Ganzzahlkoeffizienten,

$$
\operatorname{MCD}(M,N)\cdot\operatorname{mcm}(M,N)=MN.
$$

Diese Identität gibt dem LCM, wenn das Produkt und die GCD bekannt sind. Wenn das Produkt $60x^5y^3$ und die GCD $2x^2y$ ist, werden die Koeffizienten geteilt und die Exponenten jedes Buchstabens subtrahiert:

$$
\operatorname{mcm}(M,N)=\frac{60x^5y^3}{2x^2y}=30x^{5-2}y^{3-1}=30x^3y^2.
$$

Die Identität gilt auch, wenn ein Buchstabe nur in einem der beiden Monoms erscheint. In diesem Fall ist sein kleinerer Exponent Null und der größere Exponent, mit dem der Buchstabe erscheint, also geht die gesamte Macht an die LCM.
:::

## Überprüfung einer Faktorisierung

:::osservazione{#controlli titolo="Alle Koeffizienten überprüfen"}
**Erweiterung** ein Produkt bedeutet, die Multiplikationen durchzuführen und die Terme mit der gleichen Potenz von $x$ hinzuzufügen. Eine Disjunktion ist korrekt, wenn die Produktentwicklung die gleichen Koeffizienten wie die gegebene Polynom hat. Der Leitkoeffizient, die Zwischenbegriffe und der konstante Term werden verglichen. Zum Beispiel,

$$
(2x-1)(x+4)=2x^2+8x-x-4=2x^2+7x-4.
$$

Der Leitwert ist $2$, der lineare Term $8x-x=7x$ und der konstante Term $-4$. Das Produkt $(2x-1)(x+4)$ ist daher eine Faktorisierung von $2x^2+7x-4$.
:::

:::attenzione
Eine Nummer für $x$ zu ersetzen, ist eine Teilprüfung. Wenn die beiden Ausdrücke unterschiedliche Werte angeben, enthält die Faktorisierung einen Fehler. Wenn sie den gleichen Wert für eine oder zwei Zahlen angeben, muss die Erweiterung noch verglichen werden.

Die Ausdrücke $x^2-1$ und $x-1$ entsprechen $-1$ bei $x=0$ und beide gleich Null bei $x=1$. Bei $x=2$ sind sie $3$ und $1$. Die ersten beiden Kontrollen reichten daher nicht aus, um zu folgern, dass die Ausdrücke für alle $x$ gleich sind. Im Diagramm teilen sich die beiden Kurven die Punkte über $x=0$ und $x=1$ und haben unterschiedliche Höhen über $x=2$.

::grafico{f="x^2-1;x-1" xmin=-1.5 xmax=3 ymin=-3 ymax=8 punti="0,-1,pieno;1,0,pieno;2,3,pieno;2,1,pieno" titolo="Zwei gemeinsame Punkte und unterschiedliche Werte bei x = 2"}
:::
