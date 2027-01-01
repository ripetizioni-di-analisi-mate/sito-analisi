---
titolo: "Faktorisierung, Horner-Schema und Polynomdivision"
sommario: "Was ist ein Polynom? Wie wendet man die binomischen Formeln an und erkennt sie in ausmultiplizierten Termen? Wir behandeln die Polynomdivision und das Faktorisieren mit dem Horner-Schema."
---

## Polynome und ihr Grad

:::definizione{#polinomi titolo="Polynom und Grad"}
Ein **Monom** in der Variablen $x$ ist das Produkt einer Zahl für eine Potenz von $x$ mit natürlichem Exponent, wie $-5x^3$, $4x$ oder $7$. Ein **polinom** in der Variablen $x$ ist eine Summe von Monomi; durch Schreiben der Wörter vom höchsten zum niedrigsten Exponent erhält man
$$
P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0 ,
$$
mit $a_n \neq 0$. Die Zahlen $a_n, \dots, a_0$ sind die Koeffizienten, $a_n$ ist der **Leitkoeffizient**, $a_0$ ist das konstante Glied und $n$ ist der **Grad**, mit $\deg P$ angegeben. Die Polynom $P(x) = 2x^3 - 5x + 1$ hat den Grad $3$, Leitkoeffizient $2$, bekannte Bezeichnung $1$; der Koeffizient $x^2$ ist $0$.

Das Schreiben $P(c)$ zeigt die Zahl an, die man erhält, indem man $c$ anstelle von $x$ ersetzt, und eine Zahl $c$ ist eine **wurzel** von $P$ wenn $P(c) = 0$. Für die frühere Polynom $P(2) = 2 \cdot 8 - 5 \cdot 2 + 1 = 7$ ist $2$ also keine Wurzel.
:::

:::teorema{#principio-di-identita titolo="Identitätssatz für Polynome"}
Zwei Polynome nehmen für jedes $x$ real *genau dann, wenn* haben **gleicher Grad** und **gleiche Koeffizienten**, Term für Term. Das Prinzip erlaubt es, durch die gleiche Berücksichtigung der Koeffizienten der Terme der gleichen Stufe unbekannte Koeffizienten zu bestimmen, und es kommt zu Spaltungen und Spaltungen. Von der Gleichheit $x^2 + bx + c = (x - 1)(x - 3) = x^2 - 4x + 3$ folgt $b = -4$ und $c = 3$.
:::

:::esempio{titolo="Methode der unbestimmten Koeffizienten"}
Es werden $a$ und $b$ so gesucht, dass $x^3 - 2x + 1 = (x - 1)(x^2 + ax + b)$ pro $x$. Die Entwicklung der rechten Seite ist
$$
(x - 1)(x^2 + ax + b) = x^3 + (a - 1)\,x^2 + (b - a)\,x - b .
$$
Für den **Identitätsprinzip** stimmen die Koeffizienten der Terme der gleichen Stufe überein, sodass
$$
\begin{cases}
a - 1 = 0 \\[2pt]
b - a = -2 \\[2pt]
-b = 1
\end{cases}
$$
Die erste und dritte Gleichung geben $a = 1$ und $b = -1$, und die zweite ist auch zufrieden, da $-1 - 1 = -2$. Daher gilt $x^3 - 2x + 1 = (x - 1)(x^2 + x - 1)$. Das System hat drei Gleichungen und zwei unbekannte, so dass es nicht kompatibel sein kann; dies geschieht, wenn $x - 1$ kein Polynomfaktor ist.
:::

:::osservazione
Bei zwei Polynomen werden die Werte **addiert**, also $\deg (PQ) = \deg P + \deg Q$. Daher hat ein Polynom der Klasse $4$, das in zwei positive Faktoren unterteilt ist, Faktoren der Klasse $1$ und $3$ oder $2$ und $2$.
:::

:::attenzione
Der Grad einer Summe ist maximal der Grad der Addition, $\deg (P + Q) \leq \max(\deg P, \deg Q)$ und ist geringer, wenn die maximalen Grade Bedingungen stornieren. Zum Beispiel hat $(x^2 + 3x) + (-x^2 + 1) = 3x + 1$ Grad $1$, während beide Zahnräder $2$ Grad haben.
:::

## Binomische Formeln

Die folgenden Identitäten gelten für jeden Wert von $A$ und $B$ und werden in *beide* Verse, um zu entwickeln und zu zerbrechen.

:::teorema{#prodotti-notevoli titolo="Quadrat und dritte Potenz eines Binoms"}
$$
\begin{gathered}
(A + B)^2 = A^2 + 2AB + B^2, \qquad (A - B)^2 = A^2 - 2AB + B^2, \\[6pt]
(A + B)^3 = A^3 + 3A^2 B + 3A B^2 + B^3, \\[4pt]
(A - B)^3 = A^3 - 3A^2 B + 3A B^2 - B^3 .
\end{gathered}
$$
Betten von rechts nach links **Sie bilden**: ein Trinom ist ein **Quadrat von Binom**, wenn zwei Wörter quadratisch sind und das dritte das **doppelte Produkt** der beiden Basen ist, mit dem Vorzeichen des doppelten Produkts, das das Zeichen im Binom entscheidet.
:::

:::esempio
$(2x + 3)^2 = 4x^2 + 12x + 9$. Im entgegengesetzten Fall $x^2 - 10x + 25 = (x - 5)^2$, da $x^2$ und $25$ die Quadrate $x$ und $5$ und $-10x$ das doppelte Produkt $-2 \cdot x \cdot 5$ sind. Für den Würfel $(x + 2)^3 = x^3 + 6x^2 + 12x + 8$.
:::

:::attenzione
Das Quadrat einer Summe unterscheidet sich von der Summe der Quadrate, da die Entwicklung $(A + B)^2 = A^2 + 2AB + B^2$ das doppelte Produkt enthält; daher ist die Gleichheit $(A + B)^2 = A^2 + B^2$ nur dann gültig, wenn $2AB = 0$. Mit $A = 1$ und $B = 2$ es gilt $(1 + 2)^2 = 9$, während $1^2 + 2^2 = 5$; die Differenz $4$ ist das doppelte Produkt $2 \cdot 1 \cdot 2$. Ebenso enthält $(x + 3)^2 = x^2 + 6x + 9$ den Term $6x$, fehlt in $x^2 + 9$.
:::

:::esempio{titolo="Die dritte Potenz eines Binoms erkennen"}
Polynom $x^3 - 6x^2 + 12x - 8$ hat vier Terme, und die beiden Extreme sind $x^3$ und $-8 = (-2)^3$ Würfel, also ist der Würfel $x - 2$ zu probieren. Mit $A = x$ und $B = 2$ die zentralen Bedingungen für die Entwicklung von $(A - B)^3$ sind $-3A^2 B = -6x^2$ und $3AB^2 = 12x$, die den Daten entsprechen; $x^3 - 6x^2 + 12x - 8 = (x - 2)^3$, und die einzige reelle Wurzel des Polynoms ist $2$.
:::

:::teorema{#differenza-di-quadrati titolo="Differenz zweier Quadrate"}
$$
A^2 - B^2 = (A - B)(A + B)
$$
Es ist die am leichtesten erkennbare Zerlegung: zwei Quadrate, die durch ein **Zeichen minus** getrennt werden. Es gilt auch *mehrfach* unten, wenn einer der Faktoren, die Sie erhalten, wiederum eine Differenz von Quadraten ist.
:::

:::esempio
$9x^2 - 16 = (3x - 4)(3x + 4)$. Mit zwei weiteren Anwendungen, $x^4 - 1 = (x^2 - 1)(x^2 + 1) = (x - 1)(x + 1)(x^2 + 1)$.
:::

:::esempio{titolo="Polynome als Basen"}
Grundlagen $A$ und $B$ Sie können wiederum Polynome sein. In $(x + 1)^2 - 4$ hat es $A = x + 1$ und $B = 2$, also
$$
(x + 1)^2 - 4 = (x + 1 - 2)(x + 1 + 2) = (x - 1)(x + 3) .
$$
Die Entwicklung des ersten Quadrats wird $x^2 + 2x - 3$, die einen zweiten Schritt mit dem speziellen Trinom erfordert; der Unterschied der Quadrate liefert die Faktoren in einem Schritt.
:::

:::attenzione
Die Summe zweier Quadrate $x^2 + k^2$ lässt sich für $k \neq 0$ *nicht* in Linearfaktoren mit reellen Koeffizienten zerlegen. Beispielsweise gilt $x^2 + 4 \geq 4 > 0$ für jedes reelle $x$. Das Polynom $x^2 + 4$ hat daher **keine reellen Nullstellen** und keinen reellen Linearfaktor der Form $x - c$.

::grafico{f="x^2+4;4" xmin=-3 xmax=3 ymin=-1 ymax=10 punti="0,4,pieno" titolo="Der Graph von $y = x^2 + 4$ liegt nie unterhalb der gestrichelten Geraden $y = 4$, die er im Punkt $(0, 4)$ berührt. Daher schneidet er die $x$-Achse nicht. Das Polynom $x^2 + 4$ hat keine reellen Nullstellen"}

:::

::::teorema{#somma-e-differenza-di-cubi titolo="Summe und Differenz zweier Kuben"}
$$
A^3 + B^3 = (A + B)(A^2 - AB + B^2), \qquad
A^3 - B^3 = (A - B)(A^2 + AB + B^2)
$$
Der zweite Faktor, der **falsche Quadrat** genannt wird, hat negative Diskriminante und **keine reellen Wurzeln**, so dass die Aufgliederung nicht weitergeht; das Kriterium mit dem Diskriminierungsführer ist im Kapitel über Polynomgleichungen und -ungleichungen zu finden.

:::dimostrazione
Die Idee ist, die rechte Seite zu entwickeln und zu überprüfen, ob gemischte Terme gelöscht werden:
$$
\begin{aligned}
(A + B)(A^2 - AB + B^2) &= A^3 - A^2 B + A B^2 + A^2 B - A B^2 + B^3 \\[6pt]
&= A^3 + B^3 .
\end{aligned}
$$
Die Formel für die Differenz wird durch Einsetzen von $B$ durch $-B$. Für das falsche Quadrat wird das Quadrat ergänzt:
$$
A^2 - AB + B^2 = \left( A - \frac{B}{2} \right)^2 + \frac{3}{4}\, B^2 .
$$
Wenn $B \neq 0$, der erste addiert ist größer oder gleich Null und der zweite ist positiv, dann $A^2 - AB + B^2 > 0$ für jeden Wert von $A$. Wenn also $A$ enthält die Variable $x$ und $B$ ist eine Konstante nichts, das falsche Quadrat **wird nicht null** für keine $x$ reell. Für $A^2 + AB + B^2$ ist das Konto mit $A + \dfrac{B}{2}$ gleich. Zum Beispiel mit $A = x$ und $B = 2$, es ist $x^2 - 2x + 4 = (x - 1)^2 + 3 \geq 3$.
:::
::::

:::esempio
$x^3 + 8 = (x + 2)(x^2 - 2x + 4)$, $A = x$ und $B = 2$. Ebenso $27x^3 - 1 = (3x - 1)(9x^2 + 3x + 1)$, $A = 3x$ und $B = 1$.
:::

## Polynomdivision

:::teorema{#divisione-tra-polinomi titolo="Division mit Rest"}
Eine Dividende angeben $A(x)$ und ein Teiler $B(x)$ nicht null, existieren und sind *einzigartig* ein **Quotient** $Q(x)$ und ein **Rest** $R(x)$ so dass
$$
\begin{cases}
A(x) = B(x)\, Q(x) + R(x) \\[4pt]
R(x) = 0 \ \text{ oder } \ \deg R < \deg B
\end{cases}
$$
Die Struktur ist die gleiche wie die Teilung mit Rest zwischen ganzen Zahlen. Wenn $R(x) = 0$ die Division **genau ist**und $B(x)$ teilt $A(x)$, d. h. $B$ ist ein**Faktor** von $A$; deshalb ist die Division ein Faktorisierungsinstrument.
:::

:::esempio{titolo="Der Divisionsalgorithmus Schritt für Schritt"}
Division von $A(x) = 2x^3 - 3x^2 + 4x - 5$ mal $B(x) = x^2 - x + 1$. Der erste Term des Quotienten ist das Verhältnis zwischen den **höchster Grad**, $\dfrac{2x^3}{x^2} = 2x$; multipliziert mit dem Trenner $2x$ und das Produkt wird von der Dividende abgezogen:
$$
2x^3 - 3x^2 + 4x - 5 - 2x\,(x^2 - x + 1) = -x^2 + 2x - 5 .
$$
Der Rest ist teilweise $-x^2 + 2x - 5$ Grad $2$, gleich dem Grad des Trenners, dann der Algorithmus **Weiter** Der Präsident. - Das Wort hat Herr Balfe. Der nächste Term des Quotienten beträgt $\dfrac{-x^2}{x^2} = -1$:
$$
-x^2 + 2x - 5 - (-1)(x^2 - x + 1) = x - 4 .
$$
Der neue Teilrest $x - 4$ hat Grad $1$, niedriger als der Teilteiler, also der Algorithmus **termin**. Quotient und Rest sind $Q(x) = 2x - 1$ und $R(x) = x - 4$, dh
$$
2x^3 - 3x^2 + 4x - 5 = (x^2 - x + 1)(2x - 1) + x - 4 .
$$
:::

:::osservazione
Die Dividende wird mit den Graden in absteigender Reihenfolge und den **fehlenden Graden** mit $0$ gezählt. Die Überprüfung verwendet den **Identitätsgrundsatz**: Entwicklung von $B(x)\,Q(x) + R(x)$ sollte $A(x)$, Koeffizienten pro Koeffizienten wiedergefunden werden.
:::

:::osservazione
Wenn $\deg A \geq \deg B$, der Quotient Grad ist die Differenz der Grade, $\deg Q = \deg A - \deg B$. $\deg R < \deg B \leq \deg (BQ)$ ist also $A = BQ + R$ gleich hoch wie $BQ$, was für die Produktregel $\deg B + \deg Q$ ist. In der Division $2x^3 - 3x^2 + 4x - 5$ für $x^2 - x + 1$ der Quotient $2x - 1$ Grad $3 - 2 = 1$, und der Algorithmus erforderte zwei Schritte, einen für jeden Term des Quotient.
:::

## Restsatz und Faktorsatz

::::teorema{#teorema-del-resto titolo="Restsatz"}
Der Rest der Division von $P(x)$ mal $x - c$ ist $P(c)$. Der Rest wird dann durch Berechnung der *nur* Wert $P(c)$, **ohne Division**. Der Rest von $x^3 - 2x + 1$ geteilt $x - 2$ ist $P(2) = 8 - 4 + 1 = 5$.

::grafico{f="x^3-2*x+1" xmin=-2.5 xmax=2.6 ymin=-4 ymax=8 punti="2,5,pieno,P(2) = 5" segmenti="2,0,2,5" titolo="Bei $y = x^3 - 2x + 1$ ist der Rest der Division durch $x - 2$ die Ordinate $P(2) = 5$ des Graphen an der Stelle $2$"}

:::dimostrazione
Für das **Theorem über die Division mit Rest** gibt es $Q(x)$ und $R(x)$ also $P(x) = (x - c)\,Q(x) + R(x)$, mit $R(x) = 0$ oder $\deg R < \deg(x - c) = 1$. In beiden Fällen ist es $R(x)$ eine **Konstante** $R$. Durch die Bewertung der Gleichheit in $x = c$ erhalten Sie
$$
P(c) = (c - c)\,Q(c) + R = 0 + R = R ,
$$
Der Rest **ist also mit** $P(c)$ verbunden.
:::
::::

:::esempio{titolo="Linearer Divisor mit einem Leitkoeffizienten ungleich 1"}
Der Rest der Division von $P(x)$ mal $2x - 1$ ist $P\left( \dfrac{1}{2} \right)$. Tatsächlich $2x - 1 = 2\left( x - \dfrac{1}{2} \right)$, und wenn $P(x) = \left( x - \dfrac{1}{2} \right) Q(x) + R$, dann $P(x) = (2x - 1)\, \dfrac{Q(x)}{2} + R$, mit dem gleichen Rest konstant $R$. Für $P(x) = 4x^3 - 2x + 3$ wird
$$
P\left( \frac{1}{2} \right) = 4 \cdot \frac{1}{8} - 2 \cdot \frac{1}{2} + 3 = \frac{1}{2} - 1 + 3 = \frac{5}{2} ,
$$
Also ist der Rest $\dfrac{5}{2}$. Mit der gleichen Argumentation, der Rest der Division für $ax + b$, mit $a \neq 0$, ist $P\left( -\dfrac{b}{a} \right)$.
:::

:::teorema{#teorema-di-ruffini titolo="Faktorsatz"}
Die Binom $x - c$ teilt $P(x)$ *wenn und nur wenn* $P(c) = 0$, d.h. wenn $c$ eine Wurzel von $P$ ist. Der Bericht folgt dem **Theorem des Restes**, da die Teilung richtig ist, wenn und nur wenn der Rest $P(c)$ null ist. Theorem verbindet Wurzeln mit Faktorisierung: Jede gefundene Wurzel erzeugt einen **Faktor ersten Grades**. Für $P(x) = x^2 - 5x + 6$ ist es $P(2) = 4 - 10 + 6 = 0$, also $x - 2$ teilt $P$; in der Tat $P(x) = (x - 2)(x - 3)$.

::grafico{f="x^2-5*x+6" xmin=-0.5 xmax=5 ymin=-1 ymax=6 punti="2,0,pieno;3,0,pieno" titolo="Die Nullstellen $2$ und $3$ von $P(x) = x^2 - 5x + 6$ sind die Abszissen der Schnittpunkte des Graphen mit der $x$-Achse"}

:::

:::definizione{#molteplicita-di-una-radice titolo="Vielfachheit einer Nullstelle"}
Sowohl $c$ eine Wurzel der Polynom $P$ und $m \geq 1$ ein Ganzer. Die Wurzel $c$ hat **Multiplikarität** $m$ wenn
$$
P(x) = (x - c)^m\, Q(x) \qquad \text{mit } Q(c) \neq 0 ,
$$
Wenn $(x - c)^m$ $P$ und $(x - c)^{m + 1}$ nicht teilen. Eine Wurzel der Vielfachheit $1$ heißt **einfach**, der Vielfachheit $2$ **doppelt**, der Vielfachheit $3$ dreifache. Die Vielfachheit wird durch $x - c$ geteilt, bis der Quotient $c$ als Wurzel nicht mehr hat: die Anzahl der genauen Divisionen ist $m$.

Von der Vielfachheit hängt ab, ob $P$ Zeichen ändert, wenn $x$ durch $c$ geht. Bei $x \neq c$ ist der Faktor $(x - c)^m$ positiv, wenn $m$ *pari*ist und $x - c$ bei $m$*pari* ist. Der Faktor $Q$ wird nicht in $c$ rückgängig gemacht, also hat er bei $x$ ziemlich nahe $c$ $Q(c)$. Wenn also $m$ ungerade ist, $P$ **Cambia Zeichen**in $c$ und das Diagramm überquert die Achse $x$; wenn $m$ gleich ist, $P$**ändert sich kein Zeichen** und das Diagramm berührt die Achse $x$ ohne sie zu überschreiten. Im Kapitel über Polynomgleichungen und -ungleichungen zeigt diese Regel, in welchen Wurzeln sich das Vorzeichen eines Polynoms ändert.
:::

:::esempio
$P(x) = x^3 - 3x^2 + 4 = (x - 2)^2 (x + 1)$. Die Wurzel $2$ ist **double**, da $P(x) = (x - 2)^2\, Q(x)$ mit $Q(x) = x + 1$ und $Q(2) = 3 \neq 0$; die Wurzel $-1$ ist **einfach**, da $P(x) = (x + 1)\,(x - 2)^2$ und $(-1 - 2)^2 = 9 \neq 0$. In der Nähe von $2$ hat das Polynom das Vorzeichen von $3\,(x - 2)^2$, positiv auf beiden Seiten; in der Tat $P(1{,}9) = 0{,}01 \cdot 2{,}9 = 0{,}029$ und $P(2{,}1) = 0{,}01 \cdot 3{,}1 = 0{,}031$. In der Nähe von $-1$ hat das Vorzeichen von $9\,(x + 1)$, das in $-1$ ändert, in der Tat $P(-1{,}1) = 9{,}61 \cdot (-0{,}1) = -0{,}961$ und $P(-0{,}9) = 8{,}41 \cdot 0{,}1 = 0{,}841$.

::grafico{f="x^3-3*x^2+4" xmin=-1.8 xmax=3.3 ymin=-4 ymax=7 punti="-1,0,pieno;2,0,pieno" titolo="Der Graph von $y = x^3 - 3x^2 + 4 = (x - 2)^2 (x + 1)$ schneidet die $x$-Achse an der einfachen Nullstelle $-1$ und berührt sie an der doppelten Nullstelle $2$, ohne sie zu kreuzen"}

:::

:::esempio{titolo="Vielfachheit durch wiederholte Division bestimmen"}
Für $P(x) = x^3 - 3x + 2$ gilt $P(1) = 1 - 3 + 2 = 0$. Zwei Muster der nächsten Ruffini mit $c = 1$ Schäden
$$
\begin{array}{c|ccc|c}
 & 1 & 0 & -3 & 2 \\
1 &  & 1 & 1 & -2 \\ \hline
 & 1 & 1 & -2 & 0
\end{array}
\qquad\qquad
\begin{array}{c|cc|c}
 & 1 & 1 & -2 \\
1 &  & 1 & 2 \\ \hline
 & 1 & 2 & 0
\end{array}
$$
Der erste Quotient $x^2 + x - 2$ ist $0$ in $x = 1$ wert, also ist die zweite Division richtig; der zweite Quotient $x + 2$ ist $3 \neq 0$ in $x = 1$, also wäre eine dritte Division nicht korrekt. Die genaue Division ist zwei, also ist $1$ eine Wurzel **double** und
$$
x^3 - 3x + 2 = (x - 1)^2 (x + 2) .
$$
:::

## Das Horner-Schema

:::definizione{#ruffini titolo="Horner-Schema"}
Die **Horner-Schema** ist das Schema, das die Teilung von $P(x)$ für $x - c$ mit *nur* die Koeffizienten.

1. In der ersten Zeile werden die Koeffizienten von $P$ in absteigender Reihenfolge der Grade mit $0$ anstelle der fehlenden Grade angegeben; die Zahl $c$ wird links geschrieben.
2. Der erste Koeffizienten wird unverändert in der Ergebniszeile angegeben.
3. Die letzte Zahl in der Ergebniszeile wird mit $c$ multipliziert, das Produkt wird in der zweiten Zeile unter dem nächsten Koeffizienten eingetragen und in der Spalte addiert; die Summe fällt in die Ergebniszeile. Der Schritt wiederholt sich bis zur letzten Spalte.
4. Die letzte Nummer der Ergebniszeile ist der **rest**, d. h. $P(c)$; die obigen Zahlen sind die **Koeffizienzen des Quotienten**, der den Grad $\deg P - 1$ hat.
:::

:::esempio{titolo="Das Schema Schritt für Schritt"}
Division von $P(x) = x^3 - 2x^2 - 5x + 6$ mal $x - 1$. Der Trenner hat die Form $x - c$ mit $c = 1$. In der ersten Zeile sind die Koeffizienten $1$, $-2$, $-5$, $6$ und auf der linken Seite die Koeffizienten $c = 1$ zu vermerken.
$$
\begin{array}{c|ccc|c}
 & 1 & -2 & -5 & 6 \\
1 &  & 1 & -1 & -6 \\ \hline
 & 1 & -1 & -6 & 0
\end{array}
$$
Die Ergebniszeile unter der Linie füllt sich von links nach rechts, eine Spalte nach der anderen.

- Erste Spalte: Der Koeffizient $1$ fällt unter die Linie.
- Zweite Spalte: Das letzte Ergebnis ist $1$, also unter $-2$ steht $1 \cdot 1 = 1$; die Summe in der Spalte ist $-2 + 1 = -1$.
- Dritte Spalte: Das letzte Ergebnis ist $-1$, also unter $-5$ steht $-1 \cdot 1 = -1$; die Summe ist $-5 + (-1) = -6$.
- Vierte Spalte: Das letzte Ergebnis ist $-6$, also unter $6$ steht $-6 \cdot 1 = -6$; die Summe ist $6 + (-6) = 0$.

Die ersten drei Zahlen unter der Linie, $1$, $-1$, $-6$, sind die Koeffizienten des Quotient. Die Dividende hat eine $3$, so dass der Quotient $2$ und $x^2 - x - 6$ beträgt. Die letzte Nummer, $0$, ist der Rest, also $x - 1$ **geteilt** $P$ und
$$
x^3 - 2x^2 - 5x + 6 = (x - 1)(x^2 - x - 6) = (x - 1)(x - 3)(x + 2) ,
$$
wo die letzte Gleichheit durch die Entwicklung des Produkts $(x - 3)(x + 2) = x^2 - x - 6$ entsteht.

::grafico{f="x^3-2*x^2-5*x+6" xmin=-2.6 xmax=3.6 ymin=-6 ymax=10 punti="-2,0,pieno;1,0,pieno;3,0,pieno" titolo="Der Graph von $y = x^3 - 2x^2 - 5x + 6$ schneidet die $x$-Achse an den drei Nullstellen $-2$, $1$ und $3$. Jeder Linearfaktor liefert eine davon"}

:::

:::attenzione
Auf der linken Seite des Schemas steht die Zahl $c$, für die der Teiler die Form $x - c$ hat, d.h. die Wurzel des Teilers. Für den $x + 3 = x - (-3)$-Teiler wird $c = -3$ verwendet. Mit $P(x) = x^2 + x - 6$ und $c = -3$ Das Schema ist
$$
\begin{array}{c|cc|c}
 & 1 & 1 & -6 \\
-3 &  & -3 & 6 \\ \hline
 & 1 & -2 & 0
\end{array}
$$
Dabei sind $1 \cdot (-3) = -3$ und $1 + (-3) = -2$, dann $-2 \cdot (-3) = 6$ und $-6 + 6 = 0$. Der Quotient beträgt $x - 2$ und der Rest ist $0$, also $x^2 + x - 6 = (x + 3)(x - 2)$. Mit $c = 3$ berechnet das Schema den Rest $P(3) = 6$, das ist der Rest der Division für $x - 3$.
:::

:::osservazione
Die Ruffini-Regel gilt auch für einen $ax + b$-Teiler mit $a \neq 0$ und $a \neq 1$. Da $ax + b = a\left( x + \dfrac{b}{a} \right)$ durch $x + \dfrac{b}{a}$ geteilt wird und dann der Quotient durch $a$; der Rest ändert sich nicht. Um zu teilen $2x^2 + 3x - 2$ für $2x - 1$ Verwendung $c = \dfrac{1}{2}$:
$$
\begin{array}{c|cc|c}
 & 2 & 3 & -2 \\
\frac{1}{2} &  & 1 & 2 \\ \hline
 & 2 & 4 & 0
\end{array}
$$
Der Quotient der Division für $x - \dfrac{1}{2}$ beträgt $2x + 4$, also $2x - 1$, $\dfrac{2x + 4}{2} = x + 2$, mit $0$ und $2x^2 + 3x - 2 = (2x - 1)(x + 2)$.
:::

## Rationale Nullstellen

::::teorema{#radici-razionali titolo="Rationale Nullstellen bestimmen"}
Sowohl $P(x) = a_n x^n + \dots + a_0$ mit ganzer Koeffizienten, mit $a_0 \neq 0$. Wenn der Bruch $\dfrac{p}{q}$ auf die kleinsten Bedingungen reduziert ist, ist es eine Wurzel von $P$, dann $p$ **teilt das konstante Glied**$a_0$ und $q$**teilt den Koeffizient Director** $a_n$. Das Theorem liefert eine Liste *fertig*von Kandidaten; jeder Kandidat $c$ wird durch Berechnung von $P(c)$ versucht, und für das**Theurem Ruffini** produziert jeder Kandidat mit $P(c) = 0$ Faktor $x - c$. Wenn der Koeffizient $1$ beträgt, sind die rationalen Wurzeln ganze Zahlen, die das konstante Glied teilen.

:::dimostrazione
Die Idee ist, Nenner zu beseitigen und die Gleichheit zu lesen, die als Gleichheit zwischen ganzen Zahlen erreicht wird. Sowohl $P\left( \dfrac{p}{q} \right) = 0$ mit $p$ und $q$ ganzer Erstlinge, d.h. ohne gemeinsame Trennwände größer als $1$ und $q > 0$. Durch Multiplikation der Gleichheit mit $q^n$ erhalten Sie
$$
a_n p^n + a_{n-1} p^{n-1} q + \dots + a_1 p\, q^{n-1} + a_0 q^n = 0 .
$$
Alle Terme außer letzter enthalten den Faktor $p$, also
$$
a_0 q^n = -p \left( a_n p^{n-1} + a_{n-1} p^{n-2} q + \dots + a_1 q^{n-1} \right) ,
$$
und der zweite Faktor der rechten Seite ist eine ganze Zahl; daher teilt $p$ $a_0 q^n$. Jetzt wird die Eigenschaft der ganzen Zahlen verwendet, und wenn eine ganze Zahl ein Produkt teilt und zuerst mit einem der beiden Faktoren ist, dann teilt sie das andere. Da $p$ mit $q$ zuerst ist, ist es auch mit $q^n$, also $p$ **geteilt** $a_0$. Ebenso enthalten alle Terme außer dem ersten Faktor den Faktor $q$, also $q$ teilt er $a_n p^n$; da $q$ mit $p^n$ zuerst ist, ist der Nenner $q$ **geteilt** $a_n$.
:::
::::

:::attenzione
Ein Polynom, dessen Anwärter keine Wurzeln sind, hat keine *rationalen Wurzeln* und kann irrationale reelle Wurzeln haben. Für $x^2 - 2$ geben die Kandidaten $\pm 1$, $\pm 2$ die Werte $-1$ und $2$, die sich von Null unterscheiden, $x^2 - 2 = \left( x - \sqrt{2} \right)\left( x + \sqrt{2} \right)$ jedoch als Differenz zwischen den Quadraten $x$ und $\sqrt{2}$. Die Suche nach rationalen Wurzeln reicht also nicht aus, um festzustellen, dass ein zweiter Grad ohne reelle Wurzeln ist.
:::

:::esempio
$P(x) = 2x^3 + x^2 - 5x + 2$. Die Teile des konstanten Glieds $2$ sind $\pm 1, \pm 2$; die positiven Teile des Leitkoeffizienten $2$ sind $1, 2$. Die Kandidaten sind daher $\pm 1$, $\pm 2$, $\pm\dfrac{1}{2}$. Da $P(1) = 2 + 1 - 5 + 2 = 0$, die Zahl $1$ ist eine **Wurzel** und $x - 1$ teilen $P$. *Nicht* jeder Kandidat ist eine Wurzel: $P(-1) = -2 + 1 + 5 + 2 = 6 \neq 0$.

::grafico{f="2*x^3+x^2-5*x+2" xmin=-2.6 xmax=1.8 ymin=-3 ymax=8 punti="1,0,pieno;-1,6,pieno,P(−1) = 6" etichette="1.15,-0.9,P(1) = 0" segmenti="-1,0,-1,6" titolo="Bei $y = 2x^3 + x^2 - 5x + 2$ ist der Kandidat $1$ eine Nullstelle, der Kandidat $-1$ dagegen nicht, da $P(-1) = 6$ gilt. Der Graph schneidet die $x$-Achse auch an den möglichen Nullstellen $-2$ und $\dfrac{1}{2}$"}

:::

## Strategie zum Faktorisieren

:::definizione{#raccoglimenti titolo="Ausklammern eines gemeinsamen Faktors und Ausklammern in Gruppen"}
Die **Ausklammern eines gemeinsamen Faktors** Es wird ein häufiger Faktor extrahiert, wenn *alle* die Worte:
$$
6x^3 - 4x^2 + 2x = 2x\,(3x^2 - 2x + 1) .
$$
Die **Teilnahme** gruppiert die Terme und sammelt einen Faktor aus jeder Gruppe; die Methode endet, wenn die Gruppen denselben gemeinsamen Faktor verlassen, der sich wiederum wie folgt zusammenfaßt:
$$
x^3 + 2x^2 + 3x + 6 = x^2 (x + 2) + 3\,(x + 2) = (x + 2)(x^2 + 3) .
$$
:::

:::teorema{#trinomio-speciale titolo="Normiertes quadratisches Trinom"}
$$
x^2 + (a + b)\,x + ab = (x + a)(x + b)
$$
Trinom $x^2 + sx + p$ zerfällt mit zwei $a$ und $b$ Zahlen, die sie erfüllen
$$
\begin{cases}
a + b = s \\[2pt]
a \cdot b = p
\end{cases}
$$
Zum Beispiel $x^2 + 5x + 6 = (x + 2)(x + 3)$, da $2 + 3 = 5$ und $2 \cdot 3 = 6$; ähnlich $x^2 - x - 12 = (x + 3)(x - 4)$, da $3 + (-4) = -1$ und $3 \cdot (-4) = -12$.
:::

:::esempio{titolo="Besonderes quadratisches Trinom in zwei Variablen"}
Der trinomische $x^2 - 5xy + 6y^2$, der in der Variable $x$ als Trinom gelesen wird, hat $s = -5y$ und $p = 6y^2$ produziert. Die beiden Terme sind $-2y$ und $-3y$, da $-2y + (-3y) = -5y$ und $(-2y)(-3y) = 6y^2$, also $x^2 - 5xy + 6y^2 = (x - 2y)(x - 3y)$.
:::

:::definizione{#strategia-di-fattorizzazione titolo="Strategie zum Faktorisieren"}
Die Auflösung eines Polynoms geht in der folgenden Reihenfolge vor und nach *alle* Schritt **von der ersten** die erzielten Faktoren.

1. Gesamt-Abstimmung des gemeinsamen Faktors.
2. Anerkennung der bemerkenswerten Produkte: Quadrat und Binom Würfel, Unterschied der Quadrate, Summe und Differenz der Würfel.
3. Für Trinomen der Form $x^2 + sx + p$, Sondertrinom.
4. Mit vier oder mehr Termen, teilweise Wiedergutmachung.
5. Suche nach rationalen Wurzeln und Ruffini-Regel: Jede gefundene Wurzel $c$ produziert Faktor $x - c$ und senkt den Grad des Quotienten um einen. Der Schritt gilt auch für Trinomen zweiten Grades $ax^2 + bx + c$ mit $a \neq 1$ und rationalen Wurzeln, die keine speziellen Trinomen sind.

Die Zerlegung **endet**, wenn jeder Faktor $1$ oder ein Faktor zweiten Grades ist **frei von reellen Wurzeln**; die Anerkennung der Faktoren durch die Diskriminante ist im Kapitel über Polynomgleichungen und -ungleichungen zu finden.
:::

:::esempio{titolo="Eine vollständige Faktorisierung"}
$$
2x^4 + 2x^3 - 12x^2 = 2x^2\,(x^2 + x - 6) = 2x^2\,(x + 3)(x - 2)
$$
Der erste Schritt ist der **Ausklammern eines gemeinsamen Faktors** von $2x^2$. Der Faktor $x^2 + x - 6$ ist ein spezielles **trinomium**, da $3 + (-2) = 1$ und $3 \cdot (-2) = -6$ sich dann in $(x + 3)(x - 2)$ zerlegt haben. Die nicht konstanten Faktoren, d. h. $x$ (die zweimal erscheinen), $x + 3$ und $x - 2$, haben alle Grad $1$, so dass die Aufgliederung **vollständig ist**.

::grafico{f="2*x^4+2*x^3-12*x^2" xmin=-3.6 xmax=2.5 ymin=-35 ymax=15 punti="-3,0,pieno;0,0,pieno;2,0,pieno" titolo="Bei $y = 2x^4 + 2x^3 - 12x^2$ schneidet der Graph an den einfachen Nullstellen $-3$ und $2$ die $x$-Achse. An der Nullstelle $0$, die wegen des Faktors $x^2$ doppelt ist, berührt er die Achse, ohne sie zu kreuzen"}

:::

:::esempio{titolo="Ein Polynom vierten Grades als Summe zweier Quadrate"}
Die Binom-$x^4 + 4$ ist für jeden $x$ positiv, so dass sie keine reellen Wurzeln hat und keine erstklassigen Faktoren hat; sie zerfällt jedoch in zwei zweite Faktoren. Es fügt und entfernt $4x^2$, das ist das doppelte Produkt von $x^2$ und $2$:
$$
\begin{aligned}
x^4 + 4 &= x^4 + 4x^2 + 4 - 4x^2 \\[6pt]
&= \left( x^2 + 2 \right)^2 - (2x)^2 \\[6pt]
&= \left( x^2 - 2x + 2 \right)\left( x^2 + 2x + 2 \right) .
\end{aligned}
$$
Der letzte Schritt ist ein Unterschied von Quadraten mit $A = x^2 + 2$ und $B = 2x$. Die beiden Faktoren sind $(x - 1)^2 + 1$ und $(x + 1)^2 + 1$, also positiv für jede $x$ und haben keine reellen Wurzeln; deshalb ist die Aufgliederung **vollständig**.
:::
