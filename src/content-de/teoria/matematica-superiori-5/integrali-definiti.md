---
titolo: "Bestimmte Integrale, Flächen und Volumina"
sommario: "Das bestimmte Integral aus Rechtecksummen herleiten, seine Eigenschaften untersuchen und den Mittelwertsatz sowie den Hauptsatz der Differential- und Integralrechnung anwenden. Wir berechnen Flächeninhalte, Volumina von Rotationskörpern, uneigentliche Integrale und physikalische Größen wie Weglänge, Arbeit und Ladung."
---

## Fläche unter einem Graphen und bestimmtes Integral

:::definizione{#trapezoide titolo="Fläche unter einem Graphen"}
Es sei $f$ eine stetige, nichtnegative Funktion auf dem Intervall $[a, b]$. Das **Flächenstück unter dem Graphen** von $f$ auf $[a, b]$ ist der Bereich der Ebene, den der Graph von $f$, die $x$-Achse und die Geraden $x = a$ und $x = b$ begrenzen. Für $f(x) = x + 1$ auf $[0, 2]$ ist dieses Flächenstück ein rechtwinkliges Trapez mit den parallelen Seiten $f(0) = 1$ und $f(2) = 3$ sowie der Höhe $2$. Sein Flächeninhalt beträgt daher
$$
\frac{(1 + 3) \cdot 2}{2} = 4 .
$$
Der Name kommt von diesem Fall. Wenn der Graph gebogen ist, liefert die Elementargeometrie keine Formel für den Bereich des curvilinearen Trapezes im Allgemeinen, so dass der Bereich mit Zahlen aus Rechtecken angenähert wird.
:::

:::definizione{#somme-inferiori-superiori titolo="Untere und obere Summe"}
$f$ wird stetig auf $[a, b]$ sein. Es teilt sich $[a, b]$ in $n$ gleiche Amplitude
$$
h = \frac{b - a}{n} .
$$
In jedem dieser Intervalle ist $f$ stetig, so dass für Weierstraß’ Theorem ein Wert von mindestens $m_k$ und ein Wert von höchstens $M_k$ mit $k = 1, 2, \ldots, n$. Die **Untere Summe** und **Summe** sind
$$
s_n = \sum_{k=1}^{n} m_k\,h ,
\qquad
S_n = \sum_{k=1}^{n} M_k\,h .
$$
Wenn $f \geq 0$, die Summe $s_n$ der Bereich einer Einheit von Rechtecken ist, die im curvilinearen Trapez enthalten sind, so heißt das *inschriftliche*Bild, und $S_n$ ist der Bereich einer Vereinigung von Rechtecken, die das curvilineare Trapez enthalten, eine*circumcribed* Figur genannt. Die Fläche des kurvilinearen Trapezes liegt daher zwischen $s_n$ und $S_n$.

Für $f(x) = x^2$ auf $[0, 2]$, mit $n = 4$, haben wir $h = \dfrac{1}{2}$. Die Funktion steigt, so dass bei jedem Teilintervall das Minimum am linken Endpunkt und das Maximum am rechten Endpunkt auftritt:
$$
s_4 = \frac{1}{2} \left( 0 + \frac{1}{4} + 1 + \frac{9}{4} \right) = \frac{7}{4} ,
\qquad
S_4 = \frac{1}{2} \left( \frac{1}{4} + 1 + \frac{9}{4} + 4 \right) = \frac{15}{4} .
$$

::grafico{f="x^2+0*sqrt(x*(2-x))" area="(floor(2*x)/2)^2;0;0;1.999" segmenti="0,0.25,0.5,0.25;0.5,1,1,1;1,2.25,1.5,2.25;1.5,4,2,4;0.5,0,0.5,1;1,0,1,2.25;1.5,0,1.5,4;2,0,2,4" xmin=-1 xmax=3 ymin=-1 ymax=5 legenda="y = x^2" titolo="Für $y = x^2$ auf $[0, 2]$ mit $n = 4$ haben die farbigen einbeschriebenen Rechtecke den Gesamtflächeninhalt $s_4 = \dfrac{7}{4}$ und die gestrichelten umbeschriebenen den Gesamtflächeninhalt $S_4 = \dfrac{15}{4}$"}

:::

:::definizione{#integrale-definito titolo="Bestimmtes Integral"}
Wenn die Rechtecke um $n$ wachsen, werden sie enger, und die beiden Summen nähern sich dem Gebiet des Trapezes. Es zeigt sich, dass, wenn $f$ weiter $[a, b]$, die Nachfolger $s_n$ und $S_n$ denselben Grenzwert für $n \to +\infty$; der Beweis an der Universität studiert wird. Diese gemeinsame Grenzwert wird als **Integral definiert** von $f$ $a$ bis $b$ bezeichnet und wird mit
$$
\int_a^b f(x)\,dx = \lim_{n \to +\infty} s_n = \lim_{n \to +\infty} S_n .
$$
Die Zahlen $a$ und $b$ sind die **Integrationsgrenzen**und $f$ der**integrand**. Die Definition gilt für jede stetige Funktion, auch für eine, die nicht positive Werte nimmt, weil die Summen auf die gleiche Weise berechnet werden. Wenn $f \geq 0$, das Integral ist der Bereich des curvilinearen Trapez.

Für $f(x) = x^2$ nach $[0, 2]$ es gilt $h = \dfrac{2}{n}$, und das Minimum in der $k$-der Bereich ist $\left( \dfrac{2(k - 1)}{n} \right)^2$. Die Formel $1^2 + 2^2 + \dots + p^2 = \dfrac{p\,(p + 1)(2p + 1)}{6}$, die durch Induktion nachgewiesen werden kann, gibt
$$
s_n = \frac{8}{n^3} \left( 1^2 + 2^2 + \dots + (n - 1)^2 \right) = \frac{8}{n^3} \cdot \frac{(n - 1)\,n\,(2n - 1)}{6} = \frac{4\,(n - 1)(2n - 1)}{3n^2} .
$$
Als $n \to +\infty$ haben Zähler und Nenner Grad $2$, also ist der Grenzwert das Verhältnis der Koeffizienten von $n^2$, nämlich $\dfrac{8}{3}$. Daher gilt
$$
\int_0^2 x^2\,dx = \frac{8}{3} .
$$
:::

:::osservazione{#integrale-segno titolo="Vorzeichen für Integral und Bereich"}
Wenn $f \leq 0$ auf $[a, b]$, die Zahlen $m_k$ und $M_k$ nicht positiv sind, so sind die Summen und ihr Grenzwert nicht positiv. In diesem Fall ist das Integral das Negativ des Gebiets zwischen dem Graphen und der $x$-Achse. Wenn $f$ das Vorzeichen ändert, entspricht das Integral dem Bereich der Teile über der $x$-Achse minus dem Bereich der Teile darunter. So sind z.B. im Intervall $[0, 2\pi]$ die beiden Regionen zwischen dem Graphen $\sin x$ und der $x$-Achse symmetrisch um den Punkt $(\pi, 0)$ und haben den gleichen Bereich, so dass die
$$
\int_0^{2\pi} \sin x\,dx = 0 .
$$

::grafico{f="sin(x)" area="sin(x);0;0;6.2832" etichette="1.57,0.4,+;4.71,-0.4,−" punti="3.1416,0,pieno" xmin=-1 xmax=7 ymin=-2 ymax=2 legenda="y = \sin x" titolo="In $[0, 2\pi]$ sind die Flächen oberhalb und unterhalb der Achse gleich groß. Daher beträgt das Integral von $\sin x$ über $[0, 2\pi]$ genau $0$"}

:::

## Eigenschaften des bestimmten Integrals

:::teorema{#proprieta-integrale titolo="Eigenschaften des bestimmten Integrals"}
Nach Definition
$$
\int_a^a f(x)\,dx = 0 ,
\qquad
\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx .
$$
$f$ und $g$ werden in einem Intervall mit $a$, $b$ und $c$ stetig sein, und $k$ werden eine reelle Zahl sein. Die folgenden Eigenschaften halten.

- **Linearität**: $\displaystyle\int_a^b \big( f(x) + g(x) \big)\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx$ und $\displaystyle\int_a^b k\,f(x)\,dx = k \int_a^b f(x)\,dx$.
- **Hinzufügung in Bezug auf das Intervall**: $\displaystyle\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$.
- **Vergleich**: wenn $a < b$ und $f(x) \leq g(x)$ für jede $x$ von $[a, b]$, dann $\displaystyle\int_a^b f(x)\,dx \leq \int_a^b g(x)\,dx$.

Die Eigenschaften folgen den ähnlichen Eigenschaften der Summen, die an der Grenzwert gehen. Linearität ermöglicht es, die Summe eines Wortes auf einmal zu berechnen. Zum Beispiel $\displaystyle\int_0^2 x\,dx = 2$, weil es die Fläche des Dreiecks von Eckpunkten $(0, 0)$, $(2, 0)$ und $(2, 2)$; zusammen mit $\displaystyle\int_0^2 x^2\,dx = \dfrac{8}{3}$ erhalten Sie
$$
\int_0^2 \left( 3x^2 - 2x \right) dx = 3 \cdot \frac{8}{3} - 2 \cdot 2 = 4 .
$$
Vergleich gibt eine Möglichkeit, ein Integral zu schätzen, ohne es zu bewerten. Für $0 \leq x \leq 1$ gilt $x^2 \leq x$, also $\displaystyle\int_0^1 x^2\,dx \leq \int_0^1 x\,dx = \dfrac{1}{2}$.
:::

## Mittelwertsatz der Integralrechnung

:::richiamo{titolo="Extremwertsatz von Weierstraß"}
Wenn $f$ auf dem geschlossenen, beschränkten Intervall $[a, b]$ stetig ist, dann hat $f$ Extrema auf $[a, b]$, einen Mindestwert $m$ und einen Höchstwert $M$.
:::

:::richiamo{titolo="Zwischenwertsatz"}
Wenn $f$ auf dem geschlossenen, gebundenen Intervall $[a, b]$ stetig ist, dann nimmt $f$ jeden Wert zwischen seinem Minimum und Maximum.
:::

::::teorema{#teorema-media titolo="Mittelwertsatz der Integralrechnung"}
$f$ wird im Intervall $[a, b]$ stetig sein. Dann gibt es mindestens einen Punkt $c$ in $[a, b]$, so dass
$$
\int_a^b f(x)\,dx = (b - a) \cdot f(c) .
$$
Die Zahl $\dfrac{1}{b - a} \displaystyle\int_a^b f(x)\,dx = f(c)$ wird als der **Durchschnittswert** von $f$ auf $[a, b]$ bezeichnet. Wenn $f \geq 0$, der Satz sagt, dass das Rechteck mit Basis $[a, b]$ und Höhe $f(c)$ hat die gleiche Fläche wie die curvilineare trapezoid. Für $f(x) = x^2$ nach $[0, 2]$ der Mittelwert ist $\dfrac{1}{2} \cdot \dfrac{8}{3} = \dfrac{4}{3}$, und der Gleichung $c^2 = \dfrac{4}{3}$ mit $c$ in $[0, 2]$ man erhält $c = \dfrac{2}{\sqrt{3}} = \dfrac{2\sqrt{3}}{3} \approx 1{,}15$.

::grafico{f="x^2" area="x^2;0;0;2" segmenti="0,1.3333,2,1.3333;2,0,2,1.3333;1.1547,0,1.1547,1.3333" punti="1.1547,1.3333,pieno" xmin=-1 xmax=3 ymin=-1 ymax=5 legenda="y = x^2" titolo="Die Fläche unter dem Graphen von $y = x^2$ auf $[0, 2]$ und das gestrichelte Rechteck der Höhe $\dfrac{4}{3}$ haben denselben Flächeninhalt $\dfrac{8}{3}$. Die Höhe ist der Wert von $f$ an der Stelle $c = \dfrac{2\sqrt{3}}{3}$"}

:::dimostrazione
Die Idee ist zu zeigen, dass der Mittelwert zwischen dem Minimum und maximal $f$ liegt, dann verwenden Sie den Zwischenwert Satz.

Mit dem Extremwertsatz, hat die Funktion $f$ Extrema auf $[a, b]$, erreicht ein Minimum $m$ und maximal $M$, also $m \leq f(x) \leq M$ für alle $x$ in $[a, b]$. Die Anwendung der Vergleichseigenschaft auf die konstanten Funktionen $m$ und $M$ ergibt
$$
\int_a^b m\,dx \leq \int_a^b f(x)\,dx \leq \int_a^b M\,dx .
$$
Das Integral einer positiven Konstante ist der Bereich eines Rechtecks der Basis $b - a$, und die gleiche Berechnung mit Summen hält für jede Konstante. Daher gilt
$$
m\,(b - a) \leq \int_a^b f(x)\,dx \leq M\,(b - a) .
$$
Die Unterscheidung durch $b - a$, die positiv ist, gibt
$$
m \leq \frac{1}{b - a} \int_a^b f(x)\,dx \leq M .
$$
Der Mittelwert liegt also zwischen dem Minimum und dem Maximum von $f$. Für der Satz der mittleren Werte $f$ wird jeder Wert zwischen $m$ und $M$ angenommen, so dass es einen Punkt $c$ von $[a, b]$ gibt, in dem $f(c)$ dem Mittelwert entspricht. Das Multiplikationsergebnis ergibt sich durch $b - a$.
:::
::::

## Integralfunktion und Hauptsatz

:::definizione{#funzione-integrale titolo="Integralfunktion"}
Sowohl $f$ stetig im Bereich $I$ und $a$ ein Punkt $I$. Für jede $x$ von $I$ kann das Integral von $f$ von $a$ zu $x$, und Sie erhalten eine Funktion von $x$, **Integralfunktion** von $f$ mit einem Startpunkt $a$:
$$
F(x) = \int_a^x f(t)\,dt .
$$
Die Variable der Integration wird mit $t$ bezeichnet, weil der Buchstabe $x$ die obere Schranke bezeichnet. Es ist immer $F(a) = 0$. Wenn $f \geq 0$ und $x > a$, die Zahl $F(x)$ ist der Bereich des curvilinearen Trapez unter $f$ auf $[a, x]$.

Für $f(t) = t$ und $a = 0$, mit $x > 0$, ist der Trapez das Dreieck der Scheitelpunkt $(0, 0)$, $(x, 0)$ und $(x, x)$, also $F(x) = \dfrac{x^2}{2}$. Es wird festgestellt, dass $F'(x) = x = f(x)$; das folgende Theorem zeigt, dass diese Gleichheit gilt für jede Funktion fortgesetzt.

::grafico{f="x" area="x;0;0;3" punti="3,0,pieno,x;3,3,pieno" nomi="t,y" xmin=-1 xmax=4 ymin=-1 ymax=4 uguale=1 legenda="y = t" titolo="Der Wert der Integralfunktion $F(x) = \int_0^x t\,dt$ bei $x = 3$ ist der Flächeninhalt des farbigen Dreiecks, also $\dfrac{9}{2}$"}

:::

::::teorema{#teorema-fondamentale titolo="Hauptsatz der Differential- und Integralrechnung"}
$f$ werden auf dem Intervall $I$ stetig sein, $a$ einen Punkt in $I$ sein und $F(x) = \displaystyle\int_a^x f(t)\,dt$. Dann ist $F$ in $I$ differenzierbar und
$$
F'(x) = f(x) \qquad \text{für alle } x \text{ von } I .
$$
Die Akkumulationsfunktion ist daher eine Stammfunktion von $f$, und jede Funktion, die stetig in einem Intervall ist, hat mindestens eine Stammfunktion. Der Satz, auch *Torricelli-Barrow-Theorem* genannt, ermöglicht es, eine Akkumulationsfunktion zu untersuchen, ohne das Integral zu bewerten. So hat die Funktion $F(x) = \displaystyle\int_0^x e^{-t^2}\,dt$ die Ableitung $F'(x) = e^{-x^2}$, was für jeden $x$ positiv ist, also ist $F$ **Zunahme** auf $\mathbb{R}$. Für $e^{-t^2}$ gibt es keine Stammfunktion, das mit elementaren Funktionen ausgedrückt werden kann.

:::dimostrazione
Die Idee ist, den Differenzquotienten von $F$ als Mittelwert von $f$ zu schreiben und dann die Stetigkeit von $f$ zu verwenden.

$x$ sei ein Punkt in $I$ und $h \neq 0$ sei ein Anstieg, so dass $x + h$ in $I$ sei. Durch zusätzliches Überschreiten von Intervallen,
$$
F(x + h) - F(x) = \int_a^{x + h} f(t)\,dt - \int_a^{x} f(t)\,dt = \int_x^{x + h} f(t)\,dt .
$$
Betrachten wir $h > 0$. Mit dem Mittelwert des Satzes für Integrale, der auf das Intervall $[x, x + h]$ angewendet wird, ergibt sich in diesem Intervall ein Punkt $c_h$, so dass
$$
\int_x^{x + h} f(t)\,dt = h \cdot f(c_h) .
$$
Für $h < 0$ gilt der Satz im Bereich $[x + h, x]$ und es wird die gleiche Gleichheit erreicht, weil der Austausch der Extreme das Vorzeichen des Integralen ändert. In beiden Fällen ist das inkrementale Verhältnis
$$
\frac{F(x + h) - F(x)}{h} = f(c_h) .
$$
Der Punkt $c_h$ liegt zwischen $x$ und $x + h$, so dass sie $x$ als $h \to 0$ annähert. Da $f$ in $x$ fortfährt, ist es $f(c_h) \to f(x)$. Daher nähert sich der Differenzquotient $f(x)$, d.h. $F'(x) = f(x)$.
:::
::::

:::osservazione{#derivata-estremo-variabile titolo="Ein Integral mit extremer Variable"}
Ist die obere Schranke eine differenzierbare Funktion $g(x)$, so ist die Funktion $G(x) = \displaystyle\int_a^{g(x)} f(t)\,dt$ die Zusammensetzung von $F(x) = \displaystyle\int_a^x f(t)\,dt$ mit $g$. Durch die Kettenregel und der Hauptsatz,
$$
G'(x) = f\big( g(x) \big) \cdot g'(x) .
$$
Zum Beispiel, für $G(x) = \displaystyle\int_0^{x^2} \sin t\,dt$ ist es $G'(x) = \sin\left( x^2 \right) \cdot 2x$. Wenn die untere Schranke die Variable ist, wenden Sie die Grenzwerte um und ändern Sie das Vorzeichen.
:::

:::richiamo{titolo="Funktionen mit abgeleiteten Nullen"}
Wenn $G$ im Bereich $I$ und $G'(x) = 0$ für jede $x$ $I$ differenziert werden kann, dann ist $G$ in $I$ konstant.
:::

::::teorema{#formula-fondamentale titolo="Grundformel der Integralrechnung"}
$f$ wird stetig auf $[a, b]$ und $G$ wird jede Stammfunktion von $f$ auf $[a, b]$. Dann gilt
$$
\int_a^b f(x)\,dx = G(b) - G(a) .
$$
Der Unterschied $G(b) - G(a)$ wird auch durch $\Big[ G(x) \Big]_a^b$ bezeichnet. Die Formel reduziert die Bewertung eines bestimmten Integrals, um eine Stammfunktion zu finden, wie im Kapitel über unbestimmte Integrale diskutiert, ohne irgendeine Summen zu berechnen. Zum Beispiel
$$
\int_0^2 x^2\,dx = \left[ \frac{x^3}{3} \right]_0^2 = \frac{8}{3} - 0 = \frac{8}{3} ,
\qquad
\int_0^{\pi} \sin x\,dx = \Big[ -\cos x \Big]_0^{\pi} = 1 - (-1) = 2 ,
$$
und der erste Wert stimmt mit dem mit niedrigeren Summen erhaltenen überein. Die Additive Konstante im Stammfunktion wirkt sich nicht auf das Ergebnis aus, weil sie in der Differenz absagt.

:::dimostrazione
Durch der Hauptsatz ist die Funktion $F(x) = \displaystyle\int_a^x f(t)\,dt$ eine Stammfunktion von $f$. Der Unterschied $G - F$ hat daher die Ableitung $f - f = 0$ im gesamten Intervall und ist nach dem Satz über Funktionen mit verschwindender Ableitung gleich einer Konstanten $k$. $G(x) = F(x) + k$ für alle $x$ im Jahr $[a, b]$ und
$$
G(b) - G(a) = \big( F(b) + k \big) - \big( F(a) + k \big) = F(b) - F(a) .
$$
Da $F(a) = 0$ und $F(b) = \displaystyle\int_a^b f(t)\,dt$ folgt das Ergebnis.
:::
::::

## Verfahren zur Berechnung bestimmter Integrale

:::teorema{#sostituzione-definiti titolo="Integration durch Substitution in die definierten Volltexte"}
$g$ mit dem stetigen Ableitung auf $[a, b]$ differenzierbar sein und $f$ auf einem Intervall mit den Werten von $g$ stetig sein lassen. Dann, mit der Substitution $t = g(x)$,
$$
\int_a^b f\big( g(x) \big)\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(t)\,dt .
$$
Die Substitution ändert auch die Integrationsgrenzen, so dass es nicht nötig ist, auf die Variable $x$ am Ende zurückzukehren. Die Formel folgt aus der Bewertungsformel, weil $G$ eine Stammfunktion von $f$ ist, dann $G\big( g(x) \big)$ eine Stammfunktion von $f\big( g(x) \big)\,g'(x)$ durch die Kettenregel. Mit $t = x^2 + 1$ haben wir beispielsweise $dt = 2x\,dx$ und $t$ Laufläufe von $1$ bis $2$ als $x$ Laufläufe von $0$ bis $1$. Also gilt
$$
\int_0^1 x \left( x^2 + 1 \right)^3 dx = \frac{1}{2} \int_1^2 t^3\,dt = \frac{1}{2} \left[ \frac{t^4}{4} \right]_1^2 = \frac{1}{2} \cdot \frac{16 - 1}{4} = \frac{15}{8} .
$$
:::

:::teorema{#parti-definiti titolo="Partielle Integration bei bestimmten Integralen"}
$f$ und $g$ werden mit stetigen Ableitungen auf $[a, b]$ differenzierbar sein. Dann gilt
$$
\int_a^b f(x)\,g'(x)\,dx = \Big[ f(x)\,g(x) \Big]_a^b - \int_a^b f'(x)\,g(x)\,dx .
$$
Dies ist die partielle Integration Formel aus dem Kapitel über unbestimmte Integrale mit den Integrationsgrenzen der Integration auf beide Terme angewendet. Zum Beispiel, mit $f(x) = x$ und $g'(x) = e^{x}$, es ist $f'(x) = 1$ und $g(x) = e^{x}$, dann
$$
\int_0^1 x\,e^{x}\,dx = \Big[ x\,e^{x} \Big]_0^1 - \int_0^1 e^{x}\,dx = e - (e - 1) = 1 .
$$
:::

:::teorema{#integrali-simmetrie titolo="Integrale gerader und ungerader Funktionen"}
Lassen $f$ auf dem Intervall $[-a, a]$ mit $a > 0$ stetig sein.

- Wenn $f$ **gerade** ist, dann $\displaystyle\int_{-a}^{a} f(x)\,dx = 2 \int_0^{a} f(x)\,dx$.
- Wenn $f$ **ungerade** ist, dann $\displaystyle\int_{-a}^{a} f(x)\,dx = 0$.

Die Grafik einer geraden Funktion ist symmetrisch um die $y$-Achse, so dass die Regionen über $[-a, 0]$ und über $[0, a]$ haben den gleichen Bereich und tragen mit dem gleichen Vorzeichen. Das Diagramm einer ungeraden Funktion ist symmetrisch über den Ursprung, so dass die beiden Regionen den gleichen Bereich haben und mit entgegengesetzten Vorzeichen beitragen. Die Substitution $t = -x$ gibt einen Beweis. Zum Beispiel sind im integralen $\displaystyle\int_{-2}^{2} \left( x^3 - 5x + 3x^2 \right) dx$ die Terme $x^3$ und $-5x$ ungerade und $3x^2$ ist sogar, so
$$
\int_{-2}^{2} \left( x^3 - 5x + 3x^2 \right) dx = 0 + 2 \int_0^2 3x^2\,dx = 2 \Big[ x^3 \Big]_0^2 = 16 .
$$
:::

## Flächenberechnung

:::attenzione
Das Integral einer Funktion, die Vorzeichen ändert, unterscheidet sich vom Bereich der Region zwischen seinem Graphen und der $x$-Achse. Für $f(x) = x^2 - 4$ auf $[0, 3]$ haben wir
$$
\int_0^3 \left( x^2 - 4 \right) dx = \left[ \frac{x^3}{3} - 4x \right]_0^3 = 9 - 12 = -3 ,
$$
Das ist negativ. Die Funktion ist negativ auf $[0, 2)$ und positiv auf $(2, 3]$, so dass der Bereich zu finden, teilen Sie das Intervall bei $x = 2$ und ändern Sie das Vorzeichen des Integrals über das Teil, wo die Funktion negativ ist:
$$
\text{Fläche} = \int_0^2 \left( 4 - x^2 \right) dx + \int_2^3 \left( x^2 - 4 \right) dx = \frac{16}{3} + \frac{7}{3} = \frac{23}{3} .
$$

::grafico{f="x^2-4" area="x^2-4;0;0;3" punti="2,0,pieno" etichette="1,-1.5,−;2.75,1,+" xmin=-1 xmax=4 ymin=-6 ymax=6 legenda="y = x^2 - 4" titolo="Auf $[0, 3]$ beträgt der Flächeninhalt unterhalb der Achse $\dfrac{16}{3}$ und oberhalb der Achse $\dfrac{7}{3}$. Das Integral ergibt $\dfrac{7}{3} - \dfrac{16}{3} = -3$, der gesamte Flächeninhalt $\dfrac{23}{3}$"}

:::

:::teorema{#area-tra-curve titolo="Gebiet zwischen zwei Kurven"}
$f$ und $g$ werden auf $[a, b]$ stetig, $f(x) \geq g(x)$ für alle $x$ in $[a, b]$. Die Fläche der Region zwischen den beiden Graphen und den Zeilen $x = a$ und $x = b$ ist
$$
A = \int_a^b \big( f(x) - g(x) \big)\,dx .
$$
Wenn beide Funktionen positiv sind, ist die Fläche der Unterschied zwischen der Trapez-Zone von $f$ und der Trapez-Zone von $g$. Wenn nicht, dann ist es eine ziemlich große Konstante, die Region bewegt sich nach oben, ohne das Gebiet zu wechseln, und die Differenz $f - g$ bleibt die gleiche. Wenn die Region nur durch zwei Diagramme beschränkt ist, sind die $a$ und $b$ sind die Abszissen der Schnittpunkte, d.h. die Lösungen der Gleichung $f(x) = g(x)$.
:::

:::esempio{titolo="Gebiet zwischen einer Parabel und einer Geraden"}
Betrachten wir das Gebiet der Region, die durch die Parabel $y = x^2 - 2x$ und die Gerade $y = x$ beschränkt ist. Die horizontalen Koordinaten der Schnittpunkte sind die Lösungen von
$$
x^2 - 2x = x
\iff
x^2 - 3x = 0
\iff
x = 0 \quad \text{oder} \quad x = 3 .
$$
Am Zwischenpunkt $x = 1$ hat die Gerade den Wert $1$ und die Parabel hat den Wert $-1$, so dass die Gerade am $[0, 3]$ oberhalb der Parabel liegt. Daher gilt
$$
A = \int_0^3 \big( x - \left( x^2 - 2x \right) \big)\,dx = \int_0^3 \left( 3x - x^2 \right) dx = \left[ \frac{3x^2}{2} - \frac{x^3}{3} \right]_0^3 = \frac{27}{2} - 9 = \frac{9}{2} .
$$

::grafico{f="x^2-2*x;x" area="x;x^2-2*x;0;3" punti="0,0,pieno;3,3,pieno" xmin=-2 xmax=4 ymin=-2 ymax=4 legenda="y = x^2 - 2x;y = x" titolo="Die Fläche zwischen der Parabel $y = x^2 - 2x$ und der Geraden $y = x$ mit den Schnittpunkten $(0, 0)$ und $(3, 3)$ hat den Inhalt $\dfrac{9}{2}$"}

:::

:::osservazione{#segmento-parabolico titolo="Parabolsegmentbereich"}
Die Region zwischen Parabola und einer Geraden, die sie an zwei Punkten durchschneidet, wird als **parabolisches Segment** bezeichnet. Wenn der Unterschied zwischen den beiden Funktionen ist ein trinomial $a x^2 + b x + c$ mit Wurzeln $x_1 < x_2$, ist der Bereich des parabolischen Segments
$$
A = \frac{|a|\,(x_2 - x_1)^3}{6} .
$$
Die Formel folgt, indem $|a|\,(x - x_1)(x_2 - x)$ auf $[x_1, x_2]$ integriert wird. Im vorherigen Beispiel ist der Unterschied $3x - x^2$, mit $a = -1$, $x_1 = 0$ und $x_2 = 3$, also $A = \dfrac{1 \cdot 27}{6} = \dfrac{9}{2}$, wie durch Integration gefunden. Die Formel bietet auch eine Überprüfung des Ergebnisses.
:::

## Volumina von Rotationskörpern

:::teorema{#volume-rotazione-x titolo="Volumen eines Drehkörpers um die x-Achse"}
$f$ stetig und nicht negativ auf $[a, b]$ sein. Wenn das kurvilineare Trapez unter $f$ eine volle Wende um die $x$-Achse macht, erzeugt es einen festen, den man **fest der Drehung** nennt. Sein Volumen ist
$$
V = \pi \int_a^b f(x)^2\,dx .
$$
Die Ebene senkrecht zur $x$-Achse bei horizontaler Koordinaten $x$ schneidet den Festkörper in einer Scheibe mit einem Radius von $f(x)$ und einer Fläche von $\pi f(x)^2$. Unterteilung $[a, b]$ in $n$ Unterabschnitte der Breite $h$ und ungefähr den Festkörper mit $n$ dünnen Zylindern der Höhe $h$, deren Volumen die Form $\pi f(x)^2 \cdot h$ haben. Als $n \to +\infty$, die Summe ihrer Volumen neigt zu dem Integral in der Formel.

Für den curvilinearen Trapez unter $f(x) = \dfrac{x}{2}$ auf $[0, 4]$ ist der Festkörper ein Kegel mit Grundradius $2$ und Höhe $4$, und
$$
V = \pi \int_0^4 \frac{x^2}{4}\,dx = \pi \left[ \frac{x^3}{12} \right]_0^4 = \frac{16\pi}{3} ,
$$
die mit der Volumenformel für einen Kegel aus fester Geometrie, $\dfrac{1}{3}\,\pi \cdot 2^2 \cdot 4$, übereinstimmt.

::grafico{f="x/2+0*sqrt(x*(4-x));-x/2+0*sqrt(x*(4-x))" area="x/2;0;0;4" segmenti="4,-2,4,2" xmin=-1 xmax=5 ymin=-3 ymax=3 uguale=1 legenda="y = \dfrac{x}{2};y = -\dfrac{x}{2}" titolo="Die Drehung des farbigen Dreiecks um die $x$-Achse, also der Fläche unter $y = \dfrac{x}{2}$ auf $[0, 4]$, ergibt einen Kegel mit Radius $2$ und Höhe $4$. Die gestrichelte Linie zeigt den Umriss des Kegelschnitts"}

:::

:::esempio{titolo="Kugelvolumen"}
Die Kugel des Radius $r$ wird durch Drehen um die $x$-Achse der halbkreisförmigen Region über dieser Achse, das heißt, die curvilineare Trapez unter $f(x) = \sqrt{r^2 - x^2}$ auf $[-r, r]$ erzeugt. Da $f(x)^2 = r^2 - x^2$, hat es
$$
V = \pi \int_{-r}^{r} \left( r^2 - x^2 \right) dx = \pi \left[ r^2 x - \frac{x^3}{3} \right]_{-r}^{r} = \pi \left( \frac{2r^3}{3} + \frac{2r^3}{3} \right) = \frac{4}{3}\,\pi r^3 .
$$
Für $r = 3$ ist das Volumen $36\pi$.
:::

:::osservazione{#volume-corona titolo="Drehung der Region zwischen zwei Kurven"}
Siano $f$ und $g$ continue in $[a, b]$ mit $0 \leq g(x) \leq f(x)$. Die Drehung um die Achse $x$ der Region zwischen den beiden Diagrammen erzeugt einen Festkörper mit einem Loch, und der Abschnitt in Absatz $x$ ist eine runde Krone von $f(x)$ und $g(x)$ Strahlen. Das Volumen ist somit die Differenz zwischen den Volumen, die durch die beiden Trapeze erzeugt werden:
$$
V = \pi \int_a^b \left( f(x)^2 - g(x)^2 \right) dx .
$$
Für die Region zwischen $y = x$ und $y = x^2$, die sich bei $x = 0$ und $x = 1$ mit $x^2 \leq x$ auf $[0, 1]$ durchschneidet, erhalten wir $V = \pi \displaystyle\int_0^1 \left( x^2 - x^4 \right) dx = \pi \left( \dfrac{1}{3} - \dfrac{1}{5} \right) = \dfrac{2\pi}{15}$.
:::

:::attenzione
Die Unterlegscheibe formula verwendet die Differenz der Quadrate der beiden Funktionen, die sich vom Quadrat der Differenz unterscheidet. Für die Region im vorherigen Beispiel würde letzteres $\pi \displaystyle\int_0^1 \left( x - x^2 \right)^2 dx = \dfrac{\pi}{30}$ geben, das Volumen des Festkörpers, der durch das curvilineare Trapez unter $x - x^2$ erzeugt wird, einen anderen Festkörper als der geforderte.
:::

:::teorema{#volume-rotazione-y titolo="Drehung um die y-Achse"}
$f$ stetig und nicht negativ auf $[a, b]$, mit $0 \leq a < b$. Das Volumen des durch Drehen des kurvilinearen Trapez unter $f$ erzeugten Festkörpers ist um die $y$-Achse
$$
V = 2\pi \int_a^b x\,f(x)\,dx .
$$
In diesem Fall wird der Feststoff durch *zylindrische Schalen* angenähert. Der dünne Streifen des Trapezes in der Breite $x$, der Breite $h$ und der Höhe $f(x)$, der um die Achse $y$ dreht, beschreibt eine Schale mit einem Radius von $x$, die etwa $2\pi x \cdot f(x) \cdot h$ Volumen hat. So erzeugt z.B. das rotierende um die $y$-Achse drehende curvilineare Trapez unter $f(x) = x^2$ auf $[0, 2]$ einen Volumenton
$$
V = 2\pi \int_0^2 x^3\,dx = 2\pi \left[ \frac{x^4}{4} \right]_0^2 = 8\pi .
$$
Wenn die Region durch $x = g(y)$ mit $c \leq y \leq d$ beschrieben wird, d.h. wenn sie durch den Graphen $g$, die $y$-Achse und die Zeilen $y = c$ und $y = d$ beschränkt wird, dann ist die Formel für die Rotation um die $x$-Achse mit den vertauschten Variablen anzuwenden, was $V = \pi \displaystyle\int_c^d g(y)^2\,dy$ ergibt.
:::

:::teorema{#metodo-sezioni titolo="Schnittverfahren"}
Zwischen den Ebenen senkrecht zur Achse wird ein Feststoff gegeben $x$ an den AbszichIpunkten $a$ und $b$, und $S(x)$ die Fläche seines Abschnitts mit der Ebene senkrecht zur Achse $x$ am Abszichpunkt $x$. Wenn $S$ in $[a, b]$ stetig ist, ist das Volumen des Feststoffes
$$
V = \int_a^b S(x)\,dx .
$$
Die Formel für einen Festkörper der Drehung ist der besondere Fall, in dem der Querschnitt eine Scheibe und $S(x) = \pi f(x)^2$ ist. Für eine Pyramide mit quadratischem Sockel der Seite $6$ und Höhe $4$ den Scheitel an der Herkunft und die $x$-Achse entlang seiner Höhe platzieren. Der Querschnitt im Abstand $x$ vom Scheitelpunkt ist ein Quadrat, das dem Sockel ähnlich ist, mit Seiten $\dfrac{6x}{4} = \dfrac{3x}{2}$, also $S(x) = \dfrac{9x^2}{4}$ und
$$
V = \int_0^4 \frac{9x^2}{4}\,dx = \left[ \frac{3x^3}{4} \right]_0^4 = 48 ,
$$
in Übereinstimmung mit der Formel $\dfrac{1}{3} \cdot 36 \cdot 4 = 48$ aus fester Geometrie.
:::

## Uneigentliche Integrale

:::definizione{#improprio-intervallo-illimitato titolo="Integral über ein unbeschränktes Intervall"}
Das definitive Integral erfordert ein geschlossenes, beschränktes Intervall. Für eine Halbgerade das Integral über ein beschränktes Intervall auswerten und dann den Grenzwert nehmen. $f$ wird stetig auf $[a, +\infty)$ sein. Es stellt sich
$$
\int_a^{+\infty} f(x)\,dx = \lim_{t \to +\infty} \int_a^{t} f(x)\,dx .
$$
Wenn der Grenzwert existiert und der Grenzwert endlich ist, wird die**uneigentliches Integral** Es heißt: **konvergent**; wenn der Grenzwert ist $+\infty$ oder $-\infty$, sagt man **divergent**. Ebenso wird das Integral auf $(-\infty, b]$ definiert. Zum Beispiel
$$
\int_1^{+\infty} \frac{1}{x^2}\,dx = \lim_{t \to +\infty} \left[ -\frac{1}{x} \right]_1^{t} = \lim_{t \to +\infty} \left( 1 - \frac{1}{t} \right) = 1 ,
$$
Die Fläche zwischen dem Graphen $\dfrac{1}{x^2}$, der $x$-Achse und der Geraden $x = 1$ hat also eine endliche Fläche von $1$.
:::

:::definizione{#improprio-funzione-illimitata titolo="Integral einer unbeschränkten Funktion"}
$f$ wird stetig auf $(a, b]$ und ungebunden auf $a$. Es stellt sich
$$
\int_a^b f(x)\,dx = \lim_{t \to a^+} \int_t^b f(x)\,dx ,
$$
und das Integral wird als konvergent oder divergierend wie im vorhergehenden Fall. Ebenso geht es weiter, wenn $f$ unlimitiert nahe $b$ ist. Wenn $f$ in der Nähe eines inneren Punkts $c$ unbeschränkt ist, bricht man das Intervall in $c$, und das Integral konvergiert, wenn beide Seiten zusammenfallen. Zum Beispiel
$$
\int_0^1 \frac{1}{\sqrt{x}}\,dx = \lim_{t \to 0^+} \Big[ 2\sqrt{x} \Big]_t^1 = \lim_{t \to 0^+} \left( 2 - 2\sqrt{t} \right) = 2 .
$$
:::

:::teorema{#impropri-potenze titolo="Unzureichende Integration der Potenzen"}
$\alpha$ ist eine positive reelle Zahl. Dann gilt
$$
\int_1^{+\infty} \frac{1}{x^{\alpha}}\,dx
\begin{cases}
= \dfrac{1}{\alpha - 1} & \text{falls } \alpha > 1 \\[8pt]
= +\infty & \text{falls } \alpha \leq 1
\end{cases}
\qquad
\int_0^1 \frac{1}{x^{\alpha}}\,dx
\begin{cases}
= \dfrac{1}{1 - \alpha} & \text{falls } \alpha < 1 \\[8pt]
= +\infty & \text{falls } \alpha \geq 1
\end{cases}
$$
Für $\alpha \neq 1$ ist eine Stammfunktion $x^{-\alpha}$ $\dfrac{x^{1 - \alpha}}{1 - \alpha}$, und die Grenzwerte werden nach dem Vorzeichen des Exponents $1 - \alpha$; für $\alpha = 1$ ist der Stammfunktion $\ln x$, die bei $+\infty$ mal $x \to +\infty$ und $-\infty$ mal $x \to 0^+$ liegt berechnet. Diese Vollkommenheiten dienen als Vergleich. Zum Beispiel $\displaystyle\int_1^{+\infty} \dfrac{1}{x}\,dx$ unterscheidet sich, während $\displaystyle\int_1^{+\infty} \dfrac{1}{x^2}\,dx = 1$; nahe $0$ die Situation umkehrt, und $\displaystyle\int_0^1 \dfrac{1}{\sqrt{x}}\,dx = 2$ konvergiert.

::grafico{f="1/x^2+0*sqrt(x);1/x+0*sqrt(x)" area="1/x^2;0;1;9" segmenti="1,0,1,1" xmin=-1 xmax=9 ymin=-1 ymax=3 legenda="y = \dfrac{1}{x^2};y = \dfrac{1}{x}" titolo="Für $x \geq 1$ hat die unbeschränkte Fläche unter $y = \dfrac{1}{x^2}$ den Inhalt $1$. Unter $y = \dfrac{1}{x}$ divergiert das Integral"}

:::

:::attenzione
Die Auswertungsformel gilt nur für Funktionen, die stetig auf dem geschlossenen Intervall $[a, b]$ durchgeführt werden. Für $\dfrac{1}{x^2}$ auf $[-1, 1]$ würde es $\left[ -\dfrac{1}{x} \right]_{-1}^{1} = -1 - 1 = -2$ geben, eine negative Zahl für das Integral einer positiven Funktion. Das Ergebnis ist falsch, weil die Funktion bei $x = 0$ nicht definiert ist. Das Integral ist unpassend, und seit $\displaystyle\int_0^1 \dfrac{1}{x^2}\,dx$ diverges, $\displaystyle\int_{-1}^{1} \dfrac{1}{x^2}\,dx$ auch **diverges**.
:::

## Anwendungen in der Physik

:::teorema{#spazio-velocita titolo="Verschiebung und Weg aus der Geschwindigkeit"}
Ein Körper bewegt sich auf einer Geraden mit stetiger Geschwindigkeit von $v(t)$. Da seine Position $s(t)$ ein Gegenmittel der Geschwindigkeit ist, ergibt die Auswertungsformel die Verschiebung zwischen den Zeiten $t_1$ und $t_2$ als
$$
s(t_2) - s(t_1) = \int_{t_1}^{t_2} v(t)\,dt .
$$
Auf einem Geschwindigkeitsdiagramm ist die Verschiebung der markierte Bereich zwischen dem Graphen und der Zeitachse. Die **ferne gereist** zählt auch die Fahrt in die umgekehrte Richtung als positiv, so dass es $\displaystyle\int_{t_1}^{t_2} |v(t)|\,dt$ entspricht. Ebenso kann Geschwindigkeit durch Beschleunigung erreicht werden: $v(t_2) - v(t_1) = \displaystyle\int_{t_1}^{t_2} a(t)\,dt$.

Für $v(t) = 6 - 2t$ in Metern pro Sekunde ist die Geschwindigkeit im Intervall $[0, 5]$ bis $t = 3$ positiv und danach negativ. Die Verschiebung ist
$$
\int_0^5 (6 - 2t)\,dt = \Big[ 6t - t^2 \Big]_0^5 = 5\,\mathrm{m} ,
$$
während die zurückgelegte Strecke $\displaystyle\int_0^3 (6 - 2t)\,dt + \int_3^5 (2t - 6)\,dt = 9 + 4 = 13\,\mathrm{m}$ ist.

::grafico{f="6-2*x" area="6-2*x;0;0;5" punti="3,0,pieno" etichette="1,1.5,+;4.4,-0.8,−" nomi="t,v" xmin=-1 xmax=6 ymin=-6 ymax=8 legenda="v = 6 - 2t" titolo="Im Graphen von $v(t) = 6 - 2t$ hat das Dreieck oberhalb der Achse den Flächeninhalt $9$ und das darunter den Flächeninhalt $4$. Die Ortsänderung beträgt $9 - 4 = 5$, die Weglänge $9 + 4 = 13$"}

:::

:::osservazione{#valore-medio-fisica titolo="Durchschnittliche Geschwindigkeit als Mittelwert"}
Die mittlere Geschwindigkeit des Intervalls $[t_1, t_2]$ ist die Verschiebung, die durch die vergangene Zeit, das heißt,
$$
\frac{s(t_2) - s(t_1)}{t_2 - t_1} = \frac{1}{t_2 - t_1} \int_{t_1}^{t_2} v(t)\,dt ,
$$
der Mittelwert der Funktion $v$ auf $[t_1, t_2]$. Mit dem Mittelwert des Satzes für Integrale entspricht die momentane Geschwindigkeit der durchschnittlichen Geschwindigkeit mindestens einmal. Im vorhergehenden Beispiel beträgt die mittlere Geschwindigkeit $\dfrac{5}{5} = 1\,\mathrm{m/s}$ und $6 - 2t = 1$ mal $t = 2{,}5\,\mathrm{s}$.
:::

:::definizione{#lavoro-forza titolo="Arbeit einer veränderlichen Kraft"}
Ein Körper bewegt sich entlang der Achse $x$ von der Position $a$ zu der Position $b$ unter der Einwirkung einer direkten Kraft wie der Achse und der Komponente $F(x)$ stetig. Wenn die Potenz konstant ist, ist die Arbeit $F \cdot (b - a)$. Wenn die Potenz variiert, wird sie $[a, b]$ in kurze Abschnitte unterteilt, in denen die Potenz fast konstant ist, und die Arbeiten werden addiert; am Ende wird die Arbeit **erreicht**
$$
W = \int_a^b F(x)\,dx .
$$
Das Dehnen einer Feder mit der Federkonstante $k$ erfordert eine Potenz $F(x) = kx$, wobei $x$ die Verlängerung ist. Die Arbeiten zur Erhöhung der Verlängerung von $0$ auf $\ell$ sind
$$
W = \int_0^{\ell} kx\,dx = \frac{1}{2}\,k\,\ell^2 ,
$$
und $k = 200\,\mathrm{N/m}$ und $\ell = 0{,}1\,\mathrm{m}$ gilt $W = \dfrac{1}{2} \cdot 200 \cdot 0{,}01 = 1\,\mathrm{J}$.
:::

:::definizione{#carica-corrente titolo="Ladung aus Stromstärke"}
Elektrischer Strom ist die Ableitung der Ladung, $i(t) = q'(t)$, wie im Kapitel über Ableitungen diskutiert. Die Berechnungsformel besagt, dass die **charge**, die zwischen $t_1$ und $t_2$ einen Querschnitt eines Leiters durchläuft,
$$
Q = \int_{t_1}^{t_2} i(t)\,dt .
$$
Wenn zum Beispiel $i(t) = 4\,e^{-2t}$ Ampere, die Ladung, die in der ersten Sekunde passiert ist
$$
Q = \int_0^1 4\,e^{-2t}\,dt = \Big[ -2\,e^{-2t} \Big]_0^1 = 2 - 2\,e^{-2} \approx 1{,}73\,\mathrm{C} .
$$
Die Gesamtgebühr, für $t$ von $0$ bis $+\infty$, wird durch ein unsachgemäßes Integral und entspricht $\displaystyle\lim_{t \to +\infty} \left( 2 - 2\,e^{-2t} \right) = 2\,\mathrm{C}$.
:::
