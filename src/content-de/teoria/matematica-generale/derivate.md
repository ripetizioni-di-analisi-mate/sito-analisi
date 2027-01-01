---
titolo: "Ableitungen, Grenzfunktionen und Elastizität"
sommario: "Definition und Berechnung der Ableitung, Grenzkosten, Grenzerlös, Grenzgewinn und Nachfrageelastizität, die Sätze von Fermat, Rolle und Lagrange sowie die Regel von de l’Hôpital."
---

## Differenzenquotient und Ableitung

:::definizione{#derivata titolo="Ableitung an einer Stelle"}
Die Funktion $f$ sei auf einem offenen Intervall definiert, das $x_0$ enthält. Der **Differenzenquotient** von $f$ zwischen $x_0$ und $x_0 + h$ ist für $h \neq 0$ gegeben durch
$$
\frac{f(x_0 + h) - f(x_0)}{h} ,
$$
d.h. die Änderung von $f$, geteilt durch die Veränderung der Variablen; in der Grafik ist die Steigung der sektiven Gerade für die Abszisse-Punkte $x_0$ und $x_0 + h$. Funktion ist **abgeleitet** in $x_0$, wenn der Grenzwert endlich ist
$$
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h} ,
$$
Das heißt **Ableitung** von $f$ in $x_0$ und wird auch mit $\dfrac{df}{dx}(x_0)$. Für $f(x) = x^2$ und $x_0 = 3$ Die inkrementale Beziehung ist $\dfrac{(3 + h)^2 - 9}{h} = \dfrac{6h + h^2}{h} = 6 + h$, die tendenziell $6$; $f'(3) = 6$. Die Funktion $x \mapsto f'(x)$, definiert als $f$ ist abgeleitet, es heißt **abgeleitete Funktion**.
:::

