---
titolo: "Reelle Funktionen und ökonomische Modelle"
sommario: "Definitionsbereich, Graph, Umkehrfunktion und Verkettung reeller Funktionen. Wie lassen sich Nachfrage, Angebot, Kosten, Erlöse und Gewinne durch lineare und quadratische Funktionen sowie durch Exponential- und Logarithmusfunktionen beschreiben?"
---

## Mengen und Intervalle

:::definizione{#insiemi titolo="Mengen und Mengenoperationen"}
Eine **Menge** ist eine Zusammenfassung von Objekten, den sogenannten Elementen. Die Schreibweise $x \in A$ bedeutet, dass $x$ ein Element von $A$ ist. Die Schreibweise $A \subseteq B$ bedeutet, dass jedes Element von $A$ auch zu $B$ gehört. Für zwei Mengen $A$ und $B$ gilt:

- die **Union** $A \cup B$ besteht aus den Elementen, die sich in $A$ oder in $B$ befinden;
- Der **-Durchschnitt** $A \cap B$ besteht aus den Elementen, die sowohl in $A$ als auch in $B$ enthalten sind;
- Die **Differenz** $A \setminus B$ besteht aus den Elementen von $A$, die nicht in $B$ sind.

Die Zahlensätze, die im Kurs verwendet werden, sind $\mathbb{N} \subseteq \mathbb{Z} \subseteq \mathbb{Q} \subseteq \mathbb{R}$, das heißt, die natürlichen Zahlen, die ganzen Zahlen, die rationalen Zahlen und die reellen Zahlen. Die Lösungen eines Systems von Ungleichungen bilden die *Schnittstelle* der Lösungen der individuellen Ungleichungen, weil sie alle gleichzeitig befriedigen müssen. Für die vollständige Theorie der Sätze, siehe das Argument auf Sätze in Mathematische Analyse 1.
:::

:::definizione{#intervalli titolo="Intervalle"}
Ein **Interval** ist ein Satz von reellen Zahlen zwischen zwei Endpunkten. Für $a < b$:
$$
[a, b] = \{x \in \mathbb{R} : a \leq x \leq b\},
\qquad
(a, b) = \{x \in \mathbb{R} : a < x < b\},
$$
$[a, b)$ enthält den Endpunkt $a$, nicht aber $b$, und $(a, b]$ enthält $b$, nicht aber $a$. Ungebundene Intervalle sind Strahlen wie $[a, +\infty) = \{x \in \mathbb{R} : x \geq a\}$ und $(-\infty, b) = \{x \in \mathbb{R} : x < b\}$; die Symbole $\pm\infty$ sind keine Zahlen, so dass sie nie zu einem Intervall gehören. Die produzierten oder verkauften Mengen sind nicht negativ, so dass die Variablen in den Wirtschaftsmodellen normalerweise $[0, +\infty)$ liegen.
:::

## Funktionen, Definitionsbereich und Graph

:::definizione{#funzione titolo="Reelle Funktion einer reellen Variablen"}
$A \subseteq \mathbb{R}$ und $B \subseteq \mathbb{R}$. Eine **Funktion** $f : A \to B$ mit *alle* $x \in A$ *eins und eins* Element $f(x) \in B$. Die Aussage $A$ ist die **domain**, $x$ die **unabhängige Variable**und $f(x)$ das**Bild** von $x$. Die Menge aller Bilder,
$$
f(A) = \{f(x) : x \in A\},
$$
ist der **Bereich** der Funktion und ist in $B$ enthalten. Zum Beispiel $f(x) = x^2$, definiert auf $\mathbb{R}$, hat Bereich $[0, +\infty)$, weil ein Quadrat nie negativ ist und jede Zahl $y \geq 0$ das Quadrat von $\sqrt{y}$ ist.
:::

:::definizione{#grafico titolo="Graph einer Funktion"}
Der **graph** von $f : A \to \mathbb{R}$ ist die Punktefolge in der Ebene
$$
G_f = \{(x, f(x)) : x \in A\} .
$$
Denn jeder $x$ = ein Wert, jede vertikale Gerade $x = x_0$ trifft die Grafik in *mehr als* einen Punkt, genau genommen an einem Punkt, wenn $x_0 \in A$ und in keinem, wenn $x_0 \notin A$. Deshalb ist ein Umfang nicht das Diagramm einer Funktion $y = f(x)$, während seine obere Halbkreis es ist. Punkt $(x_0, y_0)$ gehört zu Diagramm *wenn und nur wenn* $x_0 \in A$ und $y_0 = f(x_0)$; mit $f(x) = x^2 - 3$ gehört Punkt $(2, 1)$ zu Diagramm, weil Punkt $2^2 - 3 = 1$, Punkt $(1, 1)$ nicht, weil $1^2 - 3 = -2$.

::grafico{f="sqrt(4-x^2)" curve="2*cos(t),2*sin(t),0,6.29" segmenti="1,-2.6,1,2.6" punti="1,1.732,pieno;1,-1.732,pieno" xmin=-3 xmax=3 ymin=-3 ymax=3 uguale=1 legenda="y = \sqrt{4 - x^2};x^2 + y^2 = 4" titolo="Die Gerade $x = 1$ schneidet den Kreis $x^2 + y^2 = 4$ in zwei Punkten. Der Kreis ist daher kein Funktionsgraph. Den Halbkreis $y = \sqrt{4 - x^2}$ schneidet sie in genau einem Punkt"}

:::

## Monotonie, Umkehrfunktion und Verkettung

:::definizione{#monotonia titolo="Monoton wachsende und fallende Funktionen"}
$f$ werden auf einem Intervall von $I$ definiert. Die Funktion ist **zunehmen** von $I$, wenn für jede $x_1, x_2 \in I$
$$
x_1 < x_2 \implies f(x_1) < f(x_2),
$$
und es ist **strikt rückläufig** wenn $x_1 < x_2$ impliziert $f(x_1) > f(x_2)$. Mit den nicht-strikten Ungleichungen $f(x_1) \leq f(x_2)$ und $f(x_1) \geq f(x_2)$ wird die Funktion **nicht-verringernd**bzw.**nicht-ansteigend** genannt. Zum Beispiel $x^3$ wächst auf $\mathbb{R}$, während $\dfrac{1}{x}$ auf $(0, +\infty)$ abnimmt, weil $0 < x_1 < x_2$ $\dfrac{1}{x_1} > \dfrac{1}{x_2}$ ist.
:::

:::definizione{#iniettiva titolo="Injektive Funktion"}
Eine Funktion $f : A \to \mathbb{R}$ ist **injizieren**, wenn verschiedene Werte der Variablen unterschiedliche Bilder haben:
$$
x_1 \neq x_2 \implies f(x_1) \neq f(x_2) .
$$
Jede horizontale Gerade entspricht ihrem Graphen in * höchstens* einem Punkt. Eine zunehmende oder abnehmende Funktion auf einem Bereich ist injektiv, da zwei verschiedene Werte $x_1 < x_2$ Bilder von einem kleineren als dem anderen haben. Die Funktion $f(x) = x^2$ ist *nicht* injektiv auf $\mathbb{R}$, weil $f(-2) = f(2) = 4$, während es auf $[0, +\infty)$, wo es steigt injektiv ist.
:::

:::definizione{#funzione-inversa titolo="Umkehrfunktion"}
$f : A \to \mathbb{R}$ injizieren lassen, mit Bereich $f(A)$. Die **inverse Funktion** $f^{-1} : f(A) \to A$ weist jedem $y \in f(A)$ das einzigartige $x \in A$ so zu, dass $f(x) = y$:
$$
f^{-1}(y) = x \iff f(x) = y .
$$
Um sie zu finden, löst sich die Gleichung $y = f(x)$ im Vergleich zu $x$. Wenn man $f$ und dann $f^{-1}$ anwendet, kehrt man zum Ausgangswert zurück, also $f^{-1}(f(x)) = x$ für jeden $x \in A$ und $f(f^{-1}(y)) = y$ für jeden $y \in f(A)$. Das Diagramm von $f^{-1}$ mit der Variablen zurück auf der horizontalen Achse ist das symmetrische Diagramm von $f$ gegenüber der Geraden $y = x$, denn Punkt $(x, y)$ liegt auf dem Diagramm von $f$ genau, wenn $(y, x)$ auf dem Diagramm von $f^{-1}$ steht.
:::

:::esempio{titolo="Umkehrfunktion einer linearen Funktion"}
Die Funktion $f(x) = 2x + 3$ steigt auf $\mathbb{R}$, so dass es injektive ist, und sein Bereich ist $\mathbb{R}$. Die Lösung $y = 2x + 3$ für $x$ ergibt
$$
f^{-1}(y) = \frac{y - 3}{2}, \qquad y \in \mathbb{R} .
$$
Als Scheck, $f(1) = 5$ und $f^{-1}(5) = \dfrac{5 - 3}{2} = 1$. Das gleiche Verfahren, das auf die Nachfragefunktion $q = 100 - 4p$ angewendet wird, gibt die umgekehrte Nachfrage $p = 25 - \dfrac{q}{4}$ an, d. h. den Preis, zu dem die Menge $q$ verkauft wird.
:::

:::definizione{#funzione-composta titolo="Verkettete Funktion"}
$f : A \to \mathbb{R}$ und $g : B \to \mathbb{R}$ und $x \in A$ so sein, dass $f(x) \in B$. Die **Composit-Funktion** $g \circ f$ gilt zuerst $f$ und dann $g$:
$$
(g \circ f)(x) = g(f(x)) .
$$
Die Definitionsmenge besteht aus $x \in A$, für die $f(x)$ in der Definitionsmenge $g$ liegt. Die Reihenfolge der Zusammensetzung ist wichtig. Mit $f(x) = x + 1$ und $g(x) = x^2$ haben wir beispielsweise $g(f(x)) = (x + 1)^2$ und $f(g(x)) = x^2 + 1$, die verschiedene Funktionen sind.
:::

## Lineare Funktionen

:::definizione{#funzione-lineare titolo="Lineare Funktion und Steigung"}
Eine **lineare Funktion** (genauer gesagt) ist eine Funktion der Form
$$
f(x) = m x + k, \qquad m, k \in \mathbb{R},
$$
und sein Graph ist eine Zeile. Die Zahl $k = f(0)$ ist das **Intercept**, das heißt die vertikale Koordinaten des Punktes, an dem die Linie die vertikale Achse überquert. Der Punkt $m$ ist die **Slope**. Für zwei Werte $x_1 \neq x_2$ ist das Verhältnis zwischen der Veränderung in $f$ und der Veränderung in der Variable
$$
\frac{f(x_2) - f(x_1)}{x_2 - x_1} = \frac{m x_2 - m x_1}{x_2 - x_1} = m ,
$$
$m$ ist also die konstante Veränderung in $f$ für jede Erhöhung der Variablen um eine Einheit. Wenn $m > 0$ die Funktion steigt, wenn $m < 0$ sie sinkt, wenn $m = 0$ sie konstant ist. In den ökonomischen Modellen hat ein linearer Kosten $C(q) = 200 + 12q$ einen Abfang von $200$, die Fixkosten und eine Steigung von $12$, die Kosten jeder zusätzlichen Einheit.

::grafico{f="0.5*x+1" punti="0,1,pieno;2,2,pieno;6,4,pieno" segmenti="2,2,6,2;6,2,6,4" etichette="3.4,1.6,Δx = 4;6.2,3,Δy = 2" xmin=-2 xmax=8 ymin=-1 ymax=6 legenda="y = \dfrac{1}{2}\,x + 1" titolo="Für $f(x) = \dfrac{1}{2}\,x + 1$ ist der Achsenabschnitt $1$. Einer Zunahme um $\Delta x = 4$ entspricht $\Delta y = 2$, also ist die Steigung $\dfrac{2}{4} = \dfrac{1}{2}$"}

:::

:::teorema{#retta-per-due-punti titolo="Gerade durch zwei Punkte"}
$(x_1, y_1)$ und $(x_2, y_2)$ sollen zwei Punkte mit $x_1 \neq x_2$ sein. Es gibt nur eine lineare Funktion, deren Graphen beide durchläuft:
$$
f(x) = y_1 + m\,(x - x_1),
\qquad
m = \frac{y_2 - y_1}{x_2 - x_1} .
$$
Die Steigung wird durch die beiden Punkte fixiert, weil sie das Verhältnis zwischen der Änderung in $y$ und der Änderung in $x$ entsprechen muss; sobald $m$ bekannt ist, ist die Linie durch $(x_1, y_1)$ mit dieser Steigung einzigartig. Ersetzt man, überprüft man, dass $f(x_1) = y_1$ und $f(x_2) = y_1 + (y_2 - y_1) = y_2$. So hat die Linie durch $(1, 3)$ und $(4, 9)$
$$
m = \frac{9 - 3}{4 - 1} = 2,
\qquad
f(x) = 3 + 2\,(x - 1) = 2x + 1 .
$$
:::

## Quadratische Funktionen

:::teorema{#vertice-parabola titolo="Scheitelpunkt der Parabel"}
Sowohl $f(x) = a x^2 + b x + c$ mit $a \neq 0$. Der Graph ist eine Parabel mit einer vertikalen Achse und einem Scheitelpunkt an der Stelle
$$
x_V = -\frac{b}{2a},
\qquad
y_V = f(x_V) = c - \frac{b^2}{4a} .
$$

- Wenn $a > 0$ die Parabel nach oben öffnet und $y_V$ der **Minimalwert** von $f$ ist.
- Wenn $a < 0$ die Parabel nach unten öffnet und $y_V$ der **maximale Wert** von $f$ ist.

Die Formeln folgen aus dem Ausfüllen des Quadrats:
$$
\begin{aligned}
a x^2 + b x + c
&= a \left( x^2 + \frac{b}{a}\,x \right) + c \\[6pt]
&= a \left( x + \frac{b}{2a} \right)^2 - \frac{b^2}{4a} + c .
\end{aligned}
$$
Das Quadrat $\left( x + \dfrac{b}{2a} \right)^2$ ist nicht negativ und wird nur ** für $x = -\dfrac{b}{2a}$ gestrichen; daher ist $a > 0$ der Wert $c - \dfrac{b^2}{4a}$ der kleinste Wert, den $f$ annimmt, und $a < 0$ der größte. Die quadratischen Funktionen beschreiben Einnahmen und Gewinne, wenn der Preis linear von der Menge abhängt, und der Scheitelpunkt gibt die Menge, die sie maximiert.

::grafico{f="-x^2+4*x+1" punti="2,5,pieno;-0.236,0,pieno;4.236,0,pieno" segmenti="2,0,2,5" xmin=-2 xmax=6 ymin=-4 ymax=6 titolo="Für die Parabel $f(x) = -x^2 + 4x + 1$ gilt $a < 0$. Daher ist der Scheitel $(2, 5)$ der Hochpunkt. Die Nullstellen sind $2 \pm \sqrt{5}$"}

:::

:::esempio{titolo="Nullstellen und Vorzeichen einer quadratischen Funktion"}
Die Nullstellen von $f(x) = a x^2 + b x + c$ sind die Lösungen der Gleichung $a x^2 + b x + c = 0$, und sie hängen vom Diskriminant $\Delta = b^2 - 4ac$ ab.

- Wenn $\Delta > 0$ zwei Nullen $x_1 < x_2$ und $f$ haben das Vorzeichen $a$ außerhalb des Intervalls $[x_1, x_2]$ und das entgegengesetzte Vorzeichen innen.
- Wenn $\Delta = 0$ nur eine Null ist, hat der Wirbel und anderswo $f$ das Vorzeichen $a$.
- Wenn $\Delta < 0$ keine Nullen und $f$ hat das Vorzeichen $a$ überall.

Für $f(x) = x^2 - 2x - 3$ haben wir $\Delta = 4 + 12 = 16 > 0$ und die Nullstellen sind $-1$ und $3$. Da $a = 1 > 0$ ist die Funktion positiv für $x < -1$ und für $x > 3$, negativ für $-1 < x < 3$.
:::

## Potenzen, Exponentialfunktionen und Logarithmen

:::definizione{#esponenziale titolo="Exponentialfunktion"}
Sowohl $a > 0$ mit $a \neq 1$. Die **Exponentialfunktion** mit Basis $a$ ist
$$
f(x) = a^{x}, \qquad x \in \mathbb{R} .
$$
Es ist immer positiv und ist $1$ in $x = 0$; es ist größer, wenn $a > 1$ und monoton fallend, wenn $0 < a < 1$. Die Eigenschaften der Potenzen werden $a^{x + y} = a^{x} a^{y}$ und $(a^{x})^{y} = a^{xy}$. Die Eigenschaft, die das Exponential charakterisiert, ist, dass in gleichen Abständen der Variable entsprechen *Berichte* die gleichen Werte; $\dfrac{a^{x + 1}}{a^{x}} = a$ für alle $x$. Ein Kapital von $1000$ Euro investiert zu $5\%$ jährlich, mit Zinsen, die zum Kapital am Ende jedes Jahres hinzugefügt werden, nach $t$ Jahren ist $1000 \cdot 1{,}05^{t}$ Euro, weil jedes Jahr das Kapital wird mit $1{,}05$ multipliziert. Die am häufigsten verwendete Basis für die Analyse ist die Zahl $e \approx 2{,}718$, die im Thema Grenzwerte als Rand definiert wird.
:::

:::definizione{#logaritmo titolo="Logarithmus"}
Sia $a > 0$ mit $a \neq 1$ und $y > 0$. Der **logarithm** zu Basis $a$ von $y$ ist der Exponent, zu dem $a$ angehoben wird, um $y$ zu erhalten:
$$
\log_a y = x \iff a^{x} = y .
$$
Die Funktion $\log_a$, definiert für $y > 0$, ist die Umkehrung des Exponentials mit Basis $a$; man schreibt $\ln$ für den Logarithmus zu Basis $e$. Für $x, y > 0$ haben wir
$$
\log_a (xy) = \log_a x + \log_a y,
\qquad
\log_a \frac{x}{y} = \log_a x - \log_a y,
\qquad
\log_a x^{k} = k \log_a x ,
$$
und die Änderung der Basisformel $\log_a x = \dfrac{\ln x}{\ln a}$. Der Logarithmus wird verwendet, um einen unbekannten Exponenten zu finden. So verdoppelt sich beispielsweise die Investition in die Definition einer exponentiellen Funktion, wenn $1{,}05^{t} = 2$, und die Übernahme des Logarithmus beider Seiten ergibt
$$
t = \frac{\ln 2}{\ln 1{,}05} \approx 14{,}2 \text{ Jahre} .
$$

::grafico{f="exp(x);log(x)" segmenti="-3,-3,5,5" punti="0,1,pieno;1,0,pieno" xmin=-3 xmax=5 ymin=-3 ymax=5 uguale=1 legenda="y = e^{x};y = \ln x" titolo="Die Graphen von $e^{x}$ und $\ln x$ sind symmetrisch zur Geraden $y = x$, da die Funktionen zueinander invers sind"}

:::

:::osservazione{#crescita-lineare-esponenziale titolo="Lineares und exponentielles Wachstum"}
Für jede Zunahme der Variablen um eine Einheit wächst eine lineare Funktion um einen festen *Amount*und ein Exponential mit Basis $a > 1$ um einen festen*Prozentsatz*. Aus diesem Grund übersteigt das Exponential von einem Wert der Variablen anwärts jede lineare Funktion. Die Funktionen $1000 \cdot 1{,}05^{t}$ und $1000 + 50\,t$ sind beide gleich $1000$ für $t = 0$ und $1050$ für $t = 1$, aber nach $40$ Jahren ist der erste Wert etwa $7040$ Euro und der zweite $3000$ Euro. Die beiden Modelle beschreiben das Zinsgefälle und die einfache Verzinsung, die im Thema Finanzmathematik behandelt werden.

::grafico{f="1000*1.05^x+0*sqrt(x);1000+50*x+0*sqrt(x)" xmin=-5 xmax=45 ymin=-1000 ymax=9000 nomi="t,M" legenda="M = 1000 \cdot 1{,}05^{t};M = 1000 + 50\,t" titolo="Kapital von $1000$ Euro bei $5\%$ Jahreszins mit exponentiellem Wachstum bei Zinseszins und linearem Wachstum bei einfacher Verzinsung"}

:::

## Maximaler Definitionsbereich

:::definizione{#dominio-naturale titolo="Maximaler Definitionsbereich"}
Wenn eine Funktion nur durch ihre Formel gegeben wird, ist ihre **maximale Definitionsmenge** die Menge der reellen Zahlen $x$, für die die Formel Sinn macht. Die zu verhängenden Bedingungen sind:

- die Nenner sind von Null verschieden;
- Die Argumente der Indexwurzeln sind größer oder gleich Null.
- Die Logarithmenargumente sind sehr positiv.

Wenn es mehr als eine Bedingung gibt, müssen sie alle gleichzeitig halten, so dass die Definitionsmenge die Schnittstelle ihrer Lösungssätze ist. Odd-Index-Wurzeln, Exponentiale und Polynome stellen keine Bedingungen.
:::

:::esempio{titolo="Definitionsbereich bei Wurzel und Logarithmus"}
Für $f(x) = \sqrt{x - 1} + \ln(5 - x)$ benötigt die Wurzel $x - 1 \geq 0$ und der Logarithmus $5 - x > 0$, und die beiden Bedingungen müssen zusammen gelten:
$$
\begin{cases}
x - 1 \geq 0 \\[4pt]
5 - x > 0
\end{cases}
\iff
\begin{cases}
x \geq 1 \\[4pt]
x < 5
\end{cases}
$$
Daher ist die Definitionsmenge das Intervall $[1, 5)$. Der Endpunkt $1$ gehört zur Definitionsmenge, weil $\sqrt{0} = 0$; der Endpunkt $5$ nicht, weil $\ln 0$ nicht definiert ist.
:::

## Nachfrage, Angebot und Marktgleichgewicht

:::definizione{#domanda-offerta titolo="Nachfrage- und Angebotsfunktionen"}
Die **Nachfragefunktion**$q_d(p)$ gibt die Menge eines Gegenstandes, den Verbraucher zum Preis $p$ kaufen; die**Angebotsfunktion** $q_s(p)$ gibt die Menge, die Hersteller zum gleichen Preis verkaufen. Die Nachfrage ist in der Regel rückläufig und das Angebot steigt, und alle Größen sind nicht negativ. In der Wirtschaft wird der Preis in der Regel auf der vertikalen Achse und der Menge auf der horizontalen; das Diagramm der Nachfrage ist dann die umgekehrte Nachfrage, die den Preis nach der Menge gibt. Der Mindestpreis, über dem die Hersteller die Ware anbieten, ist derjenige, bei dem $q_s(p) = 0$; der Höchstpreis, den die Verbraucher zahlen wollen, derjenige ist, in dem $q_d(p) = 0$.
:::

:::definizione{#equilibrio-di-mercato titolo="Marktgleichgewicht"}
Der Markt ist in **Equilibrium** zum Preis $p^*$, zu dem die geforderte Menge der gelieferten Menge entspricht:
$$
q_d(p^*) = q_s(p^*) ,
$$
und die **Gleichgewichtsmenge** beträgt $q^* = q_d(p^*) = q_s(p^*)$. Im Diagramm mit der Menge in scissa und dem Preis in Ordnung, ist der Punkt des Gleichgewichts $(q^*, p^*)$ der Schnittpunkt der Nachfrage- und Angebotskurven. Bei einem Preis über $p^*$ übersteigt das Angebot die Nachfrage (überangebot), bei einem geringeren Preis übersteigt die Nachfrage das Angebot (übernachfrage).
:::

:::esempio{titolo="Gleichgewicht bei linearer Nachfrage und linearem Angebot"}
Die inverse Nachfrage und das inverse Angebot eines guten sind $p = 50 - 2q$ und $p = 10 + 3q$, mit $q \geq 0$. Im Gleichgewicht ist der Preis auf den beiden Kurven gleich, so
$$
50 - 2q = 10 + 3q
\iff
5q = 40
\iff
q^* = 8,
\qquad
p^* = 50 - 2 \cdot 8 = 34 .
$$
Der Markt cleart zu einem Preis von $34$ Euro mit $8$ gehandelten Einheiten. Als Überprüfung der Versorgungskurve $10 + 3 \cdot 8 = 34$. Zu einem Preis von $40$ Euro ist die geforderte Menge $q = \dfrac{50 - 40}{2} = 5$ und die gelieferte Menge $q = \dfrac{40 - 10}{3} = 10$, also gibt es Überangebot von $5$ Einheiten.

::grafico{f="50-2*x+0*sqrt(x*(25-x));10+3*x+0*sqrt(x)" punti="8,34,pieno" segmenti="8,0,8,34;0,34,8,34;5,40,10,40" xmin=-2 xmax=18 ymin=-10 ymax=90 nomi="q,p" legenda="p = 50 - 2q;p = 10 + 3q" titolo="Nachfrage und Angebot schneiden sich im Gleichgewichtspunkt $(8, 34)$. Beim Preis $40$ zeigt die horizontale Strecke zwischen den Kurven den Angebotsüberschuss von $10 - 5 = 5$ Einheiten"}

:::

## Kosten, Erlös und Gewinn

:::definizione{#costo-ricavo-profitto titolo="Kosten, Erlös und Gewinn"}
Für ein Unternehmen, das die Menge $q$ produziert und verkauft:

- am **Gesamtkosten** $C(q)$ die Summe der **Fixkosten** $C(0)$, die nicht abhängig von $q$, und **variable Kosten** $C(q) - C(0)$;
- der **Einnahmen** ist $R(q) = p\,q$, wobei $p$ der Stückpreis ist, konstant unter vollkommenem Wettbewerb oder durch die inverse Nachfrage $p(q)$ gegeben;
- **Profit** ist die Differenz $\pi(q) = R(q) - C(q)$.

Mit dem konstanten Preis $p = 20$ und den Kosten $C(q) = 200 + 12q$, der Gewinn ist $\pi(q) = 20q - 200 - 12q = 8q - 200$, und jede Einheit verkauft bringt $8$ Euro Marge. Mit der umgekehrten Nachfrage $p = 50 - 2q$ ist der Ertrag $R(q) = (50 - 2q)\,q = 50q - 2q^2$, eine quadratische Funktion.
:::

:::definizione{#punto-di-pareggio titolo="Gewinnschwelle"}
Die **Break-even-Menge** (*Break-even-Punkt*) ist die Menge $q_0$, zu der die Einnahmen genau die Kosten decken:
$$
R(q_0) = C(q_0), \qquad \text{also} \qquad \pi(q_0) = 0 .
$$
Bei konstantem Preis $p$ und linearer Kostenfunktion $C(q) = F + c\,q$, bei $F$ den Fixkosten und $c$ den variablen Kosten pro Einheit, und bei $p > c$ ergibt sich die Gleichung $p\,q = F + c\,q$
$$
q_0 = \frac{F}{p - c} .
$$
Der Nenner $p - c$ ist die Spanne für jede Einheit, und Break-even wird erreicht, wenn die Summe der Spannen die Fixkosten deckt. Mit $F = 200$, $p = 20$ und $c = 12$ haben wir $q_0 = \dfrac{200}{8} = 25$, so dass die Firma einen Verlust unter $25$ Einheiten und einen Gewinn über dieser Menge macht.

::grafico{f="20*x+0*sqrt(x);200+12*x+0*sqrt(x)" punti="25,500,pieno" segmenti="25,0,25,500" xmin=-5 xmax=45 ymin=-100 ymax=900 nomi="q,€" legenda="R = 20q;C = 200 + 12q" titolo="Erlös und Kosten stimmen an der Gewinnschwelle $q_0 = 25$ überein und betragen dort jeweils $500$ Euro"}

:::

:::definizione{#costo-medio titolo="Durchschnittskosten"}
Die **Durchschnittskosten** (oder Stück) die Gesamtkosten, geteilt durch die erzeugte Menge:
$$
\bar{C}(q) = \frac{C(q)}{q}, \qquad q > 0 .
$$
Für einen linearen Kosten $C(q) = F + c\,q$ haben wir $\bar{C}(q) = \dfrac{F}{q} + c$. Mit $q$ Zuwächse werden die Fixkosten auf eine größere Anzahl von Einheiten verteilt, so dass die durchschnittlichen Kosten sinken und die variablen Kosten pro Einheit $c$ ohne sie zu erreichen. Mit $C(q) = 200 + 12q$ betragen die durchschnittlichen Kosten $32$ Euro für $q = 10$ und $14$ Euro für $q = 100$. Das Verhalten bei großen $q$ wird mit Randn beschrieben, und die minimalen durchschnittlichen Kosten nichtlinearer Kosten werden bei Ableitungen in Kurvenskizzen gefunden.

::grafico{f="200/x+12+0*sqrt(x)" asintoti="y=12" punti="10,32,pieno;100,14,pieno" xmin=-20 xmax=180 ymin=-5 ymax=45 nomi="q,C̄" legenda="\bar{C}(q) = \dfrac{200}{q} + 12" titolo="Die Durchschnittskosten $\bar{C}(q) = \dfrac{200}{q} + 12$ betragen $32$ Euro für $q = 10$ und $14$ Euro für $q = 100$. Mit steigender Menge nähern sie sich $12$ Euro"}

:::
