---
titolo: "Bruchterme"
sommario: "Definitionsbereich, Vereinfachen und Rechnen mit Polynomquotienten, mit Beispielen zu Vorzeichen und ausgeschlossenen Werten."
---

## Bedingungen für die Definitionsmenge

:::definizione{#dominio titolo="Definitionsmenge eines Bruchterms"}
Ein **Polynom** in $x$ ist eine Summe von Termen. Jeder Term besteht aus einer Zahl, die mit einer Potenz von $x$ multipliziert wird. Beispiele für Polynome sind $x+1$, $x^2-4$ und die Zahl $3$. Ein **Bruchterm** hat ein Polynom im Zähler, also über dem Bruchstrich, und ein Polynom im Nenner, also unter dem Bruchstrich. Ein Beispiel ist $\dfrac{x+1}{x-3}$.

Wenn eine Zahl anstelle von $x$ geschrieben wird, werden der Zähler und der Nenner zwei Zahlen und der Bruch gleicht ihrem **Quotient**, d.h. dem Ergebnis der Teilung der ersten durch die zweite. Für $x=5$ entspricht der Bruch $\dfrac{x+1}{x-3}$ $\dfrac62=3$.

Die Division nach Null hat kein Ergebnis, da keine Zahl mit $0$ multipliziert eine Zahl ergibt, die sich von $0$ unterscheidet. Für $x=3$ entspricht der Nenner $3-3=0$, d.h. er **verlässt**, so dass der Quotient nicht existiert. Es wird gesagt, dass in $x=3$ der Bruch * nicht definiert ist*, oder dass er *undefiniert* ist und dass $3$ ein ausgeschlossener Wert ist.

Die **Definitionsbedingung** eines algebraischen Bruchs ist die Forderung, dass der Nenner von Null abweicht. Für $\dfrac{x+1}{x-3}$ beträgt die Beschränkung $x\ne3$, wobei das Symbol $\ne$ "nicht gleich" steht. Die **Definitionsmenge** ist die Zahl, die die Beschränkung erfüllt, d.h. die zulässigen Werte von $x$.

Mit Buchstaben bezeichnen $P(x)$ und $Q(x)$ die Werte von zwei Polynomen $P$ und $Q$ bei der Zahl $x$. Das Polynom $Q$ unterscheidet sich von dem Nullpolynom, das für jeden $x$ gleich Null ist. Die Definitionsmenge von $\dfrac{P(x)}{Q(x)}$ ist die
$$
D=\{x\in\mathbb R:Q(x)\ne0\}.
$$
Das Symbol $\mathbb R$ bezeichnet den Satz von **reellen Zahlen**, d.h. alle Zahlen auf der Zahlenzeile (Integer, Brüche, Dezimalzahlen). Das Symbol $\in$ wird als "zugehörig" bezeichnet.

Die Beschränkung betrifft nur den Nenner. Für $\dfrac{x+1}{x-3}$ ist der Wert $x=-1$ zulässig, da der Nenner $-1-3=-4$ entspricht. An diesem Punkt ist der Zähler $-1+1=0$ und der Bruch $\dfrac{0}{-4}=0$. Die gleiche Regel gilt, wenn der Nenner $x^2$ oder höhere Potenzen von $x$ enthält.
:::

:::esempio{titolo="Nenner mit zwei, einer oder keiner reellen Nullstelle"}
Ein **zero** eines Polynoms, auch **rodice** genannt, ist ein Wert von $x$, bei dem das Polynom null ist. Die ausgeschlossenen Werte einer algebraischen Bruch sind daher die Nullstellen des Nenners. Um sie zu finden, ist der Nenner **faktor**, das heißt, als Produkt geschrieben. Die Terme eines Produkts werden **Faktoren** genannt.

Der Nenner $x^2-4$ ist ein Unterschied von Quadraten und Faktoren als $(x-2)(x+2)$. Ein Produkt von zwei Zahlen ist null, wenn mindestens einer der Faktoren Null ist. Der Faktor $x-2$ entspricht für $x=2$ Null und der Faktor $x+2$ für $x=-2$ Null. Die Werte $2$ und $-2$ sind daher ausgeschlossen.

Der Nenner $(x-2)^2$ ist das Produkt $(x-2)(x-2)$. Die beiden Faktoren sind gleich und beide verschwinden für $x=2$, so dass der einzige ausgeschlossene Wert $2$ ist.

Das Quadrat einer reellen Zahl ist größer oder gleich Null, also $x^2+1\ge 1$ für jede reelle Zahl. Der Nenner $x^2+1$ ist somit für jeden $x$ von Null verschieden und kein Wert ausgeschlossen.

| Name | Real Nullen | Definitionsmenge |
|---|---|---|
| $x^2-4$ | $-2,\ 2$ | $\mathbb R\setminus\{-2,2\}$ |
| $(x-2)^2$ | $2$ | $\mathbb R\setminus\{2\}$ |
| $x^2+1$ | Keine | $\mathbb R$ |

Die Notation $\mathbb R\setminus\{-2,2\}$ wird mit "alle reellen Zahlen außer $-2$ und $2$" bezeichnet. Auf dem Graphen von $x^2+1$ hat der niedrigste Punkt der Kurve die Höhe $1$, so dass die Kurve über der horizontalen Achse bleibt.

::grafico{f="x^2+1" xmin=-3 xmax=3 ymin=-1 ymax=7 titolo="Der kleinste Wert von x² + 1 ist 1. Der Nenner bleibt daher positiv"}
:::

:::osservazione{titolo="Für jeden Ausgangsterm eine Bedingung aufstellen"}
Die Summe $\dfrac1{x-2}+\dfrac1{x+2}$ hat zwei Nenner. Die erste verschwindet für $x=2$ und die zweite für $x=-2$. Die Summe existiert, wenn beide Brüche existieren, so dass die beiden Einschränkungen zusammenhalten:
$$
\begin{cases}
x\ne2\\
x\ne-2
\end{cases}
$$
Die Einschränkungen werden aus dem ursprünglichen Ausdruck gelesen, einer für jeden Nenner, vor jeder Berechnung. Wird während der Berechnung ein Faktor des Nenners storniert, bleibt der Wert, bei dem er verschwindet, ausgeschlossen, da sich dann der ursprüngliche Ausdruck durch Null teilen würde.
:::

:::esempio{titolo="Ein Koeffizient, der null werden kann"}
Im Bruch $\dfrac{x+1}{(a-1)x+3}$ erscheint zusätzlich zu $x$ Buchstabe $a$. Es ist ein **Parameter**, das heißt ein Buchstabe, der für eine feste Zahl steht, deren Wert nicht angegeben ist. Der **Koeffizient** von $x$ ist die Zahl, die $x$ multipliziert, also hier ist es $a-1$.

Für $a=1$ ergibt sich ein Koeffizient von $1-1=0$. Der Term in $x$ verschwindet und der Nenner ist die Zahl $3$, die sich von Null unterscheidet. Die Definitionsmenge ist daher $\mathbb R$.

Für $a\ne1$ wird der Wert $x$, bei dem der Nenner verschwindet, durch die Lösung der **Gleichung** $(a-1)x+3=0$, d.h. der Gleichheit, die fragt, wann der Nenner Null entspricht, gefunden. Die **Seiten** einer Gleichheit sind die beiden Ausdrücke links und rechts des gleichen Vorzeichens. Die Zahl $3$ wird von beiden Seiten subtrahiert, und dann werden beide Seiten durch $a-1$ geteilt, was sich von Null unterscheidet.
$$
\begin{aligned}
(a-1)x+3&=0\\[6pt]
(a-1)x&=-3\\[6pt]
x&=-\frac{3}{a-1}.
\end{aligned}
$$
Dies ist der einzige zu ausschließende Wert. Für $a=4$ ist der Nenner beispielsweise $3x+3$ und der ausgeschlossene Wert $x=-\dfrac33=-1$. Bei $x=-1$ verschwindet auch der Zähler $x+1$. Der Wert $-1$ bleibt ausgeschlossen, da die Einschränkung der Definitionsmenge nur vom Nenner abhängt.

Der Fall $a=1$ wird separat behandelt, da die Formel für den ausgeschlossenen Wert eine Teilung durch $a-1$ enthält und für $a=1$ eine Teilung durch Null wäre.
:::

## Vereinfachung und Gleichheit auf der ursprünglichen Definitionsmenge

::::teorema{#semplificare titolo="Einen gemeinsamen Faktor kürzen"}
Ein numerischer Bruch wird vereinfacht, indem man Zähler und Nenner durch einen gemeinsamen Faktor teilt:
$$
\frac{6}{10}=\frac{3\cdot2}{5\cdot2}=\frac35.
$$
Die Regel ist die gleiche für Polynome. $A$, $B$ und $C$ sollen drei Polynome sein. Der Quotient $\dfrac{A(x)C(x)}{B(x)C(x)}$ entspricht $\dfrac{A(x)}{B(x)}$ an den Punkten $B(x)\ne0$ und $C(x)\ne0$.

Beide Einschränkungen werden übernommen, wenn der Ausdruck neu geschrieben wird. Die Beschränkung $C(x)\ne0$ kann nicht mehr aus dem vereinfachten Bruch gelesen werden, so dass sie neben dem Ergebnis geschrieben wird.

**Reduzieren** eine algebraische Bruch bedeutet, es zu vereinfachen, bis der Zähler und der Nenner keine gemeinsamen Faktoren mehr haben. Der resultierende Bruch wird als *in den niedrigsten Termen* bezeichnet.

:::dimostrazione
Fixieren Sie einen Wert von $x$ in der Definitionsmenge. Die Werte $A(x)$, $B(x)$ und $C(x)$ sind drei Zahlen, und $C(x)$ ist von Null verschieden. Durch die Invarianzeigenschaft der Teilung ändert sich ein Quotient nicht, wenn Dividende und Divisierer durch dieselbe ungleiche Zahl geteilt werden. Sowohl der Zähler als auch der Nenner sind daher durch $C(x)$ geteilt. Das lässt $A(x)$ im Zähler und $B(x)$ im Nenner.
:::
::::

:::esempio{titolo="Eine lineare Formel mit einem ausgeschlossenen Punkt"}
Der Bruch $\dfrac{x^2-9}{x-3}$ hat die Einschränkung der Definitionsmenge $x\ne3$. Der Zähler $x^2-9$ ist ein Unterschied von Quadraten, weil $9=3^2$ und kann als $(x-3)(x+3)$ geschrieben werden. Daher
$$
\begin{aligned}
\frac{x^2-9}{x-3}&=\frac{(x-3)(x+3)}{x-3}\\[6pt]
&=x+3 \qquad (x\ne3).
\end{aligned}
$$
Das Polynom $x+3$ ist **linear**, das heißt, von Grad eins, und sein Graph ist die Gerade $y=x+3$. In einem Diagramm ist der**Ascrissa**eines Punktes seine horizontale Koordinierung $x$ und der**ordinate** seine vertikale Koordinierung $y$. Alle Punkte der Linie gehören zum Diagramm des Bruchs, außer dem mit horizontaler Koordinaten $3$. Seine vertikale Koordinaten auf der Linie wäre $3+3=6$, so dass ein offener Kreis, der einen ausgeschlossenen Punkt markiert, wird bei $(3,6)$ gezeichnet.

Die Formel $x+3$ ist nützlich für die Berechnung der Werte: bei $x=4$ ergibt sie $4+3=7$. Es wird nur für die Werte in der ursprünglichen Definitionsmenge, d.h. für $x\ne3$ verwendet.

::grafico{f="x+3" xmin=-4 xmax=7 ymin=-2 ymax=11 punti="3,6,vuoto" titolo="Der offene Kreis zeigt, dass der Punkt (3, 6) ausgeschlossen ist"}
:::

:::attenzione{titolo="Nur Faktoren lassen sich kürzen"}
Ein **addate** ist eine Bezeichnung einer Summe, während ein Faktor eine Bezeichnung eines Produkts ist. In der $\dfrac{x+3}{x}$-Bruch, definiert durch $x\ne0$, ist der Zähler die Summe $x+3$. Der Buchstabe $x$ ist ein Term des Zählers und ist nicht einer seiner Faktoren. Jeder Term wird daher durch $x$ geteilt:
$$
\frac{x+3}{x}=\frac xx+\frac3x=1+\frac3x.
$$
Bei $x=2$ ergibt sich $\dfrac{2+3}{2}=\dfrac52$, und $1+\dfrac32$ ergibt $\dfrac52$. Die Kündigung nur des Terms $x$ im Zähler gegen die $x$ im Nenner würde $3$ verlassen, was sich von $\dfrac52$ unterscheidet. Die numerische Prüfung unterscheidet somit die gültige Transformation von der Löschung eines Terms.
:::

:::esempio{titolo="Ein gekürzter und ein verbleibender Faktor"}
Im Bruch $\dfrac{(x+4)(x-1)}{(x+4)(x+2)}$ verschwindet der Nenner für $x=-4$ und für $x=-2$, so dass der Bereich $-4$ und $-2$ ausschließt. Bei zulässigen Werten ergibt die Aufhebung des gemeinsamen Faktors $x+4$ $\dfrac{x-1}{x+2}$.

Die beiden Ausschlüsse haben unterschiedliche Auswirkungen.

- Bei $x=-4$ ergibt die vereinfachte Formel den Wert $\dfrac{-4-1}{-4+2}=\dfrac{-5}{-2}=\dfrac52$. Der ursprüngliche Bruch ist an diesem Punkt noch undefiniert, weil sein Nenner dort Null ist. Auf dem Diagramm ist der Punkt $\left(-4,\dfrac52\right)$ ein offener Kreis.
- Bei $x=-2$ verschwindet der vereinfachte Nenner $x+2$ noch, während der neue Zähler $-2-1=-3$ entspricht. Auf dem Graphen trennt die gestrichelte vertikale Gerade $x=-2$ die Kurve in zwei Teile, die **branches** genannt werden.

Eine gestrichelte Linie des Diagramms ist ein **Asymptote**, das heißt eine Gerade, der die Kurve nähert, ohne sie zu berühren. Der horizontale Assoto $y=1$ zeigt den Wert, dem sich der Bruch nähert, wenn $x$ sehr groß, positiv oder negativ ist: z. B. $x=100$ ist der Bruch $\dfrac{99}{102}$, fast $1$ wert. Der Ausschluss von $-4$, gekennzeichnet durch den offenen Kreis, wird nur in der neben der Formel geschriebenen Definitionsmenge beibehalten.

::grafico{f="(x-1)/(x+2)" xmin=-7 xmax=6 ymin=-4 ymax=6 asintoti="x=-2;y=1" punti="-4,2.5,vuoto" titolo="Nach dem Kürzen bleibt bei x = −4 ein offener Punkt"}
:::

## Addition und Subtraktion

::::teorema{#somme titolo="Gemeinsamer Nenner durch Faktoren ungleich null"}
Zwei numerische Brüche mit verschiedenen Nennern werden hinzugefügt, nachdem sie mit demselben Nenner geschrieben wurden, zum Beispiel das Produkt der beiden Nenner:
$$
\frac12+\frac13=\frac{1\cdot3}{2\cdot3}+\frac{1\cdot2}{3\cdot2}=\frac{3+2}{6}=\frac56.
$$
Algebraische Brüche werden auf die gleiche Weise behandelt. $P$, $Q$, $R$ und $S$ seien Polynome. An den Punkten, wo $Q(x)$ und $S(x)$ nicht Null sind, haben wir
$$
\frac{P(x)}{Q(x)}\pm\frac{R(x)}{S(x)}
=\frac{P(x)S(x)\pm R(x)Q(x)}{Q(x)S(x)}.
$$
Das Symbol $\pm$ wird mit "plus oder minus" bezeichnet. Die Formel hält mit dem Pluszeichen auf beiden Seiten oder mit dem Minuszeichen auf beiden Seiten.

Das Produkt $QS$ ist ein gemeinsamer Nenner. Wenn $Q$ und $S$ Aktienfaktoren, ein häufiges Vielfaches von niedrigerem Grad gewählt werden kann, wo der **Grad** eines Polynoms der höchste Exponent von $x$ ist. Der gemeinsame Nenner des niedrigsten Grades ist das **am wenigsten häufige Multiple** der Nenner, abgekürzt LCM. Es ist das Produkt aller Faktoren der Nenner, geteilt und nicht geteilt, jeder einmal mit seinem höchsten Exponenten genommen.

Eine Zahl oder Polynom ohne Nenner wird als Bruch mit dem Nenner des anderen Ausdrucks geschrieben. für $x\ne4$,
$$
\frac{3x}{x-4}-3=\frac{3x}{x-4}-\frac{3(x-4)}{x-4}=\frac{3x-3x+12}{x-4}=\frac{12}{x-4}.
$$
Das Minuszeichen vor dem zweiten Teil wechselt das Vorzeichen jeder Terme seines Zählers, so dass $-3(x-4)$ $-3x+12$ wird.

:::dimostrazione
Auf der Definitionsmenge $S(x)$ und $Q(x)$ sind verschieden von Null, also $\dfrac{S(x)}{S(x)}=1$ und $\dfrac{Q(x)}{Q(x)}=1$. Eine Zahl um $1$ zu multiplizieren ändert ihren Wert nicht. Die Multiplikation der ersten Bruch um $\dfrac{S(x)}{S(x)}$ und die zweite um $\dfrac{Q(x)}{Q(x)}$ ergibt $\dfrac{P(x)S(x)}{Q(x)S(x)}$ und $\dfrac{R(x)Q(x)}{Q(x)S(x)}$, die den gleichen Nenner haben. Addition oder Subtraktion gilt daher für ihre Zähler, jeder als Ganzes genommen.
:::
::::

:::esempio{titolo="Gemeinsame Faktoren mit unterschiedlicher Vielfachheit"}
Um $\dfrac{1}{(x-2)^2}$ und $\dfrac{2}{(x-2)(x+2)}$ hinzuzufügen, werden die Werte $2$ und $-2$, bei denen die Nenner verschwinden, ausgeschlossen. Die **Vielfachkeit** eines Faktors ist die Anzahl der Male, in denen es in einem Produkt erscheint. Der erste Nenner enthält zwei Exemplare von $x-2$ und der zweite eine. Der gemeinsame Nenner des geringsten Grades enthält zwei Exemplare von $x-2$ und eine Kopie von $x+2$, also ist es $(x-2)^2(x+2)$.

Der erste Nenner fehlt an dem Faktor $x+2$, so dass der Zähler und der Nenner der ersten Bruch mit $x+2$ multipliziert werden. Die zweite fehlt eine Kopie von $x-2$, so dass beide Terme der zweiten Bruch mit $x-2$ multipliziert werden. Man erhält
$$
\begin{aligned}
\frac{1}{(x-2)^2}+\frac{2}{(x-2)(x+2)}
&=\frac{(x+2)+2(x-2)}{(x-2)^2(x+2)}\\[6pt]
&=\frac{x+2+2x-4}{(x-2)^2(x+2)}\\[6pt]
&=\frac{3x-2}{(x-2)^2(x+2)}.
\end{aligned}
$$
Bei $x=0$ sind die beiden ursprünglichen Terme gleich $\dfrac{1}{(-2)^2}=\dfrac14$ und $\dfrac{2}{(-2)\cdot2}=-\dfrac12$, also ist ihre Summe $-\dfrac14$. Der resultierende Bruch entspricht ebenfalls $\dfrac{-2}{4\cdot2}=-\dfrac14$.
:::

:::esempio{titolo="Entgegengesetzte Nenner in einer Differenz"}
Die **opposit** eines Ausdrucks wird durch Änderung des Zeichens jeder seiner Terme erhalten. Das Gegenteil von $x-2$ ist $-x+2$, das heißt $2-x$, also $2-x=-(x-2)$. Daher haben wir für $x\ne2$
$$
\frac1{2-x}=\frac1{-(x-2)}=-\frac1{x-2}.
$$
Diese Gleichheit wird ersetzt, bevor die Subtraktion durchgeführt wird. $-\dfrac1{x-2}$ wird gleich mit $\dfrac1{x-2}$ abgezogen.
$$
\begin{aligned}
\frac1{x-2}-\frac1{2-x}
&=\frac1{x-2}+\frac1{x-2}\\[6pt]
&=\frac2{x-2}.
\end{aligned}
$$
Das Diagramm zeigt, dass das Ergebnis für $x<2$ negativ und für $x>2$ positiv ist. Tatsächlich ist der Zähler $2$, während der Nenner $x-2$ das Zeichen bei $x=2$ ändert. Die beiden gestrichelten Geraden sind die Asymptoten $x=2$ und $y=0$.

::grafico{f="2/(x-2)" xmin=-4 xmax=7 ymin=-5 ymax=5 asintoti="x=2;y=0" titolo="Die Differenz hat in den durch x = 2 getrennten Intervallen entgegengesetzte Vorzeichen"}
:::

:::attenzione{titolo="Ein gemeinsamer Nenner kann einen Wert ausschließen"}
In der Summe $\dfrac1{x+1}+\dfrac1{x-1}$ sind die ausgeschlossenen Werte $-1$ und $1$. Der Wert $0$ gehört zur Definitionsmenge, und bei $x=0$ entsprechen die beiden Terme $1$ und $-1$, also die Summe Null.

Mit $(x+1)(x-1)$ als gemeinsamen Nenner, der Zähler ist $(x-1)+(x+1)=2x$ und das Ergebnis ist $\dfrac{2x}{(x+1)(x-1)}$. Dieser Anteil kann bei $0$ bewertet werden, wo er $\dfrac{0}{-1}=0$ entspricht.

Wenn man einen Faktor von $x$ zum gemeinsamen Nenner addiert, würde man $\dfrac{2x^2}{x(x+1)(x-1)}$ geben, deren Nenner bei $x=0$ Null ist. Der neue Ausschluss kommt von der Multiplikation mit $\dfrac{x}{x}$, was nur einem für $x\ne0$ entspricht. Ein dem Zähler und Nenner hinzugefügter Faktor behält die Definitionsmenge nur, wenn sie an allen Punkten der Definitionsmenge von Null abweicht.
:::

## Produkte und Kürzen vor dem Ausmultiplizieren

::::teorema{#prodotti titolo="Produkt zweier Quotienten"}
Das Produkt aus zwei numerischen Brüche hat das Produkt der Zähler als Zähler und das Produkt der Nenner als Nenner:
$$
\frac23\cdot\frac45=\frac{2\cdot4}{3\cdot5}=\frac{8}{15}.
$$
Für algebraische Brüche, an den Punkten, wo $Q(x)\ne0$ und $S(x)\ne0$, haben wir
$$
\frac{P(x)}{Q(x)}\cdot\frac{R(x)}{S(x)}
=\frac{P(x)R(x)}{Q(x)S(x)}.
$$
**Die Erweiterung** eines Polynomprodukts bedeutet, dass die Multiplikationen durchgeführt werden, z.B. von $(x-2)(x+2)$ bis $x^2-4$. Die Faktoren, die ein Zähler und ein Nenner teilen, können erkannt werden, wenn die Polynome berücksichtigt werden. Aus diesem Grund werden die Polynome faktoriert und der Bruch vor dem Ausbau vereinfacht.

:::dimostrazione
Fixieren Sie einen zulässigen Wert von $x$. Die**vergekehrt**einer Zahl von $n$, die nicht von Null ist, auch**reciproco** genannt, ist die Zahl $\dfrac1n$, multipliziert mit $n$ ergibt $1$. Die Teilung mit $n$ ist gleich wie die Multiplikation mit $\dfrac1n$. Die beiden Quotienten sind daher die Produkte $P(x)\cdot\dfrac1{Q(x)}$ und $R(x)\cdot\dfrac1{S(x)}$.

Durch die komutativen und assoziativen Eigenschaften der Multiplikation werden die vier Faktoren als $P(x)R(x)\cdot\dfrac1{Q(x)}\cdot\dfrac1{S(x)}$ umgeordnet. Das Produkt der beiden Inversen ist die Inverse von $Q(x)S(x)$, weil multipliziert mit $Q(x)S(x)$ gibt es $1$. Das Ergebnis ist daher $P(x)R(x)$ geteilt durch $Q(x)S(x)$, das ist die Formel.
:::
::::

:::esempio{titolo="Ein konstantes Produkt mit zwei ausgeschlossenen Punkten"}
Im Produkt $\dfrac{x-2}{x+2}\cdot\dfrac{x+2}{x-2}$ schließt der erste Teil $-2$ aus und der zweite Teil $2$. Sobald die Definitionsmenge gesetzt ist, ist das Produkt $\dfrac{(x-2)(x+2)}{(x+2)(x-2)}$. Beide Faktoren $x-2$ und $x+2$ können storniert werden, so dass das Produkt $1$ an jedem zulässigen Punkt entspricht. Ein Ergebnis, das nicht von $x$ abhängt, wird *konstant* genannt.

Die beiden ausgeschlossenen Punkte stammen aus verschiedenen Brüche und bleiben beide in der Ware ausgeschlossen. Der Graph ist die horizontale Gerade der Höhe $1$ mit zwei offenen Kreisen, an den Punkten $(-2,1)$ und $(2,1)$.

::grafico{f="1" xmin=-5 xmax=5 ymin=-1 ymax=3 punti="-2,1,vuoto;2,1,vuoto" titolo="Das Produkt ist an allen zulässigen Stellen gleich 1. Zwei Stellen sind ausgeschlossen"}
:::

:::esempio{titolo="Mehrfach auftretende Faktoren teilweise kürzen"}
Die Nenner $x-1$ und $3x$ verschwinden für $x=1$ und $x=0$. Für $x\ne0$ und $x\ne1$ ist die Berechnung
$$
\begin{aligned}
\frac{x^2}{x-1}\cdot\frac{(x-1)^2}{3x}
&=\frac{x^2(x-1)^2}{3x(x-1)}\\[6pt]
&=\frac{x(x-1)}{3}.
\end{aligned}
$$
Der Nenner enthält nur eine Kopie von $x$, dann durch den Faktor $x^2$ eine Kopie von $x$ Und die andere bleibt im Zähler. Ebenso bleibt eine Kopie von $x-1$ im Zähler.

Bei $x=3$ ist das Originalprodukt $\dfrac92\cdot\dfrac49=2$ und das Ergebnis entspricht $\dfrac{3\cdot2}{3}=2$. Die Berechnung kann daher auch ohne vorherige Stornierung überprüft werden.
:::

:::esempio{titolo="Vorzeichen eines Faktors in umgekehrter Reihenfolge"}
Der Bruch $\dfrac{-3(x-2)^2}{6(2-x)(x+4)}$ schließt $2$ und $-4$ aus, bei dem der Nenner verschwindet. Der Faktor $2-x$ ist das Gegenteil von $x-2$ und wird als $-(x-2)$ umgeschrieben. Das Minuszeichen geht also auf den Koeffizienten des Nenners über, der von $6$ auf $-6$ wechselt. Eine Kopie von $x-2$ wird dann gestrichen. Das Verhältnis der Koeffizienten ist $\dfrac{-3}{-6}=\dfrac12$.
$$
\begin{aligned}
\frac{-3(x-2)^2}{6(2-x)(x+4)}
&=\frac{-3(x-2)^2}{-6(x-2)(x+4)}\\[6pt]
&=\frac{x-2}{2(x+4)}.
\end{aligned}
$$
In $x=0$ ist die ursprüngliche Form $-\dfrac{12}{48}=-\dfrac14$ wert. Die letzte Form entspricht $\dfrac{-2}{2\cdot4}=-\dfrac14$, was die gleiche Zahl ist. Mit einem weniger vergessenen Zeichen würde man $-\dfrac{x-2}{2(x+4)}$ erhalten, das in $x=0$ $\dfrac14$ wert ist, also zeigt die numerische Steuerung den Fehler an.

Der Wert $2$ bleibt ausgeschlossen, obwohl er nur den Zähler der letzten Form Null macht.
:::

## Division von Bruchtermen

::::teorema{#divisioni titolo="Der Divisor muss definiert und ungleich null sein"}
In einer Division ist das erste Glied der **Dividend** und der zweite der **Divisor**. Der **reziproke** eines Bruchs von nicht Null wird durch Tausch von Zähler und Nenner ermittelt. Die Teilung durch einen Bruch ist gleich der Multiplikation mit seinem Gegenwert:
$$
\frac23:\frac45=\frac23\cdot\frac54=\frac{10}{12}=\frac56.
$$
Um $\dfrac{P(x)}{Q(x)}$ durch $\dfrac{R(x)}{S(x)}$ zu teilen, müssen die Werte $Q(x)$, $S(x)$ und $R(x)$ nicht Null sein. Die ersten beiden Einschränkungen stellen sicher, dass die beiden Brüche existieren. Die Beschränkung $R(x)\ne0$ stellt sicher, dass der Divisierer sich von Null unterscheidet, weil ein Bruch gleich Null ist, wenn sein Zähler verschwindet. Auf dieser Definitionsmenge kann die Division geschrieben werden als
$$
\frac{P(x)}{Q(x)}:\frac{R(x)}{S(x)}
=\frac{P(x)}{Q(x)}\cdot\frac{S(x)}{R(x)}.
$$

:::dimostrazione
Auf der Definitionsmenge $R(x)$ und $S(x)$ sind unterschiedlich von Null, so dass die Brüche $\dfrac{R(x)}{S(x)}$ und $\dfrac{S(x)}{R(x)}$ sind beide definiert. Ihr Produkt ist $\dfrac{R(x)S(x)}{S(x)R(x)}$, was einem entspricht. Der zweite Faktor ist daher der Kehrwert des Divisierers. Die Teilung durch eine Zahl ist die gleiche wie die Multiplikation mit seinem umgekehrten, so multiplizieren die Dividende mit $\dfrac{S(x)}{R(x)}$ gibt den Quotient.
:::
::::

:::esempio{titolo="Zwei verschiedene Ausschlussgründe"}
Im Quotient $\dfrac1{x+3}:\dfrac{x-1}{x+3}$ sind die Nenner $-3$ nicht enthalten. Bei $x=1$ sind die beiden Brüche definiert, aber der Divisor gleich $\dfrac{0}{4}=0$, also ist $1$ ebenfalls ausgeschlossen. Der Definitionsbereich ist $\mathbb R\setminus\{-3,1\}$. Auf der Definitionsmenge wird die Dividende mit dem Gegenwert des Divisors multipliziert und $x+3$ wird gestrichen:
$$
\frac1{x+3}:\frac{x-1}{x+3}=\frac1{x+3}\cdot\frac{x+3}{x-1}=\frac1{x-1}.
$$
Der Ausschluss von $1$ kann noch vom neuen Nenner gelesen werden. Der Ausschluss von $-3$ kann nicht mehr aus der Formel gelesen werden, so dass die Definitionsmenge neben dem Ergebnis geschrieben wird. Auf dem Graphen befindet sich der offene Kreis mit horizontaler Koordinaten $-3$ und vertikaler Koordinaten $\dfrac{1}{-3-1}=-\dfrac14$.

::grafico{f="1/(x-1)" xmin=-6 xmax=6 ymin=-3 ymax=3 asintoti="x=1;y=0" punti="-3,-0.25,vuoto" titolo="Eine Division kann auf einem Ast des Graphen eine Definitionslücke erzeugen"}
:::

:::esempio{titolo="Die Reihenfolge der Brüche beeinflusst auch die Definitionsmenge"}
$A=\dfrac{x-2}{x-1}$ und $B=\dfrac{x+2}{x-1}$. Beide Brüche benötigen $x\ne1$.

- Im Quotient $A:B$ ist der Divisierer $B$, der für $x=-2$ verschwindet. Der Quotient erfordert daher auch $x\ne-2$.
- Im Quotient $B:A$ ist der Divisierer $A$, der für $x=2$ verschwindet. Der Quotient erfordert daher auch $x\ne2$.

Die beiden Quotienten haben daher unterschiedliche Bereiche. Bei $x=2$ haben wir $A=\dfrac01=0$ und $B=\dfrac41=4$, also ist der erste Quotient $0:4=0$. In der umgekehrten Teilung ist derselbe Null der Divisierer, so dass der zweite Quotient an diesem Punkt undefiniert ist.
:::

## Zahlenwerte, Nullstellen und Vorzeichen

:::esempio{#valori titolo="Zahlenwert und Nullstelle des Bruchterms"}
Der **Wert** einer algebraischen Bruch bei einer Zahl ist das Ergebnis, das durch die Substitution dieser Zahl für $x$ erzielt wird. Um $\dfrac{x+1}{x-3}$ bei $x=5$ zu bewerten, wird zuerst der Nenner berechnet, und er entspricht $5-3=2$. Die Substitution ist daher zulässig und ergibt $\dfrac{5+1}{2}=\dfrac62=3$. Wenn der Bruch einen Namen hat, zum Beispiel $f(x)=\dfrac{x+1}{x-3}$, wird dieser Wert mit $f(5)$ bezeichnet.

Ein **Zero des Bruchs** ist ein zulässiger Wert von $x$, wobei der Bruch null ist. Ein Quotient ist null, wenn der Zähler null ist und der Nenner von Null ist. Um die Nullstellen von $\dfrac{x-4}{x+1}$ zu finden, wird die Gleichung $x-4=0$ daher gelöst, was $x=4$ ergibt. Bei $x=4$ ist der Nenner $4+1=5$, also ist $4$ eine Null des Bruchs.

Das gleiche Verfahren unterscheidet Nullen von ausgeschlossenen Punkten. Für $\dfrac{(x-4)^2}{x-4}$ ist der einzige Nullpunkt des Zählers $4$. Der Nenner verschwindet dort auch, so dass $4$ ein ausgeschlossener Wert ist und der Bruch keine Nullen hat.

Auf dem Graphen von $\dfrac{x-4}{x+1}$ ist die Null der gefüllte Punkt $(4,0)$ und die vertikale Asymptote die Gerade $x=-1$.

::grafico{f="(x-4)/(x+1)" xmin=-6 xmax=8 ymin=-5 ymax=6 asintoti="x=-1" punti="4,0,pieno" titolo="Die Nullstelle des Bruchterms liegt bei 4, die Stelle −1 ist ausgeschlossen"}
:::

:::esempio{#segno titolo="Bei einem quadrierten Nenner bleibt das Vorzeichen des Zählers erhalten"}
Das **Zeichen** eines Bruchs zu bestimmen bedeutet, festzustellen, für welche Werte von $x$ er positiv, negativ oder gleich Null ist. Das Quadrat einer Zahl ungleich Null ist positiv, für $x\ne-1$ also ist der Nenner $(x+1)^2$ positiv. Die Trennung durch eine positive Zahl wechselt das Vorzeichen nicht. Das Vorzeichen von $\dfrac{x-2}{(x+1)^2}$ ist daher das Vorzeichen von $x-2$.

Das **Interval** $(a,b)$ ist der Satz von Zahlen zwischen $a$ und $b$, Endpunkte sind ausgeschlossen. Die Symbole $-\infty$ und $+\infty$ werden "minus infinity" und "plus infinity" gelesen und zeigen, dass das Intervall auf dieser Seite ohne Ende weitergeht. Der Anteil ist negativ auf die beiden Intervalle $(-\infty,-1)$ und $(-1,2)$, gleich Null bei $2$ und ist positiv auf $(2,+\infty)$.

Die Werte unter $2$ werden in zwei Intervalle aufgeteilt, da $-1$ von der Definitionsmenge ausgeschlossen ist. Die Menge, auf der der Bruch negativ ist, wird auch geschrieben $(-\infty,-1)\cup(-1,2)$, wo das Symbol $\cup$ gelesen wird "Union". Auf dem Diagramm liegt die Kurve unterhalb der horizontalen Achse auf beiden Seiten der Asymptote $x=-1$.

::grafico{f="(x-2)/(x+1)^2" xmin=-6 xmax=7 ymin=-6 ymax=2 asintoti="x=-1" punti="2,0,pieno" titolo="Der quadrierte Faktor im Nenner ändert das Vorzeichen an den zulässigen Stellen nicht"}
:::

:::esempio{titolo="Vorzeichentabelle mit linearem Zähler und Nenner"}
Im Bruch $\dfrac{x-1}{x+2}$ verschwindet der Zähler für $x=1$ und der Nenner für $x=-2$. Die Werte $-2$ und $1$ teilen die Zahlengerade in drei Intervalle. Der lineare Faktor $x-1$ ist bei $x<1$ negativ und bei $x>1$ positiv. Der lineare Faktor $x+2$ ist bei $x<-2$ negativ und bei $x>-2$ positiv. Das Zeichen jedes Faktors ist daher in jedem Intervall bekannt, weil weder darin verschwindet.

Der Quotient von zwei Zahlen mit demselben Zeichen ist positiv, und der Quotient von zwei Zahlen mit unterschiedlichen Zeichen ist negativ. Wenn zum Beispiel $-2<x<1$, dann $x-1$ negativ und $x+2$ positiv ist, ist der Quotient negativ.

| Bereich | $x-1$ | $x+2$ | Quotient |
|---|---|---|---|
| $x<-2$ | $-$ | $-$ | $+$ |
| $-2<x<1$ | $-$ | $+$ | $-$ |
| $x>1$ | $+$ | $+$ | $+$ |

Am Endpunkt der Intervalle werden die ursprünglichen Bedingungen verwendet. Bei $x=-2$ ist der Nenner Null, also der Wert ausgeschlossen und der Quotient nicht definiert. Bei $x=1$ verschwindet nur der Zähler, so dass der Quotient gleich Null ist.
:::

## Gleichwertige Brüche erkennen

::::teorema{#equivalenza titolo="Vergleich durch Multiplikation über Kreuz"}
Zwei numerische Brüche sind gleich, wenn ihre **-Kreuzprodukte** gleich sind, d.h. die Produkte des Zählers von jedem durch den Nenner des anderen. Zum Beispiel $\dfrac23=\dfrac46$, und tatsächlich $2\cdot6=12$ und $4\cdot3=12$.

Die **gemeinsame Definitionsmenge** zweier algebraischer Brüche ist die Menge der Werte von $x$, in denen beide definiert sind. Auf der gemeinsamen Definitionsmenge der Brüche $\dfrac{P(x)}{Q(x)}$ und $\dfrac{R(x)}{S(x)}$ sind die beiden Werte gleich, wenn und nur wenn $P(x)S(x)=R(x)Q(x)$. Der Satz "wenn und nur wenn" bedeutet, dass jede der beiden Gleichheiten die andere als Folge hat.

Wenn die Gleichheit der Produkte für alle $x$ in der gemeinsamen Definitionsmenge, die Brüche zu jedem Punkt in dieser Definitionsmenge. Eine **Funktion** ist eine Regel, die mit jedem zulässigen Wert von $x$ nur eine Zahl verbindet. Um dieselbe Funktion zu beschreiben, müssen die beiden Brüche auch die gleiche Definitionsmenge haben.

:::dimostrazione
Beginnen Sie mit der Gleichheit der beiden Brüche und multiplizieren Sie beide Seiten mit $Q(x)S(x)$. Hieraus ergeben sich $P(x)S(x)$ auf der linken und $R(x)Q(x)$ auf der rechten Seite.

In umgekehrter Richtung, von der Gleichheit der Produkte beginnen. Das Produkt $Q(x)S(x)$ unterscheidet sich von Null auf der gemeinsamen Definitionsmenge. Beide Seiten sind daher durch diese Zahl geteilt, die die Gleichheit der beiden Quotienten wiederherstellt.
:::
::::

:::esempio{titolo="Gleiche Quotienten auf gemeinsamer Definitionsmenge bei unterschiedlichen Ausschlüssen"}
Der Bruch $\dfrac{x+2}{x^2-4}$ hat den Nenner $(x-2)(x+2)$ und ist für $x\ne2$ und $x\ne-2$ definiert. Der Bruch $\dfrac1{x-2}$ ist für $x\ne2$ definiert. Die cross-products sind $(x+2)(x-2)=x^2-4$ und $1\cdot(x^2-4)$, die für alle $x$ gleich sind. Die beiden Brüche stimmen daher über den gemeinsamen Bereich, d.h. für $x\ne2,-2$, überein.

Im ersten Bruch teilen sich der Zähler und der Nenner den Faktor $x+2$. Die vereinfachte Formel ist auch bei $x=-2$ definiert, wo sie $\dfrac{1}{-2-2}=-\dfrac14$ entspricht, während der erste Bruch an diesem Punkt nicht definiert ist. Die Brüche repräsentieren daher Funktionen mit verschiedenen Definitionsmengen, obwohl ihre Werte an jedem Punkt übereinstimmen, den sie gemeinsam haben. Der Graph des ersten Bruches ist die Kurve von $\dfrac1{x-2}$ mit einem offenen Kreis bei horizontaler Koordinaten $-2$.

::grafico{f="1/(x-2)" xmin=-6 xmax=7 ymin=-3 ymax=3 asintoti="x=2;y=0" punti="-2,-0.25,vuoto" titolo="Die im ursprünglichen Term ausgeschlossene Stelle bleibt auch nach dem Vereinfachen ausgeschlossen"}
:::

:::esempio{titolo="Eine Gleichung mit einem ausgeschlossenen Lösungskandidaten"}
Eine **Lösung** einer Gleichung ist ein Wert von $x$, der die Gleichheit wahr macht. In der Gleichung
$$
\frac{x+1}{x-2}=\frac{3}{x-2}
$$
Die gemeinsame Definitionsmenge ist $x\ne2$. Für jeden Wert in der Definitionsmenge ist die Zahl $x-2$ von Null verschieden, so dass beide Seiten mit $x-2$ multipliziert werden können. Es wird $x+1=3$, von denen $x=3-1=2$. Der einzige Kandidat ist $x=2$. An diesem Punkt sind die Brüche undefiniert, so dass $2$ keine Lösung ist. Die Gleichung hat **keine Lösung**, d.h. die Lösungsmenge ist leer.

Die gleiche Schlussfolgerung wird durch die Untersuchung der Differenz zwischen den beiden Seiten erreicht. Der Zähler ist $(x+1)-3=x-2$, also ist der Unterschied $\dfrac{x-2}{x-2}$ und entspricht $1$ in der gesamten Definitionsmenge. Die beiden Seiten sind nur dort gleich, wo der Unterschied Null ist, und das geschieht ohne Punkt.

Die erste Methode findet einen Kandidaten und prüft, ob er erlaubt ist. Die zweite vergleicht die Werte direkt auf der Definitionsmenge, in der die Gleichung definiert ist.
:::

## Doppelbrüche und Anwendungen

:::esempio{#composte titolo="Definitionsmenge eines Doppelbruchs"}
Ein **überhang** hat weitere Bruchstücke am Zähler oder Nenner. Im Ausdruck $\dfrac{1-\dfrac1x}{1+\dfrac1x}$ benötigen beide inneren Brüche $\dfrac1x$ $x\ne0$. Der Zähler und Nenner werden jeweils als ein Bruch neu geschrieben, wobei $1=\dfrac xx$ verwendet wird:
$$
1-\frac1x=\frac{x-1}{x},\qquad 1+\frac1x=\frac{x+1}{x}.
$$
Der Nenner $\dfrac{x+1}{x}$ ist der Divisor, daher muss er sich von Null unterscheiden. Er verschwindet, wenn sein Zähler verschwindet, so dass $x=-1$ ebenfalls ausgeschlossen ist. Die Bedingungen sind
$$
\begin{cases}
x\ne0\\
x\ne-1
\end{cases}
$$
An den zulässigen Punkten wird der Zähler mit dem Gegenwert des Divisierers multipliziert. Das gibt
$$
\begin{aligned}
\frac{1-\frac1x}{1+\frac1x}
&=\frac{x-1}{x}\cdot\frac{x}{x+1}\\[6pt]
&=\frac{x-1}{x+1}.
\end{aligned}
$$
Die Definitionsmenge wird vor dem Abbruch des $x$ geprüft. Bei $x=2$ ist der ursprüngliche Quotient $\dfrac{\frac12}{\frac32}$, das ist $\dfrac12\cdot\dfrac23=\dfrac13$, und der letzte Bruch gibt den gleichen Wert an.
:::

:::esempio{#modello titolo="Eine Formel mit sachabhängiger Definitionsmenge"}
Ein Radfahrer fährt $18\,\mathrm{km}$ mit konstanter Geschwindigkeit $v$, ausgedrückt in km/h ($\mathrm{km/h}$). Die Dauer einer Reise wird durch die Division der Strecke durch die Geschwindigkeit, so dass die Reise dauert $t=\dfrac{18}{v}$ Stunden. Der Quotient ist algebraisch für $v\ne0$ definiert. In diesem Problem stellt $v$ eine positive Geschwindigkeit dar, so dass nur das Teil mit $v>0$ relevant ist.

Für $v=9$ ergibt sich $t=\dfrac{18}{9}=2$, für $v=18$ $t=\dfrac{18}{18}=1$. Die Geschwindigkeit halbiert die Zeit, weil $\dfrac{18}{2v}$ die Hälfte von $\dfrac{18}{v}$ ist. Auf dem Graphen zeigt die horizontale Achse $v$, die vertikale Achse $t$ und die beiden gefüllten Punkte $(9,2)$ und $(18,1)$.

::grafico{f="18/x" xmin=4 xmax=22 ymin=0 ymax=6 nomi="v,t" punti="9,2,pieno;18,1,pieno" titolo="Im Definitionsbereich der Aufgabe zählen nur positive Geschwindigkeiten"}
:::

:::esempio{titolo="Vom Flächeninhalt zur Seitenlänge"}
Ein rechteckiger Beet hat $24\,\mathrm{m^2}$, d.h. $24$ Quadratmeter. Die eine Seite hat eine Länge von $x-1$ Metern, die andere $b$ ist die Länge der anderen in Metern. Der Bereich eines Rechtecks ist das Produkt seiner beiden Seiten, so $(x-1)b=24$. Die Division der beiden Seiten durch $x-1$ erhalten Sie $b=\dfrac{24}{x-1}$. Die algebraische Beschränkung ist $x\ne1$.

Da $x-1$ eine Seitenlänge ist, die eine positive Zahl ist, benötigt das Problem $x>1$. Der Wert $x=0$ würde $x-1=-1$ und $b=-24$ geben. Die ursprüngliche Gleichung wäre zufrieden, weil $(-1)\cdot(-24)=24$, aber die beiden Längen wäre negativ. Bei $x=5$ misst die Seite $4$ und $6$ Meter und ihr Produkt gibt die angegebene Fläche.
:::