:::teorema{#retta-tangente titolo="Tangente"}
Wenn $f$ bei $x_0$ differenzierbar ist, ist die **Tangente** zum Graphen bei $(x_0, f(x_0))$
$$
y = f(x_0) + f'(x_0)\,(x - x_0) .
$$
Wenn $h$ auf $0$ neigt, nähert sich der zweite Punkt der Sekte dem ersten, und die Sekane neigt zur Geraden für $(x_0, f(x_0))$ mit Steigung $f'(x_0)$; die Formel ist die der Geraden für einen Punkt mit Steigung zugewiesen. Für $f(x) = x^2$ in $x_0 = 3$ Die Tangente ist $y = 9 + 6\,(x - 3) = 6x - 9$.

::grafico{f="x^2;6*x-9;5*x-6" punti="3,9,pieno;2,4,pieno" xmin=-1 xmax=5 ymin=-2 ymax=18 legenda="y = x^2;y = 6x - 9;y = 5x - 6" titolo="Die Sekante durch die Punkte mit den Abszissen $2$ und $3$ hat die Steigung $5$. Nähert sich der zweite Punkt $3$, geht die Sekante in die Tangente $y = 6x - 9$ mit Steigung $f'(3) = 6$ über"}

:::

::::teorema{#derivabile-continua titolo="Differenzierbarkeit und Stetigkeit"}
Wenn $f$ in $x_0$ differenziert werden kann, dann $f$ ist in $x_0$ stetig.

Das Gegenteil ist falsch. Zum Beispiel $f(x) = |x|$ ist in $0$ stetig, aber das zusätzliche Verhältnis $\dfrac{|h|}{h}$ ist $1$ für $h > 0$ und $-1$ für $h < 0$ wert, so hat es keinen Grenzwert und die Funktion ist nicht in $0$ differenziert werden kann. In der Grafik ist Punkt $(0, 0)$ ein **winkeliger Punkt**, bei dem die Steigungen von rechts und links unterschiedlich sind.

::grafico{f="abs(x)" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-1 ymax=3 uguale=1 titolo="Der Graph von $|x|$ hat die Steigung $-1$ links von $0$ und die Steigung $1$ rechts davon. In $(0, 0)$ hat er einen Knick und die Funktion ist in $0$ nicht differenzierbar"}

:::dimostrazione
Die Differenz $f(x_0 + h) - f(x_0)$ kann als Produkt des Differenzquotienten und $h$ ausgedrückt werden:
$$
f(x_0 + h) - f(x_0) = \frac{f(x_0 + h) - f(x_0)}{h} \cdot h \to f'(x_0) \cdot 0 = 0 ,
$$
weil der erste Faktor zur endlichen Zahl $f'(x_0)$ und der zweite zu $0$ neigt. $f(x_0 + h) \to f(x_0)$, d.h. $f$ ist bei $x_0$ also stetig.
:::
::::

## Ableitungen elementarer Funktionen

:::teorema{#derivate-elementari titolo="Ableitungen elementarer Funktionen"}
Die folgenden Formeln halten, wo jede Funktion auf ihrer Definitionsmenge differenzierbar ist

| $f(x)$ | $f'(x)$ |
| --- | --- |
| $k$ (konstant) | $0$ |
| $x^{a}$, mit $a$ Real | $a\,x^{a-1}$ |
| $e^{x}$ | $e^{x}$ |
| $a^{x}$, mit $a > 0$ | $a^{x} \ln a$ |
| $\ln x$ | $\dfrac{1}{x}$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |

Die Formeln werden aus der Definition unter Verwendung des Standardgrenzwertsn abgeleitet. Für die exponentielle
$$
\frac{e^{x + h} - e^{x}}{h} = e^{x} \cdot \frac{e^{h} - 1}{h} \to e^{x} ,
$$
und für den Logarithmus, mit $x > 0$,
$$
\frac{\ln(x + h) - \ln x}{h} = \frac{1}{x} \cdot \frac{\ln\left( 1 + \dfrac{h}{x} \right)}{\dfrac{h}{x}} \to \frac{1}{x} .
$$
Die Kraftformel umfasst Wurzeln und Gegensätze: $\left( \sqrt{x} \right)' = \left( x^{\frac{1}{2}} \right)' = \dfrac{1}{2\sqrt{x}}$ und $\left( \dfrac{1}{x} \right)' = \left( x^{-1} \right)' = -\dfrac{1}{x^2}$. Die Funktion $\sqrt{x}$ ist bei $0$ nicht differenzierbar, wo $\dfrac{1}{2\sqrt{x}}$ nicht definiert ist.
:::

## Ableitungsregeln

::::teorema{#regole-di-derivazione titolo="Ableitungsregeln"}
$f$ und $g$ werden bei $x$ differenzierbar und $k$ eine reelle Zahl sein. Dann gilt

- $(k f)' = k f'$ und $(f + g)' = f' + g'$;
- **Produktregel**: $(f g)' = f' g + f g'$;
- **Zitatregel**: $\left( \dfrac{f}{g} \right)' = \dfrac{f' g - f g'}{g^2}$, wobei $g(x) \neq 0$;
- **Kompost-Funktionsregel**: Wenn $f$ in $g(x)$, dann $\big( f(g(x)) \big)' = f'(g(x)) \cdot g'(x)$ differenziert werden kann.

Die Kettenregel multipliziert die Ableitung der äußeren Funktion, die am Wert der inneren Funktion durch die Ableitung der inneren Funktion ausgewertet wird. Zum Beispiel
$$
\left( x^2 e^{x} \right)' = 2x\,e^{x} + x^2 e^{x},
\qquad
\left( \frac{x}{x + 1} \right)' = \frac{(x + 1) - x}{(x + 1)^2} = \frac{1}{(x + 1)^2},
\qquad
\left( e^{-x^2} \right)' = -2x\,e^{-x^2} .
$$

:::dimostrazione
Die ersten beiden Regeln folgen den Limit-Gesetzen. Für das Produkt, indem und subtrahiert $f(x + h)\,g(x)$ im Zähler teilt die Differenz Quotient in zwei Terme:
$$
\begin{aligned}
\frac{f(x + h)\,g(x + h) - f(x)\,g(x)}{h}
&= f(x + h)\,\frac{g(x + h) - g(x)}{h} + g(x)\,\frac{f(x + h) - f(x)}{h} \\[6pt]
&\to f(x)\,g'(x) + g(x)\,f'(x) ,
\end{aligned}
$$
Hier $f(x + h) \to f(x)$, weil die Differenzierbarkeit von $f$ Stetigkeit impliziert. Die Quotientenregel folgt, indem die Produktregel auf $f \cdot \dfrac{1}{g}$, mit $\left( \dfrac{1}{g} \right)' = -\dfrac{g'}{g^2}$ durch die Kettenregel angewendet wird. Für die Kettenregel, siehe das Kapitel über Differentialrechnung in Mathematische Analyse 1.
:::
::::

:::definizione{#derivate-successive titolo="Höhere Ableitungen"}
Wenn die Ableitungsfunktion $f'$ ist wiederum abgeleitet, seine Ableitung heißt **zweite Ableitung** und wird mit $f''$; ebenso wird die dritte Ableitung definiert $f'''$ und die folgenden. Die zweite Ableitung misst, wie die Steigung ändert: für $f(x) = x^3$ hat es $f'(x) = 3x^2$ und $f''(x) = 6x$. Das Vorzeichen der zweiten Ableitung bestimmt die Konkavität des Diagramms, wie im Thema der Kurvendiskussion und Optimierung zu sehen ist.
:::

## Grenzfunktionen

:::definizione{#funzioni-marginali titolo="Grenzkosten, Grenzerlös und Grenzgewinn"}
Es sind $C(q)$, $R(q)$ und $\pi(q) = R(q) - C(q)$ Kosten, Erträge und Gewinne für die Menge $q$, differenziert werden können. Ihre Ableitungen heißen **Grenzkosten** $C'(q)$, **Grenzerlös** $R'(q)$ und **Grenzgewinn** $\pi'(q) = R'(q) - C'(q)$. Die Grenzkosten sind die Rate, bei der die Kosten steigen, wenn die Produktion wächst, und bei einem kleinen Anstieg von $\Delta q$ ist die Annäherung
$$
C(q + \Delta q) - C(q) \approx C'(q)\,\Delta q ;
$$
mit $\Delta q = 1$ Grenzkosten ist über die Kosten der Herstellung einer zusätzlichen Einheit. Für $C(q) = 1000 + 20q + 0{,}01\,q^2$ hat man $C'(q) = 20 + 0{,}02\,q$, dann $C'(100) = 22$ Euro, während die reellen Kosten der einhundertsten Einheit ist $C(101) - C(100) = 22{,}01$ Euro. Mit der umgekehrten Nachfrage $p = 100 - 0{,}5\,q$ ist der Erlös $R(q) = 100q - 0{,}5\,q^2$ und der marginale Ertrag $R'(q) = 100 - q$, also $q = 60$ bringt eine zusätzliche Einheit etwa $40$ Euro, weniger als der Preis $70$, weil man den Preis für alle Einheiten senken muss, um ihn zu verkaufen.

::grafico{f="1000+20*x+0.01*x^2+0*sqrt(x);22*x+900+0*sqrt(x)" punti="100,3100,pieno" segmenti="100,0,100,3100" xmin=-40 xmax=360 ymin=-1000 ymax=9000 nomi="q,C" legenda="C(q) = 1000 + 20q + 0{,}01\,q^2;y = 22q + 900" titolo="Die Grenzkosten $C'(100) = 22$ entsprechen der Tangentensteigung an der Kostenkurve im Punkt $(100, 3100)$"}
:::

:::osservazione{#marginale-e-medio titolo="Grenzkosten und Durchschnittskosten"}
Die durchschnittlichen Kosten $\bar{C}(q) = \dfrac{C(q)}{q}$ und die Grenzkosten sind unterschiedlich groß. Die erste ist die Kosten pro Einheit der gesamten Produktion, die zweite die Kosten der zusätzlichen Einheit. Durch die quotient Regel
$$
\bar{C}'(q) = \frac{C'(q)\,q - C(q)}{q^2} = \frac{1}{q} \left( C'(q) - \bar{C}(q) \right) ,
$$
Die durchschnittlichen Kosten steigen dann, wo die Grenzkosten die Durchschnittskosten überschreiten und dort sinken, wo die Grenzkosten niedriger sind. Eine Einheit, die mehr als den Durchschnitt kostet, erhöht den Durchschnitt, eine, die weniger kostet, und an einem Punkt, an dem die durchschnittlichen Kosten, wenn vorhanden, sind die beiden Kosten gleich. Die Argumentation ist in dem Thema über die Kurvendiskussion und Optimierung abgeschlossen.
:::

## Elastizität

:::definizione{#elasticita titolo="Elastizität"}
$f$ werden differenzierbar, mit $f(x) \neq 0$. Die **Elastizität** von $f$ bei Punkt $x$ ist
$$
\varepsilon_f(x) = \frac{x}{f(x)}\,f'(x) .
$$
Für eine kleine Änderung von $\Delta x$ der Variablen, $\dfrac{\Delta f}{f} \approx \varepsilon_f(x)\,\dfrac{\Delta x}{x}$, weil $\Delta f \approx f'(x)\,\Delta x$; daher ist die Elastizität etwa die prozentuale Änderung von $f$ durch eine Änderung von $1\%$ der Variable, und es ist eine reine Zahl, die nicht von den Maßeinheiten abhängt. Für eine Nachfragefunktion $q(p)$ am**Nachfrage-Elastizität** Preis, $\varepsilon(p) = \dfrac{p}{q(p)}\,q'(p)$, es ist in der Regel negativ, und es heißt, dass die Frage ist

- **rigida** (anelastisch), wenn $|\varepsilon| < 1$, d. h. die Menge weniger als der Preis variiert;
- **elastisch** wenn $|\varepsilon| > 1$, so ist die prozentuale Veränderung der Menge größer als die in der Größe des Preises.
- **Einheit elastische** wenn $|\varepsilon| = 1$.

Für den Antrag $q(p) = 200 - 4p$ es gilt $\varepsilon(p) = \dfrac{-4p}{200 - 4p}$: zum Preis $20$ gilt $-\dfrac{2}{3}$ und die Nachfrage ist hart, zum Preis $30$ gilt $-\dfrac{3}{2}$ und die Nachfrage ist elastisch, zum Preis $25$ Die Elastizität ist gleichmäßig.
:::

::::teorema{#elasticita-e-ricavo titolo="Elastizität und Erlös"}
$q(p)$ sei eine differenzierbare Nachfragefunktion mit $q(p) > 0$ und $R(p) = p\,q(p)$ bezeichne Einnahmen als Preisfunktion. Dann gilt
$$
R'(p) = q(p)\,\big( 1 + \varepsilon(p) \big) .
$$
Da also $q > 0$, ein Preisanstieg den Ertrag erhöht, wenn die Nachfrage steif ist ($-1 < \varepsilon < 0$) und ihn verringert, wenn er elastisch ist ($\varepsilon < -1$); der Ertrag ist stagniert, wo die Elastizität gleichmäßig ist. Für Frage $q(p) = 200 - 4p$ ist der Gewinn $R(p) = 200p - 4p^2$ in $p = 25$, wo $\varepsilon = -1$.

:::dimostrazione
Für Produktregel $R'(p) = q(p) + p\,q'(p)$. $q(p)$ wird gesammelt
$$
R'(p) = q(p) \left( 1 + \frac{p}{q(p)}\,q'(p) \right) = q(p)\,\big( 1 + \varepsilon(p) \big) ,
$$
weil der Ausdruck $\dfrac{p}{q(p)}\,q'(p)$ die Preiselastizität der Nachfrage ist.
:::
::::

## Sätze von Fermat, Rolle und Lagrange

::::teorema{#teorema-di-fermat titolo="Satz von Fermat"}
$f$ auf einem Intervall von $I$ definiert werden und $x_0$ auf einen Innenpunkt von $I$, bei dem $f$ ein lokales Maximum oder Minimum hat, d.h. $f(x_0) \geq f(x)$, oder $f(x_0) \leq f(x)$, für jede $x$ bei $x_0$. Wenn $f$ bei $x_0$ differenzierbar ist, dann
$$
f'(x_0) = 0 .
$$
Die Punkte, an denen die Ableitung rückgängig gemacht wird, werden als **stationäre Punkte** bezeichnet; für das Theorem sind die maximalen und minimalen inneren Räume einer abgeleiteten Funktion zwischen ihnen zu suchen. Die Bedingung ist *unverzichtbar*, aber *nicht ausreichend*; z.B. $f(x) = x^3$ hat $f'(0) = 0$, aber in $0$ hat es weder Maximal noch Minimal.

::grafico{f="x^3" punti="0,0,pieno" xmin=-2 xmax=2 ymin=-4 ymax=4 titolo="Die Funktion $x^3$ hat in $0$ eine waagerechte Tangente, weil $f'(0) = 0$ gilt. Da sie steigt, ist $0$ weder Maximum- noch Minimumstelle"}

:::dimostrazione
Es wird angenommen, dass $x_0$ ein lokaler Maximalpunkt ist; der Mindeststand ist gleich. Für $h$ klein ist es $f(x_0 + h) - f(x_0) \leq 0$. Für $h > 0$ ist der zusätzliche Bericht daher $\leq 0$, und seine rechte Grenzwert, die $f'(x_0)$, ist $\leq 0$. Für $h < 0$ ist das Verhältnis inkremental $\geq 0$, weil Zähler und Nenner sind beide nicht positiv, und seine linke Grenzwert, noch $f'(x_0)$, ist $\geq 0$. Die beiden Ungleichungen zusammen geben $f'(x_0) = 0$.
:::
::::

::::teorema{#teorema-di-lagrange titolo="Satz von Rolle und Mittelwertsatz von Lagrange"}
$f$ stetig auf $[a, b]$ und differenzierbar auf $(a, b)$.

- **Mittelwertsatz von Lagrange**: Es gibt $c \in (a, b)$ so viel, dass $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
- **Rolle-Theorem**: Wenn auch $f(a) = f(b)$, gibt es $c \in (a, b)$ so, dass $f'(c) = 0$.

Das Mittelwertsatz von Lagrange sagt, dass die Steigung der Tangente an mindestens einem Punkt der mittleren Steigung auf dem Bereich entspricht, d.h. der Steigung der Sekantin für Extreme; das Rolle-Theorem ist der Fall, in dem die Sekantin horizontal ist. Aus dem Lagrange Theorem folgt die Verbindung zwischen dem Vorzeichen der Ableitung und der Monotonie, die unmittelbar danach angegeben wird. Für $f(x) = x^3$ nach $[0, 2]$ Die mittlere Steigung ist $\dfrac{8 - 0}{2} = 4$, und $3c^2 = 4$ gibt $c = \dfrac{2}{\sqrt{3}} \approx 1{,}15$.

::grafico{f="x^3;4*x-3.0792" segmenti="0,0,2,8" punti="0,0,pieno;2,8,pieno;1.1547,1.5396,pieno" xmin=-1 xmax=3 ymin=-2 ymax=10 legenda="y = x^3;y = 4x - \dfrac{16}{3\sqrt{3}}" titolo="Für $x^3$ auf $[0, 2]$ hat die gestrichelte Sekante durch $(0, 0)$ und $(2, 8)$ die Steigung $4$. Die Tangente in $c = \dfrac{2}{\sqrt{3}}$ hat dieselbe Steigung und ist zur Sekante parallel"}

::grafico{f="x*(x-3)^2" segmenti="-0.5,4,2.5,4" punti="0,0,pieno;3,0,pieno;1,4,pieno" xmin=-1 xmax=4 ymin=-1 ymax=6 titolo="Die Funktion $x\,(x - 3)^2$ hat den Wert $0$ in $0$ und $3$. Nach dem Satz von Rolle gibt es im Inneren eine Stelle mit waagerechter Tangente, hier $c = 1$ mit Funktionswert $4$"}

:::dimostrazione
Rolles Satz ist zuerst bewiesen. Da $f$ ist stetig in $[a, b]$, für den **Extremwertsatz von Weierstraß** $f$ nehmen Sie $[a, b]$ einem Maximalwert $M$ und einen Minimalwert $m$.

- Wenn $M = m$, die Funktion ist konstant auf $[a, b]$, also $f'(c) = 0$ für alle $c \in (a, b)$.
- Wenn $M > m$, mindestens einer der beiden Werte von $f(a) = f(b)$ abweicht, so wird es innerhalb des Intervalls bei einem Punkt $c$ erreicht. Der Punkt $c$ ist ein innerorts gelegenes Extremum und $f$ ist mit $c$ differenzierbar, also durch **Fermats Satz** $f'(c) = 0$.

Für den Mittelwert Theorem, definieren
$$
g(x) = f(x) - f(a) - \frac{f(b) - f(a)}{b - a}\,(x - a) ,
$$
der Unterschied zwischen $f$ und der Sekantlinie durch $(a, f(a))$ und $(b, f(b))$. Die Funktion $g$ ist stetig auf $[a, b]$ und differenzierbar auf $(a, b)$, weil es die Summe von $f$ und ein Polynom von Grad eins ist. Außerdem $g(a) = 0$ und $g(b) = f(b) - f(a) - \bigl( f(b) - f(a) \bigr) = 0$. Die Voraussetzungen von **Rolle's Theorem** sind daher erfüllt, und es gibt $c \in (a, b)$ mit $g'(c) = 0$. Da
$$
g'(x) = f'(x) - \frac{f(b) - f(a)}{b - a} ,
$$
von $g'(c) = 0$ folgt $f'(c) = \dfrac{f(b) - f(a)}{b - a}$.
:::
::::

:::richiamo{titolo="Extremwertsatz von Weierstraß"}
Wenn $f$ auf dem geschlossenen und gesperrten Intervall $[a, b]$ stetig ist, dann erreicht $f$ ein Maximum und ein Minimum auf $[a, b]$.
:::

:::richiamo{titolo="Satz von Fermat"}
Wenn $x_0$ ein innerer Punkt von lokalen Maximum oder Minimum für $f$ und $f$ ist differenzierbar bei $x_0$, dann $f'(x_0) = 0$.
:::

::::teorema{#monotonia-e-derivata titolo="Vorzeichen der Ableitung und Monotonie"}
$f$ kann bei einem Intervall von $I$ differenzierbar sein.

- Wenn $f'(x) > 0$ für alle $x \in I$, dann $f$ erhöht sich auf $I$.
- Wenn $f'(x) < 0$ für alle $x \in I$, dann $f$ ist rückläufig auf $I$.
- Wenn $f'(x) = 0$ für jeden $x \in I$ ist, dann $f$ konstant auf $I$.

Dieses Kriterium identifiziert die Intervalle von Zunahme und Abnahme bei der Skizze eines Diagramms. Die Voraussetzung, dass $I$ ein Intervall ist, ist notwendig. $\dfrac{1}{x}$ hat zum Beispiel eine negative Ableitung auf seiner Definitionsmenge, aber sie sinkt nicht auf der gesamten Definitionsmenge, weil $\dfrac{1}{-1} < \dfrac{1}{1}$.

::grafico{f="x^3-3*x;3*x^2-3" punti="-1,2,pieno;1,-2,pieno" segmenti="-1,0,-1,2;1,0,1,-2" xmin=-3 xmax=3 ymin=-4 ymax=6 legenda="y = x^3 - 3x;y = 3x^2 - 3" titolo="Die Ableitung $3x^2 - 3$ ist positiv für $x < -1$ und $x > 1$, wo $x^3 - 3x$ steigt, und negativ in $(-1, 1)$, wo $x^3 - 3x$ fällt"}

:::dimostrazione
Es sind $x_1 < x_2$ zwei Punkte von $I$. $I$ ist ein Intervall, $[x_1, x_2] \subseteq I$, also ist $f$ stetig auf $[x_1, x_2]$ und differenzierbar auf $(x_1, x_2)$. Mit dem **Mittelwert Theorem** gibt es $c \in (x_1, x_2)$, so dass
$$
f(x_2) - f(x_1) = f'(c)\,(x_2 - x_1) .
$$
Der Faktor $x_2 - x_1$ ist positiv, $f(x_2) - f(x_1)$ hat also das Vorzeichen $f'(c)$.

- Wenn $f' > 0$ auf $I$, dann $f(x_2) > f(x_1)$, also $f$ steigt auf $I$.
- Wenn $f' < 0$ auf $I$, dann $f(x_2) < f(x_1)$, so $f$ ist auf $I$ rückläufig.
- Wenn $f' = 0$ auf $I$, dann $f(x_2) = f(x_1)$; da $x_1$ und $x_2$ sind alle zwei Punkte von $I$, $f$ ist konstant auf $I$.
:::
::::

:::richiamo{titolo="Mittelwertsatz von Lagrange"}
Wenn $f$ in $[a, b]$ stetig ist und in $(a, b)$ differenziert werden kann, gibt es $c \in (a, b)$ mit $f(b) - f(a) = f'(c)\,(b - a)$.
:::

## Regel von de l’Hôpital

:::teorema{#de-l-hopital titolo="Regel von de l’Hôpital"}
Sia $f$ und $g$ können in der Nähe von $x_0$ differenziert werden, ausgenommen zu $x_0$ mit $g'(x) \neq 0$ und entweder $\displaystyle\lim_{x \to x_0} \frac{f(x)}{g(x)}$ in Form $\dfrac{0}{0}$ oder $\dfrac{\infty}{\infty}$. Wenn der Grenzwert des Ableitungenquotienten existiert, dann
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)} .
$$
Die Regel gilt auch für $x_0 = \pm\infty$ und für einseitige Grenzwerte. Der Zähler und Nenner werden *separat* unterschieden, ohne den Quotient selbst zu differenzieren. Die Regel kann wieder angewendet werden, wenn der neue Quotient noch eine unbestimmte Form hat:
$$
\lim_{x \to 0} \frac{e^{x} - 1 - x}{x^2} = \lim_{x \to 0} \frac{e^{x} - 1}{2x} = \lim_{x \to 0} \frac{e^{x}}{2} = \frac{1}{2},
\qquad
\lim_{x \to +\infty} \frac{\ln x}{x} = \lim_{x \to +\infty} \frac{\dfrac{1}{x}}{1} = 0 .
$$
Das zweite Beispiel bestätigt den Vergleich zwischen unendlichen, in dem Thema über Grenzwerte gesehen. Der Beweis basiert auf einer Variante des Lagrange Theorems und verweist auf das Argument Differential-Analyse-Berechnung 1.
:::

## Lineare Approximation

:::teorema{#approssimazione-lineare titolo="Lineare Approximation"}
Sowohl $f$ aussteigend in $x_0$. Für kleine $h$
$$
f(x_0 + h) \approx f(x_0) + f'(x_0)\,h ,
$$
und der Fehler geteilt durch $h$ strebt gegen $0$ als $h \to 0$. Bei $x_0$ ist die Tangente damit ungefähr die Funktion. Das Glied $f'(x_0)\,h$ ist der **Differential** von $f$ bei $x_0$. Zum Beispiel, $\sqrt{4{,}1} \approx \sqrt{4} + \dfrac{1}{2\sqrt{4}} \cdot 0{,}1 = 2{,}025$, verglichen mit dem Wert $2{,}0248\ldots$. Für eine Kostenfunktion $C(q)$ ergibt die gleiche Formel $C(q + \Delta q) \approx C(q) + C'(q)\,\Delta q$, die Schätzung mit Grenzkosten.

::grafico{f="sqrt(x);x/4+1" punti="4,2,pieno" xmin=-1 xmax=9 ymin=-1 ymax=4 legenda="y = \sqrt{x};y = \dfrac{x}{4} + 1" titolo="Nahe $x_0 = 4$ decken sich der Graph von $\sqrt{x}$ und die Tangente $y = \dfrac{x}{4} + 1$ fast vollständig. Daher gilt $\sqrt{4{,}1} \approx \dfrac{4{,}1}{4} + 1 = 2{,}025$"}
:::
