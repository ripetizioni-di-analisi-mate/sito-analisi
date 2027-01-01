---
titolo: "Trigonometrische Formeln"
sommario: "Additionstheoreme für Summen und Differenzen mit Beweis, Formeln für doppelte und halbe Winkel, Parameterdarstellungen sowie Umwandlung von Summen in Produkte und umgekehrt. Hinzu kommen die Einführung eines Hilfswinkels, die Prüfung von Identitäten und die exakte Berechnung der Funktionswerte für Winkel wie $15^\\circ$, $75^\\circ$ und $22{,}5^\\circ$."
---

## Trigonometrische Identitäten

:::richiamo{titolo="Trigonometrische Funktionen am Einheitskreis"}
Es sei $\alpha$ eine reelle Zahl und $P$ derjenige Punkt auf dem Einheitskreis (Mittelpunkt im Ursprung, Radius $1$), der zum gerichteten Winkel $\alpha$ gehört. Dann gilt
$$
P = (\cos\alpha, \sin\alpha) ,
\qquad
\sin^2\alpha + \cos^2\alpha = 1 ,
\qquad
\tan\alpha = \frac{\sin\alpha}{\cos\alpha} \quad \text{für } \alpha \neq \frac{\pi}{2} + k\pi .
$$
Die negativen und ergänzenden Winkel-Identitäten sind
$$
\cos(-\alpha) = \cos\alpha ,
\qquad
\sin(-\alpha) = -\sin\alpha ,
\qquad
\cos\left( \frac{\pi}{2} - \alpha \right) = \sin\alpha ,
\qquad
\sin\left( \frac{\pi}{2} - \alpha \right) = \cos\alpha .
$$
:::

:::definizione{#identita-goniometrica titolo="Trigonometrische Identität"}
Eine **trigonometrische Identität** ist eine Gleichheit zwischen zwei Ausdrücken, die trigonometrische Funktionen der gleichen Variable enthalten, wahr für *alle* Wert der Variablen, für die beide Seiten definiert sind. Zum Beispiel
$$
\tan x \cos x = \sin x
$$
ist eine Identität, da für $x \neq \dfrac{\pi}{2} + k\pi$ wir $\tan x \cos x = \dfrac{\sin x}{\cos x} \cdot \cos x = \sin x$ haben. Die Gleichheit $\sin x = \dfrac{1}{2}$ hingegen gilt nur für bestimmte Werte von $x$, wie z.B. $x = \dfrac{\pi}{6}$, und ist eine Gleichung.

Eine Identität erlaubt es, einen Ausdruck durch einen gleichwertigen, meist einfacheren, einen zu ersetzen. Alle Formeln in diesem Kapitel sind Identitäten, und jede wird mit dem Satz von Werten, für die es hält gegeben.
:::

:::osservazione{#uso-formule titolo="Anwendungen trigonometrischer Formeln"}
Die exakten Sinus-, Kosinus- und Tangentenwerte sind für die speziellen Winkel $0$, $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$ und deren verwandte Winkel bekannt. Trigonometrische Formeln drücken Funktionen einer Summe, einer Differenz, zweimal einem Winkel oder einem halben Winkel in Bezug auf Funktionen der ursprünglichen Winkel. Zum Beispiel, $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$, so dass der Sinus von $\dfrac{\pi}{12}$, das heißt, von $15^\circ$, aus den bekannten Werten für $\dfrac{\pi}{3}$ und $\dfrac{\pi}{4}$ zu finden.

Die gleichen Formeln dienen der Vereinfachung der Ausdrücke und der Umwandlung einer Gleichung oder einer Ungleichung in eine relösliche Form; sie verweisen auf die Argumente über die Trigonometriegleichungen und Ungleichungen.
:::

:::attenzione
Der Sinus einer Winkelsumme unterscheidet sich von der Summe ihrer Sinus. Für $\alpha = \beta = \dfrac{\pi}{6}$ gilt
$$
\sin(\alpha + \beta) = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} ,
\qquad
\sin\alpha + \sin\beta = \frac{1}{2} + \frac{1}{2} = 1 ,
$$
und die beiden Zahlen unterscheiden sich. Der Sinus einer Summe wird mit der Sinuszusatzformel berechnet.
:::

## Kosinus einer Differenz und einer Summe

:::richiamo{titolo="Abstand zwischen zwei Punkten"}
In Anbetracht der zwei Punkte $A(x_A, y_A)$ und $B(x_B, y_B)$ in der kartesischen Ebene ist ihre Entfernung
$$
\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2} .
$$
:::

::::teorema{#coseno-differenza titolo="Unterschied"}
Für jedes Paar realer Zahlen $\alpha$ und $\beta$ gilt
$$
\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta .
$$
Alle anderen Formeln in diesem Kapitel folgen aus diesem. Zum Beispiel seit $\dfrac{\pi}{12} = \dfrac{\pi}{3} - \dfrac{\pi}{4}$,
$$
\cos\frac{\pi}{12} = \cos\frac{\pi}{3}\cos\frac{\pi}{4} + \sin\frac{\pi}{3}\sin\frac{\pi}{4} = \frac{1}{2} \cdot \frac{\sqrt{2}}{2} + \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{2} + \sqrt{6}}{4} .
$$

:::dimostrazione
Die Idee ist, die Länge des gleichen Seils wie der Einheitskreis auf zwei Arten zu berechnen. Es sind $P(\cos\alpha, \sin\alpha)$ und $Q(\cos\beta, \sin\beta)$ Punkte, die den Winkeln $\alpha$ und $\beta$ entsprechen; der Winkel $Q\widehat{O}P$ misst $\alpha - \beta$. Für die Formel der Entfernung
$$
\begin{aligned}
\overline{PQ}^2 &= (\cos\alpha - \cos\beta)^2 + (\sin\alpha - \sin\beta)^2 \\[6pt]
&= \cos^2\alpha - 2\cos\alpha\cos\beta + \cos^2\beta + \sin^2\alpha - 2\sin\alpha\sin\beta + \sin^2\beta \\[6pt]
&= 2 - 2\,(\cos\alpha\cos\beta + \sin\alpha\sin\beta) ,
\end{aligned}
$$
wobei der letzte Schritt die Pythagore-Identität zweimal verwendet, $\cos^2\alpha + \sin^2\alpha = 1$ und $\cos^2\beta + \sin^2\beta = 1$.

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,-0.5,0.866,P;0,0,0.866,0.5,Q" linee="-0.5,0.866 0.866,0.5" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="Die Punkte $P(\cos\alpha, \sin\alpha)$ und $Q(\cos\beta, \sin\beta)$ für $\alpha = \dfrac{2\pi}{3}$ und $\beta = \dfrac{\pi}{6}$. Der Mittelpunktswinkel $Q\widehat{O}P$ beträgt $\alpha - \beta$"}

