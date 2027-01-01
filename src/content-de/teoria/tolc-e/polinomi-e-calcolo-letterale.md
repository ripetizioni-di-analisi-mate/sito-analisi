---
titolo: "Polynome und Rechnen mit Variablen"
sommario: "Variablenterme und Umstellen von Formeln, Monome und Polynome, besondere Produktformeln, Faktorisierung, Polynomdivision nach Ruffini und Bruchterme."
---

## Variablenterme und Umstellen von Formeln

:::definizione{#espressioni-letterali titolo="Variablenterm und Zahlenwert"}
Ein **Term mit Variablen** ist ein Ausdruck, in dem Zahlen und Buchstaben durch Rechenoperationen verknüpft sind. Jeder Buchstabe steht für eine noch nicht festgelegte Zahl und heißt **Variable**. Kostet eine Eintrittskarte $12$ Euro und die Buchung $3$ Euro, so zahlt man für $n$ Karten insgesamt $12n + 3$ Euro. Zwischen einer Zahl und einem Buchstaben lässt man das Multiplikationszeichen weg. Daher steht $12n$ für $12 \cdot n$.

Um den **numerischen Wert** eines Ausdrucks zu finden, ersetzen Sie jeden Buchstaben durch seinen zugewiesenen Wert und führen Sie die Operationen aus. Für $n = 5$ kostet der Preis $12 \cdot 5 + 3 = 63$ Euro. Setzen Sie negative Zahlen in Klammern, wenn Sie ersetzen. Für $x = -3$ hat der Ausdruck $x^2 - 2x$ den Wert
$$
(-3)^2 - 2 \cdot (-3) = 9 + 6 = 15.
$$
:::

:::esempio{titolo="Vom Satz zum Term"}
Einige Fragen stellen Sie, eine Beziehung in Worte beschrieben in einen Ausdruck zu übersetzen. Die Wortfolge bestimmt die Reihenfolge der Operationen.

| Sätze | Ausdruck |
|---|---|
| das Doppelte von $a$ erhöht um $3$ | $2a + 3$ |
| das Doppelte der Summe von $a$ und $3$ | $2(a + 3)$ |
| das Quadrat der Differenz zwischen $a$ und $b$ | $(a - b)^2$ |
| die Differenz zwischen den Quadraten von $a$ und $b$ | $a^2 - b^2$ |
| der Preis $p$ vom $20\%$ | $0{,}80\,p$ |
| die Hälfte der Anzahl der nächsten $n$ | $\dfrac{n + 1}{2}$ |

Für $a = 5$ und $b = 2$ ist der dritte Ausdruck $(5 - 2)^2 = 9$, während der vierte $25 - 4 = 21$ ist.
:::

:::teorema{#formule-inverse titolo="Umstellen von Formeln"}
Eine **Formular** ist eine Gleichheit, die größere Größen bindet. Die beiden Ausdrücke links und rechts des Zeichens gleichen sind **Mitglieder**. Die **Umkehrformel** zu einem Buchstaben zu erhalten bedeutet, die Gleichheit mit diesem Buchstaben allein in einem Mitglied neu zu schreiben. Es gibt zwei Regeln. Eine Gleichheit bleibt wahr, wenn man den beiden Seiten die gleiche Menge hinzufügt oder abzieht. Es bleibt wahr, selbst wenn sich die beiden Seiten durch dieselbe Menge, die sich von Null unterscheidet, vermehren oder teilen.

Unter einfacher Verzinsung wächst ein Kapital von $C$ investiert für $t$ Jahre zu einem jährlichen Zinssatz von $i$ auf einen **Endbetrag** $M$ gegeben durch $M = C(1 + i\,t)$. Um für $t$ zu lösen, vorausgesetzt, $C$ und $i$ sind nicht Null, teilen Sie beide Seiten durch $C$, subtrahieren $1$ und dividieren durch $i$:
$$
\begin{aligned}
\frac{M}{C} &= 1 + i\,t\\[6pt]
\frac{M}{C} - 1 &= i\,t\\[6pt]
t &= \frac{1}{i}\left(\frac{M}{C} - 1\right) = \frac{M - C}{C\,i}.
\end{aligned}
$$
Mit $C = 2\,000$ Euro, $i = 0{,}05$ und $M = 2\,300$ Euro ergibt sich $t = \dfrac{300}{2\,000 \cdot 0{,}05} = \dfrac{300}{100} = 3$ Jahre. Diese beiden Regeln sind die Grundsätze der Äquivalenz verwendet, um Gleichungen zu lösen, wie im Kapitel über Gleichungen diskutiert.
:::

## Monome

:::definizione{#monomi titolo="Monom"}
Ein **Monom** ist das Produkt einer Anzahl und von Buchstaben mit natürlichen Vertretern, wie $-5a^2b$. Die Zahl ist der **Koeffizient**und die Variablen mit ihren Exponenten bilden den**variablen Teil**. Ein nicht geschriebener Koeffizient entspricht $1$, also hat $x^3$ Koeffizient $1$ und $-x^3$ Koeffizient $-1$.

Der **Grad** eines Monoms ist die Summe der Exponenten seiner Variablen. Monom $-5a^2b$ ist $2 + 1 = 3$, weil der Buchstabe $b$ $1$ ausstellte. Eine nicht Nullkonstante ist ein Monom des Grades $0$.

Zwei Monome sind **gleichartig**, wenn ihre variablen Teile identisch sind. Die Monoms $3a^2b$ und $-7a^2b$ sind gleich Terme, während $3a^2b$ und $3ab^2$ unterschiedliche variable Teile haben.
:::

:::teorema{#operazioni-monomi titolo="Rechnen mit Monomen"}
- **Addition.** Fügen Sie die Koeffizienten von ähnlichen Termen hinzu und halten Sie den variablen Teil unverändert. Anders als Begriffe können sie nicht zu einem einzigen Monom kombiniert werden.
- **Multiplikation.** Multiplizieren Sie die Koeffizienten und fügen Sie die Exponenten jeder Variablen hinzu.
- **Division.** Die Koeffizienten dividieren und die Exponenten jeder Variablen subtrahieren.
- **Powers.** Heben Sie den Koeffizienten auf die gegebene Leistung und multiplizieren Sie jeden Exponent mit dem äußeren Exponenten.

$$
\begin{aligned}
3a^2b - 7a^2b &= -4a^2b\\[6pt]
\left(-2x^3y\right) \cdot \left(5xy^2\right) &= -10x^4y^3\\[6pt]
12a^5b^2 \div \left(4a^2b\right) &= 3a^3b\\[6pt]
\left(-2a^3b\right)^3 &= -8a^9b^3
\end{aligned}
$$
Die Summe der ähnlichen Monome ist eine Zählung: $3$ mal $a^2b$ weniger $7$ mal $a^2b$ gibt $-4$ mal $a^2b$. Die drei anderen Regeln sind die Eigenschaften der Potenzen, die auf jeden Buchstaben angewandt werden, und für die in dem Kapitel auf Zahlen, Prozente, Potenzen und Wurzeln verwiesen wird. Im Verhältnis der Buchstaben des Teilers sind die Zahlen anders als Null.
:::

## Polynome

:::definizione{#polinomi titolo="Polynom"}
Ein **Polynom** ist eine Summe von Monomen, die man **Termine** des Polynoms nennt. Ein Polynom mit zwei Begriffen ist ein **Binom**, mit drei Begriffen ein **Drinom**. Die Kombination der ähnlichen Begriffe ergibt Polynom in **reduzierte Form**: Polynom $3x^2 + 5x - x^2 + 2$ in reduzierter Form ist $2x^2 + 5x + 2$.

:::

:::definizione{#grado-di-un-polinomio titolo="Grad, Leitkoeffizient und konstantes Glied"}
Der **-Grad** eines vereinfachten Polynoms ist der höchste Grad unter seinen Bezeichnungen. Ein Polynom in einer Variable $x$ wird in der Regel in absteigender Reihenfolge der Kräfte geschrieben:
$$
P(x) = 4x^3 - 2x^2 + 7x - 5.
$$
Wir lesen $P(x)$ als "$P$ von $x$". Dieses Polynom hat den Grad $3$. Der Koeffizient der höchsten Grade, hier $4$, ist der **führende Koeffizient**. Der Begriff ohne Variable, hier $-5$, ist der **konstante Begriff**. Der Wert des Polynoms bei $x = 2$ wird durch $P(2)$ und $4 \cdot 8 - 2 \cdot 4 + 7 \cdot 2 - 5 = 33$ bezeichnet.
:::

:::teorema{#operazioni-polinomi titolo="Summe und Produkt von Polynomen"}
Um die **Summe** zweier Polynome zu finden, kombinieren Sie gleichartige Terme. Bei der **Differenz** kehrt das Minuszeichen vor dem zweiten Polynom die Vorzeichen *aller* seiner Terme um.
$$
\begin{aligned}
\left(3x^2 - 2x + 1\right) - \left(x^2 - 5x + 4\right) &= 3x^2 - 2x + 1 - x^2 + 5x - 4\\[6pt]
&= 2x^2 + 3x - 3.
\end{aligned}
$$
Um das **Produkt** von zwei Polynomen zu finden, multiplizieren Sie jeden Term des ersten Polynoms mit jedem Term des zweiten, dann fügen Sie die Ergebnisse hinzu. Diese Regel ist die Verteilungseigenschaften des Produkts im Vergleich zu der Summe von $a(b + c) = ab + ac$, die mehrmals angewendet wird.
$$
\begin{aligned}
(x + 3)(x + 2) &= x \cdot x + x \cdot 2 + 3 \cdot x + 3 \cdot 2\\[6pt]
&= x^2 + 5x + 6
\end{aligned}
$$
Der Grad des Produkts von zwei nicht Null Polynomen entspricht der Summe ihrer Grade, weil der führende Begriff des Produkts das Produkt der führenden Begriffe ist. Das Produkt $\left(2x^3 - 1\right)\left(x^2 + 4\right)$ hat den Grad $3 + 2 = 5$ und den Leitbegriff $2x^3 \cdot x^2 = 2x^5$.
:::

::grafico{assi=0 uguale=1 poligoni="0,2 4,2 4,6 0,6" linee="0,0 7,0 7,6 0,6 0,0;4,0 4,6;0,2 7,2" etichette="1.8,3.9,x²;5.3,3.9,3x;1.8,0.9,2x;5.4,0.9,6;1.9,6.3,x;5.4,6.3,3;-0.5,3.9,x;-0.5,0.9,2" xmin=-1.2 xmax=8 ymin=-0.6 ymax=7 titolo="Das Rechteck mit Seiten $x + 3$ und $x + 2$ besteht aus vier Rechtecken mit den Flächeninhalten $x^2$, $3x$, $2x$ und $6$. Der gesamte Flächeninhalt ist $x^2 + 5x + 6$"}

:::teorema{#principio-di-identita titolo="Identitätssatz für Polynome"}
Eine Gleichheit zwischen zwei Ausdrücken, die für gilt *alle* Wert der Buchstaben heißt **Identität**. Zwei Polynome in derselben Variable, jedes in Standardform, stimmen für jeden Wert dieser Variable genau dann überein, wenn die Koeffizienten der entsprechenden Kräfte gleich sind.

Dieses Prinzip lässt uns unbekannte Koeffizienten bestimmen. Angenommen, die Gleichheit
$$
(a - 1)x^2 + 3x + b = 2x^2 + 3x - 4
$$
hält für jeden $x$. Die Koeffizienten $x^2$ müssen, ebenso wie die konstanten Begriffe $a - 1 = 2$ und $b = -4$, übereinstimmen. Daraus folgt, dass $a = 3$ und $b = -4$.
:::

## Binomische Formeln

:::teorema{#prodotti-notevoli titolo="Binomische Formeln"}
**Erhebliche Produkte** sind Produkte von Polynomen, die häufig eingesetzt werden und deren Ergebnis bekannt ist, ohne die Terminvermehrung nach Termin durchzuführen. Die Buchstaben $a$, $b$ und $c$ können für beliebige Zahlen oder Ausdrücke stehen.

| Name | Formel |
|---|---|
| Quadratisch um eine Summe | $(a + b)^2 = a^2 + 2ab + b^2$ |
| Quadrat eines Unterschieds | $(a - b)^2 = a^2 - 2ab + b^2$ |
| Summe der Differenz | $(a + b)(a - b) = a^2 - b^2$ |
| Würfel einer Summe | $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ |
| Würfel eines Unterschieds | $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ |
| Quadrat eines Trinoms | $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$ |

Um jede Identität abzuleiten, erweitern Sie das Produkt. Für das Quadrat einer Summe erhalten wir $(a + b)(a + b) = a^2 + ab + ba + b^2$. Die Begriffe $ab$ und $ba$ sind gleich, so dass ihre Summe $2ab$ ist, **zweimal das Produkt** der Begriffe. Im Produkt einer Summe und einer Differenz, die Begriffe $-ab$ und $+ba$ stornieren, verlassen die beiden Quadrate.
:::

::grafico{assi=0 uguale=1 poligoni="0,2 4,2 4,6 0,6;4,0 6,0 6,2 4,2" linee="0,0 6,0 6,6 0,6 0,0;4,0 4,6;0,2 6,2" etichette="1.8,3.9,a²;4.8,3.9,ab;1.8,0.9,ab;4.8,0.9,b²;1.9,6.3,a;4.9,6.3,b;-0.5,3.9,a;-0.5,0.9,b" xmin=-1.2 xmax=7 ymin=-0.6 ymax=7 titolo="Ein Quadrat mit Seitenlänge $a + b$ besteht aus je einem Quadrat mit den Flächeninhalten $a^2$ und $b^2$ und zwei Rechtecken mit je dem Flächeninhalt $ab$. Der gesamte Flächeninhalt ist $a^2 + 2ab + b^2$"}

:::esempio{titolo="Binomische Formeln anwenden"}
In den Formeln $a$ und $b$ stehen für die beiden Begriffe des Binom, jede mit seinem Koeffizienten.
$$
\begin{aligned}
(3x - 2)^2 &= (3x)^2 - 2 \cdot 3x \cdot 2 + 2^2 = 9x^2 - 12x + 4\\[6pt]
(2x + 5y)(2x - 5y) &= (2x)^2 - (5y)^2 = 4x^2 - 25y^2\\[6pt]
(x + 2)^3 &= x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 + 2^3 = x^3 + 6x^2 + 12x + 8\\[6pt]
(x - y + 3)^2 &= x^2 + y^2 + 9 - 2xy + 6x - 6y
\end{aligned}
$$
In der letzten Erweiterung sind die drei Querbegriffe $2 \cdot x \cdot (-y) = -2xy$, $2 \cdot x \cdot 3 = 6x$ und $2 \cdot (-y) \cdot 3 = -6y$.

Diese Identitäten verkürzen auch numerische Berechnungen. Das Produkt $47 \cdot 53$ ist $(50 - 3)(50 + 3) = 2\,500 - 9 = 2\,491$ und $31^2 = (30 + 1)^2 = 900 + 60 + 1 = 961$.
:::

:::attenzione
Das Quadrat einer Summe unterscheidet sich von der Summe der Quadrate, da die Erweiterung das Doppelte des Produkts der Begriffe enthält. Mit $a = 3$ und $b = 4$ man erhält $(3 + 4)^2 = 49$, während $3^2 + 4^2 = 25$. Der Unterschied zwischen den beiden Ergebnissen ist doppelt so hoch wie das Produkt, $2 \cdot 3 \cdot 4 = 24$.
:::

## Faktorisierung

:::definizione{#scomposizione titolo="Faktorisierung"}
Zu **faktor** ein Polynom bedeutet, es als Produkt von Polynomen niedrigeren Grades zu schreiben. Es ist die umgekehrte Aufgabe der Multiplikation: von $(x + 3)(x + 2) = x^2 + 5x + 6$ folgt, dass $x^2 + 5x + 6$ in $(x + 3)(x + 2)$ zerfällt. Ein Polynom, das nicht als Produkt von Polynomen niedrigerer Grades geschrieben werden kann, wird **irreduzierbar** genannt. Alle erstklassigen Polynome, wie $x - 4$, sind unwiederbringlich.

Factoring lässt uns algebraische Fraktionen vereinfachen und finden den größten gemeinsamen Teiler und kleinste gemeinsame Vielfache von Polynomen. Es hilft auch lösen Gleichungen von Grad größer als eine, wie im Kapitel über Gleichungen diskutiert.
:::

:::teorema{#raccoglimento titolo="Ausklammern eines gemeinsamen Faktors und Ausklammern in Gruppen"}
Um **den größten gemeinsamen Teiler zu bestimmen**, schreiben Sie das Polynom als Produkt eines Faktors, der allen Begriffen und dem restlichen Polynom gemeinsam ist. Nehmen Sie den größten gemeinsamen Teiler der Koeffizienten und multiplizieren Sie es mit jeder Variablen in allen Begriffen vorhanden, jede angehoben, um seinen niedrigsten Exponenten:
$$
6x^3y - 9x^2y^2 = 3x^2y\,(2x - 3y).
$$
Jeder Begriff wurde durch $3x^2y$ geteilt. Tatsächlich sind es $6x^3y \div 3x^2y = 2x$ und $9x^2y^2 \div 3x^2y = 3y$. Wenn Sie das Produkt rechts ausführen, finden Sie die Polynom-Startseite.

Verwenden Sie **faktoring durch Gruppierung**, wenn kein nichttrivialer Faktor allen Termen gemeinsam ist. Faktor jede Gruppe, so dass das gleiche Polynom in jeder Gruppe erscheint, dann Faktor aus, dass Polynom:
$$
\begin{aligned}
ax + ay + 3x + 3y &= a(x + y) + 3(x + y)\\[6pt]
&= (x + y)(a + 3).
\end{aligned}
$$
:::

:::teorema{#scomposizione-prodotti-notevoli titolo="Faktorisieren mithilfe binomischer Formeln"}
Das Lesen der speziellen Produktidentitäten von rechts nach links lässt uns Polynome, die ihren erweiterten Formen entsprechen, beeinflussen.

| Polynom | Aufgliederung |
|---|---|
| Differenz zweier Quadrate | $a^2 - b^2 = (a + b)(a - b)$ |
| Quadratisch um eine Summe | $a^2 + 2ab + b^2 = (a + b)^2$ |
| Quadrat eines Unterschieds | $a^2 - 2ab + b^2 = (a - b)^2$ |
| Summe der Würfel | $a^3 + b^3 = (a + b)\left(a^2 - ab + b^2\right)$ |
| Differenz zweier Kuben | $a^3 - b^3 = (a - b)\left(a^2 + ab + b^2\right)$ |

$$
\begin{aligned}
9x^2 - 16 &= (3x)^2 - 4^2 = (3x + 4)(3x - 4)\\[6pt]
x^2 - 10x + 25 &= x^2 - 2 \cdot x \cdot 5 + 5^2 = (x - 5)^2\\[6pt]
x^3 - 8 &= x^3 - 2^3 = (x - 2)\left(x^2 + 2x + 4\right)
\end{aligned}
$$
Ein Trinom ist das Quadrat eines Binoms, wenn zwei seiner Begriffe quadratisch sind und das dritte ihr doppeltes Produkt ist. In $x^2 - 10x + 25$ sind die Quadrate $x^2$ und $5^2$ und $10x = 2 \cdot x \cdot 5$. Die Formeln der Würfel werden durch die Ausführung des Produkts auftreten: in $(a + b)\left(a^2 - ab + b^2\right)$ haben die Begriffe $-a^2b$ und $+a^2b$ null Summe, wie die Begriffe $ab^2$ und $-ab^2$, und bleiben $a^3$ und $b^3$.

Wenn alle Begriffe einen gemeinsamen Faktor haben, dann erst mal, wie in $2x^3 - 18x = 2x\left(x^2 - 9\right) = 2x(x + 3)(x - 3)$.
:::

:::attenzione
Die Summe von zwei Quadraten zerfällt nicht mit bemerkenswerten Produkten. Polynom $x^2 + 9$ unterscheidet sich sowohl von $(x + 3)^2 = x^2 + 6x + 9$ als auch von $(x + 3)(x - 3) = x^2 - 9$: $x = 1$ sind die drei Polynome $10$, $16$ und $-8$ wert. Außerdem ist $x^2 + 9$ nicht das Produkt von zwei erstklassigen Polynomen mit realen Koeffizienten. Ein solches Produkt ist für einen bestimmten Wert von Null $x$, während $x^2 + 9$ ist mindestens $9$ für alle $x$ reell.
:::

:::teorema{#trinomio-di-secondo-grado titolo="Quadratisches Trinom"}
Das Produkt $(x + m)(x + n)$ entspricht $x^2 + (m + n)x + mn$. So die trinomial $x^2 + sx + p$ Faktoren als $(x + m)(x + n)$, wenn wir zwei Zahlen $m$ und $n$, deren Summe $s$ und dessen Produkt $p$ ist zu finden:
$$
\begin{cases}
m + n = s\\
m \cdot n = p
\end{cases}
$$
Für $x^2 - x - 12$ benötigen wir zwei Zahlen mit Summe $-1$ und Produkt $-12$. Da ihr Produkt negativ ist, haben die Zahlen entgegengesetzte Zeichen. Unter den Paaren mit Produkt $-12$, das Paar mit Summe $-1$ besteht aus $3$ und $-4$, so
$$
x^2 - x - 12 = (x + 3)(x - 4).
$$
Wenn der Koeffizient $x^2$ eine andere Zahl $a$ als $1$ ist, suchen Sie nach zwei Zahlen, deren Summe dem Koeffizienten $x$ entspricht und deren Produkt $a$ Mal den konstanten Term entspricht. Verwenden Sie diese Zahlen, um den Begriff in $x$ zu teilen, dann Faktor durch Gruppierung. Für $2x^2 + 7x + 3$ ist die Summe $7$ und das Produkt $2 \cdot 3 = 6$, also sind die beiden Zahlen $1$ und $6$:
$$
\begin{aligned}
2x^2 + 7x + 3 &= 2x^2 + x + 6x + 3\\[6pt]
&= x(2x + 1) + 3(2x + 1)\\[6pt]
&= (2x + 1)(x + 3).
\end{aligned}
$$
Das Kapitel über Gleichungen erklärt, wie man ein Trinom mit der Lösungsformel für quadratische Gleichungen zu Faktor.
:::

## Polynomdivision und Ruffini-Schema

:::teorema{#divisione-con-resto titolo="Division mit Rest"}
Teilen $17$ für $5$ wird Quotient erreicht $3$ und Rest $2$, weil $17 = 5 \cdot 3 + 2$ Und der Rest ist kleiner als der Teiler. Ein ähnliches Ergebnis gilt für Polynome in einer Variable. Ein Polynom $A(x)$, Spruch **Dividende**, und ein Polynom $B(x)$ anders als Null, Sprichwort **Trenner**, gibt es nur eine **Quotient** $Q(x)$ und nur eins **Restglied** $R(x)$ so dass
$$
A(x) = B(x) \cdot Q(x) + R(x),
$$
wenn der Rest entweder das Nullpolynomial oder ein Polynom von Grad kleiner als das von $B(x)$ ist. Wenn der Rest null ist, ist $A(x)$ **teilbar** durch $B(x)$. Wenn der Grad $A(x)$ mindestens $B(x)$ beträgt, entspricht der Grad des Quotienten dem Unterschied zwischen den beiden Graden.

Um zu teilen $A(x) = 2x^3 - 3x^2 + 4x - 5$ für $B(x) = x^2 - x + 1$ Die höchste Divisionsdefinition wird durch die des Teilers geteilt, das Ergebnis wird mit dem Teiler multipliziert und das Produkt wird von der Dividende abgezogen. Wiederholen Sie mit dem resultierenden Polynom, bis der Rest Null ist oder sein Grad kleiner ist als der des Divisierers.
$$
\begin{aligned}
2x^3 \div x^2 &= 2x\\[6pt]
A(x) - 2x \cdot B(x) &= -x^2 + 2x - 5\\[6pt]
-x^2 \div x^2 &= -1\\[6pt]
\left(-x^2 + 2x - 5\right) - (-1) \cdot B(x) &= x - 4
\end{aligned}
$$
Der Quotient ist $Q(x) = 2x - 1$ und der Rest $R(x) = x - 4$.
:::

:::teorema{#regola-di-ruffini titolo="Ruffini-Schema"}
Die **Ruffini-Regel** ist ein Schema, das die Teilung eines Polynoms für ein Binomen der Form $x - a$ mit nur den Koeffizienten durchführt. Um $x^3 - 4x^2 + x + 8$ durch $x - 2$ zu teilen, schreiben Sie die Koeffizienten $1$, $-4$, $1$ und $8$ der Dividende in einer Reihe und setzen $a = 2$ links von der zweiten Reihe.
$$
\begin{array}{c|ccc|c}
 & 1 & -4 & 1 & 8\\
2 & & 2 & -4 & -6\\
\hline
 & 1 & -2 & -3 & 2
\end{array}
$$
Der erste Koeffizienten ist in der dritten Zeile anzugeben. Jede Zahl der dritten Zeile multipliziert sich mit $2$ und das Produkt wird in der zweiten Zeile in der nächsten Spalte eingetragen. Die Summe der beiden Zahlen dieser Spalte wird in der dritten Zeile eingetragen. Die ersten drei Zahlen der dritten Zeile sind die Koeffizienten des Quotienten, der weniger als die Dividende hat, und die letzte Zahl ist der Rest:
$$
x^3 - 4x^2 + x + 8 = (x - 2)\left(x^2 - 2x - 3\right) + 2.
$$
Fehlt eine Leistung von $x$ aus der Dividende, so ist der Koeffizient $0$ an seine Stelle zu setzen. Wenn man durch $x + 3$ teilt, dann stellen Sie $a = -3$ links, weil $x + 3 = x - (-3)$.
:::

::::teorema{#teorema-del-resto titolo="Restsatz und Teilbarkeit durch x − a"}
Der Rest, wenn ein Polynom $P(x)$ durch $x - a$ geteilt wird, ist $P(a)$, der Wert des Polynoms bei $x = a$. Folglich ist $P(x)$ durch $x - a$ genau wenn $P(a) = 0$ teilbar. Eine Zahl $a$, für die $P(a) = 0$ ein **null** des Polynoms ist.

Für $P(x) = x^3 - 4x^2 + x + 8$ erhalten wir $P(2) = 8 - 16 + 2 + 8 = 2$, den gleichen Rest wie bei Ruffinis Regel. Der Theorem gibt den Rest ohne die Division. Der Rest, wenn $x^4 - 3x + 1$ durch $x + 1$ geteilt wird, ist der Wert bei $x = -1$, nämlich $1 + 3 + 1 = 5$.

:::dimostrazione
Der Divisor $x - a$ hat Grad $1$, der Rest ist also eine Konstante $r$ und wir haben $P(x) = (x - a) \cdot Q(x) + r$. $x = a$ ersetzt macht das Produkt $(a - a) \cdot Q(a)$ Null, also $P(a) = r$.
:::
::::

:::esempio{titolo="Faktorisieren mit dem Horner-Schema"}
Um ein Polynom von Grad $3$ oder höher zu bestimmen, finden Sie eine Null $a$ und teilen durch $x - a$. Wenn das Polynom ganze Koeffizienten hat, muss jeder ganze Null den konstanten Term teilen. Wenn $a$ ein Ganzzahl-Null ist, ist der konstante Term der negative der Summe der anderen Terme, alle Vielfache von $a$. Für $P(x) = x^3 - 2x^2 - 5x + 6$ testen wir daher die positiven und negativen Divisoren von $6$. Da $P(1) = 1 - 2 - 5 + 6 = 0$ ist das Polynom durch $x - 1$ teilbar.
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6\\
1 & & 1 & -1 & -6\\
\hline
 & 1 & -1 & -6 & 0
\end{array}
$$
Der Quotient beträgt $x^2 - x - 6$, ein Trinom, der sich mit den Zahlen $2$ und $-3$, Summe $-1$ und Ware $-6$ zerlegt:
$$
x^3 - 2x^2 - 5x + 6 = (x - 1)\left(x^2 - x - 6\right) = (x - 1)(x + 2)(x - 3).
$$
Die Nullen des Polynoms sind $1$, $-2$ und $3$, eine von jedem Faktor. In der kartesischen Ebene trifft die Kurve $y = P(x)$ auf die $x$-Achse an den Punkten mit diesen Werten von $x$.
:::

::grafico{f="x^3-2*x^2-5*x+6" xmin=-3.2 xmax=4.2 ymin=-6 ymax=10 punti="-2,0,pieno;1,0,pieno;3,0,pieno" etichette="-2.95,1,x = −2;1.15,1,x = 1;2.2,1,x = 3" titolo="Die Kurve $y = x^3 - 2x^2 - 5x + 6$ trifft die $x$-Achse bei $x = -2$, $x = 1$ und $x = 3$. Dies sind die Nullstellen des Polynoms"}

## ggT und kgV von Polynomen

:::definizione{#mcd-e-mcm-polinomi titolo="ggT und kgV von Polynomen"}
Der größte gemeinsame Teiler ($\mathrm{MCD}$) und das kleinste gemeinsame Vielfache ($\mathrm{mcm}$) von zwei oder mehr Polynomen werden nach der Auflösung jedes Polynoms in nicht nachziehbare Faktoren berechnet.

- $\mathrm{MCD}$ ist das Produkt der *gemeinsamen Faktoren*, jedes mit dem kleinsten Exponent.
- Das $\mathrm{mcm}$ ist das Produkt von *allen* Faktoren, häufig und nicht häufig, jedes mit dem größten Exponent.

Für $x^2 - 4$ und $x^2 - 4x + 4$ sind die Faktorisierungen
$$
x^2 - 4 = (x + 2)(x - 2), \qquad x^2 - 4x + 4 = (x - 2)^2.
$$
Der einzige gemeinsame Faktor ist $x - 2$, die Exponenten $1$ bzw. $2$, so
$$
\mathrm{MCD} = x - 2, \qquad \mathrm{mcm} = (x + 2)(x - 2)^2.
$$
Für Monome gilt die Regel für Koeffizienten und jeden Buchstaben: $6a^2b$ und $4ab^3$ werden $\mathrm{MCD} = 2ab$ und $\mathrm{mcm} = 12a^2b^3$ berechnet. Der $\mathrm{MCD}$ ist der Faktor, der die Verteilung von Zähler und Nenner bei der Vereinfachung eines algebraischen Bruchs ermöglicht. $\mathrm{mcm}$ der Nenner ist der gemeinsame Nenner in der Summe der algebraischen Fraktionen.
:::

## Bruchterme

:::definizione{#frazioni-algebriche titolo="Bruchterm und Definitionsbedingungen"}
Eine **algebraische Fraktion** ist der Quotient zweier Polynome, wie etwa $\dfrac{x + 1}{x - 3}$. Ein Ausdruck, der aus algebraischen Fraktionen gebildet wird, wird auch als rationaler Ausdruck bezeichnet. Die Division um Null ist nicht definiert, so dass die Variablen nur Werte annehmen können, die den Nenner ungleich Null lassen. Die **Definitionsbedingungen**, gekürzt in C.E, geben diese Werte an.

Der Ausdruck $\dfrac{x + 1}{x - 3}$ ist für $x \neq 3$ definiert. Für den Bruch $\dfrac{5}{x^2 - 4}$, Faktor der Nenner, um $x^2 - 4 = (x + 2)(x - 2)$ zu erhalten. Ein Produkt ist Null genau dann, wenn mindestens einer seiner Faktoren Null ist, so dass die Domain-Reflationen
$$
\begin{cases}
x \neq -2\\
x \neq 2
\end{cases}
$$
:::

:::teorema{#semplificazione-frazioni-algebriche titolo="Vereinfachen eines Bruchterms"}
Vereinfachen Sie eine algebraische Fraktion durch die Division des Zählers und Nenners durch einen gemeinsamen Faktor, wie bei $\dfrac{6}{8} = \dfrac{3}{4}$. Faktor der Zähler und Nenner, dann gemeinsame Faktoren zu stornieren:
$$
\frac{x^2 - 9}{x^2 + 3x} = \frac{(x + 3)(x - 3)}{x(x + 3)} = \frac{x - 3}{x}.
$$
Der ursprüngliche Nenner gibt die Einschränkungen $x \neq 0$ und $x \neq -3$. Die Gleichheit gilt für alle Werte von $x$, die sie befriedigen. Bei $x = -3$ ist der ursprüngliche Bruch undefiniert, obwohl der vereinfachte Ausdruck einen Wert hat.
:::

:::attenzione
Die für den gesamten Zähler und Nenner gemeinsamen *Faktoren* werden vereinfacht, während sich die einzelnen Additionselemente nicht vereinfachen. Im Teil $\dfrac{x + 6}{x + 2}$ ist Buchstabe $x$ ein Addand und der Teil ist bereits reduziert. Für $x = 2$ ist der Bruch $\dfrac{8}{4} = 2$, während die Beseitigung $x$ $\dfrac{6}{2} = 3$ erhalten würde.
:::

:::teorema{#operazioni-frazioni-algebriche titolo="Rechnen mit Bruchtermen"}
Die Regeln sind die gleichen wie für numerische Fraktionen.

- **Somma und Unterschied.** Die Bruchstücke werden mit dem gleichen Nenner geschrieben, der $\mathrm{mcm}$ der Nenner ist, und die Zähler addieren oder subtrahieren.
- **Multiplikation.** Multiplizieren Sie die Zähler zusammen und die Nenner zusammen. Abbrechen Faktoren, die von einem Zähler und einem Nenner geteilt.
- **Quotient.** Der erste Bruch wird mit dem **Reciproco** der zweiten multipliziert, d. h. mit dem Bruch, der durch Austausch des Zählers mit dem Nenner entsteht. Die Domain-Restriktionen müssen auch Werte ausschließen, die den Zähler des zweiten Bruchteils Null bilden.

$$
\begin{aligned}
\frac{1}{x - 1} + \frac{2}{x + 1} &= \frac{(x + 1) + 2(x - 1)}{(x - 1)(x + 1)} = \frac{3x - 1}{x^2 - 1}\\[6pt]
\frac{x^2 - 1}{x} \cdot \frac{3x}{x + 1} &= \frac{(x + 1)(x - 1) \cdot 3x}{x \cdot (x + 1)} = 3(x - 1)\\[6pt]
\frac{x}{x - 2} \div \frac{x^2}{x^2 - 4} &= \frac{x}{x - 2} \cdot \frac{(x + 2)(x - 2)}{x^2} = \frac{x + 2}{x}
\end{aligned}
$$
In der Summe multiplizieren Sie jeden Zähler mit dem Faktor, der benötigt wird, um seinen Nenner auf den gemeinsamen Nenner $(x - 1)(x + 1)$ zu bringen. Im Quotienten sind die Einschränkungen der Definitionsmenge $x \neq 2$, $x \neq -2$ und $x \neq 0$.
:::

:::esempio{titolo="Durchschnittliche Produktionskosten"}
Wenn $x$ Einheiten $4x + 500$ Euro kosten, sind die durchschnittlichen Kosten pro Einheit die Gesamtkosten, die durch die Anzahl der Einheiten geteilt werden, mit $x > 0$:
$$
\frac{4x + 500}{x} = \frac{4x}{x} + \frac{500}{x} = 4 + \frac{500}{x}.
$$
Teilt einen Bruch mit einem einzigen Begriff im Nenner in eine Summe von Fraktionen, einen für jeden Term im Zähler. Für $x = 100$ Einheiten betragen die durchschnittlichen Kosten $4 + 5 = 9$ Euro.
:::

## Schnelle Lösungsverfahren für Testfragen

:::esempio{titolo="Eine Identität mit einem Zahlenwert überprüfen"}
Ausdrücke, die für alle Werte der Variablen übereinstimmen, stimmen auch bei jeder gewählten Zahl überein. Wenn die fünf Optionen Erweiterungen oder Faktorisierungen sind, ersetzen Sie eine Zahl, um jede Option zu beseitigen, deren Wert sich vom ursprünglichen Ausdruck unterscheidet. Bei $x = 1$ entspricht das Polynom $x^2 - x - 12$ $-12$. Die Option $(x - 3)(x + 4)$ entspricht $(-2) \cdot 5 = -10$ und ist daher falsch, während $(x + 3)(x - 4)$ $4 \cdot (-3) = -12$ entspricht.

Zwei verschiedene Ausdrücke können sich auf eine bestimmte Zahl einigen. Überprüfen Sie alle verbleibenden Kandidaten mit einem zweiten Wert oder durch die Algebra.
:::

:::esempio{titolo="Glied höchsten Grades und konstantes Glied eines Produkts"}
In einem Produkt von Polynomen ist der führende Begriff das Produkt der führenden Begriffe, und der konstante Begriff ist das Produkt der konstanten Begriffe. Die Erweiterung von $(2x - 3)(x + 5)(x - 1)$ hat den Leitbegriff $2x \cdot x \cdot x = 2x^3$ und den konstanten Begriff $(-3) \cdot 5 \cdot (-1) = 15$. Jede Antwort mit konstantem Begriff $-15$ ist daher falsch.
:::

:::esempio{titolo="Summe der Koeffizienten"}
Der Wert $P(1)$ entspricht der Summe der Koeffizienten, da jede Leistung von $1$ $1$ entspricht. Für das Polynom $x^3 + 2x^2 - 7x + 4$ ergeben sich die Koeffizienten aus $1 + 2 - 7 + 4 = 0$. $P(1) = 0$ und das Polynom ist somit durch $x - 1$ teilbar.
:::

:::esempio{titolo="Rest und Teilbarkeit ohne Ausführung der Division"}
Wenn der Divisor $x - a$ ist und wir nur den Rest brauchen, verwenden Sie den Restsatz und ersetzen Sie ihn direkt. Dies lässt uns auch einen unbekannten Koeffizienten finden. Das Polynom $x^3 + kx - 6$ ist durch $x - 2$ teilbar, wenn sein Wert bei $x = 2$ Null ist, das heißt, wenn $8 + 2k - 6 = 0$. Diese Gleichung gilt für $k = -1$.
:::

:::esempio{titolo="Definitionsbedingungen und Vereinfachen"}
Bestimmen Sie die Domain-Restriktionen eines algebraischen Fraktion, bevor es vereinfacht. Der Bruch $\dfrac{x - 2}{x^2 - 2x}$ hat den Nenner $x(x - 2)$, also ist er für $x \neq 0$ und $x \neq 2$ definiert. Nach der Vereinfachung wird es $\dfrac{1}{x}$, wo die Beschränkung $x \neq 2$ nicht mehr sichtbar ist.
:::
