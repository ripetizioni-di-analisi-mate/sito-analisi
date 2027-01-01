---
titolo: "Grenzwerte und Stetigkeit"
sommario: "Was bedeutet es, dass eine Funktion gegen einen Wert strebt? Wie berechnet man Grenzwerte, welche Grenzwertsätze gelten und welche zusätzlichen Eigenschaften hat eine stetige Funktion?"
---

## Umgebungen und Häufungspunkte

:::definizione{#intorno titolo="Umgebung eines Punktes"}
Für $x_0 \in \mathbb{R}$ und $r > 0$ ist die **Umgebung** von $x_0$ mit Radius $r$ das offene Intervall
$$
I(x_0, r) = (x_0 - r,\; x_0 + r) = \{ x \in \mathbb{R} : |x - x_0| < r \}.
$$
Eine Umgebung von $+\infty$ ist ein nach rechts unbeschränktes Intervall $(a, +\infty)$. Eine Umgebung von $-\infty$ ist ein nach links unbeschränktes Intervall $(-\infty, a)$. Die Schreibweisen $|x - x_0| < r$ und $x \in (x_0 - r, x_0 + r)$ bedeuten *dasselbe*. Beide werden in Grenzwertdefinitionen verwendet.
:::

:::definizione{#punto-di-accumulazione titolo="Häufungspunkt"}
Ein Punkt $x_0 \in \mathbb{R}$ ist ein **Häufungspunkt** von $A \subseteq \mathbb{R}$, wenn *jede* Umgebung von $x_0$ *mindestens einen* Punkt aus $A$ enthält, der von $x_0$ verschieden ist. Der Punkt selbst muss nicht zu $A$ gehören. Der Grenzwert für $x \to x_0$ ist *nur* an einem Häufungspunkt des Definitionsbereichs sinnvoll.

- $A = (0, 1)$: Alle Punkte von $[0, 1]$ sind Häufungspunkte, auch die beiden Randpunkte $0$ und $1$, die nicht zu $A$ gehören.
- $A = \{1, 2, 3\}$: Es gibt keinen Häufungspunkt.
- $A = \mathbb{N}$: Es gibt keinen Häufungspunkt in $\mathbb{R}$. Nur der Grenzübergang $x \to +\infty$ ist sinnvoll.
:::

## Definition des Grenzwerts

:::definizione{#limite-finito titolo="Endlicher Grenzwert an einer Stelle"}
Gegeben seien eine Funktion $f : A \to \mathbb{R}$ und ein Häufungspunkt $x_0$ von $A$. Man schreibt $\displaystyle\lim_{x \to x_0} f(x) = L$ mit $L \in \mathbb{R}$, wenn es zu jedem $\varepsilon > 0$ ein $\delta > 0$ gibt, sodass für alle $x \in A$ gilt:
$$
0 < |x - x_0| < \delta \implies |f(x) - L| < \varepsilon .
$$
Für jeden noch so kleinen Abstand $\varepsilon$ von $L$ gibt es eine Umgebung von $x_0$, in der *alle* betrachteten Funktionswerte $f(x)$ von $L$ um weniger als $\varepsilon$ abweichen. Der Radius $\delta$ **hängt von** $\varepsilon$ **ab**. Die Bedingung $0 < |x - x_0|$ schließt $x_0$ aus. Deshalb **spielt** der Funktionswert $f(x_0)$ für den Grenzwert **keine Rolle**, selbst wenn er existiert.
:::

:::esempio{titolo="Nachweis mithilfe der Definition"}
Wir zeigen $\displaystyle\lim_{x \to 2} (3x - 1) = 5$. Sei $\varepsilon > 0$ beliebig. Wegen $|(3x - 1) - 5| = 3|x - 2|$ genügt die Wahl $\delta = \dfrac{\varepsilon}{3}$. Aus $|x - 2| < \dfrac{\varepsilon}{3}$ folgt dann $3|x - 2| < \varepsilon$.

::cursore{tipo="epsilon-delta" titolo="Für $|x - 2| < \delta$ mit $\delta = \dfrac{\varepsilon}{3}$ bleibt der Graph von $y = 3x - 1$ im Streifen $|y - 5| < \varepsilon$ (farbig markiertes Rechteck)"}

:::

:::esempio{titolo="Der Grenzwert ist unabhängig vom Funktionswert an der betrachteten Stelle"}
Die Funktion $f(x) = \dfrac{\sin x}{x}$ ist für $x \neq 0$ definiert und $0$ ist ein Häufungspunkt ihres Definitionsbereichs. Für $x \to 0$ gilt $f(x) \to 1$ (**wichtiger Grenzwert der Sinusfunktion**), obwohl $f(0)$ *nicht definiert ist*. Im Graphen fehlt der Punkt $(0, 1)$.

::grafico{f="sin(x)/x" xmin=-12 xmax=12 ymin=-0.5 ymax=1.3 punti="0,1,vuoto" titolo="Der Graph von $y = \dfrac{\sin x}{x}$ enthält den Punkt $(0, 1)$ nicht"}

:::

:::definizione{#limite-infinito titolo="Unendlicher Grenzwert und Grenzwert im Unendlichen"}
Die Definition bleibt im Aufbau gleich. Nur die Art der Umgebungen ändert sich.

- $\displaystyle\lim_{x \to x_0} f(x) = +\infty$ gilt, wenn es zu jedem $M > 0$ ein $\delta > 0$ gibt, sodass $0 < |x - x_0| < \delta \implies f(x) > M$.
- $\displaystyle\lim_{x \to +\infty} f(x) = L$ gilt bei einem nach oben unbeschränkten Definitionsbereich $A$, wenn es zu jedem $\varepsilon > 0$ ein $K > 0$ gibt, sodass $x > K \implies |f(x) - L| < \varepsilon$.
- $\displaystyle\lim_{x \to +\infty} f(x) = +\infty$ gilt, wenn es zu jedem $M > 0$ ein $K > 0$ gibt, sodass $x > K \implies f(x) > M$.

Für $-\infty$ schreibt man entsprechend $f(x) < -M$ oder $x < -K$. Alle Fälle lassen sich einheitlich formulieren. Zu jeder Umgebung $V$ des Grenzwerts gibt es eine Umgebung $U$ von $x_0$, sodass $f(x) \in V$ für alle $x \in U \cap A$ mit $x \neq x_0$ gilt.
:::

:::esempio
Sei $f(x) = \dfrac{1}{x^2}$. Für $x \to 0$ gilt bei beliebigem $M > 0$ die Ungleichung $\dfrac{1}{x^2} > M$, sofern $0 < |x| < \dfrac{1}{\sqrt{M}}$. Also gilt $f(x) \to +\infty$. Für $x \to +\infty$ gilt bei beliebigem $\varepsilon > 0$ die Ungleichung $\dfrac{1}{x^2} < \varepsilon$, sofern $x > \dfrac{1}{\sqrt{\varepsilon}}$. Also gilt $f(x) \to 0$.

::grafico{f="1/x^2" xmin=-4 xmax=4 ymin=-1 ymax=8 asintoti="x=0" titolo="Die Werte von $y = \dfrac{1}{x^2}$ wachsen für $x \to 0$ unbegrenzt und nähern sich dem Wert $0$ für $x \to \pm\infty$"}

:::

:::definizione{#limite-destro-sinistro titolo="Rechts- und linksseitiger Grenzwert"}
Der **rechtsseitige Grenzwert** $\displaystyle\lim_{x \to x_0^+} f(x)$ ist der Grenzwert der Einschränkung von $f$ auf die Punkte $x > x_0$. Für den **linksseitigen Grenzwert** $\displaystyle\lim_{x \to x_0^-} f(x)$ betrachtet man die Punkte $x < x_0$. Ist $x_0$ von beiden Seiten ein Häufungspunkt, so existiert der zweiseitige Grenzwert *genau dann*, wenn die beiden einseitigen Grenzwerte existieren und **übereinstimmen**. Einseitige Grenzwerte sind besonders nützlich, wenn rechts und links der Stelle verschiedene Funktionsvorschriften gelten oder ein Nenner dort das Vorzeichen wechselt.
:::

:::esempio
$\displaystyle\lim_{x \to 0^+} \frac{1}{x} = +\infty$ und $\displaystyle\lim_{x \to 0^-} \frac{1}{x} = -\infty$, also gibt es keinen Grenzwert für $x \to 0$.

::grafico{f="1/x" xmin=-4 xmax=4 ymin=-4 ymax=4 asintoti="x=0" titolo="Bei $y = \dfrac{1}{x}$ sind die beiden einseitigen Grenzwerte an der Stelle $0$ verschieden"}

:::

## Erste Grenzwertsätze

::::teorema{#unicita-del-limite titolo="Eindeutigkeit des Grenzwerts"}
Existiert der Grenzwert von $f$ für $x \to x_0$, so ist er **eindeutig**. Deshalb schreibt man $\lim f(x) = L$ mit einem Gleichheitszeichen und kann mit einem endlichen Grenzwert wie mit einer Zahl rechnen.

:::dimostrazione
Angenommen, es gäbe zwei verschiedene endliche Grenzwerte $L_1 \neq L_2$. Setze $\varepsilon = \dfrac{|L_1 - L_2|}{2} > 0$. Dann gibt es $\delta_1, \delta_2$ mit $|f(x) - L_i| < \varepsilon$ für $0 < |x - x_0| < \delta_i$. Zu $\delta = \min\{\delta_1, \delta_2\}$ gibt es ein $x \in A$ mit $0 < |x - x_0| < \delta$, weil $x_0$ ein Häufungspunkt ist. Damit folgt
$$
|L_1 - L_2| \leq |L_1 - f(x)| + |f(x) - L_2| < 2\varepsilon = |L_1 - L_2| ,
$$
ein **Widerspruch**. Bei einem unendlichen Grenzwert argumentiert man analog mit den entsprechenden Umgebungen.
:::
::::

::::teorema{#permanenza-del-segno titolo="Vorzeichenerhaltung"}
Gilt $\displaystyle\lim_{x \to x_0} f(x) = L > 0$ (auch im Fall $L = +\infty$), so gibt es eine Umgebung $U$ von $x_0$ mit $f(x) > 0$ für alle $x \in U \cap A$ mit $x \neq x_0$. Für $L < 0$ gilt entsprechend $f(x) < 0$. Aus dem Grenzwert lässt sich also auf das **Vorzeichen** der Funktion in der Nähe der betrachteten Stelle schließen. Dies nutzt man beim Nullstellensatz und bei der Untersuchung der Monotonie.

:::dimostrazione
Für endliches $L$ wenden wir die Definition mit $\varepsilon = \dfrac{L}{2} > 0$ an. Es gibt ein $\delta$ mit $|f(x) - L| < \dfrac{L}{2}$ für $0 < |x - x_0| < \delta$. Daraus folgt $f(x) > L - \dfrac{L}{2} = \dfrac{L}{2} > 0$. Für $L = +\infty$ verwenden wir die Definition mit $M = 1$.
:::
::::

:::attenzione
Der Satz erlaubt den Schluss vom Grenzwert auf das Vorzeichen, *nicht* umgekehrt. Gilt $f(x) > 0$ in einer punktierten Umgebung und existiert der Grenzwert, so folgt *nur* $L \geq 0$. Beispielsweise gilt $f(x) = x^2 > 0$ für $x \neq 0$, doch der Grenzwert an der Stelle $0$ ist $0$.
:::

::::teorema{#teorema-del-confronto titolo="Einschließungssatz"}
Gilt $g(x) \leq f(x) \leq h(x)$ in einer Umgebung von $x_0$ (mit möglicher Ausnahme von $x_0$) und gilt $g(x) \to L$ sowie $h(x) \to L$ mit $L \in \mathbb{R}$, so folgt $f(x) \to L$. Bei unendlichen Grenzwerten genügt *eine* Ungleichung. Aus $f(x) \geq g(x)$ und $g(x) \to +\infty$ folgt $f(x) \to +\infty$. Damit lässt sich ein Grenzwert auch ohne explizite Funktionsvorschrift berechnen. Mit diesem Satz beweist man die **wichtigen Grenzwerte**.

::grafico{f="x*sin(1/x);abs(x);-abs(x)" xmin=-1 xmax=1 ymin=-1 ymax=1 titolo="In der Ungleichung $-|x| \leq x \sin \dfrac{1}{x} \leq |x|$ streben die beiden äußeren Funktionen (gestrichelt und rot) gegen $0$ für $x \to 0$. Daher strebt auch $x \sin \dfrac{1}{x}$ gegen $0$"}

:::dimostrazione
Sei $\varepsilon > 0$ beliebig. Für $x$ hinreichend nahe bei $x_0$ gelten $L - \varepsilon < g(x)$ und $h(x) < L + \varepsilon$. Damit folgt
$$
L - \varepsilon < g(x) \leq f(x) \leq h(x) < L + \varepsilon ,
$$
also $|f(x) - L| < \varepsilon$.
:::
::::

:::teorema{#limitata-per-infinitesima titolo="Produkt aus einer beschränkten und einer gegen null strebenden Funktion"}
Gilt $|f(x)| \leq C$ in einer Umgebung von $x_0$ und gilt $g(x) \to 0$, so folgt $f(x)\,g(x) \to 0$. Dies ergibt sich aus dem **Einschließungssatz**, denn $0 \leq |f(x) g(x)| \leq C\,|g(x)| \to 0$.
$$
\lim_{x \to +\infty} \frac{\sin x}{x} = 0 \qquad\text{denn } |\sin x| \leq 1 \text{ und } \frac{1}{x} \to 0 .
$$
Der Grenzwert von $\sin x$ für $x \to +\infty$ existiert nicht. Der Satz setzt *nur* voraus, dass $\sin x$ **beschränkt** ist.

::grafico{f="sin(x)/x;1/x;-1/x" xmin=0 xmax=20 ymin=-0.6 ymax=1.2 titolo="Die Funktion $y = \dfrac{\sin x}{x}$ liegt zwischen $-\dfrac{1}{x}$ (rot) und $\dfrac{1}{x}$ (gestrichelt). Beide streben gegen $0$ für $x \to +\infty$"}

:::

## Rechenregeln für Grenzwerte und unbestimmte Formen

:::teorema{#algebra-dei-limiti titolo="Grenzwerte von Summen, Produkten und Quotienten"}
Wenn $f(x) \to L$ und $g(x) \to M$ mit $L, M \in \mathbb{R}$, dann
$$
\begin{gathered}
f(x) + g(x) \to L + M, \qquad f(x)\,g(x) \to L M, \\[4pt]
\frac{f(x)}{g(x)} \to \frac{L}{M} \quad \text{falls } M \neq 0 .
\end{gathered}
$$
Bei unendlichen Grenzwerten gelten die folgenden Rechenregeln. Dabei ist $L \in \mathbb{R}$ und $0^{+}$ bezeichnet eine Größe, die sich $0$ von der positiven Seite nähert. Die Fälle mit umgekehrten Vorzeichen behandelt man entsprechend.
$$
\begin{gathered}
L + \infty = +\infty, \qquad +\infty + \infty = +\infty, \\[4pt]
L \cdot (+\infty) = +\infty \ \ (L > 0), \qquad \frac{L}{\pm\infty} = 0, \\[6pt]
\frac{L}{0^{+}} = +\infty \ \ (L > 0).
\end{gathered}
$$
:::

:::definizione{#forme-indeterminate titolo="Unbestimmte Formen"}
$$
\begin{gathered}
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \\[6pt]
1^{\infty}, \qquad 0^{0}, \qquad \infty^{0}
\end{gathered}
$$
In diesen Fällen bestimmen die Grenzwerte der einzelnen Terme den Grenzwert des Gesamtausdrucks *nicht*. Für $x \to +\infty$ haben etwa die Quotienten $\dfrac{x}{x}$, $\dfrac{x^2}{x}$ und $\dfrac{x}{x^2}$ alle die Form $\dfrac{\infty}{\infty}$, ihre Grenzwerte sind jedoch $1$, $+\infty$ bzw. $0$. Zur Berechnung formt man den Ausdruck um, etwa durch Faktorisieren, Ausklammern des dominierenden Terms oder Rationalisieren, und nutzt bekannte Grenzwerte. Im Kapitel über Ableitungen kommen die Taylorformel und die Regel von de l’Hôpital hinzu.
:::

:::attenzione
$\dfrac{L}{0}$ mit $L \neq 0$ ist *keine* unbestimmte Form. Der Grenzwert ist **unendlich**, wobei sein Vorzeichen vom Vorzeichen von $L$ und davon abhängt, von welcher Seite sich der Nenner $0$ nähert. Beispielsweise gilt $\displaystyle\lim_{x \to 1^{+}} \frac{2}{x - 1} = +\infty$ und $\displaystyle\lim_{x \to 1^{-}} \frac{2}{x - 1} = -\infty$.
:::

:::esempio{titolo="Den dominierenden Term ausklammern"}
$$
\lim_{x \to +\infty} \frac{2x^3 - x}{5x^3 + x^2 + 1}
= \lim_{x \to +\infty} \frac{x^3\left(2 - \dfrac{1}{x^2}\right)}{x^3\left(5 + \dfrac{1}{x} + \dfrac{1}{x^3}\right)}
= \frac{2}{5}
$$
Nach dem Kürzen von $x^3$ streben die Terme $\dfrac{1}{x^2}$, $\dfrac{1}{x}$ und $\dfrac{1}{x^3}$ gegen $0$. Bei einem Quotienten aus Polynomen kommt es für $x \to \pm\infty$ *nur* auf die **Terme höchsten Grades** in Zähler und Nenner an.
:::

:::teorema{#limite-funzione-composta titolo="Grenzwert einer verketteten Funktion"}
Es gelte $g(x) \to y_0$ für $x \to x_0$ und $f(y) \to L$ für $y \to y_0$. Gilt außerdem $g(x) \neq y_0$ in einer punktierten Umgebung von $x_0$ (diese Bedingung ist *nicht notwendig*, wenn $f$ in $y_0$ stetig ist), so gilt $f(g(x)) \to L$ für $x \to x_0$. Der Satz rechtfertigt die Substitution $y = g(x)$ bei der Grenzwertberechnung. Durch diesen **Variablenwechsel** kann man bekannte Grenzwerte nutzen.
$$
\lim_{x \to 0} \frac{\sin 3x}{x}
= \lim_{x \to 0} 3 \cdot \frac{\sin 3x}{3x}
= 3 \cdot \lim_{y \to 0} \frac{\sin y}{y}
= 3
\qquad (y = 3x \to 0)
$$
:::

## Wichtige Grenzwerte

::::teorema{#limite-notevole-seno titolo="Wichtiger Grenzwert der Sinusfunktion"}
$$
\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}, \qquad
\lim_{x \to 0} \frac{\tan x}{x} = 1
$$
Der zweite Grenzwert folgt aus dem ersten, indem man den Bruch mit $1 + \cos x$ erweitert. So erhält man $\dfrac{1 - \cos x}{x^2} = \left(\dfrac{\sin x}{x}\right)^2 \dfrac{1}{1 + \cos x} \to \dfrac{1}{2}$. Der dritte folgt aus $\dfrac{\tan x}{x} = \dfrac{\sin x}{x} \cdot \dfrac{1}{\cos x}$.

:::dimostrazione
Für $0 < x < \dfrac{\pi}{2}$ betrachten wir einen Kreis mit Radius $1$. Das Dreieck mit den Eckpunkten $O$, $(1,0)$ und $(\cos x, \sin x)$ hat den Flächeninhalt $\dfrac{\sin x}{2}$, der Kreissektor mit dem Winkel $x$ den Flächeninhalt $\dfrac{x}{2}$ und das Dreieck mit den Eckpunkten $O$, $(1,0)$ und $(1, \tan x)$ den Flächeninhalt $\dfrac{\tan x}{2}$. Das erste Dreieck liegt im Kreissektor und dieser im zweiten Dreieck. Daher gilt $\sin x \leq x \leq \tan x$. Division durch $\sin x > 0$ liefert $1 \leq \dfrac{x}{\sin x} \leq \dfrac{1}{\cos x}$, also
$$
\cos x \leq \frac{\sin x}{x} \leq 1 .
$$
Für $x \to 0^+$ gilt $\cos x \to 1$. Aus dem **Einschließungssatz** folgt somit $\dfrac{\sin x}{x} \to 1$. Da die Funktion **gerade** ist, gilt dasselbe für $x \to 0^-$.

::grafico{curve="cos(t),sin(t),0,1.5708" xmin=-0.2 xmax=1.4 ymin=-0.2 ymax=1.2 uguale=1 segmenti="0,0,1,0.8423;1,0,1,0.8423;0.7648,0.6442,0.7648,0;0.7648,0.6442,1,0" punti="0.7648,0.6442,pieno;1,0.8423,pieno" etichette="0.6,0.25,sin x;1.04,0.4,tan x;0.2,0.06,x" titolo="Für $0 < x < \dfrac{\pi}{2}$ liegt das Dreieck mit den Eckpunkten $O$, $(1, 0)$ und $(\cos x, \sin x)$ im Kreissektor mit dem Winkel $x$. Dieser liegt im Dreieck mit den Eckpunkten $O$, $(1, 0)$ und $(1, \tan x)$"}

:::
::::

:::richiamo{titolo="Einschließungssatz"}
Gilt $g(x) \leq f(x) \leq h(x)$ in einer Umgebung von $x_0$ und gilt $g(x) \to L$ sowie $h(x) \to L$, so folgt $f(x) \to L$.
:::

:::teorema{#limiti-notevoli-esponenziale titolo="Wichtige Grenzwerte von Exponential- und Logarithmusfunktionen"}
$$
\begin{gathered}
\lim_{x \to \pm\infty} \left(1 + \frac{1}{x}\right)^{x} = e, \qquad
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1, \\[8pt]
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1, \qquad
\lim_{x \to 0} \frac{(1 + x)^{\alpha} - 1}{x} = \alpha \quad (\alpha \in \mathbb{R})
\end{gathered}
$$
Der erste Grenzwert überträgt die Definition der Zahl $e$ von Folgen auf Funktionen. Wir setzen ihn hier *voraus*. Der zweite folgt aus dem ersten mit der Substitution $x = \dfrac{1}{t}$. Wegen der **Stetigkeit des Logarithmus** gilt $\dfrac{\ln(1 + x)}{x} = \ln\left(\left(1 + \dfrac{1}{t}\right)^{t}\right) \to \ln e = 1$. Den dritten erhält man aus dem zweiten mit $y = e^x - 1$, also $x = \ln(1 + y)$. Damit ist $\dfrac{e^x - 1}{x} = \dfrac{y}{\ln(1 + y)} \to 1$. Für den vierten Grenzwert schreiben wir im Fall $\alpha \neq 0$ zunächst $(1 + x)^{\alpha} = e^{\alpha \ln(1 + x)}$ und erhalten
$$
\frac{(1 + x)^{\alpha} - 1}{x}
= \frac{e^{\alpha \ln(1 + x)} - 1}{\alpha \ln(1 + x)} \cdot \alpha \cdot \frac{\ln(1 + x)}{x}
\to 1 \cdot \alpha \cdot 1 ;
$$
Für $\alpha = 0$ ist der Quotient identisch null.
:::

:::esempio
$$
\lim_{x \to 0} \frac{e^{2x} - 1}{\sin x}
= \lim_{x \to 0} \frac{e^{2x} - 1}{2x} \cdot \frac{x}{\sin x} \cdot 2
= 1 \cdot 1 \cdot 2 = 2
$$
Mit einer geeigneten Substitution führt man jeden Faktor auf einen **wichtigen Grenzwert** zurück. Beim ersten nutzt man $2x \to 0$, beim zweiten den Kehrwert des bekannten Grenzwerts der Sinusfunktion.
:::

:::attenzione
Die angegebenen Grenzwerte gelten, wenn das Argument gegen $0$ strebt (beim Grenzwert zur Definition von $e$ gegen unendlich). Für den Quotienten $\dfrac{\sin x}{x}$ mit $x \to \pi$ ist die Formel für den Sinusgrenzwert *nicht* anwendbar. Der Zähler strebt gegen $0$ und der Nenner gegen $\pi$. Der Grenzwert ist daher $0$, ohne dass eine unbestimmte Form vorliegt.
:::

## Unendlich kleine und unendlich große Größen und die Landau-Symbole

:::definizione{#infinitesimo-infinito titolo="Unendlich kleine und unendlich große Größen und das Klein-o-Symbol"}
Eine Funktion $f$ heißt **unendlich klein** für $x \to x_0$, wenn $f(x) \to 0$ gilt, und **unendlich groß**, wenn $|f(x)| \to +\infty$ gilt. Gilt $g(x) \neq 0$ in der Nähe von $x_0$, so schreibt man $f(x) = o(g(x))$ (gesprochen „$f$ ist **klein o** von $g$“), wenn
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = 0 .
$$
Bei unendlich kleinen Größen bedeutet $f = o(g)$, dass $f$ schneller gegen $0$ strebt als $g$. Bei unendlich großen Größen bedeutet es, dass $f$ dem Betrag nach langsamer wächst als $g$. Mit dem Klein-o-Symbol kann man eine Näherung zusammen mit der Größenordnung des Fehlers angeben. Aus dem bekannten Grenzwert der Sinusfunktion folgt $\sin x = x + o(x)$ für $x \to 0$, denn $\dfrac{\sin x - x}{x} = \dfrac{\sin x}{x} - 1 \to 0$.
:::

:::definizione{#funzioni-asintotiche titolo="Asymptotisch äquivalente Funktionen"}
Man schreibt $f(x) \sim g(x)$ für $x \to x_0$, wenn $\dfrac{f(x)}{g(x)} \to 1$ gilt. In einem Produkt oder Quotienten kann man eine Funktion durch eine **asymptotisch äquivalente Funktion** ersetzen, ohne den Grenzwert zu ändern. So lassen sich die bekannten Grenzwerte für $x \to 0$ wie folgt ausdrücken.
$$
\begin{gathered}
\sin x \sim x, \qquad 1 - \cos x \sim \frac{x^2}{2}, \qquad e^x - 1 \sim x, \\[6pt]
\ln(1 + x) \sim x, \qquad (1 + x)^{\alpha} - 1 \sim \alpha x .
\end{gathered}
$$
:::

:::attenzione
In Produkten und Quotienten darf man asymptotisch äquivalente Funktionen gegeneinander austauschen, in Summen und Differenzen im Allgemeinen *nicht*. Für $x \to 0$ gilt $\sin x \sim x$, aber $\sin x - x$ ist nicht asymptotisch äquivalent zu $x - x = 0$. Nach der **Taylorformel** ist der Grenzwert von $\dfrac{\sin x - x}{x^3}$ gleich $-\dfrac{1}{6}$, während die Ersetzung $0$ ergeben würde.
:::

:::teorema{#gerarchia-degli-infiniti titolo="Wachstumshierarchie"}
Für $\alpha > 0$, $\beta > 0$ und $a > 1$ gilt
$$
\lim_{x \to +\infty} \frac{(\ln x)^{\beta}}{x^{\alpha}} = 0, \qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0 .
$$
Für $x \to +\infty$ wachsen Logarithmen langsamer als *jede* positive Potenz und Potenzen langsamer als jede Exponentialfunktion mit einer Basis größer als $1$. Damit lassen sich unbestimmte Formen vom Typ $\dfrac{\infty}{\infty}$ auch bei unterschiedlichen Funktionstypen behandeln, für die das Ausklammern der höchsten Potenz nicht ausreicht. Der Beweis verwendet die Differentialrechnung und wird im entsprechenden Kapitel behandelt.
$$
\lim_{x \to +\infty} \frac{x^3 + \ln x}{2^{x} + x^{5}}
= \lim_{x \to +\infty} \frac{x^{3}\left(1 + \dfrac{\ln x}{x^{3}}\right)}{2^{x}\left(1 + \dfrac{x^{5}}{2^{x}}\right)}
= \lim_{x \to +\infty} \frac{x^{3}}{2^{x}} \cdot \frac{1 + 0}{1 + 0} = 0
$$
In Zähler und Nenner ermittelt man jeweils den Term, der nach der **Wachstumshierarchie** am schnellsten wächst.
:::

## Asymptoten

:::definizione{#definizione-asintoti titolo="Asymptoten"}
- Die Gerade $x = x_0$ ist eine **senkrechte Asymptote**, wenn *mindestens einer* der einseitigen Grenzwerte von $f$ an der Stelle $x_0$ unendlich ist.
- Die Gerade $y = L$ ist eine **waagerechte Asymptote** für $x \to +\infty$, wenn $f(x) \to L \in \mathbb{R}$ gilt. Für $x \to -\infty$ gilt die entsprechende Definition.
- Die Gerade $y = mx + q$ mit $m \neq 0$ ist eine **schiefe Asymptote** für $x \to +\infty$, wenn
$$
\begin{cases}
\displaystyle m = \lim_{x \to +\infty} \frac{f(x)}{x} \in \mathbb{R}, \ m \neq 0 \\[10pt]
\displaystyle q = \lim_{x \to +\infty} \bigl( f(x) - m x \bigr) \in \mathbb{R}
\end{cases}
$$
und entsprechend für $x \to -\infty$.

Für eine schiefe Asymptote müssen *beide* Bedingungen erfüllt sein. Existiert $m$ als endlicher Wert, während $q$ unendlich ist oder nicht existiert, so gibt es keine schiefe Asymptote. Asymptoten beschreiben das Verhalten des Graphen an den Rändern des Definitionsbereichs. Wir greifen sie bei der Kurvendiskussion wieder auf.

::grafico{f="x^2/(x-1);x+1" xmin=-5 xmax=6 ymin=-8 ymax=10 asintoti="x=1" titolo="Der Graph von $y = \dfrac{x^2}{x - 1}$ hat die senkrechte Asymptote $x = 1$ und die gestrichelte schiefe Asymptote $y = x + 1$"}

:::

:::esempio
$f(x) = \dfrac{x^2 + 1}{x}$:
$$
\begin{gathered}
m = \lim_{x \to \pm\infty} \frac{x^2 + 1}{x^2} = 1, \\[6pt]
q = \lim_{x \to \pm\infty} \left( \frac{x^2 + 1}{x} - x \right)
= \lim_{x \to \pm\infty} \frac{1}{x} = 0 ,
\end{gathered}
$$
Somit ist $y = x$ in beiden Richtungen eine **schiefe Asymptote**. Die Gerade $x = 0$ ist eine **senkrechte Asymptote**, denn es gilt $f(x) \to +\infty$ für $x \to 0^+$.

::grafico{f="(x*x+1)/x;x" xmin=-5 xmax=5 ymin=-6 ymax=6 asintoti="x=0" titolo="Der Graph von $y = \dfrac{x^2 + 1}{x}$ mit der senkrechten Asymptote $x = 0$ und der gestrichelten schiefen Asymptote $y = x$"}

:::

## Stetige Funktionen

:::definizione{#funzione-continua titolo="Stetige Funktion"}
Gegeben seien eine Funktion $f : A \to \mathbb{R}$ und ein Punkt $x_0 \in A$, der Häufungspunkt von $A$ ist. Die Funktion $f$ heißt **stetig** an der Stelle $x_0$, wenn
$$
\lim_{x \to x_0} f(x) = f(x_0) ,
$$
Das bedeutet, dass der Funktionswert $f(x_0)$ definiert ist, der Grenzwert als endliche Zahl existiert und beide Werte übereinstimmen. Eine Funktion $f$ ist auf $A$ stetig, wenn sie in *jedem* Punkt dieser Menge stetig ist. Bei einer stetigen Funktion erhält man den Grenzwert durch **Einsetzen**. Weitere Umformungen sind dabei *nur* bei unbestimmten Formen nötig.
:::

:::teorema{#continuita-funzioni-elementari titolo="Stetigkeit der elementaren Funktionen"}
Polynome, rationale Funktionen, Potenzfunktionen, Exponentialfunktionen, Logarithmusfunktionen, trigonometrische Funktionen und ihre Umkehrfunktionen sind an jeder Stelle ihres Definitionsbereichs **stetig**. Summen, Produkte, Quotienten (bei von null verschiedenem Nenner) und Verkettungen stetiger Funktionen sind ebenfalls stetig. Die Aussagen über die Rechenoperationen folgen aus den Grenzwertsätzen für Summen, Produkte und Quotienten mit $L = f(x_0)$ und $M = g(x_0)$. Die Stetigkeit der elementaren Funktionen ergibt sich aus ihrer Konstruktion und wird hier vorausgesetzt. Oft erkennt man die Stetigkeit direkt an der Funktionsvorschrift. So ist $\dfrac{e^{x} \sin x}{x^2 + 1}$ auf $\mathbb{R}$ **stetig**, weil es sich um einen Quotienten stetiger Funktionen handelt, dessen Nenner nirgends verschwindet.
:::

:::definizione{#discontinuita titolo="Unstetigkeitsstellen"}
Sei $x_0$ ein Häufungspunkt des Definitionsbereichs von $f$. Gehört $x_0$ nicht zum Definitionsbereich oder gehört der Punkt dazu, aber $f$ ist an der Stelle $x_0$ nicht stetig, so liegt eine Unstetigkeitsstelle vor. Man unterscheidet folgende Fälle.

- Die Unstetigkeit ist **hebbar**, wenn der Grenzwert existiert und endlich ist, aber von $f(x_0)$ abweicht oder $f(x_0)$ nicht definiert ist. Man behebt sie, indem man der Funktion an der Stelle $x_0$ den Grenzwert als Funktionswert zuweist.
- Eine **Sprungstelle** (Unstetigkeit erster Art) liegt vor, wenn beide einseitigen Grenzwerte endlich sind, aber nicht übereinstimmen.
- In allen übrigen Fällen liegt eine **Unstetigkeit zweiter Art** vor. Mindestens einer der einseitigen Grenzwerte ist unendlich oder existiert nicht.

::grafico{f="(x^2-1)/(x-1)" xmin=-2 xmax=3 ymin=-1 ymax=4 punti="1,2,vuoto" titolo="Die Funktion $y = \dfrac{x^2 - 1}{x - 1}$ ist bei $x = 1$ nicht definiert. Der Grenzwert beträgt $2$, also liegt eine hebbare Unstetigkeit vor"}

:::

:::esempio
Die Funktion $\dfrac{\sin x}{x}$ hat bei $0$ eine **hebbare Unstetigkeit** mit dem Grenzwert $1$. Die Vorzeichenfunktion mit $\operatorname{sgn}(x) = \pm 1$ für $x \gtrless 0$ hat bei $0$ eine **Sprungstelle**. Die einseitigen Grenzwerte sind $1$ und $-1$. Die Funktion $\dfrac{1}{x}$ hat bei $0$ eine **Unstetigkeit zweiter Art**, da die einseitigen Grenzwerte unendlich sind.

::grafico{f="x/abs(x)" xmin=-3 xmax=3 ymin=-2 ymax=2 punti="0,1,vuoto;0,-1,vuoto" titolo="Bei $y = \operatorname{sgn}(x)$ sind an der Stelle $0$ die einseitigen Grenzwerte $1$ und $-1$ verschieden. Es liegt eine Sprungstelle vor"}

:::

## Sätze über stetige Funktionen

Die folgenden Sätze gelten für eine Funktion $f$, die auf einem abgeschlossenen, beschränkten Intervall $[a, b]$ stetig ist. Fehlt eine der Voraussetzungen, *können* die Aussagen falsch sein, wie die Beispiele zeigen.

::::teorema{#teorema-degli-zeri titolo="Nullstellensatz von Bolzano"}
Ist $f$ auf $[a, b]$ stetig und gilt $f(a)\, f(b) < 0$, so gibt es ein $c \in (a, b)$ mit $f(c) = 0$. Der Satz sichert die Existenz einer Lösung von $f(x) = 0$, *ohne* dass man die Gleichung lösen muss. Damit kann man Lösungen von Gleichungen eingrenzen, die sich algebraisch nicht lösen lassen, etwa $x = \cos x$. Bei der Kurvendiskussion hilft der Satz, die Anzahl der Nullstellen zu bestimmen.
$$
x^3 + x - 1 = 0 \text{ hat eine Lösung in } (0, 1): \quad f(0) = -1 < 0, \ f(1) = 1 > 0 .
$$

::grafico{f="x^3+x-1" xmin=-0.5 xmax=1.5 ymin=-2 ymax=2 punti="0,-1,pieno;1,1,pieno;0.6823,0,pieno,c" titolo="Die Funktion $f(x) = x^3 + x - 1$ ist stetig und es gilt $f(0) = -1 < 0$ und $f(1) = 1 > 0$. Ihr Graph schneidet die $x$-Achse an einer Stelle $c \in (0, 1)$"}

:::dimostrazione
Es gelte $f(a) < 0 < f(b)$ (der umgekehrte Fall ist analog). Setze $E = \{ x \in [a, b] : f(x) < 0 \}$. Die Menge $E$ enthält $a$ und ist nach oben durch $b$ beschränkt. Daher existiert $c = \sup E \in [a, b]$. Wäre $f(c) < 0$, so gälte wegen der **Vorzeichenerhaltung** auch $f < 0$ in einer Umgebung von $c$. Aus $f(b) > 0$ folgt dann $c < b$. Die Umgebung enthielte also Punkte aus $E$, die größer als $c$ wären. Das widerspricht der Definition des **Supremums**. Wäre dagegen $f(c) > 0$, so gälte $f > 0$ in einer Umgebung $(c - \delta, c + \delta)$. Wegen $f(a) < 0$ wäre dann $c > a$. Kein Punkt aus $(c - \delta, c]$ läge in $E$, und wegen $c = \sup E$ gehörte auch kein Punkt größer als $c$ zu dieser Menge. Somit wäre $c - \delta$ eine obere Schranke von $E$, die kleiner als $c$ wäre. Auch das ist ein Widerspruch. Folglich gilt $f(c) = 0$ und außerdem $c \neq a, b$, da $f(a), f(b) \neq 0$.
:::
::::

:::richiamo{titolo="Vorzeichenerhaltung"}
Gilt $f(x) \to L \neq 0$ für $x \to x_0$, so hat die Funktion in einer Umgebung von $x_0$ dasselbe Vorzeichen wie $L$ (außer möglicherweise an der Stelle $x_0$ selbst).
:::

:::attenzione
Ohne Stetigkeit ist der Satz **nicht anwendbar**. Die durch $f(x) = -1$ für $x \in [0, 1)$ und $f(x) = 1$ für $x \in [1, 2]$ definierte Funktion wechselt auf $[0, 2]$ das Vorzeichen, hat aber keine Nullstelle.

::grafico{f="(x-1)/abs(x-1)+0*sqrt(x*(2-x))" xmin=-0.5 xmax=2.5 ymin=-1.6 ymax=1.6 punti="0,-1,pieno;1,-1,vuoto;1,1,pieno;2,1,pieno" titolo="Die Funktion hat den Wert $-1$ an der Stelle $[0, 1)$ und den Wert $1$ an der Stelle $[1, 2]$. Sie wechselt das Vorzeichen, ohne null zu werden, da sie bei $x = 1$ unstetig ist"}

:::

::::teorema{#metodo-di-bisezione titolo="Bisektionsverfahren"}
Sei $f$ stetig auf $[a, b]$ und es gelte $f(a)\, f(b) < 0$. Wir setzen $a_0 = a$ und $b_0 = b$ und berechnen für jedes $n \geq 0$ den Mittelpunkt
$$
c_n = \frac{a_n + b_n}{2} .
$$
Gilt $f(c_n) = 0$, so ist $c_n$ eine Nullstelle von $f$ und das Verfahren endet. Andernfalls nimmt $f$ an den Endpunkten *genau eines* der beiden Intervalle $[a_n, c_n]$ und $[c_n, b_n]$ Werte mit entgegengesetzten Vorzeichen an. Dieses Intervall wählen wir als $[a_{n+1}, b_{n+1}]$. Endet das Verfahren nicht, so konvergieren die Folgen $(a_n)$ und $(b_n)$ gegen denselben Punkt $\xi \in [a, b]$. Es gilt $f(\xi) = 0$ und
$$
|c_n - \xi| \leq \frac{b - a}{2^{n+1}} \qquad \text{für alle } n .
$$
Mit diesem Verfahren lässt sich eine Nullstelle mit der gewünschten Genauigkeit bestimmen. Bei jedem Schritt halbiert sich die Fehlerschranke. Die für einen Fehler kleiner als $\varepsilon$ erforderliche Schrittzahl ergibt sich aus der Ungleichung $\dfrac{b - a}{2^{n+1}} < \varepsilon$. Der folgende Beweis liefert zugleich einen zweiten Beweis des Nullstellensatzes.

:::dimostrazione
Nach Konstruktion gilt für jedes $n$
$$
a_n \leq a_{n+1} \leq b_{n+1} \leq b_n , \qquad b_n - a_n = \frac{b - a}{2^n} , \qquad f(a_n)\, f(b_n) < 0 .
$$
Die Folge $(a_n)$ ist monoton wachsend und nach oben durch $b$ beschränkt. Die Folge $(b_n)$ ist monoton fallend und nach unten durch $a$ beschränkt. Nach dem **Konvergenzsatz für monotone Folgen** konvergieren daher beide. Ihre Grenzwerte seien $\xi$ und $\eta$. Aus $b_n - a_n \to 0$ folgt $\eta - \xi = 0$. Beide Folgen haben also denselben Grenzwert $\xi$, der in $[a, b]$ liegt. Da $f$ an der Stelle $\xi$ stetig ist, gilt $f(a_n) \to f(\xi)$ und $f(b_n) \to f(\xi)$. Das Produkt $f(a_n)\, f(b_n)$ strebt somit gegen $f(\xi)^2$. Alle Glieder der Produktfolge sind negativ, also gilt für den Grenzwert $f(\xi)^2 \leq 0$. Daraus folgt $f(\xi) = 0$. Schließlich liegen $\xi$ und $c_n$ beide im Intervall $[a_n, b_n]$. Da $c_n$ dessen Mittelpunkt ist, gilt
$$
|c_n - \xi| \leq \frac{b_n - a_n}{2} = \frac{b - a}{2^{n+1}} .
$$
:::
::::

:::richiamo{titolo="Konvergenzsatz für monotone Folgen"}
Jede monotone und beschränkte Folge konvergiert.
:::

:::esempio{titolo="Näherungsweise Berechnung einer Quadratwurzel"}
Die Zahl $\sqrt{2}$ ist die positive Nullstelle der stetigen Funktion $f(x) = x^2 - 2$ mit $f(1) = -1 < 0$ und $f(2) = 2 > 0$. Das Bisektionsverfahren auf $[1, 2]$ liefert
$$
\begin{aligned}
c_0 &= \frac{3}{2} , & f(c_0) &= \frac{1}{4} > 0 , & [a_1, b_1] &= \left[ 1, \frac{3}{2} \right] \\[8pt]
c_1 &= \frac{5}{4} , & f(c_1) &= -\frac{7}{16} < 0 , & [a_2, b_2] &= \left[ \frac{5}{4}, \frac{3}{2} \right] \\[8pt]
c_2 &= \frac{11}{8} , & f(c_2) &= -\frac{7}{64} < 0 , & [a_3, b_3] &= \left[ \frac{11}{8}, \frac{3}{2} \right] \\[8pt]
c_3 &= \frac{23}{16} , & f(c_3) &= \frac{17}{256} > 0 , & [a_4, b_4] &= \left[ \frac{11}{8}, \frac{23}{16} \right] \\[8pt]
c_4 &= \frac{45}{32} , & f(c_4) &= -\frac{23}{1024} < 0 , & [a_5, b_5] &= \left[ \frac{45}{32}, \frac{23}{16} \right]
\end{aligned}
$$
Nach fünf Schritten gilt $\dfrac{45}{32} \leq \sqrt{2} \leq \dfrac{23}{16}$, also $1{,}40625 \leq \sqrt{2} \leq 1{,}4375$. Der Mittelpunkt $c_5 = \dfrac{91}{64} \approx 1{,}4219$ nähert $\sqrt{2}$ mit einem Fehler von höchstens $\dfrac{1}{64}$ an. Für einen Fehler kleiner als $\dfrac{1}{1000}$ muss $2^{n+1} > 1000$ gelten. Dies ist ab $n = 9$ erfüllt, denn $2^{10} = 1024$. Mit demselben Verfahren kann man für die Funktion $f(x) = x^2 - k$ mit $k > 0$ die positive Nullstelle $\sqrt{k}$ näherungsweise bestimmen.
:::

::::teorema{#teorema-di-weierstrass titolo="Extremwertsatz von Weierstraß"}
Ist $f$ auf $[a, b]$ stetig, so nimmt die Funktion ihr **Maximum und Minimum** an. Es gibt also $x_m, x_M \in [a, b]$ mit $f(x_m) \leq f(x) \leq f(x_M)$ für alle $x \in [a, b]$. Auf einem abgeschlossenen und beschränkten Intervall ist die Existenz beider Extremwerte damit gesichert. Die Differentialrechnung hilft zu bestimmen, an welchen Stellen man sie suchen muss.

- Die Funktion $f(x) = x$ ist auf $(0, 1)$ stetig, hat dort aber weder ein Maximum noch ein Minimum, weil das Intervall *nicht* abgeschlossen ist.
- Die Funktion $f(x) = \dfrac{1}{x}$ ist auf $(0, 1]$ stetig, hat dort aber kein Maximum. Der Randpunkt $0$ gehört nicht zum Intervall und die Funktion ist nach oben unbeschränkt.

:::dimostrazione
Wir konstruieren eine Folge von Punkten, an denen die Werte von $f$ gegen das Supremum streben, und wählen daraus eine konvergente Teilfolge aus. Sei $M = \sup \{ f(x) : x \in [a, b] \}$. Dieser Wert kann endlich oder gleich $+\infty$ sein. Nach den Eigenschaften des Supremums gibt es eine Folge $(x_n)$ von Punkten in $[a, b]$ mit $f(x_n) \to M$. Die Folge $(x_n)$ ist beschränkt. Nach dem **Satz von Bolzano-Weierstraß** besitzt sie daher eine Teilfolge $(x_{n_k})$, die gegen einen Punkt $x_M$ konvergiert. Aus $a \leq x_{n_k} \leq b$ folgt durch Grenzübergang $a \leq x_M \leq b$, also $x_M \in [a, b]$. Wegen der Stetigkeit von $f$ an der Stelle $x_M$ gilt $f(x_{n_k}) \to f(x_M)$. Andererseits ist $\left( f(x_{n_k}) \right)$ eine Teilfolge von $\left( f(x_n) \right)$ und strebt daher gegen $M$. Aus der **Eindeutigkeit des Grenzwerts** folgt $M = f(x_M)$. Das Supremum ist also endlich und wird von der Funktion angenommen. Damit ist es das Maximum. Für das Minimum wendet man dieselbe Überlegung auf $-f$ an.
:::
::::

:::richiamo{titolo="Satz von Bolzano-Weierstraß"}
Jede beschränkte Folge besitzt eine konvergente Teilfolge. Der Beweis steht im Kapitel über Folgen.
:::

::::teorema{#valori-intermedi titolo="Zwischenwertsatz"}
Ist $f$ auf $[a, b]$ stetig mit Minimum $m$ und Maximum $M$, so gibt es zu jedem $y \in [m, M]$ ein $x \in [a, b]$ mit $f(x) = y$. Das **Bild** von $[a, b]$ ist also das Intervall $[m, M]$. Eine auf einem Intervall stetige Funktion nimmt *alle* Werte zwischen je zwei ihrer Funktionswerte an. Damit lässt sich die Bildmenge einer Funktion bestimmen und die Anzahl der Lösungen von $f(x) = k$ untersuchen. Ohne Stetigkeit gilt die Aussage nicht. Die Funktion mit dem Wert $-1$ auf $[0, 1)$ und dem Wert $1$ auf $[1, 2]$ nimmt die Werte $-1$ und $1$ an, aber nicht den Wert $0$. Auch die Voraussetzung, dass der Definitionsbereich ein Intervall ist, kann man nicht weglassen. Die Funktion $\dfrac{1}{x}$ ist auf der Menge $[-1, 1] \setminus \{0\}$ stetig und nimmt die Werte $-1$ und $1$ an, aber nicht den Wert $0$.

:::dimostrazione
Für $y = m$ oder $y = M$ folgt die Aussage aus dem **Extremwertsatz von Weierstraß**. Für $m < y < M$ setzen wir $g(x) = f(x) - y$. Diese Funktion ist stetig und es gilt $g(x_m) = m - y < 0$ sowie $g(x_M) = M - y > 0$. Nach dem **Nullstellensatz von Bolzano** gibt es im Intervall mit den Endpunkten $x_m$ und $x_M$ ein $x$ mit $g(x) = 0$, also $f(x) = y$.
:::
::::

:::richiamo{titolo="Nullstellensatz von Bolzano"}
Ist $f$ auf $[a, b]$ stetig und gilt $f(a)\, f(b) < 0$, so gibt es ein $c \in (a, b)$ mit $f(c) = 0$.
:::
