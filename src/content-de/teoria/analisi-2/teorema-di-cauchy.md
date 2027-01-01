---
titolo: "Satz von Picard-Lindelöf: Existenz, Eindeutigkeit und stetige Abhängigkeit"
sommario: "Das Anfangswertproblem in Integralform, der Beweis des lokalen Existenz- und Eindeutigkeitssatzes mit dem Banachschen Fixpunktsatz, Picard-Iterationen, der Peanosche Lösungsfächer, maximale Lösung, globale Existenz, das Lemma von Gronwall und die stetige Abhängigkeit von den Daten."
---

## Anfangswertproblem und Integralform

:::definizione{#problema-di-cauchy-e-soluzione titolo="Anfangswertproblem und Lösung"}
$A \subseteq \mathbb{R}^2$, $f : A \to \mathbb{R}$ eine stetige Funktion sein lassen und $(x_0, y_0) \in A$. Eine **Lösung** des Anfangswertproblems
$$
\begin{cases}
y' = f(x, y) \\[4pt]
y(x_0) = y_0
\end{cases}
$$
ist eine Funktion $y : I \to \mathbb{R}$, die auf einem Bereich $I$ differenziert werden kann, der $x_0$, so dass $y(x_0) = y_0$ und so ist, dass $(x, y(x)) \in A$ und $y'(x) = f(x, y(x))$ für jeden $x \in I$. Das Intervall $I$ ist Teil der Lösung. Das Kapitel über Differentialgleichungen lieferte die Methoden für die Berechnung der Lösungen einiger Klassen von Gleichungen. Dieses Kapitel stellt fest, ohne die Gleichung zu lösen, ob eine Lösung existiert, ob sie einzigartig ist, in welchem Intervall sie definiert wird und wie sie sich ändert, wenn sich die Daten ändern. Zum Beispiel hat das Problem $y' = y^2$, $y(0) = 1$ die Lösung $y(x) = \dfrac{1}{1 - x}$ im Intervall $(-\infty, 1)$. Die Funktion $f(x, y) = y^2$ ist auf der gesamten Ebene definiert, die Lösung dagegen nicht auf allen $\mathbb{R}$.
:::

:::definizione{#sistemi-e-ordine-n titolo="Systeme erster Ordnung und Gleichungen n-ter Ordnung"}
Ein **System der ersten Ordnung** in Vektorform ist ein Problem
$$
\begin{cases}
Y' = F(x, Y) \\[4pt]
Y(x_0) = Y_0
\end{cases}
$$
bei dem das Unbekannte die vektor-bewertete Funktion $Y(x) = (y_1(x), \dots, y_n(x))$ und $F : A \to \mathbb{R}^n$ ist stetig auf $A \subseteq \mathbb{R} \times \mathbb{R}^n$. Eine Gleichung der Ordnung $n$ in normaler Form, $y^{(n)} = g\bigl(x, y, y', \dots, y^{(n-1)}\bigr)$, mit den Anfangsbedingungen $y(x_0) = c_0$, $y'(x_0) = c_1$, $\dots$, $y^{(n-1)}(x_0) = c_{n-1}$, reduziert sich auf ein Erstbestellsystem mit den Unbekannten $y_1 = y$, $y_2 = y'$, $\dots$, $y_n = y^{(n-1)}$:
$$
\begin{cases}
y_1' = y_2 \\[2pt]
\ \ \vdots \\[2pt]
y_{n-1}' = y_n \\[4pt]
y_n' = g(x, y_1, \dots, y_n)
\end{cases}
\qquad
Y(x_0) = (c_0, c_1, \dots, c_{n-1}) .
$$
Die Funktion $y$ löst die Gleichung der Ordnung $n$ *wenn und nur, wenn* $Y = \bigl(y, y', \dots, y^{(n-1)}\bigr)$ das System löst. Daher halten die Theoreme auf Systemen erster Ordnung für Gleichungen jeder Ordnung. Für die Pendelgleichung $y'' = -\sin y$ mit $y(0) = c_0$ und $y'(0) = c_1$ ist das System $y_1' = y_2$, $y_2' = -\sin y_1$, d.h. $F(x, y_1, y_2) = (y_2, -\sin y_1)$ und $Y_0 = (c_0, c_1)$.
:::

::::teorema{#lemma-di-volterra titolo="Integralform nach dem Lemma von Volterra"}
$f : A \to \mathbb{R}$ stetig sein lassen, $I$ ein Intervall sein lassen, das $x_0$ enthält und $y : I \to \mathbb{R}$ eine Funktion mit $(x, y(x)) \in A$ für alle $x \in I$ sein lassen. Die folgenden beiden Aussagen sind gleichwertig.

- Die Funktion $y$ ist auf $I$ differenzierbar und löst das Anfangswertproblem $y' = f(x, y)$, $y(x_0) = y_0$.
- Die Funktion $y$ ist stetig auf $I$ und erfüllt die **Volterra-Integralgleichung**
$$
y(x) = y_0 + \int_{x_0}^{x} f(t, y(t))\,dt \qquad \text{für alle } x \in I .
$$

Die Integralgleichung enthält die Anfangsbedingung und erfordert nur die Stetigkeit von $y$. Die Lösungen des Anfangswertproblems sind daher die festen Punkte des Bedieners, die mit einer stetigen Funktion $u$ die Funktion $y_0 + \displaystyle\int_{x_0}^{x} f(t, u(t))\,dt$ verbinden und diese Lesart ermöglicht es, der Banachsche Fixpunktsatz anzuwenden. Zum Beispiel ist das Problem $y' = y$, $y(0) = 1$ entspricht $y(x) = 1 + \displaystyle\int_0^x y(t)\,dt$, und die Funktion $e^x$ erfüllt die Gleichung, weil $1 + \displaystyle\int_0^x e^t\,dt = 1 + (e^x - 1) = e^x$.

:::dimostrazione
$y$ sei eine Lösung des Anfangswertproblems. Die Funktion $y$ ist differenzierbar, somit stetig, und die Funktion $t \mapsto f(t, y(t))$ ist stetig auf $I$, weil sie eine Zusammensetzung von stetigen Funktionen ist. Da $y'(t) = f(t, y(t))$ ist die Ableitung $y'$ stetig, und durch die grundlegende Formel der integralen Kalkül
$$
y(x) - y(x_0) = \int_{x_0}^{x} y'(t)\,dt = \int_{x_0}^{x} f(t, y(t))\,dt .
$$
Da $y(x_0) = y_0$ erhalten wir die Integralgleichung. Umgekehrt, lassen $y$ stetig auf $I$ und eine Lösung der Integralgleichung sein. Die Funktion $t \mapsto f(t, y(t))$ ist stetig auf $I$, so durch die grundlegende Theorem der Kalkül die integrale Funktion $x \mapsto \displaystyle\int_{x_0}^{x} f(t, y(t))\,dt$ ist differenzierbar und seine Ableitung bei $x$ gleich $f(x, y(x))$. $y$ ist somit differenzierbar und $y'(x) = f(x, y(x))$ für jeden $x \in I$. Für $x = x_0$ ist das Integral Null, also $y(x_0) = y_0$.
:::
::::

:::osservazione
Die Lemma hält für Systeme mit dem gleichen Nachweis. Die vektor-bewertete Funktion $Y$ löst $Y' = F(x, Y)$, $Y(x_0) = Y_0$, wenn und nur, wenn es stetig ist und $Y(x) = Y_0 + \displaystyle\int_{x_0}^{x} F(t, Y(t))\,dt$, wo das Integral berechnete Komponente nach Komponenten.
:::

## Lipschitz-Stetigkeit bezüglich y

:::definizione{#lipschitz-rispetto-a-y titolo="Lipschitz-Stetigkeit bezüglich y"}
Eine Funktion $f : A \to \mathbb{R}$ mit $A \subseteq \mathbb{R}^2$ ist **lipschitzianer im Vergleich zu $y$** in $A$, gleichmäßig gegenüber $x$, wenn eine Konstante von $L \geq 0$ vorhanden ist, die
$$
|f(x, y_1) - f(x, y_2)| \leq L\,|y_1 - y_2| \qquad \text{für alle } (x, y_1),\ (x, y_2) \in A .
$$
Die Zahl $L$ ist eine**Lipschitz-Konstante**. Wenn $A$ geöffnet ist, ist $f$ **lokal Lipschitz-stetig continuous in Bezug auf $y$** auf $A$, wenn jeder Punkt von $A$ das Zentrum eines geschlossenen Rechtecks ist, das in $A$ enthalten ist, auf dem $f$ Lipschitz-stetig in Bezug auf $y$ ist, mit einer Konstante, die vom Rechteck abhängen kann. Die Bedingung vergleicht die Werte von $f$ an zwei Punkten mit der gleichen Abszisse. Die Differenzquotienten in Bezug auf $y$ sind daher durch $L$ beschränkt, wobei für alle Werte von $x$ dieselbe Konstante gilt. $f(x, y) = x^2 + 3y$ ist zum Beispiel Lipschitz-stetig in Bezug auf $y$ auf $\mathbb{R}^2$ mit $L = 3$, weil $|f(x, y_1) - f(x, y_2)| = 3\,|y_1 - y_2|$.
:::

::::teorema{#criterio-derivata-parziale titolo="Kriterium der beschränkten partiellen Ableitung"}
$f$ soll auf dem Rechteck $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$ definiert werden. Wenn die partielle Ableitung $\dfrac{\partial f}{\partial y}$ an jedem Punkt von $R$ existiert und $\left|\dfrac{\partial f}{\partial y}(x, y)\right| \leq L$ auf $R$ erfüllt, dann ist $f$ **Lipschitz-stetig in Bezug auf $y$** auf $R$ mit konstant $L$. Insbesondere wenn $f$ und $\dfrac{\partial f}{\partial y}$ auf einem offenen Satz $A$ stetig sind, dann $f$ ist lokal Lipschitz-stetig continuous im Vergleich zu $y$ auf $A$. In der Tat auf jedem geschlossenen Rechteck in $A$ die Dauerfunktion $\left|\dfrac{\partial f}{\partial y}\right|$ hat maximale für Weierstraß’ Theorem, und dieses Maximum ist eine Lipschitz Konstante. In den Übungen wird die Voraussetzung mit diesem Kriterium überprüft, indem $\dfrac{\partial f}{\partial y}$ berechnet und dessen Absolutwert von oben beschränkt wird.

:::dimostrazione
$(x, y_1)$ und $(x, y_2)$ werden zwei Punkte von $R$ mit $y_1 < y_2$. Die Funktion einer Variable $\varphi(y) = f(x, y)$ ist differenzierbar mit dem Intervall $[y_1, y_2]$ mit $\varphi'(y) = \dfrac{\partial f}{\partial y}(x, y)$. Mit dem **Mittelwert Theorem** gibt es $\xi \in (y_1, y_2)$, so dass
$$
f(x, y_2) - f(x, y_1) = \frac{\partial f}{\partial y}(x, \xi)\,(y_2 - y_1) .
$$
Da $(x, \xi) \in R$ ist der Betrag der Ableitung höchstens $L$, also $|f(x, y_2) - f(x, y_1)| \leq L\,|y_2 - y_1|$.
:::
::::

:::esempio{titolo="Lipschitz-Stetigkeit auf einem Rechteck, aber nicht auf einem Streifen"}
Sowohl $f(x, y) = x^2 + y^2$. Auf dem Rechteck $[-1, 1] \times [-1, 1]$ haben wir $\left|\dfrac{\partial f}{\partial y}\right| = 2|y| \leq 2$, also $f$ Lipschitz-stetig in Bezug auf $y$ mit $L = 2$. Auf dem Streifen $[-1, 1] \times \mathbb{R}$ der Quotient
$$
\frac{|f(x, y) - f(x, 0)|}{|y - 0|} = |y|
$$
ist grenzenlos, so dass keine Konstante $L$ der Definition entspricht. Die Funktion ist lokal Lipschitz-stetig stetig in Bezug auf $y$ auf $\mathbb{R}^2$, aber es ist nicht global so.
:::

:::esempio{titolo="Lipschitz-Stetigkeit ohne Differenzierbarkeit"}
Die Funktion $f(x, y) = |y|$ erfüllt $\bigl|\,|y_1| - |y_2|\,\bigr| \leq |y_1 - y_2|$ durch die Dreiecksungleichheit, so dass sie Lipschitz-stetig in Bezug auf $y$ auf $\mathbb{R}^2$ mit $L = 1$, obwohl sie nicht differenzierbar in Bezug auf $y$ an den Punkten mit $y = 0$ ist. Das partielle Ableitungskriterium ist eine *ausreichende* Bedingung, keine notwendige.
:::

:::attenzione
Eine stetige Funktion kann nicht lipschitzisch sein. Für $f(x, y) = \sqrt{|y|}$ und $y > 0$ ergibt sich der Differenzquotienten zwischen den Punkten $(x, y)$ und $(x, 0)$
$$
\frac{\sqrt{y} - 0}{y - 0} = \frac{1}{\sqrt{y}} \xrightarrow[y \to 0^+]{} +\infty ,
$$
$f$ **ist nicht Lipschitz-stetig** in Bezug auf $y$ auf jedem Rechteck, das Punkte mit $y = 0$ enthält. Das gleiche gilt für $f(x, y) = y^{\frac{2}{3}}$, für die der Quotient $y^{-\frac{1}{3}}$ entspricht. Auf einem Rechteck, das in der Halbebene $y \geq c$ mit $c > 0$ enthalten ist, sind beide Funktionen Lipschitz-stetig. Für den ersten, tatsächlich, $\left|\dfrac{\partial f}{\partial y}\right| = \dfrac{1}{2\sqrt{y}} \leq \dfrac{1}{2\sqrt{c}}$.

::grafico{f="sqrt(abs(x));abs(x)" legenda="f = \sqrt{|y|};f = |y|" nomi="y,f" xmin=-2 xmax=2 ymin=-0.4 ymax=2 uguale=1 titolo="$\sqrt{|y|}$ (Farbe) hat vertikale Tangente in $y = 0$, so dass seine Zusatzbeziehungen sind unbeschränkt; $|y|$ (gestrichelt) hat einen Knickpunkt, aber seine Zusatzbeziehungen liegen zwischen $-1$ und $1$"}
:::

## Lokaler Existenz- und Eindeutigkeitssatz

:::richiamo{titolo="Banachscher Fixpunktsatz"}
$(X, d)$ ein kompletter metrischer Raum sein lassen und $T : X \to X$ eine Funktion sein lassen, die $d(T(x), T(y)) \leq L\,d(x, y)$ für jeden $x, y \in X$, mit $L \in [0, 1)$. Dann hat $T$ einen einzigartigen festen Punkt $x^* \in X$, und für jedes $x_0 \in X$ konvergieren die iterierten $x_{n+1} = T(x_n)$ zu $x^*$.
:::

:::richiamo{titolo="Vollständigkeit des Raums der stetigen Funktionen"}
Der Raum $C([\alpha, \beta])$ der stetigen Funktionen auf $[\alpha, \beta]$, mit der sup Abstand $d_\infty(u, v) = \|u - v\|_\infty = \displaystyle\max_{[\alpha, \beta]} |u - v|$, ist ein vollständiger metrischer Raum. Eine geschlossene Teilmenge eines vollständigen metrischen Raumes mit demselben Abstand ist vollständig.
:::

::::teorema{#cauchy-lipschitz titolo="Lokale Existenz und Eindeutigkeit nach dem Satz von Picard-Lindelöf"}
Lassen $f$ auf dem Rechteck $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$ und Lipschitz stufenlos in Bezug auf $y$ auf $R$ mit konstant $L$ bleiben. $M = \displaystyle\max_R |f|$ und $\delta > 0$ eine Zahl sein lassen, die
$$
\begin{cases}
\delta \leq a \\[4pt]
M\delta \leq b \\[4pt]
L\delta < 1
\end{cases}
$$
Dann hat das Anfangswertproblem $y' = f(x, y)$, $y(x_0) = y_0$ **eine und nur eine Lösung** auf dem Intervall $I_\delta = [x_0 - \delta, x_0 + \delta]$ definiert. Wenn $M > 0$, die ersten beiden Bedingungen entsprechen $\delta \leq \min\left\{a, \dfrac{b}{M}\right\}$. Die erste Bedingung hält $x$ innerhalb der Basis des Rechtecks. Die zweite hält den Graphen im Rechteck, weil eine Lösung eine Steigung $|y'| \leq M$ hat und sich daher auf $I_\delta$ von $y_0$ um höchstens $M\delta$ entfernt. Der dritte macht den integralen Operator zu einer Kontraktion. Das Theorem, auch Picard-Lindelöf-Theorem genannt, sorgt dafür, dass das Problem vor jeder Berechnung sinnvoll ist und ein explizites Intervall bietet, auf dem die Lösung existiert.

:::dimostrazione
Das Problem wird als Fixpunktgleichung für einen integralen Operator geschrieben, auf den das **contraction mapping theorem** angewendet wird.

*Erster Schritt, der Raum.* $X$ werden die Funktionen $u \in C(I_\delta)$ so, dass $|u(x) - y_0| \leq b$ für jeden $x \in I_\delta$, mit der Entfernung $d_\infty$. Die Menge $X$ enthält die konstante Funktion $y_0$. Wenn eine Folge $(u_n)$ von Elementen von $X$ gleichmäßig auf $u$ zusammenläuft, dann gehen wir für jeden $x$ an der Grenzwert in der Ungleichung $|u_n(x) - y_0| \leq b$ und erhalten $|u(x) - y_0| \leq b$. $X$ ist also in $C(I_\delta)$ geschlossen und daher vollständig. Da $\delta \leq a$ ist das Diagramm von $u \in X$ in $R$ enthalten.

*Zweiter Schritt, der Operator.* Für $u \in X$ definieren wir
$$
(Tu)(x) = y_0 + \int_{x_0}^{x} f(t, u(t))\,dt , \qquad x \in I_\delta .
$$
Die Funktion $t \mapsto f(t, u(t))$ ist stetig auf $I_\delta$, also $Tu$ stetig. Außerdem sind seit $|f| \leq M$ auf $R$ und $M\delta \leq b$
$$
|(Tu)(x) - y_0| \leq \left| \int_{x_0}^{x} |f(t, u(t))|\,dt \right| \leq M\,|x - x_0| \leq M\delta \leq b .
$$
$Tu \in X$, das heißt $T$ stellt $X$ in sich selbst dar.

*Dritter Schritt, die Kontraktion.* Let $u, v \in X$ und $x \in I_\delta$. Da $f$ ist Lipschitz-stetig in Bezug auf $y$ auf $R$,
$$
\begin{aligned}
|(Tu)(x) - (Tv)(x)|
&\leq \left| \int_{x_0}^{x} |f(t, u(t)) - f(t, v(t))|\,dt \right| \\[4pt]
&\leq L \left| \int_{x_0}^{x} |u(t) - v(t)|\,dt \right| \\[4pt]
&\leq L\,|x - x_0|\,\|u - v\|_\infty \leq L\delta\,\|u - v\|_\infty .
\end{aligned}
$$
Unter dem Maximum über $x \in I_\delta$ erhalten wir $d_\infty(Tu, Tv) \leq L\delta\,d_\infty(u, v)$. Da $L\delta < 1$ ist der Operator $T$ eine Kontraktion mit konstanten $L\delta$, wobei $L$ die Lipschitz-Konstante von $f$ ist.

*Vierter Schritt, die Schlussfolgerung.* Durch die Kontraktion Mapping Theorem $T$ hat eine einzigartige feste Punkt $y \in X$. Eine Funktion, die auf $I_\delta$ mit dem Diagramm in $R$ definiert wird, gehört zu $X$, wenn und nur, wenn es stetig ist. Mit **Volterras Lemma** ist eine solche Funktion eine Lösung des Anfangswertproblems, wenn und nur, wenn es ein fester Punkt von $T$ in $X$ ist. Daher ist der feste Punkt $y$ eine Lösung, und er ist die einzige.
:::
::::

::::teorema{#intervallo-di-esistenza titolo="Das Existenzintervall ist unabhängig von der Lipschitz-Konstanten"}
Unter den Voraussetzungen des Theorems Cauchy-Lipschitz gilt die Schlussfolgerung für jeden $\delta > 0$, der nur die Bedingungen $\delta \leq a$ und $M\delta \leq b$ erfüllt. Insbesondere, wenn $M > 0$, die Lösung existiert und ist einzigartig im Intervall $I_\delta$ mit
$$
\delta = \min\left\{a, \frac{b}{M}\right\} .
$$
Die Bedingung $L\delta < 1$ dient nur dazu, eine Kontraktion in Bezug auf die Suppdistanz zu erzielen. Der Nachweis entfernt ihn durch Messfunktionen mit gewichtetem Abstand.

:::dimostrazione
Wenn $L = 0$ die Bedingung $L\delta < 1$ erfüllt ist, und die Schlussfolgerung ist der vorherige Satz. Sowohl $L > 0$. Am gleichen Menge $X$ betrachten wir die gewichtete Entfernung
$$
d_*(u, v) = \max_{x \in I_\delta} \, e^{-2L|x - x_0|}\,|u(x) - v(x)| .
$$
Die Eigenschaften einer Entfernung folgen von denen des Betrags, weil das Gewicht positiv ist. Da $e^{-2L\delta} \leq e^{-2L|x - x_0|} \leq 1$ auf $I_\delta$, haben wir
$$
e^{-2L\delta}\,d_\infty(u, v) \leq d_*(u, v) \leq d_\infty(u, v) .
$$
Eine Folge von Cauchy im Vergleich zu $d_*$ ist daher von Cauchy im Vergleich zu $d_\infty$, so dass sie $(X, d_\infty)$ zu einer Funktion $u \in X$ zusammenführt und für die zweite Ungleichung $u$, auch im Vergleich zu $d_*$. $(X, d_*)$ ist also vollständig. Die ersten beiden Schritte des vorherigen Nachweises verwenden den Zustand $L\delta < 1$ nicht, also $T$ Karten $X$ in sich selbst. $u, v \in X$ werden. Aus der Definition von $d_*$ ergibt sich, dass $|u(t) - v(t)| \leq e^{2L|t - x_0|}\,d_*(u, v)$ und damit
$$
\begin{aligned}
|(Tu)(x) - (Tv)(x)|
&\leq L \left| \int_{x_0}^{x} |u(t) - v(t)|\,dt \right| \\[4pt]
&\leq L\,d_*(u, v) \left| \int_{x_0}^{x} e^{2L|t - x_0|}\,dt \right| \\[4pt]
&= L\,d_*(u, v)\,\frac{e^{2L|x - x_0|} - 1}{2L}
\leq \frac{1}{2}\,e^{2L|x - x_0|}\,d_*(u, v) .
\end{aligned}
$$
Multiplikation um $e^{-2L|x - x_0|}$ und unter der maximalen über $I_\delta$ erhalten wir $d_*(Tu, Tv) \leq \dfrac{1}{2}\,d_*(u, v)$. $T$ ist also eine Kontraktion mit konstant $\dfrac{1}{2}$ im gesamten Raum $(X, d_*)$, und der vierte Schritt des vorherigen Beweises gibt den Schluss.
:::
::::

:::esempio{titolo="Bestimmung des Existenzintervalls"}
Für das Problem $y' = x^2 + y^2$, $y(0) = 0$ wählen wir das Rechteck $R = [-1, 1] \times [-1, 1]$, d.h. $a = b = 1$. Das Maximum von $|f|$ wird an den Eckpunkten erreicht und entspricht $M = 2$; außerdem $\left|\dfrac{\partial f}{\partial y}\right| = 2|y| \leq 2$, also $L = 2$. Die Bedingungen $\delta \leq 1$ und $2\delta \leq 1$ geben $\delta = \min\left\{1, \dfrac{1}{2}\right\} = \dfrac{1}{2}$, und daher die Lösung **existiert und ist einzigartig** auf $\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$. Mit $\delta = \dfrac{1}{2}$ haben wir $L\delta = 1$, so dass das Cauchy-Lipschitz-Theorem für jeden $\delta < \dfrac{1}{2}$ gilt, während der Wert $\delta = \dfrac{1}{2}$ durch das Theorem auf dem Intervall des Bestehens abgedeckt wird. Mit einem Rechteck von halber Höhe $b$ und $a = 1$ haben wir $M = 1 + b^2$ und $\dfrac{b}{M} = \dfrac{b}{1 + b^2} \leq \dfrac{1}{2}$, mit Gleichheit für $b = 1$. Mit $a = 1$ ergibt sich daher kein weiterer Halbwert. Ein Rechteck mit einer anderen Basis kann einen Wert von $\delta$ höher.

::grafico{f="(abs(x)<=1)?(x^3/3+x^7/63):NaN;2*x;-2*x" legenda="y = y₂(x), seconda iterata di Picard;y = 2x;y = -2x" area="2*abs(x);-2*abs(x);-0.5;0.5" linee="-1,-1 1,-1 1,1 -1,1 -1,-1" segmenti="0.5,-1,0.5,1;-0.5,-1,-0.5,1" etichette="0.58,0.84,x = δ;-0.98,0.84,x = −δ;1.1,1.12,R" xmin=-1.7 xmax=1.7 ymin=-1.45 ymax=1.45 uguale=1 titolo="Das Rechteck $R$ mit $a = b = 1$ und die Steigungslinien $\pm M = \pm 2$: Das Diagramm der Lösung bleibt in der farbigen Region, die von $R$ bis $|x| = \dfrac{b}{M} = \dfrac{1}{2}$ ausgeht"}
:::

:::osservazione
Das Theorem wird in der Regel in zwei Formen verwendet. Wenn $f$ stetig und lokal Lipschitz-stetig stetig in Bezug auf $y$ auf einem offenen Satz $A$ ist, insbesondere wenn $f$ und $\dfrac{\partial f}{\partial y}$ auf $A$ stetig sind, dann gibt es für alle $(x_0, y_0) \in A$ $\delta > 0$, so dass das Anfangswertproblem eine und nur eine Lösung auf $I_\delta$ hat. Tatsächlich gilt der Satz auf einem Rechteck mit $(x_0, y_0)$ in $A$ enthalten. Dies ist die Aussage, die im Kapitel über Differentialgleichungen verwendet wird. Für Systeme $Y' = F(x, Y)$ gilt dieselbe Aussage und derselbe Nachweis, mit der Euklidischen Norm von $\mathbb{R}^n$ anstelle des Betrags und mit der Voraussetzung $\|F(x, Y_1) - F(x, Y_2)\| \leq L\,\|Y_1 - Y_2\|$, die lokal erfüllt wird, wenn die partiellen Ableitungen von $F$ hinsichtlich $y_1, \dots, y_n$ stetig sind. Für das Pendel erfüllt $F(x, y_1, y_2) = (y_2, -\sin y_1)$ die Voraussetzung mit $L = 1$, weil $|\sin y_1 - \sin z_1| \leq |y_1 - z_1|$; daher hat die Gleichung $y'' = -\sin y$ eine einzigartige Lösung für jede Wahl von $y(0)$ und $y'(0)$.
:::

## Picard-Iterationen

:::definizione{#iterate-di-picard titolo="Picard-Iterationen"}
Die **Picard iterates** des Problems $y' = f(x, y)$, $y(x_0) = y_0$ sind die Funktionen, die rekursiv durch
$$
y_0(x) = y_0 , \qquad
y_{n+1}(x) = y_0 + \int_{x_0}^{x} f(t, y_n(t))\,dt .
$$
Die erste ist die konstante Funktion gleich dem Anfangswert, und jede der folgenden ist $y_{n+1} = T(y_n)$, wobei $T$ der Operator im Beweis des Cauchy-Lipschitz-Theorems ist. Durch die Kontraktionsabbildung des Theorems, unter den Voraussetzungen des Theorems, konvergieren die Iterate im Abstand von $X$ zur Lösung, das heißt, **gleichmäßig** auf $I_\delta$. Die Iterate geben einen konstruktiven Vorgang, weil jeder Schritt nur die Berechnung eines Integrals erfordert, auch wenn die Gleichung nicht in geschlossener Form gelöst werden kann.
:::

:::esempio{titolo="Die Exponentialfunktion durch Iteration gewinnen"}
Für das Problem $y' = y$, $y(0) = 1$ haben wir $f(t, y) = y$ und
$$
\begin{aligned}
y_0(x) &= 1 \\[4pt]
y_1(x) &= 1 + \int_0^x 1\,dt = 1 + x \\[4pt]
y_2(x) &= 1 + \int_0^x (1 + t)\,dt = 1 + x + \frac{x^2}{2} \\[4pt]
y_3(x) &= 1 + \int_0^x \left(1 + t + \frac{t^2}{2}\right) dt = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}
\end{aligned}
$$
Durch Induktion $y_n(x) = \displaystyle\sum_{k=0}^{n} \frac{x^k}{k!}$, das Taylor Polynom der Ordnung $n$ von $e^x$. Die Iterate konvergieren daher zur Lösung $y(x) = e^x$.

::grafico{f="exp(x);1+x;1+x+x^2/2" legenda="y = e^x;y = y_1(x);y = y_2(x)" xmin=-2 xmax=2 ymin=-1 ymax=6 punti="0,1,pieno" titolo="Die Lösung $e^x$ (in Farbe) mit den Iteraten $y_1(x) = 1 + x$ (durchzogen) und $y_2(x) = 1 + x + \dfrac{x^2}{2}$ (rot): nahe $x_0 = 0$ sind die Iterate fast überlappen mit der Lösung"}
:::

:::esempio{titolo="Iterierte für eine Gleichung ohne Lösung in geschlossener Form"}
Für das Problem $y' = x^2 + y^2$, $y(0) = 0$ haben wir $y_0(x) = 0$ und
$$
\begin{aligned}
y_1(x) &= \int_0^x t^2\,dt = \frac{x^3}{3} \\[4pt]
y_2(x) &= \int_0^x \left(t^2 + \frac{t^6}{9}\right) dt = \frac{x^3}{3} + \frac{x^7}{63} \\[4pt]
y_3(x) &= \int_0^x \left[t^2 + \left(\frac{t^3}{3} + \frac{t^7}{63}\right)^{2}\right] dt
= \frac{x^3}{3} + \frac{x^7}{63} + \frac{2x^{11}}{2079} + \frac{x^{15}}{59535}
\end{aligned}
$$
Die Lösung kann nicht in elementaren Funktionen ausgedrückt werden, aber die Iteration nähert sich ihr auf dem durch das Theorem garantierten Intervall $\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]$. In $x = \dfrac{1}{2}$ befindet sich $y_1 \approx 0{,}041667$, $y_2 \approx 0{,}041791$ und $y_3 \approx 0{,}041791$. Ab der zweiten iterate weiter der Wert auf die sechste Dezimalstelle abgerundet nicht mehr ändert.
:::

## Existenzsatz und Lösungsfächer von Peano

:::teorema{#teorema-di-peano titolo="Existenzsatz von Peano"}
$f$ auf dem Rechteck $R = [x_0 - a, x_0 + a] \times [y_0 - b, y_0 + b]$, mit $M = \displaystyle\max_R |f| > 0$, und $\delta = \min\left\{a, \dfrac{b}{M}\right\}$ stetig sein. Dann hat das Anfangswertproblem $y' = f(x, y)$, $y(x_0) = y_0$ **mindestens eine Lösung** auf $I_\delta$ definiert. Die Stetigkeit von $f$ allein garantiert daher Existenz, aber nicht Eindeutigkeit. Der Beweis erfordert eine Kompaktheit Theorem im Raum der stetigen Funktionen, die Ascoli-Arzelà Theorem, und es wird hier nicht durchgeführt.
:::

::::teorema{#pennello-di-peano titolo="Peanoscher Lösungsfächer"}
Die auf $\mathbb{R}$ des Anfangswertproblems definierten Lösungen $y' = 2\sqrt{|y|}$, $y(0) = 0$ sind genau die Funktionen
$$
y_{\alpha, \beta}(x) =
\begin{cases}
-(x - \alpha)^2 & \text{falls } x < \alpha \\[4pt]
0 & \text{falls } \alpha \leq x \leq \beta \\[4pt]
(x - \beta)^2 & \text{falls } x > \beta
\end{cases}
\qquad \text{mit } -\infty \leq \alpha \leq 0 \leq \beta \leq +\infty ,
$$
wenn der erste Zweig fehlt, wenn $\alpha = -\infty$ und der dritte nicht, wenn $\beta = +\infty$ fehlt. Die Funktion $f(x, y) = 2\sqrt{|y|}$ ist stetig, aber nicht Lipschitz-stetig in Bezug auf $y$ bei $y = 0$, und unendlich viele Lösungen passieren den Ursprung: die Nulllösung ($\alpha = -\infty$, $\beta = +\infty$), die Funktion $x|x|$ ($\alpha = \beta = 0$) und alle, die Null auf einem Intervall $[\alpha, \beta]$ bleiben, bevor die $x$-Achse verlassen. Die Grafik ist der **Peano Trichter**.

:::dimostrazione
Jede $y_{\alpha, \beta}$ ist eine Lösung. Für $x > \beta$ haben wir $y' = 2(x - \beta) = 2\sqrt{(x - \beta)^2} = 2\sqrt{|y|}$, weil $x - \beta > 0$. Für $x < \alpha$ haben wir $y' = -2(x - \alpha) = 2(\alpha - x) = 2\sqrt{(x - \alpha)^2} = 2\sqrt{|y|}$, weil $\alpha - x > 0$. Auf $[\alpha, \beta]$ sind beide Seiten Null. Bei den Punkten $\alpha$ und $\beta$ sind die rechten und linken Ableitungen gleich $0$, so dass die Funktion differenzierbar ist und die Gleichung erfüllt ist. Schließlich $y_{\alpha, \beta}(0) = 0$, weil $\alpha \leq 0 \leq \beta$.

$y$ hingegen sei eine Lösung auf $\mathbb{R}$. Da $y' = 2\sqrt{|y|} \geq 0$ nimmt die Funktion $y$ schwach zu. Die Anzahl der Punkte, an denen $y$ verschwindet, enthält $0$, ist ein Intervall durch Monotonizität und wird durch Stetigkeit geschlossen, so dass es ein Intervall $[\alpha, \beta]$ mit $-\infty \leq \alpha \leq 0 \leq \beta \leq +\infty$ ist. Sowohl $\beta < +\infty$. Für $x > \beta$ haben wir $y(x) > 0$, weil $y$ schwach wächst und nicht außerhalb $[\alpha, \beta]$ verschwindet. Also gilt
$$
\frac{d}{dx}\sqrt{y(x)} = \frac{y'(x)}{2\sqrt{y(x)}} = 1 ,
$$
und somit $\sqrt{y(x)} = x - c$ auf $(\beta, +\infty)$ für einige konstante $c$. Als $x \to \beta^+$ neigt die linke Seite zu $\sqrt{y(\beta)} = 0$, also $c = \beta$ und $y(x) = (x - \beta)^2$. Sowohl $\alpha > -\infty$. Für $x < \alpha$ haben wir $y(x) < 0$ und
$$
\frac{d}{dx}\sqrt{-y(x)} = \frac{-y'(x)}{2\sqrt{-y(x)}} = -1 ,
$$
$\sqrt{-y(x)} = c - x$ auf $(-\infty, \alpha)$. Für $x \to \alpha^-$ ergibt man $c = \alpha$, das heißt $y(x) = -(x - \alpha)^2$. Daher $y = y_{\alpha, \beta}$.
:::
::::

:::esempio{titolo="Drei Lösungen aus dem Lösungsfächer"}
Die Wahl $(\alpha, \beta) = (0, 0)$, $(-1, 1)$ und $\left(-\dfrac{1}{2}, 2\right)$ geben drei verschiedene Lösungen des gleichen Anfangswertproblem. Alle durchqueren den Ursprung mit Null-Steilheit.

::grafico{f="x*abs(x);max(x-1,0)^2-max(-1-x,0)^2;max(x-2,0)^2-max(-0.5-x,0)^2" legenda="\alpha = \beta = 0;\alpha = -1,\ \beta = 1;\alpha = -\tfrac{1}{2},\ \beta = 2" punti="0,0,pieno" xmin=-3 xmax=4 ymin=-4.5 ymax=4.5 titolo="Peano-Pinell für $y' = 2\sqrt{|y|}$, $y(0) = 0$: Jede Lösung bleibt auf der Achse $x$ im Bereich $[\alpha, \beta]$ und kommt durch einen Parabelbogen heraus"}
:::

## Folgerungen aus der Eindeutigkeit

::::teorema{#soluzioni-non-si-incontrano titolo="Zwei verschiedene Lösungen schneiden sich nicht"}
Lassen $f$ stetig und lokal Lipschitz-stetig stetig in Bezug auf $y$ auf einem offenen Satz $A$ sein, und lassen $y$ und $z$ zwei Lösungen der Gleichung $y' = f(x, y)$ sein, die auf demselben Intervall $I$ definiert ist. Wenn $y(x_1) = z(x_1)$ bei einer Punkt $x_1 \in I$, dann $y(x) = z(x)$ für **jeden** $x \in I$. Entsprechend haben die Diagramme zweier unterschiedlicher Lösungen keine Gemeinsamkeiten. Das Theorem ist das Werkzeug der qualitativen Analyse, weil das Diagramm jeder bekannten Lösung den Bereich in Regionen trennt, die die anderen Lösungen nicht verlassen.

:::dimostrazione
Angenommen, es gibt im Widerspruch $x_2 \in I$ mit $y(x_2) \neq z(x_2)$; wir behandeln den Fall $x_2 > x_1$, der andere ist analog. $s$ sei das Supremum der Punkte $x \in [x_1, x_2]$, sodass $y = z$ auf $[x_1, x]$. Die beiden Funktionen fallen auf $[x_1, s)$ zusammen, also durch Stetigkeit $y(s) = z(s)$; wir bezeichnen diesen Wert durch $y_s$. Da $y(x_2) \neq z(x_2)$, ergibt es $s < x_2$. Der Punkt $(s, y_s)$ gehört zu $A$, also ist er das Zentrum eines Rechtecks $R \subseteq A$, mit Halbseiten $a$ und $b$, auf dem $f$ Lipschitz-stetig gegenüber $y$ mit einer konstanten $L$ ist. Durch die Stetigkeit von $y$ und $z$ bei $s$ gibt es $\delta > 0$ solcher, dass $\delta \leq a$, $s + \delta \leq x_2$, $L\delta < 1$ und
$$
|y(x) - y_s| \leq b , \qquad |z(x) - y_s| \leq b \qquad \text{für alle } x \in [s, s + \delta] .
$$
In diesem Intervall sind die Diagramme $y$ und $z$ in $R$ enthalten. Mit **Volterras Lemma** mit Anfangspunkt $s$, für jeden $x \in [s, s + \delta]$ haben wir
$$
|y(x) - z(x)| = \left| \int_s^x \bigl[f(t, y(t)) - f(t, z(t))\bigr]\,dt \right| \leq L \int_s^x |y(t) - z(t)|\,dt \leq L\delta\,m ,
$$
bei $m$ die Höchstgrenze von $|y - z|$ auf $[s, s + \delta]$. Unter dem Maximum der linken Seite erhalten wir $m \leq L\delta\,m$, das heißt $(1 - L\delta)\,m \leq 0$. Da $L\delta < 1$ folgt dieser $m = 0$. $y = z$ auf $[x_1, s + \delta]$, was der Definition von $s$ widerspricht.
:::
::::

:::proposizione{#soluzioni-costanti-barriere titolo="Konstante Lösungen als Schranken"}
Wenn $f(x, c) = 0$ für jeden $x$ ist die konstante Funktion $y(x) = c$ eine Lösung der Gleichung $y' = f(x, y)$. Unter den Voraussetzungen des vorhergehenden Theorems erfüllt eine Lösung $y$ mit $y(x_0) > c$ $y(x) > c$ auf ihrem gesamten Definitionsintervall. Wenn $y(x_1) \leq c$ in einem Punkt $x_1$ durch Bozens Satz einen Punkt gäbe, an dem $y$ $c$ entspricht, und dann $y$ mit der konstanten Lösung zusammenfallen würde, gegen die Voraussetzung $y(x_0) > c$. Das gleiche gilt für die gegenteiligen Ungleichungen. Für die logistische Gleichung $y' = y(1 - y)$ sind die konstanten Lösungen $y = 0$ und $y = 1$. Eine Lösung mit $y(0) \in (0, 1)$ erfüllt somit $0 < y(x) < 1$ pro $x$, also $y' = y(1 - y) > 0$. Die Lösung ist daher **vergrößert**, und diese Informationen erhalten, ohne die Gleichung zu lösen.

::grafico{f="1/(1+3*exp(-x));1/(1+exp(-x)/3);1/(1+19*exp(-x))" legenda="y(0) = \tfrac{1}{4};y(0) = \tfrac{3}{4};y(0) = \tfrac{1}{20}" asintoti="y=1" xmin=-5 xmax=7 ymin=-0.3 ymax=1.4 titolo="Drei Lösungen von $y' = y(1 - y)$ mit Anfangsdaten in $(0, 1)$: bleiben im Streifen zwischen den konstanten Lösungen $y = 0$ und $y = 1$ (unterzogen) und werden immer größer"}
:::

:::attenzione
Ohne Eindeutigkeit sind die konstanten Lösungen keine Barrieren. Für die Gleichung $y' = 2\sqrt{|y|}$ ist die Nullfunktion eine konstante Lösung, aber die Lösung $y = x|x|$ trifft sie am Ursprung und geht von negativen Werten auf positive Werte über. Bevor eine konstante Lösung als Barriere verwendet wird, wird überprüft, dass $f$ lokal Lipschitz-stetig stetig ist, bezogen auf $y$.
:::

## Fortsetzung und maximale Lösung

:::definizione{#soluzione-massimale titolo="Fortsetzung, maximale Lösung und maximales Existenzintervall"}
$y : I \to \mathbb{R}$ und $\tilde{y} : J \to \mathbb{R}$ seien zwei Lösungen desselben Anfangswertproblems. Die Lösung $\tilde{y}$ ist eine **Verlängerung** von $y$, wenn $I$ streng in $J$ und $\tilde{y} = y$ auf $I$ enthalten ist. Eine Lösung ist **maximal**, wenn sie keine Verlängerungen hat, und ihr Definitionsbereich ist der **maximale Bereich** der Existenz. Das lokale Theorem bietet eine Lösung in einem kleinen Intervall; die maximale Lösung ist die Lösung, die auf dem größtmöglichen Intervall definiert wird. Für das Problem $y' = y^2$, $y(0) = 1$ ist die Funktion $\dfrac{1}{1 - x}$ auf $\left(-\dfrac{1}{2}, \dfrac{1}{2}\right)$ beschränkt und dieselbe Formel auf $(-\infty, 1)$ ist eine Erweiterung davon. Letzteres ist maximal, weil sie auf $+\infty$ als $x \to 1^-$ ansteigt und daher nicht stetig auf der Punkt $x = 1$ ausgedehnt werden kann.
:::

::::teorema{#esistenza-soluzione-massimale titolo="Existenz und Eindeutigkeit der maximalen Lösung"}
Lassen $f$ stetig und lokal Lipschitz-stetig stetig in Bezug auf $y$ auf einer offenen Menge $A$ sein. Für jeden $(x_0, y_0) \in A$ hat das Anfangswertproblem **eine einzigartige maximale Lösung**. Sein Definitionsintervall ist offen, und es wird durch $(x_-, x_+)$ bezeichnet. Jede andere Lösung desselben Problems ist eine Einschränkung der maximalen Lösung. In den Übungen ist die maximale Lösung die, die aus der allgemeinen Lösung durch die Einnahme des größten Intervalls mit $x_0$, auf dem die Formel definiert eine differenzierbare Funktion mit seinem Graphen in $A$ erhalten.

:::dimostrazione
Wir betrachten alle Lösungen des Problems; zumindest eine existiert durch das Theorem Cauchy-Lipschitz. Zwei von ihnen, definiert auf $J$ und $K$, sind Lösungen auf dem Intervall $J \cap K$ und haben den gleichen Wert bei $x_0$, so dass sie zusammenfallen auf $J \cap K$, weil **zwei verschiedene Lösungen nicht entsprechen**. $I_{\max}$ sei die Vereinigung aller Intervalle der Definition, was ein Intervall ist, weil alle von ihnen $x_0$ enthalten. $y(x)$ definieren wir als den gemeinsamen Wert bei $x$ der bei $x$ definierten Lösungen. $[c, d] \subseteq I_{\max}$ sei ein Intervall, das $x_0$ enthält. Die Funktion $y$ fällt auf $[c, x_0]$ mit einer Lösung und auf $[x_0, d]$ mit einer anderen, so dass sie stetig auf $[c, d]$ und erfüllt die Volterra Integralgleichung an jedem Punkt von $[c, d]$. Durch Volterras Lemma $y$ ist eine Lösung auf $[c, d]$, also auf $I_{\max}$. Jede Lösung ist eine Beschränkung von $y$ durch Bau, also $y$ ist maximal und ist die einzige maximale Lösung.

Es bleibt zu beweisen, dass $I_{\max}$ offen ist. Angenommen, der rechte Endpunkt $x_+$ gehört im Widerspruch zu $I_{\max}$. Der Punkt $(x_+, y(x_+))$ gehört zu $A$, so dass es durch das Cauchy-Lipschitz-Theorem eine Lösung $z$ der Gleichung gibt, definiert auf $[x_+ - \delta, x_+ + \delta]$, mit $z(x_+) = y(x_+)$. Durch die Reduzierung von $\delta$ können wir davon ausgehen, $x_+ - \delta \in I_{\max}$. Die Lösungen $y$ und $z$ fallen mit $x_+$ zusammen, so dass sie mit $[x_+ - \delta, x_+]$ übereinstimmen. Die Funktion gleich $y$ auf $I_{\max}$ und $z$ auf $(x_+, x_+ + \delta]$ ist dann differenzierbar und löst die Gleichung, d.h. es ist eine Erweiterung von $y$, die der Maximalität widerspricht. Das gleiche Argument gilt für den linken Endpunkt.
:::
::::

::::teorema{#comportamento-agli-estremi titolo="Verhalten an den Grenzen des maximalen Existenzintervalls"}
Lassen $f$ stetig und lokal Lipschitz-stetig stetig sein, bezogen auf $y$ auf dem Band $S = (c, d) \times \mathbb{R}$, mit $-\infty \leq c < d \leq +\infty$, und lassen $y$ eine maximale Lösung sein, definiert auf $(x_-, x_+)$. Wenn $x_+ < d$, dann $y$ **nicht beschränkt** auf $[x_0, x_+)$. Wenn $x_- > c$, dann ist $y$ nicht auf $(x_-, x_0]$ beschränkt. In kontrapositiver Form heißt es im Theorem, dass eine Lösung, die beschränkt bleibt, auf dem gesamten Intervall $(c, d)$ definiert wird.

:::dimostrazione
Angenommen, im Widerspruch zu diesem $x_+ < d$ und $|y(x)| \leq K$ für jeden $x \in [x_0, x_+)$. Das Rechteck $Q = [x_0, x_+] \times [-K, K]$ ist in $S$ enthalten und $M_Q$ das Maximum von $|f|$ auf $Q$ sein lassen. Die Funktion $h(x) = y(x) + M_Q\,x$ hat $h'(x) = f(x, y(x)) + M_Q \geq 0$ abgeleitete auf $[x_0, x_+)$, so dass sie schwach erhöht, und es ist beschränkt. $h$ hat daher eine endliche Grenzwert wie $x \to x_+^-$, und dasselbe gilt für $y(x) = h(x) - M_Q\,x$; $\ell$ sei der Grenzwert von $y$. Wir verlängern $y$ um die Einstellung $y(x_+) = \ell$. Die erweiterte Funktion ist stetig auf $(x_-, x_+]$ und für $x < x_+$ erfüllt sie die Volterra-Integralgleichung. Als $x \to x_+^-$ haben beide Seiten der Gleichung einen Grenzwert, da die Funktion $t \mapsto f(t, y(t))$ auf $[x_0, x_+]$ stetig ist; daher hält die Integralgleichung auch bei $x_+$. Mit **Volterras Lemma** ist die erweiterte Funktion eine Lösung auf $(x_-, x_+]$, d.h. eine Verlängerung von $y$, die der Maximalität widerspricht. Der Fall des Endpunkts $x_-$ ist analog.
:::
::::

:::osservazione
Wenn die Definitionsmenge von $f$ kein Streifen ist, kann die maximale Lösung auch bei einem beschränkten Intervall beschränkt bleiben. In diesem Fall nähert sich das Diagramm des Randes des Bereichs. Für das Problem $y' = -\dfrac{x}{y}$, $y(0) = 1$, mit $f$ auf der Halbebene $y > 0$ definiert, ist die maximale Lösung $y(x) = \sqrt{1 - x^2}$ auf $(-1, 1)$, und als $x \to \pm 1$ neigt sie zu $0$, das heißt, an der Grenzwert der Halbebene. Im Allgemeinen lässt das Diagramm einer maximalen Lösung schließlich alle geschlossenen und beschränkten Sätze im offenen Satz $A$.
:::

## Lemma von Gronwall

::::teorema{#lemma-di-gronwall titolo="Lemma von Gronwall"}
$I$ ein Intervall sein, $x_0 \in I$, $u : I \to \mathbb{R}$ eine stetige Funktion mit $u \geq 0$, und $C \geq 0$, $L \geq 0$ zwei Konstanten. Wenn
$$
u(x) \leq C + L \left| \int_{x_0}^{x} u(t)\,dt \right| \qquad \text{für alle } x \in I ,
$$
dann
$$
u(x) \leq C\,e^{L|x - x_0|} \qquad \text{für alle } x \in I .
$$
Insbesondere, wenn $C = 0$ dann $u$ identisch Null ist. Das Lemma verwandelt eine Ungleichung, bei der $u$ auf beiden Seiten in eine explizite obere Schranke erscheint. So folgt beispielsweise von $u(x) \leq 2 + 3\displaystyle\int_0^x u(t)\,dt$ für $x \geq 0$, dass $u(x) \leq 2e^{3x}$ und die Funktion $u(x) = 2e^{3x}$ die Voraussetzung mit dem Gleichheitszeichen erfüllt, so dass die obere Schranke nicht verbessert werden kann.

:::dimostrazione
Sowohl $x \geq x_0$. Die Funktion
$$
v(x) = C + L \int_{x_0}^{x} u(t)\,dt
$$
ist mit $v'(x) = L\,u(x)$ unterschiedlich. Mit Voraussetzung $u \leq v$, also $v' \leq L\,v$, und
$$
\frac{d}{dx}\Bigl[ e^{-L(x - x_0)}\,v(x) \Bigr] = e^{-L(x - x_0)}\,\bigl( v'(x) - L\,v(x) \bigr) \leq 0 .
$$
Die Funktion $e^{-L(x - x_0)}\,v(x)$ ist daher schwach rückläufig, und ihr Wert bei $x$ ist höchstens ihr Wert bei $x_0$, das ist $v(x_0) = C$. Daraus folgt, dass $u(x) \leq v(x) \leq C\,e^{L(x - x_0)}$. Jetzt sei es $x \leq x_0$. Die Funktion $w(s) = u(x_0 - s)$, definiert für die Werte $s \geq 0$ mit $x_0 - s \in I$, ist stetig und nicht negativ. Mit der Substitution $t = x_0 - \sigma$ haben wir
$$
\left| \int_{x_0}^{x_0 - s} u(t)\,dt \right| = \int_{x_0 - s}^{x_0} u(t)\,dt = \int_0^s w(\sigma)\,d\sigma ,
$$
$w(s) \leq C + L \displaystyle\int_0^s w(\sigma)\,d\sigma$. Durch den Fall bereits bewiesen, mit dem ersten Punkt $0$, erhalten wir $w(s) \leq C\,e^{Ls}$, das heißt $u(x) \leq C\,e^{L(x_0 - x)}$.
:::
::::

## Globale Existenz und Explosion in endlicher Zeit

::::teorema{#esistenza-globale titolo="Globaler Existenzsatz"}
Lassen $f$ stetig und lokal Lipschitz-stetig stetig in Bezug auf $y$ auf dem Band $S = (c, d) \times \mathbb{R}$ sein. Wenn für jedes Intervall $[c', d'] \subset (c, d)$ zwei Konstanten $K_1, K_2 \geq 0$ vorhanden sind, so dass
$$
|f(x, y)| \leq K_1 + K_2\,|y| \qquad \text{für alle } x \in [c', d'] \text{ und alle } y \in \mathbb{R} ,
$$
dann wird jede maximale Lösung auf dem **ganzen** Intervall $(c, d)$ definiert. Die Annahme, dass *Wachstum auf dem linearen*, insbesondere wenn $f$ ist auf jedem Streifen beschränkt $[c', d'] \times \mathbb{R}$, oder wenn $f$ ist lipschitzianisch im Vergleich zu $y$ auf jedem solchen Streifen mit einer Konstante $L$. In diesem zweiten Fall hat $|f(x, y)| \leq |f(x, 0)| + L\,|y|$ und $|f(x, 0)|$ sogar ein Maximum von $[c', d']$. $f(x, y) = x \sin y$ erfüllt beispielsweise $|f(x, y)| \leq |x|$, so dass alle Lösungen von $y' = x \sin y$ auf $\mathbb{R}$ definiert sind.

:::dimostrazione
Angenommen, durch Widerspruch, dass $x_+ < d$. Wir wenden die Voraussetzung auf das Intervall $[x_0, x_+]$ an. Bei Volterras Lemma, für jeden $x \in [x_0, x_+)$
$$
|y(x)| \leq |y_0| + \int_{x_0}^{x} \bigl( K_1 + K_2\,|y(t)| \bigr)\,dt
\leq |y_0| + K_1 (x_+ - x_0) + K_2 \int_{x_0}^{x} |y(t)|\,dt .
$$
Mit **Gronwalls Lemma**, angewendet auf $u = |y|$ auf das Intervall $[x_0, x_+)$ mit $C = |y_0| + K_1(x_+ - x_0)$ und $L = K_2$,
$$
|y(x)| \leq \bigl( |y_0| + K_1 (x_+ - x_0) \bigr)\,e^{K_2 (x_+ - x_0)} \qquad \text{für alle } x \in [x_0, x_+) .
$$
$y$ wird daher auf $[x_0, x_+)$ beschränkt, was dem Theorem auf dem Verhalten an den Endpunkten widerspricht. Daher $x_+ = d$ und in gleicher Weise $x_- = c$.
:::
::::

::::teorema{#caso-lineare titolo="Globale Existenz bei linearen Gleichungen"}
$a(x)$ und $b(x)$ werden im Intervall $(c, d)$ stetig. Für jede $x_0 \in (c, d)$ und alle $y_0 \in \mathbb{R}$ das Problem von Cauchy $y' = a(x)\,y + b(x)$, $y(x_0) = y_0$ ha **eine einzige Höchstlösung**, definiert über alles $(c, d)$. Das Intervall der Existenz kann daher von den Koeffizienten vor jeder Berechnung abgelesen werden. Die gleiche Aussage gilt für lineare Systeme $Y' = A(x)\,Y + B(x)$ mit stetigen Koeffizienten auf $(c, d)$, und damit für lineare Gleichungen der Ordnung $n$. Im Problem $y' = (\tan x)\,y + 1$, $y(0) = 0$ sind die Koeffizienten beispielsweise auf $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ stetig, und die Lösung $y = \tan x$ ist auf dem gesamten Intervall definiert.

:::dimostrazione
Die Funktion $f(x, y) = a(x)\,y + b(x)$ ist stetig auf dem Band $(c, d) \times \mathbb{R}$. Auf jedem Streifen $[c', d'] \times \mathbb{R}$ mit $[c', d'] \subset (c, d)$ haben wir
$$
|f(x, y_1) - f(x, y_2)| = |a(x)|\,|y_1 - y_2| \leq L\,|y_1 - y_2| , \qquad L = \max_{[c', d']} |a| .
$$
Somit ist $f$ Lipschitz-stetig in Bezug auf $y$ auf jedem solchen Streifen, und die Schlussfolgerung folgt aus dem **globalen Existenzsatz**.
:::
::::

:::definizione{#esplosione-in-tempo-finito titolo="Explosion in endlicher Zeit"}
Eine maximale Lösung einer Gleichung, definiert in einem Streifen $(c, d) \times \mathbb{R}$ **Explode in Endzeit**, wenn $x_+ < d$ oder $x_- > c$. Durch den Satz über das Verhalten an den Endpunkten ist die Lösung in diesem Fall in der Nähe dieses Endpunktes ungebunden. Das Phänomen kann auftreten, wenn $f$ in $y$ mehr als linear wächst. Für das Problem $y' = y^2$, $y(0) = y_0$ mit $y_0 > 0$ ist die Lösung
$$
y(x) = \frac{y_0}{1 - y_0\,x} , \qquad x \in \left(-\infty, \frac{1}{y_0}\right) ,
$$
und es neigt zu $+\infty$ als $x \to \left(\dfrac{1}{y_0}\right)^{-}$. Der Aufblaspunkt $\dfrac{1}{y_0}$ hängt vom Anfangswert ab. Für das Problem $y' = 1 + y^2$, $y(0) = 0$ ist die Lösung $y = \tan x$ im Intervall $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$. In beiden Fällen ist $f$ auf der gesamten Ebene glatt, aber die Voraussetzung des maximal linearen Wachstums ist nicht erfüllt.

::grafico{curve="t,1/(1-t),-3,0.92;t,tan(t),-1.47,1.47" legenda="y = \dfrac{1}{1 - x};y = \tan x" asintoti="x=1;x=1.5708;x=-1.5708" punti="0,1,pieno;0,0,pieno" xmin=-3 xmax=2.4 ymin=-6 ymax=8 titolo="Die Lösung von $y' = y^2$, $y(0) = 1$ explodiert in $x = 1$; die Lösung von $y' = 1 + y^2$, $y(0) = 0$ explodiert in $x = \pm\dfrac{\pi}{2}$"}
:::

:::attenzione
Höchstens ist lineares Wachstum eine *ausreichende* Bedingung, keine notwendige. Für die Gleichung $y' = -y^3$ wächst die Funktion $f$ wie ein Würfel, aber die Lösung mit $y(0) = 1$ ist $y(x) = \dfrac{1}{\sqrt{1 + 2x}}$, definiert auf $\left(-\dfrac{1}{2}, +\infty\right)$. Rechts ist die Lösung beschränkt und sprengt nicht, während sie bei $x_- = -\dfrac{1}{2}$ hochgeht.
:::

## Stetige Abhängigkeit von den Daten

::::teorema{#dipendenza-dal-dato-iniziale titolo="Stetige Abhängigkeit vom Anfangswert"}
$f$ werden auf $A$ und Lipschitz-stetig gegenüber $y$ auf $A$ mit konstanter $L$. $y$ und $z$ seien zwei Lösungen der Gleichung $y' = f(x, y)$, die im gleichen Intervall $I$ mit $y(x_0) = y_0$ und $z(x_0) = z_0$ definiert ist. Dann gilt
$$
|y(x) - z(x)| \leq |y_0 - z_0|\,e^{L|x - x_0|} \qquad \text{für alle } x \in I .
$$
Ein kleiner Fehler auf der Anfangsangabe führt dann zu einem kleinen Fehler auf der Lösung über jeden beschränkten Bereich. Bei $[x_0 - h, x_0 + h]$ liegt die Lücke sogar bei höchstens $e^{Lh}\,|y_0 - z_0|$. Der exponentielle Faktor wächst mit der Entfernung von $x_0$, so dass die Garantie sich verschlechtert, wenn man sich vom Anfangspunkt entfernt. Für $y_0 = z_0$ erholen wir uns von Eindeutigkeit.

:::dimostrazione
Bei Volterras Lemma, für jeden $x \in I$
$$
y(x) - z(x) = y_0 - z_0 + \int_{x_0}^{x} \bigl[ f(t, y(t)) - f(t, z(t)) \bigr]\,dt .
$$
Lassen Sie $u(x) = |y(x) - z(x)|$, die eine stetige und nichtnegative Funktion ist. Da $f$ ist Lipschitz-stetig in Bezug auf $y$,
$$
u(x) \leq |y_0 - z_0| + L \left| \int_{x_0}^{x} u(t)\,dt \right| .
$$
Die Schlussfolgerung ergibt sich aus **Gronwalls Lemma** mit $C = |y_0 - z_0|$.
:::
::::

:::esempio{titolo="Zwei nahe beieinanderliegende Anfangswerte"}
Für die Gleichung $y' = \sin y$ haben wir $\left|\dfrac{\partial f}{\partial y}\right| = |\cos y| \leq 1$, also $L = 1$ auf der gesamten Ebene. Die Lösungen mit $y(0) = 1$ und $z(0) = \dfrac{6}{5}$ erfüllen $|y(x) - z(x)| \leq \dfrac{1}{5}\,e^{x}$ für $x \geq 0$. Die Schätzung ist eine obere Schranke für den Spalt. Die reelle Lücke ist kleiner, weil die beiden Lösungen steigen und beide auf $\pi$ neigen, so dass $x \to +\infty$ ihre Differenz auf $0$ neigt.

::grafico{f="2*atan(tan(0.5)*exp(x));2*atan(tan(0.6)*exp(x))" legenda="y(0) = 1;z(0) = \tfrac{6}{5}" area="2*atan(tan(0.5)*exp(x))+0.2*exp(x);2*atan(tan(0.5)*exp(x))-0.2*exp(x);0;3" punti="0,1,pieno;0,1.2,pieno" xmin=-0.4 xmax=3 ymin=-1.3 ymax=5.3 titolo="Zwei Lösungen von $y' = \sin y$: Die Lösung $z$ (gestrichelt) bleibt in der farbigen Region, bestehend aus Punkten von $y(x)$ bis $\dfrac{1}{5}\,e^{x}$"}
:::

::::teorema{#dipendenza-dal-secondo-membro titolo="Stetige Abhängigkeit von der rechten Seite"}
Sia $f$ und $g$ Stetig in $A$, mit $f$ lipschitzianisch im Vergleich zu $y$ in $A$ mit $L > 0$ Konstante, und sowohl $\varepsilon \geq 0$ solche als auch $|f(x, y) - g(x, y)| \leq \varepsilon$ in $A$. $y$ eine $y' = f(x, y)$ Lösung mit $y(x_0) = y_0$ und $z$ eine $z' = g(x, z)$ Lösung mit $z(x_0) = z_0$, definiert im gleichen Intervall $I$. Dann gilt
$$
|y(x) - z(x)| \leq |y_0 - z_0|\,e^{L|x - x_0|} + \frac{\varepsilon}{L}\,\bigl( e^{L|x - x_0|} - 1 \bigr) \qquad \text{für alle } x \in I .
$$
Die Schätzung steuert die Wirkung eines Fehlers in der Gleichung. Wenn die rechte Seite innerhalb von $\varepsilon$ bekannt ist und der Anfangswert der gleiche ist, ist die Lösung innerhalb des zweiten Terms bekannt. Die Lipschitz-Bedingung ist nur von $f$ erforderlich.

:::dimostrazione
Sowohl $u(x) = |y(x) - z(x)|$. Für jeden $t \in I$, Hinzufügen und Subtrahieren von $f(t, z(t))$,
$$
|f(t, y(t)) - g(t, z(t))| \leq |f(t, y(t)) - f(t, z(t))| + |f(t, z(t)) - g(t, z(t))| \leq L\,u(t) + \varepsilon .
$$
Subtrahieren der Integralgleichungen von $y$ und $z$ erhalten wir
$$
u(x) \leq |y_0 - z_0| + \varepsilon\,|x - x_0| + L \left| \int_{x_0}^{x} u(t)\,dt \right| .
$$
Lassen Sie $w(x) = u(x) + \dfrac{\varepsilon}{L}$, die stetig und nicht negativ ist. Da $L \left| \displaystyle\int_{x_0}^{x} w(t)\,dt \right| = L \left| \displaystyle\int_{x_0}^{x} u(t)\,dt \right| + \varepsilon\,|x - x_0|$ wird die bisherige Ungleichung
$$
w(x) \leq \left( |y_0 - z_0| + \frac{\varepsilon}{L} \right) + L \left| \int_{x_0}^{x} w(t)\,dt \right| .
$$
Mit **Gronwalls Lemma** bekommen wir $w(x) \leq \left( |y_0 - z_0| + \dfrac{\varepsilon}{L} \right) e^{L|x - x_0|}$, und die Subtraktion von $\dfrac{\varepsilon}{L}$ gibt den Schluss.
:::
::::

:::esempio{titolo="Eine Gleichung in der Nähe einer explizit lösbaren Gleichung"}
Das Problem $z' = z + \dfrac{1}{100}\cos(xz)$, $z(0) = 1$ kann nicht in geschlossener Form gelöst werden. Die rechte Seite $g(x, z)$ unterscheidet sich von $f(x, y) = y$ höchstens um $\varepsilon = \dfrac{1}{100}$, und $f$ ist Lipschitz-stetig gegenüber $y$ mit $L = 1$. Die Lösung von $y' = y$, $y(0) = 1$ ist $e^x$, also für $0 \leq x \leq 1$
$$
|z(x) - e^x| \leq \frac{1}{100}\,(e^{x} - 1) \leq \frac{e - 1}{100} \approx 0{,}017 .
$$
Die Lösung $z$ ist auf alles $\mathbb{R}$ für das Theorem der globalen Existenz definiert, weil $|g(x, z)| \leq \dfrac{1}{100} + |z|$.
:::
