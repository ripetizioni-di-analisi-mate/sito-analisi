---
titolo: "Differentialrechnung in mehreren Variablen"
sommario: "Partielle Ableitungen und Gradient, Differenzierbarkeit und Tangentialebene, Richtungsableitungen und Gradientenformel, Kettenregel, zweite Ableitungen und Taylorformel zweiter Ordnung."
---

## Partielle Ableitungen und Gradient

:::definizione{#derivata-parziale titolo="Partielle Ableitung"}
$f : A \subseteq \mathbb{R}^2 \to \mathbb{R}$, $(x_0, y_0)$ Innenseite bis $A$. Das **partielle Ableitung** von $f$ in Bezug auf $x$ bei $(x_0, y_0)$ ist
$$
\frac{\partial f}{\partial x}(x_0, y_0) = \lim_{t \to 0} \frac{f(x_0 + t,\, y_0) - f(x_0, y_0)}{t},
$$
wenn der Grenzwert existiert und endlich ist; die partielle Ableitung in Bezug auf $y$ wird in der gleichen Weise definiert, mit dem Aufsteigen auf die zweite Variable. Man schreibt auch $f_x(x_0, y_0)$ und $f_y(x_0, y_0)$. Wenn *beide*existieren, wird $f$ bei $(x_0, y_0)$ als**partiell differenzierbar** bezeichnet. In der Differenzquotiente von $f_x$ bleibt die Variable $y$ am Wert $y_0$ fixiert, so dass man in der Berechnung gegenüber $x$, die $y$ als **konstante** behandelt, mit den Differenzierungsregeln einer Variable differenziert.
:::

:::esempio
$f(x, y) = x^2 y^3 + \sin x$. Die Differentiation nach $x$ mit $y$ Konstante ergibt $f_x = 2x y^3 + \cos x$; die Differentiation nach $y$ mit $x$ Konstante ergibt $f_y = 3 x^2 y^2$, weil $\sin x$ **konstant** gegenüber $y$ und seine Ableitung Null ist.
:::

:::definizione{#gradiente titolo="Gradient"}
Wenn $f$ bei $(x_0, y_0)$ partiell differenzierbar ist, ist der **gradient** von $f$ bei $(x_0, y_0)$ der Vektor von partiellen Ableitungen
$$
\nabla f(x_0, y_0) = \bigl( f_x(x_0, y_0),\; f_y(x_0, y_0) \bigr).
$$
Für eine Funktion von $n$ Variablen hat der Gradient $n$ Komponenten. Der Gradient erscheint im Differential, in der Formel für die Richtungsableitungen und bei der Suche nach kritischen Punkten, so dass fast jede Übung in diesem Kapitel mit ihrer Berechnung beginnt. Für $f(x, y) = x^2 y^3 + \sin x$ gilt $\nabla f(x, y) = (2x y^3 + \cos x,\; 3x^2 y^2)$.
:::

## Differenzierbarkeit

:::definizione{#differenziabilita titolo="Differenzierbare Funktion"}
$f : A \to \mathbb{R}$, $(x_0, y_0)$ innen zu $A$. $f$ ist **differenzierbar** in $(x_0, y_0)$, wenn es in $(x_0, y_0)$ differenziert werden kann und
$$
\lim_{(h, k) \to (0, 0)} \frac{f(x_0 + h,\, y_0 + k) - f(x_0, y_0) - f_x(x_0, y_0)\, h - f_y(x_0, y_0)\, k}{\sqrt{h^2 + k^2}} = 0 .
$$
Die lineare Abbildung $(h, k) \mapsto f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k$ wird als **differential** von $f$ bei $(x_0, y_0)$ bezeichnet. Die Bedingung besagt, dass das Erhöhen von $f$ durch eine **lineare Funktion** der Erhöhen $h$ und $k$ mit einem Fehler, der $o\!\left(\sqrt{h^2 + k^2}\right)$ ist, angenähert wird:
$$
f(x_0 + h,\, y_0 + k) = f(x_0, y_0) + f_x\, h + f_y\, k + o\!\left(\sqrt{h^2 + k^2}\right).
$$
In den Übungen wird die Differenzierbarkeit an einem Punkt überprüft, indem zunächst die partiellen Ableitungen mit der Definition und dann dieser Grenzwert berechnet werden.
:::

:::osservazione
In einer Variable ist die Existenz der Ableitungen und der Differenzierbarkeit **äquivalent**. In zwei Variablen ist die Existenz der partiellen Ableitungen eine **schwächere Bedingung**, da die partiellen Ableitungen $f$ *nur*parallel zu den Achsen entlang der beiden Linien durch $(x_0, y_0)$ steuern, während die Differenzierbarkeitsgrenze den Anstieg entlang der*jeden* Weg des Annäherns des Punktes steuert. Aus diesem Grund ist in mehreren Variablen der zentrale Term der Differentialrechnung Differenzierbarkeit.
:::

::::teorema{#differenziabile-implica-continua titolo="Aus Differenzierbarkeit folgt Stetigkeit"}
Ist $f$ in $(x_0, y_0)$ differenzierbar, so ist $f$ in $(x_0, y_0)$ **stetig**. Häufig verwendet man die Kontraposition dieses Satzes. Ist $f$ in einem Punkt *nicht* stetig, so ist $f$ dort **nicht differenzierbar**.

:::dimostrazione
Durch Differenzierenskraft, wie $(h, k) \to (0, 0)$ haben wir
$$
f(x_0 + h,\, y_0 + k) - f(x_0, y_0) = f_x\, h + f_y\, k + o\!\left(\sqrt{h^2 + k^2}\right).
$$
Die Terme $f_x h$ und $f_y k$ neigen zu $0$, weil sie Produkte einer Konstante und einer unendlichen, der Rest neigt zu $0$, weil es $o\!\left(\sqrt{h^2 + k^2}\right)$ und $\sqrt{h^2 + k^2} \to 0$. Somit $f(x_0 + h,\, y_0 + k) \to f(x_0, y_0)$, und das ist die **Stetigkeit** von $f$ bei $(x_0, y_0)$.
:::
::::

:::attenzione
Die Existenz der partiellen Ableitungen in einem Punkt garantiert *nicht* die Stetigkeit in diesem Punkt. Die Funktion
$$
f(x, y) =
\begin{cases}
\dfrac{xy}{x^2 + y^2} & (x, y) \neq (0, 0) \\[10pt]
0 & (x, y) = (0, 0)
\end{cases}
$$
ist auf den Achsen Null, so dass $f_x(0,0) = f_y(0,0) = 0$ und beide partiellen Ableitungen existieren. Entlang der Linie $y = x$ haben wir $f(t, t) = \dfrac{t^2}{2t^2} = \dfrac{1}{2}$ für jeden $t \neq 0$, während entlang der $x$-Achse die Funktion Null ist, so dass der Grenzwert von $f$ bei $(0,0)$ nicht existiert und $f$ **nicht stetig** am Ursprung ist. Da die Differenzierbarkeit Stetigkeit impliziert, ist $f$ **bei $(0,0)$ nicht unterschiedsfähig**.

::grafico{f="x;-x" punti="0,0,pieno" etichette="1.5,0.15,f = 0;0.1,1.9,f = 0" xmin=-2.2 xmax=2.2 ymin=-2 ymax=2.2 uguale=1 titolo="$f(x, y) = \dfrac{xy}{x^2 + y^2}$ gilt $0$ auf Achsen, $\dfrac{1}{2}$ auf der Geraden $y = x$ (Farbe) und $-\dfrac{1}{2}$ auf der Geraden $y = -x$ (unterzeichnet) hat also keinen Grenzwert des Ursprungs"}

:::

## Tangentialebene

:::definizione{#piano-tangente titolo="Tangentialebene an den Graphen"}
Wenn $f$ bei $(x_0, y_0)$ differenzierbar ist, ist die **Tangentialebene** zum Graphen von $f$ an der Stelle $\bigl(x_0, y_0, f(x_0, y_0)\bigr)$ die Ebene mit Gleichung
$$
z = f(x_0, y_0) + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0).
$$
Die Differenz zwischen $f(x, y)$ und der Höhe der Ebene beträgt $o$ des Abstandes von $(x, y)$ von $(x_0, y_0)$, so dass die Ebene den Graphen **zur ersten Ordnung** annähert, da die Tangente den Graphen einer Funktion einer Variable annähert. Die Gleichung erhält diese geometrische Bedeutung nur *nur* an differenzierbaren Punkten.
:::

:::esempio
$f(x, y) = x^2 + y^2$ bei $(1, 1)$. Wir haben $f(1,1) = 2$, $f_x = 2x$ und $f_y = 2y$, also $f_x(1,1) = f_y(1,1) = 2$. Die Tangentialebene hat die Gleichung
$$
z = 2 + 2(x - 1) + 2(y - 1) = 2x + 2y - 2 .
$$
Die partiellen Ableitungen sind bei allen $\mathbb{R}^2$ stetig, daher folgt die Differenzierbarkeit bei $(1,1)$ dem **Gesamt-Differentialsatz**.
:::

## Hinreichendes Kriterium für totale Differenzierbarkeit

Die Differenzierbarkeit mit der Definition zu überprüfen, erfordert einen Grenzwert in zwei Variablen; das Gesamtdifferenzialtheorem bietet eine wesentlich schnellere *ausreichende* Bedingung.

::::teorema{#teorema-del-differenziale-totale titolo="Hinreichendes Kriterium für totale Differenzierbarkeit"}
Wenn die partiellen Ableitungen von $f$ in einer Umgebung von $(x_0, y_0)$ existieren und bei $(x_0, y_0)$ **stetig**sind, dann ist $f$**differential** bei $(x_0, y_0)$. Insbesondere ist eine Funktion der Klasse $C^1(A)$, d. h. mit stetigen partiellen Ableitungen auf dem gesamten offenen Satz $A$, an jedem Punkt von $A$ differenzierbar. Mit diesem Satz wird die Differenzierbarkeit der Funktionen, die durch eine Formel gegeben werden, aus der Berechnung der partiellen Ableitungen erkannt: für $f(x, y) = e^{xy} + x^2$ haben wir $f_x = y\,e^{xy} + 2x$ und $f_y = x\,e^{xy}$, stetig auf $\mathbb{R}^2$, weil sie Zusammensetzungen von stetigen Funktionen sind, so $f$ ist an jedem Punkt differenzierbar. Die Überprüfung mit der Definition bleibt an den Punkten notwendig, an denen die partiellen Ableitungen nicht stetig sind, typischerweise die **-Kreuzungspunkte** der stückweise definierten Funktionen.

:::dimostrazione
Der Schritt von $f$ teilt sich in zwei Schritten entlang der Richtungen der Achsen:
$$
\begin{aligned}
f(x_0 + h,\, y_0 + k) - f(x_0, y_0)
&= \bigl[ f(x_0 + h,\, y_0 + k) - f(x_0,\, y_0 + k) \bigr] \\[4pt]
&\quad + \bigl[ f(x_0,\, y_0 + k) - f(x_0, y_0) \bigr].
\end{aligned}
$$
Die Funktion $t \mapsto f(t,\, y_0 + k)$ ist unterschiedlich im Intervall mit den Endpunkten $x_0$ und $x_0 + h$, da in einer Umgebung von $(x_0, y_0)$ das partielle Ableitung $f_x$ existiert; durch den **Mittelwertsatz** gibt es daher $\xi$ zwischen $x_0$ und $x_0 + h$, so dass der erste Schritt $f_x(\xi,\, y_0 + k)\, h$ entspricht. Aus demselben Grund gibt es $\eta$ zwischen $y_0$ und $y_0 + k$, so dass die zweite Stufe $f_y(x_0, \eta)\, k$ entspricht. Der Zähler der Differenzierbarkeitsgrenze wird daher
$$
\bigl[ f_x(\xi,\, y_0 + k) - f_x(x_0, y_0) \bigr] h + \bigl[ f_y(x_0, \eta) - f_y(x_0, y_0) \bigr] k .
$$
Da $\dfrac{|h|}{\sqrt{h^2 + k^2}} \leq 1$ und $\dfrac{|k|}{\sqrt{h^2 + k^2}} \leq 1$ ist der Betrag des Differenzwerts durch
$$
\bigl| f_x(\xi,\, y_0 + k) - f_x(x_0, y_0) \bigr| + \bigl| f_y(x_0, \eta) - f_y(x_0, y_0) \bigr| .
$$
Wie $(h, k) \to (0, 0)$ die Punkte $(\xi,\, y_0 + k)$ und $(x_0, \eta)$ neigen zu $(x_0, y_0)$, so durch die Stetigkeit von $f_x$ und $f_y$ bei $(x_0, y_0)$ beide Terme neigen zu $0$. Durch das **-Einschließungskriterium**neigt das Verhältnis zu $0$, daher ist $f$ bei $(x_0, y_0)$**differentialisierbar**.
:::
::::

:::richiamo{titolo="Mittelwertsatz von Lagrange"}
Wenn $g$ in $[a, b]$ stetig ist und in $(a, b)$ differenziert werden kann, gibt es $c \in (a, b)$ so, dass $g(b) - g(a) = g'(c)\,(b - a)$.
:::

:::osservazione
Die Bedingung des Theorems ist *ausreichend* und das Konverse ist **false**: Es gibt Funktionen, die an einem Punkt mit partiellen Ableitungen unstetig an diesem Punkt differenzierbar sind, wie $f(x, y) = (x^2 + y^2) \sin \dfrac{1}{\sqrt{x^2 + y^2}}$ mit $f(0,0) = 0$ verlängert, die am Ursprung mit Nulldifferenz differenzierbar ist. Die Bedeutung der Terme dieses Kapitels ist daher
$$
C^1 \implies \text{total differenzierbar} \implies \text{stetig},
\qquad
\text{total differenzierbar} \implies \text{partiell differenzierbar},
$$
und *keine* der Pfeile können umgekehrt werden, wie die Gegenbeispiele dieses Kapitels zeigen.
:::

## Richtungsableitungen und Gradientenformel

:::definizione{#derivata-direzionale titolo="Richtungsableitung"}
$\mathbf{v} = (v_1, v_2)$ sei ein **Einheitsvektor**, das heißt ein Vektor der Norm $1$. Die **direkte Ableitung** von $f$ in $(x_0, y_0)$ entlang $\mathbf{v}$ ist
$$
D_{\mathbf{v}} f(x_0, y_0) = \lim_{t \to 0} \frac{f(x_0 + t v_1,\, y_0 + t v_2) - f(x_0, y_0)}{t},
$$
wenn der Grenzwert existiert und endlich ist. Sie misst die **Änderungsrate** von $f$ entlang der Linie durch $(x_0, y_0)$ mit der Richtung $\mathbf{v}$; für $\mathbf{v} = (1, 0)$ und $\mathbf{v} = (0, 1)$ gewinnt man die partiellen Ableitungen $f_x$ und $f_y$ zurück. Wenn die Richtung von einem Vektor $\mathbf{w}$ der willkürlichen Norm angegeben wird, dann normalisiert sich zuerst *normalisiert*: $\mathbf{v} = \dfrac{\mathbf{w}}{|\mathbf{w}|}$.

::grafico{vettori="1,1,1.8,1.6,v;1,1,2,1;1,1,1,2" segmenti="-0.5,1,3.8,1;1,-0.5,1,3.1;-0.44,-0.08,3.4,2.8" punti="1,1,pieno" etichette="0.55,0.75,P₀;2.05,0.78,(1, 0);0.45,1.85,(0, 1)" xmin=-0.5 xmax=4 ymin=-0.5 ymax=3.2 uguale=1 titolo="Für $P_0 = (1, 1)$ werden die Richtungsrichtung $\mathbf{v}$, die $D_{\mathbf{v}} f$ und die Geraden parallel zu den Achsen, auf denen $f_x$ und $f_y$ berechnet werden, durchquert"}

:::

::::teorema{#formula-del-gradiente titolo="Gradientenformel"}
Wenn $f$ bei $(x_0, y_0)$ differenzierbar ist, dann für *jeden*Einheitsvektor $\mathbf{v} = (v_1, v_2)$ die Richtungsableitung**existiert** und
$$
D_{\mathbf{v}} f(x_0, y_0) = \nabla f(x_0, y_0) \cdot \mathbf{v} = f_x(x_0, y_0)\, v_1 + f_y(x_0, y_0)\, v_2 .
$$
Die Formel reduziert die Berechnung jeder Richtungsableitung auf die der **zwei partielle Ableitungen**. Für $f(x, y) = x^2 + y^2$ bei $(1, 0)$, was differenzierbar ist, weil es der Klasse $C^1$, mit $\mathbf{v} = \left( \dfrac{\sqrt{2}}{2}, \dfrac{\sqrt{2}}{2} \right)$ erhalten wir $D_{\mathbf{v}} f(1, 0) = 2 \cdot \dfrac{\sqrt{2}}{2} + 0 \cdot \dfrac{\sqrt{2}}{2} = \sqrt{2}$.

::grafico{vettori="1,0,3,0,∇f;1,0,1.7071,0.7071,v" segmenti="3,0,2,1;1.7071,0.7071,2,1" punti="1,0,pieno;2,1,pieno" xmin=-0.5 xmax=3.5 ymin=-0.8 ymax=1.8 uguale=1 titolo="$f(x, y) = x^2 + y^2$ in $(1, 0)$: Die lange Ableitung $\mathbf{v}$ ist die Projektion von $\nabla f(1, 0) = (2, 0)$ auf die Richtung $\mathbf{v}$, die lange $\sqrt{2}$"}

:::dimostrazione
In der Definition der Differenzierbarkeit Menge $(h, k) = (t v_1,\, t v_2)$; seit $|\mathbf{v}| = 1$ haben wir $\sqrt{h^2 + k^2} = |t|$. Also für $t \to 0$
$$
f(x_0 + t v_1,\, y_0 + t v_2) - f(x_0, y_0) = t \,( f_x v_1 + f_y v_2 ) + o(|t|).
$$
Die Teilung durch $t$ gibt den Differenzquotienten der Richtungsableitung an, gleich $f_x v_1 + f_y v_2 + \dfrac{o(|t|)}{t}$. Der letzte Term neigt zu $0$ durch die Definition von wenig-o, daher der Grenzwert **exists** und entspricht $f_x v_1 + f_y v_2$.
:::
::::

:::attenzione
Ohne Differenzierbarkeit ist die **Gradientenformel** *nicht* allgemein anwendbar. Selbst wenn alle Richtungsableitungen in einem Punkt existieren, folgt daraus weder Differenzierbarkeit noch Stetigkeit. Für die durch $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ und $f(0,0) = 0$ definierte Funktion existieren im Ursprung alle Richtungsableitungen. Entlang der Parabel $y = x^2$ gilt jedoch $f(t, t^2) = \dfrac{t^4}{2t^4} = \dfrac{1}{2}$ für alle $t \neq 0$. Daher ist $f$ in $(0,0)$ **nicht stetig** und somit in $(0,0)$ auch **nicht differenzierbar**.
:::

:::teorema{#direzione-di-massima-crescita titolo="Richtung des stärksten Anstiegs"}
$f$ bei $(x_0, y_0)$ mit $\nabla f(x_0, y_0) \neq (0,0)$ differenzierbar sein. Durch die **Cauchy-Schwarze Ungleichung**, für jeden Einheitsvektor $\mathbf{v}$
$$
\bigl| D_{\mathbf{v}} f(x_0, y_0) \bigr| = \bigl| \nabla f(x_0, y_0) \cdot \mathbf{v} \bigr| \leq \bigl| \nabla f(x_0, y_0) \bigr|,
$$
mit der Gleichheit *wenn und nur wenn* $\mathbf{v}$ parallel zum Gradienten ist. Die Richtungsableitungen sind daher **maximal** entlang des Einheitsvektors $\mathbf{v} = \dfrac{\nabla f(x_0, y_0)}{|\nabla f(x_0, y_0)|}$, wo sie $|\nabla f(x_0, y_0)|$ betragen, und sie sind minimal entlang des entgegengesetzten Einheitsvektors, wo sie $-|\nabla f(x_0, y_0)|$ betragen. In der Richtung orthogonal zum Gradienten ist die Richtungsableitung Null; diese Richtungen sind tangent zur Niveaulinie von $f$ durch den Punkt, daher ist der Gradient **orthogonal zu den Niveaulinien**. Das Ergebnis beantwortet die typische Frage der Übungen: in welche Richtung $f$ am schnellsten und mit welcher Geschwindigkeit steigt.

::grafico{f="2/x;4/x" segmenti="0.25,3.5,2,0" vettori="1,2,3,3" punti="1,2,pieno" etichette="3.05,3.25,∇f;3,0.85,xy = 2;3.3,1.42,xy = 4" xmin=-0.5 xmax=4.5 ymin=-0.5 ymax=4.3 uguale=1 titolo="$f(x, y) = xy$-Niveau-Kurven: $(1, 2)$ Gradient $\nabla f = (2, 1)$ ist orthogonal zur Tangente in der Kurve $xy = 2$ und zeigt auf die höheren Ebenen (Kurve $xy = 4$)"}

:::

## Kettenregel

::::teorema{#regola-della-catena titolo="Kettenregel"}
$x(t)$ und $y(t)$ werden bei $t_0$ differenzierbar sein und $f$ bei $\bigl(x(t_0), y(t_0)\bigr)$ differenzierbar sein. Dann ist die Composite-Funktion $F(t) = f\bigl(x(t), y(t)\bigr)$ **differentiable** bei $t_0$ und
$$
F'(t_0) = f_x\bigl(x(t_0), y(t_0)\bigr)\, x'(t_0) + f_y\bigl(x(t_0), y(t_0)\bigr)\, y'(t_0),
$$
$F'(t_0) = \nabla f\bigl(x(t_0), y(t_0)\bigr) \cdot \bigl(x'(t_0), y'(t_0)\bigr)$. Wenn die Zwischenvariablen von zwei Parametern abhängen, $x = x(s, t)$ und $y = y(s, t)$ mit partiellen Ableitungen bei $(s_0, t_0)$, hat die Composite-Funktion $F(s, t) = f\bigl(x(s,t), y(s,t)\bigr)$ partielle Ableitungen
$$
\frac{\partial F}{\partial s} = f_x\, \frac{\partial x}{\partial s} + f_y\, \frac{\partial y}{\partial s},
\qquad
\frac{\partial F}{\partial t} = f_x\, \frac{\partial x}{\partial t} + f_y\, \frac{\partial y}{\partial t}.
$$
In jedem Fall ist die Ableitung in Bezug auf einen Parameter die **sum**, die über *alle* die Zwischenvariablen erweitert wird, die Ableitung von $f$ in Bezug auf die Variable multipliziert mit der Ableitung der Variable in Bezug auf den Parameter. Die Regel wird verwendet, um zusammengesetzte Funktionen zu unterscheiden, ohne sie explizit zu schreiben und die Änderung von $f$ entlang einer Kurve zu berechnen.

:::dimostrazione
Wir beweisen den Fall eines Parameters. Einstellung $h(\tau) = x(t_0 + \tau) - x(t_0)$ und $k(\tau) = y(t_0 + \tau) - y(t_0)$, durch die Differenzierbarkeit von $f$ haben wir
$$
F(t_0 + \tau) - F(t_0) = f_x\, h(\tau) + f_y\, k(\tau) + \omega\bigl(h(\tau), k(\tau)\bigr) \sqrt{h(\tau)^2 + k(\tau)^2},
$$
$\omega(h, k) \to 0$ als $(h, k) \to (0, 0)$ und $\omega(0,0) = 0$. Durch Division durch $\tau$ erhalten Sie
$$
\frac{F(t_0 + \tau) - F(t_0)}{\tau} = f_x\, \frac{h(\tau)}{\tau} + f_y\, \frac{k(\tau)}{\tau} + \omega\bigl(h(\tau), k(\tau)\bigr)\, \frac{\sqrt{h(\tau)^2 + k(\tau)^2}}{\tau}.
$$
Als $\tau \to 0$ haben wir $\dfrac{h(\tau)}{\tau} \to x'(t_0)$ und $\dfrac{k(\tau)}{\tau} \to y'(t_0)$ durch die Differenzierbarkeit von $x$ und $y$; außerdem $h(\tau) \to 0$ und $k(\tau) \to 0$ durch die Stetigkeit von $x$ und $y$, also $\omega \to 0$. Der Faktor $\dfrac{\sqrt{h^2 + k^2}}{|\tau|}$ neigt zu $\sqrt{x'(t_0)^2 + y'(t_0)^2}$, daher ist er **bounded**, und das Produkt einer beschränkten Funktion und einer unendlichen ein neigt zu $0$. Der Differenzquotienten von $F$ neigt daher zu $f_x\, x'(t_0) + f_y\, y'(t_0)$. Der Fall von zwei Parametern folgt, indem dieses Ergebnis auf die Einschränkungen angewendet wird, wobei ein Parameter fest gehalten wird.
:::
::::

:::esempio
$f(x, y) = x y^2$ mit $x(t) = t^2$ und $y(t) = 3t$. Mit der **Kettenregel**, seit $f_x = y^2$ und $f_y = 2xy$,
$$
F'(t) = y^2 \cdot 2t + 2xy \cdot 3 = 9t^2 \cdot 2t + 2 \cdot t^2 \cdot 3t \cdot 3 = 18 t^3 + 18 t^3 = 36 t^3 .
$$
Die **direkte Prüfung** bestätigt das Ergebnis: $F(t) = t^2 \cdot 9t^2 = 9t^4$, also $F'(t) = 36 t^3$.
:::

::::teorema{#teorema-del-valor-medio titolo="Mittelwertsatz"}
$f$ werden auf dem offenen Satz $A \subseteq \mathbb{R}^2$ differenzierbar sein und $P$ und $Q$ werden so deutlich, dass das Liniensegment, das $P$ und $Q$ verbindet, in $A$ liegt. Dann gibt es einen Punkt $C$ im Inneren des Segments, so dass
$$
f(Q) - f(P) = \nabla f(C) \cdot (Q - P) .
$$
Wenn $\|\nabla f\| \leq M$ an jedem Punkt des Segments, haben wir die Ungleichung
$$
|f(Q) - f(P)| \leq M\, \|Q - P\| ,
$$
**Theorem der letzten Zunahme**. Theorem dehnt das Mittelwertsatz von Lagrange der Analyse 1 auf die Funktionen der mehr Variablen aus und schätzt die Änderung von $f$ zwischen zwei Punkten mit dem Gradienten.

:::dimostrazione
Wir reduzieren das Problem auf eine Variable, indem wir $f$ auf das Segment beschränken. $F(t) = f\bigl(P + t\,(Q - P)\bigr)$ für $t \in [0, 1]$ einstellen, so dass $F(0) = f(P)$ und $F(1) = f(Q)$. Durch die **Kettenregel** ist $F$ unterschiedsfähig und
$$
F'(t) = \nabla f\bigl(P + t\,(Q - P)\bigr) \cdot (Q - P) .
$$
Bei Anwendung des **-Mittelwertsatzes** auf $F$ auf $[0, 1]$ ergibt sich $t_0 \in (0, 1)$ mit $F(1) - F(0) = F'(t_0)$. Die Einstellung $C = P + t_0\,(Q - P)$ ergibt die angegebene Gleichheit. Die Ungleichung ergibt sich aus der **Cauchy-Schwarzen Ungleichung**, seit $|\nabla f(C) \cdot (Q - P)| \leq \|\nabla f(C)\|\, \|Q - P\| \leq M\, \|Q - P\|$.
:::
::::

:::attenzione
Bei Vektorfunktionen gilt die Gleichheit des mittleren Valor-Theorems nicht. Die Funktion $\gamma(t) = (\cos t, \sin t)$ erfüllt $\gamma(2\pi) - \gamma(0) = (0, 0)$, während $\gamma'(t) = (-\sin t, \cos t)$ $1$ für jeden $t$ Standard hat und somit nirgendwo storniert wird: Es gibt $t_0$ mit $\gamma(2\pi) - \gamma(0) = 2\pi\, \gamma'(t_0)$. Für diese Funktionen bleibt die *nur* Ungleichstellung der letzten Zunahmen.
:::

::::teorema{#gradiente-nullo titolo="Funktionen mit verschwindendem Gradienten"}
Sowohl $f$ unterscheiden sich in einem offenen **verbunden** $A \subseteq \mathbb{R}^2$. Wenn $\nabla f(x, y) = (0, 0)$ für alle $(x, y) \in A$, dann $f$ ist **Konstante** in $A$. Das Theorem dehnt das Analyseergebnis von 1 auf Funktionen mit Null-Abgeleitet in einem Bereich aus und wird verwendet, um festzustellen, dass zwei Potentiale des gleichen Vektorfeldes durch eine Konstante unterscheiden.

:::dimostrazione
Es gilt das Theorem des mittleren Valor entlang eines Bruchs, der zwei Punkte verbindet. In einem miteinander zusammenhängenden offenen Punkt können zwei Punkte $P$ und $Q$ mit einem Bruch in $A$, Höhen $P = P_0, P_1, \dots, P_m = Q$ zusammengeführt werden; diese Eigenschaft der miteinander verbundenen Öffnungen wird nicht nachgewiesen. In jedem Extremsegment $P_{i-1}$ und $P_i$ am **Mittelvalortheorem** gibt
$$
f(P_i) - f(P_{i-1}) = \nabla f(C_i) \cdot (P_i - P_{i-1}) = 0 ,
$$
weil der Gradient überall Null ist. Also $f(P_0) = f(P_1) = \dots = f(P_m)$, also $f(P) = f(Q)$.
:::
::::

:::attenzione
Ohne die Verbindung kann die Schlussfolgerung nicht gelten. Auf dem Freien $A = \{ (x, y) : x \neq 0 \}$ besteht aus zwei getrennten Halbplanern, die Funktion, die $1$ für $x > 0$ und $-1$ für $x < 0$ ist Null Gradient an jedem Punkt und ist nicht konstant.
:::

## Zweite Ableitungen und Hesse-Matrix

:::definizione{#derivate-parziali-seconde titolo="Partielle Ableitungen zweiter Ordnung"}
Wenn $f_x$ und $f_y$ wiederum partiell differenzierbar sind, sind ihre partielle Ableitungen die **zweiten Ableitungen** von $f$:
$$
f_{xx} = \frac{\partial}{\partial x} f_x, \qquad
f_{xy} = \frac{\partial}{\partial y} f_x, \qquad
f_{yx} = \frac{\partial}{\partial x} f_y, \qquad
f_{yy} = \frac{\partial}{\partial y} f_y .
$$
Im Symbol $f_{xy}$ unterscheidet man zunächst in Bezug auf $x$ und dann in Bezug auf $y$; $f_{xy}$ und $f_{yx}$ werden **gemischte zweite Ableitungen**genannt. $f$ ist**der Klasse**$C^2(A)$, wenn*alle* die zweiten Ableitungen existieren und auf $A$ stetig sind. Die zweiten Ableitungen beschreiben die Krümmung des Graphen und erscheinen in der Taylorformel und in der Studie von Maxima und Minima.
:::

::::teorema{#teorema-di-schwarz titolo="Satz von Schwarz"}
Wenn die gemischten zweiten Ableitungen $f_{xy}$ und $f_{yx}$ in einer Umgebung von $(x_0, y_0)$ und sind stetig bei $(x_0, y_0)$, dann
$$
f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0).
$$
Insbesondere für eine Klassenfunktion $C^2$ am**Ableitungsauftrag** *nicht* Zähl. In den Übungen wird die Berechnung halbiert, da von den vier zweiten Ableitungen drei ausreichen, und in den regulären Übungen dient der Vergleich zwischen $f_{xy}$ und $f_{yx}$ als **Rechnungskontrolle**.

:::dimostrazione
Wir drücken die gleiche doppelte Schritt in zweierlei Weise, jedes Mal, wenn der Mittelwert Satz zweimal. Für ausreichend kleine $h \neq 0$ und $k \neq 0$, Set
$$
\Delta(h, k) = f(x_0 + h, y_0 + k) - f(x_0 + h, y_0) - f(x_0, y_0 + k) + f(x_0, y_0) .
$$
Platz $\varphi(x) = f(x, y_0 + k) - f(x, y_0)$, es ist $\Delta(h, k) = \varphi(x_0 + h) - \varphi(x_0)$. Mit dem **Mittelwertsatz** gibt es $\xi$ zwischen $x_0$ und $x_0 + h$, so dass
$$
\Delta(h, k) = h\, \varphi'(\xi) = h \bigl[ f_x(\xi, y_0 + k) - f_x(\xi, y_0) \bigr] .
$$
Die Anwendung des Mittelwertes Theorem wieder auf $y \mapsto f_x(\xi, y)$ ergibt $\eta$ zwischen $y_0$ und $y_0 + k$ mit
$$
\Delta(h, k) = h\, k\, f_{xy}(\xi, \eta) .
$$
Die Argumentation wird wiederholt, indem man die Rollen der Variablen tauscht. $\psi(y) = f(x_0 + h, y) - f(x_0, y)$ Platz, es ist $\Delta(h, k) = \psi(y_0 + k) - \psi(y_0)$, und zwei Lagrange Theorem-Anwendungen liefern einen Punkt $(\xi', \eta')$, mit $\xi'$ zwischen $x_0$ und $x_0 + h$ und $\eta'$ zwischen $y_0$ und $y_0 + k$, so dass
$$
\Delta(h, k) = h\, k\, f_{yx}(\xi', \eta') .
$$
Da $h k \neq 0$, nach dem Vergleich der beiden Ausdrücke folgt $f_{xy}(\xi, \eta) = f_{yx}(\xi', \eta')$. Für $(h, k) \to (0, 0)$ neigen die Punkte $(\xi, \eta)$ und $(\xi', \eta')$ zu $(x_0, y_0)$; die gemischten Ableitungen sind stetig $(x_0, y_0)$, so dass der Grenzwert zu erhalten $f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0)$.
:::
::::

:::definizione{#matrice-hessiana titolo="Hesse-Matrix"}
Wenn $f$ alle seine zweiten Ableitungen bei $(x_0, y_0)$ hat, ist die **Hesse-Matrix** von $f$ bei $(x_0, y_0)$
$$
H_f(x_0, y_0) =
\begin{pmatrix}
f_{xx}(x_0, y_0) & f_{xy}(x_0, y_0) \\[4pt]
f_{yx}(x_0, y_0) & f_{yy}(x_0, y_0)
\end{pmatrix}.
$$
Für das **Schwarze Theorem**ist die Matrix bei $f$ der Klasse $C^2$**symmetrisch**. Die Hesse-Matrix sammelt die zweiten Ableitungen, während der Gradient die ersten sammelt: Sie liefert den quadratischen Term der Taylorformel und klassifiziert im Kapitel über Maxima und Minima kritische Punkte durch das Vorzeichen ihrer Eigenwerte.
:::

:::esempio
$f(x, y) = x^3 + x y^2$. Von den ersten Ableitungen $f_x = 3x^2 + y^2$ und $f_y = 2xy$ erhalten wir $f_{xx} = 6x$, $f_{xy} = 2y$, $f_{yx} = 2y$ und $f_{yy} = 2x$, also
$$
H_f(x, y) =
\begin{pmatrix}
6x & 2y \\[4pt]
2y & 2x
\end{pmatrix}.
$$
Die gemischte partielle Ableitungen **Kinzid**, in Übereinstimmung mit **Schwarzs Satz**, da $f$ ein Polynom und somit eine Klasse $C^2$ ist.
:::

## Taylorformel zweiter Ordnung

:::teorema{#formula-di-taylor-secondo-ordine titolo="Taylorformel zweiter Ordnung mit Peano-Restglied"}
Wenn $f$ Klasse $C^2$ in einem Kreis von $(x_0, y_0)$, dann für $(h, k) \to (0, 0)$
$$
\begin{aligned}
f(x_0 + h,\, y_0 + k) ={}& f(x_0, y_0) + f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k \\[6pt]
&+ \frac{1}{2} \Bigl( f_{xx}(x_0, y_0)\, h^2 + 2 f_{xy}(x_0, y_0)\, h k + f_{yy}(x_0, y_0)\, k^2 \Bigr) \\[6pt]
&+ o\bigl(h^2 + k^2\bigr).
\end{aligned}
$$
Polynom in den Termen $h = x - x_0$ und $k = y - y_0$ Ja **Taylor Polynom zweiter Ordnung** von $f$ konzentriert auf $(x_0, y_0)$; das Glied der ersten Instanz ist $\nabla f \cdot (h, k)$ und die zweite Stufe ist die **quadratische Form** mit der Hesse-Matrix assoziiert, mit dem Faktor $\dfrac{1}{2}$. Die Formel wird durch die Anwendung der ein-variablen Taylor Formel auf die Funktion $g(t) = f(x_0 + t h,\, y_0 + t k)$, deren Ableitungen mit der Kettenregel berechnet werden; für die Details beziehen wir uns auf die Referenztexte. Das Polynom ungefähr $f$ nahe dem Punkt mit einem Fehler, der gegenüber dem Quadrat der Entfernung vernachlässigbar ist, und im Kapitel über Maxima und minima entscheidet das **Vorzeichen des quadratischen Terms** über die Natur der kritischen Punkte.
:::

:::esempio
$f(x, y) = e^x \cos y$ bei $(0, 0)$. Wir haben $f(0,0) = 1$, und aus den Ableitungen $f_x = e^x \cos y$, $f_y = -e^x \sin y$, $f_{xx} = e^x \cos y$, $f_{xy} = -e^x \sin y$, $f_{yy} = -e^x \cos y$ erhalten wir die Werte $f_x(0,0) = 1$, $f_y(0,0) = 0$, $f_{xx}(0,0) = 1$, $f_{xy}(0,0) = 0$ und $f_{yy}(0,0) = -1$. Das Taylor Polynom zweiter Ordnung ist daher
$$
T_2(x, y) = 1 + x + \frac{x^2}{2} - \frac{y^2}{2}.
$$
:::

:::osservazione
Wenn $f$ ist ein Polynom der Grad-zu-Grad- $2$, Taylor Polynom zweiter Ordnung zentriert in einem Punkt *alle* **entspricht** $f$, weil der Unterschied zwischen den beiden ist ein Polynom der Grad-zu- $2$ das ist $o(h^2 + k^2)$Also ist es null. Dies bietet eine **unmittelbare Prüfung** der Berechnungen in Übungen mit polynomischen Funktionen.
:::
