---
titolo: "Formelsammlung zur Analysis 1"
sommario: "Formeln der Analysis 1 mit ihren Voraussetzungen zu elementaren Funktionen und Trigonometrie, komplexen Zahlen, wichtigen Grenzwerten, Ableitungen und Taylorentwicklungen, Integralen und uneigentlichen Integralen, Reihen und Differentialgleichungen."
descrizione: "Formelsammlung zur Analysis 1 als PDF mit Grenzwerten, Ableitungen, Maclaurin-Entwicklungen, Grundintegralen, Reihen, Differentialgleichungen und Voraussetzungen."
---

## Mengen, vollständige Induktion und binomischer Lehrsatz

Beweise und Beispiele findest du im Kapitel [Mengen, vollständige Induktion und elementare Funktionen](/de/analisi-1/insiemi/teoria).

:::formula{#caratterizzazione-sup-inf titolo="ε-Charakterisierung von Supremum und Infimum"}
$$
L = \sup A \iff
\begin{cases}
a \leq L \quad \text{für alle } a \in A \\[4pt]
\text{für alle } \varepsilon > 0 \text{ existiert ein } a \in A \text{ mit } a > L - \varepsilon
\end{cases}
$$
$$
\ell = \inf A \iff
\begin{cases}
a \geq \ell \quad \text{für alle } a \in A \\[4pt]
\text{für alle } \varepsilon > 0 \text{ existiert ein } a \in A \text{ mit } a < \ell + \varepsilon
\end{cases}
$$
Die Aussagen gelten für eine nicht leere Menge $A \subseteq \mathbb{R}$ und für $L, \ell \in \mathbb{R}$. Ist $A$ nach oben unbeschränkt, setzt man $\sup A = +\infty$. Das bedeutet, dass es zu jedem $M > 0$ ein $a \in A$ mit $a > M$ gibt. Das Maximum von $A$ existiert *genau dann*, wenn $\sup A \in A$ gilt. In diesem Fall stimmt es mit $\sup A$ überein.
:::

:::formula{#principio-di-induzione titolo="Prinzip der vollständigen Induktion"}
$$
\begin{cases}
P(n_0) \ \text{ist wahr} \\[4pt]
P(n) \implies P(n+1) \quad \text{für alle } n \geq n_0
\end{cases}
\qquad \implies \qquad P(n) \ \text{ist wahr für alle } n \geq n_0
$$
Die erste Bedingung ist der Induktionsanfang, die zweite der Induktionsschritt. Dabei ist $P(n)$ die Induktionsvoraussetzung. Für die Schlussfolgerung müssen *beide* Bedingungen erfüllt sein.
:::

:::formula{#somme-notevoli titolo="Wichtige Summenformeln"}
$$
\begin{gathered}
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}, \qquad
\sum_{k=1}^{n} k^2 = \frac{n(n+1)(2n+1)}{6}, \\[8pt]
\sum_{k=1}^{n} k^3 = \left( \frac{n(n+1)}{2} \right)^{2}, \qquad
\sum_{k=0}^{n} q^k = \frac{1 - q^{n+1}}{1 - q} \quad (q \neq 1)
\end{gathered}
$$
Die ersten drei Formeln gelten für jedes $n \geq 1$, die geometrische Summenformel für jedes $n \in \mathbb{N}$ und jedes $q \neq 1$. Für $q = 1$ hat die Summe den Wert $n + 1$. Man beweist die Formeln durch vollständige Induktion über $n$.
:::

:::formula{#disuguaglianza-di-bernoulli titolo="Bernoullische Ungleichung"}
$$
(1 + x)^n \geq 1 + nx
$$
Die Ungleichung gilt für alle $x \geq -1$ und alle $n \in \mathbb{N}$. Mit $x = 1$ ergibt sich $2^n \geq 1 + n$.
:::

:::formula{#fattoriale-binomiale titolo="Fakultät und Binomialkoeffizient"}
$$
\begin{gathered}
n! = n \cdot (n-1) \cdots 2 \cdot 1, \qquad 0! = 1, \qquad (n+1)! = (n+1) \cdot n!, \\[8pt]
\binom{n}{k} = \frac{n!}{k!\,(n-k)!} = \frac{n(n-1)\cdots(n-k+1)}{k!}
\end{gathered}
$$
Der Binomialkoeffizient ist für $n, k \in \mathbb{N}$ mit $0 \leq k \leq n$ definiert. Er gibt an, wie viele Teilmengen mit $k$ Elementen eine Menge mit $n$ Elementen hat. Mithilfe der Rekursionsformel kann man Fakultäten kürzen, zum Beispiel $\dfrac{10!}{8!} = 10 \cdot 9 = 90$.
:::

:::formula{#proprieta-coefficienti-binomiali titolo="Eigenschaften der Binomialkoeffizienten"}
$$
\begin{gathered}
\binom{n}{0} = \binom{n}{n} = 1, \qquad \binom{n}{k} = \binom{n}{n-k}, \\[8pt]
\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1} \quad (0 \leq k \leq n-1), \\[8pt]
\sum_{k=0}^{n} \binom{n}{k} = 2^n, \qquad \sum_{k=0}^{n} (-1)^k \binom{n}{k} = 0 \quad (n \geq 1)
\end{gathered}
$$
In der zweiten Zeile steht die Rekursionsformel von Stifel, mit der man das Pascalsche Dreieck aufbaut. Die beiden Summen in der dritten Zeile ergeben sich aus dem binomischen Lehrsatz für $a = b = 1$ bzw. für $a = 1$ und $b = -1$.
:::

:::formula{#binomio-di-newton titolo="Binomischer Lehrsatz"}
$$
\begin{gathered}
(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^{k}
= a^n + n\,a^{n-1} b + \binom{n}{2} a^{n-2} b^2 + \cdots + b^n, \\[8pt]
(a+b)^2 = a^2 + 2ab + b^2, \qquad (a+b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3
\end{gathered}
$$
Die Formel gilt für alle $a, b \in \mathbb{R}$ und alle $n \in \mathbb{N}$. Der Summand der Entwicklung, der $b^k$ enthält, lautet $\dbinom{n}{k} a^{n-k} b^k$.
:::

## Elementare Funktionen und maximaler Definitionsbereich

Die Eigenschaften der elementaren Funktionen und die Regeln zur Bestimmung des Definitionsbereichs findest du im Kapitel [Mengen, vollständige Induktion und elementare Funktionen](/de/analisi-1/insiemi/teoria).

:::formula{#proprieta-delle-potenze titolo="Potenzgesetze"}
$$
\begin{gathered}
a^{x}\,a^{y} = a^{x+y}, \qquad \frac{a^{x}}{a^{y}} = a^{x-y}, \qquad (a^{x})^{y} = a^{xy}, \\[8pt]
(ab)^{x} = a^{x}\,b^{x}, \qquad a^{-x} = \frac{1}{a^{x}}, \qquad a^{0} = 1, \qquad a^{\frac{m}{n}} = \sqrt[n]{a^{m}}
\end{gathered}
$$
Die Gesetze gelten für $a, b > 0$ und $x, y \in \mathbb{R}$. In der letzten Formel gilt $m \in \mathbb{Z}$ und $n \geq 1$. Bei ganzzahligen Exponenten gelten dieselben Regeln auch für negative Basen. Ist die Basis null, müssen die Exponenten positiv sein.
:::

:::formula{#radici-e-valore-assoluto titolo="Wurzeln und Betrag"}
$$
\begin{gathered}
\sqrt{x^2} = |x|, \qquad \left( \sqrt{x} \right)^2 = x \ \ (x \geq 0), \qquad \sqrt{a\,b} = \sqrt{a}\,\sqrt{b} \ \ (a, b \geq 0), \\[8pt]
\sqrt[n]{x^n} = |x| \ \ (n \text{ gerade}), \qquad \sqrt[n]{x^n} = x \ \ (n \text{ ungerade})
\end{gathered}
$$
Die erste Formel gilt für jedes $x \in \mathbb{R}$. Für $x = -3$ ergibt sich $\sqrt{9} = 3 = |-3|$. Wurzeln mit ungeradem Wurzelexponenten sind auf ganz $\mathbb{R}$ definiert, solche mit geradem Wurzelexponenten auf $[0, +\infty)$.
:::

:::formula{#valore-assoluto titolo="Betrag und Ungleichungen"}
$$
|x| =
\begin{cases}
x & \text{falls } x \geq 0 \\[2pt]
-x & \text{falls } x < 0
\end{cases}
\qquad
|xy| = |x|\,|y|, \qquad |x + y| \leq |x| + |y|
$$
$$
\begin{gathered}
|f(x)| < a \iff -a < f(x) < a, \\[6pt]
|f(x)| > a \iff f(x) < -a \ \ \text{oder} \ \ f(x) > a
\end{gathered}
$$
Beide Äquivalenzen gelten für $a > 0$. Für $a < 0$ hat die erste Ungleichung keine Lösung, während die zweite im gesamten Definitionsbereich von $f$ erfüllt ist.
:::

:::formula{#logaritmo titolo="Logarithmus und Logarithmengesetze"}
$$
\begin{gathered}
y = \log_a x \iff a^{y} = x, \qquad a^{\log_a x} = x, \qquad \log_a a^{x} = x, \\[8pt]
\log_a (xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \\[8pt]
\log_a x^{\alpha} = \alpha \log_a x, \qquad \log_a 1 = 0, \qquad \log_a a = 1
\end{gathered}
$$
Die Formeln gelten für $a > 0$, $a \neq 1$, $x, y > 0$ und $\alpha \in \mathbb{R}$. In der Identität $\log_a a^x = x$ darf $x$ eine beliebige reelle Zahl sein. Den Logarithmus zur Basis $e$ schreibt man als $\ln x$.
:::

:::formula{#cambio-di-base titolo="Basiswechsel und Exponentialdarstellung zur Basis e"}
$$
\log_a x = \frac{\log_b x}{\log_b a} = \frac{\ln x}{\ln a}, \qquad
a^{x} = e^{x \ln a}, \qquad
f(x)^{g(x)} = e^{\,g(x) \ln f(x)}
$$
Die Formel zum Basiswechsel gilt für $a, b > 0$, $a \neq 1$, $b \neq 1$ und $x > 0$. Die Exponentialdarstellung von $f(x)^{g(x)}$ setzt $f(x) > 0$ voraus. Man verwendet sie für Grenzwerte und Ableitungen von Potenzen mit variabler Basis und variablem Exponenten.
:::

:::attenzione
Der Logarithmus einer Summe ist im Allgemeinen verschieden von der Summe der Logarithmen. So gilt etwa $\ln(1 + 1) = \ln 2$, während $\ln 1 + \ln 1 = 0$ ist. Außerdem setzt die Gleichung $\log_a x^2 = 2 \log_a x$ voraus, dass $x > 0$ gilt. Für $x \neq 0$ schreibt man $\log_a x^2 = 2 \log_a |x|$, denn für $x = -2$ gilt $\log_2 4 = 2$ und $\log_2(-2)$ ist nicht definiert.
:::

:::formula{#equazioni-esponenziali titolo="Exponentialgleichungen und Exponentialungleichungen"}
$$
\begin{gathered}
a^{x} = b \iff x = \log_a b \quad (b > 0), \\[8pt]
a^{f(x)} > a^{g(x)} \iff f(x) > g(x) \quad (a > 1), \\[6pt]
a^{f(x)} > a^{g(x)} \iff f(x) < g(x) \quad (0 < a < 1)
\end{gathered}
$$
Die Regeln gelten für $a > 0$ und $a \neq 1$. Für $b \leq 0$ hat die Gleichung $a^x = b$ keine Lösung, weil die Exponentialfunktion nur positive Werte annimmt. Die Äquivalenzen der Ungleichungen folgen aus der strengen Monotonie der Exponentialfunktion.
:::

:::formula{#disequazioni-logaritmiche titolo="Logarithmische Ungleichungen"}
$$
a > 1: \quad \log_a f(x) > \log_a g(x) \iff
\begin{cases}
f(x) > g(x) \\[2pt]
g(x) > 0
\end{cases}
$$
$$
0 < a < 1: \quad \log_a f(x) > \log_a g(x) \iff
\begin{cases}
f(x) < g(x) \\[2pt]
f(x) > 0
\end{cases}
$$
Das System enthält die Definitionsbedingung für das kleinere Argument. Die andere Definitionsbedingung folgt aus den beiden Ungleichungen des Systems. Steht rechts eine Zahl $c$, schreibt man $c = \log_a a^{c}$. Für $a > 1$ ist daher die Ungleichung $\log_a f(x) > c$ äquivalent zu $f(x) > a^{c}$.
:::

:::formula{#dominio-naturale titolo="Bedingungen für den maximalen Definitionsbereich"}
$$
\begin{array}{ll}
\dfrac{N(x)}{D(x)} & D(x) \neq 0 \\[12pt]
\sqrt[n]{g(x)}, \ n \text{ gerade} & g(x) \geq 0 \\[6pt]
\log_a g(x) & g(x) > 0 \\[6pt]
\tan g(x) & g(x) \neq \dfrac{\pi}{2} + k\pi, \ k \in \mathbb{Z} \\[12pt]
\arcsin g(x), \ \arccos g(x) & -1 \leq g(x) \leq 1 \\[6pt]
f(x)^{g(x)} & f(x) > 0
\end{array}
$$
Die Bedingungen für die einzelnen Rechenoperationen eines Terms müssen an derselben Stelle erfüllt sein. Daher fasst man sie zu einem System zusammen, dessen Lösungsmenge der maximale Definitionsbereich ist. Wurzeln mit ungeradem Wurzelexponenten, Exponentialfunktionen sowie $\sin$, $\cos$ und $\arctan$ schränken das Argument nicht ein.
:::

:::formula{#simmetrie-e-periodicita titolo="Symmetrie und Periodizität"}
$$
\begin{gathered}
f(-x) = f(x) \ \ \text{(gerade)}, \qquad f(-x) = -f(x) \ \ \text{(ungerade)}, \\[6pt]
f(x + T) = f(x) \ \ \text{(periodisch mit der Periode } T\text{)}, \\[8pt]
\sin(\omega x), \ \cos(\omega x) \ \text{haben die Periode} \ \frac{2\pi}{|\omega|}, \qquad \tan(\omega x) \ \text{hat die Periode} \ \frac{\pi}{|\omega|}
\end{gathered}
$$
Gerade und ungerade Funktionen haben einen zum Ursprung symmetrischen Definitionsbereich. Der Graph einer geraden Funktion ist achsensymmetrisch zur $y$-Achse, der einer ungeraden Funktion punktsymmetrisch zum Ursprung. In der zweiten Zeile stehen die kleinsten positiven Perioden für $\omega \neq 0$.
:::

:::formula{#trasformazioni-del-grafico titolo="Transformationen des Graphen"}
$$
\begin{array}{ll}
f(x) + k & \text{vertikale Verschiebung um } k \\[4pt]
f(x - k) & \text{horizontale Verschiebung um } k \\[4pt]
a\,f(x) & \text{vertikale Streckung mit Faktor } a \\[4pt]
f(ax) & \text{horizontale Stauchung mit Faktor } a \\[4pt]
-f(x), \ \ f(-x) & \text{Spiegelung an der Achse } x, \text{ an der Achse } y \\[4pt]
|f(x)| & \text{der Teil mit } f(x) < 0 \text{ wird gespiegelt an der Achse } x \\[4pt]
f(|x|) & \text{der Teil mit } x \geq 0 \text{ bleibt erhalten, dazu sein Spiegelbild an der Achse } y
\end{array}
$$
Für $k > 0$ verschiebt man den Graphen nach oben bzw. nach rechts, für $k < 0$ nach unten bzw. nach links. Die Angaben zu Streckung und Stauchung beziehen sich auf $a > 1$. Für $0 < a < 1$ vertauschen sich die beiden Wirkungen.
:::

## Trigonometrische Formeln

Die Definitionen der Winkelfunktionen und die wichtigsten Identitäten findest du im Kapitel [Mengen, vollständige Induktion und elementare Funktionen](/de/analisi-1/insiemi/teoria).

:::formula{#valori-notevoli titolo="Wichtige Werte von Sinus, Kosinus und Tangens"}
$$
\begin{array}{c|cccccc}
x & 0 & \dfrac{\pi}{6} & \dfrac{\pi}{4} & \dfrac{\pi}{3} & \dfrac{\pi}{2} & \pi \\[8pt]
\hline
\sin x & 0 & \dfrac{1}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{\sqrt{3}}{2} & 1 & 0 \\[10pt]
\cos x & 1 & \dfrac{\sqrt{3}}{2} & \dfrac{\sqrt{2}}{2} & \dfrac{1}{2} & 0 & -1 \\[10pt]
\tan x & 0 & \dfrac{\sqrt{3}}{3} & 1 & \sqrt{3} & \text{n. def.} & 0
\end{array}
$$
Die Winkel sind im Bogenmaß angegeben. Ein Winkel von $180^\circ$ entspricht $\pi$. Die Werte in den übrigen Quadranten erhält man mithilfe der Symmetrien am Einheitskreis.
:::

:::formula{#identita-pitagorica titolo="Trigonometrischer Pythagoras und Tangens"}
$$
\sin^2 x + \cos^2 x = 1, \qquad
\tan x = \frac{\sin x}{\cos x}, \qquad
1 + \tan^2 x = \frac{1}{\cos^2 x}
$$
Die erste Identität gilt für jedes $x \in \mathbb{R}$, die beiden übrigen für $x \neq \dfrac{\pi}{2} + k\pi$ mit $k \in \mathbb{Z}$. Sinus und Kosinus nehmen Werte in $[-1, 1]$ an und haben die Periode $2\pi$. Der Tangens hat die Periode $\pi$.
:::

:::formula{#archi-associati titolo="Symmetrien am Einheitskreis"}
$$
\begin{gathered}
\sin(-x) = -\sin x, \qquad \cos(-x) = \cos x, \qquad \tan(-x) = -\tan x, \\[6pt]
\sin(\pi - x) = \sin x, \qquad \cos(\pi - x) = -\cos x, \\[6pt]
\sin(\pi + x) = -\sin x, \qquad \cos(\pi + x) = -\cos x, \\[6pt]
\sin\left( \frac{\pi}{2} - x \right) = \cos x, \qquad \cos\left( \frac{\pi}{2} - x \right) = \sin x
\end{gathered}
$$
Die Formeln gelten für jedes $x \in \mathbb{R}$, beim Tangens überall dort, wo er definiert ist. Sinus und Tangens sind ungerade Funktionen, der Kosinus ist gerade.
:::

:::formula{#formule-di-addizione titolo="Additionstheoreme für Summen und Differenzen"}
$$
\begin{gathered}
\sin(x \pm y) = \sin x \cos y \pm \cos x \sin y, \\[6pt]
\cos(x \pm y) = \cos x \cos y \mp \sin x \sin y, \\[6pt]
\tan(x \pm y) = \frac{\tan x \pm \tan y}{1 \mp \tan x \tan y}
\end{gathered}
$$
Die ersten beiden Formeln gelten für alle $x, y \in \mathbb{R}$, die dritte, sofern $\tan x$, $\tan y$ und $\tan(x \pm y)$ definiert sind.
:::

:::formula{#duplicazione-e-linearizzazione titolo="Doppelwinkelformeln und Linearisierung"}
$$
\begin{gathered}
\sin 2x = 2 \sin x \cos x, \qquad
\cos 2x = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x, \\[8pt]
\sin^2 x = \frac{1 - \cos 2x}{2}, \qquad \cos^2 x = \frac{1 + \cos 2x}{2}, \qquad
\tan 2x = \frac{2 \tan x}{1 - \tan^2 x}
\end{gathered}
$$
Die Formeln gelten für jedes $x \in \mathbb{R}$, die letzte, sofern $\tan x$ und $\tan 2x$ definiert sind. Durch die Darstellung von $\sin^2 x$ und $\cos^2 x$ mithilfe von $\cos 2x$ reduziert man den Grad. Diese Linearisierung erleichtert die Integration.
:::

:::formula{#formule-parametriche titolo="Parametrisierung mit dem Tangens des halben Winkels"}
$$
t = \tan \frac{x}{2}: \qquad
\sin x = \frac{2t}{1 + t^2}, \qquad
\cos x = \frac{1 - t^2}{1 + t^2}, \qquad
\tan x = \frac{2t}{1 - t^2}
$$
Die Formeln gelten für $x \neq \pi + 2k\pi$ mit $k \in \mathbb{Z}$. Die dritte setzt außerdem $t^2 \neq 1$ voraus, also $x \neq \dfrac{\pi}{2} + k\pi$. Sie verwandeln einen rationalen Ausdruck in $\sin x$ und $\cos x$ in einen rationalen Ausdruck in $t$.
:::

:::formula{#combinazione-di-seno-e-coseno titolo="Linearkombination von Sinus und Kosinus"}
$$
a \sin x + b \cos x = R \sin(x + \varphi), \qquad
R = \sqrt{a^2 + b^2}, \quad \cos\varphi = \frac{a}{R}, \quad \sin\varphi = \frac{b}{R}
$$
Die Formel gilt für $a, b \in \mathbb{R}$, die nicht beide null sind. Sie führt eine lineare Gleichung in Sinus und Kosinus wie $\sin x + \cos x = 1$ auf eine elementare Gleichung zurück. In diesem Beispiel gilt $\sin x + \cos x = \sqrt{2} \sin\left( x + \dfrac{\pi}{4} \right)$.
:::

:::formula{#equazioni-goniometriche titolo="Elementare trigonometrische Gleichungen"}
$$
\begin{gathered}
\sin x = m \iff x = \arcsin m + 2k\pi \ \ \text{oder} \ \ x = \pi - \arcsin m + 2k\pi, \\[6pt]
\cos x = m \iff x = \pm \arccos m + 2k\pi, \qquad
\tan x = m \iff x = \arctan m + k\pi
\end{gathered}
$$
Die ersten beiden Gleichungen haben *nur* für $-1 \leq m \leq 1$ Lösungen, die dritte für jedes $m \in \mathbb{R}$. In allen drei Fällen gilt $k \in \mathbb{Z}$. Ungleichungen löst man am Einheitskreis zunächst auf einem Intervall der Länge einer Periode und erweitert die Lösung dann mithilfe der Periodizität.
:::

:::formula{#funzioni-goniometriche-inverse titolo="Arkussinus, Arkuskosinus und Arkustangens"}
$$
\begin{gathered}
\arcsin : [-1, 1] \to \left[ -\frac{\pi}{2}, \frac{\pi}{2} \right], \qquad
\arccos : [-1, 1] \to [0, \pi], \qquad
\arctan : \mathbb{R} \to \left( -\frac{\pi}{2}, \frac{\pi}{2} \right), \\[8pt]
\arcsin x + \arccos x = \frac{\pi}{2}, \qquad
\arctan x + \arctan \frac{1}{x} = \pm \frac{\pi}{2}
\end{gathered}
$$
Die erste Identität gilt für $x \in [-1, 1]$. In der zweiten wählt man das Vorzeichen $+$ für $x > 0$ und $-$ für $x < 0$. Außerdem gilt $\sin(\arcsin x) = x$ für jedes $x \in [-1, 1]$, während $\arcsin(\sin x) = x$ *nur* für $x \in \left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$ gilt.
:::

:::formula{#funzioni-iperboliche titolo="Hyperbelfunktionen"}
$$
\sinh x = \frac{e^{x} - e^{-x}}{2}, \qquad
\cosh x = \frac{e^{x} + e^{-x}}{2}, \qquad
\cosh^2 x - \sinh^2 x = 1
$$
Die Funktionen sind auf $\mathbb{R}$ definiert. Die Funktion $\sinh x$ ist ungerade mit der Bildmenge $\mathbb{R}$, die Funktion $\cosh x$ ist gerade mit der Bildmenge $[1, +\infty)$. Die Umkehrfunktion des Sinus hyperbolicus lautet $\ln\left( x + \sqrt{x^2 + 1} \right)$.
:::

## Komplexe Zahlen

Das Kapitel [Komplexe Zahlen](/de/analisi-1/numeri-complessi/teoria) enthält die Beweise und Beispiele.

:::formula{#operazioni-in-forma-algebrica titolo="Rechnen in algebraischer Form"}
$$
\begin{gathered}
z = a + ib, \qquad i^2 = -1, \qquad \operatorname{Re}(z) = a, \qquad \operatorname{Im}(z) = b, \\[6pt]
(a + ib)(c + id) = (ac - bd) + i(ad + bc), \\[6pt]
\frac{a + ib}{c + id} = \frac{(a + ib)(c - id)}{c^2 + d^2} = \frac{ac + bd}{c^2 + d^2} + i\,\frac{bc - ad}{c^2 + d^2}
\end{gathered}
$$
Die Formeln gelten für $a, b, c, d \in \mathbb{R}$, beim Quotienten zusätzlich unter der Voraussetzung $c + id \neq 0$. Die Potenzen von $i$ wiederholen sich mit der Periode $4$, denn es gilt $i^2 = -1$, $i^3 = -i$ und $i^4 = 1$. Daher ist $i^n = i^r$, wobei $r$ der Rest bei der Division von $n$ durch $4$ ist.
:::

:::formula{#coniugato-e-modulo titolo="Komplexe Konjugation und Betrag"}
$$
\begin{gathered}
\bar{z} = a - ib, \qquad |z| = \sqrt{a^2 + b^2}, \qquad z\,\bar{z} = |z|^2, \qquad \frac{1}{z} = \frac{\bar{z}}{|z|^2}, \\[6pt]
z + \bar{z} = 2\operatorname{Re}(z), \qquad z - \bar{z} = 2i\operatorname{Im}(z), \qquad
\overline{z + w} = \bar{z} + \bar{w}, \qquad \overline{zw} = \bar{z}\,\bar{w}, \\[6pt]
|zw| = |z|\,|w|, \qquad \left| \frac{z}{w} \right| = \frac{|z|}{|w|}, \qquad |z + w| \leq |z| + |w|
\end{gathered}
$$
Die Formeln gelten für beliebige komplexe Zahlen $z = a + ib$ und $w$, wobei für den Kehrwert $z \neq 0$ und für den Quotienten $w \neq 0$ gelten muss. Die Zahl $z$ ist *genau dann* reell, wenn $z = \bar{z}$ gilt.
:::

:::formula{#forma-trigonometrica titolo="Trigonometrische Form und Hauptwert des Arguments"}
$$
z = \rho\,(\cos\theta + i \sin\theta), \qquad \rho = |z|, \qquad \cos\theta = \frac{a}{\rho}, \quad \sin\theta = \frac{b}{\rho}
$$
$$
\theta =
\begin{cases}
\arctan \dfrac{b}{a} & \text{falls } a > 0 \\[10pt]
\arctan \dfrac{b}{a} + \pi & \text{falls } a < 0, \ b \geq 0 \\[10pt]
\arctan \dfrac{b}{a} - \pi & \text{falls } a < 0, \ b < 0 \\[10pt]
\dfrac{\pi}{2} & \text{falls } a = 0, \ b > 0 \\[10pt]
-\dfrac{\pi}{2} & \text{falls } a = 0, \ b < 0
\end{cases}
$$
Die Formel gilt für $z = a + ib \neq 0$. Sie liefert den Hauptwert $\theta \in (-\pi, \pi]$. Jedes weitere Argument unterscheidet sich von $\theta$ um ein ganzzahliges Vielfaches von $2\pi$.
:::

:::formula{#formula-di-eulero titolo="Eulersche Formel und Exponentialform"}
$$
\begin{gathered}
e^{i\theta} = \cos\theta + i \sin\theta, \qquad z = \rho\, e^{i\theta}, \qquad \bar{z} = \rho\, e^{-i\theta}, \\[6pt]
\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}
\end{gathered}
$$
Die Formeln gelten für $\theta \in \mathbb{R}$ und $\rho = |z| > 0$. Die Werte $e^{i\theta}$ und $e^{i\varphi}$ stimmen *genau dann* überein, wenn $\theta - \varphi$ ein ganzzahliges Vielfaches von $2\pi$ ist. Häufig verwendet man $e^{i\pi} = -1$ und $e^{i\frac{\pi}{2}} = i$.
:::

:::formula{#prodotto-e-de-moivre titolo="Produkt, Quotient und Formel von de Moivre"}
$$
\begin{gathered}
z\,w = \rho\sigma\, e^{i(\theta + \varphi)}, \qquad \frac{z}{w} = \frac{\rho}{\sigma}\, e^{i(\theta - \varphi)}, \\[6pt]
z^n = \rho^n e^{in\theta} = \rho^n \bigl( \cos(n\theta) + i \sin(n\theta) \bigr)
\end{gathered}
$$
Die Formeln gelten für $z = \rho e^{i\theta}$ und $w = \sigma e^{i\varphi}$ mit $\rho, \sigma > 0$ sowie für jede ganze Zahl $n \geq 1$. Bei der Multiplikation multipliziert man die Beträge und addiert die Argumente.
:::

:::formula{#radici-n-esime titolo="n-te Wurzeln"}
$$
z^n = w \iff z = z_k = \sqrt[n]{\sigma}\; e^{\,i\frac{\varphi + 2k\pi}{n}}, \qquad k = 0, 1, \dots, n - 1
$$
Die Formel gilt für $w = \sigma e^{i\varphi} \neq 0$ und ganze Zahlen $n \geq 1$. Es gibt *genau* $n$ Lösungen. Sie haben den Betrag $\sqrt[n]{\sigma}$ und bilden die Eckpunkte eines regelmäßigen $n$-Ecks mit Mittelpunkt im Ursprung. Die $n$-ten Einheitswurzeln sind $e^{\,i\frac{2k\pi}{n}}$. Für $n = 4$ erhält man $1$, $i$, $-1$ und $-i$.
:::

:::formula{#equazioni-di-secondo-grado titolo="Quadratische Gleichungen über den komplexen Zahlen"}
$$
a z^2 + b z + c = 0, \qquad \Delta = b^2 - 4ac < 0, \qquad z = \frac{-b \pm i\sqrt{-\Delta}}{2a}
$$
Die Formel gilt für $a, b, c \in \mathbb{R}$ mit $a \neq 0$. Bei negativer Diskriminante sind die beiden Lösungen konjugiert komplex. Für komplexe Koeffizienten lauten die Lösungen $z = \dfrac{-b \pm \delta}{2a}$, wobei $\delta$ eine der beiden komplexen Quadratwurzeln von $\Delta$ ist.
:::

:::formula{#equazioni-con-coniugato-e-modulo titolo="Gleichungen mit komplexer Konjugation und Betrag"}
$$
z = x + iy, \qquad \bar{z} = x - iy, \qquad |z| = \sqrt{x^2 + y^2}, \qquad
A = B \iff
\begin{cases}
\operatorname{Re}(A) = \operatorname{Re}(B) \\[2pt]
\operatorname{Im}(A) = \operatorname{Im}(B)
\end{cases}
$$
Das Verfahren eignet sich für Gleichungen, die $\bar{z}$, $|z|$, $\operatorname{Re}(z)$ oder $\operatorname{Im}(z)$ enthalten. Setzt man $z = x + iy$ mit $x, y \in \mathbb{R}$, so ist die Gleichheit der beiden Seiten $A$ und $B$ äquivalent zu einem System aus zwei reellen Gleichungen in den Unbekannten $x$ und $y$.
:::

:::formula{#luoghi-geometrici titolo="Geometrische Orte in der Gaußschen Zahlenebene"}
$$
\begin{gathered}
|z - z_0| = r \ \ \text{Kreislinie mit Mittelpunkt } z_0 \text{ und Radius } r, \\[6pt]
|z - z_0| \leq r \ \ \text{Kreisscheibe mit Mittelpunkt } z_0 \text{ und Radius } r, \\[6pt]
|z - z_1| = |z - z_2| \ \ \text{Mittelsenkrechte der Strecke mit den Endpunkten } z_1, z_2, \\[6pt]
\operatorname{Re}(z) = k \ \ \text{Gerade } x = k, \qquad \operatorname{Im}(z) = k \ \ \text{Gerade } y = k
\end{gathered}
$$
Die Formeln gelten für $r > 0$, $z_1 \neq z_2$ und $k \in \mathbb{R}$. Die Zahl $|z - w|$ ist der Abstand zwischen den Punkten $z$ und $w$.
:::

:::formula{#fattorizzazione-dei-polinomi titolo="Fundamentalsatz der Algebra und Faktorisierung über den reellen Zahlen"}
$$
\begin{gathered}
p(z) = a_n (z - z_1)(z - z_2) \cdots (z - z_n), \\[6pt]
(z - z_0)(z - \bar{z}_0) = z^2 - 2\alpha z + \alpha^2 + \beta^2 \quad (z_0 = \alpha + i\beta)
\end{gathered}
$$
Jedes Polynom vom Grad $n \geq 1$ mit komplexen Koeffizienten hat, mit Vielfachheiten gezählt, $n$ Nullstellen $z_1, \dots, z_n$. Bei reellen Koeffizienten treten nicht reelle Nullstellen paarweise konjugiert mit gleicher Vielfachheit auf. Das Produkt der beiden konjugierten Linearfaktoren ist ein reelles quadratisches Trinom mit der Diskriminante $-4\beta^2 < 0$.
:::

## Grenzwerte, unbestimmte Ausdrücke und Stetigkeit

Die Definitionen und Sätze findest du im Kapitel [Grenzwerte und Stetigkeit](/de/analisi-1/limiti/teoria).

:::formula{#operazioni-con-gli-infiniti titolo="Rechenregeln für unendliche Grenzwerte"}
$$
\begin{gathered}
L + (\pm\infty) = \pm\infty, \qquad (+\infty) + (+\infty) = +\infty, \qquad (-\infty) + (-\infty) = -\infty, \\[6pt]
L \cdot (\pm\infty) = \pm\infty \ \ (L > 0), \qquad L \cdot (\pm\infty) = \mp\infty \ \ (L < 0), \qquad (+\infty) \cdot (\pm\infty) = \pm\infty, \\[6pt]
\frac{L}{\pm\infty} = 0, \qquad \frac{L}{0^{+}} = +\infty \ \ (L > 0), \qquad \frac{L}{0^{-}} = -\infty \ \ (L > 0)
\end{gathered}
$$
Dabei ist $L \in \mathbb{R}$ der Grenzwert eines der beiden Terme. Die Schreibweisen $0^{+}$ und $0^{-}$ bedeuten, dass eine Funktion gegen $0$ strebt und dabei positiv bzw. negativ bleibt. Für $L < 0$ vertauschen sich die Vorzeichen in den letzten beiden Formeln. Gilt $f \to L$ und $g \to M$ mit $L, M \in \mathbb{R}$, so berechnet man die Grenzwerte von Summe, Produkt und Quotient durch die entsprechenden Rechenoperationen mit $L$ und $M$. Beim Quotienten muss $M \neq 0$ gelten.
:::

:::formula{#forme-indeterminate titolo="Unbestimmte Ausdrücke"}
$$
+\infty - \infty, \qquad 0 \cdot \infty, \qquad \frac{0}{0}, \qquad \frac{\infty}{\infty}, \qquad 1^{\infty}, \qquad 0^{0}, \qquad \infty^{0}
$$
In diesen Fällen hängt der Grenzwert von den Funktionen selbst ab. Die Grenzwerte der einzelnen Terme reichen zur Bestimmung nicht aus. Die letzten drei Formen führt man auf $0 \cdot \infty$ zurück. Dazu verwendet man $f(x)^{g(x)} = e^{\,g(x) \ln f(x)}$, was für $f(x) > 0$ gilt. Ein Quotient der Form $\dfrac{L}{0}$ mit $L \neq 0$ hat einen unendlichen Grenzwert, sofern das Vorzeichen des Nenners feststeht. Das Vorzeichen ergibt sich aus dem von $L$ und dem des Nenners.
:::

:::formula{#limiti-delle-funzioni-elementari titolo="Grenzwerte elementarer Funktionen"}
$$
\begin{gathered}
\lim_{x \to +\infty} e^{x} = +\infty, \qquad \lim_{x \to -\infty} e^{x} = 0, \qquad
\lim_{x \to 0^{+}} \ln x = -\infty, \qquad \lim_{x \to +\infty} \ln x = +\infty, \\[6pt]
\lim_{x \to +\infty} x^{\alpha} = +\infty \ \ (\alpha > 0), \qquad \lim_{x \to +\infty} x^{\alpha} = 0 \ \ (\alpha < 0), \qquad
\lim_{x \to \pm\infty} \arctan x = \pm\frac{\pi}{2}, \\[6pt]
\lim_{x \to +\infty} a^{x} = +\infty \ \ (a > 1), \qquad \lim_{x \to +\infty} a^{x} = 0 \ \ (0 < a < 1), \qquad
\lim_{x \to 0^{\pm}} \frac{1}{x} = \pm\infty
\end{gathered}
$$
Für $x \to -\infty$ gilt $a^x \to 0$, wenn $a > 1$ ist, und $a^x \to +\infty$, wenn $0 < a < 1$ ist. Jede elementare Funktion ist auf ihrem Definitionsbereich stetig. An einer Stelle dieses Bereichs stimmt der Grenzwert daher mit dem Funktionswert überein.
:::

:::formula{#rapporti-di-polinomi titolo="Polynome und Polynomquotienten im Unendlichen"}
$$
\lim_{x \to \pm\infty} \frac{a_n x^n + \cdots + a_0}{b_m x^m + \cdots + b_0}
= \lim_{x \to \pm\infty} \frac{a_n x^n}{b_m x^m}
=
\begin{cases}
\dfrac{a_n}{b_m} & \text{falls } n = m \\[10pt]
0 & \text{falls } n < m \\[4pt]
\pm\infty & \text{falls } n > m
\end{cases}
$$
Die Regel gilt für $a_n \neq 0$ und $b_m \neq 0$, da ein Polynom für $x \to \pm\infty$ asymptotisch äquivalent zu seinem Term höchsten Grades ist. Für $n > m$ stimmt das Vorzeichen des unendlichen Grenzwerts mit dem von $\dfrac{a_n}{b_m}\, x^{\,n-m}$ überein.
:::

:::formula{#scomposizioni-e-ruffini titolo="Faktorisierung und Faktorsatz von Ruffini"}
$$
\begin{gathered}
a^2 - b^2 = (a - b)(a + b), \qquad
a^3 \mp b^3 = (a \mp b)(a^2 \pm ab + b^2), \\[6pt]
a^n - b^n = (a - b)\left( a^{n-1} + a^{n-2} b + \cdots + a b^{n-2} + b^{n-1} \right), \\[6pt]
a x^2 + b x + c = a\,(x - x_1)(x - x_2)
\end{gathered}
$$
Die letzte Formel gilt für $a \neq 0$ und $\Delta = b^2 - 4ac \geq 0$. Dabei sind $x_1$ und $x_2$ die Nullstellen des Trinoms, die für $\Delta = 0$ zusammenfallen. Nach dem **Faktorsatz von Ruffini** gilt bei $P(x_0) = 0$, dass das Polynom $P(x)$ durch $x - x_0$ teilbar ist. Bei Grenzwerten der Form $\dfrac{0}{0}$ von Polynomquotienten für $x \to x_0$ klammert man den Faktor $x - x_0$ aus und kürzt ihn.
:::

:::formula{#razionalizzazione titolo="Rationalmachen"}
$$
\begin{gathered}
\sqrt{A} - \sqrt{B} = \frac{A - B}{\sqrt{A} + \sqrt{B}}, \qquad
\sqrt[3]{A} - \sqrt[3]{B} = \frac{A - B}{\sqrt[3]{A^2} + \sqrt[3]{A B} + \sqrt[3]{B^2}}, \\[8pt]
\lim_{x \to +\infty} \left( \sqrt{x^2 + bx + c} - x \right) = \frac{b}{2}
\end{gathered}
$$
Die erste Formel gilt für $A, B \geq 0$, die nicht beide null sind, die zweite für reelle $A, B$, die ebenfalls nicht beide null sind. Die dritte gilt für alle $b, c \in \mathbb{R}$. Man verwendet sie bei Ausdrücken der Form $+\infty - \infty$ und $\dfrac{0}{0}$ mit Wurzeln. Für $x \to -\infty$ gilt $\sqrt{x^2} = |x| = -x$, also $\sqrt{x^2 + bx + c} \sim -x$.
:::

:::formula{#cambio-di-variabile-nei-limiti titolo="Variablenwechsel bei Grenzwerten"}
$$
\lim_{x \to x_0} f(g(x)) = \lim_{y \to y_0} f(y) = L
$$
Vorausgesetzt wird, dass $g(x) \to y_0$ für $x \to x_0$ und $f(y) \to L$ für $y \to y_0$ gilt. Außerdem muss $g(x) \neq y_0$ in einer Umgebung von $x_0$ gelten, allenfalls mit Ausnahme von $x_0$ selbst. Die letzte Voraussetzung entfällt, wenn $f$ in $y_0$ stetig ist. Zum Beispiel gilt $\displaystyle\lim_{x \to 0} \frac{\sin 3x}{3x} = \lim_{y \to 0} \frac{\sin y}{y} = 1$ mit $y = 3x$.
:::

:::formula{#teorema-del-confronto titolo="Einschließungssatz"}
$$
\begin{gathered}
g(x) \leq f(x) \leq h(x), \quad g(x) \to L, \quad h(x) \to L \implies f(x) \to L, \\[6pt]
|f(x)| \leq C, \quad g(x) \to 0 \implies f(x)\, g(x) \to 0
\end{gathered}
$$
Die Ungleichungen müssen in einer Umgebung von $x_0$ gelten, allenfalls mit Ausnahme von $x_0$ selbst. Dabei ist $L \in \mathbb{R}$ und $C$ konstant. Bei einem unendlichen Grenzwert genügt eine Ungleichung, denn aus $f(x) \geq g(x)$ und $g(x) \to +\infty$ folgt $f(x) \to +\infty$. Aus der zweiten Zeile folgt beispielsweise $\dfrac{\sin x}{x} \to 0$ für $x \to +\infty$.
:::

:::formula{#continuita-e-discontinuita titolo="Stetigkeit und Unstetigkeitsstellen"}
$$
f \ \text{stetig in } x_0 \iff \lim_{x \to x_0} f(x) = f(x_0)
$$
Die Äquivalenz gilt für jeden Punkt $x_0$, der zum Definitionsbereich gehört und zugleich ein Häufungspunkt dieses Bereichs ist. Für eine Unstetigkeitsstelle $x_0$ unterscheidet man folgende Fälle.

- Die Unstetigkeit ist hebbar, wenn der Grenzwert existiert, endlich ist und von $f(x_0)$ abweicht oder wenn bei endlichem Grenzwert $f(x_0)$ nicht definiert ist.
- Eine Sprungstelle (Unstetigkeit erster Art) liegt vor, wenn beide einseitigen Grenzwerte endlich und verschieden sind.
- Eine Unstetigkeit zweiter Art liegt vor, wenn *mindestens einer* der einseitigen Grenzwerte unendlich ist oder nicht existiert.
:::

:::formula{#teoremi-sulle-funzioni-continue titolo="Nullstellensatz, Extremwertsatz von Weierstraß und Zwischenwertsatz"}
$$
\begin{gathered}
f(a)\, f(b) < 0 \implies \text{existiert ein } c \in (a, b) \text{ mit } f(c) = 0, \\[6pt]
\text{es gibt } x_m, x_M \in [a, b] \text{ mit } f(x_m) \leq f(x) \leq f(x_M) \ \text{für alle } x \in [a, b], \\[6pt]
f\bigl( [a, b] \bigr) = [m, M]
\end{gathered}
$$
Alle drei Sätze setzen voraus, dass $f$ auf dem abgeschlossenen und beschränkten Intervall $[a, b]$ stetig ist. In der dritten Zeile sind $m$ und $M$ das Minimum bzw. Maximum von $f$ auf $[a, b]$. Der Nullstellensatz grenzt die Lage der Lösungen von $f(x) = 0$ ein. Der Satz von Weierstraß garantiert die Existenz von Maximum und Minimum.
:::

:::formula{#asintoti titolo="Vertikale, horizontale und schiefe Asymptoten"}
$$
\begin{gathered}
x = x_0 \ \text{vertikal:} \quad \lim_{x \to x_0^{+}} f(x) = \pm\infty \ \ \text{oder} \ \ \lim_{x \to x_0^{-}} f(x) = \pm\infty, \\[8pt]
y = L \ \text{horizontal:} \quad \lim_{x \to +\infty} f(x) = L \in \mathbb{R}, \\[8pt]
y = mx + q \ \text{schief:} \quad
\begin{cases}
\displaystyle m = \lim_{x \to +\infty} \frac{f(x)}{x} \in \mathbb{R}, \ m \neq 0 \\[10pt]
\displaystyle q = \lim_{x \to +\infty} \bigl( f(x) - mx \bigr) \in \mathbb{R}
\end{cases}
\end{gathered}
$$
Für $x \to -\infty$ gelten analoge Definitionen. Die Asymptoten können auf beiden Seiten verschieden sein. Eine schiefe Asymptote existiert *genau dann*, wenn beide Grenzwerte endlich sind und $m \neq 0$ gilt. Auf jeder Seite gibt es höchstens eine horizontale oder schiefe Asymptote.
:::

## Wichtige Grenzwerte und Wachstumsordnungen

Die Beweise der wichtigen Grenzwerte findest du im Kapitel [Grenzwerte und Stetigkeit](/de/analisi-1/limiti/teoria).

:::formula{#limiti-notevoli-goniometrici titolo="Wichtige trigonometrische Grenzwerte"}
$$
\begin{gathered}
\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}, \qquad
\lim_{x \to 0} \frac{\tan x}{x} = 1, \\[8pt]
\lim_{x \to 0} \frac{\arcsin x}{x} = 1, \qquad
\lim_{x \to 0} \frac{\arctan x}{x} = 1
\end{gathered}
$$
Die Formeln gelten für $x$ im Bogenmaß. Anstelle von $x$ kann eine Funktion $f(x)$ stehen, für die $f(x) \to 0$ bei $x \to x_0$ gilt und für die $f(x) \neq 0$ in der Nähe von $x_0$ gilt. Ein Beispiel ist $\displaystyle\lim_{x \to x_0} \frac{\sin f(x)}{f(x)} = 1$. Diese Grenzwerte helfen bei Ausdrücken der Form $\dfrac{0}{0}$ mit Winkelfunktionen.
:::

:::formula{#limiti-notevoli-con-e titolo="Wichtige Grenzwerte mit der Eulerschen Zahl e"}
$$
\lim_{x \to \pm\infty} \left( 1 + \frac{1}{x} \right)^{x} = e, \qquad
\lim_{x \to \pm\infty} \left( 1 + \frac{a}{x} \right)^{x} = e^{a}, \qquad
\lim_{x \to 0} (1 + x)^{\frac{1}{x}} = e
$$
Die zweite Formel gilt für jedes $a \in \mathbb{R}$. Die Zahl $e = 2{,}71828\ldots$ ist die Basis der natürlichen Logarithmen. Diese Grenzwerte helfen bei Ausdrücken der Form $1^{\infty}$.
:::

:::formula{#limiti-notevoli-esponenziali titolo="Wichtige Grenzwerte mit Exponentialfunktionen und Logarithmen"}
$$
\begin{gathered}
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1, \qquad
\lim_{x \to 0} \frac{e^{x} - 1}{x} = 1, \qquad
\lim_{x \to 0} \frac{(1 + x)^{\alpha} - 1}{x} = \alpha, \\[8pt]
\lim_{x \to 0} \frac{a^{x} - 1}{x} = \ln a, \qquad
\lim_{x \to 0} \frac{\log_a (1 + x)}{x} = \frac{1}{\ln a}
\end{gathered}
$$
Die Formeln gelten für $\alpha \in \mathbb{R}$ und $a > 0$. In der letzten Formel muss zusätzlich $a \neq 1$ gelten. Wie bei den trigonometrischen Grenzwerten kann man $x$ durch eine Funktion ersetzen, die gegen $0$ strebt und in der Nähe der betrachteten Stelle nicht null wird.
:::

:::formula{#forma-uno-alla-infinito titolo="Unbestimmter Ausdruck „eins hoch unendlich“"}
$$
\lim_{x \to x_0} f(x)^{g(x)} = e^{\,L}, \qquad L = \lim_{x \to x_0} g(x)\,\bigl( f(x) - 1 \bigr)
$$
Vorausgesetzt wird, dass $f(x) > 0$, $f(x) \to 1$ und $g(x) \to \pm\infty$ gelten und der Grenzwert $L$ endlich ist. Für $L = +\infty$ ist der gesuchte Grenzwert $+\infty$, für $L = -\infty$ ist er $0$. Die Formel folgt aus $f(x)^{g(x)} = e^{\,g(x) \ln f(x)}$ und $\ln f(x) \sim f(x) - 1$.
:::

:::formula{#funzioni-asintotiche titolo="Asymptotische Äquivalenzen für x gegen 0"}
$$
\begin{gathered}
\sin x \sim x, \qquad \tan x \sim x, \qquad \arcsin x \sim x, \qquad \arctan x \sim x, \qquad 1 - \cos x \sim \frac{x^2}{2}, \\[8pt]
e^{x} - 1 \sim x, \qquad a^{x} - 1 \sim x \ln a, \qquad \ln(1 + x) \sim x, \qquad (1 + x)^{\alpha} - 1 \sim \alpha x
\end{gathered}
$$
Die Formeln gelten für $x \to 0$ mit $a > 0$, $a \neq 1$ und $\alpha \neq 0$. Anstelle von $x$ kann auch eine gegen null strebende Funktion stehen. In einem Produkt oder Quotienten kann man einen Faktor durch eine asymptotisch äquivalente Funktion ersetzen, ohne den Grenzwert zu ändern. Die Schreibweise $f \sim g$ bedeutet $\dfrac{f(x)}{g(x)} \to 1$, die Schreibweise $f = o(g)$ bedeutet $\dfrac{f(x)}{g(x)} \to 0$.
:::

:::attenzione
In Produkten und Quotienten darf man asymptotisch äquivalente Funktionen gegeneinander austauschen. In Summen und Differenzen kann dies zu einem falschen Ergebnis führen. Für $x \to 0$ gilt $\sin x \sim x$ und $\displaystyle\lim_{x \to 0} \frac{\sin x - x}{x^3} = -\frac{1}{6}$. Setzte man jedoch $x$ anstelle von $\sin x$ ein, erhielte man $0$. In solchen Fällen verwendet man Taylorentwicklungen.
:::

:::formula{#gerarchia-degli-infiniti titolo="Wachstumsordnungen im Unendlichen"}
$$
\lim_{x \to +\infty} \frac{(\ln x)^{\beta}}{x^{\alpha}} = 0, \qquad
\lim_{x \to +\infty} \frac{x^{\alpha}}{a^{x}} = 0, \qquad
\lim_{x \to 0^{+}} x^{\alpha}\, |\ln x|^{\beta} = 0
$$
Die Beziehungen gelten für $\alpha > 0$, $\beta > 0$ und $a > 1$. Für $x \to +\infty$ wächst der Logarithmus langsamer als *jede* positive Potenz und jede solche Potenz langsamer als jede Exponentialfunktion mit einer Basis größer als $1$. Bei Ausdrücken der Form $\dfrac{\infty}{\infty}$ klammert man in Zähler und Nenner jeweils den am schnellsten wachsenden Term aus.
:::

:::formula{#gerarchia-per-le-successioni titolo="Wachstumsordnungen von Folgen"}
$$
\lim_{n \to +\infty} \frac{(\ln n)^{\beta}}{n^{\alpha}} = 0, \qquad
\lim_{n \to +\infty} \frac{n^{\alpha}}{a^{n}} = 0, \qquad
\lim_{n \to +\infty} \frac{a^{n}}{n!} = 0, \qquad
\lim_{n \to +\infty} \frac{n!}{n^{n}} = 0
$$
Die Beziehungen gelten für $\alpha > 0$, $\beta > 0$ und $a > 1$. Nach zunehmendem Wachstum geordnet erhält man $(\ln n)^{\beta}$, $n^{\alpha}$, $a^n$, $n!$ und $n^n$.
:::

:::formula{#limiti-notevoli-di-successioni titolo="Wichtige Grenzwerte von Folgen"}
$$
\begin{gathered}
\lim_{n \to +\infty} \sqrt[n]{n} = 1, \qquad
\lim_{n \to +\infty} \sqrt[n]{a} = 1, \qquad
\lim_{n \to +\infty} \left( 1 + \frac{a}{n} \right)^{n} = e^{a}, \\[8pt]
\lim_{n \to +\infty} q^{n} =
\begin{cases}
0 & \text{falls } |q| < 1 \\[2pt]
1 & \text{falls } q = 1 \\[2pt]
+\infty & \text{falls } q > 1
\end{cases}
\end{gathered}
$$
Die zweite Formel gilt für $a > 0$, die dritte für jedes $a \in \mathbb{R}$. Für $q \leq -1$ hat die Folge $q^n$ keinen Grenzwert. Der erste Grenzwert folgt aus $\sqrt[n]{n} = e^{\frac{\ln n}{n}}$ und dem Vergleich der Wachstumsordnungen.
:::

## Ableitungen

Die Beweise der Ableitungsregeln findest du im Kapitel [Differentialrechnung und Taylorentwicklung](/de/analisi-1/derivate/teoria).

:::formula{#derivata-e-retta-tangente titolo="Ableitung, einseitige Ableitungen und Tangente"}
$$
\begin{gathered}
f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h}, \qquad
f'_{\pm}(x_0) = \lim_{h \to 0^{\pm}} \frac{f(x_0 + h) - f(x_0)}{h}, \\[8pt]
y = f(x_0) + f'(x_0)\,(x - x_0)
\end{gathered}
$$
Die Funktion $f$ ist im inneren Punkt $x_0$ ihres Definitionsbereichs differenzierbar, wenn der erste Grenzwert existiert und *endlich* ist. Das ist *genau dann* der Fall, wenn die beiden einseitigen Ableitungen endlich sind und übereinstimmen. Die dritte Formel beschreibt die Tangente an den Graphen im Punkt $(x_0, f(x_0))$. Ist eine Funktion in $x_0$ differenzierbar, so ist sie in $x_0$ stetig.
:::

:::formula{#regole-di-derivazione titolo="Ableitungsregeln"}
$$
\begin{gathered}
(f + g)' = f' + g', \qquad (c\,f)' = c\,f', \qquad (f\,g)' = f'\,g + f\,g', \\[8pt]
\left( \frac{f}{g} \right)' = \frac{f'\,g - f\,g'}{g^2}, \qquad \left( \frac{1}{g} \right)' = -\frac{g'}{g^2}
\end{gathered}
$$
Die Regeln gelten an den Stellen, an denen $f$ und $g$ differenzierbar sind. Dabei ist $c \in \mathbb{R}$ und in den letzten beiden Formeln muss $g \neq 0$ gelten.
:::

:::formula{#derivata-composta-e-inversa titolo="Kettenregel und Ableitung der Umkehrfunktion"}
$$
(f \circ g)'(x) = f'(g(x))\, g'(x), \qquad (f^{-1})'(y_0) = \frac{1}{f'(x_0)} \quad (y_0 = f(x_0))
$$
Die erste Formel gilt, wenn $g$ in $x$ und $f$ in $g(x)$ differenzierbar ist. Bei mehrfacher Verkettung wendet man die Regel von außen nach innen an. Die zweite Formel gilt, wenn $f$ umkehrbar und in $x_0$ differenzierbar ist, wobei $f'(x_0) \neq 0$ gelten muss, und wenn $f^{-1}$ in $y_0$ stetig ist.
:::

:::formula{#derivate-elementari titolo="Ableitungen elementarer Funktionen"}
$$
\begin{array}{ll|ll}
f(x) & f'(x) & f(x) & f'(x) \\
\hline
x^{\alpha} & \alpha\, x^{\alpha - 1} & \cos x & -\sin x \\[8pt]
e^{x} & e^{x} & \tan x & \dfrac{1}{\cos^2 x} = 1 + \tan^2 x \\[10pt]
a^{x} & a^{x} \ln a & \arcsin x & \dfrac{1}{\sqrt{1 - x^2}} \\[10pt]
\ln x & \dfrac{1}{x} & \arccos x & -\dfrac{1}{\sqrt{1 - x^2}} \\[10pt]
\sin x & \cos x & \arctan x & \dfrac{1}{1 + x^2}
\end{array}
$$
Die Formeln gelten an den inneren Punkten des jeweiligen Definitionsbereichs. Dabei setzt man $a > 0$ voraus, für $\arcsin$ und $\arccos$ außerdem $-1 < x < 1$. Die Formel für $x^{\alpha}$ gilt für $x > 0$ und jedes $\alpha \in \mathbb{R}$, auf ganz $\mathbb{R}$ für positives ganzzahliges $\alpha$ und für $x \neq 0$ bei negativem ganzzahligem $\alpha$. Die Ableitung einer Konstanten ist $0$.
:::

:::formula{#altre-derivate titolo="Weitere häufig verwendete Ableitungen"}
$$
\begin{array}{ll|ll}
f(x) & f'(x) & f(x) & f'(x) \\
\hline
\sqrt{x} & \dfrac{1}{2\sqrt{x}} & \log_a x & \dfrac{1}{x \ln a} \\[10pt]
\dfrac{1}{x} & -\dfrac{1}{x^2} & \ln |x| & \dfrac{1}{x} \\[10pt]
|x| & \dfrac{x}{|x|} & \sinh x & \cosh x \\[10pt]
\sqrt[3]{x} & \dfrac{1}{3\sqrt[3]{x^2}} & \cosh x & \sinh x
\end{array}
$$
Für $x > 0$ gelten die Formeln der Quadratwurzel und von $\log_a x$, wobei $a > 0$ und $a \neq 1$ vorausgesetzt werden. Für $x \neq 0$ gelten die Formeln für $\dfrac{1}{x}$, $\ln|x|$, $|x|$ und $\sqrt[3]{x}$. Die Hyperbelfunktionen sind für jedes $x$ differenzierbar. An der Stelle $0$ sind $|x|$ und $\sqrt[3]{x}$ nicht differenzierbar.
:::

:::formula{#derivate-di-funzioni-composte titolo="Ableitungen häufig vorkommender verketteter Funktionen"}
$$
\begin{gathered}
\left( [f(x)]^{\alpha} \right)' = \alpha\, [f(x)]^{\alpha - 1} f'(x), \qquad
\left( \sqrt{f(x)} \right)' = \frac{f'(x)}{2\sqrt{f(x)}}, \\[8pt]
\left( e^{f(x)} \right)' = e^{f(x)} f'(x), \qquad
\left( \ln |f(x)| \right)' = \frac{f'(x)}{f(x)}, \\[8pt]
\left( \sin f(x) \right)' = \cos f(x)\; f'(x), \qquad
\left( \arctan f(x) \right)' = \frac{f'(x)}{1 + [f(x)]^2}
\end{gathered}
$$
Die Formeln folgen aus der Kettenregel und den elementaren Ableitungen. Sie gelten, wenn $f$ differenzierbar und die äußere Funktion an der Stelle $f(x)$ differenzierbar ist. Für die Wurzelformel muss $f(x) > 0$ gelten, für die Logarithmusformel $f(x) \neq 0$ und für die Potenzformel mit beliebigem reellem $\alpha$ die Bedingung $f(x) > 0$.
:::

:::formula{#derivata-di-f-alla-g titolo="Ableitung einer Potenz mit variabler Basis und variablem Exponenten"}
$$
\left( f(x)^{g(x)} \right)' = f(x)^{g(x)} \left( g'(x) \ln f(x) + g(x)\, \frac{f'(x)}{f(x)} \right)
$$
Die Formel gilt, wo $f(x) > 0$ ist und $f$ und $g$ differenzierbar sind. Man erhält sie durch Ableiten von $e^{\,g(x) \ln f(x)}$. Zum Beispiel gilt $\left( x^{x} \right)' = x^{x} (\ln x + 1)$ für $x > 0$.
:::

:::formula{#derivate-n-esime titolo="Wichtige n-te Ableitungen"}
$$
\begin{gathered}
\left( e^{ax} \right)^{(n)} = a^{n} e^{ax}, \qquad
(\sin x)^{(n)} = \sin\left( x + \frac{n\pi}{2} \right), \qquad
(\cos x)^{(n)} = \cos\left( x + \frac{n\pi}{2} \right), \\[8pt]
\left( \frac{1}{1 - x} \right)^{(n)} = \frac{n!}{(1 - x)^{n+1}}, \qquad
\bigl( \ln(1 + x) \bigr)^{(n)} = \frac{(-1)^{n-1} (n-1)!}{(1 + x)^{n}}
\end{gathered}
$$
Die Formeln gelten für jedes $n \geq 1$ und $a \in \mathbb{R}$, wobei in der vierten Formel $x \neq 1$ und in der fünften $x > -1$ gelten muss. Sie liefern die Koeffizienten $\dfrac{f^{(n)}(0)}{n!}$ der Maclaurin-Polynome.
:::

:::formula{#punti-di-non-derivabilita titolo="Knickstellen, Spitzen und Wendepunkte mit senkrechter Tangente"}
$$
\begin{gathered}
\text{Knickstelle:} \quad f'_{-}(x_0) \neq f'_{+}(x_0), \ \text{mindestens eine Ableitung endlich}, \\[6pt]
\text{Spitze:} \quad f'_{-}(x_0) = \pm\infty, \ \ f'_{+}(x_0) = \mp\infty, \\[6pt]
\text{Wendepunkt mit senkrechter Tangente:} \quad f'_{-}(x_0) = f'_{+}(x_0) = +\infty \ \ \text{oder} \ \ -\infty
\end{gathered}
$$
Die Einteilung bezieht sich auf Stellen, an denen $f$ stetig, aber nicht differenzierbar ist. Die einseitigen Ableitungen sind hier die einseitigen Grenzwerte des Differenzenquotienten. An der Stelle $0$ hat die Funktion $|x|$ einen Knick, $\sqrt{|x|}$ eine Spitze und $\sqrt[3]{x}$ einen Wendepunkt mit senkrechter Tangente.
:::

## Sätze der Differentialrechnung

Die Sätze und ihre Beweise findest du im Kapitel [Differentialrechnung und Taylorentwicklung](/de/analisi-1/derivate/teoria).

:::formula{#teorema-di-fermat titolo="Satz von Fermat"}
$$
x_0 \ \text{ist eine lokale Extremstelle} \implies f'(x_0) = 0
$$
Der Satz gilt, wenn $x_0$ im Inneren des Definitionsbereichs liegt und $f$ in $x_0$ differenzierbar ist. Die Bedingung $f'(x_0) = 0$ ist *notwendig*, aber nicht hinreichend. So hat $x^3$ an der Stelle $0$ die Ableitung null und wächst dennoch streng monoton.
:::

:::formula{#teorema-di-rolle titolo="Satz von Rolle"}
$$
f(a) = f(b) \implies \text{existiert ein } c \in (a, b) \text{ mit } f'(c) = 0
$$
Der Satz setzt voraus, dass $f$ auf $[a, b]$ stetig und auf $(a, b)$ differenzierbar ist.
:::

:::formula{#teorema-di-lagrange titolo="Mittelwertsatz von Lagrange"}
$$
\begin{gathered}
\text{existiert ein } c \in (a, b) \text{ mit } f'(c) = \frac{f(b) - f(a)}{b - a}, \\[8pt]
|f'(x)| \leq K \ \text{auf } (a, b) \implies |f(b) - f(a)| \leq K\,(b - a)
\end{gathered}
$$
Der Satz setzt voraus, dass $f$ auf $[a, b]$ stetig und auf $(a, b)$ differenzierbar ist. Die Abschätzung in der zweiten Zeile folgt aus der ersten und dient zum Beweis von Ungleichungen.
:::

:::formula{#teorema-di-cauchy titolo="Verallgemeinerter Mittelwertsatz von Cauchy"}
$$
\text{existiert ein } c \in (a, b) \text{ mit } \frac{f'(c)}{g'(c)} = \frac{f(b) - f(a)}{g(b) - g(a)}
$$
Der Satz gilt, wenn $f$ und $g$ auf $[a, b]$ stetig und auf $(a, b)$ differenzierbar sind und $g'(x) \neq 0$ für jedes $x \in (a, b)$ gilt. Für $g(x) = x$ erhält man den Mittelwertsatz von Lagrange.
:::

:::formula{#monotonia-e-segno-della-derivata titolo="Monotonie und Vorzeichen der Ableitung"}
$$
\begin{gathered}
f' \geq 0 \ \text{auf } I \iff f \ \text{monoton wachsend auf } I, \\[6pt]
f' \leq 0 \ \text{auf } I \iff f \ \text{monoton fallend auf } I, \\[6pt]
f' > 0 \ \text{auf } I \implies f \ \text{streng monoton wachsend auf } I, \\[6pt]
f' = 0 \ \text{auf } I \implies f \ \text{konstant auf } I
\end{gathered}
$$
Die Aussagen gelten für eine Funktion $f$, die auf einem *Intervall* $I$ differenzierbar ist. Bei einer Vereinigung von Intervallen wendet man sie auf jedes Intervall einzeln an. Zum Beispiel hat die Funktion $\dfrac{1}{x}$ auf $\mathbb{R} \setminus \{0\}$ eine negative Ableitung. Wegen $f(-1) < f(1)$ ist sie jedoch auf $\mathbb{R} \setminus \{0\}$ nicht monoton fallend.
:::

:::formula{#limite-della-derivata titolo="Grenzwert der Ableitung"}
$$
\lim_{x \to x_0} f'(x) = L \in \mathbb{R} \implies f \ \text{differenzierbar in } x_0 \ \text{und} \ f'(x_0) = L
$$
Die Regel setzt voraus, dass $f$ in $x_0$ stetig und in einer Umgebung von $x_0$ differenzierbar ist, allenfalls mit Ausnahme von $x_0$ selbst. Aus den einseitigen Grenzwerten von $f'$ erhält man die einseitigen Ableitungen. Dies ist an den Übergangsstellen stückweise definierter Funktionen nützlich. Existiert der Grenzwert von $f'$ nicht, liefert das Kriterium keine Aussage. Dann berechnet man den Grenzwert des Differenzenquotienten.
:::

:::formula{#teorema-di-de-l-hopital titolo="Regel von de l’Hôpital"}
$$
\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)}
$$
Die Regel gilt unter den folgenden Voraussetzungen.
$$
\begin{cases}
f, g \ \text{differenzierbar auf } U \setminus \{x_0\}, \ \ g'(x) \neq 0 \ \text{in } U \setminus \{x_0\} \\[4pt]
f, g \to 0 \ \ \text{oder} \ \ |f|, |g| \to +\infty \\[4pt]
\text{der Grenzwert von } \dfrac{f'}{g'} \ \text{existiert und ist endlich oder unendlich}
\end{cases}
$$
Dabei ist $U$ eine Umgebung von $x_0 \in \mathbb{R} \cup \{\pm\infty\}$. Die Regel gilt auch für einseitige Grenzwerte. Ausdrücke der Form $0 \cdot \infty$ und $\infty - \infty$ formt man in Quotienten um. Bei den Formen $1^{\infty}$, $0^{0}$ und $\infty^{0}$ verwendet man dazu die Identität $f^{g} = e^{\,g \ln f}$.
:::

## Taylor- und Maclaurin-Entwicklungen

Die Herleitungen der Taylorformel und der Entwicklungen elementarer Funktionen findest du im Kapitel [Differentialrechnung und Taylorentwicklung](/de/analisi-1/derivate/teoria).

:::formula{#formula-di-taylor-peano titolo="Taylorformel mit Peano-Restglied"}
$$
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + o\bigl( (x - x_0)^n \bigr) \qquad (x \to x_0)
$$
Die Formel gilt, wenn $f$ an der Entwicklungsstelle mindestens $n$ Ableitungen besitzt. Diese Stelle sei $x_0$. Für $x_0 = 0$ spricht man von der Maclaurin-Formel. Das Restglied ist gegenüber der letzten angegebenen Potenz vernachlässigbar. Diese Form eignet sich zur Grenzwertberechnung.
:::

:::formula{#resto-di-lagrange titolo="Lagrange-Restglied und Fehlerabschätzung"}
$$
\begin{gathered}
f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k + \frac{f^{(n+1)}(c)}{(n+1)!}\,(x - x_0)^{n+1}, \\[8pt]
\bigl| f(x) - T_n(x) \bigr| \leq \frac{K}{(n+1)!}\,|x - x_0|^{n+1}
\end{gathered}
$$
Die Formel setzt voraus, dass $f$ mindestens $n + 1$ Ableitungen auf einem Intervall $I$ besitzt, das $x_0$ und $x$ enthält. Dabei liegt $c$ strikt zwischen $x_0$ und $x$ und $T_n$ ist das Taylorpolynom der Ordnung $n$. Für die Abschätzung in der zweiten Zeile muss $|f^{(n+1)}| \leq K$ auf $I$ gelten.
:::

:::formula{#mclaurin-esponenziale-seno-coseno titolo="Maclaurin-Entwicklungen von Exponentialfunktion, Sinus und Kosinus"}
$$
\begin{aligned}
e^{x} &= 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots + \frac{x^n}{n!} + o(x^n), \\[6pt]
\sin x &= x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots + \frac{(-1)^n x^{2n+1}}{(2n+1)!} + o(x^{2n+2}), \\[6pt]
\cos x &= 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots + \frac{(-1)^n x^{2n}}{(2n)!} + o(x^{2n+1})
\end{aligned}
$$
Die Entwicklungen gelten für $x \to 0$ und jedes $n \in \mathbb{N}$. Beim Sinus treten *nur* ungerade Potenzen auf, beim Kosinus nur gerade. Daher kann man das Restglied mit einer um eins höheren Ordnung als der des letzten angegebenen Terms schreiben.
:::

:::formula{#mclaurin-iperboliche titolo="Maclaurin-Entwicklungen von Sinus und Kosinus hyperbolicus"}
$$
\begin{aligned}
\sinh x &= x + \frac{x^3}{6} + \frac{x^5}{120} + \cdots + \frac{x^{2n+1}}{(2n+1)!} + o(x^{2n+2}), \\[6pt]
\cosh x &= 1 + \frac{x^2}{2} + \frac{x^4}{24} + \cdots + \frac{x^{2n}}{(2n)!} + o(x^{2n+1})
\end{aligned}
$$
Die Entwicklungen gelten für $x \to 0$ und jedes $n \in \mathbb{N}$. Die Beträge der Koeffizienten sind dieselben wie bei Sinus und Kosinus, alle Vorzeichen sind positiv.
:::

:::formula{#mclaurin-logaritmo-e-geometrica titolo="Maclaurin-Entwicklungen des Logarithmus und der geometrischen Reihe"}
$$
\begin{aligned}
\ln(1 + x) &= x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots + \frac{(-1)^{n+1} x^n}{n} + o(x^n), \\[6pt]
\frac{1}{1 - x} &= 1 + x + x^2 + \cdots + x^n + o(x^n), \\[6pt]
\frac{1}{1 + x} &= 1 - x + x^2 - \cdots + (-1)^n x^n + o(x^n)
\end{aligned}
$$
Die Entwicklungen gelten für $x \to 0$ und $n \geq 1$. Setzt man $-x$ anstelle von $x$ ein, erhält man $\ln(1 - x) = -x - \dfrac{x^2}{2} - \cdots - \dfrac{x^n}{n} + o(x^n)$.
:::

:::formula{#mclaurin-potenza-binomiale titolo="Maclaurin-Entwicklung einer Binomialpotenz"}
$$
\begin{gathered}
(1 + x)^{\alpha} = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2}\, x^2 + \cdots + \binom{\alpha}{n} x^n + o(x^n), \\[8pt]
\binom{\alpha}{n} = \frac{\alpha(\alpha - 1) \cdots (\alpha - n + 1)}{n!}, \\[8pt]
\sqrt{1 + x} = 1 + \frac{x}{2} - \frac{x^2}{8} + o(x^2), \qquad
\frac{1}{\sqrt{1 + x}} = 1 - \frac{x}{2} + \frac{3x^2}{8} + o(x^2)
\end{gathered}
$$
Die Formeln gelten für $x \to 0$ und jedes $\alpha \in \mathbb{R}$. Der verallgemeinerte Binomialkoeffizient $\dbinom{\alpha}{n}$ stimmt für $\alpha \in \mathbb{N}$ mit dem gewöhnlichen Binomialkoeffizienten überein.
:::

:::formula{#mclaurin-arcotangente-tangente-arcoseno titolo="Maclaurin-Entwicklungen von Arkustangens, Tangens und Arkussinus"}
$$
\begin{aligned}
\arctan x &= x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots + \frac{(-1)^n x^{2n+1}}{2n+1} + o(x^{2n+2}), \\[6pt]
\tan x &= x + \frac{x^3}{3} + \frac{2x^5}{15} + o(x^6), \\[6pt]
\arcsin x &= x + \frac{x^3}{6} + \frac{3x^5}{40} + o(x^6)
\end{aligned}
$$
Die Entwicklungen gelten für $x \to 0$. Alle drei Funktionen sind ungerade, daher enthalten ihre Entwicklungen nur ungerade Potenzen.
:::

:::formula{#algebra-degli-o-piccolo titolo="Rechenregeln für das kleine Landau-Symbol o"}
$$
\begin{gathered}
o(x^n) \pm o(x^n) = o(x^n), \qquad c \cdot o(x^n) = o(x^n), \\[6pt]
x^m \cdot o(x^n) = o(x^{m+n}), \qquad o(x^m) \cdot o(x^n) = o(x^{m+n}), \\[6pt]
\frac{o(x^n)}{x^m} = o(x^{n-m}) \ \ (m \leq n), \qquad o(x^m) = o(x^n) \ \ (m > n)
\end{gathered}
$$
Die Regeln gelten für $x \to 0$, positive ganze Zahlen $m, n$ und eine Konstante $c \neq 0$. Man liest sie von links nach rechts. Mit der letzten Regel lässt sich die Ordnung des Restglieds an die niedrigere Ordnung der anderen Terme anpassen. Aus demselben Grund ist jede Potenz $x^m$ mit $m > n$ ein Term der Form $o(x^n)$.
:::

:::formula{#sviluppi-composti-e-centrati titolo="Entwicklungen verketteter Funktionen und Entwicklung um einen beliebigen Punkt"}
$$
\begin{gathered}
f(t) = T_n(t) + o(t^n), \quad g(x) \to 0 \implies f(g(x)) = T_n(g(x)) + o\bigl( g(x)^n \bigr), \\[8pt]
\ln x = (x - 1) - \frac{(x - 1)^2}{2} + o\bigl( (x - 1)^2 \bigr) \quad (x \to 1), \\[8pt]
e^{x} = e^{x_0} \sum_{k=0}^{n} \frac{(x - x_0)^k}{k!} + o\bigl( (x - x_0)^n \bigr) \quad (x \to x_0)
\end{gathered}
$$
In der ersten Zeile gilt $t \to 0$ und $x \to x_0$. Ist außerdem $x_0 = 0$ und gilt $g(x) \sim c\,x^{k}$ für $x \to 0$ mit $c \neq 0$, so ist das Restglied $o\bigl( g(x)^n \bigr)$ auch $o(x^{kn})$. Entwicklungen um $x_0 \neq 0$ erhält man aus Maclaurin-Entwicklungen durch die Substitution $t = x - x_0$.
:::

## Kurvendiskussion

Die Kriterien für Maxima, Minima, Konvexität und Wendepunkte findest du im Kapitel [Kurvendiskussion](/de/analisi-1/studio-di-funzione/teoria).

:::formula{#criterio-della-derivata-prima titolo="Kriterium der ersten Ableitung"}
$$
\begin{gathered}
f' > 0 \ \text{links}, \ \ f' < 0 \ \text{rechts von } x_0 \implies x_0 \ \text{ist eine lokale Maximumstelle}, \\[6pt]
f' < 0 \ \text{links}, \ \ f' > 0 \ \text{rechts von } x_0 \implies x_0 \ \text{ist eine lokale Minimumstelle}
\end{gathered}
$$
Das Kriterium gilt, wenn $f$ in $x_0$ stetig und in einer Umgebung von $x_0$ differenzierbar ist, allenfalls mit Ausnahme von $x_0$ selbst. Die Differenzierbarkeit in $x_0$ ist somit nicht erforderlich. Das Kriterium erfasst auch Knicke und Spitzen. Hat $f'$ auf beiden Seiten dasselbe von null verschiedene Vorzeichen, so ist $x_0$ weder Maximum- noch Minimumstelle.
:::

:::formula{#criterio-della-derivata-seconda titolo="Kriterium der zweiten Ableitung"}
$$
\begin{gathered}
f'(x_0) = 0, \ \ f''(x_0) > 0 \implies x_0 \ \text{ist eine lokale Minimumstelle}, \\[6pt]
f'(x_0) = 0, \ \ f''(x_0) < 0 \implies x_0 \ \text{ist eine lokale Maximumstelle}
\end{gathered}
$$
Das Kriterium gilt, wenn $f$ in $x_0$ zweimal differenzierbar ist. Für $f''(x_0) = 0$ liefert es keine Entscheidung. Die Funktionen $x^4$, $-x^4$ und $x^3$ haben an der Stelle $0$ ein Minimum, ein Maximum bzw. einen Wendepunkt.
:::

:::formula{#criterio-delle-derivate-successive titolo="Kriterium der höheren Ableitungen"}
$$
f'(x_0) = f''(x_0) = \cdots = f^{(n-1)}(x_0) = 0, \qquad f^{(n)}(x_0) \neq 0
$$
Das Kriterium setzt voraus, dass $f$ mindestens $n$ Ableitungen an der Stelle $x_0$ besitzt, wobei $n \geq 2$ gilt. Ist $n$ gerade, so liegt in $x_0$ für $f^{(n)}(x_0) > 0$ ein lokales Minimum und für $f^{(n)}(x_0) < 0$ ein lokales Maximum vor. Ist $n$ ungerade, so liegt in $x_0$ ein Wendepunkt mit waagerechter Tangente vor.
:::

:::formula{#massimo-e-minimo-assoluto titolo="Globales Maximum und Minimum auf einem abgeschlossenen Intervall"}
$$
\begin{gathered}
\max_{[a, b]} f = \max \bigl\{ f(a),\ f(b),\ f(x_1), \dots, f(x_k) \bigr\}, \\[6pt]
\min_{[a, b]} f = \min \bigl\{ f(a),\ f(b),\ f(x_1), \dots, f(x_k) \bigr\}
\end{gathered}
$$
Die Regel gilt für eine stetige Funktion $f$ auf $[a, b]$. Die Liste $x_1, \dots, x_k$ umfasst alle stationären Stellen im Inneren sowie alle inneren Stellen, an denen die Funktion nicht differenzierbar ist. Der Satz von Weierstraß garantiert die Existenz von Maximum und Minimum. Ist der Definitionsbereich nicht abgeschlossen oder unbeschränkt, untersucht man zusätzlich die Grenzwerte an seinen Rändern.
:::

:::formula{#convessita-e-derivata-seconda titolo="Konvexität und zweite Ableitung"}
$$
\begin{gathered}
f\bigl( (1 - t)\,x_1 + t\,x_2 \bigr) \leq (1 - t)\,f(x_1) + t\,f(x_2), \\[6pt]
f'' \geq 0 \ \text{auf } I \iff f \ \text{konvex auf } I, \qquad f'' \leq 0 \ \text{auf } I \iff f \ \text{konkav auf } I, \\[6pt]
f \ \text{konvex auf } I \iff f(x) \geq f(x_0) + f'(x_0)\,(x - x_0)
\end{gathered}
$$
Gilt die Ungleichung in der ersten Zeile für alle $x_1, x_2 \in I$ und alle $t \in [0, 1]$, so ist die Funktion definitionsgemäß auf dem Intervall $I$ konvex. Die zweite gilt für eine zweimal differenzierbare Funktion $f$ auf $I$. Gilt $f'' > 0$ im Inneren des Intervalls, so ist die Funktion streng konvex. Die dritte Zeile gilt für eine differenzierbare Funktion $f$ auf $I$. Die Ungleichung muss für alle $x, x_0 \in I$ gelten. Sie besagt, dass der Graph einer konvexen Funktion auf oder oberhalb jeder seiner Tangenten liegt.
:::

:::formula{#punti-di-flesso titolo="Wendepunkte"}
$$
x_0 \ \text{Wendestelle}, \ \ f \ \text{zweimal differenzierbar in } x_0 \implies f''(x_0) = 0
$$
Als Kandidaten kommen die Nullstellen von $f''$ und alle Stellen infrage, an denen $f''$ nicht existiert. Ist $f$ dort stetig und hat der Graph eine Tangente, so liegt ein Wendepunkt vor, wenn $f''$ das Vorzeichen wechselt. Die Wendetangente hat die Gleichung $y = f(x_0) + f'(x_0)(x - x_0)$ und der Graph kreuzt sie.
:::

## Grundintegrale

Die Herleitungen der elementaren Stammfunktionen findest du im Kapitel [Integralrechnung](/de/analisi-1/integrali/teoria).

:::formula{#primitiva-e-linearita titolo="Stammfunktion und Linearität"}
$$
\begin{gathered}
\int f(x)\, dx = F(x) + c \iff F'(x) = f(x), \\[8pt]
\int \bigl( \alpha f(x) + \beta g(x) \bigr)\, dx = \alpha \int f(x)\, dx + \beta \int g(x)\, dx
\end{gathered}
$$
Die Regeln gelten auf einem Intervall $I$ mit $\alpha, \beta \in \mathbb{R}$ und einer beliebigen Konstanten $c \in \mathbb{R}$, da sich zwei Stammfunktionen derselben Funktion auf einem Intervall nur um eine Konstante unterscheiden. Jede auf einem Intervall stetige Funktion besitzt dort eine Stammfunktion.
:::

:::formula{#integrali-elementari titolo="Elementare Integrale"}
$$
\begin{gathered}
\int x^{\alpha}\, dx = \frac{x^{\alpha + 1}}{\alpha + 1} + c \ \ (\alpha \neq -1), \qquad
\int \frac{1}{x}\, dx = \ln |x| + c, \\[8pt]
\int e^{x}\, dx = e^{x} + c, \qquad
\int a^{x}\, dx = \frac{a^{x}}{\ln a} + c \ \ (a > 0,\ a \neq 1), \\[8pt]
\int \sin x\, dx = -\cos x + c, \qquad
\int \cos x\, dx = \sin x + c
\end{gathered}
$$
Jede Formel gilt auf jedem Intervall im Definitionsbereich des Integranden. Bei $\dfrac{1}{x}$ sind die maximalen Intervalle $(-\infty, 0)$ und $(0, +\infty)$. Häufige Anwendungen der ersten Formel sind $\displaystyle\int \sqrt{x}\, dx = \frac{2}{3}\, x^{\frac{3}{2}} + c$ und $\displaystyle\int \frac{1}{x^2}\, dx = -\frac{1}{x} + c$.
:::

:::formula{#integrali-elementari-goniometrici titolo="Elementare Integrale von Winkel- und Hyperbelfunktionen"}
$$
\begin{gathered}
\int \frac{1}{\cos^2 x}\, dx = \tan x + c, \qquad
\int \frac{1}{\sin^2 x}\, dx = -\frac{\cos x}{\sin x} + c, \\[8pt]
\int \frac{1}{1 + x^2}\, dx = \arctan x + c, \qquad
\int \frac{1}{\sqrt{1 - x^2}}\, dx = \arcsin x + c, \\[8pt]
\int \sinh x\, dx = \cosh x + c, \qquad
\int \cosh x\, dx = \sinh x + c
\end{gathered}
$$
Die Formeln gelten auf Intervallen, auf denen der Integrand definiert ist. In der ersten Formel muss $\cos x \neq 0$ gelten, in der zweiten $\sin x \neq 0$ und in der vierten $-1 < x < 1$.
:::

:::formula{#integrali-con-argomento-lineare titolo="Integrale mit linearem Argument"}
$$
\begin{gathered}
\int f(ax + b)\, dx = \frac{1}{a}\, F(ax + b) + c, \\[8pt]
\int \frac{dx}{ax + b} = \frac{1}{a} \ln |ax + b| + c, \qquad
\int e^{ax}\, dx = \frac{e^{ax}}{a} + c, \\[8pt]
\int \sin(ax)\, dx = -\frac{\cos(ax)}{a} + c, \qquad
\int \cos(ax)\, dx = \frac{\sin(ax)}{a} + c
\end{gathered}
$$
Die Formeln gelten für $a \neq 0$, wobei $F$ eine Stammfunktion von $f$ ist. Sie folgen aus der Substitution $t = ax + b$.
:::

:::formula{#quasi-immediati-potenza-logaritmo-esponenziale titolo="Integration mit der Kettenregel bei Potenzen, Logarithmen und Exponentialfunktionen"}
$$
\begin{gathered}
\int f'(x)\, [f(x)]^{\alpha}\, dx = \frac{[f(x)]^{\alpha + 1}}{\alpha + 1} + c \ \ (\alpha \neq -1), \\[8pt]
\int \frac{f'(x)}{f(x)}\, dx = \ln |f(x)| + c, \qquad
\int f'(x)\, e^{f(x)}\, dx = e^{f(x)} + c, \\[8pt]
\int \frac{f'(x)}{\sqrt{f(x)}}\, dx = 2\sqrt{f(x)} + c
\end{gathered}
$$
Die Formeln gelten für stetig differenzierbares $f$ auf Intervallen, auf denen der Integrand definiert ist. Der Integrand enthält die Ableitung der inneren Funktion, gegebenenfalls bis auf einen konstanten Faktor, wie im Beispiel $\displaystyle\int x\, e^{x^2}\, dx = \frac{1}{2}\, e^{x^2} + c$.
:::

:::formula{#quasi-immediati-goniometrici titolo="Integration mit der Kettenregel bei Winkelfunktionen und ihren Umkehrfunktionen"}
$$
\begin{gathered}
\int f'(x) \cos f(x)\, dx = \sin f(x) + c, \qquad
\int f'(x) \sin f(x)\, dx = -\cos f(x) + c, \\[8pt]
\int \frac{f'(x)}{\cos^2 f(x)}\, dx = \tan f(x) + c, \qquad
\int \frac{f'(x)}{1 + [f(x)]^2}\, dx = \arctan f(x) + c, \\[8pt]
\int \frac{f'(x)}{\sqrt{1 - [f(x)]^2}}\, dx = \arcsin f(x) + c
\end{gathered}
$$
Die Formeln gelten für stetig differenzierbares $f$ auf Intervallen, auf denen der Integrand definiert ist. Ein Beispiel ist $\displaystyle\int \frac{e^{x}}{1 + e^{2x}}\, dx = \arctan e^{x} + c$.
:::

:::formula{#integrali-con-una-costante-positiva titolo="Integrale mit einer positiven Konstanten a"}
$$
\begin{gathered}
\int \frac{dx}{a^2 + x^2} = \frac{1}{a} \arctan \frac{x}{a} + c, \qquad
\int \frac{dx}{\sqrt{a^2 - x^2}} = \arcsin \frac{x}{a} + c, \\[8pt]
\int \frac{dx}{x^2 - a^2} = \frac{1}{2a} \ln \left| \frac{x - a}{x + a} \right| + c, \qquad
\int \frac{dx}{\sqrt{x^2 + k}} = \ln \left| x + \sqrt{x^2 + k} \right| + c
\end{gathered}
$$
Die ersten drei Formeln gelten für $a > 0$. Die zweite setzt zusätzlich $|x| < a$ voraus, die dritte $x \neq \pm a$. Die letzte gilt für $k \neq 0$ auf den Intervallen, auf denen $x^2 + k > 0$ gilt.
:::

:::formula{#altre-primitive titolo="Weitere häufig verwendete Stammfunktionen"}
$$
\begin{gathered}
\int \tan x\, dx = -\ln |\cos x| + c, \qquad
\int \ln x\, dx = x \ln x - x + c, \\[8pt]
\int \sin^2 x\, dx = \frac{x - \sin x \cos x}{2} + c, \qquad
\int \cos^2 x\, dx = \frac{x + \sin x \cos x}{2} + c, \\[8pt]
\int \arctan x\, dx = x \arctan x - \frac{1}{2} \ln (1 + x^2) + c, \\[8pt]
\int \sqrt{1 - x^2}\, dx = \frac{\arcsin x + x\sqrt{1 - x^2}}{2} + c
\end{gathered}
$$
Die Formeln gelten auf Intervallen, auf denen der Integrand definiert ist. In der ersten Formel muss $\cos x \neq 0$ gelten, in der zweiten $x > 0$ und in der letzten $-1 \leq x \leq 1$. Man erhält sie durch partielle Integration, Substitution oder Linearisierung.
:::

:::attenzione
Das Integral eines Produkts ist im Allgemeinen verschieden vom Produkt der Integrale. So gilt $\displaystyle\int x \cdot x\, dx = \frac{x^3}{3} + c$, während das Produkt der Stammfunktionen $\dfrac{x^2}{2} \cdot \dfrac{x^2}{2} = \dfrac{x^4}{4}$ die Ableitung $x^3$ hat. Bei Produkten verwendet man partielle Integration oder Substitution.
:::

## Integrationsmethoden

Beweise und Anwendungsbeispiele zu den Verfahren findest du im Kapitel [Integralrechnung](/de/analisi-1/integrali/teoria).

:::formula{#integrazione-per-parti titolo="Partielle Integration"}
$$
\begin{gathered}
\int f(x)\, g'(x)\, dx = f(x)\, g(x) - \int f'(x)\, g(x)\, dx, \\[8pt]
\int_a^b f(x)\, g'(x)\, dx = \bigl[ f(x)\, g(x) \bigr]_a^b - \int_a^b f'(x)\, g(x)\, dx
\end{gathered}
$$
Die Formel gilt, wenn $f$ und $g$ auf einem Intervall stetig differenzierbar sind. Bei Produkten eines Polynoms mit $e^{x}$, $\sin x$ oder $\cos x$ wählt man als Faktor $f$ das Polynom. Bei $\ln x$ und $\arctan x$ wählt man $f(x) = \ln x$ bzw. $f(x) = \arctan x$ und jeweils $g'(x) = 1$.
:::

:::formula{#esponenziale-per-seno-e-coseno titolo="Produkte der Exponentialfunktion mit Sinus und Kosinus"}
$$
\begin{gathered}
\int e^{ax} \sin(bx)\, dx = \frac{e^{ax} \bigl( a \sin(bx) - b \cos(bx) \bigr)}{a^2 + b^2} + c, \\[8pt]
\int e^{ax} \cos(bx)\, dx = \frac{e^{ax} \bigl( a \cos(bx) + b \sin(bx) \bigr)}{a^2 + b^2} + c
\end{gathered}
$$
Die Formeln gelten für $a, b \in \mathbb{R}$, die nicht beide null sind. Man erhält sie durch zweimalige partielle Integration. Im zweiten Schritt tritt das ursprüngliche Integral erneut auf und man löst die entstandene Gleichung nach diesem Integral auf.
:::

:::formula{#integrazione-per-sostituzione titolo="Integration durch Substitution"}
$$
\begin{gathered}
\int f(g(x))\, g'(x)\, dx = F(g(x)) + c \qquad \bigl( t = g(x), \ dt = g'(x)\, dx \bigr), \\[8pt]
\int f(x)\, dx = \int f(\varphi(t))\, \varphi'(t)\, dt \qquad \bigl( x = \varphi(t), \ dx = \varphi'(t)\, dt \bigr), \\[8pt]
\int_a^b f(g(x))\, g'(x)\, dx = \int_{g(a)}^{g(b)} f(t)\, dt
\end{gathered}
$$
Die Regeln gelten für eine stetige Funktion $f$ mit Stammfunktion $F$ und stetig differenzierbare Funktionen $g$ und $\varphi$. Bei der inversen Substitution ist $\varphi$ umkehrbar. Nach Berechnung der Stammfunktion in $t$ kehrt man zur Variablen $x$ zurück, indem man $t = \varphi^{-1}(x)$ setzt. Bei einem bestimmten Integral transformiert man die Grenzen mit der Substitution und rechnet in der Variablen $t$ zu Ende.
:::

:::formula{#sostituzioni-tipiche titolo="Typische Substitutionen"}
$$
\begin{array}{ll}
\text{Funktion von } e^{x} & t = e^{x}, \quad dx = \dfrac{dt}{t} \\[12pt]
\ln x \text{ mit dem Faktor } \dfrac{1}{x} & t = \ln x, \quad dt = \dfrac{dx}{x} \\[12pt]
\sqrt[n]{ax + b} & t = \sqrt[n]{ax + b}, \quad dx = \dfrac{n\,t^{n-1}}{a}\, dt \\[12pt]
\sqrt{a^2 - x^2} & x = a \sin t, \quad dx = a \cos t\, dt \\[8pt]
\text{rational in } \sin x, \ \cos x & t = \tan \dfrac{x}{2}, \quad dx = \dfrac{2}{1 + t^2}\, dt
\end{array}
$$
In der dritten Zeile gilt $a \neq 0$. In der vierten gilt $a > 0$ und $t \in \left[ -\dfrac{\pi}{2}, \dfrac{\pi}{2} \right]$, sodass $\sqrt{a^2 - x^2} = a \cos t$ ist. In der letzten Zeile gilt $x \in (-\pi, \pi)$. Sinus und Kosinus drückt man dort mithilfe der Parametrisierung durch den Tangens des halben Winkels aus.
:::

:::formula{#decomposizione-in-fratti-semplici titolo="Partialbruchzerlegung"}
$$
\begin{array}{ll}
\text{Faktor von } Q(x) & \text{Summanden der Partialbruchzerlegung} \\
\hline
x - x_0 & \dfrac{A}{x - x_0} \\[12pt]
(x - x_0)^m & \dfrac{A_1}{x - x_0} + \dfrac{A_2}{(x - x_0)^2} + \cdots + \dfrac{A_m}{(x - x_0)^m} \\[12pt]
x^2 + px + q, \ \ p^2 - 4q < 0 & \dfrac{Ax + B}{x^2 + px + q}
\end{array}
$$
Das Verfahren gilt für $\dfrac{P(x)}{Q(x)}$, wenn der Grad von $P$ kleiner als der von $Q$ ist. Andernfalls führt man zunächst die Polynomdivision mit Rest durch, also $\dfrac{P}{Q} = S + \dfrac{R}{Q}$. Die Konstanten bestimmt man durch Koeffizientenvergleich oder durch Einsetzen der Nullstellen von $Q$.
:::

:::formula{#integrali-dei-fratti-semplici titolo="Integrale der Partialbrüche"}
$$
\begin{gathered}
\int \frac{A}{x - x_0}\, dx = A \ln |x - x_0| + c, \qquad
\int \frac{A}{(x - x_0)^k}\, dx = -\frac{A}{(k - 1)(x - x_0)^{k-1}} + c \ \ (k \geq 2), \\[8pt]
\int \frac{Ax + B}{x^2 + px + q}\, dx = \frac{A}{2} \ln (x^2 + px + q) + \left( B - \frac{Ap}{2} \right) \int \frac{dx}{x^2 + px + q}
\end{gathered}
$$
Die dritte Formel gilt für $p^2 - 4q < 0$. Sie folgt aus der Zerlegung $Ax + B = \dfrac{A}{2}(2x + p) + B - \dfrac{Ap}{2}$, bei der der erste Summand die Ableitung des Nenners enthält.
:::

:::formula{#integrale-del-reciproco-di-un-trinomio titolo="Integral des Kehrwerts eines quadratischen Trinoms"}
$$
\int \frac{dx}{x^2 + px + q} =
\begin{cases}
\dfrac{2}{\sqrt{-\Delta}} \arctan \dfrac{2x + p}{\sqrt{-\Delta}} + c & \text{falls } \Delta < 0 \\[14pt]
-\dfrac{2}{2x + p} + c & \text{falls } \Delta = 0 \\[14pt]
\dfrac{1}{\sqrt{\Delta}} \ln \left| \dfrac{2x + p - \sqrt{\Delta}}{2x + p + \sqrt{\Delta}} \right| + c & \text{falls } \Delta > 0
\end{cases}
$$
Dabei ist $\Delta = p^2 - 4q$. Im Fall $\Delta < 0$ ergänzt man zum Quadrat und erhält $x^2 + px + q = \left( x + \dfrac{p}{2} \right)^2 + \dfrac{-\Delta}{4}$. Im Fall $\Delta > 0$ verwendet man die Partialbruchzerlegung.
:::

## Bestimmtes Integral und Flächeninhalte

Den Hauptsatz und die Eigenschaften des Integrals findest du im Kapitel [Integralrechnung](/de/analisi-1/integrali/teoria).

:::formula{#proprieta-dell-integrale-definito titolo="Eigenschaften des bestimmten Integrals"}
$$
\begin{gathered}
\int_a^b \bigl( \alpha f + \beta g \bigr)\, dx = \alpha \int_a^b f\, dx + \beta \int_a^b g\, dx, \qquad
\int_a^b f\, dx = \int_a^c f\, dx + \int_c^b f\, dx, \\[8pt]
\int_b^a f\, dx = -\int_a^b f\, dx, \qquad
f \leq g \implies \int_a^b f\, dx \leq \int_a^b g\, dx, \qquad
\left| \int_a^b f\, dx \right| \leq \int_a^b |f|\, dx
\end{gathered}
$$
Die Regeln gelten für integrierbare Funktionen $f$ und $g$ mit $\alpha, \beta \in \mathbb{R}$. Die Monotonie und die Betragsungleichung setzen $a < b$ voraus. Die Additivität nutzt man bei stückweise definierten Funktionen und bei Betragsfunktionen.
:::

:::formula{#integrali-di-funzioni-simmetriche titolo="Integrale gerader, ungerader und periodischer Funktionen"}
$$
\begin{gathered}
\int_{-a}^{a} f(x)\, dx = 0 \ \ (f \text{ ungerade}), \qquad
\int_{-a}^{a} f(x)\, dx = 2 \int_0^{a} f(x)\, dx \ \ (f \text{ gerade}), \\[8pt]
\int_{c}^{c + T} f(x)\, dx = \int_0^{T} f(x)\, dx \ \ (f \text{ periodisch mit der Periode } T)
\end{gathered}
$$
Die ersten beiden Formeln gelten für eine integrierbare Funktion $f$ auf $[-a, a]$ mit $a > 0$, die dritte für eine über eine Periode integrierbare Funktion $f$ und jedes $c \in \mathbb{R}$.
:::

:::formula{#teorema-della-media-integrale titolo="Mittelwertsatz der Integralrechnung"}
$$
\frac{1}{b - a} \int_a^b f(x)\, dx = f(c) \quad \text{für ein } c \in [a, b]
$$
Der Satz gilt für eine stetige Funktion $f$ auf $[a, b]$ mit $a < b$. Die linke Seite ist der Mittelwert von $f$ auf $[a, b]$.
:::

:::formula{#teorema-fondamentale-del-calcolo titolo="Hauptsatz der Differential- und Integralrechnung"}
$$
F(x) = \int_a^x f(t)\, dt \implies F'(x) = f(x), \qquad
\int_a^b f(x)\, dx = G(b) - G(a) = \bigl[ G(x) \bigr]_a^b
$$
Die Formeln gelten für eine stetige Funktion $f$ auf $[a, b]$. In der zweiten Formel ist $G$ eine beliebige Stammfunktion von $f$. Die Integralfunktion $F$ ist daher eine Stammfunktion von $f$ mit $F(a) = 0$.
:::

:::formula{#derivata-di-una-funzione-integrale titolo="Ableitung einer Integralfunktion mit variablen Grenzen"}
$$
\frac{d}{dx} \int_{\alpha(x)}^{\beta(x)} f(t)\, dt = f(\beta(x))\, \beta'(x) - f(\alpha(x))\, \alpha'(x)
$$
Die Formel setzt voraus, dass $\alpha$ und $\beta$ differenzierbar sind und $f$ auf einem Intervall stetig ist, das die Werte von $\alpha$ und $\beta$ enthält. Ein Beispiel ist $\dfrac{d}{dx} \displaystyle\int_0^{x^3} \cos(t^2)\, dt = 3x^2 \cos(x^6)$.
:::

:::formula{#area-tra-due-curve titolo="Flächeninhalt zwischen zwei Kurven"}
$$
\mathcal{A} = \int_a^b \bigl( f(x) - g(x) \bigr)\, dx, \qquad
\mathcal{A} = \int_a^b |f(x)|\, dx
$$
Die erste Formel gibt den Flächeninhalt zwischen den Graphen von $f$ und $g$ an. Sie gilt für stetige Funktionen $f$ und $g$ auf $[a, b]$ mit $f(x) \geq g(x)$. Die zweite Formel gibt den Flächeninhalt zwischen dem Graphen von $f$ und der $x$-Achse an. Schneiden sich die Graphen, so zerlegt man das Intervall an den Stellen mit $f(x) = g(x)$. Auf jedem Teilintervall integriert man die Differenz aus der größeren und der kleineren Funktion.
:::

## Uneigentliche Integrale

Die Definitionen und Konvergenzkriterien findest du im Kapitel [Uneigentliche Integrale](/de/analisi-1/integrali-impropri/teoria).

:::formula{#definizione-di-integrale-improprio titolo="Definition des uneigentlichen Integrals"}
$$
\begin{gathered}
\int_a^{+\infty} f(x)\, dx = \lim_{t \to +\infty} \int_a^{t} f(x)\, dx, \qquad
\int_a^{b} f(x)\, dx = \lim_{t \to a^{+}} \int_t^{b} f(x)\, dx, \\[8pt]
\int_{-\infty}^{+\infty} f(x)\, dx = \int_{-\infty}^{c} f(x)\, dx + \int_{c}^{+\infty} f(x)\, dx
\end{gathered}
$$
Die erste Formel gilt für eine Funktion $f$, die auf jedem Intervall $[a, t]$ integrierbar ist. Die zweite gilt für eine Funktion $f$, die in der Nähe von $a$ unbeschränkt und auf jedem Intervall $[t, b]$ mit $a < t < b$ integrierbar ist. Bei einem endlichen Grenzwert konvergiert das Integral. Ist der Grenzwert unendlich, divergiert es bestimmt. Existiert der Grenzwert auch im erweiterten Sinn nicht, so divergiert es unbestimmt. Eine unendliche Grenze oder eine Stelle, in deren Nähe $f$ unbeschränkt ist, heißt **kritische Stelle** des Integrals. Bei mehreren kritischen Stellen zerlegt man das Integral in Teilintegrale mit je einer kritischen Stelle. Es konvergiert genau dann, wenn *alle* Teilintegrale konvergieren. Das Konvergenzverhalten hängt nicht von $c$ ab.
:::

:::formula{#integrali-campione titolo="Vergleichsintegrale für Potenzfunktionen"}
$$
\int_1^{+\infty} \frac{dx}{x^{\alpha}} = \frac{1}{\alpha - 1} \ \ (\alpha > 1), \qquad
\int_0^{1} \frac{dx}{x^{\alpha}} = \frac{1}{1 - \alpha} \ \ (\alpha < 1)
$$
Das erste Integral konvergiert *genau dann*, wenn $\alpha > 1$ gilt, das zweite *genau dann*, wenn $\alpha < 1$ gilt. Andernfalls divergiert das jeweilige Integral gegen $+\infty$. Daher divergiert $\displaystyle\int_0^{+\infty} \frac{dx}{x^{\alpha}}$ für jedes $\alpha \in \mathbb{R}$.
:::

:::formula{#campioni-con-punto-critico-qualunque titolo="Vergleichsintegrale mit beliebiger kritischer Integrationsgrenze"}
$$
\begin{gathered}
\int_a^{b} \frac{dx}{(x - a)^{\alpha}} \ \ \text{und} \ \ \int_a^{b} \frac{dx}{(b - x)^{\alpha}} \ \ \text{konvergieren} \iff \alpha < 1, \\[8pt]
\int_c^{+\infty} \frac{dx}{x^{\alpha}} \ \ \text{konvergiert} \iff \alpha > 1
\end{gathered}
$$
Die Regeln gelten für $a < b$ und $c > 0$. Verschiebt man die vom kritischen Punkt entfernte Integrationsgrenze innerhalb des regulären Bereichs, bleibt das Konvergenzverhalten unverändert.
:::

:::formula{#campioni-con-esponenziale-e-logaritmo titolo="Vergleichsintegrale mit Exponentialfunktion und Logarithmus"}
$$
\begin{gathered}
\int_0^{+\infty} e^{-\lambda x}\, dx = \frac{1}{\lambda} \ \ (\lambda > 0), \qquad
\int_2^{+\infty} \frac{dx}{x\,(\ln x)^{\beta}} \ \ \text{konvergiert} \iff \beta > 1, \\[8pt]
\int_0^{\frac{1}{2}} \frac{dx}{x\,|\ln x|^{\beta}} \ \ \text{konvergiert} \iff \beta > 1
\end{gathered}
$$
Für $\lambda \leq 0$ divergiert das erste Integral. Die logarithmischen Vergleichsintegrale führt man durch die Substitution $u = \ln x$ auf Potenzintegrale zurück. Sie helfen, wenn der Vergleich mit Potenzfunktionen keine Entscheidung liefert.
:::

:::formula{#criterio-del-confronto-per-gli-integrali titolo="Vergleichskriterium für Integrale"}
$$
\begin{gathered}
0 \leq f(x) \leq g(x), \quad \int g \ \text{konvergiert} \implies \int f \ \text{konvergiert}, \\[8pt]
0 \leq f(x) \leq g(x), \quad \int f \ \text{divergiert} \implies \int g \ \text{divergiert}
\end{gathered}
$$
Die Ungleichungen müssen in der Nähe der kritischen Stelle gelten. Dabei seien $f$ und $g$ auf jedem abgeschlossenen, beschränkten Teilintervall ohne die kritische Stelle integrierbar. Das Integral einer nicht negativen Funktion konvergiert oder divergiert gegen $+\infty$.
:::

:::formula{#confronto-asintotico-per-gli-integrali titolo="Grenzwertvergleich für Integrale"}
$$
f(x) \sim g(x) \ \ (x \to c) \implies \int f \ \text{und} \int g \ \text{haben dasselbe Konvergenzverhalten}
$$
Das Kriterium gilt für Funktionen $f$ und $g$, die in der Nähe der endlichen oder unendlichen kritischen Stelle $c$ positiv sind. Als Vergleichsfunktion $g$ wählt man in der Praxis eine Funktion, die sich aus bekannten Grenzwerten oder Taylorentwicklungen ergibt. Allgemeiner unterscheidet man für $L = \displaystyle\lim_{x \to c} \frac{f(x)}{g(x)}$ die folgenden Fälle.

- Gilt $0 < L < +\infty$, so haben die Integrale von $f$ und $g$ dasselbe Konvergenzverhalten.
- Gilt $L = 0$ und konvergiert das Integral von $g$, so konvergiert auch das Integral von $f$.
- Gilt $L = +\infty$ und divergiert das Integral von $g$, so divergiert auch das Integral von $f$.
:::

:::formula{#ordine-di-infinitesimo-e-di-infinito titolo="Abkling- und Wachstumsordnung des Integranden"}
$$
f(x) \sim \frac{k}{x^{p}} \ \ (x \to +\infty), \qquad f(x) \sim \frac{k}{|x - x_0|^{p}} \ \ (x \to x_0)
$$
Vorausgesetzt werden eine positive Funktion $f$ sowie $k > 0$ und $p > 0$. Für $x \to +\infty$ konvergiert das Integral bei $p > 1$ und divergiert bei $p \leq 1$. An einer endlichen kritischen Stelle $x_0$ konvergiert das Integral bei $p < 1$ und divergiert bei $p \geq 1$.
:::

:::formula{#convergenza-assoluta-degli-integrali titolo="Absolute Konvergenz von Integralen"}
$$
\int_a^{+\infty} |f(x)|\, dx \ \text{konvergiert} \implies \int_a^{+\infty} f(x)\, dx \ \text{konvergiert}, \qquad
\left| \int_a^{+\infty} f(x)\, dx \right| \leq \int_a^{+\infty} |f(x)|\, dx
$$
Die Aussage gilt für eine Funktion $f$, die auf jedem abgeschlossenen und beschränkten Teilintervall von $[a, +\infty)$ integrierbar ist. Für endliche kritische Stellen gilt sie entsprechend. Man verwendet sie bei Integranden mit wechselndem Vorzeichen, zum Beispiel mit der Abschätzung $\left| \dfrac{\cos x}{x^2} \right| \leq \dfrac{1}{x^2}$ auf $[1, +\infty)$. Die Umkehrung ist falsch. So konvergiert $\displaystyle\int_1^{+\infty} \frac{\sin x}{x}\, dx$, während das Integral des Betrags divergiert.
:::

:::formula{#integrali-impropri-notevoli titolo="Wichtige uneigentliche Integrale"}
$$
\int_0^{+\infty} e^{-x}\, dx = 1, \qquad
\int_{-\infty}^{+\infty} e^{-x^2}\, dx = \sqrt{\pi}, \qquad
\int_0^{+\infty} \frac{\sin x}{x}\, dx = \frac{\pi}{2}
$$
Das dritte Integral konvergiert bedingt. An der Stelle $0$ strebt die Funktion $\dfrac{\sin x}{x}$ gegen $1$. Deshalb ist $0$ keine kritische Stelle.
:::

:::attenzione
Der Hauptsatz der Integralrechnung setzt hier Stetigkeit auf dem gesamten abgeschlossenen Integrationsintervall voraus. Die Funktion $\dfrac{1}{x^2}$ ist in $0$ nicht definiert und $-\dfrac{1}{x}$ ist nur auf Intervallen, die $0$ nicht enthalten, eine Stammfunktion. Daher kann man den Hauptsatz nicht unmittelbar auf $\displaystyle\int_{-1}^{1} \frac{dx}{x^2}$ anwenden. Die Rechnung $\left[ -\dfrac{1}{x} \right]_{-1}^{1} = -2$ ergäbe für eine positive Funktion einen negativen Wert. Die Stelle $0$ liegt im Inneren des Intervalls und ist kritisch. Man zerlegt das Integral daher in die beiden Integrale über $[-1, 0)$ und $(0, 1]$. Beide divergieren gegen $+\infty$, also divergiert auch das ursprüngliche Integral.
:::

## Zahlenreihen und Potenzreihen

Die Beweise der Kriterien und der Aussagen über Vergleichsreihen findest du im Kapitel [Zahlenreihen](/de/analisi-1/serie/teoria).

:::formula{#somme-parziali-e-condizione-necessaria titolo="Partialsummen und notwendige Bedingung"}
$$
s_N = \sum_{n=1}^{N} a_n, \qquad \sum_{n=1}^{\infty} a_n = \lim_{N \to +\infty} s_N, \qquad
\sum_{n=1}^{\infty} a_n \ \text{konvergiert} \implies \lim_{n \to +\infty} a_n = 0
$$
Die Reihe konvergiert, wenn die Folge ihrer Partialsummen einen endlichen Grenzwert hat. Bei einem unendlichen Grenzwert divergiert sie bestimmt. Existiert kein Grenzwert im erweiterten Sinn, divergiert sie unbestimmt. Die Bedingung $a_n \to 0$ ist *notwendig*, aber nicht hinreichend, wie die harmonische Reihe zeigt. Ändert man endlich viele Glieder, bleibt das Konvergenzverhalten gleich.
:::

:::formula{#serie-geometrica titolo="Geometrische Reihe"}
$$
\sum_{n=0}^{\infty} q^{n} = \frac{1}{1 - q}, \qquad \sum_{n=n_0}^{\infty} q^{n} = \frac{q^{n_0}}{1 - q} \qquad (|q| < 1)
$$
Die Reihe konvergiert *genau dann*, wenn $|q| < 1$ gilt. Sie divergiert gegen $+\infty$ für $q \geq 1$ und divergiert unbestimmt für $q \leq -1$. Die Summe erhält man, indem man das erste Glied durch $1 - q$ teilt.
:::

:::formula{#serie-telescopica titolo="Teleskopreihe und Reihe von Mengoli"}
$$
\sum_{n=1}^{\infty} (b_n - b_{n+1}) = b_1 - \lim_{n \to +\infty} b_n, \qquad
\sum_{n=1}^{\infty} \frac{1}{n(n+1)} = \sum_{n=1}^{\infty} \left( \frac{1}{n} - \frac{1}{n+1} \right) = 1
$$
Die Teleskopreihe konvergiert *genau dann*, wenn die Folge $(b_n)$ konvergiert. In diesem Fall gilt die erste Formel. Die Darstellung $a_n = b_n - b_{n+1}$ erhält man meist durch Partialbruchzerlegung.
:::

:::formula{#serie-armonica-generalizzata titolo="Verallgemeinerte harmonische Reihe"}
$$
\begin{gathered}
\sum_{n=1}^{\infty} \frac{1}{n^{\alpha}} \ \ \text{konvergiert} \iff \alpha > 1, \\[8pt]
\sum_{n=2}^{\infty} \frac{1}{n^{\alpha} (\ln n)^{\beta}} \ \ \text{konvergiert} \iff \alpha > 1 \ \ \text{oder} \ \ \alpha = 1, \ \beta > 1
\end{gathered}
$$
Die Aussagen gelten für $\alpha, \beta \in \mathbb{R}$. Im Fall der Divergenz streben die Partialsummen beider Reihen gegen $+\infty$. Für $\alpha = 1$ ergibt die erste Formel die divergente harmonische Reihe. Beide Reihen dienen als Vergleichsreihen beim Grenzwertvergleich.
:::

:::formula{#confronto-e-confronto-asintotico-per-le-serie titolo="Majoranten-, Minoranten- und Grenzwertvergleichskriterium"}
$$
\begin{gathered}
0 \leq a_n \leq b_n, \quad \sum b_n \ \text{konvergiert} \implies \sum a_n \ \text{konvergiert}, \\[6pt]
0 \leq a_n \leq b_n, \quad \sum a_n \ \text{divergiert} \implies \sum b_n \ \text{divergiert}, \\[10pt]
a_n \sim b_n \implies \sum a_n \ \text{und} \ \sum b_n \ \text{haben dasselbe Konvergenzverhalten}
\end{gathered}
$$
Die Kriterien gelten für Reihen, deren Glieder von einem Index an nicht negativ sind. Für die dritte Zeile setzt man $b_n > 0$ voraus. Gilt allgemeiner $\dfrac{a_n}{b_n} \to \ell \in (0, +\infty)$, so haben beide Reihen dasselbe Konvergenzverhalten. Bei $\ell = 0$ folgt aus der Konvergenz von $\sum b_n$ die von $\sum a_n$. Bei $\ell = +\infty$ folgt aus der Divergenz von $\sum b_n$ die von $\sum a_n$.
:::

:::formula{#criteri-del-rapporto-e-della-radice titolo="Quotienten- und Wurzelkriterium"}
$$
\ell = \lim_{n \to +\infty} \frac{a_{n+1}}{a_n} \ \ \text{oder} \ \ \ell = \lim_{n \to +\infty} \sqrt[n]{a_n}, \qquad
\ell < 1 \implies \sum a_n \ \text{konvergiert}, \qquad \ell > 1 \implies \sum a_n \ \text{divergiert}
$$
Beim Quotientenkriterium muss $a_n > 0$ gelten, beim Wurzelkriterium $a_n \geq 0$, jeweils ab einem gewissen Index. Dabei kann $\ell$ endlich oder gleich $+\infty$ sein. Für $\ell = 1$ liefern die Kriterien keine Entscheidung, denn sowohl $\sum \dfrac{1}{n}$ als auch $\sum \dfrac{1}{n^2}$ ergeben $\ell = 1$. Das Quotientenkriterium eignet sich für Fakultäten, das Wurzelkriterium für $n$-te Potenzen.
:::

:::formula{#criterio-dell-integrale titolo="Integralkriterium"}
$$
\sum_{n=n_0}^{\infty} f(n) \ \text{konvergiert} \iff \int_{n_0}^{+\infty} f(x)\, dx \ \text{konvergiert}
$$
Das Kriterium setzt eine nicht negative, monoton fallende Funktion $f : [n_0, +\infty) \to \mathbb{R}$ voraus. Mit $f(x) = \dfrac{1}{x^{\alpha}}$ ergibt sich das Konvergenzverhalten der verallgemeinerten harmonischen Reihe.
:::

:::formula{#criterio-di-leibniz titolo="Leibniz-Kriterium"}
$$
\sum_{n=1}^{\infty} (-1)^{n}\, b_n \ \text{konvergiert}, \qquad |s - s_N| \leq b_{N+1}
$$
Für jedes $n$ müssen die folgenden Bedingungen erfüllt sein.
$$
\begin{cases}
b_n \geq 0 \\[2pt]
b_{n+1} \leq b_n \\[2pt]
\displaystyle\lim_{n \to +\infty} b_n = 0
\end{cases}
$$
Dabei ist $s$ die Summe der Reihe und $s_N$ die Partialsumme. Bricht man bei $s_N$ ab, ist der Fehler höchstens so groß wie der Betrag des ersten weggelassenen Gliedes.
:::

:::formula{#convergenza-assoluta-delle-serie titolo="Absolute Konvergenz von Reihen"}
$$
\sum_{n=1}^{\infty} |a_n| \ \text{konvergiert} \implies \sum_{n=1}^{\infty} a_n \ \text{konvergiert}, \qquad
\left| \sum_{n=1}^{\infty} a_n \right| \leq \sum_{n=1}^{\infty} |a_n|
$$
Das Kriterium führt die Untersuchung einer Reihe mit beliebigen Vorzeichen auf eine Reihe mit nicht negativen Gliedern zurück. Die Umkehrung ist falsch, denn $\sum \dfrac{(-1)^n}{n}$ konvergiert nach dem Leibniz-Kriterium, während die Reihe der Beträge die divergente harmonische Reihe ist.
:::

:::formula{#somme-di-serie-notevoli titolo="Summen wichtiger Reihen und Linearität"}
$$
\begin{gathered}
\sum_{n=0}^{\infty} \frac{1}{n!} = e, \qquad
\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \ln 2, \qquad
\sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}, \\[8pt]
\sum_{n=1}^{\infty} (\alpha\, a_n + \beta\, b_n) = \alpha \sum_{n=1}^{\infty} a_n + \beta \sum_{n=1}^{\infty} b_n
\end{gathered}
$$
Die Linearität gilt, wenn $\sum a_n$ und $\sum b_n$ konvergieren und $\alpha, \beta \in \mathbb{R}$ gilt. Die ersten beiden Summen folgen aus den Taylorreihen von $e^{x}$ und $\ln(1 + x)$ für $x = 1$. Die dritte Summenformel wird ohne Beweis verwendet.
:::

:::formula{#raggio-di-convergenza titolo="Potenzreihen und Konvergenzradius"}
$$
\sum_{n=0}^{\infty} c_n (x - x_0)^n, \qquad
R = \frac{1}{\ell}, \qquad \ell = \lim_{n \to +\infty} \frac{|c_{n+1}|}{|c_n|} \ \ \text{oder} \ \ \ell = \lim_{n \to +\infty} \sqrt[n]{|c_n|}
$$
Die Reihe konvergiert absolut für $|x - x_0| < R$ und divergiert für $|x - x_0| > R$. An den Randpunkten $x_0 - R$ und $x_0 + R$ untersucht man das Konvergenzverhalten durch Einsetzen. Die Formel für den Radius gilt, wenn der Grenzwert $\ell$ existiert und endlich oder gleich $+\infty$ ist. Dabei gilt $R = +\infty$ für $\ell = 0$ und $R = 0$ für $\ell = +\infty$. Für den Quotientengrenzwert muss ab einem gewissen Index $c_n \neq 0$ gelten.
:::

:::formula{#serie-di-taylor-elementari titolo="Taylorreihen elementarer Funktionen"}
$$
\begin{gathered}
e^{x} = \sum_{n=0}^{\infty} \frac{x^n}{n!}, \qquad
\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!}, \qquad
\cos x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n}}{(2n)!}, \\[8pt]
\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n, \qquad
\ln(1 + x) = \sum_{n=1}^{\infty} \frac{(-1)^{n+1} x^n}{n}, \qquad
\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}
\end{gathered}
$$
Die ersten drei Entwicklungen gelten für jedes $x \in \mathbb{R}$, die geometrische Reihe für $-1 < x < 1$, die Logarithmusreihe für $-1 < x \leq 1$ und die Arkustangensreihe für $-1 \leq x \leq 1$.
:::

## Differentialgleichungen

Die Herleitungen der Lösungsverfahren findest du im Kapitel [Differentialgleichungen](/de/analisi-1/equazioni-differenziali/teoria).

:::formula{#problema-di-cauchy titolo="Anfangswertproblem, Existenz und Eindeutigkeit"}
$$
\begin{cases}
y' = f(x, y) \\[2pt]
y(x_0) = y_0
\end{cases}
$$
Sind $f$ und $\dfrac{\partial f}{\partial y}$ auf einem offenen Rechteck stetig, das den Punkt $(x_0, y_0)$ enthält, so hat das Anfangswertproblem genau eine lokale Lösung in einer Umgebung von $x_0$. Die Konstante der allgemeinen Lösung bestimmt man durch Einsetzen von $x_0$ und $y_0$.
:::

:::formula{#variabili-separabili titolo="Differentialgleichungen mit trennbaren Variablen"}
$$
y' = g(x)\, h(y) \implies \int \frac{dy}{h(y)} = \int g(x)\, dx + C
$$
Das Verfahren gilt auf Bereichen mit $h(y) \neq 0$, sofern $g$ stetig ist und $h$ zur Klasse $C^1$ gehört. Jedes $\bar{y}$ mit $h(\bar{y}) = 0$ liefert die konstante Lösung $y \equiv \bar{y}$, die man gesondert zur allgemeinen Lösung hinzunimmt.
:::

:::formula{#lineari-del-primo-ordine titolo="Lineare Differentialgleichungen erster Ordnung"}
$$
\begin{gathered}
y' + a(x)\, y = b(x) \implies y(x) = e^{-A(x)} \left( C + \int b(x)\, e^{A(x)}\, dx \right), \\[8pt]
y(x) = e^{-A(x)} \left( y_0 + \int_{x_0}^{x} b(t)\, e^{A(t)}\, dt \right)
\end{gathered}
$$
Die Formeln gelten für stetige Funktionen $a$ und $b$ auf einem Intervall $I$, wobei $A$ eine Stammfunktion von $a$ ist und $C \in \mathbb{R}$ gilt. Die zweite Zeile löst das Anfangswertproblem mit $y(x_0) = y_0$. Dabei ist $A(x) = \displaystyle\int_{x_0}^{x} a(t)\, dt$ die Stammfunktion von $a$, die in $x_0$ verschwindet. Die Lösungen sind auf ganz $I$ definiert und haben die Form $C e^{-A(x)} + y_p(x)$ mit einer partikulären Lösung $y_p$.
:::

:::formula{#equazione-di-bernoulli titolo="Bernoullische Differentialgleichung"}
$$
y' + a(x)\, y = b(x)\, y^{\alpha}, \qquad z = y^{1 - \alpha} \implies z' + (1 - \alpha)\, a(x)\, z = (1 - \alpha)\, b(x)
$$
Die Umformung gilt für $\alpha \neq 0$ und $\alpha \neq 1$ auf Bereichen mit $y \neq 0$. Zusätzlich muss $y > 0$ gelten, wenn $\alpha$ keine ganze Zahl ist. Für $\alpha > 0$ ist auch $y \equiv 0$ eine Lösung.
:::

:::formula{#equazione-caratteristica titolo="Homogene Differentialgleichungen zweiter Ordnung mit konstanten Koeffizienten"}
$$
y'' + a y' + b y = 0, \qquad r^2 + a r + b = 0, \qquad \Delta = a^2 - 4b
$$
$$
y(x) =
\begin{cases}
C_1 e^{r_1 x} + C_2 e^{r_2 x} & \text{falls } \Delta > 0 \\[4pt]
(C_1 + C_2 x)\, e^{r x} & \text{falls } \Delta = 0 \\[4pt]
e^{\lambda x} \bigl( C_1 \cos(\mu x) + C_2 \sin(\mu x) \bigr) & \text{falls } \Delta < 0
\end{cases}
$$
Die Formeln gelten für $a, b \in \mathbb{R}$ und $C_1, C_2 \in \mathbb{R}$. Dabei sind $r_1 \neq r_2$ die beiden verschiedenen reellen Nullstellen der charakteristischen Gleichung, $r = -\dfrac{a}{2}$ die doppelte Nullstelle und $\lambda \pm i\mu$ die konjugiert komplexen Nullstellen mit $\lambda = -\dfrac{a}{2}$ und $\mu = \dfrac{\sqrt{-\Delta}}{2}$.
:::

:::formula{#struttura-dell-integrale-generale titolo="Aufbau der allgemeinen Lösung"}
$$
y = C_1 y_1 + C_2 y_2 + y_p
$$
Die Darstellung gilt für $y'' + a y' + b y = f(x)$ mit stetigem $f$. Dabei sind $y_1$ und $y_2$ linear unabhängige Lösungen der zugehörigen homogenen Gleichung und $y_p$ ist eine beliebige partikuläre Lösung der inhomogenen Gleichung. Ist $f = f_1 + f_2$, so ist die Summe der partikulären Lösungen zu $f_1$ und $f_2$ eine partikuläre Lösung zu $f$.
:::

:::formula{#metodo-di-somiglianza titolo="Methode der unbestimmten Koeffizienten"}
$$
\begin{array}{lll}
f(x) & \text{Ansatz } y_p & \text{zugehörige Zahl} \\
\hline
p_n(x) & q_n(x) & 0 \\[4pt]
A\, e^{\gamma x} & a_0\, e^{\gamma x} & \gamma \\[4pt]
p_n(x)\, e^{\gamma x} & q_n(x)\, e^{\gamma x} & \gamma \\[4pt]
A \cos(\omega x) + B \sin(\omega x) & a_0 \cos(\omega x) + b_0 \sin(\omega x) & \pm i\omega \\[4pt]
e^{\gamma x} \bigl( A \cos(\omega x) + B \sin(\omega x) \bigr) & e^{\gamma x} \bigl( a_0 \cos(\omega x) + b_0 \sin(\omega x) \bigr) & \gamma \pm i\omega
\end{array}
$$
Dabei ist $p_n$ ein Polynom vom Grad $n$ und $q_n$ ein Polynom vom Grad $n$ mit noch zu bestimmenden Koeffizienten. Ist die zugehörige Zahl eine einfache Nullstelle des charakteristischen Polynoms, multipliziert man den Ansatz mit $x$, bei einer doppelten Nullstelle mit $x^2$. Die Koeffizienten bestimmt man durch Einsetzen von $y_p$ in die Gleichung.
:::

:::formula{#variazione-delle-costanti titolo="Variation der Konstanten"}
$$
y_p = -y_1 \int \frac{y_2\, f}{W}\, dx + y_2 \int \frac{y_1\, f}{W}\, dx, \qquad W = y_1 y_2' - y_1' y_2
$$
Vorausgesetzt wird, dass $f$ stetig ist und $y_1$ und $y_2$ linear unabhängige Lösungen der zu $y'' + a y' + b y = f(x)$ gehörigen homogenen Gleichung sind. Die Wronski-Determinante $W$ ist nirgends null. Das Verfahren eignet sich auch für rechte Seiten, die in der Tabelle der Methode der unbestimmten Koeffizienten nicht vorkommen.
:::

:::formula{#problema-di-cauchy-del-secondo-ordine titolo="Anfangswertproblem zweiter Ordnung"}
$$
\begin{cases}
y'' + a y' + b y = f(x) \\[2pt]
y(x_0) = y_0 \\[2pt]
y'(x_0) = v_0
\end{cases}
$$
Ist $f$ auf einem Intervall $I$ stetig und gilt $x_0 \in I$, so hat das Problem genau eine Lösung auf ganz $I$. Die Konstanten $C_1$ und $C_2$ bestimmt man, indem man die beiden Anfangsbedingungen in die allgemeine Lösung und ihre Ableitung einsetzt.
:::

:::formula{#equazioni-di-ordine-n titolo="Lineare homogene Differentialgleichungen n-ter Ordnung"}
$$
\begin{gathered}
y^{(n)} + a_{n-1} y^{(n-1)} + \cdots + a_1 y' + a_0 y = 0, \\[6pt]
r^n + a_{n-1} r^{n-1} + \cdots + a_1 r + a_0 = 0
\end{gathered}
$$
Die Regel gilt für konstante reelle Koeffizienten $a_0, \dots, a_{n-1}$. Eine reelle Nullstelle $r$ der Vielfachheit $m$ liefert die Lösungen $e^{rx}, x e^{rx}, \dots, x^{m-1} e^{rx}$. Ein Paar komplex konjugierter Nullstellen $\lambda \pm i\mu$ der Vielfachheit $m$ liefert $x^k e^{\lambda x} \cos(\mu x)$ und $x^k e^{\lambda x} \sin(\mu x)$ für $k = 0, \dots, m-1$. Die allgemeine Lösung ist eine beliebige Linearkombination der so erhaltenen $n$ Lösungen.
:::
