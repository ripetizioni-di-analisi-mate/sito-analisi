---
titolo: "Unbestimmte Integrale"
sommario: "Stammfunktionen und unbestimmtes Integral, direkte Integration und Integration verketteter Funktionen. Wir behandeln die Substitutionsregel, die partielle Integration und die Integration gebrochenrationaler Funktionen mit linearem oder quadratischem Nenner."
---

## Stammfunktionen und unbestimmtes Integral

:::definizione{#primitiva titolo="Stammfunktion"}
Im Kapitel über Ableitungen haben wir zu einer Funktion ihre Ableitung bestimmt. Hier lösen wir die umgekehrte Aufgabe. Wir suchen eine Funktion, deren Ableitung bekannt ist. Es sei $f$ eine Funktion auf einem Intervall $I$. Eine Funktion $F$, die auf $I$ differenzierbar ist, heißt **Stammfunktion** von $f$ auf $I$, wenn
$$
F'(x) = f(x) \qquad \text{für alle } x \text{ von } I .
$$
$F(x) = x^2$ ist zum Beispiel eine Stammfunktion von $f(x) = 2x$ auf $\mathbb{R}$, weil $\left( x^2 \right)' = 2x$. $x^2 + 5$ und $x^2 - 7$ sind auch Stammfunktionen von $2x$, weil die Ableitung einer Konstante $0$ ist. Eine Funktion, die eine Stammfunktion hat, hat also unendlich viele.
:::

:::richiamo{titolo="Funktionen mit abgeleiteten Nullen"}
Sowohl $g$ differenzierbar in einem Bereich von $I$, mit $g'(x) = 0$ pro $x$ von $I$. Dann ist $g$ konstant auf $I$.
:::

:::teorema{#primitive-di-una-funzione titolo="Stammfunktionen derselben Funktion"}
$F$ sei eine Stammfunktion von $f$ im Intervall $I$. Dann sind die Stammfunktionen von $f$ in $I$ *alle und nur* Funktionen
$$
F(x) + c , \qquad \text{mit } c \text{ reelle Zahl} .
$$
Jede Funktion $F(x) + c$ ist eine Stammfunktion, weil ihre Ableitung $F'(x) = f(x)$ ist. Wenn dagegen $G$ ein anderer Stammfunktionr ist, hat der Unterschied $G - F$ im gesamten Bereich $f - f = 0$ abgeleitet; für der Satz über die Funktionen mit nichts abgeleitet, das im Thema über die Theoremen der Differenzberechnung untersucht wird, ist der Unterschied somit eine konstante $c$ und $G = F + c$.

Die Graphen der Stammfunktionen sind also vertikale Verschiebungen voneinander. Die Stammfunktion von $f(x) = x^2 - 1$ sind zum Beispiel die Funktionen $\dfrac{x^3}{3} - x + c$. An jeder horizontalen Koordinaten haben ihre Graphen die gleiche Steigung, gleich $f(x)$.

::grafico{f="x^3/3-x;x^3/3-x+2" segmenti="2,0.667,2,2.667;-2,-0.667,-2,1.333" xmin=-3 xmax=3 ymin=-3 ymax=5 legenda="y = \dfrac{x^3}{3} - x;y = \dfrac{x^3}{3} - x + 2" titolo="Zwei Stammfunktionen von $f(x) = x^2 - 1$. Ihre Graphen haben an jeder Stelle den senkrechten Abstand $2$ und jeweils dieselbe Steigung $f(x)$"}

:::

:::definizione{#integrale-indefinito titolo="Unbestimmtes Integral"}
Die **unbestimmtes Integral** von $f$ ist die Menge aller Stammfunktionen $f$, und Sie schreiben
$$
\int f(x)\,dx = F(x) + c ,
$$
$F$ ist eine Stammfunktion von $f$ und $c$ eine willkürliche Konstante, die **konstante Integration** genannt wird. Die Funktion $f$ wird als **integrand** bezeichnet, und das Symbol $dx$ zeigt an, dass die Variable $x$ ist. Zum Beispiel
$$
\int 3x^2\,dx = x^3 + c ,
\qquad
\int \cos x\,dx = \sin x + c .
$$
Wir können jedes unbestimmte Integral überprüfen, indem wir das Ergebnis unterscheiden, weil die Ableitung von $F(x) + c$ dem Integrand entsprechen muss. Im ersten Beispiel, $\left( x^3 + c \right)' = 3x^2$.
:::

:::teorema{#esistenza-primitive titolo="Das Vorhandensein der Stammfunktion"}
Jede Funktion, die stetig in einem Intervall ist, hat eine Stammfunktion in diesem Intervall.

Die Funktionen, die in den Übungen auftreten, nämlich Polynome, rationale Funktionen, Wurzeln, exponentielle, logarithmische und trigonometrische Funktionen, sind in den Intervallen, in denen sie definiert sind, ununterbrochen, also in diesen Intervallen haben sie primitiv. Zum Beispiel $f(x) = \dfrac{1}{x^2 + 1}$ ist auf allen $\mathbb{R}$, so dass es eine Stammfunktion von $\mathbb{R}$; eine von ihnen ist $\arctan x$, wie aus der Tabelle der sofortigen Integranden. Der Satz zeigt sich mit dem Grundtheorem der vollständigen Berechnung, im Thema der definierten Vollkommenheiten.
:::

:::osservazione{#grafico-primitiva titolo="Vom Diagramm einer Funktion zum Diagramm einer Stammfunktion"}
Da $F'(x) = f(x)$ das Vorzeichen von $f$ das Vorzeichen der Ableitung von $F$ ist. Für das Kriterium der Monotonie ist eine Stammfunktion $F$ daher in den Intervallen, in denen $f > 0$ und monoton fallend in den Intervallen, in denen $f < 0$; in den Punkten, in denen $f$ das Vorzeichen ändert $F$ hat ein Maximum oder ein relatives Minimum, mit horizontaler Tangente.

$F(x) = (x - 1)\,e^{x}$ ist beispielsweise eine Stammfunktion von $f(x) = x\,e^{x}$, weil die Produktregel $F'(x) = e^{x} + (x - 1)\,e^{x} = x\,e^{x}$ gibt. Die Funktion $f$ ist für $x < 0$ negativ und positiv für $x > 0$, also $F$ sinkt für $x < 0$, erhöht sich für $x > 0$, und hat ein **Mindest** bei $x = 0$, wo $F(0) = -1$.

::grafico{f="x*exp(x);(x-1)*exp(x)" punti="0,-1,pieno;0,0,pieno" xmin=-4 xmax=2 ymin=-2 ymax=4 legenda="y = x\,e^{x};y = (x - 1)\,e^{x}" titolo="Die Stammfunktion $F(x) = (x - 1)\,e^{x}$ von $f(x) = x\,e^{x}$ hat bei $x = 0$ ein Minimum, weil $f$ dort von negativen zu positiven Werten wechselt"}

:::

:::osservazione{#primitiva-per-un-punto titolo="Ein Punkt geht zuerst durch"}
Unter den unendlich vielen Stammfunktionen von $f$ hat genau man einen Graphen, der durch einen gegebenen Punkt $P(x_0, y_0)$ mit $x_0$ im Intervall geht. Tatsächlich bestimmt die Bedingung $F(x_0) + c = y_0$ den Wert von $c$. Die Stammfunktion von $f(x) = 6x - 2$ sind zum Beispiel $3x^2 - 2x + c$. Die Stammfunktion, dessen Graph durch $P(1, 4)$ geht, erfüllt $3 - 2 + c = 4$, also $c = 3$, und das gewünschte Stammfunktion ist
$$
F(x) = 3x^2 - 2x + 3 .
$$

::grafico{f="3*x^2-2*x;3*x^2-2*x+3" punti="1,4,pieno,P" xmin=-2 xmax=3 ymin=-2 ymax=10 legenda="y = 3x^2 - 2x;y = 3x^2 - 2x + 3" titolo="Von den Stammfunktionen von $f(x) = 6x - 2$ verläuft der Graph von $F(x) = 3x^2 - 2x + 3$ durch $P(1, 4)$"}

:::

:::osservazione{#moto-da-accelerazione titolo="Geschwindigkeit und Position von der Beschleunigung"}
In der Physik ist die Geschwindigkeit die Ableitung der Position, und Beschleunigung die Ableitung der Geschwindigkeit, wie wir im Kapitel über Ableitungen gesehen. Die Geschwindigkeit $v(t)$ ist daher eine Stammfunktion der Beschleunigung $a(t)$ und die Positionsfunktion $s(t)$ eine Stammfunktion der Geschwindigkeit. Die Anfangsgeschwindigkeit und die Position bestimmen die Konstanten der Integration.

Zum Beispiel bewegt sich ein Körper mit Beschleunigung $a(t) = 6t - 2$, gemessen in $\mathrm{m/s^2}$, auf einer Geraden, und zum Zeitpunkt $t = 0$ liegt er bei $s = 0$ mit Geschwindigkeit $1\,\mathrm{m/s}$. Dann gilt
$$
v(t) = \int (6t - 2)\,dt = 3t^2 - 2t + c_1 ,
\qquad
v(0) = 1 \;\Longrightarrow\; c_1 = 1 ,
$$
$$
s(t) = \int \left( 3t^2 - 2t + 1 \right) dt = t^3 - t^2 + t + c_2 ,
\qquad
s(0) = 0 \;\Longrightarrow\; c_2 = 0 .
$$
In der Sekunde $t = 2\,\mathrm{s}$ befindet sich der Körper dann in $s(2) = 8 - 4 + 2 = 6\,\mathrm{m}$. Dies ist das erste Beispiel für die Differentialgleichung, d.h. die Gleichung, bei der die Unbekannte eine Funktion ist; die Differenzgleichungen werden im Thema des Arguments untersucht.

::grafico{f="x^3-x^2+x" punti="2,6,pieno" segmenti="2,0,2,6;0,6,2,6" xmin=-1 xmax=3 ymin=-2 ymax=10 nomi="t,s" legenda="s = t^3 - t^2 + t" titolo="Die Ortsfunktion $s(t) = t^3 - t^2 + t$ ist die Stammfunktion von $v(t) = 3t^2 - 2t + 1$ mit dem Wert $0$ für $t = 0$. Zum Zeitpunkt $t = 2$ befindet sich der Körper bei $s = 6$"}

:::

## Linearitätseigenschaften

:::teorema{#linearita titolo="Undefinierte Linearität des Integrals"}
$f$ und $g$ werden mit Stammfunktionen in einem Intervall und $k$ eine reelle Zahl sein lassen. Dann gilt
$$
\int k\,f(x)\,dx = k \int f(x)\,dx ,
\qquad
\int \big( f(x) + g(x) \big)\,dx = \int f(x)\,dx + \int g(x)\,dx .
$$
In Worten kann ein konstanter Faktor außerhalb des Integrals genommen werden, und das Integral einer Summe ist die Summe der Integralen. Die beiden Formeln folgen der konstanten Mehrfachregel und der Summenregel für Ableitungen. Durch Linearität können wir einen polynomen Term nach Termen integrieren:
$$
\int \left( 4x^3 - 6x + 2 \right) dx = 4 \cdot \frac{x^4}{4} - 6 \cdot \frac{x^2}{2} + 2x + c = x^4 - 3x^2 + 2x + c .
$$
Die Konstanten der Integration der einzelnen Terme ergeben eine einzige Konstante $c$.
:::

:::attenzione
Das Integral eines Produkts unterscheidet sich vom Produkt der Integralprodukte. Für $f(x) = g(x) = x$ ist das Produkt $x^2$, dessen Integral $\dfrac{x^3}{3} + c$ ist, während das Produkt der Stammfunktionen $\dfrac{x^2}{2} \cdot \dfrac{x^2}{2} = \dfrac{x^4}{4}$ hat Ableitung $x^3$, die sich von $x^2$. Um Produkte zu integrieren, verwenden wir Substitution und Integration durch Teile.
:::

## Grundintegrale

:::teorema{#integrali-immediati titolo="Grundintegrale"}
Das Lesen der Tabelle der Ableitungen der Elementarfunktionen in umgekehrter Reihenfolge gibt die **Grundintegralen** an, die in den Intervallen gültig sind, in denen die Funktionen definiert sind.

| $f(x)$ | $\displaystyle\int f(x)\,dx$ |
| --- | --- |
| $k$ (konstant) | $k\,x + c$ |
| $x^{a}$, mit $a \neq -1$ | $\dfrac{x^{a + 1}}{a + 1} + c$ |
| $\dfrac{1}{x}$ | $\ln \lvert x \rvert + c$ |
| $e^{x}$ | $e^{x} + c$ |
| $a^{x}$, mit $a > 0$ und $a \neq 1$ | $\dfrac{a^{x}}{\ln a} + c$ |
| $\sin x$ | $-\cos x + c$ |
| $\cos x$ | $\sin x + c$ |
| $\dfrac{1}{\cos^2 x}$ | $\tan x + c$ |
| $\dfrac{1}{\sin^2 x}$ | $-\dfrac{1}{\tan x} + c$ |
| $\dfrac{1}{1 + x^2}$ | $\arctan x + c$ |
| $\dfrac{1}{\sqrt{1 - x^2}}$ | $\arcsin x + c$ |

Wir können jede Zeile überprüfen, indem wir den Ausdruck in der zweiten Spalte unterscheiden. Zum Beispiel, $\left( \dfrac{x^{a + 1}}{a + 1} \right)' = \dfrac{(a + 1)\,x^{a}}{a + 1} = x^{a}$, und wir brauchen die Bedingung $a \neq -1$, denn wenn $a = -1$ der Nenner $a + 1$ Null ist.
:::

:::esempio{titolo="Wurzeln und Potenzen mit negativem Exponent"}
Die Machtregel gilt auch für Wurzeln und Gegenseitigkeit, vorausgesetzt wir schreiben sie zuerst als Potenzen. Für $x > 0$ hat man $\sqrt{x} = x^{\frac{1}{2}}$ und $\dfrac{1}{x^3} = x^{-3}$, also
$$
\begin{aligned}
\int \left( 3\sqrt{x} - \frac{2}{x^3} \right) dx
&= 3 \int x^{\frac{1}{2}}\,dx - 2 \int x^{-3}\,dx \\[6pt]
&= 3 \cdot \frac{x^{\frac{3}{2}}}{\frac{3}{2}} - 2 \cdot \frac{x^{-2}}{-2} + c \\[6pt]
&= 2\,x^{\frac{3}{2}} + \frac{1}{x^2} + c = 2x\sqrt{x} + \frac{1}{x^2} + c .
\end{aligned}
$$
Ebenso wie $\displaystyle\int \left( 2\cos x - 3\sin x \right) dx = 2\sin x + 3\cos x + c$ und $\displaystyle\int 2^{x}\,dx = \dfrac{2^{x}}{\ln 2} + c$.
:::

:::osservazione{#primitiva-reciproco titolo="Der Betrag im Stammfunktionen des gegenseitigen"}
Die Funktion $\dfrac{1}{x}$ ist für $x \neq 0$ definiert, also auf den beiden Intervallen $x < 0$ und $x > 0$. Für $x > 0$ gilt $(\ln x)' = \dfrac{1}{x}$. Für $x < 0$ ist der Logarithmus $\ln x$ nicht definiert, während $\ln(-x)$ definiert ist, und die Kettenregel gibt
$$
\big( \ln(-x) \big)' = \frac{1}{-x} \cdot (-1) = \frac{1}{x} .
$$
Wir können die beiden Formeln kombinieren, indem wir $\ln \lvert x \rvert$ schreiben, was eine Stammfunktion von $\dfrac{1}{x}$ auf jedem der beiden Intervalle ist.

::grafico{f="1/x;log(abs(x))" asintoti="x=0" xmin=-4 xmax=4 ymin=-3 ymax=3 legenda="y = \dfrac{1}{x};y = \ln |x|" titolo="Die Funktion $\ln |x|$ ist eine Stammfunktion von $\dfrac{1}{x}$ sowohl für $x < 0$ als auch für $x > 0$. Wo $\dfrac{1}{x}$ negativ ist, fällt die Stammfunktion, wo sie positiv ist, steigt sie"}

:::

:::osservazione{#primitiva-arcotangente titolo="Der Arcotinent als primitiv"}
Die Funktion $\dfrac{1}{1 + x^2}$ ist rational, während seine Stammfunktion $\arctan x$ eine umgekehrte Trigonometrie Funktion ist. Die Funktion ist integranda auf ganz $\mathbb{R}$ positiv, so dass der Argon immer größer wird; der Höchstwert der Integrandenfunktion beträgt $1$, in $x = 0$, und an diesem Punkt hat Tangente an der Argon-Graph $1$ Steigung. Dieses Integral dient für fragmentierte rationale Funktionen mit Nenner zweiten Grades ohne reelle Wurzeln.

::grafico{f="1/(1+x^2);atan(x)" punti="0,0,pieno;0,1,pieno" asintoti="y=1.5708;y=-1.5708" xmin=-5 xmax=5 ymin=-2 ymax=2 legenda="y = \dfrac{1}{1 + x^2};y = \arctan x" titolo="Die Funktion $\arctan x$ ist die Stammfunktion von $\dfrac{1}{1 + x^2}$ mit dem Wert $0$ bei $x = 0$. Ihre waagerechten Asymptoten sind $y = \dfrac{\pi}{2}$ und $y = -\dfrac{\pi}{2}$"}

:::

## Integrale verketteter Funktionen

:::teorema{#integrali-funzioni-composte titolo="Integrale verketteter Funktionen"}
$g$ sei eine differenzierbare Funktion mit stetiger Ableitung $g'$. Die Kettenregel enthält folgende Formeln:

| Funktion integriert | vollständig |
| --- | --- |
| $g(x)^{a} \cdot g'(x)$, mit $a \neq -1$ | $\dfrac{g(x)^{a + 1}}{a + 1} + c$ |
| $\dfrac{g'(x)}{g(x)}$ | $\ln \lvert g(x) \rvert + c$ |
| $e^{g(x)} \cdot g'(x)$ | $e^{g(x)} + c$ |
| $\sin g(x) \cdot g'(x)$ | $-\cos g(x) + c$ |
| $\cos g(x) \cdot g'(x)$ | $\sin g(x) + c$ |
| $\dfrac{g'(x)}{1 + g(x)^2}$ | $\arctan g(x) + c$ |
| $\dfrac{g'(x)}{\sqrt{1 - g(x)^2}}$ | $\arcsin g(x) + c$ |

Wir können jede Formel überprüfen, indem wir die rechte Seite unterscheiden. Die Ableitung von $e^{g(x)}$ beträgt zum Beispiel $e^{g(x)} \cdot g'(x)$. Die Formeln gelten, wenn der Integrand eine Funktion $g(x)$ und seine Ableitung $g'(x)$ als Faktor enthält. Zum Beispiel mit $g(x) = x^3 + 1$ und $g'(x) = 3x^2$,
$$
\int 3x^2 \left( x^3 + 1 \right)^4 dx = \frac{\left( x^3 + 1 \right)^5}{5} + c .
$$
:::

:::esempio{titolo="Abwärts der inneren Funktion, wenn keine Konstante vorhanden ist"}
Wenn die Ableitung $g'(x)$ im Integrand mit einem anderen konstanten Faktor erscheint, multiplizieren und teilen wir durch eine geeignete Zahl. Im Integral von $\dfrac{x}{x^2 + 4}$ ist die Ableitung des Nenners $2x$, also
$$
\int \frac{x}{x^2 + 4}\,dx = \frac{1}{2} \int \frac{2x}{x^2 + 4}\,dx = \frac{1}{2} \ln \left( x^2 + 4 \right) + c ,
$$
wo der Betrag unnötig ist, weil $x^2 + 4 > 0$. Ebenso, da die Ableitung von $-x^2$ $-2x$ beträgt,
$$
\int x\,e^{-x^2}\,dx = -\frac{1}{2} \int (-2x)\,e^{-x^2}\,dx = -\frac{1}{2}\,e^{-x^2} + c .
$$
Zwei weitere Beispiele sind $\displaystyle\int \sin^3 x \cos x\,dx = \dfrac{\sin^4 x}{4} + c$, mit $g(x) = \sin x$, und
$$
\int \tan x\,dx = \int \frac{\sin x}{\cos x}\,dx = -\int \frac{-\sin x}{\cos x}\,dx = -\ln \lvert \cos x \rvert + c .
$$
:::

:::teorema{#funzione-interna-lineare titolo="Interne Funktion erster Instanz"}
$F$ sei eine Stammfunktion von $f$ und $m$ und $q$ seien reelle Zahlen mit $m \neq 0$. Dann gilt
$$
\int f(m x + q)\,dx = \frac{1}{m}\,F(m x + q) + c .
$$
Dies ist die zusammengesetzte Funktionsformel mit $g(x) = m x + q$, dessen Ableitung die Konstante $m$ ist. Zum Beispiel
$$
\int \cos (3x)\,dx = \frac{\sin (3x)}{3} + c ,
\qquad
\int (2x - 1)^5\,dx = \frac{1}{2} \cdot \frac{(2x - 1)^6}{6} + c = \frac{(2x - 1)^6}{12} + c ,
$$
$$
\int \frac{1}{2x + 1}\,dx = \frac{1}{2} \ln \lvert 2x + 1 \rvert + c ,
\qquad
\int e^{-4x}\,dx = -\frac{1}{4}\,e^{-4x} + c .
$$
:::

:::attenzione
Die Potenzregel zur Integration einer Composite-Funktion erfordert den Faktor $g'(x)$. Im Integral von $\left( x^2 + 1 \right)^2$ fehlt der Faktor $2x$, und die Funktion $\dfrac{\left( x^2 + 1 \right)^3}{3}$ ist *nicht* eine Stammfunktion, da seine Ableitung $2x \left( x^2 + 1 \right)^2$ ist. Der Faktor $2x$ enthält die Variable, so dass Multiplikation und Division durch eine Konstante sie nicht liefern kann. In diesem Fall erweitern wir das Quadrat:
$$
\int \left( x^2 + 1 \right)^2 dx = \int \left( x^4 + 2x^2 + 1 \right) dx = \frac{x^5}{5} + \frac{2x^3}{3} + x + c .
$$
:::

## Integration durch Substitution

:::teorema{#integrazione-per-sostituzione titolo="Integration durch Substitution"}
$f$ stetig sein und $x = \varphi(t)$ eine invertierbare, differenzierbare Funktion mit stetiger Ableitung sein lassen. Dann gilt
$$
\int f(x)\,dx = \int f\big( \varphi(t) \big)\,\varphi'(t)\,dt ,
$$
und nach Berechnung des Integrals als rechte Seite kehrt man zu der Variable $x$ zurück, indem man $t = \varphi^{-1}(x)$ ersetzt. In der Praxis wird eine neue Variable $t$ gewählt, die die Funktion Integration einfacher macht, $x$ und $dx = \varphi'(t)\,dt$ in Funktion $t$ ausdrückt, sich im Vergleich zu $t$ integriert und auf $x$ zurückgesetzt. Die Formel folgt der Regel der Ableitung der zusammengesetzten Funktion; der Beweis wird an der Universität studiert.

Zum Beispiel im Integral von $\dfrac{1}{1 + \sqrt{x}}$, mit $x \geq 0$, Satz $t = \sqrt{x}$. Dann $x = t^2$, mit $t \geq 0$, und $dx = 2t\,dt$. Da $\dfrac{t}{1 + t} = \dfrac{(1 + t) - 1}{1 + t} = 1 - \dfrac{1}{1 + t}$ erreicht wird
$$
\begin{aligned}
\int \frac{1}{1 + \sqrt{x}}\,dx
&= \int \frac{2t}{1 + t}\,dt \\[6pt]
&= 2 \int \left( 1 - \frac{1}{1 + t} \right) dt \\[6pt]
&= 2t - 2 \ln (1 + t) + c \\[6pt]
&= 2\sqrt{x} - 2 \ln \left( 1 + \sqrt{x} \right) + c .
\end{aligned}
$$
Der Betrag ist überflüssig, weil $1 + t > 0$.
:::

:::esempio{titolo="Substitution für eine Wurzel ersten Grades"}
Im Integral von $x\sqrt{x + 1}$, mit $x \geq -1$ ist der Ausdruck unter der Quadratwurzel linear. Set $t = \sqrt{x + 1}$, das heißt, $x = t^2 - 1$, mit $t \geq 0$ und $dx = 2t\,dt$. Der Integrand wird $\left( t^2 - 1 \right) t$, also
$$
\begin{aligned}
\int x\sqrt{x + 1}\,dx
&= \int \left( t^2 - 1 \right) t \cdot 2t\,dt \\[6pt]
&= 2 \int \left( t^4 - t^2 \right) dt \\[6pt]
&= \frac{2}{5}\,t^5 - \frac{2}{3}\,t^3 + c \\[6pt]
&= \frac{2}{5}\,(x + 1)^{\frac{5}{2}} - \frac{2}{3}\,(x + 1)^{\frac{3}{2}} + c .
\end{aligned}
$$
Wir können auch Integrale von zusammengesetzten Funktionen durch Substitution bewerten. Im Integral von $3x^2 \left( x^3 + 1 \right)^4$ gibt die Einstellung $t = x^3 + 1$ $dt = 3x^2\,dx$ an, und das Integral wird $\displaystyle\int t^4\,dt = \dfrac{t^5}{5} + c$.
:::

:::esempio{titolo="Substitution durch Expendential"}
Im Integral von $\dfrac{e^{x}}{e^{2x} + 1}$, Satz $t = e^{x}$. Dann $dt = e^{x}\,dx$ und $e^{2x} = t^2$, also
$$
\int \frac{e^{x}}{e^{2x} + 1}\,dx = \int \frac{1}{t^2 + 1}\,dt = \arctan t + c = \arctan \left( e^{x} \right) + c .
$$
Die Differenzierung überprüft das Ergebnis, weil $\big( \arctan \left( e^{x} \right) \big)' = \dfrac{e^{x}}{1 + e^{2x}}$.
:::

## Partielle Integration

:::teorema{#integrazione-per-parti titolo="Partielle Integration"}
$f$ und $g$ werden auf einem Intervall mit stetigen Ableitungen differenzierbar sein. Dann gilt
$$
\int f(x)\,g'(x)\,dx = f(x)\,g(x) - \int f'(x)\,g(x)\,dx .
$$
Der Faktor $f(x)$ wird als **Finite Faktor**bezeichnet, und die Ableitung wird berechnet; der Faktor $g'(x)$ wird**Differentialfaktor** genannt, und er wird als eine Stammfunktion berechnet. Die Formel ergibt sich aus der Regel der Produkt-Ableitung. In der Tat $(f g)' = f' g + f g'$, dann $f g$ ist eine Stammfunktion $f' g + f g'$ und für Linearität $f g = \displaystyle\int f' g\,dx + \displaystyle\int f g'\,dx$, indem die erste Integral zu einem linken Seite erhalten Sie die Formel.

Die Formel ist nützlich, wenn das Integral rechts einfacher ist als das Original. Zum Beispiel, mit $f(x) = x$ und $g'(x) = \cos x$, es ist $f'(x) = 1$ und $g(x) = \sin x$, dann
$$
\int x \cos x\,dx = x \sin x - \int \sin x\,dx = x \sin x + \cos x + c .
$$
:::

:::osservazione{#scelta-fattori titolo="Auswahl des Faktors ’Ende’"}
Wir wählen den Faktor, um zu unterscheiden, so dass seine Ableitung einfacher ist.

- In einem Produkt aus einem Polynom und $e^{x}$, $\sin x$, oder $\cos x$ unterscheiden wir das Polynom, weil jede Differenzierung ihren Grad um $1$ senkt.
- In einem Produkt eines Polynoms und $\ln x$ oder $\arctan x$ unterscheiden wir den Logarithmus oder den Arktangent, weil seine Ableitung eine rationale Funktion ist.

So ergibt sich beispielsweise bei $\ln x$ und bei $1$ eine Differenzierung, bei $x > 0$
$$
\int \ln x\,dx = x \ln x - \int x \cdot \frac{1}{x}\,dx = x \ln x - x + c .
$$
$\arctan x$ unterscheiden und $1$ integrieren
$$
\int \arctan x\,dx = x \arctan x - \int \frac{x}{1 + x^2}\,dx = x \arctan x - \frac{1}{2} \ln \left( 1 + x^2 \right) + c .
$$
:::

:::esempio{titolo="Zwei Ergänzungen nach folgenden Teilen:"}
In der Integral von $x^2 e^{x}$ ist der Faktor $x^2$ und der Differenzfaktor $e^{x}$. Nach der ersten partielle Integration ist die Summe von $2x\,e^{x}$, die mit einer zweiten partielle Integration berechnet wird, unverändert geblieben:
$$
\begin{aligned}
\int x^2 e^{x}\,dx
&= x^2 e^{x} - \int 2x\,e^{x}\,dx \\[6pt]
&= x^2 e^{x} - \left( 2x\,e^{x} - \int 2\,e^{x}\,dx \right) \\[6pt]
&= x^2 e^{x} - 2x\,e^{x} + 2\,e^{x} + c \\[6pt]
&= \left( x^2 - 2x + 2 \right) e^{x} + c .
\end{aligned}
$$
:::

:::esempio{titolo="Ein Allround-Integral, das wieder auftauchte"}
Im Integral $I = \displaystyle\int e^{x} \sin x\,dx$ wählen wir $\sin x$ als Faktor, um zwei Teile zu unterscheiden und zu integrieren:
$$
\begin{aligned}
I
&= e^{x} \sin x - \int e^{x} \cos x\,dx \\[6pt]
&= e^{x} \sin x - \left( e^{x} \cos x + \int e^{x} \sin x\,dx \right) \\[6pt]
&= e^{x} \sin x - e^{x} \cos x - I .
\end{aligned}
$$
Nach zwei Schritten erscheint der originale Integral $I$ mit einem Minuszeichen. Die daraus resultierende Gleichheit ist eine Gleichung in der unbekannten $I$, die ergibt $2I = e^{x} (\sin x - \cos x)$ und damit
$$
\int e^{x} \sin x\,dx = \frac{e^{x} (\sin x - \cos x)}{2} + c .
$$
:::

## Gebrochen-rationale Funktionen mit linearem Nenner

:::definizione{#funzione-razionale-fratta titolo="Gebrochen-rationale Funktion"}
Eine **rationelle Funktion gebrochen** ist ein Quotient von zwei Polynomen $\dfrac{N(x)}{D(x)}$ mit $D$ Grad mindestens $1$. Wenn der Grad des Zählers größer oder gleich dem des Nenners ist, führen wir eine Polynomteilung durch. Dies ergibt einen Quotient $Q(x)$ und einen Rest von $R(x)$ Grad weniger als der von $D(x)$, mit
$$
\frac{N(x)}{D(x)} = Q(x) + \frac{R(x)}{D(x)} .
$$
Der Quotient ist ein Polynom, das Termin für Termin integriert. Der Bruch $\dfrac{R(x)}{D(x)}$ ist also noch zu ergänzen, wobei der Zählergrad geringer ist als der Nennergrad. Zum Beispiel $x^2 - 3$ geteilt $x + 1$ gibt Quotient $x - 1$ und Rest $-2$, weil $(x + 1)(x - 1) - 2 = x^2 - 3$;
$$
\frac{x^2 - 3}{x + 1} = x - 1 - \frac{2}{x + 1} .
$$
:::

:::teorema{#razionali-primo-grado titolo="Linearer Nenner"}
$m$, $q$ und $k$ sind reelle Zahlen mit $m \neq 0$. Nach der Formel für eine lineare innere Funktion,
$$
\int \frac{k}{m x + q}\,dx = \frac{k}{m} \ln \lvert m x + q \rvert + c .
$$
Wenn der Zähler einen Grad größer oder gleich $1$ hat, führen wir die Division zuerst durch. Zum Beispiel $3x + 1 = 3\,(x - 2) + 7$, dann
$$
\int \frac{3x + 1}{x - 2}\,dx = \int \left( 3 + \frac{7}{x - 2} \right) dx = 3x + 7 \ln \lvert x - 2 \rvert + c .
$$
Die vorige Division gibt auch
$$
\int \frac{x^2 - 3}{x + 1}\,dx = \int \left( x - 1 - \frac{2}{x + 1} \right) dx = \frac{x^2}{2} - x - 2 \ln \lvert x + 1 \rvert + c .
$$
:::

## Gebrochen-rationale Funktionen mit quadratischem Nenner

:::osservazione{#numeratore-derivata-denominatore titolo="Nummer des Zählers, der dem Nenner-Abgang entspricht"}
Es gilt als Integral von $\dfrac{p x + r}{D(x)}$, wobei $D(x)$ ein Trinom zweiten Grades mit dem ersten Koeffizienten $a$ ist und $\Delta$ diskriminiert. Der Zähler hat einen Wert von weniger als $2$; wenn der Wert größer oder gleich $2$ ist, würde zuerst die Teilung durchgeführt. Ist der Zähler die Ableitung des Nenners oder ein Vielfaches davon, so gilt die Formel $\displaystyle\int \dfrac{g'(x)}{g(x)}\,dx = \ln \lvert g(x) \rvert + c$ und dient nichts anderes. Zum Beispiel ist die Ableitung von $x^2 - 5x + 6$ $2x - 5$, also
$$
\int \frac{2x - 5}{x^2 - 5x + 6}\,dx = \ln \left\lvert x^2 - 5x + 6 \right\rvert + c .
$$
In den anderen Fällen hängt die Methode vom Vorzeichen $\Delta$ ab, wie die nächsten drei Theoreme zeigen.
:::

:::teorema{#razionali-delta-positivo titolo="Positive Diskriminante"}
Wenn $\Delta > 0$, der Nenner hat zwei verschiedene reelle Wurzeln $x_1$ und $x_2$ und Faktoren als $a\,(x - x_1)(x - x_2)$. Es gibt dann zwei Zahlen $A$ und $B$ so, dass
$$
\frac{p x + r}{a\,(x - x_1)(x - x_2)} = \frac{A}{x - x_1} + \frac{B}{x - x_2} ,
$$
und somit
$$
\int \frac{p x + r}{D(x)}\,dx = A \ln \lvert x - x_1 \rvert + B \ln \lvert x - x_2 \rvert + c .
$$
Die Brüche nach Seiten werden als **einfache Frakti bezeichnet**. Die Zahlen $A$ und $B$ die rechte Seite auf den gleichen Nenner reduziert und die Zähler gleicht; die Gleichheit gilt für jedes Mitglied $x$, und ersetzt $x = x_1$ und $x = x_2$ eine Gleichung für jede der beiden Zahlen.
:::

:::esempio{titolo="Partialbruchzerlegung"}
Der Nenner von $\dfrac{x + 7}{x^2 - x - 6}$ hat Diskriminante $\Delta = 1 + 24 = 25 > 0$ und Wurzeln $3$ und $-2$, also $x^2 - x - 6 = (x - 3)(x + 2)$. Wir suchen $A$ und $B$ so, dass
$$
\frac{x + 7}{(x - 3)(x + 2)} = \frac{A}{x - 3} + \frac{B}{x + 2} ,
\qquad \text{also} \qquad
x + 7 = A\,(x + 2) + B\,(x - 3) .
$$
Für $x = 3$ bekommen wir $10 = 5A$, also $A = 2$. Für $x = -2$ bekommen wir $5 = -5B$, also $B = -1$. Daher gilt
$$
\int \frac{x + 7}{x^2 - x - 6}\,dx = 2 \ln \lvert x - 3 \rvert - \ln \lvert x + 2 \rvert + c .
$$
Durch die Eigenschaften von Logarithmen können wir auch das Ergebnis als $\ln \dfrac{(x - 3)^2}{\lvert x + 2 \rvert} + c$ schreiben.
:::

:::teorema{#razionali-delta-nullo titolo="Verschwindende Diskriminante"}
Wenn $\Delta = 0$, der Nenner hat eine doppelte Wurzel $x_1$ und kann als $a\,(x - x_1)^2$ geschrieben werden. Der Zähler wird in Funktion von $x - x_1$, d. h. $p x + r = p\,(x - x_1) + (p x_1 + r)$, umgeschrieben, und der Bruch wird in zwei Terme mit der Stammfunktion Noten gebrochen:
$$
\int \frac{1}{x - x_1}\,dx = \ln \lvert x - x_1 \rvert + c ,
\qquad
\int \frac{1}{(x - x_1)^2}\,dx = -\frac{1}{x - x_1} + c .
$$
Das zweite Integral ist die einer Macht mit Exponenten $-2$ und einer linearen inneren Funktion. So sind zum Beispiel $x^2 - 4x + 4 = (x - 2)^2$ und $2x + 1 = 2\,(x - 2) + 5$
$$
\begin{aligned}
\int \frac{2x + 1}{x^2 - 4x + 4}\,dx
&= \int \left( \frac{2}{x - 2} + \frac{5}{(x - 2)^2} \right) dx \\[6pt]
&= 2 \ln \lvert x - 2 \rvert - \frac{5}{x - 2} + c .
\end{aligned}
$$
:::

:::teorema{#razionali-delta-negativo titolo="Negative Diskriminante"}
Wenn $\Delta < 0$, der Nenner hat keine reellen Wurzeln, und mit der Fertigstellung des Quadrats wird in Form $a \left( (x - h)^2 + k^2 \right)$, mit $k > 0$ geschrieben. Dann wird das Integral verwendet
$$
\int \frac{1}{(x - h)^2 + k^2}\,dx = \frac{1}{k} \arctan \frac{x - h}{k} + c ,
$$
die durch Faktorisierung $k^2$ aus dem Nenner folgt und die Formel für eine lineare innere Funktion auf das Integral von $\dfrac{1}{1 + t^2}$ mit $t = \dfrac{x - h}{k}$ anwendet. Zum Beispiel $x^2 + 2x + 5 = (x + 1)^2 + 4$, mit $h = -1$ und $k = 2$, so
$$
\int \frac{1}{x^2 + 2x + 5}\,dx = \frac{1}{2} \arctan \frac{x + 1}{2} + c .
$$
Wenn der Zähler erstklassig ist, wird zuerst die Ableitung des Nenners angezeigt, und der Bruch wird in einem Term mit dem Logarithmus und einem Term mit dem Arkustangens zerbrochen.

::grafico{f="1/(x^2+2*x+5);atan((x+1)/2)/2" punti="-1,0,pieno" xmin=-6 xmax=4 ymin=-1 ymax=1 legenda="y = \dfrac{1}{x^2 + 2x + 5};y = \dfrac{1}{2} \arctan \dfrac{x + 1}{2}" titolo="Die Stammfunktion $\dfrac{1}{2} \arctan \dfrac{x + 1}{2}$ von $\dfrac{1}{x^2 + 2x + 5}$ steigt wegen des positiven Integranden und hat bei $x = -1$ die größte Steigung"}

:::

:::esempio{titolo="Numerator ersten Grades und negative Diskriminierung"}
Im Integral von $\dfrac{2x + 3}{x^2 + 2x + 5}$ ist die Ableitung des Nenner $2x + 2$. Wir schreiben $2x + 3 = (2x + 2) + 1$ und teilen den Bruch:
$$
\begin{aligned}
\int \frac{2x + 3}{x^2 + 2x + 5}\,dx
&= \int \frac{2x + 2}{x^2 + 2x + 5}\,dx + \int \frac{1}{(x + 1)^2 + 4}\,dx \\[6pt]
&= \ln \left( x^2 + 2x + 5 \right) + \frac{1}{2} \arctan \frac{x + 1}{2} + c .
\end{aligned}
$$
Der Betrag im Logarithmus ist nicht notwendig, da ein quadratisches Trinom mit $\Delta < 0$ und ein positiver Leitwert immer positiv ist.
:::

:::attenzione
Ein Nenner zweiter Grades ohne reelle Wurzeln gibt einen Argonant, und der Logarithmus erscheint nur, wenn der Zähler die Ableitung des Nenners enthält. $\ln \left( x^2 + 4 \right)$ ist $\dfrac{2x}{x^2 + 4}$, also $\ln \left( x^2 + 4 \right)$ ist *nicht* eine Stammfunktion von $\dfrac{1}{x^2 + 4}$. Das richtige Stammfunktion mit $h = 0$ und $k = 2$ ist $\dfrac{1}{2} \arctan \dfrac{x}{2} + c$.
:::
