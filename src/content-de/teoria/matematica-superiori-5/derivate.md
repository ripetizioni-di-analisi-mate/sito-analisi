---
titolo: "Ableitungen"
sommario: "Definition und geometrische Bedeutung der Ableitung, Berechnung mit der Definition und den Ableitungsregeln, Stellen ohne Ableitung und Begriff des Differentials. In der Physik berechnen wir mit Ableitungen Geschwindigkeit, Beschleunigung und Stromstärke."
---

## Differenzenquotient und Ableitung

:::definizione{#rapporto-incrementale titolo="Differenzenquotient"}
Es sei $f$ eine Funktion auf einem Intervall $I$ und $x_0$ ein Punkt von $I$. Geht die Variable von $x_0$ zu $x_0 + h$ über, wobei $h \neq 0$ und $x_0 + h$ in $I$ liegen, so heißt die Zahl $h$ das **Inkrement** der Variablen und die Differenz $f(x_0 + h) - f(x_0)$ das Inkrement der Funktion. Der **Differenzenquotient** von $f$ an der Stelle $x_0$ ist der Quotient
$$
\frac{f(x_0 + h) - f(x_0)}{h} .
$$
Betrachten wir die Punkte $P\big( x_0, f(x_0) \big)$ und $Q\big( x_0 + h, f(x_0 + h) \big)$ auf dem Diagramm. Die Gerade $PQ$ wird als **secant Linie** bezeichnet, und der Differenzquotient ist seine Steigung, weil es der Unterschied in den vertikalen Koordinaten ist, geteilt durch die Differenz in den horizontalen Koordinaten. Für $f(x) = x^2$, $x_0 = 1$ und $h = 2$ ist der Differenzquotienten
$$
\frac{f(3) - f(1)}{2} = \frac{9 - 1}{2} = 4 ,
$$
so hat der Sekante durch $P(1, 1)$ und $Q(3, 9)$ Steigung $4$ und Gleichung $y = 4x - 3$.

::grafico{f="x^2;4*x-3" punti="1,1,pieno,P;3,9,pieno,Q" segmenti="1,1,3,1;3,1,3,9" xmin=-2 xmax=4 ymin=-2 ymax=12 legenda="y = x^2;y = 4x - 3" titolo="Die Sekante durch $P(1, 1)$ und $Q(3, 9)$ hat die Steigung $\dfrac{9 - 1}{3 - 1} = 4$. Diese entspricht dem Differenzenquotienten von $x^2$ bei $x_0 = 1$ mit $h = 2$"}

:::

:::esempio{titolo="Das Verhältnis zu den Werten, wenn die Zunahme klein wird"}
Für $f(x) = x^2$ und $x_0 = 1$, mit $h$ beliebigen Nummern außer $0$, haben wir
$$
\frac{(1 + h)^2 - 1}{h} = \frac{1 + 2h + h^2 - 1}{h} = \frac{h\,(2 + h)}{h} = 2 + h .
$$
Mit $h = 2$ ist das Verhältnis $4$, mit $h = 1$ $3$, mit $h = 0{,}1$ $2{,}1$ und mit $h = 0{,}01$ $2{,}01$ wert. Da $h$ $0$ nähert, nähert sich der Differenzquotienten $2$. Diese Zahl wird als die Ableitung von $x^2$ bei $1$ bezeichnet.
:::

:::definizione{#derivata titolo="Ableitung an einer Stelle"}
Ein Punkt $x_0$ eines Bereichs $I$ wird **innen** zu $I$ gesagt, wenn es eine $I(x_0)$ in $I$ enthalten ist, d.h. wenn $x_0$ kein Extrem des Bereichs ist. $f$ auf $I$ und $x_0$ auf $I$ im Inneren definieren lassen. Die Funktion $f$ ist **differentierbar**bei $x_0$, wenn der Grenzwert des Differenzquotienten als $h \to 0$ existiert und*endlich* ist. Dieser Grenzwert wird als **Ableitung** von $f$ bei $x_0$ bezeichnet und wird durch $f'(x_0)$ bezeichnet:
$$
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h} .
$$
Die Symbole $y'(x_0)$ und $\dfrac{df}{dx}(x_0)$ werden ebenfalls verwendet. Die Ableitung misst, wie schnell $f$ sich in der Nähe von $x_0$ verändert. Für $f(x) = x^2$ ist der Differenzquotienten bei $1$ $2 + h$, also $f'(1) = \displaystyle\lim_{h \to 0} (2 + h) = 2$.
:::

:::esempio{titolo="Eine kubische Funktion mit Definition"}
Wir berechnen die Ableitung von $f(x) = x^3$ bei $x_0 = 2$. Da $(2 + h)^3 = 8 + 12h + 6h^2 + h^3$ ist der Differenzquotienten
$$
\frac{(2 + h)^3 - 8}{h} = \frac{12h + 6h^2 + h^3}{h} = 12 + 6h + h^2 .
$$
Wie $h \to 0$, die letzten beiden Terme $0$, also $f'(2) = 12$. Bevor der Faktor $h$ abgebrochen wird, hat der Grenzwert die unbestimmte Form $\dfrac{0}{0}$, wie immer bei der Berechnung eines Ableitung aus der Definition.
:::

:::definizione{#derivata-destra-sinistra titolo="Rechts und links abgeleitet"}
Der Grenzwert des Differenzquotienten nur als $h \to 0^+$ oder nur als $h \to 0^-$ zu nehmen, ergibt das **Rechts-Hand-Ableitung**bzw. das**Links-Hand-Ableitung** von $f$ bei $x_0$:
$$
f'_+(x_0) = \lim_{h \to 0^+} \frac{f(x_0 + h) - f(x_0)}{h} ,
\qquad
f'_-(x_0) = \lim_{h \to 0^-} \frac{f(x_0 + h) - f(x_0)}{h} .
$$
Wie im Kapitel über Grenzwerte gezeigt, existiert der beidseitige Grenzwert genau dann, wenn beide einseitigen Grenzwerte existieren und gleich sind. Daher ist $f$ an der Stelle $x_0$ *genau dann* differenzierbar, wenn die beiden einseitigen Ableitungen existieren, endlich sind und übereinstimmen. Für $f(x) = |x|$ und $x_0 = 0$ lautet der Differenzenquotient $\dfrac{|h|}{h}$. Er ist gleich $1$ für $h > 0$ und gleich $-1$ für $h < 0$. Somit gilt $f'_+(0) = 1$ und $f'_-(0) = -1$. Die Betragsfunktion $|x|$ ist also bei $0$ *nicht* differenzierbar.

Rechts- und linksseitige Ableitungen werden auch an den Endpunkten eines geschlossenen Intervalls verwendet. Wir sagen, dass $f$ auf $[a, b]$ differenzierbar ist, wenn es an jedem Punkt von $(a, b)$ differenzierbar ist und wenn es $f'_+(a)$ und $f'_-(b)$ gibt und endlich ist.
:::

:::definizione{#funzione-derivata titolo="Ableitungsfunktion"}
Wenn $f$ an jedem Punkt eines Intervalls differenzierbar ist, wird davon ausgegangen, dass es sich um ein differenzierbares Intervall handelt. In diesem Fall gibt die Zuordnung zu jeder $x$ die Zahl $f'(x)$ eine neue Funktion, die **Ableitungsfunktion** $f'$. Für $f(x) = x^2$ und $x$ ist der Differenzquotienten
$$
\frac{(x + h)^2 - x^2}{h} = \frac{2xh + h^2}{h} = 2x + h ,
$$
die auf $2x$ als $h \to 0$ neigt. Also gilt $f'(x) = 2x$. Diese Formel gibt die Ableitung von $x^2$ an jedem beliebigen Punkt, ohne der Grenzwert wieder zu nehmen. Zum Beispiel $f'(1) = 2$, $f'(-3) = -6$ und $f'(0) = 0$.
:::

## Geometrische Bedeutung und Tangente

:::definizione{#retta-tangente titolo="Tangente"}
$h$ nähert sich $0$, der Punkt $Q$ bewegt sich entlang des Graphen in Richtung $P$, und die Sekantlinie $PQ$ dreht sich um $P$. Wenn $f$ bei $x_0$ differenzierbar ist, nähert sich die Steigung der Sekantlinie $f'(x_0)$. Die **Tangente** zum Graphen $f$ an der Stelle $P\big( x_0, f(x_0) \big)$ ist die Linie, die durch $P$ verläuft und Steigung $f'(x_0)$ hat:
$$
y - f(x_0) = f'(x_0)\,(x - x_0) .
$$
Daher gilt $f'(x_0)$ die Steigung der Tangente am Abszissepunkt $x_0$; Dies ist die **geometrische Bedeutung** der Ableitung. Für $f(x) = x^2$ und $x_0 = 1$ es gilt $f(1) = 1$ und $f'(1) = 2$, so dass der Tangens ist
$$
y - 1 = 2\,(x - 1) ,
\qquad
\text{also}
\qquad
y = 2x - 1 .
$$
Wenn $f'(x_0) = 0$, ist die Tangente horizontal. Für $x^2$ geschieht dies bei $x_0 = 0$, wo die Tangente die $x$-Achse ist.

::grafico{f="x^2;2*x-1" punti="1,1,pieno,P" xmin=-2 xmax=4 ymin=-2 ymax=12 legenda="y = x^2;y = 2x - 1" titolo="Die Tangente an den Graphen von $x^2$ im Punkt $P(1, 1)$ hat die Steigung $f'(1) = 2$. Die Sekanten durch $P$ nähern sich ihr, wenn $h$ gegen $0$ strebt"}

:::

:::osservazione{#retta-normale titolo="Tangentenwinkel und normale Gerade"}
Die Steigung einer Geraden ist die trigonometrische Tangens des Winkels $\alpha$, die die Gerade mit der positiven $x$-Achse macht. $f'(x_0) = \tan \alpha$, wobei $\alpha$ der Winkel ist, den die Tangente mit der Achse bildet. Für $f(x) = x^2$ haben wir $f'\left( \dfrac{1}{2} \right) = 1$, also macht die Tangente am Punkt mit der horizontalen Koordinaten $\dfrac{1}{2}$ einen Winkel von $\dfrac{\pi}{4}$ mit der $x$-Achse.

Die **Normale** zu einem Graphen bei $P$ ist die Gerade senkrecht zur Tangente bei $P$. Zwei Geraden sind senkrecht, wenn das Produkt ihrer Steigungen $-1$ ist, also wenn $f'(x_0) \neq 0$, die Normale Neigung $-\dfrac{1}{f'(x_0)}$ hat. Für $x^2$ bei der Punkt $(1, 1)$ ist die Normale $y - 1 = -\dfrac{1}{2}\,(x - 1)$, d.h. $y = -\dfrac{x}{2} + \dfrac{3}{2}$.
:::

## Stetigkeit und Differenzierbarkeit

::::teorema{#derivabilita-continuita titolo="Stetigkeit differenzierbarer Funktionen"}
Wenn $f$ in $x_0$ differenziert werden kann, dann $f$ ist in $x_0$ stetig.

Vom Theorem folgt, dass eine Funktion *nicht* in $x_0$ nicht differenziert werden kann in $x_0$. Zum Beispiel ist die Funktion, die $x$ für $x \leq 0$ und $x + 1$ für $x > 0$ wert ist, in $0$ ein Sprung, weil der rechtsseitige Grenzwert $1$ und $f(0) = 0$ ist, so dass es nicht in $0$ differenziert werden kann, und es ist nicht notwendig, das Verhältnis zu berechnen.

:::dimostrazione
Die Idee ist, den Schritt in der Funktion als Produkt des Differenzquotienten und $h$ zu schreiben. Für $h \neq 0$ ist die Identität wert
$$
f(x_0 + h) - f(x_0) = \frac{f(x_0 + h) - f(x_0)}{h} \cdot h .
$$
Als $h \to 0$ nähert sich der erste Faktor $f'(x_0)$, was endlich ist, weil $f$ bei $x_0$ differenzierbar ist und der zweite Faktor $0$ nähert. Nach dem Produktgesetz für Grenzwerte nähert sich daher die rechte Seite $f'(x_0) \cdot 0 = 0$. Daraus folgt, dass
$$
\lim_{h \to 0} f(x_0 + h) = f(x_0) .
$$
Mit der Einstellung $x = x_0 + h$ wird diese Gleichheit in $\displaystyle\lim_{x \to x_0} f(x) = f(x_0)$ verwandelt, was die Definition der Stetigkeit bei $x_0$ ist.
:::
::::

:::attenzione
Eine stetige Funktion an einem Punkt kann nicht an diesem Punkt differenziert werden. Die Funktion $f(x) = |x|$ ist stetig bei $0$, weil $\displaystyle\lim_{x \to 0} |x| = 0 = f(0)$, aber seine rechte Ableitung ist $1$ und seine linke Ableitung ist $-1$, so dass bei $0$ ist es *nicht* differenzierbar. Die Steigung des Graphen ändert sich abrupt von $-1$ auf $1$ und bei $(0, 0)$ gibt es keine Tangente.

::grafico{f="abs(x)" punti="0,0,pieno" xmin=-3 xmax=3 ymin=-1 ymax=3 uguale=1 titolo="Der Graph von $|x|$ ist bei $0$ stetig, hat aber links die Steigung $-1$ und rechts die Steigung $1$. Daher ist die Funktion bei $(0, 0)$ nicht differenzierbar"}

:::

## Grundlegende Ableitungen

:::teorema{#derivate-fondamentali titolo="Ableitungen elementarer Funktionen"}
Die folgenden Formeln halten an den angegebenen Punkten

| $f(x)$ | $f'(x)$ | wobei |
| --- | --- | --- |
| $k$ (konstant) | $0$ | $x \in \mathbb{R}$ |
| $x^n$, mit $n$ Natur | $n\,x^{n-1}$ | $x \in \mathbb{R}$ |
| $x^{a}$, mit $a$ Real | $a\,x^{a-1}$ | $x > 0$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $x > 0$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $x \neq 0$ |
| $\sin x$ | $\cos x$ | $x \in \mathbb{R}$ |
| $\cos x$ | $-\sin x$ | $x \in \mathbb{R}$ |
| $\tan x$ | $\dfrac{1}{\cos^2 x} = 1 + \tan^2 x$ | $x \neq \dfrac{\pi}{2} + k\pi$ |
| $e^{x}$ | $e^{x}$ | $x \in \mathbb{R}$ |
| $a^{x}$, mit $a > 0$ | $a^{x} \ln a$ | $x \in \mathbb{R}$ |
| $\ln x$ | $\dfrac{1}{x}$ | $x > 0$ |
| $\log_a x$, mit $a > 0$, $a \neq 1$ | $\dfrac{1}{x \ln a}$ | $x > 0$ |
| $\arcsin x$ | $\dfrac{1}{\sqrt{1 - x^2}}$ | $-1 < x < 1$ |
| $\arccos x$ | $-\dfrac{1}{\sqrt{1 - x^2}}$ | $-1 < x < 1$ |
| $\arctan x$ | $\dfrac{1}{1 + x^2}$ | $x \in \mathbb{R}$ |

Die Tabelle erlaubt es, die elementaren Funktionen ohne Berechnung von Grenzwerten zu bestimmen. Zum Beispiel $\left( x^5 \right)' = 5x^4$ und $\left( \sqrt[3]{x} \right)' = \left( x^{\frac{1}{3}} \right)' = \dfrac{1}{3}\,x^{-\frac{2}{3}} = \dfrac{1}{3\sqrt[3]{x^2}}$ für $x > 0$. Die Formeln der Konstante, der Potenzen mit natürlichen Exponent, des Sinus, des Kosinus, des Exponentiells und des natürlichen Logarithmus zeigen sich durch die Definition der Ableitung; die anderen werden durch die Regeln der Ableitung gewonnen.
:::

::::teorema{#derivate-costante-potenze titolo="Aus der Konstante und den Potenzen getrieben"}
Für jeden echten $x$ haben wir
$$
(k)' = 0 ,
\qquad
\left( x^n \right)' = n\,x^{n-1} \quad \text{mit } n \text{ natürlich, } n \geq 1 .
$$
Insbesondere $(x)' = 1$, $\left( x^2 \right)' = 2x$ und $\left( x^3 \right)' = 3x^2$. Durch die Machtregel hat die Tangente zum Graphen $x^3$ bei $(1, 1)$ Steigung $3$, also seine Gleichung ist $y - 1 = 3\,(x - 1)$, das heißt $y = 3x - 2$.

:::dimostrazione
Für die konstante Funktion $f(x) = k$ beträgt der Differenzquotienten $\dfrac{k - k}{h} = 0$ pro $h \neq 0$, also dessen Rand $0$.

Für $f(x) = x^n$ ist die Idee, $(x + h)^n$ mit dem binomialen Theorem und Faktor aus $h$ zu erweitern. Die Erweiterung ist
$$
(x + h)^n = x^n + n\,x^{n-1} h + \binom{n}{2} x^{n-2} h^2 + \dots + h^n ,
$$
wobei jeder Term nach den ersten beiden einen Faktor von $h^2$ enthält. $x^n$ subtrahieren und durch $h$ dividieren
$$
\frac{(x + h)^n - x^n}{h} = n\,x^{n-1} + h \left( \binom{n}{2} x^{n-2} + \dots + h^{n-2} \right) .
$$
Der Faktor, der $h$ multipliziert, nähert sich $\dbinom{n}{2} x^{n-2}$, was endlich ist, und der zweite Term nähert sich $0$. Daher nähert sich der Differenzquotient $n\,x^{n-1}$. Für $n = 3$ ergibt die Berechnung $\dfrac{(x + h)^3 - x^3}{h} = \dfrac{3x^2 h + 3x h^2 + h^3}{h} = 3x^2 + 3xh + h^2$, die $3x^2$ nähert.
:::
::::

:::richiamo{titolo="Wichtige Grenzwerte"}
Valgono
$$
\lim_{h \to 0} \frac{\sin h}{h} = 1 ,
\qquad
\lim_{h \to 0} \frac{1 - \cos h}{h} = 0 ,
\qquad
\lim_{h \to 0} \frac{e^{h} - 1}{h} = 1 ,
\qquad
\lim_{t \to 0} \frac{\ln (1 + t)}{t} = 1 .
$$
:::

::::teorema{#derivate-seno-coseno titolo="Aus Sinusn und Kosinus"}
Für jeden echten $x$, mit $x$ gemessen in Radianten, haben wir
$$
(\sin x)' = \cos x ,
\qquad
(\cos x)' = -\sin x .
$$
Zum Beispiel hat Tangente im Diagramm von $\sin x$ im Ursprung Steigung $\cos 0 = 1$, und ist daher die Winkelhalbierendein $y = x$. Nahe bei $0$ sind den Sinusdiagramme und diese Gerade fast überlappen; aus diesem Grund $\sin x \approx x$, wenn $x$ klein ist.

::grafico{f="sin(x);x" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-2 ymax=2 uguale=1 legenda="y = \sin x;y = x" titolo="Die Tangente an den Graphen von $\sin x$ im Ursprung ist die Gerade $y = x$, weil $(\sin x)' = \cos x$ den Wert $1$ bei $0$ annimmt"}

:::dimostrazione
Die Idee ist, die Winkelzugabe Formel für Sinus zu verwenden und dann den bekannten Grenzwertn anzuwenden. Da $\sin(x + h) = \sin x \cos h + \cos x \sin h$ ist der Differenzquotienten für Sinus
$$
\begin{aligned}
\frac{\sin(x + h) - \sin x}{h}
&= \frac{\sin x \cos h - \sin x + \cos x \sin h}{h} \\[6pt]
&= -\sin x \cdot \frac{1 - \cos h}{h} + \cos x \cdot \frac{\sin h}{h} .
\end{aligned}
$$
Wie $h \to 0$, nähert sich der erste Quotient $0$ und der zweite nähert sich $1$ nach den Standardgrenzwerte. Der Wert von $x$ ist fixiert, also sind $\sin x$ und $\cos x$ Konstanten, und der Differenzquotienten nähert sich $-\sin x \cdot 0 + \cos x \cdot 1 = \cos x$.

Für Cosin verwenden wir $\cos(x + h) = \cos x \cos h - \sin x \sin h$. Ebenso
$$
\frac{\cos(x + h) - \cos x}{h} = -\cos x \cdot \frac{1 - \cos h}{h} - \sin x \cdot \frac{\sin h}{h} ,
$$
mit einer Neigung von $-\cos x \cdot 0 - \sin x \cdot 1 = -\sin x$.
:::
::::

::::teorema{#derivate-esponenziale-logaritmo titolo="Entwässerung von Expennen und Logarithmus"}
Valgono
$$
\left( e^{x} \right)' = e^{x} \quad \text{für alle } x \text{ reell} ,
\qquad
(\ln x)' = \frac{1}{x} \quad \text{für alle } x > 0 .
$$
Die Funktion $e^{x}$ fällt somit mit ihrer Ableitung zusammen. In Punkt $(0, 1)$ hat die Tangente in der Abbildung von $e^{x}$ Winkelkennzahl $e^{0} = 1$ und $y = x + 1$; in Punkt $(1, 0)$ ist die Tangente in der Abbildung von $\ln x$ Winkelkennzahl $1$ und $y = x - 1$.

:::dimostrazione
Für die Exponentialfunktion nutzen Sie die Immobilie $e^{x + h} = e^{x} \cdot e^{h}$ und Faktor $e^{x}$:
$$
\frac{e^{x + h} - e^{x}}{h} = e^{x} \cdot \frac{e^{h} - 1}{h} .
$$
Bei des bekannten Grenzwerts nähert sich der zweite Faktor $1$, so dass der Differenzquotienten $e^{x}$ annimmt.

Für den Logarithmus, mit $x > 0$, ist der Unterschied von zwei Logarithmen der Logarithmus des Quotienten, so
$$
\frac{\ln(x + h) - \ln x}{h} = \frac{1}{h} \ln \left( 1 + \frac{h}{x} \right) = \frac{1}{x} \cdot \frac{\ln\left( 1 + \dfrac{h}{x} \right)}{\dfrac{h}{x}} ,
$$
wobei der letzte Schritt Multiplikation und Division bis $x$ verwendet. Es stellt sich $t = \dfrac{h}{x}$. Da $x$ feststeht, $t \to 0$ als $h \to 0$, und durch die Normgrenze der Quotient $\dfrac{\ln(1 + t)}{t}$ nähert sich $1$. Daher nähert sich der Differenzquotient $\dfrac{1}{x}$.
:::
::::

## Ableitungsregeln

:::teorema{#regole-somma-prodotto titolo="Betrag der Summe und des Produkts"}
$f$ und $g$ werden bei $x$ differenzierbar und $k$ eine reelle Zahl sein. Dann sind $k f$, $f + g$ und $f g$ differenzierbar auf $x$, mit
$$
(k f)' = k f' ,
\qquad
(f + g)' = f' + g' ,
\qquad
(f g)' = f' g + f g' .
$$
Die ersten beiden Regeln erlauben es uns, einen polynomen Term nach Term zu unterscheiden. Zum Beispiel
$$
\left( 3x^2 - 5x + 2 \right)' = 6x - 5 ,
\qquad
\left( x^2 \sin x \right)' = 2x \sin x + x^2 \cos x ,
\qquad
\left( x\,e^{x} \right)' = e^{x} + x\,e^{x} = (x + 1)\,e^{x} .
$$
Die drei Regeln ergeben sich aus der Definition von Ableitungen mit Theoremen über der Grenzwert von Summe und Produkt; für das Produkt wird hinzugefügt und $f(x + h)\,g(x)$ in den Zähler des Zusatzberichts entfernt.
:::

:::attenzione
Die Ableitung eines Produkts unterscheidet sich im Allgemeinen vom Produkt der Ableitungen. Für $f(x) = g(x) = x$ ist das Produkt $x^2$, dessen Ableitung $2x$ ist, während das Produkt $1 \cdot 1 = 1$ ist. Die Produktregel gibt das richtige Ergebnis, $1 \cdot x + x \cdot 1 = 2x$.
:::

:::teorema{#regola-quoziente titolo="Quotient-Abweichung"}
$f$ und $g$ werden bei $x$ differenzierbar sein, mit $g(x) \neq 0$. Dann ist $\dfrac{f}{g}$ in $x$ differenzierbar und
$$
\left( \frac{f}{g} \right)' = \frac{f' g - f g'}{g^2} .
$$
Die Einstellung $f = 1$ gibt den Sonderfall $\left( \dfrac{1}{g} \right)' = -\dfrac{g'}{g^2}$. Wie die Produktregel folgt auch die Quotientregel aus der Definition der Ableitung. Zum Beispiel
$$
\left( \frac{x - 1}{x + 2} \right)' = \frac{1 \cdot (x + 2) - (x - 1) \cdot 1}{(x + 2)^2} = \frac{3}{(x + 2)^2} \qquad \text{für } x \neq -2 .
$$
Die gleiche Regel gibt die Ableitung der Tangensfunktion an. Für $x \neq \dfrac{\pi}{2} + k\pi$ gilt
$$
(\tan x)' = \left( \frac{\sin x}{\cos x} \right)' = \frac{\cos x \cdot \cos x - \sin x \cdot (-\sin x)}{\cos^2 x} = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \frac{1}{\cos^2 x} .
$$
Die Division jedes Terms im Zähler von $\dfrac{\cos^2 x + \sin^2 x}{\cos^2 x}$ durch den Nenner gibt auch die Form $1 + \tan^2 x$.
:::

:::teorema{#derivata-funzione-composta titolo="Ableitung der verketteten Funktion"}
$g$ bei $x$ differenzierbar sein und $f$ bei $g(x)$ differenzierbar sein. Dann ist die Composite-Funktion $y = f\big( g(x) \big)$ bei $x$ differenzierbar und
$$
\Big( f\big( g(x) \big) \Big)' = f'\big( g(x) \big) \cdot g'(x) .
$$
Mit Worten, differenzieren Sie die äußere Funktion $f$, bewerten ihre Ableitung an der inneren Funktion $g(x)$ und multiplizieren Sie mit der Ableitung der inneren Funktion. Zum Beispiel
$$
\big( \sin (3x) \big)' = \cos (3x) \cdot 3 ,
\qquad
\left( \left( x^2 + 1 \right)^5 \right)' = 5 \left( x^2 + 1 \right)^4 \cdot 2x = 10x \left( x^2 + 1 \right)^4 ,
$$
$$
\left( e^{-x^2} \right)' = e^{-x^2} \cdot (-2x) ,
\qquad
\left( \ln \left( x^2 + 4 \right) \right)' = \frac{1}{x^2 + 4} \cdot 2x = \frac{2x}{x^2 + 4} .
$$
Im ersten Beispiel ist die äußere Funktion Sinus und die innere Funktion $3x$. Der Beweis wird auf dem College studiert.
:::

:::esempio{titolo="Grund- oder exponentielle Variablen"}
Da die Exponentialfunktion und der natürliche Logarithmus invers sind, kann jede Kraft mit einer positiven Basis als exponential mit Basis $e$ geschrieben und nach der Kettenregel differenziert werden.

- Für $a > 0$ gilt $a^{x} = e^{x \ln a}$, also $\left( a^{x} \right)' = e^{x \ln a} \cdot \ln a = a^{x} \ln a$. Zum Beispiel $\left( 2^{x} \right)' = 2^{x} \ln 2$.
- Für $x > 0$ und reell $a$, haben wir $x^{a} = e^{a \ln x}$, also $\left( x^{a} \right)' = e^{a \ln x} \cdot \dfrac{a}{x} = x^{a} \cdot \dfrac{a}{x} = a\,x^{a-1}$.
- Für $x > 0$ gilt $x^{x} = e^{x \ln x}$. Die Ableitung des Exponenten ist $\ln x + x \cdot \dfrac{1}{x} = \ln x + 1$ durch die Produktregel, also $\left( x^{x} \right)' = x^{x} (\ln x + 1)$.

Die ersten beiden Formeln rechtfertigen die entsprechenden Einträge in der Tabelle der Grundableitungen.
:::

:::teorema{#derivata-funzione-inversa titolo="Ableitung der Umkehrfunktion"}
$f$ wird in einem Intervall stetig sein und entweder streng zunehmen oder dort streng abnehmen, so dass es eine Umkehrfunktion $f^{-1}$ hat. Wenn $f$ bei $x_0$ mit $f'(x_0) \neq 0$ differenzierbar ist, dann ist $f^{-1}$ bei $y_0 = f(x_0)$ differenzierbar und
$$
\left( f^{-1} \right)'(y_0) = \frac{1}{f'(x_0)} .
$$
Das Diagramm von $f^{-1}$ ist die symmetrische Abbildung von $f$ gegenüber der Geraden $y = x$. Diese Symmetrie tauscht die Assys men mit den bestellten aus und verwandelt damit eine Kurvenzahl von $m$ in eine Kurvenzahl von $\dfrac{1}{m}$. Zum Beispiel $f(x) = x^3 + x$ abgeleitet $3x^2 + 1 > 0$, daher ist es streng wachsende und unumkehrbar; da $f(1) = 2$ und $f'(1) = 4$, es ist $\left( f^{-1} \right)'(2) = \dfrac{1}{4}$, obwohl keine Formel für $f^{-1}$ bekannt ist. Der Beweis wird auf dem College studiert.
:::

:::esempio{titolo="Arcino- und Arcantanthin-Renta"}
Die Funktion $y = \arcsin x$ für $-1 < x < 1$ ist die inverse von $x = \sin y$ mit $-\dfrac{\pi}{2} < y < \dfrac{\pi}{2}$. Bei der inversen Funktion Theorem,
$$
(\arcsin x)' = \frac{1}{(\sin y)'} = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - \sin^2 y}} = \frac{1}{\sqrt{1 - x^2}} ,
$$
$\cos y = \sqrt{1 - \sin^2 y}$, weil der Kosinus für $-\dfrac{\pi}{2} < y < \dfrac{\pi}{2}$ positiv ist. $y = \arctan x$ ist die Umkehrung von $x = \tan y$, und seit $(\tan y)' = 1 + \tan^2 y = 1 + x^2$ erhalten wir
$$
(\arctan x)' = \frac{1}{1 + x^2} .
$$
Die Tangente zum Graphen von $\arctan x$ am Ursprung hat zum Beispiel Steigung $1$ und ist die Gerade $y = x$.
:::

## Ableitungen höherer Ordnung

:::definizione{#derivate-successive titolo="Höhere Ableitungen"}
Wenn die Ableitungfunktion $f'$ selbst differenzierbar ist, wird ihre Ableitung als **zweite Ableitung** von $f$ bezeichnet und mit $f''$ bezeichnet. Wiederholte Differenzierung gibt die dritte Ableitung $f'''$, die vierte Ableitung $f^{(4)}$ und im Allgemeinen die **$n$th Ableitung** $f^{(n)}$. Für $f(x) = x^4 - 2x^3$ gilt
$$
f'(x) = 4x^3 - 6x^2 ,
\qquad
f''(x) = 12x^2 - 12x ,
\qquad
f'''(x) = 24x - 12 ,
\qquad
f^{(4)}(x) = 24 ,
$$
und alle höheren Ableitungen sind null. Die zweite Ableitung misst, wie sich die Steigung der Tangente ändert. Sein Vorzeichen bestimmt die Konkavität des Diagramms, wie in dem Argument über maximale, minimale, flexible und Kurvendiskussion; in der Physik ist die zweite Ableitung der Position die Beschleunigung.
:::

:::esempio{titolo="n-te"}
Mit $f(x) = e^{2x}$ multipliziert jede Ableitung mit $2$, mit der Regel der zusammengesetzten Funktion. Also $f'(x) = 2e^{2x}$, $f''(x) = 4e^{2x}$ und $f^{(n)}(x) = 2^n e^{2x}$, zum Beispiel $f^{(5)}(x) = 32\,e^{2x}$.

Bei $f(x) = \sin x$ wiederholen sich die Ableitungen in vier Zyklen:
$$
f'(x) = \cos x ,
\qquad
f''(x) = -\sin x ,
\qquad
f'''(x) = -\cos x ,
\qquad
f^{(4)}(x) = \sin x .
$$
Da $10 = 4 \cdot 2 + 2$ ist das zehnte Ableitung das gleiche wie die zweite Ableitung, was $f^{(10)}(x) = -\sin x$ ergibt.
:::

## Stellen ohne Ableitung

:::definizione{#punti-non-derivabilita titolo="Knickpunkte, Knicke und Senkrechte Tangenten-Schrauben"}
$f$ bei $x_0$ stetig sein und annehmen, es ist nicht differenzierbar bei $x_0$. Wir unterscheiden drei Fälle nach den Werten der rechten und linken Ableitungen.

- **Eckpunkt**: $f'_+(x_0)$ und $f'_-(x_0)$ sind unterschiedlich und mindestens einer ist endlich. An dieser Stelle hat der Graph zwei verschiedene Tangentenstrahlen.
- **Cusp**: Die beiden Ableitungen sind unendlich mit entgegengesetzten Vorzeichen, einer $+\infty$ und der anderen $-\infty$. Der Graph nähert sich dem Punkt mit einer vertikalen Tangente auf beiden Seiten und dreht sich um.
- **Hintergrund-Tensid-Wendepunkt**: Beide Ableitungen sind entweder $+\infty$ oder beides $-\infty$. Der Graph durchquert die vertikale Gerade $x = x_0$, die Tangente ist.

Für $f(x) = \left| x^2 - 4 \right|$ und $x_0 = 2$ beträgt der Differenzquotienten für kleine $h > 0$ $\dfrac{(2 + h)^2 - 4}{h} = 4 + h$ und für $h < 0$ $\dfrac{4 - (2 + h)^2}{h} = -4 - h$. So $f'_+(2) = 4$ und $f'_-(2) = -4$, und der Punkt $(2, 0)$ ist eine **Ecker**, mit einseitigen Tangenten $y = 4(x - 2)$ rechts und $y = -4(x - 2)$ links.

::grafico{f="abs(x^2-4)" punti="2,0,pieno;-2,0,pieno" xmin=-4 xmax=4 ymin=-2 ymax=8 titolo="Die Funktion $\left| x^2 - 4 \right|$ hat Knickstellen bei $x = 2$ und $x = -2$. Rechts- und linksseitige Ableitung haben dort die Werte $4$ und $-4$ in jeweils unterschiedlicher Reihenfolge"}

:::

:::esempio{titolo="Eine Spitze und ein Wendepunkt mit vertikaler Tangente"}
Für $f(x) = \sqrt[3]{x^2}$ und $x_0 = 0$ beträgt der Differenzquotienten
$$
\frac{\sqrt[3]{h^2}}{h} = \frac{1}{\sqrt[3]{h}} ,
$$
$+\infty$ als $h \to 0^+$ und $-\infty$ als $h \to 0^-$. Die beiden Ableitungen sind unendlich mit entgegengesetzten Vorzeichen, so dass der Ursprung ist ein **cusp**.

::grafico{f="cbrt(x^2)" punti="0,0,pieno" xmin=-4 xmax=4 ymin=-1 ymax=3 titolo="Die Funktion $\sqrt[3]{x^2}$ hat im Ursprung eine Spitze, weil die rechtsseitige Ableitung $+\infty$ und die linksseitige Ableitung $-\infty$ beträgt"}

Für $g(x) = \sqrt[3]{x}$ und $x_0 = 0$ beträgt der Differenzquotienten $\dfrac{\sqrt[3]{h}}{h} = \dfrac{1}{\sqrt[3]{h^2}}$, was positiv ist und $+\infty$ von rechts und links nähert. Der Ursprung ist daher ein **Wendepunkt mit einer vertikalen Tangente**, und die Tangente ist die $y$-Achse.

::grafico{f="cbrt(x)" punti="0,0,pieno" segmenti="0,-2,0,2" xmin=-4 xmax=4 ymin=-2 ymax=2 titolo="Die Funktion $\sqrt[3]{x}$ hat im Ursprung einen Wendepunkt mit senkrechter Tangente, weil beide einseitigen Ableitungen $+\infty$ sind und der Graph die Tangente $x = 0$ kreuzt"}

:::

:::teorema{#criterio-derivabilita titolo="Kriterium für Differenzierbarkeit"}
Lassen $f$ stetig sein bei $x_0$ und differenzierbar in einer Umgebung von $x_0$, außer möglicherweise bei $x_0$ selbst. Wenn der Grenzwert $\displaystyle\lim_{x \to x_0^+} f'(x) = \ell$ existiert, ob endlich oder unendlich, dann $f'_+(x_0) = \ell$. Das gleiche gilt für der linksseitige Grenzwert und die linke Ableitung.

Dieses Kriterium lässt uns die rechts- und linksseitigen Ableitungen finden, indem wir Grenzwerte der Ableitungfunktion ohne den Differenzquotient nehmen. Für $f(x) = x\,|x|$ haben wir $f(x) = x^2$ für $x \geq 0$ und $f(x) = -x^2$ für $x < 0$, also $f'(x) = 2x$ für $x > 0$ und $f'(x) = -2x$ für $x < 0$. Beide Ausdrücke nähern sich $0$ als $x \to 0$, also $f'_+(0) = f'_-(0) = 0$ und die Funktion ist **differential** bei $0$, mit $f'(0) = 0$. Dieses Kriterium ergibt sich aus dem Mittelwertsatz, der im Kapitel über Theoreme der Differentialrechnung behandelt wird.
:::

:::attenzione
Die Annahme der Stetigkeit bei $x_0$ ist notwendig. Die Funktion, die $x$ für $x \leq 0$ und $x + 1$ für $x > 0$ ergibt, hat die Ableitung $1$ an jedem anderen Punkt als $0$, also nähert sich $f'(x)$ von beiden Seiten $1$. Jedoch ist $f$ nicht in $0$ stetig und, für der Satz auf der Stetigkeit der abgeleiteten Funktionen, ist * nicht* in $0$ differenziert werden.
:::

## Differential

:::definizione{#differenziale titolo="Differential"}
$f$ bei $x_0$ differenzierbar sein und $h$ in der Variable ein Inkrement sein lassen. Die **differenzielle** von $f$ bei $x_0$ für den Schritt $h$ ist das Produkt
$$
df = f'(x_0) \cdot h .
$$
Für die Funktion $f(x) = x$ ist das Differential $dx = 1 \cdot h = h$, also wird der Inkrement in der Variable durch $dx$ bezeichnet und wir schreiben $dy = f'(x)\,dx$. Dies ist der Ursprung der Notation $f'(x) = \dfrac{dy}{dx}$.

Im Diagramm ist die Funktion $\Delta y = f(x_0 + h) - f(x_0)$-Erhöhung die Veränderung der Sortierung auf dem Diagramm, während die Differenz $dy$ die Veränderung der Sortierung auf der Tangente ist, weil die Tangente eine Steigung von $f'(x_0)$ hat. Der Unterschied $\Delta y - dy$, geteilt durch $h$, entspricht dem Differenzquotienten minus $f'(x_0)$ und nähert sich daher $0$ als $h \to 0$. Für kleine $h$ haben wir daher die Annäherung
$$
f(x_0 + h) \approx f(x_0) + f'(x_0)\,h .
$$
Zum Beispiel, mit $f(x) = \sqrt{x}$, $x_0 = 4$ und $h = 0{,}1$, haben Sie $f'(4) = \dfrac{1}{2\sqrt{4}} = \dfrac{1}{4}$ und
$$
\sqrt{4{,}1} \approx 2 + \frac{1}{4} \cdot 0{,}1 = 2{,}025 ,
$$
während der genaue Wert $2{,}0248\ldots$ ist

::grafico{f="x^2;2*x-1" punti="1,1,pieno,P;2,4,pieno;2,3,pieno" segmenti="1,1,2,1;2,1,2,4" etichette="2.15,2,dy;1.5,0.5,h" xmin=-1 xmax=3 ymin=-1 ymax=6 legenda="y = x^2;y = 2x - 1" titolo="Für $x^2$ mit $x_0 = 1$ und $h = 1$ ist der Funktionszuwachs $\Delta y = 4 - 1 = 3$. Das Differential entspricht dem Zuwachs entlang der Tangente, also $dy = 2 \cdot 1 = 2$"}

:::

:::esempio{titolo="Fehler in der Fläche eines Quadrats"}
Die Seite eines Quadrats misst $10\,\mathrm{cm}$ mit einem Fehler von $0{,}1\,\mathrm{cm}$. Die Fläche ist $A(\ell) = \ell^2$ und seine Ableitung ist $A'(\ell) = 2\ell$, so dass das Differential ist
$$
dA = 2\ell \cdot d\ell = 2 \cdot 10 \cdot 0{,}1 = 2\,\mathrm{cm^2} .
$$
Die genaue Änderung der Fläche beträgt $10{,}1^2 - 10^2 = 2{,}01\,\mathrm{cm^2}$ und unterscheidet sich vom Differenzwert von $0{,}01\,\mathrm{cm^2}$, d.h. von $(d\ell)^2$.
:::

## Anwendungen in der Physik

:::definizione{#velocita-accelerazione titolo="Geschwindigkeit und Beschleunigung in der Schnappschüssel"}
Ein Körper bewegt sich entlang einer Geraden und seine Position zur Zeit $t$ ist $s(t)$, genannt **Stunde Gesetz**. Die mittlere Geschwindigkeit zwischen den Momenten $t_0$ und $t_0 + \Delta t$ ist
$$
\frac{s(t_0 + \Delta t) - s(t_0)}{\Delta t} ,
$$
Das heißt, das inkrementale Verhältnis von $s$. Die **Instantgeschwindigkeit**ist ihr Grenzwert für $\Delta t \to 0$, also die Ableitung der Position; ebenso ist die**Instant Beschleunigung** die Ableitung der Geschwindigkeit:
$$
v(t) = s'(t) ,
\qquad
a(t) = v'(t) = s''(t) .
$$
Für das gleichmäßig beschleunigte Motorrad $s(t) = s_0 + v_0 t + \dfrac{1}{2}\,a\,t^2$ erhalten Sie $v(t) = v_0 + a\,t$ und konstante Beschleunigung $a$, die Formeln der Kinetik sind. Zum Beispiel, mit $s(t) = 2 + 3t + 4t^2$ in Metern und Sekunden, hat es $v(t) = 3 + 8t$ und $a(t) = 8\,\mathrm{m/s^2}$, sofort $t = 1\,\mathrm{s}$ der Körper befindet sich in $s(1) = 9\,\mathrm{m}$ und hat $v(1) = 11\,\mathrm{m/s}$ Geschwindigkeit.

::grafico{f="2+3*x+4*x^2;11*x-2" punti="1,9,pieno" xmin=-1 xmax=3 ymin=-12 ymax=48 nomi="t,s" legenda="s = 2 + 3t + 4t^2;s = 11t - 2" titolo="Im Graphen der Ortsfunktion $s(t) = 2 + 3t + 4t^2$ ist die Geschwindigkeit zum Zeitpunkt $t = 1$ die Tangentensteigung im Punkt $(1, 9)$, also $v(1) = 11$"}

:::

:::definizione{#intensita-corrente titolo="Stromstärke"}
$q(t)$ sei die Ladung, die von Zeit zu Zeit $0$ bis Zeit $t$ durch einen Querschnitt eines Leiters gegangen ist. Das Verhältnis $\dfrac{\Delta q}{\Delta t}$ ist der durchschnittliche Strom über das Zeitintervall $\Delta t$ und sein Grenzwert als $\Delta t \to 0$ ist der momentane **elektrische Strom**:
$$
i(t) = q'(t) .
$$
Wird die Ladung in Coulomb und in Sekundenzeit gemessen, wird der Strom in Ampere gemessen. Mit $q(t) = 2t^2 + t$ haben wir zum Beispiel $i(t) = 4t + 1$, also ist zum Zeitpunkt $t = 3\,\mathrm{s}$ der Strom $i(3) = 13\,\mathrm{A}$.
:::

:::osservazione{#derivata-come-rapidita titolo="Andere Größen, definiert als Ableitung"}
Jede physikalische Größe, die misst, wie schnell sich eine andere Größe mit der Zeit ändert, ist eine Ableitung in Bezug auf die Zeit. Macht ist die Ableitung der Arbeit, $P(t) = L'(t)$. Nach Faradays Gesetz ist die in einem Kreislauf induzierte elektrische Antriebskraft das Negativ der Ableitung des magnetischen Flusses, $\varepsilon(t) = -\Phi'(t)$. Zum Beispiel, wenn $\Phi(t) = 0{,}2\,t^2$ Weber, dann $\varepsilon(t) = -0{,}4\,t$ Volt, und sofort $t = 5\,\mathrm{s}$ die elektromotorische Kraft $-2\,\mathrm{V}$.
:::
