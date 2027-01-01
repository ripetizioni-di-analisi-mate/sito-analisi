---
titolo: "Formelsammlung zur Analysis 2"
sommario: "Formeln der Analysis 2 mit ihren Voraussetzungen zu Grenzwerten und Ableitungen in mehreren Variablen, Dini und Lagrange, Kurven-, Doppel-, Dreifach- und Oberflächenintegralen, den Sätzen von Green, Gauß und Stokes sowie Potenz- und Fourierreihen."
descrizione: "Formelsammlung zur Analysis 2 als PDF mit Polarkoordinaten, Hesse-Matrix, Lagrange, Doppel- und Dreifachintegralen, Green, Gauß, Stokes, Taylor- und Fourierreihen."
---

## Grenzwerte und Stetigkeit in zwei Variablen

Die Beweise und Beispiele findest du im Kapitel [Funktionen mehrerer Variablen](/de/analisi-2/funzioni-di-piu-variabili/teoria).

:::formula{#norma-e-distanza titolo="Norm, Abstand und Umgebung"}
$$
\lVert (x, y) \rVert = \sqrt{x^2 + y^2},
\qquad
d(P, Q) = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}
$$
$$
B(P_0, r) = \{ P : \lVert P - P_0 \rVert < r \}
$$
Die Formeln gelten für $P = (x_1, y_1)$, $Q = (x_2, y_2)$ und $r > 0$. Im $\mathbb{R}^n$ ist die euklidische Norm die Quadratwurzel aus der Summe der Quadrate der $n$ Komponenten.
:::

