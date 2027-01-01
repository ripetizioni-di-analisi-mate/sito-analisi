---
titolo: "Differentialgleichungen"
sommario: "Differentialgleichungen, allgemeine und partikuläre Lösungen sowie Anfangswertprobleme. Wir lösen separierbare und lineare Gleichungen erster Ordnung sowie lineare Gleichungen zweiter Ordnung mit konstanten Koeffizienten. Anwendungen sind radioaktiver Zerfall, Bevölkerungswachstum, RC-Schaltungen und harmonische Schwingungen."
---

## Was ist eine Differenzialgleichung?

:::definizione{#equazione-differenziale titolo="Differentialgleichung und Ordnung"}
Eine **Differentialgleichung** ist eine Gleichung, in der die Unbekannte eine Funktion $y = y(x)$ ist und mindestens eine Ableitung von $y$ vorkommt. Die **Ordnung** der Gleichung ist die höchste vorkommende Ableitungsordnung. Zum Beispiel
$$
y' = 2x ,
\qquad
y' = 3y ,
\qquad
y'' + y = 0
$$
sind Gleichungen erster Ordnung, erster Ordnung und zweiter Ordnung. Eine **Lösung** in einem Bereich $I$ ist eine Funktion, die in $I$ so oft differenziert werden kann wie die Reihenfolge, die in der Gleichung ersetzt, macht sie eine Identität für jede $x$ von $I$.

Um zu überprüfen, dass eine Funktion eine Lösung ist, berechnen Sie ihre Ableitungen und ersetzen sie in die Gleichung. Die Funktion $y = e^{3x}$ hat die Ableitung $y' = 3e^{3x}$, was $3y$ für jedes reelle $x$ entspricht, also $y = e^{3x}$ ist eine Lösung von $y' = 3y$ auf $\mathbb{R}$.
:::

:::esempio{titolo="Eine Lösung tritt durch Substitution auf"}
Wir prüfen, dass $y = \sin x + \cos x$ eine Lösung von $y'' + y = 0$ ist. Die Ableitungen sind
$$
y' = \cos x - \sin x ,
\qquad
y'' = -\sin x - \cos x ,
$$
$y'' + y = -\sin x - \cos x + \sin x + \cos x = 0$ für jeden $x$. Die Funktion $y = x^2$ hingegen hat $y'' + y = 2 + x^2$, die sich von $0$ für jeden $x$; deshalb ist $x^2$ *nicht* eine Lösung.
:::

:::definizione{#soluzione-generale-particolare titolo="Allgemeine und partikuläre Lösung"}
Eine Differentialgleichung zu lösen bedeutet, alle ihre Lösungen zu finden. Die Lösungen einer Gleichung der ersten Ordnung hängen in der Regel von einer willkürlichen Konstante $c$ ab, die einer Gleichung der zweiten Ordnung von zwei Konstanten $c_1$ und $c_2$. Der Ausdruck, der Konstanten enthält und alle Lösungen beschreibt, heißt **allgemeine Lösung**; Jede Lösung, die Sie erhalten, indem Sie einen Wert für die Konstanten wird genannt **spezielle Lösung**. Das Diagramm einer Lösung wird als **Vollkurve** bezeichnet.

Die Lösungen der Gleichung $y' = 2x$ sind die Stammfunktion von $2x$, d.h
$$
y = x^2 + c ,
\qquad
c \in \mathbb{R} .
$$
Dies ist die allgemeine Lösung. Die Einstellung $c = 2$ gibt die jeweilige Lösung $y = x^2 + 2$ und die Einstellung $c = -1$ die jeweilige Lösung $y = x^2 - 1$. Die integralen Kurven sind Parabel, die vertikale Verschiebungen voneinander sind.
:::

:::esempio{titolo="Eine Gleichung der zweiten Ordnung, die durch die Integration zweimal gelöst wird"}
Bei Gleichung $y'' = 6x$ wird ein erstes Mal integriert und $y' = 3x^2 + c_1$; bei der Integration wird noch ein weiteres Mal erreicht
$$
y = x^3 + c_1 x + c_2 ,
\qquad
c_1, c_2 \in \mathbb{R} .
$$
Es gibt zwei Konstanten, eine für jede Integration, wie in jeder Gleichung zweiter Ordnung. Die Stammfunktionen werden nach den Methoden des Kapitels über unbestimmte Integrale berechnet.
:::

## Anfangswertproblem

:::definizione{#problema-di-cauchy titolo="Anfangswertproblem"}
Um eine Lösung zwischen den Endlosstellen des allgemeinen Ganzen zu wählen, werden **Anfangsbedingungen** zugeordnet. Für eine Gleichung der ersten Ordnung wird der Wert $y_0$ der Lösung in einem Punkt $x_0$ zugewiesen; für eine Gleichung der zweiten Ordnung wird der Wert der Lösung und der Wert ihrer Ableitung in ein und demselben Punkt zugeordnet. Das **Problem von Cauchy** ist das System, das aus der Gleichung und den Anfangsbedingungen besteht:
$$
\begin{cases}
y' = f(x, y) \\
y(x_0) = y_0
\end{cases}
\qquad\qquad
\begin{cases}
y'' = f(x, y, y') \\
y(x_0) = y_0 \\
y'(x_0) = y_1
\end{cases}
$$
Geometrisch ist im Fall erster Ordnung die Integralkurve durch den Punkt $(x_0, y_0)$ zu suchen. Zum Beispiel, um $y' = 2x$, $y(1) = 3$ zu lösen, ersetzen Sie die Anfangsbedingung in die allgemeine Lösung $y = x^2 + c$. Das ergibt $3 = 1 + c$, also $c = 2$ und die Lösung ist $y = x^2 + 2$.

::grafico{f="x^2+2;x^2-1" punti="1,3,pieno,P" xmin=-3 xmax=3 ymin=-2 ymax=10 legenda="y = x^2 + 2;y = x^2 - 1" titolo="Zwei Lösungskurven von $y' = 2x$. Die Lösung des Anfangswertproblems mit $y(1) = 3$ verläuft durch $P(1, 3)$"}

:::

:::teorema{#esistenza-unicita titolo="Das Konzept der Existenz und Eindeutigkeit"}
Eine Gleichung der ersten Ordnung wird in **normaler Form** ausgedrückt, wenn sie als $y' = f(x, y)$ geschrieben wird, d. h. wenn sie im Vergleich zu $y'$ gelöst wird. Angenommen, $f(x, y)$ und seine Ableitung in Bezug auf $y$, berechnet durch die Behandlung von $x$ als Konstante, sind in einem Rechteck in der Ebene, die den Punkt $(x_0, y_0)$ enthält, stetig. Dann gibt es eine Pause $I$ mit $x_0$ in dem das Problem von Cauchy $y' = f(x, y)$, $y(x_0) = y_0$ ha *ein und eins* Lösung.

Ein analoges Theorem hält für ein Initialwertproblem zweiter Ordnung. Insbesondere bei linearen Gleichungen zweiter Ordnung mit konstanten Koeffizienten hat das Problem eine und nur eine Lösung, die auf allen $\mathbb{R}$ für $x_0$, $y_0$ und $y_1$ definiert ist.

Der Satz garantiert, dass genau eine integrale Kurve durch jeden Punkt des Rechtecks verläuft. Für $y' = 3y$ haben wir $f(x, y) = 3y$, die stetig ist und deren Ableitung in Bezug auf $y$ $3$ entspricht, so dass der Satz an jedem Punkt der Ebene gilt. Der Beweis wird auf dem College studiert.
:::

:::esempio{titolo="Ein Anfangswertproblem der zweiten Ordnung"}
Wir lösen das Problem $y'' = 6x$, $y(0) = 1$, $y'(0) = 2$. Die allgemeine Lösung $y = x^3 + c_1 x + c_2$ ergibt $y' = 3x^2 + c_1$. Die Bedingung $y'(0) = 2$ gibt $c_1 = 2$ und die Bedingung $y(0) = 1$ gibt $c_2 = 1$. Die Lösung ist daher
$$
y = x^3 + 2x + 1 .
$$
:::

## Differentialgleichungen mit trennbaren Variablen

:::definizione{#variabili-separabili titolo="Differentialgleichung mit trennbaren Variablen"}
Eine Gleichung der ersten Ordnung ist **a trennbare Variablen**, wenn Sie in der Form schreiben können
$$
y' = g(x) \cdot h(y) ,
$$
Die rechte Seite ist das Produkt einer Funktion der einzigen $x$ und einer Funktion der einzigen $y$. Zum Beispiel ist $y' = 2xy$ mit trennbaren Variablen, mit $g(x) = 2x$ und $h(y) = y$, auch $y' = x^2 + 1$, mit $h(y) = 1$. Die Gleichung $y' = x + y$ dagegen kann nicht in diese Form geschrieben werden.

Der einfachste Fall ist $y' = g(x)$. Die Lösungen sind die Stammfunktion von $g$, so dass die allgemeine Lösung $y = \displaystyle\int g(x)\,dx$ ist, wie im Beispiel $y' = 2x$.
:::

:::teorema{#metodo-separazione titolo="Trennung der Variablen"}
Um $y' = g(x) \cdot h(y)$ zu lösen, gehen Sie in zwei Schritten.

- Die **Konstantlösung**: Wenn $h(k) = 0$, ist die konstante Funktion $y = k$ eine Lösung, weil ihre Ableitung $0$ ist und die rechte Seite $g(x) \cdot 0 = 0$ wert ist.
- Andere Lösungen: Wo immer $h(y) \neq 0$, schreiben $y' = \dfrac{dy}{dx}$, teilen durch $h(y)$, und integrieren Sie jede Seite in Bezug auf seine eigene Variable:
$$
\int \frac{dy}{h(y)} = \int g(x)\,dx + c .
$$
Dies gibt eine Beziehung zwischen $x$ und $y$, die wir für $y$ lösen, wenn möglich.

Die Methode reduziert die Lösung der Gleichung auf die Bewertung von zwei unbestimmten Integralen. Das erste Integral wird in Bezug auf $y$ und das zweite in Bezug auf $x$ genommen und die Konstante wird nur einmal geschrieben.
:::

:::esempio{titolo="Die Gleichung y' = 2xy"}
Wir lösen $y' = 2xy$ mit der Bedingung $y(0) = 1$. Wir haben $h(y) = y$, die für $y = 0$ verschwindet, also ist $y = 0$ eine konstante Lösung. Für $y \neq 0$ die Variablen trennen:
$$
\int \frac{dy}{y} = \int 2x\,dx
\qquad
\Longrightarrow
\qquad
\ln |y| = x^2 + c
\qquad
\Longrightarrow
\qquad
|y| = e^{c} \cdot e^{x^2} .
$$
Die Zahl $e^{c}$ ist positiv, und das Entfernen des Betrags ergibt $y = k\,e^{x^2}$ mit $k \neq 0$. Die Einstellung $k = 0$ stellt die konstante Lösung wieder her, so dass die allgemeine Lösung $y = k\,e^{x^2}$ für jedes echte $k$ ist. Die Bedingung $y(0) = 1$ gibt $k = 1$, also ist die Lösung des anfänglichen Werteproblems $y = e^{x^2}$.
:::

:::esempio{titolo="Eine Lösung, die nur innerhalb eines Bereichs definiert ist"}
Wir lösen das Problem $y' = y^2$, $y(0) = 1$. Die Anfangsbedingung hat $y_0 = 1 \neq 0$, so dass die konstante Lösung $y = 0$ nicht erfüllt. Die Trennung der Variablen ergibt sich
$$
\int \frac{dy}{y^2} = \int dx
\qquad
\Longrightarrow
\qquad
-\frac{1}{y} = x + c .
$$
Mit $x = 0$ und $y = 1$ finden wir $c = -1$, also $-\dfrac{1}{y} = x - 1$, das heißt,
$$
y = \frac{1}{1 - x} .
$$
Die Funktion hat eine vertikale Asymptote bei $x = 1$. Die Lösung des anfänglichen Werteproblems ist auf $(-\infty, 1)$ definiert, das Intervall seiner Definitionsmenge enthält $x_0 = 0$, obwohl die Gleichung $y' = y^2$ für jeden $x$ sinnvoll ist.

::grafico{f="1/(1-x)" punti="0,1,pieno" asintoti="x=1" xmin=-4 xmax=2 ymin=-1 ymax=9 titolo="Die Lösung von $y' = y^2$ mit $y(0) = 1$ ist $y = \dfrac{1}{1 - x}$, definiert für $x < 1$"}

:::

:::attenzione
Die durch $h(y)$ dividing verliert die konstanten Lösungen, die separat zu finden sind. Für die Gleichung $y' = (y - 2)^2$ ergibt die Disjunktion der Variablen $-\dfrac{1}{y - 2} = x + c$, d.h. $y = 2 - \dfrac{1}{x + c}$, und kein Wert von $c$ ergibt die konstante Funktion $y = 2$. $y = 2$ ist eine Lösung, weil $h(2) = 0$ und es ist die Lösung des anfänglichen Werteproblems mit $y(0) = 2$.
:::

## Lineare Differentialgleichungen erster Ordnung

:::definizione{#equazione-lineare-primo-ordine titolo="Lineare Differentialgleichung erster Ordnung"}
Eine Gleichung der ersten Ordnung ist **linear**, wenn Sie in der Form schreiben können
$$
y' + a(x)\,y = b(x) ,
$$
mit $a$ und $b$ Dauerfunktionen im Intervall $I$. Die unbekannte Funktion und ihre Ableitung treten nur bis zur ersten Kraft auf und werden nicht miteinander multipliziert. Die Gleichung ist **homogen**, wenn $b(x) = 0$ für alle $x$ und **nonhomogen**, ansonsten. $y' + y = x$ und $y' - \dfrac{y}{x} = x^2$ sind zum Beispiel nichthomogene lineare Gleichungen, während $y' = y^2$ nicht linear ist, weil sie $y^2$ enthalten.
:::

:::teorema{#formula-lineare-primo-ordine titolo="Allgemeine Ergänzung der linearen Gleichung der ersten Ordnung"}
$a$ und $b$ werden auf dem Intervall $I$ stetig und $A(x)$ eine Stammfunktion von $a(x)$ sein. Die allgemeine Lösung von $y' + a(x)\,y = b(x)$ auf $I$ ist
$$
y = e^{-A(x)} \left( \int b(x)\,e^{A(x)}\,dx + c \right) ,
\qquad
c \in \mathbb{R} .
$$
Für die homogene Gleichung, mit $b(x) = 0$, reduziert sich die Formel auf $y = c\,e^{-A(x)}$.

Die Formel wird durch Multiplikation der Gleichung mit $e^{A(x)}$ errechnet. Die linke Seite wird $y'\,e^{A(x)} + a(x)\,e^{A(x)}\,y$, das ist die Ableitung des Produkts $y\,e^{A(x)}$, so dass $y\,e^{A(x)}$ ist eine Stammfunktion $b(x)\,e^{A(x)}$; Division durch $e^{A(x)}$ wird $y$. Zum Beispiel, für $y' + 2y = 0$ hat es $A(x) = 2x$, und die allgemeine Integral ist $y = c\,e^{-2x}$.
:::

:::esempio{titolo="Die Gleichung y' + y = x"}
Wir lösen das Problem $y' + y = x$, $y(0) = 0$. Es ist $a(x) = 1$ und $b(x) = x$, also $A(x) = x$. partielle Integration gibt
$$
\int x\,e^{x}\,dx = x\,e^{x} - \int e^{x}\,dx = (x - 1)\,e^{x} ,
$$
und die allgemeine Lösung ist
$$
y = e^{-x} \Big( (x - 1)\,e^{x} + c \Big) = x - 1 + c\,e^{-x} .
$$
Die Bedingung $y(0) = 0$ gibt $-1 + c = 0$, das heißt $c = 1$, und die Lösung ist $y = x - 1 + e^{-x}$. Als $x \to +\infty$ nähert sich der Term $e^{-x}$ $0$, so dass die Gerade $y = x - 1$ eine schiefe Asymptotee der Lösung ist.

::grafico{f="x-1+exp(-x);x-1" punti="0,0,pieno" xmin=-2 xmax=6 ymin=-3 ymax=6 legenda="y = x - 1 + e^{-x};y = x - 1" titolo="Die Lösung von $y' + y = x$ mit $y(0) = 0$ nähert sich der schiefen Asymptote $y = x - 1$ für $x \to +\infty$"}

:::

:::esempio{titolo="Eine Gleichung mit variablem Koeffizienten"}
Wir lösen $y' - \dfrac{y}{x} = x^2$ für $x > 0$. Wir haben $a(x) = -\dfrac{1}{x}$, also $A(x) = -\ln x$, und
$$
e^{A(x)} = e^{-\ln x} = \frac{1}{x} ,
\qquad
e^{-A(x)} = x .
$$
Da $\displaystyle\int x^2 \cdot \frac{1}{x}\,dx = \int x\,dx = \frac{x^2}{2}$ ist die allgemeine Lösung
$$
y = x \left( \frac{x^2}{2} + c \right) = \frac{x^3}{2} + c\,x .
$$
:::

:::osservazione{#coefficienti-costanti-primo-ordine titolo="Gleichungen mit konstanten Koeffizienten"}
Wenn $a$ und $b$ Konstanten sind, mit $a \neq 0$, hat die Gleichung $y' + a\,y = b$ allgemeine Lösung
$$
y = \frac{b}{a} + c\,e^{-a x} .
$$
Die konstante Funktion $y = \dfrac{b}{a}$ ist eine Lösung, weil ihr Ableitung Null und $a \cdot \dfrac{b}{a} = b$ ist. Wenn $a > 0$, jede Lösung nähert sich $\dfrac{b}{a}$ als $x \to +\infty$, weil $e^{-ax}$ $0$. So sind beispielsweise $y' + 3y = 6$ Lösungen $y = 2 + c\,e^{-3x}$ und alle Ansätze $2$. Gleichungen dieser Art beschreiben einen Ladekondensator, ein Kühlobjekt und einen Körper, der mit zähflüssigem Zug fällt.
:::

## Homogene lineare Differenzialgleichungen zweiter Ordnung

:::definizione{#equazione-lineare-secondo-ordine titolo="Lineare Gleichung der zweiten Ordnung zu konstanten Koeffizienten"}
Eine **lineare Gleichung der zweiten Ordnung zu konstanten Koeffizienten** ist eine Gleichung der Form
$$
a\,y'' + b\,y' + c\,y = r(x) ,
$$
$a$, $b$ und $c$ sind reelle Zahlen mit $a \neq 0$ und $r$ ist eine stetige Funktion, die als **forcing term** bezeichnet wird. Wir gehen davon aus, $a > 0$, was immer möglich ist, indem wir das Vorzeichen jeder Bezeichnung ändern. Die Gleichung ist **homogen**, wenn $r(x) = 0$ für jeden $x$. $y'' - y' - 2y = 0$ ist zum Beispiel homogen, $y'' + 4y = 3\sin x$ dagegen nicht.
:::

:::teorema{#sovrapposizione titolo="Linearkombinationen von Lösungen"}
Wenn $y_1$ und $y_2$ Lösungen der homogenen Gleichung $a\,y'' + b\,y' + c\,y = 0$ sind, dann ist $c_1 y_1 + c_2 y_2$ auch eine Lösung für jede Wahl der Konstanten $c_1$ und $c_2$.

Die Ableitung einer Linearkombination ist die gleiche Linearkombination der Ableitungen, so dass $c_1 y_1 + c_2 y_2$ in die linke Seite zu ersetzen, ergibt $c_1\,(a\,y_1'' + b\,y_1' + c\,y_1) + c_2\,(a\,y_2'' + b\,y_2' + c\,y_2) = c_1 \cdot 0 + c_2 \cdot 0 = 0$. $\sin x$ und $\cos x$ sind zum Beispiel Lösungen von $y'' + y = 0$, also $2\sin x - 5\cos x$ ist auch eine Lösung. Es kann gezeigt werden, dass, wenn keine der beiden Funktionen $y_1$ und $y_2$ ein Vielfaches von dem anderen ist, die Kombinationen $c_1 y_1 + c_2 y_2$ *alle* Lösungen geben und somit die allgemeine Lösung bilden.
:::

:::definizione{#equazione-caratteristica titolo="Charakteristische Gleichung"}
Wir suchen Lösungen der homogenen Gleichung der Form $y = e^{\lambda x}$, wo $\lambda$ eine zu bestimmende Zahl ist. Da $y' = \lambda\,e^{\lambda x}$ und $y'' = \lambda^2 e^{\lambda x}$ ersetzt wird, wird
$$
e^{\lambda x} \left( a\lambda^2 + b\lambda + c \right) = 0 .
$$
Der Faktor $e^{\lambda x}$ ist immer positiv, also ist $y = e^{\lambda x}$ eine Lösung, wenn und nur, wenn $\lambda$ die **-Charakteristikgleichung** erfüllt
$$
a\lambda^2 + b\lambda + c = 0 ,
$$
des Diskriminierungsbeauftragten $\Delta = b^2 - 4ac$. Die charakteristische Gleichung wird durch die Substitution von $y''$ durch $\lambda^2$, $y'$ durch $\lambda$ und $y$ durch $1$ geschrieben. Für $y'' - y' - 2y = 0$ ist die charakteristische Gleichung $\lambda^2 - \lambda - 2 = 0$, die Lösungen $\lambda = 2$ und $\lambda = -1$ hat, also sind $e^{2x}$ und $e^{-x}$ Lösungen.
:::

:::teorema{#soluzioni-omogenea titolo="Allgemeine Ergänzung der homogenen Gleichung"}
Die allgemeine Lösung von $a\,y'' + b\,y' + c\,y = 0$, mit $a > 0$, hängt vom Vorzeichen des Diskriminanten $\Delta$ der charakteristischen Gleichung ab.

- Wenn $\Delta > 0$, die charakteristische Gleichung hat zwei verschiedene reelle Wurzeln $\lambda_1$ und $\lambda_2$, und
$$
y = c_1\,e^{\lambda_1 x} + c_2\,e^{\lambda_2 x} .
$$
- Wenn $\Delta = 0$, die charakteristische Gleichung hat eine doppelte Wurzel $\lambda = -\dfrac{b}{2a}$, und
$$
y = (c_1 + c_2\,x)\,e^{\lambda x} .
$$
- Wenn $\Delta < 0$ platziert $\alpha = -\dfrac{b}{2a}$ und $\beta = \dfrac{\sqrt{-\Delta}}{2a}$, und
$$
y = e^{\alpha x} \left( c_1 \cos \beta x + c_2 \sin \beta x \right) .
$$
Diejenigen, die mit komplexen Zahlen vertraut sind, erkennen $\alpha \pm i\beta$ als die komplexen Wurzeln der charakteristischen Gleichung.

Durch dieses Theorem, die Lösung der Differentialgleichung reduziert sich auf die Lösung einer quadratischen Gleichung. Die allgemeine Lösung von $y'' - y' - 2y = 0$ ist zum Beispiel $y = c_1\,e^{2x} + c_2\,e^{-x}$. Der vollständige Nachweis wird auf Hochschulebene erbracht.
:::

:::esempio{titolo="Fälle mit Null- und Negativdiskriminierung"}
Für $y'' - 4y' + 4y = 0$ ist die charakteristische Gleichung $\lambda^2 - 4\lambda + 4 = (\lambda - 2)^2 = 0$, mit $\Delta = 0$ und doppelter Wurzel $\lambda = 2$. Das Gesamt-Integral ist $y = (c_1 + c_2\,x)\,e^{2x}$.

Für $y'' + 2y' + 5y = 0$ ist die charakteristische Gleichung $\lambda^2 + 2\lambda + 5 = 0$, mit $\Delta = 4 - 20 = -16$. So $\alpha = -\dfrac{2}{2} = -1$ und $\beta = \dfrac{\sqrt{16}}{2} = 2$, und die allgemeine Lösung ist
$$
y = e^{-x} \left( c_1 \cos 2x + c_2 \sin 2x \right) .
$$
Die Bedingungen $y(0) = 2$ und $y'(0) = 0$ geben $c_1 = 2$. Die Ableitung ist $y' = e^{-x} \big( (2c_2 - c_1) \cos 2x - (2c_1 + c_2) \sin 2x \big)$, also $y'(0) = 2c_2 - c_1 = 0$ und $c_2 = 1$. Die Lösung $y = e^{-x} \left( 2\cos 2x + \sin 2x \right)$ oszilliert zwischen zwei Grenzwerte, die sich im Laufe der Zeit nähern, $-\sqrt{5}\,e^{-x}$ und $\sqrt{5}\,e^{-x}$, so dass ihre Amplitude sinkt.

::grafico{f="exp(-x)*(2*cos(2*x)+sin(2*x));sqrt(5)*exp(-x)" punti="0,2,pieno" xmin=0 xmax=5 ymin=-1 ymax=3 legenda="y = e^{-x}(2\cos 2x + \sin 2x);y = \sqrt{5}\,e^{-x}" titolo="Die Lösung von $y'' + 2y' + 5y = 0$ mit $y(0) = 2$ und $y'(0) = 0$ schwingt unterhalb der Kurve $y = \sqrt{5}\,e^{-x}$"}

:::

:::osservazione{#caso-delta-nullo titolo="Warum im Fall mit Null-Diskriminante erscheint der Faktor x"}
Wenn $\Delta = 0$, die exponentielle Methode gibt nur eine Lösung, $e^{\lambda x}$. Wir können überprüfen, dass $y = x\,e^{\lambda x}$ auch eine Lösung ist. Seine Ableitungen sind $y' = (1 + \lambda x)\,e^{\lambda x}$ und $y'' = (2\lambda + \lambda^2 x)\,e^{\lambda x}$, und Substitution ergibt
$$
a\,y'' + b\,y' + c\,y = e^{\lambda x} \Big( x \left( a\lambda^2 + b\lambda + c \right) + (2a\lambda + b) \Big) .
$$
Das erste Glied ist Null, weil $\lambda$ die charakteristische Gleichung erfüllt, und das zweite Glied ist Null, weil $\lambda = -\dfrac{b}{2a}$. Für $y'' - 4y' + 4y = 0$ ist die Lösung $x\,e^{2x}$ und $e^{2x}$.
:::

## Inhomogene lineare Differenzialgleichungen zweiter Ordnung

:::teorema{#soluzione-non-omogenea titolo="Gesamte Ergänzung der vollständigen Gleichung"}
$\bar{y}$ sei eine besondere Lösung der nichthomogenen Gleichung $a\,y'' + b\,y' + c\,y = r(x)$. Dann ist die allgemeine Lösung der nichthomogenen Gleichung
$$
y = y_0 + \bar{y} ,
$$
wobei $y_0$ die allgemeine Lösung der zugehörigen homogenen Gleichung $a\,y'' + b\,y' + c\,y = 0$ ist.

Wenn $y$ eine beliebige Lösung ist, gibt der im linken Seite ersetzte Unterschied $y - \bar{y}$ $r(x) - r(x) = 0$, also eine Homogenelösung. Zum Beispiel löst die Funktion $\bar{y} = 1$ $y'' + y = 1$, und das Homogenea $y'' + y = 0$ hat eine allgemeine Vollversion $c_1 \cos x + c_2 \sin x$; daher ist die Gesamtintegrale $y'' + y = 1$ $y = c_1 \cos x + c_2 \sin x + 1$.
:::

:::teorema{#metodo-somiglianza titolo="Methode der unbestimmten Koeffizienten"}
Wenn der forcing Term $r(x)$ ein Polynom, ein Exponential oder eine trigonometrische Funktion ist, suchen wir eine bestimmte Lösung $\bar{y}$ desselben Typs, wobei Koeffizienten durch Substitution in die Gleichung bestimmt werden.

| $r(x)$ | $\bar{y}$ zu suchen | Sonderfall |
| --- | --- | --- |
| Polynom Grad $n$ | Polynom Grad $n$ | wenn $c = 0$ und $b \neq 0$, Polynom der Klasse $n$ multipliziert mit $x$ |
| $k\,e^{\mu x}$ | $A\,e^{\mu x}$ | Wenn $\mu$ die Funktionsgleichung löst, $A\,x\,e^{\mu x}$ ($\Delta > 0$) oder $A\,x^2 e^{\mu x}$ ($\Delta = 0$) |
| $p \cos \omega x + q \sin \omega x$ | $A \cos \omega x + B \sin \omega x$ | wenn $b = 0$ und $\omega^2 = \dfrac{c}{a}$, der gleiche Ausdruck multipliziert mit $x$ |

Die letzte Spalte listet die Fälle auf, in denen die Testfunktion bereits die homogene Gleichung löst und somit den forcing term nicht erzeugen kann. Wenn der forcing term eine Summe der Terme der angegebenen Typen ist, finden Sie eine bestimmte Lösung für jeden Term und fügen Sie die Ergebnisse hinzu.
:::

:::esempio{titolo="Berühmter Term Polynom und exponentiell"}
Betrachten wir die Gleichung $y'' - y' - 2y = r(x)$, deren zugehörige homogene Gleichung die allgemeine Lösung $c_1\,e^{2x} + c_2\,e^{-x}$ hat.

- Für $r(x) = 4x$ versuchen wir $\bar{y} = Ax + B$. Da $\bar{y}' = A$ und $\bar{y}'' = 0$ erreicht man $-A - 2Ax - 2B = 4x$. Die Gleichung der Koeffizienten von $x$ ergibt $-2A = 4$, das heißt $A = -2$, und die Gleichsetzung der konstanten Terme ergibt $-A - 2B = 0$, das heißt $B = 1$. Also gilt $\bar{y} = -2x + 1$.
- Für $r(x) = 6\,e^{x}$ versuchen wir $\bar{y} = A\,e^{x}$. Die Ableitungen sind gleich $A\,e^{x}$, also $A - A - 2A = 6$ und $A = -3$, also $\bar{y} = -3\,e^{x}$.
- Für $r(x) = 3\,e^{2x}$ erfüllt die Zahl $\mu = 2$ die charakteristische Gleichung, also versuchen wir $\bar{y} = A\,x\,e^{2x}$. Wir haben $\bar{y}' = A\,(1 + 2x)\,e^{2x}$ und $\bar{y}'' = A\,(4 + 4x)\,e^{2x}$ und die Substitution ergibt $A\,e^{2x} \big( 4 + 4x - 1 - 2x - 2x \big) = 3A\,e^{2x}$. Von der Bedingung $3A = 3$ folgt $A = 1$, dann $\bar{y} = x\,e^{2x}$.

Im ersten Fall ist die allgemeine Lösung $y = c_1\,e^{2x} + c_2\,e^{-x} - 2x + 1$.
:::

:::esempio{titolo="Trigonometrische rechte Seite"}
Für $y'' + 4y = 3\sin x$ versuchen wir $\bar{y} = A \cos x + B \sin x$. Da $\bar{y}'' = -A \cos x - B \sin x$ erreicht wird
$$
3A \cos x + 3B \sin x = 3 \sin x ,
$$
$A = 0$ und $B = 1$. Die Lösung ist $\bar{y} = \sin x$, die allgemeine Lösung $y = c_1 \cos 2x + c_2 \sin 2x + \sin x$.
:::

:::attenzione
Wenn das konstante Glied die homogene Gleichung löst, gibt die Funktion des gleichen Typs keine besondere Lösung. Für $y'' + 4y = 4\cos 2x$ haben Sie $b = 0$ und $\omega^2 = 4 = \dfrac{c}{a}$; ersetzen Sie $A \cos 2x + B \sin 2x$ im linken Seite erhalten Sie $0$, und kein Wert von $A$ und $B$ gibt $4 \cos 2x$. Dann sucht man $\bar{y} = x\,(A \cos 2x + B \sin 2x)$ und ersetzt $-4A \sin 2x + 4B \cos 2x = 4 \cos 2x$. Also $A = 0$, $B = 1$ und $\bar{y} = x \sin 2x$, eine Funktion, die mit wachsender Amplitude schwankt. In der Physik wird dieses Phänomen **risonanza** genannt.
:::

## Wachstum, Zerfall und Abkühlung

:::definizione{#decadimento-radioattivo titolo="Radioaktiver Zerfall"}
In einer Stichprobe radioaktiven Materials ist die Anzahl der Kerne, die pro Zeiteinheit zerfallen, proportional zur Anzahl $N(t)$ der vorhandenen Kerne. $N(t)$ erfüllt daher die Gleichung
$$
N'(t) = -k\,N(t) ,
$$
$k > 0$ ist die **Decay-Konstante**. Dies ist eine homogene lineare Gleichung, und mit der Bedingung $N(0) = N_0$ seine Lösung ist $N(t) = N_0\,e^{-kt}$. Die **Halbzeit** $T$ ist die Zeit, in der die Kernzahl auf die Hälfte reduziert wird. Die Bedingung $e^{-kT} = \dfrac{1}{2}$ gibt
$$
T = \frac{\ln 2}{k} .
$$
Das gleiche Gesetz gilt für die Masse der Probe, die proportional zur Anzahl der Kerne ist. Für ein Isotop mit $T = 8$ Tagen und einer Ausgangsmasse von $8\,\mathrm{g}$ beträgt es $k = \dfrac{\ln 2}{8}$ und $m(t) = 8\,e^{-\frac{\ln 2}{8} t} = 8 \cdot 2^{-\frac{t}{8}}$; nach $24$ Tagen, d.h. drei Halbwertszeiten, bleiben $8 \cdot 2^{-3} = 1\,\mathrm{g}$ Tage.

::grafico{f="8*exp(-log(2)*x/8)" punti="0,8,pieno;8,4,pieno;16,2,pieno;24,1,pieno" segmenti="8,0,8,4;16,0,16,2;24,0,24,1" xmin=0 xmax=40 ymin=-1 ymax=9 nomi="t,m" legenda="m = 8 \cdot 2^{-\frac{t}{8}}" titolo="Die Masse eines Isotops mit einer Halbwertszeit von $8$ Tagen halbiert sich alle $8$ Tage"}

:::

:::definizione{#crescita-popolazione titolo="Grundgesamtheitswachstum"}
Im **Modell von Malthus** ist die Wachstumsrate einer Population proportional zur Anzahl von $P(t)$ Individuen, d.h. $P'(t) = k\,P(t)$ mit $k > 0$. Die Lösung mit $P(0) = P_0$ ist $P(t) = P_0\,e^{kt}$, die ohne Bindung wächst. Zum Beispiel hat eine Kolonie von $500$ Bakterien, die sich alle $2$ Stunden verdoppelt, $k = \dfrac{\ln 2}{2}$ und $P(t) = 500 \cdot 2^{\frac{t}{2}}$.

Im **-Logistischen Modell** kann die Umwelt höchstens $M$ Individuen unterstützen, und das Wachstum verlangsamt sich, wenn $P$ sich $M$ nähert:
$$
P'(t) = k\,P(t) \left( 1 - \frac{P(t)}{M} \right) .
$$
Es ist eine Gleichung mit trennbaren Variablen; kreuzt $\dfrac{M}{P\,(M - P)} = \dfrac{1}{P} + \dfrac{1}{M - P}$, wie in den Vollkomponenten von fragmentierten rationalen Funktionen, die Lösung mit $P(0) = P_0$, $0 < P_0 < M$:
$$
P(t) = \frac{M}{1 + \dfrac{M - P_0}{P_0}\,e^{-kt}} .
$$
Wie $t \to +\infty$, die exponentielle nähert sich $0$, so $P(t)$ nähert sich $M$. Die konstanten Lösungen $P = 0$ und $P = M$ entsprechen einer abwesenden Grundgesamtheit und einer Grundgesamtheit, die bereits ihre maximale Größe erreicht hat.

::grafico{f="10/(1+9*exp(-x/2))" punti="0,1,pieno" asintoti="y=10" xmin=0 xmax=20 ymin=-2 ymax=12 nomi="t,P" legenda="P = \dfrac{10}{1 + 9e^{-\frac{t}{2}}}" titolo="Logistische Lösung mit $M = 10$, $P_0 = 1$ und $k = \dfrac{1}{2}$, die sich dem Höchstwert $M = 10$ nähert"}

:::

:::osservazione{#legge-raffreddamento titolo="Newtons Kühlgesetz"}
Ein Objekt bei der Temperatur $T(t)$ in einer Umgebung bei der konstanten Temperatur $T_a$ kühlt oder erwärmt sich mit einer Rate proportional zur Temperaturdifferenz:
$$
T'(t) = -k\,\big( T(t) - T_a \big) ,
\qquad
k > 0 .
$$
Die Funktion $u(t) = T(t) - T_a$ hat die Ableitung $u' = T'$, also erfüllt sie $u' = -k\,u$ und $u(t) = u(0)\,e^{-kt}$. Daher gilt
$$
T(t) = T_a + \big( T(0) - T_a \big)\,e^{-kt} ,
$$
und die Temperatur nähert sich der der Umwelt. Zum Beispiel hat eine Tasse $90\,^{\circ}\mathrm{C}$ in einem Raum bei $20\,^{\circ}\mathrm{C}$ $T(t) = 20 + 70\,e^{-kt}$.
:::

## RC-Schaltung und harmonische Schwingung

:::definizione{#circuito-rc titolo="Laden eines Kondensators im RC-Schaltungen"}
Ein Kondensator mit $C$ Kapazität, ursprünglich ausgeladen, ist mit einem elektromotorischen Kraftgenerator $E$ durch einen Widerstandswiderstandsgenerator $R$ verbunden. Sowohl $q(t)$ Ladung auf den Rüstungen; die Stromintensität ist $i(t) = q'(t)$, wie im Thema über die Ableitungen gesehen. Für das Maschengesetz ist die elektromotorische Kraft gleich der Summe der Potentialunterschiede zu den Kapiteln des Widerstands und des Kondensators, also
$$
R\,q'(t) + \frac{q(t)}{C} = E .
$$
Dies ist eine lineare Gleichung mit konstanten Koeffizienten. Die Division durch $R$ gibt $q' + \dfrac{1}{RC}\,q = \dfrac{E}{R}$ und mit der Bedingung $q(0) = 0$ finden wir
$$
q(t) = CE \left( 1 - e^{-\frac{t}{RC}} \right) ,
\qquad
i(t) = \frac{E}{R}\,e^{-\frac{t}{RC}} .
$$
Das Produkt $\tau = RC$ wird als **time constant** der Schaltung bezeichnet. Für $R = 1000\,\Omega$, $C = 2\,\mathrm{mF}$, und $E = 6\,\mathrm{V}$ haben wir $\tau = 2\,\mathrm{s}$ und $CE = 12\,\mathrm{mC}$, also $q(t) = 12 \left( 1 - e^{-\frac{t}{2}} \right)$ Millicoulombs. Die Ladung nähert sich ihrem Endwert $12\,\mathrm{mC}$, und nach einer Zeit $\tau$ hat sie den Bruch $1 - e^{-1} \approx 63\%$ dieses Wertes erreicht.

::grafico{f="12*(1-exp(-x/2))" asintoti="y=12" punti="2,7.59,pieno" segmenti="2,0,2,7.59" xmin=0 xmax=10 ymin=-2 ymax=14 nomi="t,q" legenda="q = 12\left(1 - e^{-\frac{t}{2}}\right)" titolo="Aufladen des Kondensators mit $\tau = RC = 2\,\mathrm{s}$. Zum Zeitpunkt $t = \tau$ beträgt die Ladung ungefähr $63\%$ des Endwerts $12\,\mathrm{mC}$"}

:::

:::osservazione{#attrito-viscoso titolo="Download des Kondensators und Fall mit klebriger Reibung"}
Wenn der Kondensator eine Anfangsladung $Q_0$ hat und durch den Widerstand entladen wird, ohne dass eine Quelle angeschlossen ist, wird die Gleichung $R\,q' + \dfrac{q}{C} = 0$ und seine Lösung ist $q(t) = Q_0\,e^{-\frac{t}{RC}}$, die dem gleichen Gesetz wie radioaktiver Zerfall folgt.

Ein Gegenstand der Masse $m$, der durch eine Flüssigkeit fällt, unterliegt seinem Gewicht $mg$ und einer Zugkraft $-\gamma\,v$ proportional zu ihrer Geschwindigkeit. Newtons zweites Gesetz gibt $m\,v' = mg - \gamma\,v$, eine lineare Gleichung mit konstanten Koeffizienten in $v$. Durch die Beobachtung konstant-koeffizienter Gleichungen nähert sich die Geschwindigkeit der **terminalen Geschwindigkeit** $v_L = \dfrac{mg}{\gamma}$, und mit $v(0) = 0$ haben wir $v(t) = v_L \left( 1 - e^{-\frac{\gamma}{m} t} \right)$.
:::

:::definizione{#moto-armonico titolo="Harmonische Schwingung"}
Ein Körper der Masse $m$ ist an einer Feder mit der Federkonstanten $k$ befestigt und bewegt sich reibungsfrei entlang der $x$-Achse. Die Position $x$ wird von der Ruhelage $x = 0$ aus gemessen. Die Federkraft ist $-k\,x$. Nach dem zweiten Newtonschen Gesetz gilt $m\,x''(t) = -k\,x(t)$. Mit $\omega = \sqrt{\dfrac{k}{m}}$ ergibt sich die Gleichung der **harmonischen Schwingung**
$$
x''(t) + \omega^2 x(t) = 0 .
$$
Die charakteristische Gleichung $\lambda^2 + \omega^2 = 0$ hat $\Delta = -4\omega^2 < 0$, mit $\alpha = 0$ und $\beta = \omega$, so dass die Position als Funktion der Zeit ist
$$
x(t) = c_1 \cos \omega t + c_2 \sin \omega t .
$$
Es ist eine periodische Funktion der Periode $T = \dfrac{2\pi}{\omega}$ und wird auch in Form $x(t) = A \cos(\omega t + \varphi)$ mit **Amplitude** $A = \sqrt{c_1^2 + c_2^2}$ geschrieben. Die Konstanten werden mit der Ausgangsposition und der Ausgangsgeschwindigkeit bestimmt, weil $x(0) = c_1$ und $x'(0) = \omega\,c_2$.

Zum Beispiel haben wir mit $m = 0{,}5\,\mathrm{kg}$ und $k = 8\,\mathrm{N/m}$ $\omega = 4\,\mathrm{rad/s}$ und $T = \dfrac{\pi}{2}\,\mathrm{s}$. Wenn $x(0) = 2\,\mathrm{cm}$ und $x'(0) = 8\,\mathrm{cm/s}$, dann $c_1 = 2$ und $c_2 = \dfrac{8}{4} = 2$, das heißt $x(t) = 2 \cos 4t + 2 \sin 4t$, mit Amplituden $A = \sqrt{8} = 2\sqrt{2}\,\mathrm{cm}$.

::grafico{f="2*cos(4*x)+2*sin(4*x)" punti="0,2,pieno" segmenti="0,2.83,4,2.83;0,-2.83,4,-2.83" xmin=0 xmax=4 ymin=-4 ymax=4 nomi="t,x" legenda="x = 2\cos 4t + 2\sin 4t" titolo="Harmonische Schwingung mit $\omega = 4\,\mathrm{rad/s}$, Periode $T = \dfrac{\pi}{2}\,\mathrm{s}$ und Amplitude $2\sqrt{2}\,\mathrm{cm}$"}

:::

:::osservazione{#oscillatore-smorzato titolo="Gedämpfte und erzwungene Schwingungen"}
Wenn auch eine zähflüssige Zugkraft $-\gamma\,x'$ auf das Objekt wirkt, wird die Gleichung $m\,x'' + \gamma\,x' + k\,x = 0$. Wenn der Zug klein ist, ist die Diskriminante $\gamma^2 - 4mk$ negativ und die Lösung hat die Form $e^{\alpha t} \left( c_1 \cos \beta t + c_2 \sin \beta t \right)$ mit $\alpha = -\dfrac{\gamma}{2m} < 0$. Das Objekt schwingt mit einer Amplitude, die im Laufe der Zeit abnimmt, wie in der Lösung von $y'' + 2y' + 5y = 0$ im Negativ-Diskriminanten-Fall. Wenn es stattdessen keine Reibung gibt und eine äußere periodische Kraft $F \cos \omega t$ auf das Objekt bei derselben Winkelfrequenz $\omega$ wirkt wie die Feder, hat die nichthomogene Gleichung Lösungen mit zunehmender Amplitude, wie im Beispiel der Resonanz.
:::