Jetzt dreht sich die Abbildung um den Ursprung eines Winkels $-\beta$. Die Drehung behält die Entfernung bei; der Absatz $Q$ geht in Absatz $A(1, 0)$ und der Absatz $P$ in Absatz $P'$, der dem Winkel $\alpha - \beta$ entspricht, d. h. $P'\big( \cos(\alpha - \beta), \sin(\alpha - \beta) \big)$. Daher $\overline{PQ} = \overline{P'A}$ und
$$
\begin{aligned}
\overline{P'A}^2 &= \big( \cos(\alpha - \beta) - 1 \big)^2 + \sin^2(\alpha - \beta) \\[6pt]
&= \cos^2(\alpha - \beta) - 2\cos(\alpha - \beta) + 1 + \sin^2(\alpha - \beta) \\[6pt]
&= 2 - 2\cos(\alpha - \beta) .
\end{aligned}
$$

::grafico{curve="cos(t),sin(t),0,6.29" vettori="0,0,0,1,P′;0,0,1,0,A" linee="0,1 1,0" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="Nach Drehung um $-\beta$ geht die Sehne in $P'A$ über, wobei $P'\big( \cos(\alpha - \beta), \sin(\alpha - \beta) \big)$ und $A(1, 0)$ gelten. Sie ist genauso lang wie $PQ$"}

Die beiden Ausdrücke zu kreuzen gibt $2 - 2\cos(\alpha - \beta) = 2 - 2\,(\cos\alpha\cos\beta + \sin\alpha\sin\beta)$ an. $2$ von beiden Seiten subtrahieren und durch $-2$ teilen beweist die Identität.
:::
::::

::::teorema{#coseno-somma titolo="Kosinus der Summe"}
Für jedes Paar realer Zahlen $\alpha$ und $\beta$ gilt
$$
\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta .
$$
Nur das Zeichen vor dem Produkt der Sinus ändert sich von der Differenzformel. Zum Beispiel seit $\dfrac{5\pi}{12} = \dfrac{\pi}{4} + \dfrac{\pi}{6}$,
$$
\cos\frac{5\pi}{12} = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4} .
$$

:::dimostrazione
Schreiben Sie die Summe als Differenz, $\alpha + \beta = \alpha - (-\beta)$, und wenden Sie die Kosinusdifferenz Formel mit $-\beta$ anstelle von $\beta$ an:
$$
\cos(\alpha + \beta) = \cos\alpha\cos(-\beta) + \sin\alpha\sin(-\beta) .
$$
Da $\cos(-\beta) = \cos\beta$ und $\sin(-\beta) = -\sin\beta$ ist die rechte Seite $\cos\alpha\cos\beta - \sin\alpha\sin\beta$.
:::
::::

:::esempio{titolo="Summencosen mit vom Quadranten zugewiesenen Winkeln"}
$\cos\alpha = \dfrac{3}{5}$ mit $0 < \alpha < \dfrac{\pi}{2}$, $\sin\beta = \dfrac{5}{13}$ mit $\dfrac{\pi}{2} < \beta < \pi$. Die Formeln sind auch $\sin\alpha$ und $\cos\beta$, die aus dem Bericht differenziert werden. Der Winkel $\alpha$ ist im ersten Quadranten, also ist seine Sinus positiv; der Winkel $\beta$ ist im zweiten Quadranten, also ist sein Kosinus negativ:
$$
\sin\alpha = \sqrt{1 - \frac{9}{25}} = \frac{4}{5} ,
\qquad
\cos\beta = -\sqrt{1 - \frac{25}{169}} = -\frac{12}{13} .
$$
Dann gilt
$$
\cos(\alpha + \beta) = \frac{3}{5} \cdot \left( -\frac{12}{13} \right) - \frac{4}{5} \cdot \frac{5}{13} = -\frac{56}{65} ,
\qquad
\cos(\alpha - \beta) = -\frac{36}{65} + \frac{20}{65} = -\frac{16}{65} .
$$
:::

:::attenzione
Der Kosinus eines Unterschieds unterscheidet sich von dem Unterschied der Kosinus. Für $\alpha = \beta = \dfrac{\pi}{3}$ ist es $\cos(\alpha - \beta) = \cos 0 = 1$, während $\cos\alpha - \cos\beta = 0$.
:::

## Sinus und Tangens einer Summe und einer Differenz

::::teorema{#seno-somma-differenza titolo="Sinus der Summe und der Differenz"}
Für zwei reelle Zahlen $\alpha$ und $\beta$ halten sich folgende Identitäten:
$$
\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta ,
\qquad
\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta .
$$
Die Sinusformeln enthalten gemischte Produkte, ein Sinus mal Kosinus, und das Zeichen zwischen den Produkten ist das Zeichen zwischen den Winkeln. Zum Beispiel
$$
\sin\frac{\pi}{12} = \sin\left( \frac{\pi}{3} - \frac{\pi}{4} \right) = \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} - \frac{1}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{6} - \sqrt{2}}{4} .
$$
Das Ergebnis entspricht wie erwartet $\cos\dfrac{5\pi}{12}$, da $\dfrac{\pi}{12}$ und $\dfrac{5\pi}{12}$ komplementäre Winkel sind.

:::dimostrazione
Die Idee ist, den Sinus als Kosinus unter Verwendung komplementärer Winkel auszudrücken. Da $\sin t = \cos\left( \dfrac{\pi}{2} - t \right)$ für alle $t$
$$
\begin{aligned}
\sin(\alpha + \beta) &= \cos\left( \left( \frac{\pi}{2} - \alpha \right) - \beta \right) \\[6pt]
&= \cos\left( \frac{\pi}{2} - \alpha \right)\cos\beta + \sin\left( \frac{\pi}{2} - \alpha \right)\sin\beta \\[6pt]
&= \sin\alpha\cos\beta + \cos\alpha\sin\beta ,
\end{aligned}
$$
wobei der zweite Schritt die Kosinusdifferenzformel verwendet. Die Formel für $\sin(\alpha - \beta)$ folgt durch die Substitution von $-\beta$ für $\beta$, seit $\cos(-\beta) = \cos\beta$ und $\sin(-\beta) = -\sin\beta$.
:::
::::

:::esempio{titolo="Sinus der Summe und Quadrant des Ergebnisses"}
Mit Hilfe der Winkel aus dem Kosinus-Summe-Beispiel, d.h. $\sin\alpha = \dfrac{4}{5}$, $\cos\alpha = \dfrac{3}{5}$, $\sin\beta = \dfrac{5}{13}$ und $\cos\beta = -\dfrac{12}{13}$, erhalten wir
$$
\sin(\alpha + \beta) = \frac{4}{5} \cdot \left( -\frac{12}{13} \right) + \frac{3}{5} \cdot \frac{5}{13} = -\frac{48}{65} + \frac{15}{65} = -\frac{33}{65} .
$$
Der Sinus und der Kosinus von $\alpha + \beta$ sind beide negativ, so dass der Winkel $\alpha + \beta$ im dritten Quadranten liegt. Dies stimmt mit den gegebenen Informationen überein, da $0 < \alpha < \dfrac{\pi}{2}$ und $\dfrac{\pi}{2} < \beta < \pi$ $\dfrac{\pi}{2} < \alpha + \beta < \dfrac{3\pi}{2}$ implizieren.
:::

::::teorema{#tangente-somma-differenza titolo="Tangens der Summe und der Differenz"}
Angenommen, $\alpha$, $\beta$ und $\alpha + \beta$ unterscheiden sich von $\dfrac{\pi}{2} + k\pi$. Dann gilt
$$
\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta} .
$$
Wenn stattdessen $\alpha$, $\beta$ und $\alpha - \beta$ alle von $\dfrac{\pi}{2} + k\pi$ unterscheiden, dann
$$
\tan(\alpha - \beta) = \frac{\tan\alpha - \tan\beta}{1 + \tan\alpha\tan\beta} .
$$
Diese Bedingungen stellen sicher, dass alle drei Tangenten in der Formel vorhanden sind. Zum Beispiel
$$
\tan\frac{\pi}{12} = \tan\left( \frac{\pi}{3} - \frac{\pi}{4} \right) = \frac{\sqrt{3} - 1}{1 + \sqrt{3}} = \frac{\left( \sqrt{3} - 1 \right)^2}{3 - 1} = \frac{4 - 2\sqrt{3}}{2} = 2 - \sqrt{3} ,
$$
wenn der Nenner durch Multiplikation des Zählers und Nenners mit $\sqrt{3} - 1$ rationalisiert wurde.

:::dimostrazione
Schreiben Sie die Tangente als das Verhältnis von Sinus zu Kosinus und wenden Sie die Addition Formeln:
$$
\tan(\alpha + \beta) = \frac{\sin\alpha\cos\beta + \cos\alpha\sin\beta}{\cos\alpha\cos\beta - \sin\alpha\sin\beta} .
$$
Unter Annahme $\cos\alpha \neq 0$ und $\cos\beta \neq 0$, so können wir den Zähler und Nenner durch $\cos\alpha\cos\beta$ teilen. Der Zähler wird $\dfrac{\sin\alpha}{\cos\alpha} + \dfrac{\sin\beta}{\cos\beta} = \tan\alpha + \tan\beta$, und der Nenner wird $1 - \dfrac{\sin\alpha}{\cos\alpha} \cdot \dfrac{\sin\beta}{\cos\beta} = 1 - \tan\alpha\tan\beta$. Die Differenzformel folgt, indem $-\beta$ für $\beta$ ersetzt wird, weil $\tan(-\beta) = -\tan\beta$.
:::
::::

:::esempio{titolo="Winkel zwischen zwei Geraden"}
Eine Gerade mit einem Steigung von $m$ bildet mit der Achse $x$ einen Winkel von $\theta$, der $\tan\theta = m$ entspricht. Die Geraden $y = 3x$ und $y = \dfrac{x}{2}$ bilden Winkel mit der $x$-Achse, die mit $\theta_1$ bzw. $\theta_2$ bezeichnet wird, mit $\tan\theta_1 = 3$ bzw. $\tan\theta_2 = \dfrac{1}{2}$. Der Winkel zwischen den Geraden ist der Unterschied $\theta_1 - \theta_2$, und durch die Tangente Differenz Formel,
$$
\tan(\theta_1 - \theta_2) = \frac{3 - \dfrac{1}{2}}{1 + 3 \cdot \dfrac{1}{2}} = \frac{\dfrac{5}{2}}{\dfrac{5}{2}} = 1 .
$$
Da $\theta_1 - \theta_2$ zwischen $0$ und $\dfrac{\pi}{2}$ liegt, ist der Winkel zwischen den beiden Geraden $\dfrac{\pi}{4}$.

::grafico{f="3*x;x/2" xmin=-1 xmax=3 ymin=-1 ymax=4 uguale=1 titolo="Die Geraden $y = 3x$ und $y = \dfrac{x}{2}$ bilden den Winkel $\dfrac{\pi}{4}$, weil der Tangens der Differenz ihrer Steigungswinkel $1$ beträgt"}

:::

:::osservazione
Wenn $\tan\alpha\tan\beta = 1$, der Nenner in der Tangentensumme Formel ist Null. In diesem Fall ist $\alpha + \beta = \dfrac{\pi}{2} + k\pi$, und den Tangens von $\alpha + \beta$ undefiniert. Wenn zum Beispiel $\tan\alpha = 2$ und $\tan\beta = \dfrac{1}{2}$ und beide Winkel akut sind, dann $\cos(\alpha + \beta) = \cos\alpha\cos\beta\,(1 - \tan\alpha\tan\beta) = 0$, also $\alpha + \beta = \dfrac{\pi}{2}$.
:::

## Doppelwinkelformeln

::::teorema{#duplicazione titolo="Doppelwinkelformeln"}
Für jede reelle Zahl $\alpha$ gelten
$$
\sin 2\alpha = 2\sin\alpha\cos\alpha ,
\qquad
\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1 .
$$
Wenn zusätzlich $\alpha \neq \dfrac{\pi}{2} + k\pi$ und $\alpha \neq \dfrac{\pi}{4} + k\dfrac{\pi}{2}$, dann
$$
\tan 2\alpha = \frac{2\tan\alpha}{1 - \tan^2\alpha} .
$$
Die drei Formen des Kosinus ermöglichen es, die einzige verfügbare Daten zu wählen: wenn bekannt $\sin\alpha$ Verwendung $1 - 2\sin^2\alpha$, wenn bekannt $\cos\alpha$ Verwendung $2\cos^2\alpha - 1$. Zum Beispiel, mit $\cos\alpha = \dfrac{1}{3}$, erhalten Sie $\cos 2\alpha = 2 \cdot \dfrac{1}{9} - 1 = -\dfrac{7}{9}$ ohne Berechnung $\sin\alpha$.

:::dimostrazione
In den Additionstheoreme $\beta = \alpha$ setzen:
$$
\sin 2\alpha = \sin\alpha\cos\alpha + \cos\alpha\sin\alpha = 2\sin\alpha\cos\alpha ,
\qquad
\cos 2\alpha = \cos\alpha\cos\alpha - \sin\alpha\sin\alpha = \cos^2\alpha - \sin^2\alpha .
$$
Ersetzen $\cos^2\alpha = 1 - \sin^2\alpha$, erhalten Sie $\cos 2\alpha = 1 - 2\sin^2\alpha$; ersetzen Sie $\sin^2\alpha = 1 - \cos^2\alpha$, erhalten Sie $\cos 2\alpha = 2\cos^2\alpha - 1$. Die Tangenteformel ist die Tangens einer Summe mit $\beta = \alpha$; die Bedingungen gewährleisten, dass es $\tan\alpha$ und $\tan 2\alpha$ gibt, d. h. $\alpha \neq \dfrac{\pi}{2} + k\pi$ und $2\alpha \neq \dfrac{\pi}{2} + k\pi$.
:::
::::

:::esempio{titolo="Funktionen des doppelten Winkels eines Winkels des zweiten Quadranten"}
Sowohl $\sin\alpha = \dfrac{3}{5}$ mit $\dfrac{\pi}{2} < \alpha < \pi$. Kosinus ist im zweiten Quadranten negativ, also $\cos\alpha = -\sqrt{1 - \dfrac{9}{25}} = -\dfrac{4}{5}$. Bei den Formeln, die sich in zwei Winkeln befinden,
$$
\sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \left( -\frac{4}{5} \right) = -\frac{24}{25} ,
\qquad
\cos 2\alpha = 1 - 2 \cdot \frac{9}{25} = \frac{7}{25} ,
\qquad
\tan 2\alpha = \frac{\sin 2\alpha}{\cos 2\alpha} = -\frac{24}{7} .
$$
Von der Bedingung $\dfrac{\pi}{2} < \alpha < \pi$ folgt $\pi < 2\alpha < 2\pi$; negative Sinus und positive Kosinus zeigen, dass $2\alpha$ im vierten Quadranten ist.
:::

:::attenzione
Der Sinus des Doppelwinkels unterscheidet sich von dem doppelten Sinus. Für $x = \dfrac{\pi}{2}$ ist es $\sin 2x = \sin\pi = 0$, während $2\sin x = 2$. Die Grafiken der beiden Funktionen sind unterschiedlich; tatsächlich hat $\sin 2x$ $\pi$ und $-1$ bis $1$, $2\sin x$ $2\pi$ und $-2$ bis $2$.

::grafico{f="sin(2*x);2*sin(x)" xmin=-1 xmax=7 ymin=-2.5 ymax=2.5 titolo="Graphen von $\sin 2x$ und $2\sin x$. Die erste Funktion hat die Periode $\pi$ und die Amplitude $1$, die zweite die Periode $2\pi$ und die Amplitude $2$"}

:::

::::teorema{#formule-abbassamento titolo="Formeln zur Potenzreduktion"}
Für jede reelle Zahl $\alpha$ gelten
$$
\sin^2\alpha = \frac{1 - \cos 2\alpha}{2} ,
\qquad
\cos^2\alpha = \frac{1 + \cos 2\alpha}{2} .
$$
Die Formeln drücken das Quadrat eines Sinus oder Kosinus als linearen Ausdruck im Kosinus des doppelten Winkels aus. Zum Beispiel
$$
\sin^2\frac{\pi}{8} = \frac{1 - \cos\dfrac{\pi}{4}}{2} = \frac{1 - \dfrac{\sqrt{2}}{2}}{2} = \frac{2 - \sqrt{2}}{4} .
$$
Die erste Formel zeigt auch, dass der Graph von $\sin^2 x$ eine Kosinuswelle von Periode $\pi$ ist, die zwischen $0$ und $1$ um den Wert $\dfrac{1}{2}$ oszilliert.

::grafico{f="sin(x)^2;1/2" xmin=-1 xmax=7 ymin=-0.5 ymax=1.5 legenda="y = \sin^2 x;y = \dfrac{1}{2}" titolo="Der Graph von $\sin^2 x = \dfrac{1 - \cos 2x}{2}$ hat die Periode $\pi$ und schwingt zwischen $0$ und $1$ um die Gerade $y = \dfrac{1}{2}$"}

:::dimostrazione
Die Form $\cos 2\alpha = 1 - 2\sin^2\alpha$ ergibt $2\sin^2\alpha = 1 - \cos 2\alpha$, und die Division durch $2$ ergibt die erste Formel. Die zweite Form wird aus der Form $\cos 2\alpha = 2\cos^2\alpha - 1$ hergestellt.
:::
::::

:::esempio{titolo="Sinus im Dreifachwinkel"}
Die Kombination der Additions- und Doppelwinkelformeln gibt die trigonometrischen Funktionen von dreimal einem Winkel. Schreiben Sie $3\alpha = 2\alpha + \alpha$:
$$
\begin{aligned}
\sin 3\alpha &= \sin 2\alpha\cos\alpha + \cos 2\alpha\sin\alpha \\[6pt]
&= 2\sin\alpha\cos^2\alpha + \left( 1 - 2\sin^2\alpha \right)\sin\alpha \\[6pt]
&= 2\sin\alpha\left( 1 - \sin^2\alpha \right) + \sin\alpha - 2\sin^3\alpha \\[6pt]
&= 3\sin\alpha - 4\sin^3\alpha .
\end{aligned}
$$
Für $\alpha = \dfrac{\pi}{6}$ ergibt die Formel $3 \cdot \dfrac{1}{2} - 4 \cdot \dfrac{1}{8} = 1$, der Wert $\sin\dfrac{\pi}{2}$. Das gleiche Verfahren gibt $\cos 3\alpha = 4\cos^3\alpha - 3\cos\alpha$.
:::

## Halbwinkelformeln

::::teorema{#bisezione titolo="Halbwinkelformeln"}
Für jede reelle Zahl $\alpha$ gelten
$$
\sin\frac{\alpha}{2} = \pm\sqrt{\frac{1 - \cos\alpha}{2}} ,
\qquad
\cos\frac{\alpha}{2} = \pm\sqrt{\frac{1 + \cos\alpha}{2}} ,
$$
wobei jedes Zeichen das Vorzeichen der Funktion im Quadranten ist, der den Winkel $\dfrac{\alpha}{2}$ enthält. Die Formeln geben die trigonometrischen Funktionen von einem halben Winkel aus dem Kosinus des vollen Winkels allein. Wenn beispielsweise $\alpha = \dfrac{\pi}{4}$, das Halbwinkel $\dfrac{\pi}{8}$ im ersten Quadranten und
$$
\cos\frac{\pi}{8} = \sqrt{\frac{1 + \dfrac{\sqrt{2}}{2}}{2}} = \sqrt{\frac{2 + \sqrt{2}}{4}} = \frac{\sqrt{2 + \sqrt{2}}}{2} .
$$

:::dimostrazione
Die Potenzsreduktionsformeln auf den Winkel $\dfrac{\alpha}{2}$ anwenden, dessen Doppelwert $\alpha$ beträgt:
$$
\sin^2\frac{\alpha}{2} = \frac{1 - \cos\alpha}{2} ,
\qquad
\cos^2\frac{\alpha}{2} = \frac{1 + \cos\alpha}{2} .
$$
Die rechten Seiten sind größer oder gleich $0$ weil $-1 \leq \cos\alpha \leq 1$. Quadratische Wurzeln geben die Beträge $\left| \sin\dfrac{\alpha}{2} \right| = \sqrt{\dfrac{1 - \cos\alpha}{2}}$ und $\left| \cos\dfrac{\alpha}{2} \right| = \sqrt{\dfrac{1 + \cos\alpha}{2}}$. Die Vorzeichen $\sin\dfrac{\alpha}{2}$ und $\cos\dfrac{\alpha}{2}$ hängen daher vom Quadranten des Winkels $\dfrac{\alpha}{2}$ ab.
:::
::::

:::osservazione{#segno-bisezione titolo="Auswahl des Zeichens in den Zweischnittformeln"}
Das Zeichen hängt vom Quadranten des Halbwinkels ab, der sich im Allgemeinen von dem des Vollwinkels unterscheidet. Für $\alpha = \dfrac{4\pi}{3}$ im dritten Quadranten haben wir $\cos\alpha = -\dfrac{1}{2}$, und das Halbwinkel ist $\dfrac{2\pi}{3}$ im zweiten Quadranten. Der Sinus ist positiv und der Kosinus im zweiten Quadranten negativ, so dass
$$
\sin\frac{2\pi}{3} = +\sqrt{\frac{1 + \dfrac{1}{2}}{2}} = \frac{\sqrt{3}}{2} ,
\qquad
\cos\frac{2\pi}{3} = -\sqrt{\frac{1 - \dfrac{1}{2}}{2}} = -\frac{1}{2} ,
$$
in Übereinstimmung mit den bekannten Werten.

::grafico{curve="cos(t),sin(t),0,6.29;0.25*cos(t),0.25*sin(t),0,4.19;0.45*cos(t),0.45*sin(t),0,2.09" vettori="0,0,-0.5,-0.866,α;0,0,-0.5,0.866,α/2" segmenti="-0.5,-0.866,-0.5,0.866" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="Der Winkel $\alpha = \dfrac{4\pi}{3}$ liegt im dritten Quadranten und sein halber Winkel $\dfrac{2\pi}{3}$ im zweiten. Daher gilt in den Formeln das Vorzeichen $+$ für den Sinus und $-$ für den Kosinus"}

Wenn nur ein Bereich für $\alpha$ gegeben wird, teilt sich das Intervall durch $2$: $\dfrac{3\pi}{2} < \alpha < 2\pi$ folgt $\dfrac{3\pi}{4} < \dfrac{\alpha}{2} < \pi$, dann ist der halbe Winkel im zweiten Quadranten.
:::

:::esempio{titolo="Winkel halb eines Winkels des vierten Quadranten"}
Sowohl $\cos\alpha = \dfrac{1}{9}$ mit $\dfrac{3\pi}{2} < \alpha < 2\pi$. Das Halbwinkel erfüllt $\dfrac{3\pi}{4} < \dfrac{\alpha}{2} < \pi$, also liegt es im zweiten Quadranten, wo Sinus positiv und Kosinus negativ ist. Bei den Formeln, die das Halbwinkel-Winkel bilden,
$$
\sin\frac{\alpha}{2} = \sqrt{\frac{1 - \dfrac{1}{9}}{2}} = \sqrt{\frac{4}{9}} = \frac{2}{3} ,
\qquad
\cos\frac{\alpha}{2} = -\sqrt{\frac{1 + \dfrac{1}{9}}{2}} = -\sqrt{\frac{5}{9}} = -\frac{\sqrt{5}}{3} .
$$
:::

::::teorema{#tangente-bisezione titolo="Tangens des halben Winkels"}
Für $\alpha \neq \pi + 2k\pi$ gilt
$$
\tan\frac{\alpha}{2} = \frac{\sin\alpha}{1 + \cos\alpha} ,
$$
und für $\alpha \neq k\pi$ haben wir auch
$$
\tan\frac{\alpha}{2} = \frac{1 - \cos\alpha}{\sin\alpha} .
$$
Diese beiden Formeln enthalten keine Wurzeln, so geben sie auch das richtige Zeichen, ohne das Quadrant zu untersuchen; sie erfordern jedoch, sowohl $\sin\alpha$ als auch $\cos\alpha$ zu kennen. Zum Beispiel
$$
\tan\frac{\pi}{8} = \frac{1 - \cos\dfrac{\pi}{4}}{\sin\dfrac{\pi}{4}} = \frac{1 - \dfrac{\sqrt{2}}{2}}{\dfrac{\sqrt{2}}{2}} = \frac{2 - \sqrt{2}}{\sqrt{2}} = \sqrt{2} - 1 .
$$

:::dimostrazione
Die Idee ist, den Zähler und Nenner von $\dfrac{\sin\frac{\alpha}{2}}{\cos\frac{\alpha}{2}}$ mit einem Faktor zu multiplizieren, der die Doppelwinkelformeln gibt. Für $\alpha \neq \pi + 2k\pi$ haben wir $\cos\dfrac{\alpha}{2} \neq 0$ und multiplizieren mit $2\cos\dfrac{\alpha}{2}$ gibt
$$
\tan\frac{\alpha}{2} = \frac{2\sin\dfrac{\alpha}{2}\cos\dfrac{\alpha}{2}}{2\cos^2\dfrac{\alpha}{2}} = \frac{\sin\alpha}{1 + \cos\alpha} ,
$$
weil der Zähler $\sin\alpha$ für die Verdoppelung des Sinus und der Nenner $1 + \cos\alpha$ für die zweite Reduktion Formel ist. Bei $\alpha \neq k\pi$ ist es auch $\sin\dfrac{\alpha}{2} \neq 0$; multipliziert mit $2\sin\dfrac{\alpha}{2}$, wird der Zähler $2\sin^2\dfrac{\alpha}{2} = 1 - \cos\alpha$ und der Nenner $\sin\alpha$.
:::
::::

## Formeln mit dem Tangens des halben Winkels

::::teorema{#parametriche titolo="Formeln mit dem Tangens des halben Winkels"}
Sowohl $x \neq \pi + 2k\pi$ als auch $t = \tan\dfrac{x}{2}$. Dann gilt
$$
\sin x = \frac{2t}{1 + t^2} ,
\qquad
\cos x = \frac{1 - t^2}{1 + t^2} .
$$
Wenn auch $x \neq \dfrac{\pi}{2} + k\pi$, dann $\tan x = \dfrac{2t}{1 - t^2}$. Die Formeln ausdrücken Sinus und Kosinus mit einem einzigen Unwissen $t$ ohne Wurzeln; deshalb wird jeder rationale Ausdruck in $\sin x$ und $\cos x$ ein rationaler Ausdruck in $t$. Zum Beispiel, mit $t = 2$, erhalten Sie
$$
\sin x = \frac{4}{5} ,
\qquad
\cos x = \frac{1 - 4}{5} = -\frac{3}{5} .
$$

:::dimostrazione
Durch die Sinus-Doppelwinkelformel und die Pythagorean Identität können wir schreiben
$$
\sin x = \frac{2\sin\dfrac{x}{2}\cos\dfrac{x}{2}}{1} = \frac{2\sin\dfrac{x}{2}\cos\dfrac{x}{2}}{\sin^2\dfrac{x}{2} + \cos^2\dfrac{x}{2}} .
$$
Unter Annahme $x \neq \pi + 2k\pi$, also $\dfrac{x}{2} \neq \dfrac{\pi}{2} + k\pi$ und $\cos\dfrac{x}{2} \neq 0$. Zähler und Nenner durch $\cos^2\dfrac{x}{2}$ zu dividieren, ergibt $\sin x = \dfrac{2t}{t^2 + 1}$. $\cos x = \dfrac{\cos^2\dfrac{x}{2} - \sin^2\dfrac{x}{2}}{\cos^2\dfrac{x}{2} + \sin^2\dfrac{x}{2}}$ und die gleiche Division ergibt $\cos x = \dfrac{1 - t^2}{1 + t^2}$. Unter dem Quotient der beiden Formeln gibt die Formel für $\tan x$.
:::
::::

:::osservazione{#significato-parametriche titolo="Geometrische Bedeutung des Parameters"}
$P(\cos x, \sin x)$ sei ein Punkt auf dem Einheitskreis, der sich von $A(-1, 0)$ unterscheidet. Die Gerade $AP$ hat eine Steigung
$$
\frac{\sin x - 0}{\cos x - (-1)} = \frac{\sin x}{1 + \cos x} = \tan\frac{x}{2} = t ,
$$
durch die Tangente Halbwinkelformel. $t$ ist daher die vertikalen Koordinatenlinie des Punktes $T$, wo die Gerade $AP$ die $y$-Achse schneidet und der Winkel $O\widehat{A}P$ $\dfrac{x}{2}$ misst, die Hälfte des Zentralwinkels. Da $t$ über $\mathbb{R}$ schwankt, folgt der Punkt $P$ dem gesamten Kreis, mit Ausnahme des Punktes $A$, der den Winkeln $x = \pi + 2k\pi$ entspricht, die von den Formeln ausgeschlossen sind.

::grafico{curve="cos(t),sin(t),0,6.29" linee="-1,0 1,1" vettori="0,0,0.6,0.8,P" punti="-1,0,pieno,A;0,0.5,pieno,T" xmin=-1.5 xmax=1.5 ymin=-1.3 ymax=1.3 uguale=1 legenda=0 titolo="Für $t = \dfrac{1}{2}$ schneidet die Gerade durch $A(-1, 0)$ mit der Steigung $t$ den Kreis in $P\left( \dfrac{3}{5}, \dfrac{4}{5} \right)$ und die $y$-Achse in $T\left( 0, \dfrac{1}{2} \right)$"}

:::

:::esempio{titolo="Ein Ausdruck, der in einen rationalen Ausdruck umgewandelt wird"}
Schreiben Sie $E = 2\sin x + \cos x - 1$ in Bezug auf $t = \tan\dfrac{x}{2}$ für $x \neq \pi + 2k\pi$:
$$
E = \frac{4t}{1 + t^2} + \frac{1 - t^2}{1 + t^2} - \frac{1 + t^2}{1 + t^2} = \frac{4t - 2t^2}{1 + t^2} = \frac{2t\,(2 - t)}{1 + t^2} .
$$
Der Nenner $1 + t^2$ ist immer positiv, also $E = 0$ bei $t = 0$ oder $t = 2$. Der ausgeschlossene Wert $x = \pi$ muss separat geprüft werden und ergibt $E = 2 \cdot 0 + (-1) - 1 = -2$, die sich von $0$ unterscheidet.
:::

:::attenzione
Die Werte $x = \pi + 2k\pi$ müssen überprüft werden, da die Substitution bei diesen Werten nicht definiert ist. In der Gleichung $\sin x + \cos x + 1 = 0$ ergibt sich die Substitution aus
$$
\frac{2t + 1 - t^2 + 1 + t^2}{1 + t^2} = \frac{2t + 2}{1 + t^2} = 0 ,
$$
$t = -1$ und $x = -\dfrac{\pi}{2} + 2k\pi$. Der Wert $x = \pi$ erfüllt auch die Gleichung, da $\sin\pi + \cos\pi + 1 = 0 - 1 + 1 = 0$ und allein mit der Substitution würde diese Lösung verlieren. Siehe das Kapitel über trigonometrische Gleichungen.
:::

## Produkt-Summen- und Summen-Produkt-Formeln

::::teorema{#werner titolo="Produkte in Summen und Differenzen umwandeln"}
Für zwei reelle Zahlen $\alpha$ und $\beta$ halten sich folgende Identitäten:
$$
\begin{aligned}
\sin\alpha\cos\beta &= \frac{1}{2}\big( \sin(\alpha + \beta) + \sin(\alpha - \beta) \big) , \\[6pt]
\cos\alpha\cos\beta &= \frac{1}{2}\big( \cos(\alpha + \beta) + \cos(\alpha - \beta) \big) , \\[6pt]
\sin\alpha\sin\beta &= \frac{1}{2}\big( \cos(\alpha - \beta) - \cos(\alpha + \beta) \big) .
\end{aligned}
$$
Werners Formeln drücken ein Produkt trigonometrischer Funktionen als Summe aus. Zum Beispiel
$$
\cos\frac{5\pi}{12}\cos\frac{\pi}{12} = \frac{1}{2}\left( \cos\frac{\pi}{2} + \cos\frac{\pi}{3} \right) = \frac{1}{2}\left( 0 + \frac{1}{2} \right) = \frac{1}{4} .
$$

:::dimostrazione
Fügen Sie die Sinussumme und Differenz Formeln Term nach Term:
$$
\sin(\alpha + \beta) + \sin(\alpha - \beta) = 2\sin\alpha\cos\beta ,
$$
weil die Bedingungen $\cos\alpha\sin\beta$ entgegengesetzte Vorzeichen haben und stornieren. Die erste Formel ist die durch $2$ geteilte Formel. Die Kosinus Summe und Differenz Formeln hinzufügen, storniert die Terme $\sin\alpha\sin\beta$ und gibt $\cos(\alpha + \beta) + \cos(\alpha - \beta) = 2\cos\alpha\cos\beta$. Die Summenformel der Kosinusdifferenz wird von der Kosinusdifferenzformel abgezogen, stattdessen werden die Terme $\cos\alpha\cos\beta$ gestrichen und $\cos(\alpha - \beta) - \cos(\alpha + \beta) = 2\sin\alpha\sin\beta$ angegeben.
:::
::::

::::teorema{#prostaferesi titolo="Summen und Differenzen in Produkte umwandeln"}
Für zwei reelle Zahlen $p$ und $q$ halten sich folgende Identitäten:
$$
\begin{aligned}
\sin p + \sin q &= 2\sin\frac{p + q}{2}\cos\frac{p - q}{2} , \\[6pt]
\sin p - \sin q &= 2\cos\frac{p + q}{2}\sin\frac{p - q}{2} , \\[6pt]
\cos p + \cos q &= 2\cos\frac{p + q}{2}\cos\frac{p - q}{2} , \\[6pt]
\cos p - \cos q &= -2\sin\frac{p + q}{2}\sin\frac{p - q}{2} .
\end{aligned}
$$
Die Formeln der Prostapherese verwandeln eine Summe oder einen Unterschied in ein Produkt; in jeder Formel erscheinen die Halb-Stempel $\dfrac{p + q}{2}$ und die Halb-Differenz $\dfrac{p - q}{2}$ der Ecken. Zum Beispiel
$$
\sin\frac{5\pi}{12} + \sin\frac{\pi}{12} = 2\sin\frac{\pi}{4}\cos\frac{\pi}{6} = 2 \cdot \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} = \frac{\sqrt{6}}{2} .
$$
Ein Produkt ist null, wenn einer der Faktoren null ist, so dass die Form des Produkts dient zur Lösung der Gleichungen, wie im Argument über Trigonometriegleichungen zu sehen ist.

:::dimostrazione
$\alpha = \dfrac{p + q}{2}$ und $\beta = \dfrac{p - q}{2}$ einstellen, so dass $\alpha + \beta = p$ und $\alpha - \beta = q$. Die Multiplikation der ersten Formeln Werners durch $2$ gibt
$$
2\sin\frac{p + q}{2}\cos\frac{p - q}{2} = \sin p + \sin q ,
$$
die erste Summen-zu-Produkt-Formel. Mit der gleichen Substitution, die zweite von Werner Formeln gibt die dritte Summe-zu-Produkt-Formel, und die dritte von Werner Formeln gibt $2\sin\dfrac{p + q}{2}\sin\dfrac{p - q}{2} = \cos q - \cos p$, die vierte Summe-zu-Produkt-Formel. Die zweite Formel folgt aus der ersten mit $-q$ statt $q$, seit $\sin(-q) = -\sin q$.
:::
::::

:::esempio{titolo="Eine Summe von zwei Synusoiden, die als Produkt geschrieben wurden"}
Für den Ausdruck $\sin 3x + \sin x$ ist die halbe Summe der Winkel $2x$ und die Hälfte der Differenz $x$, also
$$
\sin 3x + \sin x = 2\sin 2x\cos x .
$$
Der Faktor $2\cos x$ liegt zwischen $-2$ und $2$, und der Graph der Summe bleibt zwischen den Kurven $y = 2\cos x$ und $y = -2\cos x$ und berührt sie an den Punkten, an denen $\sin 2x = \pm 1$. Der Ausdruck ist Null, wo $\sin 2x = 0$ oder $\cos x = 0$, das heißt, wenn $x = k\dfrac{\pi}{2}$.

::grafico{f="sin(3*x)+sin(x);2*cos(x);-2*cos(x)" xmin=-4 xmax=4 ymin=-2.5 ymax=2.5 legenda="y = \sin 3x + \sin x;y = 2\cos x;y = -2\cos x" titolo="Der Graph von $\sin 3x + \sin x = 2\sin 2x\cos x$ bleibt zwischen den Kurven $y = 2\cos x$ und $y = -2\cos x$ und hat Nullstellen bei den Vielfachen von $\dfrac{\pi}{2}$"}

:::

:::attenzione
Das Minuszeichen in der vierten Summ-zu-Produkt-Formel ist notwendig. Für $p = 0$ und $q = \pi$ haben wir $\cos 0 - \cos\pi = 1 - (-1) = 2$, und die Formel gibt $-2\sin\dfrac{\pi}{2}\sin\left( -\dfrac{\pi}{2} \right) = -2 \cdot 1 \cdot (-1) = 2$. Das Minuszeichen zu lassen würde $-2$ geben.
:::

## Hilfswinkel

:::definizione{#angolo-aggiunto titolo="Hilfswinkel"}
$a$ und $b$ seien zwei reelle Zahlen, die nicht beide Null sind, und $r = \sqrt{a^2 + b^2}$. Ein **Hilfswinkel** für den Ausdruck $a\sin x + b\cos x$ ist ein Winkel $\varphi$, so dass
$$
\begin{cases}
\cos\varphi = \dfrac{a}{r} \\[8pt]
\sin\varphi = \dfrac{b}{r}
\end{cases}
$$
Die beiden Bedingungen sind kompatibel, weil $\left( \dfrac{a}{r} \right)^2 + \left( \dfrac{b}{r} \right)^2 = \dfrac{a^2 + b^2}{r^2} = 1$. Mit anderen Worten, $r$ ist der Abstand vom Punkt $(a, b)$ zum Ursprung, und $\varphi$ ist der Winkel, den die Strecke vom Ursprung bis $(a, b)$ mit der positiven $x$-Achse bildet. Für $a = \sqrt{3}$ und $b = 1$ haben wir $r = 2$, $\cos\varphi = \dfrac{\sqrt{3}}{2}$ und $\sin\varphi = \dfrac{1}{2}$, also $\varphi = \dfrac{\pi}{6}$.

::grafico{curve="2*cos(t),2*sin(t),0,6.29;0.6*cos(t),0.6*sin(t),0,0.524" vettori="0,0,1.732,1,(a, b)" segmenti="1.732,0,1.732,1" etichette="0.8,0.18,φ" xmin=-2.5 xmax=2.5 ymin=-2.3 ymax=2.3 uguale=1 legenda=0 titolo="Der Punkt $(a, b) = \left( \sqrt{3}, 1 \right)$ hat den Abstand $r = 2$ vom Ursprung. Der Hilfswinkel $\varphi = \dfrac{\pi}{6}$ ist der Richtungswinkel der Strecke vom Ursprung zu diesem Punkt"}

Wenn $a > 0$ Winkel $\varphi = \arctan\dfrac{b}{a}$ die beiden Bedingungen erfüllt; $a < 0$ ist $\varphi = \arctan\dfrac{b}{a} + \pi$.
:::

::::teorema{#formula-angolo-aggiunto titolo="Hilfswinkelformel"}
$a$ und $b$ seien Zahlen, die nicht beide Null sind, $r = \sqrt{a^2 + b^2}$ und $\varphi$ der Hilfswinkel. Für jeden echten $x$,
$$
a\sin x + b\cos x = r\sin(x + \varphi) .
$$
Der Ausdruck $a\sin x + b\cos x$ ist also ein Sinuskurve der Amplitude $r$ und Periode $2\pi$; seine Werte füllen das Intervall $[-r, r]$, die maximale $r$ beträgt $x + \varphi = \dfrac{\pi}{2} + 2k\pi$ und die Mindest-$-r$ für $x + \varphi = \dfrac{3\pi}{2} + 2k\pi$. Zum Beispiel $3\sin x + 4\cos x = 5\sin(x + \varphi)$ mit $\varphi = \arctan\dfrac{4}{3}$, so nimmt der Ausdruck alle Werte zwischen $-5$ und $5$.

:::dimostrazione
Erweitern Sie die rechte Seite mit der Sinussumme Formel und wenden Sie die beiden Bedingungen, die $\varphi$:
$$
r\sin(x + \varphi) = r\sin x\cos\varphi + r\cos x\sin\varphi = r \cdot \frac{a}{r}\sin x + r \cdot \frac{b}{r}\cos x = a\sin x + b\cos x .
$$
:::
::::

:::esempio{titolo="Maximale und minimale Kombination von Sinus und Kosinus"}
Für $f(x) = \sqrt{3}\sin x + \cos x$ hat man $r = 2$ und $\varphi = \dfrac{\pi}{6}$, also
$$
f(x) = 2\sin\left( x + \frac{\pi}{6} \right) .
$$
Die maximale $2$ beträgt $x + \dfrac{\pi}{6} = \dfrac{\pi}{2} + 2k\pi$, das heißt $x = \dfrac{\pi}{3} + 2k\pi$; die Mindest- $-2$ $x + \dfrac{\pi}{6} = \dfrac{3\pi}{2} + 2k\pi$, das heißt $x = \dfrac{4\pi}{3} + 2k\pi$. Das Diagramm von $f$ ist das Diagramm von $2\sin x$ nach links gedreht von $\dfrac{\pi}{6}$.

::grafico{f="sqrt(3)*sin(x)+cos(x);2*sin(x)" punti="1.047,2,pieno;4.189,-2,pieno" xmin=-1 xmax=7 ymin=-2.5 ymax=2.5 legenda="y = \sqrt{3}\sin x + \cos x;y = 2\sin x" titolo="Der Graph von $\sqrt{3}\sin x + \cos x = 2\sin\left( x + \dfrac{\pi}{6} \right)$ entsteht aus dem von $2\sin x$ durch Verschiebung um $\dfrac{\pi}{6}$ nach links. Das Maximum $2$ liegt bei $x = \dfrac{\pi}{3}$ und das Minimum $-2$ bei $x = \dfrac{4\pi}{3}$"}

:::

:::esempio{titolo="Eingebettete Ecke in einem anderen Quadranten"}
Für $\sin x - \cos x$ haben wir $a = 1$ und $b = -1$, also $r = \sqrt{2}$, $\cos\varphi = \dfrac{\sqrt{2}}{2}$ und $\sin\varphi = -\dfrac{\sqrt{2}}{2}$. Der Punkt $(1, -1)$ liegt im vierten Quadranten und $\varphi = -\dfrac{\pi}{4}$, also
$$
\sin x - \cos x = \sqrt{2}\sin\left( x - \frac{\pi}{4} \right) .
$$
Für $-\sin x + \sqrt{3}\cos x$ ist es $a = -1$ und $b = \sqrt{3}$, also $r = 2$, $\cos\varphi = -\dfrac{1}{2}$ und $\sin\varphi = \dfrac{\sqrt{3}}{2}$; Punkt $\left( -1, \sqrt{3} \right)$ ist im zweiten Quadranten und $\varphi = \dfrac{2\pi}{3}$. Also gilt $-\sin x + \sqrt{3}\cos x = 2\sin\left( x + \dfrac{2\pi}{3} \right)$.
:::

:::osservazione{#angolo-aggiunto-fisica titolo="Überlagerung zweier harmonischer Bewegungen"}
In der Physik beschreibt die Formel des Hilfswinkels die Summe von zwei Schwingungen mit derselben Winkelfrequenz $\omega$. Wenn die Position eines Punktes durch $s(t) = 3\sin(\omega t) + 4\cos(\omega t)$ angegeben wird, dann $s(t) = 5\sin(\omega t + \varphi)$ mit $\varphi = \arctan\dfrac{4}{3}$. Die Bewegung ist daher noch einfach harmonisch, mit Amplitude $5$, der gleichen Winkelfrequenz und der ersten Phase $\varphi$. Für das Diagramm von $y = A\sin(\omega x + \varphi)$, siehe das Kapitel über Winkel und trigonometrische Funktionen.
:::

## Identitäten und weniger gebräuchliche Winkel

:::osservazione{#verifica-identita titolo="Nachweis einer Identität"}
Um eine Identität zu überprüfen, bestimmen Sie zunächst die Werte der Variable, für die beide Seiten definiert sind. Dann verwandeln Sie eine Seite, in der Regel die kompliziertere, in die andere, oder verwandeln Sie beide in den gleichen Ausdruck. Die Gleichstellung von Frauen und Männern
$$
\frac{\sin 2x}{1 + \cos 2x} = \tan x
$$
die linke Seite wird definiert, wenn $\cos 2x \neq -1$, d.h. wenn $x \neq \dfrac{\pi}{2} + k\pi$, und die rechte Seite für die gleichen Werte definiert ist. Bei den Formeln, die sich in zwei Winkeln befinden,
$$
\frac{\sin 2x}{1 + \cos 2x} = \frac{2\sin x\cos x}{1 + 2\cos^2 x - 1} = \frac{2\sin x\cos x}{2\cos^2 x} = \frac{\sin x}{\cos x} = \tan x ,
$$
wo die Stornierung von $\cos x$ gültig ist, weil $\cos x \neq 0$. Die Identität gilt daher für alle $x \neq \dfrac{\pi}{2} + k\pi$.
:::

:::esempio{titolo="Zwei Identitäten mit Doppelformeln"}
Für jeden echten $x$ haben wir $\cos^4 x - \sin^4 x = \cos 2x$. Die linke Seite ist nämlich ein Unterschied von Quadraten, und
$$
\cos^4 x - \sin^4 x = \left( \cos^2 x - \sin^2 x \right)\left( \cos^2 x + \sin^2 x \right) = \cos 2x \cdot 1 = \cos 2x .
$$
Für jeden echten $x$ haben wir auch $\sin 4x = 4\sin x\cos x\cos 2x$. Die Sinus-Doppelwinkelformel zweimal auf den Winkel $2x$ und dann auf den Winkel $x$ auftragen:
$$
\sin 4x = 2\sin 2x\cos 2x = 2 \cdot 2\sin x\cos x \cdot \cos 2x = 4\sin x\cos x\cos 2x .
$$
:::

:::teorema{#valori-non-notevoli titolo="Trigonometrische Funktionen von 15°, 75°, 22,5° und 67,5°"}
Die Tabelle gibt die folgenden Werte an.

| Winkel | $\sin$ | $\cos$ | $\tan$ |
| --- | --- | --- | --- |
| $15^\circ = \dfrac{\pi}{12}$ | $\dfrac{\sqrt{6} - \sqrt{2}}{4}$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ | $2 - \sqrt{3}$ |
| $75^\circ = \dfrac{5\pi}{12}$ | $\dfrac{\sqrt{6} + \sqrt{2}}{4}$ | $\dfrac{\sqrt{6} - \sqrt{2}}{4}$ | $2 + \sqrt{3}$ |
| $22{,}5^\circ = \dfrac{\pi}{8}$ | $\dfrac{\sqrt{2 - \sqrt{2}}}{2}$ | $\dfrac{\sqrt{2 + \sqrt{2}}}{2}$ | $\sqrt{2} - 1$ |
| $67{,}5^\circ = \dfrac{3\pi}{8}$ | $\dfrac{\sqrt{2 + \sqrt{2}}}{2}$ | $\dfrac{\sqrt{2 - \sqrt{2}}}{2}$ | $\sqrt{2} + 1$ |

Die Werte von $15^\circ$ folgen den Subtraktionsformeln mit $15^\circ = 45^\circ - 30^\circ$ und $22{,}5^\circ$ den Zweiabschnittsformeln mit $\alpha = 45^\circ$. Die Ecken $75^\circ$ und $67{,}5^\circ$ sind komplementär zu $15^\circ$ und $22{,}5^\circ$Sinuswerte und Kosinus tauschen sich aus und Tangente wird zum gegenseitigen; zum Beispiel $\dfrac{1}{2 - \sqrt{3}} = \dfrac{2 + \sqrt{3}}{4 - 3} = 2 + \sqrt{3}$. Mit den zugehörigen Bögen erhalten Sie dann weitere Ecken: $\cos 105^\circ = \cos(180^\circ - 75^\circ) = -\dfrac{\sqrt{6} - \sqrt{2}}{4}$.
:::

:::esempio{titolo="Geometrische Konstruktion der Tangenten von 15°"}
Betrachten wir das Dreieck $ABC$, rechtwinklig bei $C$, mit $B\widehat{A}C = 60^\circ$ und $A\widehat{B}C = 30^\circ$ und mit $\overline{AC} = 1$. Dann $\overline{AB} = 2$ und $\overline{BC} = \sqrt{3}$. Die Kathetenlänge $CB$ über $B$ hinaus bis $D$ mit $\overline{BD} = \overline{AB} = 2$ ausdehnen. Dreieck $ABD$ ist Isoskelen mit Basis $AD$, und sein Außenwinkel $A\widehat{B}C = 30^\circ$ ist die Summe der beiden gleichen Grundwinkel. Daher $A\widehat{D}C = 15^\circ$, und im rechtwinkligen Dreieck $ACD$,
$$
\tan 15^\circ = \frac{\overline{AC}}{\overline{CD}} = \frac{1}{2 + \sqrt{3}} = \frac{2 - \sqrt{3}}{4 - 3} = 2 - \sqrt{3} ,
$$
in Übereinstimmung mit dem Wert, der mit der Differenzformel für den Tangens ermittelt wurde.

::grafico{assi=0 uguale=1 linee="-3.732,0 0,0 0,1 -3.732,0;-1.732,0 0,1" punti="0,0,pieno;0,1,pieno;-1.732,0,pieno;-3.732,0,pieno" etichette="0.15,-0.2,C;0.15,1.15,A;-1.732,-0.25,B;-3.85,-0.25,D;-0.9,-0.25,√3;-2.7,-0.25,2;0.2,0.5,1;-3.1,0.12,15°;-1.35,0.12,30°" xmin=-4.2 xmax=0.6 ymin=-0.5 ymax=1.4 titolo="Das Dreieck $ABD$ ist gleichschenklig mit $\overline{BA} = \overline{BD} = 2$. Der Winkel bei $D$ beträgt $15^\circ$ und es gilt $\tan 15^\circ = \dfrac{1}{2 + \sqrt{3}} = 2 - \sqrt{3}$"}

:::

:::esempio{titolo="Ausdrucke mit nicht bemerkenswerten Winkeln"}
Die Formeln reduzieren viele Ausdrücke, die andere Winkel auf einen speziellen Winkel ohne die Tabelle. Bei den Formeln Sinus und Kosinus,
$$
\sin 15^\circ\cos 15^\circ = \frac{1}{2}\sin 30^\circ = \frac{1}{4} ,
\qquad
\cos^2 15^\circ - \sin^2 15^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2} .
$$
Mit der zweiten Summ-zu-Produkt-Formel, mit halb-sum $45^\circ$ und halb-differenz $30^\circ$,
$$
\sin 75^\circ - \sin 15^\circ = 2\cos 45^\circ\sin 30^\circ = 2 \cdot \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{2}}{2} .
$$
Für die Formel der Senkung schließlich $\cos^2 22{,}5^\circ = \dfrac{1 + \cos 45^\circ}{2} = \dfrac{2 + \sqrt{2}}{4}$.
:::