:::formula{#condizioni-dominio titolo="Bedingungen für den maximalen Definitionsbereich"}
| Ausdruck | Bedingung |
| --- | --- |
| $\dfrac{A}{B}$ | $B \neq 0$ |
| $\sqrt[2k]{A}$ | $A \geq 0$ |
| $\ln A$ | $A > 0$ |
| $\arcsin A$, $\arccos A$ | $-1 \leq A \leq 1$ |

Alle Bedingungen, die sich aus dem Funktionsterm von $f(x, y)$ ergeben, müssen gleichzeitig erfüllt sein. Daher fasst man sie zu einem System zusammen.
:::

:::formula{#teorema-delle-restrizioni titolo="Grenzwerte entlang von Kurven"}
$$
\lim_{(x, y) \to P_0} f(x, y) = L
\implies
\lim_{t \to t_0} f(\gamma(t)) = L
$$
Die Implikation gilt für jede Kurve $\gamma$ im Definitionsbereich mit $\gamma(t) \to P_0$ und $\gamma(t) \neq P_0$ für $t \to t_0$. Ergeben sich entlang zweier Kurven verschiedene Grenzwerte, so existiert der Grenzwert von $f$ nicht. Am Ursprung betrachtet man häufig die Einschränkungen $f(x, mx)$, $f(0, y)$ und $f(x, x^2)$.
:::

:::formula{#confronto-due-variabili titolo="Einschließungssatz"}
$$
|f(x, y) - L| \leq g(x, y),
\qquad
\lim_{(x, y) \to P_0} g(x, y) = 0
\implies
\lim_{(x, y) \to P_0} f(x, y) = L
$$
Die Ungleichung muss in einer Umgebung von $P_0$ gelten, allenfalls mit Ausnahme von $P_0$ selbst. Mit diesem Satz lässt sich die Existenz eines Grenzwerts nachweisen.
:::

:::formula{#maggiorazioni-utili titolo="Nützliche Abschätzungen"}
$$
|x| \leq \sqrt{x^2 + y^2},
\qquad
x^2 \leq x^2 + y^2,
\qquad
|xy| \leq \frac{x^2 + y^2}{2}
$$
$$
0 \leq \frac{x^2}{x^2 + y^2} \leq 1,
\qquad
|\sin t| \leq |t|,
\qquad
|\sin t| \leq 1
$$
Die Abschätzungen gelten für alle $(x, y)$ und alle reellen $t$, beim Quotienten für $(x, y) \neq (0, 0)$. Sie gelten auch, wenn man $y$ anstelle von $x$ einsetzt.
:::

:::formula{#limitata-per-infinitesima titolo="Produkt einer beschränkten und einer gegen null strebenden Funktion"}
$$
|f(x, y)| \leq C,
\qquad
\lim_{(x, y) \to P_0} g(x, y) = 0
\implies
\lim_{(x, y) \to P_0} f(x, y)\, g(x, y) = 0
$$
Die Abschätzung $|f| \leq C$ muss in einer Umgebung von $P_0$ gelten. Sinus und Kosinus sind für beliebige reelle Argumente beschränkt, ebenso die Quotienten $\dfrac{x^2}{x^2 + y^2}$ und $\dfrac{xy}{x^2 + y^2}$.
:::

:::formula{#coordinate-polari-limiti titolo="Grenzwerte in Polarkoordinaten"}
$$
x = x_0 + \rho \cos\theta,
\qquad
y = y_0 + \rho \sin\theta,
\qquad
\rho > 0, \ \theta \in [0, 2\pi)
$$
$$
\begin{cases}
|f(x_0 + \rho \cos\theta,\, y_0 + \rho \sin\theta) - L| \leq g(\rho) \ \text{ für alle } \theta \\[4pt]
g(\rho) \to 0 \ \text{ für } \rho \to 0^+
\end{cases}
\implies
\lim_{(x, y) \to P_0} f(x, y) = L
$$
Die Funktion $g(\rho)$ muss **unabhängig von** $\theta$ sein. Für $P_0 = (0, 0)$ gilt $x^2 + y^2 = \rho^2$.
:::

:::formula{#limiti-notevoli-due-variabili titolo="Wichtige Grenzwerte für ein gegen null strebendes Argument"}
$$
\begin{aligned}
\lim_{(x, y) \to P_0} \frac{\sin g(x, y)}{g(x, y)} &= 1,
\qquad
\lim_{(x, y) \to P_0} \frac{1 - \cos g(x, y)}{g(x, y)^2} = \frac{1}{2} \\[6pt]
\lim_{(x, y) \to P_0} \frac{\ln\bigl(1 + g(x, y)\bigr)}{g(x, y)} &= 1,
\qquad
\lim_{(x, y) \to P_0} \frac{e^{g(x, y)} - 1}{g(x, y)} = 1
\end{aligned}
$$
Die Formeln gelten, wenn $g(x, y) \to 0$ für $(x, y) \to P_0$ und $g(x, y) \neq 0$ in einer Umgebung von $P_0$ ohne den Punkt $P_0$ selbst gilt. Am Ursprung ist $g = x^2 + y^2$ ein typisches Argument.
:::

:::formula{#continuita-e-prolungamento titolo="Stetigkeit und stetige Fortsetzung"}
$$
f \text{ stetig in } P_0 \iff \lim_{(x, y) \to P_0} f(x, y) = f(P_0)
$$
Die Definition gilt für einen Punkt $P_0$ des Definitionsbereichs, der zugleich Häufungspunkt dieses Bereichs ist. Polynome und elementare Funktionen sind auf ihrem Definitionsbereich stetig. Gleiches gilt für Summen, Produkte, Quotienten mit nicht verschwindendem Nenner und Verkettungen stetiger Funktionen. Gehört $P_0$ nicht zum Definitionsbereich und existiert dort der endliche Grenzwert $L$, so erhält man durch $\tilde{f}(P_0) = L$ eine stetige Fortsetzung.
:::

:::attenzione
Entlang aller Geraden kann der Grenzwert gleich sein, obwohl der Grenzwert in zwei Variablen nicht existiert. Für $f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$ gilt am Ursprung $f(x, mx) = \dfrac{mx}{x^2 + m^2} \to 0$ für jedes $m$ sowie $f(0, y) = 0$. Dagegen gilt $f(x, x^2) = \dfrac{1}{2}$ für jedes $x \neq 0$. Der Grenzwert existiert also nicht.
:::

## Partielle Ableitungen, totale Differenzierbarkeit und Tangentialebene

Die vollständigen Sätze und ihre Beweise findest du im Kapitel [Differentialrechnung in mehreren Variablen](/de/analisi-2/calcolo-differenziale/teoria).

:::formula{#derivate-parziali titolo="Partielle Ableitungen"}
$$
\begin{aligned}
f_x(x_0, y_0) &= \lim_{t \to 0} \frac{f(x_0 + t,\, y_0) - f(x_0, y_0)}{t} \\[6pt]
f_y(x_0, y_0) &= \lim_{t \to 0} \frac{f(x_0,\, y_0 + t) - f(x_0, y_0)}{t}
\end{aligned}
$$
Der Punkt $(x_0, y_0)$ liege im Inneren des Definitionsbereichs. Die Ableitungen existieren, wenn die jeweiligen Grenzwerte endlich sind. Bei der Berechnung von $f_x$ behandelt man $y$ als Konstante. An den Übergangsstellen stückweise definierter Funktionen verwendet man die Definition.
:::

:::formula{#gradiente titolo="Gradient"}
$$
\nabla f(x_0, y_0) = \bigl( f_x(x_0, y_0),\; f_y(x_0, y_0) \bigr),
\qquad
\nabla f = (f_x,\, f_y,\, f_z) \ \text{ in } \mathbb{R}^3
$$
Der Gradient ist an den Stellen definiert, an denen $f$ alle partiellen Ableitungen besitzt.
:::

:::formula{#differenziabilita titolo="Totale Differenzierbarkeit"}
$$
\lim_{(h, k) \to (0, 0)} \frac{f(x_0 + h,\, y_0 + k) - f(x_0, y_0) - f_x(x_0, y_0)\, h - f_y(x_0, y_0)\, k}{\sqrt{h^2 + k^2}} = 0
$$
$$
f(x_0 + h,\, y_0 + k) = f(x_0, y_0) + f_x\, h + f_y\, k + o\bigl(\sqrt{h^2 + k^2}\bigr)
$$
Beide Schreibweisen sind äquivalent und setzen voraus, dass $f$ in $(x_0, y_0)$ partiell differenzierbar ist. Das totale Differential ist die lineare Abbildung $(h, k) \mapsto f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k$.
:::

:::formula{#differenziale-totale titolo="Hinreichendes Kriterium für totale Differenzierbarkeit"}
$$
f_x,\ f_y \ \text{stetig in } (x_0, y_0)
\implies
f \ \text{total differenzierbar in } (x_0, y_0)
$$
Die partiellen Ableitungen müssen in einer Umgebung des Punktes existieren. Insbesondere ist eine Funktion der Klasse $C^1(A)$ in jedem Punkt der offenen Menge $A$ total differenzierbar.
:::

:::formula{#schema-implicazioni titolo="Zusammenhang zwischen den Eigenschaften"}
$$
C^1 \implies \text{total differenzierbar} \implies \text{stetig},
\qquad
\text{total differenzierbar} \implies \text{partiell differenzierbar}
$$
Keine der Implikationen lässt sich im Allgemeinen umkehren. Ist eine Funktion an einer Stelle unstetig, so ist sie dort auch nicht total differenzierbar.
:::

:::formula{#piano-tangente-grafico titolo="Tangentialebene an den Graphen"}
$$
z = f(x_0, y_0) + f_x(x_0, y_0)\,(x - x_0) + f_y(x_0, y_0)\,(y - y_0)
$$
Die Gleichung beschreibt die Tangentialebene an den Graphen im Punkt $\bigl(x_0, y_0, f(x_0, y_0)\bigr)$, wenn $f$ in $(x_0, y_0)$ total differenzierbar ist. Ein Normalenvektor der Ebene ist $\bigl(f_x(x_0, y_0),\, f_y(x_0, y_0),\, -1\bigr)$.
:::

## Richtungsableitung, Kettenregel und Taylorformel

Die Beweise der Formeln findest du im Kapitel [Differentialrechnung in mehreren Variablen](/de/analisi-2/calcolo-differenziale/teoria).

:::formula{#derivata-direzionale titolo="Richtungsableitung"}
$$
D_{\mathbf{v}} f(x_0, y_0) = \lim_{t \to 0} \frac{f(x_0 + t v_1,\, y_0 + t v_2) - f(x_0, y_0)}{t}
$$
Der Vektor $\mathbf{v} = (v_1, v_2)$ ist ein Einheitsvektor, es gilt also $v_1^2 + v_2^2 = 1$. Ist die Richtung durch einen beliebigen von null verschiedenen Vektor $\mathbf{w}$ vorgegeben, normiert man ihn durch $\mathbf{v} = \dfrac{\mathbf{w}}{|\mathbf{w}|}$.
:::

:::formula{#formula-del-gradiente titolo="Gradientenformel"}
$$
D_{\mathbf{v}} f(x_0, y_0) = \nabla f(x_0, y_0) \cdot \mathbf{v} = f_x(x_0, y_0)\, v_1 + f_y(x_0, y_0)\, v_2
$$
Die Formel gilt, wenn $f$ in $(x_0, y_0)$ **total differenzierbar** ist. An anderen Stellen berechnet man die Richtungsableitung anhand der Definition.
:::

:::formula{#direzione-massima-crescita titolo="Richtung des stärksten Anstiegs"}
$$
\max_{|\mathbf{v}| = 1} D_{\mathbf{v}} f(x_0, y_0) = |\nabla f(x_0, y_0)|,
\qquad
\mathbf{v} = \frac{\nabla f(x_0, y_0)}{|\nabla f(x_0, y_0)|}
$$
Vorausgesetzt wird, dass $f$ total differenzierbar ist und $\nabla f(x_0, y_0) \neq (0, 0)$ gilt. Der kleinste Wert $-|\nabla f(x_0, y_0)|$ wird in der entgegengesetzten Richtung erreicht. In allen Richtungen senkrecht zum Gradienten verschwindet die Richtungsableitung. Der Gradient steht daher senkrecht auf der Niveaukurve durch den Punkt.
:::

:::formula{#regola-della-catena titolo="Kettenregel mit einem Parameter"}
$$
\frac{d}{dt} f\bigl(x(t), y(t)\bigr) = f_x\bigl(x(t), y(t)\bigr)\, x'(t) + f_y\bigl(x(t), y(t)\bigr)\, y'(t)
$$
Die Formel gilt, wenn $x(t)$ und $y(t)$ an der Stelle $t$ differenzierbar sind und $f$ im Punkt $\bigl(x(t), y(t)\bigr)$ total differenzierbar ist. In Vektorschreibweise lautet die Ableitung $\nabla f\bigl(x(t), y(t)\bigr) \cdot \bigl(x'(t), y'(t)\bigr)$.
:::

:::formula{#regola-della-catena-due-parametri titolo="Kettenregel mit zwei Parametern"}
$$
\frac{\partial F}{\partial s} = f_x\, \frac{\partial x}{\partial s} + f_y\, \frac{\partial y}{\partial s},
\qquad
\frac{\partial F}{\partial t} = f_x\, \frac{\partial x}{\partial t} + f_y\, \frac{\partial y}{\partial t}
$$
Die Formeln gelten für $F(s, t) = f\bigl(x(s, t), y(s, t)\bigr)$, wenn $f$ total differenzierbar ist und $x$ und $y$ partielle Ableitungen besitzen. Die Ableitungen von $f$ wertet man im Punkt $\bigl(x(s, t), y(s, t)\bigr)$ aus.
:::

:::formula{#teorema-di-schwarz titolo="Zweite Ableitungen und Satz von Schwarz"}
$$
f_{xy} = \frac{\partial}{\partial y} f_x,
\qquad
f_{yx} = \frac{\partial}{\partial x} f_y,
\qquad
f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0)
$$
Die gemischten Ableitungen sind gleich, wenn $f_{xy}$ und $f_{yx}$ in einer Umgebung von $(x_0, y_0)$ existieren und in diesem Punkt stetig sind. Dies gilt insbesondere für jede Funktion $f$ der Klasse $C^2$.
:::

:::formula{#matrice-hessiana titolo="Hesse-Matrix"}
$$
H_f(x_0, y_0) =
\begin{pmatrix}
f_{xx}(x_0, y_0) & f_{xy}(x_0, y_0) \\[4pt]
f_{yx}(x_0, y_0) & f_{yy}(x_0, y_0)
\end{pmatrix},
\qquad
\det H_f = f_{xx} f_{yy} - f_{xy}^2
$$
Für eine Funktion $f$ der Klasse $C^2$ ist die Matrix nach dem Satz von Schwarz symmetrisch. In der Determinantenformel verwendet man $f_{xy} = f_{yx}$.
:::

:::formula{#formula-di-taylor-secondo-ordine titolo="Taylorformel zweiter Ordnung"}
$$
\begin{aligned}
f(x_0 + h,\, y_0 + k) ={}& f(x_0, y_0) + f_x(x_0, y_0)\, h + f_y(x_0, y_0)\, k \\[6pt]
&+ \frac{1}{2} \Bigl( f_{xx}(x_0, y_0)\, h^2 + 2 f_{xy}(x_0, y_0)\, h k + f_{yy}(x_0, y_0)\, k^2 \Bigr) \\[6pt]
&+ o\bigl(h^2 + k^2\bigr)
\end{aligned}
$$
Die Formel gilt für eine Funktion $f$ der Klasse $C^2$ in einer Umgebung von $(x_0, y_0)$ und für $(h, k) \to (0, 0)$ mit $h = x - x_0$ und $k = y - y_0$. Der quadratische Term lautet $\dfrac{1}{2}\, (h, k)\, H_f(x_0, y_0)\, (h, k)^{T}$.
:::

## Implizite Funktionen und Satz von Dini

Beweise und Beispiele findest du im Kapitel [Implizite Funktionen](/de/analisi-2/funzioni-implicite/teoria).

:::formula{#teorema-di-dini titolo="Satz über implizite Funktionen in zwei Variablen"}
$$
\begin{cases}
F(x_0, y_0) = 0 \\[4pt]
F_y(x_0, y_0) \neq 0
\end{cases}
\implies
\varphi'(x) = -\,\frac{F_x(x, \varphi(x))}{F_y(x, \varphi(x))}
$$
Die Funktion $F$ sei von der Klasse $C^1$ auf einer offenen Menge, die $(x_0, y_0)$ enthält. Unter den angegebenen Voraussetzungen gibt es eine Umgebung $I$ von $x_0$, eine Umgebung $J$ von $y_0$ und eine eindeutig bestimmte Funktion $\varphi : I \to J$ der Klasse $C^1$ mit $\varphi(x_0) = y_0$ und $F(x, \varphi(x)) = 0$ für jedes $x \in I$. Insbesondere gilt $\varphi'(x_0) = -\dfrac{F_x(x_0, y_0)}{F_y(x_0, y_0)}$.
:::

:::formula{#dini-scambio-variabili titolo="Implizite Funktion der Variablen y"}
$$
\begin{cases}
F(x_0, y_0) = 0 \\[4pt]
F_x(x_0, y_0) \neq 0
\end{cases}
\implies
\psi'(y) = -\,\frac{F_y(\psi(y), y)}{F_x(\psi(y), y)}
$$
In diesem Fall ist die Kurve $F = 0$ in einer Umgebung des Punktes der Graph von $x = \psi(y)$. An Punkten, an denen $F_x$ und $F_y$ zugleich verschwinden, ist der Satz in keiner der beiden Formen anwendbar. Solche Punkte heißen singulär.
:::

:::formula{#derivata-seconda-implicita titolo="Zweite Ableitung der impliziten Funktion"}
$$
\varphi''(x) = -\,\frac{F_{xx} F_y^2 - 2 F_{xy} F_x F_y + F_{yy} F_x^2}{F_y^3}
$$
Die Formel gilt für eine Funktion $F$ der Klasse $C^2$ unter den Voraussetzungen des Satzes von Dini. Alle partiellen Ableitungen wertet man in $(x, \varphi(x))$ aus. Zum selben Ergebnis gelangt man durch zweimaliges Ableiten der Identität $F(x, \varphi(x)) = 0$.
:::

:::formula{#punti-stazionari-implicita titolo="Stationäre Stellen der impliziten Funktion"}
$$
\varphi'(x_0) = 0 \iff F_x(x_0, y_0) = 0,
\qquad
\varphi''(x_0) = -\,\frac{F_{xx}(x_0, y_0)}{F_y(x_0, y_0)}
$$
Die Formeln gelten für $F$ der Klasse $C^2$ mit $F(x_0, y_0) = 0$ und $F_y(x_0, y_0) \neq 0$. Die zweite Formel gilt an Stellen mit $F_x(x_0, y_0) = 0$. Ist $\varphi''(x_0) < 0$, so ist $x_0$ eine lokale Maximumstelle von $\varphi$. Ist $\varphi''(x_0) > 0$, so liegt dort ein lokales Minimum vor.
:::

:::formula{#retta-tangente-implicita titolo="Tangente an eine Niveaukurve"}
$$
F_x(x_0, y_0)\,(x - x_0) + F_y(x_0, y_0)\,(y - y_0) = 0
$$
Die Formel gilt für eine Funktion $F$ der Klasse $C^1$ mit $F(x_0, y_0) = 0$ und $\nabla F(x_0, y_0) \neq (0, 0)$. Der Gradient $\nabla F(x_0, y_0)$ steht senkrecht auf der Kurve. Ist $F_y(x_0, y_0) = 0$, so verläuft die Tangente vertikal.
:::

:::formula{#teorema-di-dini-tre-variabili titolo="Satz über implizite Funktionen in drei Variablen"}
$$
\begin{cases}
F(x_0, y_0, z_0) = 0 \\[4pt]
F_z(x_0, y_0, z_0) \neq 0
\end{cases}
\implies
g_x = -\,\frac{F_x}{F_z},
\qquad
g_y = -\,\frac{F_y}{F_z}
$$
Die Funktion $F$ sei von der Klasse $C^1$. In einer Umgebung von $(x_0, y_0, z_0)$ ist die Fläche $F = 0$ der Graph einer Funktion $z = g(x, y)$ der Klasse $C^1$ mit $g(x_0, y_0) = z_0$. Die Ableitungen von $F$ wertet man in $(x, y, g(x, y))$ aus.
:::

:::formula{#piano-tangente-superficie-livello titolo="Tangentialebene an eine Niveaufläche"}
$$
F_x(P_0)\,(x - x_0) + F_y(P_0)\,(y - y_0) + F_z(P_0)\,(z - z_0) = 0
$$
Die Formel gilt für eine Funktion $F$ der Klasse $C^1$ mit $F(P_0) = 0$ und $\nabla F(P_0) \neq (0, 0, 0)$, wobei $P_0 = (x_0, y_0, z_0)$ ist. Der Gradient $\nabla F(P_0)$ ist ein Normalenvektor der Fläche.
:::

:::formula{#dini-per-sistemi titolo="Satz über implizite Funktionen für Gleichungssysteme"}
$$
\frac{\partial(F, G)}{\partial(y, z)}(P_0)
= \det \begin{pmatrix} F_y & F_z \\ G_y & G_z \end{pmatrix}(P_0) \neq 0
$$
$$
\begin{cases}
F_x + F_y\, y'(x) + F_z\, z'(x) = 0 \\[4pt]
G_x + G_y\, y'(x) + G_z\, z'(x) = 0
\end{cases}
$$
Es seien $F$ und $G$ von der Klasse $C^1$. Ist $P_0$ eine Lösung des Systems $F = 0$, $G = 0$ und die angegebene Jacobi-Determinante ungleich null, so definiert das System in einer Umgebung von $P_0$ die Funktionen $y = y(x)$ und $z = z(x)$ der Klasse $C^1$. Die Ableitungen $y'(x_0)$ und $z'(x_0)$ lösen das lineare System in den Unbekannten $y'$ und $z'$. Die Ableitungen von $F$ und $G$ wertet man dabei in $P_0$ aus.
:::

## Extremwerte mit und ohne Nebenbedingungen

Die Verfahren und vollständigen Beispiele findest du im Kapitel [Extremwerte mit und ohne Nebenbedingungen](/de/analisi-2/massimi-e-minimi/teoria).

:::formula{#punti-critici titolo="Kritische Punkte und Satz von Fermat"}
$$
\begin{cases}
f_x(x_0, y_0) = 0 \\[4pt]
f_y(x_0, y_0) = 0
\end{cases}
$$
Ist $(x_0, y_0)$ eine lokale Extremstelle im Inneren des Definitionsbereichs und besitzt $f$ dort partielle Ableitungen, so ist das System erfüllt. Extremstellen ohne Nebenbedingungen sucht man daher unter den kritischen Punkten und den inneren Punkten, an denen $f$ nicht alle partiellen Ableitungen besitzt.
:::

:::formula{#criterio-della-hessiana titolo="Klassifikation mit der Hesse-Matrix"}
$$
\begin{aligned}
\det H > 0, \ f_{xx} > 0 &\implies \text{lokales Minimum} \\[4pt]
\det H > 0, \ f_{xx} < 0 &\implies \text{lokales Maximum} \\[4pt]
\det H < 0 &\implies \text{Sattelpunkt}
\end{aligned}
$$
Das Kriterium gilt an einem kritischen Punkt von $f$ der Klasse $C^2$. Dabei ist $H = H_f(x_0, y_0)$ und alle Ableitungen werden in diesem Punkt ausgewertet. Für $\det H = 0$ liefert das Kriterium keine Entscheidung.
:::

:::formula{#caso-degenere titolo="Singuläre Hesse-Matrix und Vorzeichenuntersuchung"}
$$
\begin{aligned}
f(x, y) - f(x_0, y_0) \geq 0 \ \text{ in der Nähe von } (x_0, y_0) &\implies \text{lokales Minimum} \\[4pt]
f(x, y) - f(x_0, y_0) \leq 0 \ \text{ in der Nähe von } (x_0, y_0) &\implies \text{lokales Maximum}
\end{aligned}
$$
Bei $\det H = 0$ untersucht man das Vorzeichen der Differenz direkt. Nimmt sie in *jeder* Umgebung beide Vorzeichen an, so liegt ein Sattelpunkt vor. Zum Nachweis genügen zwei Kurven durch den Punkt, entlang derer die Differenz entgegengesetzte Vorzeichen hat.
:::

:::formula{#weierstrass-metodo-compatto titolo="Satz von Weierstraß und globale Extremwerte"}
$$
K \ \text{kompakt}, \ f \ \text{stetig auf } K
\implies
f \ \text{besitzt ein globales Maximum und Minimum auf } K
$$
Eine Teilmenge von $\mathbb{R}^n$ ist kompakt, wenn sie abgeschlossen und beschränkt ist. Als Kandidaten kommen kritische Punkte im Inneren, innere Punkte, an denen $f$ nicht alle partiellen Ableitungen besitzt, und Extremstellen der Einschränkung auf den Rand einschließlich der Eckpunkte infrage. Ein Vergleich der Werte von $f$ an diesen Stellen liefert Maximum und Minimum.
:::

:::formula{#studio-della-frontiera titolo="Einschränkung auf den Rand"}
$$
g(t) = f(x_0 + r\cos t,\; y_0 + r\sin t),
\qquad
t \in [0, 2\pi]
$$
Die Formel beschreibt die Einschränkung von $f$ auf den Kreis mit Mittelpunkt $(x_0, y_0)$ und Radius $r$. Auf der Strecke $y = c$ mit $x \in [a, b]$ lautet die Einschränkung $g(x) = f(x, c)$. Man untersucht sie auf $[a, b]$ und berücksichtigt auch die Intervallgrenzen als Kandidaten.
:::

:::formula{#moltiplicatori-di-lagrange titolo="Lagrange-Multiplikatoren bei einer Nebenbedingung"}
$$
\begin{cases}
f_x(x, y) = \lambda\, g_x(x, y) \\[4pt]
f_y(x, y) = \lambda\, g_y(x, y) \\[4pt]
g(x, y) = 0
\end{cases}
$$
Die Funktionen $f$ und $g$ seien von der Klasse $C^1$. Liegt in $(x_0, y_0)$ ein Extremum unter der Nebenbedingung vor und gilt $\nabla g(x_0, y_0) \neq (0, 0)$, so gibt es ein $\lambda$, sodass $(x_0, y_0, \lambda)$ das System löst. Ist die durch die Nebenbedingung festgelegte Menge kompakt, vergleicht man die Werte von $f$ an den Lösungen und den zulässigen Punkten mit $\nabla g = (0, 0)$, um Maximum und Minimum zu bestimmen.
:::

:::formula{#moltiplicatori-due-vincoli titolo="Lagrange-Multiplikatoren bei zwei Nebenbedingungen"}
$$
\begin{cases}
\nabla f(x, y, z) = \lambda\, \nabla g(x, y, z) + \mu\, \nabla h(x, y, z) \\[4pt]
g(x, y, z) = 0 \\[4pt]
h(x, y, z) = 0
\end{cases}
$$
Die Regel gilt für Funktionen $f$, $g$ und $h$ der Klasse $C^1$ an den Stellen, an denen $\nabla g$ und $\nabla h$ linear unabhängig sind. Das System besteht aus fünf Gleichungen für die Unbekannten $x$, $y$, $z$, $\lambda$ und $\mu$.
:::

:::formula{#quadrato-della-distanza titolo="Abstand von einem Punkt"}
$$
d^2 = (x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2
$$
Die Quadratwurzel wächst streng monoton. Daher haben der Abstand und sein Quadrat dieselben Maximum- und Minimumstellen. Bei Problemen des kleinsten Abstands minimiert man deshalb den wurzelfreien Ausdruck $d^2$.
:::

:::attenzione
Zulässige Punkte mit $\nabla g = (0, 0)$ können im Lagrange-System fehlen. Unter der Nebenbedingung $g(x, y) = y^3 - x^2 = 0$ hat die Funktion $f(x, y) = y$ im Ursprung ein Minimum, denn auf der zulässigen Menge gilt $y = x^{\frac{2}{3}} \geq 0$. Im Ursprung verlangt das System $(0, 1) = \lambda\,(0, 0)$. Diese Gleichung ist unlösbar. Daher muss man den Ursprung gesondert als Kandidaten berücksichtigen.
:::

## Kurven, Bogenlänge und Kurvenintegrale

Definitionen und Beweise findest du im Kapitel [Kurven und Kurvenintegrale](/de/analisi-2/curve-e-integrali-di-linea/teoria).

:::formula{#curva-regolare titolo="Reguläre Kurve und Einheitstangentenvektor"}
$$
\gamma'(t) = \bigl(x'(t),\, y'(t),\, z'(t)\bigr) \neq \mathbf{0},
\qquad
T(t) = \frac{\gamma'(t)}{\lVert \gamma'(t) \rVert}
$$
Die Kurve $\gamma : [a, b] \to \mathbb{R}^n$ heißt regulär, wenn sie von der Klasse $C^1$ ist und $\gamma'(t) \neq \mathbf{0}$ für jedes $t \in (a, b)$ gilt. Sie heißt stückweise regulär, wenn sie stetig und auf jedem Teilintervall einer Zerlegung von $[a, b]$ regulär ist.
:::

:::formula{#retta-tangente-curva titolo="Tangente an eine parametrisierte Kurve"}
$$
r(s) = \gamma(t_0) + s\, \gamma'(t_0),
\qquad
s \in \mathbb{R}
$$
Die Formel gilt an Punkten mit $\gamma'(t_0) \neq \mathbf{0}$. Bei einer ebenen Kurve mit $x'(t_0) \neq 0$ hat die Tangente die Steigung $\dfrac{y'(t_0)}{x'(t_0)}$.
:::

:::formula{#formula-della-lunghezza titolo="Länge einer Kurve"}
$$
L(\gamma) = \int_a^b \lVert \gamma'(t) \rVert \, dt = \int_a^b \sqrt{x'(t)^2 + y'(t)^2 + z'(t)^2} \, dt
$$
Die Formel gilt für eine stückweise reguläre Kurve $\gamma$. Bei einer ebenen Kurve entfällt der Term $z'(t)^2$. Wird derselbe Bogen mehrmals durchlaufen, zählt die Formel seine Länge entsprechend oft. Bei einfachen Kurven erhält man die Länge der Kurvenspur.
:::

:::formula{#lunghezza-grafico-polare titolo="Länge eines Graphen und einer Kurve in Polarkoordinaten"}
$$
L = \int_a^b \sqrt{1 + f'(x)^2} \, dx,
\qquad
L = \int_{\theta_1}^{\theta_2} \sqrt{\rho(\theta)^2 + \rho'(\theta)^2} \, d\theta
$$
Die erste Formel gilt für den Graphen einer Funktion $f$ der Klasse $C^1$ auf $[a, b]$. Die zweite gilt für die Kurve $\rho = \rho(\theta)$, also $\gamma(\theta) = \bigl(\rho(\theta)\cos\theta,\, \rho(\theta)\sin\theta\bigr)$, mit einer Funktion $\rho$ der Klasse $C^1$.
:::

:::formula{#ascissa-curvilinea titolo="Bogenlängenparameter"}
$$
s(t) = \int_a^t \lVert \gamma'(\tau) \rVert \, d\tau,
\qquad
ds = \lVert \gamma'(t) \rVert \, dt
$$
Ist $\gamma$ regulär, so bildet die streng monoton wachsende Funktion $s$ das Intervall $[a, b]$ auf $[0, L(\gamma)]$ ab. Die Größe $ds$ ist das Bogenlängenelement im Kurvenintegral.
:::

:::formula{#parametrizzazioni-curve titolo="Häufige Parametrisierungen"}
$$
\begin{aligned}
\text{Strecke von } P \text{ bis } Q \qquad & \gamma(t) = P + t\,(Q - P), \quad t \in [0, 1] \\[4pt]
\text{Kreis} \qquad & \gamma(t) = (x_0 + r\cos t,\; y_0 + r\sin t), \quad t \in [0, 2\pi] \\[4pt]
\text{Ellipse} \qquad & \gamma(t) = (a\cos t,\; b\sin t), \quad t \in [0, 2\pi] \\[4pt]
\text{Schraubenlinie} \qquad & \gamma(t) = (\cos t,\; \sin t,\; t), \quad \lVert \gamma'(t) \rVert = \sqrt{2}
\end{aligned}
$$
Mit wachsendem $t$ durchläuft man Kreis und Ellipse gegen den Uhrzeigersinn. Für den Kreis gilt $\lVert \gamma'(t) \rVert = r$.
:::

:::formula{#integrale-prima-specie titolo="Kurvenintegral erster Art"}
$$
\int_\gamma f \, ds = \int_a^b f(\gamma(t))\, \lVert \gamma'(t) \rVert \, dt
$$
Die Formel gilt für eine reguläre Kurve $\gamma$ und eine auf der Kurvenspur stetige Funktion $f$. Bei stückweise regulären Kurven addiert man die Beiträge der Teilstücke. Der Wert hängt weder von der Parametrisierung noch von der Durchlaufrichtung ab. Für $f = 1$ erhält man die Kurvenlänge.
:::

:::formula{#massa-baricentro-filo titolo="Masse und Schwerpunkt eines Drahtes"}
$$
m = \int_\gamma \delta \, ds,
\qquad
\bar{x} = \frac{1}{m} \int_\gamma x\, \delta \, ds,
\qquad
\bar{y} = \frac{1}{m} \int_\gamma y\, \delta \, ds
$$
Die Längendichte $\delta \geq 0$ sei auf der Kurvenspur stetig. Im Raum kommt die Koordinate $\bar{z}$ hinzu. Für einen homogenen Draht gilt $\bar{x} = \dfrac{1}{L} \displaystyle\int_\gamma x \, ds$. Bei einem homogenen Draht mit achsensymmetrischer Kurvenspur liegt der Schwerpunkt auf der Symmetrieachse.
:::

:::formula{#integrale-seconda-specie titolo="Kurvenintegral zweiter Art"}
$$
\int_\gamma F \cdot d\gamma = \int_a^b F(\gamma(t)) \cdot \gamma'(t) \, dt
= \int_a^b \bigl( F_1(\gamma(t))\, x'(t) + F_2(\gamma(t))\, y'(t) \bigr) \, dt
$$
Vorausgesetzt werden eine reguläre Kurve $\gamma$ und ein auf der Kurvenspur stetiges Vektorfeld $F = (F_1, F_2)$. Im Raum kommt der Term $F_3(\gamma(t))\, z'(t)$ hinzu. In der Schreibweise mit Differentialformen lautet das Integral $\displaystyle\int_\gamma F_1 \, dx + F_2 \, dy$. Ist $F$ ein Kraftfeld, so gibt das Integral die verrichtete Arbeit an.
:::

:::formula{#orientazione-integrali-linea titolo="Kurvenintegrale und Orientierung"}
$$
\int_{-\gamma} f \, ds = \int_\gamma f \, ds,
\qquad
\int_{-\gamma} F \cdot d\gamma = -\int_\gamma F \cdot d\gamma
$$
Die umgekehrt durchlaufene Kurve ist $(-\gamma)(t) = \gamma(a + b - t)$ mit $t \in [a, b]$. Das Kurvenintegral zweiter Art hängt also von der in der Aufgabe vorgegebenen Durchlaufrichtung ab.
:::

## Konservative Vektorfelder, Potenzial und Satz von Green

Die Sätze und Beweise findest du im Kapitel [Vektorfelder und Satz von Green](/de/analisi-2/campi-vettoriali/teoria).

:::formula{#campo-conservativo titolo="Konservatives Vektorfeld und Potenzial"}
$$
\nabla U = F,
\qquad
U_x = F_1, \quad U_y = F_2, \quad U_z = F_3
$$
Das Vektorfeld $F$ sei auf einer offenen, zusammenhängenden Menge $A$ stetig und das Potenzial $U$ von der Klasse $C^1$ auf $A$. In der Ebene entfällt die dritte Gleichung. Zwei Potenziale desselben Feldes auf $A$ unterscheiden sich nur um eine Konstante.
:::

:::formula{#lavoro-campo-conservativo titolo="Arbeit eines konservativen Vektorfeldes"}
$$
\int_\gamma F \cdot d\gamma = U(Q) - U(P),
\qquad
\oint_\gamma F \cdot d\gamma = 0 \ \text{ falls } \gamma \text{ geschlossen ist}
$$
Die Formel gilt für $F = \nabla U$ auf $A$ und eine stückweise reguläre Kurve $\gamma$ in $A$ von $P$ nach $Q$. Ist die Zirkulation von $F$ entlang einer geschlossenen Kurve in $A$ ungleich null, so ist $F$ auf $A$ nicht konservativ.
:::

:::formula{#campo-irrotazionale titolo="Wirbelfreies Vektorfeld"}
$$
\frac{\partial F_1}{\partial y} = \frac{\partial F_2}{\partial x} \ \text{ in } A,
\qquad
\operatorname{rot} F = (0, 0, 0) \ \text{ in } A \subseteq \mathbb{R}^3
$$
Für ein Feld $F$ der Klasse $C^1$ ist diese Bedingung *notwendig* dafür, dass $F$ konservativ ist. Stimmen die entsprechenden partiellen Ableitungen der Feldkomponenten nicht überein, ist das Feld also nicht konservativ.
:::

:::formula{#criterio-campi-conservativi titolo="Kriterium für konservative Vektorfelder"}
$$
\begin{cases}
F \ \text{von der Klasse } C^1 \text{ und wirbelfrei auf } A \\[4pt]
A \ \text{einfach zusammenhängend}
\end{cases}
\implies
F \ \text{konservativ auf } A
$$
Einfach zusammenhängend sind $\mathbb{R}^2$, $\mathbb{R}^3$, konvexe Mengen, Halbebenen und $\mathbb{R}^3$ ohne einen Punkt. Beispiele für nicht einfach zusammenhängende Mengen sind $\mathbb{R}^2 \setminus \{(0, 0)\}$, Kreisringe und $\mathbb{R}^3$ ohne eine Gerade.
:::

:::formula{#potenziale-integrazione-successiva titolo="Potenzial durch schrittweise Integration"}
$$
U(x, y) = \int F_1(x, y) \, dx + c(y),
\qquad
c'(y) = F_2(x, y) - \frac{\partial}{\partial y} \int F_1(x, y) \, dx
$$
Die Stammfunktion bezüglich $x$ berechnet man bei festem $y$. Ist das Feld konservativ, so hängt die rechte Seite der Gleichung für $c'(y)$ nur von $y$ ab. Durch Integration nach $y$ erhält man $c(y)$ bis auf eine Konstante.
:::

:::formula{#potenziale-spezzata titolo="Potenzial als Arbeit entlang eines Streckenzugs"}
$$
U(x, y) = \int_{x_0}^{x} F_1(t, y_0) \, dt + \int_{y_0}^{y} F_2(x, t) \, dt
$$
$$
U(x, y, z) = \int_{x_0}^{x} F_1(t, y_0, z_0) \, dt + \int_{y_0}^{y} F_2(x, t, z_0) \, dt + \int_{z_0}^{z} F_3(x, y, t) \, dt
$$
Das Feld $F$ sei konservativ auf einer offenen Menge, die den achsenparallelen Streckenzug von $(x_0, y_0)$ nach $(x, y)$ enthält, im Raum von $(x_0, y_0, z_0)$ nach $(x, y, z)$. Oft wählt man den Ursprung als Anfangspunkt.
:::

:::formula{#teorema-di-green titolo="Satz von Green"}
$$
\oint_{\partial D} F_1 \, dx + F_2 \, dy
= \iint_D \left( \frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right) dx \, dy
$$
Es sei $D$ ein reguläres Gebiet mit stückweise regulärem, positiv orientiertem Rand $\partial D$. Das Feld $F = (F_1, F_2)$ sei von der Klasse $C^1$ auf einer offenen Menge, die $D$ enthält. Bei positiver Orientierung liegt $D$ beim Durchlaufen des Randes links. Den äußeren Rand durchläuft man gegen den Uhrzeigersinn, die Ränder der Löcher im Uhrzeigersinn.
:::

:::formula{#area-con-green titolo="Flächeninhalt mit dem Satz von Green"}
$$
\operatorname{area}(D)
= \oint_{\partial D} x \, dy
= -\oint_{\partial D} y \, dx
= \frac{1}{2} \oint_{\partial D} (x \, dy - y \, dx)
$$
Die Formeln gelten für ein reguläres Gebiet $D$ mit positiv orientiertem Rand. Für die Ellipse $r(t) = (a\cos t,\, b\sin t)$ mit $t \in [0, 2\pi]$ liefert die dritte Formel $\pi a b$.
:::

:::attenzione
Auf einer offenen, nicht einfach zusammenhängenden Menge ist ein wirbelfreies Feld nicht unbedingt konservativ. Das Feld $F(x, y) = \left( \dfrac{-y}{x^2 + y^2},\, \dfrac{x}{x^2 + y^2} \right)$ ist auf $\mathbb{R}^2 \setminus \{(0, 0)\}$ wirbelfrei, seine Zirkulation entlang des gegen den Uhrzeigersinn durchlaufenen Einheitskreises beträgt jedoch $2\pi$. Daher ist das Feld auf $\mathbb{R}^2 \setminus \{(0, 0)\}$ nicht konservativ. Auf der Halbebene $x > 0$ ist $\arctan \dfrac{y}{x}$ ein Potenzial.
:::

## Doppel- und Dreifachintegrale und ihre Rückführung auf einfachere Integrale

Beweise und Beispiele findest du im Kapitel [Doppel- und Dreifachintegrale](/de/analisi-2/integrali-doppi-e-tripli/teoria).

:::formula{#teorema-di-fubini titolo="Satz von Fubini für Rechtecke"}
$$
\iint_{[a, b] \times [c, d]} f(x, y)\, dx\, dy
= \int_a^b \left( \int_c^d f(x, y)\, dy \right) dx
= \int_c^d \left( \int_a^b f(x, y)\, dx \right) dy
$$
Die Formel gilt, wenn $f$ auf dem Rechteck stetig ist. Beide Integrationsreihenfolgen liefern denselben Wert.
:::

:::formula{#variabili-separate titolo="Funktionen mit getrennten Variablen"}
$$
\iint_{[a, b] \times [c, d]} g(x)\, h(y)\, dx\, dy
= \left( \int_a^b g(x)\, dx \right) \left( \int_c^d h(y)\, dy \right)
$$
Die Formel setzt voraus, dass $g$ auf $[a, b]$ und $h$ auf $[c, d]$ stetig ist. Sie gilt *nur* für rechteckige Integrationsgebiete. Eine entsprechende Formel gilt für drei Faktoren auf einem Quader.
:::

:::formula{#riduzione-domini-normali titolo="Iterierte Integration über Normalbereiche"}
$$
D = \left\{ (x, y) :
\begin{cases}
a \leq x \leq b \\
g_1(x) \leq y \leq g_2(x)
\end{cases}
\right\}
\implies
\iint_D f\, dx\, dy = \int_a^b \left( \int_{g_1(x)}^{g_2(x)} f(x, y)\, dy \right) dx
$$
$$
D = \left\{ (x, y) :
\begin{cases}
c \leq y \leq d \\
h_1(y) \leq x \leq h_2(y)
\end{cases}
\right\}
\implies
\iint_D f\, dx\, dy = \int_c^d \left( \int_{h_1(y)}^{h_2(y)} f(x, y)\, dx \right) dy
$$
Die Formeln gelten für stetiges $f$ auf $D$ und stetige Randfunktionen $g_1 \leq g_2$ bzw. $h_1 \leq h_2$. Die äußere Integrationsvariable durchläuft ein festes Intervall.
:::

:::formula{#scambio-ordine titolo="Vertauschen der Integrationsreihenfolge"}
$$
\int_0^1 \left( \int_x^1 f(x, y)\, dy \right) dx
= \int_0^1 \left( \int_0^y f(x, y)\, dx \right) dy
$$
Beide Darstellungen beschreiben dasselbe Dreieck mit den Eckpunkten $(0, 0)$, $(0, 1)$ und $(1, 1)$. Es ist bezüglich beider Achsen ein Normalbereich. Im allgemeinen Fall skizziert man das Integrationsgebiet und beschreibt es bezüglich der jeweils anderen Achse.
:::

:::formula{#proprieta-integrale titolo="Linearität, Additivität und Monotonie"}
$$
\iint_{D_1 \cup D_2} f = \iint_{D_1} f + \iint_{D_2} f,
\qquad
\left| \iint_D f \right| \leq \iint_D |f|
$$
Die Additivität gilt, wenn $D_1$ und $D_2$ keine gemeinsamen inneren Punkte haben. Das Integral ist linear. Aus $f \leq g$ auf $D$ folgt $\displaystyle\iint_D f \leq \iint_D g$.
:::

:::formula{#simmetrie titolo="Symmetrien des Integrationsgebiets"}
$$
f(-x, y) = -f(x, y) \implies \iint_D f \, dx\, dy = 0,
\qquad
f(-x, y) = f(x, y) \implies \iint_D f \, dx\, dy = 2 \iint_{D^+} f \, dx\, dy
$$
Die Formeln gelten für eine stetige Funktion $f$ auf einem Gebiet $D$, das symmetrisch zur $y$-Achse ist. Dabei ist $D^+$ der Teil von $D$, in dem $x \geq 0$ gilt. Durch Vertauschen von $x$ und $y$ erhält man die Formeln für Gebiete, die zur $x$-Achse symmetrisch sind. Bei Dreifachintegralen gelten entsprechende Regeln für die Symmetrie bezüglich der Koordinatenebenen.
:::

:::formula{#integrazione-per-fili titolo="Integration entlang paralleler Geraden"}
$$
\iiint_E f\, dx\, dy\, dz
= \iint_D \left( \int_{\alpha(x, y)}^{\beta(x, y)} f(x, y, z)\, dz \right) dx\, dy
$$
Die Formel gilt für $E = \{ (x, y, z) : (x, y) \in D, \ \alpha(x, y) \leq z \leq \beta(x, y) \}$ mit stetigen Randfunktionen $\alpha \leq \beta$ auf $D$ und einer stetigen Funktion $f$ auf $E$. Sie eignet sich für Körper zwischen zwei Graphen.
:::

:::formula{#integrazione-per-strati titolo="Schichtenweise Integration"}
$$
\iiint_E f\, dx\, dy\, dz = \int_a^b \left( \iint_{E_z} f(x, y, z)\, dx\, dy \right) dz,
\qquad
\iiint_E g(z)\, dx\, dy\, dz = \int_a^b g(z)\, \operatorname{Area}(E_z)\, dz
$$
Der Körper $E$ liege zwischen den Ebenen $z = a$ und $z = b$. Dabei ist $E_z$ der Querschnitt in Höhe $z$ und die Integranden seien stetig. Die zweite Formel verwendet man, wenn die Funktion nur von $z$ abhängt.
:::

## Variablentransformation und Jacobi-Determinante

Die Formeln mit Beweisen und Beispielen findest du im Kapitel [Doppel- und Dreifachintegrale](/de/analisi-2/integrali-doppi-e-tripli/teoria).

:::formula{#cambiamento-di-variabili titolo="Transformationssatz"}
$$
\iint_D f(x, y)\, dx\, dy
= \iint_{D'} f\bigl( x(u, v),\, y(u, v) \bigr)\, |J(u, v)|\, du\, dv,
\qquad
J = \det
\begin{pmatrix}
\dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[10pt]
\dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v}
\end{pmatrix}
$$
Die Abbildung $\Phi(u, v) = \bigl(x(u, v), y(u, v)\bigr)$ sei von der Klasse $C^1$ und im Inneren von $D'$ injektiv. Es gelte $J \neq 0$ im Inneren von $D'$ sowie $D = \Phi(D')$. Die Funktion $f$ sei auf $D$ stetig. Bei Dreifachintegralen ist $J$ die Determinante der $3 \times 3$-Matrix der partiellen Ableitungen.
:::

:::formula{#jacobiano-inverso titolo="Jacobi-Determinante der Umkehrabbildung"}
$$
\det \frac{\partial(x, y)}{\partial(u, v)} = \frac{1}{\det \dfrac{\partial(u, v)}{\partial(x, y)}}
$$
Die Formel gilt, wenn die neuen Variablen durch $u = u(x, y)$ und $v = v(x, y)$ vorgegeben sind und die Determinante im Nenner nicht null ist. Für $u = xy$ und $v = \dfrac{y}{x}$ erhält man im ersten Quadranten $dx\, dy = \dfrac{du\, dv}{2v}$.
:::

:::formula{#trasformazioni-lineari titolo="Lineare Transformationen"}
$$
u = a_1 x + b_1 y,
\quad
v = a_2 x + b_2 y
\implies
dx\, dy = \frac{du\, dv}{|a_1 b_2 - a_2 b_1|}
$$
Die Formel gilt für $a_1 b_2 - a_2 b_1 \neq 0$. Ein Parallelogramm, dessen Seiten auf Geraden mit konstantem $u$ oder konstantem $v$ liegen, wird zu einem Rechteck in der $uv$-Ebene.
:::

:::formula{#coordinate-polari titolo="Polarkoordinaten"}
$$
x = \rho \cos\theta,
\qquad
y = \rho \sin\theta,
\qquad
dx\, dy = \rho \, d\rho\, d\theta
$$
Es gelten $\rho \geq 0$ und $\theta \in [0, 2\pi)$ mit $x^2 + y^2 = \rho^2$. Die Kreisscheibe um den Ursprung mit Radius $R$ wird durch $0 \leq \rho \leq R$ und $0 \leq \theta \leq 2\pi$ beschrieben, der Kreisring mit den Radien $R_1 < R_2$ durch $R_1 \leq \rho \leq R_2$. Für den Mittelpunkt $(x_0, y_0)$ schreibt man $x = x_0 + \rho\cos\theta$ und $y = y_0 + \rho\sin\theta$. Die Jacobi-Determinante bleibt gleich.
:::

:::formula{#coordinate-ellittiche titolo="Elliptische Polarkoordinaten"}
$$
x = a \rho \cos\theta,
\qquad
y = b \rho \sin\theta,
\qquad
dx\, dy = a b \rho \, d\rho\, d\theta
$$
Es gelten $a, b > 0$, $\rho \geq 0$ und $\theta \in [0, 2\pi)$. Das Ellipsengebiet $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} \leq 1$ wird durch $0 \leq \rho \leq 1$ und $0 \leq \theta \leq 2\pi$ beschrieben. Sein Flächeninhalt ist $\pi a b$.
:::

:::formula{#coordinate-cilindriche titolo="Zylinderkoordinaten"}
$$
x = \rho \cos\theta,
\qquad
y = \rho \sin\theta,
\qquad
z = z,
\qquad
dx\, dy\, dz = \rho \, d\rho\, d\theta\, dz
$$
Es gelten $\rho \geq 0$ und $\theta \in [0, 2\pi)$. Zylinderkoordinaten eignen sich für Körper mit der $z$-Achse als Symmetrieachse. Der Zylinder $x^2 + y^2 \leq R^2$ mit $0 \leq z \leq h$ wird im Parameterraum zu einem Quader. Der Kegel $z = \sqrt{x^2 + y^2}$ hat die Gleichung $z = \rho$.
:::

:::formula{#coordinate-sferiche titolo="Kugelkoordinaten"}
$$
x = r \sin\varphi \cos\theta,
\quad
y = r \sin\varphi \sin\theta,
\quad
z = r \cos\varphi,
\qquad
dx\, dy\, dz = r^2 \sin\varphi \, dr\, d\varphi\, d\theta
$$
Es gelten $r \geq 0$, $\varphi \in [0, \pi]$ als Polarwinkel zur positiven $z$-Achse und $\theta \in [0, 2\pi)$ mit $x^2 + y^2 + z^2 = r^2$. Die Kugel mit Radius $R$ wird durch $0 \leq r \leq R$, $0 \leq \varphi \leq \pi$ und $0 \leq \theta \leq 2\pi$ beschrieben. Für die Halbkugel mit $z \geq 0$ gilt $0 \leq \varphi \leq \dfrac{\pi}{2}$.
:::

:::attenzione
Das Flächenelement in Polarkoordinaten enthält den Faktor $\rho$ aus der Jacobi-Determinante. Für die Kreisscheibe mit Radius $R$ ergibt sich $\displaystyle\int_0^{2\pi} \int_0^R \rho \, d\rho \, d\theta = \pi R^2$. Ohne den Faktor $\rho$ erhielte man $2\pi R$, also den Kreisumfang.
:::

## Flächeninhalte, Volumina, Massen und Schwerpunkte

Definitionen und Rechenbeispiele findest du im Kapitel [Doppel- und Dreifachintegrale](/de/analisi-2/integrali-doppi-e-tripli/teoria).

:::formula{#area-e-volume titolo="Flächeninhalt und Volumen als Integrale"}
$$
\operatorname{Area}(D) = \iint_D dx\, dy,
\qquad
\operatorname{Vol}(E) = \iiint_E dx\, dy\, dz,
\qquad
\operatorname{Vol} = \iint_D \bigl( f(x, y) - g(x, y) \bigr)\, dx\, dy
$$
Die dritte Formel liefert das Volumen des Körpers zwischen den Graphen von $g$ und $f$ über $D$, wobei die Funktionen stetig sind und $g \leq f$ erfüllen. Für $g = 0$ und $f \geq 0$ erhält man das Volumen unter dem Graphen von $f$.
:::

:::formula{#massa-baricentro-lamina titolo="Masse und Schwerpunkt einer ebenen Platte"}
$$
m = \iint_D \delta \, dx\, dy,
\qquad
\bar{x} = \frac{1}{m} \iint_D x\, \delta \, dx\, dy,
\qquad
\bar{y} = \frac{1}{m} \iint_D y\, \delta \, dx\, dy
$$
Die Flächendichte $\delta(x, y) \geq 0$ sei auf $D$ stetig. Bei einer homogenen Platte kürzt sich $\delta$ heraus und es gilt $\bar{x} = \dfrac{1}{\operatorname{Area}(D)} \displaystyle\iint_D x\, dx\, dy$. Ist die Platte homogen und $D$ achsensymmetrisch, so liegt der Schwerpunkt auf der Symmetrieachse.
:::

:::formula{#massa-baricentro-solido titolo="Masse und Schwerpunkt eines Körpers"}
$$
m = \iiint_E \delta \, dx\, dy\, dz,
\qquad
\bar{z} = \frac{1}{m} \iiint_E z\, \delta \, dx\, dy\, dz
$$
Die Dichte $\delta(x, y, z) \geq 0$ sei auf $E$ stetig. Die Koordinaten $\bar{x}$ und $\bar{y}$ erhält man entsprechend, indem man $x$ bzw. $y$ anstelle von $z$ einsetzt.
:::

:::formula{#volumi-notevoli titolo="Wichtige Volumenformeln"}
| Körper | Volumen |
| --- | --- |
| Kugel mit Radius $R$ | $\dfrac{4}{3} \pi R^3$ |
| Zylinder mit Radius $R$ und Höhe $h$ | $\pi R^2 h$ |
| Kegel mit Grundkreisradius $R$ und Höhe $h$ | $\dfrac{1}{3} \pi R^2 h$ |
| Ellipsoid mit Halbachsen $a$, $b$ und $c$ | $\dfrac{4}{3} \pi a b c$ |
| $x^2 + y^2 \leq z \leq h$ | $\dfrac{1}{2} \pi h^2$ |

Die Werte erhält man mit Kugel- und Zylinderkoordinaten oder durch schichtenweise Integration. Beim Ellipsoid verwendet man die Transformation $x = a u$, $y = b v$, $z = c w$ mit der Jacobi-Determinante $abc$.
:::

## Parametrisierte Flächen und Oberflächenintegrale

Die Beweise findest du im Kapitel [Flächen, Flussintegrale und die Sätze von Gauß und Stokes](/de/analisi-2/superfici-e-flussi/teoria).

:::formula{#vettore-normale titolo="Normalenvektor und reguläre Fläche"}
$$
\mathbf{N}(u, v) = \mathbf{r}_u(u, v) \wedge \mathbf{r}_v(u, v),
\qquad
\mathbf{n} = \frac{\mathbf{N}}{\lVert \mathbf{N} \rVert}
$$
Die Abbildung $\mathbf{r} : D \to \mathbb{R}^3$ sei von der Klasse $C^1$. Die Fläche ist regulär, wenn $\mathbf{r}$ im Inneren von $D$ injektiv ist und $\mathbf{N} \neq \mathbf{0}$ in allen inneren Punkten von $D$ gilt.
:::

:::formula{#prodotto-vettoriale titolo="Kreuzprodukt"}
$$
\mathbf{r}_u \wedge \mathbf{r}_v =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\[4pt]
x_u & y_u & z_u \\[4pt]
x_v & y_v & z_v
\end{vmatrix}
= \bigl( y_u z_v - z_u y_v,\;\; z_u x_v - x_u z_v,\;\; x_u y_v - y_u x_v \bigr)
$$
Der resultierende Vektor steht senkrecht auf $\mathbf{r}_u$ und $\mathbf{r}_v$. Seine Norm ist der Flächeninhalt des von den beiden Vektoren aufgespannten Parallelogramms.
:::

:::formula{#piano-tangente-superficie titolo="Tangentialebene an eine parametrisierte Fläche"}
$$
N_1\, (x - x_0) + N_2\, (y - y_0) + N_3\, (z - z_0) = 0
$$
Die Formel gilt im Punkt $P_0 = \mathbf{r}(u_0, v_0) = (x_0, y_0, z_0)$, wobei $(u_0, v_0)$ im Inneren von $D$ liegt und $\mathbf{N}(u_0, v_0) = (N_1, N_2, N_3) \neq \mathbf{0}$ gilt.
:::

:::formula{#superficie-cartesiana titolo="Fläche als Funktionsgraph"}
$$
\mathbf{r}(x, y) = \bigl( x,\, y,\, f(x, y) \bigr),
\qquad
\mathbf{N} = \bigl( -f_x,\, -f_y,\, 1 \bigr),
\qquad
\lVert \mathbf{N} \rVert = \sqrt{1 + f_x^2 + f_y^2}
$$
Die Formel gilt für eine Funktion $f$ der Klasse $C^1$ auf $D$. Die Fläche ist stets regulär und $\mathbf{N}$ zeigt nach oben.
:::

:::formula{#sfera-e-cilindro titolo="Parametrisierungen von Kugeloberfläche und Zylindermantel"}
$$
\begin{aligned}
\mathbf{r}(\varphi, \theta) &= \bigl( R \sin\varphi \cos\theta,\; R \sin\varphi \sin\theta,\; R \cos\varphi \bigr),
\qquad \lVert \mathbf{N} \rVert = R^2 \sin\varphi \\[6pt]
\mathbf{r}(\theta, t) &= \bigl( R \cos\theta,\; R \sin\theta,\; t \bigr),
\qquad \mathbf{N} = (R\cos\theta,\; R\sin\theta,\; 0)
\end{aligned}
$$
Für die Kugeloberfläche mit Radius $R$ gilt $(\varphi, \theta) \in [0, \pi] \times [0, 2\pi]$ und der Normalenvektor $\mathbf{N} = \mathbf{r}_\varphi \wedge \mathbf{r}_\theta = R \sin\varphi \; \mathbf{r}(\varphi, \theta)$ zeigt nach außen. Für den Zylindermantel $x^2 + y^2 = R^2$ gilt $(\theta, t) \in [0, 2\pi] \times [0, h]$ und $\mathbf{N} = \mathbf{r}_\theta \wedge \mathbf{r}_t$ zeigt nach außen.
:::

:::formula{#area-di-una-superficie titolo="Flächeninhalt einer parametrisierten Fläche"}
$$
\operatorname{Area}(\Sigma) = \iint_D \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv,
\qquad
d\sigma = \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv
$$
Die Formel gilt für eine reguläre Fläche $\Sigma = \mathbf{r}(D)$. Der Wert hängt nicht von der Parametrisierung ab. Die Größe $d\sigma$ ist das Flächenelement.
:::

:::formula{#area-superficie-cartesiana titolo="Flächeninhalt eines Funktionsgraphen"}
$$
\operatorname{Area}(\Sigma) = \iint_D \sqrt{1 + f_x^2 + f_y^2} \; dx \, dy
$$
Die Formel gilt für den Graphen einer Funktion $f$ der Klasse $C^1$ auf $D$. Für das Paraboloid $z = x^2 + y^2$ über der Einheitskreisscheibe erhält man $\dfrac{\pi}{6} \bigl( 5\sqrt{5} - 1 \bigr)$.
:::

:::formula{#area-superficie-di-rotazione titolo="Flächeninhalt einer Rotationsfläche"}
$$
\operatorname{Area}(\Sigma) = 2\pi \int_a^b g(t) \, \sqrt{g'(t)^2 + h'(t)^2} \; dt
$$
Die Fläche $\Sigma$ entsteht durch eine volle Drehung um die $z$-Achse. Die erzeugende reguläre Kurve $x = g(t)$, $z = h(t)$ mit $t \in [a, b]$ liegt in der Ebene $y = 0$. Dabei gilt $g \geq 0$ und die Funktionen $g$ und $h$ sind von der Klasse $C^1$.
:::

:::formula{#aree-notevoli titolo="Wichtige Flächenformeln"}
| Fläche | Flächeninhalt |
| --- | --- |
| Kugeloberfläche mit Radius $R$ | $4 \pi R^2$ |
| Kugelkappe der Höhe $h$ | $2 \pi R h$ |
| Zylindermantel | $2 \pi R h$ |
| Kegelmantel | $\pi R \sqrt{R^2 + h^2}$ |

Dabei bezeichnet $R$ den Radius der Kugel, des Zylinders bzw. der Kegelgrundfläche und $h$ die Höhe der Kugelkappe, des Zylinders bzw. des Kegels.
:::

:::formula{#integrale-di-superficie titolo="Oberflächenintegral"}
$$
\iint_\Sigma f \, d\sigma = \iint_D f\bigl( \mathbf{r}(u, v) \bigr) \, \lVert \mathbf{r}_u \wedge \mathbf{r}_v \rVert \, du \, dv
$$
Die Formel gilt für eine reguläre Fläche $\Sigma = \mathbf{r}(D)$ und eine stetige Funktion $f$ auf $\Sigma$. Für $f = 1$ erhält man den Flächeninhalt. Ist $f$ eine Flächendichte, so ist das Integral die Masse der Fläche.
:::

## Fluss, Divergenz und Rotation sowie die Sätze von Gauß und Stokes

Die Sätze und ihre Beweise findest du im Kapitel [Flächen, Flussintegrale und die Sätze von Gauß und Stokes](/de/analisi-2/superfici-e-flussi/teoria).

:::formula{#flusso titolo="Fluss eines Vektorfeldes"}
$$
\Phi_\Sigma(\mathbf{F}) = \iint_\Sigma \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iint_D \mathbf{F}\bigl( \mathbf{r}(u, v) \bigr) \cdot \bigl( \mathbf{r}_u \wedge \mathbf{r}_v \bigr) \, du \, dv
$$
Die reguläre Fläche $\Sigma$ sei durch $\mathbf{n}$ orientiert und $\mathbf{F}$ auf einer offenen Menge stetig, die $\Sigma$ enthält. Die zweite Gleichung gilt, wenn $\mathbf{r}_u \wedge \mathbf{r}_v$ in dieselbe Richtung wie $\mathbf{n}$ zeigt. Bei umgekehrter Orientierung wechselt der Fluss das Vorzeichen.
:::

:::formula{#flusso-superficie-cartesiana titolo="Fluss durch einen Funktionsgraphen"}
$$
\Phi_\Sigma(\mathbf{F}) = \iint_D \bigl( -F_1\, f_x - F_2\, f_y + F_3 \bigr) \, dx \, dy
$$
Die Formel gilt für den nach oben orientierten Graphen einer Funktion $f$ der Klasse $C^1$ auf $D$. Die Komponenten von $\mathbf{F}$ wertet man in $(x, y, f(x, y))$ aus. Bei Orientierung nach unten wechselt der Fluss das Vorzeichen.
:::

:::formula{#divergenza titolo="Divergenz"}
$$
\operatorname{div} \mathbf{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z}
$$
Die Divergenz ist für ein Vektorfeld $\mathbf{F}$ der Klasse $C^1$ definiert. Das Feld heißt quellenfrei, wenn $\operatorname{div} \mathbf{F} = 0$ gilt. Für $\mathbf{F} = (x, y, z)$ erhält man $\operatorname{div} \mathbf{F} = 3$.
:::

:::formula{#rotore titolo="Rotation"}
$$
\operatorname{rot} \mathbf{F} =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\[4pt]
\dfrac{\partial}{\partial x} & \dfrac{\partial}{\partial y} & \dfrac{\partial}{\partial z} \\[6pt]
F_1 & F_2 & F_3
\end{vmatrix}
=
\left( \frac{\partial F_3}{\partial y} - \frac{\partial F_2}{\partial z},\;
\frac{\partial F_1}{\partial z} - \frac{\partial F_3}{\partial x},\;
\frac{\partial F_2}{\partial x} - \frac{\partial F_1}{\partial y} \right)
$$
Die Rotation ist für ein Vektorfeld $\mathbf{F}$ der Klasse $C^1$ definiert. Bei einem ebenen Feld $(F_1, F_2, 0)$, dessen Komponenten unabhängig von $z$ sind, bleibt nur die dritte Komponente der Rotation übrig.
:::

:::formula{#proprieta-divergenza-rotore titolo="Identitäten für Divergenz und Rotation"}
$$
\operatorname{rot} (\nabla f) = \mathbf{0},
\qquad
\operatorname{div} (\operatorname{rot} \mathbf{F}) = 0
$$
Die Formeln gelten für $f$ und $\mathbf{F}$ der Klasse $C^2$ auf einer offenen Teilmenge von $\mathbb{R}^3$. Jedes Gradientenfeld ist somit wirbelfrei und jede Rotation ist quellenfrei.
:::

:::formula{#teorema-della-divergenza titolo="Gaußscher Integralsatz"}
$$
\iint_{\partial V} \mathbf{F} \cdot \mathbf{n} \; d\sigma
= \iiint_V \operatorname{div} \mathbf{F} \; dx \, dy \, dz
$$
Der Satz gilt für ein reguläres räumliches Gebiet $V$, dessen Rand durch den **äußeren** Einheitsnormalenvektor orientiert ist. Das Feld $\mathbf{F}$ sei von der Klasse $C^1$ auf einer offenen Menge, die $V$ enthält. Für $\mathbf{F} = (x, y, z)$ beträgt der nach außen gerichtete Fluss $3 \operatorname{Vol}(V)$.
:::

:::formula{#chiusura-superficie titolo="Fluss durch eine offene Fläche"}
$$
\Phi_\Sigma(\mathbf{F}) = \iiint_V \operatorname{div} \mathbf{F} \; dx \, dy \, dz - \Phi_{\Sigma'}(\mathbf{F})
$$
Die Hilfsfläche $\Sigma'$ schließe die Fläche $\Sigma$ ab. Das bedeutet, dass $\Sigma \cup \Sigma'$ den Rand des regulären Gebiets $V$ bildet. Beide Flächen sind durch die äußere Normale von $V$ orientiert. Meist ist $\Sigma'$ eine ebene Kreisscheibe.
:::

:::formula{#teorema-di-stokes titolo="Satz von Stokes"}
$$
\oint_{\partial\Sigma} \mathbf{F} \cdot d\mathbf{r}
= \iint_\Sigma \operatorname{rot} \mathbf{F} \cdot \mathbf{n} \; d\sigma
$$
Die Fläche $\Sigma$ sei regulär und orientiert. Ihr Rand $\partial\Sigma$ sei geschlossen, stückweise regulär und mit der Flächenorientierung verträglich orientiert. Das Feld $\mathbf{F}$ sei von der Klasse $C^1$ auf einer offenen Menge, die $\Sigma$ enthält. Die Orientierung ist verträglich, wenn eine in Richtung von $\mathbf{n}$ aufrecht stehende Person beim Durchlaufen des Randes die Fläche zu ihrer Linken hat. Bei einem nach oben orientierten Graphen durchläuft man den Rand von oben gesehen gegen den Uhrzeigersinn.
:::

## Funktionenfolgen und Funktionenreihen

Beweise und Gegenbeispiele findest du im Kapitel [Funktionenfolgen und Funktionenreihen](/de/analisi-2/successioni-e-serie-di-funzioni/teoria).

:::formula{#convergenza-puntuale titolo="Punktweise Konvergenz"}
$$
\lim_{n \to +\infty} f_n(x) = f(x) \qquad \text{für alle } x \in A
$$
Man hält $x$ fest und berechnet den Grenzwert mit den Methoden für Zahlenfolgen. Falls nötig, unterscheidet man mehrere Fälle. Die Funktion $f$ ist dann der einzige mögliche Grenzwert bei gleichmäßiger Konvergenz.
:::

:::formula{#criterio-del-sup titolo="Gleichmäßige Konvergenz und Supremumskriterium"}
$$
f_n \to f \ \text{gleichmäßig auf } A
\iff
M_n = \sup_{x \in A} |f_n(x) - f(x)| \xrightarrow[n \to +\infty]{} 0
$$
Den Wert $M_n$ ermittelt man meist durch Untersuchung der Ableitung von $f_n - f$ auf $A$. Aus gleichmäßiger Konvergenz folgt punktweise Konvergenz. Ob die Konvergenz gleichmäßig ist, hängt von der Menge $A$ ab.
:::

:::formula{#continuita-limite-uniforme titolo="Stetigkeit der gleichmäßigen Grenzfunktion"}
$$
f_n \ \text{stetig auf } A, \ f_n \to f \ \text{gleichmäßig auf } A
\implies
f \ \text{stetig auf } A
$$
Ist die punktweise Grenzfunktion einer Folge stetiger Funktionen unstetig, so ist die Konvergenz folglich nicht gleichmäßig.
:::

:::formula{#scambio-limite-integrale titolo="Grenzübergang unter dem Integralzeichen"}
$$
\lim_{n \to +\infty} \int_a^b f_n(x)\,dx = \int_a^b f(x)\,dx,
\qquad
\left| \int_a^b f_n - \int_a^b f \right| \leq (b - a)\, M_n
$$
Die Aussage gilt für stetige Funktionen $f_n$ auf $[a, b]$ mit $f_n \to f$ gleichmäßig auf $[a, b]$.
:::

:::formula{#derivazione-per-successioni titolo="Differentiation von Funktionenfolgen"}
$$
\begin{cases}
f_n(x_0) \ \text{konvergiert für mindestens ein } x_0 \in [a, b] \\[4pt]
f_n' \to g \ \text{gleichmäßig auf } [a, b]
\end{cases}
\implies
\left( \lim_{n \to +\infty} f_n \right)' = \lim_{n \to +\infty} f_n'
$$
Es gelte $f_n \in C^1([a, b])$. Unter den angegebenen Voraussetzungen konvergiert $f_n$ gleichmäßig auf $[a, b]$ gegen eine Funktion $f$ der Klasse $C^1$ mit $f' = g$.
:::

:::formula{#convergenza-uniforme-serie titolo="Funktionenreihen, Partialsummen und Rest"}
$$
s_N(x) = \sum_{n=1}^{N} f_n(x),
\qquad
\sup_{x \in A} \left| \sum_{n = N+1}^{\infty} f_n(x) \right| \xrightarrow[N \to +\infty]{} 0
$$
Die Reihe konvergiert im Punkt $x$, wenn die Zahlenreihe $\sum f_n(x)$ konvergiert. Die Bedingung an das Restglied ist äquivalent zur gleichmäßigen Konvergenz auf $A$.
:::

:::formula{#criterio-di-weierstrass titolo="Normale Konvergenz und Majorantenkriterium von Weierstraß"}
$$
\begin{cases}
|f_n(x)| \leq M_n \ \text{ für alle } x \in A \\[4pt]
\displaystyle\sum_{n=1}^{\infty} M_n \ \text{ konvergiert}
\end{cases}
\implies
\sum_{n=1}^{\infty} f_n \ \text{konvergiert normal und damit gleichmäßig auf } A
$$
Die schärfste Wahl ist $M_n = \sup_A |f_n|$. Für die Konvergenz gilt die Kette normal $\implies$ gleichmäßig $\implies$ punktweise. Normale Konvergenz impliziert außerdem absolute Konvergenz in jedem Punkt von $A$.
:::

:::formula{#serie-di-confronto titolo="Numerische Vergleichsreihen"}
$$
\sum_{n=1}^{\infty} \frac{1}{n^p} \ \text{konvergiert} \iff p > 1,
\qquad
\sum_{n=0}^{\infty} q^n = \frac{1}{1 - q} \ \text{ für } |q| < 1
$$
Diese Reihen verwendet man besonders häufig als Majorantenreihen mit den Gliedern $M_n$ zum Nachweis normaler Konvergenz.
:::

:::formula{#resto-di-leibniz titolo="Restglied einer alternierenden Reihe"}
$$
\left| \sum_{n=1}^{\infty} (-1)^n a_n - \sum_{n=1}^{N} (-1)^n a_n \right| \leq a_{N+1}
$$
Die Abschätzung gilt für eine monoton fallende Folge $(a_n)$ mit $a_n \to 0$. Ist $a_n = a_n(x)$ und gilt $\sup_A a_{N+1}(x) \to 0$, so konvergiert die Reihe gleichmäßig auf $A$, selbst wenn sie nicht normal konvergiert.
:::

:::formula{#teoremi-termine-a-termine titolo="Stetigkeit sowie gliedweise Integration und Differentiation"}
$$
\int_a^b \sum_{n=1}^{\infty} f_n(x)\,dx = \sum_{n=1}^{\infty} \int_a^b f_n(x)\,dx,
\qquad
\left( \sum_{n=1}^{\infty} f_n \right)' = \sum_{n=1}^{\infty} f_n'
$$
Sind die Funktionen $f_n$ stetig und konvergiert die Reihe gleichmäßig auf $[a, b]$, so ist die Summe stetig und die erste Gleichung gilt. Die zweite gilt für $f_n \in C^1([a, b])$, wenn $\sum f_n(x_0)$ an mindestens einer Stelle konvergiert und $\sum f_n'$ auf $[a, b]$ gleichmäßig konvergiert. Letzteres zeigt man meist über die normale Konvergenz.
:::

:::attenzione
Punktweise Konvergenz erhält die Stetigkeit im Allgemeinen nicht. Die Funktionen $f_n(x) = x^n$ sind stetig auf $[0, 1]$ und konvergieren punktweise gegen die unstetige Funktion, die den Wert $0$ auf $[0, 1)$ und den Wert $1$ an der Stelle $x = 1$ annimmt. Auf $[0, 1)$ gilt $\sup x^n = 1$ für jedes $n$. Dort ist die Konvergenz also nicht gleichmäßig. Auf $[0, a]$ mit $0 < a < 1$ gilt hingegen $M_n = a^n \to 0$ und die Konvergenz ist gleichmäßig.
:::

## Potenzreihen und Konvergenzradius

Die Beweise der Sätze zum Konvergenzradius findest du im Kapitel [Potenzreihen und Taylorreihen](/de/analisi-2/serie-di-potenze/teoria).

:::formula{#teorema-del-raggio titolo="Konvergenzradius und Konvergenzmenge"}
$$
\begin{aligned}
|x - x_0| < R &\implies \sum_{n=0}^{\infty} a_n (x - x_0)^n \ \text{konvergiert absolut} \\[4pt]
|x - x_0| > R &\implies \sum_{n=0}^{\infty} a_n (x - x_0)^n \ \text{konvergiert nicht}
\end{aligned}
$$
$$
(x_0 - R,\; x_0 + R) \subseteq E \subseteq [x_0 - R,\; x_0 + R]
$$
Für jede Potenzreihe existiert ein Konvergenzradius $R \in [0, +\infty]$. Die Inklusionen für die Konvergenzmenge $E$ gelten für $0 < R < +\infty$. An den Stellen $x_0 \pm R$ liefert der Satz keine Aussage. Die beiden zugehörigen Zahlenreihen untersucht man gesondert.
:::

:::formula{#calcolo-raggio-rapporto titolo="Konvergenzradius mit dem Quotientenkriterium"}
$$
\lim_{n \to \infty} \frac{|a_{n+1}|}{|a_n|} = \ell
\implies
R = \frac{1}{\ell}
$$
Die Formel gilt, wenn ab einem gewissen Index $a_n \neq 0$ gilt und $\ell \in [0, +\infty]$ existiert. Dabei setzt man $R = +\infty$ für $\ell = 0$ und $R = 0$ für $\ell = +\infty$. Bei $\displaystyle\sum \frac{x^n}{n!}$ ergibt sich $\ell = 0$, also $R = +\infty$.
:::

:::formula{#calcolo-raggio-radice titolo="Konvergenzradius mit dem Wurzelkriterium"}
$$
\lim_{n \to \infty} \sqrt[n]{|a_n|} = \ell
\implies
R = \frac{1}{\ell}
$$
Es gelten dieselben Konventionen wie beim Quotientenkriterium. Die Formel eignet sich besonders, wenn $a_n$ eine $n$-te Potenz ist. Für $a_n = \left( \dfrac{n}{2n + 1} \right)^{n}$ ergibt sich $\ell = \dfrac{1}{2}$, also $R = 2$.
:::

:::formula{#serie-lacunari titolo="Lückenreihen"}
$$
\sum_{n=0}^{\infty} a_n x^{kn} = \sum_{n=0}^{\infty} a_n t^n,
\qquad
t = x^k,
\qquad
R = \sqrt[k]{R_t}
$$
Dabei ist $R$ der Konvergenzradius der Reihe in $x$ und $R_t$ derjenige der Reihe in $t$. Die Zahl $k \geq 2$ sei ganzzahlig. Auf die Reihe in $x$ mit ihren unendlich vielen verschwindenden Koeffizienten sind die angegebenen Grenzwertformeln für Quotient und Wurzel nicht unmittelbar anwendbar. Für $\displaystyle\sum \frac{x^{2n}}{4^n}$ gilt $R_t = 4$, also $R = 2$.
:::

:::formula{#comportamento-agli-estremi titolo="Verhalten an den Randpunkten"}
$$
\begin{aligned}
\sum_{n=1}^{\infty} x^n: &\quad E = (-1, 1) \\[4pt]
\sum_{n=1}^{\infty} \frac{x^n}{n}: &\quad E = [-1, 1) \\[4pt]
\sum_{n=1}^{\infty} \frac{x^n}{n^2}: &\quad E = [-1, 1]
\end{aligned}
$$
Die drei Reihen haben den Konvergenzradius $1$. An den Stellen $x = x_0 \pm R$ untersucht man die jeweilige Zahlenreihe mit dem Vergleichskriterium, dem Grenzwertvergleich oder dem Leibniz-Kriterium.
:::

:::formula{#proprieta-della-somma titolo="Eigenschaften der Summenfunktion"}
$$
f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n \ \text{ ist stetig auf } (x_0 - R,\; x_0 + R)
$$
Die Aussage gilt für $R > 0$, denn für *jedes* $0 < r < R$ konvergiert die Reihe normal auf $[x_0 - r, x_0 + r]$. Ist $R < +\infty$ und konvergiert die Reihe in $x_0 + R$, so gilt nach dem Abelschen Grenzwertsatz $\displaystyle\lim_{x \to (x_0 + R)^-} f(x) = \sum_{n=0}^{\infty} a_n R^n$. Entsprechendes gilt in $x_0 - R$.
:::

:::formula{#derivazione-integrazione-potenze titolo="Gliedweise Differentiation und Integration"}
$$
f'(x) = \sum_{n=1}^{\infty} n\, a_n (x - x_0)^{n-1},
\qquad
\int_{x_0}^{x} f(t)\, dt = \sum_{n=0}^{\infty} \frac{a_n}{n + 1} (x - x_0)^{n+1}
$$
Die Formeln gelten für jedes $x \in (x_0 - R,\, x_0 + R)$ mit $R > 0$. Beide Reihen haben denselben Konvergenzradius $R$ wie die ursprüngliche Reihe. Die Funktion $f$ ist auf dem offenen Intervall von der Klasse $C^\infty$.
:::

## Entwicklung in Taylorreihen

Taylorreihen und ihre Gültigkeitsbereiche behandelt das Kapitel [Potenzreihen und Taylorreihen](/de/analisi-2/serie-di-potenze/teoria).

:::formula{#serie-di-taylor titolo="Taylorreihe und Eindeutigkeit der Entwicklung"}
$$
\sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x - x_0)^n,
\qquad
f(x) = \sum_{n=0}^{\infty} a_n (x - x_0)^n \implies a_n = \frac{f^{(n)}(x_0)}{n!}
$$
Die Reihe ist für eine Funktion $f$ der Klasse $C^\infty$ in einer Umgebung von $x_0$ definiert. Für $x_0 = 0$ heißt sie Maclaurin-Reihe. Die Implikation gilt, wenn die Entwicklung auf einem Intervall $(x_0 - \delta, x_0 + \delta)$ mit $\delta > 0$ gültig ist. Jede dort gültige Potenzreihenentwicklung, die man aus bekannten Entwicklungen gewinnt, ist also die Taylorreihe der Funktion.
:::

:::formula{#criterio-di-sviluppabilita titolo="Kriterium für die Entwickelbarkeit in eine Taylorreihe"}
$$
|f^{(n)}(x)| \leq M L^n \ \text{ für alle } n \text{ und alle } x \in I
\implies
f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x - x_0)^n \ \text{ auf } I
$$
Das Kriterium gilt für eine Funktion $f$ der Klasse $C^\infty$ auf einem Intervall $I$ mit Mittelpunkt $x_0$ und für Konstanten $M, L > 0$. Die Entwicklung stellt die Funktion *genau dann* dar, wenn das Restglied $f(x) - T_n(x)$ gegen $0$ strebt für $n \to \infty$.
:::

:::formula{#sviluppi-esponenziale-seno-coseno titolo="Exponentialfunktion, Sinus und Kosinus"}
$$
\begin{aligned}
e^x &= \sum_{n=0}^{\infty} \frac{x^n}{n!} = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots \\[6pt]
\sin x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{(2n+1)!} = x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots \\[6pt]
\cos x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n}}{(2n)!} = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots
\end{aligned}
$$
Alle drei Entwicklungen gelten für jedes $x \in \mathbb{R}$.
:::

:::formula{#sviluppi-serie-geometrica titolo="Geometrische Reihe und verwandte Entwicklungen"}
$$
\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n,
\qquad
\frac{1}{1 + x} = \sum_{n=0}^{\infty} (-1)^n x^n,
\qquad
\frac{1}{1 + x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}
$$
Alle drei Entwicklungen gelten für $-1 < x < 1$.
:::

:::formula{#sviluppi-logaritmo-arcotangente titolo="Logarithmus und Arkustangens"}
$$
\begin{aligned}
\ln(1 + x) &= \sum_{n=1}^{\infty} \frac{(-1)^{n+1} \, x^n}{n} && -1 < x \leq 1 \\[6pt]
-\ln(1 - x) &= \sum_{n=1}^{\infty} \frac{x^n}{n} && -1 \leq x < 1 \\[6pt]
\arctan x &= \sum_{n=0}^{\infty} \frac{(-1)^n \, x^{2n+1}}{2n+1} && -1 \leq x \leq 1 \\[6pt]
\ln \frac{1 + x}{1 - x} &= 2 \sum_{n=0}^{\infty} \frac{x^{2n+1}}{2n+1} && -1 < x < 1
\end{aligned}
$$
Die Gültigkeit an den eingeschlossenen Randpunkten folgt aus dem Abelschen Grenzwertsatz. Insbesondere gilt $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2$ und $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n}{2n+1} = \frac{\pi}{4}$.
:::

:::formula{#serie-binomiale titolo="Binomialreihe"}
$$
(1 + x)^{\alpha} = \sum_{n=0}^{\infty} \binom{\alpha}{n} x^n,
\qquad
\binom{\alpha}{n} = \frac{\alpha (\alpha - 1) \cdots (\alpha - n + 1)}{n!},
\qquad
\binom{\alpha}{0} = 1
$$
$$
\sqrt{1 + x} = 1 + \frac{x}{2} - \frac{x^2}{8} + \frac{x^3}{16} - \cdots,
\qquad
\frac{1}{\sqrt{1 + x}} = 1 - \frac{x}{2} + \frac{3x^2}{8} - \frac{5x^3}{16} + \cdots
$$
Die Entwicklung gilt für $-1 < x < 1$ und $\alpha \in \mathbb{R}$. Für $\alpha \in \mathbb{N}$ ist die Summe endlich und entspricht dem binomischen Lehrsatz, der für jedes $x$ gilt.
:::

:::formula{#sviluppi-per-sostituzione titolo="Reihenentwicklungen durch Substitution"}
$$
g(t) = \sum_{n=0}^{\infty} a_n t^n \ \text{ für } |t| < R
\implies
g(c\,x^k) = \sum_{n=0}^{\infty} a_n c^n x^{kn} \ \text{ für } |c\, x^k| < R
$$
Die Formel gilt für $c \neq 0$ und ganze Zahlen $k \geq 1$. Den Gültigkeitsbereich erhält man, indem man für den eingesetzten Ausdruck die Bedingung der ursprünglichen Entwicklung fordert. Zum Beispiel gilt $e^{-x^2} = \displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{n!}$ für jedes $x \in \mathbb{R}$.
:::

:::formula{#sviluppi-centrati titolo="Entwicklung um einen vom Ursprung verschiedenen Punkt"}
$$
\begin{aligned}
e^x &= \sum_{n=0}^{\infty} \frac{e^{x_0}}{n!} (x - x_0)^n && x \in \mathbb{R} \\[6pt]
\frac{1}{x} &= \sum_{n=0}^{\infty} \frac{(-1)^n}{x_0^{n+1}} (x - x_0)^n && |x - x_0| < x_0 \\[6pt]
\ln x &= \ln x_0 + \sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n\, x_0^n} (x - x_0)^n && 0 < x \leq 2 x_0
\end{aligned}
$$
Die letzten beiden Formeln gelten für $x_0 > 0$. Man erhält sie aus den Entwicklungen um $0$ durch die Substitution $t = \dfrac{x - x_0}{x_0}$. Für die Exponentialfunktion verwendet man stattdessen $t = x - x_0$.
:::

:::formula{#somme-serie-numeriche titolo="Summenformeln durch Differentiation"}
$$
\sum_{n=1}^{\infty} n\, x^{n-1} = \frac{1}{(1 - x)^2},
\qquad
\sum_{n=1}^{\infty} n\, x^{n} = \frac{x}{(1 - x)^2},
\qquad
\sum_{n=1}^{\infty} n^2 x^{n} = \frac{x (1 + x)}{(1 - x)^3}
$$
Die Formeln gelten für $-1 < x < 1$. Eine Zahlenreihe mit Gliedern dieser Form summiert man, indem man den entsprechenden Wert von $x$ einsetzt. Für $x = \dfrac{1}{2}$ erhält man $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n} = 2$ und $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{2^n} = 6$.
:::

## Fourierreihen

Beweise und Beispiele findest du im Kapitel [Fourierreihen](/de/analisi-2/serie-di-fourier/teoria).

:::formula{#coefficienti-di-fourier titolo="Fourierkoeffizienten und Fourierreihe"}
$$
a_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\, dx \quad (n \geq 0),
\qquad
b_n = \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(nx)\, dx \quad (n \geq 1)
$$
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr)
$$
Die Formeln gelten für eine Funktion $f$ mit Periode $2\pi$, die auf $[-\pi, \pi]$ integrierbar ist. Der Term $\dfrac{a_0}{2}$ ist der Mittelwert von $f$ über eine Periode. Das Integral kann man über jedes Intervall der Länge $2\pi$ berechnen.
:::

:::formula{#serie-di-coseni-e-di-seni titolo="Gerade und ungerade Funktionen"}
$$
\begin{aligned}
f \ \text{gerade} &\implies b_n = 0, \quad a_n = \frac{2}{\pi} \int_0^{\pi} f(x) \cos(nx)\, dx \\[6pt]
f \ \text{ungerade} &\implies a_n = 0, \quad b_n = \frac{2}{\pi} \int_0^{\pi} f(x) \sin(nx)\, dx
\end{aligned}
$$
Bei einer geraden Funktion enthält die Reihe nur Kosinusterme, bei einer ungeraden nur Sinusterme. Ändert man $f$ an endlich vielen Stellen, so bleiben die Koeffizienten unverändert.
:::

:::formula{#ortogonalita titolo="Orthogonalität des trigonometrischen Systems"}
$$
\begin{gathered}
\int_{-\pi}^{\pi} \cos(nx) \cos(mx)\, dx = \int_{-\pi}^{\pi} \sin(nx) \sin(mx)\, dx = 0 \quad (n \neq m) \\[6pt]
\int_{-\pi}^{\pi} \cos^2(nx)\, dx = \int_{-\pi}^{\pi} \sin^2(nx)\, dx = \pi,
\qquad
\int_{-\pi}^{\pi} \sin(nx) \cos(mx)\, dx = 0
\end{gathered}
$$
Die Formeln gelten für jedes Paar ganzer Zahlen $n, m \geq 1$. Außerdem gilt $\displaystyle\int_{-\pi}^{\pi} \cos(nx)\, dx = \int_{-\pi}^{\pi} \sin(nx)\, dx = 0$.
:::

:::formula{#integrali-coefficienti titolo="Häufige Integrale bei der Koeffizientenberechnung"}
$$
\begin{aligned}
\int x \cos(nx)\, dx &= \frac{x \sin(nx)}{n} + \frac{\cos(nx)}{n^2} + c \\[6pt]
\int x \sin(nx)\, dx &= -\frac{x \cos(nx)}{n} + \frac{\sin(nx)}{n^2} + c \\[6pt]
\cos(n\pi) &= (-1)^n, \qquad \sin(n\pi) = 0
\end{aligned}
$$
Die Stammfunktionen gelten für ganze Zahlen $n \geq 1$ und ergeben sich durch partielle Integration. Die Funktionswerte in $n\pi$ gelten für jede ganze Zahl $n$.
:::

:::formula{#convergenza-puntuale-fourier titolo="Punktweise Konvergenz"}
$$
\frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl( a_n \cos(nx) + b_n \sin(nx) \bigr) = \frac{f(x^+) + f(x^-)}{2}
$$
Der Satz gilt an jeder Stelle $x \in \mathbb{R}$ für eine Funktion $f$ mit Periode $2\pi$, die stückweise regulär ist. An Stetigkeitsstellen ist die Summe gleich $f(x)$. An Sprungstellen ist sie der Mittelwert der einseitigen Grenzwerte. Bei der periodischen Fortsetzung einer auf $[-\pi, \pi)$ gegebenen Funktion können Sprünge an den Stellen $\pm\pi$ auftreten.
:::

:::formula{#convergenza-uniforme-fourier titolo="Gleichmäßige Konvergenz"}
$$
\sum_{n=1}^{\infty} \bigl( |a_n| + |b_n| \bigr) \ \text{konvergiert},
\qquad
|a_n \cos(nx) + b_n \sin(nx)| \leq |a_n| + |b_n|
$$
Die Aussagen gelten für eine Funktion $f$ mit Periode $2\pi$, die **stetig auf** $\mathbb{R}$ und stückweise regulär ist. Nach dem Majorantenkriterium von Weierstraß konvergiert die Reihe dann normal und somit gleichmäßig gegen $f$ auf $\mathbb{R}$. Für eine auf $[-\pi, \pi]$ definierte Funktion setzt die Stetigkeit der periodischen Fortsetzung $f(-\pi) = f(\pi)$ voraus.
:::

:::formula{#uguaglianza-di-parseval titolo="Parsevalsche Gleichung"}
$$
\frac{1}{\pi} \int_{-\pi}^{\pi} f(x)^2\, dx
= \frac{a_0^2}{2} + \sum_{n=1}^{\infty} \bigl( a_n^2 + b_n^2 \bigr)
$$
Die Gleichung gilt für eine Funktion $f$ mit Periode $2\pi$, die auf $[-\pi, \pi]$ quadratintegrierbar ist. Man verwendet sie zur Berechnung von Reihensummen, in denen die Quadrate der Koeffizienten vorkommen.
:::

:::formula{#periodo-generico titolo="Periode 2L"}
$$
a_n = \frac{1}{L} \int_{-L}^{L} f(x) \cos\!\left( \frac{n\pi x}{L} \right) dx,
\qquad
b_n = \frac{1}{L} \int_{-L}^{L} f(x) \sin\!\left( \frac{n\pi x}{L} \right) dx
$$
$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^{\infty} \left( a_n \cos\!\left( \frac{n\pi x}{L} \right) + b_n \sin\!\left( \frac{n\pi x}{L} \right) \right)
$$
Die Formeln gelten für eine Funktion $f$ mit Periode $2L$ und $L > 0$, die auf $[-L, L]$ integrierbar ist. Die Konvergenzsätze und die Formeln für gerade und ungerade Funktionen bleiben gültig. In der Parsevalschen Gleichung wird die linke Seite zu $\dfrac{1}{L} \displaystyle\int_{-L}^{L} f(x)^2\, dx$.
:::

:::formula{#sviluppi-fourier-notevoli titolo="Wichtige Fourierentwicklungen"}
$$
\begin{aligned}
x &\sim \sum_{n=1}^{\infty} \frac{2\,(-1)^{n+1}}{n} \sin(nx) && x \in [-\pi, \pi) \\[6pt]
x^2 &\sim \frac{\pi^2}{3} + \sum_{n=1}^{\infty} \frac{4\,(-1)^{n}}{n^2} \cos(nx) && x \in [-\pi, \pi] \\[6pt]
|x| &\sim \frac{\pi}{2} - \frac{4}{\pi} \sum_{k=0}^{\infty} \frac{\cos\bigl((2k+1)x\bigr)}{(2k+1)^2} && x \in [-\pi, \pi] \\[6pt]
q(x) &\sim \frac{4}{\pi} \sum_{k=0}^{\infty} \frac{\sin\bigl((2k+1)x\bigr)}{2k+1} && x \in [-\pi, \pi)
\end{aligned}
$$
Die Entwicklungen beziehen sich auf die periodischen Fortsetzungen der angegebenen Funktionen mit Periode $2\pi$. In der letzten Zeile bezeichnet $q$ die Rechteckfunktion mit dem Wert $-1$ auf $[-\pi, 0)$ und dem Wert $1$ auf $[0, \pi)$. Ihre Koeffizienten sind $b_n = \dfrac{2\bigl(1 - (-1)^n\bigr)}{n\pi}$.
:::

:::formula{#somme-con-fourier titolo="Summen von Zahlenreihen"}
$$
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6},
\qquad
\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12},
\qquad
\sum_{k=0}^{\infty} \frac{1}{(2k+1)^2} = \frac{\pi^2}{8},
\qquad
\sum_{n=1}^{\infty} \frac{1}{n^4} = \frac{\pi^4}{90}
$$
Die ersten drei Summen folgen aus der punktweisen Konvergenz der Reihenentwicklung von $x^2$ an den Stellen $x = \pi$ und $x = 0$ sowie der Entwicklung von $|x|$ an der Stelle $x = 0$. Die vierte folgt aus der Parsevalschen Gleichung für $x^2$.
:::

:::attenzione
Hat $f$ eine Sprungstelle, so kann die Fourierreihe auf $\mathbb{R}$ nicht gleichmäßig konvergieren. Die Partialsummen sind nämlich stetig und der gleichmäßige Grenzwert stetiger Funktionen ist stetig. Für die periodische Fortsetzung von $f(x) = x$ ausgehend von $[-\pi, \pi)$ sind die einseitigen Grenzwerte an der Stelle $x = \pi$ gleich $\pi$ und $-\pi$. Die Reihe konvergiert daher in $x = \pi$ gegen den Mittelwert $0$. Die Konvergenz ist also nur punktweise.
:::
